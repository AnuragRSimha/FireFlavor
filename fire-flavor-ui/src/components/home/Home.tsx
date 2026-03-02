import {useEffect, useState, useCallback} from "react";
import {Container, Box, CircularProgress, Typography} from '@mui/material';
import {keyframes} from "@emotion/react";
import FoodCard from "./FoodCard.tsx";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {type Dish, dish_action, setCurrentDish, setNextDish} from "../../store/slices/home.ts";
import NavBar from "../navBar.tsx";
import {fetchAPI} from "../../utils/fetchAPI.ts";

const tiltFadeAwayToRight = keyframes`
  0% {
    opacity: 1;
    transform: rotate(0deg) translateX(0);
  }
  50% {
    opacity: 0.5;
    transform: rotate(5deg) translateX(50vw);
  }
  100% {
    opacity: 0;
    transform: rotate(10deg) translateX(100vw);
  }
`;

const tiltFadeAwayToLeft = keyframes`
  0% {
    opacity: 1;
    transform: rotate(0deg) translateX(0);
  }
  50% {
    opacity: 0.5;
    transform: rotate(-5deg) translateX(-50vw);
  }
  100% {
    opacity: 0;
    transform: rotate(-10deg) translateX(-100vw);
  }
`;

const fadeIn = keyframes`
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
`;

const PEXELS_API_KEY = "08TQEB7vBpmDzEIgNaRXuggRZI5q5j8SqvbRWdEup0aekIWIxBP34yts";

async function fetchPexelsImageUrl(dishName: string): Promise<string> {
    try {
        const res = await fetch(
            `https://api.pexels.com/v1/search?query=${encodeURIComponent(dishName + " food")}&per_page=1&orientation=landscape`,
            { headers: { Authorization: PEXELS_API_KEY } }
        );
        if (!res.ok) return "";
        const json = await res.json();
        return json?.photos?.[0]?.src?.large ?? "";
    } catch {
        return "";
    }
}

function mapResponseToDish(data: any, imageUrl: string): Dish {
    return {
        id: data.id,
        dishName: data.dish_name,
        description: data.description,
        imageUrl,
        ingredients: typeof data.ingredients === "string"
            ? data.ingredients.split("|").map((s: string) => s.trim()).filter(Boolean)
            : (data.ingredients ?? []),
        category: data.category,
        country: data.country,
        recipe: data.recipe,
    };
}

function Home() {
    const dispatch = useAppDispatch();
    const [animate, setAnimate] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const dish_action_state = useAppSelector((state) => state.home.dish_action);
    const current_dish: Dish = useAppSelector((state) => state.home.current_dish);
    const next_dish: Dish = useAppSelector((state) => state.home.next_dish);
    const authToken: string = useAppSelector((state) => state.authToken.token);

    const fetchRandomDish = useCallback(async (): Promise<Dish | null> => {
        const result = await fetchAPI("randomdish", "GET", undefined, authToken);
        if (!result.success) {
            console.error("Failed to fetch random dish:", result.body.error);
            return null;
        }
        const data = result.body.data;
        const imageUrl = await fetchPexelsImageUrl(data.dish_name);
        return mapResponseToDish(data, imageUrl);
    }, [authToken]);

    useEffect(() => {
        const loadInitialDishes = async () => {
            setLoading(true);
            setError(null);
            try {
                const [first, second] = await Promise.all([
                    fetchRandomDish(),
                    fetchRandomDish(),
                ]);
                if (!first || !second) {
                    setError("Could not load dishes. Please try again later.");
                    return;
                }
                dispatch(setCurrentDish(first));
                dispatch(setNextDish(second));
            } catch (e) {
                setError("Could not load dishes. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        loadInitialDishes();
    }, []);

    useEffect(() => {
        setAnimate(dish_action_state.trigger_animation);
    }, [dish_action_state]);

    const handleAnimationEnd = async () => {
        setAnimate(false);
        dispatch(dish_action({liked: dish_action_state.liked, trigger_animation: false}));
        dispatch(setCurrentDish(next_dish));
        const newDish = await fetchRandomDish();
        if (newDish) {
            dispatch(setNextDish(newDish));
        }
    };

    if (loading) {
        return (
            <div>
                <Container
                    sx={{
                        minHeight: '100vh',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        px: { xs: 2, sm: 3 },
                    }}
                    maxWidth={false}
                >
                    <NavBar />
                    <CircularProgress color="primary" size={56} />
                    <Typography variant="body1" sx={{ mt: 2, color: 'text.secondary' }}>
                        Finding something delicious…
                    </Typography>
                </Container>
            </div>
        );
    }

    if (error) {
        return (
            <div>
                <Container
                    sx={{
                        minHeight: '100vh',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        px: { xs: 2, sm: 3 },
                    }}
                    maxWidth={false}
                >
                    <NavBar />
                    <Typography variant="h5" color="error">{error}</Typography>
                </Container>
            </div>
        );
    }

    return (
        <div>
            <Container
                sx={{
                    minHeight: '100vh',
                    position: 'relative',
                    overflow: 'hidden',
                    px: { xs: 0, sm: 2, md: 3 },
                }}
                maxWidth={false}
            >
                <NavBar />
                {/* Background card (next dish fading in) */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: { xs: '56px', sm: '64px' },
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 0,
                        animation: animate ? `${fadeIn} 1s forwards` : 'none',
                        opacity: animate ? 0 : 1,
                        overflowY: 'auto',
                    }}
                >
                    <FoodCard dish={current_dish} />
                </Box>

                {/* Foreground card (current dish animating away) */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: { xs: '56px', sm: '64px' },
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 1,
                        animation: animate
                            ? dish_action_state.liked
                                ? `${tiltFadeAwayToRight} 1s forwards`
                                : `${tiltFadeAwayToLeft} 1s forwards`
                            : 'none',
                        overflowY: 'auto',
                    }}
                    onAnimationEnd={handleAnimationEnd}
                >
                    <FoodCard dish={next_dish} />
                </Box>
            </Container>
        </div>
    );
}

export default Home;
