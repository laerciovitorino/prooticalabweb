import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  useTheme,
  useMediaQuery,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-scroll";

const Header: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // sm = <600px

  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setDrawerOpen(false); // close drawer on link click
  };

  const navLinks = [
    { label: "Quem somos", id: "who-we-are" },
    { label: "Contato", id: "contact-us" },
  ];

  return (
    <>
      <AppBar position="sticky" color="primary">
        <Toolbar>
          {/* Logo / Title */}
          <Box
            sx={{
              flexGrow: 1,
              mr: 2,
              mt: 1,
              textDecoration: "none",
              cursor: "pointer",
            }}
            component={Link}
            to="hero"
            smooth={true}
            duration={500}
            offset={-70} // adjust for header height
          >
            <img
              src="/logo-pro-otica.png"
              alt="Pró-ótica Logo"
              style={{ height: 70, width: "auto" }}
            />
          </Box>
          {/* Desktop Nav */}
          {!isMobile && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {navLinks.map((link) => (
                <Button
                  key={link.id}
                  onClick={() => handleScroll(link.id)}
                  sx={{
                    fontWeight: 600,
                    fontSize: "1.2rem",
                    textTransform: "none",
                    border: "none",
                    outline: "none",
                    bgcolor: "transparent",
                    color: "inherit",
                    "&:hover": {
                      color: "rgba(255, 255, 255, 0.8)", // light hover effect
                    },
                    "&:focus": {
                      outline: "none",
                    },
                  }}
                >
                  {link.label}
                </Button>
              ))}
              <Button
                component="a"
                variant="contained"
                sx={{
                  ml: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "1rem",
                  bgcolor: theme.palette.secondary.main,
                  color: "#fff",
                  "&:hover": {
                    bgcolor: "rgba(0, 0, 50, 0.9)", // brighter hover
                    color: "#fff",
                  },
                }}
                onClick={() => setLoginDialogOpen(true)}
              >
                Fazer Login
              </Button>
            </Box>
          )}

          {/* Mobile Hamburger */}
          {isMobile && (
            <IconButton
              color="inherit"
              edge="end"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Drawer for mobile nav */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: { backgroundColor: theme.palette.primary.main },
          },
        }}
      >
        <Box sx={{ width: 250, mt: 2 }}>
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.id} disablePadding>
                <ListItemButton onClick={() => handleScroll(link.id)}>
                  <ListItemText
                    primary={link.label}
                    slotProps={{
                      primary: {
                        sx: { fontWeight: 600, fontSize: "1.2rem", color: "#fff" },
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem disablePadding>
              <ListItemButton
                component="a"
                onClick={() => setLoginDialogOpen(true)}
                sx={{
                  "&:hover": {
                    bgcolor: theme.palette.secondary.light,
                  },
                }}
              >
                <ListItemText
                  primary="Fazer Login"
                  slotProps={{
                    primary: {
                      sx: { fontWeight: 600, fontSize: "1.2rem", color: "#fff" },
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* LOGIN CHOICE DIALOG */}
      <Dialog
        open={loginDialogOpen}
        onClose={() => setLoginDialogOpen(false)}
        PaperProps={{
          sx: {
            bgcolor: theme.palette.primary.main,
            color: "#fff",
            borderRadius: 3,
            p: 2,
            boxShadow: 10,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, textAlign: "center", pb: 1 }}>
          Selecione abaixo o sistema que deseja acessar:
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 3 }}>
            <Button
              variant="contained"
              href="https://sysotica.com/login?cliente=40"
              target="_blank"
              rel="noopener noreferrer"
              fullWidth
              sx={{
                bgcolor: theme.palette.secondary.main,
                color: "#fff",
                fontWeight: 600,
                fontSize: "1rem",
                textTransform: "none",
                padding: 1.5,
                "&:hover": {
                  bgcolor: theme.palette.secondary.dark,
                },
              }}
            >
              Pedido Web PB
            </Button>
            <Button
              variant="contained"
              href="https://sysotica.com/login?cliente=59"
              target="_blank"
              rel="noopener noreferrer"
              fullWidth
              sx={{
                bgcolor: theme.palette.secondary.main,
                borderColor: "rgba(255,255,255,0.7)",
                color: "#fff",
                fontWeight: 600,
                fontSize: "1rem",
                textTransform: "none",
                padding: 1.5,
                "&:hover": {
                  bgcolor: theme.palette.secondary.dark,
                },
              }}
            >
              Pedido Web PE
            </Button>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setLoginDialogOpen(false)}
            sx={{
              color: "#fff",
              textTransform: "none",
              fontSize: "1rem",
              fontWeight: 600,
              "&:hover": {
                color: theme.palette.secondary.light,
              },
            }}
          >
            Fechar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Header;
