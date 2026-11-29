/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */

import {
	Box,
	Button,
	CircularProgress,
	Grid,
	Modal,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { ErrorMessage, Form, Formik } from 'formik';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Link, useNavigate } from 'react-router-dom';
import { authUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import Slide1Image from '../../assets/gifs/banner_2.gif';
import NewMember from '../../assets/images/newmember.jpg';
import AnimatedHeader from '../../components/atoms/AnimatedHeader';
import CheckboxInput from '../../components/atoms/CheckboxInput';
import ErrorAlert from '../../components/atoms/ErrorAlert';
import TextInput from '../../components/atoms/TextInput';
import useError from '../../hooks/useError';
import { showError } from '../../reducers/ErrorReducer';
import registrationFormInitialValues from './formModel/registrationFormInitialValues';
import registrationFormModel from './formModel/registrationFormModel';
import validationSchema from './formModel/validationSchema';
import VerificationForm from './parts/VerificationForm';

const REG_STEPS = [
	{
		label: 'Account Type',
		content: 'User and family type',
	},
	{
		label: 'Account Information',
		content: 'Setup your basic Information',
	},
	{
		label: 'Personal Information',
		content: 'Setup your account Information',
	},
	{
		label: 'Work Information',
		content: 'Setup your Work Information',
	},
	{
		label: 'Document',
		content: 'Setup your document Information',
	},
	{
		label: 'OTP',
		content: 'Confirm your account',
	},
];
// const { formId, formField } = registrationFormModel;

const style = {};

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

		padding: theme.spacing(20, 0, 20, 0),
		textAlign: 'center',
		// position: 'relative',
	},
	regFormSection: {
		// padding: theme.spacing(5, 5),
		backgroundColor: '#1D1F22',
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

const RegistrationPage = () => {
	const classes = useStyles();
	const navigateTo = useNavigate();
	const [activeStep, setActiveStep] = useState(false);
	const [showModal, setShowModal] = useState(false);
	const [registrationFormInitial, setRegistrationFormInitial] = useState();
	const [customerName, setCustomerName] = useState('');

	const [providerSocial, setProviderSocial] = useState('');

	const { loading, requestToServerWith } = useAxios();
	const { state: error, dispatch: errorDispatcher } = useError();
	const { formField, formId } = registrationFormModel;

	const handleClose = () => {
		console.log('close');
		navigateTo(`/login`);
	};

	const { ref, inView } = useInView({
		threshold: 0.25,
	});
	// const googleRef = useRef(0);

	// const currentValidationSchema = validationSchema[activeStep];
	// const isSecondLastStep = activeStep === REG_STEPS.length - 2;
	// const isLastStep = activeStep === REG_STEPS.length - 1;

	useEffect(() => {
		console.log(registrationFormInitial);
		console.log('ssssss');
		// setRegistrationFormInitial(registrationFormInitialValues);
	}, [registrationFormInitial, providerSocial]);
	console.log(registrationFormInitial);
	// setRegistrationFormInitial(registrationFormInitialValues);

	// const renderStepContent = useCallback((step) => {
	// 	switch (step) {
	// 		case 0:
	// 			return <AccountForm formField={formField} step={step} />;
	// 		case 1:
	// 			return <PersonalForm formField={formField} step={step} />;
	// 		case 2:
	// 			return <WorkForm formField={formField} step={step} />;
	// 		case 3:
	// 			return <DocumentForm formField={formField} step={step} />;
	// 		case 4:
	// 			return <VerificationForm formField={formField} step={step} setActiveStep={setActiveStep} />;
	// 		default:
	// 			return <div>Not Found</div>;
	// 	}
	// }, []);

	const finalSubmission = async (date, actions) => {
		const reqBody = {
			token: localStorage.getItem('msgVerificationToken'),
			mobileNumberVerificationCode: date.OTP,
		};
		try {
			const response = await requestToServerWith({
				url: authUrls.confirmRegistration,
				method: methods.POST,
				data: reqBody,
			});

			if (response.data.status) {
				setShowModal(true);
				setActiveStep(0);
				actions.resetForm();
				localStorage.removeItem('msgVerificationToken');
				actions.setTouched({});
			} else {
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.log(e);
		} finally {
			actions.setSubmitting(false);
		}
	};

	const handleSubmit = async (date, actions) => {
		console.log('handleSubmit', date);
		console.log('handleSubmit', registrationFormInitial);

		const reqBody = {
			name: providerSocial === '' ? date.name : registrationFormInitial.name,
			mobileNumber: date.phone,
			email: providerSocial === '' ? date.email : registrationFormInitial.email,
			password: providerSocial === '' ? date.password : '',
			authProvider: providerSocial === '' ? 'email' : providerSocial,
			referrerCodeLevel1: date.referrerCodeLevel1,
		};
		setCustomerName(providerSocial === '' ? date.name : registrationFormInitial.name);
		console.log('reqBody', reqBody);
		try {
			const response = await requestToServerWith({
				url: authUrls.registration,
				method: methods.POST,
				data: reqBody,
			});
			// CHECK RESPONSE STATUS
			if (response.data.status) {
				localStorage.setItem('msgVerificationToken', response.data.data.token);
				setActiveStep(true);
				actions.setTouched({});
			} else {
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.error(e);
		} finally {
			actions.setSubmitting(false);
		}
	};
	const handleSubmitOTP = async (date, actions) => {
		console.log('handleSubmit', date);
		console.log('handleSubmit', registrationFormInitial);

		const reqBody = {
			token: localStorage.getItem('msgVerificationToken'),
			mobileNumberVerificationCode: date.OTP,
		};
		console.log('reqBody', reqBody);
		try {
			const response = await requestToServerWith({
				url: authUrls.confirmRegistration,
				method: methods.POST,
				data: reqBody,
			});
			// CHECK RESPONSE STATUS
			if (response.data.status) {
				setShowModal(true);
				actions.setTouched({});
			} else {
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.error(e);
		} finally {
			actions.setSubmitting(false);
		}
	};

	const handleBack = () => {
		setActiveStep(activeStep - 1);
	};

	// const [provider, setProvider] = useState('');
	// const [profile, setProfile] = useState();

	// const onLoginStart = useCallback(() => {
	// 	alert('login start');
	// }, []);

	const onLoginStart = () => {
		// alert('login start');
	};
	// const onLoginStart = () => {
	// 	// alert('login start');
	// };

	const responseGoogle = async ({ provider, data }) => {
		console.log(provider);
		setRegistrationFormInitial(data);
		console.log(activeStep);
		setProviderSocial(provider);
		console.log(activeStep);
		console.log(data);
	};
	const {
		company,
		occupation,
		designation,
		address,
		companyAddress,
		companyEmail,
		companyContactNumber,
		photo,
		identityImage,
		selfieWithIDPhoto,
		name,
		lastName,
		dateOfBirth,
		marritalStatus,
		nationality,
		bloodGroup,
		gender,
		hereby,
		phone,
		placeOfBirth,
		password,
		confirmPassword,
		referrerCodeLevel1,
		email,
		nomineeName,
		nomineeMobileNumber,
		nomineeEmail,
		nomineeAddress,
		nomineeBloodGroup,
		nomineeRelationWithCustomer,
		nomineePhotoUrl,
		nomineeIdentityImageUrl,
		agree,
	} = formField;

	return (
		<>
			<section className={classes.headerSection}>
				<Typography variant="h1" fontWeight="bolder" className={[classes.slide__slogan, 'stroke-text'].join(' ')}>
					Registration
				</Typography>
			</section>
			<section className={classes.regFormSection}>
				<Box sx={{ textAlign: 'center' }} ref={ref}>
					<Typography sx={{ color: 'primary.main' }} fontSize="small" fontStyle="italic">
						Create Information
					</Typography>
					<AnimatedHeader inView={inView} label="Join Us" />
				</Box>

				<Grid
					container
					sx={{
						display: 'flex',
						justifyContent: 'space-between',
					}}
				>
					{/* <Grid xs={12} sm={3} item sx={{ display: 'flex', alignItems: 'stretch' }}>
						<Box
							sx={{
								border: (theme) => `1px solid ${theme.palette.primary.main}`,
								flex: 1,
								backgroundColor: '#121D20',
								p: 3,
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
					</Grid> */}

					{/* ===form=== */}

					<Grid xs={12} sm={6} item>
						{!activeStep ? (
							<Box sx={{ border: (theme) => `1px solid ${theme.palette.secondary.main}`, backgroundColor: '#121D20' }}>
								<ErrorAlert />

								<Formik
									initialValues={registrationFormInitialValues}
									validationSchema={validationSchema}
									onSubmit={handleSubmit}
								>
									{({ isSubmitting, setFieldValue }) => (
										<Form id={formId}>
											<Box sx={{ padding: { xs: '10px', sm: '25px' } }}>
												<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
													<Box mb={4}>
														<Typography variant="h4" fontWeight="bold">
															Create Your Happiness
														</Typography>
														<Typography sx={{ color: '#B2B7BA' }}>
															Sign Up to be a part of Cityscape Lifestyle
														</Typography>
													</Box>
													{/* <Typography sx={{ color: 'primary.main' }}>Step {step + 1} / 5</Typography> */}
												</Box>
												<fieldset style={{ border: 'none', padding: '0' }}>
													<Grid container spacing={2} direction="row" justifyContent="center" alignItems="center">
														{/* <Grid item>
															<LoginSocialGoogle
																client_id="672418898876-48ul646ncd62plp67j5io0uuls6ubn5c.apps.googleusercontent.com"
																onLoginStart={onLoginStart}
																onResolve={responseGoogle}
																onReject={(err) => {
																	console.log(err);
																}}
															>
																<IconButton
																	aria-label="fingerprint"
																	size="large"
																	variant="contained"
																	sx={{ border: (theme) => `1px solid ${theme.palette.primary.main}` }}
																>
																	<Box
																		component="img"
																		sx={{
																			objectFit: 'cover',
																			width: '100%',
																			height: '30px',
																			transition: 'transform 0.5s',
																			cursor: 'pointer',
																			'&:hover': { transform: 'scale(1.2)' },
																		}}
																		src={GoogleImage1}
																		alt="sectionImg1"
																	/>
																</IconButton>
															
															</LoginSocialGoogle>
														</Grid> */}
														{/* <Grid item>
															<LoginSocialFacebook
																appId="1509722352801309"
																onLoginStart={onLoginStart}
																onResolve={responseGoogle}
																onReject={(err) => {
																	console.log(err);
																}}
															>
																<IconButton
																	aria-label="fingerprint"
																	variant="contained"
																	size="large"
																	sx={{ border: (theme) => `1px solid ${theme.palette.primary.main}` }}
																>
																	<Box
																		component="img"
																		sx={{
																			objectFit: 'cover',
																			width: '100%',
																			height: '30px',
																			transition: 'transform 0.5s',
																			cursor: 'pointer',
																			'&:hover': { transform: 'scale(1.2)' },
																		}}
																		src={FBImage1}
																		alt="sectionImg1"
																	/>
																</IconButton>
															</LoginSocialFacebook>
														</Grid> */}

														<Grid item md={12} sm={12} xs={12}>
															<TextInput
																label={name.label}
																value={registrationFormInitial?.name}
																name={name.name}
																sx={{ mb: 2 }}
															/>
														</Grid>

														<Grid item md={6} sm={6} xs={12} autoComplete="off">
															<TextInput label={phone.label} name={phone.name} sx={{ mb: 2 }} />
														</Grid>
														<Grid item md={6} sm={6} xs={12} autoComplete="off">
															<TextInput
																label={email.label}
																name={email.name}
																value={registrationFormInitial?.email}
																sx={{ mb: 2 }}
															/>
														</Grid>
														{providerSocial === '' && (
															<Grid item container spacing={2}>
																<Grid item md={6} sm={6} xs={12}>
																	<TextInput
																		type="password"
																		label={password.label}
																		name={password.name}
																		sx={{ mb: 2 }}
																	/>
																</Grid>
																<Grid item md={6} sm={6} xs={12}>
																	<TextInput
																		type="password"
																		label={confirmPassword.label}
																		name={confirmPassword.name}
																		sx={{ mb: 2 }}
																	/>
																</Grid>
															</Grid>
														)}
														<Grid item container spacing={2}>
															<Grid item md={6} sm={6} xs={12}>
																<TextInput
																	type="text"
																	label={referrerCodeLevel1.label}
																	name={referrerCodeLevel1.name}
																	sx={{ mb: 2 }}
																/>
															</Grid>
														</Grid>
														<Grid item container md={12} sm={12} xs={12} autoComplete="off">
															<Grid>
																<CheckboxInput
																	onChange={(e) => setFieldValue(agree.name, e.target.checked)}
																	sx={{ padding: '0px 6px 0px 0px' }}
																	label={agree.label}
																	name={agree.name}
																/>
															</Grid>
															<Grid>
																<Typography
																	variant="h6"
																	letterSpacing={1}
																	sx={{ color: '#B2B7BA', fontSize: '1rem !important' }}
																>
																	I agree with the {'  '}
																</Typography>
															</Grid>
															<Grid sx={{ pl: 1 }}>
																<Link
																	to="/termsPage"
																	target="_blank"
																	rel="noopener noreferrer"
																	style={{
																		color: 'rgb(196, 172, 134)',
																		fontSize: '1rem !important',
																		pl: 1,
																		cursor: 'pointer',
																	}}
																>
																	{` terms and privacy policy.`}
																</Link>
															</Grid>

															<ErrorMessage name={agree.name}>
																<span style={{ color: '#c0392b', textAlign: 'start' }}>
																	The terms and privacy policy must be accepted.
																</span>
															</ErrorMessage>
														</Grid>
														{/* <GoogleLogin
						clientId="672418898876-48ul646ncd62plp67j5io0uuls6ubn5c.apps.googleusercontent.com"
						buttonText="Login"
						onSuccess={responseGoogle}
						onFailure={responseGoogle}
						cookiePolicy="single_host_origin"
					/> */}
													</Grid>
												</fieldset>
											</Box>

											<div className={classes.buttons}>
												<Box
													sx={{
														padding: (theme) => theme.spacing(2, 5),
														display: 'flex',
														justifyContent: activeStep !== 0 ? 'space-between' : 'flex-end',
													}}
												>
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
															Submit
														</Button>
													</Box>
												</Box>
											</div>
										</Form>
									)}
								</Formik>
							</Box>
						) : (
							<Box sx={{ border: (theme) => `1px solid ${theme.palette.secondary.main}`, backgroundColor: '#121D20' }}>
								<ErrorAlert />

								<Formik
									initialValues={registrationFormInitialValues}
									// validationSchema={currentValidationSchema}
									onSubmit={handleSubmitOTP}
								>
									{({ isSubmitting }) => (
										<Form id={formId}>
											<Box sx={{ padding: (theme) => theme.spacing(5) }}>
												<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
													{/* <Typography sx={{ color: 'primary.main' }}>Step {step + 1} / 5</Typography> */}
												</Box>
												<fieldset style={{ border: 'none', padding: '0' }}>
													<VerificationForm />
												</fieldset>
											</Box>

											<div className={classes.buttons}>
												<Box
													sx={{
														padding: (theme) => theme.spacing(2, 5),
														display: 'flex',
														justifyContent: activeStep !== 0 ? 'space-between' : 'flex-end',
													}}
												>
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
															Submit
														</Button>
													</Box>
												</Box>
											</div>
										</Form>
									)}
								</Formik>
							</Box>
						)}
					</Grid>

					<Grid item xs={12} sm={6} sx={{ backgroundColor: '#000000' }}>
						<Box>
							<Box
								component="img"
								sx={{
									width: { xs: '100%', sm: 'auto' },
									// objectFit: 'cover',
									// marginLeft: 7,
									height: { sm: '562px' },
								}}
								src={NewMember}
								alt="sectionImg1"
							/>
						</Box>
					</Grid>
				</Grid>
			</section>

			{/* ===success modal=== */}
			<Modal open={showModal} onClose={handleClose}>
				<Box className={classes.modal}>
					<Typography id="modal-modal-title" variant="h6" component="h6">
						Hello {customerName},
					</Typography>
					<Typography id="modal-modal-description" sx={{ my: 2 }}>
						Thank you for your Registration.
					</Typography>
					<Box className={classes.button__container}>
						<Button onClick={() => navigateTo(`/login`)} className={classes.button} variant="contained" color="primary">
							Ok
						</Button>
					</Box>
				</Box>
			</Modal>

			{/* ===Error snackbar=== */}
			{/* <Snackbar
				anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
				open={!!error.length}
				autoHideDuration={3000}
				onClose={() => setError('')}
			>
				<Alert
					onClose={() => setError('')}
					severity="error"
					sx={{ width: '100%', bgcolor: '#c0392b', border: (theme) => `1px solid ${theme.palette.primary.main}` }}
				>
					{error}
				</Alert>
			</Snackbar> */}
		</>
	);
};

export default RegistrationPage;
