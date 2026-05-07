// In-memory store — replace with PostgreSQL/MongoDB in production
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

const users = [];
const orders = [];
const services = [
  { id: 's1', platform: 'Instagram', name: 'Real Instagram Followers', category: 'followers', price: 1.20, minQty: 100, maxQty: 100000, perUnit: 1000, active: true },
  { id: 's2', platform: 'Instagram', name: 'Instagram Likes', category: 'likes', price: 0.40, minQty: 50, maxQty: 50000, perUnit: 1000, active: true },
  { id: 's3', platform: 'Instagram', name: 'Instagram Reel Views', category: 'views', price: 0.10, minQty: 100, maxQty: 500000, perUnit: 1000, active: true },
  { id: 's4', platform: 'TikTok', name: 'TikTok Followers', category: 'followers', price: 0.80, minQty: 100, maxQty: 100000, perUnit: 1000, active: true },
  { id: 's5', platform: 'TikTok', name: 'TikTok Video Views', category: 'views', price: 0.08, minQty: 500, maxQty: 1000000, perUnit: 1000, active: true },
  { id: 's6', platform: 'TikTok', name: 'TikTok Likes', category: 'likes', price: 0.30, minQty: 100, maxQty: 50000, perUnit: 1000, active: true },
  { id: 's7', platform: 'YouTube', name: 'YouTube Subscribers', category: 'subscribers', price: 3.50, minQty: 100, maxQty: 50000, perUnit: 1000, active: true },
  { id: 's8', platform: 'YouTube', name: 'YouTube Video Views', category: 'views', price: 0.50, minQty: 500, maxQty: 500000, perUnit: 1000, active: true },
  { id: 's9', platform: 'Twitter', name: 'Twitter/X Followers', category: 'followers', price: 1.50, minQty: 100, maxQty: 50000, perUnit: 1000, active: true },
  { id: 's10', platform: 'Telegram', name: 'Telegram Channel Members', category: 'members', price: 0.90, minQty: 100, maxQty: 100000, perUnit: 1000, active: true },
];

module.exports = { users, orders, services, uuidv4, bcrypt };
