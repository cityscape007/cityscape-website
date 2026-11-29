import { Box, Card, CardContent, Divider, Grid, Tab, Tabs, Typography } from '@mui/material';
import { makeStyles, styled } from '@mui/styles';
import React from 'react';

import Slider from '@mui/material/Slider';
import PropTypes from 'prop-types';

import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CrisisAlertIcon from '@mui/icons-material/CrisisAlert';
import StyledButton from '../../components/atoms/StyledButton';

// const style = {};

const useStyles = makeStyles((theme) => ({
	icon: {
		fill: `${theme.palette.primary.main} !important`,
		borderRadius: 0,
	},
	color: {
		color: `${theme.palette.primary.main} !important`,
	},

	headerSection: {
		backgroundSize: 'cover',
		padding: theme.spacing(20, 10),
		textAlign: 'center',
		// position: 'relative',
	},
	regFormSection: {
		padding: theme.spacing(20, 10),
		backgroundColor: '#1D1F22',
	},
	button: {
		color: '#fff !important',
		backgroundImage: `linear-gradient(90deg, #121D20 0%,#121D20 50%,${theme.palette.primary.main} 50%,${theme.palette.primary.main} 100%)`,
		backgroundSize: '200%',
		transition: 'background-position .3s cubic-bezier(.47, .1, 1, .63), color .2s linear !important',
		transitionDelay: '0.0s, 0.15s !important',
		borderRadius: '0 !important',
		padding: `${theme.spacing(0.5, 3)} !important`,
		'&:hover': {
			color: '#272838 !important',
			backgroundPosition: '-100% 100%',
		},
	},
	button__container: {
		border: `1px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(0.5),
	},
	modal: {
		position: 'absolute',
		top: '50%',
		left: '50%',
		transform: 'translate(-50%, -50%)',
		width: 400,
		backgroundColor: '#121D20',
		border: '2px solid #000',
		boxShadow: 24,
		padding: theme.spacing(4),
		textAlign: 'center',
	},
}));

const PrettoSlider = styled(Slider)({
	color: '#52af77',
	height: 8,
	'& .MuiSlider-track': {
		border: 'none',
	},
	'& .MuiSlider-thumb': {
		height: 12,
		width: 12,

		border: '2px solid currentColor',
		'&:focus, &:hover, &.Mui-active, &.Mui-focusVisible': {
			boxShadow: 'inherit',
		},
		'&:before': {
			display: 'none',
		},
	},
	'& .MuiSlider-valueLabel': {
		lineHeight: 1.2,
		fontSize: 12,
		background: 'unset',
		padding: 0,
		width: 20,
		height: 20,
		borderRadius: '50% 50% 50% 0',
		backgroundColor: '#C4AC86',
		transformOrigin: 'bottom left',
		transform: 'translate(50%, -100%) rotate(-45deg) scale(0)',
		'&:before': { display: 'none' },
		'&.MuiSlider-valueLabelOpen': {
			transform: 'translate(50%, -100%) rotate(-45deg) scale(1)',
		},
		'& > *': {
			transform: 'rotate(45deg)',
		},
	},
});

const TabPanel = (props) => {
	const { children, value, index, ...other } = props;

	return (
		<div
			role="tabpanel"
			hidden={value !== index}
			id={`vertical-tabpanel-${index}`}
			aria-labelledby={`vertical-tab-${index}`}
			style={{ width: '100%' }}
			// eslint-disable-next-line react/jsx-props-no-spreading
			{...other}
		>
			{value === index && (
				<Box sx={{ p: 3 }}>
					<Typography>{children}</Typography>
				</Box>
			)}
		</div>
	);
};

TabPanel.propTypes = {
	// eslint-disable-next-line react/require-default-props
	children: PropTypes.node,
	index: PropTypes.number.isRequired,
	value: PropTypes.number.isRequired,
};

const investmentSlot = [
	{
		value: 5,
		label: '5 Lac',
	},
	{
		value: 10,
		label: '10 Lac',
	},
	{
		value: 25,
		label: '25 Lac',
	},
	{
		value: 50,
		label: '50 Lac',
	},
	{
		value: 100,
		label: '100 Lac',
	},
];

const yearSlot = [
	{
		value: 1,
		label: '1 y',
	},
	{
		value: 2,
		label: '2',
	},
	{
		value: 3,
		label: '3',
	},
	{
		value: 5,
		label: '5 ',
	},
	{
		value: 10,
		label: '10',
	},
];

const expectedReturnSlot = [
	{
		value: 0,
		label: '0 %',
	},
	{
		value: 5,
		label: '5 %',
	},
	{
		value: 8,
		label: '8 %',
	},
	{
		value: 10,
		label: '10 %',
	},
	{
		value: 12,
		label: '12 %',
	},
	{
		value: 15,
		label: '15 %',
	},
	{
		value: 20,
		label: '20 %',
	},
	{
		value: 25,
		label: '25 %',
	},
];

function valuetext(value2) {
	return `${value2} Lac`;
}

const InvestmentCalculatorPage = () => {
	const classes = useStyles();
	const [value, setValue] = React.useState(0);
	const [investmentAmount, setInvestmentAmount] = React.useState(5);
	const [year, setYear] = React.useState(3);
	const [expectedReturn, setExpectedReturn] = React.useState(5);

	const handleChange = (event, newValue) => {
		setValue(newValue);
	};
	const handleInvestmentAmountChange = (event, newValue) => {
		setInvestmentAmount(newValue);
	};
	const handleYearChange = (event, newValue) => {
		setYear(newValue);
	};
	const handleExpectedReturnChange = (event, newValue) => {
		setExpectedReturn(newValue);
	};

	return (
		<section className={classes.headerSection}>
			<Typography variant="h1" fontWeight="bolder" className={[classes.slide__slogan, 'stroke-text'].join(' ')}>
				Investment Calculator
			</Typography>
			<Grid container spacing={2}>
				<Grid item xs={6}>
					<Card sx={{ width: '100%' }}>
						<CardContent>
							<Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
								<Tabs value={value} onChange={handleChange} aria-label="basic tabs example" centered>
									<Tab icon={<AttachMoneyIcon />} iconPosition="start" label="I WANT TO INVEST" />
									<Tab icon={<CrisisAlertIcon />} iconPosition="start" label="I KNOW MY GOAL" />
								</Tabs>
							</Box>
							<TabPanel value={value} index={0}>
								<Grid container>
									<Grid
										container
										direction="row"
										justifyContent="space-between"
										alignItems="flex-end"
										item
										xs={12}
										sx={{ py: 3 }}
									>
										<Grid item xs={6}>
											<Typography
												variant="subtitle2"
												component="subtitle2"
												style={{
													textAlign: 'left',
												}}
											>
												Investment Amount in
											</Typography>
										</Grid>
										<Grid item xs={6}>
											<Typography
												variant="h5"
												component="h5"
												style={{
													color: '#C4AC86',
													textDecoration: 'underline',
													textDecorationStyle: 'dotted',
													textAlign: 'right',
												}}
											>
												{investmentAmount} Lac
											</Typography>
										</Grid>
										<Divider />
									</Grid>

									<Grid item xs={12}>
										<PrettoSlider
											aria-label="Investment Amount"
											defaultValue={5}
											getAriaValueText={valuetext}
											onChange={handleInvestmentAmountChange}
											step={null}
											marks={investmentSlot}
											valueLabelDisplay="on"
										/>
									</Grid>

									<Grid
										container
										direction="row"
										justifyContent="space-between"
										alignItems="flex-end"
										item
										xs={12}
										sx={{ py: 3 }}
									>
										<Grid item xs={6}>
											<Typography
												variant="h6"
												component="h6"
												style={{
													textAlign: 'left',
												}}
											>
												No. of Years
											</Typography>
										</Grid>
										<Grid item xs={6}>
											<Typography
												variant="h5"
												component="h5"
												style={{
													color: '#C4AC86',
													textDecoration: 'underline',
													textDecorationStyle: 'dotted',
													textAlign: 'right',
												}}
											>
												{year} Year{year > 1 ? 's' : ''}
											</Typography>
										</Grid>
									</Grid>
									<Divider />
									<Grid item xs={12}>
										<PrettoSlider
											aria-label="Investment Amount"
											defaultValue={5}
											getAriaValueText={valuetext}
											onChange={handleYearChange}
											step={null}
											marks={yearSlot}
											min={1}
											max={10}
											valueLabelDisplay="on"
										/>
									</Grid>
									<Grid
										container
										direction="row"
										justifyContent="space-between"
										alignItems="flex-end"
										item
										xs={12}
										sx={{ py: 3 }}
									>
										<Grid item xs={6}>
											<Typography
												variant="h6"
												component="h2"
												style={{
													textAlign: 'left',
												}}
											>
												Expected of Return
											</Typography>
										</Grid>
										<Grid item xs={6} justify="flex-end">
											<Typography
												variant="h5"
												component="h5"
												style={{
													color: '#C4AC86',
													textDecoration: 'underline',
													textDecorationStyle: 'dotted',
													textAlign: 'right',
												}}
											>
												{expectedReturn} %
											</Typography>
										</Grid>
									</Grid>
									<Grid item xs={12}>
										<PrettoSlider
											valueLabelDisplay="auto"
											aria-label="pretto slider"
											onChange={handleExpectedReturnChange}
											defaultValue={5}
											marks={expectedReturnSlot}
											min={0}
											max={25}
										/>
									</Grid>
									<Grid item xs={12} sx={{ py: 5 }}>
										<StyledButton
										// onClick={() => {
										// 	placeDetailsClick(place);
										// }}
										>
											Calculate
										</StyledButton>
									</Grid>
								</Grid>
							</TabPanel>
							<TabPanel value={value} index={1}>
								TT
							</TabPanel>
						</CardContent>
					</Card>
				</Grid>
				<Grid item xs={4}>
					xs=4
				</Grid>
			</Grid>
		</section>
	);
};

export default InvestmentCalculatorPage;
