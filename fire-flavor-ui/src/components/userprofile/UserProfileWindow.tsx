import {
  AccountCircle,
  ArrowBack,
  Delete,
  Edit,
  LocalFireDepartment,
  Logout,
  Save,
  Warning,
} from "@mui/icons-material"
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material"
import { useState, useEffect, use } from "react"
import { useNavigate } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../../store/hooks"
import { logout } from "../../store/slices/auth"
import { removeToken } from "../../store/slices/authToken"
import {
  clearUserCredentials,
  setUserCredentials,
} from "../../store/slices/credentialSlice"
import type { UserDto } from "../../types/UserDto"
import { fetchAPI } from "../../utils/fetchAPI"
import NavBar from "../navBar"

export default function UserProfileWindow() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const authToken: string = useAppSelector((state) => state.authToken.token)
  const userInfo: UserDto = useAppSelector(
    (state) => state.credentials
  ) as UserDto

  const [editMode, setEditMode] = useState(false)
  const [favFoodsInput, setFavFoodsInput] = useState(
    userInfo?.favoriteFoods ?? ""
  )
  const [allergiesInput, setAllergiesInput] = useState(
    userInfo?.allergies ?? ""
  )

  const [snackOpen, setSnackOpen] = useState(false)
  const [snackMessage, setSnackMessage] = useState("")
  const [snackSeverity, setSnackSeverity] = useState<"success" | "error">(
    "success"
  )

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const [userFavorites, setUserFavorites] = useState('')
  const [userAllergies, setUserAllergies] = useState('')

  const showSnack = (msg: string, severity: "success" | "error") => {
    setSnackMessage(msg)
    setSnackSeverity(severity)
    setSnackOpen(true)
  }

  const refreshUserInfo = async () => {
    const result = await fetchAPI("verifytoken", "GET", undefined, authToken)
    console.log("User info refresh result:", result.body.user)
    if (result.success && result.body.user) {
      const newFavs = result.body.user.favoriteFoods || '';
      const newAllergies = result.body.user.allergies || '';

      setUserFavorites(newFavs);
      setUserAllergies(newAllergies);

      // Log these local variables, not the state variables!
      console.log("User favorites:", newFavs);
      console.log("User allergies:", newAllergies);
    }
  }

  useEffect(() => {
    refreshUserInfo()
  }, [])

  const handleSave = async () => {
    const result = await fetchAPI(
      "savedata",
      "POST",
      { favoriteFoods: favFoodsInput, allergies: allergiesInput } as any,
      authToken
    )

    if (result.success) {
      setUserFavorites(favFoodsInput)
      setUserAllergies(allergiesInput)

      dispatch(
        setUserCredentials({
          ...userInfo,
          favoriteFoods: favFoodsInput,
          allergies: allergiesInput,
        })
      )

      setEditMode(false)
      showSnack("Preferences saved!", "success")
    } else {
      showSnack("Failed to save preferences.", "error")
    }
  }

  const handleLogout = async () => {
    await fetchAPI("logout", "DELETE", undefined, authToken)
    dispatch(logout())
    dispatch(removeToken())
    dispatch(clearUserCredentials())
    navigate("/login")
  }

  const handleDeleteAccount = async () => {
    setDeleteDialogOpen(false)
    const result = await fetchAPI("delete", "DELETE", undefined, authToken)
    if (result.success) {
      dispatch(logout())
      dispatch(removeToken())
      dispatch(clearUserCredentials())
      navigate("/login")
    } else {
      showSnack("Failed to delete account.", "error")
    }
  }

  const toChips = (val: string) =>
    val
      ? val
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : []

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <NavBar />

      <Box sx={{ pt: 10, px: { xs: 2, md: 4 } }}>
        <Tooltip title="Back to Home">
          <IconButton onClick={() => navigate("/")} color="primary">
            <ArrowBack />
          </IconButton>
        </Tooltip>
      </Box>

      <Box
        sx={{
          maxWidth: 820,
          mx: "auto",
          px: { xs: 2, sm: 3 },
          pb: 6,
          mt: 1,
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: { xs: 3, md: 4 },
            mb: 3,
            background: (theme) =>
              `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 60%, ${theme.palette.primary.light} 100%)`,
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <LocalFireDepartment
            sx={{
              position: "absolute",
              right: -12,
              bottom: -16,
              fontSize: 160,
              opacity: 0.08,
              transform: "rotate(-10deg)",
            }}
          />

          <Stack direction={{ xs: "column", sm: "row" }} spacing={3} alignItems={{ sm: "center" }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: "rgba(255,255,255,0.2)",
                border: "3px solid rgba(255,255,255,0.5)",
                fontSize: "2.5rem",
              }}
            >
              {userInfo?.firstName?.[0]?.toUpperCase() ?? <AccountCircle />}
            </Avatar>

            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h4" fontWeight={700} sx={{ color: "white" }}>
                {userInfo?.firstName} {userInfo?.lastName}
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.85, mt: 0.5 }}>
                {userInfo?.email}
              </Typography>
            </Box>

            <Stack direction="row" spacing={1}>
              <Tooltip title="Logout">
                <Button
                  variant="outlined"
                  startIcon={<Logout />}
                  onClick={handleLogout}
                  sx={{
                    borderColor: "rgba(255,255,255,0.6)",
                    color: "white",
                    "&:hover": {
                      borderColor: "white",
                      bgcolor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  Logout
                </Button>
              </Tooltip>
            </Stack>
          </Stack>
        </Paper>

        <Paper elevation={2} sx={{ p: { xs: 2.5, md: 4 }, mb: 3 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={3}
          >
            <Typography variant="h5" fontWeight={600}>
              Food Preferences
            </Typography>
            {!editMode ? (
              <Button
                startIcon={<Edit />}
                variant="outlined"
                color="primary"
                onClick={() => {
                  setFavFoodsInput(userFavorites)
                  setAllergiesInput(userAllergies)
                  setEditMode(true)
                }}
              >
                Edit
              </Button>
            ) : (
              <Stack direction="row" spacing={1}>
                <Button
                  variant="text"
                  onClick={() => setEditMode(false)}
                  color="inherit"
                >
                  Cancel
                </Button>
                <Button
                  startIcon={<Save />}
                  variant="contained"
                  color="primary"
                  onClick={handleSave}
                >
                  Save
                </Button>
              </Stack>
            )}
          </Stack>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant="overline"
                color="text.secondary"
                fontWeight={600}
                display="block"
                mb={1}
              >
                Favorite Foods
              </Typography>

              {editMode ? (
                <TextField
                  label="Favorite Foods"
                  helperText="Separate with commas (e.g. Pizza, Sushi, Tacos)"
                  variant="filled"
                  fullWidth
                  multiline
                  minRows={2}
                  value={favFoodsInput}
                  onChange={(e) => setFavFoodsInput(e.target.value)}
                />
              ) : (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, minHeight: 40 }}>
                  {toChips(userFavorites).length > 0 ? (
                    toChips(userFavorites).map((food, i) => (
                      <Chip
                        key={i}
                        label={food}
                        color="primary"
                        variant="outlined"
                        size="medium"
                        icon={<LocalFireDepartment />}
                      />
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary" fontStyle="italic">
                      No favorite foods listed
                    </Typography>
                  )}
                </Box>
              )}
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant="overline"
                color="text.secondary"
                fontWeight={600}
                display="block"
                mb={1}
              >
                Allergies / Dietary Restrictions
              </Typography>

              {editMode ? (
                <TextField
                  label="Allergies"
                  helperText="Separate with commas (e.g. Nuts, Dairy, Gluten)"
                  variant="filled"
                  fullWidth
                  multiline
                  minRows={2}
                  value={allergiesInput}
                  onChange={(e) => setAllergiesInput(e.target.value)}
                />
              ) : (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, minHeight: 40 }}>
                  {toChips(userAllergies).length > 0 ? (
                    toChips(userAllergies).map((allergy, i) => (
                      <Chip
                        key={i}
                        label={allergy}
                        color="warning"
                        variant="outlined"
                        size="medium"
                      />
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary" fontStyle="italic">
                      No allergies listed
                    </Typography>
                  )}
                </Box>
              )}
            </Grid>
          </Grid>
        </Paper>

        <Paper elevation={2} sx={{ p: { xs: 2.5, md: 4 } }}>
          <Typography variant="h5" fontWeight={600} mb={1}>
            Account
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Manage your account settings and data.
          </Typography>
          <Divider sx={{ mb: 3 }} />

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button
              variant="outlined"
              color="error"
              startIcon={<Delete />}
              onClick={() => setDeleteDialogOpen(true)}
              sx={{ alignSelf: "flex-start" }}
            >
              Delete Account
            </Button>
          </Stack>
        </Paper>
      </Box>

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Warning color="error" />
          Delete Account
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to permanently delete your account? All your
            data, likes, and preferences will be lost. This action cannot be
            undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleDeleteAccount}
            color="error"
            variant="contained"
            startIcon={<Delete />}
          >
            Delete My Account
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackOpen}
        autoHideDuration={3500}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackSeverity}
          onClose={() => setSnackOpen(false)}
          variant="filled"
        >
          {snackMessage}
        </Alert>
      </Snackbar>
    </Box>
  )
}
