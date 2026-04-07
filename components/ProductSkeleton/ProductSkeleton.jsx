import { Card, Skeleton, Box } from "@mui/material";

function ProductSkeleton() {
  return (
    <Card sx={{ p: 2 }}>
      <Skeleton variant="rectangular" height={200} />

      <Box sx={{ mt: 2 }}>
        <Skeleton height={30} />
        <Skeleton width="60%" />
        <Skeleton width="40%" />
      </Box>
    </Card>
  );
}

export default ProductSkeleton;