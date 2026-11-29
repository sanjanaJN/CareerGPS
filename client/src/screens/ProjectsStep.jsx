import { useState } from 'react';
import { ArrowRightIcon, CheckIcon, RefreshIcon } from '../components/Icons.jsx';

export default function ProjectsStep({
  career,
  projects = [],
  completedProjectIds = [],
  onToggleProject,
  onRegenerateProjects,
  onContinueToDashboard,
  onBack,
  loading,
}) {
  const [copiedId, setCopiedId] = useState('');

  const copyBullet = async (id, bullet) => {
    try {
      await navigator.clipboard.writeText(bullet);
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 1800);
    } catch {
      setCopiedId('');
    }
  };

  const completedProjects = projects.filter((p) => completedProjectIds.includes(p.id));

  return (
    <section>
      <div className="page-head">
        <div>
          <span className="kicker">Step 6 — Proof of Work</span>
          <h1 className="page-title">4 portfolio projects for {career?.title}</h1>
          <p className="page-desc">
            Recruiters hire proof, not certificates. Pick 2–3 projects across beginner to advanced,
            ship them to GitHub, and paste the generated bullet straight onto your resume.
          </p>
        </div>

        <button type="button" className="btn btn-sm" onClick={onRegenerateProjects} disabled={loading}>
          <RefreshIcon size={14} /> Regenerate
        </button>
      </div>

      {loading && (
        <div className="loading-box" style={{ marginBottom: '20px' }}>
          <div className="pulse-dot" />
          <span>Designing role-specific portfolio builds...</span>
        </div>
      )}

      <div className="grid-2">
        {projects.map((proj) => {
          const isDone = completedProjectIds.includes(proj.id);
          const levelCls =
            proj.level?.toLowerCase() === 'beginner'
              ? 'badge-have'
              : proj.level?.toLowerCase() === 'advanced'
              ? 'badge-missing'
              : 'badge-partial';

          return (
            <article
              key={proj.id}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '14px',
                background: isDone ? '#EDF4F0' : 'var(--surface)',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span className={`badge ${levelCls}`}>{proj.level}</span>
                  <span className="badge">~{proj.estimatedHours || 16} hrs</span>
                </div>

                <h2 style={{ fontSize: '1.28rem', marginBottom: '8px' }}>{proj.title}</h2>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)', marginBottom: '12px' }}>
                  {proj.summary}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                  {(proj.techStack || []).map((t) => (
                    <span key={t} className="badge" style={{ textTransform: 'none', background: 'var(--surface)' }}>
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px' }}>
                  Core features to ship
                </div>
                <ul style={{ margin: '0 0 14px', paddingLeft: '18px', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {(proj.features || []).map((f, idx) => (
                    <li key={idx}>{f}</li>
                  ))}
                </ul>

                <div className="card-cream" style={{ padding: '10px 12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase' }}>
                      Resume Bullet
                    </span>
                    <button
                      type="button"
                      className="btn btn-sm"
                      style={{ padding: '3px 8px', fontSize: '0.74rem' }}
                      onClick={() => copyBullet(proj.id, proj.resumeBullet)}
                    >
                      {copiedId === proj.id ? 'Copied' : 'Copy bullet'}
                    </button>
                  </div>
                  <p style={{ fontSize: '0.85rem', fontStyle: 'italic' }}>"{proj.resumeBullet}"</p>
                </div>
              </div>

              <button
                type="button"
                className={`btn ${isDone ? 'btn-secondary' : ''}`}
                onClick={() => onToggleProject(proj.id)}
              >
                <CheckIcon /> {isDone ? 'Shipped (Boosts Readiness)' : 'Mark Project Completed'}
              </button>
            </article>
          );
        })}
      </div>

      {completedProjects.length > 0 && (
        <div className="card" style={{ marginTop: '22px', background: '#FAF4E8' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>
            Resume Export — Completed Project Bullets ({completedProjects.length})
          </h3>
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.92rem' }}>
            {completedProjects.map((p) => (
              <li key={p.id}>
                <strong>{p.title}:</strong> {p.resumeBullet}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="footer-nav">
        <button type="button" className="btn btn-sm" onClick={onBack}>
          Back to Roadmap
        </button>
        <button type="button" className="btn btn-primary" onClick={onContinueToDashboard}>
          Open Progress Dashboard <ArrowRightIcon />
        </button>
      </div>
    </section>
  );
}
