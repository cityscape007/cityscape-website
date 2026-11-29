/* eslint-disable no-nested-ternary */
import { Box, Grid, Typography } from '@mui/material';
const HomeServiceImage1 = require('../../assets/images/botanist-2.JPG');
const HomeServiceImage2 = require('../../assets/images/botanist-1.JPG');
const HomeServiceImage3 = require('../../assets/images/botanist-3.JPG');
const HomeServiceImage4 = require('../../assets/images/botanist-4.JPG');

// import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
/* eslint-disable react/jsx-props-no-spreading */

const StickyStories = () => (
	<>
		<Grid
			container
			spacing={7}
			sx={{ paddingY: { sm: '50px' }, backgroundColor: 'background.default2' }}
			direction="row"
		>
			<Grid
				item
				sm={6}
				xs={12}
				sx={{
					position: { xs: 'block', sm: 'sticky' },
					top: 20,
					height: { sm: '690px', xs: '580px' },
					textAlign: '-webkit-right',
					paddingTop: '25px',
					paddingBottom: '0px',
				}}
			>
				<Box
					container
					sx={{
						width: { xs: '100%', sm: '70%' },
						textAlign: 'center',
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'center',
						alignItems: 'center',
					}}
				>
					<Box sx={{ display: { sm: 'block', xs: 'none' } }}>
						<img width="100%" src="./m.jpg" alt="55" />
					</Box>

					<h1 className="md:text-5xl text-3xl pt-3 font-sans">
						Happiness Cafe
					</h1>
					<Box
						sx={{ display: { sm: 'block', xs: 'none' } }}
						className="text-xl	font-serif pt-4 text-gray-400"
					>
						We Share Happiness
					</Box>
					{/* <h1 className="text-base font-serif antialiased pt-3">
						Our mission is to provide you with a cozy, welcoming ambiance where you can unwind and savor some of the
						greatest culinary and coffee in the Cityscape Lifestyle premises.
					</h1> */}
					<Box
						sx={{
							width: '60%',
							paddingTop: { sm: '20px' },
							marginTop: '20px',
							textAlign: '',
						}}
					>
						<h1 className="font-serif text-base antialiased">
							Our stories define us, inspire us and unite us. Every journey is a
							story worth sharing.
						</h1>
					</Box>
					<Box sx={{ display: { sm: 'none', xs: 'block' }, marginTop: '20px' }}>
						<img width="100%" src="./m.jpg" alt="55" />
					</Box>
					<Typography
						variant="caption"
						sx={{ color: 'text.primary', paddingTop: '25px', fontSize: '10pt' }}
					/>
				</Box>
			</Grid>
			<Grid
				item
				sm={6}
				xs={12}
				style={{ paddingTop: '0px' }}
				className="justify-center"
			>
				<div className="sm:px-4 flex flex-col  sm:w-8/12 justify-center text-center">
					<Box className="md:text-5xl text-3xl font-sans">Our Stories</Box>

					<Box className="font-serif text-base antialiased pt-4">
						Our stories define us, inspire us and unite us. Every journey is a
						story worth sharing.
					</Box>

					<Box className="text-lg	subpixel-antialiased pt-6 " />

					<div className="rounded pt-6">
						<img
							style={{}}
							className="h-auto w-max rounded   "
							src="./teahc.jpeg"
							alt="55"
						/>
					</div>
				</div>
				<div className="   sm:px-4 flex flex-col sm:w-8/12 justify-start text-center pt-6">
					<Box className="text-3xl font-sans">Crafted Drinks and Food</Box>
					<Box className="font-serif text-base antialiased pt-4">
						Our expertly crafted drinks and delicious food are designed to leave
						a mark on your taste buds and keep you coming back for more.
					</Box>

					<div className="rounded pt-6">
						<img
							style={{}}
							className="h-auto w-max rounded   "
							src="./hcimg2.jpeg"
							alt="55"
						/>
					</div>
				</div>
				<div className="   sm:px-4 flex flex-col sm:w-8/12 justify-start text-center pt-6">
					<Box className="text-4xl font-sans">Ambiance</Box>
					<Box className="font-serif text-base antialiased pt-4">
						Come for the ambiance, stay for the deliciousness.
					</Box>

					<div className="rounded pt-6">
						<img
							style={{}}
							className="h-auto w-max rounded   "
							src="./hcbf.jpeg"
							alt="55"
						/>
					</div>
				</div>
			</Grid>
		</Grid>
		<Grid
			container
			spacing={7}
			sx={{ paddingY: { sm: '50px' }, backgroundColor: 'background.default3' }}
			direction="row"
		>
			<Grid
				item
				sm={6}
				xs={12}
				sx={{
					position: { xs: 'block', sm: 'sticky' },
					top: 0,
					height: '600px',
					textAlign: '-webkit-right',
					paddingTop: '25px',
				}}
			>
				<Box
					container
					sx={{
						width: { xs: '100%', sm: '70%' },
						textAlign: 'center',
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'center',
						alignItems: 'center',
					}}
				>
					<img
						width="100%"
						src={HomeServiceImage1}
						alt="55"
					/>
					<Typography
						variant="h2"
						sx={{
							color: 'text.primary',
							paddingTop: '20px',
							textTransform: 'capitalize',
							fontWeight: '400',
						}}
					/>
					<p className="text-5xl font-sans">The Botanist</p>
					<p className="text-xl	font-serif pt-4 text-gray-400">
						We Share Happiness
					</p>

					<Box
						sx={{
							width: '60%',
							paddingTop: '20px',
							marginTop: '20px',
							textAlign: '',
						}}
					>
						<h1 className="font-serif text-base antialiased">
							We prepared The Botanist as a destination for a luxurious and
							sophisticated experience.
						</h1>
					</Box>
					<p className="text-lg subpixel-antialiased pt-3" />
					<Typography
						variant="caption"
						sx={{ color: 'text.primary', paddingTop: '25px', fontSize: '10pt' }}
					/>
					<Box sx={{ width: '60%', paddingTop: '20px', textAlign: '' }}>
						<Typography
							variant="body2"
							sx={{ color: 'text.primary', fontSize: '12pt' }}
							letterSpacing={2}
						/>
					</Box>
				</Box>
			</Grid>
			<Grid item sm={6} xs={12} className="">
				<div className=" sm:px-4 flex flex-col sm:w-8/12 justify-start text-center">
					<p className="text-5xl font-sans">Our Stories</p>
					<p className="font-serif text-base antialiased pt-4">
						A dark academia-themed royal bar where luxury can be experienced at
						its best with premium services
					</p>

					<div className="rounded pt-6">
						<img
							style={{}}
							className="h-auto w-max rounded   "
							src={HomeServiceImage4}
							alt="55"
						/>
					</div>
				</div>
				<div className="  sm:px-4 flex flex-col sm:w-8/12 justify-start text-center pt-6">
					<p className="text-4xl font-sans"> Drinks and Food</p>
					<p className="font-serif text-base antialiased pt-4">
						In addition to the drinks and snacks, The Botanist offers you a
						variety of amenities and features that you have never experienced
						before.
					</p>

					<div className="rounded pt-6">
						<img
							style={{}}
							className="h-auto w-max rounded   "
							src={HomeServiceImage3}
							alt="55"
						/>
					</div>
				</div>
				<div className=" sm:px-4 flex flex-col sm:w-8/12 justify-start text-center pt-6">
					<p className="text-4xl font-sans">Ambiance</p>
					<p className="font-serif text-base antialiased pt-4">
						Experience a sense of mystery with a warm & dim lightening with
						royalty resembling candles, chandeliers, and many more.
					</p>

					<div className="rounded pt-6">
						<img
							style={{}}
							className="h-auto w-max rounded   "
							src={HomeServiceImage2}
							alt="55"
						/>
					</div>
				</div>
			</Grid>
		</Grid>
	</>
);

export default StickyStories;
