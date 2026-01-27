import {
  Container,
  Box,
  Typography,
  Button,
  Paper,
  Stack,
  Card,
  CardContent,
  Chip
} from '@mui/material'
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  Refresh as RefreshIcon,
  PlusOne as PlusOneIcon
} from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { increment, decrement, incrementByAmount, reset } from './store/slices/counterSlice'
import Navbar from './components/Navbar'

function App() {
  const count = useAppSelector((state) => state.counter.value)
  const dispatch = useAppDispatch()

  return (
    <>
      <Navbar />
      <Container maxWidth="md">
        <Box sx={{ my: 4 }}>
          <Typography variant="h2" component="h1" gutterBottom align="center" color="primary">
            Vite + React + Redux + Material UI
          </Typography>

          <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
            <Card>
              <CardContent>
                <Typography variant="h4" gutterBottom align="center">
                  Counter Demo
                </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'center', my: 3 }}>
                <Chip
                  label={`Count: ${count}`}
                  color="primary"
                  size="medium"
                  sx={{ fontSize: '1.5rem', padding: 2 }}
                />
              </Box>

                <Stack
                  direction="row"
                  spacing={2}
                  justifyContent="center"
                  sx={{ mt: 3 }}
                  flexWrap="wrap"
                  useFlexGap
                >
                  <Button
                    variant="contained"
                    color="error"
                    startIcon={<RemoveIcon />}
                    onClick={() => dispatch(decrement())}
                  >
                    Decrement
                  </Button>

                  <Button
                    variant="contained"
                    color="success"
                    startIcon={<AddIcon />}
                    onClick={() => dispatch(increment())}
                  >
                    Increment
                  </Button>

                  <Button
                    variant="contained"
                    color="info"
                    startIcon={<PlusOneIcon />}
                    onClick={() => dispatch(incrementByAmount(5))}
                  >
                    +5
                  </Button>

                  <Button
                    variant="outlined"
                    color="secondary"
                    startIcon={<RefreshIcon />}
                    onClick={() => dispatch(reset())}
                  >
                    Reset
                  </Button>
                </Stack>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  align="center"
                  sx={{ mt: 3 }}
                >
                  Edit <code>src/App.tsx</code> and save to test HMR
                </Typography>
              </CardContent>
            </Card>
          </Paper>

          <Typography
            variant="body2"
            color="text.secondary"
            align="center"
            sx={{ mt: 4 }}
          >
            A modern React app with Redux state management and Material UI components
          </Typography>
        </Box>
      </Container>
    </>
  )
}

export default App
