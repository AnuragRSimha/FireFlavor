import {Container} from '@mui/material'
import FoodCard from "./FoodCard.tsx";

function Home() {
    return (
        <Container sx={{height: '100vh'}} maxWidth={false}>
            <FoodCard />
        </Container>
    )
}

export default Home
