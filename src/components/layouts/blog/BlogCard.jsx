import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import { Box, IconButton, Paper, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useNavigate } from 'react-router-dom';

const LINES_TO_SHOW = 4;
const useStyles = makeStyles((theme) => ({
	blogSection: {
		textAlign: 'center',
	},
	card: {},
	card__button: {
		backgroundColor: 'transparent',
		border: `1px solid ${theme.palette.primary.main} !important`,
	},
	card__icon: {
		color: theme.palette.primary.main,
	},
	oneLineEllipsis: {
		overflow: 'hidden',
		textOverflow: 'ellipsis',
		display: '-webkit-box',
		'-webkit-line-clamp': 1,
		'-webkit-box-orient': 'vertical',
	},
	multiLineEllipsis: {
		overflow: 'hidden',
		textOverflow: 'ellipsis',
		display: '-webkit-box',
		'-webkit-line-clamp': LINES_TO_SHOW,
		'-webkit-box-orient': 'vertical',
	},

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
		margin: theme.spacing(5, 0),
		border: `1px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(1),
	},
}));
const BlogCard = ({ blog }) => {
	const classes = useStyles();
	const navigateTo = useNavigate();

	const blogDetailsClick = () => {
		navigateTo(`/blogdetails/${blog.blogId}`);
	};
	return (
		<Paper
			textAlign="left"
			sx={{
				display: 'flex',
				flexDirection: 'column',
				flex: '0 1 320px',
				overflow: 'hidden',
			}}
		>
			<Box
				sx={{
					flex: 2,
				}}
			>
				<img src={blog.featureImage} alt="blogImageOne" width="100%" height="100%" />
			</Box>
			<Box
				sx={{
					padding: 3,
					flex: 1,
					bgcolor: 'secondary.main',
				}}
			>
				<Box
					sx={{
						display: 'flex',
						alignItems: 'center',
						gap: 2,
						mb: 2,
					}}
				>
					<Typography color="primary.main">{blog.publishedDate}</Typography>
					<Box
						sx={{
							bgcolor: 'primary.main',
							width: '10px',
							height: '10px',
							borderRadius: '2px',
							transform: 'rotate(45deg)',
						}}
					/>
					<Typography color="primary.main">{blog.category}</Typography>
				</Box>
				<Typography className={classes.multiLineEllipsis} align="left" variant="h6" fontWeight="bold" fontSize="25">
					{blog.title}
				</Typography>
				<Typography className={classes.multiLineEllipsis} align="left" variant="subtitle2">
					{blog.summary}
				</Typography>
				<Box
					sx={{
						position: 'relative',
						mt: 2,
						display: 'flex',
						justifyContent: 'flex-end',
						'&:after': {
							position: 'absolute',
							content: '""',
							width: '30%',
							height: '1px',
							top: '50%',
							transform: 'translateY(-50%)',
							left: 0,
							bgcolor: 'primary.main',
						},
					}}
				>
					<IconButton
						variant="outlined"
						sx={{
							ml: 'auto',
						}}
						aria-label="delete"
						className={classes.card__button}
						onClick={() => {
							blogDetailsClick(blog);
						}}
					>
						<ArrowForwardOutlinedIcon className={classes.card__icon} />
					</IconButton>
				</Box>
			</Box>
		</Paper>
	);
};
export default BlogCard;
