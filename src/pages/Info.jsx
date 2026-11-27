import React, { useState } from 'react'
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import ResumeInput from '../components/ResumeInput';
import Preview from '../components/Preview';


export default function Info() {

  const [resumeDetails,setresumeDetails]=useState({
    name:"",
    location:"",
    jobTitle:"",
    email:"",
    contactNumber:"",
    linkedIn:"",
    github:"",
    degree:"",
    college:"",
    year:"",
    skills:[],
    summary:""
  })
  console.log(resumeDetails);
  

  return (
    <div>
      <Stack sx={{display: 'flex',
         flexDirection: 'row' ,
     flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    alignItems: 'center'}}>
        <Box>
         <ResumeInput resumeDetails={resumeDetails} setresumeDetails={setresumeDetails} />
        </Box>
        <Box>
          <Preview resumeDetails={resumeDetails}/>
        </Box>
      </Stack>
    </div>
  )
}