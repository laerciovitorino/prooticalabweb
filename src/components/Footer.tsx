import { useSyncExternalStore } from "react";
import { LOGIN_URL, NAV_LINKS } from "../constants/links";

function subscribeToYear(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
}
const getYear = () => new Date().getFullYear();
const getServerYear = () => null;

export default function Footer() {
  const year = useSyncExternalStore<number | null>(subscribeToYear, getYear, getServerYear);
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div><strong>Pró-Ótica</strong><span>Produtos Ópticos</span></div>
        <nav aria-label="Navegação do rodapé">
          {NAV_LINKS.slice(1).map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer">Fazer Login</a>
        </nav>
        <p>©{year ? ` ${year}` : ""} Pró-Ótica Produtos Ópticos. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
