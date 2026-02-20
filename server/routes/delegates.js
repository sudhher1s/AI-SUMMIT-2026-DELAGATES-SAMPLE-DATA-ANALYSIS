import { Router } from 'express';
import { getDB } from '../db.js';

const router = Router();

// GET /api/delegates — list all (with optional filters)
router.get('/', (req, res) => {
  const db = getDB();
  let sql = 'SELECT * FROM delegates';
  const conditions = [];
  const params = {};

  if (req.query.country) {
    conditions.push('country = @country');
    params.country = req.query.country;
  }
  if (req.query.category) {
    conditions.push('category = @category');
    params.category = req.query.category;
  }
  if (req.query.organization) {
    conditions.push('organization = @organization');
    params.organization = req.query.organization;
  }
  if (req.query.status) {
    conditions.push('status = @status');
    params.status = req.query.status;
  }
  if (req.query.search) {
    conditions.push('(name LIKE @search OR organization LIKE @search OR country LIKE @search)');
    params.search = `%${req.query.search}%`;
  }

  if (conditions.length > 0) {
    sql += ' WHERE ' + conditions.join(' AND ');
  }
  sql += ' ORDER BY id ASC';

  const delegates = db.prepare(sql).all(params);
  res.json(delegates);
});

// GET /api/delegates/stats — aggregate stats
router.get('/stats', (_req, res) => {
  const db = getDB();
  const all = db.prepare('SELECT * FROM delegates').all();

  const total = all.length;
  const present = all.filter(d => d.status === 'Present').length;
  const foreign = all.filter(d => d.country !== 'India').length;
  const ideas = all.filter(d => d.ideaSubmitted).length;
  const countries = [...new Set(all.map(d => d.country))];
  const categories = [...new Set(all.map(d => d.category))];
  const organizations = [...new Set(all.map(d => d.organization))];
  const topics = [...new Set(all.map(d => d.topic))];
  const ideaDomains = [...new Set(all.map(d => d.ideaDomain).filter(Boolean))];
  const summitDays = [...new Set(all.map(d => d.summitDay))].sort();
  const statuses = [...new Set(all.map(d => d.status))];

  res.json({
    total, present, foreign, ideas,
    countries, categories, organizations, topics, ideaDomains, summitDays, statuses,
  });
});

// GET /api/delegates/:id
router.get('/:id', (req, res) => {
  const db = getDB();
  const delegate = db.prepare('SELECT * FROM delegates WHERE id = ?').get(req.params.id);
  if (!delegate) return res.status(404).json({ error: 'Delegate not found' });
  res.json(delegate);
});

// POST /api/delegates — create new delegate
router.post('/', (req, res) => {
  const db = getDB();
  const { name, country, organization, category, topic, ideaSubmitted, ideaDomain, status, summitDay, email, phone } = req.body;

  if (!name || !country || !organization || !category || !topic || !summitDay) {
    return res.status(400).json({ error: 'Missing required fields: name, country, organization, category, topic, summitDay' });
  }

  const result = db.prepare(`
    INSERT INTO delegates (name, country, organization, category, topic, ideaSubmitted, ideaDomain, status, summitDay, email, phone)
    VALUES (@name, @country, @organization, @category, @topic, @ideaSubmitted, @ideaDomain, @status, @summitDay, @email, @phone)
  `).run({
    name, country, organization, category, topic,
    ideaSubmitted: ideaSubmitted || '',
    ideaDomain: ideaDomain || '',
    status: status || 'Present',
    summitDay,
    email: email || '',
    phone: phone || '',
  });

  const newDelegate = db.prepare('SELECT * FROM delegates WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(newDelegate);
});

// PUT /api/delegates/:id — update delegate
router.put('/:id', (req, res) => {
  const db = getDB();
  const existing = db.prepare('SELECT * FROM delegates WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Delegate not found' });

  const fields = ['name', 'country', 'organization', 'category', 'topic', 'ideaSubmitted', 'ideaDomain', 'status', 'summitDay', 'email', 'phone'];
  const updates = [];
  const params = { id: req.params.id };

  for (const field of fields) {
    if (req.body[field] !== undefined) {
      updates.push(`${field} = @${field}`);
      params[field] = req.body[field];
    }
  }

  if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' });

  db.prepare(`UPDATE delegates SET ${updates.join(', ')} WHERE id = @id`).run(params);
  const updated = db.prepare('SELECT * FROM delegates WHERE id = ?').get(req.params.id);
  res.json(updated);
});

// DELETE /api/delegates/:id
router.delete('/:id', (req, res) => {
  const db = getDB();
  const existing = db.prepare('SELECT * FROM delegates WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Delegate not found' });

  db.prepare('DELETE FROM delegates WHERE id = ?').run(req.params.id);
  res.json({ success: true, deleted: existing });
});

export default router;
