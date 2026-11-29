import { useState } from 'react';
import { ArrowRightIcon, CheckIcon } from '../components/Icons.jsx';

const LEVEL_LABELS = {
  1: '1 · Never used',
  2: '2 · Basic syntax',
  3: '3 · Built small tasks',
  4: '4 · Confident in projects',
  5: '5 · Production ready',
};

export default function SkillAssessmentStep({
  career,
  ratings,
  onChangeRating,
  quiz,
  quizAnswers,
  onSelectAnswer,
  quizSubmitted,
  onSubmitQuiz,
  calibratedSkills,
  onContinueToGap,
  onBack,
  loading,
}) {
  const [showQuiz, setShowQuiz] = useState(true);
  const requiredSkills = career?.requiredSkills || [];
  const questions = quiz?.questions || [];
  const allAnswered = questions.length > 0 && questions.every((q) => Number.isInteger(quizAnswers[q.id]));

  return (
    <section>
      <div className="page-head">
        <div>
          <span className="kicker">Step 3 — Calibrate Real Level</span>
          <h1 className="page-title">Skill check for {career?.title}</h1>
          <p className="page-desc">
            Rate your confidence 1–5 for each required skill, then take a 5-question diagnostic
            quiz on the top 3 skills so CareerGPS calibrates your actual starting point.
          </p>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Left: Self Ratings */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 style={{ fontSize: '1.25rem' }}>1. Self-Rating (1 to 5)</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
            Be honest — overestimating hides gaps, underestimating wastes weeks.
          </p>

          {requiredSkills.map((sk) => {
            const val = ratings[sk.name] ?? 2;
            const calibrated = calibratedSkills.find((c) => c.name === sk.name);
            return (
              <div key={sk.name} className="card-flat" style={{ padding: '12px 14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                  <div>
                    <strong>{sk.name}</strong>
                    <span style={{ marginLeft: '8px', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      Target: {sk.targetLevel}/5
                    </span>
                  </div>
                  {quizSubmitted && calibrated && calibrated.delta !== 0 && (
                    <span className={`badge ${calibrated.delta > 0 ? 'badge-have' : 'badge-missing'}`}>
                      Quiz adjusted: {calibrated.selfLevel} → {calibrated.adjustedLevel}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <div className="rating-group">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => onChangeRating(sk.name, num)}
                        className={`rating-btn ${val === num ? 'active' : ''}`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                    {LEVEL_LABELS[val]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: 5-Question AI Diagnostic Quiz */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <h2 style={{ fontSize: '1.25rem' }}>2. 5-Question Calibration Quiz</h2>
            <button type="button" className="btn btn-sm" onClick={() => setShowQuiz((s) => !s)}>
              {showQuiz ? 'Collapse' : 'Expand'}
            </button>
          </div>

          {quiz?.testedSkills?.length > 0 && (
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {quiz.testedSkills.map((ts) => (
                <span key={ts} className="badge">{ts}</span>
              ))}
            </div>
          )}

          {showQuiz && (
            <>
              {questions.map((q, idx) => {
                const chosen = quizAnswers[q.id];
                const isCorrect = quizSubmitted && chosen === q.correctIndex;
                return (
                  <div key={q.id} className="card-flat" style={{ padding: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                      <span className="badge" style={{ fontSize: '0.7rem' }}>Q{idx + 1} · {q.skill}</span>
                      {quizSubmitted && (
                        <span className={`badge ${isCorrect ? 'badge-have' : 'badge-missing'}`}>
                          {isCorrect ? 'Correct' : 'Missed'}
                        </span>
                      )}
                    </div>
                    <p style={{ fontWeight: 700, marginBottom: '10px', fontSize: '0.94rem' }}>{q.question}</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                      {q.options.map((opt, optIdx) => {
                        const picked = chosen === optIdx;
                        let bg = 'var(--surface)';
                        if (quizSubmitted) {
                          if (optIdx === q.correctIndex) bg = '#DCECE4';
                          else if (picked) bg = '#F8D9D0';
                        } else if (picked) {
                          bg = 'var(--highlight)';
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => onSelectAnswer(q.id, optIdx)}
                            style={{
                              textAlign: 'left',
                              padding: '8px 10px',
                              border: '2px solid var(--ink)',
                              borderRadius: '4px',
                              background: bg,
                              fontFamily: 'var(--font-sans)',
                              fontWeight: picked ? 700 : 500,
                              fontSize: '0.88rem',
                              cursor: quizSubmitted ? 'default' : 'pointer',
                            }}
                          >
                            {String.fromCharCode(65 + optIdx)}. {opt}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && q.explanation && (
                      <p style={{ marginTop: '8px', fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                        <strong>Why:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}

              {!quizSubmitted ? (
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={!allAnswered}
                  onClick={onSubmitQuiz}
                >
                  <CheckIcon /> Submit Quiz & Calibrate Levels
                </button>
              ) : (
                <div className="card-cream">
                  <strong>Calibration complete.</strong> Your quiz score adjusted the tested skills
                  where needed. Ready to inspect your skill gap.
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <div className="footer-nav">
        <button type="button" className="btn btn-sm" onClick={onBack}>
          Back to Explore
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onContinueToGap}
          disabled={loading || !quizSubmitted}
        >
          {loading ? 'Analyzing skill gap...' : 'Run Skill Gap Analysis'}
          <ArrowRightIcon />
        </button>
      </div>
    </section>
  );
}
