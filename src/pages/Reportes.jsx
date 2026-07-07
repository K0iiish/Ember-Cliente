import { useState } from 'react'
import TabBar from '../components/TabBar'

const FONT = 'Montserrat, sans-serif'
const BG = '#090302'

const PERIODS = ['Semana', 'Mes', 'Trimestre']

const HISTORY = [
  { label: 'Semana 17 - 23 junio' },
  { label: 'Semana 10 - 26 junio' },
  { label: 'Semana 10 - 26 junio' },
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

function Metric({ icon, value, label }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <img src={icon} alt="" style={{ width: 27, height: 27 }} />
      <p style={{ fontFamily: FONT, fontWeight: 600, fontSize: 13, color: '#fff', margin: 0 }}>{value}</p>
      <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,0.71)', margin: 0, textAlign: 'center' }}>{label}</p>
    </div>
  )
}

export default function Reportes() {
  const [period, setPeriod] = useState('Semana')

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
          <p style={{ fontFamily: FONT, fontWeight: 600, fontSize: 20, color: '#fff', margin: 0 }}>Reportes</p>
          <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 13, color: 'rgba(255,255,255,0.5)', margin: '4px 0 0' }}>Resumen organizacional y evolución del equipo</p>
        </div>

        {/* ── PERIOD SELECTOR ── */}
        <div style={{ display: 'flex', gap: 8, padding: '16px 16px 0' }}>
          {PERIODS.map(p => (
            <div key={p} onClick={() => setPeriod(p)} style={{ cursor: 'pointer' }}>
              <Pill active={period === p}>{p}</Pill>
            </div>
          ))}
        </div>

        {/* ── REPORTE SEMANAL ── */}
        <div style={{
          margin: '18px 16px 0', borderRadius: 12.5, border: '1px solid #421b07', padding: '16px',
          background: 'linear-gradient(-45deg, #170904 55%, rgba(193,56,0,0.6) 130%)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: '#fff' }}>Reporte semanal</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, backgroundColor: '#242c12', borderRadius: 100, padding: '4px 12px' }}>
              <img src="/assets/icon-check-badge.svg" alt="" style={{ width: 16, height: 16 }} />
              <span style={{ fontFamily: FONT, fontWeight: 500, fontSize: 12, color: '#8be1ac' }}>Listo para revisar</span>
            </div>
          </div>

          <div style={{ display: 'flex' }}>
            <Metric icon="/assets/icon-target-ring.svg" value="76%" label="participación" />
            <Metric icon="/assets/icon-trophy.svg" value="68%" label="desafíos hechos" />
            <Metric icon="/assets/icon-bolt.svg" value="68%" label="usuarios activos" />
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <div style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              backgroundColor: '#ff611f', borderRadius: 10, padding: '9px 0', cursor: 'pointer',
            }}>
              <img src="/assets/icon-bar-graph.svg" alt="" style={{ width: 16, height: 16 }} />
              <span style={{ fontFamily: FONT, fontWeight: 500, fontSize: 12, color: '#fff' }}>ver reporte</span>
            </div>
            <div style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              backgroundColor: '#090302', border: '1px solid #ff611f', borderRadius: 10, padding: '9px 0', cursor: 'pointer',
            }}>
              <img src="/assets/icon-download.svg" alt="" style={{ width: 16, height: 16 }} />
              <span style={{ fontFamily: FONT, fontWeight: 500, fontSize: 12, color: '#ff611f' }}>Descargar PDF</span>
            </div>
          </div>
        </div>

        {/* ── RESUMEN DEL PERIODO ── */}
        <div style={{ margin: '20px 16px 0', backgroundColor: '#141313', borderRadius: 10, padding: '14px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <img src="/assets/icon-clipboard.svg" alt="" style={{ width: 24, height: 24 }} />
            <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: '#fff' }}>Resumen del periodo</span>
          </div>
          <p style={{ fontFamily: FONT, fontWeight: 500, fontSize: 12, color: 'rgba(255,255,255,0.66)', margin: 0, lineHeight: 1.5 }}>
            La unidad aumentó su participación esta semana y mantiene una recuperación promedio estable.
            Se detectan 2 alertas preventivas que podrían requerir seguimiento.
          </p>
        </div>

        {/* ── HISTORIAL RECIENTE ── */}
        <div style={{ margin: '20px 16px 0', paddingBottom: 120 }}>
          <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 14, color: '#fff' }}>Historial reciente</span>
          <div style={{ backgroundColor: '#141313', borderRadius: 10, marginTop: 10 }}>
            {HISTORY.map((h, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px',
                borderBottom: i < HISTORY.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img src="/assets/icon-document-row.svg" alt="" style={{ width: 24, height: 24 }} />
                  <span style={{ fontFamily: FONT, fontWeight: 500, fontSize: 12, color: '#fff' }}>{h.label}</span>
                </div>
                <img src="/assets/icon-download.svg" alt="" style={{ width: 22, height: 22, cursor: 'pointer' }} />
              </div>
            ))}
          </div>
        </div>

      </div>

      <TabBar />
    </div>
  )
}
