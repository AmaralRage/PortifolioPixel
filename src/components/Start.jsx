import { useCallback, useEffect, useRef, useState } from 'react'
import { blip } from '../hooks'

// tela "PRESS START": fecha com clique, toque, tecla ou sozinha após 3,5 s
export default function Start() {
  const [st, setSt] = useState('on'), done = useRef(false)
  const go = useCallback(() => {
    if (done.current) return
    done.current = true
    blip(784); setSt('off'); setTimeout(() => setSt('gone'), 450)
  }, [])
  useEffect(() => {
    addEventListener('keydown', go)
    const t = setTimeout(go, 3500)
    return () => { removeEventListener('keydown', go); clearTimeout(t) }
  }, [go])
  if (st === 'gone') return null
  return (
    <div id="start" className={st === 'off' ? 'off' : ''} role="button" tabIndex={0} onClick={go}>
      <h1>LUCAS AMARAL</h1><small>Portfólio pixel · Full Stack</small><p>PRESS START</p>
    </div>
  )
}
