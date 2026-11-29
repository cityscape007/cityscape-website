/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */

import {
	Box,
	Button,
	CircularProgress,
	Grid,
	Modal,
	// eslint-disable-next-line prettier/prettier
	Typography,
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { ErrorMessage, Form, Formik } from 'formik';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Link, useNavigate } from 'react-router-dom';
import { authUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import Slide1Image from '../../../assets/gifs/banner_2.gif';
import useError from '../../../hooks/useError';
import { showError } from '../../../reducers/ErrorReducer';
import ErrorAlert from '../../atoms/ErrorAlert';
import RadioInput from '../../atoms/RadioInput';
import SelectInput from '../../atoms/SelectInput';
import TextInput from '../../atoms/TextInput';
import registrationFormInitialValues from './formModelGetInTouch/getInTouchFormInitialValues';
import registrationFormModel from './formModelGetInTouch/getInTouchFormModel';

import validationSchema from './formModelGetInTouch/validationSchema';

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
		padding: theme.spacing(20, 10),
		textAlign: 'center',
		// position: 'relative',
	},
	regFormSection: {
		padding: theme.spacing(5, 5),
		backgroundColor: '#1D1F22',
	},
	button: {
		color: '#fff !important',
		backgroundImage: `linear-gradient(90deg, #121D20 0%,#121D20 50%,${theme.palette.primary.main} 50%,${theme.palette.primary.main} 100%)`,
		backgroundSize: '200%',
		transition:
			'background-position .3s cubic-bezier(.47, .1, 1, .63), color .2s linear !important',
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

const interestOptions = [
	{
		label: 'Business',
		value: 'Business',
	},
	{
		label: 'Travel',
		value: 'Travel',
	},
	{
		label: 'Live',
		value: 'Live',
	},
];
const options = [
	{
		name: 'Yes',
		value: true,
		disabled: false,
	},
	{
		name: 'No',
		value: false,
		disabled: false,
	},
];

const GetInTouchPage = () => {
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

	useEffect(() => {
		console.log(registrationFormInitial);
		console.log('ssssss');
	}, [registrationFormInitial, providerSocial]);

	const handleSubmit = async (date, actions) => {
		console.log('handleSubmit', date);
		console.log('handleSubmit', registrationFormInitial);
		const reqBody = {
			name: `${date.firstName} ${date.lastName}`,
			phoneNumber: date.phone,
			email: date.email,
			areaOfInterest: date.areaOfInterest,
			contactPermission: date.contactPermission,
		};
		setCustomerName(`${date.firstName} ${date.lastName}`);
		console.log('reqBody', reqBody);
		try {
			const response = await requestToServerWith({
				url: authUrls.guestCustomer,
				method: methods.POST,
				data: reqBody,
			});
			if (response.data.status) {
				actions.setTouched({});
				actions.resetForm();
				setShowModal(true);
			} else {
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.error(e);
		} finally {
			actions.setSubmitting(false);
		}
	};

	const onLoginStart = () => {
		// alert('login start');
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
		firstName,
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
		interest,
	} = formField;

	return (
		<>
			<Box
				sx={{ backgroundColor: 'background.default1' }}
				className={classes.regFormSection}
			>
				<Grid
					container
					sx={{
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
						textAlign: '',
					}}
				>
					<Grid
						xs={12}
						sm={12}
						item
						sx={{
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',

						}}
					>
						{!activeStep ? (
							<Box
								sx={{
									width: '100%',
									justifyContent: 'center',
									alignItems: 'center',
									// border: (theme) => `1px solid ${theme.palette.secondary.main}`,
									// backgroundColor: (theme) => `1px solid ${theme.palette.secondary.main}`,
								}}
							>
								<ErrorAlert />

								<Formik
									initialValues={registrationFormInitialValues}
									validationSchema={validationSchema}
									onSubmit={handleSubmit}
								>
									{({ isSubmitting, setFieldValue }) => (
										<Form id={formId}>
											<Box
												sx={{
													padding: {
														xs: (theme) => theme.spacing(0),
														sm: (theme) => theme.spacing(5),
													},
												}}
											>
												<Box
													sx={{
														display: 'flex',
														justifyContent: 'space-between',
														alignItems: 'center',

														mb: { sm: 3 },
													}}
												>
													<Box mb={4}>
														<Typography
															sx={{
																color: 'primary.main',
																letterSpacing: 1,
																fontSize: '2.590rem',
																opacity: 'inherit',
																textAlign: 'center',
																marginBottom: '20px',
																fontFamily: 'Noto Sans',
															}}
															fontWeight="bold"
														>
															Who We Are?
														</Typography>
														{/* <Typography
															sx={{
																color: '',
																letterSpacing: 0,
																fontSize: '13pt',
																fontWeight: 200,
																opacity: 'inherit',
																textAlign: 'center',
																marginBottom: '40px',
																fontFamily: 'Noto Sans',
															}}
														>
															CITYSCAPE LIFESTYLE provides all the amazing
															lifstyle services which will improve the quality
															of people's lives.
														</Typography> */}
														<h2
															// sx={{
															// 	color: '',
															// 	letterSpacing: 0,
															// 	fontSize: '13pt',
															// 	fontWeight: 200,
															// 	opacity: 'inherit',
															// 	textAlign: 'center',
															// 	marginBottom: '40px',
															// 	fontFamily: 'Noto Sans',
															// }}
															className="text-large text-justify font-serif pt-4 text-gray-300 "
															sx={{
																marginLeft: { sm: '60px', xs: '20px' },
																marginRight: { sm: '60px', xs: '20px' },
																marginBottom: '40px',
															}}
														>
															CITYSCAPE LIFESTYLE provides all the amazing
															lifestyle services which will improve the quality
															of people's lives. Premium lifestyle services,
															like gym, sauna, spa, grooming salon, medical
															consultation, multi-cuisines food & beverages, and
															many more are prepared here in the Cityscape
															Lifestyle along with the opportunity to explore
															different themed zones and the thrill-filled
															future Meta world. All are here, we are serving
															you like no one else. It's like a one-stop
															solution for your lifestyle customized in your
															way.
														</h2>
														<Typography
															sx={{
																color: 'primary.main',
																letterSpacing: 2,
																fontSize: '1.590rem',
																opacity: 'inherit',
																marginTop: { xs: '20px' },
															}}
															// variant="h4"
															fontWeight="bold"
														>
															Stay Informed about Cityscape Lifestyle
														</Typography>
														<Typography
															sx={{
																color: '#B2B7BA',
																letterSpacing: 2,
																fontSize: '0.800rem',
															}}
														>
															be a Part of Cityscape Lifestyle
														</Typography>
													</Box>
												</Box>
												<fieldset style={{ border: 'none', padding: '0' }}>
													<Grid
														container
														spacing={2}
														direction="row"
														justifyContent="center"
														alignItems="center"
													>
														<Grid item md={6} sm={6} xs={12} autoComplete="off">
															<TextInput
																label={firstName.label}
																name={firstName.name}
																sx={{ mb: 2 }}
															/>
														</Grid>
														<Grid item md={6} sm={6} xs={12} autoComplete="off">
															<TextInput
																label={lastName.label}
																name={lastName.name}
																sx={{ mb: 2 }}
															/>
														</Grid>

														<Grid item md={6} sm={6} xs={12} autoComplete="off">
															<TextInput
																label={phone.label}
																name={phone.name}
																sx={{ mb: 2 }}
															/>
														</Grid>
														<Grid item md={6} sm={6} xs={12} autoComplete="off">
															<TextInput
																label={email.label}
																name={email.name}
																sx={{ mb: 2 }}
															/>
														</Grid>

														<Grid item md={6} sm={6} xs={12}>
															<SelectInput
																options={interestOptions}
																name={interest.name}
																label={interest.label}
															/>
														</Grid>
														<Grid item md={6} sm={6} xs={12} autoComplete="off">
															<RadioInput
																options={options}
																name="contactPermission"
																label="Contact Permissions: "
															/>
														</Grid>

														<Grid
															item
															container
															md={12}
															sm={12}
															xs={12}
															autoComplete="off"
														>
															<Grid>
																<Typography
																	variant="h6"
																	letterSpacing={1}
																	sx={{
																		color: '#B2B7BA',
																		fontSize: '1rem !important',
																	}}
																>
																	We would like to stay in touch to tell you
																	about news and opportunities at Cityscape
																	Lifestyle. We will treat your information
																	carefully. See our&nbsp;
																</Typography>
															</Grid>
															<Grid>
																<Link
																	to="/termsPage"
																	target="_blank"
																	rel="noopener noreferrer"
																	sx={{
																		color: 'red',
																		fontSize: '1rem !important',
																		cursor: 'pointer',
																		textDecoration: 'none',
																	}}
																>
																	<Typography
																		sx={{
																			color: 'primary.main',
																			fontSize: '1rem !important',

																			textDecoration: 'none',
																		}}
																	>
																		terms and privacy policy.
																	</Typography>
																</Link>
															</Grid>

															<ErrorMessage name={agree.name}>
																<span
																	style={{
																		color: '#c0392b',
																		textAlign: 'start',
																		pl: 1,
																	}}
																>
																	The terms and privacy policy must be accepted.
																</span>
															</ErrorMessage>
														</Grid>
													</Grid>
												</fieldset>
											</Box>

											<div className={classes.buttons}>
												<Box
													sx={{
														paddingTop: (theme) => theme.spacing(2),
														// padding: (theme) => theme.spacing(2, 5),
														display: 'flex',
														justifyContent:
															activeStep !== 0 ? 'space-between' : 'flex-end',
													}}
												>
													<Box className={classes.button__container}>
														<Button
															disabled={isSubmitting}
															type="submit"
															variant="contained"
															color="primary"
															endIcon={
																isSubmitting && (
																	<CircularProgress
																		size={24}
																		className={classes.buttonProgress}
																	/>
																)
															}
															className={classes.button}
														>
															Join
														</Button>
													</Box>
												</Box>
											</div>
										</Form>
									)}
								</Formik>
							</Box>
						) : (
							<Box />
						)}
					</Grid>
				</Grid>
			</Box>

			{/* ===success modal=== */}
			<Modal open={showModal} onClose={handleClose}>
				<Box className={classes.modal}>
					<Typography id="modal-modal-title" variant="h6" component="h6">
						Hello {customerName},
					</Typography>
					<Typography id="modal-modal-description" sx={{ my: 2 }}>
						Thank you for connecting with Cityscape Lifestyle.
					</Typography>
					<Box className={classes.button__container}>
						<Button
							onClick={() => setShowModal(false)}
							className={classes.button}
							variant="contained"
							color="primary"
						>
							Ok
						</Button>
					</Box>
				</Box>
			</Modal>
		</>
	);
};

export default GetInTouchPage;
