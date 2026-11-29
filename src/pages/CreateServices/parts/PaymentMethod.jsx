import {
	Divider,
	FormControl,
	Grid,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableRow,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { useFormikContext } from 'formik';
import { useEffect, useState } from 'react';
import { currencyFormat, membershipUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import FileInput from '../../../components/atoms/FileInput';
import RadioInput from '../../../components/atoms/RadioInput';
import SelectInput from '../../../components/atoms/SelectInput';

const options = [
	{
		name: 'Bank Deposit',
		value: 'Bank Deposit',
		disabled: false,
	},
	{
		name: 'Online Payment',
		value: 'Online Payment',
		disabled: true,
	},
];

const PaymentMethod = () => {
	const { values } = useFormikContext();
	const [bankData, setBankData] = useState([]);
	const [bankInfoData, setBankInfoData] = useState({});
	const { requestToServerWith } = useAxios();

	useEffect(() => {
		// eslint-disable-next-line no-unused-vars
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: membershipUrls.bankList,
				method: methods.GET,
			});
			console.log(response?.data?.data);
			const data = response?.data?.data.map((x) => ({
				...x,
				value: x.BankId,
				name: x.BranchLocations,
				icon: x.BankLogo,
				label: `${x.BankNames}`,
			}));
			console.log(data);
			setBankData(data || []);
		};
		fetchData();
	}, [requestToServerWith]);
	console.log('bankData');
	console.log(bankData);
	const onBankChange = async (bankId) => {
		console.log(bankId);
		console.dir(bankData);
		console.dir(bankId);
		setBankInfoData(bankData.find((x) => x.value === bankId));
		console.log(bankInfoData);
	};
	return (
		<FormControl fullWidth sx={{}} component="fieldset" variant="standard">
			<Grid container spacing={2}>
				<Grid xs={6} item>
					<Typography sx={{ pt: 2 }}>Summary</Typography>
					<Divider sx={{ pt: 2 }} />
					<TableContainer>
						<Table aria-label="simple table">
							<TableBody>
								<TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
									<TableCell align="left">{values.membershipName}</TableCell>
									<TableCell align="right">{currencyFormat(values.totalPrice * 1)}</TableCell>
								</TableRow>
								<TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
									<TableCell align="left">Tax (Calculated at Tax Rate 10%)</TableCell>
									<TableCell align="right">{currencyFormat(values.totalPrice * 0.1)}</TableCell>
								</TableRow>
							</TableBody>
						</Table>
					</TableContainer>
					<Divider sx={{ pt: 2 }} />
					{/* <Typography sx={{ pt: 2 }}>
						Payment Amount{' '}
						<Box component="span" sx={{ color: 'primary.main' }}>
							{currencyFormat(values.totalPrice * 1.1)}
						</Box>
					</Typography> */}
					<TableContainer>
						<Table aria-label="simple table">
							<TableBody>
								<TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
									<TableCell align="left" sx={{ fontSize: 20 }}>
										Total Payment Amount{' '}
									</TableCell>
									<TableCell align="right" sx={{ color: 'primary.main', fontSize: 20 }}>
										{currencyFormat(values.totalPrice * 1)}
									</TableCell>
								</TableRow>
							</TableBody>
						</Table>
					</TableContainer>
				</Grid>
				<Grid xs={6} item>
					<Grid xs={12} item sx={{ pt: 2 }}>
						<RadioInput options={options} name="paymentMethod" label="Select Payment Method: " />
					</Grid>

					<Grid xs={12} item sx={{ pt: 2 }}>
						<SelectInput
							options={bankData}
							onOptionChange={(e) => {
								onBankChange(e);
							}}
							name="bankId"
							label="Select Bank: "
						/>
					</Grid>
					<Grid xs={12} item sx={{ pt: 3, pl: 2 }}>
						<Typography>Bank : {bankInfoData.label}</Typography>
						<Typography>Account Name : {bankInfoData.AccountNames}</Typography>
						<Typography>Account Number :{bankInfoData.AccountNumbers} </Typography>
					</Grid>
					<Grid item md={12} sm={12} xs={12} autoComplete="off" sx={{ pt: 3 }}>
						<FileInput label="Upload Bank Deposit Slip" name="bankDepositSlip" sx={{ mb: 2 }} />
					</Grid>
				</Grid>
			</Grid>
		</FormControl>
	);
};

export default PaymentMethod;
