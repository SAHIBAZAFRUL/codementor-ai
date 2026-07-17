const express = require('express');
const router = express.Router();
const { runPipeline } = require('../agents/orchestrator');

router.post('/', async (req, res) => {
  const { message } = req.body;
  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    const result = await runPipeline(message);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Agent pipeline failed', details: err.message });
  }
});

module.exports = router;