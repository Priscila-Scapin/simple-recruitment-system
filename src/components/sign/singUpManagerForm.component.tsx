"use client";

import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { useRouter } from "next/navigation";
import TextField from "@mui/material/TextField";
import { useForm, Controller } from "react-hook-form";

type FormData = {
  name: string;
  email: string;
  phone: string;
  password: string;
};

const CreateManagerAccountForm = () => {
  const router = useRouter();
  
  const { handleSubmit, control, formState: { errors, isSubmitting } } = useForm<FormData>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/managers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        console.error("Erro ao criar conta:", error);
        return;
      }

      const result = await res.json();
      localStorage.setItem(
        "userLoginData",
        JSON.stringify({
          role: "manager",
          name: result.name,
          userId: result.id,
          email: result.email,
          managerId: result.manager.id,
         })
        )

      router.push(`/manager/${result.user.id}`)
    } catch (err) {
      console.error("Erro na requisição:", err);
    }
  };

  return (
    <Box>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box display="flex" flexDirection="column" gap="16px">
          <Controller
            name="name"
            control={control}
            rules={{ required: "Required" }}
            render={({ field }) => (
              <TextField
                {...field}
                placeholder="Nome completo"
                disabled={isSubmitting}
                error={!!errors.name}
                helperText={errors.name?.message}
                fullWidth
              />
            )}
          />

          <Controller
            name="email"
            control={control}
            rules={{
              required: "Email is required",
              pattern: { value: /\S+@\S+\.\S+/, message: "Ivalid email" },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                type="email"
                placeholder="Email"
                disabled={isSubmitting}
                error={!!errors.email}
                helperText={errors.email?.message}
                fullWidth
              />
            )}
          />

          <Controller
            name="phone"
            control={control}
            rules={{ required: "Phone is required" }}
            render={({ field }) => (
              <TextField
                {...field}
                type="tel"
                placeholder="Telefone"
                disabled={isSubmitting}
                error={!!errors.phone}
                helperText={errors.phone?.message}
                fullWidth
              />
            )}
          />

          <Controller
            name="password"
            control={control}
            rules={{
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characteres" },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                type="password"
                placeholder="Senha"
                disabled={isSubmitting}
                error={!!errors.password}
                helperText={errors.password?.message}
                fullWidth
              />
            )}
          />

          <Button
            type="submit"
            variant="outlined"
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
            Criar Conta
          </Button>

          <Button
            type="button"
            variant="outlined"
            onClick={() => router.push("/recruiter")}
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
            Já tenho uma Conta
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default CreateManagerAccountForm;
