import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

import { generateStructuredJSON } from './gemini.js';
import {
  validateCareers,
  validateQuiz,
  validateSkillGap,
  validateRoadmap,
  validateProjects,
  validateReplan,
  validateInterviewQuestions,
  validateInterviewEvaluation,
} from './validators.js';
import {
  fallbackCareers,
  fallbackQuiz,
  fallbackSkillGap,
  fallbackRoadmap,
  fallbackProjects,
  fallbackReplan,
  fallbackInterviewQuestions,
  fallbackInterviewEvaluate,
} from './fallbacks.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Load .env from project root or server directory
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  const hasKey = Boolean(
    process.env.GEMINI_API_KEY &&
      process.env.GEMINI_API_KEY.trim() !== 'your_key_here' &&
      process.env.GEMINI_API_KEY.trim().length >= 10
  );
  res.json({ ok: true, geminiConfigured: hasKey });
});

// 1. Career recommendations (Step 2)
app.post('/api/careers', async (req, res) => {
  const profile = req.body?.profile || {};
  const prompt = `You are a practical Indian tech career advisor for university students.
Student profile:
- Name: ${profile.name || 'Student'}
- Education: ${profile.education || 'B.Tech CSE'}, Year: ${profile.year || '2nd year'}
- Interests: ${(profile.interests || []).join(', ') || 'General Software & AI'}
- Current skills: ${(profile.skills || []).join(', ') || 'Basic programming'}
- Stated career goal: ${profile.careerGoal || 'Not sure'}
- Study budget: ${profile.hoursPerWeek || 10} hours/week for ${profile.timelineWeeks || 12} weeks

Recommend the top 3 realistic tech career paths for this student in the Indian job/internship market.
Return STRICT JSON with schema:
{
  "recommendations": [
    {
      "id": "kebab-case-id",
      "title": "Role Title",
      "matchPercent": 88,
      "reasons": ["specific reason 1", "specific reason 2", "specific reason 3"],
      "indiaSalaryRange": "₹6–14 LPA (fresher to 2 yrs)",
      "demandLevel": "Very High" | "High" | "Moderate",
      "difficulty": "Beginner-Friendly" | "Moderate" | "Challenging",
      "timeToReadyWeeks": 12,
      "requiredSkills": [
        { "name": "Skill Name", "targetLevel": 4, "importance": "Core" | "High" | "Practical" }
      ]
    }
  ]
}
Include 6-7 requiredSkills per career with targetLevel from 1 to 5.`;

  const result = await generateStructuredJSON({
    prompt,
    validator: validateCareers,
    fallbackFn: () => fallbackCareers(profile),
    label: 'careers',
  });
  res.json(result);
});

// 2. Skill calibration MCQ quiz (Step 3)
app.post('/api/quiz', async (req, res) => {
  const { roleTitle = 'AI/ML Engineer', requiredSkills = [] } = req.body || {};
  const topThree = requiredSkills.slice(0, 3).map((s) => s.name || s);

  const prompt = `Generate a practical 5-question multiple-choice diagnostic quiz for a tech student aiming for the role "${roleTitle}".
Focus the 5 questions across these 3 most important skills: ${topThree.join(', ') || 'core role skills'}.
Questions should test real conceptual understanding, not trivia.

Return STRICT JSON:
{
  "testedSkills": ["Skill 1", "Skill 2", "Skill 3"],
  "questions": [
    {
      "id": "q1",
      "skill": "Must exactly match one of testedSkills",
      "question": "Clear question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "1-2 sentence explanation"
    }
  ]
}
Provide exactly 5 questions and exactly 4 options per question.`;

  const result = await generateStructuredJSON({
    prompt,
    validator: validateQuiz,
    fallbackFn: () => fallbackQuiz(roleTitle),
    label: 'quiz',
  });
  res.json(result);
});

