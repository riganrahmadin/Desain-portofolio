const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  shortDescription: {
    type: String,
    trim: true,
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  technologies: [{
    type: String,
    required: true,
    trim: true
  }],
  category: {
    type: String,
    required: [true, 'Project category is required'],
    enum: ['Web App', 'Mobile', 'API', 'UI/UX', 'Desktop', 'Other'],
    default: 'Web App'
  },
  status: {
    type: String,
    enum: ['Planning', 'In Progress', 'Completed', 'On Hold', 'Cancelled'],
    default: 'Completed'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  links: {
    github: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          return !v || /^https?:\/\/.+/.test(v);
        },
        message: 'GitHub URL must be a valid URL'
      }
    },
    demo: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          return !v || /^https?:\/\/.+/.test(v);
        },
        message: 'Demo URL must be a valid URL'
      }
    },
    documentation: {
      type: String,
      trim: true,
      validate: {
        validator: function(v) {
          return !v || /^https?:\/\/.+/.test(v);
        },
        message: 'Documentation URL must be a valid URL'
      }
    }
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: {
      type: String,
      default: ''
    },
    caption: {
      type: String,
      default: ''
    }
  }],
  featured: {
    type: Boolean,
    default: false
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: {
    type: Date
  },
  teamSize: {
    type: Number,
    min: [1, 'Team size must be at least 1'],
    max: [50, 'Team size cannot exceed 50'],
    default: 1
  },
  role: {
    type: String,
    trim: true,
    maxlength: [100, 'Role cannot exceed 100 characters']
  },
  challenges: [{
    type: String,
    trim: true,
    maxlength: [500, 'Challenge description cannot exceed 500 characters']
  }],
  solutions: [{
    type: String,
    trim: true,
    maxlength: [500, 'Solution description cannot exceed 500 characters']
  }],
  learnings: [{
    type: String,
    trim: true,
    maxlength: [500, 'Learning description cannot exceed 500 characters']
  }],
  metrics: {
    performance: {
      type: String,
      trim: true
    },
    users: {
      type: Number,
      min: 0
    },
    revenue: {
      type: Number,
      min: 0
    },
    other: [{
      name: String,
      value: String
    }]
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  isPublic: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for project duration
projectSchema.virtual('duration').get(function() {
  if (!this.endDate) return null;
  
  const start = new Date(this.startDate);
  const end = new Date(this.endDate);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 30) {
    return `${diffDays} days`;
  } else if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `${months} month${months > 1 ? 's' : ''}`;
  } else {
    const years = Math.floor(diffDays / 365);
    const remainingMonths = Math.floor((diffDays % 365) / 30);
    let duration = `${years} year${years > 1 ? 's' : ''}`;
    if (remainingMonths > 0) {
      duration += ` ${remainingMonths} month${remainingMonths > 1 ? 's' : ''}`;
    }
    return duration;
  }
});

// Virtual for technology count
projectSchema.virtual('technologyCount').get(function() {
  return this.technologies ? this.technologies.length : 0;
});

// Index for better query performance
projectSchema.index({ title: 'text', description: 'text', technologies: 'text' });
projectSchema.index({ category: 1, status: 1 });
projectSchema.index({ featured: -1, order: 1, createdAt: -1 });
projectSchema.index({ isPublic: 1, createdAt: -1 });

// Pre-save middleware
projectSchema.pre('save', function(next) {
  // Generate short description if not provided
  if (!this.shortDescription && this.description) {
    this.shortDescription = this.description.length > 150 
      ? this.description.substring(0, 147) + '...'
      : this.description;
  }
  
  // Ensure end date is after start date
  if (this.endDate && this.startDate && this.endDate < this.startDate) {
    const error = new Error('End date must be after start date');
    return next(error);
  }
  
  next();
});

// Static methods
projectSchema.statics.getFeatured = function() {
  return this.find({ featured: true, isPublic: true })
    .sort({ order: 1, createdAt: -1 })
    .limit(6);
};

projectSchema.statics.getByCategory = function(category) {
  return this.find({ category, isPublic: true })
    .sort({ order: 1, createdAt: -1 });
};

projectSchema.statics.getPublic = function() {
  return this.find({ isPublic: true })
    .sort({ featured: -1, order: 1, createdAt: -1 });
};

// Instance methods
projectSchema.methods.toggleFeatured = function() {
  this.featured = !this.featured;
  return this.save();
};

projectSchema.methods.togglePublic = function() {
  this.isPublic = !this.isPublic;
  return this.save();
};

projectSchema.methods.addTechnology = function(technology) {
  if (!this.technologies.includes(technology)) {
    this.technologies.push(technology);
    return this.save();
  }
  return this;
};

projectSchema.methods.removeTechnology = function(technology) {
  this.technologies = this.technologies.filter(tech => tech !== technology);
  return this.save();
};

projectSchema.methods.addImage = function(imageData) {
  this.images.push(imageData);
  return this.save();
};

projectSchema.methods.removeImage = function(imageId) {
  this.images = this.images.filter(img => img._id.toString() !== imageId);
  return this.save();
};

// Export model
module.exports = mongoose.model('Project', projectSchema);