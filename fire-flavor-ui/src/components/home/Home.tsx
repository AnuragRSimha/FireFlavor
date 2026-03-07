import {useEffect, useState, useRef} from "react";
import {Container, Box} from '@mui/material';
import {keyframes} from "@emotion/react";
import FoodCard from "./FoodCard.tsx";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {type Dish, dish_action, setCurrentDish, setNextDish} from "../../store/slices/home.ts";
import NavBar from "../navBar.tsx";
import {fetchAPI} from "../../utils/fetchAPI.ts";
import { fetchPexelsImageUrl } from "../../utils/fetchPexelsImage.ts";

const tiltFadeAwayToRight = keyframes`
    0% {
        opacity: 1;
        transform: rotate(0deg) translateX(0);
    }
    25% {
        opacity: 0.5;
        transform: rotate(5deg) translateX(600px);
    }
    50% {
        opacity: 0;
        transform: rotate(10deg) translateX(1200px);
    }
    100% {
        opacity: 0;
        transform: rotate(10deg) translateX(1200px);
    }
`;

const tiltFadeAwayToLeft = keyframes`
    0% {
        opacity: 1;
        transform: rotate(0deg) translateX(0);
    }
    25% {
        opacity: 0.5;
        transform: rotate(-5deg) translateX(-600px);
    }
    50% {
        opacity: 0;
        transform: rotate(-10deg) translateX(-1200px);
    }
    100%{
        opacity: 0;
        transform: rotate(-10deg) translateX(-1200px);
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

const fetchDishWithRetry = async (
    endpoint: string,
    payload: Record<string, unknown>,
    authToken: string,
    maxRetries: number = 3
): Promise<Dish | null> => {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await fetchAPI(endpoint, "POST", payload, authToken);
            if (response?.responseBody?.dishName) {
                const imageUrl = await fetchPexelsImageUrl(response.responseBody.dishName);
                return {
                    id: response.responseBody.id,
                    dishName: response.responseBody.dishName,
                    imageUrl,
                    description: response.responseBody.description,
                    ingredients: response.responseBody.ingredients ? response.responseBody.ingredients.split("|") : []
                } as Dish;
            } else {
                console.warn(`Attempt ${attempt}: API returned null or missing dishName, retrying...`);
                if (attempt < maxRetries) {
                    await new Promise(resolve => setTimeout(resolve, 500));
                }
            }
        } catch (error) {
            console.error(`Attempt ${attempt} failed:`, error);
            if (attempt < maxRetries) {
                await new Promise(resolve => setTimeout(resolve, 500));
            }
        }
    }

    console.error(`Failed to fetch dish after ${maxRetries} attempts`);
    return null;
};

function Home() {
    const dispatch = useAppDispatch();
    const [animate, setAnimate] = useState(false);
    const dish_action_state = useAppSelector((state) => state.home.dish_action);
    const current_dish: Dish = useAppSelector((state) => state.home.current_dish);
    const next_dish: Dish = useAppSelector((state) => state.home.next_dish);
    const authToken: string = useAppSelector((state) => state.authToken.token);
    const hasFetched = useRef(false); // Add ref to guard effect
    const animationHandled = useRef(false); // Guard against onAnimationEnd firing multiple times

    // Initial load - only runs once
    // @ts-ignore
    useEffect(() => {
        if (hasFetched.current) return; // Prevent double call in dev/StrictMode
        hasFetched.current = true;

        const loadInitialDishes = async () => {
            const currentDish = await fetchDishWithRetry("get_random_dish", {
                "liked": false,
                "current_dish": ""
            }, authToken);

            if (currentDish) {
                dispatch(setCurrentDish(currentDish));

                const nextDish = await fetchDishWithRetry("get_random_dish", {
                    "liked": false,
                    "current_dish": currentDish.dishName
                }, authToken);

                if (nextDish) {
                    dispatch(setNextDish(nextDish));
                }
            }
        };

        loadInitialDishes();
    },[])

    // Handle dish swiping transitions
    useEffect(() => {
        if (dish_action_state.trigger_animation) {
            animationHandled.current = false; // Reset guard for new animation
        }
        setAnimate(dish_action_state.trigger_animation)
    }, [dish_action_state]);

    return (
        <div>
            <Container sx={{height: '100vh', position: 'relative'}} maxWidth={false}>
                <NavBar />

                {/* Current dish display */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: { xs: '56px', sm: '64px' },
                        inset: 0,
                        zIndex: 0,
                        animation: animate ? `${fadeIn} 2s forwards` : 'none',
                        opacity: animate ? 0 : 1,
                        overflowY: 'auto',
                    }}
                >
                    <FoodCard dish={current_dish} />
                </Box>

                {/* Next dish animation */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: { xs: '56px', sm: '64px' },
                        inset: 0,
                        zIndex: -1,
                        animation: animate
                            ? dish_action_state.liked
                                ? `${tiltFadeAwayToRight} 1s forwards`
                                : `${tiltFadeAwayToLeft} 1s forwards`
                            : 'none',
                            overflowY: 'auto',
                    }}
                    onAnimationEnd={(e) => {
                        // Ignore events bubbling up from child elements (e.g. MUI Button ripple animations)
                        if (e.target !== e.currentTarget) return;
                        // Guard against the handler firing more than once per swipe
                        if (animationHandled.current) return;
                        animationHandled.current = true;

                        // When animation completes, make the next dish the current dish
                        let temp_dish: Dish = current_dish
                        dispatch(setCurrentDish(next_dish));
                        // Reset animation state
                        setAnimate(false);
                        dispatch(dish_action({liked: dish_action_state.liked, trigger_animation: false}));
                        fetchAPI(
                            "likeordislike",
                            "POST",
                            { foodId: temp_dish.id, action: dish_action_state.liked ? "like" : "dislike" },
                            authToken
                        );
                        console.log("Dish ID:", temp_dish.id);
                        fetchDishWithRetry("get_next_dish", {
                            "liked": dish_action_state.liked,
                            "current_dish": temp_dish
                        }, authToken)
                            .then((nextDish) => {
                                if (nextDish) {
                                    console.log("The next dish", nextDish);
                                    dispatch(setNextDish(nextDish));
                                } else {
                                    console.error("Failed to fetch next dish after retries");
                                }
                            })
                            .catch((error) => {
                                console.error("Error fetching next dish:", error);
                            });
                    }}
                >
                    <FoodCard dish={next_dish} />
                </Box>
            </Container>
        </div>
    );
}

export default Home;