/* eslint-disable no-unused-vars */
import { Box, Button, CircularProgress, Grid, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { Form, Formik } from 'formik';
import { useInView } from 'react-intersection-observer';
import { Link, useNavigate } from 'react-router-dom';
import { authUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import Slide1Image from '../../assets/gifs/banner_2.gif';
import appIcon from '../../assets/images/cityscapelifestyle_logo.png';
import image from '../../assets/images/login_bg.png';
import ErrorAlert from '../../components/atoms/ErrorAlert';
import TextInput from '../../components/atoms/TextInput';
import useAuthToken from '../../hooks/useAuthToken';
import useError from '../../hooks/useError';
import { setAuthToken } from '../../reducers/AuthReducer';
import { showError } from '../../reducers/ErrorReducer';
import loginFormInitialValues from './formModel/loginFormInitialValues';
import loginFormModel from './formModel/loginFormModel';
import validationSchema from './formModel/validationSchema';

const useStyles = makeStyles((theme) => ({
	headerSection: {
		background: `url(${Slide1Image}) no-repeat`,
		backgroundSize: 'cover',
		padding: theme.spacing(20, 10),
		textAlign: 'center',
		position: 'relative',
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
}));

const LoginPage = () => {
	const { state: authToken, dispatch: authDispatcher } = useAuthToken();
	const { state: errorState, dispatch: errorDispatcher } = useError();

	const { ref, inView } = useInView({
		threshold: 0.25,
	});
	const classes = useStyles();
	const { error, loading, requestToServerWith } = useAxios();
	const navigateTo = useNavigate();

	const { formField, formId } = loginFormModel;

	const onLoginStart = () => {
		// alert('login start');
	};

	const responseGoogle = async ({ provider, data }) => {
		console.log(provider);

		console.log(data);
		const { accessToken } = data;
		const reqBody = {
			accessToken: provider === 'google' ? data.access_token : data.accessToken,
			authProvider: provider,
		};
		console.log(reqBody);
		try {
			const response = await requestToServerWith({ url: authUrls.loginSocial, method: methods.POST, data: reqBody });
			console.log(response);
			if (response.data.status) {
				const { token } = response.data.data;
				authDispatcher(setAuthToken(token));
				if (localStorage.getItem('accessToken')) {
					navigateTo('/');
				}
			} else {
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.log(e);
		}
	};

	const handleSubmitLogin = async (data, actions) => {
		try {
			const response = await requestToServerWith({ url: authUrls.login, method: methods.POST, data });
			console.log(response);
			if (response.data.status) {
				actions.resetForm();
				const { token } = response.data.data;
				authDispatcher(setAuthToken(token));
				if (localStorage.getItem('accessToken')) {
					navigateTo('/');
				}
			} else {
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.log(e);
		} finally {
			actions.setSubmitting(false);
		}
	};
	return (
		<Box sx={{ pb: 10, pt: 15 }}>
			<Box>
				{/* <section className={classes.headerSection}>
					<Typography variant="h3" fontWeight="bolder" className={[classes.slide__slogan, 'stroke-text'].join(' ')}>
						Welcome to Cityscape Lifestyle
					</Typography>
				</section> */}
			</Box>
			<Box>
				<section className={classes.regFormSection}>
					{/* <Box sx={{ textAlign: 'center', pt: 10 }} ref={ref}>
						<AnimatedHeader inView={inView} label="Sign in to continue your account" />
					</Box> */}

					<Grid
						justifyContent="center"
						container
						columnSpacing={2}
						sx={{
							padding: (theme) => theme.spacing(0, 2, 0, 2),
						}}
					>
						{/* ===form=== */}
						<Grid item xl={4} lg={4} md={4} sm={10} xs={12}>
							<Box
								sx={{
									border: (theme) => `1px solid ${theme.palette.primary.main}`,
									backgroundColor: '#121D20',
									backgroundImage: `url(${image})`,
								}}
							>
								<ErrorAlert />
								<Formik
									initialValues={loginFormInitialValues}
									validationSchema={validationSchema}
									onSubmit={handleSubmitLogin}
								>
									{({ isSubmitting }) => (
										<Form id={formId}>
											<Box sx={{ padding: (theme) => theme.spacing(5) }}>
												<fieldset style={{ border: 'none', padding: '0' }}>
													<Grid container spacing={0}>
														{/* <Grid item xs={12} container direction="row" justifyContent="center" alignItems="center">
															<Grid item>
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
															</Grid>
															<Grid item sx={{ pl: 2 }}>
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
															</Grid>
														</Grid> */}

														{/* <Grid item xs={12} sx={{ textAlign: 'center', pb: 2, pt: 2 }}>
															<Typography variant="h6">Or fill in the form below</Typography>
														</Grid> */}
														<Grid item xs={12} sx={{ textAlign: 'center', pb: 2, pt: 0 }}>
															<img src={appIcon} alt="sds" width={180} style={{ marginLeft: '28%' }} />
														</Grid>
														<Grid item xs={12} sx={{ textAlign: 'center', pb: 0, pt: 0 }}>
															<Typography variant="h5" fontWeight={400}>
																Sign in
															</Typography>
														</Grid>
														<Grid
															item
															xs={12}
															sx={{
																textAlign: 'center',
																pb: 2,
																pt: 0,
																color: (theme) => `${theme.palette.primary.main} !important`,
															}}
														>
															<Typography variant="body1">Use your Cityscape Lifestyle Account</Typography>
														</Grid>
														<Grid item md={12} sm={12} xs={12}>
															<TextInput
																label={formField.userName.label}
																name={formField.userName.name}
																sx={{ mb: 2 }}
															/>
														</Grid>
														<Grid item md={12} sm={12} xs={12}>
															<TextInput
																type="password"
																label={formField.password.label}
																name={formField.password.name}
															/>
														</Grid>
													</Grid>
												</fieldset>
											</Box>
											<Box sx={{ pt: 1, pb: 3, pl: 6 }}>
												<Typography variant="subtitle2">
													Forgot your user id or password?
													<Link to="/registration" style={{ color: '#C4AC86' }}>
														{' '}
														Reset Password
													</Link>
												</Typography>
											</Box>

											<Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
												<Box className={classes.button__container}>
													<Button
														disabled={isSubmitting}
														type="submit"
														variant="contained"
														color="primary"
														endIcon={isSubmitting && <CircularProgress size={24} className={classes.buttonProgress} />}
														className={classes.button}
													>
														Log in
													</Button>
												</Box>
											</Box>
										</Form>
									)}
								</Formik>
								<Box
									sx={{
										display: 'flex',
										justifyContent: 'center',
										alignItems: 'center',
										flexDirection: 'column',
									}}
								>
									<Box sx={{ pb: 2 }}>
										<Typography variant="subtitle2">
											Not Registered Yet?{' '}
											<Link to="/registration" style={{ color: '#C4AC86' }}>
												Create an Account
											</Link>{' '}
										</Typography>
									</Box>
								</Box>
							</Box>
						</Grid>
					</Grid>
				</section>
			</Box>
		</Box>
	);
};

export default LoginPage;
