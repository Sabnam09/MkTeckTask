
import { useEffect } from "react"
import { useQuizContext } from "../context/QuizContext"
import data from '../data/quiz_questions.json'

export function useQuizEngine() {
  const {
    questions,
    setQuestions,
    currentQuestion,
    setCurrentQuestion,
    answers,
    setAnswers,
    timeLeft,
    setTimeLeft,
    isQuizActive,
    setIsQuizActive,
    quizResults,
    setQuizResults,
    isDark,
    setIsDark,
  } = useQuizContext()

  // Load questions from JSON file
  const loadQuestions = async () => {
    try {
      // const response = await fetch("../data/quiz_questions.json")
      // const data = await response.json()
      setQuestions(data)
    } catch (error) {
      console.log("Error loading questions:", error)
    }
  }

  // Start the quiz
  const startQuiz = () => {
    setIsQuizActive(true)
    setCurrentQuestion(0)
    setAnswers({})
    setTimeLeft(20)
    setQuizResults(null)
  }

  // Handle answer selection
  const selectAnswer = (selectedOptions) => {
    setAnswers({
      ...answers,
      [currentQuestion]: selectedOptions,
    })
  }

  // Go to next question
  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setTimeLeft(20)
    } else {
      finishQuiz()
    }
  }

  // Go to previous question
  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setTimeLeft(20)
    }
  }

  // Calculate results and finish quiz
  const finishQuiz = () => {
    let score = 0
    const results = []

    questions.forEach((question, index) => {
      const userAnswer = answers[index] || []
      const correctAnswer = question.answer

      const isCorrect =
        userAnswer.length === correctAnswer.length && userAnswer.every((ans) => correctAnswer.includes(ans))

      if (isCorrect) score++

      results.push({
        question: question.question,
        options: question.options,
        userAnswer,
        correctAnswer,
        isCorrect,
      })
    })

    setQuizResults({
      score,
      total: questions.length,
      percentage: Math.round((score / questions.length) * 100),
      results,
    })
    setIsQuizActive(false)
  }

  // Reset quiz to start over
  const resetQuiz = () => {
    setIsQuizActive(false)
    setCurrentQuestion(0)
    setAnswers({})
    setQuizResults(null)
    setTimeLeft(20)
  }

  // Toggle dark/light theme
  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  // Timer countdown
  useEffect(() => {
    let timer
    if (isQuizActive && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1)
      }, 1000)
    } else if (isQuizActive && timeLeft === 0) {
      nextQuestion()
    }
    return () => clearTimeout(timer)
  }, [timeLeft, isQuizActive])

  return {
    questions,
    currentQuestion,
    answers,
    timeLeft,
    isQuizActive,
    quizResults,
    isDark,
    loadQuestions,
    startQuiz,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    finishQuiz,
    resetQuiz,
    toggleTheme,
  }
}
