/* eslint-disable no-nested-ternary */
import { Box, Grid, IconButton, Modal, Typography } from '@mui/material';
import { useState } from 'react';

import { makeStyles } from '@mui/styles';

// import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
// import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CloseIcon from '@mui/icons-material/Close';
import { useInView } from 'react-intersection-observer';
import Slider from 'react-slick';
import RoundSvg from '../../assets/svgs/RoundSvg';
import AnimatedHeader from '../atoms/AnimatedHeader';
import AbsoluteBorderedBackground from './AbsoluteBorderedBackGround';
/* eslint-disable react/jsx-props-no-spreading */


const useStyles = makeStyles((theme) => ({
	styledHeader: {
		position: 'relative',
		display: 'inline-block',
		padding: '0 20px 20px 20px',
		'&:before': {
			content: '""',
			position: 'absolute',
			left: 0,
			bottom: 0,
			width: '100%',
			height: '2px',
			backgroundColor: theme.palette.primary.main,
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
	sevricesSection: {
		textAlign: 'center',
		position: 'relative',
		overflow: 'hidden',
	},
	button: {
		borderRadius: '0 !important',
		backgroundColor: `${theme.palette.primary.main} !important`,
		color: 'black !important',

		'&:hover': {
			backgroundColor: 'white !important',
		},
	},
	modal: {
		position: 'absolute',
		top: '50%',
		left: '50%',
		transform: 'translate(-50%, -50%)',
		width: 800,
		textAlign: 'center',
	},
}));

const settings = {
	dots: false,
	infinite: true,
	speed: 500,
	autoplaySpeed: 200,
	slidesToShow: 1,
	slidesToScroll: 1,
	loopIfEqual: false,
	verticalSwiping: true,
	centerMode: false,

	dotsClass: 'slick-dots slick-thumb',
	appendDots: (dots) => <ul style={{ bottom: '-50px' }}>{dots}</ul>,
	customPaging: (i) => <div style={{ textAlign: 'center' }}>{i + 1}</div>,
	// nextArrow: <SampleNextArrow />,
	// prevArrow: <SamplePrevArrow />,
};

const BuildingInfo2 = () => {
	const [open, setOpen] = useState(false);
	const [currentServise, setCurrentServise] = useState({});
	const [hoverServise, setHoverServise] = useState({ id: -1 });
	// const handleOpen = () => setOpen(true);
	const handleClose = () => setOpen(false);
	const classes = useStyles();

	// const [hover, setHover] = useState({ hover: false, button: null });
	const [biulding, setBiulding] = useState([
		{
			id: 1,
			hover: false,
			name: 'Exclusive Rooftop Space',
			image: './CutBuilding/image_part_001.png',
			video: './Brochure%20AV.mp4',
			blackgrondColor: '#D48B68',
			blackgrondImage: './rooftopbar.jpeg',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 2,
			hover: false,
			name: 'Rooftop Restaurant',
			image: './CutBuilding/image_part_002.png',
			video: './Brochure%20AV.mp4',
			blackgrondColor: '#6a4534',
			blackgrondImage: './Level%20%2317.png',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 3,
			hover: false,
			name: 'Premium Lounge',
			image: './CutBuilding/image_part_003.png',
			video: './Brochure%20AV.mp4',
			blackgrondColor: '#be7d5d',
			blackgrondImage: './Level%20%2317%20-A.png',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 4,
			hover: false,
			name: 'Bar Vault Bar',
			image: './CutBuilding/image_part_004.png',
			video: './Brochure%20AV.mp4',
			blackgrondColor: '#e0ad95',
			blackgrondImage: './ph2.png',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 5,
			hover: false,
			name: 'Bar and Restaurant',
			image: './CutBuilding/image_part_005.png',
			video: './Brochure%20AV.mp4',
			blackgrondColor: '#edd0c2',
			blackgrondImage: './japanese/DoAdVT3W0AEvVgn.jpeg',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 6,
			hover: false,
			name: 'Aandaaz',
			image: './CutBuilding/image_part_006.png',
			video: './Aandaaz.mp4',
			blackgrondColor: '#fff',
			blackgrondImage: './chapghor/DSC06917.JPG',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 7,
			hover: false,
			name: 'Corporate Lounge ',
			image: './CutBuilding/image_part_007.png',
			video: './12th Floor.mp4',
			blackgrondColor: '#1D1F22',
			blackgrondImage: './Members%20room/12.jpeg',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 8,
			hover: false,
			name: 'Members Lounge ',
			image: './CutBuilding/image_part_008.png',
			video: './Brochure%20AV.mp4',
			blackgrondColor: '#fff',
			blackgrondImage: './membersroom.jpeg',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 9,
			hover: false,
			name: 'Premium Luxury Suite ',
			image: './CutBuilding/image_part_009.png',
			video: './Brochure%20AV.mp4',
			blackgrondColor: '#1D1F22',
			blackgrondImage:
				'./Members%20room/bedroom-interior-design-of-amanullah-2-1024x778.jpeg',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 10,
			hover: false,
			name: 'Wellness - NIRVANA',
			image: './CutBuilding/image_part_010.png',
			video: './Cityverse%20version%203.mp4',
			blackgrondColor: '#fff',
			blackgrondImage: './Wellness2.jpg',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 11,
			hover: false,
			name: 'Gym, Yoga, Sauna, Jacuzzi, Steam',
			image: './CutBuilding/image_part_011.png',
			video: './Brochure%20AV.mp4',
			blackgrondColor: '#fff',
			blackgrondImage: './Gy_1.jpg',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},

		{
			id: 12,
			hover: false,
			name: 'Corporate Event Hall',
			image: './CutBuilding/image_part_012.png',
			video: './Brochure%20AV.mp4',
			blackgrondColor: '#fff',
			blackgrondImage: './cultural-reflication.png',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 13,
			hover: false,
			name: 'Kitchen',
			image: './CutBuilding/image_part_013.png',
			video: './Brochure%20AV.mp4',
			blackgrondColor: '#fff',
			blackgrondImage: './W4.jpg',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 14,
			hover: false,
			name: 'Happiness Cafe',
			image: './CutBuilding/image_part_014.png',
			video: './Happiness.mp4',
			blackgrondColor: '#fff',
			blackgrondImage: './_DSC5157-1.jpg',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
		{
			id: 15,
			hover: false,
			name: 'Parking Ground',
			image: './CutBuilding/image_part_015.png',
			video: './Brochure%20AV.mp4',
			blackgrondColor: '#fff',
			blackgrondImage:
				'https://images.unsplash.com/photo-1589018057745-8c699b3f361c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NXx8ZW1wdHklMjBwYXJraW5nJTIwbG90fGVufDB8fDB8fA%3D%3D&w=1000&q=80',
			description:
				'Enjoy the traditional form of Bengali food. We bring luxury, deliciousness, and love with your favourite food! Let us draw our scrumptious signature in your hearts.',
		},
	]);

	const onMouseLeave = async () => {
		setHoverServise({ id: -1 });
		// console.log(item);
		let buildingCopy = [...biulding];

		buildingCopy = buildingCopy.map((building) => ({
			...building,
			hover: false,
		}));
		console.log(buildingCopy);
		setBiulding(buildingCopy);
	};
	const onMouseEnter = async (item) => {
		setHoverServise(item);
		console.log(item);
		let buildingCopy = [...biulding];

		buildingCopy = buildingCopy.map((building) => ({
			...building,
			hover: false,
		}));
		buildingCopy[
			buildingCopy.findIndex((obj) => obj.id === item.id)
		].hover = true;
		console.log(buildingCopy);
		setBiulding(buildingCopy);
	};
	const onClick = async (item) => {
		console.log(item);
		setCurrentServise(item);
		setOpen(true);
	};
	const { ref, inView } = useInView({
		threshold: 1,
	});

	return (
		<Box
			style={{
				position: 'relative',
				width: '100%',
				overflow: 'hidden',
				marginTop: '20px',
				marginBottom: '20px',
			}}
		>
			<AbsoluteBorderedBackground />
			<Box
				sx={{
					position: 'absolute',
					top: '-20%',
					left: '50%',
					opacity: '0.2',
					transform: 'translateX(-50%)',
				}}
			>
				<RoundSvg />
			</Box>
			<Box
				ref={ref}
				sx={{
					textAlign: 'center',
				}}
			>
				{/* <Typography variant="caption" sx={{ display: 'block' }} letterSpacing={8}>
						Get to know
					</Typography> */}

				<AnimatedHeader inView={inView} label="What We Serve for You" />
			</Box>
			<Box sx={{
				display: { sm: 'none', xs: 'block', md: 'none', },
			}}>
				<Slider {...settings}  >
					{biulding?.map((item) => (
						<Box
							key={item.id}
							sx={{
								backgroundColor: '#050606',

								width: '25%',
								// height: '700px',
								// position: 'absolute',
								transition: 'margin 700ms ease',
								overflow: 'hidden',
							}}
						>
							<Box
								sx={{
									height: '70%',
								}}
							>
								<img
									src={item.blackgrondImage}
									style={{
										height: '350px',
										width: '100%',
									}}
									alt="not found"
								/>
							</Box>
							<Box>
								<Box
									sx={{
										width: '90%',
										marginLeft: '5%',
										minWidth: '700px',
									}}
								>
									<Typography
										variant="h6"
										style={{ marginTop: '2%', fontWeight: 500 }}
									>
										{item.name}
									</Typography>
									<Typography variant="body2" sx={{ marginTop: '2%' }}>
										{item.description}
									</Typography>
								</Box>
							</Box>
						</Box>
					))}
				</Slider>
			</Box>
			<Box sx={{
				display: { xs: 'none', md: 'block', sm: 'block' },
			}}>
				<Grid
					container
					spacing={2}
					sx={{
						textAlign: 'center',
						marginTop: '50px',
					}}
					alignItems="flex-end"
				>
					{/* <Grid item xs={3}>
					xs=8
				</Grid> */}
					<Grid
						item
						xs={7}
						sx={{ blackgrondColor: 'red' }}
					>
						{hoverServise.id !== -1 ? (
							<Box
								sx={{
									backgroundColor: '#050606',
									width: '25%',
									height: '100%',
									position: 'absolute',
									transition: 'margin 700ms ease',
									overflow: 'hidden',
								}}
							>
								<Box
									sx={{
										height: '70%',
									}}
								>
									<img
										src={hoverServise.blackgrondImage}
										style={{
											height: '100%',
											width: '100%',
										}}
										alt="not found"
									/>
								</Box>
								<Box>
									<Box
										style={{
											width: '90%',
											marginLeft: '5%',
										}}
									>
										<Typography
											variant="h6"
											style={{ marginTop: '2%', fontWeight: 500 }}
										>
											{hoverServise.name}
										</Typography>
										<Typography variant="body2" sx={{ marginTop: '2%' }}>
											{hoverServise.description}
										</Typography>
									</Box>
								</Box>
							</Box>
						) : null}

						{biulding.map((item) => (
							<Box
								sx={{
									transition: 'opacity 500ms',
									position: 'relative',
									left: '20%',
									zIndex: '2',
									lineHeight: '.5 !important',
									filter: !item.hover ? 'brightness(1)' : 'brightness(2.5)',
								}}
							>
								<img
									key={item.id}
									src={item.image}
									alt="not found"
									style={{
										width: '100%',
										height: '50px',
										zIndex: 5,
									}}
								/>
							</Box>
						))}
					</Grid>
					<Grid
						item
						xs={5}
						onMouseLeave={() => onMouseLeave()}
						sx={{
							zIndex: '5',
						}}
					>
						<Box
							sx={{
								textAlign: 'start',
								paddingBottom: '25px',
							}}
						>
							<Typography
								sx={{
									color: 'primary.main',
								}}
								variant="h5"
							>
								BRINGING VALUE TO THE WORLD THROUGH
							</Typography>
						</Box>
						{biulding.map((item) => (
							<Box
								sx={{
									textAlign: 'start',
									paddingBottom: '15px',
									zIndex: '20',
								}}
							>
								<Typography
									color="inherit"
									onMouseEnter={() => onMouseEnter(item)}
									onClick={() => onClick(item)}
									// onMouseLeave={() => onMouseLeave(item)}
									sx={{
										textAlign: 'start',
										// textDecoration: 'none !important',
										color: '#8e8f90',
										// backgroundColor: 'white',
										fontSize: '16pt',
										fontWeight: '400',
										// WebkitTransform: 'scale(1)',
										// transform: 'scale(1.0)',
										transition: 'all .3s ease',
										transformOrigin: 'left',
										'&:hover': {
											transform: 'scale(1.4)',
											// fontSize: '18pt',
											color: '#fff',
											cursor: 'pointer',
											// textDecoration: 'underline ',
											//	transform: 'scale(1.5)',
											// WebkitTransform: 'scale(1.5)',

											// transition: 'color 1s ease, transform .3s ease',
										},
									}}
								>
									{item.name}
								</Typography>
							</Box>
						))}
					</Grid>
				</Grid>
			</Box>


			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby="modal-modal-title"
				aria-describedby="modal-modal-description"
			>
				<Box className={classes.modal}>
					<IconButton
						sx={{
							top: '5%',
							right: '2%',
							position: 'absolute',
							backgroundColor: 'primary.main',
							transition: 'background 300ms',
							zIndex: '50',
						}}
						color="primary"
						aria-label="upload picture"
						component="label"
						onClick={() => setOpen(false)}
					>
						<CloseIcon style={{ color: 'white' }} />
					</IconButton>
					{/* <Typography
						id="modal-modal-title"
						variant="h6"
						component="h2"
						sx={{
							fontWeight: '400',
						}}
					>
						{currentServise.name}
					</Typography> */}
					<video
						autoPlay
						controls
						width="100%"
						height="100%"
					// style={{
					// 	paddingTop: '10px',
					// }}
					>
						<source src={currentServise.video} type="video/mp4" />

						<track
							src="captions_en.vtt"
							kind="captions"
							srcLang="en"
							label="english_captions"
						/>
					</video>
				</Box>
			</Modal>
		</Box>
	);
};

export default BuildingInfo2;
