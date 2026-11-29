/* eslint-disable react/button-has-type */
/* eslint-disable arrow-body-style */
/* eslint-disable prettier/prettier */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Grid ,Container } from '@mui/material';

const JoinTalentNetwork = () => {

  const navigateTo = useNavigate();

  const handleRegister = async (data, actions) => {
		
		navigateTo('/careers/register');
	};
  return (
    <Box sx={{ py: 6, textAlign: 'center', }}>
      <Container>
        <Grid container justifyContent="center" alignItems="center">
          <Grid item xs={12}>
            <Typography variant="h3" component="h2" gutterBottom>
              Join our talent network
            </Typography>
            <Typography variant="body1" sx={{ mb: 4 }}>
              Stay up-to-date on career opportunities that match your skills and interests.
            </Typography>
            <Button variant="contained" color="primary" onClick={handleRegister}>
              Register
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default JoinTalentNetwork;
