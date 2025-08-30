import {
  Box,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Grid from "@mui/material/Grid";

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        py: 3,
        px: 2,
        borderTop: "1px solid #ddd",
        bgcolor: "background.paper",
      }}
    >
      <Grid
        container
        alignItems="center"
        justifyContent="space-between"
        sx={{ textAlign: "center" }}
      >
        {/* Left Side: Company Info */}
        <Grid size={12}>
          <Typography variant={isMobile ? "body2" : "h6"} color="text.secondary">
            © {new Date().getFullYear()} Pró-ótica Produtos Ópticos. Todos os
            direitos reservados.
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Footer;
