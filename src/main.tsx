import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Safeguard against TypeError: Cannot set property fetch of #<Window>
// This prevents libraries from attempting to overwrite fetch if it's a read-only getter.
if (typeof window !== 'undefined' && window.fetch) {
  const descriptor = Object.getOwnPropertyDescriptor(window, 'fetch');
  if (descriptor && !descriptor.writable && !descriptor.set) {
    // If it's already a read-only getter, we don't need to do anything,
    // but some polyfills might still try. We can try to define it as non-configurable
    // to signal to other scripts that it shouldn't be touched.
    try {
      Object.defineProperty(window, 'fetch', {
        configurable: false,
        enumerable: true,
        get: () => window.fetch
      });
    } catch (e) {
      // Ignore errors if we can't redefine it
    }
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
