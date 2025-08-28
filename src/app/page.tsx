
"use client";

import { useState } from 'react'
import  Player  from 'lottie-react'
import { redirect } from "next/navigation";
import workingWoman from '../../public/animations/workingWoman.json'
import { Box, Button, Container, Paper, Typography } from '@mui/material';
import CreateManagerAccountForm from '../components/sign/singUpManagerForm.component';
import CreateRecruiterAccountForm from '../components/sign/singUpRecruiterForm.component'  

const SignPage = () => {
  const [step, setStep] = useState("firstStep")


    return (
      <Container
        maxWidth="sm"
        sx={{
          display: 'flex',
          minHeight: '100vh',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >  
      <Paper
        sx={{
          padding: 4,
          opacity: 1, 
          width: '100%',
          display: 'flex',
          boxShadow: 'none',
          minHeight: '150px', 
          borderRadius: '12px',
          alignItems: 'center',
          flexDirection: 'column',
          justifyContent: 'center',
          border: '1px solid #ccc',
          backgroundColor: "rgba(236, 207, 141, 0.3)"
        }}
      >
        {step === "firstStep" ? (
          <Container   
           sx={{
             
              display: "flex",
              minHeight: "70vh", 
              alignItems: "center",
              flexDirection: "column",
              justifyContent: "flex-start",
           }}
          >
            <Typography
               sx={{
                fontWeight: 800,
                fontSize: "30px",
                color: "#08090d",
                textAlign: "center",
                whiteSpace: "pre-line",
                letterSpacing: "0.05em",
              }}           
            >
              Vamos organizar o recrutamento? 
            </Typography>    

            <div style={{ width: 300, height: 300, marginBottom: 20, marginTop: 150 }}>
              <Player animationData={workingWoman} loop autoplay style={{ width: "100%", height: "100%" }} />
            </div>

            <Box
              sx={{
                gap: 1, 
                marginTop: 4,
                width: "100%",
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
              }}
            >
              <Box
                sx={{
                  gap: 2,
                  width: "100%", 
                  display: "flex",
                  alignItems: "center",
                  flexDirection: "row",
                  justifyContent: "center",
                }}
              >
                <Button
                  variant="outlined"
                  onClick={() => setStep("isManager")}
                  sx={{
                    flex: 1, 
                    color: "#FF5733",
                    borderColor: "#FF5733",
                    "&:hover": {
                      borderColor: "#C70039",
                      backgroundColor: "rgba(199, 0, 57, 0.1)",
                    },
                  }}
                >
                  Sou gerente
                </Button>

                <Button
                  variant="outlined"
                  onClick={() => setStep("isRecruiter")}
                  sx={{
                    flex: 1,
                    color: "#FF5733",
                    borderColor: "#FF5733",
                    "&:hover": {
                      borderColor: "#C70039",
                      backgroundColor: "rgba(199, 0, 57, 0.1)",
                    },
                  }}
                >
                  Sou recrutador
                </Button>
              </Box>

              <Button
                variant="outlined"
                onClick={() => redirect("/login")}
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
                Já tenho uma conta
              </Button>
            </Box>
          </Container>
        ):
        (
        <div>
          {step === "isRecruiter" && (
            <CreateRecruiterAccountForm/>
          )}
           {step === "isManager" && (
            <CreateManagerAccountForm/>
          )}
          
        </div>
        )
      }
      </Paper>
      </Container>
    )
}


export default SignPage