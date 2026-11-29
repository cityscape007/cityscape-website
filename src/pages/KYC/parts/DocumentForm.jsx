/* eslint-disable react/jsx-props-no-spreading */

import { Box, Checkbox, Grid, Link, Modal, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';

import React, { useEffect, useState } from 'react';
import { customerUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import FileInput from '../../../components/atoms/FileInput';

const useStyles = makeStyles((theme) => ({
	button__container: {
		border: `1px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(0.5),
	},
	modal: {
		position: 'absolute',
		top: '50%',
		left: '50%',
		transform: 'translate(-50%, -50%)',
		width: '90%',
		height: '70%',
		overflowY: 'scroll',
		backgroundColor: '#121D20',
		border: '2px solid #000',
		boxShadow: 24,
		padding: theme.spacing(4),
		textAlign: 'center',
	},
}));
const DocumentForm = (props) => {
	const { requestToServerWith } = useAxios();
	const [customerProfileInfo, setCustomerProfile] = useState({});
	const classes = useStyles();
	const [showModal, setShowModal] = useState(false);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await requestToServerWith({
					url: customerUrls.profileDetail,
					method: methods.GET,
				});
				console.log(response.data.data.identityDocument);
				setCustomerProfile(response.data.data.identityDocument);
				// setWebLoading(true);
			} catch (e) {
				console.log(e);
			}
		};
		fetchData();
	}, [requestToServerWith]);
	console.log(customerProfileInfo);
	const {
		formField: { photo, identityImage, selfieWithIDPhoto },
		step,
	} = props;

	return (
		<Box sx={{ padding: (theme) => theme.spacing(5) }}>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
				<Box mb={4}>
					<Typography variant="h4" fontWeight="bold">
						Upload your document
					</Typography>
					<Typography sx={{ color: '#B2B7BA' }}>please upload your document & complete the registration. </Typography>
				</Box>
				<Typography sx={{ color: 'primary.main' }}>Step {step + 1} / 5</Typography>
			</Box>
			<fieldset style={{ border: 'none', padding: '0' }}>
				<Grid container spacing={2}>
					<Grid container item md={4} sm={4} xs={12} autoComplete="off">
						{customerProfileInfo.photoUrl ? (
							<Grid
								container
								sx={{
									pt: 3,
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
								}}
								item
								xs={12}
								md={6}
							>
								<Grid item>
									<Typography
										sx={{
											marginBottom: '10px',
											textTransform: 'uppercase',
											marginLeft: '120px',
											letterSpacing: 2,
											fontSize: '0.775rem',
											opacity: 'inherit',
										}}
										// variant="h6"
									>
										Profile
									</Typography>
								</Grid>
								<Grid item sx={{ pl: 3 }}>
									<img
										src={customerProfileInfo.photoUrl}
										alt="personalImage"
										width="175%"
										style={{
											marginLeft: '0rem',
											marginBottom: '35px',
											borderImage: 'revert-layer',
										}}
									/>
								</Grid>
							</Grid>
						) : (
							<FileInput
								required
								label={photo.label}
								name={photo.name}
								type="file"
								// maxSize={maxFileSize}
								sx={{ mb: 2 }}
							/>
						)}
					</Grid>
					<Grid container item md={4} sm={4} xs={12} autoComplete="off">
						{customerProfileInfo.identityImageUrl ? (
							<Grid
								container
								sx={{
									pt: 3,
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
								}}
								item
								xs={12}
								md={6}
							>
								<Grid item>
									<Typography
										sx={{
											marginBottom: '10px',
											textTransform: 'uppercase',
											marginLeft: '120px',
											opacity: 'inherit',
											fontSize: '0.775rem',
											letterSpacing: 2,
										}}
										// variant="h6"
									>
										Identity
									</Typography>
								</Grid>
								<Grid item sx={{ pl: 3 }}>
									<img
										src={customerProfileInfo.identityImageUrl}
										alt="identityImage"
										width="175%"
										style={{
											marginLeft: '0rem',
											marginBottom: '35px',
											borderImage: 'revert-layer',
										}}
									/>
								</Grid>
							</Grid>
						) : (
							<FileInput
								required
								label={identityImage.label}
								name={identityImage.name}
								type="file"
								// maxSize={maxFileSize}
								sx={{ mb: 2 }}
							/>
						)}
					</Grid>
					<Grid container item md={4} sm={4} xs={12} autoComplete="off">
						{customerProfileInfo.selfieWithIdurl ? (
							<Grid
								container
								sx={{
									pt: 3,
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
								}}
								item
								xs={12}
								md={6}
							>
								<Grid item>
									<Typography
										sx={{
											marginBottom: '10px',
											textTransform: 'uppercase',
											marginLeft: '120px',
											opacity: 'inherit',
											fontSize: '0.775rem',
											letterSpacing: 2,
										}}
										// variant="h6"
									>
										selfie
									</Typography>
								</Grid>
								<Grid item sx={{ pl: 3 }}>
									<img
										src={customerProfileInfo.selfieWithIdurl}
										alt="selfiWithImage"
										width="175%"
										style={{
											marginLeft: '0rem',
											marginBottom: '35px',
											borderImage: 'revert-layer',
										}}
									/>
								</Grid>
							</Grid>
						) : (
							<FileInput
								required
								label={selfieWithIDPhoto.label}
								name={selfieWithIDPhoto.name}
								type="file"
								// maxSize={maxFileSize}
								sx={{ mb: 2 }}
							/>
						)}
					</Grid>
				</Grid>
				<Grid container spacing={2}>
					<Grid item md={6} sm={6} xs={12} autoComplete="off">
						<Checkbox required label="agree" name="agree" />I agree to the{' '}
						<Link
							onClick={() => {
								setShowModal(true);
								console.info("I'm a button.");
							}}
						>
							terms & conditions
						</Link>
					</Grid>
					<Grid item md={6} sm={6} xs={12} autoComplete="off">
						<Checkbox required label="hereby" name="hereby" />I hereby, declare that all the information provided here,
						is given with my consent and acknowledgement. I have understood the registration procedure and I promise not
						to use this for any fraudulent or criminal activities.
					</Grid>
				</Grid>
			</fieldset>
			<Modal open={showModal} onClose={() => setShowModal(false)}>
				<Box className={classes.modal}>
					<div>
						<h1>Cityscape Lifestyle</h1>
					</div>

					<h2>
						<u>Terms & Conditions</u>
					</h2>
					<p>
						This website is made available to you, the user, member or customer subject to these terms and conditions.
					</p>

					<h2>Who Are We?</h2>
					<p>
						This Site is operated by Cityscape Lifestyle; a company registered in People`s Republic of Bangladesh under
						registration number _____ and our registered address is Cityscape Tower, 53 Gulshan Avenue, Gulshan 1,
						Dhaka-1212, Bangladesh(VAT number _____) (“we” “us” and “our” being interpreted accordingly).
					</p>

					<h2>Content on This Site</h2>
					<p>
						Your use of this Site and its contents including, without limit, any text, data, logos, graphics,
						photographs, images, animations, software, apps, forms, videos, music and other audio/visual materials that
						you access is subject to these Terms. Any Content that you access on this Site is either owned by us (or
						third parties who licence such Content to us) and is made available only for your own personal use on the
						condition that you must not republish, post, transmit, edit, adapt, syndicate or distribute any Content
						without our prior written permission.
					</p>

					<p>
						To the maximum extent legally permitted, you cannot link to or seek to extract data from this Site or
						reutilise any part of this Site or Content for any commercial purpose or use our Trade Marks in a way that
						suggests that you or your business has any endorsement from or affiliation to us without our prior written
						permission (at our sole discretion).
					</p>

					<h2>Your Use of This Site</h2>
					<p>
						You must only use this Site for legal purposes in accordance with these Terms and are prohibited from using
						our Site to engage in any fraudulent activity or in a manner that (in our reasonable opinion) is liable to
						damage our business or harm other users. Your use of our Site is subject to our membership rules and other
						policies or guidelines that we may communicate to you from time to time.
					</p>

					<p>
						You also undertake that any personal data and other information you may provide to us when registering or
						signing up to any services on this Site is complete, accurate and up to date. In relation to any material
						you submit to us or post on this Site, you undertake to us that either you own this material or have the
						necessary rights, clearances and or approvals you need to submit or post such material.
					</p>

					<p>
						You agree to compensate us in relation to any third party legal actions or claims that are made against us
						and for any associated losses, damages or expenses (including any legal expenses) that we suffer as a result
						of you breaching your obligations or undertakings.
					</p>

					<h2>Our Liabilities</h2>
					<p>
						Nothing in these Terms shall exclude or limit our liability for fraud or for death or personal injury
						resulting from our negligence (or the negligence of our employees or agents) or where applicable law does
						not permit us to restrict or exclude particular obligations or liabilities.
					</p>

					<h2>Privacy & Security</h2>
					<p>
						How we collect and process your personal data and safeguard your privacy is governed by our Privacy Policy
						(see below) and which forms part of these Terms. We also have a Cookie Policy (see below) that governs use
						of cookies and other tracking technologies which may be used on our Site.
					</p>

					<h2>Changes to These Terms</h2>
					<p>
						We may amend these Terms at any time, for example, where we add new services or features or where there is a
						change in applicable law. All such changes will take effect once these Terms have been updated and you will
						be assumed to have accepted any such changes if you continue to use the Site after the latest update.
					</p>

					<h2>Purcahse of Products or Services</h2>
					<p>
						If you elect to purchase any products or services which we offer to you through this Site this may be
						subject to new and/or additional terms and conditions which will be notified to you at the time.
					</p>

					<h2>Invalidity & Waiver</h2>
					<p>
						If any of these Terms is found by a court or a regulator to be invalid or unenforceable the other provisions
						shall continue to apply to the maximum extent legally permitted. No waiver of any of these Terms shall be
						effective unless made in writing by us and a waiver (or non-enforcement) shall not be construed as a waiver
						of any subsequent breach.
					</p>

					<h2>Governing Law</h2>
					<p>
						In the event of any dispute between you and us concerning these Terms, the laws of People`s Republic of
						Bangladesh will apply. If you wish to take court proceedings against us, you should do so within People`s
						Republic of Bangladesh, except to the extent that applicable law in your country of residence requires
						mandatory application of another law and/or jurisdiction and/or language and such requirement cannot
						lawfully be excluded under these Terms in which case such law and/or jurisdiction and/or language shall
						apply, as far as legally required.
					</p>

					<h2>Contact Us</h2>
					<p>
						If you have any questions or complaints regarding the Site or these Terms, you can contact us by emailing
						info@cityscapeintl.com
					</p>
				</Box>
			</Modal>
		</Box>
	);
};

export default DocumentForm;
