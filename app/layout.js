import '@fortawesome/fontawesome-svg-core/styles.css';
import './globals.css'
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Navbar from "../components/navbar"
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});
import { Cormorant_Garamond } from 'next/font/google';

const cormorant = Cormorant_Garamond({
    subsets: ['latin'],
    weight: ['500', '600', '700'],
    variable: '--font-cormorant',
    display: 'swap',
});
export const viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    themeColor: '#8FB682',
};


export const metadata = {
    title:
        'Freshly made Homemade food with Home delivery services in Chennai | Assafa Delicacy',
    description:
        "Home cooked food available as Daily / Weekly / Monthly meal subscription plans Hot boxes. Party Orders undertaken. Bulk sweet orders undertaken from Chennai's best Cloud kitchen",
    metadataBase: new URL('https://www.assafadelicacy.com'),
    manifest: 'https://www.assafadelicacy.com/manifest.json',
    verification: {
        google: '2dbXrKrxCBjzz1bLwaw_6nd4YEhhviwPLiGq6fLXPoU',
        yandex: '1a59e5a3d5ee0eeb',
        yahoo: 'yahoo',
        other: {
            me: ['assafadelicacy@gmail.com', 'https://www.assafadelicacy.com'],
        },
    },
    stylesheets: [
        'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=business_center,calendar_month,date_range,delivery_dining,eco,groups,payments,restaurant,today,tune&display=block'
    ],
    alternates: {
        canonical: 'https://www.assafadelicacy.com',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    openGraph: {
        title:
            'Freshly made Homemade food with Home delivery services in Chennai | Assafa Delicacy',
        description:
            "Home cooked food available as Daily / Weekly / Monthly meal subscription plans Hot boxes. Party Orders undertaken. Bulk sweet orders undertaken from Chennai's best Cloud kitchen",
        url: 'https://www.assafadelicacy.com',
        siteName: 'Assafa Delicacy',
        images: [
            {
                url: 'https://www.assafadelicacy.com/icon-192x192.png',
                width: 192,
                height: 192,
            },
            {
                url: 'https://www.assafadelicacy.com/icons/icon-512x512.png',
                width: 512,
                height: 512,
                alt: 'corporate meal',
            },
        ],
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Assafa Delicacy Mylapore Cloud Kitchen',
        description:
            "Home cooked food available as Daily / Weekly / Monthly meal subscription plans Hot boxes. Party Orders undertaken. Bulk sweet orders undertaken from Chennai's best Cloud kitchen",
        images: 'https://www.assafadelicacy.com/icons/favicon-32x32.png',
    },
    icons: {
        icon: 'https://www.assafadelicacy.com/favicon.ico',
        shortcut: 'https://www.assafadelicacy.com/icons/logo96.png',
        apple: 'https://www.assafadelicacy.com/icons/logo192.png',
        other: {
            rel: 'apple-touch-icon-precomposed',
            url: 'https://www.assafadelicacy.com/icons/logo152.png',
        },
    },
    category: 'FoodEstablishment',
};


export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
            <head>
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
                />
            </head>
            <body className="bg-warmcream text-charcoal font-sans antialiased">
                <Navbar />
                {children}
            </body>
        </html>
    );
}

