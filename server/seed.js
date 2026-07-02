require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';

const sampleProjects = [
  {
    title: 'Task Manager App',
    description:
      'A full-stack task management application with user authentication, drag-and-drop boards, and real-time updates.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    title: 'E-Commerce Store',
    description:
      'An online store with product catalog, shopping cart, payment integration, and admin dashboard.',
    techStack: ['React', 'Express', 'Stripe', 'PostgreSQL'],
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    title: 'Weather Dashboard',
    description:
      'A responsive weather app that displays current conditions and forecasts using a third-party weather API.',
    techStack: ['JavaScript', 'HTML', 'CSS', 'OpenWeather API'],
    imageUrl: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: false,
  },
  {
    title: 'Blog Platform',
    description:
      'A content management system for writing, editing, and publishing blog posts with markdown support.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Markdown'],
    imageUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop',
    githubUrl: 'https://github.com',
    liveUrl: '',
    featured: false,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    await Project.deleteMany({});
    await Project.insertMany(sampleProjects);
    console.log('Database seeded with sample projects');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
}

seed();
