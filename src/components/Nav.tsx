import { useEffect, useState } from 'react'
import { release } from '../content'

const links = [
  { href: '#sobre', label: 'O jogo' },
  { href: '#historia', label: 'História' },
  { href: '#capitulos', label: 'Capítulos' },
  { href: '#mundo', label: 'Mundo' },
  { href: '#galeria', label: 'Galeria' },
]

export function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav${solid || open ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
      <div className="nav-inner">
        <a className="brand" href="#topo" onClick={close}>
          THE LAST COUNTY
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
          <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
        </button>
        <nav id="menu" className="nav-links" aria-label="Seções">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-gold" href={release.pageUrl} target="_blank" rel="noreferrer" onClick={close}>
            Baixar
          </a>
        </nav>
      </div>
    </header>
  )
}
