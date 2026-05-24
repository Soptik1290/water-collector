// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="cs">
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="description" content="Sběrač srážek - Aplikace pro sledování množství srážek" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
