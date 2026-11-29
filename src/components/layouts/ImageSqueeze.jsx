import { Box, IconButton, Typography } from '@mui/material';
import { useState } from 'react';

const BannerImage1 = require('../../assets/food/bundo-kim-Pb9bUzH1nD8-unsplash.jpg');
const BannerImage2 = require('../../assets/ImageSqueeze/gym.jpg');
const BannerImage3 = require('../../assets/ImageSqueeze/bar.png');
const BannerImage4 = require('../../assets/ImageSqueeze/japanese.jpeg');
const BannerImage5 = require('../../assets/food/nathan-dumlao-zUNs99PGDg0-unsplash.jpg');

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const ImageSqueeze = () => {
	const [tab, setTab] = useState(6);
	const [services, setServices] = useState([
		{
			id: 1,
			title: 'TIME SPENT ON YOUR WELLNESS IS NEVER A WASTE.',
			image: BannerImage2,
			subTitle: 'SO YOU CAN REST AND OUR ENERGY WILL BE RESTORED',
			hour: 'Opening Soon',
		},
		{
			id: 2,
			title: 'A SIMPLE CUP OF COFFEE AND A DELICIOUS MEAL CAN BRING YOU HAPPINESS.',
			image: BannerImage5,
			subTitle: 'SO YOU CAN REST AND OUR ENERGY WILL BE RESTORED',
			hour: '08:30 AM. – 09:00 PM',
		},
		{
			id: 3,
			title: 'WE HAVE ARRANGED THINGS TO MAKE THE TIME BEAUTIFUL.',
			image: BannerImage4,
			subTitle: 'SO YOU CAN REST AND OUR ENERGY WILL BE RESTORED',
			hour: 'Opening Soon',
		},
		{
			id: 4,
			title: 'FOOD SHARED IS HAPPINESS MULTIPLIED.',
			image: BannerImage1,
			subTitle: 'SO YOU CAN REST AND OUR ENERGY WILL BE RESTORED',
			hour: 'Opening Soon',
		},
		{
			id: 5,
			title: 'TAKE A CONSULTANCY WHENEVER YOU NEED.',
			image: BannerImage3,
			subTitle: 'SO YOU CAN REST AND OUR ENERGY WILL BE RESTORED',
			hour: 'Opening Soon',
		},
	]);

	const onClickOpen = async (item) => {
		let servicesCopy = [...services];

		servicesCopy = servicesCopy.map((service) => ({
			...service,
			open: false,
		}));
		servicesCopy[servicesCopy.findIndex((obj) => obj.id === item.id)].open =
			!item.open;

		setServices(servicesCopy);
	};

	return (
		<Box
			sx={{
				display: 'flex',
				backgroundColor: 'black',
				flexDirection: { xs: 'column', md: 'row' },
				width: '100%',
				height: '700px',
				maxHeight: { xs: '700px', md: '700px' },
			}}
		>
			{services.map((item, index) => (
				<Box
					sx={{
						//position: 'absolute',
						position: 'relative',

						width: { xs: '100%', md: '20%' },
						overflow: 'hidden',
						height: { xs: item.open ? '500px' : '140px', md: '700px' },
						'&:hover': {
							width: { xs: '100%', md: '30%' },
							//	width: '30%',

							//opacity: '0.3',
						},
						transition: 'all 300ms',
						//height: '700px',
					}}
					onMouseEnter={(item) => {
						setTab(index);
					}}
					onMouseLeave={(item) => {
						setTab(6);
					}}
				>
					<Box
						sx={{
							//backgroundColor: 'blue',
							position: 'absolute',
							width: '100%',
							//maxHeight: { xs: '140px', md: '700px' },
							height: { xs: item.open ? '500px' : '140px', md: '700px' },
							// width: '100%',
							// height: '700px',
							opacity: { xs: 0.3, md: tab === index ? 0.3 : 1 },
							transition: 'all 300ms',
							// opacity: '1',
							// '&:hover': {
							// 	opacity: '0.3',
							// },
						}}
					>
						<img
							src={item.image}
							style={{
								//	position: 'absolute',
								objectFit: 'cover',
								width: '100%',
								//				height: { xs: '140px', md: '700px' },
								height: '700px',
								//opacity: tab === index ? .3 : 1,
								'&:hover': {
									opacity: 0.3,
								},
								// opacity: {
								// 	xs: .5,
								// 	xl: tab === index ? 0.3 : .5,
								// },
								// 	opacity:
								// 	{
								// 	xs: .8,
								// 	sm: tab === index ? 0.3 : 1
								// },
								transition: 'all 500ms',
							}}
							alt="not found"
						/>
					</Box>

					<Box
						sx={{
							transition: 'opacity 800ms linear',

							width: '100%',

							// opacity: 1,
							// '&:hover': {
							// 	opacity: 1,
							// },
						}}
					>
						<Box
							sx={{
								position: 'absolute',
								width: { xs: '100%', md: '270px' },
								marginLeft: { xs: '0%', md: '10%' },
								//backgroundColor: 'red',
								marginTop: { xs: '10px', md: '100px' },
								opacity: { xs: 0.8, md: tab === index ? 1 : 0 },
								transition: 'all 500ms',
								// '&:hover': {
								// 	opacity: 1,
								// },
							}}
						>
							<Box style={{ display: 'flex', flexDirection: 'row' }}>
								<Box
									sx={{
										width: { xs: '0px', md: '5px' },
										height: '100px',
										backgroundColor: 'primary.main',
										marginRight: '20px',
									}}
								/>
								<Box style={{ display: 'flex', flexDirection: 'column' }}>
									<Typography
										sx={{
											fontWeight: 700,
											fontSize: { xs: '1.0em', md: '1.5em' },
											color: 'white',
											// color: {
											// 	xs: 'orange',
											// 	sm: 'yellow',
											// 	md: 'green',
											// 	lg: 'blue',
											// 	xl: 'purple',
											// },

											//opacity: { sm: 1, md: tab === index ? 1 : 0 },
										}}
										variant="link"
										letterSpacing={0}
									>
										{item.title}
									</Typography>
									<IconButton
										aria-label="delete"
										size="large"
										color="primary"
										sx={{
											display: { md: 'none', sm: 'block' },
											position: 'absolute',
											top: '10%',
											right: '10%',
										}}
										onClick={() => onClickOpen(item)}
									>
										<KeyboardArrowDownIcon
											sx={{
												fontSize: 40,

												transform: item.open
													? 'rotate(180deg)'
													: 'rotate(0deg)',
												transition: 'transform 500ms',
											}}
										/>
									</IconButton>
									{/* <IconButton size="large" aria-label="delete" color="primary">
										<KeyboardArrowUpIcon />
									</IconButton> */}
								</Box>
							</Box>
							<Typography
								sx={{
									marginTop: { xs: '30px', sm: '120px', md: '80px' },
									fontWeight: 500,
									marginLeft: { xs: '10%', sm: '10%', md: '10%' },
									marginRight: '20px',
									color: 'white',
									//opacity: tab === index ? 1 : 0,
								}}
								noWrap={false}
								variant="body1"
							>
								{item.subTitle}
							</Typography>
							<Typography
								sx={{
									marginTop: '30px',
									fontWeight: 500,
									marginLeft: { xs: '10%', sm: '10%', md: '10%' },
									marginRight: '20px',
									color: 'white',
									//opacity: tab === index ? 1 : 0,
								}}
								noWrap={false}
								variant="body1"
							>
								OPERATIONS HOURS AT{' '}
								<Typography
									//display="inline"
									sx={{
										marginTop: '30px',
										fontWeight: 500,

										//opacity: tab === index ? 1 : 0,
										color: 'primary.main',

										marginRight: '20px',
									}}
									noWrap={false}
									variant="body1"
								>
									{item.hour}
								</Typography>
							</Typography>
						</Box>
					</Box>
				</Box>
			))}
		</Box>
	);
};

export default ImageSqueeze;
