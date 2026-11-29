import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Box, IconButton, Typography } from '@mui/material';
import { useState } from 'react';

// const BannerImage1 = require("./assets/banners/3.jpg");
//import BannerImage5 from '../../assets/buildingInfo/Yoga3.jpg';

import CloseIcon from '@mui/icons-material/Close';
import BannerImage5 from '../../assets/food/bundo-kim-Pb9bUzH1nD8-unsplash.jpg';
import DoubleCircleSVG from '../../assets/svgs/DoubleCircleSVG';

const BannerImageCityScape = require('../../assets/banners/cityscape building-png.png');

const BackArrow = require('../../assets/banners/left_arrow.png');
const FrontArrow = require('../../assets/banners/right_arrow.png');

const BuildingInfo = () => {
	const [drawer, setDrawer] = useState(false);
	const [currentInfo, setCurrentInfo] = useState(0);
	const [hover, setHover] = useState({ hover: false, button: null });
	const biulding = [
		{
			id: 1,
			name: '',
			image: './CutBuilding/image_part_001.png',
		},
		{
			id: 2,
			name: 'Exclusive  Bar & Lounge',
			image: './CutBuilding/image_part_002.png',
		},
		{
			id: 3,
			name: 'Continental Express',
			image: './CutBuilding/image_part_003.png',
		},
		{
			id: 4,
			name: 'Penthouse',
			image: './CutBuilding/image_part_004.png',
		},
		{
			id: 5,
			name: 'Japanese Restaurant',
			image: './CutBuilding/image_part_005.png',
		},
		{
			id: 6,
			name: 'Arabian Nights',
			image: './CutBuilding/image_part_006.png',
		},
		{
			id: 7,
			name: 'The Botanist',
			image: './CutBuilding/image_part_007.png',
		},
		{
			id: 8,
			name: 'Chaap Ghor Signature',
			image: './CutBuilding/image_part_008.png',
		},
		{
			id: 9,
			name: 'Exclusive Private Zone for Memebers',
			image: './CutBuilding/image_part_009.png',
		},
		{
			id: 10,
			name: 'Cityverse - The Futuristic World',
			image: './CutBuilding/image_part_010.png',
		},
		{
			id: 11,
			name: 'Gym, Yoga, Sauna, Jacuzzi, Steam',
			image: './CutBuilding/image_part_011.png',
		},
		{
			id: 12,
			name: 'Kids Zone & Doctors Room',
			image: './CutBuilding/image_part_012.png',
		},
		{
			id: 13,
			name: 'NBL',
			image: './CutBuilding/image_part_013.png',
		},
		{
			id: 14,
			name: 'Happiness Cafe',
			image: './CutBuilding/image_part_014.png',
		},
		{
			id: 15,
			name: '',
			image: './CutBuilding/image_part_015.png',
		},
	];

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
			<Box
				sx={{
					opacity: drawer ? 0.3 : 1,
					transition: 'opacity 500ms',
					lineHeight: '.5 !important',
				}}
				onClick={() => setDrawer(false)}
			>
				{biulding.map((item, i) => (
					<Box
						sx={{
							opacity: drawer ? 0.3 : 1,
							transition: 'opacity 500ms',
							lineHeight: '.5 !important',
							filter: !hover.hover ? 'brightness(1.5)' : 'brightness(0.5)',
							'&:hover': {
								filter: 'brightness(2.50)',
							},
						}}
						onMouseEnter={() => setHover({ hover: true, button: 'left' })}
						onMouseLeave={() => setHover({ hover: false, button: null })}
					>
						<img
							key={item.id}
							src={item.image}
							alt="not found"
							style={{
								width: '100%',
								zIndex: 5,
							}}
						/>
						<Box
							sx={{
								position: 'absolute',
								left: i % 2 == 0 ? 'calc(62% )' : '',
								right: i % 2 == 0 ? '' : 'calc(60.5%)',
								top: 'calc(40% )',
								zIndex: 10,
								height: '16px',
								width: '16px',
							}}
						>
							<DoubleCircleSVG></DoubleCircleSVG>
						</Box>

						<Box
							sx={{
								position: 'absolute',
								width: '162px',
								height: '1px',
								top: 'calc(47% )',
								left: i % 2 == 0 ? 'calc(62.8%)' : '',
								right: i % 2 == 0 ? '' : 'calc(61%)',
								backgroundColor: 'primary.main',

								zIndex: 20,
								transition: 'width 2500ms',
							}}
						/>
						<Typography
							sx={{
								position: 'absolute',
								left: i % 2 == 0 ? 'calc(62%  + 185px)' : '',
								right: i % 2 == 0 ? '' : 'calc(62%  + 155px)',
								top: 'calc(32% )',
								fontSize: '14pt',
								zIndex: 10,
								transition: 'width 2500ms',
							}}
						>
							{item.name}
						</Typography>
					</Box>
				))}
			</Box>
			<Box
				sx={{
					backgroundColor: 'primary.main',
					width: '30%',
					marginLeft: drawer ? '70%' : '100%',
					height: '700px',
					position: 'absolute',
					transition: 'margin 700ms ease',
					overflow: 'hidden',
				}}
			>
				<Box
					style={{
						display: 'flex',
						flexDirection: 'row',
						width: '500%',
						height: '700px',
						marginLeft:
							currentInfo === 1
								? '0%'
								: currentInfo === 2
									? '-100%'
									: currentInfo === 3
										? '-200%'
										: currentInfo === 4
											? '-300%'
											: currentInfo === 5
												? '-400%'
												: '0%',
						transition: 'margin 1000ms',
					}}
				>
					<Box
						style={{
							width: '100%',
							height: '700px',
						}}
					>
						<img
							src="./1chaap.jpg"
							alt="not found"
							style={{
								width: '100%',
								height: '75%',
							}}
						/>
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
								Chaap Ghor Signature
							</Typography>
							<Typography variant="body2" sx={{ marginTop: '2%' }}>
								Enjoy the traditional form of Bengali food. We bring luxury,
								deliciousness, and love with your favourite food! Let us draw
								our scrumptious signature in your hearts.
							</Typography>
						</Box>
					</Box>
					<Box
						style={{
							width: '100%',
							height: '700px',
						}}
					>
						<img
							src="./Gellary_image_1.jpeg"
							alt="not found"
							style={{
								width: '100%',
								height: '75%',
							}}
						/>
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
								Exclusive Rooftop Bar
							</Typography>
							<Typography variant="body2" sx={{ marginTop: '2%' }}>
								The look is artfully futuristic, with high-design canopies over
								tables, vertical gardens and mood lighting across the mezzanine
								bar and outdoor dining areas.
							</Typography>
						</Box>
					</Box>
					<Box
						style={{
							width: '100%',
							height: '700px',
						}}
					>
						<img
							src="./rooftopbar.jpeg"
							alt="not found"
							style={{
								width: '100%',
								height: '75%',
							}}
						/>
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
								Continental Express
							</Typography>
							<Typography variant="body2" sx={{ marginTop: '2%' }}>
								From beautiful rooftop cocktail bars to swish sky-high parties
								and traditional boozers complete with secret garden.
							</Typography>
						</Box>
					</Box>
					<Box
						style={{
							width: '100%',
							height: '700px',
						}}
					>
						<img
							src="./contin-5.png"
							alt="not found"
							style={{
								width: '100%',
								height: '75%',
							}}
						/>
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
								The Botanist
							</Typography>
							<Typography variant="body2" sx={{ marginTop: '2%' }}>
								Contemporary Chinese restaurant BLOSSOM offers modern of cuisine
								which present diners with modern interpretations of the finest
								and Sichuan cuisine.
							</Typography>
						</Box>
					</Box>
					<Box
						style={{
							width: '100%',
							height: '700px',
						}}
					>
						<img
							src={BannerImage5}
							alt="not found"
							style={{
								width: '100%',
								height: '75%',
							}}
						/>
						<Box
							sx={{
								width: '90%',
								marginLeft: '5%',
							}}
						>
							<Typography
								variant="h6"
								sx={{ marginTop: '2%', fontWeight: 500 }}
							>
								HAPPINESS CAFE
							</Typography>
							<Typography variant="body2" sx={{ marginTop: '2%' }}>
								Happiness is what we serve at HAPPINESS. With every sip and
								bite, we aim to make you smile and brighten your day. Join us
								and indulge in happiness.
							</Typography>
						</Box>
					</Box>
				</Box>
				<IconButton
					sx={{
						top: '5%',
						right: '2%',
						position: 'absolute',
						backgroundColor: 'primary.main',
						transition: 'background 300ms',
					}}
					color="primary"
					aria-label="upload picture"
					component="label"
					onClick={
						() => setDrawer(false)
						//setCurrentInfo((prev) => (prev != 1 && prev < 6 ? prev - 1 : prev))
					}
				>
					<CloseIcon style={{ color: 'white' }} />
				</IconButton>
				<IconButton
					sx={{
						top: '45%',
						left: '2%',
						position: 'absolute',
						backgroundColor:
							hover.hover === true &&
								hover.button === 'left' &&
								currentInfo != 1
								? 'transparent'
								: 'primary.main',
						transition: 'background 300ms',
					}}
					color="primary"
					aria-label="upload picture"
					component="label"
					onClick={() =>
						setCurrentInfo((prev) => (prev != 1 && prev < 6 ? prev - 1 : prev))
					}
					onMouseEnter={() => setHover({ hover: true, button: 'left' })}
					onMouseLeave={() => setHover({ hover: false, button: null })}
				>
					<ArrowBackIosIcon style={{ color: 'white', paddingLeft: '4px' }} />
				</IconButton>
				<IconButton
					sx={{
						top: '45%',
						right: '2%',
						position: 'absolute',
						backgroundColor:
							hover.hover === true &&
								hover.button === 'right' &&
								currentInfo != 5
								? 'transparent'
								: 'primary.main',
						transition: 'background 300ms',
					}}
					color="primary"
					aria-label="upload picture"
					component="label"
					onClick={() =>
						setCurrentInfo((prev) => (prev != 5 && prev > 0 ? prev + 1 : prev))
					}
					onMouseEnter={() => setHover({ hover: true, button: 'right' })}
					onMouseLeave={() => setHover({ hover: false, button: null })}
				>
					<ArrowForwardIosIcon style={{ color: 'white', paddingLeft: '4px' }} />
				</IconButton>
				{/* <Button
					style={{ top: '20%', left: '2%', position: 'absolute' }}
					onClick={() =>
						setCurrentInfo((prev) => (prev != 1 && prev < 6 ? prev - 1 : prev))
					}
					onMouseEnter={() => setHover({ hover: true, button: 'left' })}
					onMouseLeave={() => setHover({ hover: false, button: null })}
					disableRipple
				>
					
					<img
						src={BackArrow}
						alt="not found"
						style={{
							borderRadius: '70px',
							backgroundColor:
								hover.hover === true &&
								hover.button === 'left' &&
								currentInfo != 1
									? 'transparent'
									: 'primary.main',
							width: '50px',
							height: '50px',
							transition: 'background 300ms',
						}}
					/>
				</Button>
				<Button
					style={{ top: '20%', right: '2%', position: 'absolute' }}
					onClick={() =>
						setCurrentInfo((prev) => (prev != 5 && prev > 0 ? prev + 1 : prev))
					}
					onMouseEnter={() => setHover({ hover: true, button: 'right' })}
					onMouseLeave={() => setHover({ hover: false, button: null })}
					disableRipple
				>
					<img
						src={FrontArrow}
						alt="not found"
						style={{
							borderRadius: '70px',
							backgroundColor:
								hover.hover === true &&
								hover.button === 'right' &&
								currentInfo != 5
									? 'transparent'
									: 'rgb(196, 172, 134)',
							width: '50px',
							height: '50px',
							transition: 'background 300ms',
						}}
					/>
				</Button> */}
			</Box>
		</Box>
	);
};

export default BuildingInfo;
