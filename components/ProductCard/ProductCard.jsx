import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Rating,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "0.3s",
        "&:hover": {
          transform: "scale(1.03)",
          boxShadow: 6,
        },
      }}
    >
      <CardMedia
        component="img"
        image={product.image}
        alt={product.title}
        sx={{
          height: 200,
          objectFit: "contain",
          p: 2,
          backgroundColor: "#fafafa",
        }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
          <Typography
          variant="body1"
          sx={{
            fontWeight: "bold",
            height: 48,
            overflow: "hidden",
          }}
        >
          {product.title}
        </Typography>
          <Rating
          value={product.rating.rate}
          precision={0.1}
          readOnly
          size="small"
        />

        <Typography variant="h6"color="primary" sx={{ mt: 1, fontWeight: "bold" }}>
          ${product.price}
        </Typography>

      </CardContent>

      <Box sx={{ mt: "auto", p: 2 }}>
        <Button
          variant="contained"
          fullWidth
          component={Link}
          to={`/product/${product.id}`}
        >
          View Details
        </Button>
      </Box>
    </Card>
  );
}

export default ProductCard;

// import {
//   Card,
//   CardMedia,
//   CardContent,
//   Typography,
//   Button,
//   Rating,
//   Box,
// } from "@mui/material";
// import { Link } from "react-router-dom";

// function ProductCard({ product }) {
//   return (
//     <Card
//       sx={{
//         height: "100%",
//         display: "flex",
//         flexDirection: "column",
//         transition: "0.3s",
//         "&:hover": {
//           transform: "scale(1.03)",
//           boxShadow: 6,
//         },
//       }}
//     >
//       <CardMedia
//         component="img"
//         image={product.image}
//         alt={product.title}
//         sx={{
//           height: 200,
//           objectFit: "contain",
//           p: 2,
//           backgroundColor: "#fafafa",
//         }}
//       />

//       <CardContent sx={{ flexGrow: 1 }}>
//         <Typography
//           variant="body1"
//           sx={{
//             fontWeight: "bold",
//             height: 48,
//             overflow: "hidden",
//           }}
//         >
//           {product.title}
//         </Typography>

//         <Rating
//           value={product.rating.rate}
//           precision={0.1}
//           readOnly
//           size="small"
//         />

//         <Typography
//           variant="h6"
//           color="primary"
//           sx={{ mt: 1, fontWeight: "bold" }}
//         >
//           ${product.price}
//         </Typography>
//       </CardContent>

//       <Box sx={{ p: 2 }}>
//         <Button
//           fullWidth
//           variant="contained"
//           component={Link}
//           to={`/product/${product.id}`}
//         >
//           View Details
//         </Button>
//       </Box>
//     </Card>
//   );
// }

// export default ProductCard;