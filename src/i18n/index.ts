import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  de: {
    translation: {
      nav: {
        services: "Leistungen",
        process: "So funktioniert es",
        about: "Über uns",
        contact: "Kontakt",
        cta: "Projekt besprechen",
      },
      hero: {
        label: "DIGITAL SOLUTIONS FOR SMALL BUSINESS",
        titleStart: "Weniger Aufwand.",
        titleAccent: "Weniger Klicks.",
        titleEnd: "Mehr Geschäft.",
        description:
          "Wir entwickeln moderne Websites, intelligente Automatisierungen und praktische KI-Lösungen, die Ihren Arbeitsalltag einfacher machen.",
        primaryButton: "Projekt besprechen",
        secondaryButton: "Unsere Leistungen",
        visualLabel: "AUTOMATISIERUNG AKTIV",
        visualTitle: "Neue Kundenanfrage",
        visualDescription: "Anfrage wurde erfolgreich verarbeitet",
        stepOne: "Neue Anfrage",
        stepTwo: "KI verarbeitet Daten",
        stepThree: "E-Mail gesendet",
        status: "Abgeschlossen",
        time: "Verarbeitet in 2 Sekunden",
      },
      services: {
        label: "WAS WIR ANBIETEN",
        title: "Digitale Lösungen, die Arbeit abnehmen.",
        description:
          "Keine unnötige Komplexität. Wir entwickeln praktische Lösungen, die zu Ihrem Unternehmen passen.",
        items: {
          website: {
            title: "Smart Websites",
            description:
              "Moderne, schnelle Websites, die Ihr Unternehmen professionell präsentieren und neue Kunden gewinnen.",
            detail: "Websites & Landingpages",
          },
          automation: {
            title: "Business Automation",
            description:
              "Wiederkehrende Aufgaben automatisieren, manuelle Arbeit reduzieren und Zeit sparen.",
            detail: "Workflows & Integrationen",
          },
          ai: {
            title: "AI Assistants",
            description:
              "Intelligente Assistenten, die Anfragen beantworten, Informationen strukturieren und Ihr Team unterstützen.",
            detail: "KI & intelligente Assistenten",
          },
          booking: {
            title: "Smart Booking",
            description:
              "Online-Terminbuchung, automatische Bestätigungen und Erinnerungen – einfach für Sie und Ihre Kunden.",
            detail: "Termine & Buchungen",
          },
        },
      },
    },
  },
  uk: {
    translation: {
      nav: {
        services: "Послуги",
        process: "Як ми працюємо",
        about: "Про нас",
        contact: "Контакти",
        cta: "Обговорити проєкт",
      },
      hero: {
        label: "DIGITAL SOLUTIONS FOR SMALL BUSINESS",
        titleStart: "Менше роботи.",
        titleAccent: "Менше кліків.",
        titleEnd: "Більше бізнесу.",
        description:
          "Ми створюємо сучасні сайти, розумну автоматизацію та практичні AI-рішення, які спрощують щоденну роботу вашого бізнесу.",
        primaryButton: "Обговорити проєкт",
        secondaryButton: "Наші послуги",
        visualLabel: "АВТОМАТИЗАЦІЯ АКТИВНА",
        visualTitle: "Нова заявка від клієнта",
        visualDescription: "Заявку успішно опрацьовано",
        stepOne: "Нова заявка",
        stepTwo: "AI обробляє дані",
        stepThree: "Лист надіслано",
        status: "Завершено",
        time: "Оброблено за 2 секунди",
      },
      services: {
        label: "НАШІ ПОСЛУГИ",
        title: "Цифрові рішення, які звільняють час.",
        description:
          "Без зайвої складності. Ми створюємо практичні рішення, які відповідають потребам вашого бізнесу.",
        items: {
          website: {
            title: "Smart Websites",
            description:
              "Сучасні швидкі сайти, які професійно представляють ваш бізнес і допомагають залучати клієнтів.",
            detail: "Сайти та Landing Pages",
          },
          automation: {
            title: "Business Automation",
            description:
              "Автоматизуємо повторювані завдання, скорочуємо ручну роботу та допомагаємо економити час.",
            detail: "Процеси та інтеграції",
          },
          ai: {
            title: "AI Assistants",
            description:
              "Розумні помічники, які відповідають на запити, структурують інформацію та підтримують вашу команду.",
            detail: "ШІ та інтелектуальні помічники",
          },
          booking: {
            title: "Smart Booking",
            description:
              "Онлайн-запис, автоматичні підтвердження та нагадування — зручно для вас і ваших клієнтів.",
            detail: "Запис і бронювання",
          },
        },
      },
    },
  },
};

void i18n.use(initReactI18next).init({
  resources,
  lng: "de",
  fallbackLng: "de",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
