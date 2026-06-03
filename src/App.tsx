import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import TestSelectPage from './pages/TestSelectPage'
import QuestionPage from './pages/QuestionPage'
import ResultPage from './pages/ResultPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/select" element={<TestSelectPage />} />
        <Route path="/question/:testId" element={<QuestionPage />} />
        <Route path="/result/:testId" element={<ResultPage />} />
      </Routes>
    </BrowserRouter>
  )
}
