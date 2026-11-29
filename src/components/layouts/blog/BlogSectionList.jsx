import { Box, CircularProgress, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { blogUrls, methods } from '../../../apis/urls';
import useAxios from '../../../apis/useAxios';
import AnimatedHeader from '../../atoms/AnimatedHeader';
import AbsoluteBorderedBackground from '../AbsoluteBorderedBackGround';
import BlogCard from './BlogCard';

const LINES_TO_SHOW = 4;
const useStyles = makeStyles((theme) => ({
	blogSection: {
		textAlign: 'center',
	},
	card: {},
	card__button: {
		backgroundColor: 'transparent',
		border: `1px solid ${theme.palette.primary.main} !important`,
	},
	card__icon: {
		color: theme.palette.primary.main,
	},
	oneLineEllipsis: {
		overflow: 'hidden',
		textOverflow: 'ellipsis',
		display: '-webkit-box',
		'-webkit-line-clamp': 1,
		'-webkit-box-orient': 'vertical',
	},
	multiLineEllipsis: {
		overflow: 'hidden',
		textOverflow: 'ellipsis',
		display: '-webkit-box',
		'-webkit-line-clamp': LINES_TO_SHOW,
		'-webkit-box-orient': 'vertical',
	},

	button: {
		color: '#fff !important',
		backgroundImage: `linear-gradient(90deg, #121D20 0%,#121D20 50%,${theme.palette.primary.main} 50%,${theme.palette.primary.main} 100%)`,
		backgroundSize: '200%',
		transition: 'background-position .3s cubic-bezier(.47, .1, 1, .63), color .2s linear !important',
		transitionDelay: '0.0s, 0.15s !important',
		borderRadius: '0 !important',
		padding: `${theme.spacing(1, 3)} !important`,
		// outline: `1px solid ${theme.palette.primary.main} !important`,
		outlineOffset: '10px',
		'&:hover': {
			color: '#272838 !important',
			backgroundPosition: '-100% 100%',
		},
	},
	button__container: {
		margin: theme.spacing(5, 0),
		border: `1px solid ${theme.palette.primary.main}`,
		display: 'inline-block',
		padding: theme.spacing(1),
	},
}));

const BlogSectionList = () => {
	const classes = useStyles();
	const { ref, inView } = useInView({
		threshold: 1,
	});
	const [blogData, setBlogData] = useState([]);
	const { loading, requestToServerWith, error: requestError } = useAxios();

	useEffect(() => {
		// eslint-disable-next-line no-unused-vars
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: blogUrls.blogList,
				method: methods.GET,
			});
			setBlogData(response?.data?.data || []);
		};
		fetchData();
	}, [requestToServerWith]);

	console.log(blogData);

	return (
		<Box>
			{!loading && !requestError ? (
				<section className={classes.blogSection}>
					<AbsoluteBorderedBackground />
					<Box sx={{ position: 'relative', justifyContent: 'center', padding: (theme) => theme.spacing(15) }}>
						<Box ref={ref}>
							<Typography
								fontStyle="italic"
								fontWeight="bold"
								variant="h6"
								sx={{ color: (theme) => theme.palette.primary.main, mb: 2 }}
							>
								Our Blog
							</Typography>
							<AnimatedHeader inView={inView} label="Be First Who Read News" />
						</Box>

						<Box
							sx={{
								display: 'inline-flex',
								flexWrap: 'wrap',
								gap: 5,
								mx: 'auto',
								width: '90%',
								justifyContent: 'space-between',
							}}
						>
							{blogData.map((blog) => (
								<BlogCard key={blog.blogId} blog={blog} />
							))}
						</Box>
					</Box>
				</section>
			) : (
				<CircularProgress />
			)}
		</Box>
	);
};

export default BlogSectionList;
