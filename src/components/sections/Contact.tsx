import { useEffect, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

interface ContactProps {
  defaultService?: string;
  defaultMessage?: string;
}

function Contact({ defaultService = "", defaultMessage = "" }: ContactProps) {
  const { t } = useTranslation();

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedService, setSelectedService] = useState(defaultService);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<"rateLimit" | "general" | null>(null);

  useEffect(() => {
    const handleSimpleFlowStart = () => {
      setSelectedService("simpleflow-start");
    };

    window.addEventListener("simpleflow:start", handleSimpleFlowStart);

    return () => {
      window.removeEventListener("simpleflow:start", handleSimpleFlowStart);
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
        throw new Error("Supabase configuration is missing");
      }

      const form = event.currentTarget;
      const formData = new FormData(form);

      const payload = {
        name: String(formData.get("name") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        service: String(formData.get("service") ?? ""),
        message: [
          defaultMessage.trim(),
          String(formData.get("message") ?? "").trim(),
        ]
          .filter(Boolean)
          .join("\n\n"),
        website_url: String(formData.get("website_url") ?? ""),
      };

      const response = await fetch(
        `${SUPABASE_URL.replace(/\/$/, "")}/functions/v1/submit-lead`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_PUBLISHABLE_KEY,
          },
          body: JSON.stringify(payload),
        },
      );

      if (response.status === 429) {
        setError("rateLimit");
        return;
      }

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error("Submission was not successful");
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Contact form submission failed:", err);
      setError("general");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setError(null);
    setSelectedService(defaultService);
    setMessage("");
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-intro">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          {t("contact.label")}
        </div>

        <h2>{t("contact.title")}</h2>

        <p>{t("contact.description")}</p>

        <div className="contact-note">
          <Send size={18} />
          <span>{t("contact.form.note")}</span>
        </div>
      </div>

      <div className="contact-form-card">
        {submitted ? (
          <div className="form-success" role="status">
            <span className="success-icon">
              <CheckCircle2 size={32} />
            </span>

            <h3>{t("contact.form.successTitle")}</h3>

            <p>{t("contact.form.successMessage")}</p>

            <button
              className="button button-secondary"
              type="button"
              onClick={resetForm}
            >
              {t("contact.form.reset")}
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            {error && (
              <div className="form-error" role="alert">
                <h3>
                  {error === "rateLimit"
                    ? t("contact.form.rateLimitTitle")
                    : t("contact.form.errorTitle")}
                </h3>

                <p>
                  {error === "rateLimit"
                    ? t("contact.form.rateLimitMessage")
                    : t("contact.form.errorMessage")}
                </p>
              </div>
            )}

            {/* Honeypot field for basic bot protection */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: "1px",
                height: "1px",
                padding: 0,
                margin: "-1px",
                overflow: "hidden",
                clip: "rect(0, 0, 0, 0)",
                whiteSpace: "nowrap",
                border: 0,
              }}
            >
              <label htmlFor="contact-website-url">Website</label>
              <input
                id="contact-website-url"
                type="text"
                name="website_url"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">{t("contact.form.name")}</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder={t("contact.form.namePlaceholder")}
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={120}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">{t("contact.form.email")}</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder={t("contact.form.emailPlaceholder")}
                  autoComplete="email"
                  required
                  maxLength={254}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-service">
                {t("contact.form.service")}
              </label>

              <select
                id="contact-service"
                name="service"
                value={selectedService}
                onChange={(event) => setSelectedService(event.target.value)}
                required
              >
                <option value="" disabled>
                  {t("contact.form.servicePlaceholder")}
                </option>
                <option value="website">
                  {t("contact.form.services.website")}
                </option>
                <option value="marketing">
                  {t("contact.form.services.marketing")}
                </option>
                <option value="simpleflow-start">
                  {t("contact.form.services.simpleflowStart")}
                </option>
                <option value="automation">
                  {t("contact.form.services.automation")}
                </option>
                <option value="ai">{t("contact.form.services.ai")}</option>
                <option value="booking">
                  {t("contact.form.services.booking")}
                </option>
                <option value="other">
                  {t("contact.form.services.other")}
                </option>
              </select>
            </div>
            {defaultMessage.trim() && (
              <div className="contact-configuration">
                <strong>Meine gewünschte Konfiguration:</strong>
                <pre>{defaultMessage}</pre>
              </div>
            )}
            <div className="form-field">
              <label htmlFor="contact-message">
                {t("contact.form.message")}
              </label>

              <textarea
                id="contact-message"
                name="message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={t("contact.form.messagePlaceholder")}
                rows={5}
                required
                minLength={10}
                maxLength={5000}
              />
            </div>

            <button
              className="button button-primary form-submit"
              type="submit"
              disabled={submitting}
            >
              {submitting
                ? t("contact.form.sending")
                : t("contact.form.submit")}

              <ArrowRight size={18} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Contact;
