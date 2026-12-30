import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { DesignAuditPreview } from './design-audit-preview/DesignAuditPreview';
import { DesignAuditPreviewLight } from './design-audit-preview-light/DesignAuditPreviewLight';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const normalizedPath = window.location.pathname.replace(/\/+$/, '');

let RootComponent: React.ReactElement;
if (normalizedPath === '/design-audit-preview') {
  RootComponent = <DesignAuditPreview />;
} else if (normalizedPath === '/design-audit-preview-light') {
  RootComponent = <DesignAuditPreviewLight />;
} else {
  RootComponent = <App />;
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    {RootComponent}
  </React.StrictMode>
);