/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
import { Box, Grid, Typography } from '@mui/material';
// import { AppContext } from '../Context';

const PrivacyPolicy = () => (
	<Box sx={{ padding: (theme) => theme.spacing(10) }}>
		<Grid container spacing={2}>
			<Grid item xs={12}>
				<Box
					sx={{
						mb: 2,
						display: 'flex',
						flexDirection: 'column',

						overflow: 'hidden',
						overflowY: 'scroll',
					}}
				>
					<Box sx={{ textAlign: 'center' }}>
						<Typography variant="h5">COOKIES POLICIES</Typography>
					</Box>
					<Box sx={{ textAlign: 'justify' }}>
						{/* <Typography variant="body1" sx={{ mt: 5 }}>
							This EXIT AGREEMENT (“Agreement”) is entered into this day,_____________ (the "Effective Date"), by and
							between Mr. Rahim and Cityscape Lifestyle.
						</Typography> */}
						{/* <Typography variant="body1">
							WHEREAS, the Parties wish to set forth and confirm theé re speat respect to 's exit from the Compasiy:
						</Typography>
						<Typography variant="body1">
							WHEREAS, the Parties desire an orderly exit for below, the Parties agree as follows:
						</Typography> */}
						<Typography sx={{ mt: 5 }} variant="h6">
							How we use cookies{' '}
						</Typography>
						<Typography variant="body1" sx={{ mt: 5 }}>
							A cookie is a small file which asks permission to be placed on your computer's hard drive. Once you agree,
							the file is added and the cookie helps analyse web traffic or lets you know when you visit a particular
							site. Cookies allow web applications to respond to you as an individual. The web application can tailor
							its operations to your needs, likes and dislikes by gathering and remembering information about your
							preferences.
						</Typography>
						<Typography sx={{ mt: 1 }}>
							{' '}
							We use traffic log cookies to identify which pages are being used. This helps us analyse data about web
							page traffic and improve our website in order to tailor it to customer needs. We only use this information
							for statistical analysis purposes and then the data is removed from the system.{' '}
						</Typography>{' '}
						<Typography sx={{ mt: 1 }}>
							{' '}
							Overall, cookies help us provide you with a better website, by enabling us to monitor which pages you find
							useful and which you do not. A cookie in no way gives us access to your computer or any information about
							you, other than the data you choose to share with us. You can choose to accept or decline cookies. Most
							web browsers automatically accept cookies, but you can usually modify your browser setting to decline
							cookies if you prefer. This may prevent you from taking full advantage of the website.{' '}
						</Typography>
						<Typography sx={{ mt: 5 }} variant="h6">
							Links to other websites{' '}
						</Typography>
						<Typography sx={{ mt: 1 }}>
							{' '}
							Our website may contain links to other websites of interest. However, once you have used these links to
							leave our site, you should note that we do not have any control over that other website. Therefore, we
							cannot be responsible for the protection and privacy of any information which you provide whilst visiting
							such sites and such sites are not governed by this privacy statement. You should exercise caution and look
							at the privacy statement applicable to the website in question.
						</Typography>{' '}
						<Typography sx={{ mt: 5 }} variant="h6">
							Controlling your personal information{' '}
						</Typography>
						<Typography sx={{ mt: 1 }}>
							{' '}
							You may choose to restrict the collection or use of your personal information in the following ways:
						</Typography>{' '}
						<Typography sx={{ mt: 1 }}>
							{' '}
							<li>
								• Whenever you are asked to fill in a form on the website, look for the box that you can click to
								indicate that you do not want the information to be used by anybody for direct marketing purposes{' '}
							</li>
							<li>
								• If you have previously agreed to us using your personal information for direct marketing purposes, you
								may change your mind at any time by writing to or emailing us at customer service. (Email Address){' '}
							</li>
						</Typography>{' '}
						<Typography sx={{ mt: 1 }}>
							{' '}
							We will not sell, distribute or lease your personal information to third parties unless we have your
							permission or are required by law to do so. We may use your personal information to send you promotional
							information about third parties which we think you may find interesting if you tell us that you wish this
							to happen.
						</Typography>{' '}
						<Typography sx={{ mt: 1 }}>
							{' '}
							You may request details of personal information which we hold about you under the Data Protection laws of
							Bangladesh. A small fee will be payable. If you would like a copy of the information held on you please
							write to. (email Address)
						</Typography>{' '}
						<Typography sx={{ mt: 1 }}>
							{' '}
							If you believe that any information we are holding on you is incorrect or incomplete, please write to or
							email us as soon as possible, at the above address. We will promptly correct any information found to be
							incorrect.
						</Typography>{' '}
						<Typography sx={{ mt: 5 }} variant="h6">
							List of cookies we collect{' '}
						</Typography>
						<Typography sx={{ mt: 1 }}>
							{' '}
							The table below lists the cookies we collect and what information they store.
						</Typography>{' '}
					</Box>
				</Box>
			</Grid>
			<Grid item xs={12} />
		</Grid>
	</Box>
);

export default PrivacyPolicy;
