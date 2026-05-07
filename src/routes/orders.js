const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const { orders, services, users, uuidv4 } = require('../models/store');

// Get my orders
router.get('/', auth, (req, res) => {
  const myOrders = orders.filter((o) => o.userId === req.user.id);
  res.json({ orders: myOrders, total: myOrders.length });
});

// Place order
router.post(
  '/',
  auth,
  [
    body('serviceId').notEmpty(),
    body('quantity').isInt({ min: 1 }),
    body('link').isURL().withMessage('Valid URL required'),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { serviceId, quantity, link } = req.body;
    const service = services.find((s) => s.id === serviceId && s.active);
    if (!service) return res.status(404).json({ error: 'Service not found' });

    if (quantity < service.minQty || quantity > service.maxQty)
      return res.status(400).json({ error: `Quantity must be between ${service.minQty} and ${service.maxQty}` });

    const user = users.find((u) => u.id === req.user.id);
    const cost = (quantity / service.perUnit) * service.price;

    if (user.walletBalance < cost)
      return res.status(400).json({ error: 'Insufficient wallet balance', required: cost, balance: user.walletBalance });

    user.walletBalance = parseFloat((user.walletBalance - cost).toFixed(2));

    const order = {
      id: uuidv4(),
      userId: req.user.id,
      serviceId,
      serviceName: service.name,
      platform: service.platform,
      quantity,
      link,
      cost,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    orders.push(order);

    res.status(201).json({ order, newBalance: user.walletBalance });
  }
);

// Get order by ID
router.get('/:id', auth, (req, res) => {
  const order = orders.find((o) => o.id === req.params.id && o.userId === req.user.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

module.exports = router;
