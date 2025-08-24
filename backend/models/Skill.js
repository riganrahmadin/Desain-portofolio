const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Skill title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Skill description is required'],
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  category: {
    type: String,
    required: [true, 'Skill category is required'],
    enum: [
      'Frontend Development',
      'Backend Development',
      'Mobile Development',
      'Database',
      'DevOps',
      'UI/UX Design',
      'Programming Languages',
      'Frameworks & Libraries',
      'Tools & Software',
      'Soft Skills',
      'Other'
    ],
    default: 'Other'
  },
  level: {
    type: String,
    required: [true, 'Skill level is required'],
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    default: 'Intermediate'
  },
  proficiency: {
    type: Number,
    required: [true, 'Proficiency percentage is required'],
    min: [0, 'Proficiency cannot be less than 0'],
    max: [100, 'Proficiency cannot exceed 100'],
    default: 50
  },
  technologies: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
      default: 'Intermediate'
    },
    yearsOfExperience: {
      type: Number,
      min: 0,
      max: 50,
      default: 0
    }
  }],
  icon: {
    type: String,
    trim: true,
    default: 'FiCode' // Default React Icon
  },
  color: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        return !v || /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(v);
      },
      message: 'Color must be a valid hex color code'
    },
    default: '#6366f1'
  },
  yearsOfExperience: {
    type: Number,
    required: [true, 'Years of experience is required'],
    min: [0, 'Years of experience cannot be negative'],
    max: [50, 'Years of experience cannot exceed 50'],
    default: 0
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  lastUsed: {
    type: Date,
    default: Date.now
  },
  projects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project'
  }],
  certifications: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    issuer: {
      type: String,
      required: true,
      trim: true
    },
    date: {
      type: Date,
      required: true
    },
    url: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          return !v || /^https?:\/\/.+/.test(v);
        },
        message: 'Certification URL must be a valid URL'
      }
    },
    credentialId: {
      type: String,
      trim: true
    }
  }],
  resources: [{
    title: {
      type: String,
      required: true,
      trim: true
    },
    url: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: function(v) {
          return /^https?:\/\/.+/.test(v);
        },
        message: 'Resource URL must be a valid URL'
      }
    },
    type: {
      type: String,
      enum: ['Documentation', 'Tutorial', 'Course', 'Book', 'Video', 'Article', 'Other'],
      default: 'Other'
    },
    description: {
      type: String,
      trim: true,
      maxlength: [200, 'Resource description cannot exceed 200 characters']
    }
  }],
  featured: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for skill age (how long since started)
skillSchema.virtual('skillAge').get(function() {
  const now = new Date();
  const start = new Date(this.startDate);
  const diffTime = Math.abs(now - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 30) {
    return `${diffDays} days`;
  } else if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `${months} month${months > 1 ? 's' : ''}`;
  } else {
    const years = Math.floor(diffDays / 365);
    const remainingMonths = Math.floor((diffDays % 365) / 30);
    let age = `${years} year${years > 1 ? 's' : ''}`;
    if (remainingMonths > 0) {
      age += ` ${remainingMonths} month${remainingMonths > 1 ? 's' : ''}`;
    }
    return age;
  }
});

// Virtual for technology count
skillSchema.virtual('technologyCount').get(function() {
  return this.technologies ? this.technologies.length : 0;
});

// Virtual for certification count
skillSchema.virtual('certificationCount').get(function() {
  return this.certifications ? this.certifications.length : 0;
});

// Virtual for project count
skillSchema.virtual('projectCount').get(function() {
  return this.projects ? this.projects.length : 0;
});

// Virtual for proficiency level description
skillSchema.virtual('proficiencyDescription').get(function() {
  if (this.proficiency >= 90) return 'Expert';
  if (this.proficiency >= 70) return 'Advanced';
  if (this.proficiency >= 50) return 'Intermediate';
  if (this.proficiency >= 30) return 'Beginner';
  return 'Learning';
});

