import { useNavigate, useParams } from "react-router-dom"
import { fetchAPI } from "../../utils/fetchAPI"
import type { ApiResponseBody } from "../../types/ApiResponseBody"
import { useAppSelector } from "../../store/hooks"
import { useState, useEffect } from "react"
import type { DishDetail } from "../../types/DishDetail"
import {
  Box,
  CircularProgress,
  Grid,
  IconButton,
  Paper,
  Rating,
  Tooltip,
  Typography,
} from "@mui/material"
import NavBar from "../navBar"
import {
  ArrowBack,
  LocalFireDepartment,
  PendingActions,
} from "@mui/icons-material"
import { fetchPexelsImageUrl } from "../../utils/fetchPexelsImage"

import Accordion from "@mui/material/Accordion"
import AccordionDetails from "@mui/material/AccordionDetails"
import AccordionSummary from "@mui/material/AccordionSummary"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
import MealRating from "./mealRating"
import CookingDialog from "./cookingDialog"

export default function MealDetails() {
  const mealId = useParams().mealId
  const authToken = useAppSelector((state) => state.authToken.token)
  const [errorMessage, setErrorMessage] = useState("")
  const [mealFetchResponse, setMealFetchResponse] =
    useState<ApiResponseBody | null>(null)

  const navigate = useNavigate()

  useEffect(() => {
    if (!mealId) return

    const fetchMeal = async () => {
      try {
        const response = await fetchAPI(
          `getdishbyid/${mealId}`,
          "GET",
          undefined,
          authToken
        )
        if (!response.success || !response.body.data) {
          setErrorMessage(
            response.body.error ??
              response.body.message ??
              "Something went wrong when fetching meal id: " + mealId
          )
          setMealFetchResponse(response)
          return
        }
        const imageUrl = await fetchPexelsImageUrl(response.body.data.dish_name)
        setMealFetchResponse({
          ...response,
          body: {
            ...response.body,
            data: { ...response.body.data, imageUrl },
          },
        })
      } catch (error) {
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong when fetching meal id: " + mealId
        )
      }
    }

    fetchMeal()
  }, [mealId, authToken])

  const mealData: DishDetail | undefined = mealFetchResponse?.body?.data

  const recipeSteps =
    mealData?.recipe.split(". ").map((step, index) => {
      return {
        label: `${step.trim()}`,
        description: "",
      }
    }) ?? []

  if (
    !mealFetchResponse ||
    !mealFetchResponse.success ||
    !mealFetchResponse.body.data ||
    !mealData
  )
    return (
      <Box sx={{ maxWidth: 1200, mx: "auto", px: { xs: 2, sm: 3 }, py: 4 }}>
        <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
          <CircularProgress color="secondary" size={56} />
        </Box>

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
          <PendingActions sx={{ fontSize: 72, color: "secondary.main" }} />
          <Typography variant="body1" color="text.secondary">
            Trying to fetch meal id: {mealId}
          </Typography>
        </Box>
      </Box>
    )

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <NavBar />
      <Box
        sx={{
          pt: 10,
          pb: 3,
          px: { xs: 2, md: 4 },
          background: (theme) =>
            `linear-gradient(135deg, ${theme.palette.secondary.dark} 0%, ${theme.palette.secondary.main} 60%, ${theme.palette.secondary.light} 100%)`,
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

        <Tooltip title="Back to Saved Meals">
          <IconButton
            onClick={() => navigate("/saved")}
            sx={{ color: "rgba(255,255,255,0.8)", mb: 1 }}
          >
            <ArrowBack />
          </IconButton>
        </Tooltip>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Typography variant="h4" fontWeight={700}>
            {mealData.dish_name}
          </Typography>
        </Box>
        <Typography variant="body1" sx={{ opacity: 0.8, mt: 0.5 }}>
          <Grid container spacing={2}>
            <Grid size={6}>
              <Typography variant="body1" sx={{ opacity: 0.8, mt: 0.5 }}>
                {mealData.description}
              </Typography>
            </Grid>
          </Grid>
        </Typography>
      </Box>

      <Paper sx={{ p: 2, m: 2, maxWidth: 1200, mx: "auto" }}>
        <Grid container spacing={2} sx={{ flexWrap: "wrap" }}>
          <Grid
            container
            direction="column"
            spacing={2}
            size={{ xs: 12, md: 6 }}
          >
            <Grid container direction={"column"} spacing={2}>
              <Grid size={12}>
                <Typography variant="body1" sx={{ mt: 0.5 }}>
                  {mealData.imageUrl && (
                    <img
                      src={mealData.imageUrl}
                      alt={mealData.dish_name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "1rem",
                      }}
                    />
                  )}
                </Typography>
              </Grid>
              <Grid container size={12} sx={{ justifyContent: "center" }}>
                <MealRating />
              </Grid>
              <Grid size={12}>
                <Paper sx={{ padding: "1rem" }}>
                  <Typography variant="body1" sx={{ mt: 0.5 }}>
                    Meal type: {mealData.category}
                  </Typography>
                  <Typography variant="body1" sx={{ mt: 0.5 }}>
                    Country of Origin: {mealData.country}
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={12}>
                <Accordion defaultExpanded>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="h6" sx={{ mt: 0.5 }}>
                      Ingredients
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body1" sx={{ mt: 0.5 }}>
                      <ul>
                        {mealData.ingredients
                          .split("|")
                          .map((ingredient, index) => (
                            <li id={`ingredient-${index}`} key={index}>
                              {ingredient.trim()}
                            </li>
                          ))}
                      </ul>
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Grid>
            </Grid>
          </Grid>
          <Grid
            container
            size={{ xs: 12, md: 6 }}
            sx={{
              justifyContent: "center",
              alignItems: "flex-start",
              flexWrap: "wrap",
              direction: "column",
            }}
          >
            <Paper sx={{ padding: "1rem" }}>
              <Typography variant="h6" sx={{ mt: 0.5 }}>
                Recipe
              </Typography>
              <CookingDialog steps={recipeSteps} />
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  )
}
