import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { Box, CardMedia, Divider, Grid, Typography } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import data from './data';

const ItemDetailsExploreMore = ({ type = '', scrollTo = null }) => {
	// eslint-disable-next-line no-unused-vars
	const [moreData, moreDataSet] = useState([]);

	useEffect(() => {
		moreDataSet(data.filter((item) => item.type === type));
	}, [type]);

	return (
		<Grid container maxWidth="lg" sx={{ margin: '0 auto', padding: '50px 10px' }}>
			<Grid item xs={12}>
				<Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
					<Typography variant="h4">Explore More</Typography>

					<Divider />

					<Box container columns={{ xs: 4, sm: 8, md: 12 }} sx={{ gap: 2, display: 'flex' }}>
						{moreData.map((item) => (
							<Box sx={{ flex: 1 }} item center xs={12} sm={4} md={4} key={item.id}>
								<Link to={`/ownership/${item.id}`} style={{ textDecoration: 'none' }} onClick={scrollTo}>
									<Card
										sx={{
											background: (theme) => theme.palette.secondary.main,
											border: (theme) => `1px dotted ${theme.palette.secondary.dark}`,
											borderRadius: 3,
											boxShadow: '0 1rem 3rem rgba(0,0,0,.175)!important',
											p: 2,
											height: '100%',
										}}
									>
										<CardHeader
											avatar={<Avatar aria-label="recipe">{item.name[0]}</Avatar>}
											action={
												<IconButton aria-label="settings">
													<MoreHorizIcon />
												</IconButton>
											}
											title={<Typography variant="h6">{item.name}</Typography>}
										/>

										<CardMedia
											component="img"
											image={item.image}
											height="250"
											sx={{
												// margin: '10px',
												borderRadius: 2,
												border: (theme) => `2px solid ${theme.palette.primary.main}`,
											}}
											alt="Paella dish"
										/>

										<CardContent sx={{ px: 0 }}>
											<Typography mb={0.5} fontWeight={400} variant="h6">
												{item.productName}
											</Typography>
											<Typography variant="h6" fontWeight={500} sx={{ color: (theme) => theme.palette.primary.main }}>
												{item.price} BTC
											</Typography>
										</CardContent>
									</Card>
								</Link>
							</Box>
						))}
					</Box>
				</Box>
			</Grid>
		</Grid>
	);
};

export default ItemDetailsExploreMore;
