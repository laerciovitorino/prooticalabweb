import React from "react";
import { Fab, Box } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";

const FloatingButtons: React.FC = () => {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 24,
        right: 24,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        zIndex: 1300, // keep above everything
      }}
    >
      {/* WhatsApp */}
      <Fab
        sx={{
          height: { xs: 60, md: 70 },
          width: { xs: 60, md: 70 },
          bgcolor: "#25D366",
          color: "white",
          "&:hover": { bgcolor: "#20b358" },
        }}
        aria-label="WhatsApp"
        href="https://wa.me/+558386549306"
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon sx={{ height: { xs: 30, md: 40 }, width: { xs: 30, md: 40 } }} />
      </Fab>

      {/* Instagram */}
      <Fab
        sx={{
          height: { xs: 60, md: 70 },
          width: { xs: 60, md: 70 },
          bgcolor: "#E1306C",
          color: "white",
          "&:hover": { bgcolor: "#c13584" },
        }}
        aria-label="Instagram"
        href="https://www.instagram.com/prootica_produtosopticos"
        target="_blank"
        rel="noopener noreferrer"
      >
        <InstagramIcon sx={{ height: { xs: 30, md: 40 }, width: { xs: 30, md: 40 } }} />
      </Fab>
    </Box>
  );
};

export default FloatingButtons;
