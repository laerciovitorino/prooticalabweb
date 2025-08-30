import React from "react";
import { Box, Typography } from "@mui/material";
import Slider from "react-slick";

import ProXDigital from "../assets/pro-x-digital-1080x1080.png";
import ProXKid from "../assets/pro-x-kid-1080x1080.png";
import ProXPrecision from "../assets/pro-x-precision-1080x1080.png";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Hero: React.FC = () => {
  // Slide data with content for each image
  const slideData = [
    {
      image: ProXDigital,
      title: "PROTEÇÃO PARA OS OLHOS NA ERA DIGITAL",
      subtitle: "Tecnologia avançada que protege sua visão durante o uso prolongado de dispositivos digitais",
    },
    {
      image: ProXKid,
      title: "O FUTURO DELES MERECE UM OLHAR PROTEGIDO",
      subtitle: "Lentes especialmente desenvolvidas para proteger a visão das crianças no mundo digital",
    },
    {
      image: ProXPrecision,
      title: "PRECISÃO QUE SE VÊ NO DETALHE!",
      subtitle: "Tecnologia de ponta que oferece clareza excepcional e proteção premium para seus olhos",
    }
  ];

  // Carousel config
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000, // Increased for better readability
    cssEase: "ease-in-out",
    arrows: false,
  };

  return (
    <Box
      id="hero"
      sx={{
        width: "100%",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background 0.8s ease-in-out",
        pb: { xs: 2, sm: 3, md: 4 },
      }}
    >
      {/* Carousel */}
      <Box sx={{ width: "100%" }}>
        <Slider {...settings}>
          {slideData.map((slide, i) => (
            <Box key={i}>
              {/* 16:9 Banner Container - No border radius or box shadow */}
              <Box
                sx={{
                  width: "100%",
                  aspectRatio: "16/9",
                  position: "relative",
                  overflow: "hidden",
                  height: { xs: "70dvh", sm: "80dvh", md: "90dvh" },
                }}
              >
                {/* Blurred Background Image */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: `url(${slide.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    filter: "blur(15px) brightness(0.3)",
                    transform: "scale(1.1)",
                    width: "100vw",
                  }}
                />

                {/* Gradient Overlay */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.2) 100%)`,
                  }}
                />

                {/* Content Container */}
                <Box
                  sx={{
                    position: "relative",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    zIndex: 2,
                  }}
                >
                  {/* Left Side - Text Content */}
                  <Box
                    sx={{
                      flex: 1,
                      px: { xs: 3, sm: 4, md: 6, lg: 8 },
                      maxWidth: { xs: "100%", md: "55%" },
                    }}
                  >
                    <Typography
                      variant="h2"
                      sx={{
                        color: "white",
                        fontWeight: "bold",
                        fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem", lg: "3rem" },
                        lineHeight: 1.2,
                        mb: 2,
                        textShadow: "2px 2px 4px rgba(0,0,0,0.7)",
                      }}
                    >
                      {slide.title}
                    </Typography>
                    
                    <Typography
                      variant="body1"
                      sx={{
                        color: "rgba(255,255,255,0.9)",
                        fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
                        mb: 3,
                        textShadow: "1px 1px 2px rgba(0,0,0,0.7)",
                        lineHeight: 1.5,
                      }}
                    >
                      {slide.subtitle}
                    </Typography>
                  </Box>

                  {/* Right Side - Main Image */}
                  <Box
                    sx={{
                      flex: 1,
                      height: "100%",
                      display: { xs: "none", md: "flex" },
                      alignItems: "center",
                      justifyContent: "center",
                      pr: { md: 4, lg: 6 },
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        height: "85%",
                        maxWidth: "400px",
                        width: "100%",
                      }}
                    >
                      <Box
                        component="img"
                        src={slide.image}
                        alt={slide.title}
                        sx={{
                          height: "100%",
                          width: "100%",
                          objectFit: "contain",
                          filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.4))",
                          transition: "transform 0.3s ease",
                          "&:hover": {
                            transform: "scale(1.02)",
                          },
                        }}
                      />
                    </Box>
                  </Box>
                </Box>

                {/* Mobile Image Overlay */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "40%",
                    height: "100%",
                    display: { xs: "block", md: "none" },
                    opacity: 0.3,
                  }}
                >
                  <Box
                    component="img"
                    src={slide.image}
                    alt={slide.title}
                    sx={{
                      height: "100%",
                      width: "100%",
                      objectFit: "contain",
                    }}
                  />
                </Box>
              </Box>
            </Box>
          ))}
        </Slider>
      </Box>
    </Box>
  );
};

export default Hero;