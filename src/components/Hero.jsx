import { PHRASES, STARS } from '../data'
import { useTypewriter } from '../hooks'
import Scene from './Scene'

export default function Hero() {
  const typed = useTypewriter(PHRASES)
  return (
    <div className="sky" id="topo">
      <div className="cloud" style={{ top: '16%', '--d': '70s' }} />
      <div className="cloud" style={{ top: '40%', '--d': '110s', opacity: 0.7 }} />
      <div className="stars">{STARS.map((s, i) => <i key={i} className={s.big ? 'b' : ''} style={{ left: s.left, top: s.top, animationDelay: s.delay }} />)}</div>
      <div className="hero">
        <div>
          <h1>MISSÃO<br />INICIADA!</h1>
          <p className="sub">Oi, eu sou o Lucas.<br /><span aria-hidden="true">{typed}</span><span className="cur" aria-hidden="true" /><span className="sr-only">Desenvolvedor Front-end júnior. React e JavaScript. Formando em ADS em dezembro de 2026.</span></p>
          <div className="bubble">Eu construo interfaces<br />claras e responsivas.</div>
          <div className="btns"><a className="btn" href="#fases">VER FASES</a><a className="btn alt" href="#contato">CHAMAR P2</a></div>
        </div>
        <Scene />
      </div>
    </div>
  )
}
