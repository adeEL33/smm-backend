const router = require('express').Router();
const auth = require('../middleware/auth');
const { users } = require('../models/store');

// Get current user profile
router.get('/me', auth, (req, res) => {
  const user = users.find((u) => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { password, ...safe } = user;
  res.json(safe);
});

module.exports = router;
