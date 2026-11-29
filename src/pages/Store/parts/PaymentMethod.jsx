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
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as Yup from 'yup';
import { baseURL, membershipUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import FileInput from '../../../components/atoms/FileInput';
import RadioInput from '../../../components/atoms/RadioInput';
import SelectInput from '../../../components/atoms/SelectInput';
import { withSnackbar } from '../../../hoc/SnackbarHOC';
import useError from '../../../hooks/useError';

const options = [
	{
		name: 'Bank Deposit',
		value: 'Bank Deposit',
		disabled: false,
	},
	{
		name: 'Online Payment',
		value: 'Online Payment',
		disabled: true,
	},
];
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
const PaymentMethod = ({ membership, showSnackbarMessage }) => {
	// const { values } = useFormikContext();
	const [bankData, setBankData] = useState([]);

	const { dispatch: errorDispatcher } = useError();
	// const { loading, requestToServerWith, error: requestError } = useAxios();
	// console.log(values);
	const classes = useStyles();
	const { requestToServerWith } = useAxios();
	// const { dispatch: errorDispatcher } = useError();
	const [bankInfoData, setBankInfoData] = useState({});
	const [showModal, setShowModal] = useState(false);
	const params = useParams();
	const { id } = params;

	const navigateTo = useNavigate();

	useEffect(() => {
		const fetchData = async () => {
			try {
				const responseBank = await requestToServerWith({
					url: membershipUrls.bankList,
					method: methods.GET,
				});
				console.log(responseBank.data.data);
				if (responseBank.data.status) {
					const data2 = responseBank.data?.data.map((x) => ({
						...x,
						value: x.BankId,
						name: x.BranchLocations,
						icon: x.BankLogo,
						label: `${x.BankNames}`,
					}));
					setBankData(data2);
				} else {
					// errorDispatcher(showError(responseBank.data.message));
				}
			} catch (e) {
				console.log(e);
			}
		};
		fetchData();
	}, [requestToServerWith, errorDispatcher]);

	const pdfUrl = baseURL + membershipUrls.invoice + id;

	console.log(membership);
	// const { requestToServerWith } = useAxios();
	// const handleSubmit = async (values, actions) => {
	// 	console.log(values, actions);
	// };

	console.log(bankData);

	const onBankChange = async (bankId) => {
		console.log(bankId);
		console.dir(bankData);
		console.dir(bankId);
		setBankInfoData(bankData.find((x) => x.value === bankId));
		console.log(bankInfoData);
	};
	return (
		<>
			<Box sx={{ pt: 15 }} className="container">
				<Formik
					enaleReinitialize
					initialValues={{ bankDepositSlip: '', paymentMethod: 'Bank Deposit', bankId: '' }}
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
							clubMembershipSubscribeId: id,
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
								<Grid xs={12} md={6} item>
									<object data={pdfUrl} type="application/pdf" width="100%" height="650px">
										<div>No online PDF viewer installed</div>
									</object>
								</Grid>
								<Grid xs={12} md={6} item>
									<Grid xs={12} item sx={{ pt: 2 }}>
										<RadioInput options={options} name="paymentMethod" label="Select Payment Method: " />
									</Grid>

									<Grid xs={12} item sx={{ pt: 2 }}>
										<SelectInput
											disabled={options.paymentMethod === 'Bank Deposit'}
											options={bankData}
											onOptionChange={(e) => {
												onBankChange(e);
											}}
											name="bankId"
											label="Select Bank: "
										/>
									</Grid>
									<Grid xs={12} item sx={{ pt: 3, pl: 2 }}>
										<Typography>Bank : {bankInfoData.label}</Typography>
										<Typography>Account Name : {bankInfoData.AccountNames}</Typography>
										<Typography>Account Number :{bankInfoData.AccountNumbers} </Typography>
									</Grid>
									<Grid item md={12} sm={12} xs={12} autoComplete="off" sx={{ pt: 3 }}>
										<FileInput
											label="Upload Bank Deposit Slip "
											name="bankDepositSlip"
											sx={{ mb: 2 }}
											inputProps={{ accept: '.jpg, .jpeg, .png' }}
										/>
									</Grid>

									<Grid xs={12} item sx={{ pt: 3, pl: 2 }}>
										<Button
											type="submit"
											variant="outlined"
											// onClick={() => {
											// 	console.log('submit');
											// }}
											sx={{
												padding: '10px 80px',

												margin: '0 auto',
												fontWeight: '350',
												borderRadius: 10,
												color: (theme) => theme.palette.primary.main,
												borderColor: (theme) => theme.palette.primary.main,
												':hover': {
													color: (theme) => theme.palette.text.primary,
													borderColor: (theme) => theme.palette.primary.main,
													background: (theme) => theme.palette.primary.main,
												},
											}}
										>
											Pay
										</Button>
									</Grid>
								</Grid>
							</Grid>
						</FormControl>
					</Form>
				</Formik>
			</Box>
			<Modal
				open={showModal}
				onClose={() => {
					setShowModal(false);
					navigateTo('/dashboard');
				}}
			>
				<Box className={classes.modal}>
					<Typography id="modal-modal-description" sx={{ my: 2 }}>
						Thank you for the Membership Purchased! We have received your membership form for CITYSCAPE LIFESTYLE. You
						will get a confirmation notification from us within 72 hours. Till then stay tuned with CITYSCAPE LIFESTYLE
						.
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

export default withSnackbar(PaymentMethod);
