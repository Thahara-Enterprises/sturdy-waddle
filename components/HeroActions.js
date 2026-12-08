'use client';
import RestaurantMenuOutlinedIcon from '@mui/icons-material/RestaurantMenuOutlined';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';

// Clean group invite link (Instagram/Facebook tracking params removed)
const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/Ba9zkyjqzZA2Z4Wwdynvf9';

export default function HeroActions() {
    return (
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
                href="#plans"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-darkcoral px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-darkcoral/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-darkcoral"
            >
                <RestaurantMenuOutlinedIcon sx={{ fontSize: 20 }} aria-hidden="true" />
                View meal subscription plans
            </a>
            <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-charcoal px-7 py-3.5 text-base font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-warmcream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
            >
                <ChatOutlinedIcon sx={{ fontSize: 20 }} aria-hidden="true" />
                Join daily menu updates on WhatsApp
            </a>
        </div>
    );
}