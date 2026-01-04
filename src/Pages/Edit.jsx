import { Box, Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { host } from "../components/Api";
import { toast } from "react-toastify";
export default function () {
    const nav=useNavigate()
    const {id}=useParams()
    const [formData,setFormData]=useState({
      title:'',
      amount:'',
      category:''
    });
    useEffect(()=>{
        const singleData=async()=>{
        try {
            // const {id}=useParams();
            const res=await axios.get(`${host}/single/${id}`);
            if(res.data.success){
                setFormData(res.data.data);
            }
        } catch (error) {
            console.log(error);
            console.log("Failed to load expense");
        }
    }
    singleData()
    },[id])
    
    const handleSubmit = async()=>{
      try {
        const res = await axios.put(`${host}/update/${id}`,formData)
        // console.log(res)
        if(res.data.success){
          toast.success(res.data.message)
        }
        nav('/')
      } catch (error) {
        console.log(error)
      }
    }
  return (
    <div>
      <Box>
        <Typography sx={{textAlign:'center',fontWeight:'bold'}}>EDIT MY EXPENSE</Typography>
      </Box>
      <Box>
        <Paper>
            <TextField id="outlined-basic" label="Expense Title" variant="outlined" fullWidth sx={{mb:2}}
            onChange={(e)=>setFormData({...formData,
            title:e.target.value})}
            value={formData.title}
            />
            <TextField type="Number" label="Amount" variant="outlined" fullWidth sx={{mb:2}}
            onChange={(e)=>setFormData({...formData,
            amount:e.target.value})}
            value={formData.amount}
            />
            <FormControl fullWidth sx={{mb:2}}>
  <InputLabel id="demo-simple-select-label">Category</InputLabel>
  <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    label="Category"
    onChange={(e)=>setFormData({...formData,
            category:e.target.value})}
            value={formData.category}
  >
    <MenuItem value={'Food'}>Food</MenuItem>
    <MenuItem value={'Transport'}>Transport</MenuItem>
    <MenuItem value={'Other'}>Other</MenuItem>
  </Select>
</FormControl>
<Button variant="contained" color="success" fullWidth sx={{mb:2}} onClick={handleSubmit}>Submit</Button>
<Button variant="outlined" color="error" fullWidth sx={{mb:2}} onClick={()=>nav('/')}>Return to Expenses</Button>
        </Paper>
      </Box>
    </div>
  );
}
