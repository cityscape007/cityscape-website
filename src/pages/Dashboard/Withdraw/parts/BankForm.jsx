/* eslint-disable prettier/prettier */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-unused-vars */
import {
	Box, Grid
} from '@mui/material';
import { useFormikContext } from 'formik';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { membershipUrls, methods } from '../../../../apis/urls';
import useAxios from '../../../../apis/useAxios';
import SelectInput from '../../../../components/atoms/SelectInput';
import TextInput from '../../../../components/atoms/TextInput';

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
const isText = /^[A-Z ]+$/i;
const isNumber = /^\d+$/;
const BankForm = (props) => {
	const {
		formField: {
			bankName,
			branchName,
			accountName,
			accountNumber,
			note,
			removeDataWebsite,
			removeDataForum,
			removeEmailMailingList,
			removeMyPhotographs,
		},
	} = props;
	// const [message, setMessage] = useState('');
	const [bankData, setBankData] = useState([]);
	const [bankInfoData, setBankInfoData] = useState({});
	const { loading, requestToServerWith } = useAxios();
	const { values, setFieldValue } = useFormikContext();
	const { register, handleSubmit, errors } = useForm();
	// const [accountName, setAccountName] = useState('');
	// const [accountNo, setAccountNo] = useState('');
	// const [branch, setBranch] = useState('');

	const handleAccountName = (event) => {
		setFieldValue('accountName', !values.accountName);
		console.log(values);
	};

	const handleAccountNo = (event) => {
		setFieldValue('accountNumber', !values.accountNumber);
		console.log(values);
	};

	const handleBranch = (event) => {
		setFieldValue('branchName', !values.branchName);
		console.log(values);
	};
	const handleExitNoteChange = (event) => {
		console.log(event.target.value);
	};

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
				value: x.BankNames,
				name: x.BranchLocations,
				icon: x.BankLogo,
				label: `${x.BankNames}`,
			}));
			console.log(data);
			setBankData(data || []);
		};
		fetchData();
	}, [requestToServerWith]);
	const updatedCusData = [];

	const handleSelect = (event) => {
		const item = userDataHandleRequestList.find(
			(element) => element.label === event.target.name
		);

		if (event.target.checked) {
			updatedCusData.push(item.key);
			setFieldValue(item.key, true);
		} else {
			updatedCusData.splice(updatedCusData.indexOf(item.key), 1);
			setFieldValue(item.key, false);
		}
		console.log(values);
	};

	const onBankChange = async (bankId) => {
		// console.log(bankId);
		// setBankInfoData(bankData.find((x) => x.value === bankId));
		// console.log(bankInfoData);
		// setFieldValue('bankName',bankInfoData.BankNames);
	};
	return (
		<Box sx={{ padding: (theme) => theme.spacing(5) }}>
			<fieldset style={{ border: 'none', padding: '0' }}>
				<Grid container spacing={2}>
					<Grid item md={6} sm={6} xs={12}>
						<SelectInput
							options={bankData}
							// onOptionChange={(e) => {
							// 	onBankChange(e);
							// }}
							name="bankName"
							label="Select Bank: "
						/>
					</Grid>
					<Grid item md={6} sm={6} xs={12}>
						{/* <TextField
							fullWidth
							label="Branch Name"
							placeholder="Branch Name"
							value={branch}
							onChange={handleBranch}
							error={!isText.test(branch)}
							helperText={!isText.test(branch) ? 'This field accepts text only.' : ''}
							required
						/> */}
						<TextInput
							required
							label={branchName.label}
							name={branchName.name}
							sx={{ mb: 2 }}
						/>
					</Grid>
					<Grid item md={6} sm={6} xs={12}>
						<TextInput
							required
							label={accountName.label}
							name={accountName.name}
							sx={{ mb: 2 }}
						/>
					</Grid>
					<Grid item md={6} sm={6} xs={12}>
						<TextInput
							required
							label={accountNumber.label}
							name={accountNumber.name}
							sx={{ mb: 2 }}
						/>
					</Grid>
				</Grid>
			</fieldset>
		</Box>
	);
};

export default BankForm;
