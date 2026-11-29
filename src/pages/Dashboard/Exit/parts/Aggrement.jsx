/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
import { Box, Checkbox, FormControlLabel, Grid, Typography } from '@mui/material';
import { useFormikContext } from 'formik';
// import { AppContext } from '../Context';

const Agreement = (props) => {
	const {
		formField: { agree },
	} = props;
	// const { formValues, handleChange, handleBack, handleNext, variant, margin } = useContext(AppContext);
	// const [agreeCheck, setAgree] = useState(agree.name);
	// const { agreenemt } = formValues;
	const { values, setFieldValue, errors, touched } = useFormikContext();
	const handleChange = (event) => {
		// agree.name = event.target.checked;
		// console.log(agree.name);
		setFieldValue('agree', !values.agree);
		console.log(values);
	};
	// const [field] = useField(props.name);
	// console.log('Agreement');
	console.log(values);
	// console.log(agree.label);
	return (
		<Box sx={{ padding: (theme) => theme.spacing(5) }}>
			<Grid container spacing={2}>
				<Grid item xs={12}>
					<Box
						sx={{
							mb: 2,
							display: 'flex',
							flexDirection: 'column',
							height: 400,
							overflow: 'hidden',
							overflowY: 'scroll',
						}}
					>
						<Box sx={{ textAlign: 'center' }}>
							<Typography variant="h5">EXIT AGREEMENT</Typography>
						</Box>
						<Box sx={{ textAlign: 'justify' }}>
							<Typography variant="body1" sx={{ mt: 5 }}>
								This EXIT AGREEMENT (“Agreement”) is entered into this day,_____________ (the "Effective Date"), by and
								between Mr. Rahim and Cityscape Lifestyle.
							</Typography>
							<Typography variant="body1">
								WHEREAS, the Parties wish to set forth and confirm theé re speat respect to 's exit from the Compasiy:
							</Typography>
							<Typography variant="body1">
								WHEREAS, the Parties desire an orderly exit for below, the Parties agree as follows:
							</Typography>

							<Typography sx={{ mt: 5 }} variant="h6">
								Terms & Conditions
							</Typography>
							<Typography variant="body1" sx={{ mt: 5 }}>
								I. RESIGNATION. _____________ has voluntarily resigned as a member of the board of directors at
								___________________. The parties stipulate that this agreement has been entered into voluntarily and not
								as a result of coercion, duress, or undue influence. Further, ______________ hereby voluntarily resigns
								effective immediately from all other positions he or she holds on behalf of_________________, including
								any offices, employment positions or independent contractor relationships existing between ________ and
								__________
							</Typography>
							<Typography variant="body1" sx={{ mt: 5 }}>
								II. EFFECTIVE DATE OF RESIGNATION. All resignations described in paragraph 1 above, shall become
								effective as of the date of this agreement
							</Typography>
							<Typography variant="body1" sx={{ mt: 5 }}>
								III. INDEMNITY. _________ agrees to indemnify _________________ following the date here of any and all
								acts by _______________ while affiliated with _______________ and as it pertains to only. This also
								includes any and all known and unknown claims by any third party against ________ or ________ during
								such time it pertains to _______________________. ___________________ acknowledges that
								___________________ will have no responsibility or liability for acts or omissions by _____
								_________________ which occur from and after the date of ________________’s resignation.
							</Typography>
							<Typography variant="body1" sx={{ mt: 5 }}>
								IV. REMOVAL OF NAME. Within a reasonable time following the date of this Agreement and depending on the
								involvement of third parties (but in no event later than 90 days from the date of this Agreement),
								____________ shall make all efforts necessary (and as allowed within the terms of the agreements with
								third parties) to remove ______________ from all company contracts, liabilities and statements, bank
								account(s), merchant account(s), corporate documents, and any other contracts bearing________________ 's
								name. Notwithstanding the foregoing,_________________ agrees that any renewals of such agreements shall
								not have _______________ named in the agreement.
							</Typography>
							<Typography variant="body1" sx={{ mt: 5 }}>
								V. CONFIDENTIALITY AND RETURN OF PROPERTY. ______________ understands and agrees that all company
								property must be returned ___________ to on or before the Effective Date. By signing this Exit
								Agreement, ___________ represents and warrants that he or she has returned to __________________ on or
								before the Effective Date, all company property, data and information belonging to _________________and
								agrees that ______________ will not use or disclose to others any confidential or proprietary
								information of the company.
							</Typography>
							<Typography variant="body1" sx={{ mt: 5 }}>
								VI. DISPUTE RESOLUTION AND ARBITRATION. __________ and ______________ agree that, if a dispute arises
								concerning or relating to this Agreement, the dispute shall be submitted to binding arbitration under
								the rules of the American Arbitration Association (AAA), or a similar dispute resolution service, rules
								and procedures. The parties agree that the arbitrator’s award shall be final and binding on both
								parties, and non-appealable. The arbitrator shall have discretion to award monetary and other damages,
								or arbitrator shall have discretion to award the prevailing party reasonable costs and attorney’s fees
								incurred in bringing or defending an action under this paragraph.
							</Typography>
							<Typography variant="body1" sx={{ mt: 5 }}>
								VII. ATTORNEY;S FEES. If any legal proceedings is necessary to enforce or interpret the terms of this
								agreement, or to recover damages for breach of this agreement, the prevailing party shall be entitled to
								reasonable attorney’s fee as well as costs and disbursements, in addition to any other relief to which
								prevailing party may be entitled.
							</Typography>
							<Typography variant="body1" sx={{ mt: 5 }}>
								VIII. SEVERABILITY. If any term, provision, or part of this agreement is found by a court to be invalid,
								illegal, or incapable of being enforced by any rule of law or public policy, all other terms,
								provisions, and parts of this agreement shall nevertheless remain in full force and effect as longs as
								the economic or legal substance of the transactions contemplated hereby is not affected in part of this
								agreement is invalid, illegal, or incapable of being enforced, this agreement shall be deemed to be
								modified so as to effect the Parties’ original intent as closely as possible to the end that the
								transactions contempt by this agreement and the terms and provisions of this agreement are fulfilled to
								the greatest extent possible.
							</Typography>
							<Typography variant="body1" sx={{ mt: 5 }}>
								IX. ENTIRE AGREEMENT. This document constitutes the final, complete, and exclusive embodiment of the
								entire agreement and understanding between the Parties related to the subject matter of the Agreement
								and supersedes and preempts any prior or contemporaneous understandings, agreements, or representations
								by or between the Parties, written or oral.
							</Typography>
							<Typography variant="body1" sx={{ mt: 5 }}>
								X. SIGNATORIES. This Agreement shall be signed by ___________________ and
								________________,__________________,__________________ on behalf of _______________ and shall be
								effective as of the date first above written.
							</Typography>
							<Typography variant="body1">
								IN WITNESS WHEREOF, the Parties now execute this Agreement, to be effective on the date first stated in
								this Agreement.
							</Typography>
						</Box>
					</Box>
				</Grid>
				<Grid item xs={12}>
					<FormControlLabel
						control={<Checkbox onChange={handleChange} name={agree} label={agree} color="primary" required />}
						label="Agree to terms and conditions"
					/>

					{/* <FormHelperText>Please accept our terms and conditions</FormHelperText> */}
				</Grid>
			</Grid>
		</Box>
	);
};

export default Agreement;
