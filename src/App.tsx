import React from "react";
import { ThemeProvider, CssBaseline, Box } from "@mui/material";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import WhoWeAre from "./sections/WhoWeAre";
import ContactUs from "./sections/ContactUs";
import theme from "./theme/theme";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import FloatingButtons from "./components/FloatingButtons";

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* normalize styles across browsers */}
      <Box display="flex" flexDirection="column" minHeight="100vh">
        <Header />
        <Box flex="1" display="flex" flexDirection="column">
          <Hero />
          <WhoWeAre />
          <ContactUs />
        </Box>
        <Footer />
        <FloatingButtons />
      </Box>
    </ThemeProvider>
  );
};

export default App;
