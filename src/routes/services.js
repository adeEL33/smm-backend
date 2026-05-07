const router = require('express').Router();
const { services } = require('../models/store');

// Get all services
router.get('/', (req, res) => {
  const { platform, category, search } = req.query;
  let result = services.filter((s) => s.active);
  if (platform) result = result.filter((s) => s.platform.toLowerCase() === platform.toLowerCase());
  if (category) result = result.filter((s) => s.category === category);
  if (search) result = result.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));
  res.json({ services: result, total: result.length });
});

// Get single service
router.get('/:id', (req, res) => {
  const service = services.find((s) => s.id === req.params.id);
  if (!service) return res.status(404).json({ error: 'Service not found' });
  res.json(service);
});

module.exports = router;
