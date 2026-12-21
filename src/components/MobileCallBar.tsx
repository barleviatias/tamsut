import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { business } from '../config/business';

// Always-visible call and WhatsApp buttons on phones.
export default function MobileCallBar() {
	return (
		<div className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 shadow-[0_-4px_16px_rgba(0,0,0,0.15)]">
			<a
				href={business.phoneHref}
				className="flex items-center justify-center gap-2 bg-[#C68A3B] text-white py-4 text-lg font-bold">
				<Phone className="w-6 h-6" aria-hidden="true" />
				התקשרו עכשיו
			</a>
			<a
				href={business.whatsappLink}
				target="_blank"
				rel="noopener noreferrer"
				className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 text-lg font-bold">
				<WhatsAppIcon className="w-6 h-6" />
				וואטסאפ
			</a>
		</div>
	);
}
