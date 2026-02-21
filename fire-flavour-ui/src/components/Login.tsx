import {useState} from 'react'
import {Box, Button, Stack, TextField, Typography} from "@mui/material"
import {useAppDispatch} from '../store/hooks'
import {login} from '../store/slices/auth'
import './login.css'

const Login = () => {
    const dispatch = useAppDispatch()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        dispatch(login())
    }

    return (
        <Box className="login-page">
            <Box className="login-outer-container">
                <Box className="login-form-container">
                    <Stack spacing={3} alignItems="center" sx={{width: '100%'}}>
                        <Typography variant="h4" component="h4">
                            Login
                        </Typography>

                        <TextField
                            fullWidth
                            label="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <TextField
                            fullWidth
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <Button
                            variant="contained"
                            onClick={handleSubmit}
                            sx={{width: '200px'}}
                        >
                            Login
                        </Button>
                    </Stack>
                </Box>
            </Box>
        </Box>
    )
}

export default Login
