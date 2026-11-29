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
						<Typography variant="h5">PRIVACY POLICIES</Typography>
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
							PRIVACY POLICY{' '}
						</Typography>
						<Typography variant="body1" sx={{ mt: 5 }}>
							This privacy policy sets out how cityscapelifestyle.com uses and protects any information that you give
							cityscapelifestyle.com when you use this website. cityscapelifestyle.com is committed to ensuring that
							your privacy is protected. Should we ask you to provide certain information by which you can be identified
							when using this website, then you can be assured that it will only be used in accordance with this privacy
							statement. cityscapelifestyle.com may change this policy from time to time by updating this page. You
							should check this page from time to time to ensure that you are happy with any changes.
						</Typography>
						<Typography sx={{ mt: 5 }} variant="h6">
							What we collect{' '}
						</Typography>
						<Typography variant="body1" sx={{ mt: 5 }}>
							<Typography sx={{ mt: 1 }}>
								<li> We may collect the following information:</li>{' '}
							</Typography>
							<li>• Name </li>
							<li>• Contact information including email address </li>
							<li>• Demographic information such as postcode, preferences and interests </li>
							<li>• Other information relevant to customer surveys and/or offers </li>
							<Typography sx={{ mt: 1 }}>
								{' '}
								For the exhaustive list of cookies we collect see the List of cookies we collect section.{' '}
							</Typography>{' '}
							<Typography sx={{ mt: 1 }}> What we do with the information we gather </Typography>
							<Typography sx={{ mt: 1 }}>
								{' '}
								We require this information to understand your needs and provide you with a better service, and in
								particular for the following reasons:{' '}
							</Typography>{' '}
							<li>• Internal record keeping. </li>
							<li>• We may use the information to improve our products and services. </li>
							<li>
								• We may periodically send promotional emails about new products, special offers or other information
								which we think you may find interesting using the email address which you have provided.{' '}
							</li>
							<li>
								• From time to time, we may also use your information to contact you for market research purposes. We
								may contact you by email, phone, fax or mail. We may use the information to customise the website
								according to your interests.
							</li>
						</Typography>
						<Typography sx={{ mt: 5 }} variant="h6">
							Security{' '}
						</Typography>
						<Typography variant="body1" sx={{ mt: 5 }}>
							We are committed to ensuring that your information is secure. In order to prevent unauthorised access or
							disclosure, we have put in place suitable physical, electronic and managerial procedures to safeguard and
							secure the information we collect online.
						</Typography>
					</Box>
				</Box>
			</Grid>
			<Grid item xs={12} />
		</Grid>
	</Box>
);

export default PrivacyPolicy;
