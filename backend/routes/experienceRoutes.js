const express = require('express');
const {
  getExperiences,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
  getCurrentExperiences,
  getFeaturedExperiences,
  getExperiencesByCompany,
  getExperiencesByType,
  getTotalExperience,
  toggleFeatured,
  togglePublic,
  markAsCurrent,
  markAsEnded,
  addTechnology,
  removeTechnology,
  addResponsibility,
  removeResponsibility,
  addAchievement,
  removeAchievement
} = require('../controllers/experienceController');
const { protect, authorize } = require('../middleware/auth');
const advancedResults = require('../middleware/advancedResults');
const Experience = require('../models/Experience');

const router = express.Router();

// Public routes
router.get('/', advancedResults(Experience, [
  {
    path: 'skills',
    select: 'name category level'
  },
  {
    path: 'projects',
    select: 'title slug thumbnail'
  }
]), getExperiences);

router.get('/current', getCurrentExperiences);
router.get('/featured', getFeaturedExperiences);
router.get('/total', getTotalExperience);
router.get('/company/:company', getExperiencesByCompany);
router.get('/type/:employmentType', getExperiencesByType);
router.get('/:id', getExperience);

// Protected routes (Admin only)
router.use(protect);
router.use(authorize('admin'));

router.post('/', createExperience);
router.put('/:id', updateExperience);
router.delete('/:id', deleteExperience);

// Status toggle routes
router.patch('/:id/featured', toggleFeatured);
router.patch('/:id/public', togglePublic);
router.patch('/:id/current', markAsCurrent);
router.patch('/:id/end', markAsEnded);

// Technology management routes
router.post('/:id/technologies', addTechnology);
router.delete('/:id/technologies/:techName', removeTechnology);

// Responsibility management routes
router.post('/:id/responsibilities', addResponsibility);
router.delete('/:id/responsibilities/:index', removeResponsibility);

// Achievement management routes
router.post('/:id/achievements', addAchievement);
router.delete('/:id/achievements/:index', removeAchievement);

module.exports = router;