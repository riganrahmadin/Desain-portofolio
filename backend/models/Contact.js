const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    validate: {
      validator: function(v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: 'Please provide a valid email address'
    }
  },
  phone: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        return !v || /^[\+]?[1-9][\d]{0,15}$/.test(v.replace(/[\s\-\(\)]/g, ''));
      },
      message: 'Please provide a valid phone number'
    }
  },
  company: {
    type: String,
    trim: true,
    maxlength: [100, 'Company name cannot exceed 100 characters']
  },
  position: {
    type: String,
    trim: true,
    maxlength: [100, 'Position cannot exceed 100 characters']
  },
  website: {
    type: String,
    trim: true,
    validate: {
      validator: function(v) {
        return !v || /^https?:\/\/.+/.test(v);
      },
      message: 'Website must be a valid URL'
    }
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true,
    maxlength: [200, 'Subject cannot exceed 200 characters']
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
    maxlength: [2000, 'Message cannot exceed 2000 characters']
  },
  category: {
    type: String,
    enum: ['General Inquiry', 'Job Opportunity', 'Collaboration', 'Freelance Project', 'Technical Question', 'Other'],
    default: 'General Inquiry'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['New', 'Read', 'In Progress', 'Replied', 'Resolved', 'Archived'],
    default: 'New'
  },
  source: {
    type: String,
    enum: ['Portfolio Website', 'LinkedIn', 'Email', 'Referral', 'Other'],
    default: 'Portfolio Website'
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  attachments: [{
    filename: {
      type: String,
      required: true
    },
    originalName: {
      type: String,
      required: true
    },
    mimetype: {
      type: String,
      required: true
    },
    size: {
      type: Number,
      required: true,
      max: [10485760, 'File size cannot exceed 10MB'] // 10MB limit
    },
    path: {
      type: String,
      required: true
    },
    uploadDate: {
      type: Date,
      default: Date.now
    }
  }],
  ipAddress: {
    type: String,
    trim: true
  },
  userAgent: {
    type: String,
    trim: true
  },
  location: {
    country: String,
    region: String,
    city: String,
    timezone: String
  },
  referrer: {
    type: String,
    trim: true
  },
  isSpam: {
    type: Boolean,
    default: false
  },
  spamScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  isRead: {
    type: Boolean,
    default: false
  },
  readAt: {
    type: Date
  },
  repliedAt: {
    type: Date
  },
  replyMessage: {
    type: String,
    trim: true,
    maxlength: [2000, 'Reply message cannot exceed 2000 characters']
  },
  followUpDate: {
    type: Date
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [1000, 'Notes cannot exceed 1000 characters']
  },
  archived: {
    type: Boolean,
    default: false
  },
  archivedAt: {
    type: Date
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for response time
contactSchema.virtual('responseTime').get(function() {
  if (!this.repliedAt) return null;
  
  const diffTime = Math.abs(this.repliedAt - this.createdAt);
  const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
  
  if (diffHours < 24) {
    return `${diffHours} hour${diffHours > 1 ? 's' : ''}`;
  } else {
    const diffDays = Math.ceil(diffHours / 24);
    return `${diffDays} day${diffDays > 1 ? 's' : ''}`;
  }
});

// Virtual for time since received
contactSchema.virtual('timeSince').get(function() {
  const now = new Date();
  const diffTime = Math.abs(now - this.createdAt);
  const diffMinutes = Math.floor(diffTime / (1000 * 60));
  const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffMinutes < 60) {
    return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  } else {
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  }
});

// Virtual for full name with company
contactSchema.virtual('fullIdentity').get(function() {
  let identity = this.name;
  if (this.position && this.company) {
    identity += ` (${this.position} at ${this.company})`;
  } else if (this.company) {
    identity += ` (${this.company})`;
  } else if (this.position) {
    identity += ` (${this.position})`;
  }
  return identity;
});

// Virtual for attachment count
contactSchema.virtual('attachmentCount').get(function() {
  return this.attachments ? this.attachments.length : 0;
});

// Virtual for total attachment size
contactSchema.virtual('totalAttachmentSize').get(function() {
  if (!this.attachments || this.attachments.length === 0) return 0;
  return this.attachments.reduce((total, attachment) => total + attachment.size, 0);
});

// Index for better query performance
contactSchema.index({ email: 1 });
contactSchema.index({ status: 1, createdAt: -1 });
contactSchema.index({ category: 1, createdAt: -1 });
contactSchema.index({ priority: 1, status: 1, createdAt: -1 });
contactSchema.index({ isSpam: 1, createdAt: -1 });
contactSchema.index({ isRead: 1, createdAt: -1 });
contactSchema.index({ archived: 1, createdAt: -1 });
contactSchema.index({ name: 'text', subject: 'text', message: 'text' });

// Pre-save middleware
contactSchema.pre('save', function(next) {
  // Set readAt when isRead changes to true
  if (this.isModified('isRead') && this.isRead && !this.readAt) {
    this.readAt = new Date();
  }
  
  // Set repliedAt when status changes to 'Replied'
  if (this.isModified('status') && this.status === 'Replied' && !this.repliedAt) {
    this.repliedAt = new Date();
  }
  
  // Set archivedAt when archived changes to true
  if (this.isModified('archived') && this.archived && !this.archivedAt) {
    this.archivedAt = new Date();
  }
  
  // Auto-detect spam based on simple rules
  if (this.isNew) {
    let spamScore = 0;
    
    // Check for spam keywords
    const spamKeywords = ['viagra', 'casino', 'lottery', 'winner', 'congratulations', 'urgent', 'act now'];
    const messageText = (this.subject + ' ' + this.message).toLowerCase();
    spamKeywords.forEach(keyword => {
      if (messageText.includes(keyword)) spamScore += 20;
    });
    
    // Check for excessive caps
    const capsRatio = (this.message.match(/[A-Z]/g) || []).length / this.message.length;
    if (capsRatio > 0.5) spamScore += 15;
    
    // Check for excessive exclamation marks
    const exclamationCount = (this.message.match(/!/g) || []).length;
    if (exclamationCount > 3) spamScore += 10;
    
    // Check for suspicious email patterns
    if (this.email.includes('noreply') || this.email.includes('donotreply')) {
      spamScore += 25;
    }
    
    this.spamScore = Math.min(spamScore, 100);
    this.isSpam = spamScore >= 50;
  }
  
  next();
});

// Static methods
contactSchema.statics.getUnread = function() {
  return this.find({ isRead: false, isSpam: false, archived: false })
    .sort({ priority: -1, createdAt: -1 });
};

contactSchema.statics.getByStatus = function(status) {
  return this.find({ status, isSpam: false, archived: false })
    .sort({ createdAt: -1 });
};

contactSchema.statics.getByCategory = function(category) {
  return this.find({ category, isSpam: false, archived: false })
    .sort({ createdAt: -1 });
};

contactSchema.statics.getByPriority = function(priority) {
  return this.find({ priority, isSpam: false, archived: false })
    .sort({ createdAt: -1 });
};

contactSchema.statics.getSpam = function() {
  return this.find({ isSpam: true })
    .sort({ createdAt: -1 });
};

contactSchema.statics.getArchived = function() {
  return this.find({ archived: true })
    .sort({ archivedAt: -1 });
};

contactSchema.statics.getStats = async function() {
  const stats = await this.aggregate([
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        unread: { $sum: { $cond: [{ $eq: ['$isRead', false] }, 1, 0] } },
        spam: { $sum: { $cond: [{ $eq: ['$isSpam', true] }, 1, 0] } },
        archived: { $sum: { $cond: [{ $eq: ['$archived', true] }, 1, 0] } },
        avgResponseTime: { $avg: { $subtract: ['$repliedAt', '$createdAt'] } }
      }
    }
  ]);
  
  const categoryStats = await this.aggregate([
    { $match: { isSpam: false, archived: false } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  
  const statusStats = await this.aggregate([
    { $match: { isSpam: false, archived: false } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  
  return {
    overview: stats[0] || { total: 0, unread: 0, spam: 0, archived: 0, avgResponseTime: 0 },
    byCategory: categoryStats,
    byStatus: statusStats
  };
};

// Instance methods
contactSchema.methods.markAsRead = function() {
  this.isRead = true;
  this.readAt = new Date();
  return this.save();
};

contactSchema.methods.markAsUnread = function() {
  this.isRead = false;
  this.readAt = undefined;
  return this.save();
};

contactSchema.methods.reply = function(replyMessage) {
  this.status = 'Replied';
  this.replyMessage = replyMessage;
  this.repliedAt = new Date();
  this.isRead = true;
  if (!this.readAt) this.readAt = new Date();
  return this.save();
};

contactSchema.methods.markAsSpam = function() {
  this.isSpam = true;
  this.spamScore = 100;
  return this.save();
};

contactSchema.methods.markAsNotSpam = function() {
  this.isSpam = false;
  this.spamScore = 0;
  return this.save();
};

contactSchema.methods.archive = function() {
  this.archived = true;
  this.archivedAt = new Date();
  return this.save();
};

contactSchema.methods.unarchive = function() {
  this.archived = false;
  this.archivedAt = undefined;
  return this.save();
};

contactSchema.methods.updateStatus = function(newStatus) {
  this.status = newStatus;
  if (newStatus === 'Replied' && !this.repliedAt) {
    this.repliedAt = new Date();
  }
  return this.save();
};

contactSchema.methods.addNote = function(note) {
  this.notes = note;
  return this.save();
};

contactSchema.methods.setFollowUp = function(date) {
  this.followUpDate = date;
  return this.save();
};

contactSchema.methods.addTag = function(tag) {
  if (!this.tags.includes(tag.toLowerCase())) {
    this.tags.push(tag.toLowerCase());
    return this.save();
  }
  return this;
};

contactSchema.methods.removeTag = function(tag) {
  this.tags = this.tags.filter(t => t !== tag.toLowerCase());
  return this.save();
};

contactSchema.methods.addAttachment = function(attachmentData) {
  this.attachments.push(attachmentData);
  return this.save();
};

contactSchema.methods.removeAttachment = function(attachmentId) {
  this.attachments = this.attachments.filter(att => att._id.toString() !== attachmentId);
  return this.save();
};

// Export model
module.exports = mongoose.model('Contact', contactSchema);