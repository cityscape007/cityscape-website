/* eslint-disable no-unused-vars */
import * as Yup from 'yup';
import reservationFormModel from './reservationFormModel';

const {
	formField: { name, mobileNumber, placeId, numberOfPerson, zoneId, reservationDate, reservationTime },
} = reservationFormModel;

export default Yup.object({
	isAuthenticated: Yup.string(),
	[name.name]: Yup.string().when('isAuthenticated', (isAuthenticated, passSchema) => {
		console.log({ isAuthenticated });
		return isAuthenticated ? passSchema : passSchema.required(`${name.requiredErrorMsg}`);
	}),

	[mobileNumber.name]: Yup.string().when('isAuthenticated', (isAuthenticated, passSchema) => {
		console.log({ isAuthenticated });
		return isAuthenticated ? passSchema : passSchema.required(`${mobileNumber.requiredErrorMsg}`);
	}),

	// [placeId.name]: Yup.string().required(`${placeId.requiredErrorMsg}`),
	// [numberOfPerson.name]: Yup.string().required(`${numberOfPerson.requiredErrorMsg}`),
	// [zoneId.name]: Yup.string().required(`${zoneId.requiredErrorMsg}`),
	// [reservationDate.name]: Yup.date().required(`${reservationDate.requiredErrorMsg}`),
	// [reservationTime.name]: Yup.date().required(`${reservationTime.requiredErrorMsg}`),
});
