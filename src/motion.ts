import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { get, all, click, listen, signal, press, storeLocal, loadLocal } from './dom'
import { snow } from './snow'
gsap.registerPlugin(ScrollTrigger)
gsap.ticker.lagSmoothing(0)
ScrollTrigger.config({ ignoreMobileResize: true })

function words() {
  for (const h of all('h2[data-motion-text]')) {
    h.setAttribute('aria-label', h.textContent || '')
    const walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT)
    const nodes: Node[] = []
    while (walk.nextNode()) nodes.push(walk.currentNode)
    for (const node of nodes) {
      const parts = (node.textContent || '').split(/(\s+)/u).map((s) => {
        if (!s.trim()) return document.createTextNode(s)
        const span = document.createElement('span')
        span.className = 'word'
        span.textContent = s
        return span
      })
      const frag = document.createDocumentFragment()
      frag.append(...parts)
      node.parentNode?.replaceChild(frag, node)
    }
  }
}
function pins() {
  const magic = get('.magic-pin'),
    symbols = get('.symbols-pin')
  magic.classList.add('pinned')
  if (magic.scrollHeight > innerHeight + 2) magic.classList.remove('pinned')
  else {
    const scenes = gsap.timeline({
      scrollTrigger: {
        trigger: '#christmas-magic',
        pin: magic,
        start: 'top top',
        end: () => '+=' + Math.round(innerHeight * 2.15),
        scrub: 0.72,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 2,
      },
    })
    all('.scenes figure').forEach((slide, i) => {
      if (i) {
        scenes.from(
          slide,
          { clipPath: 'inset(93% 0 0 0)', opacity: 0, duration: 0.79, ease: 'power1.inOut' },
          i - 0.65,
        )
        scenes.from(
          slide.querySelector('figcaption'),
          { opacity: 0, y: 18, duration: 0.48, ease: 'power2.out' },
          i - 0.17,
        )
      }
      scenes.fromTo(
        slide.querySelector('img'),
        { scale: 1.085 },
        { scale: 1, duration: 1.3, ease: 'none' },
        Math.max(0, i - 0.65),
      )
    })
    scenes.fromTo(
      '.magic-index b',
      { scaleX: 0.25 },
      { scaleX: 1, ease: 'none', duration: scenes.duration() },
      0,
    )
  }
  symbols.classList.add('pinned')
  if (symbols.scrollHeight > innerHeight + 2) {
    symbols.classList.remove('pinned')
    return
  }
  const strip = get('.strip'),
    track = get('.gallery')
  const travel = () => Math.max(0, strip.scrollWidth - track.clientWidth)
  gsap
    .timeline({
      defaults: { ease: 'none', duration: 1 },
      scrollTrigger: {
        trigger: '#symbols',
        pin: symbols,
        start: 'top top',
        end: () => '+=' + Math.ceil(travel() * 1.13),
        scrub: 0.64,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 1,
      },
    })
    .to(strip, { x: () => -travel() }, 0)
    .from('.strip-progress i', { scaleX: 0.07 }, 0)
}
function animate(first: boolean, wide: boolean, local: AbortSignal) {
  if (wide) {
    pins()
    // Let the browser defer the nine large paintings until the gallery approaches.
    const gallery = get('.symbols-pin')
    if (gallery.classList.contains('pinned') && 'IntersectionObserver' in window) {
      const observer=new IntersectionObserver(([entry])=>gallery.classList.toggle('nearby',entry.isIntersecting),{rootMargin:'1000px 0px'})
      observer.observe(gallery)
      local.addEventListener('abort',()=>{observer.disconnect();gallery.classList.remove('nearby')},{once:true})
    }
  }
  if (first && scrollY < 80) {
    gsap
      .timeline({ defaults: { duration: 0.78, ease: 'power3.out' } })
      .from('#home .vista', { opacity: 0.52 }, 0)
      .from('.lights', { opacity: 0 }, 0.08)
      .from('.year', { opacity: 0, y: 14 }, 0.15)
      .from('.caps', { yPercent: 112 }, 0.22)
      .from('.handwriting span', { yPercent: 112, duration: 0.94 }, 0.34)
      .from('.hero-intro p', { opacity: 0, y: 12, stagger: 0.07 }, 0.59)
      .from('#open-gift', { opacity: 0, y: 15 }, 0.77)
      .from('.footnote', { opacity: 0, y: 10 }, 0.96)
  }
  gsap
    .timeline({ scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true } })
    .to('#home .vista', { scale: 1.06, yPercent: 11, ease: 'none' }, 0)
    .to('.hero-copy', { yPercent: -18, opacity: 0, ease: 'power1.in' }, 0)
    .to('.pine', { yPercent: -38, ease: 'none' }, 0)
  for (const section of all('[data-parallax-section]')) {
    gsap.fromTo(
      section.querySelector('.vista'),
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
  }
  for (const title of all('[data-motion-text]')) {
    gsap.from(title.querySelectorAll('.word'), {
      opacity: 0,
      yPercent: 35,
      stagger: 0.042,
      ease: 'power3.out',
      duration: 0.72,
      scrollTrigger: { trigger: title, start: 'top 93%', once: true },
    })
  }
  for (const el of all('[data-reveal],.strip:not(.pinned .strip) article,.magic-pin:not(.pinned) figure')) {
    gsap.from(el, {
      opacity: 0,
      y: 24,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 95%', once: true },
    })
  }
  const prints = all('.print:not([hidden]) figure')
  const columns = matchMedia('(max-width:980px)').matches ? 2 : 4
  for (let i = 0; i < prints.length; i += columns) {
    const row = prints.slice(i, i + columns)
    gsap.from(row, {
      clipPath: 'inset(0% 0% 100% 0%)',
      rotation: -2,
      y: 25,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: 'power3.out',
      clearProps: 'clipPath,opacity,transform',
      scrollTrigger: { trigger: row[0].parentElement, start: 'top 96%', once: true },
    })
  }
  gsap.to('.bulbs i', {
    opacity: 0.96,
    scale: 1.47,
    ease: 'sine.inOut',
    duration: 1.6,
    yoyo: true,
    repeat: -1,
    stagger: 0.09,
    scrollTrigger: { trigger: '#wish', toggleActions: 'play pause resume pause' },
  })
  if (wide) {
    const shift = gsap.quickTo('.lights', 'x', { duration: 1.1, ease: 'power2.out' })
    const tilt = gsap.quickTo('.pine', 'rotation', { duration: 1.2, ease: 'power2.out' })
    get('#home').addEventListener(
      'pointermove',
      (e) => {
        const delta = e.clientX / innerWidth - 0.5
        shift(delta * 29)
        tilt(-20 + delta * 3)
      },
      { signal: local },
    )
    for (const element of all('[data-magnetic]')) {
      const x = gsap.quickTo(element, 'x', { duration: 0.38, ease: 'power3.out' })
      const y = gsap.quickTo(element, 'y', { duration: 0.38, ease: 'power3.out' })
      element.addEventListener(
        'pointermove',
        (e) => {
          const rect = element.getBoundingClientRect()
          x((e.clientX - rect.left - rect.width / 2) * 0.05)
          y((e.clientY - rect.top - rect.height / 2) * 0.1)
        },
        { signal: local },
      )
      element.addEventListener(
        'pointerleave',
        () => {
          x(0)
          y(0)
        },
        { signal: local },
      )
    }
  }
}
export function motion() {
  words()
  const system = matchMedia('(prefers-reduced-motion: reduce)')
  const desktop = matchMedia(
    '(min-width:981px) and (min-height:640px) and (hover:hover) and (pointer:fine)',
  )
  const snowState = snow()
  let quiet = system.matches || loadLocal('reduced') === 'yes',
    lenis: Lenis | undefined,
    scene: gsap.Context | undefined,
    local = new AbortController()
  let pending = 0,
    refreshTimer = 0,
    first = true,
    lastWidth = innerWidth,
    lastHeight = innerHeight
  const tick = (time: number) => lenis?.raf(time * 1000)
  function teardown() {
    local.abort()
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = undefined
    scene?.revert()
    scene = undefined
    for (const el of all('.pinned')) el.classList.remove('pinned')
  }
  function modal() {
    if (document.querySelector('dialog[open]')) lenis?.stop()
    else lenis?.start()
    snowState(quiet)
  }
  function refresh() {
    ScrollTrigger.refresh()
    lenis?.resize()
    measure()
  }
  function delayedRefresh() {
    clearTimeout(refreshTimer)
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(true), 160)
  }
  type Place = { el: HTMLElement; ratio: number }
  let place: Place | undefined
  function build(anchor?: Place) {
    // Preserve the reader's place when changing between pinned and native layouts.
    const chapters = all('main>section,.countdown')
    const before =
      anchor?.el ?? chapters.filter((el) => el.getBoundingClientRect().top < innerHeight * 0.35).at(-1)
    const fraction =
      anchor?.ratio ?? (before ? -before.getBoundingClientRect().top / before.offsetHeight : 0)
    teardown()
    document.documentElement.classList.toggle('quiet', quiet)
    press('#reduce', quiet)
    local = new AbortController()
    if (!quiet) {
      if (desktop.matches) {
        lenis = new Lenis({ autoRaf: false, lerp: 0.08, smoothWheel: true })
        lenis.on('scroll', ScrollTrigger.update)
        gsap.ticker.add(tick)
      }
      scene = gsap.context(() => animate(first, desktop.matches, local.signal))
    }
    refresh()
    if (before && !first) {
      jump(before.getBoundingClientRect().top + scrollY + fraction * before.offsetHeight, true)
      progress()
    }
    first = false
    modal()
  }
  function jump(y: number, instant: boolean) {
    if (lenis) lenis.scrollTo(y, { immediate: instant, duration: 0.95, easing: (t) => 1 - (1 - t) ** 3 })
    else window.scrollTo({ top: y, behavior: instant || quiet ? 'instant' : 'smooth' })
  }
  function go(id: string, instant = false) {
    clearTimeout(refreshTimer)
    const dest = document.getElementById(id)
    if (!dest || !dest.matches('main>section')) return
    jump(dest.getBoundingClientRect().top + scrollY, instant)
  }
  const header = get('header')
  const chapters = all('main>section,.countdown')
  // Read section geometry only at layout boundaries, never on a wheel tick.
  let bounds: { el: HTMLElement; top: number; height: number }[] = []
  function measure() {
    const y = scrollY
    bounds = chapters.map((el) => {
      const r = el.getBoundingClientRect()
      return { el, top: r.top + y, height: r.height }
    })
    progress()
  }
  function progress() {
    const y = Math.max(0, scrollY)
    if (innerWidth === lastWidth && innerHeight === lastHeight) {
      const current = bounds.findLast((item) => item.top < y + lastHeight * 0.35)
      if (current) place = { el: current.el, ratio: (y - current.top) / current.height }
    }
    header.classList.toggle('scrolled', y > 55)
  }
  ScrollTrigger.addEventListener('refresh', measure)
  signal.addEventListener('abort', () => ScrollTrigger.removeEventListener('refresh', measure))
  listen(window, 'scroll', progress)
  listen(window, 'resize', () => {
    clearTimeout(pending)
    clearTimeout(refreshTimer)
    const anchor = place
    pending = window.setTimeout(() => {
      const reflow =
        innerWidth !== lastWidth ||
        (desktop.matches && innerHeight !== lastHeight) ||
        (desktop.matches !== !!lenis && !quiet)
      lastWidth = innerWidth
      lastHeight = innerHeight
      if (reflow) build(anchor)
      else refresh()
    }, 200)
  })
  listen(system, 'change', () => {
    quiet = system.matches || loadLocal('reduced') === 'yes'
    build()
  })
  click('#reduce', () => {
    quiet = !quiet
    storeLocal('reduced', quiet ? 'yes' : 'no')
    build()
  })
  for (const link of all<HTMLAnchorElement>('a[href^="#"]')) {
    listen(link, 'click', (event) => {
      const mouse = event as MouseEvent
      if (mouse.metaKey || mouse.ctrlKey || mouse.shiftKey || mouse.altKey) return
      event.preventDefault()
      const dest = get(link.hash)
      dest.tabIndex = -1
      dest.focus({ preventScroll: true })
      if (location.hash !== link.hash) history.pushState(null, '', link.hash)
      go(link.hash.slice(1))
    })
  }
  listen(window, 'hashchange', () => go(location.hash.slice(1) || 'home', true))
  listen(document, 'visibilitychange', () => {
    document.documentElement.classList.toggle('paused', document.hidden)
    if (document.hidden) gsap.globalTimeline.pause()
    else {
      gsap.globalTimeline.resume()
      delayedRefresh()
    }
  })
  signal.addEventListener('abort', () => {
    clearTimeout(pending)
    clearTimeout(refreshTimer)
    teardown()
  })
  build()
  const hash = location.hash
  let moved = false
  for (const event of ['wheel', 'touchstart', 'keydown', 'pointerdown'])
    listen(window, event, () => {
      moved = true
    })
  document.fonts.ready.then(() => {
    if (signal.aborted) return
    refresh()
    if (hash && !moved && location.hash === hash) go(hash.slice(1), true)
  })
  listen(window, 'load', delayedRefresh)
  // CSS reserves all image geometry. Decoding a lazy image during navigation
  // must not interrupt native scrolling with a synchronous re-measurement.
  return { refresh, modal, go, quiet: () => quiet }
}
export type Motion = ReturnType<typeof motion>
