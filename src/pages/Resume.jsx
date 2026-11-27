import React from 'react'
import { Button, Typography } from '@mui/material'
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import TextSnippetIcon from '@mui/icons-material/TextSnippet';
import DownloadIcon from '@mui/icons-material/Download';
import { Link } from 'react-router-dom';

export default function Resume() {
  return (
    <div>
      <Typography variant='h4' sx={{p:6,textAlign:'center'}}
      >
        Create an ATS Friendly Resume in Minutes with AI
      </Typography>

        <Box
      sx={{
        // display: 'flex',
        // flexWrap: 'wrap',
        display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
        '& > :not(style)': {
          m: 8,
          width: 260,
          height: 228,
        },
      }}
    >
      <Paper sx={{m:1,p:3,display: 'flex',
    flexWrap: 'wrap',   flexDirection: "column",justifyContent: 'center',
    alignItems: 'center'
    }}>
      <TextSnippetIcon sx={{fontSize:"35"}}></TextSnippetIcon>
      <h3>Add Your Details</h3>
      <p>Our AI will generate Skills and  summary</p>
      <h4>Step 1</h4>
     
      </Paper>
      <Paper sx={{m:3,p:3,display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center', flexDirection: "column"}}>
      < DownloadIcon sx={{fontSize:"35"}}></DownloadIcon>
      <h3>Download Your Resume</h3>
      <p>Download CV as PDF and start applying</p>
      <h4>Step 2</h4>
      </Paper>
    </Box>
    <Box sx={{
    display: "flex",
    justifyContent: "center",
   
  }}>
   <Link to={'/resume-details'}>
    <Button variant='contained'
    sx={{ backgroundColor: "#85604E",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#694936",
                },m:6}}
                style={{textAlign:'center',}}>
      LET'S START
    </Button></Link>
</Box>
    </div>
  )
}
