import { useState } from 'react';
import { ArrowRightIcon, CheckIcon, RefreshIcon } from '../components/Icons.jsx';

export default function ProgressDashboardStep({
  career,
  roadmap,
  currentWeek,
  onSetCurrentWeek,
  completedTaskIds,
  onToggleTask,
  completedProjectIds,
  baseReadinessScore,
  streak,
  onLogStreakToday,
  checkInNote,
  onChangeCheckInNote,
  checkInHistory,
  onSaveCheckIn,
  onGoToReplan,
  onGoToInterview,
  onBack,
}) {
  const [savedToast, setSavedToast] = useState(false);

  const weeks = roadmap?.weeks || [];
  const allTasks = weeks.flatMap((w) => w.tasks || []);
  const completedCount = allTasks.filter((t) => completedTaskIds.includes(t.id)).length;
  const overallPct = allTasks.length ? Math.round((completedCount / allTasks.length) * 100) : 0;

  // Dynamic readiness score climbs from baseline toward 100 as tasks + projects finish
  const remainingGap = Math.max(0, 100 - (baseReadinessScore || 0));
  const taskLift = allTasks.length ? (completedCount / allTasks.length) * remainingGap * 0.72 : 0;
  const projectLift = Math.min(4, completedProjectIds.length) * (remainingGap * 0.07);
  const liveReadiness = Math.min(99, Math.round((baseReadinessScore || 0) + taskLift + projectLift));

  const handleSaveNote = () => {
    if (!checkInNote.trim()) return;
    onSaveCheckIn(checkInNote.trim());
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <section>
      <div className="page-head">
        <div>
          <span className="kicker">Step 7 — Live Telemetry</span>
          <h1 className="page-title">Progress Dashboard</h1>
          <p className="page-desc">
            Check off tasks, protect your streak, and log a weekly check-in. If you fall behind or
            move faster, recalculate your route in one click.
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={onGoToReplan}>
          <RefreshIcon size={15} /> Re-plan my roadmap
        </button>
      </div>

      {/* Top KPI Cards */}
      <div className="grid-3" style={{ marginBottom: '22px' }}>
        <div className="card">
          <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
            Overall Route Completion
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, fontFamily: 'var(--font-serif)', margin: '4px 0 8px' }}>
            {overallPct}%
          </div>
          <div className="progress-bar-wrap" style={{ marginBottom: '6px' }}>
            <div className="progress-bar-fill" style={{ width: `${overallPct}%` }} />
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
            {completedCount} of {allTasks.length} tasks checked · {completedProjectIds.length} projects shipped
          </div>
        </div>

        <div className="card" style={{ background: '#FAF4E8' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
            Live Role Readiness
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, fontFamily: 'var(--font-serif)', margin: '4px 0 8px', color: 'var(--secondary)' }}>
            {liveReadiness}%
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
            Baseline {baseReadinessScore}% → +{liveReadiness - baseReadinessScore}% from completed work
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
            Target: {career?.title}
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
            Study Streak
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', margin: '4px 0 10px' }}>
            <span style={{ fontSize: '2.1rem', fontWeight: 800, fontFamily: 'var(--font-serif)', color: 'var(--primary)' }}>
              {streak.count}
            </span>
            <span style={{ fontWeight: 700 }}>day{streak.count === 1 ? '' : 's'}</span>
          </div>
          <button type="button" className="btn btn-sm btn-highlight" onClick={onLogStreakToday}>
            <CheckIcon size={14} /> Log today's session
          </button>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Left: Checkable tasks by week */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Weekly Task Checklist</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>Current station:</span>
              <select
                className="select"
                style={{ width: 'auto', padding: '5px 10px' }}
                value={currentWeek}
                onChange={(e) => onSetCurrentWeek(Number(e.target.value))}
              >
                {weeks.map((w) => (
                  <option key={w.weekNumber} value={w.weekNumber}>
                    Week {w.weekNumber}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {weeks.map((w) => {
            const total = w.tasks?.length || 0;
            const done = (w.tasks || []).filter((t) => completedTaskIds.includes(t.id)).length;
            const pct = total ? Math.round((done / total) * 100) : 0;
            return (
              <div key={w.weekNumber} className="card-flat" style={{ padding: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <strong>
                    Week {w.weekNumber}: {w.focus}
                  </strong>
                  <span className="badge">{done}/{total}</span>
                </div>
                <div className="progress-bar-wrap" style={{ height: '10px', marginBottom: '10px' }}>
                  <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {(w.tasks || []).map((t) => {
                    const checked = completedTaskIds.includes(t.id);
                    return (
                      <label key={t.id} className={`check-row ${checked ? 'checked' : ''}`} style={{ padding: '7px 10px' }}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleTask(t.id)}
                        />
                        <span style={{ fontSize: '0.88rem', textDecoration: checked ? 'line-through' : 'none' }}>
                          {t.title}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Weekly check-in + Adaptive Re-plan trigger */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Weekly Check-In</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
              Write what clicked, what felt tough, or if exams ate your week. CareerGPS uses this
              note when recalculating your remaining route.
            </p>
            <textarea
              className="textarea"
              placeholder="e.g. Finished Python NumPy drills, got stuck on gradient descent math, only had 6 hours this week due to midterms."
              value={checkInNote}
              onChange={(e) => onChangeCheckInNote(e.target.value)}
            />
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleSaveNote}>
                Save Check-In
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={onGoToReplan}>
                <RefreshIcon size={14} /> Re-plan with this note
              </button>
              {savedToast && <span className="badge badge-have">Saved</span>}
            </div>

            {checkInHistory.length > 0 && (
              <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase' }}>
                  Recent Check-Ins
                </div>
                {checkInHistory.slice(0, 3).map((entry, idx) => (
                  <div key={idx} className="card-cream" style={{ padding: '8px 10px', fontSize: '0.84rem' }}>
                    <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', fontWeight: 700 }}>
                      Week {entry.week} · {entry.date}
                    </div>
                    <div>{entry.note}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card-cream">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Ready to test yourself?</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginBottom: '12px' }}>
              Practice role-specific interview questions weighted toward your remaining skill gaps.
            </p>
            <button type="button" className="btn btn-highlight" onClick={onGoToInterview}>
              Go to Interview Prep <ArrowRightIcon />
            </button>
          </div>
        </div>
      </div>

      <div className="footer-nav">
        <button type="button" className="btn btn-sm" onClick={onBack}>
          Back to Projects
        </button>
        <button type="button" className="btn btn-primary" onClick={onGoToInterview}>
          Final Mile: Interview Prep <ArrowRightIcon />
        </button>
      </div>
    </section>
  );
}
