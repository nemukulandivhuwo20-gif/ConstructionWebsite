import { useLayoutEffect, useRef, useState } from 'react'

const phone = 'tel:+27824626755'
const email = 'mailto:zurcoconstruction@gmail.com'
const facebook = 'https://www.facebook.com/zurcoconstruction/'
const directions = 'https://www.google.com/maps/search/?api=1&query=29+Breda+St,+Louis+Trichardt,+0920'
const wrap = 'mx-auto w-full max-w-[1360px] px-5 sm:px-9 lg:px-14'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 px-5 py-2.5 text-sm font-bold transition-colors'
const limeButton = `${button} bg-lime text-forest hover:bg-[#e5ff91]`
const darkButton = `${button} bg-forest text-white hover:bg-[#304637]`
const heading = 'font-display text-4xl font-bold leading-[1.02] tracking-[-.055em] sm:text-5xl lg:text-[58px]'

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

function Brand() {
  return <a href="#top" className="inline-flex min-h-11 items-center gap-3 text-white" aria-label="Zurco Construction home">
    <svg aria-hidden="true" viewBox="0 0 44 44" width="41" height="41" fill="none"><rect width="44" height="44" rx="2" fill="#d5f573"/><path d="M9 19 22 9l13 10M12 22h19L13 34h19" stroke="#16251d" strokeWidth="3" strokeLinecap="square" strokeLinejoin="round"/></svg>
    <span className="flex flex-col"><span className="font-display text-[24px] leading-[.92] font-extrabold tracking-[.055em]">ZURCO</span><span className="mt-1 text-xs leading-none font-semibold tracking-[.12em]">CONSTRUCTION</span></span>
  </a>
}

function Eyebrow({ children, dark = false }: { children: string; dark?: boolean }) {
  return <div className={`mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-[.15em] ${dark ? 'text-lime' : 'text-[#43533b]'}`}><span aria-hidden="true" className={`h-[2px] w-6 ${dark ? 'bg-lime' : 'bg-[#557444]'}`} />{children}</div>
}

type Photo = { file: string; title: string; alt: string }
const photos = {
  hero: { file: 'hero', title: 'Residential construction', alt: 'Modern house with a stone wall and aloes at dusk' },
  deck: { file: 'deck', title: 'Swimming pools', alt: 'Pool with lounge deck and fire pit' },
  entrance: { file: 'entrance', title: 'Residential builds', alt: 'House entrance with a stone pillar' },
  kitchen: { file: 'kitchen', title: 'Kitchen fittings', alt: 'Fitted kitchen with granite tops' },
  crew: { file: 'crew', title: 'Work in progress', alt: 'Team working on a swimming pool' },
  site: { file: 'site', title: 'On site', alt: 'Man in a white hard hat on a building site' },
  block: { file: 'block', title: 'Commercial construction', alt: 'Double-storey block with exterior stairways' },
  night: { file: 'night', title: 'Pools after dark', alt: 'Lit pool at night beside a house' },
  stone: { file: 'stone', title: 'Pool water features', alt: 'Pool with a stacked stone water feature' },
} satisfies Record<string, Photo>
const featured = [photos.deck, photos.entrance, photos.kitchen, photos.crew]
const gallery = [photos.block, photos.night, photos.stone]

