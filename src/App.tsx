import { useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const phone = 'tel:+27824626755'
const email = 'mailto:zurcoconstruction@gmail.com'
const facebook = 'https://www.facebook.com/zurcoconstruction/'
const directions = 'https://www.google.com/maps/dir/?api=1&destination=29+Breda+St,+Louis+Trichardt,+0920,+South+Africa'
const wrap = 'mx-auto w-full px-5 sm:px-[5%]'
const button = 'inline-flex min-h-12 items-center justify-center rounded-sm px-5 py-2.5 text-base leading-tight font-semibold transition motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0'
const goldButton = `${button} bg-gold text-night hover:bg-[#ffd06a]`
const outlineButton = `${button} border-2 border-white text-white hover:bg-white hover:text-night`
const heading = 'font-display text-[42px] font-bold leading-[1.03] lg:text-[54px]'

const icons = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M7 6h11v11',
  phone: 'M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a13 13 0 0 1-6-6l2-2-2-5Z',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
  home: 'm3 10 9-7 9 7v10H3V10Zm6 10v-6h6v6',
  shop: 'M4 10v10h16V10M3 10l2-6h14l2 6M3 10c0 3 4 3 4 0 0 3 5 3 5 0 0 3 5 3 5 0 0 3 4 3 4 0M9 20v-5h6v5',
  pool: 'M7 13V5a2 2 0 0 1 4 0m3 8V5a2 2 0 0 1 4 0M7 9h7M2 16c2 0 2-2 5-2s3 2 5 2 3-2 5-2 3 2 5 2M2 21c2 0 2-2 5-2s3 2 5 2 3-2 5-2 3 2 5 2',
  check: 'm5 12 4 4L19 6',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm6 6 12 12M18 6 6 18',
  building: 'M4 21V7h8v14m0-18h8v18M2 21h20M7 11h2m-2 4h2m6-8h2m-2 4h2m-2 4h2',
  shield: 'm12 22 5-4c2-2 3-4 3-7V5l-8-3-8 3v6c0 3 1 5 3 7l5 4Zm-3-10 2 2 4-4',
  kitchen: 'M3 4h18v16H3zM3 10h18m-9 0v10M7 14h1m8 0h1M8 7h8',
}

function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]} /></svg>
}

function HomeMark() {
  return <span aria-hidden="true" className="mb-4 grid size-10 place-items-center rounded-full bg-white text-[#192630]"><svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M12 2.5 2 11h3v9h5v-5h4v5h5v-9h3z" /></svg></span>
}

type Photo = { file: string; title: string; alt: string }
const photos = {
  hero: { file: 'hero', title: 'Residential construction', alt: 'House with a stone wall and aloes' },
  deck: { file: 'deck', title: 'Swimming pools', alt: 'Pool with lounge deck and fire pit' },
  entrance: { file: 'entrance', title: 'Residential builds', alt: 'House entrance with a stone pillar' },
  kitchen: { file: 'kitchen', title: 'Kitchen fittings', alt: 'Fitted kitchen with granite tops' },
  crew: { file: 'crew', title: 'Work in progress', alt: 'Team working on a swimming pool' },
  site: { file: 'site', title: 'On site', alt: 'Man in a white hard hat on a building site' },
  block: { file: 'block', title: 'Commercial construction', alt: 'Double-storey block with exterior stairways' },
  night: { file: 'night', title: 'Pools after dark', alt: 'Lit pool at night beside a house' },
  stone: { file: 'stone', title: 'Pool water features', alt: 'Pool with a stacked stone water feature' },
  lit: { file: 'lit', title: 'Lit water features', alt: 'Swimming pool with illuminated water features at night' },
} satisfies Record<string, Photo>
const featured = [photos.entrance, photos.kitchen, photos.crew]

