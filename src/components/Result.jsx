"use client"

import { useQuizEngine } from "../hooks/useQuizEngine"
import ResultCard from "./ResultCard"

function Result() {
  const { quizResults, resetQuiz } = useQuizEngine()

  if (!quizResults) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading results...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <ResultCard />

        <div className="mt-6">
          <button
            onClick={resetQuiz}
            className="w-full bg-gray-700 text-white text-lg py-4 px-8 rounded-lg hover:bg-gray-900 transition-colors"
          >
            Take Quiz Again
          </button>
        </div>
      </div>
    </div>
  )
}

export default Result
