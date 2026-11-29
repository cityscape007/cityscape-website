import { Container } from '@mui/material';
import FlipBook from './FlipBook';

const Brochure = () => (
	<Container
		sx={{
			padding: (theme) => theme.spacing(2), // 默认值
			'@media (min-width:600px)': {
				padding: (theme) => theme.spacing(4),
			},
			'@media (min-width:960px)': {
				padding: (theme) => theme.spacing(10), // 大屏幕使用10单位
			},
		}}
	>
		<FlipBook />
	</Container>
);
export default Brochure;
