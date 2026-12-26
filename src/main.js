import App from './App.vue'
import { PROJECTS_PAGE } from './data/projects'
import { start } from './start'

// Project cards used to be on this page; older links still find them.
if (/^#project-\d+$/.test(window.location.hash)) window.location.replace(PROJECTS_PAGE + window.location.hash)
else start(App)
