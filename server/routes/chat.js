import { Router } from 'express';
import { getDB } from '../db.js';

const router = Router();

function getSummitContext(db) {
  const all = db.prepare('SELECT * FROM delegates').all();
  const total = all.length;
  const present = all.filter(d => d.status === 'Present').length;
  const absent = total - present;
  const foreign = all.filter(d => d.country !== 'India').length;
  const indian = total - foreign;
  const countries = [...new Set(all.map(d => d.country))];
  const categories = [...new Set(all.map(d => d.category))];

  const countryCounts = {};
  all.forEach(d => { countryCounts[d.country] = (countryCounts[d.country] || 0) + 1; });
  const topCountries = Object.entries(countryCounts).sort((a, b) => b[1] - a[1]).slice(0, 10)
    .map(([c, n]) => `${c}: ${n}`).join(', ');

  const catCounts = {};
  all.forEach(d => { catCounts[d.category] = (catCounts[d.category] || 0) + 1; });
  const catBreakdown = Object.entries(catCounts).map(([c, n]) => `${c}: ${n}`).join(', ');

  const domainCounts = {};
  all.forEach(d => { if (d.ideaDomain) domainCounts[d.ideaDomain] = (domainCounts[d.ideaDomain] || 0) + 1; });
  const domainBreakdown = Object.entries(domainCounts).sort((a, b) => b[1] - a[1])
    .map(([d, n]) => `${d}: ${n}`).join(', ');

  const topicCounts = {};
  all.forEach(d => { topicCounts[d.topic] = (topicCounts[d.topic] || 0) + 1; });
  const topTopics = Object.entries(topicCounts).sort((a, b) => b[1] - a[1]).slice(0, 8)
    .map(([t, n]) => `${t}: ${n}`).join(', ');

  const orgCounts = {};
  all.forEach(d => { orgCounts[d.organization] = (orgCounts[d.organization] || 0) + 1; });
  const topOrgs = Object.entries(orgCounts).sort((a, b) => b[1] - a[1]).slice(0, 10)
    .map(([o, n]) => `${o}: ${n}`).join(', ');

  // Day-wise stats
  const dayCounts = {};
  all.forEach(d => {
    if (!dayCounts[d.summitDay]) dayCounts[d.summitDay] = { total: 0, present: 0 };
    dayCounts[d.summitDay].total++;
    if (d.status === 'Present') dayCounts[d.summitDay].present++;
  });
  const dayBreakdown = Object.entries(dayCounts).sort((a, b) => a[0].localeCompare(b[0]))
    .map(([day, s]) => `${day}: ${s.present}/${s.total} present (${((s.present/s.total)*100).toFixed(0)}%)`).join(', ');

  // All ideas
  const ideaList = all.filter(d => d.ideaSubmitted).map(d => `${d.name}: "${d.ideaSubmitted}" (${d.ideaDomain})`).join('\n');

  return `You are the AI assistant for the "India AI Impact Summit 2026 – Attendance & Insights Platform".
You help event administrators understand delegate data, attendance patterns, and summit insights.
You have deep knowledge of all delegates, organizations, countries, ideas, and summit statistics.

CURRENT SUMMIT DATA (live from database):
- Total Delegates: ${total}
- Present: ${present} (${((present/total)*100).toFixed(1)}%)  |  Absent: ${absent} (${((absent/total)*100).toFixed(1)}%)
- Indian Delegates: ${indian} | Foreign Delegates: ${foreign} (${((foreign/total)*100).toFixed(1)}%)
- Countries (${countries.length}): ${countries.join(', ')}
- Categories: ${catBreakdown}
- Top Countries by Delegates: ${topCountries}
- Idea Domains: ${domainBreakdown}
- Top Topics: ${topTopics}
- Top Organizations: ${topOrgs}
- Day-wise Attendance: ${dayBreakdown}

COMPLETE DELEGATE LIST:
${all.map(d => `- ID:${d.id} | ${d.name} | ${d.country} | ${d.organization} | ${d.category} | Topic: ${d.topic} | Idea: ${d.ideaSubmitted} (${d.ideaDomain}) | ${d.status} | ${d.summitDay}`).join('\n')}

ALL IDEAS:
${ideaList}

INSTRUCTIONS:
- Provide accurate, data-driven answers based on the summit data above.
- Be concise, professional, and helpful. Use bullet points and bold text (**text**) where helpful.
- When asked about specific delegates, organizations, countries, or topics, use the exact data provided.
- You can compute percentages, comparisons, rankings, and trends from the data.
- When asked for insights, provide analytical observations about patterns, trends, and key metrics.
- When asked about a company/organization, list all delegates, their roles, topics, and ideas.
- When asked about a person, share all their details including organization, topic, idea, and status.
- If asked something outside summit data scope, politely redirect to summit-related topics.
- Format responses nicely with markdown formatting for readability.`;
}

// POST /api/chat
router.post('/', async (req, res) => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GROQ_API_KEY not configured' });
  }

  const { message, history = [] } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const db = getDB();
  const systemPrompt = getSummitContext(db);

  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-10),
    { role: 'user', content: message },
  ];

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      console.error('Groq API error:', response.status, errBody);
      return res.status(502).json({ error: 'Chat service unavailable' });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';

    res.json({ reply });
  } catch (err) {
    console.error('Chat error:', err.message);
    res.status(500).json({ error: 'Failed to process chat request' });
  }
});

export default router;
