/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-unused-vars */
import { Box, Button, CircularProgress, Grid, Step, StepContent, StepLabel, Stepper, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { Form, Formik } from 'formik';
import { useCallback, useState } from 'react';
import { membershipUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import Slide1Image from '../../assets/gifs/banner_2.gif';
import ErrorAlert from '../../components/atoms/ErrorAlert';
import { withSnackbar } from '../../hoc/SnackbarHOC';
import useError from '../../hooks/useError';
import { showError } from '../../reducers/ErrorReducer';
import customMembershipFormInitialValues from './formModel/customMembershipFormInitialValues';
import validationSchema from './formModel/validationSchema';
import OrderSummary from './parts/OrderSummary';
import PaymentMethod from './parts/PaymentMethod';
import SelectServices from './parts/SelectServices';
import SelectServiceType from './parts/SelectServiceType';
import SelectTimeRange from './parts/SelectTimeRange';

// const options = ['one', 'two', 'three'];

const REG_STEPS = [
	{
		label: 'Services',
		content: 'Choose your services',
	},
	{
		label: 'Membership Type',
		content: 'Choose your membership type',
	},
	{
		label: 'Time Date',
		content: 'Setup your time settings',
	},
	{
		label: 'Order Summary',
		content: 'Order Information',
	},

	{
		label: 'Payment',
		content: 'Confirm your payment',
	},
];

const SERVICES = [
	{
		id: '1',
		serviceName: 'SPA',
	},
	{
		id: '2',
		serviceName: 'GYM',
	},
	{
		id: '3',
		serviceName: 'MEETING',
	},
	{
		id: '4',
		serviceName: 'KID ZONE',
	},
];

const DAYS = [
	{
		id: '11',
		value: '1 Day',
		unit: 1,
	},
	{
		id: '12',
		value: '7 Day',
		unit: 7,
	},
	{
		id: '13',
		value: '30 Day',
		unit: 30,
	},
];

const SERVICE_TYPE = [
	{
		id: '1',
		type: 'gold',
	},
	{
		id: '2',
		type: 'silver',
	},
	{
		id: '3',
		type: 'platinum',
	},
];

const useStyles = makeStyles((theme) => ({
	icon: {
		fill: `${theme.palette.primary.main} !important`,
		borderRadius: 0,
	},
	color: {
		color: `${theme.palette.primary.main} !important`,
	},

	headerSection: {
		background: `url(${Slide1Image}) no-repeat`,
		backgroundSize: 'cover',
		padding: theme.spacing(20, 10),
		textAlign: 'center',
		// position: 'relative',
	},

	button: {
		color: '#fff !important',
		backgroundImage: `linear-gradient(90deg, #121D20 0%,#121D20 50%,${theme.palette.primary.main} 50%,${theme.palette.primary.main} 100%)`,
		backgroundSize: '200%',
		transition: 'background-position .3s cubic-bezier(.47, .1, 1, .63), color .2s linear !important',
		transitionDelay: '0.0s, 0.15s !important',
		borderRadius: '0 !important',
		padding: `${theme.spacing(0.5, 3)} !important`,
		'&:hover': {
			color: '#272838 !important',
			backgroundPosition: '-100% 100%',
		},
	},
	button__container: {
		border: `1px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(0.5),
	},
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

const CreateServicesPage = ({ showSnackbarMessage }) => {
	const classes = useStyles();
	const [services, setServices] = useState([]);
	const [membershipTypebyServices, setMembershipTypebyServices] = useState([]);
	const [days, setDays] = useState('');
	const [serviceType, setServiceType] = useState('');
	const [open, setOpen] = useState(false);
	const [activeStep, setActiveStep] = useState(0);
	const [clubMembershipSubscribeId, setSlubMembershipSubscribeId] = useState('');
	const { loading, requestToServerWith } = useAxios();
	const { state: error, dispatch: errorDispatcher } = useError();

	const currentValidationSchema = validationSchema[activeStep];
	const servicesStep = activeStep === 0;
	const isSecondLastStep = activeStep === REG_STEPS.length - 3;
	const isLastStep = activeStep === REG_STEPS.length - 1;
	const orderSummary = activeStep === REG_STEPS.length - 2;

	const handleSubmit = async (values, actions) => {
		if (servicesStep) {
			console.log('servicesStep', membershipTypebyServices);

			const reqBody = { servicelist: values.services.map((x) => x.serviceId) };
			console.log(reqBody);
			try {
				const response = await requestToServerWith({
					url: membershipUrls.membershipTypeByService,
					method: methods.POST,
					data: reqBody,
				});
				// CHECK RESPONSE STATUS
				if (response.data.status) {
					// actions.setFieldValue('membershipTypeId', response.data.data[0].Id);
					setMembershipTypebyServices(response.data.data);
					setActiveStep(activeStep + 1);
					actions.setTouched({});
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.error(e);
			} finally {
				actions.setSubmitting(false);
			}
		} else if (isSecondLastStep) {
			const reqBody = {
				serviceId: values.services.map((x) => x.serviceId),
				isCustomPackage: true,
				dayCount: Number(values.days),
				membershipTypeId: values.membershipTypeId,
			};

			try {
				const response = await requestToServerWith({
					url: membershipUrls.membershipPrice,
					method: methods.POST,
					data: reqBody,
				});
				// CHECK RESPONSE STATUS
				if (response.data.status) {
					actions.setFieldValue('totalPrice', response.data.data.totalPrice);
					setActiveStep(activeStep + 1);
					actions.setTouched({});
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.error(e);
			} finally {
				actions.setSubmitting(false);
			}
		} else if (isLastStep) {
			console.log('payment');
			console.log(values);
			const reqBody = {
				clubMembershipSubscribeId,
				paymentMethod: values.paymentMethod,
				bankId: values.bankId,
				bankDepositSlip: values.bankDepositSlip,
			};
			console.log(reqBody);
			try {
				const response = await requestToServerWith({
					url: membershipUrls.paymentSubmit,
					method: methods.POST,
					data: reqBody,
				});
				console.log('response');
				console.log(response);
				if (response.data.status) {
					console.log('Congratulations');
					console.log(response.data.data);

					showSnackbarMessage('Congratulations!! Your membership Request has been successfully done.', 'info');
					// setActiveStep(activeStep + 1);
					actions.setTouched({});
				} else {
					showSnackbarMessage(response.data.message, 'error');
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.error(e);
			} finally {
				actions.setSubmitting(false);
			}
		} else if (orderSummary) {
			console.log('orderSummary');
			const reqBody = {
				serviceId: values.services.map((x) => x.serviceId),
				isCustomPackage: true,
				dayCount: Number(values.days),
				membershipTypeId: values.membershipTypeId,
				totalPrice: Number(values.totalPrice),
			};
			try {
				const response = await requestToServerWith({
					url: membershipUrls.customMembershipPurchase,
					method: methods.POST,
					data: reqBody,
				});
				if (response.data.status) {
					console.log('Congratulations');
					console.log(response.data.data);
					setSlubMembershipSubscribeId(response.data.data.clubMembershipSubscribeId);
					showSnackbarMessage('Congratulations!! Now Pay');
					setActiveStep(activeStep + 1);
					actions.setTouched({});
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.error(e);
			} finally {
				actions.setSubmitting(false);
			}
		} else {
			setActiveStep(activeStep + 1);
			actions.setTouched({});
			actions.setSubmitting(false);
		}
	};

	const renderStepContent = useCallback(
		(step) => {
			switch (step) {
				case 0:
					return <SelectServices />;
				case 1:
					return <SelectServiceType membershipTypebyServices={membershipTypebyServices} />;
				case 2:
					return <SelectTimeRange />;
				case 3:
					return <OrderSummary />;
				case 4:
					return <PaymentMethod />;
				default:
					return <div>Not Found</div>;
			}
		},
		[membershipTypebyServices]
	);

	return (
		<Box>
			<ErrorAlert />
			<section className={classes.headerSection}>
				<Typography variant="h2" fontWeight="bolder" className={[classes.slide__slogan].join(' ')} sx={{ pt: 4 }}>
					Make Your Own Membership Package
				</Typography>
				<Typography
					variant="subtitle1"
					fontWeight="bolder"
					className={[classes.slide__slogan].join(' ')}
					sx={{ pt: 4 }}
				>
					Membership options below
				</Typography>
			</section>

			<Box sx={{ mx: 'auto', px: 2, py: 5 }} className="container">
				<Grid container spacing={2}>
					<Grid xs={12} sm={3} item sx={{ height: 'auto' }}>
						<Box
							sx={{
								border: (theme) => `1px solid ${theme.palette.primary.main}`,
								flex: 1,
								backgroundColor: '#121D20',
								p: 3,
								height: '100%',
							}}
						>
							<Stepper activeStep={activeStep} orientation="vertical">
								{REG_STEPS.map((step) => {
									const stepProps = {};
									const labelProps = {};

									return (
										<Step key={step.label} {...stepProps} sx={{ borderRadius: 0 }}>
											<StepLabel
												sx={{
													'& .MuiStepLabel-label': {
														fontSize: '1.25rem',
														'&.Mui-active': {
															color: (theme) => theme.palette.primary.main,
														},
														'&.Mui-completed': {
															color: (theme) => theme.palette.primary.main,
														},
													},
												}}
												{...labelProps}
												StepIconProps={{ classes: { active: classes.icon, completed: classes.icon } }}
											>
												{step.label}
											</StepLabel>
											<StepContent>{step.content}</StepContent>
										</Step>
									);
								})}
							</Stepper>
						</Box>
					</Grid>
					<Grid xs={12} sm={9} item sx={{ height: 'auto' }}>
						<Box
							sx={{
								border: (theme) => `1px solid ${theme.palette.primary.main}`,
								flex: 1,
								p: 3,
								height: '100%',
							}}
						>
							<Formik
								enableReinitialize
								initialValues={customMembershipFormInitialValues}
								validationSchema={currentValidationSchema}
								onSubmit={handleSubmit}
							>
								{({ isSubmitting }) => (
									<Form style={{ height: '100%' }}>
										<Box
											sx={{
												display: 'flex',
												flexDirection: 'column',
												justifyContent: 'flex-end',
												height: '100%',
											}}
										>
											<Box sx={{ flex: 1 }}>{renderStepContent(activeStep)}</Box>
											<div className={classes.buttons}>
												<Box
													sx={{
														padding: (theme) => theme.spacing(2, 0),
														display: 'flex',
														justifyContent: activeStep !== 0 ? 'space-between' : 'flex-end',
													}}
												>
													{activeStep !== 0 && (
														<Box className={classes.button__container}>
															<Button
																onClick={() => setActiveStep(activeStep - 1)}
																className={classes.button}
																variant="contained"
																color="primary"
															>
																Back
															</Button>
														</Box>
													)}

													<Box className={classes.button__container}>
														<Button
															disabled={isSubmitting}
															type="submit"
															variant="contained"
															color="primary"
															endIcon={
																isSubmitting && <CircularProgress size={24} className={classes.buttonProgress} />
															}
															className={classes.button}
														>
															{isLastStep ? 'Submit' : 'Next'}
														</Button>
													</Box>
												</Box>
											</div>
										</Box>
									</Form>
								)}
							</Formik>
						</Box>
					</Grid>
				</Grid>
			</Box>
		</Box>
	);
};

export default withSnackbar(CreateServicesPage);
