const express = require('express');
const router = express.Router();
const assessController = require('../controllers/assess-controller');

function setRoutes(app) {
  // Make sure the controller function exists and is being imported correctly
  // Each route handler must be a function
  router.get('/route-path', assessController.someFunction);
  
  // Mount the router
  app.use('/api', router);
}

module.exports = setRoutes;