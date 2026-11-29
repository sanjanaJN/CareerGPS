import { useState, useEffect, useMemo } from 'react';
import TopStepper from './components/TopStepper.jsx';
import OnboardingStep from './screens/OnboardingStep.jsx';
import CareerExplorerStep from './screens/CareerExplorerStep.jsx';
import SkillAssessmentStep from './screens/SkillAssessmentStep.jsx';
import SkillGapStep from './screens/SkillGapStep.jsx';
import RoadmapStep from './screens/RoadmapStep.jsx';
import ProjectsStep from './screens/ProjectsStep.jsx';
import ProgressDashboardStep from './screens/ProgressDashboardStep.jsx';
import ReplanStep from './screens/ReplanStep.jsx';
import InterviewPrepStep from './screens/InterviewPrepStep.jsx';
import { postAI } from './api.js';

const STORAGE_KEY = 'careergps_state_v1';

const DEFAULT_PROFILE = {
  name: '',
  education: 'B.Tech CSE',
  year: '2nd year',
  interests: [],
  skills: [],
  careerGoal: 'Not sure',
  hoursPerWeek: 10,
  timelineWeeks: 12,
};

function getInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.profile) return parsed;
    }
  } catch {
    // Ignore corrupted storage
  }
  return {
    currentStep: 1,
    maxUnlockedStep: 1,
    profile: DEFAULT_PROFILE,
    recommendations: [],
    selectedCareer: null,
    ratings: {},
    quiz: null,
    quizAnswers: {},
    quizSubmitted: false,
    skillGap: null,
    roadmap: null,
    currentWeek: 1,
    completedTaskIds: [],
    projects: [],
    completedProjectIds: [],
    streak: { count: 0, lastDate: null },
    checkInNote: '',
    checkInHistory: [],
    replanResult: null,
    interviewQuestions: [],
    selectedQuestionId: null,
    interviewEvaluations: {},
    offlineSample: false,
  };
}

