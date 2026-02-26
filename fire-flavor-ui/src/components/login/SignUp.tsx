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
import { fetchAPI } from "../../utils/fetchAPI"
import type { ApiResponseBody } from "../../types/ApiResponseBody"
import { validateSignUpCredentials } from "../../utils/authValidator"
import { login } from "../../store/slices/auth"
import { setToken } from "../../store/slices/authToken"
import { useAppDispatch } from "../../store/hooks"
export default function SignUp() {
  const dispatch = useAppDispatch()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const [showPassword, setShowPassword] = useState(false)
  const handleClickShowPassword = () => setShowPassword((show) => !show)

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

  const handleSignUp = async (e: { preventDefault: () => void }) => {
    e.preventDefault()
    setErrorMessage("")

    const validationResult = validateSignUpCredentials({
      firstName,
      lastName,
      username,
      email,
      password,
    })
    if (!validationResult.isValid) {
      setErrorMessage(validationResult.message)
      return
    }
    const signUpResult: ApiResponseBody = await fetchAPI("signup", "POST", {
      firstName: firstName,
      lastName: lastName,
      email,
      password,
    } as any)
    console.log("signUpResult", signUpResult)

    // login after sign up
    if (!signUpResult.success) {
      console.error("fetched bad sign up womp womp")
      setErrorMessage(
        signUpResult.body.error ??
          signUpResult.body.message ??
          "Could not Signup with these credentials"
      )
      return
    }
    const loginResult: ApiResponseBody = await fetchAPI("login", "POST", {
      email,
      password,
    })
    if (!loginResult.success) {
      console.error("fetched bad login womp womp")
      setErrorMessage(
        signUpResult.body.error ??
          signUpResult.body.message ??
          "Failed to Login with these credentials"
      )
      return
    }
    dispatch(setToken(loginResult.body.access_token ?? ""))
    dispatch(login())
  }
  return (
    <div>
      <Box>
        <Grid container spacing={2}>
          <Grid size={{ xs: 0, md: 1, lg: 3 }}></Grid>
          <Grid
            container
            size={{ xs: 12, md: 10, lg: 6 }}
            sx={{ flexDirection: "column" }}
          >
            <Grid>
              <Paper elevation={8}>
                <Grid container>
                  <Grid size={{ xs: 1, md: 3, lg: 3 }}></Grid>
                  <Grid
                    size={{ xs: 10, md: 6, lg: 6 }}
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
                        alignContent: "center",
                      }}
                      src="/src/assets/fire_flavor_icon.png"
                      alt="Fire Flavor Logo"
                    />
                  </Grid>
                  <Grid size={{ xs: 1, md: 3, lg: 3 }}></Grid>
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
                    Create a Fire Flavor Account
                  </Typography>
                </Grid>
                <Grid>
                  <TextField
                    id="firstName"
                    label="First Name"
                    variant="filled"
                    fullWidth
                    onChange={(e) => {
                      setFirstName(e.target.value)
                    }}
                  ></TextField>
                </Grid>
                <Grid>
                  <TextField
                    id="lastName"
                    label="Last Name"
                    variant="filled"
                    fullWidth
                    onChange={(e) => {
                      setLastName(e.target.value)
                    }}
                  ></TextField>
                </Grid>
                <Grid>
                  <TextField
                    id="username"
                    label="Username"
                    variant="filled"
                    fullWidth
                    onChange={(e) => {
                      setUsername(e.target.value)
                    }}
                  ></TextField>
                </Grid>
                <Grid>
                  <TextField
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
                <Button onClick={handleSignUp}>Continue</Button>
              </Grid>
              <Grid>
                <Typography
                  variant="subtitle1"
                  sx={{ textAlign: "center", color: "red", fontWeight: "bold" }}
                >
                  {errorMessage.toLocaleUpperCase()}
                </Typography>
              </Grid>
            </Paper>
          </Grid>
          <Grid size={{ xs: 0, md: 1, lg: 3 }}></Grid>
        </Grid>
      </Box>
    </div>
  )
}
