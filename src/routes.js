import { createElement } from 'react'
import Layout from './App'
import HomePage from './pages/HomePage'
import ResumePage from './pages/ResumePage'
import ProjectPage from './pages/ProjectPage'
import { work } from './data/story'

export default [{
  path: '/',
  Component: Layout,
  children: [
    { index: true, Component: HomePage },
    { path: 'resume', Component: ResumePage },
    ...work.map((item, index) => ({
      path: 'work/' + item.slug,
      Component: () => createElement(ProjectPage, { project: item, next: work[(index + 1) % work.length] }),
    })),
  ],
}]
