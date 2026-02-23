import { Box, Grid, Typography } from "@mui/material"

export default function ErrorPageNotFound() {
    return (
        <div>
            <Box>
                <Grid
                    container
                    spacing={1}
                    size={12}
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "5rem",
                    }}
                >
                    <Typography variant="h1">
                        Oh no! This page doesn't exist!
                    </Typography>
                    <Typography variant="h2">Error 404</Typography>
                </Grid>
            </Box>
        </div>
    )
}
