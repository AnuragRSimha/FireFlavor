import {useEffect, useState} from "react";
import {Container, Box} from '@mui/material';
import {keyframes} from "@emotion/react";
import FoodCard from "./FoodCard.tsx";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {type Dish, dish_action, setCurrentDish} from "../../store/slices/home.ts";
import NavBar from "../navBar.tsx";

const tiltFadeAwayToRight = keyframes`
  0% {
    opacity: 1;
    transform: rotate(0deg) translateX(0);
  }
  50% {
    opacity: 0.5;
    transform: rotate(5deg) translateX(600px);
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
  50% {
    opacity: 0.5;
    transform: rotate(-5deg) translateX(-600px);
  }
  100% {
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


    useEffect(() => {
        setAnimate(dish_action_state.trigger_animation)
    }, [dish_action_state]);

    return (
      <div>

        <Container sx={{height: '100vh', position: 'relative'}} maxWidth={false}>
          <NavBar />
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    animation: animate ? `${fadeIn} 1s forwards` : 'none',
                    opacity: animate ? 0 : 1,
                }}
            >
                <FoodCard dish={current_dish}/>
            </Box>

            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                    animation: animate
                        ? dish_action_state.liked
                            ? `${tiltFadeAwayToRight} 1s forwards`
                            : `${tiltFadeAwayToLeft} 1s forwards`
                        : 'none',
                }}
                onAnimationEnd={() => {
                    setAnimate(false);
                    dispatch(dish_action({liked: dish_action_state.liked, trigger_animation: false}));
                    dispatch(setCurrentDish(next_dish));
                }}
            >
                <FoodCard dish={next_dish}/>
            </Box>
        </Container>
      </div>
    );
}

export default Home
