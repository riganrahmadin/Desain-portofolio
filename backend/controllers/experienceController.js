const Experience = require('../models/Experience');

// @desc    Get all experiences
// @route   GET /api/experiences
// @access  Public
const getExperiences = async (req, res) => {
  try {
    const {
      company,
      employmentType,
      current,
      featured,
      search,
      sort = '-startDate',
      page = 1,
      limit = 10
    } = req.query;

    // Build query
    let query = { isPublic: true };

    if (company) {
      query.company = { $regex: company, $options: 'i' };
    }

    if (employmentType) {
      query.employmentType = employmentType;
    }

    if (current !== undefined) {
      query.current = current === 'true';
    }

    if (featured !== undefined) {
      query.featured = featured === 'true';
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'technologies.name': { $regex: search, $options: 'i' } }
      ];
    }

    // Execute query with pagination
    const experiences = await Experience.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('skills', 'name category level')
      .populate('projects', 'title slug thumbnail')
      .exec();

    // Get total count for pagination
    const total = await Experience.countDocuments(query);

    res.json({
      success: true,
      count: experiences.length,
      total,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      },
      data: experiences
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get single experience
// @route   GET /api/experiences/:id
// @access  Public
const getExperience = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id)
      .populate('skills', 'name category level proficiency')
      .populate('projects', 'title slug thumbnail description')
      .exec();

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    // Check if experience is public or user is admin
    if (!experience.isPublic && !req.user?.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Create new experience
// @route   POST /api/experiences
// @access  Private/Admin
const createExperience = async (req, res) => {
  try {
    const experience = await Experience.create(req.body);

    res.status(201).json({
      success: true,
      data: experience
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Update experience
// @route   PUT /api/experiences/:id
// @access  Private/Admin
const updateExperience = async (req, res) => {
  try {
    const experience = await Experience.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: messages
      });
    }
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Delete experience
// @route   DELETE /api/experiences/:id
// @access  Private/Admin
const deleteExperience = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    await experience.deleteOne();

    res.json({
      success: true,
      message: 'Experience deleted successfully'
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get current experiences
// @route   GET /api/experiences/current
// @access  Public
const getCurrentExperiences = async (req, res) => {
  try {
    const experiences = await Experience.getCurrent();

    res.json({
      success: true,
      count: experiences.length,
      data: experiences
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get featured experiences
// @route   GET /api/experiences/featured
// @access  Public
const getFeaturedExperiences = async (req, res) => {
  try {
    const experiences = await Experience.getFeatured();

    res.json({
      success: true,
      count: experiences.length,
      data: experiences
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get experiences by company
// @route   GET /api/experiences/company/:company
// @access  Public
const getExperiencesByCompany = async (req, res) => {
  try {
    const experiences = await Experience.getByCompany(req.params.company);

    res.json({
      success: true,
      count: experiences.length,
      data: experiences
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get experiences by employment type
// @route   GET /api/experiences/type/:employmentType
// @access  Public
const getExperiencesByType = async (req, res) => {
  try {
    const experiences = await Experience.getByEmploymentType(req.params.employmentType);

    res.json({
      success: true,
      count: experiences.length,
      data: experiences
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get total experience summary
// @route   GET /api/experiences/total
// @access  Public
const getTotalExperience = async (req, res) => {
  try {
    const totalExperience = await Experience.getTotalExperience();

    res.json({
      success: true,
      data: totalExperience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Toggle experience featured status
// @route   PATCH /api/experiences/:id/featured
// @access  Private/Admin
const toggleFeatured = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    await experience.toggleFeatured();

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Toggle experience public status
// @route   PATCH /api/experiences/:id/public
// @access  Private/Admin
const togglePublic = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    await experience.togglePublic();

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Mark experience as current
// @route   PATCH /api/experiences/:id/current
// @access  Private/Admin
const markAsCurrent = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    await experience.markAsCurrent();

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Mark experience as ended
// @route   PATCH /api/experiences/:id/end
// @access  Private/Admin
const markAsEnded = async (req, res) => {
  try {
    const { endDate } = req.body;
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    await experience.markAsEnded(endDate);

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Add technology to experience
// @route   POST /api/experiences/:id/technologies
// @access  Private/Admin
const addTechnology = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    await experience.addTechnology(req.body);

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Remove technology from experience
// @route   DELETE /api/experiences/:id/technologies/:techName
// @access  Private/Admin
const removeTechnology = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    await experience.removeTechnology(req.params.techName);

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Add responsibility to experience
// @route   POST /api/experiences/:id/responsibilities
// @access  Private/Admin
const addResponsibility = async (req, res) => {
  try {
    const { responsibility } = req.body;

    if (!responsibility) {
      return res.status(400).json({
        success: false,
        message: 'Responsibility is required'
      });
    }

    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    await experience.addResponsibility(responsibility);

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Remove responsibility from experience
// @route   DELETE /api/experiences/:id/responsibilities/:index
// @access  Private/Admin
const removeResponsibility = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    await experience.removeResponsibility(parseInt(req.params.index));

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Add achievement to experience
// @route   POST /api/experiences/:id/achievements
// @access  Private/Admin
const addAchievement = async (req, res) => {
  try {
    const { achievement } = req.body;

    if (!achievement) {
      return res.status(400).json({
        success: false,
        message: 'Achievement is required'
      });
    }

    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    await experience.addAchievement(achievement);

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Remove achievement from experience
// @route   DELETE /api/experiences/:id/achievements/:index
// @access  Private/Admin
const removeAchievement = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    await experience.removeAchievement(parseInt(req.params.index));

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

module.exports = {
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
};