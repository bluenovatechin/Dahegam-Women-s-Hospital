import { LegalPage } from '../components/LegalPage.jsx';
import { privacyPolicy } from '../content/legal.js';

export function PrivacyPolicyPage() {
  return <LegalPage content={privacyPolicy} />;
}
