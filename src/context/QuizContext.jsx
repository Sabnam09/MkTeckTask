"use client"

import { createContext, useContext, useState } from "react"

const QuizContext = createContext()

export function QuizProvider({ children }) {
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(20)
  const [isQuizActive, setIsQuizActive] = useState(false)
  const [quizResults, setQuizResults] = useState(null)
  const [isDark, setIsDark] = useState(false)

  return (
    <QuizContext.Provider
      value={{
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
      }}
    >
      {children}
    </QuizContext.Provider>
  )
}

export function useQuizContext() {
  const context = useContext(QuizContext)
  if (!context) {
    throw new Error("useQuizContext must be used within QuizProvider")
  }
  return context
}
