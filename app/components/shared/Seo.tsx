/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React, { FC } from "react";
import NextHead from "next/head";
import Script from "next/script";

interface SeoProps {
  title?: string;
  image?: string;
  url?: string;
}

const Seo: FC<SeoProps> = ({ title, image, url }) => {
  const metaTitle = title;
  const metaImage = image;
  const metaUrl = url || window.location.href;

  return (
    <NextHead>
      <title key="title">{metaTitle}</title>

      {process.env.NODE_ENV === "production" && (
        <>
          <Script
            key="google-tag-manager"
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.GOOGLE_ANALYTICS_ID}`}
          />
          <Script
            id="google-analytics-snippet"
            key="google-analytics-snippet"
            dangerouslySetInnerHTML={{
              __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.GOOGLE_ANALYTICS_ID}', { page_path: '${window.location.pathname}' });
            `,
            }}
          />
        </>
      )}
      <Script
        src="https://unpkg.com/@mui/material@latest/umd/material-ui.development.js"
        crossOrigin="anonymous"
      />
      <meta
        key="viewport"
        name="viewport"
        content="width=device-width, initial-scale=1, maximum-scale=1"
      />
      <meta key="og-title" property="og:title" content={metaTitle} />
      <meta key="og-image" property="og:image" content={metaImage} />
      <meta key="og-url" property="og:url" content={metaUrl}></meta>
      <meta
        key="twitter-card"
        name="twitter:card"
        content="summary_large_image"
      />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap"
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/icon?family=Material+Icons"
      />
    </NextHead>
  );
};

export default Seo;
