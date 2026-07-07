import { useState } from 'react'
import TabBar from '../components/TabBar'

const FONT = 'Montserrat, sans-serif'
const BG = '#090302'

const PERIODS = ['Esta semana', 'Este mes', 'Trimestre']

const LIST = [
  { alias: '@Javier12',  xp: '2500 XP', pct: 84, photo: '/assets/avatar-javier12.png' },
  { alias: '@Estevban0', xp: '2500 XP', pct: 79, photo: '/assets/avatar-estevban0.png' },
  { alias: '@ant0o_',    xp: '2500 XP', pct: 66, photo: '/assets/avatar-ant0o.png' },
  { alias: '@Marceel',   xp: '2500 XP', pct: 35, photo: '/assets/avatar-marceel-o.png' },
  { alias: '@aPau',      xp: '2500 XP', pct: 66, photo: '/assets/avatar-apau.png' },
]

const PODIUM = [
  { alias: '@teammate6', pct: 25, photo: '/assets/avatar-teammate-extra.png' },
  { alias: '@Marceel',   pct: 35, photo: '/assets/avatar-marceel-o.png' },
  { alias: '@Javier12',  pct: 84, photo: '/assets/avatar-javier12.png' },
  { alias: '@ant0o_',    pct: 66, photo: '/assets/avatar-ant0o.png' },
  { alias: '@aPau',      pct: 31, photo: '/assets/avatar-apau.png' },
  { alias: '@Estevban0', pct: 79, photo: '/assets/avatar-estevban0.png' },
]

function Pill({ active, children }) {
  return (
    <div style={{
      padding: '5px 16px', borderRadius: 100,
      backgroundColor: active ? '#ff611f' : '#858483',
      display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0,
    }}>
      <span style={{ fontFamily: FONT, fontWeight: 500, fontSize: 13, color: '#fff', whiteSpace: 'nowrap' }}>{children}</span>
    </div>
  )
}

export default function Ranking() {
  const [period, setPeriod] = useState('Esta semana')
  const maxPct = Math.max(...PODIUM.map(p => p.pct))

  return (
    <div style={{ position: 'relative', width: '100%', height: '844px', backgroundColor: BG, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', fontFamily: FONT }}>

        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, height: 260, pointerEvents: 'none', zIndex: 0,
          background: 'radial-gradient(ellipse 120% 220px at 50% 0%, rgba(255,104,43,0.18) 0%, transparent 70%)',
        }} />

        {/* ── HEADER ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '53px 24px 0' }}>
          <div style={{ width: 52, height: 52, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '1px solid rgba(255,255,255,0.15)' }}>
            <img src="/assets/avatar-comandante.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: '#fff', margin: 0 }}>Comandante</p>
            <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 14, color: 'rgba(255,255,255,0.75)', margin: 0 }}>Compañía 18, Vitacura</p>
          </div>
          <div style={{ position: 'relative' }}>
            <img src="/assets/icon-bell.svg" alt="" style={{ width: 27, height: 27 }} />
            <img src="/assets/notif-dot.svg" alt="" style={{ position: 'absolute', top: 0, right: 0, width: 8, height: 8 }} />
          </div>
        </div>

        {/* ── TITLE ── */}
        <div style={{ padding: '20px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p style={{ fontFamily: FONT, fontWeight: 600, fontSize: 20, color: '#fff', margin: 0 }}>Ranking Overview</p>
            <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,0.5)', margin: '2px 0 0' }}>Mejores en actividad y rendimiento</p>
          </div>
          <div onClick={() => setPeriod(period)} style={{ cursor: 'pointer' }}>
            <Pill active>{period}</Pill>
          </div>
        </div>

        {/* ── PODIUM ── */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, padding: '24px 16px 0', height: 210 }}>
          {PODIUM.map((p) => {
            const isTop = p.pct === maxPct
            const barHeight = 30 + (p.pct / 100) * 130
            return (
              <div key={p.alias} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                {isTop && <img src="/assets/icon-crown-small.svg" alt="" style={{ width: 20, height: 20, marginBottom: 4 }} />}
                <div style={{
                  width: '100%', height: barHeight, borderRadius: 100,
                  backgroundColor: '#ff682b',
                  display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 8,
                  position: 'relative',
                }}>
                  <span style={{
                    fontFamily: FONT, fontWeight: 600, fontSize: 14, color: 'rgba(255,255,255,0.7)',
                    writingMode: 'vertical-rl', transform: 'rotate(180deg)',
                  }}>{p.pct}%</span>
                </div>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%', marginTop: -22, overflow: 'hidden',
                  border: '2px solid #21130b', boxShadow: '0 0 0 2px rgba(255,104,43,0.5)', flexShrink: 0,
                  backgroundColor: '#21130b',
                }}>
                  <img src={p.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
              </div>
            )
          })}
        </div>

        {/* ── PANORAMA GENERAL ── */}
        <div style={{ margin: '32px 16px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: '#fff' }}>Panorama general</span>
            <span style={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: '#ff682b', display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
              Ver todos <img src="/assets/icon-chevron-right-circle.svg" alt="" style={{ width: 16, height: 16 }} />
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingBottom: 120 }}>
            {LIST.map(row => (
              <div key={row.alias} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                backgroundColor: '#111', border: '1px solid #262626', borderRadius: 10,
                padding: '8px 16px', height: 55, boxSizing: 'border-box',
              }}>
                <div style={{ width: 39, height: 39, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                  <img src={row.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 13, color: '#fff', margin: 0 }}>{row.alias}</p>
                  <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 13, color: 'rgba(255,255,255,0.6)', margin: 0 }}>{row.xp}</p>
                </div>
                <img src="/assets/sparkline-orange.svg" alt="" style={{ width: 73, height: 17 }} />
                <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 13, color: '#fff', width: 32, textAlign: 'right' }}>{row.pct}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <TabBar />
    </div>
  )
}
