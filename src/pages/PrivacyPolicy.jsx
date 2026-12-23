import LegalPage from "../components/LegalPage.jsx";
import { privacy } from "../data/legal.js";

export default function PrivacyPolicy() {
  return <LegalPage doc={privacy} />;
}
