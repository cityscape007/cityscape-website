/* eslint-disable prettier/prettier */
import { lazy } from 'react';
import MakeReserveSection from '../components/layouts/homepage/MakeReserveSection';
import NotFoundPage from '../pages/404/NotFoundPage';
import CookiesPolicy from '../pages/CookiesPolicy/CookiesPolicy';
import CreateServicesPage from '../pages/CreateServices/CreateServicesPage';
import ExitRequest from '../pages/Dashboard/Exit/ExitRequest';
import PendingSubscriptionPage from '../pages/Dashboard/PendingSubscription/PendingSubscriptionPage';
import ReferralPage from '../pages/Dashboard/Referral/ReferralPage';
import Wallet from '../pages/Dashboard/Wallet/Wallet';
import Withdraw from '../pages/Dashboard/Withdraw/Withdraw';
import faq from '../pages/FAQ/faq';
import BlogDetailsPage from '../pages/Home/BlogDetailsPage';
import BlogPage from '../pages/Home/BlogPage';
import HomePage from '../pages/Home/HomePage';
import ServicesDetailsPage from '../pages/Home/ServicesDetailsPage';
import UserKYCPage from '../pages/KYC/UserKYC';
import LoginPage from '../pages/Login/LoginPage';
import MapPage from '../pages/Map/MapPage';
import OfferPage from '../pages/Offer/OfferListPage';
import ItemDetails from '../pages/Ownership/ItemDetails';
import OwnershipPage from '../pages/Ownership/OwnershipPage';
import CorporatePlaceDetailsPage from '../pages/Place/CorporatePlaceDetailsPage';
import AccommodationDetailsPage from '../pages/Place/AccommodationDetailsPage';
import MemberLoungeDetailsPage from '../pages/Place/MemberLoungeDetailsPage';
import PlaceDetailsPage from '../pages/Place/PlaceDetailsPage';
import WellnessDetailsPage from '../pages/Place/WellnessDetailsPage';
import PrivacyPolicy from '../pages/PrivacyPolicy/PrivacyPolicy';
import ProfilePage from '../pages/Profile/ProfilePage';
import RefundnCancellation from '../pages/RefundnCancellation/RefundnCancellation';
import RegistrationPage from '../pages/Registration/RegistrationPage';
import ReservationPage from '../pages/Reservation/Reservation';
import ServicesList from '../pages/Service/ServiceListPage';
import CheckoutPage from '../pages/Store/CheckoutPage';
import PaymentMethod from '../pages/Store/parts/PaymentMethod';
import TermsPage from '../pages/Terms/TermsPage';
import TermsofUse from '../pages/TermsofUse/TermsofUse';
import TrademarkNotice from '../pages/TrademarkNotice/TrademarkNotice';
import ZoneDetailsPage from '../pages/Zone/ZoneDetailsPage';
import ZoneListPage from '../pages/Zone/ZoneListPage';
import Career from '../pages/Career';
import JobSearch from '../pages/Career/SearchJob';
import JobRegister from '../pages/Career/FormSection';
import Brochure from '../pages/Brochure';
import MembershipMarkingTools from '../pages/MarkingTools';
import UpcomingProjects from '../pages/UpcomingProjects';

