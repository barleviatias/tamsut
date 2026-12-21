import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Helmet } from 'react-helmet';
import App, { staticRoutes } from './App';

export { staticRoutes };
export { articles } from './content/articles';
export { services } from './content/services';

export function render(url: string) {
	const html = renderToString(
		<StrictMode>
			<StaticRouter location={url}>
				<App />
			</StaticRouter>
		</StrictMode>
	);
	const helmet = Helmet.renderStatic();
	const head = [
		helmet.title.toString(),
		helmet.meta.toString(),
		helmet.link.toString(),
		helmet.script.toString(),
	].join('\n');
	return { html, head, htmlAttributes: helmet.htmlAttributes.toString() };
}