function Picture({ photo, className = '', eager = false, contain = false }: { photo: Photo; className?: string; eager?: boolean; contain?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span role="img" aria-label={photo.alt} className={`flex h-full w-full items-center justify-center bg-navy p-3 text-center text-sm font-semibold text-white ${className}`}>{photo.title} · Image unavailable</span>
    : <img src={`/images/${photo.file}.webp`} alt={photo.alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className={`h-full w-full ${contain ? 'object-contain' : 'object-cover'} ${className}`} />
}

const hex = '[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]'

function PhotoFrame({ photo, open, shape, eager, className = '' }: { photo: Photo; open: (photo: Photo) => void; shape: 'circle' | 'hex'; eager?: boolean; className?: string }) {
  return <button type="button" onClick={() => open(photo)} aria-label={`View image: ${photo.title}`} className={`group relative block cursor-pointer text-white ${shape === 'circle' ? 'aspect-square rounded-full' : 'aspect-[.9]'} ${className}`}>
    <span className={`absolute inset-0 block bg-white ${shape === 'circle' ? 'rounded-full' : hex}`} />
    <span className={`absolute inset-[4px] block overflow-hidden ${shape === 'circle' ? 'rounded-full' : hex}`}>
      <Picture photo={photo} eager={eager} className="transition-transform duration-300 group-hover:scale-105" />
    </span>
  </button>
}

function PhotoSection({ id, label, backdrop, inset, open, right = false, eager = false, children }: { id?: string; label: string; backdrop: Photo; inset: Photo; open: (photo: Photo) => void; right?: boolean; eager?: boolean; children: ReactNode }) {
  return <section id={id} tabIndex={id ? -1 : undefined} aria-labelledby={label} className="relative isolate overflow-hidden border-b-4 border-gold bg-night text-white">
    <div className="absolute inset-0 -z-20"><Picture photo={backdrop} eager={eager} className="object-center" /></div>
    <div className={`absolute inset-y-0 -z-10 bg-night/85 max-sm:inset-x-0 sm:w-[52%] ${right ? 'right-0' : 'left-0'}`} />
    <div className={`relative flex min-h-[540px] flex-col justify-center gap-8 px-5 py-12 sm:min-h-[640px] sm:px-[5%] lg:min-h-[680px] ${right ? 'sm:items-end' : 'sm:items-start'}`}>
      <div className={`w-full max-w-sm sm:w-[34%] sm:max-w-none lg:max-w-lg ${eager ? '' : 'scroll-lift'}`}>
        <HomeMark />
        {children}
      </div>
      <PhotoFrame photo={inset} open={open} shape="circle" eager={eager} className={`w-[min(50%,185px)] shrink-0 self-end sm:absolute sm:top-1/2 sm:w-[28%] sm:max-w-[285px] sm:-translate-x-1/2 sm:-translate-y-1/2 ${right ? 'sm:left-[48%]' : 'sm:left-[52%]'}`} />
    </div>
  </section>
}

const links = [['Our work', '#work'], ['Services', '#services'], ['Contact', '#contact']]
const services = [
  { title: 'Home building', icon: 'home', detail: 'New houses and general building work' },
  { title: 'Commercial construction', icon: 'building', detail: 'Construction for commercial properties' },
  { title: 'Shop fittings', icon: 'shop', detail: 'Fitting out shops and trading spaces' },
  { title: 'Insurance claims', icon: 'shield', detail: 'Building work for insurance claims' },
  { title: 'Kitchens', icon: 'kitchen', detail: 'Fitted kitchens for your property' },
  { title: 'Swimming pools', icon: 'pool', detail: 'Pools for your property' },
] as const

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null)
  const lightbox = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const menuToggle = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    if (activePhoto && !lightbox.current?.open) {
      lightbox.current?.showModal()
      closeButton.current?.focus()
    }
  }, [activePhoto])

  function openPhoto(photo: Photo) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setActivePhoto(photo)
  }

  return <div id="top">
    <div aria-hidden="true" className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-40 hidden h-1 origin-left bg-gold" />
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-gold focus:p-4 focus:text-night">Skip to content</a>
    <header className="relative z-20 bg-navy text-white">
      <div className={`${wrap} flex min-h-[60px] items-center justify-between gap-4`}>
        <a href="#top" className="inline-flex min-h-11 items-center text-2xl leading-tight font-semibold sm:text-3xl lg:text-4xl">Zurco Construction</a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 sm:flex">
          {links.map(([label, to]) => <a key={to} className="inline-flex min-h-11 items-center text-base hover:text-gold" href={to}>{label}</a>)}
        </nav>
        <button ref={menuToggle} type="button" className="grid size-11 shrink-0 cursor-pointer place-items-center text-white sm:hidden" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-controls="mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen} className="absolute inset-x-0 top-full border-t border-white/20 bg-navy px-5 pb-5 sm:hidden" onKeyDown={event => { if (event.key === 'Escape') { setMenuOpen(false); menuToggle.current?.focus() } }}>
        {links.map(([label, to]) => <a key={to} onClick={() => {
          setMenuOpen(false)
          document.getElementById(to.slice(1))?.focus({ preventScroll: true })
        }} className="flex min-h-12 items-center border-b border-white/20 text-base font-semibold" href={to}>{label}</a>)}
        <a href={phone} className={`${goldButton} mt-4`}>Call now</a>
      </nav>
    </header>

    <main id="main" tabIndex={-1}>
      <PhotoSection label="hero-title" backdrop={photos.hero} inset={photos.deck} open={openPhoto} eager>
        <h1 id="hero-title" className={heading}>Build your<br /><span className="hero-type inline-block">dream house</span></h1>
        <p className="mt-4 max-w-[280px] text-base leading-relaxed">Homes, commercial buildings, shop fittings and insurance claim work in Louis Trichardt.</p>
        <div className="mt-4 flex w-fit flex-col items-start">
          <a href="#contact" className="inline-flex min-h-11 items-end pb-1 font-semibold hover:underline">Contact us</a>
          <a href={phone} className="inline-flex min-h-11 items-start pt-1 underline underline-offset-2 hover:text-gold">+27 82 462 6755</a>
        </div>
        <a href={phone} className={`${goldButton} mt-1`}>Call now</a>
      </PhotoSection>

      <section className="bg-mustard py-12 text-brown sm:py-15" aria-labelledby="why-title">
        <div className="mx-auto mb-12 grid w-full max-w-[555px] grid-cols-2 justify-items-center gap-3 px-5 sm:mb-14 sm:gap-4">
          {featured.map((photo, i) => <PhotoFrame key={photo.file} photo={photo} open={openPhoto} shape="hex" className={`max-w-[240px] ${i === 2 ? 'col-span-2 w-[calc(50%_-_6px)] sm:w-[calc(50%_-_8px)]' : 'w-full'}`} />)}
        </div>
        <div className={`${wrap} scroll-lift grid max-w-[1220px] gap-8 sm:grid-cols-2 sm:gap-10 lg:gap-24`}>
          <div>
            <h2 id="why-title" className="inline-block rounded-xl bg-brown px-5 py-1 font-display text-[30px] leading-tight font-bold text-white">Why choose us</h2>
            <ul className="mt-6 space-y-5 text-base leading-relaxed">
              {['Rated 4,7 out of 5 on Google, from 3 reviews', 'We take on homes and commercial buildings', 'Find us at 29 Breda St, Louis Trichardt'].map(item => <li key={item} className="flex items-center gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-brown"><Icon name="check" size={15} /></span>{item}</li>)}
            </ul>
          </div>
          <div className="grid content-start gap-5 sm:pt-2">
            {[services[0], services[2], services[5]].map(item => <div key={item.title} className="flex items-center gap-4"><div className={`${hex} grid h-[62px] w-14 shrink-0 place-items-center bg-brown text-white`}><Icon name={item.icon} size={24} /></div><div><h3 className="font-display text-2xl leading-tight font-bold">{item.title}</h3><p className="text-base leading-relaxed">{item.detail}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="grid border-b-4 border-gold bg-night sm:min-h-[640px] sm:grid-cols-[52%_48%] lg:min-h-[680px]" aria-labelledby="site-title">
          <div className="scroll-lift flex flex-col items-start justify-center px-5 py-12 sm:pl-[9.6%]">
            <HomeMark />
            <h2 id="site-title" className={heading}>On site</h2>
            <p className="mt-4 max-w-[330px] text-base leading-relaxed">Have a building project in mind? Get in touch and tell us about it.</p>
            <a className={`${goldButton} mt-4`} href={phone}>Call 082 462 6755</a>
          </div>
          <div className="relative min-h-[350px] sm:min-h-0"><Picture photo={photos.site} className="absolute inset-0 object-[50%_32%]" /></div>
      </section>

      <PhotoSection id="work" label="work-title" backdrop={photos.block} inset={photos.night} open={openPhoto} right>
        <h2 id="work-title" className={heading}>See our work</h2>
        <p className="mt-4 max-w-[250px] text-base leading-relaxed">Homes, interiors and swimming pools.</p>
        <dl className="mt-5 grid max-w-[285px] grid-cols-2 gap-x-3 gap-y-4">
          {[['4,7', 'Google rating'], ['3', 'Google reviews'], ['140+', 'Facebook followers']].map(([value, label], index) => <div key={label} className={`flex flex-col ${index === 2 ? 'col-span-2' : ''}`}><dt className="text-base">{label}</dt><dd className="order-first font-display text-[44px] leading-none font-bold text-gold">{value}</dd></div>)}
        </dl>
        <a href={facebook} target="_blank" rel="noreferrer" className={`${goldButton} mt-5`}>More on Facebook</a>
      </PhotoSection>

      <PhotoSection id="services" label="services-title" backdrop={photos.stone} inset={photos.lit} open={openPhoto}>
        <h2 id="services-title" className={heading}>What we do</h2>
        <ul className="mt-4 max-w-[280px] text-base font-semibold">{services.map(({ title }) => <li key={title} className="border-t-2 border-gold py-2.5">{title}</li>)}</ul>
        <a className={`${goldButton} mt-4`} href="#contact">Get in touch</a>
      </PhotoSection>

      <PhotoSection id="contact" label="contact-title" backdrop={photos.deck} inset={photos.entrance} open={openPhoto} right>
        <h2 id="contact-title" className={heading}>Contact us</h2>
        <address className="mt-4 flex max-w-[330px] flex-col items-start text-base leading-relaxed not-italic">
          <span>29 Breda St, Louis Trichardt, 0920</span>
          <a href={phone} className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-gold">+27 82 462 6755</a>
          <a href={email} className="inline-flex min-h-11 max-w-full items-center underline underline-offset-2 hover:text-gold"><span className="[overflow-wrap:anywhere]">zurcoconstruction@gmail.com</span></a>
        </address>
        <aside className="mt-3 max-w-[330px]"><h3 className="text-base font-semibold">Before you build a new home</h3><p className="mt-1 text-base leading-relaxed">Check that your builder is registered with the NHBRC, and that your home is enrolled with the NHBRC at least 15 days before construction starts.</p></aside>
        <div className="mt-4 flex flex-wrap gap-3 sm:flex-col sm:items-start">
          <a href={`${email}?subject=Building%20enquiry`} className={goldButton}>Email us</a>
          <a href={directions} target="_blank" rel="noreferrer" className={outlineButton}>Get directions</a>
        </div>
      </PhotoSection>
    </main>

    <footer className="bg-brown text-white">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 py-4 text-base`}>
        <a className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-gold" href={phone}>+27 82 462 6755</a>
        <a className="inline-flex min-h-11 items-center break-all underline underline-offset-2 hover:text-gold" href={email}>zurcoconstruction@gmail.com</a>
        <a className="inline-flex min-h-11 items-center hover:text-gold" href={directions} target="_blank" rel="noreferrer">29 Breda St, Louis Trichardt, 0920</a>
        <p className="mt-1 w-full border-t border-white/25 pt-4 text-sm">Built by <span className="font-semibold">Nemukula Ndivhuwo</span></p>
      </div>
    </footer>

    <dialog ref={lightbox} aria-labelledby="photo-title" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }} onClose={() => { setActivePhoto(null); opener.current?.focus() }} className="fixed inset-0 m-auto w-[min(92vw,840px)] max-w-none overflow-auto bg-night text-white backdrop:bg-black/80">
      {activePhoto && <div className="p-3 sm:p-5"><div className="mb-2 flex items-center justify-between gap-3"><h2 id="photo-title" className="font-display text-2xl font-bold">{activePhoto.title}</h2><button ref={closeButton} type="button" aria-label="Close image" onClick={() => lightbox.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center hover:bg-white/15"><Icon name="close" /></button></div><div className="max-h-[70vh] overflow-hidden"><Picture key={activePhoto.file} photo={activePhoto} eager contain className="max-h-[70vh]" /></div></div>}
    </dialog>
  </div>
}
