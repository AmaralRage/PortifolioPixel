import { useReveal } from '../hooks'

// qualquer elemento com animação de entrada: <Rv as="h2">...</Rv>
export default function Rv({ as: Tag = 'div', className = '', style, delay, ...rest }) {
  const r = useReveal(delay)
  return <Tag {...rest} ref={r.ref} className={`${className} ${r.cls}`.trim()} style={{ ...style, ...r.delayStyle }} onTransitionEnd={r.onTransitionEnd} />
}
