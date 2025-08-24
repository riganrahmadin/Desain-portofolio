const express = require('express');
const {
  getSkills,
  getSkill,
  createSkill,
  updateSkill,
  deleteSkill,
  getFeaturedSkills,
  getSkillsByCategory,
  getSkillsByLevel,
  toggleFeatured,
  toggleActive,
  updateProficiency,
  addTechnology,
  removeTechnology,
  addCertification,
  removeCertification,
  addProject,
  removeProject,
  getSkillStats
} = require('../controllers/skillController');
const { protect, authorize } = require('../middleware/auth');
const advancedResults = require('../middleware/advancedResults');
const Skill = require('../models/Skill');

const router = express.Router();

// Public routes
router.get('/', advancedResults(Skill), getSkills);

router.get('/featured', getFeaturedSkills);
router.get('/category/:category', getSkillsByCategory);
router.get('/level/:level', getSkillsByLevel);
router.get('/stats', getSkillStats);
router.get('/:id', getSkill);

// Protected routes (Admin only)
router.use(protect);
router.use(authorize('admin'));

router.post('/', createSkill);
router.put('/:id', updateSkill);
router.delete('/:id', deleteSkill);

// Status toggle routes
router.patch('/:id/featured', toggleFeatured);
router.patch('/:id/active', toggleActive);
router.patch('/:id/proficiency', updateProficiency);

// Technology management routes
router.post('/:id/technologies', addTechnology);
router.delete('/:id/technologies/:techName', removeTechnology);

// Certification management routes
router.post('/:id/certifications', addCertification);
router.delete('/:id/certifications/:certId', removeCertification);

// Project management routes
router.post('/:id/projects', addProject);
router.delete('/:id/projects/:projectId', removeProject);

module.exports = router;