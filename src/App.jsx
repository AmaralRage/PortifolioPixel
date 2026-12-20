import { useEffect, useState } from 'react'
import { NAV, THEMES } from './data'
import { blip, useActive } from './hooks'
import Hud from './components/Hud'
import Hero from './components/Hero'
import { Contato, Fases, Ficha, Historico, Skills, Sobre } from './components/Sections'

const IDS = NAV.map(([id]) => id)

export default function App() {
  const [coins, setCoins] = useState(69)
  const [ti, setTi] = useState(() => { try { return (+localStorage.getItem('th') || 0) % THEMES.length } catch { return 0 } })
  const active = useActive(IDS)

  // aplica o tema no <html> e lembra a escolha
  useEffect(() => {
    const d = document.documentElement, [key] = THEMES[ti]
    key ? d.setAttribute('data-theme', key) : d.removeAttribute('data-theme')
    try { localStorage.setItem('th', ti) } catch { /* ignora */ }
  }, [ti])

  // som nos botões e links do menu
  useEffect(() => {
    const on = (e) => { if (e.target.closest('.btn,nav a')) blip(520) }
    document.addEventListener('click', on)
    return () => document.removeEventListener('click', on)
  }, [])

  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }}><symbol id="h" viewBox="0 0 7 6"><path shapeRendering="crispEdges" d="M1 0h2v1H1zM4 0h2v1H4zM0 1h7v2H0zM1 3h5v1H1zM2 4h3v1H2zM3 5h1v1H3z" /></symbol></svg>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Hud coins={coins} onCoin={() => { setCoins((c) => c + 1); blip(988) }} themeName={THEMES[ti][1]} onTheme={() => { setTi((i) => (i + 1) % THEMES.length); blip(660) }} active={active} />
      <Hero />
      <main id="conteudo" tabIndex="-1"><Sobre /><Ficha /><Skills /><Historico /><Fases /><Contato /></main>
      <footer><b>LUCAS AMARAL</b><br />Feito em pixels, com café e um cachorro. © 2026</footer>
    </>
  )
}
