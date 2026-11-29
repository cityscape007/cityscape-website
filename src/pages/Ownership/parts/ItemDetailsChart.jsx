import { Box, Button, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import MapPage from '../../Map/MapPage';

// const data = [
// 	{ name: 'Jan', price: 20 },
// 	{ name: 'Feb', price: 22 },
// 	{ name: 'Mar', price: 17 },
// 	{ name: 'Apr', price: 19 },
// 	{ name: 'May', price: 25 },
// 	{ name: 'Jun', price: 21 },
// 	{ name: 'Jul', price: 20 },
// 	{ name: 'Aug', price: 18 },
// 	{ name: 'Sep', price: 23 },
// 	{ name: 'Oct', price: 15 },
// 	{ name: 'Nov', price: 24 },
// 	{ name: 'Dec', price: 20 },
// ];

const useStyles = makeStyles((theme) => ({
	button: {
		color: '#fff !important',
		backgroundImage: `linear-gradient(90deg, #121D20 0%,#121D20 50%,${theme.palette.primary.main} 50%,${theme.palette.primary.main} 100%)`,
		backgroundSize: '200%',
		transition: 'background-position .3s cubic-bezier(.47, .1, 1, .63), color .2s linear !important',
		transitionDelay: '0.0s, 0.15s !important',
		borderRadius: '0 !important',
		padding: `${theme.spacing(1, 3)} !important`,
		// outline: `1px solid ${theme.palette.primary.main} !important`,
		outlineOffset: '10px',
		'&:hover': {
			color: '#272838 !important',
			backgroundPosition: '-100% 100%',
		},
	},
	button__container: {
		margin: theme.spacing(2, 0),
		border: `1px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(1),
	},
}));

const ItemDetailsChart = () => {
	const classes = useStyles();

	return (
		<>
			<Typography my={10} textAlign="center" variant="h3">
				Buy Property
			</Typography>

			<Box container maxWidth="lg" columnSpacing={4} sx={{ margin: '0 auto' }}>
				<MapPage />
			</Box>
			<Box sx={{ display: 'flex', justifyContent: 'center' }}>
				<Box className={classes.button__container}>
					<Button className={classes.button}>Buy Now</Button>
				</Box>
			</Box>
		</>
	);
};

export default ItemDetailsChart;
