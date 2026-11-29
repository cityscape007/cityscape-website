/* eslint-disable no-nested-ternary */
import { Box, Divider, Grid } from '@mui/material';
import LifestylePattarnSVG from '../../assets/svgs/LifestylePattarnSVG';
// import { Parallax, ParallaxLayer } from '@react-spring/parallax';

// import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
/* eslint-disable react/jsx-props-no-spreading */
// const useStyles = makeStyles((theme) => ({
// 	scrollText: {
// 		fontSize: '1.5rem',
// 		border: `1px solid ${theme.palette.primary.main}`,
// 	},

// 	background: {
// 		backgroundColor: '#FFF9F2',
// 		// background: 'linear-gradient(#e66465, #9198e5)',
// 		position: 'absolute',
// 		top: '0',
// 		bottom: '0',
// 		right: '0',
// 		left: '0',
// 		width: '100vw',
// 		height: '100vh',
// 		overflow: 'hidden',
// 	},
// 	card: {
// 		display: 'flex',
// 		justifyContent: 'center',
// 		alignItems: 'center',
// 		fontSize: '1.25rem',
// 		height: '10rem',
// 		width: '25%',
// 		textAlign: 'center',
// 		borderRadius: '10px',
// 	},
// }));
const About = () => (
	// const styles = useStyles();

	// useEffect(() => {
	// 	if (!parallaxRef.current || !parallaxRef.current.container) return;
	// 	parallaxRef.current.container.onscroll = onScroll;
	// });
	// const ref = useRef();

	<Box sx={{ backgroundColor: 'background.default1', alignItems: 'center' }}>
		<Box
			sx={{
				display: { xs: 'none', sm: 'block' },
				position: 'absolute',
				top: '-22px',
				left: '0px',
			}}
		>
			<LifestylePattarnSVG />
		</Box>

		<Grid container spacing={7} sx={{}} direction={{ sm: 'row', xs: 'column' }}>
			<Grid
				item
				xs={12}
				sm={6}
				sx={{
					textAlign: { xs: '-webkit-center', sm: '-webkit-right' },
					alignSelf: 'center',
				}}
			>
				<Box
					sx={{
						width: { xs: '100%', sm: '50%' },
						//width: '50%',
						textAlign: '-webkit-right',
					}}
				>
					{/* <Typography
						variant="h3"
						sx={{
							textAlign: 'center',
							fontWeight: '500',
							color: 'text.dark',
						}}
					>
						LUXURY FOR THE SOUL
					</Typography> */}
					<h1 className="font-sans text-center md:text-6xl  text-2xl font-light">
						LUXURY FOR THE
					</h1>
					<h1
						style={{ paddingTop: '20px' }}
						className="font-sans text-center md:text-6xl  text-2xl font-light"
					>
						SOUL
					</h1>
					<Divider
						variant="middle"
						sx={{
							textAlign: 'center',
							paddingTop: { sm: '60px', xs: '10px' },
							'&::before, &::after': {
								borderColor: 'primary.main',
							},
							color: 'text.primary',
						}}
					/>
					<Box
						sx={{
							paddingTop: '60px',
							marginLeft: { xs: '10px' },
							marginRight: { xs: '10px' },
						}}
						className="text-xl  font-serif pt-4 text-gray-300 text-justify"
					>
						We are a global home for a global community of like-minded people
						seeking connection, inspiration and a better future together. Our
						experience is powered by music, wellness, art, adventure, food,
						learning and giving back. Through these pillars, we craft magical
						worlds in which strangers become friends and friends become family.
					</Box>

					{/* <Typography
						sx={{
							textAlign: 'left',
							paddingTop: '30px',
							fontSize: '14pt',
							letterSpacing: '1px',
							fontWeight: '400',
							alignSelf: 'center',
							color: 'text.primary',
						}}
					>
						We are a global home for a global community of like-minded people
						seeking connection, inspiration and a better future together. Our
						experience is powered by music, wellness, art, adventure, food,
						learning and giving back. Through these pillars, we craft magical
						worlds in which strangers become friends and friends become family.
					</Typography> */}
				</Box>
			</Grid>
			<Grid item xs={12} sm={6}>
				<img
					// width="80%"
					height="700px"
					width="90%"
					src="./MicrosoftTeams-image (7).png"
					alt="ss"
					style={{
						display: { xs: 'block', sm: 'none' },
						paddingTop: '20px',
						marginLeft: 'auto',
						marginRight: 'auto',
					}}
				/>
			</Grid>
			{/* <Grid item xs={12} sm={6 } > 
				<img
					// width="80%"
					height="700px"
					width="60%"
					src="./happyness.jpeg"
					alt="ss"
				/>
			</Grid> */}
		</Grid>
	</Box>
);
export default About;
