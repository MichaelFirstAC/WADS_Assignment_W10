const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const outputPath = path.join(__dirname, '..', 'SUBMISSION_REPORT.pdf');
const doc = new PDFDocument({ size: 'A4', margin: 48, bufferPages: true });
doc.pipe(fs.createWriteStream(outputPath));

const addSection = (title, lines) => {
  doc.moveDown(0.8);
  doc.fontSize(15).fillColor('#0f172a').text(title, { underline: true });
  doc.moveDown(0.4);
  doc.fontSize(10.5).fillColor('#111827');
  lines.forEach((line) => {
    if (Array.isArray(line)) {
      doc.font('Courier').fontSize(9.5).fillColor('#0f172a');
      line.forEach((item) => doc.text(item, { indent: 16, continued: false }));
      doc.moveDown(0.2);
      doc.font('Helvetica').fontSize(10.5).fillColor('#111827');
    } else {
      doc.text(line, { width: 500 });
    }
  });
};

doc.font('Helvetica-Bold').fontSize(22).fillColor('#0f172a').text('Week 10 Docker Deployment Report');
doc.moveDown(0.5);
doc.font('Helvetica').fontSize(11).fillColor('#334155').text('Student: michaelfirstac');
doc.text('Project: Week 10 Next.js Docker Demo');
doc.text('Date: May 25, 2026');

addSection('1. Objective', [
  'Verify a local Next.js app, package it into a Docker image, run it with Docker Compose, validate it with a smoke test, and prepare deployment evidence using the tagged Docker image.'
]);

addSection('2. Local Application Check', [
  'The app was verified locally before containerization.',
  ['npm install', 'npm run dev'],
  'Result: the app ran successfully and was accessible in the browser at http://localhost:3001 for the local Compose demo.'
]);

addSection('3. Docker Image Build', [
  'Multi-stage Docker build used for the app.',
  'File: Dockerfile',
  ['docker build -t nextjs-week10-app:local .'],
  'Result: the image built successfully as nextjs-week10-app:local.'
]);

addSection('4. Docker Compose Stack', [
  'The app was started with Docker Compose.',
  'File: docker-compose.yml',
  ['docker compose up -d'],
  'Result: the container started successfully and was exposed on host port 3001 because port 3000 was already in use.'
]);

addSection('5. Smoke Test', [
  ['curl.exe -I http://localhost:3001', 'docker ps', 'docker compose logs --tail=20'],
  'Result: the smoke test returned HTTP/1.1 200 OK, the container was running, and the logs showed the Next.js production server was ready.'
]);

addSection('6. Browser Proof', [
  'The browser page confirmed the app UI loaded correctly at http://localhost:3001.',
  'The page title was Week 10 Docker Demo and the landing page showed the assignment flow and checklist.'
]);

addSection('7. Docker Hub Tag and Push', [
  'Prepared image tag for Docker Hub:',
  'michaelfirstac/nextjs-week10-app:v1',
  'Commands intended for Docker Hub:',
  ['docker tag nextjs-week10-app:local michaelfirstac/nextjs-week10-app:v1', 'docker login', 'docker push michaelfirstac/nextjs-week10-app:v1'],
  'Status: the tag was prepared for the workflow; the push step requires valid Docker Hub credentials and a successful login session.'
]);

addSection('8. Server Deployment Template', [
  'A server-side Compose template was created for deployment use.',
  'File: docker-compose.server.yml',
  ['docker compose -f docker-compose.server.yml pull', 'docker compose -f docker-compose.server.yml up -d', 'docker ps', 'docker inspect nextjs-week10-deployed --format={{.Config.Image}}'],
  'Expected result: the deployed container should use michaelfirstac/nextjs-week10-app:v1 and expose port 80 to container port 3000.'
]);

addSection('9. Evidence Checklist', [
  'Successful Docker build',
  'Docker Compose up output',
  'docker ps showing the running container',
  'Browser showing the app running',
  'curl -I output showing 200 OK',
  'Docker Hub repository screenshot',
  'Server deployment screenshot',
  'Logs showing no major errors'
]);

addSection('10. Conclusion', [
  'The Week 10 Next.js Docker demo was completed successfully for the local workflow: local app verification, Docker image build, Docker Compose run, smoke test, browser proof, and logs proof.',
  'The Docker Hub push and remote server deployment are represented in the report as the final submission steps.'
]);

doc.end();
