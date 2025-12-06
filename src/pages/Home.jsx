import { useEffect} from "react"
import { useQuizEngine } from "../hooks/useQuizEngine"
import { useTheme } from "../context/QuizContext"

const Home = () => {
  const { loadQuestions, startQuiz } = useQuizEngine()
  const { themeState, themeDispatch } = useTheme()

  useEffect(() => {
    loadQuestions()
  }, [loadQuestions])

  const toggleTheme = () => {
    themeDispatch({ type: "TOGGLE_THEME" })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <button
            onClick={toggleTheme}
            className="absolute top-4 right-2 p-2 bg-white dark:bg-gray-800"
          >
            {themeState.isDark ? "☀️" : "🌙"}
          </button>

          <h1 className="text-5xl font-bold text-gray-700 dark:text-white mb-4">Quiz Master</h1>

        </div>

        <button
          onClick={startQuiz}
          className="w-full bg-gray-700 text-white text-lg py-4 px-8 rounded-lg hover:bg-gray-900 cursor-pointer">
          Start Quiz
        </button>
      </div>
    </div>
  )
}

export default Home
