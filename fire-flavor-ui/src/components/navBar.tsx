import { AccountCircle } from "@mui/icons-material"
import {
  AppBar,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material"
import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import type { UserDto } from "../types/UserDto"
import { fetchAPI } from "../utils/fetchAPI"
import { useNavigate, useParams } from "react-router-dom"
import {
  clearUserCredentials,
  setUserCredentials,
} from "../store/slices/credentialSlice"
import { logout } from "../store/slices/auth.ts"
import { removeToken } from "../store/slices/authToken.ts"
import type { ApiResponseBody } from "../types/ApiResponseBody"

export default function NavBar() {
  const navigate = useNavigate()

  const dispatch = useAppDispatch()
  const authToken: string = useAppSelector((state) => state.authToken.token)
  const isAuthenticated: boolean = useAppSelector(
    (state) => state.auth.isAuthenticated
  )
  const isMealDetailsPage = useParams().mealId ? true : false

  useEffect(() => {
    // removed until we have a way to verify the token correctly
    // const checkAuth = async (): Promise<boolean> => {
    //   return (await fetchAPI("verifytoken", "GET", undefined, authToken)).success
    // }
    const verifyAuth = async () => {
      if (!authToken) {
        handleLogout()
        return
      }

      const userInfo: ApiResponseBody = await fetchAPI(
        "verifytoken",
        "GET",
        undefined,
        authToken
      )

      if (userInfo.success && userInfo.body.user) {
        dispatch(setUserCredentials(userInfo.body.user as UserDto))
      } else {
        handleLogout()
      }
    }
    verifyAuth()
  }, [authToken])

  const userInfo: UserDto = useAppSelector(
    (state) => state.credentials
  ) as UserDto

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleProfile = () => {
    handleClose()
    navigate("/profile")
  }

  const handleSavedMeals = () => {
    handleClose()
    navigate("/saved")
  }

  const handleLogout = async () => {
    handleClose()
    await fetchAPI("logout", "DELETE", undefined, authToken)
    dispatch(logout())
    dispatch(removeToken())
    dispatch(clearUserCredentials())
    navigate("/login")
  }

  return (
    <AppBar
      position="static"
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        borderRadius: "0 0 1rem 1rem",
        background: isMealDetailsPage
          ? (theme) =>
              `linear-gradient(135deg, ${theme.palette.secondary.dark} 0%, ${theme.palette.secondary.main} 60%, ${theme.palette.secondary.light} 100%)`
          : "transparent",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h6"
          sx={{ cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          Fire Flavor
        </Typography>
        {isAuthenticated && (
          <div>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              color="inherit"
            >
              <AccountCircle />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={handleProfile}>
                {userInfo.firstName}'s Profile
              </MenuItem>
              <MenuItem onClick={handleSavedMeals}>Saved Meals</MenuItem>
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
          </div>
        )}
      </Toolbar>
    </AppBar>
  )
}
