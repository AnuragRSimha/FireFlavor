import { Route, Routes, useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "./store/hooks"
import Home from "./components/home/Home.tsx"
import UserProfile from "./components/userprofile/UserProfileWindow.tsx"
import SavedMeals from "./components/savedmeals/SavedMeals.tsx" // ── NEW ──

import ErrorPageNotFound from "./components/ErrorPageNotFound.tsx"
import LoginPage from "./components/login/LoginPage.tsx"
import { login } from "./store/slices/auth"
import MealDetails from "./components/mealDetails/MealDetails.tsx"

function App() {
  const dispatch = useAppDispatch()
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)
  const authToken = useAppSelector((state) => state.authToken.token)
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated || authToken) {
      dispatch(login())
      if (location.pathname === "/login") {
        navigate("/")
      }
    } else {
      navigate("/login")
    }
  }, [isAuthenticated, authToken, dispatch, navigate])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/home" element={<Home />} />
      <Route path="/profile" element={<UserProfile />} />
      <Route path="/saved" element={<SavedMeals />} />
      <Route path="/meal/">
        <Route index element={<SavedMeals />} />
        <Route path="/meal/:mealId" element={<MealDetails />} />
      </Route>
      <Route path="*" element={<ErrorPageNotFound />} />
    </Routes>
  );
}

export default App;
