const express = require('express');
const router = express.Router();
const analyticsService = require('../services/analytics.service');

// Get dashboard embed URL
router.post('/dashboard', async (req, res) => {
  try {
    const { awsAccountId, dashboardId, userId } = req.body;
    const embedUrl = await analyticsService.generateDashboardEmbedUrl(
      awsAccountId,
      dashboardId,
      userId
    );
    res.json(embedUrl);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get customer metrics
router.get('/metrics', async (req, res) => {
  try {
    const metrics = await analyticsService.getCustomerMetrics();
    res.json(metrics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;