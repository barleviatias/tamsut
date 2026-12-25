// Type for lead contact data
export interface LeadContact {
	name: string;
	phone: string;
	email?: string;
	details?: string;
}

/**
 * Send a contact form lead to the office by email.
 * Resolves to true only when the server confirmed the lead was accepted.
 */
export const sendLead = async (
	contactData: LeadContact,
	recaptchaToken: string
): Promise<boolean> => {
	// `npm run dev` has no Netlify functions, so the request is only simulated
	if (import.meta.env.DEV && window.location.port === '3000') {
		console.log('DEV MODE: lead was not sent', contactData);
		return true;
	}

	try {
		const response = await fetch('/.netlify/functions/contact-form', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ contactData, recaptchaToken }),
		});

		if (!response.ok) {
			const errorData = await response.json().catch(() => ({}));
			console.error('Server response:', errorData);
			return false;
		}
		return true;
	} catch (error) {
		console.error('Error sending lead:', error);
		return false;
	}
};
