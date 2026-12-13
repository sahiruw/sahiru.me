import { CASE_STUDIES } from '../lib/caseStudies';
import { SITE_DESCRIPTION, SITE_URL, SPREADSHEET_SERVICE_PATH } from '../lib/site';

export const dynamic = 'force-static';

export function GET() {
  const body = `# Sahiru Wijesinghe

> ${SITE_DESCRIPTION}

Every project starts with a free workflow audit: a 60-minute call and a short written report with a fixed quote. Pricing depends on the project. Clients own their code and data.

## Services

- [Turn a spreadsheet into a web app](${SITE_URL}${SPREADSHEET_SERVICE_PATH}): when to replace an Excel or Google Sheets system, how the switch works and what affects the price

## Case studies

${CASE_STUDIES.map((s) => `- [${s.name}](${SITE_URL}${s.path}): ${s.description}`).join('\n')}

## More

- [Book a workflow audit](${SITE_URL}/#audit): pick a time or send details
- [All case studies](${SITE_URL}/work)
- [Portfolio](${SITE_URL}/portfolio): experience, education and engineering projects
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
