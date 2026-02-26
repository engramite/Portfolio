// src/Education.js
import React from "react";
import { Box, Typography, Card, CardContent, Grid } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import { educationStyles } from "./Styles/Education.style";

function EducationCard({ level, school, year, info }) {
  return (
    <Card elevation={0} sx={educationStyles.card}>
      <CardContent sx={educationStyles.cardContent}>
        <Typography sx={educationStyles.dateBadge}>{year}</Typography>
        <Typography sx={educationStyles.levelTitle}>{level}</Typography>
        <Typography variant="h6" sx={educationStyles.schoolName}>{school}</Typography>
        <Typography sx={educationStyles.description}>{info}</Typography>
      </CardContent>
    </Card>
  );
}

function Education() {
  const educationData = [
    {
      level: "Elementary",
      school: "Name of School",
      year: "20XX - 20XX",
      info: "Graduated with honors. Participated in various academic competitions."
    },
    {
      level: "Junior High School",
      school: "Name of School",
      year: "20XX - 20XX",
      info: "Consistent honor student and active member of the Science Club."
    },
    {
      level: "Senior High School",
      school: "Name of School",
      year: "20XX - 20XX",
      info: "ICT Strand. Specialized in Computer Programming and System Analysis."
    },
    {
      level: "College",
      school: "XYZ University",
      year: "2022 - Present",
      info: "BS in Information Technology. Focusing on Web Development and Databases."
    }
  ];

  return (
    <Box>
      <Box sx={educationStyles.headerBox}>
        <SchoolIcon sx={educationStyles.headerIcon} />
        <Typography variant="h4" fontWeight="bold" sx={educationStyles.headerText}>
          Education
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {educationData.map((edu, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <EducationCard {...edu} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Education;