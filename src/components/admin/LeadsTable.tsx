import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import SignOutButton from "../auth/SignOutButton";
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

type LeadNote = {
  id: string;
  lead_id: string;
  body: string;
  created_at: string;
};

export default function LeadsTable() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [activities, setActivities] = useState<LeadActivity[]>([]);
  const [activitiesLoading, setActivitiesLoading] = useState(false);
  const [activitiesError, setActivitiesError] = useState<string | null>(null);
  const [notes, setNotes] = useState<LeadNote[]>([]);
  const [notesLoading, setNotesLoading] = useState(false);
  const [notesError, setNotesError] = useState<string | null>(null);
  const [newNote, setNewNote] = useState("");
  const [savingNote, setSavingNote] = useState(false);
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

  async function loadNotes(leadId: string) {
    setNotesLoading(true);
    setNotesError(null);
    setNotes([]);

    const { data, error } = await supabase
      .from("lead_notes")
      .select("id, lead_id, body, created_at")
      .eq("lead_id", leadId)
      .order("created_at", { ascending: false });

    if (error) {
      setNotesError(error.message);
    } else {
      setNotes((data ?? []) as LeadNote[]);
    }

    setNotesLoading(false);
  }

  async function saveNote() {
    if (!selectedLead || !newNote.trim() || savingNote) return;

    setSavingNote(true);
    setNotesError(null);

    const { error } = await supabase.from("lead_notes").insert({
      lead_id: selectedLead.id,
      body: newNote.trim(),
    });

    if (error) {
      setNotesError(error.message);
    } else {
      setNewNote("");
      await loadNotes(selectedLead.id);
      await loadActivities(selectedLead.id);
    }

    setSavingNote(false);
  }

  const stats = {
    total: leads.length,
    new: leads.filter((lead) => lead.status === "new").length,
    contacted: leads.filter((lead) => lead.status === "contacted").length,
    converted: leads.filter((lead) => lead.status === "converted").length,
  };

  const filteredLeads = leads
    .filter((lead) => {
      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        lead.name.toLowerCase().includes(query) ||
        lead.email.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" || lead.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);

        case "status":
          return a.status.localeCompare(b.status);

        case "date":
        default:
          return (
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
      }
    });

  const totalPages = Math.ceil(filteredLeads.length / pageSize);
  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1));

  const paginatedLeads = filteredLeads.slice(
    (safeCurrentPage - 1) * pageSize,
    safeCurrentPage * pageSize,
  );

  const handleExportCsv = () => {
    const headers = [
      "Name",
      "Email",
      "Service",
      "Status",
      "Message",
      "Created At",
    ];

    const escapeCsv = (value: string) => `"${value.replace(/"/g, '""')}"`;

    const rows = filteredLeads.map((lead) => [
      lead.name,
      lead.email,
      lead.service,
      lead.status,
      lead.message,
      lead.created_at,
    ]);

    const csv = [
      headers.map(escapeCsv).join(","),
      ...rows.map((row) => row.map(escapeCsv).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `simpleflow-leads-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    link.click();
    URL.revokeObjectURL(url);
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
      <div className="crm-navigation">
        <Link to="/" className="crm-navigation-link">
          ← Zurück zur Startseite
        </Link>

        <Link to="/admin/marketing" className="crm-navigation-link">
          Content-Freigabe →
        </Link>

        <SignOutButton redirectTo="/admin/login" />
      </div>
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

      <h2>Customer inquiries ({filteredLeads.length})</h2>

      <button
        type="button"
        className="crm-export-button"
        onClick={handleExportCsv}
        disabled={filteredLeads.length === 0}
      >
        Export CSV
      </button>

      <div className="crm-search">
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => {
            setSearchQuery(event.target.value);
            setCurrentPage(1);
          }}
          placeholder="Search by name or email..."
          aria-label="Search leads by name or email"
        />
      </div>

      <div className="crm-filter">
        <select
          value={statusFilter}
          onChange={(event) => {
            setStatusFilter(event.target.value);
            setCurrentPage(1);
          }}
          aria-label="Filter leads by status"
        >
          <option value="all">All statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="qualified">Qualified</option>
          <option value="converted">Converted</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="crm-sort">
        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          aria-label="Sort leads"
        >
          <option value="date">Newest first</option>
          <option value="name">Name (A–Z)</option>
          <option value="status">Status</option>
        </select>
      </div>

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
            {filteredLeads.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  style={{ textAlign: "center", padding: "24px" }}
                >
                  No matching leads found.
                </td>
              </tr>
            )}
            {paginatedLeads.map((lead) => (
              <tr key={lead.id} className="crm-table-row">
                <td>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLead(lead);
                      void loadActivities(lead.id);
                      void loadNotes(lead.id);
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
        <div className="crm-pagination">
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
            disabled={safeCurrentPage <= 1}
          >
            Previous
          </button>

          <span>
            Page {safeCurrentPage} of {Math.max(totalPages, 1)}
          </span>

          <button
            type="button"
            onClick={() =>
              setCurrentPage((page) => Math.min(page + 1, totalPages))
            }
            disabled={safeCurrentPage >= totalPages}
          >
            Next
          </button>
        </div>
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
          <h3>Internal notes</h3>

          <textarea
            value={newNote}
            onChange={(event) => setNewNote(event.target.value)}
            placeholder="Write an internal note..."
            rows={3}
            maxLength={5000}
          />

          <button
            type="button"
            onClick={() => void saveNote()}
            disabled={!newNote.trim() || savingNote}
          >
            {savingNote ? "Saving..." : "Add note"}
          </button>

          {notesLoading && <p>Loading notes...</p>}

          {notesError && (
            <p role="alert">Could not load or save notes: {notesError}</p>
          )}

          {!notesLoading && notes.length === 0 && <p>No internal notes yet.</p>}

          {!notesLoading && notes.length > 0 && (
            <ul className="crm-notes-list">
              {notes.map((note) => (
                <li key={note.id}>
                  <p>{note.body}</p>
                  <time dateTime={note.created_at}>
                    {new Date(note.created_at).toLocaleString("de-DE")}
                  </time>
                </li>
              ))}
            </ul>
          )}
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
