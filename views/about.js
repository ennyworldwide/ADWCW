import { layout } from "./layout.js";

export function aboutPage() {
  const content = `
    <section class="page-hero" aria-labelledby="about-heading">
      <div class="container">
        <h1 id="about-heading">About Course Hub</h1>
        <p>Connecting ambitious students with world-class programmes since 2005.</p>
      </div>
    </section>

    <section class="about-section" aria-labelledby="mission-heading">
      <div class="container about-grid">
        <div class="about-text">
          <h2 id="mission-heading">Our Mission</h2>
          <p>
            Course Hub exists to make the journey from prospective student to enrolled learner
            as straightforward and informed as possible. We believe every student deserves access
            to clear, accurate, and up-to-date information about the programmes available to them.
          </p>
          <p>
            Whether you are exploring options for the first time or comparing specific degree
            pathways, our platform gives you the detail you need — from module structures and
            staff profiles to programme leaders and open day dates.
          </p>
          <p>
            Register your interest in any programme and our admissions team will ensure you
            receive timely updates about application deadlines, open days, and any changes
            to programme content.
          </p>
        </div>
        <div class="about-stats" aria-label="University statistics">
          <div class="stat-card">
            <span class="stat-num" aria-label="50 or more programmes">50+</span>
            <span class="stat-label">Programmes</span>
          </div>
          <div class="stat-card">
            <span class="stat-num" aria-label="Over 8000 students">8,000+</span>
            <span class="stat-label">Students</span>
          </div>
          <div class="stat-card">
            <span class="stat-num" aria-label="95 percent graduate employment">95%</span>
            <span class="stat-label">Graduate Employment</span>
          </div>
          <div class="stat-card">
            <span class="stat-num" aria-label="20 years of experience">20+</span>
            <span class="stat-label">Years of Excellence</span>
          </div>
        </div>
      </div>
    </section>

    <section class="values-section" aria-labelledby="values-heading">
      <div class="container">
        <h2 id="values-heading">Our Values</h2>
        <ul class="values-grid" role="list">
          <li class="value-card">
            <span class="value-icon" aria-hidden="true">🎓</span>
            <h3>Academic Excellence</h3>
            <p>We partner with leading academics and industry professionals to deliver programmes that genuinely prepare students for their careers.</p>
          </li>
          <li class="value-card">
            <span class="value-icon" aria-hidden="true">🌍</span>
            <h3>Inclusivity</h3>
            <p>Our programmes and platform are designed to be accessible to all, regardless of background, ability, or circumstance.</p>
          </li>
          <li class="value-card">
            <span class="value-icon" aria-hidden="true">🔬</span>
            <h3>Innovation</h3>
            <p>We constantly evolve our programme portfolio to keep pace with industry trends and the needs of tomorrow's employers.</p>
          </li>
          <li class="value-card">
            <span class="value-icon" aria-hidden="true">🤝</span>
            <h3>Student First</h3>
            <p>Every decision we make is guided by what is best for our students — from the programmes we offer to the support we provide.</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="cta-section" aria-labelledby="cta-heading">
      <div class="container cta-inner">
        <h2 id="cta-heading">Ready to Find Your Programme?</h2>
        <p>Browse our full catalogue of undergraduate and postgraduate degrees.</p>
        <a href="/programmes" class="btn btn-primary btn-lg">Explore Programmes</a>
      </div>
    </section>
  `;

  return layout("About", content);
}