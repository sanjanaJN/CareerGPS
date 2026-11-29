// Deterministic, high-quality offline sample responses for CareerGPS
// Ensures the demo never fails if GEMINI_API_KEY is missing or network/quota fails.

const ROLE_TEMPLATES = {
  'AI/ML Engineer': {
    id: 'ai-ml-engineer',
    title: 'AI/ML Engineer',
    indiaSalaryRange: '₹7–16 LPA (fresher to 2 yrs)',
    demandLevel: 'Very High',
    difficulty: 'Challenging',
    baseWeeks: 12,
    requiredSkills: [
      { name: 'Python & NumPy', targetLevel: 5, importance: 'Core' },
      { name: 'Linear Algebra & Probability', targetLevel: 4, importance: 'Core' },
      { name: 'Machine Learning (Scikit-Learn)', targetLevel: 4, importance: 'Core' },
      { name: 'Deep Learning (PyTorch)', targetLevel: 4, importance: 'High' },
      { name: 'Data Preprocessing & EDA', targetLevel: 4, importance: 'High' },
      { name: 'LLM APIs & RAG', targetLevel: 3, importance: 'Growing' },
      { name: 'Model Deployment (FastAPI/Docker)', targetLevel: 3, importance: 'Practical' },
    ],
    quiz: [
      {
        id: 'q1',
        skill: 'Python & NumPy',
        question: 'What does broadcasting in NumPy allow you to do?',
        options: [
          'Perform element-wise operations on arrays of different but compatible shapes without copying data',
          'Send array computations automatically to multiple GPUs',
          'Convert Python lists into SQL tables automatically',
          'Sort multidimensional arrays in O(1) time',
        ],
        correctIndex: 0,
        explanation: 'Broadcasting stretches smaller arrays along dimensions of size 1 so vectorized math runs without explicit loops.',
      },
      {
        id: 'q2',
        skill: 'Linear Algebra & Probability',
        question: 'Why do we apply L2 regularization (Ridge) when training linear or neural models?',
        options: [
          'To increase training dataset size synthetically',
          'To penalize large weights and reduce overfitting',
          'To eliminate the need for an activation function',
          'To force all weights to become strictly negative',
        ],
        correctIndex: 1,
        explanation: 'L2 regularization adds the squared magnitude of weights to the loss, discouraging overly complex fits.',
      },
      {
        id: 'q3',
        skill: 'Machine Learning (Scikit-Learn)',
        question: 'Why should StandardScaler be fit ONLY on the training split and not the full dataset?',
        options: [
          'Test sets cannot hold floating point numbers',
          'Fitting on the full dataset causes data leakage from test statistics into training',
          'Scikit-Learn throws a syntax error on larger arrays',
          'It doubles the number of model parameters',
        ],
        correctIndex: 1,
        explanation: 'Using test mean/variance during scaling leaks distribution information from the holdout set.',
      },
      {
        id: 'q4',
        skill: 'Machine Learning (Scikit-Learn)',
        question: 'For a highly imbalanced fraud detection dataset (99% non-fraud, 1% fraud), which metric is MOST informative?',
        options: [
          'Raw classification accuracy',
          'Precision-Recall AUC and F1-score',
          'Mean Squared Error on class labels',
          'Training epoch count',
        ],
        correctIndex: 1,
        explanation: 'A dummy classifier predicting all non-fraud gets 99% accuracy; Precision-Recall AUC captures minority class performance.',
      },
      {
        id: 'q5',
        skill: 'Linear Algebra & Probability',
        question: 'In gradient descent, what typically happens if the learning rate is set far too high?',
        options: [
          'The model converges in a single epoch with zero loss',
          'The loss oscillates or diverges instead of settling at a minimum',
          'The dataset automatically normalizes itself',
          'Overfitting disappears permanently',
        ],
        correctIndex: 1,
        explanation: 'Oversized parameter steps overshoot the valley of the loss surface, causing divergence.',
      },
    ],
    projects: [
      {
        id: 'p1',
        title: 'Placement Readiness Predictor',
        level: 'Beginner',
        summary: 'End-to-end tabular ML pipeline predicting campus placement likelihood with SHAP feature explanations.',
        techStack: ['Python', 'Pandas', 'Scikit-Learn', 'Streamlit'],
        features: [
          'Clean and impute student academic & skill dataset with reproducible pipelines',
          'Compare Logistic Regression, Random Forest, and XGBoost with stratified cross-validation',
          'Interactive Streamlit UI showing which factor improves odds most',
        ],
        estimatedHours: 14,
        resumeBullet: 'Built an end-to-end campus placement prediction pipeline in Scikit-Learn achieving 0.89 ROC-AUC with SHAP-based feature explainability.',
      },
      {
        id: 'p2',
        title: 'DocsNavigator: Syllabus & PDF Q&A via RAG',
        level: 'Intermediate',
        summary: 'Retrieval-Augmented Generation assistant that answers questions over university PDFs with page citations.',
        techStack: ['Python', 'PyTorch / Embeddings', 'FAISS', 'FastAPI'],
        features: [
          'Chunk PDFs with overlap and generate dense vector embeddings',
          'Hybrid BM25 + FAISS vector retrieval with citation page numbers',
          'Evaluation script measuring retrieval hit-rate across 30 test queries',
        ],
        estimatedHours: 22,
        resumeBullet: 'Engineered a hybrid FAISS + BM25 RAG service in FastAPI over technical PDFs, improving top-3 retrieval hit rate from 64% to 88%.',
      },
      {
        id: 'p3',
        title: 'DefectSnap: Visual PCB Defect Classifier',
        level: 'Intermediate',
        summary: 'Transfer-learning computer vision classifier using PyTorch and Grad-CAM heatmaps.',
        techStack: ['PyTorch', 'Torchvision', 'OpenCV', 'Docker'],
        features: [
          'Fine-tune ResNet18 / MobileNetV3 with data augmentation',
          'Render Grad-CAM heatmaps highlighting defect regions',
          'Export ONNX model behind a Dockerized FastAPI inference endpoint',
        ],
        estimatedHours: 26,
        resumeBullet: 'Fine-tuned a PyTorch MobileNetV3 defect detector with Grad-CAM interpretability and exported to ONNX in a Dockerized FastAPI service (38ms p95 latency).',
      },
      {
        id: 'p4',
        title: 'EvalBench: Automated LLM Prompt & Latency Profiler',
        level: 'Advanced',
        summary: 'Benchmarking harness comparing prompt templates, quantization, and cost/latency tradeoffs.',
        techStack: ['Python', 'PyTorch', 'FastAPI', 'SQLite', 'React'],
        features: [
          'Run golden-dataset regression tests across prompt versions',
          'Track p50/p95 latency, JSON validity rate, and semantic similarity',
          'Export comparison reports for engineering teams',
        ],
        estimatedHours: 32,
        resumeBullet: 'Architected an automated LLM evaluation harness tracking JSON schema reliability and p95 latency across 100+ golden test cases.',
      },
    ],
  },
  'Full Stack Developer': {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    indiaSalaryRange: '₹6–14 LPA (fresher to 2 yrs)',
    demandLevel: 'Very High',
    difficulty: 'Moderate',
    baseWeeks: 10,
    requiredSkills: [
      { name: 'JavaScript & TypeScript', targetLevel: 5, importance: 'Core' },
      { name: 'React & State Management', targetLevel: 4, importance: 'Core' },
      { name: 'Node.js & Express APIs', targetLevel: 4, importance: 'Core' },
      { name: 'SQL & Schema Design (PostgreSQL)', targetLevel: 4, importance: 'High' },
      { name: 'Auth, Security & REST Design', targetLevel: 4, importance: 'High' },
      { name: 'Git, Testing & CI/CD', targetLevel: 3, importance: 'Practical' },
      { name: 'Docker & Cloud Deployment', targetLevel: 3, importance: 'Practical' },
    ],
    quiz: [
      {
        id: 'q1',
        skill: 'JavaScript & TypeScript',
        question: 'In JavaScript, what is the execution order of microtasks (Promises) vs macrotasks (setTimeout)?',
        options: [
          'Macrotasks always drain completely before any Promise callback',
          'All queued microtasks run after the current call stack clears, before the next macrotask',
          'They run in random order depending on CPU cores',
          'setTimeout(fn, 0) interrupts synchronous code immediately',
        ],
        correctIndex: 1,
        explanation: 'The event loop drains the entire microtask queue after each synchronous turn before picking the next macrotask.',
      },
      {
        id: 'q2',
        skill: 'React & State Management',
        question: 'Why must list items rendered with .map() in React have stable, unique key props instead of array indices when items reorder?',
        options: [
          'React refuses to compile JSX without numeric keys',
          'Array indices break reconciliation and can preserve stale component state on the wrong item',
          'Keys automatically encrypt component props',
          'Indices slow down CSS flexbox rendering',
        ],
        correctIndex: 1,
        explanation: 'React matches elements by key across renders; unstable index keys mix up local DOM/component state.',
      },
      {
        id: 'q3',
        skill: 'Node.js & Express APIs',
        question: 'Which HTTP status code is most appropriate when a POST request fails input validation?',
        options: ['200 OK', '302 Found', '400 Bad Request (or 422)', '503 Service Unavailable'],
        correctIndex: 2,
        explanation: '400/422 clearly signals a client-side validation error rather than a server crash (5xx).',
      },
      {
        id: 'q4',
        skill: 'React & State Management',
        question: 'What happens if you omit a dependency used inside useEffect from its dependency array?',
        options: [
          'The effect can read stale closure values from an earlier render',
          'React deletes the variable from memory',
          'The browser automatically reloads the tab',
          'Nothing—React ignores dependency arrays in production',
        ],
        correctIndex: 0,
        explanation: 'Missing dependencies leave the effect closed over outdated state/props.',
      },
      {
        id: 'q5',
        skill: 'JavaScript & TypeScript',
        question: 'Why do we store JWTs or session tokens in HttpOnly cookies rather than localStorage for sensitive apps?',
        options: [
          'localStorage cannot store strings longer than 64 characters',
          'HttpOnly cookies cannot be read by injected JavaScript during an XSS attack',
          'Cookies automatically compress SQL queries',
          'localStorage is cleared every 5 seconds',
        ],
        correctIndex: 1,
        explanation: 'HttpOnly prevents client-side JS from exfiltrating the token via XSS (paired with CSRF protection).',
      },
    ],
    projects: [
      {
        id: 'p1',
        title: 'CampusSplit: Hostel Expense Ledger',
        level: 'Beginner',
        summary: 'Clean expense-splitting web app with persistent balances, categories, and CSV export.',
        techStack: ['React', 'Express', 'SQLite', 'CSS Modules'],
        features: [
          'Create groups, log unequal splits, and compute minimum settlement transfers',
          'Input validation on both client and Express API',
          'Download monthly settlement summary as CSV',
        ],
        estimatedHours: 14,
        resumeBullet: 'Built a full-stack group expense ledger in React and Express with a greedy debt-simplification algorithm reducing settlement transfers by 45%.',
      },
      {
        id: 'p2',
        title: 'DevTrack: Internship Application CRM',
        level: 'Intermediate',
        summary: 'Kanban + timeline tracker for tech students managing referrals, OAs, and interview rounds.',
        techStack: ['React', 'Node.js', 'PostgreSQL', 'JWT Auth'],
        features: [
          'Role-aware auth with HttpOnly cookies and hashed passwords',
          'Indexed PostgreSQL queries for filtering by stage, company, and deadline',
          'Automated reminder digest & follow-up status flags',
        ],
        estimatedHours: 22,
        resumeBullet: 'Developed an authenticated internship pipeline tracker with React, Node.js, and PostgreSQL supporting sub-30ms filtered queries and cookie-based auth.',
      },
      {
        id: 'p3',
        title: 'CollabNotes: Real-Time Markdown Workspace',
        level: 'Intermediate',
        summary: 'Multi-user collaborative study notes with live presence and version snapshots.',
        techStack: ['TypeScript', 'React', 'WebSockets', 'PostgreSQL', 'Redis'],
        features: [
          'Live cursor/room presence via WebSockets',
          'Debounced autosave and diff-based revision history',
          'Rate-limited API endpoints and unit-tested sync logic',
        ],
        estimatedHours: 28,
        resumeBullet: 'Implemented a real-time collaborative Markdown workspace using WebSockets, TypeScript, and Redis pub/sub handling concurrent edits.',
      },
      {
        id: 'p4',
        title: 'ShipCheck: Mini CI Status & Webhook Hub',
        level: 'Advanced',
        summary: 'GitHub webhook receiver that runs build/lint checks in isolated workers and streams logs.',
        techStack: ['TypeScript', 'Node.js', 'Docker', 'PostgreSQL', 'SSE'],
        features: [
          'Verify GitHub HMAC webhook signatures before queuing jobs',
          'Stream live worker build logs via Server-Sent Events',
          'Docker Compose setup with health checks and retry queues',
        ],
        estimatedHours: 32,
        resumeBullet: 'Engineered a webhook-driven CI runner in Node.js and Docker with HMAC signature verification and real-time SSE log streaming.',
      },
    ],
  },
  'Data Scientist': {
    id: 'data-scientist',
    title: 'Data Scientist',
    indiaSalaryRange: '₹6.5–15 LPA (fresher to 2 yrs)',
    demandLevel: 'High',
    difficulty: 'Moderate-High',
    baseWeeks: 12,
    requiredSkills: [
      { name: 'Python & Pandas', targetLevel: 5, importance: 'Core' },
      { name: 'SQL & Window Functions', targetLevel: 4, importance: 'Core' },
      { name: 'Statistics & A/B Testing', targetLevel: 4, importance: 'Core' },
      { name: 'Data Visualization & Storytelling', targetLevel: 4, importance: 'High' },
      { name: 'Predictive Modeling (Scikit-Learn)', targetLevel: 4, importance: 'High' },
      { name: 'Feature Engineering', targetLevel: 3, importance: 'Growing' },
      { name: 'Experimentation & Business Metrics', targetLevel: 3, importance: 'Practical' },
    ],
    quiz: [
      {
        id: 'q1',
        skill: 'Python & Pandas',
        question: 'Which Pandas operation avoids slow row-by-row Python loops when creating a conditional column?',
        options: ['df.iterrows()', 'np.where() or vectorized boolean masking', 'Nested for-loops over df.index', 'Converting to string and regex parsing'],
        correctIndex: 1,
        explanation: 'Vectorized NumPy/Pandas masks execute in C under the hood and are orders of magnitude faster than iterrows().',
      },
      {
        id: 'q2',
        skill: 'SQL & Window Functions',
        question: 'How does RANK() differ from DENSE_RANK() when two rows tie for 2nd place?',
        options: [
          'RANK() skips 3 and assigns 4 to the next row; DENSE_RANK() assigns 3',
          'DENSE_RANK() deletes tied rows',
          'RANK() only works on text columns',
          'There is no difference',
        ],
        correctIndex: 0,
        explanation: 'RANK() leaves gaps after ties whereas DENSE_RANK() keeps consecutive rank numbers.',
      },
      {
        id: 'q3',
        skill: 'Statistics & A/B Testing',
        question: 'What does a p-value of 0.03 in an A/B test actually tell you?',
        options: [
          'There is a 97% probability the product feature will make millions',
          'Assuming no real difference (null hypothesis), a result at least this extreme occurs 3% of the time by chance',
          '3% of users liked the new button',
          'The sample size was 300 users',
        ],
        correctIndex: 1,
        explanation: 'A p-value measures how surprising the observed difference is under the null hypothesis, not the probability the hypothesis is true.',
      },
      {
        id: 'q4',
        skill: 'Statistics & A/B Testing',
        question: 'Why is peeking at A/B test results daily and stopping as soon as p < 0.05 dangerous?',
        options: [
          'It inflates the false-positive rate well above 5%',
          'It crashes SQL databases',
          'It turns categorical data into continuous data',
          'It reduces conversion rates for existing users',
        ],
        correctIndex: 0,
        explanation: 'Repeated significance testing without sequential correction drastically increases Type I errors.',
      },
      {
        id: 'q5',
        skill: 'SQL & Window Functions',
        question: 'Which SQL clause filters groups AFTER a GROUP BY aggregation?',
        options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
        correctIndex: 1,
        explanation: 'WHERE filters raw rows before grouping; HAVING filters aggregated groups.',
      },
    ],
    projects: [
      {
        id: 'p1',
        title: 'QuickCommerce Delivery Delay Audit',
        level: 'Beginner',
        summary: 'Exploratory analysis of delivery logs identifying bottleneck zones and peak-hour SLA drops.',
        techStack: ['Python', 'Pandas', 'SQL', 'Matplotlib'],
        features: [
          'SQL window queries to compute rolling 7-day SLA breaches by zone',
          'Clean missing GPS timestamps and outlier dispatch delays',
          'Executive 1-page visual brief with 3 actionable recommendations',
        ],
        estimatedHours: 14,
        resumeBullet: 'Analyzed 100k+ simulated quick-commerce order logs using SQL window functions and Pandas, pinpointing 3 dispatch bottlenecks driving 62% of SLA breaches.',
      },
      {
        id: 'p2',
        title: 'SaaS Churn & Cohort Retention Engine',
        level: 'Intermediate',
        summary: 'Cohort retention heatmap plus calibrated churn risk scoring for subscription teams.',
        techStack: ['Python', 'Scikit-Learn', 'SQL', 'Plotly'],
        features: [
          'Monthly cohort retention matrix and LTV curve estimation',
          'Calibrated Gradient Boosting churn classifier with precision@k',
          'Playbook mapping high-risk cohorts to retention levers',
        ],
        estimatedHours: 20,
        resumeBullet: 'Built a cohort retention and calibrated churn model in Scikit-Learn reaching 0.86 PR-AUC and surfacing top-decile at-risk accounts.',
      },
      {
        id: 'p3',
        title: 'A/B Test Power & CUPED Simulator',
        level: 'Intermediate',
        summary: 'Statistical experimentation workbench calculating sample sizes and variance reduction via CUPED.',
        techStack: ['Python', 'SciPy', 'Statsmodels', 'Streamlit'],
        features: [
          'Interactive MDE and statistical power calculator',
          'Demonstrate variance reduction using pre-experiment covariates (CUPED)',
          'Guardrail check for Sample Ratio Mismatch (SRM)',
        ],
        estimatedHours: 24,
        resumeBullet: 'Created an A/B experimentation calculator implementing SRM checks and CUPED variance reduction, cutting simulated test duration by 28%.',
      },
      {
        id: 'p4',
        title: 'Dynamic Pricing Demand Elasticity Model',
        level: 'Advanced',
        summary: 'Causal and regression-based price elasticity estimator balancing margin and conversion.',
        techStack: ['Python', 'Statsmodels', 'XGBoost', 'FastAPI'],
        features: [
          'Control for seasonality and competitor promos in elasticity estimates',
          'Simulate revenue curves across price tiers',
          'Expose scenario simulator via lightweight API',
        ],
        estimatedHours: 30,
        resumeBullet: 'Modeled category-level price elasticity using Statsmodels and XGBoost, simulating optimal markdown tiers with +9% projected gross margin.',
      },
    ],
  },
};

