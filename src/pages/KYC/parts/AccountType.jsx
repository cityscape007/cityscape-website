/* eslint-disable no-unused-vars */
import { Box, FormControl, FormControlLabel, FormLabel, Grid, Radio, RadioGroup } from '@mui/material';
import { useEffect, useState } from 'react';
import { membershipUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import TextInput from '../../../components/atoms/TextInput';
import useAuthToken from '../../../hooks/useAuthToken';
import useError from '../../../hooks/useError';
import { showError } from '../../../reducers/ErrorReducer';

// const type = ['Individual Account', 'Corporate Account', 'Family Account', 'Join Account'];

const AccountType = (props) => {
	const { state: authToken, dispatch: authDispatcher } = useAuthToken();
	const { state: errorState, dispatch: errorDispatcher } = useError();
	const [value, setValue] = useState('individual');
	const [referral, setReferral] = useState({});
	const { error, loading, requestToServerWith } = useAxios();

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
		<Box sx={{ padding: (theme) => theme.spacing(5) }}>
			<FormControl>
				<FormLabel id="demo-row-radio-buttons-group-label">
					<h1>Your Profitable Account Type</h1>
				</FormLabel>
				<RadioGroup
					row
					aria-labelledby="demo-row-radio-buttons-group-label"
					name="row-radio-buttons-group"
					value={value}
				>
					<FormControlLabel value="individual" control={<Radio />} label="Individual" />
					<FormControlLabel value="corporate" disabled control={<Radio />} label="Corporate" />
					<FormControlLabel value="family" disabled control={<Radio />} label="Family" />
					<FormControlLabel value="join" disabled control={<Radio />} label="Join" />
				</RadioGroup>
				<fieldset style={{ border: 'none', padding: '0' }}>
					<Grid container spacing={2}>
						<Grid item md={6} sm={6} xs={6} autoComplete="off">
							<TextInput required label="Referal Code" name="ref_code" sx={{ mb: 2, mt: 3 }} />
						</Grid>
					</Grid>
				</fieldset>
			</FormControl>
		</Box>
	);
};

export default AccountType;
