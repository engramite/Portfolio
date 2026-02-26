// src/Navbar.js
import React from "react";
import { AppBar, Box, Toolbar, Typography, Button, Container, Menu, MenuItem, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ScienceIcon from "@mui/icons-material/Science"; 
import { navbarStyles } from "./Styles/Navbar.style"; // Import design

const pages = ["Home", "About", "Education", "Skills", "Projects", "Experience", "Contact"];

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  return (
    <Box sx={navbarStyles.wrapper}>
      <Container maxWidth="md">
        <AppBar position="static" elevation={0} sx={navbarStyles.appBar}>
          <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
            
            {/* Logo */}
            <Box onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} sx={navbarStyles.logoBox}>
              <ScienceIcon sx={navbarStyles.logoIcon} />
              <Typography variant="h6" sx={navbarStyles.logoText}>DEV.</Typography>
            </Box>

            {/* Desktop Links */}
            <Box sx={navbarStyles.desktopNav}>
              {pages.map((page) => (
                <Button key={page} href={`#${page.toLowerCase()}`} sx={navbarStyles.navButton}>
                  {page}
                </Button>
              ))}
            </Box>

            {/* Mobile Menu */}
            <Box sx={{ display: { xs: "flex", md: "none" } }}>
              <IconButton color="inherit" onClick={handleOpenNavMenu}>
                <MenuIcon sx={{ color: "#F3F4F4" }} />
              </IconButton>
              <Menu
                anchorEl={anchorElNav}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                disableScrollLock={true}
                PaperProps={navbarStyles.mobileMenuPaper}
              >
                {pages.map((page) => (
                  <MenuItem key={page} onClick={handleCloseNavMenu} component="a" href={`#${page.toLowerCase()}`}>
                    <Typography sx={{ fontWeight: 600 }}>{page}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>

          </Toolbar>
        </AppBar>
      </Container>
    </Box>
  );
}

export default Navbar;