// Configuração central do site — dados reais da Karen do Nascimento Advocacia Criminal
// Ajuste aqui se algum dado mudar (telefone, e-mail, endereço, redes).

export const PHONE = '5551981795598' // (51) 98179-5598
export const PHONE_DISPLAY = '(51) 98179-5598'
export const EMAIL = 'contato@karennascimento.adv.br'
export const INSTAGRAM = 'https://www.instagram.com/kn.advocaciacriminal/'
export const INSTAGRAM_HANDLE = '@kn.advocaciacriminal'

export const ADDRESS = {
  line: 'Av. Rubem Berta, 1756 — Sala 203 — Centro, Tramandaí/RS',
  cep: '95590-000',
  maps:
    'https://www.google.com/maps/search/?api=1&query=Av.+Rubem+Berta,+1756+-+Sala+203+-+Centro,+Tramanda%C3%AD+-+RS,+95590-000',
}

// Mensagens iniciais do WhatsApp por contexto (editáveis pelo usuário no app)
export const WA_MESSAGES = {
  geral: 'Olá! Encontrei o escritório pelo site e gostaria de informações sobre atendimento criminal.',
  flagrante: 'Olá! Gostaria de informações sobre atendimento relacionado a uma prisão em flagrante.',
  maria_penha: 'Olá! Gostaria de informações sobre atendimento relacionado à Lei Maria da Penha.',
  intimacao: 'Olá! Recebi uma intimação e gostaria de informações sobre atendimento jurídico.',
  transito: 'Olá! Gostaria de informações sobre atendimento relacionado a crime de trânsito.',
}

// Monta o link wa.me com a mensagem contextual
export function waLink(messageKey = 'geral') {
  const msg = WA_MESSAGES[messageKey] || WA_MESSAGES.geral
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`
}

// Cidades atendidas no Litoral Norte Gaúcho (atendimento regional, não unidades físicas)
export const CIDADES = [
  'Tramandaí',
  'Imbé',
  'Osório',
  'Cidreira',
  'Capão da Canoa',
  'Xangri-lá',
  'Balneário Pinhal',
  'Torres',
]
