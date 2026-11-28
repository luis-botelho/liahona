export const demoOpportunities = [
  { id: '101', title: 'Atendente de cafeteria', company: 'Café da Praça', category: 'Alimentação', type: 'Emprego', place: 'Parque Mambucaba', distance: '1,2 km', posted: 'há 2 horas', schedule: 'Tempo integral', mark: 'CP', tone: 'peach', tags: ['Atendimento', 'Comunicação'], status: 'Recebendo candidaturas', description: 'Estamos procurando alguém comunicativo para receber nossos clientes, organizar o salão e apoiar no preparo de bebidas. Experiência é bem-vinda, mas não é obrigatória.' },
  { id: '102', title: 'Apoio para mudança residencial', company: 'Marcos Oliveira', category: 'Serviços gerais', type: 'Serviço', place: 'Praia Vermelha', distance: '3,4 km', posted: 'há 4 horas', schedule: 'Diária · amanhã', mark: 'MO', tone: 'sage', tags: ['Organização', 'Disposição'], status: 'Recebendo interessados', description: 'Preciso de ajuda para organizar e carregar caixas durante uma mudança pequena. Serviço de um dia, com horário combinado diretamente.' },
  { id: '103', title: 'Auxiliar de estoque', company: 'Mercado Boa Terra', category: 'Comércio', type: 'Emprego', place: 'Parque Mambucaba', distance: '2,1 km', posted: 'ontem', schedule: 'Tempo integral', mark: 'BT', tone: 'blue', tags: ['Organização', 'Estoque'], status: 'Recebendo candidaturas', description: 'Apoio no recebimento, conferência e organização de produtos. Procuramos uma pessoa cuidadosa, pontual e com vontade de aprender.' },
  { id: '104', title: 'Eletricista residencial', company: 'Oportunidade local', category: 'Serviços técnicos', type: 'Serviço', place: 'Mambucaba', distance: '4,8 km', posted: 'há 1 dia', schedule: 'Serviço pontual', mark: 'OL', tone: 'lilac', tags: ['Elétrica', 'Instalação'], status: 'Fonte externa · não verificada', description: 'Instalação de luminárias e revisão de dois pontos elétricos em residência. Necessário conhecimento na área e ferramentas próprias.', external: true },
  { id: '105', title: 'Auxiliar de cozinha', company: 'Restaurante Maré Mansa', category: 'Alimentação', type: 'Emprego', place: 'Frade', distance: '6,2 km', posted: 'há 2 dias', schedule: 'Turno da tarde', mark: 'MM', tone: 'rose', tags: ['Cozinha', 'Trabalho em equipe'], status: 'Recebendo candidaturas', description: 'Apoio no pré-preparo, limpeza e organização da cozinha. Uma boa oportunidade para quem quer aprender e crescer na área de alimentação.' },
]

export const demoApplications = [
  { opportunityId: '101', title: 'Atendente de cafeteria', company: 'Café da Praça', status: 'Em análise', date: 'Hoje, 09:42', tone: 'peach' },
  { opportunityId: '103', title: 'Auxiliar de estoque', company: 'Mercado Boa Terra', status: 'Visualizada', date: '18 nov, 14:20', tone: 'blue' },
  { opportunityId: '105', title: 'Auxiliar de cozinha', company: 'Restaurante Maré Mansa', status: 'Enviada', date: '14 nov, 11:08', tone: 'rose' },
]

export const demoCandidates = [
  { name: 'João Pedro Santos', initials: 'JS', role: 'Atendimento e vendas', area: 'Parque Mambucaba', rating: '4,9', skills: ['Atendimento', 'Caixa', 'Comunicação'], status: 'Novo interesse', tone: 'blue' },
  { name: 'Mariana Costa', initials: 'MC', role: 'Auxiliar de loja', area: 'Praia Vermelha', rating: '4,8', skills: ['Organização', 'Estoque', 'Pontualidade'], status: 'Novo interesse', tone: 'peach' },
  { name: 'Rafael Oliveira', initials: 'RO', role: 'Atendente', area: 'Mambucaba', rating: '4,7', skills: ['Atendimento', 'Trabalho em equipe'], status: 'Em análise', tone: 'sage' },
]
