/* eslint-disable no-nested-ternary */
import { alpha, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useState } from 'react';
import ClubImage from '../../assets/images/Floor.jpeg';

// const mapArray = [
// 	[0, 1, 2, 3, 4],
// 	[0, 1, 2, 3, 4],
// 	[0, 1, 2, 3, 4],
// 	[0, 1, 2, 3, 4],
// ];

const useStyles = makeStyles(() => ({
	image: {
		opacity: 0.2,
	},
	box: {
		position: 'absolute',

		display: 'grid',
		gridTemplateColumns: 'repeat(40, 1fr)',
		// gridTemplateRows: 'repeat(10, 50px)',

		inset: 0,
		// gridAutoRows: '50px',

		// height: 'calc(100vw * 4 / 6)',
		// $row: 'calc(100% / 4)',
		// $column: 'calc(100% / 6)',
		// gridTemplateRows: '$row $row $row $row',
		// gridTemplateColumns: '$column $column $column $column $column $column',

		'& > *': {
			background: 'transparent',
			border: '1px solid black',
			transition: 'transform 0.5s ease',

			'&:hover': {
				boxShadow: '0 10px 10px white',
				transform: 'translateY(-0.25em)',
			},
		},
	},
}));

const MapPage = () => {
	console.log('map!');
	const [selected, setSelected] = useState([]);
	const [booked] = useState([50, 51, 52, 53, 54, 55, 56, 57]);
	const [notAvailable] = useState([60, 61, 62, 63, 64, 65, 66, 67]);

	const classes = useStyles();

	return (
		<Box sx={{ width: '100%' }}>
			<img
				className={classes.image}
				src={ClubImage}
				alt="hello"
				width="100%"
				height="100%"
				style={{ position: 'relative', objectFit: 'cover' }}
			/>
			<Box className={classes.box}>
				{Array.from({ length: 1000 }, (_, i) => i + 1).map((el) => (
					<Box
						sx={{
							bgcolor: selected.includes(el)
								? `${alpha('#2ecc71', 0.5)}`
								: booked.includes(el)
								? `${alpha('#f1c40f', 0.5)}`
								: notAvailable.includes(el)
								? `${alpha('#e74c3c', 0.5)}`
								: 'transparent',
							pointerEvents: booked.includes(el) || notAvailable.includes(el) ? 'none' : 'auto',
						}}
						onClick={() => setSelected(selected.includes(el) ? selected.filter((d) => d !== el) : [...selected, el])}
					/>
				))}
			</Box>
		</Box>
	);
};

export default MapPage;
