import React, { Component, Suspense, lazy } from "react";
import { LuChevronDown } from "react-icons/lu";
import scrollToProjectContent from "../scrollToProjectContent";
import {
  getProjectReadmeKey,
  isExternalProjectUrl,
} from "../projectPaths";

// The Markdown pipeline is only needed once a README is opened.
const ProjectReadme = lazy(() => import("./ProjectReadme"));

const readmeFallback = (
  <div className="project-readme-view">
    <div className="project-readme-status" role="status">Loading README…</div>
  </div>
);

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      expandedProjectKey: null,
      selectedProjectKey: this.getSelectedProjectKey(),
    };
  }

  componentDidMount() {
    window.addEventListener("hashchange", this.handleHashChange);
  }

  componentWillUnmount() {
    window.removeEventListener("hashchange", this.handleHashChange);
  }

  getSelectedProjectKey = () => {
    const match = window.location.hash.match(/^#project\/([^/]+)$/);
    return match ? decodeURIComponent(match[1]) : null;
  };

  handleHashChange = () => {
    const selectedProjectKey = this.getSelectedProjectKey();
    this.setState({ selectedProjectKey }, () => {
      if (window.location.hash === "#portfolio" || selectedProjectKey) {
        scrollToProjectContent();
      }
    });
  };

  handleExpandClick = (projectKey) => {
    this.setState((prevState) => ({
      expandedProjectKey:
        prevState.expandedProjectKey === projectKey ? null : projectKey,
    }));
  };

  handleProjectClick = (event, project) => {
    if (!project.url || isExternalProjectUrl(project.url)) {
      return;
    }

    event.preventDefault();
    window.location.hash = `project/${encodeURIComponent(getProjectReadmeKey(project))}`;
  };

  handleBackToProjects = () => {
    window.location.hash = "portfolio";
  };

  render() {
    if (!this.props.data) return null;

    const portfolio_title = this.props.data.portfolio_title;

    const selectedProject = this.props.data.projects.find(
      (project) => getProjectReadmeKey(project) === this.state.selectedProjectKey
    );

    const projects = this.props.data.projects.map((project) => {
      const projectKey = getProjectReadmeKey(project);
      const href = isExternalProjectUrl(project.url)
        ? project.url
        : `#project/${encodeURIComponent(projectKey)}`;
      const isExpanded = this.state.expandedProjectKey === projectKey;
      const detailsId = `project-details-${projectKey}`;

      return (
        <article key={project.id || project.title} className="portfolio-card">
          <a
            className="portfolio-card-link"
            href={href}
            onClick={(event) => this.handleProjectClick(event, project)}
          >
            <img
              className="portfolio-thumb"
              src={`${import.meta.env.BASE_URL}${project.image}`}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <h3 className="portfolio-card-title">{project.title}</h3>
          </a>
          <div className="portfolio-card-footer">
            <p className="project-meta">{project.category} · {project.date}</p>
            <button
              type="button"
              className={`portfolio-expand${isExpanded ? " is-expanded" : ""}`}
              onClick={() => this.handleExpandClick(projectKey)}
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              aria-label={`Show details for ${project.title}`}
            >
              <LuChevronDown aria-hidden="true" />
            </button>
          </div>
          <div id={detailsId} className={`portfolio-collapse${isExpanded ? " is-open" : ""}`}>
            <div className="portfolio-collapse-inner">
              <div className="portfolio-description">
                <p>{project.description}</p>
              </div>
            </div>
          </div>
        </article>
      );
    });

    return (
      <section id="portfolio">
        <div className="container">
          <h2 className="section-title">{portfolio_title}</h2>
          <p className="section-intro">Systems, apps and data projects, each with its full README</p>
          {selectedProject ? (
            <Suspense fallback={readmeFallback}>
              <ProjectReadme
                project={selectedProject}
                repository={this.props.data.repository}
                onBack={this.handleBackToProjects}
              />
            </Suspense>
          ) : (
            <div className="portfolio-grid">{projects}</div>
          )}
        </div>
      </section>
    );
  }
}

export default Portfolio;
