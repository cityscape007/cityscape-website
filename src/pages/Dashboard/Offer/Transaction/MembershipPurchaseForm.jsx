/* eslint-disable no-unused-vars */
import { Box, Button, CircularProgress, Grid } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { Form, Formik } from 'formik';
import { useInView } from 'react-intersection-observer';
import { useNavigate, useParams } from 'react-router-dom';
import { membershipUrls, methods } from '../../../../apis/urls';
import useAxios from '../../../../apis/useAxios';
import ErrorAlert from '../../../../components/atoms/ErrorAlert';
import FileInput from '../../../../components/atoms/FileInput';
import useAuthToken from '../../../../hooks/useAuthToken';
import useError from '../../../../hooks/useError';
import { showError } from '../../../../reducers/ErrorReducer';

const useStyles = makeStyles((theme) => ({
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

const MembershipPurchaseForm = ({ closeModal, showSnackbarMessage }) => {
	const { state: authToken, dispatch: authDispatcher } = useAuthToken();
	const { state: errorState, dispatch: errorDispatcher } = useError();
	const { id } = useParams();

	const { ref, inView } = useInView({
		threshold: 0.25,
	});
	const classes = useStyles();
	const { error, loading, requestToServerWith } = useAxios();
	const navigateTo = useNavigate();

	const handleSubmitLogin = async (data, actions) => {
		try {
			const reqBody = {
				membershipTypeId: id,
				isCustomPackage: false,
			};
			if (data.bankDepositSlip) reqBody.bankDepositSlip = data.bankDepositSlip;
			const response = await requestToServerWith({ url: membershipUrls.purchase, method: methods.POST, data: reqBody });
			if (response.data.status) {
				closeModal();
				showSnackbarMessage('Congratulations! We will contact you soon!');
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
		<Box>
			<Grid container>
				{/* ===form=== */}
				<Grid xs={12} item>
					<Box sx={{ border: (theme) => `1px solid ${theme.palette.primary.main}`, backgroundColor: '#121D20' }}>
						<ErrorAlert />
						<Formik
							initialValues={{
								membershipTypeId: '',
								isCustomPackage: '',
								bankDepositSlip: '',
							}}
							onSubmit={handleSubmitLogin}
						>
							{({ isSubmitting }) => (
								<Form id="MembershipPurchaseForm">
									<Box sx={{ padding: (theme) => theme.spacing(5) }}>
										<fieldset style={{ border: 'none', padding: '0' }}>
											<Grid container spacing={2}>
												<Grid item md={12} sm={12} xs={12}>
													<FileInput label="Bank Deposit Slip" name="bankDepositSlip" />
												</Grid>
											</Grid>
										</fieldset>
									</Box>

									<Box
										sx={{ display: 'flex', justifyContent: 'flex-end', padding: (theme) => theme.spacing(0, 5), mb: 4 }}
									>
										<Box className={classes.button__container}>
											<Button
												disabled={isSubmitting}
												type="submit"
												variant="contained"
												color="primary"
												endIcon={isSubmitting && <CircularProgress size={24} className={classes.buttonProgress} />}
												className={classes.button}
											>
												Let&apos;s Buy
											</Button>
										</Box>
									</Box>
								</Form>
							)}
						</Formik>
					</Box>
				</Grid>
			</Grid>
		</Box>
	);
};

export default MembershipPurchaseForm;
