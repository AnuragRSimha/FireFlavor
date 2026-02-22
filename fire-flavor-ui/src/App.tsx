import {Route, Routes, useNavigate} from 'react-router-dom'
import {useEffect} from "react"
import {useAppSelector} from './store/hooks'
import Home from './components/home/Home.tsx'
import Login from './components/Login'


function App() {
    const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)
    const navigate = useNavigate()

    useEffect(() => {
        // if (isAuthenticated) {
        //     navigate('/')
        // } else {
        //     navigate('/login')
        // }
    }, [isAuthenticated, navigate])

    return <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="*" element={<Login/>}/>
    </Routes>
}

export default App
