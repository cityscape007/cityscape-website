/* eslint-disable no-unused-vars */

import CheckIcon from '@mui/icons-material/Check';
import {
	Badge,
	Box,
	Button,
	Card,
	CardActionArea,
	CardContent,
	CircularProgress,
	Grid,
	ListItem,
	ListItemIcon,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useEffect, useState } from 'react';
import { membershipUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import ErrorAlert from '../../../components/atoms/ErrorAlert';
import useError from '../../../hooks/useError';
import { showError } from '../../../reducers/ErrorReducer';
import { numberFormatterK, numberFormatterLac } from '../../../utils/functions';

const selectItemsArray = [
	{
		id: '1',
		label: '2 persons',
		value: '2',
	},
	{
		id: '2',
		label: '4 persons',
		value: '4',
	},
	{
		id: '3',
		label: '8 persons',
		value: '8',
	},
	{
		id: '4',
		label: '16 persons',
		value: '16',
	},
];

const useStyles = makeStyles((theme) => ({
	avatar: {
		display: 'inline-block',
		border: '2px solid white',
		'&:not(:first-of-type)': {
			marginLeft: theme.spacing.unit,
		},
	},
}));
const StoreItems = () => {
	const [membershipTypes, setMembershipTypes] = useState([]);
	const { loading, requestToServerWith } = useAxios();
	const { state: error, dispatch: errorDispatcher } = useError();
	const classes = useStyles();

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await requestToServerWith({
					url: membershipUrls.membershipList,
					method: methods.GET,
				});

				if (response.data.status) {
					setMembershipTypes(response.data.data);
					console.log(response.data.data);
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}
		};
		fetchData();
	}, [requestToServerWith, errorDispatcher]);

	console.log(membershipTypes);
	return (
		<Box sx={{ p: (theme) => theme.spacing(10, 0, 20, 0) }}>
			<ErrorAlert />
			{!loading ? (
				<div className="container">
					<Box
						sx={{
							display: 'inline-flex',
							flexWrap: 'wrap',
							gap: 1,
							mx: 'auto',
							width: '100%',
							justifyContent: 'space-between',
						}}
					>
						{membershipTypes?.map((membershipType, index) => (
							<Badge
								color="primary"
								badgeContent={membershipType.isPaid ? 'Paid' : 'Purchased'}
								invisible={!membershipType.isUserActive}
							>
								<Card
									// color={membershipType.isUserActive ? 'primary' : 'primary'}
									elevation={1}
									to={`/membership/${membershipType.membershipId}`}
									key={membershipType.membershipId}
									sx={{
										display: 'flex',
										flexDirection: 'column',
										maxWidth: 300,
										backgroundColor: !membershipType.isUserActive ? 'primary' : '#2F2F30',
									}}
								>
									<CardActionArea sx={{}}>
										{/* <Box>
										<img src={membershipType.featureImage} alt="Logo" width="100%" />
									</Box> */}
										<Typography gutterBottom variant="h6" textAlign="center" sx={{ pt: 2 }}>
											{membershipType.title}
										</Typography>
										<Typography gutterBottom variant="h6" textAlign="center" sx={{ pt: 2 }}>
											{membershipType.isUserActive}
										</Typography>
										{/* <Divider light /> */}
										{/* <CardMedia component="img" height="340" image={membershipType.featureImage} alt="green iguana" /> */}
										<CardContent>
											{/* <Typography variant="h6" color="text.secondary" align="center">
											Initial {currencyFormat(membershipType.initialFees)}
										</Typography> */}
											{/* <Typography variant="h6" color="text.secondary" align="center">
											Yearly {numberFormatter(membershipType.annualFees)}
										</Typography> */}
											<Typography align="center">
												৳
												<Box component="span" sx={{ color: 'text.primary', fontSize: 30, align: 'center' }}>
													{numberFormatterLac(membershipType.initialFees)}
												</Box>
											</Typography>

											<Grid container sx={{ pt: 2 }}>
												<Grid item xs={6}>
													<Typography color="text.secondary" align="center" sx={{ fontSize: 12 }}>
														Family Trip
													</Typography>
													<Typography sx={{ fontSize: 24 }} color="text.primary" align="center">
														{numberFormatterK(membershipType.yearlyFamilyTrip)}
													</Typography>
												</Grid>

												<Grid item xs={6}>
													<Typography color="text.secondary" align="center" sx={{ fontSize: 12 }}>
														Service Unlocked
													</Typography>
													<Typography sx={{ fontSize: 24 }} color="text.primary" align="center">
														{membershipType.serviceDiscountNumber}+
													</Typography>
												</Grid>
											</Grid>
											<Grid container sx={{ pt: 2 }}>
												<Grid item xs={6}>
													<Typography color="text.secondary" align="center" sx={{ fontSize: 12 }}>
														Discount Margin
													</Typography>
													<Typography sx={{ fontSize: 24 }} color="text.primary" align="center">
														{membershipType.serviceDiscountPercentage}%
													</Typography>
												</Grid>
												<Grid item xs={6}>
													<Typography color="text.secondary" align="center" sx={{ fontSize: 12 }}>
														Credit Limit
													</Typography>
													<Typography sx={{ fontSize: 24 }} color="text.primary" align="center">
														{numberFormatterLac(membershipType.creditLimit)}
													</Typography>
												</Grid>
											</Grid>

											<ListItem sx={{ pt: 2 }}>
												<ListItemIcon>
													<CheckIcon sx={{ color: 'primary.main', height: 15 }} />
												</ListItemIcon>
												<Typography color="text.secondary" sx={{ fontSize: 12 }}>
													High security and privacy facilities
												</Typography>
											</ListItem>
											<ListItem>
												<ListItemIcon>
													<CheckIcon sx={{ color: 'primary.main', height: 15 }} />
												</ListItemIcon>
												<Typography color="text.secondary" sx={{ fontSize: 12 }}>
													Profit Sharing
												</Typography>
											</ListItem>
											<ListItem>
												<ListItemIcon>
													<CheckIcon sx={{ color: 'primary.main', height: 15 }} />
												</ListItemIcon>
												<Typography color="text.secondary" sx={{ fontSize: 12 }}>
													Reward Program
												</Typography>
											</ListItem>
											<ListItem>
												<ListItemIcon>
													<CheckIcon sx={{ color: 'primary.main', height: 15 }} />
												</ListItemIcon>
												<Typography color="text.secondary" sx={{ fontSize: 12 }}>
													Referal Program
												</Typography>
											</ListItem>
											<ListItem>
												<ListItemIcon>
													<CheckIcon sx={{ color: 'primary.main', height: 15 }} />
												</ListItemIcon>
												{/* <Typography sx={{ fontSize: 12 }} color="'text.secondary">
												Up to 15% discount on Hotel Reservation, Travels and Tourism
											</Typography> */}
												<Typography color="text.secondary" sx={{ fontSize: 12 }}>
													Exclusive Gift Box
												</Typography>
											</ListItem>
											<Box sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
												<Button variant="outlined" href={`/membership/${membershipType.membershipId}`}>
													Know more
												</Button>
											</Box>
										</CardContent>
									</CardActionArea>
								</Card>
							</Badge>
						))}
					</Box>
				</div>
			) : (
				<Box sx={{ textAlign: 'center' }}>
					<CircularProgress />
				</Box>
			)}
		</Box>
	);
};

export default StoreItems;
