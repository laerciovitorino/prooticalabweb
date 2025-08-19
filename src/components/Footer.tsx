import {
  Box,
  Typography,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { Instagram, Facebook, WhatsApp } from "@mui/icons-material";

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const socialLinks = [
    {
      icon: <Instagram />,
      href: "https://instagram.com/prooticalab",
      hoverColor: "#E1306C",
    },
    {
      icon: <Facebook />,
      href: "https://facebook.com/prooticalab",
      hoverColor: "#1877F2",
    },
    {
      icon: <WhatsApp />,
      href: "https://wa.me/5511999999999",
      hoverColor: "#25D366",
    },
  ];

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
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Pró-ótica Produtos Ópticos. Todos os
            direitos reservados.
          </Typography>
        </Grid>

        {/* Right Side: Social Links */}
        <Grid
          size={{ xs: 12, sm: 6 }}
          sx={{
            display: "flex",
            justifyContent: isMobile ? "center" : "flex-end",
            gap: 1,
          }}
        >
          {socialLinks.map(({ icon, href, hoverColor }, index) => (
            <IconButton
              key={index}
              component="a"
              href={href}
              target="_blank"
              rel="noopener"
              sx={{
                color: "#555",
                "&:hover": { color: hoverColor },
                transition: "color 0.3s",
              }}
            >
              {icon}
            </IconButton>
          ))}
        </Grid>
      </Grid>
    </Box>
  );
};

export default Footer;
