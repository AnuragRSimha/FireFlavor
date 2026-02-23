import { useState } from "react"
import {
  Box,
  Button,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material"

import "./login.css"
import { useAppDispatch, useAppSelector } from "../../store/hooks"
import { login } from "../../store/slices/auth"
import { setLoginCredentials } from "../../store/slices/credentialSlice"
import SignUp from "./SignUp"
import Login from "./Login"

export default function LoginPage() {
  const [isLoggingIn, setIsLoggingIn] = useState(true)

  return (
    <Box className="login-page">
      <Paper
        elevation={4}
        sx={{
          padding: {
            xs: "0.5rem",
            sm: "1.5rem",
            md: "2rem",
            lg: "3rem",
            xl: "4rem",
          },
          margin: {
            sm: "0.5rem",
            md: "1.5rem",
            lg: "3rem",
          },
        }}
      >
        <Grid container spacing={2} sx={{ flexDirection: "column" }}>
          <Grid size={12}>{isLoggingIn ? <Login /> : <SignUp />}</Grid>
          <Grid size={12} container>
            <Grid size={{ xs: 0, md: 1, lg: 3 }}></Grid>
            <Grid size={{ xs: 12, md: 10, lg: 6 }}>
              <Button
                fullWidth
                onClick={() => {
                  setIsLoggingIn((isLoggingIn) => !isLoggingIn)
                }}
              >
                {isLoggingIn
                  ? "Don't have an account?"
                  : "Already have an account?"}
              </Button>
            </Grid>
            <Grid size={{ xs: 0, md: 1, lg: 3 }}></Grid>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  )
}
