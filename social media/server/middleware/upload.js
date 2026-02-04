const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

// Cloudinary storage configurations
const createStorage = (folder, allowedFormats, resourceType = 'auto') => {
  return new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
      folder: `nostalgic-social/${folder}`,
      allowed_formats: allowedFormats,
      resource_type: resourceType,
    },
  });
};

// Profile picture upload
const profilePicStorage = createStorage('profile-pics', ['jpg', 'jpeg', 'png', 'gif']);
const profilePicUpload = multer({
  storage: profilePicStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  },
});

// Background image upload
const backgroundStorage = createStorage('backgrounds', ['jpg', 'jpeg', 'png', 'gif']);
const backgroundUpload = multer({
  storage: backgroundStorage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  },
});

// Cursor image upload
const cursorStorage = createStorage('cursors', ['png', 'gif', 'cur']);
const cursorUpload = multer({
  storage: cursorStorage,
  limits: { fileSize: 1 * 1024 * 1024 }, // 1MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/png', 'image/gif', 'image/x-icon', 'application/octet-stream'];
    if (allowedMimes.includes(file.mimetype) || file.originalname.endsWith('.cur')) {
      cb(null, true);
    } else {
      cb(new Error('Only PNG, GIF, or CUR files are allowed'), false);
    }
  },
});

// Music file upload
const musicStorage = createStorage('music', ['mp3', 'wav', 'ogg'], 'video'); // Cloudinary uses 'video' for audio
const musicUpload = multer({
  storage: musicStorage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/mp3'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only MP3, WAV, or OGG files are allowed'), false);
    }
  },
});

// Post image upload
const postImageStorage = createStorage('posts', ['jpg', 'jpeg', 'png', 'gif']);
const postImageUpload = multer({
  storage: postImageStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB per image
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  },
});

module.exports = {
  profilePicUpload,
  backgroundUpload,
  cursorUpload,
  musicUpload,
  postImageUpload,
};
