import { Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import PropTypes from 'prop-types';

const useStyles = makeStyles((theme) => ({
	styledHeader: {
		position: 'relative',
		display: 'inline-block',
		padding: '0 20px 20px 20px',
		fontWeight: '300',
		'&:before': {
			content: '""',
			position: 'absolute',
			left: 0,
			bottom: 0,
			width: '100%',
			height: '0.5px',
			backgroundColor: theme.palette.primary.main,
			transform: 'scaleX(0)',
			transition: `transform 2000ms ${theme.transitions.easing.easeInOut}`,
		},
		'&:after': {
			content: '""',
			position: 'absolute',
			left: '50%',
			bottom: '-5px',
			width: '7px',
			height: '7px',
			backgroundColor: theme.palette.primary.main,
			outline: `2px solid ${theme.palette.primary.main}`,
			outlineOffset: '2px',
			transform: 'rotate(45deg) translateX(-50%)',
		},
	},
}));

const AnimatedHeader = ({ inView, label }) => {
	const classes = useStyles();
	return (
		<Typography
			variant="h6"
			letterSpacing={2}
			sx={{
				mb: 5,
				'&:before': {
					transform: inView ? 'scaleX(1)' : 'scaleX(0)',
				},
				fontWeight: 500,
			}}
			className={classes.styledHeader}
		>
			{label}
		</Typography>
	);
};

AnimatedHeader.propTypes = {
	label: PropTypes.string.isRequired,
	inView: PropTypes.bool.isRequired,
};

export default AnimatedHeader;
