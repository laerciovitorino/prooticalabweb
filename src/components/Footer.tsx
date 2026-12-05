import { LOGIN_URL, NAV_LINKS } from "../constants/links";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div><strong>Pró-Ótica</strong><span>Produtos Ópticos</span></div>
        <nav aria-label="Navegação do rodapé">
          {NAV_LINKS.slice(1).map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer">Fazer Login</a>
        </nav>
        <p>© {new Date().getFullYear()} Pró-Ótica Produtos Ópticos. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
