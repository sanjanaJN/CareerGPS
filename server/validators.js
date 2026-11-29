const isNonEmptyString = (v) => typeof v === 'string' && v.trim().length > 0;
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

export function validateCareers(data) {
  if (!data || !Array.isArray(data.recommendations) || data.recommendations.length < 3) {
    return false;
  }
  return data.recommendations.slice(0, 3).every(
    (c) =>
      c &&
      isNonEmptyString(c.title) &&
      isNum(c.matchPercent) &&
      Array.isArray(c.reasons) &&
      c.reasons.length > 0 &&
      isNonEmptyString(c.indiaSalaryRange) &&
      isNonEmptyString(c.demandLevel) &&
      isNonEmptyString(c.difficulty) &&
      isNum(c.timeToReadyWeeks) &&
      Array.isArray(c.requiredSkills) &&
      c.requiredSkills.length >= 4 &&
      c.requiredSkills.every((s) => s && isNonEmptyString(s.name) && isNum(s.targetLevel))
  );
}

export function validateQuiz(data) {
  if (!data || !Array.isArray(data.questions) || data.questions.length < 5) {
    return false;
  }
  return data.questions.slice(0, 5).every(
    (q) =>
      q &&
      isNonEmptyString(q.skill) &&
      isNonEmptyString(q.question) &&
      Array.isArray(q.options) &&
      q.options.length === 4 &&
      q.options.every(isNonEmptyString) &&
      Number.isInteger(q.correctIndex) &&
      q.correctIndex >= 0 &&
      q.correctIndex <= 3
  );
}

export function validateSkillGap(data) {
  if (!data || !isNum(data.readinessScore) || !Array.isArray(data.skills) || data.skills.length < 4) {
    return false;
  }
  const validStatuses = new Set(['HAVE', 'PARTIAL', 'MISSING']);
  return data.skills.every(
    (s) =>
      s &&
      isNonEmptyString(s.name) &&
      isNum(s.currentLevel) &&
      isNum(s.targetLevel) &&
      validStatuses.has(s.status)
  );
}

function isValidWeek(w) {
  return (
    w &&
    Number.isInteger(w.weekNumber) &&
    isNonEmptyString(w.focus) &&
    isNonEmptyString(w.milestone) &&
    isNum(w.estimatedHours) &&
    Array.isArray(w.tasks) &&
    w.tasks.length >= 2 &&
    w.tasks.every((t) => t && isNonEmptyString(t.title)) &&
    Array.isArray(w.resources) &&
    w.resources.length >= 1 &&
    w.resources.every((r) => r && isNonEmptyString(r.title))
  );
}

export function validateRoadmap(data) {
  return Boolean(data && Array.isArray(data.weeks) && data.weeks.length >= 1 && data.weeks.every(isValidWeek));
}

export function validateProjects(data) {
  if (!data || !Array.isArray(data.projects) || data.projects.length < 4) {
    return false;
  }
  return data.projects.slice(0, 4).every(
    (p) =>
      p &&
      isNonEmptyString(p.title) &&
      isNonEmptyString(p.level) &&
      Array.isArray(p.techStack) &&
      p.techStack.length > 0 &&
      Array.isArray(p.features) &&
      p.features.length > 0 &&
      isNonEmptyString(p.resumeBullet)
  );
}

export function validateReplan(data) {
  if (!data || !data.whatChanged || !Array.isArray(data.updatedWeeks) || data.updatedWeeks.length < 1) {
    return false;
  }
  const wc = data.whatChanged;
  return (
    Array.isArray(wc.added) &&
    Array.isArray(wc.removed) &&
    Array.isArray(wc.moved) &&
    data.updatedWeeks.every(isValidWeek)
  );
}

export function validateInterviewQuestions(data) {
  if (!data || !Array.isArray(data.questions) || data.questions.length < 4) {
    return false;
  }
  return data.questions.every(
    (q) =>
      q &&
      isNonEmptyString(q.skill) &&
      isNonEmptyString(q.question) &&
      isNonEmptyString(q.difficulty)
  );
}

export function validateInterviewEvaluation(data) {
  return Boolean(
    data &&
      isNum(data.score) &&
      data.score >= 0 &&
      data.score <= 10 &&
      isNonEmptyString(data.feedback) &&
      isNonEmptyString(data.improvedAnswer)
  );
}
