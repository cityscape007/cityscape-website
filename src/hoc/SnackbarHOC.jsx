/* eslint-disable react/jsx-props-no-spreading */
import { Alert, Portal, Snackbar } from '@mui/material';
import React, { useState } from 'react';

export const withSnackbar = (WrappedComponent) => (props) => {
	const [open, setOpen] = useState(false);
	const [message, setMessage] = useState("I'm a custom snackbar");
	const [duration, setDuration] = useState(3000);
	const [severity, setSeverity] = useState('success'); /** error | warning | info */

	// eslint-disable-next-line no-shadow
	const showMessage = (message, severity = 'success', duration = 2000) => {
		setMessage(message);
		setSeverity(severity);
		setDuration(duration);
		setOpen(true);
	};

	const handleClose = (event, reason) => {
		if (reason === 'clickaway') {
			return;
		}
		setOpen(false);
	};

	return (
		<>
			<WrappedComponent {...props} showSnackbarMessage={showMessage} />
			<Portal>
				<Snackbar
					anchorOrigin={{
						vertical: 'top',
						horizontal: 'center',
					}}
					autoHideDuration={duration}
					open={open}
					onClose={handleClose}
				>
					<Alert variant="filled" onClose={handleClose} severity={severity}>
						{message}
					</Alert>
				</Snackbar>
			</Portal>
		</>
	);
};
