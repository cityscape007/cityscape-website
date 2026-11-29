/* eslint-disable no-unused-vars */
import { alpha } from '@mui/material';
import Box from '@mui/material/Box';
import { makeStyles } from '@mui/styles';
import { Link } from 'react-router-dom';
import PremiumMembership from '../../../assets/svgs/PremiumMembership.svg';

const useStyles = makeStyles(() => ({}));

const StoreItem = ({ item = {} }) => (
	<Link to={`/store/${item.id}`} style={{ textDecoration: 'none' }}>
		<Box sx={{ background: (theme) => theme.palette.primary }}>
			{/* <Card
				sx={{
					maxWidth: 400,
					background: (theme) => theme.palette.secondary.main,
					border: (theme) => `1px dotted ${theme.palette.primary.dark}`,
					borderRadius: 3,
					boxShadow: '0 1rem 3rem rgba(0,0,0,.175)!important',
				}}
			>
				<CardActionArea>
					<CardMedia
						component="img"
						image={item.image}
						height="250"
						sx={{
							width: { xs: 250, sm: 300, md: 350 },
							margin: '0 auto',
							borderRadius: 2,
							p: 2,
							// border: (theme) => `2px solid ${theme.palette.primary.main}`,
						}}
						alt="Paella dish"
					/>

					<CardContent sx={{ display: 'flex', justifyContent: 'space-between' }}>
						<Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
							<Box>
								<Typography mb={0.5} fontWeight={400} variant="h6">
									{item.productName}
								</Typography>
								<Rating name="read-only" size="small" value={item.rating} readOnly />
							</Box>

							<Box>
								<Typography mb={0.5} variant="subtitle2" sx={{ color: (theme) => theme.palette.primary.main }}>
									Current Bit
								</Typography>
								<Typography variant="body1" fontWeight={500}>
									{item.price} BTC
								</Typography>
							</Box>
						</Box>

						<Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
							<Box>
								<Typography mb={0.5} variant="subtitle2" sx={{ color: (theme) => theme.palette.primary.main }}>
									Auction Ending In
								</Typography>
								<Typography variant="body1" fontWeight={350}>
									{item.time}
								</Typography>
							</Box>

							<Box>
								<Button
									variant="outlined"
									sx={{
										padding: '6px 25px',
										margin: '10px 0px 0px 0px',
										fontWeight: '350',
										color: (theme) => theme.palette.primary.main,
										borderColor: (theme) => theme.palette.primary.main,
										':hover': {
											color: (theme) => theme.palette.text.primary,
											borderColor: (theme) => theme.palette.primary.main,
											background: (theme) => theme.palette.primary.main,
										},
									}}
								>
									Place A Bid
								</Button>
							</Box>
						</Box>
					</CardContent>
				</CardActionArea>
			</Card> */}
			<div className="b-game-card">
				<Box
					className="b-game-card__cover"
					sx={{
						backgroundImage: `url(${PremiumMembership})`,
						backgroundSize: 'contain',
						backgroundPosition: 'center center',
						backgroundRepeat: 'no-repeat',
						backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.5),
					}}
				/>
			</div>
		</Box>
	</Link>
);

export default StoreItem;
