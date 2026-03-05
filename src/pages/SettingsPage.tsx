import { MainLayout } from '@/shared/components/layout/MainLayout';

export default function SettingsPage() {
  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center h-full text-center p-6">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <span className="text-3xl">⚙️</span>
        </div>
        <h1 className="text-2xl font-semibold">Configuración</h1>
        <p className="text-muted-foreground mt-2 max-w-md">
          Las opciones de configuración se desarrollarán en la siguiente fase del prototipo.
        </p>
      </div>
    </MainLayout>
  );
}
