import { waLink } from '../lib/site'
import { WaIcon } from './WaButton'

// Botão flutuante — visível apenas no desktop (no mobile usamos a barra fixa inferior)
export default function WhatsAppFloat() {
  const handleClick = () => {
    try {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ event: 'whatsapp_click', wa_location: 'whatsapp_floating' })
    } catch (e) { /* noop */ }
  }

  return (
    <a
      href={waLink('geral')}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      data-wa="whatsapp_floating"
      aria-label="Falar no WhatsApp"
      className="hidden md:flex fixed bottom-7 right-7 z-50 group items-center gap-0 hover:gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-xl transition-all duration-300 h-14 pl-4 pr-4 hover:pr-6"
    >
      <WaIcon className="w-7 h-7 flex-shrink-0" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-[160px] whitespace-nowrap font-sans font-semibold text-[11px] tracking-[0.1em] uppercase transition-all duration-300">
        Falar no WhatsApp
      </span>
    </a>
  )
}
