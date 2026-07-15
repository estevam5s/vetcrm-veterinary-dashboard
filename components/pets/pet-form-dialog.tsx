'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { addPet, updatePet, useOwners } from '@/lib/data-store'
import type { Pet } from '@/lib/types'
import { PetAvatar } from '@/components/avatars'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface PetFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  pet?: Pet | null
}

const speciesOptions: { value: Pet['species']; label: string }[] = [
  { value: 'dog', label: 'Cão' },
  { value: 'cat', label: 'Gato' },
  { value: 'bird', label: 'Ave' },
  { value: 'rabbit', label: 'Coelho' },
  { value: 'reptile', label: 'Réptil' },
  { value: 'other', label: 'Outro' },
]

export function PetFormDialog({ open, onOpenChange, pet }: PetFormDialogProps) {
  const { owners } = useOwners()
  const isEditing = !!pet

  const [formData, setFormData] = useState({
    name: '',
    species: 'dog' as Pet['species'],
    breed: '',
    dateOfBirth: '',
    weight: '',
    ownerId: '',
    notes: '',
    imageUrl: '',
  })

  useEffect(() => {
    if (pet) {
      setFormData({
        name: pet.name || '',
        species: pet.species || 'dog',
        breed: pet.breed || '',
        dateOfBirth: pet.dateOfBirth || '',
        weight: pet.weight?.toString() || '',
        ownerId: pet.ownerId || '',
        notes: pet.notes || '',
        imageUrl: pet.imageUrl || '',
      })
    } else {
      setFormData({
        name: '',
        species: 'dog',
        breed: '',
        dateOfBirth: '',
        weight: '',
        ownerId: owners[0]?.id || '',
        notes: '',
        imageUrl: '',
      })
    }
  }, [pet, owners])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const petData = {
      name: formData.name,
      species: formData.species,
      breed: formData.breed,
      dateOfBirth: formData.dateOfBirth,
      weight: parseFloat(formData.weight) || 0,
      ownerId: formData.ownerId,
      notes: formData.notes,
      imageUrl: formData.imageUrl || undefined,
    }

    if (isEditing && pet) {
      updatePet(pet.id, petData)
    } else {
      addPet(petData)
    }

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto backdrop-blur-sm">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Editar pet' : 'Novo pet'}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Atualize as informações do pet abaixo.'
              : 'Preencha os dados do novo pet.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Nome</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Nome do pet"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="species">Espécie</Label>
              <Select
                value={formData.species}
                onValueChange={(value: Pet['species']) =>
                  setFormData({ ...formData, species: value })
                }
              >
                <SelectTrigger id="species">
                  <SelectValue placeholder="Select species" />
                </SelectTrigger>
                <SelectContent>
                  {speciesOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="breed">Breed</Label>
              <Input
                id="breed"
                value={formData.breed}
                onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                placeholder="e.g., Golden Retriever"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                min="0"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                placeholder="0.0"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="owner">Owner</Label>
              <Select
                value={formData.ownerId}
                onValueChange={(value) => setFormData({ ...formData, ownerId: value })}
              >
                <SelectTrigger id="owner">
                  <SelectValue placeholder="Select owner" />
                </SelectTrigger>
                <SelectContent>
                  {owners.map((owner) => (
                    <SelectItem key={owner.id} value={owner.id}>
                      {owner.firstName} {owner.lastName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">Foto do pet (URL — opcional)</Label>
            <div className="flex items-center gap-3">
              <PetAvatar pet={{ name: formData.name || 'Pet', species: formData.species, imageUrl: formData.imageUrl || undefined }} size={44} />
              <Input
                id="imageUrl"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://..."
              />
            </div>
            <p className="text-xs text-muted-foreground">Sem foto? Mostramos um avatar colorido pela espécie automaticamente.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Observações</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Observações adicionais sobre o pet..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-teal-600 hover:bg-teal-700">{isEditing ? 'Salvar alterações' : 'Adicionar pet'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