export default function App() {
  const [state, setState] = useState(getInitialState);
  const [loading, setLoading] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const updateState = (patch) => setState((prev) => ({ ...prev, ...patch }));

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setErrorMsg('');
    setState({
      currentStep: 1,
      maxUnlockedStep: 1,
      profile: DEFAULT_PROFILE,
      recommendations: [],
      selectedCareer: null,
      ratings: {},
      quiz: null,
      quizAnswers: {},
      quizSubmitted: false,
      skillGap: null,
      roadmap: null,
      currentWeek: 1,
      completedTaskIds: [],
      projects: [],
      completedProjectIds: [],
      streak: { count: 0, lastDate: null },
      checkInNote: '',
      checkInHistory: [],
      replanResult: null,
      interviewQuestions: [],
      selectedQuestionId: null,
      interviewEvaluations: {},
      offlineSample: false,
    });
  };

  // Compute calibrated skills from self ratings + quiz score
  const calibratedSkills = useMemo(() => {
    const reqs = state.selectedCareer?.requiredSkills || [];
    const questions = state.quiz?.questions || [];

    return reqs.map((req) => {
      const selfLevel = state.ratings[req.name] ?? 2;
      if (!state.quizSubmitted) {
        return {
          name: req.name,
          targetLevel: req.targetLevel,
          selfLevel,
          adjustedLevel: selfLevel,
          delta: 0,
        };
      }

      const skillQs = questions.filter(
        (q) => q.skill?.toLowerCase() === req.name.toLowerCase()
      );
      if (skillQs.length === 0) {
        return {
          name: req.name,
          targetLevel: req.targetLevel,
          selfLevel,
          adjustedLevel: selfLevel,
          delta: 0,
        };
      }

      const correct = skillQs.filter((q) => state.quizAnswers[q.id] === q.correctIndex).length;
      const ratio = correct / skillQs.length;
      let adjustedLevel = selfLevel;
      if (ratio >= 0.99 && selfLevel < 5) {
        adjustedLevel = Math.min(5, selfLevel + 1);
      } else if (ratio === 0 && selfLevel > 1) {
        adjustedLevel = Math.max(1, selfLevel - 1);
      } else if (ratio < 0.5 && selfLevel >= 4) {
        adjustedLevel = selfLevel - 1;
      }

      return {
        name: req.name,
        targetLevel: req.targetLevel,
        selfLevel,
        adjustedLevel,
        delta: adjustedLevel - selfLevel,
      };
    });
  }, [state.selectedCareer, state.ratings, state.quiz, state.quizAnswers, state.quizSubmitted]);

  // Step 1 -> Step 2: Fetch career recommendations
  const handleFetchCareers = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await postAI('careers', { profile: state.profile });
      updateState({
        recommendations: res.data.recommendations || [],
        offlineSample: Boolean(res.offlineSample),
        currentStep: 2,
        maxUnlockedStep: Math.max(state.maxUnlockedStep, 2),
      });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Step 2 -> Step 3: Select career & generate diagnostic quiz
  const handleSelectCareer = async (career) => {
    setLoading(true);
    setErrorMsg('');
    try {
      // Pre-seed self ratings based on onboarding skills
      const studentSkillsLower = (state.profile.skills || []).map((s) => s.toLowerCase());
      const initialRatings = {};
      (career.requiredSkills || []).forEach((req) => {
        const reqLower = req.name.toLowerCase();
        const hasMatch = studentSkillsLower.some(
          (sk) => reqLower.includes(sk) || sk.includes(reqLower.split(' ')[0])
        );
        initialRatings[req.name] = hasMatch ? 3 : 1;
      });

      const res = await postAI('quiz', {
        roleTitle: career.title,
        requiredSkills: career.requiredSkills || [],
      });

      updateState({
        selectedCareer: career,
        ratings: initialRatings,
        quiz: res.data,
        quizAnswers: {},
        quizSubmitted: false,
        skillGap: null,
        roadmap: null,
        projects: [],
        replanResult: null,
        interviewQuestions: [],
        interviewEvaluations: {},
        offlineSample: Boolean(res.offlineSample),
        currentStep: 3,
        maxUnlockedStep: Math.max(state.maxUnlockedStep, 3),
      });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Step 3 -> Step 4: Analyze skill gap
  const handleRunSkillGap = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await postAI('skill-gap', {
        roleTitle: state.selectedCareer?.title,
        calibratedSkills,
        profile: state.profile,
      });
      updateState({
        skillGap: res.data,
        offlineSample: Boolean(res.offlineSample),
        currentStep: 4,
        maxUnlockedStep: Math.max(state.maxUnlockedStep, 4),
      });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Step 4 -> Step 5: Generate personalised roadmap
  const handleGenerateRoadmap = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await postAI('roadmap', {
        roleTitle: state.selectedCareer?.title,
        profile: state.profile,
        skillGap: state.skillGap,
      });
      updateState({
        roadmap: res.data,
        currentWeek: 1,
        completedTaskIds: [],
        replanResult: null,
        offlineSample: Boolean(res.offlineSample),
        currentStep: 5,
        maxUnlockedStep: Math.max(state.maxUnlockedStep, 5),
      });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Step 5 -> Step 6: Fetch projects
  const handleFetchProjects = async (force = false) => {
    if (!force && state.projects.length > 0) {
      updateState({
        currentStep: 6,
        maxUnlockedStep: Math.max(state.maxUnlockedStep, 6),
      });
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await postAI('projects', {
        roleTitle: state.selectedCareer?.title,
        skillGap: state.skillGap,
      });
      updateState({
        projects: res.data.projects || [],
        offlineSample: Boolean(res.offlineSample),
        currentStep: 6,
        maxUnlockedStep: Math.max(state.maxUnlockedStep, 6),
      });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Toggle task completion & bump streak if needed
  const handleToggleTask = (taskId) => {
    const exists = state.completedTaskIds.includes(taskId);
    const nextIds = exists
      ? state.completedTaskIds.filter((id) => id !== taskId)
      : [...state.completedTaskIds, taskId];
    updateState({ completedTaskIds: nextIds });
  };

  const handleToggleProject = (projId) => {
    const exists = state.completedProjectIds.includes(projId);
    const nextIds = exists
      ? state.completedProjectIds.filter((id) => id !== projId)
      : [...state.completedProjectIds, projId];
    updateState({ completedProjectIds: nextIds });
  };

  const handleLogStreakToday = () => {
    const today = new Date().toISOString().slice(0, 10);
    if (state.streak.lastDate === today) return;

    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const nextCount = state.streak.lastDate === yesterday ? state.streak.count + 1 : 1;
    updateState({
      streak: { count: nextCount, lastDate: today },
    });
  };

  const handleSaveCheckIn = (note) => {
    const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    updateState({
      checkInHistory: [{ week: state.currentWeek, date, note }, ...state.checkInHistory],
    });
  };

  // Step 8: Adaptive Re-plan
  const handleRunReplan = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const weeks = state.roadmap?.weeks || [];
      const pastAndCurrent = weeks.filter((w) => w.weekNumber <= state.currentWeek);
      const pastTasks = pastAndCurrent.flatMap((w) => w.tasks || []);
      const completedTasks = pastTasks.filter((t) => state.completedTaskIds.includes(t.id));
      const missedTasks = pastTasks.filter((t) => !state.completedTaskIds.includes(t.id));
      const remainingWeeks = weeks.filter((w) => w.weekNumber >= state.currentWeek);

      const res = await postAI('replan', {
        roleTitle: state.selectedCareer?.title,
        currentWeek: state.currentWeek,
        hoursPerWeek: state.profile.hoursPerWeek,
        remainingWeeks,
        completedTasks,
        missedTasks,
        checkInNote: state.checkInNote,
      });

      const updatedWeeks = res.data.updatedWeeks || [];
      const preservedPast = weeks.filter((w) => w.weekNumber < state.currentWeek);
      const mergedWeeks = [...preservedPast, ...updatedWeeks].sort(
        (a, b) => a.weekNumber - b.weekNumber
      );

      updateState({
        roadmap: {
          ...state.roadmap,
          weeks: mergedWeeks,
        },
        replanResult: res.data,
        offlineSample: Boolean(res.offlineSample),
        maxUnlockedStep: Math.max(state.maxUnlockedStep, 8),
      });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Step 9: Interview Prep
  const handleOpenInterview = async (force = false) => {
    if (!force && state.interviewQuestions.length > 0) {
      updateState({
        currentStep: 9,
        maxUnlockedStep: Math.max(state.maxUnlockedStep, 9),
      });
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const weakSkills = (state.skillGap?.skills || [])
        .filter((s) => s.status !== 'HAVE')
        .map((s) => s.name);

      const res = await postAI('interview/questions', {
        roleTitle: state.selectedCareer?.title,
        weakSkills,
      });
      const qs = res.data.questions || [];
      updateState({
        interviewQuestions: qs,
        selectedQuestionId: qs[0]?.id || null,
        offlineSample: Boolean(res.offlineSample),
        currentStep: 9,
        maxUnlockedStep: Math.max(state.maxUnlockedStep, 9),
      });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEvaluateAnswer = async (questionObj, answerText) => {
    setEvaluating(true);
    setErrorMsg('');
    try {
      const res = await postAI('interview/evaluate', {
        roleTitle: state.selectedCareer?.title,
        question: questionObj.question,
        skill: questionObj.skill,
        answer: answerText,
      });
      updateState({
        interviewEvaluations: {
          ...state.interviewEvaluations,
          [questionObj.id]: res.data,
        },
        offlineSample: Boolean(res.offlineSample),
      });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setEvaluating(false);
    }
  };

  const handleNavigateStep = (stepId) => {
    setErrorMsg('');
    if (stepId === 6 && state.projects.length === 0) {
      handleFetchProjects(false);
      return;
    }
    if (stepId === 9 && state.interviewQuestions.length === 0) {
      handleOpenInterview(false);
      return;
    }
    updateState({ currentStep: stepId });
  };

  const weakSkillNames = (state.skillGap?.skills || [])
    .filter((s) => s.status !== 'HAVE')
    .map((s) => s.name);

  return (
    <div className="app-shell">
      <TopStepper
        currentStep={state.currentStep}
        maxUnlockedStep={state.maxUnlockedStep}
        onSelectStep={handleNavigateStep}
        selectedRoleTitle={state.selectedCareer?.title}
        offlineSample={state.offlineSample}
        onReset={handleReset}
      />

      <main className="main-container">
        {errorMsg && <div className="error-banner">{errorMsg}</div>}

        {state.currentStep === 1 && (
          <OnboardingStep
            profile={state.profile}
            onChangeProfile={(profile) => updateState({ profile })}
            onContinue={handleFetchCareers}
            loading={loading}
          />
        )}

        {state.currentStep === 2 && (
          <CareerExplorerStep
            recommendations={state.recommendations}
            selectedCareer={state.selectedCareer}
            onSelectCareer={handleSelectCareer}
            onRefreshCareers={handleFetchCareers}
            onBack={() => updateState({ currentStep: 1 })}
            loading={loading}
          />
        )}

        {state.currentStep === 3 && (
          <SkillAssessmentStep
            career={state.selectedCareer}
            ratings={state.ratings}
            onChangeRating={(skill, level) =>
              updateState({ ratings: { ...state.ratings, [skill]: level } })
            }
            quiz={state.quiz}
            quizAnswers={state.quizAnswers}
            onSelectAnswer={(qId, optIdx) =>
              updateState({ quizAnswers: { ...state.quizAnswers, [qId]: optIdx } })
            }
            quizSubmitted={state.quizSubmitted}
            onSubmitQuiz={() => updateState({ quizSubmitted: true })}
            calibratedSkills={calibratedSkills}
            onContinueToGap={handleRunSkillGap}
            onBack={() => updateState({ currentStep: 2 })}
            loading={loading}
          />
        )}

        {state.currentStep === 4 && (
          <SkillGapStep
            career={state.selectedCareer}
            skillGap={state.skillGap}
            onGenerateRoadmap={handleGenerateRoadmap}
            onBack={() => updateState({ currentStep: 3 })}
            loading={loading}
          />
        )}

        {state.currentStep === 5 && (
          <RoadmapStep
            career={state.selectedCareer}
            roadmap={state.roadmap}
            currentWeek={state.currentWeek}
            onSetCurrentWeek={(w) => updateState({ currentWeek: w })}
            completedTaskIds={state.completedTaskIds}
            onToggleTask={handleToggleTask}
            onContinueToProjects={() => handleFetchProjects(false)}
            onGoToReplan={() =>
              updateState({
                currentStep: 8,
                maxUnlockedStep: Math.max(state.maxUnlockedStep, 8),
              })
            }
            onBack={() => updateState({ currentStep: 4 })}
            loading={loading}
          />
        )}

        {state.currentStep === 6 && (
          <ProjectsStep
            career={state.selectedCareer}
            projects={state.projects}
            completedProjectIds={state.completedProjectIds}
            onToggleProject={handleToggleProject}
            onRegenerateProjects={() => handleFetchProjects(true)}
            onContinueToDashboard={() =>
              updateState({
                currentStep: 7,
                maxUnlockedStep: Math.max(state.maxUnlockedStep, 9),
              })
            }
            onBack={() => updateState({ currentStep: 5 })}
            loading={loading}
          />
        )}

        {state.currentStep === 7 && (
          <ProgressDashboardStep
            career={state.selectedCareer}
            roadmap={state.roadmap}
            currentWeek={state.currentWeek}
            onSetCurrentWeek={(w) => updateState({ currentWeek: w })}
            completedTaskIds={state.completedTaskIds}
            onToggleTask={handleToggleTask}
            completedProjectIds={state.completedProjectIds}
            baseReadinessScore={state.skillGap?.readinessScore ?? 0}
            streak={state.streak}
            onLogStreakToday={handleLogStreakToday}
            checkInNote={state.checkInNote}
            onChangeCheckInNote={(checkInNote) => updateState({ checkInNote })}
            checkInHistory={state.checkInHistory}
            onSaveCheckIn={handleSaveCheckIn}
            onGoToReplan={() =>
              updateState({
                currentStep: 8,
                maxUnlockedStep: Math.max(state.maxUnlockedStep, 9),
              })
            }
            onGoToInterview={() => handleOpenInterview(false)}
            onBack={() => updateState({ currentStep: 6 })}
          />
        )}

        {state.currentStep === 8 && (
          <ReplanStep
            career={state.selectedCareer}
            roadmap={state.roadmap}
            currentWeek={state.currentWeek}
            completedTaskIds={state.completedTaskIds}
            checkInNote={state.checkInNote}
            onChangeCheckInNote={(checkInNote) => updateState({ checkInNote })}
            replanResult={state.replanResult}
            onRunReplan={handleRunReplan}
            onViewRoadmap={() => updateState({ currentStep: 5 })}
            onBack={() => updateState({ currentStep: 7 })}
            loading={loading}
          />
        )}

        {state.currentStep === 9 && (
          <InterviewPrepStep
            career={state.selectedCareer}
            weakSkills={weakSkillNames}
            questions={state.interviewQuestions}
            selectedQuestionId={state.selectedQuestionId}
            onSelectQuestion={(selectedQuestionId) => updateState({ selectedQuestionId })}
            onRegenerateQuestions={() => handleOpenInterview(true)}
            onEvaluateAnswer={handleEvaluateAnswer}
            evaluations={state.interviewEvaluations}
            onBack={() => updateState({ currentStep: 7 })}
            loadingQuestions={loading}
            evaluating={evaluating}
          />
        )}
      </main>
    </div>
  );
}
