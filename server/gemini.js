import { GoogleGenerativeAI } from '@google/generative-ai';

function stripCodeFences(raw) {
  if (typeof raw !== 'string') return '';
  let text = raw.trim();
  // Remove leading/trailing markdown code blocks
  text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  // If extra prose wraps JSON, isolate the outermost object
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    text = text.slice(firstBrace, lastBrace + 1);
  }
  return text;
}

function getApiKey() {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key || key === 'your_key_here' || key.length < 10) {
    return null;
  }
  return key;
}

export async function generateStructuredJSON({ prompt, validator, fallbackFn, label }) {
  const apiKey = getApiKey();
  if (!apiKey) {
    return {
      data: fallbackFn(),
      offlineSample: true,
      warning: 'GEMINI_API_KEY not configured — using offline sample data.',
    };
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.4,
    },
  });

  let lastError = null;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const fullPrompt =
        attempt === 1
          ? `${prompt}\n\nCRITICAL: Return ONLY valid STRICT JSON matching the exact schema. No markdown fences, no commentary.`
          : `${prompt}\n\nYour previous response failed JSON parsing or schema validation (${lastError}). Return ONLY strict, valid JSON with every required field populated.`;

      const result = await model.generateContent(fullPrompt);
      const rawText = result.response.text();
      const cleaned = stripCodeFences(rawText);
      const parsed = JSON.parse(cleaned);

      if (!validator(parsed)) {
        lastError = 'Schema validation failed';
        continue;
      }

      return {
        data: parsed,
        offlineSample: false,
      };
    } catch (err) {
      lastError = err?.message || 'Unknown Gemini error';
    }
  }

  console.warn(`[CareerGPS] Gemini fallback triggered for ${label}: ${lastError}`);
  return {
    data: fallbackFn(),
    offlineSample: true,
    warning: `Gemini unavailable (${lastError}) — using offline sample data.`,
  };
}
