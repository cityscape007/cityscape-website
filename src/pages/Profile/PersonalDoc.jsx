/* eslint-disable no-unused-vars */

import { Box, Button, CircularProgress, Grid, Typography } from '@mui/material';
import { Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { customerUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import ErrorAlert from '../../components/atoms/ErrorAlert';
import FileInput from '../../components/atoms/FileInput';
import { withSnackbar } from '../../hoc/SnackbarHOC';
import useAuthToken from '../../hooks/useAuthToken';
import useError from '../../hooks/useError';
import { showError } from '../../reducers/ErrorReducer';
import loginFormModel from './formModel/profileFormModel';
import validationSchema from './formModel/validationSchema';

const PersonalDoc = ({ showSnackbarMessage }) => {
	const { formId, formField } = loginFormModel;
	const { error, isLoading, requestError, requestToServerWith } = useAxios();
	const { state: authToken, dispatch: authDispatcher } = useAuthToken();
	const { state: errorState, dispatch: errorDispatcher } = useError();
	const [customerProfileInfo, setCustomerProfile] = useState({});
	const [webLoading, setWebLoading] = useState(false);
	const [showUpdateButton, setUpdateButton] = useState(true);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await requestToServerWith({
					url: customerUrls.profileDetail,
					method: methods.GET,
				});
				console.log(response.data.data.identityDocument);
				setCustomerProfile(response.data.data.identityDocument);
				setWebLoading(true);
			} catch (e) {
				console.log(e);
			}
		};
		fetchData();
	}, [requestToServerWith]);

	console.log(customerProfileInfo);

	const handleSubmitUpdateProfile = async (values, actions) => {
		try {
			console.log(values);
			const reqBody = {
				photo: values.photo,
				identityImage: values.identityImage,
				selfieWithIDPhoto: values.selfieWithIDPhoto,
			};
			console.log('reqBody', reqBody);
			const response = await requestToServerWith({
				url: customerUrls.personalDocUpdate,
				method: methods.POST,
				data: reqBody,
			});
			console.log(response);

			if (response.data.status) {
				actions.resetForm();
				showSnackbarMessage('Congratulations!! Your Personal Documentation has been updated successfully.');
			} else {
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.log(e);
		} finally {
			actions.setSubmitting(false);
		}
	};
	// const maxFileSize = 1000000; // 1 MB

	const { photo, identityImage, selfieWithIDPhoto } = formField;
	return (
		<Box>
			{!isLoading && webLoading ? (
				<Box>
					<ErrorAlert />
					<Formik
						initialValues={customerProfileInfo}
						validationSchema={validationSchema}
						onSubmit={handleSubmitUpdateProfile}
					>
						{({ isSubmitting }) => (
							<Form id={formId}>
								<Grid container spacing={2} sx={{ pt: 4 }}>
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
															marginLeft: '120px',
															letterSpacing: 2,
															fontSize: '0.775rem',
															opacity: 'inherit',
														}}
														// variant="h6"
													>
														Profile
													</Typography>
												</Grid>
												<Grid item sx={{ pl: 3 }}>
													<img
														src={customerProfileInfo.photoUrl}
														alt="personalImage"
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
												label={photo.label}
												name={photo.name}
												type="file"
												// maxSize={maxFileSize}
												sx={{ mb: 2 }}
											/>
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
															marginLeft: '120px',
															opacity: 'inherit',
															fontSize: '0.775rem',
															letterSpacing: 2,
														}}
														// variant="h6"
													>
														Identity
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
												label={identityImage.label}
												name={identityImage.name}
												type="file"
												// maxSize={maxFileSize}
												sx={{ mb: 2 }}
											/>
										)}
									</Grid>
									<Grid container item md={4} sm={4} xs={12} autoComplete="off">
										{customerProfileInfo.selfieWithIdurl ? (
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
															marginLeft: '120px',
															opacity: 'inherit',
															fontSize: '0.775rem',
															letterSpacing: 2,
														}}
														// variant="h6"
													>
														selfie
													</Typography>
												</Grid>
												<Grid item sx={{ pl: 3 }}>
													<img
														src={customerProfileInfo.selfieWithIdurl}
														alt="selfiWithImage"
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
												label={selfieWithIDPhoto.label}
												name={selfieWithIDPhoto.name}
												type="file"
												// maxSize={maxFileSize}
												sx={{ mb: 2 }}
											/>
										)}
									</Grid>
								</Grid>

								{!customerProfileInfo.photoUrl &&
								!customerProfileInfo.selfieWithIdurl &&
								!customerProfileInfo.identityImageUrl ? (
									<Grid container item md={6} sm={6} xs={12} marginLeft="10px" autoComplete="off">
										<Button type="submit" variant="contained">
											Update
										</Button>
									</Grid>
								) : (
									<Box />
								)}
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

export default withSnackbar(PersonalDoc);