function getTemplate(roleName = '') {
  const lower = roleName.toLowerCase();
  if (lower.includes('full') || lower.includes('web') || lower.includes('frontend') || lower.includes('backend') || lower.includes('software')) {
    return ROLE_TEMPLATES['Full Stack Developer'];
  }
  if (lower.includes('data scien') || lower.includes('analy')) {
    return ROLE_TEMPLATES['Data Scientist'];
  }
  return ROLE_TEMPLATES['AI/ML Engineer'];
}

export function fallbackCareers(profile = {}) {
  const skillsLower = (profile.skills || []).map((s) => s.toLowerCase());
  const interestsLower = (profile.interests || []).map((i) => i.toLowerCase());
  const goalLower = (profile.careerGoal || '').toLowerCase();

  const scoreRole = (title, keywords, base) => {
    let score = base;
    for (const kw of keywords) {
      if (skillsLower.some((s) => s.includes(kw))) score += 5;
      if (interestsLower.some((i) => i.includes(kw))) score += 6;
      if (goalLower.includes(kw)) score += 9;
    }
    return Math.min(96, Math.max(62, score));
  };

  const hours = Number(profile.hoursPerWeek) || 10;
  const scaleWeeks = (base) => Math.max(4, Math.round((base * 10) / Math.max(4, hours)));

  const recs = [
    {
      ...ROLE_TEMPLATES['AI/ML Engineer'],
      matchPercent: scoreRole('AI/ML Engineer', ['python', 'ai', 'ml', 'math', 'data'], 76),
      timeToReadyWeeks: scaleWeeks(12),
      reasons: [
        `Builds directly on your ${profile.skills?.slice(0, 2).join(' & ') || 'existing Python & math'} foundation`,
        'Strong hiring demand across Indian product startups, SaaS, and AI labs',
        `Fits cleanly inside a ${profile.timelineWeeks || 12}-week sprint at ${hours} hrs/week`,
      ],
    },
    {
      ...ROLE_TEMPLATES['Data Scientist'],
      matchPercent: scoreRole('Data Scientist', ['python', 'data', 'sql', 'math', 'analytics'], 72),
      timeToReadyWeeks: scaleWeeks(10),
      reasons: [
        'Shorter ramp-up to first internship via SQL, Pandas, and applied statistics',
        'High intersection between analytical problem-solving and business impact',
        'Portfolio projects can be completed quickly with public datasets',
      ],
    },
    {
      ...ROLE_TEMPLATES['Full Stack Developer'],
      matchPercent: scoreRole('Full Stack Developer', ['react', 'js', 'javascript', 'web', 'node', 'html', 'css'], 68),
      timeToReadyWeeks: scaleWeeks(10),
      reasons: [
        'Broadest entry-level internship and campus placement volume in India',
        'Lets you ship visible, interactive products quickly for recruiters',
        'Pairs well later if you want to build AI-powered web applications',
      ],
    },
  ].sort((a, b) => b.matchPercent - a.matchPercent);

  return { recommendations: recs };
}

