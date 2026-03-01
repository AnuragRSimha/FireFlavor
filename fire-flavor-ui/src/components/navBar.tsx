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
import { useNavigate } from "react-router-dom"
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

  useEffect(() => {
    if (!authToken) return

    const fetchUserInfo = async () => {
      const userInfo: ApiResponseBody = await fetchAPI(
        "verifytoken",
        "GET",
        undefined,
        authToken
      )
      if (userInfo.success && userInfo.body.user) {
        dispatch(setUserCredentials(userInfo.body.user as UserDto))
      }
    }
    fetchUserInfo()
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
    navigate("/")
  }

  return (
    <AppBar
      position="static"
      sx={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000 }}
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
