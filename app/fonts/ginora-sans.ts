// app/fonts/ginora-sans.ts
import localFont from 'next/font/local';

export const ginoraSans = localFont({
  src: [
    {
      path: './Ginora Sans Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './Ginora Sans Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-ginora-sans',
});
