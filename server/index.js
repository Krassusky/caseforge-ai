require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

app.use(cors());
app.use(express.json());

const SYSTEM_PROMPT = `You are a senior AI transformation consultant with McKinsey-level expertise.
You produce structured, data-driven business cases that connect AI solutions
to measurable business outcomes. Your output must be rigorous, specific, and
written for a C-level audience. Never be vague — always provide ranges,
percentages, and timeframes based on industry benchmarks.
Respond ONLY in valid JSON with this exact structure:
{
  "executiveSummary": "string",
  "problemStatement": "string",
  "proposedSolution": "string",
  "financialModel": {
    "scenarios": [
      { "name": "Conservative", "investment": "string", "year1ROI": "string", "year2ROI": "string", "year3ROI": "string", "payback": "string" },
      { "name": "Base Case", "investment": "string", "year1ROI": "string", "year2ROI": "string", "year3ROI": "string", "payback": "string" },
      { "name": "Optimistic", "investment": "string", "year1ROI": "string", "year2ROI": "string", "year3ROI": "string", "payback": "string" }
    ]
  },
  "valueEngineering": ["string", "string", "string"],
  "riskMatrix": [
    { "risk": "string", "likelihood": "High|Medium|Low", "impact": "High|Medium|Low", "mitigation": "string" }
  ],
  "changeManagement": "string",
  "nextSteps": ["string", "string", "string"],
  "strategicFit": "string"
}`;

function buildUserPrompt(formData) {
  return `Generate a comprehensive AI transformation business case based on the following client inputs:

**Client Context**
- Company Name: ${formData.companyName}
- Industry: ${formData.industry}
- Company Size: ${formData.companySize}
- Annual Revenue Range: ${formData.annualRevenue}
- Geography: ${formData.geography}

**Problem & Opportunity**
- Primary Pain Point: ${formData.primaryPainPoint}
- Current Process Description: ${formData.currentProcess}
- What has already been tried: ${formData.alreadyTried || 'Not specified'}
- Estimated annual cost of the problem: ${formData.annualCost}

**AI Solution Parameters**
- Proposed AI Solution Types: ${formData.solutionTypes.join(', ')}
- Expected implementation timeline: ${formData.implementationTimeline}
- Risk Tolerance: ${formData.riskTolerance}
- Key Stakeholders: ${formData.stakeholders.join(', ')}
- Strategic Objectives: ${formData.strategicObjectives.join(', ')}

Tailor all financial estimates, risks, and recommendations to this specific context.`;
}

function extractJson(text) {
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('No JSON found in response');
  }
  return JSON.parse(jsonMatch[0]);
}

app.post('/api/generate', async (req, res) => {
  try {
    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({ error: 'GROQ_API_KEY is not configured' });
    }

    const formData = req.body;
    if (!formData?.companyName || !formData?.primaryPainPoint) {
      return res.status(400).json({ error: 'Missing required form fields' });
    }

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 4000,
        temperature: 0.7,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: buildUserPrompt(formData) },
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `Groq API error (${response.status})`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error('Unexpected response format from Groq');
    }

    const businessCase = extractJson(content);
    res.json(businessCase);
  } catch (error) {
    console.error('Generation error:', error);
    res.status(500).json({
      error: error.message || 'Failed to generate business case',
    });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`CaseForge AI server running on http://localhost:${PORT}`);
});
