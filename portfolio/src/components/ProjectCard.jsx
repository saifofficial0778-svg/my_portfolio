import { useEffect, useRef } from 'react'
import { ArrowRight, ArrowUpRight, Github, X } from 'lucide-react'
import { projects } from '../data/resume'
import ProjectArt from './ProjectArt'

export default function ProjectCard({ selected, choose, close }) {
  const dialog = useRef(null)
  const project = projects[selected]
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    dialog.current.scrollTop = 0
    dialog.current.querySelector('button').focus({ preventScroll: true })
  }, [selected])
  return (
    <dialog
      ref={dialog}
      aria-labelledby="modal-title"
      className="project-dialog"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div>
        <div className="dialog-nav">
          {project ? (
            <button type="button" className="mono" onClick={() => choose('all')}>
              ← All projects
            </button>
          ) : (
            <span className="mono">Index / {projects.length} projects</span>
          )}
          <button type="button" className="round" aria-label="Close project details" onClick={close}>
            <X size={19} />
          </button>
        </div>
        {project ? (
          <article>
            <div className="modal-art">
              <ProjectArt project={project} index={selected} />
            </div>
            <div className="project-copy">
              <span className="mono">{project.context}</span>
              <h2 id="modal-title">{project.title}</h2>
              <p>{project.tagline}</p>
              <div className="tags">
                {project.stack.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              {project.pipeline && (
                <div className="pipeline">
                  {project.pipeline.map((t, i) => (
                    <span key={t}>
                      {i > 0 && <ArrowRight size={14} />}
                      {t}
                    </span>
                  ))}
                </div>
              )}
              <ul className="highlights">
                {project.points.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {project.accuracy && (
                <figure className="accuracy">
                  <div className="accuracy-scroll">
                    <table>
                      <thead>
                        <tr>
                          {project.accuracy.columns.map((c) => (
                            <th key={c} scope="col">{c}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {project.accuracy.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, i) =>
                              i === 0 ? (
                                <th key={cell} scope="row">{cell}</th>
                              ) : (
                                <td key={cell + i}>{cell}</td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <figcaption>{project.accuracy.caption}</figcaption>
                </figure>
              )}
              <div className="project-actions">
                {project.githubUrl && (
                  <a
                    className="action dark"
                    target="_blank"
                    rel="noreferrer"
                    href={project.githubUrl}
                  >
                    <Github />
                    View code
                  </a>
                )}
                {project.liveUrl && (
                  <a className="text-link" target="_blank" rel="noreferrer" href={project.liveUrl}>
                    Live site <ArrowUpRight />
                  </a>
                )}
                <button
                  className="text-link"
                  onClick={() => choose((selected + 1) % projects.length)}
                >
                  Next project <ArrowRight />
                </button>
              </div>
            </div>
          </article>
        ) : (
          <div className="project-index">
            <h2 id="modal-title">All projects</h2>
            {projects.map((item, i) => (
              <button key={item.title} onClick={() => choose(i)}>
                <div className="thumbnail">
                  <ProjectArt index={i} project={item} />
                </div>
                <span>
                  {item.title}
                  <small>{item.context}</small>
                </span>
                <ArrowUpRight size={20} />
              </button>
            ))}
          </div>
        )}
      </div>
    </dialog>
  )
}
