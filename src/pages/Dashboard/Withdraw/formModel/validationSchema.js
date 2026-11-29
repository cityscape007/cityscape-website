/* eslint-disable no-unused-vars */
import * as Yup from 'yup';
import exitFormModel from './ExitFormModel';

const {
	formField: {
		agree,
		bankName,
		branchName,
		accountName,
		accountNumber,
		note,
		removeDataWebsite,
		removeDataForum,
		removeEmailMailingList,
		removeMyPhotographs,
		OTP,
	},
} = exitFormModel;

export default [
	Yup.object().shape({
		[bankName.name]: Yup.string().required(`${bankName.requiredErrorMsg}`),
		[branchName.name]: Yup.string().required(`${branchName.requiredErrorMsg}`),
		[accountName.name]: Yup.string().required(`${accountName.requiredErrorMsg}`),
		[accountNumber.name]: Yup.string().required(`${accountNumber.requiredErrorMsg}`),
		[agree.name]: Yup.boolean().required(`${agree.requiredErrorMsg}`),
	}),
	Yup.object().shape({
		[OTP.name]: Yup.string().required(`${OTP.requiredErrorMsg}`).min(6, 'OTP too short'),
	}),
];
