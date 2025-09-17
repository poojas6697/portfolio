import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <nav className="navbar">
          <div className="social-icons">
            <a href="#"><i className="fa fa-envelope"></i></a>
            <a href="#"><i className="fa fa-github"></i></a>
            <a href="#"><i className="fa fa-linkedin"></i></a>
            <a href="#"><i className="fa fa-medium"></i></a>
            <a href="#"><i className="fa fa-stack-overflow"></i></a>
          </div>
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#contact">Contact Me</a>
          </div>
        </nav>
        <div className="intro">
          <img className="profile-pic" src="https://via.placeholder.com/100" alt="Pete" />
          <p>Hello, I am Pete!</p>
          <h1>A frontend developer specialised in React</h1>
        </div>
      </header>

      <section id="projects" className="projects">
        <h2>Featured Projects</h2>
        <div className="project-grid">
          <div className="project-card">
            <img src="https://via.placeholder.com/300x150" alt="React Space" />
            <h3>React Space</h3>
            <p>Handy tool belt to create amazing AR components in a React app...</p>
            <a href="#">See more →</a>
          </div>
          <div className="project-card">
            <img src="https://via.placeholder.com/300x150" alt="React Infinite Scroll" />
            <h3>React Infinite Scroll</h3>
            <p>A scrollable bottom sheet with virtualisation support...</p>
            <a href="#">See more →</a>
          </div>
          <div className="project-card">
            <img src="https://via.placeholder.com/300x150" alt="Photo Gallery" />
            <h3>Photo Gallery</h3>
            <p>A one-stop shop for photographers to share and monetize...</p>
            <a href="#">See more →</a>
          </div>
          <div className="project-card">
            <img src="https://via.placeholder.com/300x150" alt="Event Planner" />
            <h3>Event Planner</h3>
            <p>A mobile application for leisure seekers...</p>
            <a href="#">See more →</a>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Contact me</h2>
        <form>
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email Address" />
          <select>
            <option>Freelance project proposal</option>
            <option>Collaboration</option>
            <option>Other</option>
          </select>
          <textarea placeholder="Your message"></textarea>
          <button type="submit">Submit</button>
        </form>
      </section>

      <footer>
        <p>Pete - © 2022</p>
      </footer>
    </div>
  );
}

export default App;
