import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/sections.css';

// فعال بودن جاوااسکریپت، انیمیشن ورود بخش‌ها را ممکن می‌کند؛
// بدون آن همه محتوا به‌سادگی و کامل نمایش داده می‌شود.
document.documentElement.classList.add('js');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
