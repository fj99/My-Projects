import React, { Component } from "react";
import "./App.css";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import About from "./Components/About";
import Education from "./Components/Education";
import Resume from "./Components/Resume";
import Skills from "./Components/Skills";
import Contact from "./Components/Contact";
import Portfolio from "./Components/Portfolio";
import Background from "./Components/Backgrounds/Bounce";
import scrollToProjectContent from "./scrollToProjectContent";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      resumeData: {},
      loadError: false
    };
  }

  retryResumeData = () => {
    this.setState({ loadError: false }, () => this.getResumeData());
  };

  getResumeData() {
    fetch(`${import.meta.env.BASE_URL}resumeData.json`, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Unable to load resume data: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        return fetch(`${import.meta.env.BASE_URL}project-catalog.json`, { cache: "no-store" })
          .then((response) => {
            if (!response.ok) throw new Error(`Unable to load project catalog: ${response.status}`);
            return response.json();
          })
          .then((catalog) => ({ ...data, portfolio: { ...data.portfolio, projects: catalog.projects } }));
      })
      .then((data) => {
        this.setState({ resumeData: data }, () => {
          const hash = window.location.hash;
          const targetId = hash.startsWith("#project/")
            ? "portfolio"
            : hash.slice(1);

          if (targetId) {
            window.requestAnimationFrame(() => {
              if (targetId === "portfolio") scrollToProjectContent();
              else document.getElementById(targetId)?.scrollIntoView({ block: "start" });
            });
          }
        });
      })
      .catch((err) => {
        console.error(err);
        this.setState({ loadError: true });
      });
  }

  componentDidMount() {
    this.getResumeData();
  }

  render() {
    return (
      <div className="App">
        {this.state.loadError && (
          <div className="app-load-error" role="alert">
            <p>Some of this page couldn&apos;t load. Check your connection and try again.</p>
            <button type="button" className="button button-secondary" onClick={this.retryResumeData}>Retry</button>
          </div>
        )}
        <Background data={this.state.resumeData.main} />
        <Header data={this.state.resumeData.main} />
        <About data={this.state.resumeData.main} />
        <Education data={this.state.resumeData.resume} />
        <Resume data={this.state.resumeData.resume} />
        <Skills data={this.state.resumeData.resume} />
        <Portfolio data={this.state.resumeData.portfolio} />
        <Contact data={this.state.resumeData.main} />
        <Footer data={this.state.resumeData.main} />
      </div>
    );
  }
}

export default App;
