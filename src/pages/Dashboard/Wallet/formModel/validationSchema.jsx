/* eslint-disable no-unused-vars */
import * as Yup from 'yup';
import loginFormModel from './WalletFromModel';

const {
	formField: { certificate },
} = loginFormModel;

export default Yup.object().shape({});
