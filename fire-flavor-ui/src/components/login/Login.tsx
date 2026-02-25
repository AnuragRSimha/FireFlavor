import { Visibility, VisibilityOff } from "@mui/icons-material"
import {
  Box,
  Button,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material"
import { useState } from "react"
import { useAppDispatch } from "../../store/hooks"
import { login } from "../../store/slices/auth"
import { setLoginCredentials } from "../../store/slices/credentialSlice"
import { validateLoginCredentials } from "../../utils/authValidator"
import { fetchAPI } from "../../utils/fetchAPI"
import type { ApiResponseBody } from "../../types/ApiResponseBody"
import { stringifySetCookie } from "cookie"
import { setToken } from "../../store/slices/authToken"

export default function Login() {
  const dispatch = useAppDispatch()
  const [showPassword, setShowPassword] = useState(false)
  const handleClickShowPassword = () => setShowPassword((show) => !show)

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
  }

  const handleMouseUpPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault()
  }

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault()
    dispatch(setLoginCredentials({ value: { email, password } }))
    setErrorMessage("")

    const validationResult = validateLoginCredentials({ email, password })
    if (!validationResult.isValid) {
      setErrorMessage(validationResult.message)
      return
    }

    const loginResult: ApiResponseBody = await fetchAPI("login", "POST", {
      email,
      password,
    })

    if (!loginResult.success) {
      console.error("fetched bad womp womp")
      setErrorMessage(
        loginResult.body.message ?? "Could not login with these credentials"
      )
      return
    } else if (loginResult.body.access_token) {
      const loginCookie: string = stringifySetCookie({
        name: "access_token",
        value: loginResult.body.access_token,
        httpOnly: true,
        maxAge: 60 * 60 * 24, // 1 day
      })

      dispatch(setToken(loginCookie))

      dispatch(login())
    }
  }
  return (
    <div>
      <Box>
        <Grid container spacing={2}>
          <Grid size={{ xs: 0, md: 3, lg: 3 }}></Grid>
          <Grid
            container
            size={{ xs: 12, md: 6, lg: 6 }}
            sx={{ flexDirection: "column" }}
          >
            <Grid>
              <Paper elevation={8}>
                <Grid container>
                  <Grid size={{ xs: 0, md: 3, lg: 3 }}></Grid>
                  <Grid
                    size={{ xs: 12, md: 6, lg: 6 }}
                    container
                    sx={{
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      style={{
                        padding: "1rem",
                        maxWidth: "80%",
                        minWidth: "80px",
                        alignContent: "center",
                      }}
                      src="/src/assets/fire_flavor_icon.png"
                      alt="Fire Flavor Logo"
                    />
                  </Grid>
                  <Grid size={{ xs: 0, md: 3, lg: 3 }}></Grid>
                </Grid>
              </Paper>
            </Grid>
            <Paper elevation={8} sx={{ padding: "2rem" }}>
              <Grid
                container
                spacing={2}
                sx={{
                  flexDirection: "column",
                  minWidth: "100px",
                }}
              >
                <Grid>
                  <Typography variant="h4" sx={{ textAlign: "center" }}>
                    Login to Fire Flavor
                  </Typography>
                </Grid>
                <Grid>
                  <TextField
                    error={errorMessage ? true : false}
                    id="email"
                    label="Email"
                    variant="filled"
                    fullWidth
                    onChange={(e) => {
                      setEmail(e.target.value)
                    }}
                  ></TextField>
                </Grid>
                <Grid>
                  <TextField
                    error={errorMessage ? true : false}
                    label="Password"
                    id="password"
                    variant="filled"
                    fullWidth
                    onChange={(e) => {
                      setPassword(e.target.value)
                    }}
                    type={showPassword ? "text" : "password"}
                    slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label={
                                showPassword
                                  ? "hide the password"
                                  : "display the password"
                              }
                              onClick={handleClickShowPassword}
                              onMouseDown={handleMouseDownPassword}
                              onMouseUp={handleMouseUpPassword}
                              edge="end"
                            >
                              {showPassword ? (
                                <VisibilityOff />
                              ) : (
                                <Visibility />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  ></TextField>
                </Grid>
                <Button onClick={handleSubmit}>Login</Button>
                <Grid>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      color: "red",
                      textAlign: "center",
                    }}
                  >
                    {errorMessage.toLocaleUpperCase()}
                  </Typography>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
          <Grid size={{ xs: 0, md: 3, lg: 3 }}></Grid>
        </Grid>
      </Box>
    </div>
  )
}
