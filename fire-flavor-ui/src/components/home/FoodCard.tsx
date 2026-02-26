// import React from "react";
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import {Button, Container} from "@mui/material";
import { Close, Check, Favorite } from "@mui/icons-material";
import {type Dish, dish_action} from "../../store/slices/home.ts";
import {useAppDispatch} from "../../store/hooks.ts";

export default function FoodCard({ dish }: {
    dish?: Dish;
    // style?: React.CSSProperties | null;
}) {
    const dispatch = useAppDispatch();

    const handleLike = (liked: boolean) => {
        dispatch(dish_action({liked: liked, trigger_animation: true}));
    }

    return (
        <Container sx={{padding: 5, height: '100%', width: '100%'}} maxWidth={false}>
            <Card sx={{height: '100%', width: '100%', padding: 2, display: 'flex'}}>
                <Grid container direction="row" spacing={2} sx={{height: '100%', width: '100%', flex: 1}}>
                    <Grid size={4} sx={{height: '100%', display: 'flex', flexDirection: 'column'}}>
                        <Card sx={{width: '100%', textAlign: 'center', height: '100%'}}>
                            <Typography variant="h4" sx={{padding: 2}}>{dish.dishName}</Typography>
                            <img
                                src={dish.imageUrl}
                                alt={dish.dishName} style={{width: '100%', height: 'auto', padding: "10px"}}/>
                            <div style={{textAlign: 'left', margin: 2}}>
                                <Typography variant="body1" sx={{padding: 2}}>
                                    Ingredients:
                                    <ul>
                                        {dish.ingredients.map((ingredient, index) =>
                                            <li id={`ingredient-${index}`} key={index}>
                                                {ingredient}
                                            </li>)}
                                    </ul>
                                </Typography>
                            </div>
                        </Card>
                    </Grid>
                    <Grid size={8} sx={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <Card sx={{textAlign: 'center', margin: 2, padding: 2, width: '100%', mt: 10}}>
                            <Typography variant="h6" sx={{padding: 2}}>
                                Description
                            </Typography>
                            <p>
                                {dish.description}
                            </p>
                        </Card>
                        <Grid container direction={"row"}
                              sx={{height: '50%', justifyContent: 'center', alignItems: 'center', gap: 2, mt: 2}}>
                            <Button
                                variant="contained"
                                onClick={() => handleLike(false)}
                                startIcon={<Close />}
                            >
                                Dislike
                            </Button>
                            <Button
                                variant="contained"
                                onClick={() => handleLike(true)}
                                startIcon={<Favorite />}
                            >
                                Like
                            </Button>
                        </Grid>
                    </Grid>
                </Grid>
            </Card>
        </Container>
    );
}
