import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from "@mui/material/Grid";
import { Link } from 'react-router-dom';
export default function Home() {
  const itemData = [
    {
      img: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e',
      title: 'Breakfast',
    },
    {
      img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d',
      title: 'Burger',
    },
    {
      img: 'https://images.unsplash.com/photo-1522770179533-24471fcdba45',
      title: 'Camera',
    },
    {
      img: 'https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c',
      title: 'Coffee',
    },
    {
      img: 'https://images.unsplash.com/photo-1533827432537-70133748f5c8',
      title: 'Hats',
    },
    {
      img: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62',
      title: 'Honey',
    },
    {
      img: 'https://images.unsplash.com/photo-1516802273409-68526ee1bdd6',
      title: 'Basketball',
    },
    {
      img: 'https://images.unsplash.com/photo-1518756131217-31eb79b20e8f',
      title: 'Fern',
    },
    {
      img: 'https://images.unsplash.com/photo-1597645587822-e99fa5d45d25',
      title: 'Mushrooms',
    },
    {
      img: 'https://images.unsplash.com/photo-1567306301408-9b74779a11af',
      title: 'Tomato basil',
    },
    {
      img: 'https://images.unsplash.com/photo-1471357674240-e1a485acb3e1',
      title: 'Sea star',
    },
    {
      img: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6',
      title: 'Bike',
    },
  ];
  return (
    <div>
      <section style={{ backgroundImage: "url('https://www.oecd.org/adobe/dynamicmedia/deliver/dm-aid--ce976749-f2aa-4020-9907-fdbcf74b5d23/job-quality-2024-1477336820.jpg?quality=80&preferwebp=true')", width: '100%', height: '700px', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
        <Box
          sx={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: "100%",
              backgroundColor: "rgba(0,0,0,0.45)",
              borderRadius: "8px",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              display: "flex",
              padding: "40px",
              textAlign: "center"
            }}
          >
            <Typography
              variant="h2"
              sx={{
                color: "white",
                fontWeight: "bold",
                mb: 3,
              }}
            >
              Designed To Get Hired.
              <br />
              Your Skills, Your Story,
              <br />
              Your Next Job - All In One.
            </Typography>
            <Link to={'/resume'}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#85604E",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#694936",
                },
              }}
            >
              Make your Resume with AI
            </Button>
            </Link>

          </Box>
        </Box>
      </section>
      <Box
        sx={{
          backgroundColor: "white",
          padding: "50px",
        }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            fontWeight: "bold",

            marginBottom: "50px",
          }}>
          What's AI rBuilder
        </Typography>
        <Box sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "80px",
          flexDirection: { xs: "column", md: "row" },
        }}>
          <Box sx={{ width: { xs: "100%", md: "50%" } }}>

            <Typography sx={{
              fontSize: "18px",
              lineHeight: 1.6,
              textAlign: "justify",
              mb: 2
            }}>
              An AI rBuilder is a web application that helps users create
              professional resumes quickly and efficiently using artificial
              intelligence. Traditional resume creation can be time-consuming
              and difficult, especially for freshers who may not know the correct
              format or keywords required for modern recruitment systems.
            </Typography>

            <Typography sx={{
              fontSize: "18px",
              lineHeight: 1.6,
              textAlign: "justify",
              mb: 2
            }}>
              The system can suggest job-specific keywords, professional
              summaries, and skill recommendations to make the resume more
              effective and ATS (Applicant Tracking System) friendly.
            </Typography>

            <Typography sx={{
              fontSize: "18px",
              lineHeight: 1.6,
              textAlign: "justify",
              mb: 2
            }}>
              The main goal of the AI rBuilder is to simplify the resume
              creation process and help job seekers build professional,
              well-structured resumes in a few minutes. Users can edit
              content, preview their resume, and download it in formats
              such as PDF.
            </Typography>

            <Typography sx={{
              fontSize: "18px",
              lineHeight: 1.6,
              textAlign: "justify"
            }}>
              This type of system is especially useful for students and
              fresh graduates, who want to create high-quality resumes
              that increase their chances of getting shortlisted for job
              interviews.
            </Typography>

          </Box>

          {/* Right Side - Image */}
          <Box
            component="img"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgrnS2W46jwemF08QF9kovfOfpKw03BZVz5qr_z4toRg&s=10"
            alt="Professional resume building"
            sx={{
              width: { xs: "100%", md: "45%" },
              height: { xs: "350px", md: "600px" },
              objectFit: "cover",
            }}
          >

          </Box>
        </Box>
      </Box>
    
{/* Testimony Section */}

<Box sx={{ backgroundColor: "white", padding: "50px 10%" }}>

  {/* Heading */}
  <Typography
    variant="h3"
    sx={{
      textAlign: "center",
      fontWeight: "bold",
      mb: 6
    }}
  >
    Testimony
  </Typography>

  {/* Content */}
  <Box sx={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    flexDirection: { xs: "column", md: "row" }
  }}>

    {/* Left Side - Text */}
    <Box sx={{ width: { xs: "100%", md: "50%" } }}>

      <Typography sx={{ fontWeight: "bold", mb: 1 }}>
        Trusted by professionals worldwide.
      </Typography>

      <Typography sx={{ mb: 2 }}>
        At rBuilder, we don't just help you create résumés – we help you
        land the job. Whether you're a seasoned professional or just
        starting out, our tools are designed to get results.
      </Typography>

      <Typography sx={{ mb: 2 }}>
        In fact, users who used rBuilder reported getting hired an
        average of 48 days faster.
      </Typography>

      <Typography>
        Join thousands of job-seekers who've fast-tracked their careers
        with a résumé that truly stands out.
      </Typography>

    </Box>

    {/* Right Side - Profile Images */}
    <Box sx={{ width: { xs: "100%", md: "45%" }, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2 }}>

      {itemData.map((image, index) => (
        <img
          key={index}
          src={image}
          alt="Professional"
          style={{ width: "100%", height: "80px", objectFit: "cover" }}
        />
      ))}

    </Box>

  </Box>

</Box>

    </div>
  )
}