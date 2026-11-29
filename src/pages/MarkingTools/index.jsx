/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/media-has-caption */
/* eslint-disable import/no-unresolved */
/* eslint-disable prettier/prettier */
/* eslint-disable react/style-prop-object */
/* eslint-disable react/no-array-index-key */

import { Container } from "@mui/material";
import { DynamicIcon } from 'lucide-react/dynamic';
import { useState } from 'react';

const cards = [
	{
		title: 'Membership Book',
		url: '/brochure',
		type: 'url',
		image: 'membershipbook.png',
		icon: 'book-open-text',
		tag: 'Premium',
		tagColor: 'primary',
		details: [
			{ icon: 'file-text', text: 'PDF' },
			{ icon: 'clock', text: '22 pages' },
		],
		gradient: 'from-primary via-secondary to-accent',
		bgIcon: 'bg-primary',
		tagBg: 'bg-primary/20',
		tagText: 'text-primary',
	},
	{
		title: 'Happiness AV',
		url: '/happinessvideo',
		type: 'video',
		videoURL: 'Happiness.mp4',
		image: 'happinessav.png',
		icon: 'tv-minimal',
		tag: 'New',
		tagColor: 'secondary',
		details: [
			{ icon: 'square-play', text: 'Video' },
			{ icon: 'clock', text: '3 min' },
		],
		gradient: 'from-primary via-secondary to-accent',
		bgIcon: 'bg-secondary',
		tagBg: 'bg-secondary/20',
		tagText: 'text-secondary',
	},
	{
		title: 'Lifestyle AV',
		url: '/brochure',
		type: 'video',
		videoURL: 'Lifestyle AV.mp4',
		image: 'Lifestyleav.png',
		icon: 'monitor-play',
		tag: 'Featured',
		tagColor: 'accent',
		details: [
			{ icon: 'square-play', text: 'Video' },
			{ icon: 'clock', text: '2:28 min' },
		],
		gradient: 'from-primary via-secondary to-accent',
		bgIcon: 'bg-accent',
		tagBg: 'bg-accent/20',
		tagText: 'text-accent',
	},
];

const MembershipMarkingTools = () => {
	const [playingVideo, setPlayingVideo] = useState(null);

	return (
		<Container
			sx={{
				padding: (theme) => theme.spacing(2),
				'@media (min-width:600px)': { padding: (theme) => theme.spacing(4) },
				'@media (min-width:960px)': { padding: (theme) => theme.spacing(10) },
			}}
		>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
				{cards.map((card) => (
					<div
						key={card.title}
						className={`bg-gradient-to-r ${card.gradient} p-6 rounded-lg shadow-lg relative overflow-hidden h-96 shine-effect group`}
					>
						<a
							href={card.type === 'url' ? card.url : '#'}
							onClick={(e) => {
								if (card.type === 'video') {
									e.preventDefault();
									setPlayingVideo(card);
								}
							}}
							className="block"
						>
							<div
								className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-[1.14]"
								style={{ backgroundImage: `url(${card.image})` }}
							>
								<div className="shine absolute inset-0" />
							</div>

							<div className="card-overlay absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
								<div className="flex items-center mb-3">
									<div className="w-10 h-10 rounded-full bg-indigo-900 flex items-center justify-center mr-3 text-white text-xl">
										<DynamicIcon name={card.icon} color="white" size={24} />
									</div>
									<span className="text-xs font-semibold bg-white/10 backdrop-blur-sm text-white px-3 py-1 rounded-full">
										{card.tag}
									</span>
								</div>

								<h2 className="text-3xl font-bold text-white mb-2">{card.title}</h2>
								<div className="flex items-center text-gray-300">
									<DynamicIcon fill="white" name={card.details[0].icon} color="black" size={20} /> <span className="text-sm mr-3 pl-1"> {card.details[0].text}</span>
									<DynamicIcon fill="white" name={card.details[1].icon} color="black" size={20} /> <span className="text-sm pl-1"> {card.details[1].text}</span>
								</div>
							</div>
						</a>
					</div>
				))}
			</div>

			{playingVideo && (
				<div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4">
					<div className="relative w-full max-w-3xl h-full sm:h-auto">
						<video
							src={playingVideo.videoURL}
							controls
							autoPlay
							className="w-full h-full object-contain bg-black rounded-lg"
						/>
						<button
							onClick={() => setPlayingVideo(null)}
							className="absolute top-2 right-2 text-white text-2xl font-bold bg-black/60 rounded-full px-3 py-1 hover:bg-black"
						>
							&times;
						</button>
					</div>
				</div>
			)}
		</Container>
	);
};

export default MembershipMarkingTools;