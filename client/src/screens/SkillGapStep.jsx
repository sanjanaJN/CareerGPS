import { useState, useMemo } from 'react';
import RadarChart from '../components/RadarChart.jsx';
import { ArrowRightIcon } from '../components/Icons.jsx';

export default function SkillGapStep({
  career,
  skillGap,
  onGenerateRoadmap,
  onBack,
  loading,
}) {
  const [simulatedSkills, setSimulatedSkills] = useState([]);

  const skills = skillGap?.skills || [];

  const toggleSimSkill = (name) => {
    setSimulatedSkills((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  };

  // Live "What if" readiness calculator
  const { simulatedScore, simulatedData } = useMemo(() => {
    if (!skills.length) return { simulatedScore: 0, simulatedData: [] };
    const next = skills.map((s) => {
      if (simulatedSkills.includes(s.name)) {
        return { ...s, currentLevel: Math.max(s.currentLevel, s.targetLevel) };
      }
      return s;
    });
    const ratio = next.reduce((acc, s) => acc + Math.min(1, s.currentLevel / s.targetLevel), 0);
    return {
      simulatedScore: Math.round((ratio / next.length) * 100),
      simulatedData: next,
    };
  }, [skills, simulatedSkills]);

  const counts = {
    HAVE: skills.filter((s) => s.status === 'HAVE').length,
    PARTIAL: skills.filter((s) => s.status === 'PARTIAL').length,
    MISSING: skills.filter((s) => s.status === 'MISSING').length,
  };

  return (
    <section>
      <div className="page-head">
        <div>
          <span className="kicker">Step 4 — Route Check</span>
          <h1 className="page-title">
            {skillGap?.readinessScore ?? 0}% ready for {career?.title}
          </h1>
          <p className="page-desc">
            {skillGap?.summaryHeadline || 'Here is how your calibrated skills compare to hiring benchmarks.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <span className="badge badge-have">{counts.HAVE} Have</span>
          <span className="badge badge-partial">{counts.PARTIAL} Partial</span>
          <span className="badge badge-missing">{counts.MISSING} Missing</span>
        </div>
      </div>

      {loading && (
        <div className="loading-box" style={{ marginBottom: '20px' }}>
          <div className="pulse-dot" />
          <span>Plotting your weekly metro-map route...</span>
        </div>
      )}

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Radar Chart + Readiness Score */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Target vs. You</h2>
            <span className="badge badge-highlight" style={{ background: 'var(--highlight)' }}>
              Readiness: {skillGap?.readinessScore ?? 0}%
            </span>
          </div>

          <RadarChart skills={simulatedSkills.length ? simulatedData : skills} />

          {/* What-if Simulator */}
          <div className="card-cream">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '0.92rem' }}>"What If" Simulator</strong>
              <span className="badge badge-have">
                {skillGap?.readinessScore ?? 0}% → {simulatedScore}%
              </span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', marginBottom: '10px' }}>
              Toggle skills you plan to master next to preview how your readiness score jumps:
            </p>
            <div className="chip-grid">
              {skills
                .filter((s) => s.status !== 'HAVE')
                .map((s) => {
                  const active = simulatedSkills.includes(s.name);
                  return (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => toggleSimSkill(s.name)}
                      className={`chip ${active ? 'selected' : ''}`}
                      style={{ padding: '5px 9px', fontSize: '0.78rem' }}
                    >
                      + {s.name}
                    </button>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Skill Breakdown List */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h2 style={{ fontSize: '1.25rem' }}>Skill Classification</h2>
          {skills.map((s) => {
            const cls =
              s.status === 'HAVE'
                ? 'badge-have'
                : s.status === 'PARTIAL'
                ? 'badge-partial'
                : 'badge-missing';
            return (
              <div key={s.name} className="card-flat" style={{ padding: '12px 14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <strong>{s.name}</strong>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                      {s.currentLevel} / {s.targetLevel}
                    </span>
                    <span className={`badge ${cls}`}>{s.status}</span>
                  </div>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>{s.note}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="footer-nav">
        <button type="button" className="btn btn-sm" onClick={onBack}>
          Back to Skill Quiz
        </button>
        <button type="button" className="btn btn-primary" onClick={onGenerateRoadmap} disabled={loading}>
          {loading ? 'Building your weekly route...' : 'Build Personalised Roadmap'}
          <ArrowRightIcon />
        </button>
      </div>
    </section>
  );
}
