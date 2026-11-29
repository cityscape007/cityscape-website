/* eslint-disable no-unused-vars */

import { Box, CircularProgress, Grid, Typography } from '@mui/material';
import { Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { customerUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import ErrorAlert from '../../../components/atoms/ErrorAlert';
import SelectInput from '../../../components/atoms/SelectInput';
import TextInput from '../../../components/atoms/TextInput';
import { withSnackbar } from '../../../hoc/SnackbarHOC';
import useAuthToken from '../../../hooks/useAuthToken';
import useError from '../../../hooks/useError';
import { showError } from '../../../reducers/ErrorReducer';
import loginFormModel from '../../Profile/formModel/profileFormModel';
import validationSchema from '../../Profile/formModel/validationSchema';

const professionStatusList = [
	{
		id: 1,
		label: 'Doctor',
		value: 'Doctor',
	},
	{ id: 2, label: 'Lawyer', value: 'Lawyer' },
	{ id: 3, label: 'C.A/ICWS/ACS', value: 'C.A/ICWS/ACS' },
	{ id: 4, label: 'Journalist ', value: 'Journalist ' },
	{ id: 5, label: ' Engineer', value: ' Engineer' },
	{ id: 6, label: 'Architect ', value: 'Architect ' },
	{ id: 7, label: 'Software/IT', value: 'Software/IT' },
	{ id: 8, label: ' Consultant', value: ' Consultant' },
	{ id: 9, label: 'Others ', value: 'Others ' },
];

const WorkForm = ({ showSnackbarMessage }) => {
	const { formId, formField } = loginFormModel;
	const { error, isLoading, requestError, requestToServerWith } = useAxios();
	const { state: authToken, dispatch: authDispatcher } = useAuthToken();
	const { state: errorState, dispatch: errorDispatcher } = useError();
	const [customerProfileInfo, setCustomerProfessionalInfo] = useState({});
	const [webLoading, setWebLoading] = useState(false);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await requestToServerWith({
					url: customerUrls.profileDetail,
					method: methods.GET,
				});
				if (response.data.status) {
					setCustomerProfessionalInfo(response.data.data.workInfo);
					setWebLoading(true);
					console.log(response.data.data.workInfo);
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}
		};
		fetchData();
	}, [requestToServerWith, errorDispatcher]);
	console.log(customerProfileInfo);

	const handleSubmitUpdateProfile = async (values, actions) => {
		try {
			console.log(values);
			const reqBody = {
				designation: values.designation,
				occupation: values.occupation,
				companyName: values.company,
				companyAddress: values.companyAddress,
				companyContactNumber: values.companyContactNumber,
				companyEmail: values.companyEmail,
			};
			console.log('reqBody', reqBody);
			const response = await requestToServerWith({
				url: customerUrls.professionalInfoUpdate,
				method: methods.POST,
				data: reqBody,
			});
			console.log(response);

			if (response.data.status) {
				actions.resetForm();
				showSnackbarMessage('Congratulations!! Your Professional Information has been updated successfully.');
			} else {
				errorDispatcher(showError(response.data.message));
			}
		} catch (e) {
			console.log(e);
		} finally {
			actions.setSubmitting(false);
		}
	};

	const { company, occupation, designation, companyAddress, companyEmail, companyContactNumber, ProfessionStatus } =
		formField;

	return (
		<Box sx={{ padding: (theme) => theme.spacing(5) }}>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
				<Box mb={4}>
					<Typography variant="h4" fontWeight="bold">
						Give your work information
					</Typography>
					<Typography sx={{ color: '#B2B7BA' }}>Given your information & go to next step</Typography>
				</Box>
				{/* <Typography sx={{ color: 'primary.main' }}>Step {step + 1} / 5</Typography> */}
			</Box>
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
											<SelectInput
												options={professionStatusList.map((o) => ({ value: o.label, ...o }))}
												name="ProfessionStatus"
												label="ProfessionStatus"
												sx={{ my: 2 }}
											/>
										</Grid>

										<Grid item md={12} sm={12} xs={12} autoComplete="off">
											<TextInput label={companyAddress.label} name={companyAddress.name} sx={{ my: 2 }} />
										</Grid>
										<Grid item md={6} sm={6} xs={12} autoComplete="off">
											<TextInput label={companyContactNumber.label} name={companyContactNumber.name} sx={{ my: 2 }} />
										</Grid>
										<Grid item md={6} sm={6} xs={12} autoComplete="off">
											<TextInput label={companyEmail.label} name={companyEmail.name} sx={{ my: 2 }} />
										</Grid>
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

export default withSnackbar(WorkForm);
