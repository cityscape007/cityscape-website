import { Box } from '@mui/material';
import { Fragment } from 'react';
import ReactDOM from 'react-dom';
import Header from '../Header';

const Underlay = (props) => {
	return (
		<Box
			style={{
				position: 'fixed',
				top: 0,
				left: 0,
				width: '100%',
				height: '100%',
				zIndex: 10,
			}}
			onClick={props.modalHandle}
		></Box>
	);
};

const Overlay = (props) => {
	return (
		<Box
			sx={{
				position: 'relative',
				backgroundColor: '#1D1F22',
				position: 'fixed',
				width: { xl: '30%', lg: '30%', md: '60%', sm: '60%', xs: '60%' },
				height: '100%',
				opacity: '0.98',
				zIndex: 110,
			}}
		>
			<Box sx={{ position: 'absolute', width: '100%' }}>
				<Header modalHandle={props.modalHandle} />
			</Box>
		</Box>
	);
};

const MenuModal = (props) => {
	return (
		<Fragment>
			{ReactDOM.createPortal(
				<Underlay modalHandle={props.handleModal}></Underlay>,
				document.getElementById('underlay_root')
			)}
			{ReactDOM.createPortal(
				<Overlay modalHandle={props.handleModal}></Overlay>,
				document.getElementById('overlay_root')
			)}
		</Fragment>
	);
};

export default MenuModal;
