const User = require('../models/User');
const cloudinary = require('../config/cloudinary');

// @desc    Upload profile picture
// @route   POST /api/upload/profile-pic
// @access  Private
const uploadProfilePic = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete old profile picture from Cloudinary if exists
    if (user.profilePicture) {
      const publicId = extractPublicId(user.profilePicture);
      if (publicId) {
        await cloudinary.uploader.destroy(publicId);
      }
    }

    // Update user with new profile picture URL
    user.profilePicture = req.file.path;
    await user.save();

    res.json({
      message: 'Profile picture uploaded successfully',
      url: req.file.path,
    });
  } catch (error) {
    console.error('Upload profile pic error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Upload background image
// @route   POST /api/upload/background
// @access  Private
const uploadBackground = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete old background from Cloudinary if exists
    if (user.customization.backgroundImage) {
      const publicId = extractPublicId(user.customization.backgroundImage);
      if (publicId) {
        await cloudinary.uploader.destroy(publicId);
      }
    }

    // Update user with new background URL
    user.customization.backgroundImage = req.file.path;
    await user.save();

    res.json({
      message: 'Background image uploaded successfully',
      url: req.file.path,
    });
  } catch (error) {
    console.error('Upload background error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Upload custom cursor
// @route   POST /api/upload/cursor
// @access  Private
const uploadCursor = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete old cursor from Cloudinary if exists
    if (user.customization.cursor) {
      const publicId = extractPublicId(user.customization.cursor);
      if (publicId) {
        await cloudinary.uploader.destroy(publicId);
      }
    }

    // Update user with new cursor URL
    user.customization.cursor = req.file.path;
    await user.save();

    res.json({
      message: 'Custom cursor uploaded successfully',
      url: req.file.path,
    });
  } catch (error) {
    console.error('Upload cursor error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Upload music file
// @route   POST /api/upload/music
// @access  Private
const uploadMusic = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete old music from Cloudinary if exists
    if (user.customization.music.url) {
      const publicId = extractPublicId(user.customization.music.url);
      if (publicId) {
        await cloudinary.uploader.destroy(publicId, { resource_type: 'video' });
      }
    }

    // Update user with new music URL
    user.customization.music.url = req.file.path;
    await user.save();

    res.json({
      message: 'Music file uploaded successfully',
      url: req.file.path,
    });
  } catch (error) {
    console.error('Upload music error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Upload cursor trail image
// @route   POST /api/upload/cursor-trail
// @access  Private
const uploadCursorTrailImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete old cursor trail image from Cloudinary if exists
    if (user.customization.cursorTrail.image) {
      const publicId = extractPublicId(user.customization.cursorTrail.image);
      if (publicId) {
        await cloudinary.uploader.destroy(publicId);
      }
    }

    // Update user with new cursor trail image URL
    user.customization.cursorTrail.image = req.file.path;
    await user.save();

    res.json({
      message: 'Cursor trail image uploaded successfully',
      url: req.file.path,
    });
  } catch (error) {
    console.error('Upload cursor trail image error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Upload post images
// @route   POST /api/upload/post-images
// @access  Private
const uploadPostImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No files uploaded' });
    }

    const urls = req.files.map(file => file.path);

    res.json({
      message: 'Images uploaded successfully',
      urls,
    });
  } catch (error) {
    console.error('Upload post images error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Helper function to extract Cloudinary public ID from URL
const extractPublicId = (url) => {
  if (!url) return null;

  try {
    // Cloudinary URLs are like: https://res.cloudinary.com/cloud_name/image/upload/v1234/folder/filename.ext
    const matches = url.match(/\/v\d+\/(.+)\.\w+$/);
    if (matches && matches[1]) {
      return matches[1];
    }
    return null;
  } catch {
    return null;
  }
};

module.exports = {
  uploadProfilePic,
  uploadBackground,
  uploadCursor,
  uploadMusic,
  uploadCursorTrailImage,
  uploadPostImages,
};
