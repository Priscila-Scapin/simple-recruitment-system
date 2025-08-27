"use client";

import { 
  Box, 
  Select, 
  Button, 
  Checkbox, 
  MenuItem, 
  TextField, 
  InputLabel, 
  FormControl, 
  FormHelperText, 
  FormControlLabel 
} from "@mui/material";
import { z } from "zod";
import { useParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAllocations } from "../../hooks/useAllocations";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { allocationSchema } from "../../schemas/allocation.schema";
import { useEffect } from "react";

const AllocationForm = (recruiters) => {
  const { createAllocation, loading, error } = useAllocations();
  const params = useParams();
  const managerId = params.id;
  
  const {
    reset,
    watch,
    control,
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof allocationSchema>>({
    resolver: zodResolver(allocationSchema),
    mode: "onBlur",
    defaultValues: {
      roleName: "",
      deadline: "", 
      description: "",
      workmode: "REMOTE",
      recruiterId: undefined,
      isAffirmativeAction: false,
      affirmativeActionGroup: undefined,
    },
  });

  useEffect(() => {
    if (managerId) {
      setValue("managerId", Number(managerId));
    }
  }, [managerId, setValue]);

  const isAffirmativeAction = watch("isAffirmativeAction");

  const onSubmit: SubmitHandler<z.infer<typeof allocationSchema>> = async (data) => {

    try {
      const allocation = await createAllocation(data);
      reset();

      return allocation
    } catch (err) {
      console.error("error:", err);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: "flex", flexDirection: "column", gap: 2, width: 500 }}
    >
      <TextField
        label="Nome da Vaga"
        {...register("roleName")}
        error={!!errors.roleName}
        helperText={errors.roleName?.message}
        fullWidth
      />

      <TextField
        label="Descrição"
        {...register("description")}
        error={!!errors.description}
        helperText={errors.description?.message}
        multiline
        rows={3}
        fullWidth
      />

      <TextField
        label="Prazo de encerramento"
        type="date"
        {...register("deadline")}
        error={!!errors.deadline}
        helperText={errors.deadline?.message}
        InputLabelProps={{ shrink: true }}
        fullWidth
      />

      <Controller
        name="workmode"
        control={control}
        defaultValue="REMOTE"
        render={({ field }) => (
          <FormControl fullWidth error={!!errors.workmode}>
            <InputLabel id="workmode-label">Modelo de atuação</InputLabel>
            <Select labelId="workmode-label" {...field}>
              <MenuItem value="REMOTE">Remoto</MenuItem>
              <MenuItem value="HYBRID">Híbrido</MenuItem>
              <MenuItem value="ONSITE">Presencial</MenuItem>
            </Select>
            <FormHelperText>{errors.workmode?.message}</FormHelperText>
          </FormControl>
        )}
      />

      <Controller
        name="recruiterId"
        control={control}
        defaultValue={undefined}
        render={({ field }) => (
          <FormControl fullWidth error={!!errors.recruiterId}>
            <InputLabel id="recruiter-label">Atribuir Recruiter</InputLabel>
            <Select
              labelId="recruiter-label"
              {...field}
              value={field.value || ""}
              onChange={(e) => field.onChange(Number(e.target.value))}
            >
               {recruiters.recruiters.map((recruiter) => (
                <MenuItem key={recruiter.id} value={recruiter.id}>
                  {recruiter.user.name}
                </MenuItem>
              ))} 
            </Select>
            <FormHelperText>s{errors.recruiterId?.message}</FormHelperText>
          </FormControl>
        )}
      />

      <Controller
        name="isAffirmativeAction"
        control={control}
        defaultValue={false}
        render={({ field }) => (
          <FormControlLabel
            control={<Checkbox {...field} checked={field.value} />}
            label="Ação afirmativa?"
          />
        )}
      />

      {isAffirmativeAction && (
        <Controller
          name="affirmativeActionGroup"
          control={control}
          defaultValue={undefined}
          render={({ field }) => (
            <FormControl fullWidth error={!!errors.affirmativeActionGroup}>
              <InputLabel id="affirmative-label">Vaga afirmativa</InputLabel>
              <Select labelId="affirmative-label" {...field}>
                <MenuItem value="WOMEN">Mulheres</MenuItem>
                <MenuItem value="BLACK">Negros</MenuItem>
                <MenuItem value="PARDOS">Pardos</MenuItem>
              </Select>
              <FormHelperText>{errors.affirmativeActionGroup?.message}</FormHelperText>
            </FormControl>
          )}
        />
      )}

      <Button type="submit" variant="contained" disabled={loading}>
        {loading ? "Salvando..." : "Salvar Allocation"}
      </Button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </Box>
  );
};

export default AllocationForm;
