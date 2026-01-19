const express = require('express');
const router = express.Router();

const travelerController = require('../controllers/traveler');

/* Get home page */
router.get('/', travelerController.index);

modelue.export = router;