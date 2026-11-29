/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
import {
	Badge,
	Box, Button, Card,
	CardActionArea,
	CardActions,
	Grid, Table,
	TableBody,
	TableCell,
	TableContainer,
	TableRow, Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import PropTypes from 'prop-types';
// eslint-disable-next-line import/no-extraneous-dependencies
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { marketPlaceUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import useAuthToken from '../../../hooks/useAuthToken';
import useError from '../../../hooks/useError';
import { currency } from '../../../utils/constant';
import { numberFormatterLac } from '../../../utils/functions';
// import reservationFormInitialValues from './formModel/reservationFormInitialValues';
// import reservationFormModel from './formModel/reservationFormModel';
// import validationSchema from './formModel/validationSchema';


const useStyles = makeStyles((theme) => ({
	button: {
		borderRadius: '0 !important',
		backgroundColor: `${theme.palette.primary.main} !important`,
		color: 'black !important',

		'&:hover': {
			backgroundColor: 'white !important',
		},
	},
	modal: {
		position: 'absolute',
		top: '50%',
		left: '50%',
		transform: 'translate(-50%, -50%)',
		width: 400,
		backgroundColor: '#121D20',
		border: '2px solid #000',
		boxShadow: 24,
		padding: theme.spacing(4),
		textAlign: 'center',
	},
}));

const TabPanel = (props) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role="tabpanel"
			hidden={value !== index}
			id={`vertical-tabpanel-${index}`}
			aria-labelledby={`vertical-tab-${index}`}
			style={{ width: '100%' }}
			// eslint-disable-next-line react/jsx-props-no-spreading
			{...other}
		>
			{value === index && (
				<Box sx={{ p: 3 }}>
					<Typography>{children}</Typography>
				</Box>
			)}
		</div>
	);
};

TabPanel.propTypes = {
	// eslint-disable-next-line react/require-default-props
	children: PropTypes.node,
	index: PropTypes.number.isRequired,
	value: PropTypes.number.isRequired,
};

const OfferList = ({ showSnackbarMessage }) => {
	const { state: isAuthenticated } = useAuthToken();
	const classes = useStyles();
	const params2 = useParams();
	const [value, setValue] = useState(1);
	const [tabIndex, settabIndex] = useState(0);
	const [allOffer, setAllOffer] = useState();
	// const { formField, formId } = reservationFormModel;
	const { dispatch: errorDispatcher } = useError();
	const { requestToServerWith, loading } = useAxios();
	const [zonelistData, setZonelistData] = useState([]);
	const [placelistData, setPlacelistData] = useState([]);
	const [showRoomModal, setShowRoomModal] = useState(false);
	const [selectedTable, setSelectedTable] = useState({});
	const [timeslotlist, setTimeslotlist] = useState([]);
	const [placeTable, setPlaceTable] = useState([]);
	const [placeId, setPlaceId] = useState('');

	const [showModal, setShowModal] = useState(false);
	const onTabChanged = (event, newValue) => {
		settabIndex(newValue);
	};
	useEffect(() => {
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: marketPlaceUrls.listOffer,
				method: methods.GET,
			});
			// setZonelistData(response?.data?.data || []);
            console.log(response?.data);
		};
		fetchData();
	}, [requestToServerWith]);

	useEffect(() => {
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: marketPlaceUrls.listOffer,
				method: methods.GET,
			});
			console.log('myOffer');
			console.log(response?.data);
			setAllOffer(response?.data?.data);
		};
		fetchData();
	}, [requestToServerWith]);
	return (
		<Box sx={{ textAlign: 'center', py: 10 }}>
				<Typography variant="h5" color="primary.main" fontWeight="bold">
					Offer List
				</Typography>
			<Box
				sx={{
					width: '60%',
					bgcolor: '#121D20',
					mx: 'auto',
					p: (theme) => theme.spacing(8, 5),
				}}
			>
			
				<br />
				<Grid container spacing={2} alignItems="center" justifyContent="center">
					{allOffer?.map((data) => (
						<Grid item xs={8} md={6}>
							<Badge color="primary" badgeContent={data?.status}>
								<Card
									// color={membershipType.isUserActive ? 'primary' : 'primary'}
									elevation={1}
									to=""
									key={data?.clubMembershipSubscribeOfferId}
									sx={{
										display: 'flex',
										flexDirection: 'column',

										backgroundColor: 'primary',
									}}
								>
									<CardActionArea sx={{}}>
										<TableContainer>
											<Table aria-label="simple table">
												<TableBody>
													<TableRow
														sx={{
															'&:last-child td, &:last-child th': {
																border: 0,
															},
														}}
													>
														<TableCell align="left" sx={{ fontSize: 20 }}>
															Membership Title:{' '}
														</TableCell>
														<TableCell
															align="right"
															sx={{ color: 'primary.main', fontSize: 20 }}
														>
															{data.ClubMembershipType?.title}
														</TableCell>
													</TableRow>

													<TableRow
														sx={{
															'&:last-child td, &:last-child th': {
																border: 0,
															},
														}}
													>
														<TableCell align="left" sx={{ fontSize: 20 }}>
															Selling Price:{' '}
														</TableCell>
														<TableCell
															align="right"
															sx={{ color: 'primary.main', fontSize: 20 }}
														>
															{currency + numberFormatterLac(data?.totalCost)}
														</TableCell>
													</TableRow>
												</TableBody>
											</Table>
										</TableContainer>
									</CardActionArea>
									<CardActions>
									<Box sx={{ display: 'flex', justifyContent: 'center', p: 2,width:'100%' }}>
												<Button variant="outlined" href={`/membership/subscription/offer/detail/${data.clubMembershipSubscribeOfferId}`}>
													Know more
												</Button>
											</Box>
									</CardActions>
								</Card>
							</Badge>
						</Grid>
					))}
				</Grid>
			
			</Box>

		</Box>
	);
};

export default OfferList;
