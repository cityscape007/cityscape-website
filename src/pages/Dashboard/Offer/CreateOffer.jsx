/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
import { Box, Button, Modal, Tab, Tabs, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import PropTypes from 'prop-types';
// eslint-disable-next-line import/no-extraneous-dependencies
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { marketPlaceUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import ErrorAlert from '../../../components/atoms/ErrorAlert';
import useAuthToken from '../../../hooks/useAuthToken';
import useError from '../../../hooks/useError';
import { showError } from '../../../reducers/ErrorReducer';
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

const CreateOffer = ({ showSnackbarMessage }) => {
	const { state: isAuthenticated } = useAuthToken();
	const classes = useStyles();
	const params2 = useParams();
	const [value, setValue] = useState(1);
	const [tabIndex, settabIndex] = useState(0);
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
				url: marketPlaceUrls.sellOffer,
				method: methods.GET,
			});
			setZonelistData(response?.data?.data || []);
		};
		fetchData();
	}, [requestToServerWith]);
	const onCreateOffer = async (e) => {
		const data = {};
		data.subscribeId = placeId;
		
			const response = await requestToServerWith({
				url: marketPlaceUrls.sellOffer,
				method: methods.POST,
				data,
			});
			console.log(response);
			if (response.data.status) {
				console.log(response.data);
				setShowModal(true);
			
			} else {
				showSnackbarMessage(response.data.message, 'error');
				errorDispatcher(showError(response.data.message));
			}
	
	};
		

	
	return (
		<Box sx={{ textAlign: 'center', py: 10 }}>
			<Box
				sx={{
					width: '60%',
					bgcolor: '#121D20',
					mx: 'auto',
					p: (theme) => theme.spacing(8, 5),
				}}
			>
				<Typography variant="h5" color="primary.main" fontWeight="bold">
					Make a Offer
				</Typography>
				<ErrorAlert />

				<TabPanel value={value} index={1}>
					<Box>
						<Box >
							<Tabs
								value={tabIndex}
								onChange={onTabChanged}
								aria-label="Vertical tabs example"
								centered
							>
								
								<Tab label=" SELL" />
								<Tab label="BUY" disabled/>
							</Tabs>
							<br />
						</Box>
						<TabPanel value={tabIndex} index={0}>

						<Typography
										variant="h6"
										color="primary.main"
										fontWeight="bold"
									>
										Membership Type : PATRON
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
										Buy Value : 10000000 BDT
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
										Sell Value : 20000000 BDT
									</Typography>
								</Box>

								<Box sx={{ my: 4 }}>
									<Button onClick={() => onCreateOffer()}
										type="submit"
										variant="contained"
										className={classes.button}
									>
										Sell Now
									</Button>
								</Box>

								{/* ===success modal=== */}
								<Modal open={showModal} onClose={() => setShowModal(false)}>
									<Box className={classes.modal}>
										<Typography
											id="modal-modal-title"
											variant="h3"
											component="h2"
										>
											Confirmation
										</Typography>
										<Typography id="modal-modal-description" sx={{ my: 2 }}>
										Your offer has been submitted successfully.
										</Typography>
										<Box className={classes.button__container}>
											<Button
												onClick={() => setShowModal(false)}
												className={classes.button}
												variant="contained"
												color="primary"
											>
												Ok
											</Button>
										</Box>
									</Box>
								</Modal>
							</Box>
						</TabPanel>

						<TabPanel value={tabIndex} index={1}>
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
								<Typography variant="h5" color="primary.main" fontWeight="bold">
									Buy Value : 10000000 BDT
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
								<Typography variant="h5" color="primary.main" fontWeight="bold">
									Sell Value : 20000000 BDT
								</Typography>
							</Box>

							<Box sx={{ my: 4 }}>
								<Button
									type="submit"
									variant="contained"
									className={classes.button}
								>
									Buy Now
								</Button>
							</Box>

							{/* ===success modal=== */}
							<Modal open={showModal} onClose={() => setShowModal(false)}>
								<Box className={classes.modal}>
									<Typography
										id="modal-modal-title"
										variant="h3"
										component="h2"
									>
										Reservation Confirmation
									</Typography>
									<Typography id="modal-modal-description" sx={{ my: 2 }}>
										Thanks for booking our place. We will send you more details
										including reservation instructions soon but in the meantime,
										if you have any questions please do not hesitate to ask.
									</Typography>
									<Box className={classes.button__container}>
										<Button
											onClick={() => setShowModal(false)}
											className={classes.button}
											variant="contained"
											color="primary"
										>
											Ok
										</Button>
									</Box>
								</Box>
							</Modal>
						</Box>
						</TabPanel>
					</Box>
				</TabPanel>
			</Box>

			{/* ===success modal=== */}
			<Modal open={showModal} onClose={() => setShowModal(false)}>
				<Box className={classes.modal}>
					<Typography id="modal-modal-title" variant="h3" component="h2">
					 Confirmation
					</Typography>
					<Typography id="modal-modal-description" sx={{ my: 2 }}>
					Your offer has been submitted successfully.
					</Typography>
					<Box className={classes.button__container}>
						<Button
							onClick={() => setShowModal(false)}
							className={classes.button}
							variant="contained"
							color="primary"
						>
							Ok
						</Button>
					</Box>
				</Box>
			</Modal>
		</Box>
	);
};

export default CreateOffer;
