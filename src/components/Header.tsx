import { useState } from "react";
import { Button, Drawer, IconButton, List, ListItemButton, ListItemText } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LoginIcon from "@mui/icons-material/Login";
import proXLogo from "../assets/lentes-pro-x.png";
import { LOGIN_URL, NAV_LINKS } from "../constants/links";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand-lockup" href="#hero" aria-label="Pró-Ótica e PRO-X — início">
          <img className="brand-prox" src={proXLogo} alt="Lente PRO-X" />
          <span className="brand-divider" aria-hidden="true" />
          <img className="brand-otica" src="/logo-pro-otica.png" alt="Pró-Ótica Produtos Ópticos" />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {NAV_LINKS.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <Button className="header-login" variant="contained" href={LOGIN_URL} target="_blank" rel="noopener noreferrer" startIcon={<LoginIcon />}>Fazer Login</Button>
        <div className="mobile-menu">
          <IconButton color="primary" aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(true)}><MenuIcon /></IconButton>
        </div>
        <Drawer anchor="right" open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { width: "min(320px, 90vw)" } } }}>
          <div className="drawer-heading"><strong>Menu</strong><IconButton aria-label="Fechar menu" onClick={() => setOpen(false)}><CloseIcon /></IconButton></div>
          <List component="nav" aria-label="Navegação mobile">
            {NAV_LINKS.map(({ label, href }) => (
              <ListItemButton key={href} component="a" href={href} onClick={() => setOpen(false)}><ListItemText primary={label} /></ListItemButton>
            ))}
            <ListItemButton component="a" href={LOGIN_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}><ListItemText primary="Fazer Login" /></ListItemButton>
          </List>
        </Drawer>
      </div>
    </header>
  );
}
