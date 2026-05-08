const { GoogleGenerativeAI } = require('@google/generative-ai');
const pool = require('../config/db');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.startInterview = async (req, res) => {
    const { role, difficulty } = req.body;
    const userId = req.user.id;
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        // 1. Generate FIRST question using Gemini
        const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-flash", 
            generationConfig: { responseMimeType: "application/json" }
        });
        
        const prompt = `Generate the FIRST interview question for a ${role} position with ${difficulty} difficulty level. 
        Return ONLY a JSON object. The object MUST have:
        - "question_text": The interview question.
        - "AI_expected_answer": A brief guide for the answer.
        
        Example JSON structure:
        {"question_text": "What is React?", "AI_expected_answer": "A UI library..."}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        let firstQuestion;
        try {
            firstQuestion = JSON.parse(text);
        } catch (e) {
            const jsonMatch = text.match(/\{.*\}/s);
            firstQuestion = JSON.parse(jsonMatch ? jsonMatch[0] : text);
        }

        // 2. Create interview entry
        const [interviewResult] = await connection.query(
            'INSERT INTO interviews (user_id, selected_role, difficulty) VALUES (?, ?, ?)',
            [userId, role, difficulty]
        );
        const interviewId = interviewResult.insertId;

        // 3. Store first question
        const [insertResult] = await connection.query(
            'INSERT INTO questions (interview_id, question_text, AI_expected_answer) VALUES (?, ?, ?)',
            [interviewId, firstQuestion.question_text, firstQuestion.AI_expected_answer]
        );

        await connection.commit();

        res.status(201).json({ 
            interviewId, 
            questions: [{
                question_id: insertResult.insertId,
                question_text: firstQuestion.question_text
            }],
            totalQuestions: 5 // Fixed for now
        });
    } catch (error) {
        await connection.rollback();
        console.error('Interview Start Error:', error);
        res.status(500).json({ message: 'Error starting interview', error: error.message });
    } finally {
        connection.release();
    }
};

exports.submitAnswer = async (req, res) => {
    const { questionId, answer, currentQuestionIndex, totalQuestions } = req.body;

    try {
        // 1. Get the question and expected answer
        const [questions] = await pool.query(
            'SELECT * FROM questions WHERE question_id = ?',
            [questionId]
        );
        if (questions.length === 0) return res.status(404).json({ message: 'Question not found' });
        
        const question = questions[0];

        // 2. Evaluate answer using Gemini
        const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-flash",
            generationConfig: { responseMimeType: "application/json" }
        });
        const prompt = `Question: ${question.question_text}
        Expected Answer Context: ${question.AI_expected_answer}
        User's Answer: ${answer}
        
        Evaluate the user's answer and provide feedback and a score out of 10.
        Also, decide if the NEXT question should be "Harder", "Easier", or "Same" based on this answer.
        Return the response as a JSON object: {"feedback": "...", "score": 8, "nextDifficulty": "Harder"}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        let evaluation;
        try {
            evaluation = JSON.parse(text);
        } catch (e) {
            const jsonMatch = text.match(/\{.*\}/s);
            evaluation = JSON.parse(jsonMatch ? jsonMatch[0] : text);
        }

        // 3. Store answer and feedback
        await pool.query(
            'INSERT INTO answers (question_id, user_answer, AI_feedback, score) VALUES (?, ?, ?, ?)',
            [questionId, answer, evaluation.feedback, evaluation.score]
        );

        // 4. Generate next question adaptively if not the last question
        let nextQuestion = null;
        if (currentQuestionIndex < totalQuestions - 1) {
            const [interview] = await pool.query('SELECT selected_role FROM interviews WHERE interview_id = ?', [question.interview_id]);
            const role = interview[0].selected_role;
            
            const nextPrompt = `The user just answered a ${evaluation.nextDifficulty} level question for a ${role} position.
            Based on the previous feedback "${evaluation.feedback}", generate the NEXT adaptive question.
            Return ONLY a JSON object:
            {
                "question_text": "The next question",
                "AI_expected_answer": "Brief guide"
            }`;
            
            const nextResult = await model.generateContent(nextPrompt);
            const nextText = nextResult.response.text();
            let nextQData;
            try {
                nextQData = JSON.parse(nextText);
            } catch (e) {
                const jsonMatch = nextText.match(/\{.*\}/s);
                nextQData = JSON.parse(jsonMatch ? jsonMatch[0] : nextText);
            }

            const [insertResult] = await pool.query(
                'INSERT INTO questions (interview_id, question_text, AI_expected_answer) VALUES (?, ?, ?)',
                [question.interview_id, nextQData.question_text, nextQData.AI_expected_answer]
            );
            nextQuestion = {
                question_id: insertResult.insertId,
                question_text: nextQData.question_text
            };
        }

        res.json({ 
            feedback: evaluation.feedback, 
            score: evaluation.score, 
            nextQuestion 
        });
    } catch (error) {
        console.error('Submit Answer Error:', error);
        res.status(500).json({ message: 'Error submitting answer', error: error.message });
    }
};

