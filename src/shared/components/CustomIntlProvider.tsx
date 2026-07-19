"use client";

import { NextIntlClientProvider } from "next-intl";

interface CustomIntlProviderProps {
  locale: string;
  messages: any;
  timeZone?: string;
  children: React.ReactNode;
}

export function CustomIntlProvider({
  locale,
  messages,
  timeZone = "Asia/Dhaka",
  children,
}: CustomIntlProviderProps) {
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
      timeZone={timeZone}
      onError={(error) => {
        if (error.code === "MISSING_MESSAGE") {
          return;
        }
        console.error(error);
      }}
      getMessageFallback={({ key }) => key}
    >
      {children}
    </NextIntlClientProvider>
  );
}
