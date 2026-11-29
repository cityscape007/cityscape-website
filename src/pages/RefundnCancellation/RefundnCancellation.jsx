/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
import { Box, Grid, Typography } from '@mui/material';
// import { AppContext } from '../Context';

const RefundnCancellation = () => (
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
						<Typography variant="h5">REFUND AND CANCELLATION</Typography>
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
							Refund and Cancellation{' '}
						</Typography>
						<Typography variant="body1" sx={{ mt: 3 }}>
							Cityscape reserves the right to cancel any due membership non-compliance of the terms and conditions of
							the Cityscape Lifestyle. Cityscape, at its sole discretion, may cancel any Membership(s):
						</Typography>
						<Typography sx={{ mt: 1 }}>
							{' '}
							<li>i. If it suspects a fraudulent transaction, or </li>
							<li>
								ii. If it suspects a customer has undertaken a transaction which is not in accordance with the Terms of
								Use or{' '}
							</li>
							<li>
								iii. For any reason outside the control of the Cityscape Lifestyle, including causes related logistical
								difficulties.{' '}
							</li>
							<li>iv. if the member applies to exit from the membership. </li>{' '}
						</Typography>{' '}
						<Typography sx={{ mt: 5 }} variant="h6">
							Exit Policy{' '}
						</Typography>
						<Typography sx={{ mt: 1 }}>
							{' '}
							<li>
								1. A member can exit from membership at any time at his/her sole discretion by submitting an application
								to the website or a written letter to the sales office in Cityscape International Limited.{' '}
							</li>
							<li>
								2. After verification of the application, cityscape will arrange for the exit agreement online or in the
								presence of the customer in the sales office during working hours.
							</li>
							<li>
								3. The Member will get a refund of the full amount of the stipulated membership scheme and accumulated
								profit and earnings of the member.
							</li>
							<li>
								4. all the amount will be transferred to the designated bank of the member or any other scheduled bank
								in Bangladesh.{' '}
							</li>{' '}
							<li>
								5. Cityscape will complete all refund procedures within 07 days of the application submitted by the
								Member.{' '}
							</li>{' '}
							<li>
								6. In case of part cancellations, the amount refunded will be corresponding to the part cancellation.
							</li>{' '}
						</Typography>{' '}
					</Box>
				</Box>
			</Grid>
			<Grid item xs={12} />
		</Grid>
	</Box>
);

export default RefundnCancellation;