// 3. Skill gap analysis (Step 4)
app.post('/api/skill-gap', async (req, res) => {
  const { roleTitle = 'AI/ML Engineer', calibratedSkills = [], profile = {} } = req.body || {};

  const prompt = `Analyze the skill gap for a tech student targeting "${roleTitle}".
Student context: ${profile.education || 'B.Tech'}, ${profile.year || '2nd year'}, ${profile.hoursPerWeek || 10} hrs/week.
Calibrated student skills (1-5 scale, already adjusted by diagnostic quiz):
${JSON.stringify(calibratedSkills)}

Classify EVERY skill in the input as:
- "HAVE" if currentLevel >= targetLevel or currentLevel >= 4
- "PARTIAL" if currentLevel >= 2 and below targetLevel
- "MISSING" if currentLevel < 2

Compute a realistic overall readinessScore (0 to 100) and a short, human, GPS-themed summaryHeadline (e.g., "You're 3 skills away from your first internship"). Avoid generic hype.

Return STRICT JSON:
{
  "readinessScore": 45,
  "summaryHeadline": "Short concrete headline",
  "skills": [
    {
      "name": "Skill Name",
      "currentLevel": 2.5,
      "targetLevel": 4,
      "status": "HAVE" | "PARTIAL" | "MISSING",
      "note": "Concise 1-sentence guidance"
    }
  ]
}`;

  const result = await generateStructuredJSON({
    prompt,
    validator: validateSkillGap,
    fallbackFn: () => fallbackSkillGap(roleTitle, calibratedSkills),
    label: 'skill-gap',
  });
  res.json(result);
});

// 4. Personalized weekly roadmap (Step 5)
app.post('/api/roadmap', async (req, res) => {
  const { roleTitle = 'AI/ML Engineer', profile = {}, skillGap = {} } = req.body || {};
  const totalWeeks = Math.max(4, Math.min(24, Number(profile.timelineWeeks) || 12));
  const hoursPerWeek = Math.max(3, Math.min(40, Number(profile.hoursPerWeek) || 10));

  const prompt = `Build a realistic, week-by-week learning roadmap for a student targeting "${roleTitle}".
Constraints:
- Exact number of weeks: ${totalWeeks}
- Weekly time budget: ${hoursPerWeek} hours/week (sum of task estHours per week must be close to ${hoursPerWeek})
- Prioritize MISSING and PARTIAL skills from this skill gap:
${JSON.stringify(skillGap.skills || [])}

Return STRICT JSON:
{
  "totalWeeks": ${totalWeeks},
  "weeklyHours": ${hoursPerWeek},
  "weeks": [
    {
      "weekNumber": 1,
      "focus": "Concise theme for the week",
      "estimatedHours": ${hoursPerWeek},
      "milestone": "Concrete deliverable or checkpoint by end of week",
      "tasks": [
        {
          "id": "w1-t1",
          "title": "Actionable task",
          "estHours": 3,
          "skillTag": "Skill Name"
        }
      ],
      "resources": [
        {
          "title": "Free resource name",
          "url": "https://...",
          "type": "Docs" | "Course" | "Tutorial" | "Practice"
        }
      ]
    }
  ]
}
Include 3 to 5 tasks and 1 to 2 real free resources (e.g., official docs, freeCodeCamp, Kaggle, PyTorch tutorials, roadmap.sh, CS50, MDN) per week. Provide all ${totalWeeks} weeks.`;

  const result = await generateStructuredJSON({
    prompt,
    validator: validateRoadmap,
    fallbackFn: () => fallbackRoadmap(roleTitle, profile, skillGap),
    label: 'roadmap',
  });
  res.json(result);
});

// 5. Project recommendations (Step 6)
app.post('/api/projects', async (req, res) => {
  const { roleTitle = 'AI/ML Engineer', skillGap = {} } = req.body || {};
  const prompt = `Recommend 4 portfolio projects for a tech student targeting "${roleTitle}", aligned with their skill gaps:
${JSON.stringify((skillGap.skills || []).map((s) => ({ name: s.name, status: s.status })))}

Order them: 1 Beginner, 2 Intermediate, 1 Advanced.
Each project must be practical for campus placements/internships and include a strong, quantified resume bullet.

Return STRICT JSON:
{
  "projects": [
    {
      "id": "p1",
      "title": "Project Name",
      "level": "Beginner" | "Intermediate" | "Advanced",
      "summary": "1-2 sentence description",
      "techStack": ["Tech 1", "Tech 2", "Tech 3"],
      "features": ["Feature 1", "Feature 2", "Feature 3"],
      "estimatedHours": 16,
      "resumeBullet": "Action-verb resume bullet with concrete engineering detail and metric"
    }
  ]
}`;

  const result = await generateStructuredJSON({
    prompt,
    validator: validateProjects,
    fallbackFn: () => fallbackProjects(roleTitle),
    label: 'projects',
  });
  res.json(result);
});

