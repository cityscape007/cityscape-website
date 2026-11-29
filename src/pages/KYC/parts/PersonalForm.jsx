/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-unused-vars */
/* eslint-disable prettier/prettier */


import { Box, CircularProgress, Grid, Typography } from '@mui/material';
import { Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { customerUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import ErrorAlert from '../../../components/atoms/ErrorAlert';
import SelectInput from '../../../components/atoms/SelectInput';
import TextInput from '../../../components/atoms/TextInput';
import DateInputField from '../../../components/molecules/DateInputField';
import { withSnackbar } from '../../../hoc/SnackbarHOC';
import useAuthToken from '../../../hooks/useAuthToken';
import useError from '../../../hooks/useError';
import { showError } from '../../../reducers/ErrorReducer';
import loginFormModel from '../../Profile/formModel/profileFormModel';
import validationSchema from '../../Profile/formModel/validationSchema';

const residentStatusList = [
	{
		id: 1,
		label: 'Resident',
		value: 'Resident',
	},
	{ id: 2, label: 'Non-Resident', value: 'Non-Resident' },
];

const memberOfOtherClubList = [
	{
		id: 1,
		label: 'Gulshan Club',
		value: 'Gulshan Club',
	},
	{ id: 2, label: 'Banani Club', value: 'Banani Club' },
	{ id: 3, label: 'Dhaka Club', value: 'Dhaka Club' },
	{ id: 4, label: 'Dhaka Boat Club', value: 'Dhaka Boat Club' },
	{ id: 5, label: 'Others', value: 'Others' },
];

const memberInterest = [
	{
		id: 1,
		label: 'Art & Events',
		value: 'Art & Events',
	},
	{ id: 2, label: 'Cigars', value: 'Cigars' },
	{ id: 3, label: 'Food & Drinks', value: 'Food & Drinks' },
	{ id: 4, label: 'Cultural', value: 'Cultural' },
	{ id: 5, label: 'Family', value: 'Family' },
	{ id: 6, label: 'Entertainment', value: 'Entertainment' },
	{ id: 7, label: 'Fashion', value: 'Fashion' },
	{ id: 8, label: 'Game', value: 'Game' },
	{ id: 9, label: 'Food', value: 'Food' },
	{ id: 10, label: 'Literature', value: 'Literature' },
	{ id: 11, label: 'Seminar & Conference', value: 'Seminar & Conference' },
	{ id: 12, label: 'Sports', value: 'Sports' },
	{ id: 13, label: 'Technology', value: 'Technology' },
	{ id: 14, label: 'Theatre / Comedy', value: 'Theatre / Comedy' },
	{ id: 15, label: 'Travel', value: 'Travel' },
	{ id: 16, label: 'Gym & Yoga', value: 'Gym & Yoga' },
	{ id: 17, label: 'Fitness & Wellness', value: 'Fitness & Wellness' },
];

const educationStatusList = [
	{
		id: 1,
		label: 'Undergraduate',
		value: 'Undergraduate',
	},
	{
		id: 2,
		label: 'Graduate',
		value: 'Graduate',
	},
	{
		id: 3,
		label: 'Postgraduate',
		value: 'Postgraduate',
	},
	{
		id: 4,
		label: 'Doctoral',
		value: 'Doctoral',
	},
	{
		id: 5,
		label: 'Professional',
		value: 'Professional',
	},
];




const PersonalForm = ({ showSnackbarMessage }) => {
	const { formId, formField } = loginFormModel;
	const { error,isLoading, requestError, requestToServerWith } = useAxios();
	const { state: authToken, dispatch: authDispatcher } = useAuthToken();
	const { state: errorState, dispatch: errorDispatcher } = useError();
	const [customerProfileInfo, setCustomerProfileInfo] = useState({});

	const [value, setValue] = useState(0);
	const [valueProfile, setValueProfile] = useState(0);

	const[customerGenderList, setCustomerGenderList] = useState([]);
	const[customerBloodList, setCustomerBloodList] = useState([]);
	const[customerMarritalStatusList, setCustomerMarritalStatusList] = useState([]);
	const[customerCountryList, setCustomerCountryList] = useState([]);
	const [profileProgressbar, setProfileProgressbar] = useState(0);

	

	useEffect(() => {

		// Country list fetch Api consume

		const fetchData = async () => {
			try{
				const response = await requestToServerWith({
					url:customerUrls.countryList,
					method:methods.GET,
				});
				if (response.data.status){
					setCustomerCountryList(response.data.data);
					console.log(response.data.data);
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}

			// Marrital status list fetch Api consume


			try{
				const response = await requestToServerWith({
					url:customerUrls.marritalStatusList,
					method:methods.GET,
				});
				if (response.data.status){
					setCustomerMarritalStatusList(response.data.data);
					console.log(response.data.data);
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}

			// Blood Group list fetch Api counsume


			try{
				const response = await requestToServerWith({
					url:customerUrls.bloodGroupList,
					method:methods.GET,
				});
				if (response.data.status){
					setCustomerBloodList(response.data.data);
					console.log(response.data.data);
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}

			// Gender list fetch Api consume


			try{
				const response = await requestToServerWith({
					url:customerUrls.genderList,
					method: methods.GET,
				});
				if (response.data.status){
					setCustomerGenderList(response.data.data);
					console.log(response.data.data);
				}else{
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}

			// Profile Detail fetch Api consume



			try {
				const response = await requestToServerWith({
					url: customerUrls.profileDetail,
					method: methods.GET,
				});
				if (response.data.status) {

				setCustomerProfileInfo(response.data.data.personalInfo);
			 	
				console.log(response.data.data.personalInfo);
				console.log(response.data.data);
				if(response?.data?.data?.identityDocument?.photoUrl){
					localStorage.setItem('userImg',response?.data?.data?.identityDocument?.photoUrl);
				}
				}
				else{
					errorDispatcher(showError(response.data.message));

				}
			} catch (e) {

				console.log(e);
			}
		};
		fetchData();
	}, [requestToServerWith, errorDispatcher]);
	console.log(customerProfileInfo);
	console.log(customerGenderList);
	console.log(customerBloodList);
	console.log(customerMarritalStatusList);
	console.log(customerCountryList);



	const handleSubmitUpdateProfile = async (values, actions) => {
		try {
			console.log(values);
			const reqBody = {
				name: [values.firstName, values.lastName].join(' '),
				mobileNumber: values.mobileNumber,
				email: values.email,
				password: values.password,
				gender: values.gender,
				address: values.address,
				occupation: values.occupation,
				dateOfBirth: values.dateOfBirth,
				placeOfBirth: values.placeOfBirth,
				bloodGroup: values.bloodGroup,
				marritalStatus: values.marritalStatus,
				country: values.country
			};
			console.log(values);
			console.log('reqBody', reqBody);
			const response = await requestToServerWith({
				url: customerUrls.personalInfoUpdate,
				method: methods.POST,
				data: reqBody,
			});
			console.log(response);
            if (response.data.status) {
				actions.resetForm();
				showSnackbarMessage('Congratulations!! Your Personal Information has been updated successfully.');
				console.log("showSnackbarMessage");
			} else {
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.log(e);
		} finally {
			actions.setSubmitting(false);
		}
	};
	
		
	  

	const {
		firstName,
		lastName,
		dateOfBirth,
		marritalStatus,
		country,
		ResidentStatus,
		EducationStatus,
		OtherClub,
		Interests,
		bloodGroup,
		gender,
		mobileNumber,
		occupation,
		placeOfBirth,
		address,
		email
	} = formField;

	console.log(formField);

	return (
		<Box sx={{ padding: (theme) => theme.spacing(5) }}>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
				<Box mb={4}>
					<Typography variant="h4" fontWeight="bold">
						Give your personal information
					</Typography>
					<Typography sx={{ color: '#B2B7BA' }}>Given your information & go to next step</Typography>
				</Box>
				{/* <Typography sx={{ color: 'primary.main' }}>Step {step + 1} / 5</Typography> */}
			</Box>
			
		
		<Box>
			{! isLoading && customerProfileInfo.name  ? (
				<Box>
			<ErrorAlert />
			<Formik
				initialValues={customerProfileInfo}
				validationSchema={validationSchema}
				onSubmit={handleSubmitUpdateProfile}
			>
				{({ isSubmitting }) => (
					<Form id={formId}>
						<Grid container spacing={2}>
							<Grid item md={6} sm={6} xs={12}>
								<TextInput required label={firstName.label} name={firstName.name} />
							</Grid>
							<Grid item md={6} sm={6} xs={12}>
								<TextInput required label={lastName.label} name={lastName.name} />
							</Grid>
							<Grid item md={12} sm={12} xs={12}>
						<TextInput disabled required label={email.label} name={email.name} />
					</Grid>

							<Grid item md={12} sm={12} xs={12} autoComplete="off">
								<TextInput required label={address.label} name={address.name} sx={{ my: 2 }} />
							</Grid>
							<Grid item md={6} sm={6} xs={12} autoComplete="off">
								<TextInput disabled required label={mobileNumber.label} name={mobileNumber.name} sx={{ my: 2 }} />
							</Grid>
							<Grid item md={6} sm={6} xs={12}>
								<TextInput label={occupation.label} name={occupation.name} sx={{ my: 2 }} />
							</Grid>
							<Grid item md={6} sm={6} xs={12} autoComplete="off">
								<TextInput required label={placeOfBirth.label} name={placeOfBirth.name} sx={{ my: 2 }} />
							</Grid>
							<Grid item md={6} sm={6} xs={12} autoComplete="off">
								<SelectInput required options={customerGenderList.map((o) => ({ value: o,label:o, ...o }))} name={gender.name} label={gender.label} sx={{ my: 2 }} />
							</Grid>
							
							<Grid item md={6} sm={6} xs={12} autoComplete="off">
								<SelectInput required options={customerBloodList.map((o) => ({ value: o, label:o, ...o }))} name={bloodGroup.name} label={bloodGroup.label} sx={{ my: 2 }} />
							</Grid>
							<Grid item md={6} sm={6} xs={12} autoComplete="off">
								<SelectInput
									options={customerMarritalStatusList.map ((o) => ({ value: o, label:o, ...o }))}
									name={marritalStatus.name}
									label={marritalStatus.label}
									sx={{ my: 2 }}
								/>
							</Grid>
							<Grid item md={6} sm={6} xs={12} autoComplete="off">
								<SelectInput
									sx={{ my: 2 }}
									options={customerCountryList.map((o) => ({ value: o, label:o, ...o }))}
									name={country.name}
									label={country.label}
								/>
							</Grid>
							
							<Grid item md={6} sm={6} xs={12}>
							<DateInputField
									sx={{ my: 2 }}
									type="date"
									label={dateOfBirth.label}
									name={dateOfBirth.name}
									fullWidth
									isRequired
									boxStyles={{ py: 2 }}
									required
								/>
							</Grid>
							<Grid item md={6} sm={6} xs={12} autoComplete="off">
						<SelectInput
							options={residentStatusList.map((o) => ({
								value: o.label,
								...o,
							}))}
							name="ResidentStatus"
							label="ResidentStatus"
							sx={{ my: 2 }}
						/>
					</Grid>
					<Grid item md={6} sm={6} xs={12} autoComplete="off">
						<SelectInput
							options={educationStatusList.map((o) => ({
								value: o.label,
								...o,
							}))}
							name="EducationStatus"
							label="EducationStatus"
							sx={{ my: 2 }}
						/>
					</Grid>
					<Grid item md={6} sm={12} xs={12} autoComplete="off">
						<SelectInput
							options={memberOfOtherClubList.map((o) => ({
								value: o.label,
								...o,
							}))}
							name="OtherClub"
							label="OtherClub"
							sx={{ my: 2 }}
						/>
					</Grid>
					<Grid item md={6} sm={12} xs={12} autoComplete="off">
						<SelectInput
							options={memberInterest.map((o) => ({ value: o.label, ...o }))}
							name="Interests"
							label="Interests"
							sx={{ my: 2 }}
						/>
					</Grid>

							<Box sx={{ my: 4 }} />
						</Grid>
					</Form>
				)}
			</Formik>
			</Box>
			) : (
				<CircularProgress />
			)}
		</Box>
		</Box>
	);
};

export default withSnackbar(PersonalForm);
