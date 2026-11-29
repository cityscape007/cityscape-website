/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable prettier/prettier */
/* eslint-disable import/no-duplicates */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/img-redundant-alt */
/* eslint-disable react/no-array-index-key */
/* eslint-disable react/function-component-definition */
import React, { useEffect } from 'react';
import { useState } from 'react';

const projects = [
	{
		title: 'CITYSCAPE LIFESTYLE',
		location: 'Cityscape Tower, 53, Gulshan Avenue, Gulshan-1, Dhaka',
		description:
			'Cityscape Lifestyle is a private luxury club and flagship development at Cityscape Tower, 53 Gulshan Avenue, Dhaka, Bangladesh. As the country’s first LEED Platinum-certified commercial tower, it combines sustainability, design excellence, and a premium business ecosystem. The 15-storey structure houses luxury amenities, business lounges, exclusive club services, fine dining, and corporate spaces. Strategically located in the heart of the capital, it serves as a magnet for elite clientele and high-end corporate activity.',
		images: ['/project/cityscape2.jpg', '/project/cityscape1.jpg'],
	},
	{
		title: 'HAPPINESS HOME – LUXURY SUITES',
		location: 'Dhaka (near Australian Embassy)',
		description:
			'Happiness Home is a premium residential development positioned adjacent to the Australian Embassy in Dhaka, offering a distinctive blend of security, prestige, and exclusivity. The project is designed as a 26-storey vertical community, with six basements and over 525,000 Sft of livable luxury space. Targeting diplomats, high-net-worth individuals, and corporate executives, the development will include state-of-the-art smart home features, rooftop amenities, and elite concierge services—setting a new benchmark for luxury living in Bangladesh.',
		images: ['/project/8.jpg', '/project/9.jpg'],
	},
	{
		title: 'ROYAL PARADISE LUXURY APARTMENT',
		location: 'Gulshan-2, Dhaka',
		description:
			'Royal Paradise is a prestigious high-end apartment complex located in Gulshan-2, near United Hospital—a central and ultra-luxurious neighbourhood in Dhaka. The project sits on 69.30 decimals of land and includes 46 opulent apartments and 4 presidential suites, meticulously designed to meet international luxury living standards. The development is tailored for elite buyers, expatriates, and foreign missions, featuring private lifts, rooftop infinity pools, spa services, and high-end security architecture.',
		images: ['/project/10.png', '/project/11.jpg'],
	},
	{
		title: 'BRITISH BANGLA SPECIALISED HOSPITAL',
		location: 'Dhaka Metropolitan Area',
		description:
			'British Bangla Specialised Hospital is a visionary healthcare initiative, designed to become a centre of excellence in specialized treatment including oncology, neurology, and cardiothoracic care. With a proposed capacity of 250 beds, the hospital will be built to international medical standards, equipped with cutting-edge diagnostic and surgical technologies. Located within or around Dhaka Metropolitan Area, the hospital will serve as a regional healthcare hub catering to both domestic and medical tourism demands.',
		images: ['/project/12.jpg', '/project/13.jpg'],
	},
	{
		title: 'BANGLA BHABAN – COMMERCIAL CUM RESIDENTIAL APARTMENT',
		location: 'Narayanganj',
		description:
			'Bangla Bhaban is a landmark mixed-use skyscraper proposed for Narayanganj, aimed at transforming the city’s skyline. Spread across 69 decimals of prime land, the project will feature 52 floors and 8 basements, integrating luxury residential units, premium retail space, and modern office infrastructure. With a total built area of over 868,000 Sft, Bangla Bhaban is positioned to become a key economic and architectural icon in one of the country’s fastest-growing urban centres.',
		images: ['/project/14.png', '/project/15.png'],
	},
	{
		title: 'SARWAR JUTE MILL',
		location: 'Narayanganj',
		description:
			'Sarwar Jute Mill, located in Narayanganj, represents an industrial revitalization project focused on modernizing a once-thriving jute manufacturing facility. Spread over 450 decimals, the site includes existing factories, warehouses, and sheds. The investment includes a BMRE plan (Balancing, Modernization, Replacement, and Expansion) to reintroduce advanced jute processing technologies, positioning the mill for high export potential.',
		images: ['/project/16.png', '/project/17.png'],
	},
	{
		title: 'HAPPINESS ECO RESORT-1 – OCEANIC CONDO VILLA',
		location: 'Phaishakhali, Dulhazra, Cox’s Bazar',
		description:
			'Happiness ECO Resort-1 is a flagship eco-luxury development located at Phaishakhali, Dulhazra in Cox’s Bazar—Bangladesh’s premier coastal destination. Spanning 500 acres, the site is ideal for immediate construction of high-end oceanic condo villas and recreational facilities. This resort will offer private beachfront cottages, wellness pavilions, water activities, and nature trails, tailored for affluent domestic and international tourists.',
		images: ['/project/18.png', '/project/19.jpg'],
	},
	{
		title: 'THE VIEW HOTEL & RESORT',
		location: 'Kuakata, Patuakhali',
		description:
			'The View Hotel & Resort is a luxury beachfront property situated at Kuakata, Patuakhali—a rare geographical point where visitors can experience both sunrise and sunset over the sea. The resort spans 400 decimals of prime seafront land and is planned as a four-star hospitality destination with spa suites, fine dining, convention halls, and panoramic rooftop lounges. Partially constructed up to the third floor, this project is strategically poised to become a hallmark of eco-luxury tourism in southern Bangladesh.',
		images: ['/project/20.png', '/project/21.png'],
	},
	{
		title: 'HAPPINESS ECO RESORT-2 – MOUNTAIN CONDO VILLA',
		location: 'Tetulia, Panchagarh',
		description:
			'Happiness ECO Resort-2 is envisioned as a tranquil mountain retreat located in Tetulia, Panchagarh—the northernmost district of Bangladesh. Spread over 300 acres, the resort offers uninterrupted views of the Himalayan range and unique winter moonlight experiences. This development will feature premium mountain condo villas, meditation decks, firepit lounges, and cultural wellness experiences. The location, climate, and landscape make it an ideal destination for ecotourism and high-end leisure travelers.',
		images: ['/project/22.jpg', '/project/23.jpg'],
	},
	{
		title: 'OCEAN-GOING CONTAINER SHIPS & CONTAINER PROCUREMENT',
		location: 'National & International Maritime Routes',
		description:
			'This investment segment focuses on expanding Bangladesh’s presence in global maritime logistics by acquiring 8 ocean-going container vessels, each with a capacity of 2700 to 3000 TEUs. These ships will be flagged under Bangladesh and benefit from national flag protection under SRO No. 248-law/2020, pursuant to Act No. XVIII of 2019. The venture is strategically aligned with government incentives for domestic maritime expansion and aims to establish a reliable sea freight service connecting key international ports. Additionally, the purchase of 40,000 containers will support end-to-end logistics operations, reducing reliance on third-party services.',
		images: ['/project/24.jpg', '/project/25.jpg'],
	},
];

