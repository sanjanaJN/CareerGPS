import { useState } from 'react';
import { RefreshIcon } from '../components/Icons.jsx';

export default function InterviewPrepStep({
  career,
  weakSkills = [],
  questions = [],
  selectedQuestionId,
  onSelectQuestion,
  onRegenerateQuestions,
  onEvaluateAnswer,
  evaluations = {},
  onBack,
  loadingQuestions,
  evaluating,
}) {
  const [answerDraft, setAnswerDraft] = useState('');
  const [revealedPoints, setRevealedPoints] = useState({});

  const activeQuestion =
    questions.find((q) => q.id === selectedQuestionId) || questions[0] || null;
  const activeEval = activeQuestion ? evaluations[activeQuestion.id] : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!activeQuestion || !answerDraft.trim()) return;
    onEvaluateAnswer(activeQuestion, answerDraft.trim());
  };

  const evalList = Object.values(evaluations);
  const avgScore = evalList.length
    ? (evalList.reduce((acc, ev) => acc + ev.score, 0) / evalList.length).toFixed(1)
    : null;

  return (
    <section>
      <div className="page-head">
        <div>
          <span className="kicker">Step 9 — Final Mile</span>
          <h1 className="page-title">Interview Prep for {career?.title}</h1>
          <p className="page-desc">
            Questions are weighted toward your weakest skills ({weakSkills.slice(0, 3).join(', ') || 'core fundamentals'}).
            Run a mock interview and get scored out of 10 with an improved sample answer.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          {avgScore && <span className="badge badge-have">Mock Avg: {avgScore}/10</span>}
          <button
            type="button"
            className="btn btn-sm"
            onClick={onRegenerateQuestions}
            disabled={loadingQuestions}
          >
            <RefreshIcon size={14} /> New Question Set
          </button>
        </div>
      </div>

      {loadingQuestions && (
        <div className="loading-box" style={{ marginBottom: '20px' }}>
          <div className="pulse-dot" />
          <span>Generating interview questions weighted to your skill gaps...</span>
        </div>
      )}

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Left: Question Bank */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h2 style={{ fontSize: '1.25rem' }}>Targeted Question Bank</h2>
          {questions.map((q, idx) => {
            const isSelected = activeQuestion?.id === q.id;
            const ev = evaluations[q.id];
            const showPts = !!revealedPoints[q.id];
            return (
              <div
                key={q.id}
                className="card-flat"
                style={{
                  padding: '14px',
                  background: isSelected ? '#FFF6DF' : 'var(--surface)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '6px' }}>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <span className="badge">Q{idx + 1}</span>
                    <span className="badge badge-missing">{q.skill}</span>
                    <span className="badge">{q.difficulty}</span>
                  </div>
                  {ev && <span className="badge badge-have">{ev.score}/10</span>}
                </div>

                <p style={{ fontWeight: 700, marginBottom: '10px', fontSize: '0.94rem' }}>{q.question}</p>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`btn btn-sm ${isSelected ? 'btn-primary' : ''}`}
                    onClick={() => {
                      onSelectQuestion(q.id);
                      setAnswerDraft('');
                    }}
                  >
                    {isSelected ? 'Practicing Now' : 'Practice in Mock Mode'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() =>
                      setRevealedPoints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                  >
                    {showPts ? 'Hide key points' : 'Hint points'}
                  </button>
                </div>

                {showPts && q.keyPoints?.length > 0 && (
                  <ul style={{ margin: '10px 0 0', paddingLeft: '18px', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    {q.keyPoints.map((kp, kIdx) => (
                      <li key={kIdx}>{kp}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Mock Interview Arena */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Mock Interview Mode</h2>
            {activeQuestion && <span className="badge">{activeQuestion.type || 'Technical'}</span>}
          </div>

          {activeQuestion ? (
            <>
              <div className="card-cream">
                <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '4px' }}>
                  Interviewer asks ({activeQuestion.skill})
                </div>
                <p style={{ fontWeight: 700, fontSize: '1.02rem' }}>{activeQuestion.question}</p>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label className="field-label" htmlFor="mock-answer">Your Answer</label>
                <textarea
                  id="mock-answer"
                  className="textarea"
                  style={{ minHeight: '130px' }}
                  placeholder="Type how you would explain this aloud to an interviewer. Include the core concept, why it matters, and a concrete example or tradeoff..."
                  value={answerDraft}
                  onChange={(e) => setAnswerDraft(e.target.value)}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                    {answerDraft.trim() ? `${answerDraft.trim().split(/\s+/).length} words` : '0 words'}
                  </span>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={evaluating || !answerDraft.trim()}
                  >
                    {evaluating ? 'Scoring your answer...' : 'Submit for AI Score & Feedback'}
                  </button>
                </div>
              </form>

              {activeEval && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '6px' }}>
                  <div className="card-flat" style={{ background: '#FAF4E8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase' }}>
                        Interview Score
                      </div>
                      <p style={{ fontSize: '0.9rem', marginTop: '4px' }}>{activeEval.feedback}</p>
                    </div>
                    <div
                      style={{
                        minWidth: '72px',
                        textAlign: 'center',
                        padding: '10px',
                        border: '2px solid var(--ink)',
                        borderRadius: '4px',
                        background: activeEval.score >= 7 ? 'var(--secondary)' : 'var(--highlight)',
                        color: activeEval.score >= 7 ? '#FFFDF8' : 'var(--ink)',
                        fontFamily: 'var(--font-serif)',
                        fontWeight: 800,
                        fontSize: '1.4rem',
                      }}
                    >
                      {activeEval.score}/10
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="card-flat">
                      <span className="badge badge-have" style={{ marginBottom: '6px' }}>What worked</span>
                      <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.86rem' }}>
                        {(activeEval.strengths || []).map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="card-flat">
                      <span className="badge badge-missing" style={{ marginBottom: '6px' }}>Tighten next time</span>
                      <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.86rem' }}>
                        {(activeEval.improvements || []).map((imp, i) => (
                          <li key={i}>{imp}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="card-cream">
                    <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px' }}>
                      Improved Sample Answer
                    </div>
                    <p style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>{activeEval.improvedAnswer}</p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <p style={{ color: 'var(--ink-muted)' }}>Select a question on the left to start.</p>
          )}
        </div>
      </div>

      <div className="footer-nav">
        <button type="button" className="btn btn-sm" onClick={onBack}>
          Back to Progress Dashboard
        </button>
      </div>
    </section>
  );
}
