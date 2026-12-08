import { useId, type ReactNode } from 'react'
import type { ProjectVisualKind } from '../../data/projects'
import './ProjectVisual.css'

/**
 * Ilustrações técnicas (estilo desenho de engenharia) usadas enquanto
 * não houver fotografias reais do projeto. São representações genéricas,
 * sinalizadas como "ilustrativo", e não reproduzem o projeto real.
 */

const range = (count: number) => Array.from({ length: count }, (_, index) => index)

function Mainboard() {
  return (
    <>
      <rect className="pv-ink" x="60" y="56" width="360" height="248" rx="6" />
      {[
        [78, 74],
        [402, 74],
        [78, 286],
        [402, 286],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} className="pv-line" cx={cx} cy={cy} r="6" />
      ))}

      {/* conector */}
      <rect className="pv-ink" x="74" y="140" width="24" height="84" />
      {range(6).map((i) => (
        <circle key={i} className="pv-fill-ink" cx="86" cy={152 + i * 12} r="2.5" />
      ))}

      {/* MCU */}
      <rect className="pv-ink pv-strong" x="196" y="118" width="96" height="96" />
      {range(7).map((i) => (
        <g key={i}>
          <line className="pv-ink" x1="186" y1={128 + i * 13} x2="196" y2={128 + i * 13} />
          <line className="pv-ink" x1="292" y1={128 + i * 13} x2="302" y2={128 + i * 13} />
          <line className="pv-ink" x1={206 + i * 13} y1="108" x2={206 + i * 13} y2="118" />
          <line className="pv-ink" x1={206 + i * 13} y1="214" x2={206 + i * 13} y2="224" />
        </g>
      ))}
      <text className="pv-label pv-label--strong" x="244" y="170" textAnchor="middle">ESP32</text>

      {/* trilhas conector → MCU */}
      {range(6).map((i) => (
        <path
          key={i}
          className="pv-ink"
          d={`M98 ${152 + i * 12} H${130 + i * 4} L${146 + i * 4} ${136 + i * 13} H186`}
        />
      ))}

      {/* transceiver CAN */}
      <rect className="pv-ink" x="326" y="232" width="56" height="36" />
      <text className="pv-label" x="354" y="254" textAnchor="middle">CAN</text>
      <path className="pv-ink" d="M302 180 H312 L326 194 V232" />

      {/* barramento CAN */}
      <path className="pv-accent pv-flow" d="M382 244 H452" />
      <path className="pv-accent pv-flow" d="M382 256 H452" />
      <text className="pv-label" x="430" y="236" textAnchor="middle">CAN_H</text>
      <text className="pv-label" x="430" y="274" textAnchor="middle">CAN_L</text>
    </>
  )
}

function Power() {
  const channels = [96, 152, 208, 264]
  return (
    <>
      <rect className="pv-ink pv-strong" x="34" y="150" width="54" height="64" />
      <text className="pv-label pv-label--strong" x="61" y="186" textAnchor="middle">IN</text>
      <path className="pv-ink pv-strong" d="M88 182 H140" />
      <path className="pv-ink pv-strong" d={`M140 ${channels[0]} V${channels[3]}`} />

      {channels.map((y, i) => {
        const isRelay = i === 3
        const active = i === 1
        return (
          <g key={y}>
            <path className={active ? 'pv-accent pv-flow' : 'pv-ink'} d={`M140 ${y} H176`} />
            {/* fusível */}
            <rect className="pv-ink" x="176" y={y - 6} width="30" height="12" />
            <path className={active ? 'pv-accent pv-flow' : 'pv-ink'} d={`M206 ${y} H240`} />
            {/* chave: MOSFET ou relé */}
            <rect className={`pv-ink${isRelay ? ' pv-dashed' : ''}`} x="240" y={y - 16} width="44" height="32" />
            <text className="pv-label" x="262" y={y + 4} textAnchor="middle">
              {isRelay ? 'K1' : `Q${i + 1}`}
            </text>
            <path className={active ? 'pv-accent pv-flow' : 'pv-ink'} d={`M284 ${y} H372`} />
            <circle className={active ? 'pv-accent' : 'pv-ink'} cx="380" cy={y} r="7" />
            <text className="pv-label" x="398" y={y + 4}>
              {`OUT ${i + 1}`}
            </text>
          </g>
        )
      })}
      <text className="pv-label" x="191" y="76" textAnchor="middle">F</text>
      <text className="pv-label" x="262" y="66" textAnchor="middle">SW</text>
    </>
  )
}

