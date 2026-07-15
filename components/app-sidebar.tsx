'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard, PawPrint, Users, Calendar, FileText, Home,
  MessageSquare, Settings, CreditCard, LifeBuoy, UserCog, LogOut,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarRail, useSidebar,
} from '@/components/ui/sidebar'

const navItems = [
  { title: 'Painel', href: '/dashboard', icon: LayoutDashboard },
  { title: 'Pets', href: '/pets', icon: PawPrint },
  { title: 'Tutores', href: '/owners', icon: Users },
  { title: 'Agenda', href: '/appointments', icon: Calendar },
  { title: 'Prontuários', href: '/medical-records', icon: FileText },
  { title: 'Assistente IA', href: '/assistant', icon: MessageSquare },
]

const accountItems = [
  { title: 'Meu plano', href: '/plan', icon: CreditCard },
  { title: 'Suporte', href: '/support', icon: LifeBuoy },
  { title: 'Minha conta', href: '/account', icon: UserCog },
]

const bottomNavItems = [
  { title: 'Configurações', href: '/settings', icon: Settings },
  { title: 'Voltar ao site', href: '/', icon: Home },
]

export function AppSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { setOpenMobile } = useSidebar()
  const close = () => setOpenMobile(false)
  const active = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href))

  async function handleLogout() {
    close()
    await createClient().auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border px-4 py-4 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:py-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0"
          onClick={close}
        >
          <img src="/brand-logo.png" alt="VetCRM" className="size-9 shrink-0 rounded-lg group-data-[collapsible=icon]:size-8 object-contain" />
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-lg font-semibold leading-tight">VetCRM</span>
            <span className="text-xs text-sidebar-foreground/70">Gestão veterinária</span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Operação</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={active(item.href)} tooltip={item.title}>
                    <Link href={item.href} onClick={close}><item.icon className="size-4" /><span>{item.title}</span></Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Conta</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {accountItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={active(item.href)} tooltip={item.title}>
                    <Link href={item.href} onClick={close}><item.icon className="size-4" /><span>{item.title}</span></Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {bottomNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={active(item.href)} tooltip={item.title}>
                    <Link href={item.href} onClick={close}><item.icon className="size-4" /><span>{item.title}</span></Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout} tooltip="Sair" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                  <LogOut className="size-4" /><span>Sair</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
