import React from "react";
import {ThemeModeScript} from "flowbite-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <html suppressHydrationWarning>
          <head>
              <title>Authentication Layout</title>
              <ThemeModeScript />
          </head>
          <body className="flex h-screen w-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
                <div className="w-full max-w-md p-6 bg-white rounded-lg shadow dark:bg-gray-800">
                    {children}
                </div>
          </body>
      </html>
  );
}