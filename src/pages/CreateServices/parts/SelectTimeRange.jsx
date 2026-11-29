import { Box, Typography } from '@mui/material';
import { useFormikContext } from 'formik';
import { SegmentedControl } from 'segmented-control';
// import RadioInput from '../../../components/atoms/RadioInput';

// const options = [
// 	{
// 		name: '1 Month',
// 		value: 30,
// 	},
// 	{
// 		name: '6 Months',
// 		value: 182,
// 	},
// 	{
// 		name: '1 year',
// 		value: 365,
// 	},
// ];

const SelectTimeRange = () => {
	const { values, setFieldValue } = useFormikContext();
	console.log(values);
	return (
		<Box>
			{/* <FormControl sx={{ my: 3 }} component="fieldset" variant="standard">
			<RadioInput options={options} name="days" label="Membership duration" />
		</FormControl> */}
			<Typography color="primary" mb={2}>
				Membership duration
			</Typography>
			<SegmentedControl
				name="oneDisabled"
				options={[
					{ label: '1 Month', value: '30', disabled: false },
					{ label: '6 Months', value: '182' },
					{ label: '1 year', value: '365', default: true },
				]}
				setValue={(newValue) => setFieldValue('days', newValue)}
				// setValue={(newValue) => this.doSomething(newValue)}
				style={{ width: '50%', color: '#C4AC86', p: 0, m: 0 }} // purple400
			/>
		</Box>
	);
};

export default SelectTimeRange;
