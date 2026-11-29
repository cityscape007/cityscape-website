import { Box, Grid, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import AboutUsSvg from '../../../assets/svgs/AboutUsSvg';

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
		marginTop: theme.spacing(5),
		border: `1px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(1),
	},

	menuSection: {
		// padding: theme.spacing(15),
		// backgroundImage: `url(${PastaImage})`,
		// backgroundRepeat: 'no-repeat',
		// backgroundSize: 'cover',
		// backgroundAttachment: 'fixed',
		overflow: 'hidden',
		position: 'relative',
		'&:after': {
			position: 'absolute',
			content: '""',
			// backgroundImage: `url(${PastaImage})`,
			// backgroundColor: '#1D1F22',
			width: '100%',
			height: '100%',
			top: 0,
			bottom: 0,
			left: 0,
			right: 0,
			backgroundAttachment: 'fixed',
			backgroundSize: 'cover',
			opacity: '0.2',
		},
		'&:before': {
			position: 'absolute',
			content: '""',
			// backgroundImage: `url(${PastaImage})`,
			// backgroundColor: '#1D1F22',
			width: '100%',
			height: '100%',
			top: 0,
			bottom: 0,
			left: 0,
			right: 0,
			backgroundAttachment: 'fixed',
			backgroundSize: 'cover',
			opacity: '1',
		},
		'& > *': {
			position: 'relative',
			zIndex: '100',
		},
	},
}));

const MenuSection = ({ menuList }) => {
	const classes = useStyles();
	console.log('menuList', menuList);

	return (
		<section className={classes.menuSection}>
			<Grid container>
				<Grid item xs={12}>
					<Box sx={{ width: '100%', ml: 'auto', position: 'relative' }}>
						<Box
							sx={{
								position: 'absolute',
								top: '0',
								height: '20%',
								opacity: '0.2',
							}}
						>
							<Box>
								<AboutUsSvg />
							</Box>
						</Box>
						{/* <Typography sx={{ mb: 2 }} color="primary.main" fontStyle="italic">
							From Our Menu
						</Typography>
						<Typography sx={{ mb: 4 }} variant="h4">
							Try Our Daily Offers
						</Typography> */}
						<Grid container spacing={4}>
							{menuList?.map((menu) => (
								<Grid item xs={12} md={6}>
									<Box
										sx={{
											display: 'flex',
											alignItems: 'center',
											gap: 2,
											py: 2,
										}}
										key={menu?.title}
									>
										<Box>
											<Grid container spacing={3}>
												{/* <Grid item>
													<Avatar alt={menu?.title} src={menu?.imagePath} sx={{ width: 56, height: 56 }} />
												</Grid> */}
												<Grid item>
													<Typography
														fontWeight="bold"
														variant="h6"
														sx={{
															color: (theme) => ` ${theme.palette.primary.main}`,
															fontWeight: 400,
															letterSpacing: 2,

															// wordWrap: 'break-word',
															// maxWidth: '11rem',
														}}
													>
														{menu?.title}
													</Typography>
													<Typography
														variant="body2"
														color="#fff"
														sx={{
															fontWeight: 400,
														}}
													>
														{menu?.title}
													</Typography>
												</Grid>
											</Grid>
										</Box>
										<Box
											sx={{
												height: '8px',
												border: (theme) => `solid ${theme.palette.primary.main}`,
												borderWidth: '0.5px 0',
												flex: 1,
											}}
										/>
										<Typography fontWeight="bold" color="primary.main" variant="h6">
											{`BDT ${menu?.price}`}
										</Typography>
									</Box>
								</Grid>
							))}
						</Grid>
					</Box>
				</Grid>
			</Grid>
		</section>
	);
};

export default MenuSection;
