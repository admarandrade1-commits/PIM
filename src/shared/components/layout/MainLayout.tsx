import { ReactNode } from 'react';
import { AppSidebar } from './AppSidebar';
import { SidebarProvider } from '@/shared/components/ui/sidebar';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <SidebarProvider className="h-screen overflow-hidden bg-brand-light-blue text-brand-text-main antialiased">
      <AppSidebar />
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-white relative">
        {children}
      </main>
    </SidebarProvider>
  );
}
