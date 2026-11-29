/* eslint-disable react/button-has-type */
/* eslint-disable arrow-body-style */
/* eslint-disable prettier/prettier */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */


import { Box, Grid, Typography,Container, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import bannerImg from '../../assets/images/leadspace_expanded_c.jpeg';
import JoinTalentNetwork from './JoinTalentNetwork';

const Career = () => {
	const navigateTo = useNavigate();
	const handleSearch = async (data, actions) => {
		
		navigateTo('/careers/search');
	};
	
	return (
	<Container sx={{ padding: (theme) => theme.spacing(10) }}>
	<Grid container spacing={4} alignItems="center" sx={{ py: 6 }}>
	  <Grid item xs={12} md={6}>
		<Typography variant="h2" component="h1" gutterBottom>
		  Define your career with Cityscape Lifestyle
		</Typography>
		<Typography variant="body1" sx={{ mb: 4 }}>
		  Our curiosity runs deep. That's why we let you explore new paths at your own speed—making sure you're constantly learning. Discover the possibilities.
		</Typography>
		<Button variant="contained" color="primary" onClick={handleSearch}>
		  Search jobs
		</Button>
	  </Grid>
	  <Grid item xs={12} md={6}>
		<Box component="img" src={bannerImg} alt="IBM Career" sx={{ width: '100%', borderRadius: 2 }} />
	  </Grid>
	</Grid>
	<JoinTalentNetwork />
  </Container>
	);


};

export default Career;




