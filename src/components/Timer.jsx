import { useQuizEngine } from "../hooks/useQuizEngine"

function Timer() {
  const { timeLeft } = useQuizEngine()

  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-gray-700 dark:text-gray-300">Time Left:</span>
        <span className={`font-bold ${timeLeft <= 5 ? "text-red-500" : "text-gray-700 dark:text-gray-300"}`}>
          {timeLeft}s
        </span>
      </div>
    </div>
  )
}

export default Timer
