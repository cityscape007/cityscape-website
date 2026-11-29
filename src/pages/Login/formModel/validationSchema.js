/* eslint-disable no-unused-vars */
import * as Yup from 'yup';
import loginFormModel from './loginFormModel';

const {
	formField: { userName, password },
} = loginFormModel;

export default Yup.object().shape({
	[userName.name]: Yup.string().required(`${userName.requiredErrorMsg}`),
	[password.name]: Yup.string().required(`${password.requiredErrorMsg}`),
});
