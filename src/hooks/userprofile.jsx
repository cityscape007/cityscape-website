/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-unused-vars */
/* eslint-disable prettier/prettier */


import { useEffect, useState } from 'react';
import { customerUrls, methods } from '../apis/urls';
import useAxios from '../apis/useAxios';

export function getUserDetails() {
	// const [width, setWidth] = useState(window.innerWidth);
	const { requestToServerWith } = useAxios();
	const [profileGrade, setprofileGrade] = useState(0);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await requestToServerWith({
					url: customerUrls.profileDetail,
					method: methods.GET,
				});
				if (response.data.status) {
					console.log(response.data.data.personalInfo);
					console.log(response.data.data);
					let progressbar = 0;
					if (response.data.data.workInformationStatus != null) {
						progressbar = +25;
					}

					console.log(progressbar);
					if (response.data.data.personalInformationStatus != null) {
						progressbar += 25;
					}
					console.log(progressbar);

					if (response.data.data.nomineeInformationStatus != null) {
						progressbar += 25;
					}
					console.log(progressbar);

					if (response.data.data.personalDocumentStatus != null) {
						progressbar += 25;
					}
					setprofileGrade(progressbar);
					console.log(progressbar);
				}else {
					// errorDispatcher(showError(response.data.message));
				}
			} catch (e) {
				console.log(e);
			}

			// return () => {
			//   window.removeEventListener(’resize’, handler);
			// };
		};
		fetchData();
	}, [requestToServerWith]);

	return profileGrade;
}
