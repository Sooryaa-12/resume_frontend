import React, { useEffect, useState } from 'react'
import Preview from '../components/Preview'
import {Paper , Box , Divider , Button , Stack , Typography} from '@mui/material';
import { useParams } from 'react-router-dom';
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import Edit from '../components/Edit';
import { uploadToCloudinary, viewResumeAPI } from '../services/apiServices';
import { downloadResumeAPI } from '../services/apiServices';
import html2canvas from 'html2canvas'
// import jsPDF from 'jspdf'
import { jsPDF } from "jspdf";



export default function View() {

  const [resumeDetails,setresumeDetails] = useState({})
  const { id }= useParams()
  console.log(id);

  const getAResume=async(id)=>{
    try {
      const response = await viewResumeAPI(id)
      console.log(response);
      setresumeDetails(response.data)
      console.log(resumeDetails);
      
      
    } catch (err) {
      console.log(err);      
      
    }
  }


 const downloadPDF=async()=>{
const canvas=await html2canvas(document.getElementById('pdf'),{scale:3})
console.log(canvas);
//canvas to imageURL
const imageURL=canvas.toDataURL("image/png")
console.log(imageURL);
// creating pdf formate
    const pdf =new jsPDF("p","mm","a4")

    //define width and height
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth)/canvas.width;

    //add image to pdf
    pdf.addImage(imageURL,'PNG',0,0,pdfWidth,pdfHeight);

    //save the pdf
    pdf.save('resume.pdf')

    const timeZone = new Date()
    console.log(timeZone);

    const formattedDate = `${timeZone.toLocaleDateString()},${timeZone.toLocaleTimeString()}`
    console.log(formattedDate);

    try {
      const response =await uploadToCloudinary(imageURL)
      console.log(response);

      //save to download 
      const result=await downloadResumeAPI({...resumeDetails,
        //add new id
      id:Date.now(),
      resumeId:resumeDetails.id,
      formattedDate,
      imageURL:response.secure_url
      })
      console.log(result);
      
    } catch (error) {
      console.log(error);
      
    }
    
    
  }
  useEffect(()=>{
    getAResume(id)
  },[id])

  return (
    <div>
      <Box sx={{
      width: '100%',
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      p: 0.75,
      overflow: 'hidden',
    }}>

      <Stack
        direction="row"
        spacing={1}
        sx={{
          width: '100%',
          maxWidth: '760px',
          justifyContent: 'center',
          alignItems:"center",
          mb: 2,
        }}
      >
  
        <Button onClick={downloadPDF}>
            <DownloadIcon/>
          Download PDF</Button>
        
        <EditIcon sx={{ color: 'brown', mr: -0.5 }} />
        <Edit resumeDetails={resumeDetails} setresumeDetails={setresumeDetails}/>
        
        <Button variant="text" sx={{ color: 'brown', minWidth: 0 }}>
          <KeyboardDoubleArrowLeftIcon/>
          Home
        </Button>
      </Stack>
        <p>Date : {resumeDetails.formattedDate}</p>
        <Paper id='pdf' elevation={24}
     sx={{
      p: 3,
      width: '100%',
      maxWidth: '900px',
      mx: 'auto',
      boxSizing: 'border-box',
     }}
     >
      
       <Box sx={{
        width:'100%',
        p:'3',
       }}>
                

          <h2>Name: {resumeDetails?.name}</h2>
          <p>Phone No: {resumeDetails?.contactNumber}</p>
          <p>Email: {resumeDetails?.email}</p>
          <p>Linkedin: {resumeDetails?.linkedin}</p>
          <p>Github: {resumeDetails?.github}</p>
          <p>Location: {resumeDetails?.location}</p>

          <Divider sx={{bgcolor:'black',my:'3'}}></Divider>
          
          <h2>Professional Summary</h2>
          {resumeDetails?.summary}

          <Divider sx={{bgcolor:'black',my:'3'}}></Divider>

          <h2>Technical Skills</h2>
          <Typography>
            {
              resumeDetails?.skills?.map(item=>(
              <Button sx={{color:'black'}}>{item}</Button>
            ))
            }
          </Typography>

          <Divider sx={{bgcolor:'black',my:'3'}}></Divider>

          <h2>Education</h2>
          <p>Bachelors Degree: {resumeDetails?.degree}</p>
          <p>College: {resumeDetails?.college}</p>
          <p>Year Of Passing: {resumeDetails?.year}</p>
       </Box>

    </Paper>

    </Box>
    </div>
  )
}