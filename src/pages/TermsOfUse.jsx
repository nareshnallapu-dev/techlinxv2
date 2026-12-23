import LegalPage from "../components/LegalPage.jsx";
import { terms } from "../data/legal.js";

export default function TermsOfUse() {
  return <LegalPage doc={terms} />;
}