// Index for better query performance
skillSchema.index({ title: 'text', description: 'text', 'technologies.name': 'text' });
skillSchema.index({ category: 1, level: 1 });
skillSchema.index({ featured: -1, order: 1, proficiency: -1 });
skillSchema.index({ isActive: 1, category: 1 });
skillSchema.index({ tags: 1 });

// Pre-save middleware
skillSchema.pre('save', function(next) {
  // Update lastUsed if this is a new skill or if proficiency increased
  if (this.isNew || this.isModified('proficiency')) {
    this.lastUsed = new Date();
  }
  
  // Ensure proficiency matches level
  if (this.isModified('level')) {
    switch (this.level) {
      case 'Beginner':
        if (this.proficiency > 40) this.proficiency = Math.min(this.proficiency, 40);
        break;
      case 'Intermediate':
        if (this.proficiency < 30) this.proficiency = 30;
        if (this.proficiency > 70) this.proficiency = Math.min(this.proficiency, 70);
        break;
      case 'Advanced':
        if (this.proficiency < 60) this.proficiency = 60;
        if (this.proficiency > 90) this.proficiency = Math.min(this.proficiency, 90);
        break;
      case 'Expert':
        if (this.proficiency < 85) this.proficiency = 85;
        break;
    }
  }
  
  next();
});

// Static methods
skillSchema.statics.getFeatured = function() {
  return this.find({ featured: true, isActive: true })
    .sort({ order: 1, proficiency: -1 })
    .limit(8);
};

skillSchema.statics.getByCategory = function(category) {
  return this.find({ category, isActive: true })
    .sort({ proficiency: -1, order: 1 });
};

skillSchema.statics.getByLevel = function(level) {
  return this.find({ level, isActive: true })
    .sort({ proficiency: -1, order: 1 });
};

skillSchema.statics.getActive = function() {
  return this.find({ isActive: true })
    .sort({ featured: -1, order: 1, proficiency: -1 });
};

skillSchema.statics.getTopSkills = function(limit = 10) {
  return this.find({ isActive: true })
    .sort({ proficiency: -1, yearsOfExperience: -1 })
    .limit(limit);
};

// Instance methods
skillSchema.methods.toggleFeatured = function() {
  this.featured = !this.featured;
  return this.save();
};

skillSchema.methods.toggleActive = function() {
  this.isActive = !this.isActive;
  return this.save();
};

skillSchema.methods.updateProficiency = function(newProficiency) {
  this.proficiency = Math.max(0, Math.min(100, newProficiency));
  this.lastUsed = new Date();
  return this.save();
};

skillSchema.methods.addTechnology = function(technologyData) {
  const existingTech = this.technologies.find(tech => tech.name === technologyData.name);
  if (!existingTech) {
    this.technologies.push(technologyData);
    return this.save();
  }
  return this;
};

skillSchema.methods.removeTechnology = function(technologyName) {
  this.technologies = this.technologies.filter(tech => tech.name !== technologyName);
  return this.save();
};

skillSchema.methods.addCertification = function(certificationData) {
  this.certifications.push(certificationData);
  return this.save();
};

skillSchema.methods.removeCertification = function(certificationId) {
  this.certifications = this.certifications.filter(cert => cert._id.toString() !== certificationId);
  return this.save();
};

skillSchema.methods.addResource = function(resourceData) {
  this.resources.push(resourceData);
  return this.save();
};

skillSchema.methods.removeResource = function(resourceId) {
  this.resources = this.resources.filter(resource => resource._id.toString() !== resourceId);
  return this.save();
};

skillSchema.methods.addProject = function(projectId) {
  if (!this.projects.includes(projectId)) {
    this.projects.push(projectId);
    return this.save();
  }
  return this;
};

skillSchema.methods.removeProject = function(projectId) {
  this.projects = this.projects.filter(id => id.toString() !== projectId.toString());
  return this.save();
};

// Export model
module.exports = mongoose.model('Skill', skillSchema);