// 6. Adaptive re-plan (Step 8 - Key Differentiator)
app.post('/api/replan', async (req, res) => {
  const {
    roleTitle = 'AI/ML Engineer',
    currentWeek = 1,
    hoursPerWeek = 10,
    remainingWeeks = [],
    completedTasks = [],
    missedTasks = [],
    checkInNote = '',
  } = req.body || {};

  const prompt = `You are CareerGPS recalculating a student's route for "${roleTitle}".
Current week: ${currentWeek}
Weekly time budget: ${hoursPerWeek} hours/week
Completed tasks so far (${completedTasks.length}): ${JSON.stringify(completedTasks.slice(-12).map((t) => t.title))}
Missed / unfinished tasks from earlier or current week (${missedTasks.length}): ${JSON.stringify(missedTasks.map((t) => ({ title: t.title, skillTag: t.skillTag, estHours: t.estHours })))}
Student's weekly check-in note: "${checkInNote || 'No note provided'}"

Current remaining weeks (${remainingWeeks.length} weeks, starting at weekNumber ${remainingWeeks[0]?.weekNumber || currentWeek}):
${JSON.stringify(remainingWeeks)}

Re-plan ONLY the remaining ${remainingWeeks.length} weeks (preserving their weekNumber values).
- Carry forward critical missed skills without overloading weekly hours beyond ~${hoursPerWeek} hrs.
- Adapt tasks based on the student's check-in note (e.g., add focused practice if they struggled, or accelerate if they finished early).
- Clearly summarize what changed in added, removed, and moved arrays.

Return STRICT JSON:
{
  "summary": "1-2 sentence summary of the route recalculation",
  "whatChanged": {
    "added": ["Concrete description of added task/focus"],
    "removed": ["Concrete description of trimmed/dropped task"],
    "moved": ["Concrete description of shifted task across weeks"]
  },
  "updatedWeeks": [
    {
      "weekNumber": ${remainingWeeks[0]?.weekNumber || currentWeek},
      "focus": "Updated week focus",
      "estimatedHours": ${hoursPerWeek},
      "milestone": "Updated milestone",
      "tasks": [
        { "id": "re-w1-t1", "title": "Task", "estHours": 3, "skillTag": "Skill" }
      ],
      "resources": [
        { "title": "Resource", "url": "https://...", "type": "Docs" }
      ]
    }
  ]
}`;

  const result = await generateStructuredJSON({
    prompt,
    validator: validateReplan,
    fallbackFn: () =>
      fallbackReplan({
        roleTitle,
        currentWeek,
        remainingWeeks,
        missedTasks,
        completedTasks,
        checkInNote,
        hoursPerWeek,
      }),
    label: 'replan',
  });
  res.json(result);
});

// 7. Interview questions weighted toward weak skills (Step 9)
app.post('/api/interview/questions', async (req, res) => {
  const { roleTitle = 'AI/ML Engineer', weakSkills = [] } = req.body || {};

  const prompt = `Generate 5 realistic technical interview questions for a student applying for "${roleTitle}" internships/junior roles in India.
Weight the questions toward their weak skills: ${weakSkills.join(', ') || 'core fundamentals'}.

Return STRICT JSON:
{
  "questions": [
    {
      "id": "iq1",
      "skill": "Target skill name",
      "difficulty": "Easy" | "Medium" | "Hard",
      "type": "Conceptual" | "Applied" | "System Design" | "Coding/Practical",
      "question": "Clear interview question",
      "keyPoints": ["Key point 1", "Key point 2", "Key point 3"]
    }
  ]
}`;

  const result = await generateStructuredJSON({
    prompt,
    validator: validateInterviewQuestions,
    fallbackFn: () => fallbackInterviewQuestions(roleTitle, weakSkills),
    label: 'interview-questions',
  });
  res.json(result);
});

// 8. Mock interview answer evaluation (Step 9)
app.post('/api/interview/evaluate', async (req, res) => {
  const { roleTitle = 'AI/ML Engineer', question = '', answer = '', skill = '' } = req.body || {};

  const prompt = `Evaluate a student's mock interview answer for the role "${roleTitle}" (skill: "${skill}").
Question: "${question}"
Student's answer: "${answer}"

Score fairly from 0 to 10, give concrete strengths and improvements, concise direct feedback, and an improved model answer a strong candidate would give in 4-6 sentences.

Return STRICT JSON:
{
  "score": 7,
  "strengths": ["Strength 1"],
  "improvements": ["Improvement 1", "Improvement 2"],
  "feedback": "Direct 2-3 sentence coaching note",
  "improvedAnswer": "Strong sample answer"
}`;

  const result = await generateStructuredJSON({
    prompt,
    validator: validateInterviewEvaluation,
    fallbackFn: () => fallbackInterviewEvaluate({ question, answer, skill }),
    label: 'interview-evaluate',
  });
  res.json(result);
});

app.listen(PORT, () => {
  console.log(`CareerGPS server listening on http://localhost:${PORT}`);
});