exports.getInterviewResults = async (req, res) => {
    const { interviewId } = req.params;
    try {
        const [results] = await pool.query(
            `SELECT q.question_text, a.user_answer, a.AI_feedback, a.score 
             FROM questions q 
             JOIN answers a ON q.question_id = a.question_id 
             WHERE q.interview_id = ?`,
            [interviewId]
        );

        // 1. Calculate overall metrics
        const totalScore = results.reduce((acc, curr) => acc + curr.score, 0);
        const averageScore = results.length > 0 ? (totalScore / results.length).toFixed(1) : 0;

        // 2. Generate deep performance insights using Gemini
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const insightsPrompt = `Based on these interview results (Question, Answer, Feedback, Score):
        ${JSON.stringify(results)}
        
        Provide a high-level performance summary for the candidate.
        Identify:
        - Key Strengths (e.g., "Strong in DBMS")
        - Critical Weaknesses (e.g., "Weak in System Design")
        - Actionable Improvement Roadmap
        
        Format as a clean markdown-ready response.`;

        const insightsResult = await model.generateContent(insightsPrompt);
        const insightsText = insightsResult.response.text();

        // 3. Update interview score in DB
        await pool.query('UPDATE interviews SET score = ? WHERE interview_id = ?', [averageScore, interviewId]);

        res.json({ 
            questions: results, 
            overallScore: averageScore,
            performanceInsights: insightsText 
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching results', error: error.message });
    }
};

exports.getInterviews = async (req, res) => {
    const userId = req.user.id;
    try {
        const [interviews] = await pool.query(
            'SELECT * FROM interviews WHERE user_id = ? ORDER BY created_at DESC',
            [userId]
        );
        res.json(interviews);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching interviews', error: error.message });
    }
};

exports.generateCodingChallenge = async (req, res) => {
    const { role, difficulty } = req.body;
    try {
        const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-flash",
            generationConfig: { responseMimeType: "application/json" }
        });

        const prompt = `Generate a unique coding interview challenge for a ${role} role at ${difficulty} level.
        Return ONLY a JSON object with:
        {
            "title": "Problem Title",
            "description": "Detailed markdown description of the problem",
            "examples": [{"input": "example input", "output": "expected output"}],
            "starterCode": "The function signature to start with"
        }`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        
        let challenge;
        try {
            challenge = JSON.parse(text);
        } catch (e) {
            const jsonMatch = text.match(/\{.*\}/s);
            challenge = JSON.parse(jsonMatch ? jsonMatch[0] : text);
        }
        res.json(challenge);
    } catch (error) {
        console.error('Coding Gen Error:', error);
        res.status(500).json({ message: 'Error generating challenge', error: error.message });
    }
};

exports.submitCode = async (req, res) => {
    const { code, language, problemTitle } = req.body;
    try {
        const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-flash",
            generationConfig: { responseMimeType: "application/json" }
        });

        const prompt = `Review this coding solution for the problem "${problemTitle}".
        Language: ${language}
        Code: ${code}
        
        Provide a technical review and a score out of 10.
        Return as JSON: {"review": "...", "score": 8, "timeComplexity": "O(n)", "spaceComplexity": "O(1)"}`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        res.json(JSON.parse(text));
    } catch (error) {
        res.status(500).json({ message: 'Error reviewing code', error: error.message });
    }
};
