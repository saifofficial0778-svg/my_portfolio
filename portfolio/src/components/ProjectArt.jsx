import { BookOpen, FileText, GraduationCap, Radar, Gauge, ScanLine, Sparkles } from 'lucide-react'

// Designed covers, not live dashboards. All counts and technologies come from the portfolio.
const covers = [
  [
    'SOC Triage',
    'Security operations',
    Radar,
    '20,000 events',
    '120 tests',
    '#15181b',
    '#c4fd6e',
    '#252a2c',
  ],
  ['Saqafi', 'Digital library', BookOpen, '4 languages', 'Android', '#064d41', '#f6d795', '#166857'],
  [
    'Rate Limiter',
    'Distributed systems',
    Gauge,
    '5 algorithms',
    '25 tests',
    '#ff572b',
    '#191611',
    '#ff805b',
  ],
  [
    'School ERP',
    'School management',
    GraduationCap,
    '3 roles',
    'MySQL',
    '#d7cbff',
    '#30244a',
    '#ece6ff',
  ],
  [
    'Notes RAG',
    'Semantic search',
    Sparkles,
    'Hinglish notes',
    'Qdrant',
    '#ffe29c',
    '#352212',
    '#fff2cf',
  ],
  [
    'AI Parser',
    'Résumé screening',
    ScanLine,
    'PDF + DOCX',
    'Pydantic',
    '#263735',
    '#afffe0',
    '#39524d',
  ],
]

function RadarGraphic() {
  return (
    <svg viewBox="-155 -155 310 310" className="radar" fill="none" stroke="currentColor">
      {[36, 70, 104, 138].map((r) => (
        <circle key={r} r={r} opacity=".46" />
      ))}
      {Array.from({ length: 36 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${10 * i})`}
          d={i % 9 ? 'M0-144v6' : 'M0-147V0'}
          opacity=".65"
        />
      ))}
      <g className="sweep">
        {Array.from({ length: 40 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 2})`}
            d="M0 0V-138L5 -138Z"
            fill="currentColor"
            opacity={0.01 + i / 90}
          />
        ))}
        <path d="M0 0L136 -24" strokeWidth="2" />
      </g>
      {[
        [40, 40],
        [-65, -34],
        [63, -67],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="5" fill="currentColor" />
          <circle cx={x} cy={y} r="12" opacity=".55" />
        </g>
      ))}
    </svg>
  )
}

function Library() {
  return (
    <div className="phone">
      <div className="notch" />
      <BookOpen />
      <strong>My library</strong>
      <div className="book">
        <i>◆</i>
        <b>
          Saqafi
          <br />
          Academy
        </b>
        <i>◆</i>
      </div>
      <small>Continue reading →</small>
    </div>
  )
}

function Meter() {
  return (
    <svg className="meter" viewBox="0 0 300 300" fill="none" stroke="currentColor">
      <circle cx="150" cy="150" r="143" strokeWidth="2" />
      {Array.from({ length: 40 }, (_, i) => (
        <path
          key={i}
          d="M150 20v23"
          transform={`rotate(${-120 + i * 6} 150 150)`}
          strokeWidth="7"
          stroke={i < 31 ? 'currentColor' : '#ffb894'}
        />
      ))}
      <path className="needle" d="m138 141 114-62-93 83Z" fill="currentColor" />
      <circle cx="150" cy="150" r="22" fill="currentColor" />
      <text
        x="150"
        y="236"
        stroke="none"
        fontFamily="Plex"
        textAnchor="middle"
        fill="currentColor"
        fontSize="22"
      >
        HTTP 429
      </text>
    </svg>
  )
}

function Pages({ index }) {
  const Icon = index === 3 ? GraduationCap : index === 4 ? BookOpen : FileText
  return (
    <div className="papers">
      <div className="sheet" />
      <div className="sheet" />
      <div className="sheet">
        <Icon />
        <strong>{['Attendance', 'Study notes', 'Résumé'][index - 3]}</strong>
        {[1, 2, 3, 4].map((i) => (
          <i key={i} />
        ))}
        <span>{['✓', '◆', '⌕'][index - 3]}</span>
      </div>
    </div>
  )
}

export default function ProjectArt({ index, side = 0, project }) {
  const [title, label, Icon, fact, stat, bg, ink, tint] = covers[index] || covers[0]
  return (
    <div
      className={'artboard art-' + index}
      aria-hidden="true"
      style={{ '--bg': bg, '--fg': ink, '--tint': tint }}
    >
      {side === 0 ? (
        <div className="cover">
          <div className="art-top">
            <Icon /> {label}
          </div>
          <strong>
            {title.split(' ').map((word, i) => (
              <span key={i}>{word} </span>
            ))}
          </strong>
          <div className="art-foot">
            {fact} <i /> {stat}
          </div>
          {index === 0 ? (
            <RadarGraphic />
          ) : index === 1 ? (
            <Library />
          ) : index === 2 ? (
            <Meter />
          ) : (
            <Pages index={index} />
          )}
        </div>
      ) : side === 1 ? (
        <>
          <div className="detail-plate">
            <div>
              <Icon />
              {label}
            </div>
            <strong>{fact}</strong>
            <div className="microbars">
              {[4, 6, 4, 7, 6, 9, 3, 5, 6, 7, 10, 7, 3, 2, 6, 8, 11, 9, 4, 5, 8, 6, 7, 3, 6].map(
                (h, j) => (
                  <i key={j} style={{ height: h * 8 + '%' }} />
                ),
              )}
            </div>
          </div>
          <div className="detail-plate inverse">
            <div>Built with</div>
            {project.accuracy && (
              <table className="micro-table">
                <tbody>
                  {project.accuracy.rows.map((row) => (
                    <tr key={row[0]}>
                      <td>{row[0].replace('Administrators group addition', 'Admin group add')}</td>
                      <td>{row[2]}</td>
                      <td>{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <div className="micro-stack">
              {project.stack.slice(0, 4).map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="detail-plate inverse">
            <div>Project / 0{index + 1}</div>
            <Icon className="symbol" strokeWidth={1.3} />
          </div>
          <div className="detail-plate">
            <div>
              <Sparkles /> {title}
            </div>
            <strong>{stat}</strong>
            <div className="micro-rule" />
          </div>
        </>
      )}
    </div>
  )
}
