"use client"

import { useState, useEffect } from "react"
import { useQuizEngine } from "../hooks/useQuizEngine"
import { useTheme } from "../context/QuizContext"
import ResultCard from "../components/ResultCard"

const Result = () => {
  const { score, questions, answers, resetQuiz } = useQuizEngine()
  const { themeState, themeDispatch } = useTheme()
  const [currentResult, setCurrentResult] = useState(null)
  const [history, setHistory] = useState([])
  const [showHistory, setShowHistory] = useState(false)

  useEffect(() => {
    // Get the latest result from localStorage
    const savedHistory = JSON.parse(localStorage.getItem("quizHistory") || "[]")
    if (savedHistory.length > 0) {
      setCurrentResult(savedHistory[0])
      setHistory(savedHistory)
    }
  }, [])

  const toggleTheme = () => {
    themeDispatch({ type: "TOGGLE_THEME" })
  }

  const clearHistory = () => {
    localStorage.removeItem("quizHistory")
    setHistory([])
    setShowHistory(false)
  }

  if (!currentResult) {
    return (
      <div className="min-h-screen  dark:to-gray-800 flex items-center justify-center p-4">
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
        <div className="flex items-center justify-between mb-6">

          {/* <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-shadow"
          >
            {themeState.isDark ? "☀️" : "🌙"}
          </button> */}
        </div>

        <ResultCard result={currentResult} />

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <button
            onClick={resetQuiz}
            className="w-full bg-gray-700 text-white text-lg py-4 px-8 rounded-lg hover:bg-gray-900 cursor-pointer "
          >
            Take Quiz Again
          </button>
          {/* <button
            onClick={() => setShowHistory(!showHistory)}
            className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-semibold py-3 px-6 rounded-lg transition-colors"
          >
           {showHistory ? "Hide" : "Show"} History
          </button> */}
        </div>

        {/* {showHistory && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Quiz History</h3>
              {history.length > 0 && (
                <button onClick={clearHistory} className="text-red-500 hover:text-red-700 text-sm font-medium">
                  Clear History
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">No quiz history available</p>
            ) : (
              <div className="space-y-4">
                {history.map((result, index) => (
                  <div key={index}>
                    {index === 0 && (
                      <div className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">Latest Result</div>
                    )}
                    <ResultCard result={result} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )} */}

        {/* Statistics */}
        {/* {history.length > 1 && (
          <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">📈 Your Statistics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{history.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Quizzes Taken</div>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {Math.round(history.reduce((acc, result) => acc + result.percentage, 0) / history.length)}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Average Score</div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {Math.max(...history.map((result) => result.percentage))}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Best Score</div>
              </div>
            </div>
          </div>
        )} */}
      </div>
    </div>
  )
}

export default Result
