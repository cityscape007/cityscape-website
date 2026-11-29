/* eslint-disable no-nested-ternary */
/* eslint-disable no-unused-vars */
import {
	Box,
	Button,
	CircularProgress,
	Divider,
	Modal,
	styled,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import IconButton from '@mui/material/IconButton';
import { makeStyles } from '@mui/styles';
import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { marketPlaceUrls, membershipUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import ErrorAlert from '../../../components/atoms/ErrorAlert';
import { withSnackbar } from '../../../hoc/SnackbarHOC';
import useError from '../../../hooks/useError';
import { showError } from '../../../reducers/ErrorReducer';
import OrderSummary from './Transaction/OrderSummary';
import PaymentSummary from './Transaction/PaymentSummary';

import coverImage from '../../../assets/gifs/banner_1.gif';

const ExpandMore = styled((props) => {
	const { expand, ...other } = props;
	// eslint-disable-next-line react/jsx-props-no-spreading
	return <IconButton {...other} />;
})(({ theme, expand }) => ({
	transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
	marginLeft: 'auto',
	transition: theme.transitions.create('transform', {
		duration: theme.transitions.duration.shortest,
	}),
}));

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
		// border: `10px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(0.5),
	},
	modal: {
		position: 'absolute',
		top: '50%',
		left: '50%',
		transform: 'translate(-50%, -50%)',
		width: '40%',
		backgroundColor: '#121D20',
		border: '2px solid #000',
		boxShadow: 24,
		padding: theme.spacing(4),
	},
	headerSection: {
		backgroundSize: 'cover',
		padding: theme.spacing(20, 10),
		textAlign: 'center',
		// position: 'relative',
	},
}));

const OfferDetails = ({ item = {}, showSnackbarMessage }) => {
	const classes = useStyles();
	const { id } = useParams();
	const [itemData, setItemData] = useState([]);
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const { state: error, dispatch: errorDispatcher } = useError();
	const [expanded, setExpanded] = useState('');
	const [showModal, setShowModal] = useState(false);
	const [activeStep, setActiveStep] = useState(0);
	const [clubMembershipSubscribeId, setClubMembershipSubscribeId] = useState('');
	const [bankData, setBankData] = useState([]);

	const handleExpandClick = (title) => {
		setExpanded(expanded === title ? '' : title);
	};

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await requestToServerWith({
					url: `${marketPlaceUrls.detailsOffer}/${id}`,
					method: methods.GET,
				});

				console.log(`${marketPlaceUrls.detailsOffer}/${id}`);
				console.log(response?.data);
				if (response?.data?.status) {
					console.log(response?.data?.data?.ClubMembershipType?.title);
					setItemData(response?.data?.data?.ClubMembershipType);
				} else {
					errorDispatcher(showError(response?.data?.message));
				}
				const responseBank = await requestToServerWith({
					url: membershipUrls.bankList,
					method: methods.GET,
				});
				console.log(responseBank.data.data);
				if (response.data.status) {
					const data2 = responseBank.data?.data.map((x) => ({
						...x,
						value: x.BankId,
						name: x.BranchLocations,
						icon: x.BankLogo,
						label: `${x.BankNames}`,
					}));
					setBankData(data2);
				} else {
					errorDispatcher(showError(responseBank.data.message));
				}
			} catch (e) {
				console.log(e);
			}
		};
		fetchData();
	}, [requestToServerWith, errorDispatcher, id]);
	const renderStepContent = useCallback(
		(step) => {
			switch (step) {
				case 0:
					return <OrderSummary membership={itemData} />;
				// case 1:
				// 	return <OrderSummary membership={itemData} />;
				case 1:
					return (
						<PaymentSummary
							membership={itemData}
							clubMembershipSubscribeId={clubMembershipSubscribeId}
							bankData={bankData}
						/>
					);
				default:
					return <div>Not Found</div>;
			}
		},
		[itemData, clubMembershipSubscribeId, bankData]
	);

	return (
		<>
			<ErrorAlert />
			{!loading && !requestError ? (
				<>
					<Box
						className={[classes.headerSection].join(' ')}
						sx={{
							background: `linear-gradient(0deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${coverImage})`,
							backgroundSize: 'cover',
						}}
					>
						<Typography variant="h2" fontWeight="bolder" className={[classes.slide__slogan].join(' ')} sx={{ pt: 4 }}>
							{itemData?.title}
						</Typography>
					</Box>

					<div className="container">
						<Box sx={{ flex: 1 }}>{renderStepContent(activeStep)}</Box>
						<Divider sx={{ py: 3 }} />
						{activeStep < 1 ? (
							<Box sx={{ py: 5, display: 'flex', justifyContent: 'right', alignItems: 'right' }}>
								<Button
									disabled={itemData?.isPaid || itemData?.isUserActive}
									variant="outlined"
									onClick={async () => {
										if (activeStep === 0) {
											const reqBody = {
												membershipTypeId: id,
												isCustomPackage: false,
											};
											console.log('reqBody', reqBody);
											try {
												const response = await requestToServerWith({
													url: membershipUrls.purchase,
													method: methods.POST,
													data: reqBody,
												});
												console.log('response');
												console.log(response);
												if (response.data.status) {
													console.log('Congratulations');
													console.log(response.data.data);
													setClubMembershipSubscribeId(response.data.data.clubMembershipSubscribeId);
													// showSnackbarMessage('Congratulations!! Your membership Request has been successfully done.');
													// setActiveStep(activeStep + 1);
													setActiveStep(activeStep + 1);
													// actions.setTouched({});
												} else {
													showSnackbarMessage(response.data.message, 'error');
												}
											} catch (e) {
												console.error(e);
											} finally {
												// actions.setSubmitting(false);
											}
											console.log('clicked');
										} else setActiveStep(1);
									}}
									sx={{
										padding: '10px 80px',

										margin: '0 auto',
										fontWeight: '350',
										borderRadius: 10,
										color: (theme) => theme.palette.primary.main,
										borderColor: (theme) => theme.palette.primary.main,
										':hover': {
											color: (theme) => theme.palette.text.primary,
											borderColor: (theme) => theme.palette.primary.main,
											background: (theme) => theme.palette.primary.main,
										},
									}}
								>
									Buy Now
								</Button>
							</Box>
						) : (
							<div />
						)}
					</div>
				</>
			) : (
				<Box
					sx={{ height: '100vh', textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
				>
					<CircularProgress />
				</Box>
			)}
			<Modal open={showModal} onClose={() => setShowModal(false)}>
				<Box className={classes.modal}>
					{/* <MembershipPurchaseForm showSnackbarMessage={showSnackbarMessage} closeModal={() => setShowModal(false)} /> */}
				</Box>
			</Modal>
		</>
	);
};

export default withSnackbar(OfferDetails);
