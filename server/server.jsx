import express from 'express';
import compression from 'compression';
import mongoose from 'mongoose';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { renderToString } from 'react-dom/server';
import { matchRoutes, StaticRouter } from 'react-router';
import { Provider } from 'react-redux';
import IntlWrapper from '../client/modules/Intl/IntlWrapper';

// React And Redux Setup
import { configureStore } from '../client/store';

// Import required modules
import routes, { AppRoutes, routeParams } from '../client/routes';
import { fetchComponentData } from './util/fetchData';
import posts from './routes/post.routes';
import dummyData from './dummyData';
import serverConfig from './config';

// Manifest of the client build (production only)
const clientDir = path.resolve('dist/client');
const assets = process.env.NODE_ENV === 'production'
  ? JSON.parse(readFileSync(path.join(clientDir, '.vite/manifest.json'), 'utf8'))['client/index.jsx']
  : null;

// Render Initial HTML
const renderFullPage = (html, initialState) => {
  // React emits <title> next to the markup; move it to <head>
  const title = html.match(/<title>.*?<\/title>/)?.[0] ?? '<title>MERN Starter - Blog App</title>';

  return `
    <!doctype html>
    <html>
      <head>
        ${title}
        <meta charset="utf-8" />
        <meta http-equiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        ${assets ? (assets.css ?? []).map(href => `<link rel='stylesheet' href='/${href}' />`).join('') : ''}
        <link href='https://fonts.googleapis.com/css?family=Lato:400,300,700' rel='stylesheet' type='text/css'/>
        <link rel="shortcut icon" href="http://res.cloudinary.com/hashnode/image/upload/v1455629445/static_imgs/mern/mern-favicon-circle-fill.png" type="image/png" />
      </head>
      <body>
        <div id="root">${html.replace(/<title>.*?<\/title>/, '')}</div>
        <script>
          window.__INITIAL_STATE__ = ${JSON.stringify(initialState)};
        </script>
        <script type="module" src='${assets ? `/${assets.file}` : '/client/index.jsx'}'></script>
      </body>
    </html>
  `;
};

const renderError = err => {
  const softTab = '&#32;&#32;&#32;&#32;';
  const errTrace = process.env.NODE_ENV !== 'production' ?
    `:<br><br><pre style="color:red">${softTab}${err.stack.replace(/\n/g, `<br>${softTab}`)}</pre>` : '';
  return renderFullPage(`Server Error${errTrace}`, {});
};

export function start({ app, server, vite }) {
  // MongoDB Connection
  mongoose.connect(serverConfig.mongoURL)
    // feed some dummy data in DB.
    .then(dummyData)
    .catch((error) => {
      console.error('Please make sure Mongodb is installed and running!'); // eslint-disable-line no-console
      throw error;
    });

  // Apply body Parser and server public assets and routes
  app.use(compression());
  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ limit: '20mb', extended: false }));
  if (vite) app.use(vite.middlewares);
  else app.use(express.static(clientDir, { index: false }));
  app.use('/api', posts);

  // Server Side Rendering based on routes matched by React-router.
  app.use(async (req, res, next) => {
    const matches = matchRoutes(routes, req.path);
    if (!matches) return next();

    try {
      const store = configureStore();
      const components = matches.map(match => match.route.element.type);
      await fetchComponentData(store, components, routeParams(matches.at(-1).params));

      const initialView = renderToString(
        <Provider store={store}>
          <IntlWrapper>
            <StaticRouter location={req.url}>
              <AppRoutes />
            </StaticRouter>
          </IntlWrapper>
        </Provider>
      );

      let page = renderFullPage(initialView, store.getState());
      if (vite) page = await vite.transformIndexHtml(req.originalUrl, page);
      return res.status(200).type('html').end(page);
    } catch (error) {
      vite?.ssrFixStacktrace(error);
      return res.status(500).end(renderError(error));
    }
  });

  // start app
  server.listen(serverConfig.port, () => {
    console.log(`MERN is running on port: ${serverConfig.port}! Build something amazing!`); // eslint-disable-line
  });
}
