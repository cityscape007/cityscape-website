/* eslint-disable prettier/prettier */
/* eslint-disable react/no-array-index-key */
/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable react/button-has-type */

import React, { useRef, useState, useEffect } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { Fullscreen, ChevronLeft, ChevronRight, X } from 'lucide-react';

const Page = React.forwardRef(({ number, imageUrl }, ref) => (
	<div ref={ref} className="page bg-white shadow-2xl w-full h-full flex justify-center items-center overflow-hidden">
		<img src={imageUrl} alt={`Page ${number}`} className="w-auto h-full object-contain" />
	</div>
));

const FlipBook = () => {
	const containerRef = useRef();
	const book = useRef();
	const [currentPage, setCurrentPage] = useState(0);
	const [isFullscreen, setIsFullscreen] = useState(false);

	const images = Array.from({ length: 28 }, (_, i) => `/brochure/${i + 1}.png`).filter(
		(img) => !img.endsWith('4.png') && !img.endsWith('5.png')
	);

	const totalPages = images.length;
	const progressPercentage = ((currentPage + 1) / totalPages) * 100;

	// Handle fullscreen toggle
	const toggleFullscreen = () => {
		const el = containerRef.current;
		if (!isFullscreen) {
			if (el.requestFullscreen) el.requestFullscreen();
			else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
			else if (el.msRequestFullscreen) el.msRequestFullscreen();
		} else if (document.exitFullscreen) document.exitFullscreen();
		else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
		else if (document.msExitFullscreen) document.msExitFullscreen();
		setIsFullscreen(!isFullscreen);
	};

	// Handle fullscreen change events
	useEffect(() => {
		const handleFullscreenChange = () => {
			setIsFullscreen(
				document.fullscreenElement ||
				document.webkitFullscreenElement ||
				document.msFullscreenElement
			);
		};

		document.addEventListener('fullscreenchange', handleFullscreenChange);
		document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
		document.addEventListener('msfullscreenchange', handleFullscreenChange);

		return () => {
			document.removeEventListener('fullscreenchange', handleFullscreenChange);
			document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
			document.removeEventListener('msfullscreenchange', handleFullscreenChange);
		};
	}, []);

	const nextPage = () => {
		book.current.pageFlip().flipNext();
		setCurrentPage(prev => Math.min(prev + 1, totalPages - 1));
	};

	const prevPage = () => {
		book.current.pageFlip().flipPrev();
		setCurrentPage(prev => Math.max(prev - 1, 0));
	};

	const handlePageFlip = (e) => {
		setCurrentPage(e.data);
	};

	return (
		<div
			ref={containerRef}
			className="relative flex flex-col items-center bg-gray-700 p-4 overflow-hidden w-full h-full"
		>
			{/* Progress Bar */}


			{/* Flipbook */}
			<HTMLFlipBook
				width={754}
				height={774}
				size="stretch"
				minWidth={300}
				maxWidth={1000}
				minHeight={400}
				maxHeight={1536}
				showCover
				mobileScrollSupport
				className="flip-book rounded-lg shadow-xl w-full max-w-[100vw] max-h-[100vh]"
				ref={book}
				onFlip={handlePageFlip}
			>
				{images.map((src, index) => (
					<Page key={index} number={index + 1} imageUrl={src} />
				))}
			</HTMLFlipBook>
			<div className="w-full  mb-4">
				<span> {currentPage + 1}{currentPage === 0 || currentPage === totalPages - 1 ? '' : `-${currentPage + 2}`}/{totalPages}</span>

				<div className="w-full h-1 bg-gray-500 rounded-full overflow-hidden">

					<div
						className="h-full bg-blue-500 transition-all duration-300 ease-out"
						style={{ width: `${progressPercentage}%` }}
					/>
				</div>
			</div>
			{/* Controls */}
			<div className="mt-4 flex gap-3 flex-wrap justify-center">
				<button
					onClick={prevPage}
					disabled={currentPage === 0}
					className={`p-2 rounded-full shadow-md ${currentPage === 0
						? 'bg-gray-400 cursor-not-allowed'
						: 'bg-white hover:bg-gray-200 text-gray-600'
						}`}
				>
					<ChevronLeft />
				</button>
				<button
					onClick={nextPage}
					disabled={currentPage === totalPages - 1}
					className={`p-2 rounded-full shadow-md ${currentPage === totalPages - 1
						? 'bg-gray-400 cursor-not-allowed'
						: 'bg-white hover:bg-gray-200 text-gray-600'
						}`}
				>
					<ChevronRight />
				</button>

				<button
					onClick={toggleFullscreen}
					className="bg-white p-2 rounded-full shadow-md hover:bg-gray-200 text-gray-600"
				>
					{isFullscreen ? <X size={20} /> : <Fullscreen size={20} />}
				</button>
			</div>
		</div>
	);
};

export default FlipBook;