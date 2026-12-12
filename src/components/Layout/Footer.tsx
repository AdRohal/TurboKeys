import React from 'react';

const link =
  'inline-flex items-center gap-2 min-h-[32px] rounded-md border border-primary-200 px-3 py-1 text-xs font-medium text-primary-700 transition duration-200 hover:bg-primary-100 dark:border-ember-300/20 dark:text-ember-300 dark:hover:bg-ember-300/10';

const Footer: React.FC = () => (
  <footer className="border-t border-primary-200 dark:border-ember-300/10">
    <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-4 sm:flex-row">
      <span className="text-xs text-primary-600 dark:text-primary-400">Built by @AdRohal</span>
      <div className="flex items-center gap-2">
        <a href="https://github.com/AdRohal" target="_blank" rel="noopener noreferrer" className={link}>
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
          </svg>
          GitHub profile
        </a>
        <a href="https://ko-fi.com/adrohal" target="_blank" rel="noopener noreferrer" className={link}>
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8h13v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
            <path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2" />
            <path d="M9.5 15.5c-1.6-1.2-2.5-2-2.5-3.1a1.5 1.5 0 0 1 2.5-1.1 1.5 1.5 0 0 1 2.5 1.1c0 1.1-.9 1.9-2.5 3.1z" />
          </svg>
          Support me on Ko-fi
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
