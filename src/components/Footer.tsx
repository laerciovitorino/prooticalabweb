import {
  Box,
  Typography,
  IconButton,
  Grid,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Instagram, Facebook, WhatsApp } from "@mui/icons-material";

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
        direction={isMobile ? "column" : "row"}
        alignItems="center"
        justifyContent="space-between"
        spacing={isMobile ? 2 : 0}
        sx={{ textAlign: isMobile ? "center" : "left" }}
      >
        {/* Left Side: Company Info */}
        <Grid item xs={12} sm={6}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Pró-ótica Produtos Ópticos. Todos os
            direitos reservados.
          </Typography>
        </Grid>

        {/* Right Side: Social Links */}
        <Grid
          item
          xs={12}
          sm={6}
          sx={{
            display: "flex",
            justifyContent: isMobile ? "center" : "flex-end",
            gap: 1,
          }}
        >
          <Box>
            <IconButton
              component="a"
              href="https://instagram.com/prooticalab"
              target="_blank"
              rel="noopener"
              sx={{
                color: "#555", // default icon color
                "&:hover": { color: "#E1306C" }, // Instagram pink
                transition: "color 0.3s",
              }}
            >
              <Instagram />
            </IconButton>
            <IconButton
              component="a"
              href="https://facebook.com/prooticalab"
              target="_blank"
              rel="noopener"
              sx={{
                color: "#555", // default icon color
                "&:hover": { color: "#1877F2" }, // Facebook blue
                transition: "color 0.3s",
              }}
            >
              <Facebook />
            </IconButton>
            <IconButton
              component="a"
              href="https://wa.me/5511999999999" // replace with your WhatsApp number
              target="_blank"
              rel="noopener"
              sx={{
                color: "#555",
                "&:hover": { color: "#25D366" }, // WhatsApp green
                transition: "color 0.3s",
              }}
            >
              <WhatsApp />
            </IconButton>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Footer;
