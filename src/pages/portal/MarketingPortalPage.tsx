import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import {
  getMarketingPortalData,
  type MarketingPortalData,
} from "../../services/marketingPortal";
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
        loading: true,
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

        setState({
          ...initialState,
          loading: false,
          error:
            error instanceof Error
              ? error.message
              : "An unexpected error occurred.",
        });
      }
    }

    void loadPortal();

    return () => {
      active = false;
    };
  }, [memberships, membershipLoading, membershipError]);

  if (membershipLoading || state.loading) {
    return <main>Loading marketing portal...</main>;
  }

  if (state.error) {
    return (
      <main>
        <h1>Meine Marketing-Projekte</h1>
        <p>Unable to load marketing data: {state.error}</p>
        <SignOutButton redirectTo="/portal/login" />
      </main>
    );
  }

  if (state.projects.length === 0) {
    return (
      <main>
        <h1>Meine Marketing-Projekte</h1>
        <p>No marketing projects assigned.</p>
        <SignOutButton redirectTo="/portal/login" />
      </main>
    );
  }

  return (
    <main className="marketing-portal">
      <header className="marketing-portal__header">
        <h1>Meine Marketing-Projekte</h1>
        <SignOutButton redirectTo="/portal/login" />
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
                                  <strong>
                                    {decisionLabels[approval.decision] ??
                                      approval.decision}
                                  </strong>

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
