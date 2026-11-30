const express = require('express');
const { HealthController } = require('../controllers');

const router = express.Router();

router.get('/health', HealthController.check);

module.exports = router;
