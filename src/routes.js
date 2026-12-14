import { createElement } from 'react'
import Layout from './App'
import HomePage from './pages/HomePage'
import ResumePage from './pages/ResumePage'
import ProjectPage from './pages/ProjectPage'
import { cases } from './data/story'

export default [{
  path: '/',
  Component: Layout,
  children: [
    { index: true, Component: HomePage },
    { path: 'resume', Component: ResumePage },
    ...cases.map((item, index) => ({
      path: 'work/' + item.slug,
      Component: () => createElement(ProjectPage, { project: item, next: cases[(index + 1) % cases.length] }),
    })),
  ],
}]
