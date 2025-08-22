"use client";

import { useState } from "react";
import Player from "lottie-react";
import { Box, Button, Container, Paper, Typography } from "@mui/material";
import workingWoman from "../../../public/animations/workingWoman.json";
import LoginForm from "../components/login/loginForm.component";

const LoginPage = () => {
  return (
    <Container
      maxWidth='sm'
      sx={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper
        sx={{
          padding: 4,
          opacity: 1,
          width: "100%",
          display: "flex",
          boxShadow: "none",
          minHeight: "150px",
          borderRadius: "12px",
          alignItems: "center",
          flexDirection: "column",
          justifyContent: "center",
          border: "1px solid #ccc",
          backgroundColor: "rgba(236, 207, 141, 0.3)",
        }}
      >
        <LoginForm />
      </Paper>
    </Container>
  );
};

export default LoginPage;
