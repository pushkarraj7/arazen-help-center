import HelpPage from "../../components/HelpPage";
import { campaigns } from "../../data/campaigns";

export default function Campaigns() {
  return <HelpPage data={campaigns} />;
}