import { useEffect, useRef, useState } from 'react'

let AC
export function blip(f) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)()
    const o = AC.createOscillator(), g = AC.createGain()
    o.type = 'square'; o.frequency.value = f; g.gain.value = 0.04
    o.connect(g); g.connect(AC.destination); o.start()
    g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + 0.12); o.stop(AC.currentTime + 0.12)
  } catch { /* sem áudio: tudo bem */ }
}

// entrada suave ao rolar: devolve props para espalhar no elemento
export function useReveal(delay = 0) {
  const ref = useRef(null)
  const [st, setSt] = useState({ cls: 'reveal', done: false })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { setSt({ cls: 'in', done: true }); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSt({ cls: 'reveal in', done: false }); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const onTransitionEnd = (e) => {
    if (e.target === e.currentTarget && e.propertyName === 'opacity') setSt({ cls: 'in', done: true })
  }
  return { ref, cls: st.cls, delayStyle: delay && !st.done ? { transitionDelay: `${delay}s` } : undefined, onTransitionEnd }
}

export function useTypewriter(phrases) {
  const [text, setText] = useState('')
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setText(phrases[0]); return }
    let i = 0, j = 0, d = 0, id
    const tick = () => {
      const s = phrases[i]
      let w = d ? 35 : 70
      j += d ? -1 : 1
      setText(s.slice(0, j))
      if (!d && j === s.length) { d = 1; w = 1500 } else if (d && j === 0) { d = 0; i = (i + 1) % phrases.length; w = 300 }
      id = setTimeout(tick, w)
    }
    id = setTimeout(tick, 500)
    return () => clearTimeout(id)
  }, [phrases])
  return text
}

// destaca no menu a seção que está no meio da tela
export function useActive(ids) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [ids])
  return active
}

// camadas com data-d seguem o mouse com interpolação (só em dispositivos com mouse)
export function useParallax(ref) {
  useEffect(() => {
    if (!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return
    const L = [...ref.current.querySelectorAll('[data-d]')]
    let tx = 0, ty = 0, cx = 0, cy = 0, run = false, id
    const fr = () => {
      cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07
      L.forEach((l) => { l.style.transform = `translate3d(${(cx * l.dataset.d).toFixed(2)}px,${(cy * l.dataset.d).toFixed(2)}px,0)` })
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002) id = requestAnimationFrame(fr); else run = false
    }
    const mv = (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; if (!run) { run = true; id = requestAnimationFrame(fr) } }
    addEventListener('pointermove', mv, { passive: true })
    return () => { removeEventListener('pointermove', mv); cancelAnimationFrame(id) }
  }, [ref])
}
