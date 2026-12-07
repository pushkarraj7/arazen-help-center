import HelpPage from "../../components/HelpPage";
import { commandCenter } from "../../data/commandCenter";

export default function CommandCenter() {
  return <HelpPage data={commandCenter} />;
}