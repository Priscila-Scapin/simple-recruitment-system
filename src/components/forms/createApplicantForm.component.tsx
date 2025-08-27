"use client";

import { z } from "zod";
import { useRouter } from "next/navigation";
import { Box, TextField, Button } from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { useApplicants } from "../../hooks/useApplicants";
import { applicantSchema } from "../../schemas/applicant.schema";

const ApplicantForm = ({ recruiterId }) => {
  const router = useRouter();
  const { createApplicant, loading, error } = useApplicants();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof applicantSchema>>({
    resolver: zodResolver(applicantSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      birthDate: "",
      phone: "",
      bio: "",
      genderIdentity: "",
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof applicantSchema>> = async (data) => {

    try {
        await createApplicant({ ...data, recruiterId });
        reset();
        router.refresh();

      } catch (err) {
        console.error("Erro ao criar applicant:", err);
      }
    };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: "flex", flexDirection: "column", gap: 2, width: 500 }}
    >
      <TextField
        label="Nome"
        {...register("name")}
        error={!!errors.name}
        helperText={errors.name?.message}
        fullWidth
      />

      <TextField
        label="Email"
        {...register("email")}
        error={!!errors.email}
        helperText={errors.email?.message}
        fullWidth
      />

      <TextField
        label="Senha"
        type="password"
        {...register("password")}
        error={!!errors.password}
        helperText={errors.password?.message}
        fullWidth
      />

      <TextField
        label="Data de Nascimento"
        type="date"
        {...register("birthDate")}
        error={!!errors.birthDate}
        helperText={errors.birthDate?.message}
        InputLabelProps={{ shrink: true }}
        fullWidth
      />

      <TextField
        label="Telefone"
        {...register("phone")}
        error={!!errors.phone}
        helperText={errors.phone?.message}
        fullWidth
      />

      <TextField
        label="Bio"
        {...register("bio")}
        error={!!errors.bio}
        helperText={errors.bio?.message}
        multiline
        rows={3}
        fullWidth
      />

      <TextField
        label="Identidade de Gênero"
        {...register("genderIdentity")}
        error={!!errors.genderIdentity}
        helperText={errors.genderIdentity?.message}
        fullWidth
      />

      <Button type="submit" variant="contained" disabled={loading}>
        {loading ? "Salvando..." : "Salvar Applicant"}
      </Button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </Box>
  );
};

export default ApplicantForm;
