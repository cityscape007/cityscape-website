import { Box } from '@mui/system';

const Divider = () => {
	return (
		<Box
			style={{
				width: '100%',
				height: '25px',
			}}
		>
			<Box
				style={{
					margin: '20px',
					height: '5px',
					backgroundColor: 'rgb(196, 172, 134)',
				}}
			/>
		</Box>
	);
};

export default Divider;
