import MakeReserveSection from '../../components/layouts/homepage/MakeReserveSection';
import MyReservation from './MyReservationList';

// const useStyles = makeStyles((theme) => ({
// 	headerSection: {
// 		backgroundSize: 'cover',
// 		padding: theme.spacing(20, 10),
// 		textAlign: 'center',
// 		// position: 'relative',
// 	},
// }));
const ReservationPage = () => (
	// const classes = useStyles();
	<>
		{/* <Box
				className={[classes.headerSection].join(' ')}
				sx={{
					background: `linear-gradient(0deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bannerImage})`,
					backgroundSize: 'cover',
				}}
			>
				<Typography variant="h2" fontWeight="bolder" className={[classes.slide__slogan].join(' ')} sx={{ pt: 4 }}>
					Reservation
				</Typography>
			</Box> */}
		<MyReservation />
		<MakeReserveSection />

		{/* <MapView /> */}
	</>
);
export default ReservationPage;
