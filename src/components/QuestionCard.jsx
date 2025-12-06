"use client"

import { useQuizEngine } from "../hooks/useQuizEngine"

function QuestionCard() {
  const { questions, currentQuestion, answers, selectAnswer } = useQuizEngine()

  const question = questions[currentQuestion]
  const selectedAnswers = answers[currentQuestion] || []
  const isMultipleChoice = question.answer.length > 1

  const handleOptionClick = (optionIndex) => {
    if (isMultipleChoice) {
      const newAnswers = selectedAnswers.includes(optionIndex)
        ? selectedAnswers.filter((ans) => ans !== optionIndex)
        : [...selectedAnswers, optionIndex]
      selectAnswer(newAnswers)
    } else {
      selectAnswer([optionIndex])
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          {isMultipleChoice && (
            <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
              Multiple Choice
            </span>
          )}
        </div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">{question.question}</h2>
      </div>

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswers.includes(index)
          return (
            <button
              key={index}
              onClick={() => handleOptionClick(index)}
              className={`w-full text-left p-4 rounded-lg transition-colors ${
                isSelected
                  ? "bg-blue-100 dark:bg-blue-900 border-2 border-blue-500"
                  : "bg-gray-50 dark:bg-gray-700 border-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-600"
              }`}
            >
              <div className="flex items-center">
                <div
                  className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                    isSelected ? "border-blue-500 bg-blue-500" : "border-gray-300 dark:border-gray-500"
                  }`}
                >
                  {isSelected && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
                <span className="text-gray-900 dark:text-white">
                  <span className="font-medium mr-2">{index + 1}.</span>
                  {option}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default QuestionCard
