import { Box } from '@mui/material';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles((theme) => ({
	button: {
		position: 'relative',
		display: 'inline-block',
		width: 'auto',
		height: 'auto',
		backgroundColor: 'transparent',
		border: 'none',
		cursor: 'pointer',
		minWidth: '150px',
		padding: 0,

		'&:hover': {
			'&:before': {
				width: '100%',
			},
		},
		'&:before': {
			content: '""',
			position: 'absolute',
			backgroundColor: theme.palette.primary.main,
			top: '0',
			bottom: '0',
			left: '0',
			height: '100%',
			width: '0%',
			transition: '0.3s ease-out',
		},

		'& span': {
			position: 'relative',
			display: 'inline-block',
			fontSize: '14px',
			fontWeight: 'bold',
			letterSpacing: '2px',
			textTransform: 'uppercase',
			top: '0',
			left: '0',
			width: '100%',
			padding: '8px 12px',
			transition: '0.3s',
			color: theme.palette.primary.main,
			border: `1.40px solid ${theme.palette.primary.main}`,

			'&:hover': {
				color: theme.palette.secondary.main,
				transition: '0.2s 0.1s',
			},
		},
	},
}));

// eslint-disable-next-line no-unused-vars
const StyledButton = ({ children, ...props }) => {
	const classes = useStyles();

	return (
		// eslint-disable-next-line react/jsx-props-no-spreading
		<Box component="button" className={classes.button} {...props}>
			<span>{children}</span>
		</Box>
	);
};

export default StyledButton;
