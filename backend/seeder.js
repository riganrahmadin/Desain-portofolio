const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Load models
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Experience = require('./models/Experience');
const Contact = require('./models/Contact');

// Connect to DB
mongoose.connect(process.env.MONGO_URI);

// Read JSON files
const projects = JSON.parse(
  fs.readFileSync(`${__dirname}/_data/projects.json`, 'utf-8')
);

const skills = JSON.parse(
  fs.readFileSync(`${__dirname}/_data/skills.json`, 'utf-8')
);

const experiences = JSON.parse(
  fs.readFileSync(`${__dirname}/_data/experiences.json`, 'utf-8')
);

// Import into DB
const importData = async () => {
  try {
    await Project.create(projects);
    await Skill.create(skills);
    await Experience.create(experiences);

    console.log('✅ Data Imported...');
    process.exit();
  } catch (err) {
    console.error(err);
  }
};

// Delete data
const deleteData = async () => {
  try {
    await Project.deleteMany();
    await Skill.deleteMany();
    await Experience.deleteMany();
    await Contact.deleteMany();

    console.log('❌ Data Destroyed...');
    process.exit();
  } catch (err) {
    console.error(err);
  }
};

if (process.argv[2] === '-i') {
  importData();
} else if (process.argv[2] === '-d') {
  deleteData();
} else {
  console.log('⚠️ Please specify -i to import or -d to delete data');
  process.exit();
}