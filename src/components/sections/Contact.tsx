import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";

function Contact() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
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
          <form
            className="contact-form"
            onSubmit={handleSubmit}
            onChange={() => setSubmitted(false)}
          >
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
                defaultValue=""
                required
              >
                <option value="" disabled>
                  {t("contact.form.servicePlaceholder")}
                </option>
                <option value="website">
                  {t("contact.form.services.website")}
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

            <div className="form-field">
              <label htmlFor="contact-message">
                {t("contact.form.message")}
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder={t("contact.form.messagePlaceholder")}
                rows={5}
                required
                minLength={10}
              />
            </div>

            <button className="button button-primary form-submit" type="submit">
              {t("contact.form.submit")}
              <ArrowRight size={18} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Contact;
