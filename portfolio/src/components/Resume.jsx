import { useRef } from 'react'
import { ArrowUpRight, Download, X } from 'lucide-react'
import Mark from './Mark'

const versions = [
  ['Backend & AI', '/Mohd_Saif_Resume.pdf'],
  ['AI & Full Stack', '/Mohd_Saif_AI_Resume.pdf'],
  ['Backend', '/Mohd_Saif_Backend_Resume.pdf'],
]

export default function Resume({ children }) {
  const dialog = useRef(null)
  return (
    <>
      <button
        type="button"
        className="text-link"
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
      >
        {children} <ArrowUpRight />
      </button>
      <dialog
        className="project-dialog resume-chooser"
        ref={dialog}
        aria-label="Mohd Saif’s résumés"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        <div>
          <div className="dialog-nav">
            <p className="chapter-mark">
              <Mark /> Mohd Saif
            </p>
            <button
              type="button"
              className="round"
              aria-label="Close résumé list"
              onClick={() => dialog.current.close()}
            >
              <X size={18} />
            </button>
          </div>
          <div className="resume-options">
            <h2>Résumés</h2>
            {versions.map(([label, url], i) => (
              <div key={url}>
                <a href={url} target="_blank" rel="noreferrer">
                  <span>
                    {label} <ArrowUpRight size={20} />
                  </span>
                  <small className="mono">{i === 0 ? 'Combined · ' : ''}PDF · 1 page</small>
                </a>
                <a className="round" href={url} download aria-label={'Download ' + label + ' résumé'}>
                  <Download size={19} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </>
  )
}
