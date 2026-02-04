const User = require('../models/User');
const { sanitizeUserHTML, sanitizeUserCSS } = require('../utils/sanitize');

// @desc    Get user profile by username
// @route   GET /api/users/:username
// @access  Public
const getUserByUsername = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username.toLowerCase() })
      .populate('friends', 'username displayName profilePicture')
      .select('-password -email -friendRequests');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get current user profile
// @route   GET /api/users/me
// @access  Private
const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('friends', 'username displayName profilePicture lastActive')
      .populate('friendRequests', 'username displayName profilePicture');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const { displayName, bio } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (displayName !== undefined) user.displayName = displayName;
    if (bio !== undefined) user.bio = bio;

    await user.save();

    res.json({
      _id: user._id,
      username: user.username,
      displayName: user.displayName,
      bio: user.bio,
      profilePicture: user.profilePicture,
    });
  } catch (error) {
    console.error('Update profile error:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update user customization
// @route   PUT /api/users/customize
// @access  Private
const updateCustomization = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const {
      customHTML,
      customCSS,
      backgroundColor,
      backgroundImage,
      backgroundRepeat,
      backgroundSize,
      backgroundPosition,
      textColor,
      linkColor,
      fontFamily,
      cursor,
      cursorTrail,
      music,
    } = req.body;

    // Sanitize HTML and CSS
    if (customHTML !== undefined) {
      user.customization.customHTML = sanitizeUserHTML(customHTML);
    }
    if (customCSS !== undefined) {
      user.customization.customCSS = sanitizeUserCSS(customCSS);
    }

    // Background settings
    if (backgroundColor !== undefined) user.customization.backgroundColor = backgroundColor;
    if (backgroundImage !== undefined) user.customization.backgroundImage = backgroundImage;
    if (backgroundRepeat !== undefined) user.customization.backgroundRepeat = backgroundRepeat;
    if (backgroundSize !== undefined) user.customization.backgroundSize = backgroundSize;
    if (backgroundPosition !== undefined) user.customization.backgroundPosition = backgroundPosition;

    // Text settings
    if (textColor !== undefined) user.customization.textColor = textColor;
    if (linkColor !== undefined) user.customization.linkColor = linkColor;
    if (fontFamily !== undefined) user.customization.fontFamily = fontFamily;

    // Cursor settings
    if (cursor !== undefined) user.customization.cursor = cursor;
    if (cursorTrail !== undefined) {
      if (cursorTrail.enabled !== undefined) user.customization.cursorTrail.enabled = cursorTrail.enabled;
      if (cursorTrail.type !== undefined) user.customization.cursorTrail.type = cursorTrail.type;
      if (cursorTrail.color !== undefined) user.customization.cursorTrail.color = cursorTrail.color;
      if (cursorTrail.image !== undefined) user.customization.cursorTrail.image = cursorTrail.image;
      if (cursorTrail.particleCount !== undefined) user.customization.cursorTrail.particleCount = cursorTrail.particleCount;
      if (cursorTrail.particleSize !== undefined) user.customization.cursorTrail.particleSize = cursorTrail.particleSize;
    }

    // Music settings
    if (music !== undefined) {
      if (music.enabled !== undefined) user.customization.music.enabled = music.enabled;
      if (music.url !== undefined) user.customization.music.url = music.url;
      if (music.autoplay !== undefined) user.customization.music.autoplay = music.autoplay;
      if (music.loop !== undefined) user.customization.music.loop = music.loop;
      if (music.volume !== undefined) user.customization.music.volume = music.volume;
    }

    await user.save();

    res.json({
      message: 'Customization updated successfully',
      customization: user.customization,
    });
  } catch (error) {
    console.error('Update customization error:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Search users
// @route   GET /api/users/search
// @access  Public
const searchUsers = async (req, res) => {
  try {
    const { q, limit = 20, page = 1 } = req.query;

    if (!q || q.length < 2) {
      return res.status(400).json({ message: 'Search query must be at least 2 characters' });
    }

    const searchRegex = new RegExp(q, 'i');
    const skip = (page - 1) * limit;

    const users = await User.find({
      $or: [
        { username: searchRegex },
        { displayName: searchRegex }
      ]
    })
      .select('username displayName profilePicture bio')
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ username: 1 });

    const total = await User.countDocuments({
      $or: [
        { username: searchRegex },
        { displayName: searchRegex }
      ]
    });

    res.json({
      users,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get browse/discover users
// @route   GET /api/users/browse
// @access  Public
const browseUsers = async (req, res) => {
  try {
    const { limit = 20, page = 1 } = req.query;
    const skip = (page - 1) * limit;

    // Get recently active users
    const users = await User.find()
      .select('username displayName profilePicture bio customization.backgroundColor')
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ lastActive: -1 });

    const total = await User.countDocuments();

    res.json({
      users,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Browse users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getUserByUsername,
  getCurrentUser,
  updateProfile,
  updateCustomization,
  searchUsers,
  browseUsers,
};
