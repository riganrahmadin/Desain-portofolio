const express = require('express');
const {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
  getUnreadContacts,
  getContactsByStatus,
  getContactsByCategory,
  getContactsByPriority,
  getSpamContacts,
  getArchivedContacts,
  getContactStats,
  markAsRead,
  markAsUnread,
  replyToContact,
  markAsSpam,
  markAsNotSpam,
  archiveContact,
  unarchiveContact,
  updateStatus,
  upload
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');
const advancedResults = require('../middleware/advancedResults');
const Contact = require('../models/Contact');
const rateLimit = require('express-rate-limit');

const router = express.Router();

// Rate limiting for contact form submissions
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 3, // limit each IP to 3 requests per windowMs
  message: {
    success: false,
    message: 'Too many contact submissions, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Public routes
router.post('/', contactLimiter, upload.array('attachments', 5), createContact);

// Protected routes (Admin only)
router.use(protect);
router.use(authorize('admin'));

router.get('/', advancedResults(Contact), getContacts);
router.get('/unread', getUnreadContacts);
router.get('/spam', getSpamContacts);
router.get('/archived', getArchivedContacts);
router.get('/stats', getContactStats);
router.get('/status/:status', getContactsByStatus);
router.get('/category/:category', getContactsByCategory);
router.get('/priority/:priority', getContactsByPriority);
router.get('/:id', getContact);

router.put('/:id', updateContact);
router.delete('/:id', deleteContact);

// Status management routes
router.patch('/:id/read', markAsRead);
router.patch('/:id/unread', markAsUnread);
router.patch('/:id/spam', markAsSpam);
router.patch('/:id/not-spam', markAsNotSpam);
router.patch('/:id/archive', archiveContact);
router.patch('/:id/unarchive', unarchiveContact);
router.patch('/:id/status', updateStatus);

// Reply route
router.post('/:id/reply', replyToContact);

module.exports = router;