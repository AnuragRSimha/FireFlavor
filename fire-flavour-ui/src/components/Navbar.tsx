import {
  AppBar,
  Toolbar,
  Typography,
  IconButton
} from '@mui/material';
import { Menu as MenuIcon, Brightness4, Brightness7 } from '@mui/icons-material';

interface NavbarProps {
  onThemeToggle?: () => void;
  isDarkMode?: boolean;
}

export default function Navbar({ onThemeToggle, isDarkMode = false }: NavbarProps) {
  return (
    <AppBar position="static">
      <Toolbar>
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="menu"
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Fire Flavour
        </Typography>

        {onThemeToggle && (
          <IconButton color="inherit" onClick={onThemeToggle}>
            {isDarkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        )}
      </Toolbar>
    </AppBar>
  );
}
