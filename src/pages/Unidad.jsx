import { useState } from 'react'
import TabBar from '../components/TabBar'

const FONT = 'Montserrat, sans-serif'
const BG = '#090302'

const FILTERS = ['Todos', 'Activos', 'Inactivo']

const STATUS_STYLES = {
  Activo:            { bg: '#1f2f1a', color: '#8be1ac' },
  'Última actividad': { bg: '#3b2d17', color: '#f5d874' },
  Pendiente:         { bg: '#382410', color: '#ffb24a' },
  'Baja actividad':  { bg: '#2f140f', color: '#e9604e' },
}

const MEMBERS = [
  { alias: '@Javier12',  xp: '2500 XP', photo: '/assets/avatar-javier12.png',   status: 'Activo',            detail: 'Activo esta semana' },
  { alias: '@Estevban0', xp: '2500 XP', photo: '/assets/avatar-estevban0.png',  status: 'Última actividad',  detail: 'Última actividad: ayer' },
  { alias: '@ant0o_',    xp: '2500 XP', photo: '/assets/avatar-ant0o.png',      status: 'Pendiente',         detail: 'Pendiente de chequeo' },
  { alias: '@Marceel',   xp: '2500 XP', photo: '/assets/avatar-marceel-o.png',  status: 'Baja actividad',    detail: 'Última actividad: 4 días' },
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

function MiniStat({ icon, value, label }) {
  return (
    <div style={{
      flex: 1, backgroundColor: '#161515', border: '1px solid #313030', borderRadius: 10,
      padding: '12px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
    }}>
      <img src={icon} alt="" style={{ width: 25, height: 25 }} />
      <p style={{ fontFamily: FONT, fontWeight: 600, fontSize: 13, color: '#fff', margin: 0 }}>{value}</p>
      <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,0.71)', margin: 0 }}>{label}</p>
    </div>
  )
}

export default function Unidad() {
  const [filter, setFilter] = useState('Todos')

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
        <div style={{ padding: '24px 16px 0' }}>
          <p style={{ fontFamily: FONT, fontWeight: 600, fontSize: 20, color: '#fff', margin: 0 }}>Unidad</p>
          <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,0.5)', margin: '4px 0 0' }}>Gestiona la actividad de tu equipo</p>
        </div>

        {/* ── FILTER PILLS ── */}
        <div style={{ display: 'flex', gap: 8, padding: '16px 16px 0' }}>
          {FILTERS.map(f => (
            <div key={f} onClick={() => setFilter(f)} style={{ cursor: 'pointer' }}>
              <Pill active={filter === f}>{f}</Pill>
            </div>
          ))}
        </div>

        {/* ── ESTADO DE LA UNIDAD ── */}
        <div style={{
          margin: '18px 16px 0', borderRadius: 12.5, border: '1px solid #421b07', padding: '18px',
          background: 'linear-gradient(135deg, #170904 55%, rgba(193,56,0,0.6) 140%)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: '#fff' }}>Estado de la unidad</span>
            <div style={{ background: '#150300', borderRadius: 100, padding: '4px 14px' }}>
              <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: '#ff682b' }}>72 %</span>
            </div>
          </div>
          <p style={{ fontFamily: FONT, fontWeight: 600, fontSize: 24, color: '#fff', margin: '14px 0 8px' }}>
            42 / <span style={{ color: '#a4a2a4' }}>58 activos</span>
          </p>
          <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,0.5)', margin: '0 0 10px' }}>Participación de la unidad de esta semana</p>
          <div style={{ height: 8, borderRadius: 100, backgroundColor: '#39201c', overflow: 'hidden' }}>
            <div style={{ width: '72%', height: '100%', backgroundColor: '#ff611f', borderRadius: 100 }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            <span style={{ fontFamily: FONT, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>72% de participación</span>
            <span style={{ fontFamily: FONT, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>meta: 80%</span>
          </div>
        </div>

        {/* ── MINI STATS ── */}
        <div style={{ display: 'flex', gap: 10, margin: '16px 16px 0' }}>
          <MiniStat icon="/assets/icon-users.svg" value="42 usuarios" label="activos" />
          <MiniStat icon="/assets/icon-clock-pending.svg" value="11 usuarios" label="pendientes" />
          <MiniStat icon="/assets/icon-warning-triangle.svg" value="5 usuarios" label="baja actividad" />
        </div>

        {/* ── INTEGRANTES ── */}
        <div style={{ margin: '28px 16px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: '#fff' }}>Integrantes</span>
            <span style={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: '#ff682b', display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
              Ver todos <img src="/assets/icon-chevron-right-circle.svg" alt="" style={{ width: 16, height: 16 }} />
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {MEMBERS.map(m => {
              const s = STATUS_STYLES[m.status]
              return (
                <div key={m.alias} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  backgroundColor: '#111', border: '1px solid #262626', borderRadius: 10,
                  padding: '8px 16px', height: 55, boxSizing: 'border-box',
                }}>
                  <div style={{ width: 39, height: 39, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                    <img src={m.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 13, color: '#fff', margin: 0 }}>{m.alias}</p>
                    <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 13, color: 'rgba(255,255,255,0.6)', margin: 0 }}>{m.xp}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{
                      fontFamily: FONT, fontWeight: 500, fontSize: 12, color: s.color, backgroundColor: s.bg,
                      borderRadius: 6, padding: '3px 12px', whiteSpace: 'nowrap', display: 'inline-block',
                    }}>{m.status}</span>
                    <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,0.5)', margin: '4px 0 0', whiteSpace: 'nowrap' }}>{m.detail}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── INVITAR INTEGRANTE ── */}
        <div style={{ margin: '18px 16px 0', paddingBottom: 120 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 14,
            borderRadius: 10, padding: '10px 16px', border: '1px solid rgba(255,104,43,0.3)',
            background: 'linear-gradient(45deg, rgba(0,0,0,0.2) 50%, rgba(252,106,31,0.2) 100%), #111',
            cursor: 'pointer',
          }}>
            <div style={{
              width: 39, height: 39, borderRadius: '50%', backgroundColor: 'rgba(255,104,43,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <img src="/assets/icon-plus-invite.svg" alt="" style={{ width: 24, height: 24, transform: 'rotate(45deg)' }} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 13, color: '#fff', margin: 0 }}>Invitar integrante</p>
              <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,0.6)', margin: 0 }}>Agrega nuevos miembros a tu unidad</p>
            </div>
            <img src="/assets/icon-chevron-right-circle.svg" alt="" style={{ width: 25, height: 25 }} />
          </div>
        </div>

      </div>

      <TabBar />
    </div>
  )
}
