const express = require('express');
const {
  getProjects,
  getProject,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
  uploadProjectImages,
  deleteProjectImage,
  getFeaturedProjects,
  getProjectsByCategory,
  toggleFeatured,
  togglePublic,
  upload
} = require('../controllers/projectController');
const { protect, authorize } = require('../middleware/auth');
const advancedResults = require('../middleware/advancedResults');
const Project = require('../models/Project');

const router = express.Router();

// Public routes
router.get('/', advancedResults(Project), getProjects);

router.get('/featured', getFeaturedProjects);
router.get('/category/:category', getProjectsByCategory);
router.get('/slug/:slug', getProjectBySlug);
router.get('/:id', getProject);

// Protected routes (Admin only)
router.use(protect);
router.use(authorize('admin'));

router.post('/', createProject);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

// Image upload routes
router.post('/:id/images', upload.array('images', 10), uploadProjectImages);
router.delete('/:id/images/:imageId', deleteProjectImage);

// Status toggle routes
router.patch('/:id/featured', toggleFeatured);
router.patch('/:id/public', togglePublic);

module.exports = router;