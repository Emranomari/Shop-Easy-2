// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import {
//   Card,
//   CardContent,
//   CardMedia,
//   Typography,
//   CircularProgress,
//   Alert,
//   Button,
// } from "@mui/material";
// import { getProductById } from "../services/api";
// import { useCart } from "../context/CartContext";

// export default function ProductDetail() {
//   const { id } = useParams();

//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const { addToCart } = useCart();

//   useEffect(() => {
//     getProductById(id)
//       .then((response) => {
//         setProduct(response.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError("Failed to load product");
//         setLoading(false);
//       });
//   }, [id]);

//   if (loading) return <CircularProgress />;
//   if (error) return <Alert severity="error">{error}</Alert>;

//   return (
//     <Card>
//       <CardMedia
//         component="img"
//         height="300"
//         image={product.image}
//         alt={product.title}
//         sx={{ objectFit: "contain", p: 2 }}
//       />
//       <CardContent>
//         <Typography variant="h4" gutterBottom>
//           {product.title}
//         </Typography>
//         <Typography variant="body1" paragraph>
//           {product.description}
//         </Typography>
//         <Typography variant="h6" color="primary">
//           ${product.price}
//         </Typography>
//         <Button
//           variant="contained"
//           sx={{ mt: 2 }}
//           onClick={() => addToCart(product)}
//         >
//           Add to Cart
//         </Button>
//       </CardContent>
//     </Card>
//   );
// }
import { data, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Grid,
  Typography,
  CircularProgress,
  Rating,
  Button,
} from "@mui/material";
import { getProductById, getProducts } from "../services/productService";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductById(id).then((data) => {
      setProduct(data);
      setLoading(false);
    });
  }, [id]);

  // useEffect(() => {
  //   fetch(`https://fakestoreapi.com/products/${id}`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setProduct(data);
  //       setLoading(false);
  //     });
  // }, [id]);

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <Grid container spacing={4} padding={4}>
      <Grid item xs={12} md={6}>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: "100%", maxHeight: "400px", objectFit: "contain" }}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <Typography variant="h4">{product.title}</Typography>

        <Typography variant="h6" color="primary" mt={2}>
          ${product.price}
        </Typography>

        <Rating value={product.rating?.rate || 0} precision={0.5} readOnly />

        <Typography mt={2}>{product.description}</Typography>

        <Button
          variant="contained"
          sx={{ mt: 3 }}
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </Button>
      </Grid>
    </Grid>
  );
}

export default ProductDetails;
