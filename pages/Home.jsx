import { useEffect, useState } from "react";
import { Box, TextField } from "@mui/material";
import { CircularProgress, Alert } from "@mui/material";
import ProductCard from "../components/ProductCard/ProductCard";
import { getProducts } from "../services/productService";
import { data } from "react-router-dom";
import { Select, MenuItem } from "@mui/material";
import Grid from "@mui/material/Grid";
import { Typography } from "@mui/material";
import ProductSkeleton from "../components/ProductSkeleton/ProductSkeleton";
function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "priceLow") {
      return a.price - b.price;
    }
    if (sortOption === "priceHigh") {
      return b.price - a.price;
    }
    if (sortOption === "rating") {
      return b.rating.rate - a.rating.rate;
    }
    return 0;
  });

  const categories = [
    "all",
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
  ];
  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load products");
        setLoading(false);
      });
  }, []);

 if (loading) {
  return (
    <Grid container spacing={3}>
      {Array.from(new Array(8)).map((_, index) => (
        <Grid item xs={12} sm={6} md={6} lg={3} key={index}>
          <ProductSkeleton />
        </Grid>
      ))}
    </Grid>
  );
}

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Box sx={{ mt: 3 }}>
    <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
      Our Products
    </Typography>
      <Grid container spacing={2} sx={{ mb: 3 }}>
  <Grid item xs={12} md={6}>
    <TextField
      label="Search products"
      variant="outlined"
      fullWidth
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </Grid>

  <Grid item xs={12} md={3}>
    <Select
      fullWidth
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}
    >
      {categories.map((cat) => (
        <MenuItem key={cat} value={cat}>
          {cat}
        </MenuItem>
      ))}
    </Select>
  </Grid>

  <Grid item xs={12} md={3}>
    <Select
      fullWidth
      value={sortOption}
      onChange={(e) => setSortOption(e.target.value)}
    >
      <MenuItem value="">No Sorting</MenuItem>
      <MenuItem value="priceLow">Price: Low to High</MenuItem>
      <MenuItem value="priceHigh">Price: High to Low</MenuItem>
      <MenuItem value="rating">Top Rated</MenuItem>
    </Select>
  </Grid>
</Grid>

      <Grid container spacing={3}>
        {sortedProducts.map((product) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Home;