const StorePage = lazy(() => import(/* webpackChunkName: "store" */ '../pages/Store/StorePage'));
const StoreItemDetails = lazy(() =>
	import(/* webpackChunkName: "store-item-details" */ '../pages/Store/MembershipCardDetails')
);
const OfferDetails = lazy(() => import('../pages/Dashboard/Offer/OfferDetails'));
const routes = [
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac120002',
		path: '/',
		exact: true,
		name: 'HomePage',
		component: HomePage,
		protected: false,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac120004',
		path: '/registration',
		exact: true,
		name: 'Registration',
		component: RegistrationPage,
		protected: false,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac120005',
		path: '/login',
		exact: true,
		name: 'Login',
		component: LoginPage,
		protected: false,
	},

	{
		id: '4d808a2a-d7b9-11ec-b909-0242ac120005',
		path: '/termsPage',
		exact: true,
		name: 'TermsPage',
		component: TermsPage,
		protected: false,
	},
	{
		id: '42390d65-b219-434a-8f2a-d1095eae6032',
		path: '/membership',
		exact: true,
		name: 'StorePage',
		component: StorePage,
		protected: true,
	},
	{
		id: 'f3d3fd52-9d88-465b-bf05-7c3dc79b7023',
		path: '/membership/:id',
		exact: true,
		name: 'StoreItemDetails',
		component: StoreItemDetails,
		protected: true,
	},
	{
		id: 'f3d3fd52-9d88-465b-bf05-7c3dc79b70234',
		path: '/checkout/:id',
		exact: true,
		name: 'CheckoutPage',
		component: CheckoutPage,
		protected: true,
	},
	{
		id: 'f3d3fd52-9d88-465b-bf05-7c3dc79b7023',
		path: '/create-services',
		exact: true,
		name: 'CreateServices',
		component: CreateServicesPage,
		protected: false,
	},

	{
		id: 'f3d3fd52-9d88-4652-bf05-7c3dc79b7023',
		path: '/reservation',
		exact: true,
		name: 'Reservation',
		component: ReservationPage,
		protected: false,
	},
	{
		id: 'f3d3fd52-9d88-465b-bf05-7c3dc79b7026',
		path: '/map',
		exact: true,
		name: 'MapPage',
		component: MapPage,
		protected: false,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac120092',
		path: '/dashboard/',
		exact: true,
		name: 'Wallet',
		component: Wallet,
		protected: true,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac1200920',
		path: '/dashboard/pendingsubscription',
		exact: true,
		name: 'PendingSubscription',
		component: PendingSubscriptionPage,
		protected: true,
	},
	{
		id: '4d808a2a-b7b9-11ee-b90a-0242ac1200920',
		path: '/pendingsubscriptiondetails/:id',
		exact: true,
		name: 'PendingSubscriptionDetails',
		component: PaymentMethod,
		protected: true,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac12aa920',
		path: '/dashboard/ReferralPage',
		exact: true,
		name: 'ReferralPage',
		component: ReferralPage,
		protected: true,
	},
	{
		id: '4d808a2a-b7b9-11ec-b9b9-0242ac1200920',
		path: '/reservation',
		exact: true,
		name: 'Reserve',
		component: MakeReserveSection,
		protected: true,
	},

	{
		id: '43808a2a-b7b9-11ec-b9b9-0242ac1200920',
		path: '/dashboard/profile',
		exact: true,
		name: 'Profile',
		component: ProfilePage,
		protected: true,
	},
	{
		id: 'f3d3fe52-9d8dd-465b-bf05-7c3dc79b7023',
		path: '/services',
		exact: true,
		name: 'Services',
		component: ServicesList,
		protected: false,
	},
	{
		id: 'f3d3fe52-9d8dd-465b-bf05-7c3dc79b7023',
		path: '/zone',
		exact: true,
		name: 'Zone',
		component: ZoneListPage,
		protected: false,
	},
	{
		id: 'f3dffe52-9d8dd-465b-bf05-7c3dc79b7023',
		path: '/zonedetails/:id',
		exact: true,
		name: 'Zonedetails',
		component: ZoneDetailsPage,
		protected: false,
	},
	{
		id: 'f3dffe52-9d8dd-465b-bf05-7c3d479b7023',
		path: '/placedetails/:id',
		exact: true,
		name: 'Placedetails',
		component: PlaceDetailsPage,
		protected: false,
	},

	{
		id: 'f3dffe52-9d8dd-465b-bf05-7c3d479b7023',
		path: '/WellnessDetailsPage/:id',
		exact: true,
		name: 'Wellnessdetails',
		component: WellnessDetailsPage,
		protected: false,
	},
	{
		id: 'f3dffe52-9d8dd-465b-bf05-7c3d479b7023',
		path: '/AccommodationDetailsPage/:id',
		exact: true,
		name: 'Accommodationdetails',
		component: AccommodationDetailsPage,
		protected: false,
	},

	{
		id: 'f3dffe52-9d8dd-465b-bf05-7c3d479b7023',
		path: '/MemberLoungeDetailsPage/:id',
		exact: true,
		name: 'Memberloungedetails',
		component: MemberLoungeDetailsPage,
		protected: false,
	},

	{
		id: 'f3dffe52-9d8dd-465b-bf05-7c3d479b7023',
		path: '/CorporatePlaceDetails/:id',
		exact: true,
		name: 'CorporatePlaceDetailsPage',
		component: CorporatePlaceDetailsPage,
		protected: false,
	},
	{
		id: 'f3d3fe52-9e867-465b-bf05-7c3dc79b7823',
		path: '/servicedetails/:id',
		exact: true,
		name: 'ServicesDetails',
		component: ServicesDetailsPage,
		protected: false,
	},
	{
		id: 'f3d3fe52-9d867-465b-bf05-7c3dc79b7023',
		path: '/blog',
		exact: true,
		name: 'Blog',
		component: BlogPage,
		protected: false,
	},
	{
		id: 'f3d3fe52-9d867-465b-bf05-7c3dc79b7823',
		path: '/blogdetails/:id',
		exact: true,
		name: 'BlogDetails',
		component: BlogDetailsPage,
		protected: false,
	},
	{
		id: 'f3d3fe52-9d8dd-465b-bf05-7c3dc79b7027',
		path: '/ownership',
		exact: true,
		name: 'OwnershipPage',
		component: OwnershipPage,
		protected: true,
	},
	{
		id: 'f3d3fe52-9d8dd-465b-bf05-7c3dc79b7029',
		path: '/ownership/:id',
		exact: true,
		name: 'ItemDetails',
		component: ItemDetails,
		protected: true,
	},
	{
		id: 'f3d3fe52-9d867-465b-bf05-7c3dc79b7823',
		path: '/offers',
		exact: true,
		name: 'OfferList',
		component: OfferPage,
		protected: false,
	},
	{
		id: 'f3d3fd52-9d88-465b-bf05-7c3dc79b9853',
		path: '/membership/subscription/offer/detail/:id',
		exact: true,
		name: 'OfferDetails',
		component: OfferDetails,
		protected: true,
	},

	{
		id: 'f3d3fd52-9d88-465b-bf05-7c3dc79c9823',
		path: '/kyc',
		exact: true,
		name: 'UserKYC',
		component: UserKYCPage,
		protected: true,
	},
	{
		id: 'f3d3fd52-9d88-465b-bf05-7c3dc79s2479',
		path: '/membership/exit/:id',
		exact: true,
		name: 'ExitRequest',
		component: ExitRequest,
		protected: true,
	},

	{
		id: 'f3d3fd52-9d88-465b-bf05-7c3dc79s2479',
		path: '/membership/Withdraw',
		exact: true,
		name: 'Withdraw',
		component: Withdraw,
		protected: true,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac120092',
		path: '/trademark-notice',
		exact: true,
		name: 'TrademarkNotice',
		component: TrademarkNotice,
		protected: false,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac120092',
		path: '/refund-and-cancellation',
		exact: true,
		name: 'RefundnCancellation',
		component: RefundnCancellation,
		protected: false,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac120092',
		path: '/cookies-policy',
		exact: true,
		name: 'CookiesPolicy',
		component: CookiesPolicy,
		protected: false,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac120092',
		path: '/privacy-policy',
		exact: true,
		name: 'PrivacyPolicy',
		component: PrivacyPolicy,
		protected: false,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac120092',
		path: '/faq',
		exact: true,
		name: 'FAQ',
		component: faq,
		protected: false,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac120092',
		path: '/terms-of-use',
		exact: true,
		name: 'TermsofUse',
		component: TermsofUse,
		protected: false,
	},
	{
		id: '4d808a2a-b7b9-11ec-b909-0242ac120092',
		path: '*',
		exact: true,
		component: NotFoundPage,
		name: 'NotFoundPage',
		protected: false,
	},
	{
		id: '56988138-42f6-4bed-a4b4-26d7A8730ab6',
		path: '/careers',
		exact: true,
		name: 'Career',
		component: Career,
		protected: false,
	},
	{
		id: '56988138-42f6-4bed-a4b4-26d7A8730ab7',
		path: '/careers/search',
		exact: true,
		name: 'JobSearch',
		component: JobSearch,
		protected: false,
	},
	{
		id: '56988138-42f6-4bed-a4b4-26d7A8730ab8',
		path: '/careers/register',
		exact: true,
		name: 'JobRegister',
		component: JobRegister,
		protected: false,
	},
	{
		id: '56988138-42f6-4bed-a4b4-26d7A8730ab8',
		path: '/brochure',
		exact: true,
		name: 'Brochure',
		component: Brochure,
		protected: false,
	},
	{
		id: '56988138-42f6-4bed-a4b4-26d7A8730ab8',
		path: '/membershiptools',
		exact: true,
		name: 'MembershipMarkingTools',
		component: MembershipMarkingTools,
		protected: false,
	},
	{
		id: '56988138-42f6-4bed-a4b4-26d7A8730ab8',
		path: '/upcomingprojects',
		exact: true,
		name: 'UpcomingProjects',
		component: UpcomingProjects,
		protected: false,
	},

];

export default routes;
