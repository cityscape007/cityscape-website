import { Box } from '@material-ui/core';
import { Button, Typography } from '@mui/material';

import { useState } from 'react';
import SelectInput from '../../components/atoms/SelectInput';
import DateInputField from '../../components/molecules/DateInputField';
import reservationFormModel from './formModel/reservationFormModel';
// const personArray = [
// 	{ id: '1', value: 1, label: 1 },
// 	{ id: '2', value: 2, label: 2 },
// 	{ id: '3', value: 3, label: 3 },
// 	{ id: '4', value: 4, label: 4 },
// 	{ id: '5', value: 5, label: 5 },
// 	{ id: '6', value: 6, label: 6 },
// 	{ id: '7', value: 7, label: 7 },
// 	{ id: '8', value: 8, label: 8 },
// ];

 const personArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const time = [
	{ time: '08:00 AM' },
	{ time: '10:00 AM' },
	{ time: '12:00 PM' },
	{ time: '02:00 PM' },
	{ time: '04:00 PM' },
	{ time: '06:00 PM' },
	{ time: '08:00 PM' },
];

const ReservationForm = () => {
	const [date, setDate] = useState(null);
	const [reservationDate, setReservationDate] = useState(new Date());
	const { formField, formId } = reservationFormModel;

	const onReservationDateChange = async (table) => {
		const data = {
			placeId: selectedTable.placeId,
			placeTableId: selectedTable.placeTableId,
			reservationDate,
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

		// setShowRoomModal(false);
		// setSelectedTable(table);
	};

	return (
		<Box sx={{ padding: '20px' }}>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'row',
					justifyContent: 'space-between',
				}}
			>
				<Typography
					sx={{ textAlign: 'start', alignSelf: 'end', fontWeight: 500 }}
				>
					Person
				</Typography>
				<Box sx={{ width: '50%' }}>
					<SelectInput
						items={personArray}
						label="Number of Person"
						fullWidth={true}
					/>

					{/* <SelectInput
						options={personArray.map((o) => ({ value: o, label: o }))}
						name="ss"
						label="Number of Person"
						sx={{ my: 2 }}
					/> */}
					{/* <FormControl style={{ color: 'primary' }} fullWidth>
						<InputLabel
							style={{
								color: 'white',
								opacity: 0.5,
								borderColor: 'white',
								fontSize: '9pt',
								textAlign: 'start',
							}}
							id="demo-simple-select-label"
						>
							Number of Person
						</InputLabel>
						<Select
							// style={{ border: '0.5px solid white' }}
							labelId="demo-simple-select-label"
							id="demo-simple-select"
							// value={age}
							label="Person"
							onChange={(newDate) => console.log(newDate)}
						>
							{personArray.map((each) => {
								return (
									<MenuItem key={each} value={each}>
										{each}
									</MenuItem>
								);
							})}
						</Select>
					</FormControl> */}
				</Box>
			</Box>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'row',
					justifyContent: 'space-between',
					marginTop: '5%',
				}}
			>
				<Typography
					sx={{
						textAlign: 'start',
						alignSelf: 'center',
						fontWeight: 500,
						marginTop: '5%',
					}}
				>
					Date
				</Typography>
				<Box sx={{ width: '50%' }}>
					<DateInputField
						sx={{ my: 2, zIndex: 1300 }}
						type="date"
						label={formField.reservationDate.label}
						name={formField.reservationDate.name}
						fullWidth
						value={reservationDate}
						boxStyles={{ py: 2 }}
						onChange={(newDate) => {
							// formik.setFieldValue('endDate', val);
							// handleDatesChanged(val);
							setReservationDate(newDate);
							console.log(newDate);
							onReservationDateChange(newDate);
						}}
					/>
				</Box>
			</Box>
			<Box sx={{ textAlign: 'start', marginTop: '20px' }}>
				Pick your desire schedule
			</Box>

			<Box
				sx={{
					padding: '20px',
					display: 'flex',
					flexDirection: 'row',
					flexWrap: 'wrap',
					justifyContent: 'start',
				}}
			>
				{time.map((each, index) => {
					return (
						<Button
							sx={{
								padding: '5px',
								width: '80px',
								margin: '5px',
								border:
									localStorage.getItem('mode') === 'light'
										? 'black 0.5px solid'
										: 'white 0.5px solid',
								borderRadius: 2,
								fontSize: 14,
								whiteSpace: 'nowrap',
							}}
							// className="border border-black dark:border-white dark:bg-orange-600 bg-orange-300 border-solid rounded-lg"
							key={index}
							disabled={false}
						>
							{each.time}
						</Button>
					);
				})}
			</Box>
		</Box>
	);
};

export default ReservationForm;
