"use client";

import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {
      email: formData.email.includes("@") ? "" : "Email inválido",
      password: formData.password.length >= 6 ? "" : "A senha deve ter ao menos 6 caracteres",
    };
    setErrors(newErrors);
    return Object.values(newErrors).every((e) => e === "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const error = await res.json();
        console.error("Erro no login:", error);
        setIsSubmitting(false);
        return;
      }

      const result = await res.json();

      localStorage.setItem(
        "userLoginData",
        JSON.stringify({
          id: result.user.id,
          name: result.user.name,
          email: result.user.email,
          role: result.user.role,
        })
      );

      const roleToRedirect = result.user.role.toLowerCase();

      window.location.href = `/${roleToRedirect}/${result.user.id}`;
    } catch (err) {
      console.error("Erro na requisição:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box>
      <form onSubmit={handleSubmit}>
        <Box display='flex' flexDirection='column' gap='16px'>
          <TextField required type='email' name='email' placeholder='Email' value={formData.email} onChange={handleChange} disabled={isSubmitting} fullWidth />
          {errors.email && <span style={{ color: "red" }}>{errors.email}</span>}

          <TextField required type='password' name='password' placeholder='Senha' value={formData.password} onChange={handleChange} disabled={isSubmitting} fullWidth />
          {errors.password && <span style={{ color: "red" }}>{errors.password}</span>}

          <Button
            type='submit'
            variant='outlined'
            disabled={isSubmitting}
            sx={{
              width: "100%",
              marginTop: "8px",
              color: "#FF5733",
              borderColor: "#FF5733",
              "&:hover": {
                borderColor: "#C70039",
                backgroundColor: "rgba(199, 0, 57, 0.1)",
              },
            }}
          >
            Entrar
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default LoginForm;
