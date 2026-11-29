/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-props-no-spreading */
import { Avatar, Box, Divider, Rating, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import Slider from 'react-slick';
// import DJImage from '../../../assets/images/maleuser.png';
import fuser from '../../../assets/images/femaleuser.png';
import muser from '../../../assets/images/maleuser.png';

const settings = {
	dots: true,
	autoplay: true,
	autoplaySpeed: 5000,
	infinite: true,
	speed: 1000,
	slidesToShow: 1,
	slidesToScroll: 1,
	dotsClass: 'slick-dots slick-thumb slick-quote',
	appendDots: (dots) => <ul style={{ bottom: '-50px' }}>{dots}</ul>,
	customPaging: () => (
		<Box sx={{ width: 10, height: 10, borderRadius: '50%', border: '1px solid white', overflow: 'hidden' }} />
	),
};

const useStyles = makeStyles((theme) => ({
	section: {
		position: 'relative',
		padding: theme.spacing(20, 30),
		background: 'url(http://duruthemes.com/demo/html/cappa/demo2/img/slider/2.jpg) no-repeat',
		backgroundSize: 'cover',
		backgroundAttachment: 'fixed',

		'&:before': {
			position: 'absolute',
			content: "''",
			inset: 0,
			backgroundColor: '#000',
			opacity: 0.7,
		},
	},
	quote__svg: {
		position: 'absolute',
		opacity: 0.2,
		width: '80px',
		height: '80px',
		bottom: 0,
		right: 0,
		transform: 'rotate(180deg)',
	},
}));

const QuoteSection = () => {
	console.log('hello');
	const classes = useStyles();

	return (
		<section className={classes.section}>
			<Box>
				<Box sx={{ width: '80%', mx: 'auto', position: 'relative', color: 'white' }}>
					<Typography variant="caption" letterSpacing={8}>
						TESTIMONIALS
					</Typography>
					<Typography variant="h3" fontWeight={100} letterSpacing={4} mb={2}>
						What Client&apos;s Say?
					</Typography>

					<Divider sx={{ mb: 2, width: '20%' }} />

					<Slider {...settings}>
						<Box sx={{ position: 'relative' }}>
							<Typography lineHeight="2rem" variant="p">
								Spent a wonderful day in this place. Their amazing hospitality and quality of service amazed me. A
								perfect environment they are providing to have a relax after a hectic weekend. I would love come back
								again and again.
							</Typography>
							<Box sx={{ mt: 4, display: 'flex', gap: 2, alignItems: 'center' }}>
								<Avatar alt="Remy Sharp" src={muser} sx={{ width: 80, height: 80 }} />
								<Box>
									<Rating defaultValue={3} readOnly />
									<Typography letterSpacing={2}>Nazmul Chowdhury</Typography>
									<Typography variant="caption" letterSpacing={2}>
										Guest Review
									</Typography>
								</Box>
							</Box>
							{/* <img src={muser} alt="hello" className={classes.quote__svg} /> */}
						</Box>

						<Box sx={{ position: 'relative' }}>
							<Typography lineHeight="2rem" variant="p">
								The wide range of menu they served totally got me. I tasted multi-cuisine food from their restaurants
								and it was worth it. It was a great combination of food, drink and enjoyment. The waiters were very
								polite and friendly.
							</Typography>
							<Box sx={{ mt: 4, display: 'flex', gap: 2, alignItems: 'center' }}>
								<Avatar alt="Remy Sharp" src={muser} sx={{ width: 80, height: 80 }} />
								<Box>
									<Rating defaultValue={3} readOnly />
									<Typography letterSpacing={2}>Akhteruzzaman</Typography>
									<Typography variant="caption" letterSpacing={2}>
										Guest Review
									</Typography>
								</Box>
							</Box>
							{/* <img src={muser} alt="hello" className={classes.quote__svg} /> */}
						</Box>

						<Box sx={{ position: 'relative' }}>
							<Typography lineHeight="2rem" variant="p">
								I am happy to get all of my wants in one place. Their membership system has made my life easier. I have
								got spa, gym, steam and so on. The atmosphere of every service is praiseworthy and the people at service
								was really friendly and helpful.
							</Typography>
							<Box sx={{ mt: 4, display: 'flex', gap: 2, alignItems: 'center' }}>
								<Avatar alt="Remy Sharp" src={fuser} sx={{ width: 80, height: 80 }} />
								<Box>
									<Rating defaultValue={3} readOnly />
									<Typography letterSpacing={2}>Mehzabeen Maisha</Typography>
									<Typography variant="caption" letterSpacing={2}>
										Member Review
									</Typography>
								</Box>
							</Box>
							{/* <img src={fuser} alt="hello" className={classes.quote__svg} /> */}
						</Box>
					</Slider>
				</Box>
			</Box>
		</section>
	);
};

export default QuoteSection;
