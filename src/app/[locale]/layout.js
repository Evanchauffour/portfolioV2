import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import { Sora } from "next/font/google";
import { ThemeProvider } from "next-themes"
import { SpeedInsights } from "@vercel/speed-insights/next"
import ThemeColor from "../../components/ThemeColor";
import "./globals.css";

const sora = Sora({ 
  subsets: ["latin"] ,
  variable: '--sora'
});

export const metadata = {
  title: 'Evan Chauffour',
  description: "Portfolio de Chauffour Evan, développeur full stack passionné par la création de sites web dynamiques et d'applications mobile. Explorez mes travaux en front-end et back-end dans mon portfolio.",
}
 
export function generateStaticParams() {
  return [{locale: 'en'}, {locale: 'fr'}];
}

export default async function LocaleLayout({
  children,
  params
}) {
  const {locale} = await params;
  const messages = await getMessages();
 
  return (
    <html lang={locale} suppressHydrationWarning>
        <body className={`overflow-x-hidden light:bg-lightBackground darkTheme:bg-darkBackground ${sora.className}`}>
            <ThemeProvider attribute="class" enableSystem={false}>
                <ThemeColor />
                <NextIntlClientProvider messages={messages}>
                    <div className='flex flex-col' style={{ minHeight: 'calc(100vh)' }}>
                      {children}
                    </div>
                </NextIntlClientProvider>
                <SpeedInsights />
            </ThemeProvider>
        </body>
    </html>
  );
}