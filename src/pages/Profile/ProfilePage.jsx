/* eslint-disable no-unused-vars */
import DocumentScannerIcon from '@mui/icons-material/DocumentScanner';
import PersonIcon from '@mui/icons-material/Person';
import WcIcon from '@mui/icons-material/Wc';
import WorkHistoryIcon from '@mui/icons-material/WorkHistory';
import {
	Box,
	Card,
	CardContent,
	Divider,
	Grid,
	LinearProgress,
	Tab,
	Tabs,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { Formik } from 'formik';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { customerUrls, membershipUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import Slide1Image from '../../assets/gifs/banner_2.gif';
import ErrorAlert from '../../components/atoms/ErrorAlert';
import { withSnackbar } from '../../hoc/SnackbarHOC';
import useAuthToken from '../../hooks/useAuthToken';
import useError from '../../hooks/useError';
import { showError } from '../../reducers/ErrorReducer';
import loginFormModel from './formModel/profileFormModel';
import validationSchema from './formModel/validationSchema';
import NomineeInfo from './NomineeInfo';
import PersonalDoc from './PersonalDoc';
import PersonalInfo from './PersonalInfo';
import ProfessionalInfo from './ProfessionalInfo';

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
const Thumb = (props) => {
	const state = {
		loading: false,
		thumb: undefined,
	};

	const { file } = props;
	const { loading, thumb } = state;

	if (!file) {
		return null;
	}

	if (loading) {
		return <p>loading...</p>;
	}

	return <img src={thumb} alt={file.name} className="img-thumbnail mt-2" height={200} width={200} />;
};
const TabPanel = (props) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role="tabpanel"
			hidden={value !== index}
			id={`vertical-tabpanel-${index}`}
			aria-labelledby={`vertical-tab-${index}`}
			style={{ width: '100%' }}
			// eslint-disable-next-line react/jsx-props-no-spreading
			{...other}
		>
			{value === index && (
				<Box sx={{ p: 3 }}>
					<Typography>{children}</Typography>
				</Box>
			)}
		</div>
	);
};

TabPanel.propTypes = {
	// eslint-disable-next-line react/require-default-props
	children: PropTypes.node,
	index: PropTypes.number.isRequired,
	value: PropTypes.number.isRequired,
};

function a11yProps(index) {
	return {
		id: `vertical-tab-${index}`,
		'aria-controls': `vertical-tabpanel-${index}`,
	};
}

