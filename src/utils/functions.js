/* eslint-disable prettier/prettier */
export const convertStringToKebabCase = (string = '') => {
	if (string.length === 0) {
		return '';
	}

	return string.toLocaleLowerCase().split(' ').join('-');
};

// eslint-disable-next-line no-promise-executor-return
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// function numberFormatter(num, digits) {
// 	const lookup = [
// 		{ value: 1, symbol: '' },
// 		{ value: 1e3, symbol: 'k' },
// 		{ value: 1e6, symbol: 'M' },
// 		{ value: 1e9, symbol: 'G' },
// 		{ value: 1e12, symbol: 'T' },
// 		{ value: 1e15, symbol: 'P' },
// 		{ value: 1e18, symbol: 'E' },
// 	];
// 	const rx = /\.0+$|(\.[0-9]*[1-9])0+$/;
// 	const item = lookup
// 		.slice()
// 		.reverse()
// 		.find((item) => num >= item.value);
// 	return item ? (num / item.value).toFixed(digits).replace(rx, '৳1') + item.symbol : '0';
// }
function numberFormatterK(num) {
	let formatValue = num;
	// const value = (Math.round(num * 100) / 100).toFixed(2);
	
	if (num > 999) {
		formatValue = num / 1000; // convert to K for number from > 1000 < 1 million
		formatValue = `${(Math.round(num * 100) / 100).toFixed(2)}`;
	}
	// if (num > 1000000) {
	// 	formatValue = `${(num / 1000000).toFixed(1)}M`; // convert to M for number from > 1 million
	// }
	if (num < 999) {
		formatValue = num; // if value < 1000, nothing to do
	}

	return formatValue;
}

function numberFormatterLac(num) {
	let formatValue = num;
	if (num > 99999) {
		formatValue = `${num / 100000} Lac`; // convert to K for number from > 1000 < 1 million
	}
	// if (num > 1000000) {
	// 	formatValue = `${(num / 1000000).toFixed(1)}M`; // convert to M for number from > 1 million
	// }
	if (num < 99999) {
		formatValue = num; // if value < 1000, nothing to do
	}

	return formatValue;
}
export { numberFormatterLac };
export { numberFormatterK };

