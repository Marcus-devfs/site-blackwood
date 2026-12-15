import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { gallery, type Shot } from '../content'

const src = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const shot = index == null ? null : gallery[index]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (index == null) {
      if (dialog.open) dialog.close()
      return
    }
    if (!dialog.open) dialog.showModal()
  }, [index])

  useEffect(() => {
    if (index == null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setIndex((current) => (current == null ? current : (current + 1) % gallery.length))
      }
      if (event.key === 'ArrowLeft') {
        setIndex((current) =>
          current == null ? current : (current - 1 + gallery.length) % gallery.length,
        )
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index])

  return (
    <section className="section" id="galeria" aria-labelledby="galeria-titulo">
      <div className="wrap">
        <p className="eyebrow">Capturas do jogo</p>
        <h2 id="galeria-titulo">Um olhar sobre Blackwood.</h2>
        <hr className="rule" />
        <p className="prose">
          A caminhonete na estrada, Ashford, a delegacia e a arma na mão. São capturas do jogo aberto no Mac.
        </p>
        <div className="gallery-grid">
          {gallery.map((item, itemIndex) => (
            <button
              key={item.file}
              className="shot"
              type="button"
              aria-label={`${item.caption}. Ampliar imagem.`}
              onClick={() => setIndex(itemIndex)}
            >
              <img
                src={src(item.file)}
                alt={item.alt}
                width={item.w}
                height={item.h}
                loading="lazy"
                decoding="async"
              />
              <span>{item.caption}</span>
            </button>
          ))}
        </div>
      </div>
      {createPortal(
        <dialog
          ref={dialogRef}
          className="lightbox"
          aria-labelledby={titleId}
          onClose={() => setIndex(null)}
          onClick={(event) => {
            if (event.target === dialogRef.current) setIndex(null)
          }}
        >
          {shot ? <LightboxShot shot={shot} titleId={titleId} onClose={() => setIndex(null)} /> : null}
          <button className="lb-nav lb-prev" type="button" aria-label="Imagem anterior" onClick={() => setIndex((current) => (current == null ? current : (current - 1 + gallery.length) % gallery.length))}>
            ‹
          </button>
          <button className="lb-nav lb-next" type="button" aria-label="Próxima imagem" onClick={() => setIndex((current) => (current == null ? current : (current + 1) % gallery.length))}>
            ›
          </button>
        </dialog>,
        document.body,
      )}
    </section>
  )
}

function LightboxShot({
  shot,
  titleId,
  onClose,
}: {
  shot: Shot
  titleId: string
  onClose: () => void
}) {
  return (
    <figure>
      <img src={src(shot.file)} alt={shot.alt} width={shot.w} height={shot.h} />
      <figcaption id={titleId}>{shot.caption}</figcaption>
      <button className="lb-close" type="button" onClick={onClose} aria-label="Fechar">
        ×
      </button>
    </figure>
  )
}
