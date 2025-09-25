import { Outlet } from 'react-router-dom';
import { Toaster } from 'sonner';
import '../i18n';

function Root() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Outlet />
      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default Root;

