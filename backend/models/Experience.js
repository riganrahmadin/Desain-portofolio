const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    maxlength: [100, 'Company name cannot exceed 100 characters']
  },
  companyUrl: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        return !v || /^https?:\/\/.+/.test(v);
      },
      message: 'Company URL must be a valid URL'
    }
  },
  location: {
    city: {
      type: String,
      trim: true,
      maxlength: [50, 'City name cannot exceed 50 characters']
    },
    state: {
      type: String,
      trim: true,
      maxlength: [50, 'State name cannot exceed 50 characters']
    },
    country: {
      type: String,
      trim: true,
      maxlength: [50, 'Country name cannot exceed 50 characters']
    },
    remote: {
      type: Boolean,
      default: false
    }
  },
  employmentType: {
    type: String,
    required: [true, 'Employment type is required'],
    enum: ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Volunteer'],
    default: 'Full-time'
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    validate: {
      validator: function(v) {
        return !v || v > this.startDate;
      },
      message: 'End date must be after start date'
    }
  },
  current: {
    type: Boolean,
    default: false
  },
  description: {
    type: String,
    required: [true, 'Job description is required'],
    trim: true,
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  responsibilities: [{
    type: String,
    required: true,
    trim: true,
    maxlength: [500, 'Responsibility cannot exceed 500 characters']
  }],
  achievements: [{
    type: String,
    trim: true,
    maxlength: [500, 'Achievement cannot exceed 500 characters']
  }],
  technologies: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      enum: ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Design', 'Other'],
      default: 'Other'
    },
    proficiency: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
      default: 'Intermediate'
    }
  }],
  skills: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Skill'
  }],
  projects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project'
  }],
  teamSize: {
    type: Number,
    min: [1, 'Team size must be at least 1'],
    max: [1000, 'Team size cannot exceed 1000']
  },
  reportingTo: {
    type: String,
    trim: true,
    maxlength: [100, 'Reporting manager title cannot exceed 100 characters']
  },
  directReports: {
    type: Number,
    min: [0, 'Direct reports cannot be negative'],
    max: [100, 'Direct reports cannot exceed 100'],
    default: 0
  },
  salary: {
    amount: {
      type: Number,
      min: 0
    },
    currency: {
      type: String,
      trim: true,
      uppercase: true,
      maxlength: [3, 'Currency code cannot exceed 3 characters'],
      default: 'USD'
    },
    period: {
      type: String,
      enum: ['Hourly', 'Monthly', 'Yearly'],
      default: 'Yearly'
    },
    public: {
      type: Boolean,
      default: false
    }
  },
  companySize: {
    type: String,
    enum: ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+', 'Unknown'],
    default: 'Unknown'
  },
  industry: {
    type: String,
    trim: true,
    maxlength: [100, 'Industry cannot exceed 100 characters']
  },
  references: [{
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: [100, 'Reference name cannot exceed 100 characters']
    },
    title: {
      type: String,
      trim: true,
      maxlength: [100, 'Reference title cannot exceed 100 characters']
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      validate: {
        validator: function(v) {
          return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        },
        message: 'Please provide a valid email address'
      }
    },
    phone: {
      type: String,
      trim: true
    },
    relationship: {
      type: String,
      enum: ['Manager', 'Colleague', 'Direct Report', 'Client', 'Other'],
      default: 'Colleague'
    },
    public: {
      type: Boolean,
      default: false
    }
  }],
  featured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  isPublic: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for experience duration
