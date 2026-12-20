import { useEffect, useRef } from 'react'
import { NAV } from '../data'
import av from '../assets/av.png'

export default function Hud({ coins, onCoin, themeName, onTheme, active }) {
  const nav = useRef(null), prog = useRef(null)

  useEffect(() => {
    let tk = false
    const on = () => {
      if (tk) return
      tk = true
      requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - innerHeight
        prog.current.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`
        tk = false
      })
    }
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const n = nav.current, a = n.querySelector('a.on')
    if (a && n.scrollWidth > n.clientWidth) n.scrollTo({ left: a.offsetLeft - (n.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  return (
    <header className="hud">
      <div className="hud-in">
        <a className="brand" href="#topo"><img src={av} alt="Avatar pixel art do Lucas" /><span><b>LUCAS AMARAL</b><i>front-end strikes back</i></span></a>
        <div className="stat hp">VIDA <span className="hearts">{[0, 1, 2, 3, 4].map((i) => <svg key={i} className={i < 4 ? '' : 'off'}><use href="#h" /></svg>)}</span></div>
        <div className="stat hp">XP <span className="xp" role="img" aria-label="XP" /></div>
        <button className="coin" onClick={onCoin} aria-label="Moedas: clique para ganhar mais"><span className="c" />x <span>{coins}</span></button>
        <nav ref={nav} aria-label="Navegação principal">{NAV.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={active === id ? 'on' : ''}>{label}</a>)}</nav>
        <button className="tbtn" onClick={onTheme} aria-label="Trocar tema de cores">TEMA<span className="tn">: {themeName}</span></button>
      </div>
      <div id="prog" ref={prog} aria-hidden="true" />
    </header>
  )
}
