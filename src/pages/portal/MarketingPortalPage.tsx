import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import {
  getMarketingPortalData,
  type MarketingPortalData,
} from "../../services/marketingPortal";
import {
  submitClientApproval,
  type ClientApprovalDecision,
} from "../../services/marketingClientApproval";
import { dispatchMarketingNotification } from "../../services/marketingNotifications";
import { useMarketingClient } from "../../contexts/useMarketingClient";
import SignOutButton from "../../components/auth/SignOutButton";
import "./MarketingPortal.css";

type MarketingProject = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
};

type PortalState = {
  projects: MarketingProject[];
  marketingData: MarketingPortalData;
  loading: boolean;
  error: string | null;
};

type PostFeedback = {
  type: "success" | "error";
  message: string;
};

const emptyMarketingData: MarketingPortalData = {
  posts: [],
  approvalsByContentId: {},
};

const initialState: PortalState = {
  projects: [],
  marketingData: emptyMarketingData,
  loading: true,
  error: null,
};

const statusLabels: Record<string, string> = {
  draft: "Entwurf",
  pending_approval: "Ausstehend",
  approved: "Freigegeben",
  changes_requested: "Änderungen gewünscht",
  scheduled: "Geplant",
  published: "Veröffentlicht",
  failed: "Fehlgeschlagen",
};

const decisionLabels: Record<string, string> = {
  approved: "Freigegeben",
  changes_requested: "Änderungen gewünscht",
};

