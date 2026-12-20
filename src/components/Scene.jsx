import { useRef, useState } from 'react'
import { blip, useParallax } from '../hooks'
import char from '../assets/char.png'

const FALAS = {
  dog: { lines: ['AU AU!', 'QUE FOFO!', 'AU!'], freq: 740 },
  me: { lines: ['HELLO, WORLD!', 'BORA CODAR!', 'FOCO!'], freq: 523 },
}

export default function Scene() {
  const ref = useRef(null), count = useRef({ dog: 0, me: 0 })
  const [pops, setPops] = useState([])
  useParallax(ref)

  const say = (k, e) => {
    const r = ref.current.getBoundingClientRect()
    let x = e.clientX - r.left, y = e.clientY - r.top
    if (!e.detail) { const q = e.currentTarget.getBoundingClientRect(); x = q.left + q.width / 2 - r.left; y = q.top - r.top } // teclado
    const { lines, freq } = FALAS[k]
    const id = Math.random()
    setPops((p) => [...p, { id, text: lines[count.current[k]++ % lines.length], x, y }])
    setTimeout(() => setPops((p) => p.filter((o) => o.id !== id)), 1050)
    blip(freq)
  }

  return (
    <div className="scene" ref={ref} role="group" aria-label="Cena interativa em pixel art">
      <div aria-hidden="true">
      <div className="ly" data-d="-16" style={{ right: '3%', top: 0, width: '20%', left: 'auto', bottom: 'auto' }}>
        <div className="fl">
          <svg viewBox="0 0 9 9" width="100%" shapeRendering="crispEdges" style={{ filter: 'drop-shadow(3px 3px 0 #000)' }}>
            <path fill="#ffc933" d="M4 0h1v1H4zM3 1h3v2H3zM0 3h9v1H0zM1 4h7v1H1zM2 5h5v2H2zM1 7h3v1H1zM5 7h3v1H5zM1 8h2v1H1zM6 8h2v1H6z" />
          </svg>
        </div>
      </div>
      <div className="ly spk" style={{ left: '12%', top: '20%' }}><i /></div>
      <div className="ly spk" style={{ left: '78%', top: '20%', '--w': '1.1s' }}><i /></div>
      <div className="ly spk" style={{ left: '92%', top: '58%', '--w': '2s' }}><i /></div>
      <div className="ly" data-d="-10" style={{ left: 0, top: '5%', right: 'auto', bottom: 'auto' }}><span className="chip fl" style={{ animationDelay: '-1s' }}>REACT</span></div>
      <div className="ly" data-d="-12" style={{ right: 0, top: '32%', left: 'auto', bottom: 'auto' }}><span className="chip fl" style={{ animationDelay: '-2.2s' }}>NODE.JS</span></div>
      <div className="ly" data-d="7"><img className="char" src={char} alt="" width="362" height="426" /></div>
      <div className="ground">NÍVEL 3-1</div>
      </div>
      <button className="hit me" aria-label="Cumprimentar o Lucas" style={{ left: '8%', top: '6%', width: '46%', height: '82%' }} onClick={(e) => say('me', e)} />
      <button className="hit dog" aria-label="Fazer carinho no cachorro" style={{ left: '54%', top: '54%', width: '40%', height: '38%' }} onClick={(e) => say('dog', e)} />
      {pops.map((p) => <span key={p.id} className="pop" role="status" style={{ left: p.x, top: p.y }}>{p.text}</span>)}
    </div>
  )
}
