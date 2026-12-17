import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

const container = document.getElementById('root')!;
const app = (
	<StrictMode>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</StrictMode>
);

// Pages are pre-rendered at build time; hydrate them. In dev the root is empty.
if (container.firstElementChild) {
	hydrateRoot(container, app);
} else {
	createRoot(container).render(app);
}