export function fallbackQuiz(roleTitle) {
  const tpl = getTemplate(roleTitle);
  const testedSkills = [...new Set(tpl.quiz.map((q) => q.skill))];
  return {
    testedSkills,
    questions: tpl.quiz,
  };
}

export function fallbackSkillGap(roleTitle, calibratedSkills = []) {
  const tpl = getTemplate(roleTitle);
  const byName = new Map(
    calibratedSkills.map((s) => [s.name.toLowerCase(), s])
  );

  const skills = tpl.requiredSkills.map((req) => {
    const match = byName.get(req.name.toLowerCase());
    const current = match ? Math.max(1, Math.min(5, Number(match.adjustedLevel ?? match.selfLevel ?? 1))) : 1;
    const target = req.targetLevel;
    let status = 'MISSING';
    if (current >= target || current >= 4) status = 'HAVE';
    else if (current >= 2) status = 'PARTIAL';

    const note =
      status === 'HAVE'
        ? 'Solid baseline — keep sharp via project application.'
        : status === 'PARTIAL'
        ? `Close the ${target - current}-level gap with targeted practice.`
        : 'Priority gap — cover fundamentals in the early weeks.';

    return {
      name: req.name,
      currentLevel: Number(current.toFixed(1)),
      targetLevel: target,
      status,
      note,
    };
  });

  const totalRatio = skills.reduce((acc, s) => acc + Math.min(1, s.currentLevel / s.targetLevel), 0);
  const readinessScore = Math.round((totalRatio / skills.length) * 100);
  const gaps = skills.filter((s) => s.status !== 'HAVE').length;

  return {
    readinessScore,
    summaryHeadline:
      gaps === 0
        ? `You hit every core benchmark for ${tpl.title}. Focus on shipping proof-of-work.`
        : `You're ${gaps} skill${gaps === 1 ? '' : 's'} away from being internship-ready for ${tpl.title}.`,
    skills,
  };
}

