import { CssBaseline, ThemeProvider } from "@mui/material";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import Hero from "./sections/Hero";
import Benefits from "./sections/Benefits";
import Technology from "./sections/Technology";
import Audience from "./sections/Audience";
import Products from "./sections/Products";
import WhoWeAre from "./sections/WhoWeAre";
import ContactUs from "./sections/ContactUs";
import theme from "./theme/theme";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <a className="skip-link" href="#main-content">Ir para o conteúdo</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Benefits />
        <Technology />
        <Audience />
        <Products />
        <WhoWeAre />
        <ContactUs />
      </main>
      <Footer />
      <FloatingButtons />
    </ThemeProvider>
  );
}