const ProfilePage = ({ showSnackbarMessage }) => {
	const { state: authToken, dispatch: authDispatcher } = useAuthToken();
	const { state: errorState, dispatch: errorDispatcher } = useError();

	const [value, setValue] = useState(1);
	const [valueProfile, setValueProfile] = useState(0);
	const [referral, setReferral] = useState({});
	const [profileProgressbar, setProfileProgressbar] = useState(0);

	const handleChange = (event, newValue) => {
		setValue(newValue);
	};
	const handleChangeProfile = (event, newValue) => {
		setValueProfile(newValue);
	};

	const handleChangeIndex = (index) => {
		setValue(index);
	};

	const { ref, inView } = useInView({
		threshold: 0.25,
	});
	const classes = useStyles();
	const { error, loading, requestToServerWith } = useAxios();
	const navigateTo = useNavigate();
	const [customerProfile, setCustomerProfile] = useState({});

	const { formField, formId } = loginFormModel;

	const handleSubmitUpdateProfile = async (values, actions) => {
		try {
			console.log(values);
			const nomineesList = [];

			const nominee = {
				name: values.nomineeName,
				address: values.nomineeAddress,
				mobileNumber: values.nomineeMobileNumber,
				email: values.nomineeEmail,
				bloodGroup: values.nomineeBloodGroup,
				relationWithCustomer: values.nomineeRelationWithCustomer,
				photo: values.nomineePhotoUrl,
				identityImage: values.nomineeIdentityImageUrl,
			};
			nomineesList.push(nominee);
			const reqBody = {
				name: [values.firstName, values.lastName].join(' '),
				mobileNumber: values.mobileNumber,
				email: values.email,
				password: values.password,
				photo: values.photo,
				identityImage: values.identityImage,
				selfieWithIDPhoto: values.selfieWithIDPhoto,
				occupation: values.occupation,
				designation: values.designation,
				companyName: values.company,
				gender: values.gender,
				address: values.address,
				dateOfBirth: values.dateOfBirth,
				placeOfBirth: values.placeOfBirth,
				bloodGroup: values.bloodGroup,
				marritalStatus: values.marritalStatus,
				companyAddress: values.companyAddress,
				companyContactNumber: values.companyContactNumber,
				companyEmail: values.companyEmail,
				country: values.country,
				nominees: nomineesList,
			};
			console.log('reqBody', reqBody);
			const response = await requestToServerWith({
				url: customerUrls.profileUpdate,
				method: methods.POST,
				data: reqBody,
			});
			console.log(response);
			if (response.data.status) {
				actions.resetForm();
				showSnackbarMessage('Congratulations!! Your Profile has been updated successfully.');
			} else {
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.log(e);
		} finally {
			actions.setSubmitting(false);
		}
	};

	// Profile completion update progress bar

	const [ProfileCompilationStatus, setCustomerProfileCompilationStatusCheck] = useState(0);

	const [data, setData] = useState({
		personalInformationStatus: null,
		personalDocumentStatus: null,
		nomineeInformationStatus: null,
		workInformationStatus: null,
	});

	useEffect(() => {
		const fetchData = async () => {
			// Profile Detail fetch Api consume
			try {
				const response = await requestToServerWith({
					url: membershipUrls.referralinfo,
					method: methods.GET,
				});
				console.log(response.data.data);
				if (response.data.status) {
					setReferral(response.data.data);
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}

			try {
				const response = await requestToServerWith({
					url: customerUrls.profileDetail,
					method: methods.GET,
				});
				if (response.data.status) {
					console.log(response.data.data.personalInfo);
					console.log(response.data.data);
					let progressbar = 0;
					if (response.data.data.workInformationStatus != null) {
						progressbar = +25;
					}

					console.log(progressbar);
					if (response.data.data.personalInformationStatus != null) {
						progressbar += 25;
					}
					console.log(progressbar);

					if (response.data.data.nomineeInformationStatus != null) {
						progressbar += 25;
					}
					console.log(progressbar);

					if (response.data.data.personalDocumentStatus != null) {
						progressbar += 25;
					}
					setProfileProgressbar(progressbar);
					console.log(progressbar);
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}
		};
		fetchData();
	}, [requestToServerWith, errorDispatcher]);
	console.log(referral?.ReferralList);
	return (
		<Box sx={{ pb: 10 }}>
			<Card>
				<CardContent>
					<Grid container columnGap={2} rowGap={2}>
						<Grid item xl={3} lg={3} md={3} sm={10} xs={12}>
							<Typography
								sx={{
									marginBottom: '10px',
									textTransform: 'uppercase',
									letterSpacing: 2,
									fontSize: '0.775rem',
									opacity: 'inherit',
								}}
								// variant="body1"
							>
								Profile Completion
							</Typography>
							<Typography
								sx={{
									fontSize: '0.875rem',
									opacity: 'inherit',
								}}
								// variant="body1"
							/>
							{`${Math.round(profileProgressbar)}%`}

							<LinearProgress variant="determinate" value={profileProgressbar} />
						</Grid>
					</Grid>
					<br />
					<Grid container columnGap={2} rowGap={2}>
						<Grid item xl={2} lg={2} md={2} sm={2} xs={12}>
							<Typography
								sx={{
									marginBottom: '10px',
									textTransform: 'uppercase',
									marginInlineEnd: '-220px',
									letterSpacing: 2,
									fontSize: '0.775rem',
									opacity: 'inherit',
								}}
							>
								Referral Code: {referral?.referralCode}
							</Typography>
						</Grid>
					</Grid>
				</CardContent>
			</Card>

			<Box />

			<Divider />

			<TabPanel value={value} index={1}>
				<Box>
					<Box>
						<Tabs value={valueProfile} onChange={handleChangeProfile} aria-label="Vertical tabs example">
							<Tab icon={<PersonIcon />} label="PERSONAL INFORMATION" />
							<Tab icon={<WorkHistoryIcon />} label=" PROFESSIONAL INFORMATION" />
							<Tab icon={<DocumentScannerIcon />} label=" PERSONAL DOCUMENT" />
							<Tab icon={<WcIcon />} label="NOMINEE INFORMATION" />
						</Tabs>
						<br />
					</Box>
					<TabPanel value={valueProfile} index={0}>
						<PersonalInfo />
					</TabPanel>

					<TabPanel value={valueProfile} index={1}>
						<ProfessionalInfo />
					</TabPanel>

					<TabPanel value={valueProfile} index={2}>
						<PersonalDoc />
					</TabPanel>

					<TabPanel value={valueProfile} index={3}>
						<NomineeInfo />
					</TabPanel>

					<Grid justifyContent="center" container columnSpacing={2}>
						{/* ===form=== */}
						<Grid item xl={12} lg={12} md={12} sm={10} xs={12}>
							<Box>
								<ErrorAlert />
								<Formik
									initialValues={customerProfile}
									validationSchema={validationSchema}
									onSubmit={handleSubmitUpdateProfile}
								>
									{/* {({ isSubmitting }) => (
										<Form id={formId}> */}
									{/* <Typography
												// variant="h6"
												sx={{
													textTransform: 'uppercase',
													fontVariant: 'inherit',
													letterSpacing: '2px',
													fontWeight: '350',
												}}
											>
												PERSONAL INFORMATION{' '}
											</Typography>
											<br />
											<Grid container spacing={2}>
												<Grid item md={6} sm={6} xs={12}>
													<TextInput required label={firstName.label} name={firstName.name} />
												</Grid>
												<Grid item md={6} sm={6} xs={12}>
													<TextInput required label={lastName.label} name={lastName.name} />
												</Grid>

												<Grid item md={12} sm={12} xs={12} autoComplete="off">
													<TextInput required label={address.label} name={address.name} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<TextInput required label={mobileNumber.label} name={mobileNumber.name} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<TextInput required label={placeOfBirth.label} name={placeOfBirth.name} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<SelectInput options={genderList} name={gender.name} label={gender.label} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<SelectInput
														options={bloodGroupList}
														name={bloodGroup.name}
														label={bloodGroup.label}
														sx={{ my: 2 }}
													/>
												</Grid>
												<Grid item md={4} sm={4} xs={12} autoComplete="off">
													<SelectInput
														options={marritalStatusList}
														name={marritalStatus.name}
														label={marritalStatus.label}
														sx={{ my: 2 }}
													/>
												</Grid>
												<Grid item md={4} sm={4} xs={12} autoComplete="off">
													<SelectInput
														sx={{ my: 2 }}
														options={nationalities.map((o) => ({ value: o.label, ...o }))}
														name={country.name}
														label={country.label}
													/>
												</Grid>

												<Grid item md={4} sm={4} xs={12}>
													<DateInputField
														sx={{ my: 2 }}
														type="date"
														label={dateOfBirth.label}
														name={dateOfBirth.name}
														fullWidth
														isRequired
														boxStyles={{ py: 2 }}
													/>
												</Grid>
											</Grid> */}

									{/* <br /> */}

									{/* <Typography
												// variant="h6"
												sx={{
													marginTop: '10px',
													textTransform: 'uppercase',
													fontVariant: 'inherit',
													letterSpacing: '2px',
													fontWeight: '350',
												}}
											>
												Professional INFORMATION{' '}
											</Typography>

											<Grid container spacing={2}>
												<Grid item md={4} sm={6} xs={12}>
													<TextInput label={company.label} name={company.name} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={4} sm={6} xs={12}>
													<TextInput label={occupation.label} name={occupation.name} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={4} sm={6} xs={12}>
													<TextInput label={designation.label} name={designation.name} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={12} sm={12} xs={12} autoComplete="off">
													<TextInput label={companyAddress.label} name={companyAddress.name} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<TextInput
														label={companyContactNumber.label}
														name={companyContactNumber.name}
														sx={{ my: 2 }}
													/>
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<TextInput label={companyEmail.label} name={companyEmail.name} sx={{ my: 2 }} />
												</Grid>
											</Grid> */}
									{/* <br /> */}

									{/* <Typography
												// variant="h6"
												sx={{
													textTransform: 'uppercase',
													fontVariant: 'inherit',
													letterSpacing: '2px',
													fontWeight: '350',
												}}
											>
												PERSONAL DOCUMENT
											</Typography>

											<Grid container spacing={2} sx={{ pt: 4 }}>
												<Grid item md={12} sm={12} xs={12} autoComplete="off">
													<FileInput label={photo.label} name={photo.name} sx={{ mb: 2 }} />
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<FileInput label={identityImage.label} name={identityImage.name} sx={{ mb: 2 }} />
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<FileInput label={selfieWithIDPhoto.label} name={selfieWithIDPhoto.name} sx={{ mb: 2 }} />
												</Grid>
											</Grid> */}
									{/* <Typography
												// variant="h6"
												sx={{
													marginTop: '100px',
													textTransform: 'uppercase',
													fontVariant: 'inherit',
													letterSpacing: '2px',
													fontWeight: '350',
												}}
											>
												NOMINEE INFORMATION
											</Typography>

											<Grid container spacing={2} sx={{ py: 2 }}>
												<Grid item md={4} sm={6} xs={12}>
													<TextInput label={nomineeName.label} name={nomineeName.name} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={4} sm={6} xs={12}>
													<TextInput label={nomineeMobileNumber.label} name={nomineeMobileNumber.name} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={4} sm={6} xs={12}>
													<TextInput label={nomineeEmail.label} name={nomineeEmail.name} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={12} sm={12} xs={12} autoComplete="off">
													<TextInput label={nomineeAddress.label} name={nomineeAddress.name} sx={{ my: 2 }} />
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<SelectInput
														options={bloodGroupList}
														name={nomineeBloodGroup.name}
														label={nomineeBloodGroup.label}
														sx={{ my: 2 }}
													/>
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<TextInput
														label={nomineeRelationWithCustomer.label}
														name={nomineeRelationWithCustomer.name}
														sx={{ my: 2 }}
													/>
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<FileInput label={nomineePhotoUrl.label} name={nomineePhotoUrl.name} sx={{ mb: 2 }} />
												</Grid>
												<Grid item md={6} sm={6} xs={12} autoComplete="off">
													<FileInput
														label={nomineeIdentityImageUrl.label}
														name={nomineeIdentityImageUrl.name}
														sx={{ mb: 2 }}
													/>
												</Grid>
											</Grid> */}
									{/* <Grid item md={6} sm={6} xs={12} marginLeft="10px" autoComplete="off">
										<Button type="submit" variant="contained">
											Update
										</Button>
									</Grid> */}

									{/* <Box sx={{ my: 4 }} /> */}
									{/* </Form> */}
									{/* )} */}
								</Formik>
							</Box>
						</Grid>
					</Grid>
				</Box>
			</TabPanel>
			{/* <TabPanel value={value} index={2}>
				<ReferralPage />
			 <Typography variant="h3">Coming Soon</Typography>}
			</TabPanel>
			<TabPanel value={value} index={3}>
				<Typography variant="h3">Coming Soon</Typography>
			</TabPanel> */}
		</Box>
	);
};

export default withSnackbar(ProfilePage);
