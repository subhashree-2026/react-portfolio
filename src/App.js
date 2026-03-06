import './App.css';

function App() {
  return (
    <div className="container">

      <nav className="navbar">
        <h2 className="logo">My Portfolio</h2>
        <ul className="nav-links">
          <li>Home</li>
          <li>About</li>
          <li>Skills</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="hero">
        <img src="/subhashree_photo.jpg" alt="profile" className="profile-img"/>
        <h1>Subhashree Nanda</h1>
        <p>Computer Science Engineering Student | Future Software Developer</p>
      </section>

      <section className="about">
        <h2>About Me</h2>
        <p>
          I am a passionate Computer Science student interested in
          software development, algorithms, and web technologies.
          I enjoy building projects using Python, Java, and React
          and continuously improving my programming skills.
        </p>
      </section>

      <section className="skills">
        <h2>Skills</h2>
        <div className="skills-grid">
          <div className="skill-card">Python</div>
          <div className="skill-card">Java</div>
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">React JS</div>
        </div>
      </section>

      <section className="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Attendance Management System</h3>
          <p>Developed a Python system to manage and track student attendance records.</p>
        </div>

        <div className="project-card">
          <h3>Vehicle Maintenance Tracker</h3>
          <p>Tracks vehicle servicing history and sends reminders for maintenance.</p>
        </div>

        <div className="project-card">
          <h3>Longest Common Subsequence</h3>
          <p>Implemented an algorithm to detect duplicate data patterns.</p>
        </div>

        <div className="project-card">
          <h3>Healthcare Management System</h3>
          <p>Books appointments and manages the doctor and patients records.</p>
        </div>

      </section>

      <section className="contact">
        <h2>Contact</h2>
        <p>Email: subhashree@gift.edu.in</p>
        <p>GitHub: github.com/subhashree-20</p>
        <p>Phone: +91 XXXXX XXXXX</p>
      </section>

      <footer className="footer">
        <p>© 2026 Subhashree Nanda | React Portfolio</p>
      </footer>

    </div>
  );
}

export default App;