import {
	Box,
	CircularProgress,
	Paper,
	Stack,
	// eslint-disable-next-line prettier/prettier
	Typography
} from '@mui/material';
import { styled } from '@mui/styles';
import { ErrorMessage, useFormikContext } from 'formik';
import { useEffect, useState } from 'react';
import { membershipUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';

const StyledPaper = styled(Paper, { shouldForwardProp: (prop) => prop !== 'checked' })(({ theme, checked }) => ({
	transition: 'all 0.25s ease-in-out',
	'&:hover': {
		transform: 'scale(1.025)',
	},
	...(checked && {
		border: `1px solid ${theme.palette.primary.main}`,
	}),
}));

const SelectServices = () => {
	const { values, setFieldValue } = useFormikContext();
	const [servicesData, setServicesData] = useState([]);
	const { loading, requestToServerWith, error: requestError } = useAxios();

	console.log(values);

	useEffect(() => {
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: membershipUrls.services,
				method: methods.GET,
			});
			setServicesData(response?.data?.data || []);
		};
		fetchData();
	}, [requestToServerWith]);

	const handleCheckbox = (id) => {
		if (values.services.includes(id)) {
			setFieldValue(
				'services',
				values.services.filter((value) => value !== id)
			);
		} else {
			setFieldValue('services', [...values.services, id]);
		}
	};

	return (
		<Box>
			{!loading && !requestError ? (
				<>
					<Typography color="primary" mb={2}>
						Select Your Services
					</Typography>
					<Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
						{servicesData.map((service) => (
							<StyledPaper
								key={service.serviceId}
								sx={{ position: 'relative', cursor: 'pointer', flex: '0 0 200px' }}
								checked={values.services.includes(service)}
								onClick={() => handleCheckbox(service)}
							>
								<Stack alignItems="center" spacing={2} textAlign="center">
									<img alt={service.title} src={service.featureImage} width="100%" height="120px" />
									<Typography gutterBottom sx={{ p: 1 }} variant="h6" component="div">
										{service.title}
									</Typography>
									{/* <Typography variant="body2" color="text.secondary">
										{service.description}
									</Typography> */}
								</Stack>
							</StyledPaper>
						))}
					</Box>
					<ErrorMessage name="services">
						{(msg) => <span style={{ display: 'block', marginTop: '10px', color: '#c0392b' }}>{msg}</span>}
					</ErrorMessage>
				</>
			) : (
				<CircularProgress />
			)}
		</Box>
	);
};

export default SelectServices;
