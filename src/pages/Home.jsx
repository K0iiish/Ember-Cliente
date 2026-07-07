import { useState } from 'react'
import TabBar from '../components/TabBar'

const FONT = 'Montserrat, sans-serif'
const BG = '#090302'

const PERIODS = ['Semana', 'Mes', 'Trimestre']

const STATS = [
  { value: '42',    label: 'usuarios activos',        icon: '/assets/icon-users.svg' },
  { value: '76 %',  label: 'de participación semanal', icon: '/assets/icon-trending-up.svg' },
  { value: '68%',   label: 'desafíos completados',     icon: '/assets/icon-target-circle.svg' },
  { value: '12 días', label: 'racha promedio',         icon: '/assets/icon-streak.svg' },
]

const DAYS = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab']
const Y_LABELS = ['100', '75', '50', '25', '0']

function Pill({ active, children }) {
  return (
    <div style={{
      padding: '5px 16px',
      borderRadius: 100,
      backgroundColor: active ? '#ff611f' : '#858483',
      display: 'flex', alignItems: 'center', gap: 6,
      flexShrink: 0,
    }}>
      <span style={{ fontFamily: FONT, fontWeight: 500, fontSize: 13, color: '#fff', whiteSpace: 'nowrap' }}>
        {children}
      </span>
    </div>
  )
}

function StatCard({ value, label, icon }) {
  return (
    <div style={{
      position: 'relative', flex: '1 1 0', minWidth: 0,
      borderRadius: 14, padding: '16px 14px',
      background: 'linear-gradient(135deg, #170904 30%, rgba(193,56,0,0.55) 140%)',
      border: '1px solid #2a1006',
      overflow: 'hidden',
    }}>
      <p style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: '#fff', margin: 0 }}>{value}</p>
      <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,0.6)', margin: '4px 0 0' }}>{label}</p>
      <img src={icon} alt="" style={{ position: 'absolute', right: 12, bottom: 12, width: 22, height: 22, opacity: 0.9 }} />
    </div>
  )
}

export default function Home() {
  const [period, setPeriod] = useState('Semana')

  return (
    <div style={{ position: 'relative', width: '100%', height: '844px', backgroundColor: BG, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', fontFamily: FONT }}>

        {/* Top orange gradient glow */}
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

        {/* ── PERIOD SELECTOR ── */}
        <div style={{ display: 'flex', gap: 8, padding: '20px 16px 0' }}>
          {PERIODS.map(p => (
            <div key={p} onClick={() => setPeriod(p)} style={{ cursor: 'pointer' }}>
              <Pill active={period === p}>{p}</Pill>
            </div>
          ))}
        </div>

        {/* ── ACTIVIDAD DE LA UNIDAD ── */}
        <div style={{
          margin: '18px 16px 0',
          borderRadius: 12.5,
          border: '1px solid #421b07',
          padding: '18px',
          background: 'linear-gradient(135deg, #170904 55%, rgba(193,56,0,0.6) 140%)',
          boxShadow: '0px 0px 1px rgba(12,26,75,0.24), 0px 2px 6px rgba(50,50,71,0.05)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: '#fff' }}>Actividad de la unidad</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#150300', borderRadius: 100, padding: '4px 12px' }}>
              <img src="/assets/icon-target.svg" alt="" style={{ width: 18, height: 18 }} />
              <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: '#fff' }}>76 %</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#ff682b' }} />
            <span style={{ fontFamily: FONT, fontWeight: 500, fontSize: 11, color: '#fff' }}>Participación (%)</span>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingBottom: 17 }}>
              {Y_LABELS.map(l => (
                <span key={l} style={{ fontFamily: FONT, fontWeight: 600, fontSize: 9, color: '#8492a6' }}>{l}</span>
              ))}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ position: 'relative', height: 90 }}>
                <img src="/assets/chart-gradient-fill.svg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'fill' }} />
                <img src="/assets/chart-line-orange.svg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                {DAYS.map(d => (
                  <span key={d} style={{ fontFamily: FONT, fontWeight: 600, fontSize: 9, color: '#8492a6' }}>{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── PANORAMA GENERAL ── */}
        <div style={{ margin: '24px 16px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: '#fff' }}>Panorama general</span>
            <span style={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: '#ff682b', display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
              Ver detalle <img src="/assets/icon-chevron-right-circle.svg" alt="" style={{ width: 16, height: 16 }} />
            </span>
          </div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
            <StatCard {...STATS[0]} />
            <StatCard {...STATS[1]} />
          </div>
          <div style={{ display: 'flex', gap: 10, paddingBottom: 120 }}>
            <StatCard {...STATS[2]} />
            <StatCard {...STATS[3]} />
          </div>
        </div>

      </div>

      <TabBar />
    </div>
  )
}
