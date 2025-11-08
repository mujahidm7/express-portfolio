var express = require('express');
var router = express.Router();

// HOME
router.get('/', function(req, res, next) {
  res.render('home', { title: 'Mujahid | Portfolio', page: 'home' });
});

// ABOUT
router.get('/about', function(req, res, next) {
  res.render('about', { title: 'About Me | Mujahid', page: 'about' });
});

// PROJECTS
router.get('/projects', function(req, res, next) {
  res.render('projects', { title: 'Projects | Mujahid', page: 'projects' });
});

// CONTACT
router.get('/contact', function(req, res, next) {
  res.render('contact', { title: 'Contact Me | Mujahid', page: 'contact' });
});

module.exports = router;
