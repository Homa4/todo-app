import './globals.css';

export const metadata = {
  title: 'TODO',
  description: 'Task manager — Automaze test task',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
