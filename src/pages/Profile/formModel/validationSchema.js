/* eslint-disable no-unused-vars */
import * as Yup from 'yup';
import loginFormModel from './profileFormModel';

const {
	formField: { userName, password, companyName },
} = loginFormModel;

export default Yup.object().shape({});
