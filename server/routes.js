import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getAsync, allAsync, runAsync } from './database.js';

const router = express.Router();

// Auth routes
router.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password, name } = req.body;
    const id = uuidv4();
    
    await runAsync(
      'INSERT INTO users (id, username, email, password, name) VALUES (?, ?, ?, ?, ?)',
      [id, username, email, password, name]
    );
    
    res.json({ success: true, userId: id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await getAsync(
      'SELECT * FROM users WHERE email = ? AND password = ?',
      [email, password]
    );
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    res.json({ 
      success: true, 
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        name: user.name,
        bio: user.bio,
        avatar_url: user.avatar_url
      }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// User routes
router.get('/api/users/:id', async (req, res) => {
  try {
    const user = await getAsync('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const interests = await allAsync('SELECT interest FROM user_interests WHERE user_id = ?', [req.params.id]);
    
    res.json({
      ...user,
      interests: interests.map(i => i.interest)
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/api/users/:id', async (req, res) => {
  try {
    const { name, bio, avatar_url, location, latitude, longitude } = req.body;
    await runAsync(
      'UPDATE users SET name = ?, bio = ?, avatar_url = ?, location = ?, latitude = ?, longitude = ? WHERE id = ?',
      [name, bio, avatar_url, location, latitude, longitude, req.params.id]
    );
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/api/users', async (req, res) => {
  try {
    const users = await allAsync('SELECT id, name, bio, avatar_url, location, latitude, longitude, created_at FROM users');
    res.json(users);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Plans/Activities routes
router.post('/api/plans', async (req, res) => {
  try {
    const { user_id, title, description, activity_type, location, latitude, longitude, start_time } = req.body;
    const id = uuidv4();
    const expires_at = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    
    await runAsync(
      'INSERT INTO plans (id, user_id, title, description, activity_type, location, latitude, longitude, start_time, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, user_id, title, description, activity_type, location, latitude, longitude, start_time, expires_at]
    );
    
    res.json({ success: true, planId: id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/api/plans', async (req, res) => {
  try {
    const plans = await allAsync(`
      SELECT p.*, u.name, u.avatar_url, COUNT(pp.id) as participant_count
      FROM plans p
      LEFT JOIN users u ON p.user_id = u.id
      LEFT JOIN plan_participants pp ON p.id = pp.plan_id
      WHERE p.status = 'active' AND p.expires_at > CURRENT_TIMESTAMP
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `);
    res.json(plans);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/api/plans/:id/join', async (req, res) => {
  try {
    const { user_id } = req.body;
    const participantId = uuidv4();
    
    await runAsync(
      'INSERT INTO plan_participants (id, plan_id, user_id) VALUES (?, ?, ?)',
      [participantId, req.params.id, user_id]
    );
    
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Connection/Match routes
router.post('/api/connections', async (req, res) => {
  try {
    const { user_id_1, user_id_2 } = req.body;
    const id = uuidv4();
    
    await runAsync(
      'INSERT INTO connections (id, user_id_1, user_id_2) VALUES (?, ?, ?)',
      [id, user_id_1, user_id_2]
    );
    
    res.json({ success: true, connectionId: id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/api/connections/:id/accept', async (req, res) => {
  try {
    await runAsync(
      'UPDATE connections SET status = ?, accepted_at = CURRENT_TIMESTAMP WHERE id = ?',
      ['accepted', req.params.id]
    );
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/api/users/:id/connections', async (req, res) => {
  try {
    const connections = await allAsync(`
      SELECT * FROM connections 
      WHERE (user_id_1 = ? OR user_id_2 = ?) AND status = 'accepted'
    `, [req.params.id, req.params.id]);
    
    res.json(connections);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Message routes
router.post('/api/messages', async (req, res) => {
  try {
    const { connection_id, sender_id, receiver_id, content } = req.body;
    const id = uuidv4();
    
    await runAsync(
      'INSERT INTO messages (id, connection_id, sender_id, receiver_id, content) VALUES (?, ?, ?, ?, ?)',
      [id, connection_id, sender_id, receiver_id, content]
    );
    
    res.json({ success: true, messageId: id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/api/connections/:id/messages', async (req, res) => {
  try {
    const messages = await allAsync(
      'SELECT * FROM messages WHERE connection_id = ? ORDER BY created_at ASC',
      [req.params.id]
    );
    res.json(messages);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/api/messages/:id/read', async (req, res) => {
  try {
    await runAsync('UPDATE messages SET read = 1 WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
