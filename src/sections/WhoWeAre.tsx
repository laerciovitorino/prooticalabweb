import React from "react";
import { Box, Typography } from "@mui/material";
import Slider from "react-slick";

// Import your images
import essilor from "../assets/logo-essilor.png";
import hoya from "../assets/logo-hoya.png";
import transitions from "../assets/logo-transitions.png";
import younger from "../assets/logo-younger.png";
import zeiss from "../assets/logo-zeiss.png";

const WhoWeAre: React.FC = () => {
  const images = [essilor, hoya, transitions, younger, zeiss];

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
        breakpoint: 900,    // tablets
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 600,    // mobile
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <Box
      id="who-we-are"
      sx={{
        minHeight: { xs: "60dvh", sm: "80dvh", md: "90dvh" },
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
        sx={{ mb: 4, textAlign: "center", fontWeight: "light" }}
        gutterBottom
      >
        Quem somos
      </Typography>
      <Typography variant="body2" sx={{ maxWidth: 700 }}>
        Nosso laboratório é especializado no fornecimento de lentes para óculos
        em geral, atuando como representante oficial de marcas renomadas, como
        Zeiss, Transitions e outras referências mundiais em qualidade óptica.
        Trabalhamos com o compromisso de oferecer sempre tecnologia de ponta e
        soluções inovadoras para garantir a melhor experiência visual. Além
        disso, contamos com uma equipe altamente qualificada, formada por
        profissionais experientes e dedicados, que acompanham todo o processo
        com rigor técnico e atenção aos detalhes. Nosso objetivo é proporcionar
        confiança, precisão e excelência em cada lente produzida, assegurando a
        satisfação e o bem-estar visual de nossos clientes.
      </Typography>
      <Box sx={{ width: { xs: "100%", md: "60%" }, mt: 6 }}>
        <Slider {...settings}>
          {images.map((img, index) => (
            <Box key={index} sx={{ px: 2 }}>
              <Box
                component="img"
                src={img}
                alt={`Slide ${index + 1}`}
                sx={{
                  width: { xs: "100%", sm: "80%", md: "100%" },
                  height: { xs: 90, sm: 60, md: 80 },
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
