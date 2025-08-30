import React from "react";
import { Box, Typography } from "@mui/material";
import Slider from "react-slick";

// Import your images
import essilor from "../assets/logo-essilor.png";
import hoya from "../assets/logo-hoya.png";
import transitions from "../assets/logo-transitions.png";
import lentesProX from "../assets/lentes-pro-x.png";
import steelBlue from "../assets/steel-blue.png";
import steelGreen from "../assets/steel-green.png";

const WhoWeAre: React.FC = () => {
  const images = [
    essilor,
    hoya,
    transitions,
    lentesProX,
    steelBlue,
    steelGreen,
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 10000, // slow transition (ms)
    autoplay: true,
    autoplaySpeed: 0, // time per slide (ms)
    slidesToShow: 4,
    slidesToScroll: 1,
    cssEase: "linear", // smooth transition
    pauseOnHover: false,
    swipeToSlide: false,
    draggable: false,
    arrows: false, // hide arrows for a clean look
    responsive: [
      {
        breakpoint: 900, // tablets
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 600, // mobile
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <Box
      id="who-we-are"
      sx={{
        minHeight: { xs: "60dvh", sm: "70dvh", md: "70dvh" },
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        px: 4,
        bgcolor: "#f5f5f5",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: { xs: 4, md: 6 },
          mt: { xs: 16, md: 14 },
          textAlign: "center",
          fontWeight: "light",
          fontSize: { xs: "1.7rem", md: "2.3rem" },
        }}
        gutterBottom
      >
        Quem somos
      </Typography>
      <Typography sx={{ maxWidth: 1000, fontSize: { xs: "1.1rem", md: "1.4rem" } }}>
        Nosso laboratório é especializado no fornecimento de lentes para óculos
        em geral, atuando como representante oficial de marcas renomadas, como
        Pro-X, Steel Blue, Steel Green, Transitions e outras referências
        mundiais em qualidade óptica. Trabalhamos com o compromisso de oferecer
        sempre tecnologia de ponta e soluções inovadoras para garantir a melhor
        experiência visual. Além disso, contamos com uma equipe altamente
        qualificada, formada por profissionais experientes e dedicados, que
        acompanham todo o processo com rigor técnico e atenção aos detalhes.
        Nosso objetivo é proporcionar confiança, precisão e excelência em cada
        lente produzida, assegurando a satisfação e o bem-estar visual de nossos
        clientes.
      </Typography>
      <Box sx={{ width: { xs: "100%", md: "60%" }, mt: { xs: 4, md: 10 } }}>
        <Slider {...settings}>
          {images.map((img, index) => (
            <Box
              key={index}
              sx={{ px: 2, mt: { xs: 4, md: 0 }, mb: { xs: 6, md: 8 } }}
            >
              <Box
                component="img"
                src={img}
                alt={`Slide ${index + 1}`}
                sx={{
                  width: { xs: "100%", sm: "80%", md: "100%" },
                  height: { xs: 70, sm: 60, md: 80 },
                  objectFit: "contain",
                  borderRadius: 2,
                }}
              />
            </Box>
          ))}
        </Slider>
      </Box>
    </Box>
  );
};

export default WhoWeAre;
