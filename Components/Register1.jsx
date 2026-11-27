
import React, { useState } from 'react'
import { Button, Paper, TextField, Typography } from '@mui/material';

export default function Register1() {
  const [data, setData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  })

  const mystyle = {
    marginTop: "18px",
    marginBottom: "10px",
    backgroundColor: "#f8fafc",
    borderRadius: "8px"
  }

  const handlechange = (e) => {
    console.log({ [e.target.name]: e.target.value })
    setData({ ...data, [e.target.name]: e.target.value })
  }

  const HandleSubmit = () => {
    console.log("Form Data", data)
    alert("User Registered Successfully")
    const existingusers = JSON.parse(localStorage.getItem("Users")) || []
    console.log("e-users",existingusers)

    const allusers = [...existingusers,data]
    localStorage.setItem("Users",JSON.stringify(allusers))
    sessionStorage.setItem("Users",JSON.stringify(allusers))
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "30px"
    }}>

      <Paper
        elevation={12}
        style={{
          width: "100%",
          maxWidth: "650px",
          padding: "35px",
          borderRadius: "18px",
          backgroundColor: "#ffffff",
          boxShadow: "0px 10px 30px rgba(0,0,0,0.2)"
        }}
      >

        <Typography
          style={{
            textAlign: "center",
            background: "linear-gradient(90deg, #283593, #512da8)",
            color: "white",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "15px",
            fontWeight: "bold",
            letterSpacing: "1px"
          }}
          variant="h4"
        >
          Registration Form
        </Typography>

        <Typography
          style={{
            textAlign: "center",
            color: "#777",
            marginBottom: "15px"
          }}
          variant="body1"
        >
          Please fill in your details to create an account
        </Typography>

        <TextField
          label="Name:"
          placeholder="Enter your name"
          variant="outlined"
          type="text"
          name="name"
          required
          fullWidth
          style={mystyle}
          onChange={handlechange}
        />

        <TextField
          label="Email:"
          placeholder="Enter your email"
          variant="outlined"
          type="email"
          name="email"
          required
          fullWidth
          style={mystyle}
          onChange={handlechange}
        />

        <TextField
          label="Password:"
          placeholder="Enter your password"
          variant="outlined"
          type="password"
          name="password"
          required
          fullWidth
          style={mystyle}
          onChange={handlechange}
        />

        <TextField
          label="Phone:"
          placeholder="Enter your number"
          variant="outlined"
          type="number"
          name="phone"
          fullWidth
          style={mystyle}
          onChange={handlechange}
        />

        <TextField
          label="Address:"
          placeholder="Enter your address"
          multiline
          rows={3}
          name="address"
          fullWidth
          style={mystyle}
          onChange={handlechange}
        />

        <Button
          style={{
            marginTop: "20px",
            padding: "13px",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            letterSpacing: "1px",
            background: "linear-gradient(90deg, #283593, #512da8)",
            boxShadow: "0px 5px 12px rgba(40,53,147,0.3)"
          }}
          variant="contained"
          color="success"
          size="large"
          fullWidth
          onClick={HandleSubmit}
        >
          REGISTER
        </Button>

       

      </Paper>
    </div>
  )
}
