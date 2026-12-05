import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Button } from "@mui/material";
import criancas from "../assets/lentes-criancas.webp";
import jovens from "../assets/lentes-jovens.webp";
import adultos from "../assets/lentes-adultos.webp";
import melhorIdade from "../assets/lentes-melhor-idade.webp";
import "./Products.css";

const audiences = [
  {
    name: "Crianças",
    image: criancas,
    alt: "Criança sorrindo com óculos de grau",
    description: "Para acompanhar as descobertas, o aprendizado e as brincadeiras do dia a dia.",
  },
  {
    name: "Jovens",
    image: jovens,
    alt: "Jovem sorrindo com óculos de grau",
    description: "Para a rotina de estudos, trabalho e atividades digitais.",
  },
  {
    name: "Adultos",
    image: adultos,
    alt: "Homem adulto sorrindo com óculos de grau",
    description: "Para diferentes atividades, compromissos e necessidades visuais.",
  },
  {
    name: "Melhor idade",
    image: melhorIdade,
    alt: "Mulher idosa sorrindo com óculos de grau",
    description: "Para valorizar o conforto visual e a qualidade de vida em cada momento.",
  },
];

export default function Products() {
  return (
    <section id="products" className="products section" aria-labelledby="products-title">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Nossas lentes</span>
          <h2 id="products-title">Soluções para <span>cada fase da vida</span></h2>
          <p>Conheça possibilidades de lentes para diferentes idades e estilos de vida.</p>
        </div>
        <div className="product-grid audience-products-grid">
          {audiences.map(audience => (
            <article className="product-card" key={audience.name}>
              <img src={audience.image} alt={audience.alt} loading="lazy" width={800} height={600} />
              <div className="product-content">
                <h3>{audience.name}</h3>
                <p>{audience.description}</p>
                <Button
                  href="#contact-us"
                  aria-label={`Saiba mais sobre lentes para ${audience.name.toLowerCase()}`}
                  endIcon={<ArrowForwardIcon />}
                  sx={{ alignSelf: "flex-start", px: 0 }}
                >
                  Saiba mais
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
