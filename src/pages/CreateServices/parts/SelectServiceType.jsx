import { Box, Paper, Stack, Typography } from '@mui/material';
import { styled } from '@mui/styles';
import { ErrorMessage, useFormikContext } from 'formik';
import customMembershipFormModel from '../formModel/customMembershipFormModel';

const StyledPaper = styled(Paper, { shouldForwardProp: (prop) => prop !== 'checked' })(({ theme, checked }) => ({
	transition: 'all 0.25s ease-in-out',
	'&:hover': {
		transform: 'scale(1.025)',
	},
	...(checked && {
		border: `1px solid ${theme.palette.primary.main}`,
	}),
}));

const SelectServiceType = ({ membershipTypebyServices }) => {
	const { formField } = customMembershipFormModel;
	const { values, setFieldValue } = useFormikContext();

	console.log(values);

	return (
		<>
			<Typography color="primary" mb={2}>
				{formField.membershipTypeId.label}
			</Typography>
			<Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
				{membershipTypebyServices.map((membership) => (
					<StyledPaper
						key={membership.id}
						sx={{ p: 2, position: 'relative', cursor: 'pointer', flex: '0 0 200px' }}
						checked={values.membershipTypeId === membership.Id}
						onClick={() => {
							setFieldValue('membershipTypeId', membership.Id);
							setFieldValue('membershipName', membership.title);
						}}
					>
						<Stack alignItems="center" spacing={2} textAlign="center">
							<img alt={membership.title} src={membership.featureImage} width="100%" height="120px" />
							<Typography gutterBottom variant="h5" component="div">
								{membership.title}
							</Typography>
						</Stack>
					</StyledPaper>
				))}
			</Box>
			<ErrorMessage name="membershipTypeId">
				{(msg) => <span style={{ display: 'block', marginTop: '10px', color: '#c0392b' }}>{msg}</span>}
			</ErrorMessage>
		</>
	);
};

export default SelectServiceType;
