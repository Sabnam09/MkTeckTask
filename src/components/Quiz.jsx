"use client"

import { useQuizEngine } from "../hooks/useQuizEngine"
import QuestionCard from "./QuestionCard"
import Timer from "./Timer"

function Quiz() {
  const { questions, currentQuestion, nextQuestion, prevQuestion, resetQuiz, toggleTheme, isDark } = useQuizEngine()

  if (!questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading quiz...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={resetQuiz}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
          >
            Exit Quiz
          </button>

          <button onClick={toggleTheme} className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-md">
            {isDark ? "☀️" : "🌙"}
          </button>
        </div>

        <Timer />

        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 ml-auto">Progress:</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {currentQuestion + 1} of {questions.length}
            </span>
          </div>
        </div>

        <QuestionCard />

        <div className="flex items-center justify-between mt-6">
          <button
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <button onClick={nextQuestion} className="px-6 py-3 bg-gray-700 hover:bg-gray-900 text-white rounded-lg">
            {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Quiz
