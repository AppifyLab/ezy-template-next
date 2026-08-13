import './globals.css';

export const metadata = {
  title: 'My site',
  description: 'Built with EzyStudio',
};

export default function RootLayout({children}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
