export const routes = [
  {
    path: '/iJerky',
    name: 'search',
    page: 'Search'
  },
  {
    path: '/iJerky/about',
    name: 'about',
    page: 'About'
  },
  {
    path: '*',
    redirect: '/iJerky'
  }
]
export const mapRoutes = () => {
  const mappedRoutes = []

  routes.forEach(route => {
    if (!route.redirect && route.path !== '*') {
      mappedRoutes.push(route.path.replace('/:optional?/:sub?', ''))
    }
  })
  return mappedRoutes
}
