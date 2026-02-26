import React, {useState} from "react";
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import {Button, Container} from "@mui/material";
import {dish_action} from "../../store/slices/home.ts";
import {useAppDispatch} from "../../store/hooks.ts";

export default function FoodCard({ style }: { style?: React.CSSProperties }) {
    const dispatch = useAppDispatch();
    const [dishName, setDishName] = useState('Spaghetti Carbonara');

    const handleLike = (liked: boolean) => {
        dispatch(dish_action({liked: liked, trigger_animation: true}));
    }
    return (
        <Container sx={{padding: 5, height: '100%', width: '100%'}} style={style} maxWidth={false}>
            <Card sx={{height: '100%', width: '100%', padding: 2, display: 'flex'}}>
                <Grid container direction="row" spacing={2} sx={{height: '100%', width: '100%', flex: 1}}>
                    <Grid size={4} sx={{height: '100%', display: 'flex', flexDirection: 'column'}}>
                        <Card sx={{width: '100%', textAlign: 'center', height: '100%'}}>
                            <Typography variant="h4" sx={{padding: 2}}>{dishName}</Typography>
                            <img
                                src="https://static01.nyt.com/images/2021/02/14/dining/carbonara-horizontal/carbonara-horizontal-threeByTwoMediumAt2X-v2.jpg?quality=75&auto=webp"
                                alt={dishName} style={{width: '100%', height: 'auto', padding: "10px"}}/>
                            <div style={{textAlign: 'left', margin: 2}}>
                                <Typography variant="body1" sx={{padding: 2}}>
                                    Ingredients:
                                    <ul>
                                        <li>200g spaghetti</li>
                                        <li>100g pancetta</li>
                                        <li>2 large eggs</li>
                                        <li>50g Pecorino Romano cheese, grated</li>
                                        <li>50g Parmesan cheese, grated</li>
                                        <li>2 cloves garlic, peeled and left whole</li>
                                        <li>Salt and freshly ground black pepper, to taste</li>
                                    </ul>
                                </Typography>
                            </div>
                        </Card>
                    </Grid>
                    <Grid size={8} sx={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <Card sx={{ textAlign: 'center', margin: 2, padding: 2, width: '100%', mt: 10}}>
                            <Typography variant="h6" sx={{padding: 2}}>
                                Description
                            </Typography>
                            <p>
                                Spaghetti Carbonara is a classic Italian pasta dish that originated in Rome. It
                                is made with simple ingredients, yet it delivers a rich and creamy flavor. The
                                dish typically consists of spaghetti tossed with a sauce made from eggs, cheese
                                (Pecorino Romano and Parmesan), pancetta (or guanciale), and garlic. The heat
                                from the pasta cooks the eggs, creating a silky sauce that coats each strand of
                                spaghetti. It's a comforting and satisfying meal that is loved by many around
                                the world.
                            </p>
                        </Card>
                        <Grid container direction={"row"} sx={{height: '50%', justifyContent: 'center', alignItems: 'center', gap: 2, mt: 2}}>
                            <Button variant="contained" onClick={() => handleLike(false)}>Dislike</Button>
                            <Button variant="contained" onClick={() => handleLike(true)}>Like</Button>
                        </Grid>
                    </Grid>
                </Grid>
            </Card>
        </Container>
    );
}