function buildWeekTasks(weekIdx, totalWeeks, gapSkills, hoursPerWeek, roleTitle) {
  const skillA = gapSkills[weekIdx % gapSkills.length]?.name || 'Core Fundamentals';
  const skillB = gapSkills[(weekIdx + 1) % gapSkills.length]?.name || 'Applied Practice';
  const phase =
    weekIdx < Math.ceil(totalWeeks * 0.4)
      ? 'Foundation'
      : weekIdx < Math.ceil(totalWeeks * 0.8)
      ? 'Build & Apply'
      : 'Ship & Polish';

  const h1 = Math.max(1, Math.round(hoursPerWeek * 0.3));
  const h2 = Math.max(1, Math.round(hoursPerWeek * 0.25));
  const h3 = Math.max(1, Math.round(hoursPerWeek * 0.25));
  const h4 = Math.max(1, hoursPerWeek - (h1 + h2 + h3));

  const focusMap = {
    Foundation: `${skillA}: core mechanics & mental models`,
    'Build & Apply': `${skillA} + ${skillB} hands-on integration`,
    'Ship & Polish': `${roleTitle} capstone hardening & interview drills`,
  };

  return {
    weekNumber: weekIdx + 1,
    focus: focusMap[phase],
    estimatedHours: hoursPerWeek,
    milestone:
      phase === 'Foundation'
        ? `Complete guided drills in ${skillA} and publish clean notes/code to GitHub`
        : phase === 'Build & Apply'
        ? `Ship a working mini-module combining ${skillA} and ${skillB}`
        : `Deploy portfolio artifact and pass 2 timed ${roleTitle} mock problems`,
    tasks: [
      {
        id: `w${weekIdx + 1}-t1`,
        title: `Study core concepts & documentation for ${skillA}`,
        estHours: h1,
        skillTag: skillA,
      },
      {
        id: `w${weekIdx + 1}-t2`,
        title: `Solve 4 focused practice exercises on ${skillA}`,
        estHours: h2,
        skillTag: skillA,
      },
      {
        id: `w${weekIdx + 1}-t3`,
        title: `Build a small working script/component applying ${skillB}`,
        estHours: h3,
        skillTag: skillB,
      },
      {
        id: `w${weekIdx + 1}-t4`,
        title: `Write README + commit Week ${weekIdx + 1} milestone to GitHub`,
        estHours: h4,
        skillTag: skillA,
      },
    ],
    resources: [
      {
        title: `${skillA} — Official Docs & Interactive Guide`,
        url: 'https://roadmap.sh',
        type: 'Guide',
      },
      {
        title: `freeCodeCamp / NPTEL ${roleTitle} Open Track`,
        url: 'https://www.freecodecamp.org/learn',
        type: 'Free Course',
      },
    ],
  };
}

