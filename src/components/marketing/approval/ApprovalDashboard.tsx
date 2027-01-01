import { useEffect, useState } from "react";
import type { ApprovalPost, ApprovalStatus } from "./approval.types";
import {
  getMarketingClients,
  getMarketingContent,
  getMarketingApprovals,
  recordMarketingApproval,
  type MarketingClient,
} from "../../../services/marketingApproval";
import { dispatchMarketingNotification } from "../../../services/marketingNotifications";
import "./ApprovalDashboard.css";

const statusLabels: Record<ApprovalStatus, string> = {
  pending: "Ausstehend",
  approved: "Freigegeben",
  changes_requested: "Änderungen gewünscht",
};

export default function ApprovalDashboard() {
  const [clients, setClients] = useState<MarketingClient[]>([]);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [clientsLoading, setClientsLoading] = useState(true);

  const [posts, setPosts] = useState<ApprovalPost[]>([]);
  const [postsLoading, setPostsLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const [savingIds, setSavingIds] = useState<string[]>([]);

  const selectedClient = clients.find(
    (client) => client.id === selectedClientId,
  );

  // Load all clients available to the administrator.
  useEffect(() => {
    let active = true;

    async function loadClients() {
      try {
        setClientsLoading(true);
        setLoadError("");

        const data = await getMarketingClients();

        if (!active) return;

        setClients(data);

        if (data.length > 0) {
          const defaultClient =
            data.find((client) => client.name === "GrünWerk Gartenpflege") ??
            data[0];

          setSelectedClientId(defaultClient.id);
        }
      } catch (error) {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Fehler beim Laden der Kunden.",
          );
        }
      } finally {
        if (active) setClientsLoading(false);
      }
    }

    void loadClients();

    return () => {
      active = false;
    };
  }, []);

  // Reload posts and approval history whenever the selected client changes.
  useEffect(() => {
    if (!selectedClientId) {
      return;
    }

    let active = true;

    async function loadPosts() {
      try {
        setPostsLoading(true);
        setLoadError("");
        setFeedback({});

        const data = await getMarketingContent(selectedClientId);
        const approvals = await getMarketingApprovals(
          data.map((item) => item.id),
        );

        const latestApprovals = new Map<
          string,
          Awaited<ReturnType<typeof getMarketingApprovals>>[number]
        >();

        for (const approval of approvals) {
          if (!latestApprovals.has(approval.content_id)) {
            latestApprovals.set(approval.content_id, approval);
          }
        }

        if (!active) return;

        const mappedPosts: ApprovalPost[] = data.map((item) => ({
          id: item.id,
          date: (item.scheduled_at ?? item.created_at).slice(0, 10),
          title: item.title,
          text: item.content_text,
          image: item.image_url ?? "",
          platforms: item.platforms.filter(
            (platform): platform is "facebook" | "instagram" =>
              platform === "facebook" || platform === "instagram",
          ),
          status:
            item.status === "approved"
              ? "approved"
              : item.status === "changes_requested"
                ? "changes_requested"
                : "pending",
          feedback: latestApprovals.get(item.id)?.comment ?? undefined,
          approvalHistory: approvals.filter(
            (approval) => approval.content_id === item.id,
          ),
        }));

        setPosts(mappedPosts);
      } catch (error) {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Fehler beim Laden der Beiträge.",
          );
        }
      } finally {
        if (active) setPostsLoading(false);
      }
    }

    void loadPosts();

    return () => {
      active = false;
    };
  }, [selectedClientId]);

  const updateStatus = async (id: string, status: ApprovalStatus) => {
    if (status !== "approved" && status !== "changes_requested") return;

    if (savingIds.includes(id)) return;

    setSavingIds((current) => [...current, id]);

    const comment =
      status === "changes_requested"
        ? feedback[id]?.trim() || "Bitte überarbeiten."
        : undefined;

    try {
      const eventId = await recordMarketingApproval(id, status, comment);

      await dispatchMarketingNotification(eventId);

      const updatedApprovals = await getMarketingApprovals([id]);

      setPosts((currentPosts) =>
        currentPosts.map((post) =>
          post.id === id
            ? {
                ...post,
                status,
                feedback: comment,
                approvalHistory: updatedApprovals,
              }
            : post,
        ),
      );
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : "Fehler beim Speichern der Freigabe.",
      );
    } finally {
      setSavingIds((current) => current.filter((savingId) => savingId !== id));
    }
  };

  const pendingCount = posts.filter((post) => post.status === "pending").length;
  const approvedCount = posts.filter(
    (post) => post.status === "approved",
  ).length;
  const changesCount = posts.filter(
    (post) => post.status === "changes_requested",
  ).length;

  return (
    <section className="approval-dashboard">
      {(clientsLoading || postsLoading) && (
        <p className="approval-message">Beiträge werden geladen...</p>
      )}

      {loadError && <p className="approval-error">{loadError}</p>}

      <header className="approval-header">
        <span className="approval-demo-label">
          {selectedClient ? `KUNDE · ${selectedClient.name}` : "MARKETING CRM"}
        </span>

        <h1>Content-Freigabe</h1>

        <p>
          Prüfen Sie Ihre vorbereiteten Beiträge und geben Sie diese zur
          Veröffentlichung frei.
        </p>
      </header>

      {!clientsLoading && clients.length > 0 && (
        <div className="approval-client-selector">
          <label htmlFor="approval-client-select">Kunde auswählen</label>

          <select
            id="approval-client-select"
            value={selectedClientId}
            onChange={(event) => setSelectedClientId(event.target.value)}
          >
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {!clientsLoading && clients.length === 0 && !loadError && (
        <p className="approval-message">
          Es sind noch keine Marketing-Kunden vorhanden.
        </p>
      )}

      {selectedClient && (
        <>
          <div className="approval-stats">
            <article className="approval-stat-card">
              <span>Ausstehend</span>
              <strong>{pendingCount}</strong>
            </article>

            <article className="approval-stat-card">
              <span>Freigegeben</span>
              <strong>{approvedCount}</strong>
            </article>

            <article className="approval-stat-card">
              <span>Änderungen gewünscht</span>
              <strong>{changesCount}</strong>
            </article>
          </div>

          {!postsLoading && posts.length === 0 && !loadError && (
            <p className="approval-message">
              Für diesen Kunden sind noch keine Beiträge vorhanden.
            </p>
          )}

          {!postsLoading && (
            <div className="approval-posts">
              {posts.map((post) => (
                <article className="approval-post" key={post.id}>
                  {post.image && (
                    <img
                      className="approval-post-image"
                      src={post.image}
                      alt={post.title}
                    />
                  )}

                  <div className="approval-post-content">
                    <p className="approval-post-date">
                      {new Date(`${post.date}T12:00:00`).toLocaleDateString(
                        "de-DE",
                        {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        },
                      )}
                    </p>

                    <h2>{post.title}</h2>

                    <p className="approval-post-text">{post.text}</p>

                    <p className="approval-platforms">
                      Kanäle:{" "}
                      {post.platforms
                        .map((platform) =>
                          platform === "facebook" ? "Facebook" : "Instagram",
                        )
                        .join(", ")}
                    </p>

                    <span
                      className={`approval-status approval-status--${post.status}`}
                    >
                      {statusLabels[post.status]}
                    </span>

                    {post.feedback && (
                      <div className="approval-post-feedback">
                        Kommentar: {post.feedback}
                      </div>
                    )}

                    <details className="approval-history">
                      <summary>
                        Freigabeverlauf ({post.approvalHistory.length})
                      </summary>

                      {post.approvalHistory.length === 0 ? (
                        <p>Noch keine Entscheidungen.</p>
                      ) : (
                        <ol>
                          {post.approvalHistory.map((approval, index) => (
                            <li
                              key={`${post.id}-${approval.created_at}-${index}`}
                            >
                              <div className="approval-history-heading">
                                <strong>
                                  {approval.decision === "approved"
                                    ? "Freigegeben"
                                    : "Änderungen gewünscht"}
                                </strong>

                                <span>
                                  {approval.actor_type === "client"
                                    ? "Kunde"
                                    : "Administrator"}
                                </span>
                              </div>

                              <time>
                                {new Intl.DateTimeFormat("de-DE", {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                                }).format(new Date(approval.created_at))}
                              </time>

                              {approval.comment && <p>{approval.comment}</p>}
                            </li>
                          ))}
                        </ol>
                      )}
                    </details>

                    <textarea
                      className="approval-feedback"
                      value={feedback[post.id] ?? ""}
                      onChange={(event) =>
                        setFeedback((current) => ({
                          ...current,
                          [post.id]: event.target.value,
                        }))
                      }
                      placeholder="Ihr Kommentar oder Änderungswunsch..."
                      rows={3}
                    />

                    <div className="approval-actions">
                      <button
                        className="approval-button--approve"
                        type="button"
                        onClick={() => updateStatus(post.id, "approved")}
                        disabled={savingIds.includes(post.id)}
                      >
                        Freigeben
                      </button>

                      <button
                        className="approval-button--changes"
                        type="button"
                        onClick={() =>
                          updateStatus(post.id, "changes_requested")
                        }
                        disabled={savingIds.includes(post.id)}
                      >
                        Änderungen anfordern
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
