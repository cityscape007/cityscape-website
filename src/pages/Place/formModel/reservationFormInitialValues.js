import reservationFormModel from './reservationFormModel';

const {
	formField: { name, mobileNumber, placeId, numberOfPerson, zoneId, reservationDate, reservationTime },
} = reservationFormModel;

export default {
	[name.name]: '',
	[mobileNumber.name]: '',
	[placeId.name]: '',
	[numberOfPerson.name]: '',
	[zoneId.name]: '',
	[reservationDate.name]: new Date(),
	[reservationTime.name]: new Date(),
};
