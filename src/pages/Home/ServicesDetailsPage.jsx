import CheckIcon from '@mui/icons-material/Check';
import { Box, Grid, ListItem, ListItemIcon, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { membershipUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';

const ServicesDetailsPage = () => {
	const [service, setService] = useState({});
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const params = useParams();
	const { id } = params;
	useEffect(() => {
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: `${membershipUrls.servicesdetails}/${id}`,
				method: methods.GET,
			});
			setService(response?.data?.data || []);
			console.log(response?.data?.data);
		};
		fetchData();
	}, [requestToServerWith, setService, id]);
	console.log(service);
	return (
		<Box className="container" sx={{ pt: 20 }}>
			{!loading && !requestError ? (
				<>
					<Typography variant="h4" component="h4">
						{service.title}
					</Typography>
					<Grid container columnSpacing={12}>
						<Grid item xs={12}>
							<Box>
								<Box sx={{ pt: 3 }}>
									<img src={service.coverImage} alt="coverimage" width="100%" height="350px" />
								</Box>
								<Box sx={{ pt: 3, pb: 1 }}>
									<Typography
										variant="subtitle1"
										dangerouslySetInnerHTML={{
											__html: service.summary,
										}}
									/>
								</Box>
								<Box>
									<Typography
										variant="subtitle2"
										dangerouslySetInnerHTML={{
											__html: service.description,
										}}
									/>
								</Box>
							</Box>
							<Box sx={{ py: 5 }}>
								<Typography variant="h6" color="primary">
									Features:
								</Typography>
								{service?.features?.map((feature) => (
									<ListItem>
										<ListItemIcon>
											<CheckIcon sx={{ color: 'primary.main', height: 20 }} />
										</ListItemIcon>
										<Typography variant="body2" color="'primary.main">
											{feature.title}
										</Typography>
									</ListItem>
								))}
								<Typography variant="h6" color="primary">
									Facilities:
								</Typography>
								{service?.facility?.map((facility) => (
									<ListItem>
										<ListItemIcon>
											<CheckIcon sx={{ color: 'primary.main', height: 20 }} />
										</ListItemIcon>
										<Typography variant="body2" color="'primary.main">
											{facility.title} for {facility?.membership[0].title} members
										</Typography>
									</ListItem>
								))}
							</Box>
						</Grid>
					</Grid>
				</>
			) : (
				<Box> </Box>
			)}
		</Box>
	);
};

export default ServicesDetailsPage;
