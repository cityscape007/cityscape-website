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
		certificate,
	},
} = exitFormModel;

export default {
	[agree.name]: false,
	[bankName.name]: '',
	[branchName.name]: '',
	[accountName.name]: '',
	[accountNumber.name]: '',
	[note.name]: '',
	[removeDataWebsite.name]: false,
	[removeDataForum.name]: false,
	[removeEmailMailingList.name]: false,
	[removeMyPhotographs.name]: false,
	[OTP.name]: '',
	[certificate.name]: {},
};
