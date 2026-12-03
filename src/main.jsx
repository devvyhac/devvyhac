import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import ProjectPage from './components/ProjectPage.jsx';
import { devvyhacProjects } from './data/devvyhacPortfolioData.js';
import './index.css';

const projectPath = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/);
const project = projectPath && devvyhacProjects.find(({ id }) => id === projectPath[1]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {projectPath ? <ProjectPage project={project} /> : <App />}
  </React.StrictMode>
);
