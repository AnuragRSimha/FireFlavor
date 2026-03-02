import {
  ArrowBack,
  Favorite,
  LocalFireDepartment,
  SearchOff,
} from "@mui/icons-material"
import {
  Alert,
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Grid,
  IconButton,
  Snackbar,
  Tooltip,
  Typography,
} from "@mui/material"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppSelector } from "../../store/hooks"
import { fetchAPI } from "../../utils/fetchAPI"
import NavBar from "../navBar"

const PEXELS_API_KEY = "08TQEB7vBpmDzEIgNaRXuggRZI5q5j8SqvbRWdEup0aekIWIxBP34yts"

async function fetchPexelsImageUrl(dishName: string): Promise<string> {
  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(dishName + " food")}&per_page=1&orientation=landscape`,
      { headers: { Authorization: PEXELS_API_KEY } }
    )
    if (!res.ok) return ""
    const json = await res.json()
    return json?.photos?.[0]?.src?.large ?? ""
  } catch {
    return ""
  }
}

type LikeRecord = {
  foodId: number
  liked: boolean
  disliked: boolean
}

type DishDetail = {
  id: number
  dish_name: string
  description: string
  ingredients: string
  category: string
  country: string
  recipe: string
  imageUrl?: string
}

export default function SavedMeals() {
  const navigate = useNavigate()
  const authToken = useAppSelector((state) => state.authToken.token)

  const [dishes, setDishes] = useState<DishDetail[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [removedIds, setRemovedIds] = useState<Set<number>>(new Set())
  const [snackOpen, setSnackOpen] = useState(false)
  const [snackMsg, setSnackMsg] = useState("")

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        setError(null)

        const likesResult = await fetchAPI("getmylikesdislikes", "GET", undefined, authToken)
        if (!likesResult.success) throw new Error(likesResult.body.error ?? "Failed to fetch likes")
        const likeRecords: LikeRecord[] = likesResult.body.data

        const likedIds = likeRecords
          .filter((r) => r.liked)
          .map((r) => r.foodId)

        if (likedIds.length === 0) {
          setDishes([])
          return
        }

        const results = await Promise.allSettled(
          likedIds.map((id) => fetchAPI(`getdishbyid/${id}`, "GET", undefined, authToken))
        )

        const fetched: DishDetail[] = results
          .filter((r): r is PromiseFulfilledResult<ReturnType<typeof fetchAPI> extends Promise<infer T> ? T : never> =>
            r.status === "fulfilled" && r.value.success
          )
          .map((r) => (r as any).value.body.data as DishDetail)

        const withImages = await Promise.all(
          fetched.map(async (dish) => ({
            ...dish,
            imageUrl: await fetchPexelsImageUrl(dish.dish_name),
          }))
        )

        setDishes(withImages)
      } catch (e: any) {
        setError(e.message ?? "Failed to load saved meals.")
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [authToken])

  const handleUnlike = async (dishId: number, dishName: string) => {
    setRemovedIds((prev) => new Set(prev).add(dishId))
    setSnackMsg(`Removed "${dishName}" from saved meals`)
    setSnackOpen(true)

    try {
      await fetchAPI(
        "likeordislike",
        "POST",
        { foodId: dishId, action: "dislike" },
        authToken
      )
    } catch {
      setRemovedIds((prev) => {
        const next = new Set(prev)
        next.delete(dishId)
        return next
      })
      setSnackMsg("Failed to remove — please try again.")
      setSnackOpen(true)
    }
  }

  const visibleDishes = dishes.filter((d) => !removedIds.has(d.id))

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <NavBar />

      <Box
        sx={{
          pt: 10,
          pb: 3,
          px: { xs: 2, md: 4 },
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
            right: -16,
            bottom: -20,
            fontSize: 200,
            opacity: 0.07,
            transform: "rotate(-10deg)",
          }}
        />

        <Tooltip title="Back to Home">
          <IconButton
            onClick={() => navigate("/")}
            sx={{ color: "rgba(255,255,255,0.8)", mb: 1 }}
          >
            <ArrowBack />
          </IconButton>
        </Tooltip>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Typography variant="h4" fontWeight={700}>
            Saved Meals
          </Typography>
        </Box>
        <Typography variant="body1" sx={{ opacity: 0.8, mt: 0.5 }}>
          {loading
            ? "Loading your favourites…"
            : `${visibleDishes.length} dish${visibleDishes.length !== 1 ? "es" : ""} you've liked`}
        </Typography>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, sm: 3 }, py: 4 }}>
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
            <CircularProgress color="primary" size={56} />
          </Box>
        )}

        {!loading && error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        {!loading && !error && visibleDishes.length === 0 && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mt: 10,
              gap: 2,
              opacity: 0.6,
            }}
          >
            <SearchOff sx={{ fontSize: 72 }} />
            <Typography variant="h5" fontWeight={600}>
              No saved meals yet
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Like dishes on the home page and they'll appear here.
            </Typography>
          </Box>
        )}

        {!loading && !error && visibleDishes.length > 0 && (
          <Grid container spacing={3}>
            {visibleDishes.map((dish) => (
              <Grid key={dish.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <DishCard dish={dish} onUnlike={handleUnlike} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      <Snackbar
        open={snackOpen}
        autoHideDuration={3000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        message={snackMsg}
      />
    </Box>
  )
}

function DishCard({
  dish,
  onUnlike,
}: {
  dish: DishDetail
  onUnlike: (id: number, name: string) => void
}) {
  const ingredientList = dish.ingredients
    ? dish.ingredients
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 5)
    : []

  return (
    <Card
      elevation={3}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 8,
        },
      }}
    >
      <CardMedia
        sx={{
          height: 180,
          position: "relative",
          overflow: "hidden",
          background: (theme) =>
            `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.primary.light})`,
        }}
      >
        {dish.imageUrl ? (
          <Box
            component="img"
            src={dish.imageUrl}
            alt={dish.dish_name}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <LocalFireDepartment sx={{ fontSize: 60, color: "rgba(255,255,255,0.25)" }} />
          </Box>
        )}

        <Box sx={{ position: "absolute", bottom: 8, left: 8, display: "flex", gap: 0.75 }}>
          {dish.country && (
            <Chip
              label={dish.country}
              size="small"
              sx={{ bgcolor: "rgba(0,0,0,0.55)", color: "white", fontWeight: 600 }}
            />
          )}
          {dish.category && (
            <Chip
              label={dish.category}
              size="small"
              sx={{ bgcolor: "rgba(0,0,0,0.55)", color: "white" }}
            />
          )}
        </Box>

        <Tooltip title="Remove from saved">
          <IconButton
            size="small"
            onClick={() => onUnlike(dish.id, dish.dish_name)}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              bgcolor: "rgba(0,0,0,0.4)",
              color: "white",
              "&:hover": { bgcolor: "rgba(0,0,0,0.6)" },
            }}
          >
            <Favorite fontSize="small" />
          </IconButton>
        </Tooltip>
      </CardMedia>

      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 1 }}>
        <Typography variant="h6" fontWeight={700} sx={{ lineHeight: 1.3 }}>
          {dish.dish_name}
        </Typography>

        {dish.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {dish.description}
          </Typography>
        )}

        {ingredientList.length > 0 && (
          <Box sx={{ mt: "auto", pt: 1 }}>
            <Typography
              variant="overline"
              color="text.secondary"
              fontWeight={600}
              display="block"
              mb={0.75}
            >
              Key Ingredients
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {ingredientList.map((ing, i) => (
                <Chip
                  key={i}
                  label={ing}
                  size="small"
                  variant="outlined"
                  color="primary"
                />
              ))}
              {dish.ingredients.split(",").length > 5 && (
                <Chip
                  label={`+${dish.ingredients.split(",").length - 5} more`}
                  size="small"
                  variant="outlined"
                />
              )}
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  )
}
