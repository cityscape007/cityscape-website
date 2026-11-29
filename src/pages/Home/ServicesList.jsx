import {
	Avatar,
	Box,
	Card,
	CardContent,
	CardMedia,
	CircularProgress,
	Divider,
	Grid,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	ListSubheader,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { membershipUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';

const ServicesList = () => {
	const [servicesData, setServicesData] = useState([]);
	const { loading, requestToServerWith, error: requestError } = useAxios();

	useEffect(() => {
		// eslint-disable-next-line no-unused-vars
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: membershipUrls.services,
				method: methods.GET,
			});
			setServicesData(response?.data?.data || []);
		};
		fetchData();
	}, [requestToServerWith]);

	console.log(servicesData);

	return (
		<Box>
			{!loading && !requestError ? (
				<Grid container>
					<Grid xs={12} spacing={3} item>
						{servicesData.map((service) => (
							<Card
								sx={{
									maxWidth: 345,
									position: 'relative',
									border: (theme) => `2px solid ${theme.palette.primary.main}`,
								}}
							>
								<CardMedia component="img" height="140" image={service.featureImage} />
								<CardContent>
									<Typography gutterBottom variant="h5" component="div">
										{service.title}
									</Typography>
									<Typography variant="body2" color="text.secondary">
										{service.description}
									</Typography>
									<List
										sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.default1' }}
										subheader={<ListSubheader>Facility</ListSubheader>}
									>
										{service.facility.map((facility) => (
											<>
												<ListItem>
													<ListItemAvatar>
														<Avatar alt={facility.title} src={facility.featureImage} sx={{ width: 35, height: 35 }} />
													</ListItemAvatar>
													<ListItemText id="switch-list-label-wifi" primary={facility.title} />
													{facility.membership.map((membership) => (
														<Avatar
															alt={membership.title}
															src={membership.featureImage}
															sx={{ width: 35, height: 35 }}
														/>
													))}
												</ListItem>
												<Divider variant="inset" component="li" />
											</>
										))}
									</List>
									<List
										sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
										subheader={<ListSubheader>Feature</ListSubheader>}
									>
										{service.features.map((feature) => (
											<>
												<ListItem>
													<ListItemAvatar>
														<Avatar alt={feature.title} src={feature.featureImage} sx={{ width: 35, height: 35 }} />
													</ListItemAvatar>
													<ListItemText id="switch-list-label-wifi" primary={feature.title} />
													{feature.membership.map((membership) => (
														<Avatar
															alt={membership.title}
															src={membership.featureImage}
															sx={{ width: 35, height: 35 }}
														/>
													))}
												</ListItem>

												<Divider variant="inset" component="li" />
											</>
										))}
									</List>
									<List
										sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
										subheader={<ListSubheader>Membership Type</ListSubheader>}
									>
										{service.membership.map((membership) => (
											<div>
												<ListItem alignItems="cebter">
													<ListItemAvatar>
														<Avatar
															alt={membership.title}
															src={membership.featureImage}
															sx={{ width: 35, height: 35 }}
														/>
													</ListItemAvatar>
													<ListItemText primary={membership.title} />
												</ListItem>
											</div>
										))}
									</List>
								</CardContent>
							</Card>
						))}
						{/* </FormGroup> */}
					</Grid>
				</Grid>
			) : (
				<CircularProgress />
			)}
		</Box>
	);
};

export default ServicesList;
