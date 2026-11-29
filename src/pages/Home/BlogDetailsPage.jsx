import { Box, Breadcrumbs, Divider, Grid, Link, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { blogUrls, methods } from '../../apis/urls';
import useAxios from '../../apis/useAxios';
import BlogCard from '../../components/layouts/blog/BlogCard';

const BlogDetailsPage = () => {
	const [blogDetailsData, setBlogDetailsData] = useState([]);
	const [blogListData, setBlogListData] = useState([]);
	const { loading, requestToServerWith, error: requestError } = useAxios();
	const params = useParams();

	useEffect(() => {
		// eslint-disable-next-line no-unused-vars
		const { id } = params;
		const fetchData = async () => {
			const response = await requestToServerWith({
				url: `${blogUrls.blogDetails}?blogId=${id}`,
				method: methods.GET,
			});
			setBlogDetailsData(response?.data?.data || []);
			const response2 = await requestToServerWith({
				url: blogUrls.blogList,
				method: methods.GET,
			});
			console.log(response2?.data?.data);
			setBlogListData(response2?.data?.data || []);
		};
		fetchData();
	}, [requestToServerWith, setBlogDetailsData, setBlogListData, params]);
	console.log(blogDetailsData);
	console.log(blogListData);
	return (
		<>
			<Box sx={{ padding: (theme) => theme.spacing(15) }}>
				<Breadcrumbs aria-label="breadcrumb" separator="|" sx={{ pb: 1 }}>
					<Link underline="hover" color="inherit" href="/">
						Home
					</Link>
					<Link underline="hover" color="inherit" href="/blog">
						Blog
					</Link>
					<Typography color="text.primary">{blogDetailsData.title}</Typography>
				</Breadcrumbs>
				{!loading && !requestError ? (
					<>
						<Typography variant="h4" component="h4">
							{blogDetailsData.title}
						</Typography>
						<Grid container columnSpacing={12}>
							<Grid item xs={9}>
								<Box>
									<Box>
										<Box
											sx={{
												display: 'flex',
												justifyContent: 'flex-end',
											}}
										>
											<Typography>
												{blogDetailsData.publishedDate} | {blogDetailsData.likeCount} Like
												{blogDetailsData.likeCount > 0 ? 's' : ''} | {blogDetailsData.readCount} View
												{blogDetailsData.readCount > 0 ? 's' : ''}
											</Typography>
										</Box>
									</Box>
									<Box sx={{ pt: 3 }}>
										<img src={blogDetailsData.featureImage} alt="blogImageOne" width="100%" height="5%" />
									</Box>
									<Box sx={{ pt: 3, pb: 1 }}>
										<Typography
											variant="subtitle1"
											dangerouslySetInnerHTML={{
												__html: blogDetailsData.summary,
											}}
										/>
									</Box>
									<Box>
										<Typography
											variant="subtitle2"
											dangerouslySetInnerHTML={{
												__html: blogDetailsData.description,
											}}
										/>
									</Box>
								</Box>
							</Grid>
							<Grid item xs={3}>
								<Box>
									<Typography>Tags</Typography>
								</Box>
								<Divider sx={{ pt: 1 }} />
								<Box sx={{ pt: 2 }}>
									<Typography>{blogDetailsData.slug}</Typography>
								</Box>
								<Box sx={{ pt: 3 }}>
									<Typography>Category</Typography>
								</Box>
								<Divider sx={{ pt: 1 }} />
								<Box sx={{ pt: 2 }}>
									<Typography>{blogDetailsData.category}</Typography>
								</Box>
							</Grid>
						</Grid>
					</>
				) : (
					<Box> </Box>
				)}
			</Box>
			<Box sx={{ px: 15 }}>
				<Box>
					<Typography fontWeight="bold" variant="h6" sx={{ color: (theme) => theme.palette.primary.main, mb: 2 }}>
						Related Blog
					</Typography>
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
					{blogListData
						.sort(() => 0.5 - Math.random())
						.slice(0, 4)
						.map((blog) => (
							<BlogCard key={blog.blogId} blog={blog} />
						))}
				</Box>
			</Box>
		</>
	);
};

export default BlogDetailsPage;
