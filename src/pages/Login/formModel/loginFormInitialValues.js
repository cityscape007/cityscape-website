import loginFormModel from './loginFormModel';

const {
	formField: { userName, password },
} = loginFormModel;

export default {
	[userName.name]: '',
	[password.name]: '',
};
