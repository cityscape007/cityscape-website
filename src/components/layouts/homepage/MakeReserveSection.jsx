/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */

import {
	Box,
	Button,
	Card,
	CardActionArea,
	CardContent,
	CardMedia,
	Grid,
	Modal,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
// eslint-disable-next-line import/no-extraneous-dependencies
import axios from 'axios';
import { format, isBefore, isWeekend } from 'date-fns';
import { Form, Formik } from 'formik';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { baseURL, methods, reservationUrls } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import { withSnackbar } from '../../../hoc/SnackbarHOC';
import useAuthToken from '../../../hooks/useAuthToken';
import useError from '../../../hooks/useError';
import { showError } from '../../../reducers/ErrorReducer';
import ErrorAlert from '../../atoms/ErrorAlert';
import SelectInput from '../../atoms/SelectInput';
import TextInput from '../../atoms/TextInput';
import DateInputField from '../../molecules/DateInputField';
import reservationFormInitialValues from './formModel/reservationFormInitialValues';
import reservationFormModel from './formModel/reservationFormModel';
import validationSchema from './formModel/validationSchema';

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

const MakeReserveSection = ({ showSnackbarMessage }) => {
	const { state: isAuthenticated } = useAuthToken();
	const classes = useStyles();
	const params2 = useParams();
	const { formField, formId } = reservationFormModel;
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

	useEffect(() => {
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: reservationUrls.zonelist,
				method: methods.GET,
			});
			setZonelistData(response?.data?.data || []);
		};
		fetchData();
	}, [requestToServerWith]);
	const onSubmitHandler = async (data, actions) => {
		console.log(data);
		try {
			const response = await requestToServerWith({
				url: isAuthenticated ? reservationUrls.createCustomer : reservationUrls.create,
				method: methods.POST,
				data,
			});
			console.log(response);
			if (response.data.status) {
				console.log(response.data);
				//	showSnackbarMessage('Congratulations!! Reservation Done');
				setShowModal(true);
				actions.resetForm();
			} else {
				showSnackbarMessage(response.data.message, 'error');
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.log(e);
		} finally {
			actions.setSubmitting(false);
		}
	};

	const ammount = (day) => {
		if (isBefore(new Date(Date.now() - 86400000), day)) {
			if (isBefore(day, new Date(Date.now()))) {
				return '10k';
			}
			if (isBefore(day, new Date(Date.now() + 86400000 * 2))) {
				return '8k';
			}
			if (isBefore(day, new Date(Date.now() + 86400000 * 6))) {
				return '7k';
			}
			if (isWeekend(day)) {
				return '6k';
			}
			return '5k';
		}
		return '';
	};

	const onPersonChange = async (zoneId) => {
		setShowRoomModal(true);
	};
	const onPlaceChange = (id) => {
		setPlaceId(id);
	};

	const onChangeReservationDate = (newDate) => {
		// eslint-disable-next-line no-alert
		alert('Reservation');
		const data = {};
		const { id } = params2;
		console.log(params2);

		data.placeId = placeId;
		data.reservationDate = format(newDate, 'yyyy-MM-dd');
		console.log(newDate);
		try {
			const url = reservationUrls.tableSlot;
			axios
				.post(baseURL + url, data)
				.then((response) => {
					console.log(response);
					if (response.data.status) {
						console.log(response.data);
						setPlaceTable(response.data);
					}
				})
				.catch((error) => {});
		} catch (e) {
			console.log(e);
		} finally {
			// actions.setSubmitting(false);
		}
	};

	const onZoneChange = async (zoneId) => {
		const response2 = await requestToServerWith({
			url: `${reservationUrls.placelist}?zoneId=${zoneId}`,
			method: methods.GET,
		});
		console.log(response2);
		setPlacelistData(response2?.data?.data || []);
		// const fetchData1 = async () => {
		// 	const response = await requestToServerWith({
		// 		url: `${reservationUrls.placelist}?zone_id=${zoneId}`,
		// 		method: methods.GET,
		// 	});
		// 	console.log(response);
		// 	// setPlacelistData(response?.data?.data || []);
		// };
		// fetchData1();
	};
	const onTableClick = async (table) => {
		const data = {
			placeId: table.placeId,
			placeTableId: table.placeTableId,
			reservationDate: new Date(),
		};
		axios
			.post(baseURL + reservationUrls.openslot, data)
			.then((response) => {
				console.log(response);
				if (response.data.status) {
					console.log(response.data);
					setTimeslotlist(response.data.data);
				}
			})
			.catch((error) => {});

		setShowRoomModal(false);
		setSelectedTable(table);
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
					Make a Reservation asds
				</Typography>
				<ErrorAlert />
				<Formik
					initialValues={{ isAuthenticated, ...reservationFormInitialValues }}
					onSubmit={onSubmitHandler}
					validationSchema={validationSchema}
					// validate={(values) => {
					// 	const context = { isAuthenticated };
					// 	return validationSchema.validate(values, { context }).catch((err) => {
					// 		throw yupToFormErrors(err);
					// 	});
					// }}
				>
					{({ isSubmitting }) => (
						<Form id={formId} context={{ isAuthenticated }}>
							<Box sx={{ bgcolor: '#121D20' }}>
								<fieldset style={{ border: 'none' }}>
									<Grid container spacing={2} alignItems="center">
										{!isAuthenticated ? (
											<>
												<Grid item md={6} sm={6} xs={12}>
													<TextInput
														variant="standard"
														fullWidth
														label={formField.name.label}
														name={formField.name.name}
													/>
												</Grid>
												<Grid item md={6} sm={6} xs={12}>
													<TextInput
														variant="standard"
														fullWidth
														isRequired
														label={formField.mobileNumber.label}
														name={formField.mobileNumber.name}
													/>
												</Grid>
											</>
										) : null}
										<Grid item md={6} sm={6} xs={12}>
											<input name="isAuthenticated" hidden />
											<SelectInput
												variant="standard"
												options={zonelistData.map((item) => ({
													...item,
													id: item.zoneId,
													label: item.name,
													value: item.zoneId,
												}))}
												fullWidth
												isRequired
												label={formField.zoneId.label}
												name={formField.zoneId.name}
												onOptionChange={(e) => {
													onZoneChange(e);
												}}
												boxStyles={{ py: 2 }}
											/>
										</Grid>
										<Grid item md={6} sm={6} xs={12}>
											<SelectInput
												variant="standard"
												options={placelistData.map((item) => ({
													...item,
													id: item.placeId,
													label: item.name,
													value: item.placeId,
												}))}
												fullWidth
												isRequired
												label={formField.placeId.label}
												name={formField.placeId.name}
												boxStyles={{ py: 2 }}
												disabled={!placelistData.length}
												onOptionChange={(e) => {
													onPlaceChange(e);
												}}
											/>
										</Grid>
										<Grid item md={6} sm={6} xs={12}>
											<DateInputField
												sx={{ my: 2 }}
												type="date"
												label="Reservation Date sss"
												name="rd"
												fullWidth
												boxStyles={{ py: 2 }}
											/>
											{/* <LocalizationProvider dateAdapter={AdapterDateFns}>
												<DatePicker
													label="Reservation Date"
													onChange={onChangeReservationDate}
													renderInput={(params) => (
														<TextField
															variant="standard"
															{...params}
															sx={{
																'& .MuiInput-underline:after': {
																	borderBottomColor: 'primary.main',
																},
															}}
														/>
													)}
													renderDay={(day, _value, DayComponentProps) => (
														<Badge
															key={day.toString().slice(0, 1)}
															overlap="circular"
															badgeContent={ammount(day)}
															max={99999}
															color={isBefore(new Date(Date.now() - 86400000), day) ? 'success' : 'secondary'}
														>
															<PickersDay {...DayComponentProps} />
														</Badge>
													)}
												/>
											</LocalizationProvider> */}
										</Grid>
										<Grid item md={6} sm={6} xs={12}>
											<SelectInput
												variant="standard"
												options={selectItemsArray}
												fullWidth
												isRequired
												label={formField.numberOfPerson.label}
												name={formField.numberOfPerson.name}
												boxStyles={{ py: 2 }}
												onOptionChange={(e) => {
													onPersonChange(e);
												}}
											/>
										</Grid>

										{/* <Grid item md={4} sm={4} xs={12}>
											<DateInputField
												type="time"
												label="Reservation Time"
												fullWidth
												isRequired
												name="reservationTime"
											/>
										</Grid> */}
									</Grid>
								</fieldset>
							</Box>
							<Box sx={{ my: 4 }}>
								<Button
									type="submit"
									variant="contained"
									className={classes.button}
									disabled
									sx={{ backgroundColor: 'gray !important' }}
								>
									Book Now
								</Button>
							</Box>
						</Form>
					)}
				</Formik>

				<Typography>
					<Typography variant="span" color="primary.main">
						Hotline Number:
					</Typography>{' '}
					+880 1324-249067
				</Typography>
			</Box>

			{/* ===success modal=== */}
			<Modal open={showModal} onClose={() => setShowModal(false)}>
				<Box className={classes.modal}>
					<Typography id="modal-modal-title" variant="h3" component="h2">
						Reservation Confirmation
					</Typography>
					<Typography id="modal-modal-description" sx={{ my: 2 }}>
						Thanks for booking our place. We will send you more details including reservation instructions soon but in
						the meantime, if you have any questions please do not hesitate to ask.
					</Typography>
					<Box className={classes.button__container}>
						<Button onClick={() => setShowModal(false)} className={classes.button} variant="contained" color="primary">
							Ok
						</Button>
					</Box>
				</Box>
			</Modal>
			<Modal open={showRoomModal} onClose={() => setShowRoomModal(false)}>
				<Box className={classes.modal}>
					<Typography id="modal-modal-title" variant="h3" component="h2">
						Table
					</Typography>
					<Grid container spacing={2}>
						{placeTable?.map((table, index) => (
							<Grid item md={4} sm={6} xs={12} key={table.id}>
								<Card
									onClick={(e) => {
										onTableClick(table);
									}}
								>
									<CardActionArea>
										<CardMedia
											component="img"
											alt="Contemplative Reptile"
											height="140"
											image={table.imagePath}
											title="Contemplative Reptile"
										/>
										<CardContent>
											<Typography gutterBottom variant="h5" component="h2">
												{table.title}
											</Typography>
											<Typography gutterBottom variant="caption" component="h2">
												Capacity {table.capacity} persons
											</Typography>
										</CardContent>
									</CardActionArea>
								</Card>
							</Grid>
						))}
					</Grid>
				</Box>
			</Modal>
		</Box>
	);
};

export default withSnackbar(MakeReserveSection);
