'use client'

import useSWR, { mutate } from 'swr'
import type { Pet, Owner, Appointment, MedicalRecord, AgentSettings } from './types'
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()

const DEFAULT_AGENT: AgentSettings = {
  model: 'anthropic/claude-opus-4.6',
  temperature: 0.7,
  systemPrompt: `Você é um assistente veterinário do VetCRM. Ajuda a equipe com:
- Consulta de informações de pacientes e tutores
- Agendamento de atendimentos
- Dúvidas veterinárias comuns
- Lembretes de vacinas e retornos

A IA apoia organização e redação, mas a decisão clínica é responsabilidade do profissional habilitado.`,
}

// ---------- mapeamento DB (snake_case) <-> app (camelCase) ----------
const toPet = (r: any): Pet => ({ id: r.id, name: r.name, species: r.species, breed: r.breed || '', dateOfBirth: r.date_of_birth || '', weight: Number(r.weight) || 0, ownerId: r.owner_id || '', notes: r.notes || '', imageUrl: r.image_url || undefined, createdAt: r.created_at })
const fromPet = (p: Partial<Pet>) => ({ name: p.name, species: p.species, breed: p.breed, date_of_birth: p.dateOfBirth, weight: p.weight, owner_id: p.ownerId || null, notes: p.notes, image_url: p.imageUrl ?? null })
const toOwner = (r: any, petIds: string[] = []): Owner => ({ id: r.id, firstName: r.first_name || '', lastName: r.last_name || '', email: r.email || '', phone: r.phone || '', address: r.address || '', petIds, createdAt: r.created_at })
const fromOwner = (o: Partial<Owner>) => ({ first_name: o.firstName, last_name: o.lastName, email: o.email, phone: o.phone, address: o.address })
const toAppt = (r: any): Appointment => ({ id: r.id, petId: r.pet_id || '', ownerId: r.owner_id || '', date: r.date || '', time: r.time || '', type: r.type, status: r.status, notes: r.notes || '', veterinarian: r.veterinarian || '', createdAt: r.created_at })
const fromAppt = (a: Partial<Appointment>) => ({ pet_id: a.petId || null, owner_id: a.ownerId || null, date: a.date, time: a.time, type: a.type, status: a.status, notes: a.notes, veterinarian: a.veterinarian })
const toRecord = (r: any): MedicalRecord => ({ id: r.id, petId: r.pet_id || '', appointmentId: r.appointment_id || undefined, date: r.date || '', type: r.type, title: r.title || '', description: r.description || '', veterinarian: r.veterinarian || '', attachments: r.attachments || [], createdAt: r.created_at })
const fromRecord = (m: Partial<MedicalRecord>) => ({ pet_id: m.petId || null, appointment_id: m.appointmentId || null, date: m.date, type: m.type, title: m.title, description: m.description, veterinarian: m.veterinarian, attachments: m.attachments || [] })

// ---------- fetchers ----------
const petsFetcher = async (): Promise<Pet[]> => {
  const { data } = await supabase.from('vet_pets').select('*').order('created_at', { ascending: false })
  return (data || []).map(toPet)
}
const ownersFetcher = async (): Promise<Owner[]> => {
  const [{ data: owners }, { data: pets }] = await Promise.all([
    supabase.from('vet_owners').select('*').order('created_at', { ascending: false }),
    supabase.from('vet_pets').select('id,owner_id'),
  ])
  const byOwner: Record<string, string[]> = {}
  ;(pets || []).forEach((p: any) => { if (p.owner_id) (byOwner[p.owner_id] ||= []).push(p.id) })
  return (owners || []).map((o: any) => toOwner(o, byOwner[o.id] || []))
}
const appointmentsFetcher = async (): Promise<Appointment[]> => {
  const { data } = await supabase.from('vet_appointments').select('*').order('date', { ascending: false })
  return (data || []).map(toAppt)
}
const medicalRecordsFetcher = async (): Promise<MedicalRecord[]> => {
  const { data } = await supabase.from('vet_medical_records').select('*').order('date', { ascending: false })
  return (data || []).map(toRecord)
}
const agentSettingsFetcher = async (): Promise<AgentSettings> => {
  const { data } = await supabase.from('vet_agent_settings').select('*').maybeSingle()
  if (!data) return DEFAULT_AGENT
  return { model: data.model || DEFAULT_AGENT.model, temperature: data.temperature ?? DEFAULT_AGENT.temperature, systemPrompt: data.system_prompt || DEFAULT_AGENT.systemPrompt }
}

