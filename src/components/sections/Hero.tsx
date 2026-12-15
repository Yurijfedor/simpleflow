import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Clock3,
  Mail,
  Sparkles,
  Zap,
} from "lucide-react";

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          {t("hero.label")}
        </div>

        <h1>
          {t("hero.titleStart")}
          <br />
          <span>{t("hero.titleAccent")}</span>
          <br />
          {t("hero.titleEnd")}
        </h1>

        <p className="hero-description">{t("hero.description")}</p>

        <div className="hero-actions">
          <a
            className="button button-primary"
            href="#contact"
            onClick={() => window.dispatchEvent(new Event("simpleflow:start"))}
          >
            {t("hero.primaryButton")}
            <ArrowRight size={18} />
          </a>

          <a className="button button-secondary" href="#services">
            {t("hero.secondaryButton")}
            <ArrowDown size={17} />
          </a>
        </div>

        <div className="hero-note">
          <Zap size={15} />
          <span>Less work. Fewer clicks. More business.</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-glow" />

        <div className="workflow-card">
          <div className="workflow-header">
            <div className="workflow-brand">
              <span className="workflow-icon">
                <Sparkles size={17} />
              </span>
              <div>
                <strong>SimpleFlow AI</strong>
                <span>{t("hero.visualLabel")}</span>
              </div>
            </div>

            <span className="live-indicator" />
          </div>

          <div className="workflow-body">
            <div className="workflow-title">
              <div>
                <span className="workflow-overline">WORKFLOW / 001</span>
                <h3>{t("hero.visualTitle")}</h3>
                <p>{t("hero.visualDescription")}</p>
              </div>
              <span className="workflow-mail-icon">
                <Mail size={21} />
              </span>
            </div>

            <div className="workflow-steps">
              <div className="workflow-step">
                <span className="step-icon">
                  <Mail size={17} />
                </span>
                <div className="step-text">
                  <strong>{t("hero.stepOne")}</strong>
                  <span>website form</span>
                </div>
                <Check className="step-check" size={17} />
              </div>

              <div className="step-connector" />

              <div className="workflow-step">
                <span className="step-icon ai-icon">
                  <Sparkles size={17} />
                </span>
                <div className="step-text">
                  <strong>{t("hero.stepTwo")}</strong>
                  <span>AI processing</span>
                </div>
                <Check className="step-check" size={17} />
              </div>

              <div className="step-connector" />

              <div className="workflow-step">
                <span className="step-icon success-icon">
                  <Zap size={17} />
                </span>
                <div className="step-text">
                  <strong>{t("hero.stepThree")}</strong>
                  <span>business owner</span>
                </div>
                <Check className="step-check" size={17} />
              </div>
            </div>

            <div className="workflow-footer">
              <span className="completed-label">
                <Check size={14} />
                {t("hero.status")}
              </span>
              <span className="processing-time">
                <Clock3 size={13} />
                {t("hero.time")}
              </span>
            </div>
          </div>
        </div>

        <div className="floating-tag">
          <span className="floating-tag-icon">
            <Zap size={16} />
          </span>
          <div>
            <strong>Automation</strong>
            <span>Working for you</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
