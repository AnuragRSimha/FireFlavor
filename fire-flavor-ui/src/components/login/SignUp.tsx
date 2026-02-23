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
export default function SignUp() {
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
                  ></TextField>
                </Grid>
                <Grid>
                  <TextField
                    id="lastName"
                    label="Last Name"
                    variant="filled"
                    fullWidth
                  ></TextField>
                </Grid>
                <Grid>
                  <TextField
                    id="username"
                    label="Username"
                    variant="filled"
                    fullWidth
                  ></TextField>
                </Grid>
                <Grid>
                  <TextField
                    id="email"
                    label="Email"
                    variant="filled"
                    fullWidth
                  ></TextField>
                </Grid>
                <Grid>
                  <TextField
                    label="Password"
                    id="password"
                    variant="filled"
                    fullWidth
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
                <Button>Continue</Button>
              </Grid>
            </Paper>
          </Grid>
          <Grid size={{ xs: 0, md: 1, lg: 3 }}></Grid>
        </Grid>
      </Box>
    </div>
  )
}
