/* eslint-disable prettier/prettier */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-unused-vars */
import { Alert, Box, Button, Grid, Snackbar, Typography } from '@mui/material';
import { useFormikContext } from 'formik';
import QrScanner from 'qr-scanner';
import React, { useRef, useState } from 'react';

const Confirm = (props) => {
	const {
		formField: { certificate },
	} = props;
	const inputFile = useRef(null);

	const [state, setState] = useState({
		open: false,
		vertical: 'top',
		horizontal: 'center',
	});
	const { vertical, horizontal, open } = state;
	const { values, setFieldValue } = useFormikContext();
	const [isCertificateImport, setIsCertificateImport]  = useState(false);


	const onClickImportCertificate = () => {
		// `current` points to the mounted file input element
		 inputFile.current.click();
	};

	const handleClick = (newState) => () => {
		setState({ open: true, ...newState });
	};

	const handleClose = () => {
		setState({ ...state, open: false });
	};
	const handleChange = async (e) => {
		const qrFile = e.target.files[0];
		// console.log(qrFile);
		const result = await QrScanner.scanImage(qrFile);
		// console.log(result);
		const data = JSON.parse(result);
		console.log(data);

		if (
			!data.credentials ||
			!data.credentials.certificate ||
			!data.credentials.privateKey
		) {
			// showSnackbarMessage('Invalid Certificate', 'error');
			handleClick({
				vertical: 'top',
				horizontal: 'center',
			});
			return;
			
		}
		setFieldValue('certificate', JSON.stringify(data));
		
		// useEffect(() => { setIsCertificateImport(true) }, [])
		 setIsCertificateImport(true);
		console.log(isCertificateImport);
	};

	
	return (
		<Box sx={{ padding: (theme) => theme.spacing(5) }}>
			<Grid
				container
				sx={{
					pt: 3,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
				}}
				item
				xs={12}
				md={12}
			>
				<Grid item>
					<Button
					
						variant="contained"
						onClick={onClickImportCertificate}
					>
						Import Your certificate
						
					</Button>
					<input
							type="file"
							id="file"
							ref={inputFile}
							accept=".png, .jpg, .jpeg"
							style={{ display: 'none' }}
							onChange={handleChange}
						/>

<Box display="flex"
  justifyContent="center"
  alignItems="center">
{isCertificateImport &&
     <Typography variant="h6" component="h6" color="green">
	 Certificate Imported
	 </Typography> 
      }
    </Box>
						
							{/* {isCertificateImport (

<Typography variant="h6" component="h6">
Certificate Imported
</Typography> 
								) : (
									<></>
 )} */}
				</Grid>
			</Grid>
			<Snackbar
				anchorOrigin={{ vertical, horizontal }}
				open={open}
				onClose={handleClose}
				autoHideDuration={6000}
				key={vertical + horizontal}
			>
				<Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
				Invalid Certificate!
        </Alert>
				</Snackbar>
		</Box>
	);
};
export default Confirm;
