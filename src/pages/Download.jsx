import { Button, Stack, Typography } from '@mui/material'
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import React, { useState } from 'react'
import { useEffect } from 'react';
import { displayDownloadAPI } from '../services/apiServices';
import Modal from '@mui/material/Modal';
import Chart from '../components/Chart';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};



export default function Download() {

 const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);



const[downloadData,setDownloadData]=useState([])
console.log(downloadData);




const getAllhistory = async()=>{
    try {
      
      const response = await displayDownloadAPI()
      console.log(response);
      setDownloadData(response.data)
      

    } catch (err) {
      console.log(err);
      
    }
  }

 
  useEffect(()=>{getAllhistory()},[])


  return (
    <div>
      <Stack>
     <Typography variant='h5'>
      
      All Downloaded Resume Details
        </Typography>
        <Button variant="contained" onClick={handleOpen}
    sx={{
      backgroundColor: "#85604E",
      textTransform: "none",
      width: "150px"
    }} 
    >
                  View in Chart</Button>
                   <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
          <Chart/>
          </Typography>
        </Box>
      </Modal>

      

        
                 
      <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 5,
          p:5,
          width: 328,
          height: 528,
        },
      }}
    >
    { 
     downloadData.length>0?
     downloadData.map(item=>(

   <div>
    <p> Date : {item?.formattedDate}</p>
      <Paper> 
    
        <Typography fontWeight="bold" fontSize="13px">
     Name:{item.name}
    </Typography>

    <Typography fontSize="8px">
     Phone:{item.contactNumber}
    </Typography>

    <Typography fontSize="8px">
     Email:{item.email}
    </Typography>

    <Typography fontSize="8px">
     LinkedIn:{item.linkedIn}
    </Typography>

    <Typography fontSize="8px">
    Github: {item.github}
    </Typography>

    <Typography fontSize="8px">
    Location: {item.location}
    </Typography>
        <hr />
          <Typography fontWeight="bold" fontSize="11px">
      Professional Summary:{item.summary}
    </Typography>

    <Typography fontSize="7px">
      {item.skills}
    </Typography>

    <hr />
        <Typography fontWeight="bold" fontSize="11px">
      Technical Skills
    </Typography>

    <Typography fontSize="8px">
      NODE.JS &nbsp; EXPRESS.JS &nbsp; REST API &nbsp; MONGODB
      &nbsp; AUTHENTICATION &nbsp; GIT
    </Typography>

    <hr />

    <Typography fontWeight="bold" fontSize="11px">
      Education
    </Typography>

    <Typography fontSize="8px">
        Degree:{item.degree}    </Typography>

    <Typography fontSize="8px">
      University:{item.college}   </Typography>

    <Typography fontSize="8px">
      Year : {item.year}
    </Typography>


     </Paper>
   </div>
     ))
     :"no downloads"
     }
   
  

     
    
    </Box>
    
   
                  
     </Stack>
     
    </div>
  )
}