const UpcomingProjects = () => {
	const [hoveredProject, setHoveredProject] = useState(null);

	return (
		<div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
			{/* Header */}
			<div className="text-center mb-16">


				<h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
					Upcoming Projects
				</h1>

				<h2 className="text-2xl md:text-3xl font-semibold mb-8 text-gray-200">HAPPINESS HOLDING PLC</h2>

				<div className="max-w-4xl mx-auto">
					<p className="text-lg text-gray-300 leading-relaxed">
						This comprehensive investment proposal is presented under the auspices of Happiness Holding PLC, a proposed
						publicly limited company envisioned to serve as the central corporate entity managing a diversified
						portfolio of high-value ventures. Together, this holding structure and national footprint provide a robust
						foundation for scalable growth, high-impact returns, and transformational contribution to Bangladeshs
						evolving development landscape.
					</p>
				</div>
			</div>

			{/* Stats */}
			<div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
				<div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-800">
					<div className="text-3xl font-bold text-gray-50 mb-2">10</div>
					<div className="text-gray-400">Projects</div>
				</div>
				<div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-800">
					<div className="text-3xl font-bold text-gray-50 mb-2">6</div>
					<div className="text-gray-400">Locations</div>
				</div>
				<div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-800">
					<div className="text-3xl font-bold text-gray-50 mb-2">7+</div>
					<div className="text-gray-400">Industries</div>
				</div>
				<div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-800">
					<div className="text-3xl font-bold text-gray-50 mb-2">2025-2027</div>
					<div className="text-gray-400">Timeline</div>
				</div>
			</div>

			{/* Projects */}
			<div className="space-y-8">
				{projects.map((project, index) => (
					<div
						key={index}
						className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-md overflow-hidden shadow-xl transition-all duration-500 ease-in-out
				${hoveredProject === index ? 'ring-1 ring-cyan-100' : 'hover:ring-1 hover:ring-cyan-100'}
			  `}
						onMouseEnter={() => setHoveredProject(index)}
						onMouseLeave={() => setHoveredProject(null)}
					>
						<div className="flex flex-col md:flex-row">
							{/* Content (60%) */}
							<div className="md:w-3/5 p-8">
								<h3 className="text-2xl font-bold text-gray-50 mb-4">{project.title}</h3>
								<div className="flex items-center text-gray-200 mb-4">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="h-5 w-5 mr-2"
										viewBox="0 0 20 20"
										fill="currentColor"
									>
										<path
											fillRule="evenodd"
											d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
											clipRule="evenodd"
										/>
									</svg>
									<span>{project.location}</span>
								</div>
								<p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

							</div>

							{/* Images (40%) */}
							<div className="md:w-2/5 flex flex-col">
								<div className="flex h-full gap-2">
									{/* <Slider {...settings}>
										{project.images.slice(0, 2).map((img, idx) => (
											<div key={idx}>
												<img src={img} alt={`Slide ${idx}`} className="w-full h-96 object-cover rounded-lg" />
											</div>
										))}
									</Slider> */}
									<ImageSlider images={project.images} />

									{/* {project.images.slice(0, 2).map((img, idx) => (
										<div
											key={idx}
											className={`w-1/2 overflow-hidden relative transition-all duration-700 ${hoveredProject === index ? 'opacity-100' : 'opacity-90'
												}`}
										>
											<div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent z-10" />
											<img
												src={img}
												alt={`${project.title} ${idx + 1}`}
												className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
											/>
										</div>
									))} */}
								</div>
							</div>

						</div>
					</div>
				))}
			</div>


		</div>
	);
};

export default UpcomingProjects;

const ImageSlider = ({ images = [] }) => {
	const [current, setCurrent] = useState(0);

	const nextSlide = () => {
		setCurrent((prev) => (prev + 1) % images.length);
	};

	const prevSlide = () => {
		setCurrent((prev) => (prev - 1 + images.length) % images.length);
	};

	useEffect(() => {
		const timer = setInterval(nextSlide, 10000); // Auto-slide every 5s
		return () => clearInterval(timer);
	}, [images.length]);

	return (
		<div className="relative w-full h-64 md:h-96 overflow-hidden rounded-lg">
			{images.map((img, index) => (
				<img
					key={index}
					src={img}
					alt={`Slide ${index}`}
					className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${index === current ? 'opacity-100' : 'opacity-0'
						}`}
				/>
			))}

			{/* Controls */}
			<button
				onClick={prevSlide}
				className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-60 text-white p-2 rounded-full hover:bg-opacity-80"
			>
				&nbsp;&nbsp;‹&nbsp;&nbsp;
			</button>
			<button
				onClick={nextSlide}
				className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-60 text-white p-2 rounded-full hover:bg-opacity-80"
			>
				&nbsp;&nbsp;›&nbsp;&nbsp;
			</button>

			{/* Dots */}
			<div className="absolute bottom-4 w-full flex justify-center gap-2">
				{images.map((_, idx) => (
					<div
						key={idx}
						onClick={() => setCurrent(idx)}
						className={`w-3 h-3 rounded-full cursor-pointer ${current === idx ? 'bg-white' : 'bg-gray-500'}`}
					/>
				))}
			</div>
		</div>
	);
};


