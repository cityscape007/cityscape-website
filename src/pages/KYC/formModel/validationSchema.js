/* eslint-disable no-unused-vars */
import * as Yup from 'yup';
import registrationFormModel from './registrationFormModel';

const {
	formField: {
		name,
		email,
		password,
		nationality,
		confirmPassword,
		photo,
		identityImage,
		selfieWithIDPhoto,
		phone,
		AgreementPolicy,
		agree,
		hereby,
		referrerCodeLevel1,
	},
} = registrationFormModel;

export default Yup.object().shape({
	[name.name]: Yup.string().required(`${name.requiredErrorMsg}`),
	[phone.name]: Yup.string().required(`${phone.requiredErrorMsg}`),
	[email.name]: Yup.string().email().required(`${email.requiredErrorMsg}`),
	[referrerCodeLevel1.name]: Yup.string(),
	// [agree.name]: Yup.boolean()
	// 	.required('The terms and conditions asdfdasdasd must be accepted.')
	// 	.oneOf([true], 'The terms and conditions must be accepted.'),
	[password.name]: Yup.string().required(`${password.requiredErrorMsg}`).min(6, 'Password too short'),
	[confirmPassword.name]: Yup.string()
		.required('Please retype your password.')
		.oneOf([Yup.ref('password'), null], `${confirmPassword.requiredErrorMsg}`),
});
