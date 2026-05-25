const stages = [
  {
    label: '1. Local check',
    title: 'Run the app first',
    text: 'Confirm the app works on localhost before building an image.'
  },
  {
    label: '2. Image build',
    title: 'Package with Docker',
    text: 'Build a reproducible image from the Next.js source.'
  },
  {
    label: '3. Compose stack',
    title: 'Start the container',
    text: 'Use Docker Compose to expose port 3000 and keep the stack running.'
  },
  {
    label: '4. Smoke test',
    title: 'Prove 200 OK',
    text: 'Use curl and logs to show the app is responding correctly.'
  },
  {
    label: '5. Push tag',
    title: 'Publish to Docker Hub',
    text: 'Tag the image and push it for remote deployment.'
  },
  {
    label: '6. Deploy proof',
    title: 'Run the exact tag',
    text: 'Pull the tagged image on another server and prove the deployed version.'
  }
];

const checklist = [
  'Dockerfile in the project root',
  'docker-compose.yml to start the stack',
  'curl -I http://localhost:3000 returns 200 OK',
  'Docker Hub image pushed with the v1 tag',
  'Deployment proof shows the expected image tag',
  'Logs show no major errors'
];

export default function Home() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="heroCopy">
          <p className="eyebrow">Week 10 assignment</p>
          <h1>Next.js to Docker, Compose, smoke test, push, deploy, prove.</h1>
          <p className="lede">
            A clean demo app and checklist page for the deployment flow. The app is deliberately
            simple so the Docker evidence is easy to capture and explain.
          </p>

          <div className="commandCard" aria-label="Quick start commands">
            <span>Local flow</span>
            <pre>npm install
npm run dev</pre>
          </div>
        </div>

        <aside className="statusPanel" aria-label="Proof summary">
          <div>
            <span className="statusLabel">Target</span>
            <strong>localhost:3000</strong>
          </div>
          <div>
            <span className="statusLabel">Expected</span>
            <strong>HTTP 200</strong>
          </div>
          <div>
            <span className="statusLabel">Stack</span>
            <strong>Next.js + Docker</strong>
          </div>
        </aside>
      </section>

      <section className="gridSection">
        <div className="sectionHeading">
          <p className="eyebrow">Execution flow</p>
          <h2>What this app proves</h2>
        </div>

        <div className="stageGrid">
          {stages.map((stage) => (
            <article key={stage.label} className="stageCard">
              <p className="stageLabel">{stage.label}</p>
              <h3>{stage.title}</h3>
              <p>{stage.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bottomGrid">
        <article className="checklistCard">
          <div className="sectionHeading compact">
            <p className="eyebrow">Submission proof</p>
            <h2>Checklist</h2>
          </div>

          <ul>
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="noteCard">
          <p className="eyebrow">Docker hint</p>
          <h2>Keep the build deterministic.</h2>
          <p>
            The Dockerfile is structured to install dependencies, build once, and run the production
            server from the built artifacts. That makes the deployment proof easier to defend.
          </p>
          <code>docker build -t nextjs-week10-app:local .</code>
        </article>
      </section>
    </main>
  );
}