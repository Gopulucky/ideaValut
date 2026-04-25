const express = require('express');
const router = express.Router();
const pool = require('../db');

// ─── GET /api/ideas/stats ─── Aggregate counts ───────────────────────
// IMPORTANT: This route MUST be before /:id to avoid "stats" matching as an id
router.get('/stats', async (req, res) => {
  try {
    // Count by status
    const [statusRows] = await pool.query(
      'SELECT status, COUNT(*) as count FROM ideas GROUP BY status'
    );

    // Count by category
    const [categoryRows] = await pool.query(
      'SELECT category, COUNT(*) as count FROM ideas GROUP BY category'
    );

    // Total ideas
    const [totalRows] = await pool.query(
      'SELECT COUNT(*) as total FROM ideas'
    );

    // Streak calculation: consecutive days with at least one idea logged
    const [streakRows] = await pool.query(`
      SELECT DISTINCT date_logged 
      FROM ideas 
      ORDER BY date_logged DESC
    `);

    let streak = 0;
    if (streakRows.length > 0) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      // Check if most recent entry is today or yesterday
      const mostRecent = new Date(streakRows[0].date_logged);
      mostRecent.setHours(0, 0, 0, 0);

      const diffDays = Math.floor((today - mostRecent) / (1000 * 60 * 60 * 24));
      
      if (diffDays <= 1) {
        streak = 1;
        for (let i = 1; i < streakRows.length; i++) {
          const current = new Date(streakRows[i - 1].date_logged);
          const previous = new Date(streakRows[i].date_logged);
          current.setHours(0, 0, 0, 0);
          previous.setHours(0, 0, 0, 0);

          const gap = Math.floor((current - previous) / (1000 * 60 * 60 * 24));
          if (gap === 1) {
            streak++;
          } else {
            break;
          }
        }
      }
    }

    res.json({
      total: totalRows[0].total,
      byStatus: statusRows,
      byCategory: categoryRows,
      streak,
    });
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// ─── GET /api/ideas ─── Fetch all ideas ──────────────────────────────
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM ideas ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error('Error fetching ideas:', err);
    res.status(500).json({ error: 'Failed to fetch ideas' });
  }
});

// ─── POST /api/ideas ─── Create a new idea ───────────────────────────
router.post('/', async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const [result] = await pool.query(
      'INSERT INTO ideas (title, description, category) VALUES (?, ?, ?)',
      [title.trim(), description?.trim() || null, category || 'Other']
    );

    const [newIdea] = await pool.query('SELECT * FROM ideas WHERE id = ?', [
      result.insertId,
    ]);

    res.status(201).json(newIdea[0]);
  } catch (err) {
    console.error('Error creating idea:', err);
    res.status(500).json({ error: 'Failed to create idea' });
  }
});

// ─── PUT /api/ideas/:id ─── Update an idea ───────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, status, notes } = req.body;

    // Build dynamic update query
    const fields = [];
    const values = [];

    if (title !== undefined) {
      fields.push('title = ?');
      values.push(title.trim());
    }
    if (description !== undefined) {
      fields.push('description = ?');
      values.push(description.trim());
    }
    if (category !== undefined) {
      fields.push('category = ?');
      values.push(category);
    }
    if (status !== undefined) {
      fields.push('status = ?');
      values.push(status);
    }
    if (notes !== undefined) {
      fields.push('notes = ?');
      values.push(notes);
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    values.push(id);
    await pool.query(
      `UPDATE ideas SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    const [updated] = await pool.query('SELECT * FROM ideas WHERE id = ?', [
      id,
    ]);

    if (updated.length === 0) {
      return res.status(404).json({ error: 'Idea not found' });
    }

    res.json(updated[0]);
  } catch (err) {
    console.error('Error updating idea:', err);
    res.status(500).json({ error: 'Failed to update idea' });
  }
});

// ─── DELETE /api/ideas/:id ─── Delete an idea ────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [existing] = await pool.query('SELECT * FROM ideas WHERE id = ?', [
      id,
    ]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Idea not found' });
    }

    await pool.query('DELETE FROM ideas WHERE id = ?', [id]);
    res.json({ message: 'Idea deleted successfully' });
  } catch (err) {
    console.error('Error deleting idea:', err);
    res.status(500).json({ error: 'Failed to delete idea' });
  }
});

module.exports = router;
