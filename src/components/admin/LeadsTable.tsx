import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import "./LeadsTable.css";

type Lead = {
  id: string;
  name: string;
  email: string;
  service: string;
  message: string;
  status: "new" | "contacted" | "qualified" | "converted" | "rejected";
  created_at: string;
};

type LeadActivity = {
  id: string;
  lead_id: string;
  event_type: "status_changed" | "note_added";
  old_status: Lead["status"] | null;
  new_status: Lead["status"] | null;
  description: string | null;
  created_at: string;
};

export default function LeadsTable() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [activities, setActivities] = useState<LeadActivity[]>([]);
  const [activitiesLoading, setActivitiesLoading] = useState(false);
  const [activitiesError, setActivitiesError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadActivities(leadId: string) {
    setActivitiesLoading(true);
    setActivitiesError(null);
    setActivities([]);

    const { data, error } = await supabase
      .from("lead_activities")
      .select(
        "id, lead_id, event_type, old_status, new_status, description, created_at",
      )
      .eq("lead_id", leadId)
      .order("created_at", { ascending: false });

    if (error) {
      setActivitiesError(error.message);
    } else {
      setActivities((data ?? []) as LeadActivity[]);
    }

    setActivitiesLoading(false);
  }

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
        .select("id, name, email, service, message, status, created_at")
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
                <td>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLead(lead);
                      void loadActivities(lead.id);
                    }}
                  >
                    {lead.name}
                  </button>
                </td>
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
      {selectedLead && (
        <section className="crm-lead-details">
          <div>
            <h2>{selectedLead.name}</h2>
            <button type="button" onClick={() => setSelectedLead(null)}>
              Close
            </button>
          </div>

          <p>
            <strong>Email:</strong> {selectedLead.email}
          </p>
          <p>
            <strong>Service:</strong> {selectedLead.service}
          </p>
          <p>
            <strong>Status:</strong> {selectedLead.status}
          </p>

          <h3>Customer message</h3>
          <p>{selectedLead.message}</p>
          <h3>Activity history</h3>

          {activitiesLoading && <p>Loading activity...</p>}

          {activitiesError && (
            <p role="alert">Could not load activity: {activitiesError}</p>
          )}

          {!activitiesLoading &&
            !activitiesError &&
            activities.length === 0 && <p>No activity yet.</p>}

          {!activitiesLoading && activities.length > 0 && (
            <ul className="crm-activity-list">
              {activities.map((activity) => (
                <li key={activity.id}>
                  <strong>
                    {activity.event_type === "status_changed"
                      ? "Status changed"
                      : "Note added"}
                  </strong>

                  {activity.event_type === "status_changed" && (
                    <p>
                      {activity.old_status} → {activity.new_status}
                    </p>
                  )}

                  {activity.description && <p>{activity.description}</p>}

                  <time dateTime={activity.created_at}>
                    {new Date(activity.created_at).toLocaleString("de-DE")}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
