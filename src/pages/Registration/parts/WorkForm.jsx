/* eslint-disable no-unused-vars */
import { Box, Grid, Typography } from '@mui/material';
import TextInput from '../../../components/atoms/TextInput';

const WorkForm = (props) => {
	const {
		formField: { companyName, companyContactNumber, occupation, designation, companyAddress, companyEmail },
		step,
	} = props;

	return (
		<Box sx={{ padding: (theme) => theme.spacing(5) }}>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
				<Box mb={4}>
					<Typography variant="h4" fontWeight="bold">
						Give your personal information
					</Typography>
					<Typography sx={{ color: '#B2B7BA' }}>Given your information & go to next step</Typography>
				</Box>
				<Typography sx={{ color: 'primary.main' }}>Step {step + 1} / 5</Typography>
			</Box>
			<fieldset style={{ border: 'none', padding: '0' }}>
				<Grid container spacing={2}>
					<Grid item md={4} sm={6} xs={12}>
						<TextInput label={companyName.label} name={companyName.name} />
					</Grid>
					<Grid item md={4} sm={6} xs={12}>
						<TextInput label={occupation.label} name={occupation.name} />
					</Grid>
					<Grid item md={4} sm={6} xs={12}>
						<TextInput label={designation.label} name={designation.name} />
					</Grid>
					<Grid item md={12} sm={12} xs={12} autoComplete="off">
						<TextInput label={companyAddress.label} name={companyAddress.name} sx={{ my: 2 }} />
					</Grid>
					<Grid item md={6} sm={6} xs={12} autoComplete="off">
						<TextInput label={companyContactNumber.label} name={companyContactNumber.name} sx={{ my: 2 }} />
					</Grid>
					<Grid item md={6} sm={6} xs={12} autoComplete="off">
						<TextInput label={companyEmail.label} name={companyEmail.name} sx={{ my: 2 }} />
					</Grid>
				</Grid>
			</fieldset>
		</Box>
	);
};

export default WorkForm;