function Pedal() {
  return (
    <>
      {/* piso */}
      <path className="pv-ink" d="M30 296 H250" />
      {range(11).map((i) => (
        <path key={i} className="pv-line" d={`M${36 + i * 20} 296 l-10 10`} />
      ))}
      {/* pivô e braço */}
      <circle className="pv-ink pv-strong" cx="96" cy="270" r="10" />
      <circle className="pv-fill-ink" cx="96" cy="270" r="3" />
      <path className="pv-ink pv-strong" d="M104 263 L214 128" />
      <rect className="pv-ink pv-strong" x="196" y="92" width="52" height="16" transform="rotate(-50 222 100)" />
      {/* ângulo */}
      <path className="pv-accent pv-dashed" d="M150 270 A54 54 0 0 0 131 229" />
      <path className="pv-line pv-dashed" d="M96 270 H170" />
      <text className="pv-label pv-label--accent" x="158" y="244">θ</text>

      {/* sensores redundantes */}
      <rect className="pv-ink" x="40" y="224" width="26" height="22" />
      <text className="pv-label" x="53" y="239" textAnchor="middle">A</text>
      <rect className="pv-ink" x="40" y="254" width="26" height="22" />
      <text className="pv-label" x="53" y="269" textAnchor="middle">B</text>
      <path className="pv-line pv-dashed" d="M66 235 H84 M66 265 H84" />

      {/* gráfico de sinais */}
      <path className="pv-ink" d="M290 92 V250 H450" />
      {range(5).map((i) => (
        <path key={i} className="pv-line" d={`M290 ${250 - (i + 1) * 30} H450`} />
      ))}
      <path className="pv-ink pv-strong" d="M298 236 L442 116" />
      <path className="pv-accent pv-flow" d="M298 246 L442 140" />
      <text className="pv-label" x="446" y="108" textAnchor="end">A</text>
      <text className="pv-label pv-label--accent" x="446" y="160" textAnchor="end">B</text>
      <text className="pv-label" x="450" y="268" textAnchor="end">θ</text>
      <text className="pv-label" x="282" y="96" textAnchor="end">V</text>
    </>
  )
}

function Cloud() {
  return (
    <>
      <rect className="pv-ink pv-dashed" x="30" y="58" width="420" height="250" rx="4" />
      <text className="pv-label pv-label--strong" x="44" y="80">AWS</text>
      <rect className="pv-line" x="150" y="96" width="286" height="196" rx="3" />
      <text className="pv-label" x="164" y="116">REDE</text>

      {/* automação */}
      <rect className="pv-ink pv-strong" x="46" y="168" width="78" height="52" />
      <text className="pv-label pv-label--strong" x="85" y="190" textAnchor="middle">PYTHON</text>
      <text className="pv-label" x="85" y="206" textAnchor="middle">script</text>

      {/* containers */}
      <rect className="pv-ink" x="200" y="160" width="76" height="68" />
      <rect className="pv-ink" x="208" y="152" width="76" height="68" />
      <rect className="pv-ink pv-strong" x="216" y="144" width="76" height="68" />
      <text className="pv-label pv-label--strong" x="254" y="182" textAnchor="middle">DOCKER</text>

      {/* instâncias */}
      {range(3).map((i) => (
        <g key={i}>
          <rect className="pv-ink" x="344" y={128 + i * 46} width="72" height="32" />
          <circle className={i === 1 ? 'pv-fill-accent' : 'pv-fill-ink'} cx="358" cy={144 + i * 46} r="3" />
          <path className="pv-line" d={`M370 ${144 + i * 46} H404`} />
        </g>
      ))}

      {/* fluxo */}
      <path className="pv-accent pv-flow" d="M124 194 H200" />
      <path className="pv-accent pv-flow" d="M292 178 H318 V144 H344 M318 178 V190 H344 M318 178 V236 H344" />
      <path className="pv-accent" d="M194 189 l6 5 l-6 5" />
    </>
  )
}

const drawings: Record<ProjectVisualKind, () => ReactNode> = {
  mainboard: Mainboard,
  power: Power,
  pedal: Pedal,
  cloud: Cloud,
}

type ProjectVisualProps = {
  kind: ProjectVisualKind
  figure: string
  title: string
}

export function ProjectVisual({ kind, figure, title }: ProjectVisualProps) {
  const gridId = `pv-grid-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const Drawing = drawings[kind]

  return (
    <svg className="pv" viewBox="0 0 480 360" role="img" aria-label={`Ilustração técnica: ${title}`}>
      <defs>
        <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 H0 V24" className="pv-grid" />
        </pattern>
      </defs>
      <rect width="480" height="360" fill={`url(#${gridId})`} />

      {/* cota superior */}
      <path className="pv-line" d="M20 24 H460 M20 18 V30 M460 18 V30" />
      <text className="pv-label" x="20" y="14">{`FIG. ${figure}`}</text>
      <text className="pv-label" x="460" y="14" textAnchor="end">ILUSTRATIVO</text>

      <g className="pv-drawing">
        <Drawing />
      </g>

      {/* marcas de canto */}
      <path className="pv-line" d="M8 340 V352 H20 M460 352 H472 V340" />
    </svg>
  )
}
