import { auth } from '@/auth';
import { SessionProvider } from 'next-auth/react';
import { Navbar } from './settings/navbar';
import { Toaster } from 'sonner';

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <SessionProvider session={session}>
      <div className="h-full overflow-y-auto bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-400 to-blue-800">
        <div className="flex flex-col items-center justify-center gap-10 py-4">
          <Navbar />
          {children}
          <Toaster richColors closeButton />
        </div>
      </div>
    </SessionProvider>
  );
}