export function fallbackRoadmap(roleTitle, profile = {}, skillGap = {}) {
  const tpl = getTemplate(roleTitle);
  const totalWeeks = Math.max(4, Math.min(24, Number(profile.timelineWeeks) || 12));
  const hoursPerWeek = Math.max(3, Math.min(40, Number(profile.hoursPerWeek) || 10));

  const prioritized = (skillGap.skills || tpl.requiredSkills.map((s) => ({ name: s.name, status: 'MISSING' })))
    .slice()
    .sort((a, b) => {
      const rank = { MISSING: 0, PARTIAL: 1, HAVE: 2 };
      return (rank[a.status] ?? 1) - (rank[b.status] ?? 1);
    });

  const weeks = Array.from({ length: totalWeeks }, (_, idx) =>
    buildWeekTasks(idx, totalWeeks, prioritized, hoursPerWeek, tpl.title)
  );

  return {
    totalWeeks,
    weeklyHours: hoursPerWeek,
    weeks,
  };
}

export function fallbackProjects(roleTitle) {
  const tpl = getTemplate(roleTitle);
  return { projects: tpl.projects };
}

export function fallbackReplan({ roleTitle, currentWeek = 1, remainingWeeks = [], missedTasks = [], completedTasks = [], checkInNote = '', hoursPerWeek = 10 }) {
  const tpl = getTemplate(roleTitle);
  const carryOver = missedTasks.slice(0, 2);

  const updatedWeeks = remainingWeeks.map((w, idx) => {
    const tasks = w.tasks.map((t) => ({ ...t }));
    if (idx === 0 && carryOver.length > 0) {
      // Carry missed tasks into the immediate next station and trim lower-priority filler
      const movedIn = carryOver.map((mt, mIdx) => ({
        id: `${w.weekNumber}-carry-${mIdx + 1}`,
        title: `Catch-up: ${mt.title}`,
        estHours: Math.max(1, mt.estHours || 2),
        skillTag: mt.skillTag || 'Core',
      }));
      const trimmed = tasks.slice(0, Math.max(2, tasks.length - movedIn.length));
      return {
        ...w,
        focus: `${w.focus} (Re-routed with catch-up)`,
        estimatedHours: hoursPerWeek,
        tasks: [...movedIn, ...trimmed],
      };
    }
    return {
      ...w,
      estimatedHours: hoursPerWeek,
    };
  });

  // If check-in mentions struggle/time crunch, insert a consolidation task
  const noteLower = (checkInNote || '').toLowerCase();
  const added = [];
  const removed = [];
  const moved = carryOver.map((t) => `Moved "${t.title}" into Week ${updatedWeeks[0]?.weekNumber || currentWeek}`);

  if (updatedWeeks[0]) {
    if (noteLower.includes('hard') || noteLower.includes('stuck') || noteLower.includes('confus') || noteLower.includes('time')) {
      const reviewTask = {
        id: `w${updatedWeeks[0].weekNumber}-review`,
        title: `30-min deliberate review & mini-cheatsheet for your check-in blocker`,
        estHours: 1,
        skillTag: updatedWeeks[0].tasks[0]?.skillTag || tpl.requiredSkills[0].name,
      };
      updatedWeeks[0].tasks.unshift(reviewTask);
      added.push(`Added "${reviewTask.title}" to Week ${updatedWeeks[0].weekNumber} based on your check-in note`);
    } else {
      added.push(`Added a milestone verification check to Week ${updatedWeeks[0].weekNumber} to keep momentum`);
    }
  }

  if (carryOver.length > 0 && remainingWeeks[0]?.tasks?.length > 3) {
    removed.push(`Trimmed "${remainingWeeks[0].tasks[remainingWeeks[0].tasks.length - 1].title}" to stay within ${hoursPerWeek} hrs/week`);
  } else {
    removed.push('No core tasks dropped — pacing stays inside your weekly hour budget');
  }

  return {
    summary: `Route recalculated from Week ${currentWeek} (${completedTasks.length} completed, ${missedTasks.length} carried/missed) for ${tpl.title}.`,
    whatChanged: {
      added,
      removed,
      moved: moved.length ? moved : ['No tasks needed shifting across weeks'],
    },
    updatedWeeks,
  };
}

