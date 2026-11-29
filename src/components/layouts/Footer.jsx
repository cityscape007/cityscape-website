import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import WifiCalling3OutlinedIcon from '@mui/icons-material/WifiCalling3Outlined';
import { Box, Grid, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/images/cityscapelifestyle_logo.png';
// import Image from '../../assets/images/foot-bg.png';

const Footer = () => {
	const navigateTo = useNavigate();
	return (
		<>
			<Box
				sx={{
					padding: { xs: 5, sm: 8 },
					display: 'flex',
					justifyContent: 'center',
					// backgroundImage: `url(${Image})`,
					bgcolor: '#0C0404',
				}}
			>
				<Grid
					container
					spacing={0}
					direction="row"
					alignItems="center"
					justifyContent="center"
					rowSpacing={5}
					columnSpacing={5}
				>
					<Grid item xs={12} sm={4}>
						<img src={logo} alt="logo" width={200} />
						<Typography
							variant="subtitle1"
							sx={{
								textAlign: 'justify',
								paddingTop: (theme) => theme.spacing(3),
							}}
							fontWeight={300}
							className="textown text-white"
						>
							Cityscape Premiere Lifestyle Bangladesh&apos; s first high-end
							restaurant and club with exclusive services based on cutting-edge
							innovative technology where the membership is purchased and owned
							through the automated process to gain access to the lifestyle and
							various culinary cultures, and enrich social experiences.
						</Typography>
					</Grid>

					<Grid
						item
						xs={12}
						sm={4}
						direction="column"
						alignItems="center"
						justifyContent="center"
						className=" text-white"
					>
						{/* <Typography variant="h5" letterSpacing={2} sx={{ paddingBottom: (theme) => theme.spacing(2) }}>
							Quick Links
						</Typography> */}
						<Box
							component="ul"
							sx={{
								'& > li': {
									cursor: 'pointer',
									position: 'relative',
									// transition: 'all .5s',
									// width: 'fit-content',
									mb: 1,
									fontWeight: '100',

									'&:hover': {
										// paddingLeft: '1rem',
										'&:before': {
											// opacity: 1,
										},
									},
									'&:before': {
										// content: '""',
										// position: 'absolute',
										// top: '50%',
										// left: 0,
										// width: '6px',
										// height: '6px',
										// borderRadius: '50%',
										// backgroundColor: 'primary.main',
										// transform: 'translateY(-50%)',
										// opacity: 0,
										// transition: 'all .5s',
									},
								},
							}}
						>
							{/* content missing */}
							{/* <Box component="li" fontWeight="normal" onClick={() => navigateTo(`/trademark-notice`)}>
								<Typography>Trademark Notice</Typography>
							</Box> */}
							<Box
								sx={{ mt: 2 }}
								component="li"
								fontWeight="normal"
								className=" text-white"
								onClick={() => navigateTo(`/privacy-policy`)}
							>
								<Typography>Privacy Policy</Typography>
							</Box>
							<Box
								component="li"
								fontWeight="normal"
								className=" text-white"
								onClick={() => navigateTo(`/cookies-policy`)}
							>
								<Typography>Cookies Policy</Typography>
							</Box>
							<Box
								component="li"
								fontWeight="normalTe"
								onClick={() => navigateTo(`/terms-of-use`)}
							>
								<Typography>Terms of Use</Typography>
							</Box>
							<Box
								component="li"
								fontWeight="normal"
								onClick={() => navigateTo(`/refund-and-cancellation`)}
							>
								<Typography>Refund and Cancellation</Typography>
							</Box>

							<Box
								component="li"
								fontWeight="normal"
								onClick={() => navigateTo(`/careers`)}
							>
								<Typography>Careers with Lifestyle</Typography>
							</Box>
							<Box
								component="li"
								fontWeight="normal"
								onClick={() => navigateTo(`/upcomingprojects`)}
							>
								<Typography>Upcoming Projects</Typography>
							</Box>
							<Box
								component="li"
								fontWeight="normal"
								onClick={() => navigateTo(`/membershiptools`)}
							>
								<Typography>Membership Tools</Typography>
							</Box>

							{/* content missing */}
							{/* <Box component="li" fontWeight="normal" onClick={() => navigateTo(`/faq`)}>
								<Typography>FAQs</Typography>
							</Box> */}
						</Box>
					</Grid>

					<Grid item xs={12} sm={4} className=" text-white">
						<Typography variant="h5">Contact</Typography>
						<Typography
							variant="body1"
							fontWeight={400}
							fontSize="1rem"
							mb={2}
							className="textown"
							sx={{ paddingTop: (theme) => theme.spacing(2) }}
						>
							Cityscape Tower, 53 Gulshan Avenue,
							<br /> Gulshan 1, Dhaka-1212, Bangladesh
						</Typography>
						<Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
							<WifiCalling3OutlinedIcon fontSize="1rem" />
							<Typography variant="body1" fontSize="1rem">
								+880 1324-249067
							</Typography>
						</Box>

						<Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
							<EmailIcon fontSize="1rem" />

							<Typography variant="body1" fontSize="1rem">
								info@cityscapelifestyle.com
							</Typography>
						</Box>

						<Box sx={{ display: 'flex', gap: 2 }}>
							<FacebookIcon
								fontSize="small"
								sx={{
									cursor: 'pointer',
									transition: 'all 0.5s',
									'&:hover': { color: 'primary.main' },
								}}
								onClick={() => {
									window.open(
										'https://www.facebook.com/Cityscape.International.Limited',
										'_blank'
									);
								}}
							/>
							<InstagramIcon
								fontSize="small"
								sx={{
									cursor: 'pointer',
									transition: 'all 0.5s',
									'&:hover': { color: 'primary.main' },
								}}
								onClick={() => {
									window.open(
										'https://www.instagram.com/cityscape_international/',
										'_blank'
									);
								}}
							/>
							<TwitterIcon
								fontSize="small"
								sx={{
									cursor: 'pointer',
									transition: 'all 0.5s',
									'&:hover': { color: 'primary.main' },
								}}
								onClick={() => {
									window.open('https://twitter.com/CityscapeSocial', '_blank');
								}}
							/>
							<LinkedInIcon
								fontSize="small"
								sx={{
									cursor: 'pointer',
									transition: 'all 0.5s',
									'&:hover': { color: 'primary.main' },
								}}
								onClick={() => {
									window.open(
										'https://www.linkedin.com/company/cityscape-international-ltd',
										'_blank'
									);
								}}
							/>
						</Box>
						<br />

						<Box sx={{ display: 'flex', gap: 2 }}>
							<div className="footer-block">
								<div className="footer-block-title">DOWNLOAD OUR APP</div>
								<div className="row">
									<li className="row">
										<a href="" className="row" target="_blank" rel="noreferrer">
											<img
												style={{ marginLeft: '-15%' }}
												src="./applepng.png"
												alt="apple-store"
												width="175px"
											/>
										</a>
									</li>
									<Box className="row" marginLeft={14} marginTop={-5}>
										<a
											href="./app-release.apk"
											className="row"
											target="_blank"
											rel="noreferrer"
										>
											<img
												style={{
													marginInlineStart: '6%',
													marginTop: '-50%',
													marginLeft: '4%',
												}}
												src="./android.png"
												alt="android-store"
												width="120px"
											/>
										</a>
									</Box>
								</div>
							</div>
						</Box>
					</Grid>
				</Grid>
			</Box>
			<Box
				sx={{
					padding: (theme) => theme.spacing(2),
					display: 'flex',
					justifyContent: 'center',
					bgcolor: 'background.default2',
				}}
			>
				<Typography variant="caption" className="textown" fontSize={15}>
					<p>
						Copyright ©{new Date().getFullYear()}, Cityscape International
						Limited. All rights reserved.
					</p>
					{/* Copyright © 2023 Cityscape International Limited. All rights reserved. */}
				</Typography>
			</Box>
		</>
	);
};
export default Footer;
