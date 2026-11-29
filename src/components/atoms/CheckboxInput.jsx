/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
import { Box, Checkbox, FormControl } from '@mui/material';
import { ErrorMessage, Field } from 'formik';

const CustomInputComponent = ({
	field, // { name, value, onChange, onBlur }
	form: { touched, errors }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
	...props
}) => <Checkbox {...field} {...props} />;

const CheckboxInput = ({ name, ...props }) => (
	<Box>
		<FormControl variant="outlined" fullWidth>
			<Field name={name} component={CustomInputComponent} {...props} />
			<ErrorMessage name={name}>
				{(msg) => <span style={{ color: '#c0392b', textAlign: 'start' }}>{msg}</span>}
			</ErrorMessage>
		</FormControl>
	</Box>
);

export default CheckboxInput;
