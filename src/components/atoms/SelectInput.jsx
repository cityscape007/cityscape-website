/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
import { Box, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { ErrorMessage, Field } from 'formik';

const CustomSelectComponent = ({
	field, // { name, value, onChange, onBlur }
	form: { touched, errors, setFieldValue }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
	children,
	...props
}) => {
	// console.log('blah', props);
	const { name, value } = field;
	return (
		<Select
			name={name}
			value={value}
			{...props}
			onChange={(e) => {
				setFieldValue(name, e.target.value);
				if (props.onOptionChange) {
					props.onOptionChange(e.target.value);
				}
			}}
		>
			{children}
		</Select>
	);
};

const SelectInput = ({ name, options, ...props }) => (
	<FormControl variant="outlined" fullWidth>
		<InputLabel id="demo-simple-select-helper-label" sx={{ '&.Mui-focused': { color: 'primary.main' } }}>
			{props.label}
		</InputLabel>

		<Field name={name} component={CustomSelectComponent} {...props}>
			{/* <MenuItem value="">
				<em>NONE</em>
			</MenuItem> */}
			{options?.map((option) => (
				<MenuItem key={option?.id} value={option?.value}>
					<Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
						{option?.icon ? <img src={option.icon} style={{ width: 24, height: 24 }} alt={option?.label} /> : null}
						{option?.label}
					</Box>
				</MenuItem>
			))}
		</Field>
		<ErrorMessage name={name}>{(msg) => <span style={{ color: '#c0392b' }}>{msg}</span>}</ErrorMessage>
	</FormControl>
);

export default SelectInput;
