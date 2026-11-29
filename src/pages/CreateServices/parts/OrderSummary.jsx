import CheckIcon from '@mui/icons-material/Check';
import {
	Box,
	Divider,
	FormControl,
	Grid,
	List,
	ListItem,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableRow,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { useFormikContext } from 'formik';
import { currencyFormat } from '../../../apis/urls';

const OrderSummary = () => {
	const { values } = useFormikContext();
	// const [bankData, setBankData] = useState([]);
	// const { loading, requestToServerWith, error: requestError } = useAxios();
	console.log(values);
	// useEffect(() => {
	// 	// eslint-disable-next-line no-unused-vars
	// 	const fetchData = async () => {
	// 		const response = await requestToServerWith({
	// 			url: membershipUrls.services,
	// 			method: methods.GET,
	// 		});
	// 		setBankData(response?.data?.data || []);
	// 	};
	// 	fetchData();
	// }, [requestToServerWith]);

	return (
		<FormControl fullWidth sx={{}} component="fieldset" variant="standard">
			<Grid container spacing={2}>
				<Grid xs={6} item>
					<Typography variant="h5" sx={{ pt: 2 }}>
						{values.membershipName}
					</Typography>
					<Typography sx={{ pt: 2 }}>
						{' '}
						Membership Duration{' '}
						<Box component="span" sx={{ color: 'primary.main' }}>
							{values.days}
						</Box>{' '}
						Days{' '}
					</Typography>
					<Typography sx={{ pt: 2 }}> Services</Typography>
					<List
						component="div"
						disablePadding
						sx={{}}
						aria-labelledby="nested-list-subheader"
						// subheader={
						// 	<ListSubheader component="div" id="nested-list-subheader">
						// 		Facility
						// 	</ListSubheader>
						// }
					>
						{values.services.map((service) => (
							<ListItem>
								<CheckIcon sx={{ color: 'primary.main', height: 20 }} />

								<Typography variant="body2" color="'primary.main">
									{service.title}
								</Typography>
							</ListItem>
						))}
					</List>
				</Grid>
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
									<TableCell align="left">Tax (Calculated at Tax Rate 0%)</TableCell>
									<TableCell align="right">{currencyFormat(values.totalPrice * 0.0)}</TableCell>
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
			</Grid>
		</FormControl>
	);
};

export default OrderSummary;