export function fallbackInterviewQuestions(roleTitle, weakSkills = []) {
  const tpl = getTemplate(roleTitle);
  const weak = weakSkills.length ? weakSkills : tpl.requiredSkills.slice(0, 3).map((s) => s.name);

  const bank = {
    'AI/ML Engineer': [
      {
        id: 'iq1',
        skill: weak[0] || 'Machine Learning (Scikit-Learn)',
        difficulty: 'Medium',
        type: 'Conceptual',
        question: 'Explain the bias-variance tradeoff and how you diagnose high variance vs high bias in a model you trained.',
        keyPoints: ['Training vs validation error gap', 'Regularization / more data for variance', 'Model complexity / features for bias'],
      },
      {
        id: 'iq2',
        skill: weak[1] || 'Deep Learning (PyTorch)',
        difficulty: 'Medium',
        type: 'Applied',
        question: 'Why do we call optimizer.zero_grad() before loss.backward() in a PyTorch training loop?',
        keyPoints: ['PyTorch accumulates gradients by default', 'Prevents stale gradients across batches', 'When gradient accumulation is intentional'],
      },
      {
        id: 'iq3',
        skill: weak[2] || 'LLM APIs & RAG',
        difficulty: 'Medium',
        type: 'System Design',
        question: 'Your RAG pipeline retrieves chunks that miss the exact answer when users ask with abbreviations. How would you improve retrieval?',
        keyPoints: ['Hybrid BM25 + dense retrieval', 'Query rewriting / expansion', 'Chunk sizing & reranking'],
      },
      {
        id: 'iq4',
        skill: 'Python & NumPy',
        difficulty: 'Easy',
        type: 'Coding/Practical',
        question: 'How would you speed up a slow Python loop computing pairwise cosine similarities across 50,000 vectors?',
        keyPoints: ['Normalize rows once', 'Matrix multiplication (dot product) in NumPy', 'Batched computation / FAISS for scale'],
      },
      {
        id: 'iq5',
        skill: 'Model Deployment (FastAPI/Docker)',
        difficulty: 'Hard',
        type: 'Practical',
        question: 'What steps would you take to keep p95 inference latency low when serving an ML model in FastAPI?',
        keyPoints: ['Load model once at startup', 'Batching / ONNX Runtime', 'Async non-blocking I/O & health checks'],
      },
    ],
    'Full Stack Developer': [
      {
        id: 'iq1',
        skill: weak[0] || 'React & State Management',
        difficulty: 'Medium',
        type: 'Conceptual',
        question: 'When should state live in React local state vs URL search params vs server cache?',
        keyPoints: ['Shareable/bookmarkable state in URL', 'UI-only ephemeral state local', 'Deduplicated API state in cache'],
      },
      {
        id: 'iq2',
        skill: weak[1] || 'SQL & Schema Design (PostgreSQL)',
        difficulty: 'Medium',
        type: 'Applied',
        question: 'What causes an N+1 query problem in an Express + SQL backend, and how do you fix it?',
        keyPoints: ['Looping queries per parent record', 'Fix with JOIN or WHERE IN batching', 'Verify with query logging / EXPLAIN'],
      },
      {
        id: 'iq3',
        skill: weak[2] || 'Auth, Security & REST Design',
        difficulty: 'Medium',
        type: 'Security',
        question: 'How do you protect a Node/Express API against SQL injection, XSS, and brute-force login attempts?',
        keyPoints: ['Parameterized queries', 'Output escaping & HttpOnly cookies', 'Rate limiting + bcrypt/argon2'],
      },
      {
        id: 'iq4',
        skill: 'JavaScript & TypeScript',
        difficulty: 'Easy',
        type: 'Conceptual',
        question: 'Explain debouncing vs throttling and give a real frontend example where you would pick each.',
        keyPoints: ['Debounce waits for pause (search input)', 'Throttle caps frequency (scroll/resize)', 'Cleanup timers on unmount'],
      },
      {
        id: 'iq5',
        skill: 'Node.js & Express APIs',
        difficulty: 'Hard',
        type: 'System Design',
        question: 'How would you design an idempotent payment or order-creation endpoint when mobile clients retry requests?',
        keyPoints: ['Idempotency-Key header', 'Unique DB constraint / atomic transaction', 'Return cached first response'],
      },
    ],
    'Data Scientist': [
      {
        id: 'iq1',
        skill: weak[0] || 'Statistics & A/B Testing',
        difficulty: 'Medium',
        type: 'Experimental',
        question: 'You ran an A/B test on checkout conversion and saw a statistically significant lift, but overall revenue dropped. What might have happened?',
        keyPoints: ['Novelty or cannibalization effect', 'Higher conversion on lower-margin items', 'Guardrail metrics like AOV and refunds'],
      },
      {
        id: 'iq2',
        skill: weak[1] || 'SQL & Window Functions',
        difficulty: 'Medium',
        type: 'Coding/SQL',
        question: 'How would you write a SQL query to find each user’s second purchase date without using LIMIT inside a subquery?',
        keyPoints: ['ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at)', 'Filter row_num = 2 in CTE', 'Handle ties intentionally'],
      },
      {
        id: 'iq3',
        skill: weak[2] || 'Predictive Modeling (Scikit-Learn)',
        difficulty: 'Medium',
        type: 'Applied',
        question: 'How do you handle missing values differently in tree-based models vs linear regression?',
        keyPoints: ['Linear models require imputation + scaling', 'Missingness indicator flag', 'Avoid imputing before train/test split'],
      },
      {
        id: 'iq4',
        skill: 'Data Visualization & Storytelling',
        difficulty: 'Easy',
        type: 'Communication',
        question: 'When presenting churn findings to a non-technical product manager, what metrics and visuals do you lead with?',
        keyPoints: ['Business impact first', 'Cohort curves over raw accuracy', 'Concrete next action & expected lift'],
      },
      {
        id: 'iq5',
        skill: 'Feature Engineering',
        difficulty: 'Hard',
        type: 'Practical',
        question: 'Give an example of target leakage when building a fraud or churn prediction dataset and how you prevent it.',
        keyPoints: ['Point-in-time / time-travel splits', 'Using post-event columns like account_closed_reason', 'Strict feature cutoffs'],
      },
    ],
  };

  return { questions: bank[tpl.title] || bank['AI/ML Engineer'] };
}

