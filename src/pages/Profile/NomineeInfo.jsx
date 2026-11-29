/* eslint-disable no-unused-vars */

import { Box, Button, CircularProgress, Grid, Typography } from '@mui/material';
import { Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { customerUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import ErrorAlert from '../../components/atoms/ErrorAlert';
import FileInput from '../../components/atoms/FileInput';
import SelectInput from '../../components/atoms/SelectInput';
import TextInput from '../../components/atoms/TextInput';
import { withSnackbar } from '../../hoc/SnackbarHOC';
import useAuthToken from '../../hooks/useAuthToken';
import useError from '../../hooks/useError';
import { showError } from '../../reducers/ErrorReducer';
import loginFormModel from './formModel/profileFormModel';
import validationSchema from './formModel/validationSchema';

const NomineeInfo = ({ showSnackbarMessage }) => {
	const { formId, formField } = loginFormModel;
	const { error, isLoading, requestError, requestToServerWith } = useAxios();
	const { state: authToken, dispatch: authDispatcher } = useAuthToken();
	const { state: errorState, dispatch: errorDispatcher } = useError();
	const [customerProfileInfo, setCustomerProfile] = useState({});
	const [webLoading, setWebLoading] = useState(false);
	const [customerBloodList, setCustomerBloodList] = useState([]);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await requestToServerWith({
					url: customerUrls.bloodGroupList,
					method: methods.GET,
				});
				if (response.data.status) {
					setCustomerBloodList(response.data.data);
					console.log(response.data.data);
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
				console.log(response.data.data.nominee);

				if (response.data.status) {
					console.log(response.data.data.nominee);
					const fullProfile = {};
					if (response.data.data.nominee.length > 0) {
						const nominee = response.data.data.nominee[0];
						console.log(nominee);
						fullProfile.nomineeName = nominee.name;
						fullProfile.nomineeMobileNumber = nominee.mobileNumber;
						fullProfile.nomineeEmail = nominee.email;
						fullProfile.nomineeAddress = nominee.address;
						fullProfile.nomineeRelationWithCustomer = nominee.relationWithCustomer;
						fullProfile.photoUrl = nominee.photoUrl;
						fullProfile.identityImageUrl = nominee.identityImageUrl;
						fullProfile.nomineeBloodGroup = nominee.bloodGroup;

						setCustomerProfile(fullProfile);
					}
					setWebLoading(true);
					// setWebLoading(true);
					console.log(fullProfile);
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}
		};
		fetchData();
	}, [requestToServerWith, errorDispatcher]);
	console.log(customerBloodList);
	console.log(customerProfileInfo.nomineeName);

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
				nominees: nomineesList,
			};
			console.log('reqBody', reqBody);
			const response = await requestToServerWith({
				url: customerUrls.nomineeInfoUpdate,
				method: methods.POST,
				data: reqBody,
			});
			console.log(response);

			if (response.data.status) {
				actions.resetForm();
				showSnackbarMessage('Congratulations!! Your Nominee Information has been updated successfully.');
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
		nomineeName,
		nomineeMobileNumber,
		nomineeEmail,
		nomineeAddress,
		nomineeBloodGroup,
		nomineeRelationWithCustomer,
		nomineePhotoUrl,
		nomineeIdentityImageUrl,
	} = formField;

	return (
		<Box>
			{webLoading ? (
				<Box>
					<ErrorAlert />
					<Formik
						initialValues={customerProfileInfo}
						validationSchema={validationSchema}
						onSubmit={handleSubmitUpdateProfile}
					>
						{({ isSubmitting }) => (
							<Form id={formId}>
								<Grid container spacing={2} sx={{ py: 2 }}>
									<Grid item md={4} sm={6} xs={12}>
										<TextInput required label={nomineeName.label} name={nomineeName.name} sx={{ my: 2 }} />
									</Grid>
									<Grid item md={4} sm={6} xs={12}>
										<TextInput
											required
											label={nomineeMobileNumber.label}
											name={nomineeMobileNumber.name}
											sx={{ my: 2 }}
										/>
									</Grid>
									<Grid item md={4} sm={6} xs={12}>
										<TextInput required label={nomineeEmail.label} name={nomineeEmail.name} sx={{ my: 2 }} />
									</Grid>
									<Grid item md={12} sm={12} xs={12} autoComplete="off">
										<TextInput label={nomineeAddress.label} name={nomineeAddress.name} sx={{ my: 2 }} />
									</Grid>
									<Grid item md={6} sm={6} xs={12} autoComplete="off">
										<SelectInput
											required
											options={customerBloodList.map((o) => ({ value: o, label: o, ...o }))}
											name={nomineeBloodGroup.name}
											label={nomineeBloodGroup.label}
											sx={{ my: 2 }}
										/>
									</Grid>
									<Grid item md={6} sm={6} xs={12} autoComplete="off">
										<TextInput
											required
											label={nomineeRelationWithCustomer.label}
											name={nomineeRelationWithCustomer.name}
											sx={{ my: 2 }}
										/>
									</Grid>
									<Grid container item md={4} sm={4} xs={12} autoComplete="off">
										{customerProfileInfo.photoUrl ? (
											<Grid
												container
												sx={{
													pt: 3,
													display: 'flex',
													flexDirection: 'column',
													alignItems: 'center',
												}}
												item
												xs={12}
												md={6}
											>
												<Grid item>
													<Typography
														sx={{
															marginBottom: '10px',
															textTransform: 'uppercase',
															opacity: 'inherit',
															// marginLeft: '57px',
															fontSize: '0.775rem',
															marginInlineEnd: '-120px',
															letterSpacing: 2,
														}}
													>
														Nominee Photo
													</Typography>
												</Grid>
												<Grid item sx={{ pl: 3 }}>
													<img
														src={customerProfileInfo.photoUrl}
														alt="identityImage"
														width="175%"
														style={{
															marginLeft: '0rem',
															marginBottom: '35px',
															borderImage: 'revert-layer',
														}}
													/>
												</Grid>
											</Grid>
										) : (
											<FileInput required label={nomineePhotoUrl.label} name={nomineePhotoUrl.name} sx={{ mb: 2 }} />
										)}
									</Grid>
									<Grid container item md={4} sm={4} xs={12} autoComplete="off">
										{customerProfileInfo.identityImageUrl ? (
											<Grid
												container
												sx={{
													pt: 3,
													display: 'flex',
													flexDirection: 'column',
													alignItems: 'center',
												}}
												item
												xs={12}
												md={6}
											>
												<Grid item>
													<Typography
														sx={{
															marginBottom: '10px',
															textTransform: 'uppercase',
															// marginLeft: '38px',
															marginInlineEnd: '-120px',
															opacity: 'inherit',
															fontSize: '0.775rem',
															letterSpacing: 2,
														}}
													>
														Nominee Identity
													</Typography>
												</Grid>
												<Grid item sx={{ pl: 3 }}>
													<img
														src={customerProfileInfo.identityImageUrl}
														alt="identityImage"
														width="175%"
														style={{
															marginLeft: '0rem',
															marginBottom: '35px',
															borderImage: 'revert-layer',
														}}
													/>
												</Grid>
											</Grid>
										) : (
											<FileInput
												required
												label={nomineeIdentityImageUrl.label}
												name={nomineeIdentityImageUrl.name}
												sx={{ mb: 2 }}
											/>
										)}
									</Grid>
								</Grid>

								{/* {!nomineeName.name &&
								!nomineeMobileNumber.name &&
								!nomineeEmail.name &&
								!nomineeAddress.name &&
								!nomineeBloodGroup.name &&
								!nomineeRelationWithCustomer.name &&
								!customerProfileInfo.photoUrl &&
								!customerProfileInfo.identityImageUrl ? ( */}
								<Grid item md={6} sm={6} xs={12} marginLeft="10px" autoComplete="off">
									<Button type="submit" variant="contained">
										Update
									</Button>
								</Grid>
								{/* ) : (
									<Box />
								)} */}
							</Form>
						)}
					</Formik>
				</Box>
			) : (
				<CircularProgress />
			)}
		</Box>
	);
};

export default withSnackbar(NomineeInfo);
