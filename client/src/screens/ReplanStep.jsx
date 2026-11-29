import { ArrowRightIcon, RefreshIcon } from '../components/Icons.jsx';

export default function ReplanStep({
  career,
  roadmap,
  currentWeek,
  completedTaskIds,
  checkInNote,
  onChangeCheckInNote,
  replanResult,
  onRunReplan,
  onViewRoadmap,
  onBack,
  loading,
}) {
  const weeks = roadmap?.weeks || [];
  const pastAndCurrentTasks = weeks
    .filter((w) => w.weekNumber <= currentWeek)
    .flatMap((w) => (w.tasks || []).map((t) => ({ ...t, weekNumber: w.weekNumber })));

  const completedTasks = pastAndCurrentTasks.filter((t) => completedTaskIds.includes(t.id));
  const missedTasks = pastAndCurrentTasks.filter((t) => !completedTaskIds.includes(t.id));

  return (
    <section>
      <div className="page-head">
        <div>
          <span className="kicker">Step 8 — Adaptive GPS Recalculation</span>
          <h1 className="page-title">Recalculate your route</h1>
          <p className="page-desc">
            Missed tasks happen. Send your completed work, unfinished tasks, and check-in note to
            rebuild the remaining weeks without burning out.
          </p>
        </div>
      </div>

      {loading && (
        <div className="loading-box" style={{ marginBottom: '20px' }}>
          <div className="pulse-dot" />
          <span>Recalculating route... adjusting remaining stations for {career?.title}</span>
        </div>
      )}

      <div className="grid-2" style={{ alignItems: 'start', marginBottom: '22px' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 style={{ fontSize: '1.25rem' }}>Route Telemetry Snapshot</h2>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className="badge">You are here: Week {currentWeek}</span>
            <span className="badge badge-have">{completedTasks.length} completed</span>
            <span className="badge badge-missing">{missedTasks.length} missed / pending</span>
          </div>

          <div className="card-flat" style={{ padding: '12px' }}>
            <strong style={{ fontSize: '0.86rem', textTransform: 'uppercase' }}>
              Missed or unfinished tasks (Weeks 1–{currentWeek})
            </strong>
            {missedTasks.length === 0 ? (
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginTop: '6px' }}>
                Zero missed tasks so far. You can still re-plan to accelerate or adjust focus based
                on your check-in note.
              </p>
            ) : (
              <ul style={{ margin: '8px 0 0', paddingLeft: '18px', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {missedTasks.map((t) => (
                  <li key={t.id}>
                    <strong>W{t.weekNumber}:</strong> {t.title} ({t.estHours}h)
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h2 style={{ fontSize: '1.25rem' }}>Weekly Check-In Context</h2>
          <textarea
            className="textarea"
            placeholder="Tell CareerGPS what happened this week (e.g. struggled with PyTorch tensors, or finished early and want deeper projects)..."
            value={checkInNote}
            onChange={(e) => onChangeCheckInNote(e.target.value)}
          />
          <button
            type="button"
            className="btn btn-primary"
            onClick={onRunReplan}
            disabled={loading}
          >
            <RefreshIcon size={16} />
            {loading ? 'Recalculating route...' : 'Re-plan my roadmap'}
          </button>
        </div>
      </div>

      {replanResult && (
        <div className="card" style={{ background: '#FAF4E8', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <span className="kicker" style={{ marginBottom: '2px' }}>Route Updated</span>
              <h2 style={{ fontSize: '1.35rem' }}>What changed</h2>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onViewRoadmap}>
              Inspect Updated Metro Map <ArrowRightIcon size={14} />
            </button>
          </div>

          <p style={{ fontWeight: 600 }}>{replanResult.summary}</p>

          <div className="grid-3">
            <div className="card-flat" style={{ borderColor: 'var(--ink)' }}>
              <span className="badge badge-have" style={{ marginBottom: '8px' }}>Added</span>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {(replanResult.whatChanged?.added || []).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="card-flat">
              <span className="badge badge-missing" style={{ marginBottom: '8px' }}>Removed</span>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {(replanResult.whatChanged?.removed || []).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="card-flat">
              <span className="badge badge-partial" style={{ marginBottom: '8px' }}>Moved</span>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {(replanResult.whatChanged?.moved || []).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="footer-nav">
        <button type="button" className="btn btn-sm" onClick={onBack}>
          Back to Progress Dashboard
        </button>
        <button type="button" className="btn btn-secondary" onClick={onViewRoadmap}>
          View Updated Metro-Map <ArrowRightIcon />
        </button>
      </div>
    </section>
  );
}
