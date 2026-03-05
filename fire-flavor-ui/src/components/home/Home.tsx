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

function Home() {
    const dispatch = useAppDispatch();
    const [animate, setAnimate] = useState(false);
    const dish_action_state = useAppSelector((state) => state.home.dish_action);
    const current_dish: Dish = useAppSelector((state) => state.home.current_dish);
    const next_dish: Dish = useAppSelector((state) => state.home.next_dish);
    const authToken: string = useAppSelector((state) => state.authToken.token);
    const hasFetched = useRef(false); // Add ref to guard effect

    // Initial load - only runs once
    // @ts-ignore
    useEffect(() => {
        if (hasFetched.current) return; // Prevent double call in dev/StrictMode
        hasFetched.current = true;
        fetchAPI("get_random_dish", "POST",
            {
                "liked": false,
                "current_dish": "" // Note: This will be the previous current_dish during animation
            }, authToken)
            .then(async (response) => {
                console.log("Random Dish")
                console.log(response)
                const imageUrl = await fetchPexelsImageUrl(response.responseBody.dishName);
                dispatch(setCurrentDish({
                    id: response.responseBody.id,
                    dishName: response.responseBody.dishName,
                    imageUrl,
                    description: response.responseBody.description,
                    ingredients: response.responseBody.ingredients.split("|")
                } as Dish));
                fetchAPI("get_random_dish", "POST",
                    {
                        "liked": false,
                        "current_dish": response.responseBody.dishName // Note: This will be the previous current_dish during animation
                    }, authToken)
                    .then(async (nextResponse) => {
                        const nextImageUrl = await fetchPexelsImageUrl(nextResponse.responseBody.dishName);
                        dispatch(setNextDish({
                            id: nextResponse.responseBody.id,
                            dishName: nextResponse.responseBody.dishName,
                            imageUrl: nextImageUrl,
                            description: nextResponse.responseBody.description,
                            ingredients: nextResponse.responseBody.ingredients.split("|")
                        } as Dish));
                    })
            })
    },[]) 

    // Handle dish swiping transitions
    useEffect(() => {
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
                    onAnimationEnd={() => {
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
                        fetchAPI("get_next_dish", "POST",
                            {
                                "liked": dish_action_state.liked,
                                "current_dish": temp_dish // Note: This will be the previous current_dish during animation
                            }, authToken)
                            .then(async (nextResponse) => {
                                console.log("The next dish")
                                console.log(nextResponse);
                                const imageUrl = await fetchPexelsImageUrl(nextResponse.responseBody.dishName);
                                dispatch(setNextDish({
                                    dishName: nextResponse.responseBody.dishName,
                                    imageUrl,
                                    description: nextResponse.responseBody.description,
                                    ingredients: nextResponse.responseBody.ingredients.split("|")
                                } as Dish));
                            })
                    }}
                >
                    <FoodCard dish={next_dish} />
                </Box>
            </Container>
        </div>
    );
}

export default Home;