/* eslint-disable import/no-unresolved */
/* eslint-disable prettier/prettier */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-unused-vars */
import {
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Grid,
    Step,
    StepLabel,
    Stepper,
    Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { Form, Formik } from 'formik';

import { useCallback, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useNavigate, useParams } from 'react-router-dom';
import { exitUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import AnimatedHeader from '../../../components/atoms/AnimatedHeader';
import ErrorAlert from '../../../components/atoms/ErrorAlert';
import useError from '../../../hooks/useError';
import { showError } from '../../../reducers/ErrorReducer';
import exitFormInitialValues from './formModel/ExitFormInitialValues';
import exitFormModel from './formModel/ExitFormModel';
import validationSchema from './formModel/validationSchema';
import Agreement from './parts/Aggrement';
import Confirmation from './parts/Confirmation';
import ExitForm from './parts/ExitForm';
import OTP from './parts/OTP';
import Success from './parts/Success';

const steps = [
	{
		label: 'Terms & Conditions',
		content: 'Setup your basic Information',
	},
	{
		label: 'Exit Form',
		content: 'Setup your account Information',
	},
	// {
	// 	label: 'Withdraw Method',
	// 	content: 'Setup your Work Information',
	// },
	{
		label: 'OTP',
		content: 'Setup your document Information',
	},
	{
		label: 'Confirm',
		content: 'Confirm your account',
	},
];

const { formId, formField } = exitFormModel;

const style = {};

const useStyles = makeStyles((theme) => ({
	icon: {
		fill: `${theme.palette.primary.main} !important`,
		borderRadius: 0,
	},
	color: {
		color: `${theme.palette.primary.main} !important`,
	},

	// headerSection: {
	// 	background: `url(${Slide1Image}) no-repeat`,
	// 	backgroundSize: 'cover',
	// 	padding: theme.spacing(20, 10),
	// 	textAlign: 'center',
	// 	// position: 'relative',
	// },
	regFormSection: {
		padding: theme.spacing(20, 10),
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

const ExitRequest = () => {
	const classes = useStyles();
	const navigateTo = useNavigate();
	const params = useParams();
	const { id } = params;
	const [activeStep, setActiveStep] = useState(0);
	// const [showModal, setShowModal] = useState(false);
	const { loading, requestToServerWith } = useAxios();
	const { state: error, dispatch: errorDispatcher } = useError();

	const [open, setOpen] = useState(false);

	// const handleClose = () => {
	// 	console.log('close');
	// 	navigateTo(`/login`);
	// };

	const { ref, inView } = useInView({
		threshold: 0.25,
	});
	console.log(id);
	const currentValidationSchema = validationSchema[activeStep];
	const isExitFormStep = activeStep === 1;
	const isOTPSubmissionStep = activeStep === 2;
	const isLastStep = activeStep === 3;

	const renderStepContent = useCallback((step) => {
		switch (step) {
			case 0:
				return <Agreement formField={formField} step={step}/>;
			case 1:
				return <ExitForm formField={formField}step={step} />;
			case 2:
				return <OTP formField={formField}step={step} />;
			case 3:
				return <Confirmation formField={formField} step={step}/>;
			// case 4:
			// 	return <Confirmation formField={formField} step={step} setActiveStep={setActiveStep} />;
			default:
				return <div>Not Found</div>;
		}
	}, []);

	const certificateSubmission = async (values, actions) => {
		const reqBody = {
			clubMembershipExitRequestId: localStorage.getItem('clubMembershipExitRequestId'),
			certificate: values.certificate,
		};
		try {
			// const response = await axios.post('http://27.147.252.122:3000/api/v1/customer/phoneverification', reqBody);
			const response = await requestToServerWith({
				url: exitUrls.certificateSubmit,
				method: methods.POST,
				data: reqBody,
			});

			if (response.data.status) {
				setOpen(true);
				// setShowModal(true);
				// setActiveStep(0);
				// actions.resetForm();
				// localStorage.removeItem('clubMembershipExitRequestId');
				// actions.setTouched({});
			} else {
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.log(e);
		} finally {
			actions.setSubmitting(false);
		}
	};


	const otpSubmission = async (values, actions) => {
		const reqBody = {
			clubMembershipExitRequestId: localStorage.getItem('clubMembershipExitRequestId'),
			exitOtpVerificationCode: values.OTP,
		};
		console.log(exitUrls.otpSubmit);
		console.log(reqBody);
		try {
			const response = await requestToServerWith({
				url: exitUrls.otpSubmit,
				method: methods.POST,
				data: reqBody,
			});

			if (response.data.status) {
					setActiveStep(activeStep + 1);
				actions.resetForm();
				// localStorage.removeItem('clubMembershipExitRequestId');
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

	const exitFormSubmission = async (values, actions) => {
		const reqBody = {
			removeDataWebsite: values.removeDataWebsite,
			removeDataForum: values.removeDataForum,
			removeEmailMailingList: values.removeEmailMailingList,
			removeMyPhotographs: values.removeMyPhotographs,
			note: values.note,
			bankName: values.bankName,
			accountName: values.accountName,
			accountNumber: values.accountNumber,
			branchName: values.branchName,
		};
		
		try {
			const response = await requestToServerWith({
				url: exitUrls.otpRequest,
				method: methods.POST,
				data: reqBody,
			});
			// CHECK RESPONSE STATUS
			if (response.data.status) {
				localStorage.setItem('clubMembershipExitRequestId', response.data.data.clubMembershipExitRequestId);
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
	};
	const handleSubmit = async (values, actions) => {
		
		console.log(values);
		console.log('active step', activeStep);
		if (isLastStep) {
			 certificateSubmission(values, actions);
			console.log("isLastStep");
		} 
		else if (isOTPSubmissionStep) {
			 otpSubmission(values, actions);
			console.log("isOTPSubmissionStep");
		} else if (isExitFormStep) {
			 exitFormSubmission(values, actions);
			console.log("isExitFormStep");
		} else {
		setActiveStep(activeStep + 1);
		actions.setTouched({});
		actions.setSubmitting(false);
		}
	};

	const handleNext = () => {
		setActiveStep(activeStep + 1);
	};

	const handleBack = () => {
		setActiveStep(activeStep - 1);
	};

	const handleClose = () => {
		navigateTo(`/dashboard`);
	};

	return (
		<section className="container">

				<Box sx={{ textAlign: 'center' }} ref={ref}>
					<AnimatedHeader inView={inView} label="Exit Process" />
				</Box>
				<Box sx={{ my: 5 }}>
				<Grid container columnSpacing={2}>
					{/* ===steper=== */}
					<Grid
						xs={12}
						sm={12}
						item
						sx={{ display: 'flex', alignItems: 'stretch' }}
					>
						<Box
							sx={{
								flex: 1,
								backgroundColor: '#000000',
							}}
						>
							<Stepper activeStep={activeStep}>
								{steps.map((step) => {
									const stepProps = {};
									const labelProps = {};

									return (
										<Step
											key={step.label}
											{...stepProps}
											sx={{ borderRadius: 0 }}
										>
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
												StepIconProps={{
													classes: {
														active: classes.icon,
														completed: classes.icon,
													},
												}}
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
					{activeStep === steps.length ? (
          <Success />
        ) : (
					<Grid xs={12} sm={12} item>
							<Box
				sx={{
					display: 'flex',
					justifyContent: 'end',
					alignItems: 'center',
					mb: 3, mt:5,
				}}
			>
				<Typography sx={{ color: 'primary.main' }}>
					Step {activeStep + 1} / {steps.length}
				</Typography>
			</Box>

						<Box
							sx={{
								border: (theme) => `1px solid ${theme.palette.secondary.main}`,
								backgroundColor: '#121D20',
							}}
						>
							<ErrorAlert />

							{/* <Formik
								initialValues={exitFormInitialValues}
								validationSchema={currentValidationSchema}
								onSubmit={handleSubmit}
							> */}
							<Formik
								initialValues={exitFormInitialValues}
								onSubmit={handleSubmit}
								validator={() => ({})}
							>
								{({ isSubmitting }) => (
									<Form id={formId}>
										{renderStepContent(activeStep)}

										<div className={classes.buttons}>
											<Box
												sx={{
													padding: (theme) => theme.spacing(2, 5),
													display: 'flex',
													justifyContent:
														activeStep !== 0 ? 'space-between' : 'flex-end',
												}}
											>
												{activeStep !== 0 && (
													<Box className={classes.button__container}>
														<Button
															onClick={handleBack}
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
															isSubmitting && (
																<CircularProgress
																	size={24}
																	className={classes.buttonProgress}
																/>
															)
														}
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
)}
				</Grid>

				</Box>
			<Dialog open={open} onClose={handleClose}>
				<DialogTitle>Exit Request</DialogTitle>
				<DialogContent>
					<DialogContentText sx={{ color: 'text.primary', }}>
						Your Membership Exit Request in Under Review, Please wait 3 working days to complete the process.
					</DialogContentText>

				
				</DialogContent>

				<DialogActions sx={{justifyContent: "start" }}>
					<Button onClick={handleClose}>OK</Button>
				</DialogActions>
			</Dialog>

		
		</section>
	);
};

export default ExitRequest;
