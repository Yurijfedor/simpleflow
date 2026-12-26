import { Link } from "react-router-dom";
import ApprovalDashboard from "../../components/marketing/approval/ApprovalDashboard";

export default function MarketingApprovalPage() {
  return (
    <main>
      <div
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 0" }}
      >
        <Link to="/admin" className="crm-home-link">
          ← Zurück zum CRM
        </Link>
      </div>

      <ApprovalDashboard />
    </main>
  );
}