function formatDate(value: string | null) {
  if (!value) return "Kein Termin geplant";

  return new Intl.DateTimeFormat("de-DE", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function MarketingPortalPage() {
  const {
    memberships,
    loading: membershipLoading,
    error: membershipError,
  } = useMarketingClient();

  const [state, setState] = useState<PortalState>(initialState);
  const [refreshKey, setRefreshKey] = useState(0);
  const [comments, setComments] = useState<Record<string, string>>({});
  const [submittingPostId, setSubmittingPostId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, PostFeedback>>({});

  useEffect(() => {
    let active = true;

    async function loadPortal() {
      if (membershipLoading) return;

      if (membershipError) {
        setState({
          ...initialState,
          loading: false,
          error: membershipError,
        });
        return;
      }

      if (memberships.length === 0) {
        setState({
          ...initialState,
          loading: false,
        });
        return;
      }

      setState((previous) => ({
        ...previous,
        loading: previous.projects.length === 0,
        error: null,
      }));

      try {
        const clientIds = [
          ...new Set(memberships.map((item) => item.client_id)),
        ];

        const [{ data: projectData, error: projectError }, marketingData] =
          await Promise.all([
            supabase
              .from("marketing_clients")
              .select("id, name, slug, description")
              .in("id", clientIds),
            getMarketingPortalData(clientIds),
          ]);

        if (projectError) {
          throw new Error(`Failed to load projects: ${projectError.message}`);
        }

        if (!active) return;

        setState({
          projects: (projectData ?? []) as MarketingProject[],
          marketingData,
          loading: false,
          error: null,
        });
      } catch (error) {
        if (!active) return;

        setState((previous) => ({
          ...previous,
          loading: false,
          error:
            error instanceof Error
              ? error.message
              : "An unexpected error occurred.",
        }));
      }
    }

    void loadPortal();

    return () => {
      active = false;
    };
  }, [memberships, membershipLoading, membershipError, refreshKey]);

  async function handleApproval(
    contentId: string,
    decision: ClientApprovalDecision,
  ) {
    if (submittingPostId) return;

    setSubmittingPostId(contentId);
    setFeedback((previous) => {
      const next = { ...previous };
      delete next[contentId];
      return next;
    });

    try {
      const eventId = await submitClientApproval({
        contentId,
        decision,
        comment: comments[contentId] ?? "",
      });

      await dispatchMarketingNotification(eventId);

      setFeedback((previous) => ({
        ...previous,
        [contentId]: {
          type: "success",
          message:
            decision === "approved"
              ? "Vielen Dank! Der Beitrag wurde freigegeben."
              : "Dein Änderungswunsch wurde übermittelt.",
        },
      }));

      setComments((previous) => ({
        ...previous,
        [contentId]: "",
      }));

      setRefreshKey((previous) => previous + 1);
    } catch (error) {
      setFeedback((previous) => ({
        ...previous,
        [contentId]: {
          type: "error",
          message:
            error instanceof Error
              ? error.message
              : "Die Entscheidung konnte nicht gespeichert werden.",
        },
      }));
    } finally {
      setSubmittingPostId(null);
    }
  }

  if (membershipLoading || state.loading) {
    return (
      <main className="marketing-portal__message">
        Loading marketing portal...
      </main>
    );
  }

  if (state.error) {
    return (
      <main className="marketing-portal marketing-portal__message">
        <h1>Meine Marketing-Projekte</h1>
        <p>Unable to load marketing data: {state.error}</p>
        <SignOutButton redirectTo="/portal/login" />
      </main>
    );
  }

  if (state.projects.length === 0) {
    return (
      <main className="marketing-portal marketing-portal__message">
        <h1>Meine Marketing-Projekte</h1>
        <p>No marketing projects assigned.</p>
        <SignOutButton redirectTo="/portal/login" />
      </main>
    );
  }

  return (
    <main className="marketing-portal">
      <nav className="marketing-portal__navigation">
        <Link to="/" className="marketing-portal__brand">
          Simple<span>Flow</span>.
        </Link>

        <div className="marketing-portal__navigation-right">
          <span className="marketing-portal__label">Kundenportal</span>

          <Link to="/" className="marketing-portal__home-link">
            Zur Startseite
          </Link>

          <SignOutButton redirectTo="/portal/login" />
        </div>
      </nav>

      <header className="marketing-portal__header">
        <h1>Meine Marketing-Projekte</h1>
      </header>

      {state.projects.map((project) => {
        const projectPosts = state.marketingData.posts.filter(
          (post) => post.client_id === project.id,
        );

        return (
          <article className="marketing-portal__project" key={project.id}>
            <div className="marketing-portal__project-header">
              <h2>{project.name}</h2>
              {project.description && <p>{project.description}</p>}
            </div>

            <h3 className="marketing-portal__section-title">
              Marketing-Inhalte
            </h3>

            {projectPosts.length === 0 ? (
              <p className="marketing-portal__empty">
                Noch keine Marketing-Inhalte vorhanden.
              </p>
            ) : (
              <div className="marketing-portal__posts">
                {projectPosts.map((post) => {
                  const approvals =
                    state.marketingData.approvalsByContentId[post.id] ?? [];

                  const canDecide = [
                    "pending_approval",
                    "changes_requested",
                  ].includes(post.status);

                  const canRequestAfterApproval = post.status === "approved";

                  const isSubmitting = submittingPostId === post.id;

                  const postFeedback = feedback[post.id];

                  return (
                    <article className="marketing-portal__post" key={post.id}>
                      {post.image_url && (
                        <img
                          className="marketing-portal__post-image"
                          src={post.image_url}
                          alt={post.title}
                          loading="lazy"
                        />
                      )}

                      <div className="marketing-portal__post-content">
                        <h3>{post.title}</h3>

                        <span
                          className={`marketing-portal__status marketing-portal__status--${post.status}`}
                        >
                          {statusLabels[post.status] ?? post.status}
                        </span>

                        <p className="marketing-portal__post-date">
                          <strong>Geplant:</strong>{" "}
                          {formatDate(post.scheduled_at)}
                        </p>

                        <p className="marketing-portal__post-text">
                          {post.content_text}
                        </p>

                        <p className="marketing-portal__platforms">
                          <strong>Plattformen:</strong>{" "}
                          {post.platforms.join(", ") || "—"}
                        </p>

                        {(canDecide || canRequestAfterApproval) && (
                          <div className="marketing-portal__approval">
                            <h4>
                              {canRequestAfterApproval
                                ? "Änderung nach Freigabe"
                                : "Deine Entscheidung"}
                            </h4>

                            <label
                              className="marketing-portal__comment-label"
                              htmlFor={`comment-${post.id}`}
                            >
                              Kommentar (optional)
                            </label>

                            <textarea
                              id={`comment-${post.id}`}
                              className="marketing-portal__comment"
                              value={comments[post.id] ?? ""}
                              onChange={(event) =>
                                setComments((previous) => ({
                                  ...previous,
                                  [post.id]: event.target.value,
                                }))
                              }
                              maxLength={5000}
                              rows={4}
                              placeholder="Dein Feedback zum Beitrag..."
                              disabled={isSubmitting}
                            />

                            <div className="marketing-portal__actions">
                              {canRequestAfterApproval ? (
                                <button
                                  type="button"
                                  className="marketing-portal__button marketing-portal__button--changes"
                                  onClick={() =>
                                    void handleApproval(
                                      post.id,
                                      "changes_requested",
                                    )
                                  }
                                  disabled={isSubmitting}
                                >
                                  {isSubmitting
                                    ? "Wird gespeichert..."
                                    : "Änderung nach Freigabe anfragen"}
                                </button>
                              ) : (
                                <>
                                  <button
                                    type="button"
                                    className="marketing-portal__button marketing-portal__button--approve"
                                    onClick={() =>
                                      void handleApproval(post.id, "approved")
                                    }
                                    disabled={isSubmitting}
                                  >
                                    {isSubmitting
                                      ? "Wird gespeichert..."
                                      : "Freigeben"}
                                  </button>

                                  <button
                                    type="button"
                                    className="marketing-portal__button marketing-portal__button--changes"
                                    onClick={() =>
                                      void handleApproval(
                                        post.id,
                                        "changes_requested",
                                      )
                                    }
                                    disabled={isSubmitting}
                                  >
                                    Änderungen wünschen
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        )}

                        {postFeedback && (
                          <p
                            className={`marketing-portal__feedback marketing-portal__feedback--${postFeedback.type}`}
                            role="status"
                          >
                            {postFeedback.message}
                          </p>
                        )}

                        <details className="marketing-portal__history">
                          <summary>
                            Freigabeverlauf ({approvals.length})
                          </summary>

                          {approvals.length === 0 ? (
                            <p>Noch keine Entscheidungen.</p>
                          ) : (
                            <ol>
                              {approvals.map((approval, index) => (
                                <li
                                  key={`${approval.content_id}-${approval.created_at}-${index}`}
                                >
                                  <div className="marketing-portal__history-heading">
                                    <strong>
                                      {decisionLabels[approval.decision] ??
                                        approval.decision}
                                    </strong>

                                    <span>
                                      {approval.actor_type === "client"
                                        ? "Kunde"
                                        : "Administrator"}
                                    </span>
                                  </div>

                                  <time>{formatDate(approval.created_at)}</time>

                                  {approval.comment && (
                                    <p>{approval.comment}</p>
                                  )}
                                </li>
                              ))}
                            </ol>
                          )}
                        </details>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </article>
        );
      })}
    </main>
  );
}
