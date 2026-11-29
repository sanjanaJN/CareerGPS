import { CompassIcon, CheckIcon } from './Icons.jsx';

export const STEPS = [
  { id: 1, short: 'Origin', label: 'Onboarding' },
  { id: 2, short: 'Destination', label: 'Explore Roles' },
  { id: 3, short: 'Calibrate', label: 'Skill Quiz' },
  { id: 4, short: 'Gap Check', label: 'Skill Gap' },
  { id: 5, short: 'Route', label: 'Roadmap' },
  { id: 6, short: 'Proof', label: 'Projects' },
  { id: 7, short: 'Track', label: 'Progress' },
  { id: 8, short: 'Recalculate', label: 'Re-plan' },
  { id: 9, short: 'Final Mile', label: 'Interview' },
];

export default function TopStepper({
  currentStep,
  maxUnlockedStep,
  onSelectStep,
  selectedRoleTitle,
  offlineSample,
  onReset,
}) {
  return (
    <header className="top-header no-print">
      <div className="header-inner">
        <div className="brand-row">
          <div className="brand-left">
            <div className="brand-mark" aria-hidden="true">
              <CompassIcon size={21} />
            </div>
            <div>
              <div className="brand-title">CareerGPS</div>
              <div className="brand-sub">
                {selectedRoleTitle
                  ? `Destination locked: ${selectedRoleTitle}`
                  : 'Not another roadmap generator. A navigator that recalculates.'}
              </div>
            </div>
          </div>

          <div className="header-badges">
            {offlineSample && (
              <span
                className="badge badge-offline"
                title="Gemini API key not active or unreachable; serving built-in sample data"
              >
                Offline sample
              </span>
            )}
            <button type="button" className="btn btn-sm" onClick={onReset}>
              Reset route
            </button>
          </div>
        </div>

        <nav className="stepper-track" aria-label="CareerGPS Steps">
          {STEPS.map((s) => {
            const isActive = s.id === currentStep;
            const isDone = s.id < currentStep && s.id <= maxUnlockedStep;
            const isLocked = s.id > maxUnlockedStep;
            return (
              <button
                key={s.id}
                type="button"
                disabled={isLocked}
                onClick={() => onSelectStep(s.id)}
                className={`step-pill ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}`}
                title={isLocked ? 'Complete earlier coordinates first' : s.label}
              >
                <span className="step-num">
                  {isDone ? <CheckIcon size={11} /> : s.id}
                </span>
                <span>{s.short}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
