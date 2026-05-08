# MockAI - Master Technical Interviews with AI

MockAI is a comprehensive platform designed to help developers sharpen their technical and behavioral interview skills. Using advanced AI, it provides a realistic, immersive, and stress-free environment for interview practice.

## 🌟 Highlights

- **Interactive AI Interviewer**: An animated AI avatar that greets you, speaks questions, and reacts to your responses.
- **Dynamic State Feedback**: The avatar visually transitions between **Speaking**, **Thinking**, and **Idle** states for a more lifelike experience.
- **Voice-First Design**: Fully integrated Speech-to-Text and Text-to-Speech capabilities for natural conversations.

## 🚀 Key Features

- **Interactive AI Interviewer Avatar**: Experience a lifelike interview with an animated AI avatar that speaks questions and reacts in real-time. Integrated across the Landing Page, Dashboard, and Interview sessions.
- **AI-Powered Question Generation**: Tailored questions based on your selected role and difficulty level, powered by Google Gemini AI.
- **Voice & Text Input**: Answer questions naturally using your voice (Speech-to-Text) or type your responses.
- **Instant AI Feedback**: Receive detailed analysis and scoring on your performance, clarity, and technical accuracy immediately after each response.
- **Personalized Analytics**: Track your progress over time with performance charts, average scores, and historical interview data.
- **Behavioral & Technical Rounds**: Practice everything from soft skills to deep technical concepts with specialized interview flows.

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React](https://reactjs.org/) (Vite)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/) & [Chart.js](https://www.chartjs.org/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MySQL](https://www.mysql.com/)
- **AI Integration**: [Google Gemini AI](https://ai.google.dev/)
- **Authentication**: JWT & Bcrypt

## 🏁 Getting Started

### Prerequisites
- Node.js (v18+)
- MySQL Database

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/mock_interview_ai.git
   cd mock_interview_ai
   ```

2. **Setup the Backend**:
   ```bash
   cd server
   npm install
   ```
   - Create a `.env` file in the `server` directory and add your configuration:
     ```env
     PORT=5000
     DB_HOST=your_host
     DB_USER=your_user
     DB_PASSWORD=your_password
     DB_NAME=mock_interview_db
     JWT_SECRET=your_jwt_secret
     GEMINI_API_KEY=your_gemini_api_key
     ```
   - Initialize the database:
     ```bash
     npm run init-db
     ```
   - Start the server:
     ```bash
     npm run dev
     ```

3. **Setup the Frontend**:
   ```bash
   cd ../client
   npm install
   ```
   - Start the development server:
     ```bash
     npm run dev
     ```

## 📂 Project Structure

- `/client`: React frontend application.
- `/server`: Node.js/Express backend API.
- `/db.sql`: Database schema definition.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.
