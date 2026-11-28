'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bell, BriefcaseBusiness, Compass, FileText, LayoutDashboard, LogOut, Menu, Plus, Search, Settings, UserRound, X } from 'lucide-react'
import { useState } from 'react'

const workerLinks = [
  { href: '/dashboard', label: 'Visão geral', icon: LayoutDashboard },
  { href: '/search', label: 'Explorar oportunidades', icon: Search },
  { href: '/applications', label: 'Minhas candidaturas', icon: FileText },
  { href: '/profile', label: 'Meu perfil', icon: UserRound },
]
const employerLinks = [
  { href: '/recruiter', label: 'Visão geral', icon: LayoutDashboard },
  { href: '/opportunities/new', label: 'Publicar oportunidade', icon: Plus },
  { href: '/recruiter#opportunities', label: 'Minhas oportunidades', icon: BriefcaseBusiness },
  { href: '/opportunities/101/applications', label: 'Interessados', icon: UserRound },
  { href: '/recruiter/profile', label: 'Perfil da empresa', icon: Settings },
]

export function LiaAppShell({ children, audience = 'worker' }: { children: React.ReactNode; audience?: 'worker' | 'employer' }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const links = audience === 'employer' ? employerLinks : workerLinks
  const title = audience === 'employer' ? 'Área da empresa' : 'Espaço profissional'

  return (
    <div className="lia-workspace">
      <aside className={`lia-sidebar ${open ? 'lia-sidebar-open' : ''}`}>
        <Link href="/" className="brand workspace-brand" aria-label="LIA, voltar ao início"><span className="brand-symbol"><Compass size={19} /></span><span className="brand-word">lia<span>.</span></span></Link>
        <div className="workspace-label">{title}</div>
        <nav className="workspace-nav" aria-label="Navegação do espaço">
          {links.map(({ href, label, icon: Icon }) => {
            const active = href.includes('#') ? pathname === href.split('#')[0] && pathname !== '/recruiter' : pathname === href || pathname.startsWith(`${href}/`)
            return <Link key={href} href={href} className={`workspace-nav-link ${active ? 'workspace-nav-active' : ''}`} onClick={() => setOpen(false)}><Icon size={17} /><span>{label}</span>{label === 'Interessados' && <span className="nav-badge">3</span>}</Link>
          })}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-help"><span className="help-orbit"><Compass size={17} /></span><strong>Um passo de cada vez.</strong><p>Seu próximo caminho começa com o que você sabe fazer.</p><Link href="/search">Ver oportunidades <span>→</span></Link></div>
        <button className="workspace-nav-link sidebar-logout" onClick={() => window.location.assign('/')}><LogOut size={17} /><span>Sair da demonstração</span></button>
        <div className="sidebar-user"><span className={`user-avatar ${audience === 'employer' ? 'avatar-company' : ''}`}>{audience === 'employer' ? 'BT' : 'JS'}</span><span><strong>{audience === 'employer' ? 'Mercado Boa Terra' : 'João Pedro'}</strong><small>{audience === 'employer' ? 'Contratante demonstrativo' : 'Perfil demonstrativo'}</small></span><button aria-label="Notificações" className="sidebar-bell" onClick={() => window.location.assign('/notifications')}><Bell size={16} /></button></div>
      </aside>
      {open && <button className="sidebar-scrim" aria-label="Fechar menu" onClick={() => setOpen(false)} />}
      <div className="lia-main-area">
        <header className="workspace-topbar">
          <button className="workspace-menu-button" aria-label={open ? 'Fechar navegação' : 'Abrir navegação'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={19} /> : <Menu size={19} />}</button>
          <div className="breadcrumb"><Link href="/">Início</Link><span>/</span><span>{audience === 'employer' ? 'Empresa' : 'Trabalhador'}</span></div>
          <div className="workspace-top-actions"><span className="demo-pill"><span /> Modo demonstração</span><Link href="/notifications" className="top-notification" aria-label="Notificações"><Bell size={17} /><i /></Link><Link href={audience === 'employer' ? '/recruiter/profile' : '/profile'} className="top-user" aria-label="Perfil"><span className={`user-avatar ${audience === 'employer' ? 'avatar-company' : ''}`}>{audience === 'employer' ? 'BT' : 'JS'}</span></Link></div>
        </header>
        <main className="workspace-content">{children}</main>
        <nav className="mobile-bottom-nav" aria-label="Atalhos principais">
          <Link href={audience === 'employer' ? '/recruiter' : '/dashboard'}><LayoutDashboard size={18} /><span>Início</span></Link>
          <Link href={audience === 'employer' ? '/opportunities/new' : '/search'}>{audience === 'employer' ? <Plus size={18} /> : <Search size={18} />}<span>{audience === 'employer' ? 'Publicar' : 'Explorar'}</span></Link>
          <Link href={audience === 'employer' ? '/opportunities/101/applications' : '/applications'}><FileText size={18} /><span>{audience === 'employer' ? 'Interesses' : 'Candidaturas'}</span></Link>
          <Link href={audience === 'employer' ? '/recruiter/profile' : '/profile'}><UserRound size={18} /><span>Perfil</span></Link>
        </nav>
      </div>
    </div>
  )
}
