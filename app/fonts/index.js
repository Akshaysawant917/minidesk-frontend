import localFont from 'next/font/local';

const display = localFont({
  src: './FamiljenGrotesk.woff2',
  weight: '400 700',
  variable: '--font-familjen',
});
const body = localFont({
  src: './WorkSans.woff2',
  weight: '100 900',
  variable: '--font-work',
});

// Used with the .home class by the landing, login and signup pages.
export const fontVariables = `${display.variable} ${body.variable}`;
