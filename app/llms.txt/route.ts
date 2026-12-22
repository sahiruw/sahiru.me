import { CASE_STUDIES } from '../lib/caseStudies';
import { SERVICES_PATH, SITE_DESCRIPTION, SITE_URL } from '../lib/site';

export const dynamic = 'force-static';

export function GET() {
  const body = `# Sahiru Wijesinghe

> ${SITE_DESCRIPTION}

Every freelance project starts with a free workflow audit: a 30-minute call and a short written report with a fixed quote. Pricing depends on the project. Clients own their code and data.

## Case studies

${CASE_STUDIES.map((s) => `- [${s.name}](${SITE_URL}${s.path}): ${s.description}`).join('\n')}

## More

- [Portfolio](${SITE_URL}/): experience, education and engineering projects
- [Freelance services](${SITE_URL}${SERVICES_PATH}): how freelance projects work, step by step, with common questions
- [Book a workflow audit](${SITE_URL}${SERVICES_PATH}#audit): pick a time or send details
- [All case studies](${SITE_URL}/work)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
