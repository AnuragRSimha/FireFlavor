import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import {Button, Container} from "@mui/material";
import { Close, Favorite } from "@mui/icons-material";
import {type Dish, dish_action} from "../../store/slices/home.ts";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {fetchAPI} from "../../utils/fetchAPI.ts";

export default function FoodCard({ dish }: {
    dish?: Dish;
}) {
    const dispatch = useAppDispatch();
    const authToken: string = useAppSelector((state) => state.authToken.token);

    const handleLike = async (liked: boolean) => {
        console.log(dish?.imageUrl);
        dispatch(dish_action({liked: liked, trigger_animation: true}));
        console.log(`User ${liked ? "liked" : "disliked"} dish:`, dish.id);
        if (dish?.id && authToken) {
            const result = await fetchAPI(
                "likeordislike",
                "POST",
                { foodId: dish.id, action: liked ? "like" : "dislike" },
                authToken
            );
            console.log("Like/dislike result:", result);
            if (!result.success) {
                console.error("Failed to save like/dislike:", result.body.error ?? result.body.message);
            }
        }
    };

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
