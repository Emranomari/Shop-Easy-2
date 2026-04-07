import { AppBar, Toolbar, Button, Badge, Typography, Box} from "@mui/material";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HomeIcon from "@mui/icons-material/Home";
import LoginIcon from "@mui/icons-material/Login";
function Navbar() {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  return (
    <AppBar position="static">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
         <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{ textDecoration: "none", color: "white", fontWeight: "bold" }}
        >
          ShopEasy
        </Typography>
        <Box>
        <Button color="inherit" component={Link} to="/" startIcon={<HomeIcon />}>
          Home
        </Button>

        <Button color="inherit" component={Link} to="/cart" startIcon={<ShoppingCartIcon />}>
  <Badge badgeContent={cart.length} color="error">
    Cart
  </Badge>
</Button>
        {user ? (
          <>
            <span style={{ marginRight: "10px" }}>Hello {user.username}</span>

            <Button color="inherit" onClick={logout}>
              Logout
            </Button>
          </>
        ) : (
          <Button color="inherit" component={Link} to="/login" startIcon={<LoginIcon />}>
            Login
          </Button>
        )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
