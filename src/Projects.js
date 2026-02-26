// src/Projects.js
import React from "react";
import { Box, Typography, Card, CardContent, Grid, Stack, Chip, IconButton } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import LaunchIcon from "@mui/icons-material/Launch";
import FolderSpecialIcon from "@mui/icons-material/FolderSpecial";
import { projectsStyles } from "./Styles/Project.style"; // Import design code

function ProjectCard({ title, description, tags }) {
  return (
    <Card elevation={0} sx={projectsStyles.card}>
      <CardContent sx={projectsStyles.cardContent}>
        <Box sx={projectsStyles.iconHeader}>
          <FolderSpecialIcon sx={projectsStyles.folderIcon} />
          <Stack direction="row" spacing={1}>
            <IconButton size="small" sx={{ color: "#F3F4F4" }}><CodeIcon /></IconButton>
            <IconButton size="small" sx={{ color: "#F3F4F4" }}><LaunchIcon /></IconButton>
          </Stack>
        </Box>
        
        <Typography variant="h5" sx={projectsStyles.projectTitle}>{title}</Typography>
        <Typography sx={projectsStyles.projectDescription}>{description}</Typography>
        
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {tags.map((tag) => (
            <Chip key={tag} label={tag} size="small" sx={projectsStyles.tagChip} />
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}

function Projects() {
  const myProjects = [
    {
      title: "Campus Marketplace",
      description: "A specialized e-commerce platform for students to trade items within campus.",
      tags: ["React", "PHP", "MySQL", "MUI"],
    },
    {
      title: "ExploreAngui Trivia App",
      description: "An interactive mobile-first trivia application for tourism gamification.",
      tags: ["JavaScript", "Firebase", "CSS3"],
    },
    {
      title: "IT Inventory Management",
      description: "System developed to track hardware assets and software licenses.",
      tags: ["PHP", "MySQL", "Bootstrap"],
    },
  ];

  return (
    <Box>
      <Box sx={projectsStyles.sectionHeader}>
        <Typography variant="h4" fontWeight="bold" sx={projectsStyles.headerTitle}>
          Featured Projects
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {myProjects.map((project, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <ProjectCard {...project} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Projects;