import { PROFILE } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';
import { PROJECTS } from '../data/projects';
import { EDUCATION_TIMELINE, CERTIFICATIONS } from '../data/education';

export function downloadPortfolioResume(): void {
  const skillsHtml = SKILL_CATEGORIES.map(
    (cat) => `
      <div style="margin-bottom: 10px;">
        <strong style="color: #111827;">${cat.title}:</strong>
        <span style="color: #374151;">${cat.items.map((item) => item.name).join(' · ')}</span>
      </div>
    `
  ).join('');

  const projectsHtml = PROJECTS.slice(0, 4)
    .map(
      (proj) => `
      <div style="margin-bottom: 12px;">
        <div style="display:flex; justify-content:space-between; font-weight:600; color:#111827;">
          <span>${proj.title} (${proj.category})</span>
          <span style="font-weight:400; color:#6b7280;">${proj.year}</span>
        </div>
        <div style="font-size: 13px; color: #4b5563; margin: 2px 0 4px;">${proj.technologies.join(' · ')}</div>
        <p style="margin: 0; font-size: 13.5px; color: #374151;">${proj.description}</p>
      </div>
    `
    )
    .join('');

  const eduHtml = EDUCATION_TIMELINE.map(
    (edu) => `
      <div style="margin-bottom: 12px;">
        <div style="display:flex; justify-content:space-between; font-weight:600; color:#111827;">
          <span>${edu.title}</span>
          <span style="font-weight:400; color:#6b7280;">${edu.period}</span>
        </div>
        <div style="font-size: 13px; color: #4b5563; margin-bottom: 4px;">${edu.institution}</div>
        <p style="margin: 0; font-size: 13.5px; color: #374151;">${edu.summary}</p>
      </div>
    `
  ).join('');

  const certHtml = CERTIFICATIONS.map(
    (cert) => `<li>${cert.title} — ${cert.issuer} (${cert.year})</li>`
  ).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROFILE.name} - Resume</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #18181b; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    h1 { margin: 0 0 4px; font-size: 26px; letter-spacing: -0.02em; }
    .meta { color: #52525b; font-size: 14px; margin-bottom: 20px; border-bottom: 2px solid #f59e0b; padding-bottom: 12px; }
    h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.06em; color: #b45309; margin: 22px 0 10px; border-bottom: 1px solid #e4e4e7; padding-bottom: 4px; }
    ul { margin: 6px 0 0 18px; padding: 0; font-size: 13.5px; color: #374151; }
    @media print { body { margin: 20px auto; } }
  </style>
</head>
<body>
  <h1>${PROFILE.name}</h1>
  <div class="meta">${PROFILE.subtitle} · ${PROFILE.email} · ${PROFILE.location}</div>
  <p style="font-size: 14px; color: #374151;">${PROFILE.aboutLead}</p>
  <h2>Technical Skills</h2>
  ${skillsHtml}
  <h2>Selected Projects</h2>
  ${projectsHtml}
  <h2>Education &amp; Training</h2>
  ${eduHtml}
  <h2>Certifications</h2>
  <ul>${certHtml}</ul>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${PROFILE.name.replace(/\s+/g, '_')}_Resume.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
