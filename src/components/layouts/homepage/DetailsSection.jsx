import { alpha, Box, Grid, Typography } from '@mui/material';
import Button from '@mui/material/Button';
import { makeStyles } from '@mui/styles';
import { useInView } from 'react-intersection-observer';
import ServiceImage4 from '../../../assets/images/accomendation.jpeg';
import ServiceImage2 from '../../../assets/images/gyym.jpg';
import ServiceImage1 from '../../../assets/images/res.jpg';
import ServiceImage5 from '../../../assets/images/rooftop.jpg';
import ServiceImage3 from '../../../assets/images/welln.jpg';
import AnimatedHeader from '../../atoms/AnimatedHeader';
import HomeDetailsData from './HomeDetailsData';

const useStyles = makeStyles((theme) => ({
	section: {
		position: 'relative',
		padding: theme.spacing(10, 10),
		// background: 'red',
	},
}));

const DetailsSection = () => {
	const classes = useStyles();
	const { ref, inView } = useInView({
		threshold: 1,
	});
	return (
		<section className={classes.section}>
			<Box ref={ref} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
				<AnimatedHeader inView={inView} label="Deep Dive Into Services" />
			</Box>
			<Grid container>
				{/* row start */}
				<Grid item order={{ xs: 1, sm: 1 }} sm={6} xs={12} sx={{ overflow: 'hidden' }}>
					<Box
						component="img"
						sx={{
							objectFit: 'cover',
							order: { xs: 1, sm: 3 },
							width: '100%',
							height: '100%',
							transition: 'transform 0.5s',

							'&:hover': { transform: 'scale(1.2)' },
						}}
						src={ServiceImage1}
						alt="sectionImg1"
					/>
				</Grid>

				<Grid
					order={{ xs: 2, sm: 2 }}
					item
					md={6}
					sm={6}
					xs={12}
					sx={{
						bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.5),
						p: 6,
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'center',
						gap: 2,
					}}
				>
					{HomeDetailsData.map((data) => (
						<Typography
							sx={{
								marginTop: '-10px',
							}}
							variant="body2"
							letterSpacing={4}
						>
							{data.serviceType1}
							<Typography variant="h4" letterSpacing={2}>
								{data.title1}
							</Typography>

							<Typography
								sx={{
									letterSpacing: 2,
									fontSize: '0.875rem',
									opacity: 'inherit',
								}}
							>
								{data.Desc1} 
							</Typography>
						</Typography>
					))}

					<span
						style={{
							borderColor: '#b8b09c',
							height: '3px !important',
							borderTopWidth: '1px !important',
							borderTop: '1px solid #ebebeb',
							display: 'flex',
							position: 'relative',
							top: '12%',
							width: '70%',
						}}
					/>
					<a href="/zonedetails/953A5821-050F-4CC7-BCF8-D3EAB5F2D144" target>
						<Button
							sx={{
								// marginBottom: '30px',
								marginLeft: '75%',
								letterSpacing: 1,
								fontSize: '0.875rem',
								opacity: 'inherit',
								display: 'inline-block',
								color: '#333333',
								cursor: 'pointer',
								lineHeight: '15px',
								padding: '1px 6px ',
								// aspectRatio: 16 / 9,
								transition: 'all 400ms',
							}}
							variant="contained"
						>
							SEE SERVICE
						</Button>
					</a>
				</Grid>
				{/* row end */}

				{/* row start */}
				<Grid
					order={{ xs: 4, sm: 3 }}
					item
					md={6}
					sm={6}
					xs={12}
					sx={{
						bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.5),
						p: 4,
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'center',
						gap: 2,
					}}
				>
					{HomeDetailsData.map((data) => (
						<Typography
							sx={{
								marginTop: '-10px',
							}}
							variant="body2"
							letterSpacing={4}
						>
							{data.serviceType2}
							<Typography variant="h4" letterSpacing={2}>
								{data.title2}
							</Typography>
							<Typography
								sx={{
									letterSpacing: 2,
									fontSize: '0.875rem',
									opacity: 'inherit',
								}}
							>
								{data.Desc2}
							</Typography>
						</Typography>
					))}

					<span
						style={{
							borderColor: '#b8b09c',
							height: '3px !important',
							borderTopWidth: '1px !important',
							borderTop: '1px solid #ebebeb',
							// marginTop: '-10px',
							display: 'flex',
							position: 'relative',
							top: '10%',
							width: '70%',
						}}
					/>
					<a href="/zonedetails/E4461A95-D343-4DF3-92C3-18F135DB8133" target>
						<Button
							sx={{
								// marginBottom: '30px',
								marginLeft: '75%',
								letterSpacing: 1,
								fontSize: '0.875rem',
								opacity: 'inherit',
								display: 'inline-block',
								color: '#333333',
								cursor: 'pointer',
								lineHeight: '15px',
								padding: '1px 6px ',
								// aspectRatio: 16 / 9,
								transition: 'all 400ms',
							}}
							variant="contained"
						>
							SEE SERVICE
						</Button>
					</a>
				</Grid>
				<Grid item order={{ xs: 3, sm: 4 }} md={6} sm={6} xs={12} sx={{ overflow: 'hidden' }}>
					<Box
						component="img"
						sx={{
							objectFit: 'cover',
							width: '100%',
							height: '100%',
							transition: 'transform 0.5s',

							'&:hover': { transform: 'scale(1.2)' },
						}}
						src={ServiceImage2}
						alt="sectionImg1"
					/>
				</Grid>
				{/* row end */}

				{/* row start */}
				<Grid item order={{ xs: 5, sm: 5 }} md={6} sm={6} xs={12} sx={{ overflow: 'hidden' }}>
					<Box
						component="img"
						sx={{
							objectFit: 'cover',
							width: '100%',
							height: '100%',
							transition: 'transform 0.5s',

							'&:hover': { transform: 'scale(1.2)' },
						}}
						src={ServiceImage3}
						alt="sectionImg1"
					/>
				</Grid>
				<Grid
					order={{ xs: 6, sm: 6 }}
					item
					md={6}
					sm={6}
					xs={12}
					sx={{
						bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.5),
						p: 4,
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'center',
						gap: 2,
					}}
				>
					{HomeDetailsData.map((data) => (
						<Typography
							sx={{
								marginTop: '-10px',
							}}
							variant="body2"
							letterSpacing={4}
						>
							{data.serviceType3}
							<Typography variant="h4" letterSpacing={2}>
								{data.title3}
							</Typography>
							<Typography
								sx={{
									letterSpacing: 2,
									fontSize: '0.875rem',
									opacity: 'inherit',
								}}
							>
								{data.Desc3}
							</Typography>
						</Typography>
					))}

					<span
						style={{
							borderColor: '#b8b09c',
							height: '3px !important',
							borderTopWidth: '1px !important',
							borderTop: '1px solid #ebebeb',
							// marginTop: '-10px',
							display: 'flex',
							position: 'relative',
							top: '10%',
							width: '70%',
						}}
					/>
					<a href="/zonedetails/E4461A95-D343-4DF3-92C3-18F135DB8133" target>
						<Button
							sx={{
								// marginBottom: '30px',
								marginLeft: '75%',
								letterSpacing: 1,
								fontSize: '0.875rem',
								opacity: 'inherit',
								display: 'inline-block',
								color: '#333333',
								cursor: 'pointer',
								lineHeight: '15px',
								padding: '1px 6px ',
								// aspectRatio: 16 / 9,
								transition: 'all 400ms',
							}}
							variant="contained"
						>
							SEE SERVICE
						</Button>
					</a>
				</Grid>
				{/* row end */}

				{/* row start */}
				<Grid
					item
					order={{ xs: 8, sm: 7 }}
					md={6}
					sm={6}
					xs={12}
					sx={{
						bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.5),
						p: 4,
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'center',
						gap: 2,
					}}
				>
					{HomeDetailsData.map((data) => (
						<Typography
							sx={{
								marginTop: '-10px',
							}}
							variant="body2"
							letterSpacing={4}
						>
							{data.serviceType4}
							<Typography variant="h4" letterSpacing={2}>
								{data.title4}
							</Typography>
							<Typography
								sx={{
									letterSpacing: 2,
									fontSize: '0.875rem',
									opacity: 'inherit',
								}}
							>
								{data.Desc4}
							</Typography>
						</Typography>
					))}

					<span
						style={{
							borderColor: '#b8b09c',
							height: '3px !important',
							borderTopWidth: '1px !important',
							borderTop: '1px solid #ebebeb',
							// marginTop: '-10px',
							display: 'flex',
							position: 'relative',
							top: '8.5%',
							width: '70%',
						}}
					/>
					<a href="/zonedetails/C53A5821-050F-4CC7-BCF8-D3EAB5F2D144" target>
						<Button
							sx={{
								// marginBottom: '30px',
								marginLeft: '75%',
								letterSpacing: 1,
								fontSize: '0.875rem',
								opacity: 'inherit',
								display: 'inline-block',
								color: '#333333',
								cursor: 'pointer',
								lineHeight: '15px',
								padding: '1px 6px ',
								// aspectRatio: 16 / 9,
								transition: 'all 400ms',
							}}
							variant="contained"
						>
							SEE SERVICE
						</Button>
					</a>
				</Grid>
				<Grid item md={6} sm={6} xs={12} order={{ xs: 7, sm: 8 }} sx={{ overflow: 'hidden' }}>
					<Box
						component="img"
						sx={{
							objectFit: 'cover',
							width: '100%',
							height: '100%',
							transition: 'transform 0.5s',

							'&:hover': { transform: 'scale(1.2)' },
						}}
						src={ServiceImage5}
						alt="sectionImg1"
					/>
				</Grid>
				<Grid item order={{ xs: 9, sm: 9 }} md={6} sm={6} xs={12} sx={{ overflow: 'hidden' }}>
					<Box
						component="img"
						sx={{
							objectFit: 'cover',
							width: '100%',
							height: '100%',
							transition: 'transform 0.5s',

							'&:hover': { transform: 'scale(1.2)' },
						}}
						src={ServiceImage4}
						alt="sectionImg1"
					/>
				</Grid>
				<Grid
					order={{ xs: 10, sm: 10 }}
					item
					md={6}
					sm={6}
					xs={12}
					sx={{
						bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.5),
						p: 4,
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'center',
						gap: 2,
					}}
				>
					{HomeDetailsData.map((data) => (
						<Typography
							sx={{
								marginTop: '-10px',
							}}
							variant="body2"
							letterSpacing={4}
						>
							{data.serviceType5}
							<Typography variant="h4" letterSpacing={2}>
								{data.title5}
							</Typography>
							<Typography
								sx={{
									letterSpacing: 2,
									fontSize: '0.875rem',
									opacity: 'inherit',
								}}
							>
								{data.Desc5}
							</Typography>
						</Typography>
					))}

					<span
						style={{
							borderColor: '#b8b09c',
							height: '3px !important',
							borderTopWidth: '1px !important',
							borderTop: '1px solid #ebebeb',
							// marginTop: '-10px',
							display: 'flex',
							position: 'relative',
							top: '8.5%',
							width: '70%',
						}}
					/>
					<a href="/zonedetails/D53A5821-050F-4CC7-BCF8-D3EAB5F2D144" target>
						<Button
							sx={{
								// marginBottom: '30px',
								marginLeft: '75%',
								letterSpacing: 1,
								fontSize: '0.875rem',
								opacity: 'inherit',
								display: 'inline-block',
								color: '#333333',
								cursor: 'pointer',
								lineHeight: '15px',
								padding: '1px 6px ',

								// aspectRatio: 16 / 9,
								transition: 'all 400ms',
							}}
							variant="contained"
						>
							SEE SERVICE
						</Button>
					</a>
				</Grid>
				{/* row end */}
			</Grid>
		</section>
	);
};

export default DetailsSection;
