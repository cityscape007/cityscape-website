/* eslint-disable react/forbid-prop-types */
/* eslint-disable react/require-default-props */
/* eslint-disable react/jsx-props-no-spreading */
import AdapterDateFns from '@date-io/date-fns';
import { DateTimePicker, TimePicker } from '@mui/x-date-pickers';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

import { Box, FormControl, Typography } from '@mui/material';
import TextField from '@mui/material/TextField';
import { useField } from 'formik';
// eslint-disable-next-line import/no-extraneous-dependencies
// import { PickersDay } from '@mui/x-date-pickers/PickersDay';
// import { isBefore, isWeekend } from 'date-fns';
import PropTypes from 'prop-types';
import { convertStringToKebabCase } from '../../utils/functions';
import InputHelperText from '../atoms/InputHelperText';

const DateInputField = ({
	type = null,
	label = 'Date Input',
	boxStyles = {},
	elementStyles = {},
	fullWidth = false,
	isRequired = false,
	onChange,
	value,
	min,
	max,
	...props
}) => {
	const [field, meta] = useField(props);
	const convertLabelStringToTestidPrefix = convertStringToKebabCase(label);

	// const onChange = (newDate) => helpers.setValue(newDate);
	// const ammount = (day) => {
	// 	if (isBefore(new Date(Date.now() - 86400000), day)) {
	// 		if (isBefore(day, new Date(Date.now()))) {
	// 			return '10k';
	// 		}
	// 		if (isBefore(day, new Date(Date.now() + 86400000 * 2))) {
	// 			return '8k';
	// 		}
	// 		if (isBefore(day, new Date(Date.now() + 86400000 * 6))) {
	// 			return '7k';
	// 		}
	// 		if (isWeekend(day)) {
	// 			return '6k';
	// 		}
	// 		return '5k';
	// 	}
	// 	return '';
	// };

	if (type === 'date') {
		return (
			<Box sx={boxStyles} autoComplete="off" data-testid={`${convertLabelStringToTestidPrefix}-input-box`}>
				<FormControl
					variant="outlined"
					fullWidth={fullWidth}
					error={!!meta?.error && !!meta?.touched}
					data-testid={`${convertLabelStringToTestidPrefix}-input-control`}
					sx={{
						textAlign: 'left',
						'& label.Mui-focused': {
							color: 'primary.main',
						},
						...elementStyles,
					}}
				>
					<LocalizationProvider dateAdapter={AdapterDateFns}>
						<DatePicker
							label={label}
							{...props}
							{...field}
							value={value}
							minDate={min}
							maxDate={max}
							onChange={onChange}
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
							// renderDay={(day, _value, DayComponentProps) => (
							// 	<Badge
							// 		key={day.toString().slice(0, 1)}
							// 		overlap="circular"
							// 		//badgeContent={ammount(day)}
							// 		max={99999}

							// 	>
							// 		<PickersDay {...DayComponentProps} />
							// 	</Badge>
							// )}
						/>
					</LocalizationProvider>

					{isRequired && meta?.error && meta?.touched && (
						<InputHelperText error={meta?.error} data-testid={`${convertLabelStringToTestidPrefix}-input-error-text`} />
					)}
				</FormControl>
			</Box>
		);
	}

	if (type === 'time') {
		return (
			<Box sx={boxStyles} autoComplete="off" data-testid={`${convertLabelStringToTestidPrefix}-input-box`}>
				<FormControl
					variant="outlined"
					fullWidth={fullWidth}
					error={!!meta?.error && !!meta?.touched}
					data-testid={`${convertLabelStringToTestidPrefix}-input-control`}
					sx={{
						textAlign: 'left',
						'& label.Mui-focused': {
							color: 'primary.main',
						},
						...elementStyles,
					}}
				>
					<LocalizationProvider dateAdapter={AdapterDateFns}>
						<TimePicker
							label={label}
							sx={elementStyles}
							{...props}
							{...field}
							onChange={onChange}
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
						/>
					</LocalizationProvider>

					{isRequired && meta?.error && meta?.touched && (
						<InputHelperText error={meta?.error} data-testid={`${convertLabelStringToTestidPrefix}-input-error-text`} />
					)}
				</FormControl>
			</Box>
		);
	}

	if (type === 'datetime') {
		return (
			<Box sx={boxStyles} autoComplete="off" data-testid={`${convertLabelStringToTestidPrefix}-input-box`}>
				<FormControl
					variant="outlined"
					fullWidth={fullWidth}
					error={!!meta?.error && !!meta?.touched}
					data-testid={`${convertLabelStringToTestidPrefix}-input-control`}
				>
					<LocalizationProvider dateAdapter={AdapterDateFns}>
						<DateTimePicker
							label={label}
							sx={elementStyles}
							{...props}
							{...field}
							onChange={onChange}
							renderInput={(params) => <TextField {...params} />}
						/>
					</LocalizationProvider>

					{isRequired && meta?.error && meta?.touched && (
						<InputHelperText error={meta?.error} data-testid={`${convertLabelStringToTestidPrefix}-input-error-text`} />
					)}
				</FormControl>
			</Box>
		);
	}

	return (
		<Typography variant="body1" color="error">
			Please Specify type Date | Time | Datetime
		</Typography>
	);
};

DateInputField.propTypes = {
	type: PropTypes.string.isRequired,
	label: PropTypes.string.isRequired,
	boxStyles: PropTypes.object,
	elementStyles: PropTypes.object,
	fullWidth: PropTypes.bool,
	isRequired: PropTypes.bool,
	props: PropTypes.object,
};

export default DateInputField;
