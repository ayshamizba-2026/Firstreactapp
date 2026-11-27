
import { Button, Paper, Typography } from '@mui/material';
import TextField from '@mui/material/TextField';
import { useState } from 'react';

export default function Login() {
    const[login,setLogin]=useState({
      email:"",
      password:""
    })
    
const handlechange = (event) => {
    console.log("my response",{...login,[event.target.name]:event.target.value})
    setLogin({...login,[event.target.name]:event.target.value})

  }
const HandleLogin=()=>{
 const allusers = JSON.parse(localStorage.getItem("Users")) || []
 const matchuser = allusers.find((checkuser)=> checkuser.email === login.email && checkuser.password === login.password)
 if(matchuser){
  localStorage.setItem('LoggenInUser',JSON.stringify(matchuser))
  alert("Log in Successfull")
 }
 else{
  alert("invalid credentials")
 }
}
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #667eea, #764ba2, #2b5876)",
      padding: "20px"
    }}>

      <Paper
        elevation={9}
        style={{
          margin: "auto",
          padding: "35px",
          width: "100%",
          maxWidth: "400px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(15px)",
          WebkitBackdropFilter: "blur(15px)",
          border: "1px solid rgba(255,255,255,0.3)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          transition: "all 0.4s ease"
        }}
      >

        <Typography
          style={{
            textAlign: "center",
            background: "linear-gradient(90deg, #283593, #7b1fa2)",
            color: "white",
            padding: "18px",
            borderRadius: "12px",
            marginBottom: "25px",
            fontWeight: "bold",
            letterSpacing: "2px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
          }}
          variant='h4'
        >
          Login Form
        </Typography>

        <TextField
          label="EMAIL"
          type='email'
          placeholder="Enter your email"
          variant="filled"
         name='email'
          onChange={handlechange}
          style={{
            padding: "5px",
            marginBottom: "18px",
            background: "rgba(255,255,255,0.8)",
            borderRadius: "8px"
          }}
          required
          fullWidth
        />

        <TextField
          label="PASSWORD"
          type='password'
          placeholder="Enter your password"
          variant="filled"
        name='password'
         onChange={handlechange}
          style={{
            padding: "5px",
            marginBottom: "20px",
            background: "rgba(255,255,255,0.8)",
            borderRadius: "8px"
          }}
          required
          fullWidth
        />

        <Button
          style={{
            textAlign: "center",
            padding: "13px",
            borderRadius: "10px",
            fontSize: "16px",
            fontWeight: "bold",
            letterSpacing: "1px",
            background: "linear-gradient(90deg, #283593, #7b1fa2)",
            boxShadow: "0 5px 15px rgba(0,0,0,0.25)",
            transition: "all 0.3s ease"
          }}
          variant="contained"
          color="success"
          size="medium"
          fullWidth
          onClick={HandleLogin}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "scale(1.04)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.35)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.25)";
          }}
        >
          Log-in
        </Button>

        <Typography style={{
          textAlign: "center",
          color: "white",
          marginTop: "22px",
          fontSize: "13px"
        }}>
          Welcome Back! Login to your account
        </Typography>

      </Paper>
    </div>
  );
}
