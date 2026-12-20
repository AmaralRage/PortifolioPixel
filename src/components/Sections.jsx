import { Fragment } from 'react'
import { ATTRS, BADGES, CODE, FICHA, JOBS, PROJECTS, SKILLS } from '../data'
import Rv from './Rv'

const Title = ({ children, sub, style }) => <Rv as="h2" style={style}>{children}<small>{sub}</small></Rv>
const Meter = ({ w, c, label }) => <div className="meter" role="progressbar" aria-label={label} aria-valuemin="0" aria-valuemax="100" aria-valuenow={w} style={{ '--w': `${w}%`, ...(c && { '--c': c }) }} />

export function Sobre() {
  return (
    <section id="sobre">
      <Title sub="Quem joga aqui">OBJETIVO</Title>
      <div className="sobre">
        <Rv className="box pad"><h3>JOGADOR 1</h3>
          <p>Busco uma oportunidade como desenvolvedor Front-end júnior para criar interfaces acessíveis e responsivas com React e JavaScript, colaborando com a equipe e evoluindo a cada entrega.</p>
          <p>Sou técnico em Informática e curso Análise e Desenvolvimento de Sistemas na Descomplica, com formatura prevista para dezembro de 2026.</p>
        </Rv>
        <Rv className="box gold pad"><h3>OBJETIVO ATUAL</h3>
          <p>Quero transformar ideias em interfaces claras, acessíveis e responsivas.</p>
          <p>Meu foco atual é Front-end com React e JavaScript.</p>
          <div className="bar" role="img" aria-label="Progresso 3 de 3" />
        </Rv>
      </div>
    </section>
  )
}

export function Ficha() {
  return (
    <section id="ficha">
      <Title sub="Dados do personagem">FICHA</Title>
      <div className="sobre">
        <Rv className="box pad"><h3>JOGADOR 1</h3>
          <dl className="dl">{FICHA.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}</dl>
        </Rv>
        <Rv className="box gold pad"><h3>ATRIBUTOS</h3>
          <p className="meter-note">Atributos representados como autoavaliação.</p>
          {ATTRS.map(([n, w, c]) => <div className="sk" key={n}><b style={{ flexBasis: 150 }}>{n}</b><Meter label={n} w={w} c={c} /></div>)}
        </Rv>
      </div>
      <Rv className="box pad term" style={{ marginTop: 16 }}>
        {CODE.map((ln, i) => (
          <div className="ln" key={i}>
            {ln.map(([t, c], j) => <span key={j} className={c}>{t}</span>)}
            {i === CODE.length - 1 && <span className="cur" />}
          </div>
        ))}
      </Rv>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills">
      <Title sub="Barras de XP">SKILLS</Title>
      <p className="meter-note">Níveis de familiaridade autoavaliados; veja o histórico e os projetos para contexto.</p>
      <div className="skills">
        {SKILLS.map((g) => (
          <Rv className="box pad" key={g.title}><h3>{g.title}</h3>
            {g.items.map(([n, w, c]) => <div className="sk" key={n}><b>{n}</b><Meter label={n} w={w} c={c || g.color} /></div>)}
          </Rv>
        ))}
      </div>
    </section>
  )
}

export function Historico() {
  return (
    <section id="historico">
      <Title sub="Missões já cumpridas">HISTÓRICO</Title>
      <div className="tl">
        {JOBS.map((j) => (
          <Rv as="article" className={`box ${j.now ? 'gold ' : ''}pad it${j.now ? ' now' : ''}`} key={j.title}>
            <h3>{j.title}</h3><span className="dt">{j.date}</span>
            {j.concurrent && <p className="work-note">Atuação simultânea com a experiência na NTL.</p>}
            <ul>{j.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </Rv>
        ))}
      </div>
      <Title sub="Itens desbloqueados" style={{ marginTop: 56 }}>CONQUISTAS</Title>
      <div className="badges">{BADGES.map(([n, lock]) => <span key={n} className={`bd${lock ? ' lock' : ''}`}>{n}</span>)}</div>
    </section>
  )
}

export function Fases() {
  return (
    <section id="fases">
      <Title sub="Projetos concluídos e em andamento">FASES</Title>
      <div className="lvl">
        {PROJECTS.map((p) => (
          <Rv as="article" className={`box ${p.boss ? 'gold boss ' : ''}pad card`} key={p.title}>
            <span className="tag">{p.tag}</span><h3>{p.title}</h3><p>{p.text}</p>
            <div className="chips">{p.chips.map((c) => <span key={c}>{c}</span>)}</div>
            {p.repo && <a className="project-link" href={p.repo} target="_blank" rel="noopener noreferrer">Explorar repositórios no GitHub<span className="sr-only"> (abre em nova aba)</span></a>}
          </Rv>
        ))}
      </div>
    </section>
  )
}

export function Contato() {
  return (
    <>
      <section id="contato">
        <Title sub="Aperte START">CONTATO</Title>
        <Rv className="box gold cont">
          <p>Missão concluída é só o começo.<br />Vamos jogar o próximo nível?</p>
          <p className="info"><a href="mailto:amaralragao31@gmail.com">amaralragao31@gmail.com</a><br /><a href="tel:+5521983837957">(21) 98383-7957</a></p>
          <div className="btns">
            <a className="btn" href="https://github.com/AmaralRage" target="_blank" rel="noopener noreferrer">GITHUB</a>
            <a className="btn alt" href="https://www.linkedin.com/in/lucasamaralcruzaragao/" target="_blank" rel="noopener noreferrer">LINKEDIN<span className="sr-only"> (abre em nova aba)</span></a>
            <a className="btn alt" href="https://github.com/AmaralRage/Curriculo/blob/main/Curriculo%20Lucas%20Amaral.pdf" target="_blank" rel="noopener noreferrer">CURRÍCULO PDF<span className="sr-only"> (abre em nova aba)</span></a>
            <a className="btn alt" href="mailto:amaralragao31@gmail.com">E-MAIL</a>
            <a className="btn alt" href="https://wa.me/5521983837957" target="_blank" rel="noopener noreferrer">WHATSAPP</a>
          </div>
        </Rv>
      </section>
      <Rv as="p" className="mural">FOCO · DISCIPLINA<br />CORAGEM E PERSEVERANÇA</Rv>
    </>
  )
}
