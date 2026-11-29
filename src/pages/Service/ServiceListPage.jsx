/* eslint-disable no-unused-vars */
import { Avatar, Box, Grid, ListItem, ListItemAvatar, ListItemText, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { methods, zoneUrls } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import Slide2Image from '../../assets/images/banner.png';

import appIcon from '../../assets/images/logo_symbol.png';

const useStyles = makeStyles((theme) => ({
	section: {
		position: 'relative',
		padding: theme.spacing(5, 5),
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
				url: zoneUrls.amenitiesList,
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
					Facilities & Services
				</Typography>
			</Box>
			<section className={classes.section}>
				<Box sx={{ pt: 5 }}>
					<Typography variant="h2" sx={{ textAlign: 'center' }}>
						Facilities & Services
					</Typography>
					<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
						<img src={appIcon} alt="example" width={100} />
					</div>
				</Box>
				{/* row start */}
				<Grid container className="container" sx={{ pt: 5 }}>
					{servicesList.map((service, index) => (
						<Grid item xs={12} md={6} key={service.amenitiesId}>
							<ListItem alignItems="center">
								<ListItemAvatar>
									<Avatar alt={service.title} src={service.logoUrl} />
								</ListItemAvatar>
								<ListItemText primary={service.title} />
							</ListItem>
						</Grid>
					))}
				</Grid>

				{/* row end */}
			</section>
		</Box>
	);
};

export default ServicesListPage;
