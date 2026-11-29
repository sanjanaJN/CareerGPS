import { useState } from 'react';
import { ArrowRightIcon } from '../components/Icons.jsx';

const INTEREST_OPTIONS = [
  'AI & Machine Learning',
  'Full Stack Web',
  'Data & Analytics',
  'Backend Systems',
  'Cloud & DevOps',
  'Mobile Apps',
  'Cybersecurity',
  'Product & UI Engineering',
];

const SKILL_SUGGESTIONS = [
  'Python',
  'JavaScript',
  'C++',
  'Java',
  'Basic Maths',
  'HTML/CSS',
  'React',
  'SQL',
  'Git',
  'Data Structures',
];

const GOAL_OPTIONS = [
  'Not sure',
  'AI/ML Engineer',
  'Full Stack Developer',
  'Data Scientist',
  'Backend Engineer',
  'Cloud / DevOps Engineer',
];

export default function OnboardingStep({ profile, onChangeProfile, onContinue, loading }) {
  const [customSkill, setCustomSkill] = useState('');
  const [error, setError] = useState('');

  const toggleItem = (field, value) => {
    const current = profile[field] || [];
    const next = current.includes(value)
      ? current.filter((x) => x !== value)
      : [...current, value];
    onChangeProfile({ ...profile, [field]: next });
  };

  const addCustomSkill = () => {
    const clean = customSkill.trim();
    if (!clean) return;
    if (!(profile.skills || []).includes(clean)) {
      onChangeProfile({ ...profile, skills: [...(profile.skills || []), clean] });
    }
    setCustomSkill('');
  };

  const loadDemoStudent = () => {
    setError('');
    onChangeProfile({
      name: 'Aarav Mehta',
      education: 'B.Tech CSE',
      year: '2nd year',
      interests: ['AI & Machine Learning', 'Data & Analytics'],
      skills: ['Python', 'Basic Maths', 'Git'],
      careerGoal: 'Not sure',
      hoursPerWeek: 10,
      timelineWeeks: 12,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!profile.name.trim()) {
      setError('Enter your name (or click "Load demo student" to test quickly).');
      return;
    }
    if ((profile.interests || []).length === 0) {
      setError('Pick at least one area of interest so CareerGPS can triangulate routes.');
      return;
    }
    setError('');
    onContinue();
  };

  return (
    <section>
      <div className="page-head">
        <div>
          <span className="kicker">Step 1 — Starting Coordinates</span>
          <h1 className="page-title">Set your origin</h1>
          <p className="page-desc">
            Tell CareerGPS where you are starting from, how many hours you can actually commit each
            week, and your target horizon.
          </p>
        </div>
        <button type="button" className="btn btn-highlight" onClick={loadDemoStudent}>
          Load demo student
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
        <div className="form-grid">
          <div className="field">
            <label className="field-label" htmlFor="student-name">Your Name</label>
            <input
              id="student-name"
              className="input"
              placeholder="e.g. Ananya Verma"
              value={profile.name}
              onChange={(e) => onChangeProfile({ ...profile, name: e.target.value })}
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="student-edu">Degree / Track</label>
            <input
              id="student-edu"
              className="input"
              placeholder="e.g. B.Tech CSE, BCA, B.Sc IT"
              value={profile.education}
              onChange={(e) => onChangeProfile({ ...profile, education: e.target.value })}
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="student-year">Current Year</label>
            <select
              id="student-year"
              className="select"
              value={profile.year}
              onChange={(e) => onChangeProfile({ ...profile, year: e.target.value })}
            >
              <option value="1st year">1st year</option>
              <option value="2nd year">2nd year</option>
              <option value="3rd year">3rd year</option>
              <option value="4th year">4th year</option>
              <option value="Recent graduate">Recent graduate</option>
            </select>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="career-goal">Career Goal</label>
            <select
              id="career-goal"
              className="select"
              value={profile.careerGoal}
              onChange={(e) => onChangeProfile({ ...profile, careerGoal: e.target.value })}
            >
              {GOAL_OPTIONS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <span className="field-label">Interests (pick 1 or more)</span>
          <div className="chip-grid">
            {INTEREST_OPTIONS.map((opt) => {
              const active = (profile.interests || []).includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleItem('interests', opt)}
                  className={`chip ${active ? 'selected' : ''}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="field">
          <span className="field-label">Current Skills (select or add your own)</span>
          <div className="chip-grid">
            {[...new Set([...SKILL_SUGGESTIONS, ...(profile.skills || [])])].map((sk) => {
              const active = (profile.skills || []).includes(sk);
              return (
                <button
                  key={sk}
                  type="button"
                  onClick={() => toggleItem('skills', sk)}
                  className={`chip ${active ? 'selected-primary' : ''}`}
                >
                  {sk}
                </button>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px', maxWidth: '420px' }}>
            <input
              className="input"
              placeholder="Add custom skill (e.g. Pandas, Figma)"
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomSkill();
                }
              }}
            />
            <button type="button" className="btn btn-sm" onClick={addCustomSkill}>
              Add
            </button>
          </div>
        </div>

        <div className="form-grid">
          <div className="card-cream">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: '8px' }}>
              <span>Weekly Time Budget</span>
              <span className="badge">{profile.hoursPerWeek} hrs / week</span>
            </div>
            <input
              type="range"
              min="4"
              max="35"
              step="1"
              className="slider"
              value={profile.hoursPerWeek}
              onChange={(e) => onChangeProfile({ ...profile, hoursPerWeek: Number(e.target.value) })}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '6px' }}>
              <span>4 hrs (alongside classes)</span>
              <span>35 hrs (full sprint)</span>
            </div>
          </div>

          <div className="card-cream">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: '8px' }}>
              <span>Target Timeline</span>
              <span className="badge">{profile.timelineWeeks} weeks</span>
            </div>
            <input
              type="range"
              min="4"
              max="24"
              step="1"
              className="slider"
              value={profile.timelineWeeks}
              onChange={(e) => onChangeProfile({ ...profile, timelineWeeks: Number(e.target.value) })}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '6px' }}>
              <span>4 weeks (crash prep)</span>
              <span>24 weeks (semester)</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Scanning career routes...' : 'Find my top 3 destinations'}
            <ArrowRightIcon />
          </button>
        </div>
      </form>
    </section>
  );
}
