/* eslint-disable react/no-unescaped-entities */

import { Box, Container } from '@mui/material';
import React from 'react';
// import iframe from 'react-iframe';

const VideoPlaySection = () => (
	// const [showMore, setShowMore] = useState(false);

	<>
		{/* <ReadMoreReact
				text="Offering guests a choice of 208 luxuriously appointed rooms and suites"
				min={250}
				ideal={100}
				max={50}
			/> */}
		{/* <Box
			sx={{
				fontSize: '45px',
				marginLeft: '36%',
				fontFamily: 'crimson_roman, sans-serif',
				fontWeight: 'lighter',
			}}
		>
			CITYSCAPE LIFESTYLE INNOVATION
		</Box> */}
		<br />
		<Box className="content_hide" style={{ display: 'block' }} />

		{/* <Typography
			sx={{
				// marginInlineStart: '80px',
				marginLeft: '100px',
				marginRight: '80px',
				letterSpacing: 0.5,
				textAlign: 'match-parent',

				fontSize: '0.775rem',
				opacity: 'inherit',
			}}
		>
			Cityscpae lifestyle All the guest rooms are stylish and specious with a rustic style of the natural material,
			guest can enjoy private balcony, surrounding with green garden or lagoon pool for Tropical Garden rooms, and
			minimum 30 sqm. of living space for Suite rooms. Offering guests a choice of 208 luxuriously appointed rooms and
			suites, all elegantly encapsulating the seaside atmosphere, your accommodation is stylishly designed using natural
			materials with a modern, come rustic driftwood feel. All rooms, while efficiently air conditioned, enjoy their own
			private balcony to ensure you can always experience the tropical wonderland during your stay.Choose between rooms
			and suites surrounded by gardens with established rainforest trees or lagoon rooms offering pool and ocean views.
			Why not spoil your self and choose a pool access suite with your pool literally at your door step.
		</Typography> */}

		<br />

		<Container maxWidth="lg" />
		<Box className="playerDiv">
			<video width="95%" style={{ paddingLeft: '5%' }} muted autoPlay loop>
				<source src="./Cityverse%20version%203.mp4" type="video/mp4" />
				<source src="mov_bbb.ogg" type="video/ogg" />
			</video>
		</Box>
	</>
);
export default VideoPlaySection;
