import React, { Component, Suspense, lazy } from "react";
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

function ExpandIcon() {
  return (
    <svg className="portfolio-expand-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z" />
    </svg>
  );
}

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
            className="Project_links img-wrapper portfolio-card-link"
            href={href}
            onClick={(event) => this.handleProjectClick(event, project)}
          >
            <img
              className="hover-zoom"
              src={`${import.meta.env.BASE_URL}${project.image}`}
              alt={project.title}
              loading="lazy"
              decoding="async"
            />
            <div className="portfolio-card-title">
              <h2>{project.title}</h2>
            </div>
          </a>
          <div className="portfolio-card-footer">
            <div className="project-meta">
              <span>{project.category}</span>
              <span>{project.date}</span>
            </div>
            <button
              type="button"
              className={`portfolio-expand${isExpanded ? " is-expanded" : ""}`}
              onClick={() => this.handleExpandClick(projectKey)}
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              aria-label={`Show details for ${project.title}`}
            >
              <ExpandIcon />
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
          <div className="row">
            <div className="twelve columns collapsed">
              <div className="section-heading">
                <p className="section-eyebrow">Selected work</p>
                <h2>{portfolio_title}</h2>
                <p>Explore the systems, applications, and data projects I&apos;ve built.</p>
              </div>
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
          </div>
      </section>
    );
  }
}

export default Portfolio;
