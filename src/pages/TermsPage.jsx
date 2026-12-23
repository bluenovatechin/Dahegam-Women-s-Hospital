import { LegalPage } from '../components/LegalPage.jsx';
import { terms } from '../content/legal.js';

export function TermsPage() {
  return <LegalPage content={terms} />;
}
