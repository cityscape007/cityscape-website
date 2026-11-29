/* eslint-disable no-underscore-dangle */
/* eslint-disable no-param-reassign */
import axios from 'axios';
import { baseURL } from './urls';

const axiosApiInstance = axios.create({
	// baseURL: 'http://27.147.252.122:3000/api/v1',
	// baseURL: 'http://localhost:3000/api/',
	baseURL,
	timeout: 10000,
	headers: {
		'Accept-Language': 'en',
		'Accept-Code': 'BD',
		accept: 'application/json',
	},
});

// const fake_refreshToken = () =>
// 	axiosApiInstance.post(authUrls.login, {
// 		userName: '017350855041',
// 		password: '2321113',
// 	});

axiosApiInstance.interceptors.request.use(
	async (config) => {
		const accessToken = localStorage.getItem('accessToken');

		if (accessToken) {
			config.headers = {
				auth: `${accessToken}`,
				Accept: 'application/json',
				'Content-Type': 'application/json',
			};
		}

		return config;
	},
	(error) => {
		Promise.reject(error);
	}
);

axiosApiInstance.interceptors.response.use(
	(response) => response,
	async (error) => {
		const originalRequest = error.config;

		if ([401, 403].includes(error?.response?.status) && !originalRequest._retry) {
			originalRequest._retry = true;
			// TODO: Apply refresh token mechanism token here
			console.log('Need to work on refresh token!!!');
			// const response = await fake_refreshToken();
			// const accessToken = response.data.data.token;

			// localStorage.clear();
			// const navigateTo = useNavigate();
			// navigateTo(`/login`);
			// authDispatcher(removeAuthToken());
			localStorage.removeItem('accessToken');
			window.location = '/login';

			// localStorage.setItem('accessToken', accessToken);

			// axios.defaults.headers.common.auth = accessToken;

			return axiosApiInstance(originalRequest);
		}

		return Promise.reject(error);
	}
);

export default axiosApiInstance;