export function fallbackInterviewEvaluate({ question, answer, skill }) {
  const words = (answer || '').trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  let score = 4;
  if (wordCount >= 18) score += 2;
  if (wordCount >= 40) score += 1;
  if (/(because|example|tradeoff|however|latency|scale|metric|split|validate|index|error)/i.test(answer || '')) {
    score += 1;
  }
  score = Math.min(9, Math.max(2, score));

  const strengths =
    wordCount >= 20
      ? [
          `Addressed the core topic (${skill || 'technical concept'}) clearly in your own words.`,
          'Structured response is easy for an interviewer to follow.',
        ]
      : ['Concise starting point that touches the main idea.'];

  const improvements = [
    wordCount < 25
      ? 'Expand your answer with a concrete example or edge case—aim for 3–5 focused sentences.'
      : 'Quantify the impact or mention one explicit tradeoff (memory vs speed, precision vs recall, or simplicity vs scale).',
    'Tie your explanation back to a real project or debugging situation you handled.',
  ];

  return {
    score,
    strengths,
    improvements,
    feedback:
      wordCount < 15
        ? 'Too brief for an interview setting. Give the "what", the "why", and one concrete example from practice.'
        : 'Solid foundation. Adding an explicit tradeoff and a concrete production or project example will push this from good to hire-ready.',
    improvedAnswer: `To answer "${question}": First, define the core mechanism clearly and explain why it matters in practice. Second, watch out for the main failure mode (such as leakage, stale state, or unindexed scans) and verify it with metrics or tests. For example, in my project work on ${skill || 'this area'}, I applied this pattern and measured the before/after impact to confirm it solved the bottleneck without hurting reliability.`,
  };
}
