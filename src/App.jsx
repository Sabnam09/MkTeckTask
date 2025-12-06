import { useEffect } from "react"
import { QuizProvider } from "./context/QuizContext"
import { useQuizEngine } from "./hooks/useQuizEngine"
import Home from "./components/Home"
import Quiz from "./components/Quiz"
import Result from "./components/Result"

function QuizApp() {
  const { loadQuestions, isQuizActive, quizResults, isDark } = useQuizEngine()

  useEffect(() => {
    loadQuestions()
  }, [])

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
        {!isQuizActive && !quizResults && <Home />}
        {isQuizActive && <Quiz />}
        {quizResults && <Result />}
      </div>
    </div>
  )
}

function App() {
  return (
    <QuizProvider>
      <QuizApp />
      <h1 class="text-3xl font-bold underline">
        Hello world!
      </h1>
    </QuizProvider>
  )
}

export default App
