import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import {Button, Container, useMediaQuery, useTheme} from "@mui/material";
import { Close, Favorite } from "@mui/icons-material";
import {type Dish, dish_action} from "../../store/slices/home.ts";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {fetchAPI} from "../../utils/fetchAPI.ts";

export default function FoodCard({ dish }: {
    dish?: Dish;
}) {
    const dispatch = useAppDispatch();
    const authToken: string = useAppSelector((state) => state.authToken.token);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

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
        <Container
            sx={{
                padding: { xs: 1, sm: 3, md: 5 },
                height: '100%',
                width: '100%',
                overflowY: 'auto',
            }}
            maxWidth={false}
        >
            <Card sx={{
                height: '100%',
                width: '100%',
                padding: { xs: 1, sm: 2 },
                display: 'flex',
                overflowY: 'auto',
            }}>
                <Grid
                    container
                    direction="row"
                    spacing={2}
                    sx={{ width: '100%', flex: 1 }}
                >
                    {/* Image + Ingredients column */}
                    <Grid
                        size={{ xs: 12, sm: 4 }}
                        sx={{ display: 'flex', flexDirection: 'column' }}
                    >
                        <Card sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography variant={isMobile ? 'h5' : 'h4'} sx={{ padding: { xs: 1, sm: 2 } }}>
                                {dish.dishName}
                            </Typography>
                            <img
                                src={dish.imageUrl}
                                alt={dish.dishName}
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    padding: isMobile ? '6px' : '10px',
                                    maxHeight: isMobile ? '220px' : '300px',
                                    objectFit: 'cover',
                                }}
                            />
                            <div style={{ textAlign: 'left', margin: 2 }}>
                                <Typography variant="body1" sx={{ padding: { xs: 1, sm: 2 } }}>
                                    Ingredients:
                                    <ul style={{ marginTop: 4, paddingLeft: 20 }}>
                                        {dish.ingredients.map((ingredient, index) =>
                                            <li id={`ingredient-${index}`} key={index}>
                                                {ingredient}
                                            </li>
                                        )}
                                    </ul>
                                </Typography>
                            </div>
                        </Card>
                    </Grid>

                    {/* Description + Buttons column */}
                    <Grid
                        size={{ xs: 12, sm: 8 }}
                        sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                    >
                        <Card sx={{
                            textAlign: 'center',
                            margin: { xs: 1, sm: 2 },
                            padding: { xs: 1, sm: 2 },
                            width: '100%',
                            mt: { xs: 0, sm: 10 },
                        }}>
                            <Typography variant="h6" sx={{ padding: { xs: 1, sm: 2 } }}>
                                Description
                            </Typography>
                            <p style={{ padding: '0 8px', margin: 0 }}>
                                {dish.description}
                            </p>
                        </Card>

                        <Grid
                            container
                            direction="row"
                            sx={{
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: 2,
                                mt: 2,
                                mb: { xs: 2, sm: 0 },
                            }}
                        >
                            <Button
                                variant="contained"
                                onClick={() => handleLike(false)}
                                startIcon={<Close />}
                                size={isMobile ? 'medium' : 'large'}
                            >
                                Dislike
                            </Button>
                            <Button
                                variant="contained"
                                onClick={() => handleLike(true)}
                                startIcon={<Favorite />}
                                size={isMobile ? 'medium' : 'large'}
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
