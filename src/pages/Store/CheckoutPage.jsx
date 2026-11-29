/* eslint-disable no-unused-vars */
import { Box, Grid, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { membershipUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import useError from '../../hooks/useError';
import { showError } from '../../reducers/ErrorReducer';

const useStyles = makeStyles((theme) => ({
	button: {
		color: '#fff !important',
		backgroundImage: `linear-gradient(90deg, #121D20 0%,#121D20 50%,${theme.palette.primary.main} 50%,${theme.palette.primary.main} 100%)`,
		backgroundSize: '200%',
		transition: 'background-position .3s cubic-bezier(.47, .1, 1, .63), color .2s linear !important',
		transitionDelay: '0.0s, 0.15s !important',
		borderRadius: '0 !important',
		padding: `${theme.spacing(0.5, 3)} !important`,
		'&:hover': {
			color: '#272838 !important',
			backgroundPosition: '-100% 100%',
		},
	},
	button__container: {
		// border: `10px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(0.5),
	},
	modal: {
		position: 'absolute',
		top: '50%',
		left: '50%',
		transform: 'translate(-50%, -50%)',
		width: '40%',
		backgroundColor: '#121D20',
		border: '2px solid #000',
		boxShadow: 24,
		padding: theme.spacing(4),
		// textAlign: 'center',
	},
}));

const CheckoutPage = () => {
	const classes = useStyles();
	const { id } = useParams();
	const [itemData, setItemData] = useState([]);
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const { state: error, dispatch: errorDispatcher } = useError();

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await requestToServerWith({
					url: `${membershipUrls.membershipDetails}/${id}`,
					method: methods.GET,
				});
				console.log(response.data.data[0]);
				if (response.data.status) {
					setItemData(response.data.data[0]);
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}
		};
		fetchData();
	}, [requestToServerWith, errorDispatcher, id]);

	return (
		<Box>
			<Grid container maxWidth="lg" mx="auto" spacing={2}>
				<Grid item xs={8} />
				<Grid item xs={4}>
					<Box sx={{ bgcolor: 'lime', p: 2 }}>
						<Typography variant="h5" mb={4}>
							Order Summery
						</Typography>

						<Typography variant="h6" mb={0}>
							Features
						</Typography>
						{itemData?.service?.map((data) => (
							<Box>
								{data?.features?.map((feature) => (
									<Typography key={feature.title} display="block" variant="body1">
										✅ {feature.title}
									</Typography>
								))}
							</Box>
						))}

						<Typography variant="h6" mb={0}>
							Facilities
						</Typography>
						{itemData?.service?.map((data) => (
							<Box>
								{data?.facility?.map((facility) => (
									<Typography key={facility.title} display="block" variant="body1">
										✅ {facility.title}
									</Typography>
								))}
							</Box>
						))}
					</Box>
				</Grid>
			</Grid>
		</Box>
	);
};

export default CheckoutPage;
