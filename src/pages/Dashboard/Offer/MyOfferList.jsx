/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
import {
	Badge,
	Box,
	Button,
	Card,
	CardActions,
	CardContent,
	Divider,
	Grid,
	Modal,
	Tab,
	Tabs,
	Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import PropTypes from 'prop-types';
// eslint-disable-next-line import/no-extraneous-dependencies
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { currencyFormat, marketPlaceUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import { withSnackbar } from '../../../hoc/SnackbarHOC';
import useAuthToken from '../../../hooks/useAuthToken';
import useError from '../../../hooks/useError';
import { showError } from '../../../reducers/ErrorReducer';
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

const MyOfferList = ({ showSnackbarMessage }) => {
	const { state: isAuthenticated } = useAuthToken();
	const classes = useStyles();
	const params2 = useParams();
	const [value, setValue] = useState(1);
	const [offerModalData, setOfferModalData] = useState();
	const [tabIndex, settabIndex] = useState(0);
	const [myOfferData, setMyOfferData] = useState();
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

	const [enable, setEnable] = useState(false);

	const [showModal, setShowModal] = useState(false);
	const onTabChanged = (event, newValue) => {
		settabIndex(newValue);
	};
	const onClickCreateOffer = () => {
		setShowModal(true);
	};
	useEffect(() => {
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: marketPlaceUrls.membershipOfferData,
				method: methods.GET,
			});
			console.log('offer price');
			console.log(response?.data?.data);
			setEnable(response?.data?.data);

			setOfferModalData(response?.data?.data);
		};
		fetchData();
	}, [requestToServerWith]);

	useEffect(() => {
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: marketPlaceUrls.myOffer,
				method: methods.GET,
			});
			console.log('myOffer');
			console.log(response?.data);
			setMyOfferData(response?.data?.data);
		};
		fetchData();
	}, [requestToServerWith]);

	const onCreateOffer = async (e) => {
		const data = {};
		data.subscribeId = offerModalData?.clubMembershipSubscribeId;

		const response = await requestToServerWith({
			url: marketPlaceUrls.sellOffer,
			method: methods.POST,
			data,
		});
		setShowModal(false);
		console.log(response);
		if (response.data.status) {
			console.log(response.data);
		} else {
			showSnackbarMessage(response.data.message, 'error');
			errorDispatcher(showError(response.data.message));
		}
	};

	return (
		<Box>
			{enable ? (
	<Box sx={{ textAlign: 'center' }}>

	<Box display="flex" alignItems="right" justifyContent="end">
		{/* <StyledButton onClick={onClickCreateOffer}>Create Offer</StyledButton> */}
		<Button onClick={onClickCreateOffer} variant="outlined">Create Offer</Button>
	</Box>
	<Box
		sx={{
			width: '100%',
			mx: 'auto',
			p: (theme) => theme.spacing(8, 5),
		}}
	>
		<Typography variant="h5" color="primary.main" fontWeight="bold">
			My Offer
		</Typography>
		<br />
		<Grid container spacing={2} alignItems="center" justifyContent="center">
			{myOfferData?.map((data) => (
				<Grid item xs={8} md={6}>
					<Badge color="primary" badgeContent={data?.status}>
					
						<Card>
							<CardContent>
								<Box
									sx={{
										alignItems: 'center',
										display: 'flex',
										flexDirection: 'column',
									}}
								>
									<Typography
										color="primary.main"
										gutterBottom
										variant="h5"
									>
										Membership Title: {' '}
										{data.ClubMembershipType?.title}
									</Typography>
	
									<Typography
										color="primary.main"
										gutterBottom
										variant="h5"
									>
										Selling Price:{' '}
										{currency + numberFormatterLac(data?.totalCost)}
									</Typography>
	
									<Typography
										color="textSecondary"
										gutterBottom
										variant="body1"
									>
										Created At:{' '}
										{format(new Date(data?.setOn), 'MMMM dd, yyyy')}
									</Typography>
								</Box>
							</CardContent>
							<Divider />
							<CardActions>
								<Button color="primary" fullWidth variant="text">
									Details
								</Button>
							</CardActions>
						</Card>
					</Badge>
				</Grid>
			))}
		</Grid>
	</Box>
	
	<Modal open={showModal} onClose={() => setShowModal(false)}>
		<Box className={classes.modal}>
			<Typography id="modal-modal-title" variant="h6" component="h6">
				Crteate Your Offer
			</Typography>
			<TabPanel value={value} index={1}>
				<Box>
					<Box>
						<Tabs
							value={tabIndex}
							onChange={onTabChanged}
							aria-label="Vertical tabs example"
							centered
						>
							<Tab label=" SELL" />
							{/* <Tab label="BUY" disabled/> */}
						</Tabs>
					</Box>
					<TabPanel value={tabIndex} index={0}>
						<Typography variant="h6" color="primary.main" fontWeight="bold">
							Membership Type : {offerModalData?.ClubMembershipType?.title}
						</Typography>
						<Box sx={{ textAlign: 'center', py: 5 }}>
							<Box
								sx={{
									width: '100%',
									bgcolor: '#121D20',
									border: '1px solid grey',
									mx: 'auto',
									p: 2,
								}}
							>
								<Typography
									variant="h5"
									color="primary.main"
									fontWeight="bold"
								>
									Buying Price :{' '}
									{currencyFormat(offerModalData?.buyingPrice)}
								</Typography>
							</Box>
							<Box sx={{ height: '20px' }} />
							<Box
								sx={{
									width: '100%',
									bgcolor: '#121D20',
									border: '1px solid grey',
									mx: 'auto',
									p: 2,
								}}
							>
								<Typography
									variant="h5"
									color="primary.main"
									fontWeight="bold"
								>
									Selling Price (Current) :{' '}
									{currencyFormat(offerModalData?.sellingPrice)}
								</Typography>
							</Box>
	
							<Box sx={{ my: 4 }}>
								<Button
									onClick={() => onCreateOffer()}
									type="submit"
									variant="contained"
									className={classes.button}
								>
									Sell Now
								</Button>
							</Box>
						</Box>
					</TabPanel>
				</Box>
			</TabPanel>
		</Box>
	</Modal>
	</Box>
) : (
	// <CircularProgress />
	<Box  sx={{ textAlign: 'center' }}>
		<Typography variant="h4">No Data Found</Typography>
	</Box>
)}

		</Box>
	
	);
};

export default withSnackbar(MyOfferList);
