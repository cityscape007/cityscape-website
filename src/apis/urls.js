export const baseURL = 'https://api.cityscapelifestyle.com/api/';
// export const baseURL = 'http://localhost:3000/api/';
export const methods = {
	GET: 'get',
	POST: 'post',
	PUT: 'put',
	PATCH: 'patch',
	DELETE: 'delete',
};

export const authUrls = {
	registration: 'v2/customer/registration',
	confirmRegistration: 'v2/customer/phoneverification',
	guestCustomer: 'v1/customer/guest_customer/add',

	login: 'v1/customer/login',
	loginSocial: 'v2/customer/login/social',
};
export const customerUrls = {
	profile: 'v1/customer/profile',
	profileUpdate: 'v1/customer/profileupdate',
	profileDetail: 'v2/customer/profile-detail',
	personalInfoUpdate: 'v2/customer/update/personal-information',
	professionalInfoUpdate: 'v2/customer/update/work-information',
	personalDocUpdate: 'v2/customer/update/personal-document',
	nomineeInfoUpdate: 'v2/customer/update/nominee-information',
	countryList: 'v2/customer/countries-list',
	bloodGroupList: 'v2/customer/blood-group-list',
	genderList: 'v2/customer/gender-list',
	marritalStatusList: 'v2/customer/marritalStatus-list',
};

export const membershipUrls = {
	membershipList: 'v2/membership/listuser',
	membershipDetails: 'v1/membership/details',
	membershipDetailsForUser: 'v2/membership/detailsforuser',
	purchase: 'v1/membership/purchase',
	services: 'v1/membership/servicelist',
	servicesdetails: 'v1/membership/service/details',
	membershipTypeByService: 'v1/membership/membershiptypebyservice',
	membershipPrice: 'v1/membership/custom/price',
	customMembershipPurchase: 'v1/membership/custom/purchase',
	bankList: 'v1/membership/bank/list',
	subscriptionList: 'v1/membership/subscription/list',
	referralinfo: 'v2/referral/referralinfo',
	paymentSubmit: 'v1/membership/payment/submit',
	invoice: 'v1/membership/invoice/',
};
export const blogUrls = {
	blogList: 'v1/blog/list',
	blogDetails: 'v1/blog/details',
};

export const offerUrls = {
	offerList: 'v1/cluboffer/list',
	// blogDetails: '/blog/details',
};

export const dashboardUrls = {
	dashboard: 'v2/customer/dashboard',
};
export const zoneUrls = {
	zonelist: 'v2/reservation/zonelist',
	zonesdetails: 'v2/reservation/zonedetails',
	placedetails: 'v2/reservation/placedetails',
	zoneMenuList: 'v2/reservation/zoneMenuList',
	amenitiesList: '/v1/membership/amenitiesList',
};

export const reservationUrls = {
	guestBooking: 'v3/reservation/guestBooking',
	customerBooking: 'v2/reservation/customerBooking',
	zonelist: 'v1/reservation/zonelist',
	placelist: 'v1/reservation/placelist',
	openslot: 'v2/reservation/openslot',
	tableSlot: 'v2/reservation/tableSlot',
	tableBookList: 'v3/reservation/tableBookList',
};

export const marketPlaceUrls = {
	listOffer: 'v2/membership/subscription/offer/list',
	myOffer: 'v2/membership/subscription/offer/list/myoffer',
	detailsOffer: 'v2/membership/subscription/offer/detail',
	sellOffer: 'v2/membership/subscription/offer/sell',
	membershipOfferData: 'v2/membership/subscription/offer/myMembershipData',
};

export const exitUrls = {
	otpRequest: 'v2/membership/exit/otp/request',
	otpSubmit: 'v2/membership/exit/otp/submit',
	certificateSubmit: 'v2/membership/exit/certificate/submit',
};

export const profitWithdrawUrls = {
	otpRequest: 'v2/membership/profitWithdraw/otp/request',
	otpSubmit: 'v2/membership/profitWithdraw/otp/submit',
	certificateSubmit: 'v2/membership/profitWithdraw/certificate/submit',
};

// export const currencyFormat = (num) => `${num.toFixed(0).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')} BDT`;
export const currencyFormat = (number) => {
	const nf = new Intl.NumberFormat('en-US');
	return `${nf.format(number)} BDT`;
};
// http://{{STAGE}}/api/v2/membership/subscription/offer/list
// 1:42
// http://{{STAGE}}/api/v2/membership/subscription/offer/list/myoffer
// 1:43
// Offer Detai:
// 1:43
// http://{{STAGE}}/api/v2/membership/subscription/offer/detail/D7765DAE-2F02-4C64-9067-56B3C3873114
// 1:44
// Offer Sell:
// http://{{STAGE}}/api/v2/membership/subscription/offer/sell
// Payload:
// {
//     "subscribeId": "4ABC462A-AB58-46D4-B3FF-54EA8086AD34"
// }
// 1:45
// Offer Payment Submit:
// http://{{STAGE}}/api/v2/membership/subscription/offer/payment/submit
// 1:46
// Request Body:
// {
//     "subscribeOfferId": "D7765DAE-2F02-4C64-9067-56B3C3873114",
//     "paymentMethod": "BANK-DEPOSIT",
//     "bankId": "6F9619FF-8B86-D011-B42D-00C04FC964FF",
//     "bankDepositSlip": "image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD/7QCcUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAIAcAmcAFEJDczUwQzFRTWNSV2ZJdWROMXQ4HAIoAGJGQk1EMDEwMDBhOWUwZDAwMDAyYzg2MDAwMDA3Y2QwMDAwZjJkNTAwMDBlNmRmMDAwMGI5ZTUwMDAwZmY1YjAxMDA0YTdjMDEwMDgzOTMwMTAwYWJhYzAxMDBhNTE5MDMwMP"
// }
