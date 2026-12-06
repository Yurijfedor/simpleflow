import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import "./LeadsTable.css";

type Lead = {
  id: string;
  name: string;
  email: string;
  service: string;
  status: "new" | "contacted" | "qualified" | "converted" | "rejected";
  created_at: string;
};

export default function LeadsTable() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const stats = {
    total: leads.length,
    new: leads.filter((lead) => lead.status === "new").length,
    contacted: leads.filter((lead) => lead.status === "contacted").length,
    converted: leads.filter((lead) => lead.status === "converted").length,
  };

  useEffect(() => {
    let active = true;

    async function loadLeads() {
      const { data, error } = await supabase
        .from("leads")
        .select("id, name, email, service, status, created_at")
        .order("created_at", { ascending: false });

      if (!active) return;

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setLeads((data ?? []) as Lead[]);
      setLoading(false);
    }

    void loadLeads();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p>Loading leads...</p>;
  }

  if (error) {
    return <p role="alert">Could not load leads: {error}</p>;
  }

  if (leads.length === 0) {
    return <p>No leads yet.</p>;
  }

  return (
    <div>
      <section className="crm-stats">
        <div className="crm-stat-card">
          <span className="crm-stat-label">Total leads</span>
          <strong className="crm-stat-value">{stats.total}</strong>
        </div>

        <div className="crm-stat-card">
          <span className="crm-stat-label">New</span>
          <strong className="crm-stat-value">{stats.new}</strong>
        </div>

        <div className="crm-stat-card">
          <span className="crm-stat-label">Contacted</span>
          <strong className="crm-stat-value">{stats.contacted}</strong>
        </div>

        <div className="crm-stat-card">
          <span className="crm-stat-label">Converted</span>
          <strong className="crm-stat-value">{stats.converted}</strong>
        </div>
      </section>

      <h2>Customer inquiries ({leads.length})</h2>

      <div className="crm-table-wrapper">
        <table className="crm-table">
          <thead className="crm-table-head">
            <tr className="crm-table-header-row">
              <th>Name</th>
              <th>Email</th>
              <th>Service</th>
              <th>Status</th>
              <th>Change status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="crm-table-row">
                <td>{lead.name}</td>
                <td>{lead.email}</td>
                <td>{lead.service}</td>
                <td>
                  <span className={`crm-status crm-status--${lead.status}`}>
                    {lead.status}
                  </span>
                </td>
                <td>
                  <select
                    value={lead.status}
                    onChange={async (event) => {
                      const newStatus = event.target.value as Lead["status"];

                      const { error: updateError } = await supabase
                        .from("leads")
                        .update({ status: newStatus })
                        .eq("id", lead.id);

                      if (updateError) {
                        console.error(
                          "Could not update lead status:",
                          updateError,
                        );
                        return;
                      }

                      setLeads((currentLeads) =>
                        currentLeads.map((item) =>
                          item.id === lead.id
                            ? { ...item, status: newStatus }
                            : item,
                        ),
                      );
                    }}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="converted">Converted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td>{new Date(lead.created_at).toLocaleString("de-DE")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
