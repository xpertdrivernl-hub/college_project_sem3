import { Router } from 'express';
import mongoose from 'mongoose';
import MenuItem from '../models/MenuItem.js';
import Order from '../models/Order.js';
import { allowRoles, requireAuth } from '../middleware/auth.js';

const router = Router();
const progressByStatus = { queued: 10, preparing: 45, ready: 80, 'out-for-delivery': 90, served: 100, delivered: 100, cancelled: 0 };
const staffRoles = ['staff', 'chef', 'admin'];
const hydrate = (query) => query.populate('user', 'name phone email').sort({ createdAt: -1 });

router.use(requireAuth);

router.post('/', async (req, res, next) => {
  try {
    const { items, deliveryType, tableNumber, address, phone, customerNote = '' } = req.body;
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'Your cart is empty.' });
    if (!['dine-in', 'home-delivery'].includes(deliveryType)) return res.status(400).json({ message: 'Choose dine-in or home delivery.' });
    if (deliveryType === 'dine-in' && !String(tableNumber || '').trim()) return res.status(400).json({ message: 'Enter your table number.' });
    if (deliveryType === 'home-delivery' && (!String(address || '').trim() || !String(phone || '').trim())) return res.status(400).json({ message: 'A delivery address and phone number are required.' });
    if (!String(phone || req.user.phone || '').trim()) return res.status(400).json({ message: 'Enter a phone number for order updates.' });
    const ids = items.map((item) => item.menuItemId);
    if (ids.some((id) => !mongoose.isValidObjectId(id))) return res.status(400).json({ message: 'One or more cart items are invalid.' });
    const menuItems = await MenuItem.find({ _id: { $in: ids }, available: true });
    const byId = new Map(menuItems.map((item) => [item.id, item]));
    const normalized = items.map(({ menuItemId, quantity }) => {
      const menuItem = byId.get(String(menuItemId));
      const qty = Number(quantity);
      if (!menuItem || !Number.isInteger(qty) || qty < 1 || qty > 30) return null;
      return { menuItem: menuItem._id, name: menuItem.name, quantity: qty, unitPrice: menuItem.price, isVeg: menuItem.isVeg };
    });
    if (normalized.some((item) => !item)) return res.status(400).json({ message: 'A cart item is unavailable or has an invalid quantity. Refresh the menu and try again.' });
    const total = Number(normalized.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0).toFixed(2));
    const order = await Order.create({ user: req.user.id, items: normalized, total, deliveryType, tableNumber: deliveryType === 'dine-in' ? String(tableNumber).trim() : undefined, address: deliveryType === 'home-delivery' ? String(address).trim() : undefined, phone: String(phone || req.user.phone || '').trim(), customerNote: String(customerNote).trim().slice(0, 500), updates: [{ message: 'Order received by the Bong Food kitchen.' }] });
    req.app.locals.io?.to('staff').emit('order:new', order);
    res.status(201).json({ order });
  } catch (error) { next(error); }
});

router.get('/mine', async (req, res, next) => {
  try { res.json({ orders: await Order.find({ user: req.user.id }).sort({ createdAt: -1 }) }); } catch (error) { next(error); }
});

router.get('/pantry', allowRoles(...staffRoles), async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' && req.query.all === 'true' ? {} : { status: { $nin: ['served', 'delivered', 'cancelled'] } };
    res.json({ orders: await hydrate(Order.find(filter)) });
  } catch (error) { next(error); }
});

router.patch('/:id/status', allowRoles(...staffRoles), async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    const { status, note } = req.body;
    const transitions = {
      queued: ['preparing', 'cancelled'],
      preparing: ['ready', 'cancelled'],
      ready: order.deliveryType === 'dine-in' ? ['served', 'preparing'] : ['out-for-delivery', 'preparing'],
      'out-for-delivery': ['delivered'],
    };
    if (status && !transitions[order.status]?.includes(status)) return res.status(409).json({ message: `Cannot move this ${order.deliveryType} order from ${order.status} to ${status}.` });
    if (!status && !String(note || '').trim()) return res.status(400).json({ message: 'Provide a status or a customer-visible update.' });
    if (status) { order.status = status; order.progress = progressByStatus[status]; }
    if (note?.trim()) order.updates.push({ message: String(note).trim().slice(0, 300), author: req.user.name });
    await order.save();
    req.app.locals.io?.to(`user:${order.user}`).emit('order:updated', order);
    req.app.locals.io?.to('staff').emit('order:updated', order);
    res.json({ order });
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    if (String(order.user) !== req.user.id && !staffRoles.includes(req.user.role)) return res.status(403).json({ message: 'You cannot view this order.' });
    res.json({ order });
  } catch (error) { next(error); }
});
export default router;
