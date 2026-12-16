import { Router } from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import MenuItem from '../models/MenuItem.js';
import { allowRoles, requireAuth } from '../middleware/auth.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (_req, file, done) => {
  if (/^image\/(jpeg|png|webp|avif)$/.test(file.mimetype)) return done(null, true);
  done(new Error('Choose a JPG, PNG, WebP, or AVIF image.'));
} });
router.get('/manage/all', requireAuth, allowRoles('admin'), async (_req, res, next) => {
  try { res.json({ items: await MenuItem.find({}).sort({ category: 1, name: 1 }) }); } catch (error) { next(error); }
});
router.get('/', async (req, res, next) => {
  try {
    const filter = { available: true };
    if (req.query.category && req.query.category !== 'All') filter.category = req.query.category;
    const query = String(req.query.q || '').trim();
    if (query) filter.$or = ['name', 'description', 'category'].map((field) => ({ [field]: { $regex: query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' } }));
    res.json({ items: await MenuItem.find(filter).sort({ featured: -1, category: 1, name: 1 }) });
  } catch (error) { next(error); }
});
router.post('/', requireAuth, allowRoles('admin'), async (req, res, next) => {
  try { res.status(201).json({ item: await MenuItem.create(req.body) }); } catch (error) { next(error); }
});
router.post('/upload', requireAuth, allowRoles('admin'), upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Choose an image to upload.' });
    const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
    if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) return res.status(503).json({ message: 'Image uploads need Cloudinary settings. You can use an image URL instead.' });
    cloudinary.config({ cloud_name: CLOUDINARY_CLOUD_NAME, api_key: CLOUDINARY_API_KEY, api_secret: CLOUDINARY_API_SECRET });
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream({ folder: 'bong-food/menu', resource_type: 'image' }, (error, value) => error ? reject(error) : resolve(value));
      stream.end(req.file.buffer);
    });
    res.status(201).json({ image: result.secure_url });
  } catch (error) { next(error); }
});
router.patch('/:id', requireAuth, allowRoles('admin'), async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Menu item not found.' });
    res.json({ item });
  } catch (error) { next(error); }
});
router.delete('/:id', requireAuth, allowRoles('admin'), async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, { available: false }, { new: true });
    if (!item) return res.status(404).json({ message: 'Menu item not found.' });
    res.json({ item });
  } catch (error) { next(error); }
});
export default router;
