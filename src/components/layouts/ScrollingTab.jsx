import {
	Box,
	Button,
	Collapse,
	Divider,
	Fade,
	Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Parallax, ParallaxProvider } from 'react-scroll-parallax';
import HomeDetailsData from './homepage/HomeDetailsData';

const ScrollingTab = () => {
	const [checked, setChecked] = useState(false);
	const [windowSize, setWindowSize] = useState(1000);
	const [trans, setTrans] = useState(false);
	const [currentTab, setCurrentTab] = useState(1);

	useEffect(() => {
		setWindowSize(window.innerWidth);
		window.addEventListener('resize', () => setWindowSize(window.innerWidth));
	}, []);

	return (
		<>
			{windowSize > 600 && (
				<ParallaxProvider>
					<Box
						sx={{
							backgroundColor: 'black',
							overflow: 'hidden',
							height: '900px',
						}}
					>
						<section
							style={{
								height: '900px',
							}}
						>
							{HomeDetailsData.map((each, index) => {
								return (
									<img
										src={each.image}
										alt="Not found"
										style={{
											position: 'absolute',
											width: '100%',
											height: '900px',
											opacity: currentTab === index + 1 ? 0.5 : 0,
											transition: 'opacity 2000ms ease',
										}}
									/>
								);
							})}
						</section>
						<Typography
							style={{
								position: 'absolute',
								textAlign: 'center',
								fontWeight: '300',
								width: '100%',
								top: 30,
								fontSize: '40pt',
								color: 'white',
							}}
							letterSpacing={3}
						>
							EXPERIENCE
						</Typography>
						<Parallax translateY={['170px', '-200px']}>
							<Box
								style={{
									marginTop: '-700px',
									marginLeft: '20%',
									width: '60%',
									transition: 'top 1500ms',
								}}
								onMouseEnter={() => {
									setTrans(!trans);
								}}
							>
								<Box
									sx={{
										display: 'flex',
										flexDirection: 'row',
										justifyContent: 'space-between',
									}}
								>
									{HomeDetailsData.map((each, index) => {
										return (
											<Box
												onMouseEnter={() => {
													setChecked(true);
													setCurrentTab(index + 1);
												}}
												onMouseLeave={() => {
													setChecked(false);
												}}
												style={{
													display: 'flex',
													flexDirection: 'column',
													width: '15%',
												}}
											>
												<Button
													sx={{
														width: '100px',
														pointerEvents: 'none',
														fontSize: '15pt',
														fontWeight: '500',
														color:
															currentTab == index + 1
																? 'primary.main'
																: 'white',
													}}
												>
													{each.title}
												</Button>
												<Collapse
													orientation="horizontal"
													in={checked}
													collapsedSize={0}
													timeout={{ enter: 1800, exit: 1800 }}
												>
													<Divider
														sx={{
															width: '100%',
															height: '2px',
															backgroundColor: 'primary.main',
														}}
													/>
													{currentTab === index + 1 && (
														<div style={{ width: '100px' }} />
													)}
												</Collapse>
											</Box>
										);
									})}
								</Box>
								<Box
									sx={{
										top: 100,
										width: '100%',
										alignItems: 'center',
									}}
								>
									{HomeDetailsData.map((each, index) => {
										return (
											<>
												{currentTab === index + 1 && (
													<Fade in={true}>
														<Typography
															sx={{
																fontSize: '15pt',
																textAlign: 'center',
																fontWeight: '400',
																width: '70%',
																marginLeft: '15%',
																marginTop: '15px',
																alignSelf: 'center',
																color: 'white',
															}}
														>
															{each.Desc}
														</Typography>
													</Fade>
												)}
											</>
										);
									})}
								</Box>
							</Box>
						</Parallax>
					</Box>
				</ParallaxProvider>
			)}
			{windowSize < 600 && (
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						height: '1250px',
						width: '100%',
						marginBottom: '40px',
					}}
				>
					{HomeDetailsData.map((each) => {
						return (
							<Box sx={{ marginBottom: '10px', height: '250px' }}>
								<img
									src={each.image}
									alt="Not found"
									style={{
										position: 'absolute',
										height: '240px',
										width: '100%',
										objectFit: 'cover',
										opacity: '0.5',
									}}
								/>
								<Box
									sx={{
										position: 'absolute',
										//width: '100%',
										marginTop: '20px',
										width: '80%',
										marginLeft: '10%',
									}}
								>
									<Typography
										sx={{
											textAlign: 'center',
											fontSize: '15pt',
											fontWeight: '700',
											color: 'primary.main',
										}}
									>
										{each.title}
									</Typography>
									<Typography
										sx={{
											textAlign: 'center',
											fontSize: '10pt',
											fontWeight: '400',
											color: 'white',
											paddingTop: '10px',
										}}
									>
										{each.Desc}
									</Typography>
								</Box>
							</Box>
						);
					})}
				</Box>
			)}
		</>
	);
};

export default ScrollingTab;
