import MenuIcon from '@material-ui/icons/Menu';
import { Box } from '@mui/material';
import { useEffect, useState } from 'react';

const SimpleHeader = (props) => {
	const [windowSize, setWindowSize] = useState(1000);

	useEffect(() => {
		setWindowSize(window.innerWidth);
		window.addEventListener('resize', () => setWindowSize(window.innerWidth));
	}, []);

	return (
		<Box style={{ position: 'relative' }}>
			<Box
				style={{
					position: 'absolute',
					top: props.tab > -303 ? -60 : 0,
					backgroundColor: '#000',
					opacity: '0.8',
					height: '60px',
					width: '100%',
					color: 'black',
					// boxShadow: props.tab > -303 ? '' : '0px 5px 20px white',
					transition: 'all 800ms',
					transitionDelay: '700ms',
				}}
			></Box>
			<Box
				className="justify-center"
				style={{
					position: 'absolute',
					display: 'flex',
					flexDirection: 'row',
					backgroundColor: 'transparent',
					height: '60px',
					width: '100%',
					color: 'black',
					transition: 'top 800ms',
					transitionDelay: '700ms',
				}}
			>
				<Box
					sx={{
						position: 'absolute',
						left: '0',
						// width: { lg: '40%', sm: '30%', xl: '20%' },
						alignItem: 'center',
						alignSelf: 'center',
					}}
				>
					<MenuIcon
						style={{
							color: 'grey',
							marginLeft: '20px',
							transform: 'scale(1.3)',
						}}
						onClick={props.handleModal}
					></MenuIcon>
				</Box>
				<Box
					color="primary.main"
					sx={{
						fontWeight: 500,
						alignItems: 'start',
						alignSelf: 'center',
						marginLeft: { md: '0%', sm: '10%', lg: '0%', xl: '0%' },
						// width: '60%',
						opacity: props.tab < -303 ? 1 : 0,
						transition: 'opacity 500ms',
						transitionDelay: '500ms',
					}}
				>
					<img
						style={{
							// width: `${
							// 	windowSize > 900 || windowSize > 900 ? '450px' : '300px'
							// }`,
							height: `${windowSize > 900 ? '25px' : '18px'}`,
							marginLeft: '7%',
						}}
						alt="Cityscape Lifestyle"
						src="./logotext.png"
					></img>
				</Box>
				<Box
					sx={{
						position: 'absolute',
						display: { xl: 'block', lg: 'block', sm: 'none', xs: 'none' },

						marginRight: '50px',
						alignSelf: 'center',
						textAlign: 'center',
						width: '4%',
						marginLeft: '96%',
						transition: 'color 500ms',
						transitionDelay: '1500ms',
					}}
					className="text-xl text-white font-medium font-sans antialiased "
					onClick={() =>
						window.scroll({
							top: document.body.offsetHeight - 1250,
							left: 0,
							behavior: 'smooth',
						})
					}
				>
					Join Us
				</Box>
			</Box>
		</Box>
	);
};

export default SimpleHeader;
