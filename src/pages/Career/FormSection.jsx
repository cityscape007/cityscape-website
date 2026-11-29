/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable arrow-body-style */
/* eslint-disable prettier/prettier */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */

import React from 'react';
import { Grid, Container, Typography, TextField, Button, Checkbox, FormControlLabel, FormGroup, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import bannerImg from '../../assets/images/moody_tnf_image.jpg';

const FormSection = () => {
    return (
        <Container sx={{ padding: (theme) => theme.spacing(10) }}>
      <Grid container spacing={4} sx={{ py: 6 }}>
        <Grid item xs={12} md={6}>
          <img src={bannerImg} alt="Team" style={{ width: '100%', borderRadius: 8 }} />
          <Typography variant="h3" component="h2" sx={{ mt: 4 }}>
            Let's connect!
          </Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>
            Stay connected by joining our Talent Network. Tell us more about yourself and we'll keep you up to date regarding upcoming events and career opportunities that match your interests.
          </Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h5" component="h3" gutterBottom>
            *Fields required
          </Typography>
          <form>
            <TextField label="First Name" variant="outlined" fullWidth required sx={{ mb: 2 }} />
            <TextField label="Last Name" variant="outlined" fullWidth required sx={{ mb: 2 }} />
            <TextField label="Primary Email" variant="outlined" fullWidth required sx={{ mb: 2 }} />
            <Button variant="outlined" component="label" fullWidth sx={{ mb: 2 }}>
              Upload resume
              <input type="file" hidden />
            </Button>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required variant="outlined" sx={{ mb: 2 }}>
                  <InputLabel>Primary Country/Region</InputLabel>
                  <Select>
                    <MenuItem value=""><em>Choose an option</em></MenuItem>
                    {/* Add more options as needed */}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required variant="outlined" sx={{ mb: 2 }}>
                  <InputLabel>Experience Level</InputLabel>
                  <Select>
                    <MenuItem value=""><em>Choose an option</em></MenuItem>
                    {/* Add more options as needed */}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required variant="outlined" sx={{ mb: 2 }}>
                  <InputLabel>Area of Interest</InputLabel>
                  <Select>
                    <MenuItem value=""><em>Choose an option</em></MenuItem>
                    {/* Add more options as needed */}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required variant="outlined" sx={{ mb: 2 }}>
                  <InputLabel>Communities of Interest</InputLabel>
                  <Select>
                    <MenuItem value=""><em>Choose an option</em></MenuItem>
                    {/* Add more options as needed */}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
            <FormGroup sx={{ mb: 2 }}>
              <FormControlLabel
                control={<Checkbox required />}
                label="* I confirm that I have read, understand and agree to Cityscape Lifestyle's Privacy Policy."
              />
            </FormGroup>
            <Button variant="contained" color="primary" fullWidth type="submit">
              Join
            </Button>
          </form>
          <Typography variant="body2" sx={{ mt: 2 }}>
            By clicking “Join” you agree to receive career opportunity information from Cityscape Lifestyle.
            <br /><br />
            Please consult our <a href="#">Privacy Policy</a> to know more about how we collect, use and transfer the personal data we will be requesting.
            <br /><br />
            China and South Korea residents – I agree that my personal information may be transferred outside the country for the purpose stated above.
            <br /><br />
            California residents – review our <a href="#">notice and your privacy choices</a>.
          </Typography>
        </Grid>
      </Grid>
      </Container>
    );
  };
export default FormSection;