experienceSchema.virtual('duration').get(function() {
  const start = new Date(this.startDate);
  const end = this.current ? new Date() : new Date(this.endDate);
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

// Virtual for formatted period
experienceSchema.virtual('period').get(function() {
  const startMonth = this.startDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  const endMonth = this.current 
    ? 'Present' 
    : (this.endDate ? this.endDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present');
  return `${startMonth} - ${endMonth}`;
});

// Virtual for full location
experienceSchema.virtual('fullLocation').get(function() {
  if (this.location.remote) {
    return 'Remote';
  }
  
  const parts = [];
  if (this.location.city) parts.push(this.location.city);
  if (this.location.state) parts.push(this.location.state);
  if (this.location.country) parts.push(this.location.country);
  
  return parts.length > 0 ? parts.join(', ') : 'Location not specified';
});

// Virtual for technology count
experienceSchema.virtual('technologyCount').get(function() {
  return this.technologies ? this.technologies.length : 0;
});

// Virtual for years of experience (as number)
experienceSchema.virtual('yearsOfExperience').get(function() {
  const start = new Date(this.startDate);
  const end = this.current ? new Date() : new Date(this.endDate);
  const diffTime = Math.abs(end - start);
  const years = diffTime / (1000 * 60 * 60 * 24 * 365.25);
  return Math.round(years * 10) / 10; // Round to 1 decimal place
});

// Index for better query performance
experienceSchema.index({ title: 'text', company: 'text', description: 'text' });
experienceSchema.index({ current: -1, startDate: -1 });
experienceSchema.index({ featured: -1, order: 1, startDate: -1 });
experienceSchema.index({ isPublic: 1, startDate: -1 });
experienceSchema.index({ 'technologies.name': 1 });
experienceSchema.index({ employmentType: 1, startDate: -1 });

// Pre-save middleware
experienceSchema.pre('save', function(next) {
  // If current is true, remove endDate
  if (this.current) {
    this.endDate = undefined;
  }
  
  // Ensure only one experience can be current for the same company
  if (this.current && this.isModified('current')) {
    this.constructor.updateMany(
      { 
        company: this.company, 
        _id: { $ne: this._id },
        current: true 
      },
      { current: false }
    ).exec();
  }
  
  next();
});

// Static methods
experienceSchema.statics.getCurrent = function() {
  return this.find({ current: true, isPublic: true })
    .sort({ startDate: -1 });
};

experienceSchema.statics.getFeatured = function() {
  return this.find({ featured: true, isPublic: true })
    .sort({ order: 1, startDate: -1 })
    .limit(5);
};

experienceSchema.statics.getByCompany = function(company) {
  return this.find({ company, isPublic: true })
    .sort({ startDate: -1 });
};

experienceSchema.statics.getByEmploymentType = function(employmentType) {
  return this.find({ employmentType, isPublic: true })
    .sort({ startDate: -1 });
};

experienceSchema.statics.getPublic = function() {
  return this.find({ isPublic: true })
    .sort({ current: -1, startDate: -1 });
};

experienceSchema.statics.getTotalExperience = async function() {
  const experiences = await this.find({ isPublic: true });
  let totalDays = 0;
  
  experiences.forEach(exp => {
    const start = new Date(exp.startDate);
    const end = exp.current ? new Date() : new Date(exp.endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    totalDays += diffDays;
  });
  
  const years = Math.floor(totalDays / 365.25);
  const months = Math.floor((totalDays % 365.25) / 30.44);
  
  return {
    totalDays,
    years,
    months,
    formatted: `${years} year${years !== 1 ? 's' : ''} ${months} month${months !== 1 ? 's' : ''}`
  };
};

// Instance methods
experienceSchema.methods.toggleFeatured = function() {
  this.featured = !this.featured;
  return this.save();
};

experienceSchema.methods.togglePublic = function() {
  this.isPublic = !this.isPublic;
  return this.save();
};

experienceSchema.methods.markAsCurrent = function() {
  this.current = true;
  this.endDate = undefined;
  return this.save();
};

experienceSchema.methods.markAsEnded = function(endDate) {
  this.current = false;
  this.endDate = endDate || new Date();
  return this.save();
};

experienceSchema.methods.addTechnology = function(technologyData) {
  const existingTech = this.technologies.find(tech => tech.name === technologyData.name);
  if (!existingTech) {
    this.technologies.push(technologyData);
    return this.save();
  }
  return this;
};

experienceSchema.methods.removeTechnology = function(technologyName) {
  this.technologies = this.technologies.filter(tech => tech.name !== technologyName);
  return this.save();
};

experienceSchema.methods.addResponsibility = function(responsibility) {
  this.responsibilities.push(responsibility);
  return this.save();
};

experienceSchema.methods.removeResponsibility = function(index) {
  this.responsibilities.splice(index, 1);
  return this.save();
};

experienceSchema.methods.addAchievement = function(achievement) {
  this.achievements.push(achievement);
  return this.save();
};

experienceSchema.methods.removeAchievement = function(index) {
  this.achievements.splice(index, 1);
  return this.save();
};

experienceSchema.methods.addReference = function(referenceData) {
  this.references.push(referenceData);
  return this.save();
};

experienceSchema.methods.removeReference = function(referenceId) {
  this.references = this.references.filter(ref => ref._id.toString() !== referenceId);
  return this.save();
};

experienceSchema.methods.addProject = function(projectId) {
  if (!this.projects.includes(projectId)) {
    this.projects.push(projectId);
    return this.save();
  }
  return this;
};

experienceSchema.methods.removeProject = function(projectId) {
  this.projects = this.projects.filter(id => id.toString() !== projectId.toString());
  return this.save();
};

// Export model
module.exports = mongoose.model('Experience', experienceSchema);