function Picture({ photo, className = '', eager = false, contain = false }: { photo: Photo; className?: string; eager?: boolean; contain?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role="img" aria-label={photo.alt} className={`flex h-full w-full items-center justify-center gap-2 bg-[#304435] p-5 text-center text-sm font-semibold text-white ${className}`}><Icon name="building" />{photo.title} · Image unavailable</div>
    : <img src={`/images/${photo.file}.webp`} alt={photo.alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className={`h-full w-full ${contain ? 'object-contain' : 'object-cover'} ${className}`} />
}

function PhotoCard({ photo, open, eager = false }: { photo: Photo; open: (photo: Photo) => void; eager?: boolean }) {
  return <button type="button" onClick={() => open(photo)} aria-label={`View image: ${photo.title}`} className="group relative isolate block aspect-[1.52] w-full cursor-pointer overflow-hidden bg-[#304435] text-left text-white sm:aspect-[1.72]">
    <Picture photo={photo} eager={eager} className="transition-transform duration-500 group-hover:scale-[1.04]" />
    <span className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black via-black/65 to-transparent" />
    <span className="absolute inset-x-0 bottom-0 flex min-h-12 items-center justify-between gap-2 px-3 py-2 text-sm font-bold sm:px-4"><span>{photo.title}</span><Icon name="diagonal" size={16} /></span>
  </button>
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
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-lime focus:p-4">Skip to content</a>
    <header className="relative z-20 bg-forest text-white">
      <div className={`${wrap} flex min-h-[76px] items-center justify-between gap-4`}>
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {links.map(([label, to]) => <a key={to} className="inline-flex min-h-11 items-center text-sm font-semibold hover:text-lime" href={to}>{label}</a>)}
        </nav>
        <a href={phone} className={`${limeButton} hidden md:inline-flex`}><Icon name="phone" size={17} /> Call now</a>
        <button ref={menuToggle} type="button" className="grid size-11 cursor-pointer place-items-center text-white md:hidden" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-controls="mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen} className="absolute inset-x-0 top-full border-t border-white/20 bg-forest px-5 pb-5 md:hidden" onKeyDown={event => { if (event.key === 'Escape') { setMenuOpen(false); menuToggle.current?.focus() } }}>
        {links.map(([label, to]) => <a key={to} onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center border-b border-white/20 text-sm font-semibold" href={to}>{label}</a>)}
        <a href={phone} className={`${limeButton} mt-4`}><Icon name="phone" size={17} /> Call now</a>
      </nav>
    </header>

    <main id="main">
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-forest text-white">
        <div className="absolute inset-0 -z-20"><Picture photo={photos.hero} eager className="object-[61%_50%] lg:object-center" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101c16]/95 via-[#101c16]/75 to-[#101c16]/25 lg:via-[#101c16]/50 lg:to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101c16]/65 via-transparent to-transparent" />
        <div className={`${wrap} flex min-h-[545px] items-center pt-14 pb-[104px] sm:min-h-[570px] lg:min-h-[589px]`}>
          <div className="max-w-[680px]">
            <Eyebrow dark>Louis Trichardt, Limpopo</Eyebrow>
            <h1 id="hero-title" className="font-display text-[clamp(3.5rem,7.15vw,6.8rem)] leading-[.93] font-bold tracking-[-.064em]">Build your<br />dream house<span className="text-lime">.</span></h1>
            <p className="mt-6 max-w-[410px] text-base leading-relaxed text-[#f0f2ec] sm:text-lg">Homes, commercial buildings, shop fittings and insurance claim work in Louis Trichardt.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="#contact" className={limeButton}>Contact us <Icon name="arrow" size={18} /></a>
              <a href={phone} className="inline-flex min-h-12 items-center gap-2.5 text-sm font-bold hover:text-lime"><Icon name="phone" size={17} /> +27 82 462 6755</a>
            </div>
          </div>
        </div>
      </section>

      <div className={`${wrap} relative -mt-[52px]`}>
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-4">
          {featured.map(photo => <PhotoCard key={photo.file} photo={photo} open={openPhoto} eager />)}
        </div>
      </div>

      <section className={`${wrap} py-16 sm:py-24`} aria-labelledby="why-title">
        <div className="grid gap-9 lg:grid-cols-[.78fr_1.22fr] lg:gap-16">
          <div>
            <Eyebrow>Built local</Eyebrow>
            <h2 id="why-title" className={heading}>Why choose us</h2>
            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-muted">
              {['Rated 4,7 out of 5 on Google, from 3 reviews', 'We take on homes and commercial buildings', 'Find us at 29 Breda St, Louis Trichardt'].map(item => <li key={item} className="flex items-start gap-3"><span className="mt-0.5 grid size-5 shrink-0 place-items-center bg-[#e4edce] text-forest"><Icon name="check" size={14} /></span>{item}</li>)}
            </ul>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[services[0], services[2], services[5]].map(item => <div key={item.title} className="border border-line bg-[#fdfcf8] p-5 lg:p-6"><div className="mb-5 grid size-11 place-items-center bg-[#e9efd9] text-forest"><Icon name={item.icon} size={23} /></div><h3 className="font-display text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-forest text-white" aria-labelledby="site-title">
        <div className="mx-auto grid max-w-[1600px] md:grid-cols-2">
          <div className="min-h-[255px] md:min-h-[405px]"><Picture photo={photos.site} /></div>
          <div className="flex flex-col items-start justify-center px-5 py-12 sm:px-10 lg:px-18">
            <Eyebrow dark>From the ground up</Eyebrow>
            <h2 id="site-title" className={heading}>On site<span className="text-lime">.</span></h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-[#e0e8df]">Have a building project in mind? Get in touch and tell us about it.</p>
            <a className={`${limeButton} mt-7`} href={phone}><Icon name="phone" size={17} /> Call 082 462 6755</a>
          </div>
        </div>
      </section>

      <section id="work" className={`${wrap} scroll-mt-6 py-16 sm:py-24`} aria-labelledby="work-title">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div><Eyebrow>Spaces we build</Eyebrow><h2 id="work-title" className={heading}>See our work</h2><p className="mt-4 text-base text-muted">Homes, interiors and swimming pools.</p></div>
          <a href={facebook} target="_blank" rel="noreferrer" className={`${button} border border-forest hover:bg-[#e9efd9]`}>More on Facebook <Icon name="diagonal" size={17} /></a>
        </div>
        <div className="grid gap-4 md:grid-cols-3">{gallery.map(photo => <PhotoCard key={photo.file} photo={photo} open={openPhoto} />)}</div>
        <p className="mt-3 text-sm text-muted">Illustrative imagery. Visit Facebook to see Zurco’s projects.</p>
        <dl className="mt-10 grid grid-cols-3 border-y border-line py-6 text-center sm:py-8">
          {[['4,7', 'Google rating'], ['3', 'Google reviews'], ['140+', 'Facebook followers']].map(([value, label], i) => <div key={label} className={i ? 'border-l border-line px-1' : 'px-1'}><dt className="text-sm font-semibold text-muted">{label}</dt><dd className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl">{value}</dd></div>)}
        </dl>
      </section>

      <section id="services" className="scroll-mt-5 bg-[#e9eddf] py-16 sm:py-24" aria-labelledby="services-title">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[.73fr_1.27fr]`}>
          <div><Eyebrow>Our services</Eyebrow><h2 id="services-title" className={heading}>What we do</h2><a className={`${darkButton} mt-6`} href="#contact">Get in touch <Icon name="arrow" size={18} /></a></div>
          <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">{services.map(({ title, icon, detail }) => <li key={title} className="flex min-w-0 items-start gap-4 bg-[#f9faf4] p-5"><span className="grid size-10 shrink-0 place-items-center bg-[#e9efd9]"><Icon name={icon} size={22} /></span><div><h3 className="font-display text-lg leading-tight font-bold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{detail}</p></div></li>)}</ul>
        </div>
      </section>

      <section id="contact" className={`${wrap} scroll-mt-5 py-16 sm:py-24`} aria-labelledby="contact-title">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Let’s talk building</Eyebrow>
            <h2 id="contact-title" className={heading}>Contact us</h2>
            <address className="mt-5 flex flex-col items-start text-base font-medium not-italic">
              <a href={directions} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-3 hover:underline"><Icon name="pin" />29 Breda St, Louis Trichardt, 0920</a>
              <a href={phone} className="inline-flex min-h-11 items-center gap-3 hover:underline"><Icon name="phone" />+27 82 462 6755</a>
              <a href={email} className="inline-flex min-h-11 max-w-full items-center gap-3 hover:underline"><Icon name="mail" /><span className="break-all">zurcoconstruction@gmail.com</span></a>
            </address>
            <div className="mt-6 flex flex-wrap gap-3"><a href={`${email}?subject=Building%20enquiry`} className={darkButton}>Email us <Icon name="arrow" size={17} /></a><a href={directions} target="_blank" rel="noreferrer" className={`${button} border border-forest hover:bg-[#e9efd9]`}>Get directions <Icon name="diagonal" size={17} /></a></div>
            <aside className="mt-8 border-l-2 border-[#557444] bg-[#eeeee5] p-5"><h3 className="font-display text-base font-bold">Before you build a new home</h3><p className="mt-2 text-sm leading-relaxed text-muted">Check that your builder is registered with the NHBRC, and that your home is enrolled with the NHBRC at least 15 days before construction starts.</p></aside>
          </div>
          <div className="min-h-[260px] overflow-hidden"><Picture photo={photos.entrance} /></div>
        </div>
      </section>
    </main>

    <footer className="bg-forest text-white">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-7 gap-y-4 py-8`}>
        <Brand />
        <div className="flex flex-wrap items-center gap-x-6 text-sm text-[#e0e8df]">
          <a className="inline-flex min-h-11 items-center hover:text-lime" href={phone}>+27 82 462 6755</a>
          <a className="inline-flex min-h-11 items-center break-all hover:text-lime" href={email}>zurcoconstruction@gmail.com</a>
          <a className="inline-flex min-h-11 items-center hover:text-lime" href={directions} target="_blank" rel="noreferrer">29 Breda St, Louis Trichardt, 0920</a>
        </div>
      </div>
    </footer>

    <dialog ref={lightbox} aria-labelledby="photo-title" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }} onClose={() => { setActivePhoto(null); opener.current?.focus() }} className="fixed inset-0 m-auto w-[min(92vw,840px)] max-w-none overflow-auto bg-forest text-white backdrop:bg-black/80">
      {activePhoto && <div className="p-3 sm:p-5"><div className="mb-2 flex items-center justify-between gap-3"><h2 id="photo-title" className="font-display text-lg font-bold">{activePhoto.title}</h2><button ref={closeButton} type="button" aria-label="Close image" onClick={() => lightbox.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center hover:bg-white/15"><Icon name="close" /></button></div><div className="max-h-[70vh] overflow-hidden"><Picture key={activePhoto.file} photo={activePhoto} eager contain className="max-h-[70vh]" /></div><p className="mt-3 text-sm text-[#e0e8df]">Illustrative image</p></div>}
    </dialog>
  </div>
}
