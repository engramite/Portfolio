// src/Experience.js
import React from "react";
import { Box, Typography, Card, CardContent, Stack, Divider } from "@mui/material";
import BadgeIcon from "@mui/icons-material/Badge";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { experienceStyles } from "./Styles/Experience.style"; // Import design

function Experience() {
  const experiences = [
    {
      role: "OJT Intern",
      company: "Tech Solutions Inc.",
      period: "2023 - 2024",
      description: [
        "Assisted in the development and maintenance of internal web systems using PHP and MySQL.",
        "Managed and optimized database queries to improve system response times.",
        "Provided technical support and troubleshooting for software and hardware issues.",
        "Collaborated with senior developers to implement responsive UI components."
      ],
    },
  ];

  return (
    <Box>
      <Box sx={experienceStyles.headerBox}>
        <BadgeIcon sx={experienceStyles.headerIcon} />
        <Typography variant="h4" fontWeight="bold" sx={experienceStyles.headerText}>
          Work Experience
        </Typography>
      </Box>

      <Stack spacing={3}>
        {experiences.map((exp, index) => (
          <Card key={index} elevation={0} sx={experienceStyles.card}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={experienceStyles.infoRow}>
                <Box>
                  <Typography variant="h6" sx={experienceStyles.roleText}>{exp.role}</Typography>
                  <Typography variant="subtitle1" sx={experienceStyles.companyText}>{exp.company}</Typography>
                </Box>
                <Typography variant="body2" sx={experienceStyles.dateBadge}>{exp.period}</Typography>
              </Box>

              <Divider sx={experienceStyles.divider} />

              <Stack spacing={1.5}>
                {exp.description.map((item, i) => (
                  <Box key={i} sx={experienceStyles.descriptionItem}>
                    <CheckCircleOutlineIcon sx={experienceStyles.checkIcon} />
                    <Typography variant="body2" sx={experienceStyles.descriptionText}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}

export default Experience;