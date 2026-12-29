import { Outlet } from 'react-router';
import { Marca } from '@/components/shared/Marca';

export function LayoutAutenticacao() {
  return (
    <>
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-4">
          <Marca />
        </div>
      </header>
      <main className="mx-auto w-full max-w-md px-4 py-8 sm:py-12">
        <Outlet />
      </main>
    </>
  );
}
