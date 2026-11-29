/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-unused-vars */
/* eslint-disable prettier/prettier */

import About from '../../components/layouts/About';
import BannerSection from '../../components/layouts/homepage/BannerSection';
import GetInTouchPage from '../../components/layouts/homepage/GetInTouchPage';
import HowToWorkSection from '../../components/layouts/homepage/HowToWorkSection';
// import HowToWorkSection from '../../components/layouts/homepage/HowToWorkSection';
import OurServicesSection from '../../components/layouts/homepage/OurServices';
// import OurServicesSection from '../../components/layouts/homepage/OurServices';
import BuildingInfo2 from '../../components/layouts/BuildingInfo2';
import ScrollingTab from '../../components/layouts/ScrollingTab';
import StickyStories from '../../components/layouts/StickyStories';

// import StickyStories from '../../components/layouts/StickyStories';

const HomePage = () => (
	// const userGrade = getUserDetails();
	// console.log('userGrade ');
	// console.log(userGrade);
	<>
		{/* <InvestmentCalculatorPage /> */}
		<BannerSection />
		<About />
		<OurServicesSection />
		{/* <VideoPlaySection /> */}
		{/* <ImageSqueeze /> */}
		{/* <DetailsSection /> */}
		{/* <BuildingInfo /> */}
		<BuildingInfo2 />

		<ScrollingTab />
		{/* <ImageSqueeze /> */}
		<StickyStories />
		{/* <Gallery/> */}
		{/* <Box
			component="img"
			sx={{
				padding: (theme) => theme.spacing(0, 10),
				textAlign: 'center',
				width: '100%',
			}}
			alt="The house from the offer."
			src="https://www.infrastructurenews.co.nz/wp-content/uploads/2021/10/Ciphire-Technology-Explained.jpeg"
		/> */}
		{/* <MenuSection /> */}
		{/* <UpacomingEvents /> */}
		{/* <OffersSection />
		<Gallery /> */}
		{/* <QuoteSection /> */}
		{/* <MakeReserveSection /> */}
		{/* <BlogSection /> */}
		<HowToWorkSection />
		<GetInTouchPage />
		{/* <MapView /> */}
	</>
);

export default HomePage;
