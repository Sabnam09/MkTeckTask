"use client"

import { useQuizEngine } from "../hooks/useQuizEngine"

function Home() {
  const { startQuiz, toggleTheme, isDark } = useQuizEngine()

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <button
            onClick={toggleTheme}
            className="absolute top-4 right-4 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md"
          >
            {isDark ? "☀️" : "🌙"}
          </button>

          <h1 className="text-5xl font-bold text-gray-700 dark:text-white mb-4">Quiz Master</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">Test your knowledge with our interactive quiz</p>
        </div>

        <button
          onClick={startQuiz}
          className="w-full bg-gray-700 text-white text-lg py-4 px-8 rounded-lg hover:bg-gray-900 transition-colors"
        >
          Start Quiz
        </button>
      </div>
    </div>
  )
}

export default Home
