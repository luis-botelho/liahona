'use client'

import { useMemo, useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Clock3,
  Compass,
  MapPin,
  Menu,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react'

type Opportunity = {
  id: number
  title: string
  company: string
  location: string
  category: string
  type: 'Emprego' | 'Serviço'
  posted: string
  schedule: string
  description: string
  mark: string
  tone: string
  featured?: boolean
  external?: boolean
  tags: string[]
}

const opportunities: Opportunity[] = [
  {
    id: 1,
    title: 'Atendente de cafeteria',
    company: 'Café da Praça',
    location: 'Parque Mambucaba · 1,2 km',
    category: 'Alimentação',
    type: 'Emprego',
    posted: 'há 2 horas',
    schedule: 'Tempo integral',
    description: 'Estamos procurando alguém comunicativo para receber nossos clientes, organizar o salão e apoiar no preparo de bebidas. Experiência é bem-vinda, mas não é obrigatória.',
    mark: 'CP',
    tone: 'peach',
    featured: true,
    tags: ['Atendimento', 'Comunicação'],
  },
  {
    id: 2,
    title: 'Apoio para mudança residencial',
    company: 'Marcos Oliveira',
    location: 'Praia Vermelha · 3,4 km',
    category: 'Serviços gerais',
    type: 'Serviço',
    posted: 'há 4 horas',
    schedule: 'Diária · amanhã',
    description: 'Preciso de ajuda para organizar e carregar caixas durante uma mudança pequena. Serviço de um dia, com horário combinado diretamente.',
    mark: 'MO',
    tone: 'sage',
    tags: ['Organização', 'Disposição'],
  },
  {
    id: 3,
    title: 'Auxiliar de estoque',
    company: 'Mercado Boa Terra',
    location: 'Parque Mambucaba · 2,1 km',
    category: 'Comércio',
    type: 'Emprego',
    posted: 'ontem',
    schedule: 'Tempo integral',
    description: 'Apoio no recebimento, conferência e organização de produtos. Procuramos uma pessoa cuidadosa, pontual e com vontade de aprender.',
    mark: 'BT',
    tone: 'blue',
    tags: ['Organização', 'Estoque'],
  },
  {
    id: 4,
    title: 'Eletricista residencial',
    company: 'Oportunidade local',
    location: 'Mambucaba · 4,8 km',
    category: 'Serviços técnicos',
    type: 'Serviço',
    posted: 'há 1 dia',
    schedule: 'Serviço pontual',
    description: 'Instalação de luminárias e revisão de dois pontos elétricos em residência. Necessário conhecimento na área e ferramentas próprias.',
    mark: 'OL',
    tone: 'lilac',
    external: true,
    tags: ['Elétrica', 'Instalação'],
  },
  {
    id: 5,
    title: 'Auxiliar de cozinha',
    company: 'Restaurante Maré Mansa',
    location: 'Frade · 6,2 km',
    category: 'Alimentação',
    type: 'Emprego',
    posted: 'há 2 dias',
    schedule: 'Turno da tarde',
    description: 'Apoio no pré-preparo, limpeza e organização da cozinha. Uma boa oportunidade para quem quer aprender e crescer na área de alimentação.',
    mark: 'MM',
    tone: 'rose',
    tags: ['Cozinha', 'Trabalho em equipe'],
  },
]

const categories = ['Todas', 'Comércio', 'Alimentação', 'Serviços gerais', 'Serviços técnicos']

export function LiaOpportunityBoard() {
  const [query, setQuery] = useState('')
  const [activeType, setActiveType] = useState('Todas')
  const [activeCategory, setActiveCategory] = useState('Todas')
  const [saved, setSaved] = useState<number[]>([])
  const [selected, setSelected] = useState<Opportunity | null>(null)
  const [mobileMenu, setMobileMenu] = useState(false)

  const filtered = useMemo(() => opportunities.filter((item) => {
    const text = `${item.title} ${item.company} ${item.location} ${item.category} ${item.tags.join(' ')}`.toLowerCase()
    return text.includes(query.toLowerCase()) && (activeType === 'Todas' || item.type === activeType) && (activeCategory === 'Todas' || item.category === activeCategory)
  }), [query, activeType, activeCategory])

  function toggleSaved(id: number) {
    setSaved((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])
  }

  return (
    <main className="lia-app">
      <header className="topbar">
        <a href="#inicio" className="brand" aria-label="LIA — início">
          <span className="brand-symbol"><Compass size={20} strokeWidth={2.4} /></span>
          <span className="brand-word">lia<span>.</span></span>
        </a>
        <nav className={`topnav ${mobileMenu ? 'topnav-open' : ''}`} aria-label="Navegação principal">
          <a className="nav-link nav-active" href="#oportunidades">Explorar</a>
          <a className="nav-link" href="#como-funciona">Como funciona</a>
          <a className="nav-link" href="/recruiter">Para empresas</a>
        </nav>
        <div className="top-actions">
          <a className="login-link" href="/login">Entrar</a>
          <a className="button button-dark button-small" href="/register">Criar conta <ArrowRight size={15} /></a>
        </div>
        <button className="mobile-menu-button" type="button" aria-label={mobileMenu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={mobileMenu} onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> OPORTUNIDADES QUE MOVEM A GENTE</div>
          <h1>Seu próximo passo<br />começa <em>por perto.</em></h1>
          <p>Trabalho, serviços e novas possibilidades para você crescer sem precisar ir longe.</p>
          <div className="hero-actions">
            <a href="#oportunidades" className="button button-dark">Encontrar oportunidades <ArrowRight size={16} /></a>
            <span className="hero-note"><span className="mini-avatars"><i>J</i><i>M</i><i>A</i></span> Feito para a nossa comunidade</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Ilustração abstrata de caminhos e oportunidades">
          <div className="art-sun" />
          <div className="art-ring art-ring-one" /><div className="art-ring art-ring-two" />
          <div className="art-path"><span /><span /><span /></div>
          <div className="art-card art-card-top"><span className="art-card-icon"><Sparkles size={15} /></span><span><b>Um novo começo</b><small>pode estar logo ali</small></span><ArrowUpRight size={15} /></div>
          <div className="art-card art-card-bottom"><span className="pulse-dot" /><span><b>Oportunidades locais</b><small>no seu ritmo, no seu bairro</small></span></div>
          <span className="art-caption">PARQUE MAMBUCABA · RJ</span>
        </div>
      </section>

      <section className="trust-strip" aria-label="Sobre a plataforma">
        <div className="trust-item"><span className="trust-icon"><MapPin size={17} /></span><span><strong>Daqui, para quem é daqui</strong><small>Conexões mais perto de você</small></span></div>
        <div className="trust-divider" />
        <div className="trust-item"><span className="trust-icon trust-icon-green"><Check size={17} /></span><span><strong>Direto ao que importa</strong><small>Oportunidades claras, sem enrolação</small></span></div>
        <div className="trust-divider" />
        <div className="trust-item"><span className="trust-icon trust-icon-terra"><Compass size={17} /></span><span><strong>Um caminho de cada vez</strong><small>Seu próximo passo começa aqui</small></span></div>
      </section>

      <section className="opportunity-section" id="oportunidades">
        <div className="section-heading">
          <div>
            <div className="eyebrow section-eyebrow">MURAL DA COMUNIDADE</div>
            <h2>Oportunidades <em>por perto</em></h2>
            <p>Encontre o que combina com você e com a vida que acontece aqui.</p>
          </div>
          <button className="location-select" type="button"><MapPin size={16} /><span><small>Sua região</small><b>Parque Mambucaba</b></span><ChevronDown size={15} /></button>
        </div>

        <div className="explore-layout">
          <div className="listing-column">
            <div className="search-panel">
              <label className="search-input-wrap"><Search size={19} /><span className="sr-only">Buscar oportunidades</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cargo, habilidade ou palavra-chave" /></label>
              <div className="search-divider" />
              <button className="search-location" type="button"><MapPin size={16} /><span>Em toda a região</span><ChevronDown size={14} /></button>
              <button className="search-submit" type="button" aria-label="Buscar oportunidades"><Search size={18} /></button>
            </div>
            <div className="filter-row">
              <div className="type-tabs" role="tablist" aria-label="Tipo de oportunidade">
                {['Todas', 'Emprego', 'Serviço'].map((type) => <button key={type} role="tab" aria-selected={activeType === type} className={activeType === type ? 'type-tab type-tab-active' : 'type-tab'} onClick={() => setActiveType(type)}>{type}{type === 'Todas' && <span className="tab-count">12</span>}</button>)}
              </div>
              <button className="filter-button" type="button" onClick={() => setActiveCategory(activeCategory === 'Todas' ? 'Serviços técnicos' : 'Todas')}><SlidersHorizontal size={15} /> Filtros <span className="filter-indicator" /></button>
            </div>
            <div className="category-row" aria-label="Categorias">
              {categories.map((category) => <button key={category} className={activeCategory === category ? 'category-chip category-chip-active' : 'category-chip'} onClick={() => setActiveCategory(category)}>{category}</button>)}
            </div>
            <div className="results-heading"><span><strong>{filtered.length} oportunidades</strong> <span>para descobrir</span></span><button className="sort-button" type="button">Mais recentes <ChevronDown size={14} /></button></div>

            <div className="opportunity-list" aria-live="polite">
              {filtered.map((item, index) => <article className={`opportunity-card ${item.featured ? 'opportunity-featured' : ''}`} key={item.id} style={{ animationDelay: `${index * 70}ms` }}>
                <div className={`company-mark ${item.tone}`}>{item.mark}</div>
                <div className="opportunity-content">
                  <div className="card-meta"><span className={item.type === 'Emprego' ? 'type-label type-job' : 'type-label type-service'}>{item.type}</span>{item.featured && <span className="featured-label"><Sparkles size={12} /> Em destaque</span>}{item.external && <span className="source-label">Fonte externa</span>}</div>
                  <button className="opportunity-title" type="button" onClick={() => setSelected(item)}>{item.title}</button>
                  <div className="company-name">{item.company}</div>
                  <div className="card-details"><span><MapPin size={14} />{item.location}</span><i /> <span><Clock3 size={14} />{item.posted}</span></div>
                  <div className="card-bottom"><div className="tag-list">{item.tags.map((tag) => <span className="skill-tag" key={tag}>{tag}</span>)}</div><button className="details-link" type="button" onClick={() => setSelected(item)}>Ver detalhes <ArrowRight size={14} /></button></div>
                </div>
                <button className={`save-button ${saved.includes(item.id) ? 'save-active' : ''}`} aria-label={saved.includes(item.id) ? 'Remover dos salvos' : 'Salvar oportunidade'} aria-pressed={saved.includes(item.id)} onClick={() => toggleSaved(item.id)}><Bookmark size={18} fill={saved.includes(item.id) ? 'currentColor' : 'none'} /></button>
              </article>)}
              {filtered.length === 0 && <div className="empty-state"><span className="empty-icon"><Search size={20} /></span><h3>Nada por aqui ainda</h3><p>Tente outra palavra ou limpe os filtros para ver mais oportunidades.</p><button className="text-action" type="button" onClick={() => { setQuery(''); setActiveCategory('Todas'); setActiveType('Todas') }}>Limpar filtros <ArrowRight size={14} /></button></div>}
            </div>
            {filtered.length > 0 && <button className="load-more" type="button" onClick={() => setSelected({ ...opportunities[0], title: 'Você chegou ao fim por enquanto', description: 'Essas são as oportunidades demonstrativas disponíveis neste protótipo. Novas possibilidades aparecem por aqui.' })}>Ver mais oportunidades <ArrowDownRight size={15} /></button>}
          </div>

          <aside className="sidebar">
            <div className="profile-card" id="como-funciona">
              <div className="profile-card-top"><span className="profile-icon"><Compass size={18} /></span><span className="profile-kicker">SEU CAMINHO, SEU TEMPO</span></div>
              <h3>Uma oportunidade<br />pode mudar tudo.</h3>
              <p>Crie seu perfil profissional e deixe as oportunidades certas encontrarem você.</p>
              <a className="button button-dark profile-cta" href="/profile">Montar meu perfil <ArrowRight size={15} /></a>
              <div className="profile-decoration"><span>lia.</span><div className="decor-line" /><div className="decor-star">✳</div></div>
            </div>
            <div className="tip-card"><div className="tip-top"><span className="tip-icon"><Sparkles size={16} /></span><span>DICA DA LIA</span></div><p>Um perfil com suas habilidades ajuda contratantes a encontrar você.</p><a href="#comunidade">Como funciona <ArrowUpRight size={13} /></a></div>
            <div className="community-note"><span className="community-mark"><BriefcaseBusiness size={16} /></span><div><strong>Você contrata na região?</strong><p>Encontre pessoas talentosas da nossa comunidade.</p><a href="/recruiter">Conheça o LIA para empresas <ArrowRight size={13} /></a></div></div>
          </aside>
        </div>
      </section>

      <footer className="footer" id="comunidade"><a href="#inicio" className="footer-brand">lia<span>.</span></a><span>Um caminho mais perto para novas possibilidades.</span><span className="demo-note">Protótipo visual · dados demonstrativos</span></footer>

      {selected && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title"><button className="modal-close" type="button" aria-label="Fechar detalhes" onClick={() => setSelected(null)}><X size={19} /></button><div className={`company-mark modal-mark ${selected.tone}`}>{selected.mark}</div><span className="type-label type-job">{selected.type}</span><h2 id="detail-title">{selected.title}</h2><p className="modal-company">{selected.company} · {selected.location}</p><div className="modal-rule" /><h3>Sobre a oportunidade</h3><p className="modal-description">{selected.description}</p><div className="modal-tags">{selected.tags.map((tag) => <span className="skill-tag" key={tag}>{tag}</span>)}</div><div className="modal-disclaimer">{selected.external ? 'Oportunidade de fonte externa. O LIA não é o responsável pela publicação original.' : 'Oportunidade demonstrativa para apresentação visual do LIA.'}</div><button className="button button-dark modal-cta" type="button" onClick={() => setSelected({ ...selected, title: 'Interesse registrado', description: 'Esta é uma demonstração visual. A candidatura ainda não está conectada a um serviço real.' })}>Tenho interesse <ArrowRight size={16} /></button></section></div>}
    </main>
  )
}
