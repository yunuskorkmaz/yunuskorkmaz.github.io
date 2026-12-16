import { useEffect, useMemo, useRef, useState } from 'react'
import { profile } from './content'

type Cmd = { label: string; run: () => void }

// Ctrl/⌘+K ile açılan komut paleti: siteyi klavyeyle gez.
export default function Palette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const cmds: Cmd[] = useMemo(() => [
    { label: 'Hakkımda', run: go('hakkimda') },
    { label: 'Katmanlar', run: go('katmanlar') },
    { label: 'Projeler', run: go('projeler') },
    { label: 'İletişim', run: go('iletisim') },
    { label: 'GitHub\'ı aç', run: () => window.open(profile.github, '_blank') },
    { label: 'X\'te takip et', run: () => window.open(profile.x, '_blank') },
  ], [])
  const list = cmds.filter(c => c.label.toLowerCase().includes(q.toLowerCase()))
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(o => !o) }
      if (e.key === 'Escape') setOpen(false)
    }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [])
  useEffect(() => { if (open) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 0) } }, [open])
  const exec = (c?: Cmd) => { if (c) { setOpen(false); c.run() } }
  return (
    <>
      <button className="kbd-hint" onClick={() => setOpen(true)} aria-label="Komut paletini aç">
        <kbd>Ctrl</kbd><kbd>K</kbd>
      </button>
      {open && (
        <div className="pal-bg" onClick={() => setOpen(false)}>
          <div className="pal" role="dialog" aria-label="Komut paleti" onClick={e => e.stopPropagation()}>
            <input ref={input} value={q} placeholder="Nereye gitmek istersin?" onChange={e => { setQ(e.target.value); setSel(0) }}
              onKeyDown={e => {
                if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(s + 1, list.length - 1)) }
                if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(s - 1, 0)) }
                if (e.key === 'Enter') exec(list[sel])
              }} />
            <ul>{list.map((c, i) => (
              <li key={c.label} className={i === sel ? 'on' : ''} onMouseEnter={() => setSel(i)} onClick={() => exec(c)}>{c.label}</li>
            ))}{!list.length && <li className="none">Sonuç yok</li>}</ul>
          </div>
        </div>
      )}
    </>
  )
}
