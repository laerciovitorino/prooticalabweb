import React, { useState, useEffect } from "react";
import { Box, Typography, Stack, Paper, Fade } from "@mui/material";

import LentesProX from "../assets/lentes-pro-x.png";
import SteelBlue from "../assets/steel-blue.png";
import SteelGreen from "../assets/steel-green.png";

const Hero: React.FC = () => {
  const logos = [LentesProX, SteelBlue, SteelGreen];
  const [visibleLogos, setVisibleLogos] = useState([false, false, false]);
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    logos.forEach((_, index) => {
      setTimeout(() => {
        setVisibleLogos((prev) => {
          const newState = [...prev];
          newState[index] = true;
          return newState;
        });
      }, index * 500); // 0ms, 500ms, 1000ms delay
    });

    // Show text slightly before logos start appearing
    setTimeout(() => {
      setTextVisible(true);
    }, 200); // Slight delay for elegance
  }, []);

  // Randomized floating parameters per logo
  const floatConfigs = [
    { duration: 3, delay: 0 },
    { duration: 3.5, delay: 0.2 },
    { duration: 4, delay: 0.4 },
  ];

  return (
    <Box
      id="hero"
      sx={{
        minHeight: { xs: "50dvh", sm: "80dvh" },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 4,
        bgcolor: "#E3F2FD"
      }}
    >
      {/* Text above logos */}
      <Fade in={textVisible} timeout={800}>
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            fontWeight: "light",
          }}
        >
          Nossas marcas registradas
        </Typography>
      </Fade>

      {/* Logos */}
      <Stack
        direction="row"
        spacing={{ xs: 2, sm: 4, md: 6 }} // smaller spacing on very small screens
        alignItems="center"
        justifyContent="center"
        flexWrap={"wrap"}
        sx={{ my: { xs: 3, sm: 6 } }} // vertical margin for spacing on mobile
      >
        {logos.map((logo, index) => (
          <Fade key={index} in={visibleLogos[index]} timeout={600}>
            <Paper
              elevation={3}
              sx={{
                borderRadius: "50%",
                width: { xs: 80, sm: 100 }, // smaller size on mobile
                height: { xs: 80, sm: 100 },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": {
                  transform: "scale(1.1)",
                  boxShadow: 6,
                },
                animation: visibleLogos[index]
                  ? `float ${floatConfigs[index].duration}s ease-in-out ${floatConfigs[index].delay}s infinite`
                  : "none",
              }}
            >
              <Box
                component="img"
                src={logo}
                alt={`Logo ${index + 1}`}
                sx={{ width: "70%", height: "70%", objectFit: "contain" }}
              />
            </Paper>
          </Fade>
        ))}
      </Stack>

      {/* Floating animation keyframes */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(20px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(20px); }
          }
        `}
      </style>
    </Box>
  );
};

export default Hero;
