import React from "react";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Divider,
  Link,
  Chip,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PhoneIcon from "@mui/icons-material/Phone";
import BusinessIcon from "@mui/icons-material/Business";

// Company schedule
const schedule = {
  1: { open: "7:30", close: "17:30" }, // Monday
  2: { open: "7:30", close: "17:30" },
  3: { open: "7:30", close: "17:30" },
  4: { open: "7:30", close: "17:30" },
  5: { open: "7:30", close: "17:30" },
  6: { open: "07:30", close: "11:00" }, // Saturday
  0: null, // Sunday closed
};

// Helper to parse HH:MM string into Date object for today
const getTimeForToday = (time: string): Date => {
  const [hours, minutes] = time.split(":").map(Number);
  const d = new Date();
  d.setHours(hours, minutes, 0, 0);
  return d;
};

const getOpenStatus = () => {
  const now = new Date();
  const day = now.getDay();
  const todaySchedule = schedule[day as keyof typeof schedule];

  if (!todaySchedule) {
    // Closed today
    // Find next opening day
    let offset = 1;
    let nextOpenDay = (day + offset) % 7;
    while (!schedule[nextOpenDay as keyof typeof schedule]) {
      offset++;
      nextOpenDay = (day + offset) % 7;
    }
    const nextOpenTime = getTimeForToday(
      schedule[nextOpenDay as keyof typeof schedule]!.open
    );
    nextOpenTime.setDate(now.getDate() + offset);
    const diffMs = nextOpenTime.getTime() - now.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs / (1000 * 60)) % 60);
    return { open: false, timeText: `Abre em ${diffHours}h ${diffMinutes}m` };
  }

  const openTime = getTimeForToday(todaySchedule.open);
  const closeTime = getTimeForToday(todaySchedule.close);

  if (now >= openTime && now <= closeTime) {
    // Currently open
    const diffMs = closeTime.getTime() - now.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs / (1000 * 60)) % 60);
    return { open: true, timeText: `Fecha em ${diffHours}h ${diffMinutes}m` };
  } else if (now < openTime) {
    // Will open later today
    const diffMs = openTime.getTime() - now.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs / (1000 * 60)) % 60);
    return { open: false, timeText: `Abre em ${diffHours}h ${diffMinutes}m` };
  } else {
    // Already closed for today
    // Find next opening day
    let offset = 1;
    let nextOpenDay = (day + offset) % 7;
    while (!schedule[nextOpenDay as keyof typeof schedule]) {
      offset++;
      nextOpenDay = (day + offset) % 7;
    }
    const nextOpenTime = getTimeForToday(
      schedule[nextOpenDay as keyof typeof schedule]!.open
    );
    nextOpenTime.setDate(now.getDate() + offset);
    const diffMs = nextOpenTime.getTime() - now.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs / (1000 * 60)) % 60);
    return { open: false, timeText: `Abre em ${diffHours}h ${diffMinutes}m` };
  }
};

const ContactUs: React.FC = () => {
  const status = getOpenStatus();

  return (
    <Box
      id="contact-us"
      sx={{
        minHeight: { xs: "50dvh", sm: "80dvh", md: "80dvh" },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: 4,
        bgcolor: "#263238",
        color: "white",     // make text visible
      }}
    >
      <Typography sx={{ fontSize: { xs: "1.7rem", md: "2.3rem" } }} gutterBottom fontWeight="light" mb={4}>
        Contato
      </Typography>

      <Paper
        elevation={4}
        sx={{
          p: 4,
          maxWidth: 900,
          width: "100%",
          borderRadius: 3,
        }}
      >
        <Stack spacing={3} divider={<Divider flexItem />}>
          <Stack direction="row" spacing={2} alignItems="center">
            <BusinessIcon color="primary" />
            <Typography sx={{ fontSize: { xs: "1.1rem", md: "1.6rem" } }}>
              Pró-ótica Produtos Ópticos LTDA
            </Typography>
          </Stack>

          <Stack direction="row" spacing={2} alignItems="center">
            <LocationOnIcon color="primary" />
            <Link
              href="https://maps.app.goo.gl/vrJ3D9MhAWq8q42Y7"
              target="_blank"
              rel="noopener noreferrer"
              underline="none"
              color="inherit"
              sx={{ fontSize: { xs: "1.1rem", md: "1.6rem" } }}
            >
              R. Venâncio Neiva, 117 - Centro, Campina Grande, PB, 58400-090
            </Link>
          </Stack>

          <Stack direction="row" spacing={2} alignItems="center">
            <AccessTimeIcon color="primary" />
            <Box>
              <Typography sx={{ fontSize: { xs: "1.1rem", md: "1.6rem" } }}>
                Segunda - Sexta: 7:30 – 17:30
                <br />
                Sábado: 7:30 – 11:00
                <br />
                Domingo: Fechado
              </Typography>
              <Chip
                label={`${status.open ? "Aberto" : "Fechado"} – ${
                  status.timeText
                }`}
                color={status.open ? "success" : "error"}
                size="medium"
                sx={{ mt: 1, width: "fit-content", fontSize: { xs: '.9rem', md: "1.3rem"} }}
              />
            </Box>
          </Stack>

          <Stack direction="row" spacing={2} alignItems="center">
            <PhoneIcon color="primary" />
            {typeof window !== "undefined" &&
            /Mobi|Android|iOS/i.test(window.navigator.userAgent) ? (
              <Link
                href="tel:8333415878"
                underline="hover"
                color="inherit"
                sx={{ fontSize: { xs: "1.1rem", md: "1.6rem" } }}
              >
                (83) 3341-5878
              </Link>
            ) : (
              <Typography sx={{ fontSize: { xs: "1.1rem", md: "1.6rem" } }}>(83) 3341-5878</Typography>
            )}
          </Stack>

          {/* <Stack direction="row" spacing={2} alignItems="center">
            <EmailIcon color="primary" />
            <Link
              href="mailto:contact@mycompany.com"
              underline="hover"
              color="inherit"
              variant="body1"
            >
              contact@mycompany.com
            </Link>
          </Stack> */}
        </Stack>
      </Paper>
    </Box>
  );
};

export default ContactUs;
