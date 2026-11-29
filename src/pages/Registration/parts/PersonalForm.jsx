/* eslint-disable no-unused-vars */
import { Box, Grid, Typography } from '@mui/material';

import SelectInput from '../../../components/atoms/SelectInput';

import TextInput from '../../../components/atoms/TextInput';
import DateInputField from '../../../components/molecules/DateInputField';

const bloodGroupList = [
	{ id: 1, label: 'A +', value: 'A +' },
	{ id: 2, label: 'A -', value: 'A -' },
	{ id: 3, label: 'B +', value: 'B +' },
	{ id: 4, label: 'B -', value: 'B -' },
	{ id: 5, label: 'O +', value: 'O +' },
	{ id: 6, label: 'O -', value: 'O -' },
	{ id: 7, label: 'AB +', value: 'AB +' },
	{ id: 8, label: 'AB -', value: 'AB -' },
];
const genderList = [
	{ id: 1, label: 'Male', value: 'Male' },
	{ id: 2, label: 'Female', value: 'Female' },
	// { id: 3, label: 'Transgender Female', value: 'Transgender Female' },
	// { id: 4, label: 'Transgender Male', value: 'Transgender Male' },
	// { id: 5, label: 'Non Binary	', value: 'Non Binary' },
	{ id: 6, label: 'Other', value: 'Other' },
	// { id: 7, label: 'Does not wish to disclose	', value: 'Does not wish to disclose' },
];

const marritalStatusList = [
	{
		id: 1,
		label: 'Married',
		value: 'Married',
	},
	{ id: 2, label: 'Single', value: 'Single' },
	{ id: 3, label: 'Divorced', value: 'Divorced' },
	{ id: 4, label: 'Widow', value: 'Widow' },
	{
		id: 5,
		label: 'Significant other',
		value: 'Significant other',
	},
];