// ---------- hooks ----------
export function usePets() { const { data, error, isLoading } = useSWR<Pet[]>('pets', petsFetcher); return { pets: data ?? [], error, isLoading } }
export function usePet(id: string) { const { pets, error, isLoading } = usePets(); return { pet: pets.find((p) => p.id === id), error, isLoading } }
export function useOwners() { const { data, error, isLoading } = useSWR<Owner[]>('owners', ownersFetcher); return { owners: data ?? [], error, isLoading } }
export function useOwner(id: string) { const { owners, error, isLoading } = useOwners(); return { owner: owners.find((o) => o.id === id), error, isLoading } }
export function useAppointments() { const { data, error, isLoading } = useSWR<Appointment[]>('appointments', appointmentsFetcher); return { appointments: data ?? [], error, isLoading } }
export function useMedicalRecords(petId?: string) { const { data, error, isLoading } = useSWR<MedicalRecord[]>('medical-records', medicalRecordsFetcher); const records = petId ? (data ?? []).filter((r) => r.petId === petId) : data ?? []; return { records, error, isLoading } }
export function useAgentSettings() { const { data, error, isLoading } = useSWR<AgentSettings>('agent-settings', agentSettingsFetcher); return { settings: data ?? DEFAULT_AGENT, error, isLoading } }

function fail(e: any) {
  const msg = e?.message || 'Erro ao salvar'
  if (typeof window !== 'undefined') { import('sonner').then(({ toast }) => toast.error(msg)).catch(() => alert(msg)) }
  throw e
}

// ---------- mutations (async, persistem no Supabase) ----------
export async function addPet(pet: Omit<Pet, 'id' | 'createdAt'>) {
  const { data, error } = await supabase.from('vet_pets').insert(fromPet(pet)).select().single()
  if (error) return fail(error)
  mutate('pets'); mutate('owners')
  return toPet(data)
}
export async function updatePet(id: string, updates: Partial<Pet>) {
  const { data, error } = await supabase.from('vet_pets').update(fromPet(updates)).eq('id', id).select().single()
  if (error) return fail(error)
  mutate('pets'); mutate('owners'); return data ? toPet(data) : null
}
export async function deletePet(id: string) { const { error } = await supabase.from('vet_pets').delete().eq('id', id); if (error) return fail(error); mutate('pets'); mutate('owners'); return true }

export async function addOwner(owner: Omit<Owner, 'id' | 'createdAt' | 'petIds'>) {
  const { data, error } = await supabase.from('vet_owners').insert(fromOwner(owner)).select().single()
  if (error) return fail(error)
  mutate('owners'); return toOwner(data)
}
export async function updateOwner(id: string, updates: Partial<Owner>) {
  const { data, error } = await supabase.from('vet_owners').update(fromOwner(updates)).eq('id', id).select().single()
  if (error) return fail(error)
  mutate('owners'); return data ? toOwner(data) : null
}
export async function deleteOwner(id: string) { const { error } = await supabase.from('vet_owners').delete().eq('id', id); if (error) return fail(error); mutate('owners'); mutate('pets'); return true }

export async function addAppointment(a: Omit<Appointment, 'id' | 'createdAt'>) {
  const { data, error } = await supabase.from('vet_appointments').insert(fromAppt(a)).select().single()
  if (error) return fail(error)
  mutate('appointments'); return toAppt(data)
}
export async function updateAppointment(id: string, updates: Partial<Appointment>) {
  const { data, error } = await supabase.from('vet_appointments').update(fromAppt(updates)).eq('id', id).select().single()
  if (error) return fail(error)
  mutate('appointments'); return data ? toAppt(data) : null
}
export async function deleteAppointment(id: string) { const { error } = await supabase.from('vet_appointments').delete().eq('id', id); if (error) return fail(error); mutate('appointments'); return true }

export async function addMedicalRecord(record: Omit<MedicalRecord, 'id' | 'createdAt'>) {
  const { data, error } = await supabase.from('vet_medical_records').insert(fromRecord(record)).select().single()
  if (error) return fail(error)
  mutate('medical-records'); return toRecord(data)
}

export async function updateAgentSettings(settings: Partial<AgentSettings>) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return DEFAULT_AGENT
  const payload = { clinic_id: user.id, model: settings.model, temperature: settings.temperature, system_prompt: settings.systemPrompt, updated_at: new Date().toISOString() }
  await supabase.from('vet_agent_settings').upsert(payload, { onConflict: 'clinic_id' })
  mutate('agent-settings')
  return { ...DEFAULT_AGENT, ...settings }
}
