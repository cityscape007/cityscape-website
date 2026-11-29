/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import ReceiptIcon from '@mui/icons-material/Receipt';
import {
	Box,
	Button,
	Card,
	CardContent,
	CardHeader,
	CircularProgress, Paper,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow
} from '@mui/material';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { baseURL, membershipUrls, methods } from '../../../../apis/urls';
import useAxios from '../../../../apis/useAxios';
import useError from '../../../../hooks/useError';
import { showError } from '../../../../reducers/ErrorReducer';

const PendingSubscriptionList = () => {
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const { state: error, dispatch: errorDispatcher } = useError();
	const [subscriptionList, setSubscriptionList] = useState([]);
	const [apiUrl, setapiUrl] = useState(baseURL);
	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await requestToServerWith({
					url: membershipUrls.subscriptionList,
					method: methods.GET,
				});
				console.log(response.data.data);
				if (response.data.status) {
					setSubscriptionList(response.data.data);
				} else {
					errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}
		};
		fetchData();
	}, [requestToServerWith, errorDispatcher]);

	console.log(subscriptionList);
	const download = ((row) => {
		console.log(row);
		try {
			const accessToken = localStorage.getItem('accessToken');
			fetch(baseURL +membershipUrls.invoice + row.clubMembershipSubscribeId, {
				method: 'GET',
				headers: {
					auth: `${accessToken}`,
					'Content-Type': 'application/pdf',
				},
			})
				.then((response) => response.blob())
				.then((blob) => {
					console.log()
					// Create blob link to download
					// const url = window.URL.createObjectURL(
					// 	new Blob([blob]),
					// );
					// const link = document.createElement('a');
					// link.href = url;
					// link.setAttribute(
					// 	'download',
					// 	`FileName.pdf`,
					// );

					// // Append to html link element page
					// document.body.appendChild(link);

					// // Start download
					// link.click();

					// // Clean up and remove the link
					// link.parentNode.removeChild(link);
				});
		} catch (e) {
			console.log(e);
		}
	});

	return (
		<Box>
			{!loading ? (
				<Card variant="outlined">
					<CardHeader title="Pending Subscription" />{' '}
					<CardContent>
				<TableContainer component={Paper}>
					<Table sx={{ minWidth: 650 }} aria-label="simple table">
						<TableHead>
							<TableRow>
								<TableCell align="right">Title</TableCell>
								<TableCell align="right">Duration</TableCell>
								<TableCell align="right">End Date</TableCell>
								<TableCell align="right">Amount</TableCell>
							    <TableCell align="right">Status</TableCell>
										<TableCell align="right">Invoice</TableCell>
								<TableCell align="right">Pay Now</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{subscriptionList.map((row) => (
								<TableRow key={row.clubMembershipSubscribeId} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
									<TableCell align="right">{row.ClubMembershipType.title}</TableCell>
									<TableCell align="right">{row.timePeriod}</TableCell>
									<TableCell align="right">{row.endDate != null ? format(new Date(row.endDate), 'MMMM dd, yyyy') : 'Not decided yet'}</TableCell>
									<TableCell align="right">{row.totalCost}</TableCell>
									<TableCell align="right">{row.status}</TableCell>
									<TableCell align="right">
										<Button variant="contained" endIcon={<ReceiptIcon />} target="_blank" href={`${apiUrl + membershipUrls.invoice + row.clubMembershipSubscribeId}`}>
										Download
									</Button></TableCell>
									<TableCell align="right"><Button disabled={row.status ==="Paid" }  variant="contained" endIcon={<KeyboardArrowRightIcon />} href={`/pendingsubscriptiondetails/${row.clubMembershipSubscribeId}`}>
										Pay Now
									</Button>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</TableContainer>
						</CardContent>
				</Card>
			) : (
				<CircularProgress />
			)}
		</Box>
	);
};

export default PendingSubscriptionList;
