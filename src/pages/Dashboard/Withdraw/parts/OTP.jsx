/* eslint-disable react/jsx-props-no-spreading */
import { Box, Grid, Typography } from '@mui/material';
// import { useFormikContext } from 'formik';
import { useFormikContext } from 'formik';
import OTPInput from 'otp-input-react';

// {
//     "clubMembershipSubscribeId": "58FEFC0D-3439-46E4-9A69-FFA523071B98",
//     "removeDataWebsite":false,
//     "removeDataForum":false,
//      "removeEmailMailingList":false,
//     "removeMyPhotographs":false,
//     "note":"1561561",
//     "bankName":"EBL",
//     "accountName":"rony",
//     "accountNumber":"1231562165",
//     "branchName":"dhka"
// }
const VerificationForm = () => {
	// const { values, setFieldValue, errors, touched } = useFormikContext();
	// console.log(values);
	const { values, setFieldValue } = useFormikContext();
	// const handleChange = (pin) => {
	// 	// 👇️ update textarea value
	// 	console.log(pin);
	// 	setOtp(pin);
	// };

	return (
		<Box sx={{ padding: (theme) => theme.spacing(5) }}>
			<Grid container spacing={0} direction="column" alignItems="center" justifyContent="center">
				<Grid item xs={12}>
					<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
						<Typography variant="h5" fontWeight="bold">
							Verify your number
						</Typography>
					</Box>
					<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
						<Typography>Enter the 6 digit PIN sent to your Email / Phone </Typography>
						<Box sx={{ color: 'primary.main', display: 'flex', alignItems: 'center' }}>
							{/* <Typography>{values.phone}</Typography> */}
							{/* <IconButton onClick={() => setActiveStep(1)}>
							<EditIcon />
						</IconButton> */}
						</Box>
					</Box>
				</Grid>
				<Grid item xs={12} sx={{ mt: 5 }}>
					<fieldset style={{ border: 'none', padding: '0' }}>
						<Grid container spacing={2}>
							<Grid item md={12} sm={12} xs={12}>
								{/* <TextInput label={firstName.label} name={firstName.name} /> */}
								<OTPInput
									inputStyles={{
										width: '50px',
										height: '50px',
										backgroundColor: '#1C272B',
										border: 0,
										borderRadius: '5px',
										color: 'white',
									}}
									value={values.OTP}
									onChange={(otp) => setFieldValue('OTP', otp)}
									autoFocus
									OTPLength={6}
									otpType="number"
									disabled={false}
								/>
								{/* {touched.OTP && errors.OTP ? <p>{errors.OTP}</p> : null} */}
							</Grid>
						</Grid>
					</fieldset>
				</Grid>
			</Grid>
		</Box>
	);
};
export default VerificationForm;
