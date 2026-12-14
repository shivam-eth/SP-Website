import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router-dom'
import routes from './routes'
import { contact, metadata, site } from './data/story'

const handler = createStaticHandler(routes)

export async function render(html, path) {
  const context = await handler.query(new Request(site + path))
  const router = createStaticRouter(handler.dataRoutes, context)
  const markup = renderToString(<StaticRouterProvider router={router} context={context} hydrate={false} />)
  const { title, description } = metadata(path)
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Shivam Pandiya',
    jobTitle: 'Product Manager',
    worksFor: { '@type': 'Organization', name: 'Antier Solutions' },
    url: site + '/',
    email: 'mailto:' + contact.email,
    sameAs: [contact.linkedin, contact.github, contact.x, contact.telegram],
    knowsAbout: ['Product management', 'Fintech', 'Payments', 'Generative AI', 'LLM evaluation', 'Web3 infrastructure'],
  }
  const head = <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={site + path} />
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={site + path} />
    <meta property="og:image" content={site + '/portfolio.png'} />
    <meta property="og:image:alt" content="Shivam Pandiya, Product Manager. Selected work on Instanodes and Blockmaze." />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={site + '/portfolio.png'} />
    <script type="application/ld+json">{JSON.stringify(person)}</script>
  </>
  return html.replace('<!--head-->', () => renderToString(head)).replace('<!--app-->', () => markup)
}
