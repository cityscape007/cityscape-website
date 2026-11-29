/* eslint-disable no-unused-vars */
import { Box, Grid, Typography } from '@mui/material';
import { GoogleLoginButton } from 'react-social-login-buttons';
import { LoginSocialGoogle } from 'reactjs-social-login';
import TextInput from '../../../components/atoms/TextInput';

const AccountForm = (props) => {
	const {
		formField: {
			firstName,
			lastName,
			phone,
			photo,
			identityImage,
			selfieWithIDPhoto,
			password,
			confirmPassword,
			email,
		},
		step,
	} = props;
	// const [provider, setProvider] = useState('');
	// const [profile, setProfile] = useState();

	// const onLoginStart = useCallback(() => {
	// 	alert('login start');
	// }, []);

	const onLoginStart = () => {
		// alert('login start');
	};

	const responseGoogle = (response) => {
		console.log(response);
	};

	// const onLogoutSuccess = useCallback(() => {
	// 	setProfile(null);
	// 	setProvider('');
	// 	alert('logout success');
	// }, []);

	return (
		<Box sx={{ padding: (theme) => theme.spacing(5) }}>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
				<Box mb={4}>
					<Typography variant="h4" fontWeight="bold">
						Give your basic information
					</Typography>
					<Typography sx={{ color: '#B2B7BA' }}>Given your information & go to next step</Typography>
				</Box>
				{/* <Typography sx={{ color: 'primary.main' }}>Step {step + 1} / 5</Typography> */}
			</Box>
			<fieldset style={{ border: 'none', padding: '0' }}>
				<Grid container spacing={2}>
					<Grid item xs={12}>
						<LoginSocialGoogle
							client_id="672418898876-48ul646ncd62plp67j5io0uuls6ubn5c.apps.googleusercontent.com"
							onLoginStart={onLoginStart}
							onResolve={(provider, data) => {
								console.log(provider);
								console.log(data);
							}}
							onReject={(err) => {
								console.log(err);
							}}
						>
							<GoogleLoginButton />
						</LoginSocialGoogle>
					</Grid>

					<Grid item md={6} sm={6} xs={12}>
						{/* <TextInput required label={firstName.label} name={firstName.name} sx={{ mb: 2 }} /> */}
					</Grid>
					<Grid item md={6} sm={6} xs={12}>
						{/* <TextInput required label={lastName.label} name={lastName.name} sx={{ mb: 2 }} /> */}
					</Grid>
					<Grid item md={6} sm={6} xs={6} autoComplete="off">
						<TextInput required label={phone.label} name={phone.name} sx={{ mb: 2 }} />
					</Grid>
					<Grid item md={6} sm={6} xs={12} autoComplete="off">
						<TextInput label={email.label} name={email.name} sx={{ mb: 2 }} />
					</Grid>
					<Grid item container spacing={2}>
						<Grid item md={6} sm={6} xs={12}>
							<TextInput type="password" label={password.label} name={password.name} sx={{ mb: 2 }} />
						</Grid>
						<Grid item md={6} sm={6} xs={12}>
							<TextInput type="password" label={confirmPassword.label} name={confirmPassword.name} sx={{ mb: 2 }} />
						</Grid>
					</Grid>

					{/* <GoogleLogin
						clientId="672418898876-48ul646ncd62plp67j5io0uuls6ubn5c.apps.googleusercontent.com"
						buttonText="Login"
						onSuccess={responseGoogle}
						onFailure={responseGoogle}
						cookiePolicy="single_host_origin"
					/> */}
				</Grid>
			</fieldset>
		</Box>
	);
};

export default AccountForm;
