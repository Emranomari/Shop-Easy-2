import { Typography, Box, Button } from "@mui/material";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <Box
      sx={{
        height: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: 2,
      }}
    >
      <Typography variant="h3" fontWeight={"bold"}>
        404
      </Typography>
      <Typography variant="h6" color="text.secondary">
        Oops ! The page you are looking for does not exist.
      </Typography>
      <Button variant="contained" component={Link} to="/">
        Go Back Home
      </Button>
    </Box>
  );
}
export default NotFound;
