import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useQuizEngine } from "../hooks/useQuizEngine"
import { useTheme } from "../context/QuizContext"
import QuestionCard from "../components/QuestionCard"
import Timer from "../components/Timer"

const Quiz = () => {
  const navigate = useNavigate()
  const { questions, currentQuestion, answers, isActive, nextQuestion, previousQuestion } = useQuizEngine()
  const { themeState, themeDispatch } = useTheme()

  useEffect(() => {
    if (!isActive && questions.length > 0) {
      navigate("/")
    }
  }, [isActive, questions.length, navigate])

  const toggleTheme = () => {
    themeDispatch({ type: "TOGGLE_THEME" })
  }

  // const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0
  // const hasAnswer = answers[currentQuestion] && answers[currentQuestion].length > 0

  if (!questions.length || !isActive) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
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
            onClick={() => navigate("/")}
             className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700
             dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
            // className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 
            // rounded-lg hover:bg-gray-100"
          >
            Exit Quiz
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white dark:bg-gray-800"
          >
            {themeState.isDark ? "☀️" : "🌙"}
          </button>
        </div>

        <Timer />

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 ml-auto">
              Progress :
            </span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {currentQuestion + 1} of {questions.length}
            </span>
          </div>
        </div>

        <QuestionCard />

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={previousQuestion}
            disabled={currentQuestion === 0}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700
             dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 
             disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <button
            onClick={nextQuestion}
            className="px-6 py-3 bg-gray-700 hover:bg-gray-900 cursor-pointer text-white rounded-lg"
          >
            {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Quiz
