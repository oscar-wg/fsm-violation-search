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
    path: '/:pathMatch(.*)*',
    redirect: '/iJerky'
  }
]
