/* eslint-disable prettier/prettier */
import CheckIcon from '@mui/icons-material/Check';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
	Box,
	Card,
	CardActions,
	CardContent,
	CardHeader,
	CardMedia,
	Collapse,
	IconButton,
	ListItem,
	ListItemIcon,
	styled,
	Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useState } from 'react';
import { withSnackbar } from '../../../hoc/SnackbarHOC';

const ExpandMore = styled((props) => {
	const { expand, ...other } = props;
	// eslint-disable-next-line react/jsx-props-no-spreading
	return <IconButton {...other} />;
})(({ theme, expand }) => ({
	transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
	marginLeft: 'auto',
	transition: theme.transitions.create('transform', {
		duration: theme.transitions.duration.shortest,
	}),
}));

const useStyles = makeStyles((theme) => ({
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
		// border: `10px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(0.5),
	},
	modal: {
		position: 'absolute',
		top: '50%',
		left: '50%',
		transform: 'translate(-50%, -50%)',
		width: '40%',
		backgroundColor: '#121D20',
		border: '2px solid #000',
		boxShadow: 24,
		padding: theme.spacing(4),
	},
	headerSection: {
		backgroundSize: 'cover',
		padding: theme.spacing(20, 10),
		textAlign: 'center',
		// position: 'relative',
	},
}));
const AllServices = ({ membership }) => {
	const classes = useStyles();
	console.log(classes);
	const [expanded, setExpanded] = useState('');
	const handleExpandClick = (title) => {
		setExpanded(expanded === title ? '' : title);
	};
	return (
		<><Typography variant="h6" textAlign="center" mb={2} sx={{ pb: 3, pt: 3 }}>
				Services
			</Typography>
			<Box
				sx={{
					display: 'inline-flex',
					flexWrap: 'wrap',
					gap: 2,
					mx: 'auto',
					width: '100%',
					justifyContent: 'space-between',
				}}
			>

				{membership?.service?.map((service) => (
					<Card key={service?.title} sx={{ flexBasis: 300 }}>
						<CardHeader title={service?.title}   titleTypographyProps={{variant:'h6' }} />
						<CardMedia component="img" height="194" image={service.featureImage} alt="Paella dish" />
						<CardContent>
							<Typography variant="body2" color="text.secondary" sx={{
        display: '-webkit-box',
        overflow: 'hidden',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: 3,
    }}>
								{service?.description}
							</Typography>
						</CardContent>
						<CardActions disableSpacing>
							<ExpandMore
								expand={expanded === service?.title}
								onClick={() => handleExpandClick(service?.title)}
								aria-expanded={expanded}
								aria-label="show more"
							>
								<ExpandMoreIcon />
							</ExpandMore>
						</CardActions>
						<Collapse orientation="vertical" in={expanded === service?.title}>
							<CardContent>
								<Typography variant="h6" color="primary">
									Features:
								</Typography>
								{service.features.map((feature) => (
									<ListItem>
										<ListItemIcon>
											<CheckIcon sx={{ color: 'primary.main', height: 20 }} />
										</ListItemIcon>
										<Typography variant="body2" color="'primary.main">
											{feature.title}
										</Typography>
									</ListItem>
								))}
								<Typography variant="h6" color="primary">
									Facilities:
								</Typography>
								{service.facility.map((facility) => (
									<ListItem>
										<ListItemIcon>
											<CheckIcon sx={{ color: 'primary.main', height: 20 }} />
										</ListItemIcon>
										<Typography variant="body2" color="'primary.main">
											{facility.title}
										</Typography>
									</ListItem>
								))}
							</CardContent>
						</Collapse>
					</Card>
				))}
			</Box></>
	
	);
};
export default withSnackbar(AllServices);
