import { Router } from 'express';
import { getDB } from '../db.js';

const router = Router();

// GET /api/organizations — aggregated org data
router.get('/', (_req, res) => {
  const db = getDB();
  const all = db.prepare('SELECT * FROM delegates').all();

  const map = {};
  all.forEach(d => {
    if (!map[d.organization]) {
      map[d.organization] = {
        name: d.organization,
        delegateCount: 0,
        presentCount: 0,
        countries: new Set(),
        categories: new Set(),
        topics: new Set(),
        domains: new Set(),
        delegates: [],
      };
    }
    const org = map[d.organization];
    org.delegateCount++;
    if (d.status === 'Present') org.presentCount++;
    org.countries.add(d.country);
    org.categories.add(d.category);
    org.topics.add(d.topic);
    if (d.ideaDomain) org.domains.add(d.ideaDomain);
    org.delegates.push({
      id: d.id,
      name: d.name,
      country: d.country,
      category: d.category,
      topic: d.topic,
      status: d.status,
      summitDay: d.summitDay,
      ideaSubmitted: d.ideaSubmitted,
      ideaDomain: d.ideaDomain,
    });
  });

  const result = Object.values(map)
    .map(org => ({
      ...org,
      countries: [...org.countries],
      categories: [...org.categories],
      topics: [...org.topics],
      domains: [...org.domains],
      attendanceRate: org.delegateCount > 0
        ? ((org.presentCount / org.delegateCount) * 100).toFixed(1)
        : '0',
    }))
    .sort((a, b) => b.delegateCount - a.delegateCount);

  res.json(result);
});

// GET /api/organizations/:name — single org detail
router.get('/:name', (req, res) => {
  const db = getDB();
  const delegates = db.prepare('SELECT * FROM delegates WHERE organization = ?').all(req.params.name);
  if (delegates.length === 0) return res.status(404).json({ error: 'Organization not found' });

  const countries = [...new Set(delegates.map(d => d.country))];
  const categories = [...new Set(delegates.map(d => d.category))];
  const topics = [...new Set(delegates.map(d => d.topic))];
  const domains = [...new Set(delegates.map(d => d.ideaDomain).filter(Boolean))];
  const presentCount = delegates.filter(d => d.status === 'Present').length;

  res.json({
    name: req.params.name,
    delegateCount: delegates.length,
    presentCount,
    attendanceRate: ((presentCount / delegates.length) * 100).toFixed(1),
    countries,
    categories,
    topics,
    domains,
    delegates,
  });
});

export default router;
