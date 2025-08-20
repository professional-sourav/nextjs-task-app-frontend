import React from "react";
import { ThemeModeScript } from 'flowbite-react';
import '../../global.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Next.js App Layout</title>
          <ThemeModeScript />
      </head>
      <body className="flex h-screen w-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
        {children}
      </body>
    </html>
  );
}