import { redirect, Route, Routes, useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { useAppSelector } from "./store/hooks"
import Home from "./components/home/Home.tsx"

import ErrorPageNotFound from "./components/ErrorPageNotFound.tsx"
import LoginPage from "./components/login/LoginPage.tsx"

function App() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)
  const authToken = useAppSelector((state) => state.authToken.token)
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated || authToken) {
      navigate("/")
    } else {
      navigate("/login")
    }
  }, [isAuthenticated, navigate])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/home" element={<Home />} />
      <Route path="*" element={<ErrorPageNotFound />} />
    </Routes>
  )
}

export default App
