/* eslint-disable no-nested-ternary */
/* eslint-disable no-unused-vars */
import CheckIcon from '@mui/icons-material/Check';
import {
	Box,
	Divider,
	FormControl,
	Grid,
	ListItem,
	ListItemIcon,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableRow,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { currencyFormat } from '../../../apis/urls';
import { numberFormatterK, numberFormatterLac } from '../../../utils/functions';
// eslint-disable-next-line prettier/prettier
const membershipDuration = "Life Time";
const OrderSummary = ({ membership }) => {
	// const { values } = useFormikContext();
	// // const [bankData, setBankData] = useState([]);
	// // const { loading, requestToServerWith, error: requestError } = useAxios();
	console.log(membership);
	// useEffect(() => {
	// 	// eslint-disable-next-line no-unused-vars
	// 	const fetchData = async () => {
	// 		const response = await requestToServerWith({
	// 			url: membershipUrls.services,
	// 			method: methods.GET,
	// 		});
	// 		setBankData(response?.data?.data || []);
	// 	};
	// 	fetchData();
	// }, [requestToServerWith]);
	return (
		<>
			<Typography variant="h6" textAlign="center" mb={2} sx={{ pb: 3, pt: 3 }}>
				Order Summary
			</Typography>
			<FormControl fullWidth sx={{}} component="fieldset" variant="standard">
				<Grid container spacing={2}>
					<Grid xs={12} md={6} item>
						<Typography variant="h5" sx={{ pt: 2 }}>
							{membership.title}
						</Typography>
						<Typography sx={{ pt: 2 }}>
							{' '}
							Membership Duration{' '}
							<Box component="span" sx={{ color: 'primary.main' }}>
								{membershipDuration}
							</Box>
						</Typography>
						<Typography sx={{ pt: 2, pb: 2, color: 'primary.main' }}>Services :</Typography>
						<Grid direction="rows" container spacing={2}>
							{membership?.service?.map((service) => (
								<Grid item xs={6} sm={6}>
									<ListItem>
										<CheckIcon sx={{ color: 'primary.main', height: 20 }} />

										<Typography variant="body2" color="'primary.main">
											{service.title}
										</Typography>
									</ListItem>
								</Grid>
							))}
						</Grid>
					</Grid>
					<Grid xs={12} md={6} item>
						<Grid container sx={{ pt: 2 }}>
							<Grid item xs={6}>
								<Typography color="text.secondary" align="center" sx={{ fontSize: 12 }}>
									Family Trip
								</Typography>
								<Typography sx={{ fontSize: 24 }} color="text.primary" align="center">
									{numberFormatterK(membership.yearlyFamilyTrip)}
								</Typography>
							</Grid>

							<Grid item xs={6}>
								<Typography color="text.secondary" align="center" sx={{ fontSize: 12 }}>
									Service Unlocked
								</Typography>
								<Typography sx={{ fontSize: 24 }} color="text.primary" align="center">
									{membership.serviceDiscountNumber}+
								</Typography>
							</Grid>
						</Grid>
						<Typography sx={{ pt: 2, color: 'primary.main' }}> Benefits :</Typography>
						<Grid container sx={{ pt: 2 }}>
							<Grid item xs={6}>
								<Typography color="text.secondary" align="center" sx={{ fontSize: 12 }}>
									Discount Margin
								</Typography>
								<Typography sx={{ fontSize: 24 }} color="text.primary" align="center">
									{membership.serviceDiscountPercentage}%
								</Typography>
							</Grid>
							<Grid item xs={6}>
								<Typography color="text.secondary" align="center" sx={{ fontSize: 12 }}>
									Credit Limit
								</Typography>
								<Typography sx={{ fontSize: 24 }} color="text.primary" align="center">
									{numberFormatterLac(membership.creditLimit)}
								</Typography>
							</Grid>
						</Grid>
						<ListItem sx={{ pt: 5 }}>
							<ListItemIcon>
								<CheckIcon sx={{ color: 'primary.main', height: 20 }} />
							</ListItemIcon>
							<Typography variant="body2" color="'primary.main">
								High security and privacy facilities
							</Typography>
						</ListItem>
						<ListItem>
							<ListItemIcon>
								<CheckIcon sx={{ color: 'primary.main', height: 20 }} />
							</ListItemIcon>
							<Typography variant="body2" color="'primary.main">
								Profit Sharing
							</Typography>
						</ListItem>
						<ListItem>
							<ListItemIcon>
								<CheckIcon sx={{ color: 'primary.main', height: 20 }} />
							</ListItemIcon>
							<Typography variant="body2" color="'primary.main">
								Reward Program
							</Typography>
						</ListItem>
						<ListItem>
							<ListItemIcon>
								<CheckIcon sx={{ color: 'primary.main', height: 20 }} />
							</ListItemIcon>
							<Typography variant="body2" color="'primary.main">
								Referal Program
							</Typography>
						</ListItem>
						<ListItem>
							<ListItemIcon>
								<CheckIcon sx={{ color: 'primary.main', height: 20 }} />
							</ListItemIcon>
							{/* <Typography sx={{ fontSize: 12 }} color="'text.secondary">
												Up to 15% discount on Hotel Reservation, Travels and Tourism
											</Typography> */}
							<Typography variant="body2" color="'primary.main">
								Exclusive Gift Box
							</Typography>
						</ListItem>
						<Typography sx={{ pt: 2 }}>Summary</Typography>
						<Divider sx={{ pt: 2 }} />

						<TableContainer>
							<Table aria-label="simple table">
								<TableBody>
									<TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
										<TableCell align="left">{membership.title}</TableCell>
										<TableCell align="right">{currencyFormat(membership.annualFees * 1)} </TableCell>
									</TableRow>
									<TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
										<TableCell align="left">Tax (Calculated at Tax Rate 0%)</TableCell>
										<TableCell align="right">{currencyFormat(membership.annualFees * 0.0)} </TableCell>
									</TableRow>
									<TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
										<TableCell align="left">Old Amount</TableCell>
										<TableCell align="right">{currencyFormat(membership.oldAmound * 1)} </TableCell>
									</TableRow>
								</TableBody>
							</Table>
						</TableContainer>
						<Divider sx={{ pt: 2 }} />
						{/* <Typography sx={{ pt: 2 }}>
							Payment Amount{' '}
							<Box component="span" sx={{ color: 'primary.main' }}>
								{currencyFormat(membership.annualFees * 1.1)}
							</Box>
						</Typography> */}
						<TableContainer>
							<Table aria-label="simple table">
								<TableBody>
									<TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
										<TableCell align="left" sx={{ fontSize: 20 }}>
											Total Payment Amount{' '}
										</TableCell>
										<TableCell align="right" sx={{ color: 'primary.main', fontSize: 20 }}>
											{currencyFormat(membership.annualFees - membership.oldAmound * 1.0)}
										</TableCell>
									</TableRow>
								</TableBody>
							</Table>
						</TableContainer>
					</Grid>
				</Grid>
			</FormControl>
		</>
	);
};
export default OrderSummary;
