import {Box, Button, Card, Container, Stack, Typography} from '@mui/material'
import {Link} from 'react-router-dom'

function Home() {
    return (
        <Container>
            <Box sx={{my: 4}}>
                <Typography variant="h2" component="h1" gutterBottom align="center" color="primary">
                    Welcome to Fire Flavour
                </Typography>
                <Typography variant="body1" align="center" sx={{mt: 2}}>
                    Your meal planning companion
                </Typography>
                <Stack direction="row" spacing={2} justifyContent="center" sx={{mt: 4}}>
                    <Button variant="contained" component={Link} to="/login">
                        Login
                    </Button>
                </Stack>
            </Box>
        </Container>
    )
}

export default Home
