/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
import {
	Box, Card,
	CardContent,
	CardHeader,
	CircularProgress, Paper,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { FacebookIcon, FacebookShareButton } from 'react-share';
import { membershipUrls, methods } from '../../../../apis/urls';
import useAxios from '../../../../apis/useAxios';
import useError from '../../../../hooks/useError';
import { showError } from '../../../../reducers/ErrorReducer';

const ReferralList = () => {
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const { state: error, dispatch: errorDispatcher } = useError();
	const [referral, setReferral] = useState({});
	useEffect(() => {
		const fetchData = async () => {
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
		};
		fetchData();
	}, [requestToServerWith, errorDispatcher]);

	console.log(referral?.ReferralList);

	return (
		<Box>
			{!loading ? (
				<Card variant="outlined">
					<CardHeader title="Referral List" action={
						<Box>
							<Typography >
								Referral Code {referral?.referralCode}
							</Typography>
							<FacebookShareButton
								url="someurl"
								quote="ss"
								hashtag="#programing joke">
								<FacebookIcon logoFillColor="white" />
							</FacebookShareButton>
						</Box>
						
					} />{' '}
					<CardContent>
						{referral?.ReferralList?.length === 0 ? <Typography>No Referral yet</Typography> : <TableContainer component={Paper}>
					<Table sx={{ minWidth: 650 }} aria-label="simple table">
						<TableHead>
							<TableRow>
										<TableCell align="right">Name</TableCell>
										<TableCell align="right">Mobile Number</TableCell>
										<TableCell align="right">Email</TableCell>
										<TableCell align="right">Status</TableCell>
							   
							</TableRow>
						</TableHead>
								< TableBody >
									{referral?.ReferralList?.map((row) => (
										<TableRow key={row.clubMembershipSubscribeId} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
											<TableCell align="right">{row.name}</TableCell>
											<TableCell align="right">{row.mobileNumber}</TableCell>
											<TableCell align="right">{row.email}</TableCell>
											<TableCell align="right">{row.customerStatus}</TableCell>
										</TableRow>

									))}
								</TableBody> 
					</Table>
						</TableContainer>}
						</CardContent>
				</Card>
			) : (
				<CircularProgress />
			)}
		</Box>
	);
};

export default ReferralList;
