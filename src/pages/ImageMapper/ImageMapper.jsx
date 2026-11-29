/* eslint-disable no-unused-vars */
/* eslint-disable no-param-reassign */
/* eslint-disable no-return-assign */
import {
	Box,
	Card,
	CardContent,
	CardHeader,
	CircularProgress,
	Grid,
	Paper,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { format } from 'date-fns';
import { useEffect, useRef, useState } from 'react';
import { dashboardUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import { withSnackbar } from '../../hoc/SnackbarHOC';
import Wallet from '../Dashboard/Wallet/Wallet';

function getMousePos(canvas, evt) {
	// console.log(canvas);
	const rect = canvas.getBoundingClientRect(); // abs. size of element
	const scaleX = canvas.width / rect.width; // relationship bitmap vs. element for x
	const scaleY = canvas.height / rect.height; // relationship bitmap vs. element for y

	console.log(
		(evt.clientX - rect.left) * scaleX, // scale mouse coordinates after they have
		(evt.clientY - rect.top) * scaleY // been adjusted to be relative to element
	);
}

const MAP = {
	name: 'my-map',
	// GET JSON FROM BELOW URL AS AN EXAMPLE
	areas: [
		{
			id: '469f9800-c45a-483f-b13e-bd24f3fb79f4',
			title: 'Block A',
			shape: 'poly',
			name: 'Block A',
			disabled: '',
			fillColor: '#eab54d4d',
			strokeColor: 'black',
			coords: [174, 162, 304, 162, 305, 413, 174, 416],
			polygon: [
				[174, 162],
				[304, 162],
				[305, 413],
				[174, 416],
			],
		},
		{
			id: '469f9800-c45a-483f-b13e-bd24f3fb79f5',
			title: 'Block B',
			shape: 'poly',
			name: 'Block B',
			disabled: '',
			fillColor: '#eab54d4d',
			strokeColor: 'black',
			coords: [349, 159.5, 431, 159.5, 436, 281.5, 447, 311.5, 349, 311.5, 345, 277.5, 349, 159.5],
			polygon: [
				[349, 159.5],
				[431, 159.5],
				[436, 281.5],
				[447, 311.5],
				[349, 311.5],
				[345, 277.5],
				[349, 159.5],
			],
		},
	],
};

const ImageMaping = () => {
	const ref = useRef();
	const [dashboardData, setDashboardData] = useState({});
	const { loading, requestToServerWith, error: requestError } = useAxios();
	useEffect(() => {
		// eslint-disable-next-line no-unused-vars
		const fetchData = async () => {
			// console.log('sdsd');
			const response = await requestToServerWith({
				url: dashboardUrls.dashboard,
				method: methods.GET,
			});
			console.dir(response);
			setDashboardData(response?.data?.data || []);
		};
		fetchData();
	}, [requestToServerWith]);
	console.log(dashboardData);
	return (
		<Box>
			{!loading && !requestError ? (
				<div>
					<Wallet />
					<Grid container spacing={2}>
						<Grid item md={3} xs={6}>
							<Card variant="outlined">
								<CardContent>
									<Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
										Customer Status
									</Typography>
									<Typography variant="h5" color="primary.main">
										{dashboardData?.customerInfo?.customerStatus}
									</Typography>
								</CardContent>
							</Card>
						</Grid>
						<Grid item md={3} xs={6}>
							<Card variant="outlined">
								{' '}
								<CardContent>
									<Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
										Membership Type
									</Typography>
									<Typography variant="h5" color="primary.main">
										{dashboardData?.membershipInfo?.ClubMembershipType?.title}
									</Typography>
								</CardContent>
							</Card>
						</Grid>
						<Grid item md={3} xs={6}>
							<Card variant="outlined">
								{' '}
								<CardContent>
									<Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
										Next Payment Date
									</Typography>
									<Typography variant="h5" color="primary.main">
										{dashboardData?.membershipInfo?.nextPaymentDate != null
											? format(new Date(dashboardData?.membershipInfo?.nextPaymentDate), 'MMMM dd, yyyy')
											: 'Not fixed yet'}
									</Typography>
								</CardContent>
							</Card>
						</Grid>
						<Grid item md={3} xs={6}>
							<Card variant="outlined">
								{' '}
								<CardContent>
									<Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
										Membership Status
									</Typography>
									<Typography variant="h5" color="primary.main">
										{dashboardData?.membershipInfo?.status}
									</Typography>
								</CardContent>
							</Card>
						</Grid>
					</Grid>
					<Box
						sx={{
							display: 'inline-flex',
							flexWrap: 'wrap',
							gap: 5,
							mx: 'auto',
							width: '100%',
							justifyContent: 'space-between',
							pt: 5,
						}}
					>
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
														<TableCell>Method</TableCell>
														<TableCell>Amount</TableCell>
														<TableCell>Date</TableCell>
														<TableCell>Status</TableCell>
														<TableCell align="right">Transaction Type</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													{dashboardData?.transactionInfo?.slice(0, 5).map((row) => (
														<TableRow key={row.name} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
															<TableCell>{row.id}</TableCell>
															<TableCell>{row.paymentMethod}</TableCell>
															<TableCell component="th" scope="row">
																{row.totalAmount}
															</TableCell>
															<TableCell>{format(new Date(row?.setOn), 'MMMM dd, yyyy')}</TableCell>
															<TableCell>{row.status}</TableCell>
															<TableCell align="right">{row.transactionType}</TableCell>
														</TableRow>
													))}
												</TableBody>
											</Table>
										</TableContainer>
									</CardContent>
								</Card>
							</Grid>
						</Grid>
					</Box>
				</div>
			) : (
				<CircularProgress />
			)}
		</Box>
	);
};
export default withSnackbar(ImageMaping);
