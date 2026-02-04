const express = require('express');
const router = express.Router();
const {
  uploadProfilePic,
  uploadBackground,
  uploadCursor,
  uploadMusic,
  uploadCursorTrailImage,
  uploadPostImages,
} = require('../controllers/uploadController');
const { protect } = require('../middleware/auth');
const { uploadLimiter } = require('../middleware/rateLimiter');
const {
  profilePicUpload,
  backgroundUpload,
  cursorUpload,
  musicUpload,
  postImageUpload,
} = require('../middleware/upload');

// Apply rate limiting
router.use(uploadLimiter);

// Error handler for multer
const handleUploadError = (err, req, res, next) => {
  if (err) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'File too large' });
    }
    return res.status(400).json({ message: err.message || 'Upload error' });
  }
  next();
};

// @route   POST /api/upload/profile-pic
router.post(
  '/profile-pic',
  protect,
  profilePicUpload.single('image'),
  handleUploadError,
  uploadProfilePic
);

// @route   POST /api/upload/background
router.post(
  '/background',
  protect,
  backgroundUpload.single('image'),
  handleUploadError,
  uploadBackground
);

// @route   POST /api/upload/cursor
router.post(
  '/cursor',
  protect,
  cursorUpload.single('cursor'),
  handleUploadError,
  uploadCursor
);

// @route   POST /api/upload/music
router.post(
  '/music',
  protect,
  musicUpload.single('audio'),
  handleUploadError,
  uploadMusic
);

// @route   POST /api/upload/cursor-trail
router.post(
  '/cursor-trail',
  protect,
  cursorUpload.single('image'),
  handleUploadError,
  uploadCursorTrailImage
);

// @route   POST /api/upload/post-images
router.post(
  '/post-images',
  protect,
  postImageUpload.array('images', 4),
  handleUploadError,
  uploadPostImages
);

module.exports = router;
