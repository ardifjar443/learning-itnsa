import { createInertiaApp, router } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import AppLayout from './components/AppLayout';
import '../css/app.css';

// Sesudah galat validasi, fokus ke isian pertama yang salah.
router.on('error', () => setTimeout(() => {
  document.querySelector('.field:has(.form-error) :is(input, select, textarea)')?.focus();
}, 50));

createInertiaApp({
  resolve: (name) => {
    const pages = import.meta.glob('./pages/**/*.jsx', { eager: true });
    const page = pages[`./pages/${name}.jsx`];

    if (!page) {
      throw new Error(`Halaman Inertia tidak ditemukan: ${name}`);
    }

    page.default.layout ??= (children) => <AppLayout>{children}</AppLayout>;

    return page;
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />);
  },
});
