/* eslint-disable react/jsx-props-no-spreading */
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const LineSVG = (props) => {
	const { ref, inView } = useInView({
		threshold: 0.25,
	});
	return (
		<motion.svg
			version="1.1"
			xmlns="http://www.w3.org/2000/svg"
			x="0px"
			y="0px"
			viewBox="0 0 1000 1000"
			enable-background="new 0 0 1000 1000"
			{...props}
			ref={ref}
		>
			<motion.path
				initial={{ pathLength: 0 }}
				animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
				transition={{ duration: 2, ease: 'easeInOut' }}
				fill="#9C7C57"
				stroke="#9C7C57"
				d="M41.862232,214.249536q242.61354-101.300017,242.10704-101.806517"
			/>
		</motion.svg>
	);
};

export default LineSVG;
