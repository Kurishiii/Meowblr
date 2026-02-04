const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters'],
    maxlength: [30, 'Username cannot exceed 30 characters'],
    match: [/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  displayName: {
    type: String,
    trim: true,
    maxlength: [50, 'Display name cannot exceed 50 characters'],
    default: function() { return this.username; }
  },
  bio: {
    type: String,
    maxlength: [500, 'Bio cannot exceed 500 characters'],
    default: ''
  },
  profilePicture: {
    type: String,
    default: ''
  },
  customization: {
    customHTML: {
      type: String,
      default: `<div class="profile-bio">
  <h1>Welcome to my page!</h1>
  <p>This is my custom profile. Edit this HTML to make it your own!</p>
</div>

<div class="profile-content">
  <div class="about-me">
    <h2>About Me</h2>
    <p>Add your bio here...</p>
  </div>

  <div class="interests">
    <h2>My Interests</h2>
    <ul>
      <li>Interest 1</li>
      <li>Interest 2</li>
      <li>Interest 3</li>
    </ul>
  </div>
</div>`,
      maxlength: [50000, 'Custom HTML cannot exceed 50KB']
    },
    customCSS: {
      type: String,
      default: `.profile-bio {
  padding: 20px;
  text-align: center;
  border-bottom: 2px solid #333;
}

.profile-bio h1 {
  font-size: 2.5em;
  margin-bottom: 10px;
  color: #ff6b9d;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.profile-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  padding: 20px;
}

.about-me, .interests {
  background: rgba(255, 255, 255, 0.9);
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

h2 {
  color: #4a90e2;
  border-bottom: 2px solid #4a90e2;
  padding-bottom: 5px;
}`,
      maxlength: [25000, 'Custom CSS cannot exceed 25KB']
    },
    backgroundColor: {
      type: String,
      default: '#1a1a2e'
    },
    backgroundImage: {
      type: String,
      default: ''
    },
    backgroundRepeat: {
      type: String,
      enum: ['repeat', 'no-repeat', 'repeat-x', 'repeat-y'],
      default: 'repeat'
    },
    backgroundSize: {
      type: String,
      default: 'auto'
    },
    backgroundPosition: {
      type: String,
      default: 'center'
    },
    textColor: {
      type: String,
      default: '#ffffff'
    },
    linkColor: {
      type: String,
      default: '#ff6b9d'
    },
    fontFamily: {
      type: String,
      default: 'Arial, sans-serif'
    },
    cursor: {
      type: String,
      default: ''
    },
    cursorTrail: {
      enabled: {
        type: Boolean,
        default: false
      },
      type: {
        type: String,
        enum: ['sparkles', 'hearts', 'stars', 'rainbow', 'custom'],
        default: 'sparkles'
      },
      color: {
        type: String,
        default: '#FFD700'
      },
      image: {
        type: String,
        default: ''
      },
      particleCount: {
        type: Number,
        default: 15,
        min: 5,
        max: 50
      },
      particleSize: {
        type: Number,
        default: 3,
        min: 1,
        max: 10
      }
    },
    music: {
      enabled: {
        type: Boolean,
        default: false
      },
      url: {
        type: String,
        default: ''
      },
      autoplay: {
        type: Boolean,
        default: false
      },
      loop: {
        type: Boolean,
        default: true
      },
      volume: {
        type: Number,
        default: 0.5,
        min: 0,
        max: 1
      }
    }
  },
  friends: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  friendRequests: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  lastActive: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for performance
userSchema.index({ username: 1 });
userSchema.index({ email: 1 });
userSchema.index({ friends: 1 });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Get public profile (exclude sensitive data)
userSchema.methods.getPublicProfile = function() {
  const user = this.toObject();
  delete user.password;
  delete user.email;
  delete user.friendRequests;
  return user;
};

module.exports = mongoose.model('User', userSchema);
