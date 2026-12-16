import { Router } from 'express';
import Feedback from '../models/Feedback.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const { name, email, rating, category, message } = req.body;
    if (!name?.trim() || !/\S+@\S+\.\S+/.test(email || '') || !rating || !message?.trim()) {
      return res.status(400).json({ message: 'Please enter your name, email, rating, and feedback.' });
    }

    await Feedback.create({ name: name.trim(), email: email.trim(), rating, category, message: message.trim() });
    res.status(201).json({ ok: true, message: 'Thank you! Your feedback has been sent to the owner.' });
  } catch (error) {
    next(error);
  }
});

export default router;
