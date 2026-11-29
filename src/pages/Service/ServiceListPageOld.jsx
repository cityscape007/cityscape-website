/* eslint-disable no-unused-vars */
import { alpha, Box, Grid, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { membershipUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import Slide2Image from '../../assets/images/banner.png';

import StyledButton from '../../components/atoms/StyledButton';

const useStyles = makeStyles((theme) => ({
	section: {
		position: 'relative',
		padding: theme.spacing(10, 10),
		// background: 'red',
	},
	headerSection: {
		backgroundSize: 'cover',
		padding: theme.spacing(20, 10),
		textAlign: 'center',
		// position: 'relative',
	},
}));

const ServicesListPage = () => {
	const classes = useStyles();
	const [servicesList, setServicesList] = useState([]);
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const navigateTo = useNavigate();

	const servicesDetailsClick = (service) => {
		navigateTo(`/servicedetails/${service.serviceId}`);
	};

	useEffect(() => {
		// eslint-disable-next-line no-unused-vars
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: membershipUrls.services,
				method: methods.GET,
			});
			setServicesList(response?.data?.data || []);
		};
		fetchData();
	}, [requestToServerWith]);

	return (
		<Box>
			<Box
				className={[classes.headerSection].join(' ')}
				sx={{
					background: `linear-gradient(0deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${Slide2Image})`,
					backgroundSize: 'cover',
				}}
			>
				<Typography variant="h2" fontWeight="bolder" className={[classes.slide__slogan].join(' ')} sx={{ pt: 4 }}>
					All Premiums, One Place
				</Typography>
			</Box>
			<section className={classes.section}>
				{/* row start */}

				{servicesList.map((service, index) => (
					<Grid container direction="row" alignItems="stretch" key={service.serviceId}>
						<Grid item xs={6} order={{ md: index % 2, lg: index % 2 }}>
							<Box sx={{ overflow: 'hidden', height: '100%' }}>
								<Box
									component="img"
									sx={{
										objectFit: 'cover',
										width: '100%',
										height: '100%',
										transition: 'transform 0.5s',
										cursor: 'pointer',
										'&:hover': { transform: 'scale(1.2)' },
									}}
									src={service.featureImage}
									alt="test"
								/>
							</Box>
						</Grid>
						<Grid item xs={6}>
							<Box
								sx={{
									bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.5),
									p: 4,
									display: 'flex',
									flexDirection: 'column',
									justifyContent: 'center',
									gap: 2,
									height: '100%',
								}}
							>
								<Typography variant="body2" letterSpacing={4}>
									{service.subtitle}
								</Typography>
								<Typography variant="h4" letterSpacing={2}>
									{service.title}
								</Typography>
								<Typography variant="subtitle1">{service.description}</Typography>
								<StyledButton
									onClick={() => {
										servicesDetailsClick(service);
									}}
									sx={{ width: 'fit-content' }}
								>
									Learn More
								</StyledButton>
							</Box>
						</Grid>
					</Grid>
				))}

				{/* row end */}
			</section>
		</Box>
	);
};

export default ServicesListPage;
