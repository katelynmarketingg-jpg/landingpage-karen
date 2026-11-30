import { waLink } from '../lib/site'
import { WaIcon } from './WaButton'

// Barra fixa inferior — apenas no mobile (md:hidden)
export default function MobileWaBar() {
  const handleClick = () => {
    try {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ event: 'whatsapp_click', wa_location: 'whatsapp_mobile_bar' })
    } catch (e) { /* noop */ }
  }

  return (
    <div
      className="md:hidden fixed left-0 right-0 bottom-0 z-50 bg-ink/95 backdrop-blur-xl border-t border-white/10 px-4 pt-3"
      style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
    >
      <a
        href={waLink('geral')}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        data-wa="whatsapp_mobile_bar"
        aria-label="Falar no WhatsApp"
        className="flex items-center justify-center gap-2.5 w-full bg-[#25D366] active:bg-[#20bd5a] text-white font-sans font-bold text-[13px] tracking-[0.08em] uppercase rounded-md"
        style={{ height: '54px' }}
      >
        <WaIcon className="w-5 h-5" />
        Falar no WhatsApp
      </a>
    </div>
  )
}
