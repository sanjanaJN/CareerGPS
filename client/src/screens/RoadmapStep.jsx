import { ArrowRightIcon, CheckIcon, PinIcon, PrintIcon } from '../components/Icons.jsx';

export default function RoadmapStep({
  career,
  roadmap,
  currentWeek,
  onSetCurrentWeek,
  completedTaskIds,
  onToggleTask,
  onContinueToProjects,
  onGoToReplan,
  onBack,
  loading,
}) {
  const weeks = roadmap?.weeks || [];

  return (
    <section>
      <div className="page-head">
        <div>
          <span className="kicker">Step 5 — Metro-Map Route</span>
          <h1 className="page-title">{career?.title} · {weeks.length}-Week Line</h1>
          <p className="page-desc">
            Sized to {roadmap?.weeklyHours || 10} hrs/week. Follow each station in order, check off
            tasks as you go, or shift your pin when your week changes.
          </p>
        </div>

        <div className="no-print" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-sm" onClick={() => window.print()}>
            <PrintIcon size={15} /> Export PDF
          </button>
          <button type="button" className="btn btn-sm btn-highlight" onClick={onGoToReplan}>
            Off-route? Re-plan
          </button>
        </div>
      </div>

      {loading && (
        <div className="loading-box" style={{ marginBottom: '20px' }}>
          <div className="pulse-dot" />
          <span>Generating curated portfolio projects for {career?.title}...</span>
        </div>
      )}

      <div className="metro-line">
        {weeks.map((week) => {
          const totalTasks = week.tasks?.length || 0;
          const doneCount = (week.tasks || []).filter((t) => completedTaskIds.includes(t.id)).length;
          const isAllDone = totalTasks > 0 && doneCount === totalTasks;
          const isCurrent = week.weekNumber === currentWeek;
          const isPast = week.weekNumber < currentWeek;

          return (
            <div
              key={week.weekNumber}
              className={`metro-station ${isCurrent ? 'current' : ''} ${isAllDone || isPast ? 'done' : ''}`}
            >
              <div className="metro-node" aria-hidden="true">
                {isAllDone ? <CheckIcon size={13} /> : isCurrent ? <PinIcon size={13} /> : null}
              </div>

              <div
                className="card"
                style={{
                  background: isCurrent ? '#FFF8E8' : 'var(--surface)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                      <span className="badge">Station {week.weekNumber}</span>
                      <span className="badge">{week.estimatedHours} hrs</span>
                      <span className="badge badge-have">{doneCount}/{totalTasks} tasks</span>
                      {isCurrent && (
                        <span className="you-are-here-pin">
                          <PinIcon size={13} /> You are here
                        </span>
                      )}
                    </div>
                    <h2 style={{ fontSize: '1.22rem' }}>{week.focus}</h2>
                  </div>

                  {!isCurrent && (
                    <button
                      type="button"
                      className="btn btn-sm no-print"
                      onClick={() => onSetCurrentWeek(week.weekNumber)}
                    >
                      Move pin here
                    </button>
                  )}
                </div>

                <div className="card-cream" style={{ padding: '10px 12px', marginBottom: '12px', fontSize: '0.88rem' }}>
                  <strong>Next turn / Milestone:</strong> {week.milestone}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '12px' }}>
                  {(week.tasks || []).map((task) => {
                    const checked = completedTaskIds.includes(task.id);
                    return (
                      <label key={task.id} className={`check-row ${checked ? 'checked' : ''}`}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleTask(task.id)}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, textDecoration: checked ? 'line-through' : 'none' }}>
                            {task.title}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                            {task.skillTag} · ~{task.estHours} hrs
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase' }}>
                    Free resources:
                  </span>
                  {(week.resources || []).map((res, idx) => (
                    <a
                      key={idx}
                      href={res.url || 'https://roadmap.sh'}
                      target="_blank"
                      rel="noreferrer"
                      className="badge"
                      style={{ textDecoration: 'none', textTransform: 'none', background: '#FAF6EE' }}
                    >
                      {res.title} ({res.type || 'Guide'})
                    </a>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="footer-nav">
        <button type="button" className="btn btn-sm" onClick={onBack}>
          Back to Skill Gap
        </button>
        <button type="button" className="btn btn-primary" onClick={onContinueToProjects} disabled={loading}>
          {loading ? 'Fetching projects...' : 'View Recommended Projects'}
          <ArrowRightIcon />
        </button>
      </div>
    </section>
  );
}
