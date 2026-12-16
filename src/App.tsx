import { useState } from 'react'
import Field from './Field'
import Palette from './Palette'
import { layers, profile, projects } from './content'

export default function App() {
  const [layer, setLayer] = useState(0)
  const L = layers[layer]
  return (
    <>
      <Palette />
      <header className="top">
        <a href="#top" className="mark">yk<span>.</span>dev</a>
        <nav>
          <a href="#hakkimda">Hakkımda</a><a href="#katmanlar">Katmanlar</a>
          <a href="#projeler">Projeler</a><a href="#iletisim">İletişim</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <Field />
        <div className="wrap">
          <p className="eyebrow">{profile.location} · {profile.company}</p>
          <h1>
            <span>Yunus</span><br /><span className="o">Korkmaz</span>
          </h1>
          <p className="lead">
            Yazılım mühendisi. Arayüzden altyapıya, fikirden canlıya uçtan uca sistemler kuruyorum.
          </p>
          <div className="row">
            <a className="btn solid" href="#projeler">İşlere bak</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      </section>

      <main className="wrap">
        <section id="hakkimda" className="block">
          <h2><i>01</i> Hakkımda</h2>
          <p className="big">
            Frontend ile başladım, ama tek katmanda durmuyorum. Bir şeyin gerçekten iyi olması için
            ekranın arkasında ne olduğunu da bilmek gerekir.
          </p>
          <p>
            OBSS'te yazılım geliştiriyorum. Boş zamanlarımda yan projeler yapıyor, açık kaynakta
            denemeler yapıyor ve evde kendi sunucumu ve akıllı ev kurulumumu geliştiriyorum.
            {/* TODO: kısa kariyer özeti ve rol */}
          </p>
        </section>

        <section id="katmanlar" className="block">
          <h2><i>02</i> Katmanlar</h2>
          <div className="layers">
            <div className="stack" role="tablist" aria-label="Katmanlar">
              {layers.map((l, i) => (
                <button key={l.id} role="tab" aria-selected={i === layer}
                  className={i === layer ? 'on' : ''} style={{ ['--i' as string]: i }}
                  onClick={() => setLayer(i)} onMouseEnter={() => setLayer(i)}>
                  <span>{String(i + 1).padStart(2, '0')}</span>{l.title}
                </button>
              ))}
            </div>
            <div className="panel" role="tabpanel" key={L.id}>
              <p>{L.blurb}</p>
              <div>{L.items.map(t => <span className="tag" key={t}>{t}</span>)}</div>
            </div>
          </div>
        </section>

        <section id="projeler" className="block">
          <h2><i>03</i> Projeler</h2>
          <ul className="plist">
            {projects.map(p => (
              <li key={p.name}>
                <a href={p.url} target="_blank" rel="noreferrer">
                  <em>{p.year}</em>
                  <strong>{p.name}</strong>
                  <span className="d">{p.desc}</span>
                  <span className="k">{p.kind} · {p.stack.join(', ')}</span>
                  <b aria-hidden>↗</b>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="iletisim" className="block contact">
          <h2><i>04</i> İletişim</h2>
          <p className="big">Birlikte bir şey yapalım.</p>
          <div className="row">
            {profile.email && <a className="btn solid" href={`mailto:${profile.email}`}>{profile.email}</a>}
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href={profile.x} target="_blank" rel="noreferrer">X</a>
            {profile.linkedin && <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          </div>
        </section>
        <footer>© {new Date().getFullYear()} Yunus Korkmaz · <span>Ctrl+K ile gezin</span></footer>
      </main>
    </>
  )
}
