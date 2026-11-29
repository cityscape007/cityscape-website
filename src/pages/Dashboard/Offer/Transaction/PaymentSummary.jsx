import {
	Box,
	Button,
	FormControl,
	Grid,
	Modal,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { Form, Formik } from 'formik';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { baseURL, membershipUrls, methods } from '../../../../apis/urls';
import useAxios from '../../../../apis/useAxios';
import { withSnackbar } from '../../../../hoc/SnackbarHOC';

// const options = [
// 	{
// 		name: 'Bank Deposit',
// 		value: 'Bank Deposit',
// 		disabled: false,
// 	},
// 	{
// 		name: 'Online Payment',
// 		value: 'Online Payment',
// 		disabled: true,
// 	},
// ];
const useStyles = makeStyles((theme) => ({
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
const PaymentSummary = ({ membership, clubMembershipSubscribeId, bankData, showSnackbarMessage }) => {
	// const { values } = useFormikContext();
	// const [bankData, setBankData] = useState([]);
	// const { loading, requestToServerWith, error: requestError } = useAxios();
	// console.log(values);
	const classes = useStyles();
	const { requestToServerWith } = useAxios();
	// const { dispatch: errorDispatcher } = useError();
	// const [bankInfoData, setBankInfoData] = useState({});
	const [showModal, setShowModal] = useState(true);

	const navigateTo = useNavigate();

	const pdfUrl = baseURL + membershipUrls.invoice + clubMembershipSubscribeId;

	console.log(membership);
	// const { requestToServerWith } = useAxios();
	// const handleSubmit = async (values, actions) => {
	// 	console.log(values, actions);
	// };

	console.log(bankData);

	// const onBankChange = async (bankId) => {
	// 	console.log(bankId);
	// 	console.dir(bankData);
	// 	console.dir(bankId);
	// 	setBankInfoData(bankData.find((x) => x.value === bankId));
	// 	console.log(bankInfoData);
	// };
	return (
		<>
			<Formik
				enaleReinitialize
				initialValues={{ bankDepositSlip: '', paymentMethod: '', bankId: '' }}
				validationSchema={Yup.object({
					bankDepositSlip: Yup.string().required('Required'),
					paymentMethod: Yup.string().required('Required'),
					bankId: Yup.string().required('Required'),
				})}
				onSubmit={async (values, actions) => {
					setShowModal(true);
					actions.setSubmitting(false);
					console.log(values);
					console.log('payment');
					console.log(values);
					const reqBody = {
						clubMembershipSubscribeId,
						paymentMethod: values.paymentMethod,
						bankId: values.bankId,
						bankDepositSlip: values.bankDepositSlip,
					};
					console.log('reqBody', reqBody);
					try {
						const response = await requestToServerWith({
							url: membershipUrls.paymentSubmit,
							method: methods.POST,
							data: reqBody,
						});
						console.log('response');
						console.log(response);
						if (response.data.status) {
							// setShowModal(true);
							// alert('Payment Successful');
							// setActiveStep(0);
							actions.setSubmitting(false);
							actions.resetForm();
							// localStorage.removeItem('msgVerificationToken');
							// actions.setTouched({});
							// console.log('Congratulations');
							// console.log(response.data.data);
							setShowModal(true);
							// showSnackbarMessage('Payment Successful');
							showSnackbarMessage('Congratulations!! Your membership Request has been successfully done.');
							setTimeout(() => {
								setShowModal(true);
								showSnackbarMessage('Congratulations!! Your membership Request has been successfully done.');
							}, 3000);
							setTimeout(() => {
								navigateTo('/dashboard');
							}, 3000);
							// navigate('/path/to/push');
							// navigateTo('/dashboard');
							// setActiveStep(activeStep + 1);
							/// actions.setTouched({});
						} else {
							showSnackbarMessage(response.data.message, 'error');
						}
					} catch (e) {
						console.error(e);
					} finally {
						showSnackbarMessage('Payment Successful');
						// actions.setSubmitting(false);
					}
				}}
			>
				<Form>
					<FormControl fullWidth sx={{}} component="fieldset" variant="standard">
						<Grid container spacing={2}>
							<Grid xs={12} item>
								<object data={pdfUrl} type="application/pdf" width="100%" height="650px">
									<div>No online PDF viewer installed</div>
								</object>
							</Grid>
						</Grid>
						<Box sx={{ display: 'flex', justifyContent: 'center', pt: 2 }}>
							<Button variant="outlined" href="/dashboard/pendingsubscription">
								Pending Subscription List
							</Button>
						</Box>
					</FormControl>
				</Form>
			</Formik>
			<Modal
				open={showModal}
				onClose={() => {
					setShowModal(false);
					// navigateTo('/dashboard');
				}}
			>
				<Box className={classes.modal}>
					<Typography id="modal-modal-description" sx={{ my: 2 }}>
						Thank you for order Membership. Use the generated Invoice to deposit cash at the selected bank. After that
						from your web dashboard attach that deposit with your membership subscription. Then wait for approval.
					</Typography>
					<Box className={classes.button__container}>
						<Button onClick={() => setShowModal(false)} className={classes.button} variant="contained" color="primary">
							Ok
						</Button>
					</Box>
				</Box>
			</Modal>
		</>
	);
};

export default withSnackbar(PaymentSummary);
