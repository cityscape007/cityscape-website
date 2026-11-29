import { Box, Typography } from '@mui/material';
import React from 'react';
import Iframe from 'react-iframe';

const AgreementPaper = () => (
	<Box sx={{ padding: (theme) => theme.spacing(5) }}>
		<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
			<Box mb={4}>
				<Typography variant="h4" fontWeight="bold" sx={{ marginLeft: '70px' }}>
					Your Potential Agreement Paper
				</Typography>
				<br />
				<Typography sx={{ color: '#B2B7BA', marginLeft: '70px' }}>Given your Valuable Information</Typography>
			</Box>
		</Box>
		<Box
			sx={{
				marginLeft: '70px',
			}}
		>
			<Iframe
				url="./Membership%20Form%20(Individual).pdf"
				width="1040px"
				height="920px"
				id=""
				className=""
				display="block"
				position="relative"
			/>
		</Box>
	</Box>
);

export default AgreementPaper;
