import { useState } from 'react';
import { ArrowRightIcon, CheckIcon, RefreshIcon } from '../components/Icons.jsx';

export default function CareerExplorerStep({
  recommendations = [],
  selectedCareer,
  onSelectCareer,
  onRefreshCareers,
  onBack,
  loading,
}) {
  const [compareMode, setCompareMode] = useState(false);
  const [leftIdx, setLeftIdx] = useState(0);
  const [rightIdx, setRightIdx] = useState(1);

  const left = recommendations[leftIdx];
  const right = recommendations[rightIdx];

  return (
    <section>
      <div className="page-head">
        <div>
          <span className="kicker">Step 2 — Pick Destination</span>
          <h1 className="page-title">Top 3 career routes for you</h1>
          <p className="page-desc">
            Matched to your background, weekly hours, and Indian entry-level hiring demand. Pick one
            destination to calibrate your real skill level.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {recommendations.length >= 2 && (
            <button
              type="button"
              className={`btn btn-sm ${compareMode ? 'btn-highlight' : ''}`}
              onClick={() => setCompareMode((v) => !v)}
            >
              {compareMode ? 'Hide comparison' : 'Compare two careers'}
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={onRefreshCareers} disabled={loading}>
            <RefreshIcon size={14} /> Regenerate
          </button>
        </div>
      </div>

      {loading && (
        <div className="loading-box" style={{ marginBottom: '20px' }}>
          <div className="pulse-dot" />
          <span>Triangulating best-fit destinations from your skills and hours...</span>
        </div>
      )}

      {compareMode && left && right && (
        <div className="card" style={{ marginBottom: '24px', background: '#FAF4E8' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Side-by-Side Route Comparison</h2>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
              <select className="select" style={{ width: 'auto' }} value={leftIdx} onChange={(e) => setLeftIdx(Number(e.target.value))}>
                {recommendations.map((r, i) => (
                  <option key={r.title} value={i}>{r.title}</option>
                ))}
              </select>
              <strong>vs</strong>
              <select className="select" style={{ width: 'auto' }} value={rightIdx} onChange={(e) => setRightIdx(Number(e.target.value))}>
                {recommendations.map((r, i) => (
                  <option key={r.title} value={i}>{r.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid-2">
            {[left, right].map((career, idx) => (
              <div key={`${career.title}-${idx}`} className="card-flat">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <h3 style={{ fontSize: '1.15rem' }}>{career.title}</h3>
                  <span className="badge badge-have">{career.matchPercent}% match</span>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                  <tbody>
                    <tr><td style={{ padding: '6px 0', color: 'var(--ink-muted)' }}>India Salary</td><td style={{ fontWeight: 700 }}>{career.indiaSalaryRange}</td></tr>
                    <tr><td style={{ padding: '6px 0', color: 'var(--ink-muted)' }}>Demand</td><td style={{ fontWeight: 700 }}>{career.demandLevel}</td></tr>
                    <tr><td style={{ padding: '6px 0', color: 'var(--ink-muted)' }}>Difficulty</td><td style={{ fontWeight: 700 }}>{career.difficulty}</td></tr>
                    <tr><td style={{ padding: '6px 0', color: 'var(--ink-muted)' }}>Time to Ready</td><td style={{ fontWeight: 700 }}>{career.timeToReadyWeeks} weeks</td></tr>
                    <tr><td style={{ padding: '6px 0', color: 'var(--ink-muted)', verticalAlign: 'top' }}>Core Skills</td><td style={{ fontWeight: 600 }}>{(career.requiredSkills || []).slice(0, 4).map((s) => s.name).join(', ')}</td></tr>
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid-3">
        {recommendations.map((career) => {
          const isPicked = selectedCareer?.title === career.title;
          return (
            <article
              key={career.title}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
                background: isPicked ? '#FBF3DE' : 'var(--surface)',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <span className="badge badge-have">{career.matchPercent}% match</span>
                  <span className="badge">{career.timeToReadyWeeks} wks</span>
                </div>
                <h2 style={{ fontSize: '1.35rem', marginBottom: '10px' }}>{career.title}</h2>

                <div className="card-cream" style={{ padding: '10px 12px', marginBottom: '14px', fontSize: '0.86rem' }}>
                  <div><strong>Salary (India):</strong> {career.indiaSalaryRange}</div>
                  <div><strong>Demand:</strong> {career.demandLevel} &middot; <strong>Difficulty:</strong> {career.difficulty}</div>
                </div>

                <div style={{ fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '6px' }}>
                  Why this route fits
                </div>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {(career.reasons || []).map((reason, idx) => (
                    <li key={idx}>{reason}</li>
                  ))}
                </ul>

                <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {(career.requiredSkills || []).slice(0, 5).map((s) => (
                    <span key={s.name} className="badge" style={{ fontSize: '0.7rem', textTransform: 'none' }}>
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className={`btn ${isPicked ? 'btn-secondary' : 'btn-primary'}`}
                onClick={() => onSelectCareer(career)}
                disabled={loading}
              >
                {isPicked ? (
                  <>
                    <CheckIcon /> Destination Locked — Calibrate
                  </>
                ) : (
                  <>
                    Lock Destination <ArrowRightIcon />
                  </>
                )}
              </button>
            </article>
          );
        })}
      </div>

      <div className="footer-nav">
        <button type="button" className="btn btn-sm" onClick={onBack}>
          Back to Origin
        </button>
      </div>
    </section>
  );
}
