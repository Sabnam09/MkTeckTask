import { useQuizEngine } from "../hooks/useQuizEngine"

function ResultCard() {
  const { quizResults } = useQuizEngine()

  const getScoreMessage = (percentage) => {
    if (percentage >= 90) return "Excellent! 🎉"
    if (percentage >= 80) return "Great job! 👏"
    if (percentage >= 70) return "Good work! 👍"
    if (percentage >= 60) return "Not bad! 🙂"
    return "Keep practicing! 📚"
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Quiz Results</h1>

        <div className="text-6xl font-bold text-blue-600 dark:text-blue-400 mb-2">{quizResults.percentage}%</div>

        <div className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
          {getScoreMessage(quizResults.percentage)}
        </div>

        <div className="text-gray-600 dark:text-gray-400">
          You scored {quizResults.score} out of {quizResults.total} questions correctly
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Detailed Results:</h3>

        {quizResults.results.map((item, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border-l-4 ${
              item.isCorrect
                ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                : "border-red-500 bg-red-50 dark:bg-red-900/20"
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-medium text-gray-900 dark:text-white">Question {index + 1}</h4>
              <span
                className={`text-sm font-medium ${
                  item.isCorrect ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                }`}
              >
                {item.isCorrect ? "✓ Correct" : "✗ Incorrect"}
              </span>
            </div>

            <p className="text-gray-700 dark:text-gray-300 mb-3">{item.question}</p>

            <div className="space-y-2 text-sm">
              <div>
                <span className="font-medium text-gray-600 dark:text-gray-400">Your answer: </span>
                <span className="text-gray-900 dark:text-white">
                  {item.userAnswer.length > 0
                    ? item.userAnswer.map((ans) => item.options[ans]).join(", ")
                    : "No answer"}
                </span>
              </div>

              <div>
                <span className="font-medium text-gray-600 dark:text-gray-400">Correct answer: </span>
                <span className="text-green-600 dark:text-green-400">
                  {item.correctAnswer.map((ans) => item.options[ans]).join(", ")}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ResultCard
