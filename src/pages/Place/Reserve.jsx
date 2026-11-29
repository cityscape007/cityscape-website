/* eslint-disable import/no-unresolved */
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

import axios from 'axios';
import { useInView } from 'react-intersection-observer';
import DateInputField from '../../components/molecules/DateInputField';

import { makeStyles } from '@mui/styles';
import { format } from 'date-fns';
import { Form, Formik } from 'formik';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { baseURL, reservationUrls } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import AnimatedHeader from '../../components/atoms/AnimatedHeader';
import ErrorAlert from '../../components/atoms/ErrorAlert';
import TextInput from '../../components/atoms/TextInput';
import { withSnackbar } from '../../hoc/SnackbarHOC';
import useAuthToken from '../../hooks/useAuthToken';
import useError from '../../hooks/useError';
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
const time = [
	{ time: '08:00 AM' },
	{ time: '10:00 AM' },
	{ time: '12:00 PM' },
	{ time: '02:00 PM' },
	{ time: '04:00 PM' },
	{ time: '06:00 PM' },
	{ time: '08:00 PM' },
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
		height: '80%',
		overflow: 'scroll',
		transform: 'translate(-50%, -50%)',
		width: '80%',
		display: 'block',
		backgroundColor: '#121D20',
		border: '2px solid #000',
		boxShadow: 24,
		padding: theme.spacing(2),
		textAlign: 'center',
	},
}));
const personArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, '10+'];
const Reserve = ({ showSnackbarMessage }) => {
	const { state: isAuthenticated } = useAuthToken();
	const classes = useStyles();
	const { formField, formId } = reservationFormModel;
	const { dispatch: errorDispatcher } = useError();
	const { requestToServerWith, loading } = useAxios();
	const [placeTable, setPlaceTable] = useState([]);

	const [zonelistData, setZonelistData] = useState([]);
	const [placelistData, setPlacelistData] = useState([]);
	const [counter, setCounter] = useState(0);
	const [value, setValue] = useState(null);

	const [showModal, setShowModal] = useState(false);
	const [showRoomModal, setShowRoomModal] = useState(false);
	const [selectedTable, setSelectedTable] = useState({});
	const [timeslotlist, setTimeslotlist] = useState([]);
	const [timeSlot, setTimeSlot] = useState('');
	const [reservationDate, setReservationDate] = useState(new Date());
	const [showNumberOfPerson, setShowNumberOfPerson] = useState(false);
	console.log(placeTable);
	const params = useParams();

	useEffect(() => {
		onReservationDateOnChange(new Date());
	}, []);

	const onSubmitHandler = async (data, actions) => {
		// eslint-disable-next-line no-debugger
		debugger;
		console.log(data);
		const { id } = params;
		// eslint-disable-next-line no-param-reassign
		data.placeId = id;
		// eslint-disable-next-line no-param-reassign
		data.tableId = selectedTable.placeTableId;
		// eslint-disable-next-line no-param-reassign
		data.numberOfPerson = counter;
		// eslint-disable-next-line no-param-reassign
		data.timeSlotId = timeslotlist
			.filter((x) => x.isSelected === true)
			.map((x) => x.placeReservationTimeSlotId);

		data.reservationDate = reservationDate;

		try {
			const url = !isAuthenticated
				? reservationUrls.guestBooking
				: reservationUrls.customerBooking;

			let headers = {};

			headers = {
				auth: isAuthenticated,
				Accept: 'application/json',
				'Content-Type': 'application/json',
			};

			axios
				.post(baseURL + url, data, {
					headers,
				})
				.then((response) => {
					console.log(response);
					if (response.data.status) {
						console.log(response.data);

						showSnackbarMessage('Congratulations!! Reservation Done');
						setSelectedTable({});
						setTimeslotlist([]);
						actions.resetForm();
					}
				})
				.catch((error) => { });
		} catch (e) {
			console.log(e);
		} finally {
			// actions.setSubmitting(false);
		}
	};
	const onReservationDateOnChange = async (date) => {
		const { id } = params;
		const data = {
			placeId: id,
			//placeTableId: table.placeTableId,
			reservationDate: date,
		};
		axios
			.post(baseURL + reservationUrls.openslot, data)
			.then((response) => {
				console.log(response);
				if (response.data.status) {
					console.log(response.data);
					setTimeslotlist(
						response.data.data.sort((a, b) => {
							return new Date(a.startTime) - new Date(b.startTime);
						})
					);
				}
			})
			.catch((error) => { });

		//setShowRoomModal(true);
		setSelectedTable(table);
	};
	const onTableClick = async (table) => {
		// const data = {
		// 	placeId: table.placeId,
		// 	placeTableId: table.placeTableId,
		// 	reservationDate,
		// };
		// axios
		// 	.post(baseURL + reservationUrls.openslot, data)
		// 	.then((response) => {
		// 		console.log(response);
		// 		if (response.data.status) {
		// 			console.log(response.data);
		// 			setTimeslotlist(response.data.data);
		// 		}
		// 	})
		// 	.catch((error) => {});

		setShowRoomModal(false);
		setSelectedTable(table);
	};

	const onPersonChange = async (zoneId) => {
		setShowRoomModal(true);
	};

	const onTimeslot = (event, timeslotValuse) => {
		setTimeSlot(timeslotValuse);
	};
	const { ref, inView } = useInView({
		threshold: 1,
	});

	return (
		<Box sx={{ textAlign: 'center', py: 2 }}>
			<Box
				sx={{
					width: '100%',
					bgcolor: 'background.default2',
					mx: 'auto',
					p: (theme) => theme.spacing(8, 5),
				}}
			>
				<AnimatedHeader inView={inView} label="Make a Reservation " />
				<ErrorAlert />
				<Formik
					initialValues={{ isAuthenticated, ...reservationFormInitialValues }}
					onSubmit={onSubmitHandler}
					validationSchema={validationSchema}
				>
					{({ isSubmitting }) => (
						<Form id={formId} context={{ isAuthenticated }}>
							<Box sx={{ bgcolor: 'background.default2' }}>
								<fieldset style={{ border: 'none' }}>
									<Grid container spacing={2} alignItems="center">
										{/* <ReservationForm /> */}
										<Grid item md={12} sm={12} xs={12} container>
											<Grid item md={6} sm={6} xs={6} autoComplete="off"></Grid>
										</Grid>

										<section
											style={{
												display: 'flex',
												flexDirection: 'column',
												width: '100%',
											}}
										>
											{/* <section
														style={{
															display: 'flex',
															flexDirection: 'row',
															width: '100%',
														}}
													>
														<Box
															sx={{
																width: '60%',
																textAlign: 'start',
																alignSelf: 'center',
																fontWeight: 600,
																fontSize: '13pt',
															}}
														>
															Person
														</Box>
														{!showNumberOfPerson ? (
															<SelectInput
																variant="outlined"
																fullWidth={true}
																options={personArray.map((o) => ({
																	value: o,
																	label: o,
																}))}
																name="ss"
																label="Number of Person"
																sx={{ my: 2, width: '100%', alignSelf: 'end' }}
																onOptionChange={(number) => {
																	console.log(number);
																	if(number ==='10+'){
																		setShowNumberOfPerson(true)
																	}
																}}
															/>
														) : (
															<TextField
																sx={{ my: 2, width: '100%', alignSelf: 'end' }}
																label="Number of Person"
																type="number"
																defaultValue={11}
															></TextField>
														)}

														
													</section> */}

											<section
												style={{ display: 'flex', flexDirection: 'row' }}
											>
												<Box
													sx={{
														width: '40%',
														textAlign: 'start',
														alignSelf: 'center',
														fontWeight: 600,
														fontSize: '13pt',
														marginTop: '5%',
													}}
												>
													Date
												</Box>
												<DateInputField
													sx={{ my: 2, zIndex: 1300, width: '100%' }}
													type="date"
													label={formField.reservationDate.label}
													name={formField.reservationDate.name}
													fullWidth
													min={new Date()}
													max={new Date(+new Date() + 864000000)}
													value={reservationDate}
													boxStyles={{ py: 2 }}
													onChange={(newDate) => {
														// formik.setFieldValue('endDate', val);
														// handleDatesChanged(val);
														setReservationDate(newDate);
														console.log(newDate);
														//onReservationDateChange(newDate);
														onReservationDateOnChange(newDate);
													}}
												/>
											</section>
										</section>

										<Box
											sx={{
												padding: '20px',
												display: 'flex',
												flexDirection: 'row',
												flexWrap: 'wrap',
												justifyContent: 'start',
											}}
										>
											{timeslotlist.map((each, index) => {
												return (
													<Button
														sx={{
															bgcolor: each.isSelected
																? 'orange'
																: 'transparent',
															padding: '5px',
															width: '170px',
															margin: '5px',
															border:
																localStorage.getItem('mode') === 'light'
																	? 'black 0.5px solid'
																	: 'white 0.5px solid',
															borderRadius: 2,
															fontSize: 14,
															whiteSpace: 'nowrap',
															color: each.isSelected ? 'white' : null,
														}}
														// className="border border-black dark:border-white dark:bg-orange-600 bg-orange-300 border-solid rounded-lg"
														key={index}
														//disabled={!each.isAvailable}
														onClick={() => {
															console.log(index);
															const newObj = {
																...each,
																isSelected: !each.isSelected,
															};
															setShowRoomModal(true);
															let timeSlotNewArray = [...timeslotlist];
															timeSlotNewArray[index] = newObj;
															setTimeslotlist(timeSlotNewArray);
															console.log(timeslotlist);
															console.log(
																timeSlotNewArray[index]
																	.placeReservationTimeSlotId
															);
															const { id } = params;
															const data = {
																placeId: id,
																timeSlotId:
																	timeSlotNewArray[index]
																		.placeReservationTimeSlotId,
																//placeTableId: table.placeTableId,
																reservationDate: reservationDate,
															};
															axios
																.post(
																	baseURL + reservationUrls.tableBookList,
																	data
																)
																.then((response) => {
																	console.log(response);
																	if (response.data.status) {
																		console.log(response.data);
																		setPlaceTable(response.data.data);
																	}
																})
																.catch((error) => { });
														}}
													>
														{format(new Date(each.startTime), 'hh:mm a')} -
														{format(new Date(each.endTime), 'hh:mm a')}
													</Button>
												);
											})}
										</Box>
										{!isAuthenticated ? (
											<>
												<Grid item md={12} sm={12} xs={12}>
													<TextInput
														variant="standard"
														fullWidth
														label={formField.name.label}
														name={formField.name.name}
													/>
												</Grid>
												<Grid item md={12} sm={12} xs={12}>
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
									</Grid>
								</fieldset>
							</Box>

							<Box sx={{ my: 4 }}>
								<Button
									type="submit"
									variant="contained"
									className={classes.button}
								>
									Book Now
								</Button>
							</Box>
						</Form>
					)}
				</Formik>

				<Typography>
					<Typography variant="span" color="primary.main">
						Hotline Number :
					</Typography>{' '}
					+880 1324-249067
				</Typography>
			</Box>
			{/* ===success modal=== */}
			<Modal open={showRoomModal} onClose={() => setShowRoomModal(false)}>
				<Box className={classes.modal}>
					<Typography id="modal-modal-title" variant="h3" component="h2">
						Book Your Happiness Table
					</Typography>
					<br />
					<Grid container spacing={2}>
						{placeTable?.map((table, index) => (
							<Grid item md={4} sm={6} xs={12} key={table.id}>
								<Card>
									<CardActionArea
										disabled={!table.isAvailable}
										onClick={(e) => {
											onTableClick(table);
										}}
									>
										<CardMedia
											component="img"
											alt="Contemplative Reptile"
											height="140"
											image={table.imagePath}
											title="Contemplative Reptile"
											sx={{
												filter: !table.isAvailable ? 'grayscale(100%)' : '',
											}}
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

export default withSnackbar(Reserve);
