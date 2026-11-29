/* eslint-disable no-unused-vars */
import * as Yup from 'yup';
import getInTouchFormModel from './getInTouchFormModel';

const {
	formField: {
		name,
		firstName,
		lastName,
		interest,
		email,
		password,
		nationality,
		confirmPassword,
		photo,
		identityImage,
		selfieWithIDPhoto,
		phone,
		OTP,
		agree,
		hereby,
	},
} = getInTouchFormModel;

export default Yup.object().shape({
	[firstName.name]: Yup.string().required(`${firstName.requiredErrorMsg}`),
	[lastName.name]: Yup.string().required(`${lastName.requiredErrorMsg}`),
	[interest.name]: Yup.string().required(`${interest.requiredErrorMsg}`),
	[phone.name]: Yup.string().required(`${phone.requiredErrorMsg}`),
	[email.name]: Yup.string().email().required(`${email.requiredErrorMsg}`),
});
