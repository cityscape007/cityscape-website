/* eslint-disable no-nested-ternary */

import { Box } from '@mui/material';
import { useRef } from 'react';
import { ParallaxProvider, useParallax } from 'react-scroll-parallax';

// import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
/* eslint-disable react/jsx-props-no-spreading */

const Gallery = () => {
	const target = useRef(null);

	const mid = useParallax({
		speed: 50,
		targetElement: target.current,
	});
	const close = useParallax({
		speed: 100,
		targetElement: target.current,
	});

	const midExtend = 50 * 5 * -1;
	// const closeExtend = 100 * 5 * -1;
	return (
		<>
			<ParallaxProvider scrollAxis="horizontal">
				<Box className="external" sx={{ height: '100vh', left: midExtend, right: midExtend }}>
					<div className="horizontal-scroll-wrapper">
						<div className="img-wrapper faster" ref={mid.ref}>
							<a
								href="https://altphotos.com/photo/retro-boy-doll-wearing-elegant-clothes-330/"
								target="_blank"
								rel="noopener noreferrer"
							>
								<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/74321/antiquedollboy.jpg" alt="" />
							</a>
						</div>

						<div className="img-wrapper slower vertical" ref={close.ref}>
							<a
								href="https://altphotos.com/photo/clocks-shop-exposition-window-reflecting-the-streets-277/"
								target="_blank"
								rel="noopener noreferrer"
							>
								<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/74321/windowshopclock.jpg" alt="" />
							</a>
						</div>

						<div className="img-wrapper slower slower-down">
							<a
								href="https://altphotos.com/photo/swans-and-ducks-swimming-in-a-river-264/"
								target="_blank"
								rel="noopener noreferrer"
							>
								<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/74321/swanduckriver.jpg" alt="" />
							</a>
						</div>

						<div className="img-wrapper">
							<a
								href="https://altphotos.com/photo/sidewalk-terrace-of-a-blue-facade-cafe-312/"
								target="_blank"
								rel="noopener noreferrer"
							>
								<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/74321/cafe-terrace.jpg" alt="" />
							</a>
						</div>

						<div className="img-wrapper slower">
							<a
								href="https://altphotos.com/photo/paris-waterfront-at-sunset-1555/"
								target="_blank"
								rel="noopener noreferrer"
							>
								<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/74321/paris-seine-boat.jpg" alt="" />
							</a>
						</div>

						<div className="img-wrapper faster1">
							<a
								href="https://altphotos.com/photo/old-man-leaning-over-the-barrier-looking-at-the-river-265/"
								target="_blank"
								rel="noopener noreferrer"
							>
								<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/74321/old-man-river.jpg" alt="" />
							</a>
						</div>

						<div className="img-wrapper slower slower2">
							<a
								href="https://altphotos.com/photo/cafe-terrace-with-a-row-of-retro-tables-261/"
								target="_blank"
								rel="noopener noreferrer"
							>
								<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/74321/cafe-table-street.jpg" alt="" />
							</a>
						</div>

						<div className="img-wrapper">
							<a
								href="https://altphotos.com/photo/street-scene-with-pedestrians-and-dogs-318/"
								target="_blank"
								rel="noopener noreferrer"
							>
								<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/74321/street-scene-people.jpg" alt="" />
							</a>
						</div>

						<div className="img-wrapper slower">
							<a
								href="https://altphotos.com/photo/tourist-barge-on-the-river-seine-near-notre-dame-266/"
								target="_blank"
								rel="noopener noreferrer"
							>
								<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/74321/notre-dame-river-boat.jpg" alt="" />
							</a>
						</div>

						<div className="img-wrapper slower last">
							<a
								href="https://altphotos.com/photo/skulls-decoration-in-a-shop-window-331/"
								target="_blank"
								rel="noopener noreferrer"
							>
								<img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/74321/shop-window-reflection.jpg" alt="" />
							</a>
						</div>
					</div>
				</Box>
			</ParallaxProvider>
		</>
	);
};

export default Gallery;
