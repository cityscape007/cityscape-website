/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable prettier/prettier */
import {
    Box,
    Button,
    CircularProgress,
    Grid,
    Modal,
    Step, StepLabel,
    Stepper,
    // eslint-disable-next-line prettier/prettier
    Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { Form, Formik } from 'formik';
import { useCallback, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { authUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import Slide1Image from '../../assets/gifs/banner_2.gif';
import AnimatedHeader from '../../components/atoms/AnimatedHeader';
import ErrorAlert from '../../components/atoms/ErrorAlert';
import useError from '../../hooks/useError';
import { showError } from '../../reducers/ErrorReducer';
import Agreement from "../Dashboard/Exit/parts/Aggrement";
import registrationFormInitialValues from './formModel/registrationFormInitialValues';
import registrationFormModel from './formModel/registrationFormModel';
import validationSchema from './formModel/validationSchema';
import AccountType from './parts/AccountType';
import DocumentForm from './parts/DocumentForm';
import PersonalForm from './parts/PersonalForm';
// import VerificationForm from './parts/VerificationForm';
import WorkForm from './parts/WorkForm';

const REG_STEPS = [
	{
		label: 'Account Type',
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
		label: 'Personal Document',
		content: 'Setup your personal document Information',
	},
	{
		label: 'Agreement Policy',
		content: 'Confirm your Agreement Policy',
	},
];
const { formId, formField } = registrationFormModel;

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
		padding: theme.spacing(20, 10),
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

const UserKYCPage = () => {
	const classes = useStyles();
	const navigateTo = useNavigate();
	const [activeStep, setActiveStep] = useState(0);
	const [showModal, setShowModal] = useState(false);
	const { loading, requestToServerWith } = useAxios();
	const { state: error, dispatch: errorDispatcher } = useError();
    
	const handleClose = () => {
		console.log('close');
		navigateTo(`/login`);
	};

	const { ref, inView } = useInView({
		threshold: 0.25,
	});

	const currentValidationSchema = validationSchema[activeStep];
	const isSecondLastStep = activeStep === REG_STEPS.length - 2;
	const isLastStep = activeStep === REG_STEPS.length - 1;

	const renderStepContent = useCallback((step) => {
		switch (step) {
            case 0:
				return <AccountType  />;
			// case 1:
			// 	return <AccountInfromationForm formField={formField} step={step} />;
			case 1:
				return <PersonalForm formField={formField} step={step} />;
			case 2:
				return <WorkForm formField={formField} step={step} />;
			case 3:
				return <DocumentForm formField={formField} step={step} />;
			case 4:
				return <Agreement step={step}/>;
				
			default:
				return <div>Not Found</div>;
		}
	}, []);

	const finalSubmission = async (values, actions) => {
		const reqBody = {
			token: localStorage.getItem('msgVerificationToken'),
			mobileNumberVerificationCode: values.OTP,
		};
		try {
			// const response = await axios.post('http://27.147.252.122:3000/api/v1/customer/phoneverification', reqBody);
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

	const handleSubmit = async (values, actions) => {
		if (isLastStep) {
			finalSubmission(values, actions);
		} else if (isSecondLastStep) {
			const reqBody = {
				name: [values.firstName, values.lastName].join(' '),
				mobileNumber: values.phone,
				email: values.email,
				password: values.password,
				photo: values.photo,
				identityImage: values.identityImage,
				selfieWithIDPhoto: values.selfieWithIDPhoto,
				occupation: values.occupation,
				designation: values.designation,
				companyName: values.companyName,
				gender: values.gender,
				address: values.address,
				dateOfBirth: values.dateOfBirth,
				placeOfBirth: values.placeOfBirth,
				country: values.country,
				bloodGroup: values.bloodGroup,
				marritalStatus: values.marritalStatus,
				companyAddress: values.companyAddress,
				companyContactNumber: values.companyContactNumber,
				companyEmail: values.companyEmail,
				nationality: values.nationality,
			};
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

	const handleBack = () => {
		setActiveStep(activeStep - 1);
	};
    

	return (
		<>
			
			<section className={classes.regFormSection}>
				<Box sx={{ textAlign: 'center' }} ref={ref}>
				
					<AnimatedHeader inView={inView} label="Member's e-KYC" />
				</Box>

				<Grid container columnSpacing={2}>
					{/* ===steper=== */}
					<Grid xs={12} sm={3} item sx={{ display: 'flex', alignItems: 'stretch' }}>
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
                                            
                                         

                                            
										</Step>
                                        
                                        
									);
								})}
							</Stepper>
                            
						</Box>
					</Grid>

					{/* ===form=== */}
					<Grid xs={12} sm={9} item>
						<Box sx={{ border: (theme) => `1px solid ${theme.palette.secondary.main}`, backgroundColor: '#121D20' }}>
							<ErrorAlert />

							<Formik
								initialValues={registrationFormInitialValues}
								validationSchema={currentValidationSchema}
								onSubmit={handleSubmit}
							>
								{({ isSubmitting }) => (
									<Form id={formId}>
										{renderStepContent(activeStep)}

										<div className={classes.buttons}>
											<Box
												sx={{
													padding: (theme) => theme.spacing(2, 5),
													display: 'flex',
													justifyContent: activeStep !== 0 ? 'space-between' : 'flex-end',
												}}
											>
												{activeStep !== 0 && (
													<Box className={classes.button__container}>
														<Button onClick={handleBack} className={classes.button} variant="contained" color="primary">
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
														endIcon={isSubmitting && <CircularProgress size={24} className={classes.buttonProgress} />}
														className={classes.button}
													>
														{isLastStep ? 'Submit' : 'Next'}
													</Button>
												</Box>
											</Box>
										</div>
									</Form>
								)}
							</Formik>
						</Box>
					</Grid>
				</Grid>
			</section>

			{/* ===success modal=== */}
			<Modal open={showModal} onClose={handleClose}>
				<Box className={classes.modal}>
					<Typography id="modal-modal-title" variant="h3" component="h2">
						Hello Mr./Mrs.
					</Typography>
					<Typography id="modal-modal-description" sx={{ my: 2 }}>
						Thank you for the Registration! We have received your registration form Cityscape Lifestyle. You will get a
						confirmation notification from us within 72 hours. Till then stay tuned with Cityscape Lifestyle .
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

export default UserKYCPage;
