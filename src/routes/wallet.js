const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const { users } = require('../models/store');

// Get balance
router.get('/balance', auth, (req, res) => {
  const user = users.find((u) => u.id === req.user.id);
  res.json({ balance: user?.walletBalance || 0 });
});

// Add funds (mock — integrate Stripe/etc in production)
router.post(
  '/add-funds',
  auth,
  [body('amount').isFloat({ min: 1 }).withMessage('Minimum deposit is $1')],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const user = users.find((u) => u.id === req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const amount = parseFloat(req.body.amount);
    user.walletBalance = parseFloat((user.walletBalance + amount).toFixed(2));

    res.json({
      message: 'Funds added successfully',
      amount,
      newBalance: user.walletBalance,
    });
  }
);

module.exports = router;
