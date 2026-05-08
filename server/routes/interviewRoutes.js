const express = require('express');
const router = express.Router();
const { startInterview, submitAnswer, getInterviewResults, getInterviews, generateCodingChallenge, submitCode } = require('../controllers/interviewController');
const auth = require('../middleware/auth');

router.post('/start', auth, startInterview);
router.post('/submit', auth, submitAnswer);
router.get('/results/:interviewId', auth, getInterviewResults);
router.get('/history', auth, getInterviews);
router.post('/coding/generate', auth, generateCodingChallenge);
router.post('/coding/submit', auth, submitCode);

module.exports = router;
