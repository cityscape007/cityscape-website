/* eslint-disable prettier/prettier */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-unused-vars */

import SouthIcon from '@mui/icons-material/South';
import {
	Box,
	Button,
	Card,
	CardActions,
	CardContent,
	CardHeader,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
	Divider,
	Grid,
	Modal, Paper, Step,
	StepLabel,
	Stepper, Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { format } from 'date-fns';
import { useEffect, useRef, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useNavigate } from 'react-router-dom';
import { dashboardUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import { withSnackbar } from '../../../hoc/SnackbarHOC';
import useError from '../../../hooks/useError';
import { currency } from '../../../utils/constant';
import { numberFormatterK, numberFormatterLac } from '../../../utils/functions';

const steps = [
	// {
	// 	label: 'Init',
	// 	content: 'Setup your basic Information',
	// },
	// {
	// 	label: 'Open',
	// 	content: 'Setup your account Information',
	// },
	{
		label: 'Request',
		content: 'Setup your Work Information',
	},
	{
		label: 'Settling',
		content: 'Setup your document Information',
	},
	{
		label: 'Settled',
		content: 'Setup your document Information',
	},
];

const useStyles = makeStyles((theme) => ({
	icon: {
		fill: `${theme.palette.primary.main} !important`,
		borderRadius: 0,
	},
	color: {
		color: `${theme.palette.primary.main} !important`,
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
	timeline: {
		transform: 'rotate(90deg)',
	},
	timelineContentContainer: {
		textAlign: 'left',
	},
	timelineContent: {
		display: 'inline-block',
		transform: 'rotate(-90deg)',
		textAlign: 'center',
		minWidth: 50,
	},
	timelineIcon: {
		transform: 'rotate(-90deg)',
	},
}));

const state = {
	series: [
		{
			name: 'CL',
			data: [10, 41, 35, 51, 49, 62, 69, 91, 148],
			foreColor: '#373d3f',
		},
	],
	options: {
		chart: {
			width: '100%',
			foreColor: '#fff',
			toolbar: {
				show: false,
			},
		},
		colors: ['#FCCF31', '#17ead9', '#f02fc2'],
		stroke: {
			width: 3,
		},
		dataLabels: {
			enabled: false,
		},
		grid: {
			borderColor: '#40475D',
		},
		xaxis: {
			axisTicks: {
				color: '#333',
			},
			axisBorder: {
				color: '#333',
			},
			categories: [
				'Jan',
				'Feb',
				'Mar',
				'Apr',
				'May',
				'Jun',
				'Jul',
				'Aug',
				'Sep',
			],
		},
		fill: {
			type: 'gradient',
			gradient: {
				gradientToColors: ['#F55555', '#6078ea', '#6094ea'],
			},
		},
		tooltip: {
			theme: 'dark',
			// x: {
			//   formatter (val) {
			// 	return moment(new Date(val)).format("HH:mm:ss");
			//   }
			// }
		},
		yaxis: {
			decimalsInFloat: 2,
			opposite: true,
			labels: {
				offsetX: -10,
			},
		},
		title: {
			text: 'Membership Price Growth',
			align: 'left',
		},

		//   grid: {
		// 	row: {
		// 	  colors: ['#f3f3f3', 'transparent'], // takes an array which will be repeated on columns
		// 	  opacity: 1
		// 	},
		//   },
		//   xaxis: {
		// 	categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
		//   }
	},
};

const userDataHandleRequestList = [
	{
		label: 'Remove all my data from the website',
		key: 'removeDataWebsite',
	},
	{
		label: 'Remove all my data from the forum',
		key: 'removeDataForum',
	},

	{
		label: 'Remove my email from all mailing lists',
		key: 'removeEmailMailingList',
	},
	{
		label: 'Remove all my photographs',
		key: 'removeMyPhotographs',
	},
];
const Wallet = ({ showSnackbarMessage }) => {
	const ref = useRef();
	const classes = useStyles();
	const [services, setServices] = useState([]);
	const [membershipTypebyServices, setMembershipTypebyServices] = useState([]);
	const [days, setDays] = useState('');
	const [serviceType, setServiceType] = useState('');
	const [activeStep, setActiveStep] = useState(1);
	const [clubMembershipSubscribeId, setSlubMembershipSubscribeId] =
		useState('');

	// const [certificateData, setCertificateData] = useState(null);
	const inputFile = useRef(null);
	const [dashboardData, setDashboardData] = useState({});
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const [showModal, setShowModal] = useState(false);
	const { dispatch: errorDispatcher } = useError();
	const [open, setOpen] = useState(false);
	const [openWithdraw, setOpenWithdraw] = useState(false);
	const [message, setMessage] = useState('');
	const updatedCusData = [];
	const navigateTo = useNavigate();


	const [currentPage, setCurrentPage] = useState(1);
	const [transactionsPerPage] = useState(5);

// 	const indexOfLastPost = currentPage * transactionsPerPage;
//    const indexOfFirstPost = indexOfLastPost - transactionsPerPage;
//    const currentPosts = dashboardData?.walletTransaction?.slice(indexOfFirstPost, indexOfLastPost);

   const paginate = (pageNumber) => {
	setCurrentPage(pageNumber);
 };

	const handleSelect = (event) => {
		const item = userDataHandleRequestList.find(
			(element) => element.label === event.target.name
		);

		if (event.target.checked) {
			updatedCusData.push(item.key);
		} else {
			updatedCusData.splice(updatedCusData.indexOf(item.key), 1);
		}
	};

	const handleClickOpen = () => {
		setOpen(true);
	};

	const handleClose = () => {
		setOpen(false);
	};

	const handleCloseWithdraw = () => {
		setOpenWithdraw(false);
	};
	const showWithdrawDialog = () => {
		setOpenWithdraw(true);
	};

	const onClickExitRequest = async () => {
		setOpen(false);
		// Navigate(`/membership/exit/${clubMembershipSubscribeId}`);
		navigateTo(`/membership/exit/${clubMembershipSubscribeId}`);
		// data={data}
	};

	useEffect(() => {
		// eslint-disable-next-line no-unused-vars
		const fetchData = async () => {
			// console.log('sdsd');
			const response = await requestToServerWith({
				url: dashboardUrls.dashboard,
				method: methods.GET,
			});
			console.log(response);
			setDashboardData(response?.data?.data || []);

			if (response?.data?.data.membershipInfo.clubMembershipSubscribeId) {
				setSlubMembershipSubscribeId(
					response?.data?.data.membershipInfo.clubMembershipSubscribeId
				);
			}
			if (response?.data?.data?.membershipExitRequest) {
				
				setActiveStep( response?.data?.data?.membershipExitRequest?.status === 'Settling' ? 2 : 3);
				console.log(response?.data?.data?.membershipExitRequest?.status);
			}
		};
		fetchData();
	}, [requestToServerWith]);
	console.log(dashboardData);

	const handleExitNoteChange = (event) => {
		// 👇️ update textarea value
		setMessage(event.target.value);
		console.log(event.target.value);
	};

	// useEffect(() => {
	// 	const value = localStorage.getItem('certificate');
	// 	console.log(value);
	// 	if (value) {
	// 		console.log(value);
	// 		setCertificateData(value);
	// 	}
	// }, []);

	const onClickImportCertificate = () => {
		// `current` points to the mounted file input element
		inputFile.current.click();
	};

	const showExitDialog = () => {
		// setShowModal(true);
		handleClickOpen();
	};

	

	const onClickWithdrawRequest = async () => {
		setOpen(false);
		navigateTo(`/membership/Withdraw`);
	};
	const tableCellBackgroundColor = 'text.primary';
	return (
		<Box>
			{!loading && !requestError ? (
				<div>
					<Box>
						{dashboardData?.membershipExitRequest !== null  ? (
							<Box
								sx={{ my: 2, flexDirection: 'column' }}
								display="flex"
								alignItems="center"
								justifyContent="end"
							>
								<Typography color="textSecondary" gutterBottom variant="h5">
									Membership Exit Request status
								</Typography>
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
						) : (
							<Box
								sx={{ my: 2 }}
								display="flex"
								alignItems="right"
								justifyContent="end"
							>
								<Button
									style={{
										visibility:
											dashboardData?.wallet?.pendingBalance === 0
												? 'hidden'
												: 'visible',
									}}
									onClick={showExitDialog}
									variant="outlined"
								>
									Exit Request
								</Button>
							</Box>
						)}

						<Grid container spacing={2} alignItems="stretch">
							<Grid item lg={6} md={6} xs={12}>
								<Grid container spacing={2}>
									<Grid item xs={12} md={12}>
										<Card sx={{ height: 275 }}>
											<CardContent>
												<Box
													sx={{
														alignItems: 'center',
														display: 'flex',
														flexDirection: 'column',
													}}
												>
													<Typography
														color="textSecondary"
														gutterBottom
														variant="h5"
													>
														Total Investment:
													</Typography>
													<Typography color="textPrimary" variant="h4">
														{currency +
															numberFormatterLac(
																dashboardData?.wallet?.pendingBalance
															)}
													</Typography>
													<Divider />
													<Typography
														color="textSecondary"
														gutterBottom
														variant="h5"
													>
														Your Total Earning:
													</Typography>
													<Typography color="textPrimary" variant="h4">
														{currency +
															numberFormatterK(dashboardData?.wallet?.balance)}
													</Typography>
												</Box>
											</CardContent>
											<Divider />
											<CardActions>
												<Button
													color="primary"
													fullWidth
													variant="text"
													startIcon={<SouthIcon />}
													onClick={showWithdrawDialog}
												>
													Withdraw All Earning
												</Button>
											</CardActions>
										</Card>
									</Grid>
								</Grid>
							</Grid>
							<Grid item lg={6} md={6} xs={12}>
								<ReactApexChart
									options={state.options}
									series={state.series}
									type="line"
									height="275px"
								/>
							</Grid>
						</Grid>

						<Grid container spacing={5}>
							<Grid item md={12} sm={12} xs={12}>
								<Card variant="outlined">
									<CardHeader title="Transaction" />{' '}
									<CardContent>
										<TableContainer component={Paper}>
											<Table sx={{}} aria-label="simple table">
												<TableHead>
													<TableRow>
														<TableCell>Id</TableCell>
														{/* <TableCell>Method</TableCell> */}
														<TableCell align="right">
															Transaction Type
														</TableCell>

														<TableCell>Date</TableCell>
														<TableCell>Amount</TableCell>
														<TableCell>Status</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													{dashboardData?.walletTransaction
														?.slice(0, 50)
														.map((row) => (
															// {row.transactionType == 'MEMBERSHIP_PURCHASE'} ? (
															// 	) : (
															// 		);

															<TableRow
																key={row.name}
																sx={{
																	'&:last-child td, &:last-child th': {
																		border: 0,
																	},
																}}
															>
																<TableCell
																	style={{
																		color:
																			row.transactionType ===
																			'MembershipPayment'
																				? 'gray'
																				: 'white',
																	}}
																>
																	{row.transactionId}
																</TableCell>
																<TableCell
																	align="right"
																	style={{
																		color:
																			row.transactionType ===
																			'MembershipPayment'
																				? 'gray'
																				: 'white',
																	}}
																>
																	{row.transactionType}
																</TableCell>
																{/* <TableCell
																		style={{
																			color:
																				row.transactionType ===
																				'MEMBERSHIP_PURCHASE'
																					? 'gray'
																					: 'white',
																		}}
																	>
																		{row.paymentMethod}
																	</TableCell> */}

																<TableCell
																	style={{
																		color:
																			row.transactionType ===
																			'MembershipPayment'
																				? 'gray'
																				: 'white',
																	}}
																>
																	{format(
																		new Date(row?.setOn),
																		'MMMM dd, yyyy'
																	)}
																</TableCell>
																<TableCell
																	component="th"
																	scope="row"
																	style={{
																		color:
																			row.transactionType ===
																			'MembershipPayment'
																				? 'gray'
																				: 'white',
																	}}
																>
																	{`${row.transactionAmount} ${row.transactionCurrencyCode}`}
																</TableCell>
																<TableCell
																	style={{
																		color:
																			row.transactionType ===
																			'MembershipPayment'
																				? 'gray'
																				: 'white',
																	}}
																>
																	{row.transactionStatus}
																</TableCell>
															</TableRow>
														))}
												</TableBody>
											</Table>
										</TableContainer>
									</CardContent>
								</Card>
								{/* <Pagination count={dashboardData?.walletTransaction?.length} page={currentPage} onChange={paginate} /> */}
							</Grid>
						</Grid>
					</Box>
				</div>
			) : (
				<Box sx={{ textAlign: 'center' }}>
					<Typography sx={{ color: 'primary.main' }} variant="h4">
						No Data Found
					</Typography>
				</Box>
			)}
			<Modal open={showModal} onClose={() => setShowModal(false)}>
				<Box className={classes.modal}>
					<Typography id="modal-modal-title" variant="h3" component="h2">
						Request Confirmation
					</Typography>
					<Typography id="modal-modal-description" sx={{ my: 2 }}>
						Your request has been submit successfully.
					</Typography>
					<Box className={classes.button__container}>
						<Button
							onClick={() => setShowModal(false)}
							className={classes.button}
							variant="contained"
							color="primary"
						>
							Ok
						</Button>
					</Box>
				</Box>
			</Modal>

			<Dialog open={open} onClose={handleClose}>
				<DialogTitle>Are you sure you want to exit?</DialogTitle>
				<DialogContent>
					<DialogContentText sx={{ color: 'text.primary', pb: 1 }}>
						This action will removed your membership from Cityscape Lifestyle.
					</DialogContentText>
				</DialogContent>

				<DialogActions>
					<Button onClick={handleClose}>No</Button>
					<Button onClick={onClickExitRequest}>Yes</Button>
				</DialogActions>
			</Dialog>

			<Dialog open={openWithdraw} onClose={handleCloseWithdraw}>
				<DialogTitle>
					Are you sure you want to Withdraw All Earning?
				</DialogTitle>
				<DialogContent>
					<DialogContentText sx={{ color: 'text.primary', pb: 1 }}>
						This action will Withdraw All Earning.
					</DialogContentText>
				</DialogContent>

				<DialogActions>
					<Button onClick={handleCloseWithdraw}>No</Button>
					<Button onClick={onClickWithdrawRequest}>Yes</Button>
				</DialogActions>
			</Dialog>
		</Box>
	);
};

export default withSnackbar(Wallet);
