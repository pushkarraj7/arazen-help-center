import HelpPage from "../../components/HelpPage";
import { workspaces } from "../../data/workspaces";

export default function Workspaces() {
  return <HelpPage data={workspaces} />;
}