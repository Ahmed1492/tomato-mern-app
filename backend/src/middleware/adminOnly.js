import crypto from 'crypto';

const hash = (text) => crypto.createHash('sha256').update(text).digest();

// Only the admin app knows ADMIN_KEY. Without a key on the server, nobody gets in.
const adminOnly = (req, res, next) => {
  const key = process.env.ADMIN_KEY;
  const sent = req.headers['admin-key'];
  if (!key || !sent || !crypto.timingSafeEqual(hash(sent), hash(key))) {
    return res.status(401).json({ success: false, message: 'Admin key is missing or wrong' });
  }
  next();
};

export default adminOnly;
