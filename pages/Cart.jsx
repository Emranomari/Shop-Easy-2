// import {
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   Button,
//   Divider,
// } from "@mui/material";
// import { Add, Remove, Delete } from "@mui/icons-material";
// import { useCart } from "../context/CartContext";

// export default function Cart() {
//   const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

//   if (items.length === 0) {
//     return (
//       <Typography variant="h5">
//         Your cart is empty.
//       </Typography>
//     );
//   }

//   return (
//     <>
//       <Typography variant="h4" gutterBottom>
//         Shopping Cart
//       </Typography>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Product</TableCell>
//               <TableCell>Price</TableCell>
//               <TableCell>Quantity</TableCell>
//               <TableCell>Total</TableCell>
//               <TableCell />
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {items.map((item) => (
//               <TableRow key={item.id}>
//                 <TableCell>{item.title}</TableCell>

//                 <TableCell>${item.price}</TableCell>

//                 <TableCell>
//                   <IconButton
//                     onClick={() =>
//                       updateQuantity(item.id, Math.max(item.quantity - 1, 1))
//                     }
//                   >
//                     <Remove />
//                   </IconButton>

//                   {item.quantity}

//                   <IconButton
//                     onClick={() =>
//                       updateQuantity(item.id, item.quantity + 1)
//                     }
//                   >
//                     <Add />
//                   </IconButton>
//                 </TableCell>

//                 <TableCell>
//                   ${(item.price * item.quantity).toFixed(2)}
//                 </TableCell>

//                 <TableCell>
//                   <IconButton onClick={() => removeFromCart(item.id)}>
//                     <Delete />
//                   </IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <Divider sx={{ my: 3 }} />

//       <Typography variant="h6">
//         Total: ${totalPrice.toFixed(2)}
//       </Typography>

//       <Button variant="contained" sx={{ mt: 2 }}>
//         Checkout
//       </Button>
//     </>
//   );
// }
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import {
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Grid,
} from "@mui/material";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  if (cart.length === 0) {
    return <Typography variant="h5">Cart is empty</Typography>;
  }

  return (
    <Grid container spacing={3} padding={3}>
      {cart.map((product) => (
        <Grid item xs={12} md={6} key={product.id}>
          <Card sx={{ display: "flex" }}>
            <CardMedia
              component="img"
              image={product.image}
              sx={{ width: 120 }}
            />

            <CardContent>
              <Typography variant="h6">{product.title}</Typography>

              <Typography color="primary">${product.price}</Typography>

              <Button
                variant="outlined"
                color="error"
                sx={{ mt: 1 }}
                onClick={() => removeFromCart(product.id)}
              >
                Remove
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default Cart;