const nationalities = [
	{ Id: 1, CountryCode: 'GB', label: 'British' },
	{ Id: 34, CountryCode: 'AF', label: 'Afghan' },
	{ Id: 35, CountryCode: 'AL', label: 'Albanian' },
	{ Id: 36, CountryCode: 'DZ', label: 'Algerian' },
	{ Id: 158, CountryCode: 'US', label: 'American' },
	{ Id: 38, CountryCode: 'AD', label: 'Andorran' },
	{ Id: 39, CountryCode: 'AO', label: 'Angolan' },
	{ Id: 40, CountryCode: 'AM', label: 'Armenian' },
	{ Id: 41, CountryCode: 'AT', label: 'Austrian' },
	{ Id: 42, CountryCode: 'AZ', label: 'Azerbaijani' },
	{ Id: 2, CountryCode: 'AR', label: 'Argentinian' },
	{ Id: 3, CountryCode: 'AU', label: 'Australian' },
	{ Id: 43, CountryCode: 'BH', label: 'Bahraini' },
	{ Id: 44, CountryCode: 'BD', label: 'Bangladeshi' },
	{ Id: 45, CountryCode: 'BB', label: 'Barbadian' },
	{ Id: 46, CountryCode: 'BY', label: 'Belarusian' },
	{ Id: 47, CountryCode: 'BZ', label: 'Belizean' },
	{ Id: 48, CountryCode: 'BJ', label: 'Beninese' },
	{ Id: 49, CountryCode: 'BM', label: 'Bermudian' },
	{ Id: 50, CountryCode: 'BT', label: 'Bhutanese' },
	{ Id: 51, CountryCode: 'BO', label: 'Bolivian' },
	{ Id: 52, CountryCode: 'BA', label: 'Bosnian' },
	{ Id: 53, CountryCode: 'BW', label: 'Botswanan' },
	{ Id: 54, CountryCode: 'BG', label: 'Bulgarian' },
	{ Id: 55, CountryCode: 'BF', label: 'Burkinese' },
	{ Id: 56, CountryCode: 'BI', label: 'Burundian' },
	{ Id: 7, CountryCode: 'CA', label: 'Canadian' },
	{ Id: 8, CountryCode: 'CN', label: 'Chinese' },
	{ Id: 9, CountryCode: 'CO', label: 'Colombian' },
	{ Id: 10, CountryCode: 'CU', label: 'Cuban' },
	{ Id: 57, CountryCode: 'KH', label: 'Cambodian' },
	{ Id: 58, CountryCode: 'CM', label: 'Cameroonian' },
	{ Id: 59, CountryCode: 'CV', label: 'Cape Verdean' },
	{ Id: 60, CountryCode: 'TD', label: 'Chadian' },
	{ Id: 61, CountryCode: 'CL', label: 'Chilean' },
	{ Id: 62, CountryCode: 'CG', label: 'Congolese' },
	{ Id: 63, CountryCode: 'CR', label: 'Costa Rican' },
	{ Id: 64, CountryCode: 'HR', label: 'Croat' },
	{ Id: 65, CountryCode: 'CY', label: 'Cypriot' },
	{ Id: 66, CountryCode: 'CZ', label: 'Czech' },
	{ Id: 67, CountryCode: 'DK', label: 'Danish' },
	{ Id: 11, CountryCode: 'DO', label: 'Dominican' },
	{ Id: 68, CountryCode: 'DJ', label: 'Djiboutian' },
	{ Id: 69, CountryCode: 'DM', label: 'Dominican' },
	{ Id: 26, CountryCode: 'NL', label: 'Dutch' },
	{ Id: 12, CountryCode: 'EC', label: 'Ecuadorean' },
	{ Id: 70, CountryCode: 'EG', label: 'Egyptian' },
	{ Id: 71, CountryCode: 'ER', label: 'Eritrean' },
	{ Id: 72, CountryCode: 'EE', label: 'Estonian' },
	{ Id: 73, CountryCode: 'ET', label: 'Ethiopian' },
	{ Id: 74, CountryCode: 'FJ', label: 'Fijian' },
	{ Id: 75, CountryCode: 'FI', label: 'Finnish' },
	{ Id: 76, CountryCode: 'PF', label: 'French Polynesian' },
	{ Id: 14, CountryCode: 'FR', label: 'French' },
	{ Id: 77, CountryCode: 'GA', label: 'Gabonese' },
	{ Id: 78, CountryCode: 'GM', label: 'Gambian' },
	{ Id: 79, CountryCode: 'GE', label: 'Georgian' },
	{ Id: 15, CountryCode: 'DE', label: 'German' },
	{ Id: 16, CountryCode: 'GT', label: 'Guatemalan' },
	{ Id: 80, CountryCode: 'GH', label: 'Ghanaian' },
	{ Id: 81, CountryCode: 'GR', label: 'Greek' },
	{ Id: 82, CountryCode: 'GD', label: 'Grenadian' },
	{ Id: 83, CountryCode: 'GN', label: 'Guinean' },
	{ Id: 84, CountryCode: 'GY', label: 'Guyanese' },
	{ Id: 17, CountryCode: 'HT', label: 'Haitian' },
	{ Id: 18, CountryCode: 'HN', label: 'Honduran' },
	{ Id: 85, CountryCode: 'HU', label: 'Hungarian' },
	{ Id: 19, CountryCode: 'IN', label: 'Indian' },
	{ Id: 20, CountryCode: 'IE', label: 'Ireland' },
	{ Id: 21, CountryCode: 'IL', label: 'Israeli' },
	{ Id: 22, CountryCode: 'IT', label: 'Italian' },
	{ Id: 86, CountryCode: 'IS', label: 'Icelandic' },
	{ Id: 87, CountryCode: 'ID', label: 'Indonesian' },
	{ Id: 88, CountryCode: 'IR', label: 'Iranian' },
	{ Id: 89, CountryCode: 'IQ', label: 'Iraqi' },
	{ Id: 23, CountryCode: 'JP', label: 'Japanese' },
	{ Id: 90, CountryCode: 'JM', label: 'Jamaican' },
	{ Id: 91, CountryCode: 'JO', label: 'Jordanian' },
	{ Id: 92, CountryCode: 'KZ', label: 'Kazakh' },
	{ Id: 93, CountryCode: 'KE', label: 'Kenyan' },
	{ Id: 94, CountryCode: 'KP', label: 'North Korean' },
	{ Id: 95, CountryCode: 'KW', label: 'Kuwaiti' },
	{ Id: 96, CountryCode: 'LV', label: 'Latvian' },
	{ Id: 97, CountryCode: 'LB', label: 'Lebanese' },
	{ Id: 98, CountryCode: 'LR', label: 'Liberian' },
	{ Id: 99, CountryCode: 'LY', label: 'Libyan' },
	{ Id: 100, CountryCode: 'LT', label: 'Lithuanian' },
	{ Id: 101, CountryCode: 'LU', label: 'LUXEMBOURG' },
	{ Id: 102, CountryCode: 'MG', label: 'Madagascan' },
	{ Id: 103, CountryCode: 'MW', label: 'Malawian' },
	{ Id: 104, CountryCode: 'MY', label: 'Malaysian' },
	{ Id: 105, CountryCode: 'MV', label: 'Maldivian' },
	{ Id: 106, CountryCode: 'ML', label: 'Malian' },
	{ Id: 107, CountryCode: 'MT', label: 'Maltese' },
	{ Id: 108, CountryCode: 'MR', label: 'Mauritanian' },
	{ Id: 109, CountryCode: 'MU', label: 'Mauritian' },
	{ Id: 110, CountryCode: 'MC', label: 'Monacan' },
	{ Id: 111, CountryCode: 'MN', label: 'Mongolian' },
	{ Id: 112, CountryCode: 'ME', label: 'Montenegrin' },
	{ Id: 113, CountryCode: 'MA', label: 'Moroccan' },
	{ Id: 114, CountryCode: 'MZ', label: 'Mozambican' },
	{ Id: 25, CountryCode: 'MX', label: 'Mexican' },
	{ Id: 115, CountryCode: 'NA', label: 'Namibian' },
	{ Id: 116, CountryCode: 'NP', label: 'Nepalese' },
	{ Id: 117, CountryCode: 'NZ', label: 'New Zealand' },
	{ Id: 118, CountryCode: 'NI', label: 'Nicaraguan' },
	{ Id: 119, CountryCode: 'NE', label: 'Nigerien' },
	{ Id: 120, CountryCode: 'NG', label: 'Nigerian' },
	{ Id: 121, CountryCode: 'NO', label: 'Norwegian' },
	{ Id: 122, CountryCode: 'OM', label: 'Omani' },
	{ Id: 123, CountryCode: 'PK', label: 'Pakistani' },
	{ Id: 124, CountryCode: 'PA', label: 'Panamanian' },
	{ Id: 125, CountryCode: 'PG', label: 'Guinean' },
	{ Id: 126, CountryCode: 'PY', label: 'Paraguayan' },
	{ Id: 127, CountryCode: 'PE', label: 'Peruvian' },
	{ Id: 27, CountryCode: 'PH', label: 'Philippine' },
	{ Id: 128, CountryCode: 'PL', label: 'Polish' },
	{ Id: 129, CountryCode: 'PT', label: 'Portuguese' },
	{ Id: 130, CountryCode: 'QA', label: 'Qatari' },
	{ Id: 131, CountryCode: 'RO', label: 'Romanian' },
	{ Id: 132, CountryCode: 'RW', label: 'Rwandan' },
	{ Id: 13, CountryCode: 'SV', label: 'Salvadorean' },
	{ Id: 37, CountryCode: 'AS', label: 'Samoan' },
	{ Id: 133, CountryCode: 'SA', label: 'Saudi Arabian' },
	{ Id: 134, CountryCode: 'SN', label: 'Senegalese' },
	{ Id: 135, CountryCode: 'RS', label: 'Serbian' },
	{ Id: 136, CountryCode: 'SL', label: 'Sierra Leonian' },
	{ Id: 137, CountryCode: 'SG', label: 'Singaporean' },
	{ Id: 138, CountryCode: 'SK', label: 'Slovak' },
	{ Id: 139, CountryCode: 'SI', label: 'Slovenian' },
	{ Id: 140, CountryCode: 'SB', label: 'Slomoni' },
	{ Id: 141, CountryCode: 'SO', label: 'Somali' },
	{ Id: 142, CountryCode: 'ZA', label: 'South African' },
	{ Id: 24, CountryCode: 'KR', label: 'South Korean' },
	{ Id: 28, CountryCode: 'ES', label: 'Spanish' },
	{ Id: 29, CountryCode: 'SE', label: 'Swedish' },
	{ Id: 30, CountryCode: 'CH', label: 'Swiss' },
	{ Id: 143, CountryCode: 'LK', label: 'Sri Lankan' },
	{ Id: 144, CountryCode: 'SD', label: 'Sudanese' },
	{ Id: 145, CountryCode: 'SR', label: 'Surinamese' },
	{ Id: 146, CountryCode: 'SZ', label: 'Swazi' },
	{ Id: 31, CountryCode: 'TW', label: 'Taiwanese' },
	{ Id: 147, CountryCode: 'TJ', label: 'Tajik' },
	{ Id: 148, CountryCode: 'TH', label: 'Thai' },
	{ Id: 149, CountryCode: 'TG', label: 'Togolese' },
	{ Id: 150, CountryCode: 'TT', label: 'Trinidadian' },
	{ Id: 151, CountryCode: 'TN', label: 'Tunisian' },
	{ Id: 152, CountryCode: 'TR', label: 'Turkish' },
	{ Id: 153, CountryCode: 'TM', label: 'Turkoman' },
	{ Id: 154, CountryCode: 'TV', label: 'Tuvaluan' },
	{ Id: 155, CountryCode: 'UG', label: 'Ugandan' },
	{ Id: 156, CountryCode: 'UA', label: 'Ukrainian' },
	{ Id: 157, CountryCode: 'AE', label: 'Emirati' },
	{ Id: 32, CountryCode: 'VE', label: 'Venezuelan' },
	{ Id: 33, CountryCode: 'VN', label: 'Vietnamese' },
	{ Id: 159, CountryCode: 'UY', label: 'Uruguayan' },
	{ Id: 160, CountryCode: 'UZ', label: 'Uzbek' },
	{ Id: 161, CountryCode: 'VU', label: 'Vanuatuan' },
	{ Id: 162, CountryCode: 'YE', label: 'Yemeni' },
	{ Id: 163, CountryCode: 'ZM', label: 'Zambian' },
];
const PersonalForm = (props) => {
	const {
		formField: {
			firstName,
			lastName,
			address,
			dateOfBirth,
			marritalStatus,
			nationality,
			bloodGroup,
			gender,
			phone,
			photo,
			placeOfBirth,
			identityImage,
			selfieWithIDPhoto,
			password,
			confirmPassword,
			email,
		},
		step,
	} = props;

	return (
		<Box sx={{ padding: (theme) => theme.spacing(5) }}>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
				<Box mb={4}>
					<Typography variant="h4" fontWeight="bold">
						Give your personal information
					</Typography>
					<Typography sx={{ color: '#B2B7BA' }}>Given your information & go to next step</Typography>
				</Box>
				<Typography sx={{ color: 'primary.main' }}>Step {step + 1} / 5</Typography>
			</Box>
			<fieldset style={{ border: 'none', padding: '0' }}>
				<Grid container spacing={2}>
					<Grid item md={6} sm={6} xs={12}>
						<TextInput required label={firstName.label} name={firstName.name} />
					</Grid>
					<Grid item md={6} sm={6} xs={12}>
						<TextInput required label={lastName.label} name={lastName.name} />
					</Grid>
					<Grid item md={12} sm={12} xs={12} autoComplete="off">
						<TextInput required label={address.label} name={address.name} sx={{ my: 2 }} />
					</Grid>
					<Grid item md={6} sm={6} xs={6} autoComplete="off">
						<TextInput required label={phone.label} name={phone.name} sx={{ my: 2 }} />
					</Grid>
					<Grid item md={6} sm={6} xs={12} autoComplete="off">
						<TextInput required label={placeOfBirth.label} name={placeOfBirth.name} sx={{ my: 2 }} />
					</Grid>
					<Grid item md={6} sm={6} xs={6} autoComplete="off">
						<SelectInput options={genderList} name={gender.name} label={gender.label} sx={{ my: 2 }} />
					</Grid>
					<Grid item md={6} sm={6} xs={6} autoComplete="off">
						<SelectInput options={bloodGroupList} name={bloodGroup.name} label={bloodGroup.label} sx={{ my: 2 }} />
					</Grid>
					<Grid item md={4} sm={4} xs={6} autoComplete="off">
						<SelectInput
							options={marritalStatusList}
							name={marritalStatus.name}
							label={marritalStatus.label}
							sx={{ my: 2 }}
						/>
					</Grid>
					<Grid item md={4} sm={4} xs={6} autoComplete="off">
						<SelectInput
							sx={{ my: 2 }}
							options={nationalities.map((o) => ({ value: o.label, ...o }))}
							name={nationality.name}
							label={nationality.label}
						/>
					</Grid>

					<Grid item md={4} sm={4} xs={6}>
						<DateInputField
							sx={{ my: 2 }}
							type="date"
							label={dateOfBirth.label}
							name={dateOfBirth.name}
							fullWidth
							isRequired
							boxStyles={{ py: 2 }}
						/>
					</Grid>
				</Grid>
			</fieldset>
		</Box>
	);
};

export default PersonalForm;
