import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  de: {
    translation: {
      nav: {
        services: "Leistungen",
        portfolio: "Referenzen",
        process: "So funktioniert es",
        about: "Über uns",
        contact: "Kontakt",
        cta: "Website ab 99 €",
      },
      hero: {
        label: "DIGITAL SOLUTIONS FOR SMALL BUSINESS",
        titleStart: "Weniger Aufwand.",
        titleAccent: "Weniger Klicks.",
        titleEnd: "Mehr Geschäft.",
        description:
          "Wir entwickeln moderne Websites, intelligente Automatisierungen und praktische KI-Lösungen, die Ihren Arbeitsalltag einfacher machen.",
        primaryButton: "Website ab 99 €",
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
      simpleflowStart: {
        label: "DEIN EINSTIEG INS INTERNET",
        title: "Dein Business verdient eine eigene Website.",
        description:
          "Deine professionelle digitale Visitenkarte. Modern, mobiloptimiert und ohne großes Budget.",
        priceLabel: "Deine eigene Website ab",
        featureOne: "Individuelles, modernes Design",
        featureTwo: "Bis zu 4 Leistungen und 6 Fotos",
        featureThree: "Kontakte, WhatsApp und Google Maps",
        featureFour: "Optimiert für Smartphone und Desktop",
        delivery: "Fertig in nur 5 Werktagen",
        button: "Jetzt Website bestellen",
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

      portfolio: {
        label: "UNSERE ARBEIT",
        title: "Digitale Projekte. Echte Lösungen.",
        description:
          "Ein Einblick in ausgewählte Websites und digitale Lösungen, die wir entwickelt haben.",
        items: {
          vintage: {
            title: "Vintage Marketplace",
            category: "E-Commerce",
            description:
              "Ein Online-Marktplatz für ausgewählte Vintage-Produkte.",
          },
          bestia: {
            title: "Bestia",
            category: "Beauty & Wellness",
            description: "Ein moderner Webauftritt für einen Beauty-Salon.",
          },
          wegweiser: {
            title: "Wegweiser",
            category: "Digital Guide",
            description:
              "Ein digitaler Wegweiser für administrative Verfahren.",
          },
          gruenwerk: {
            title: "GrünWerk Gartenpflege",
            category: "Gartenpflege",
            description:
              "Eine professionelle Website für Gartenpflege und Grünanlagen.",
          },
        },
        viewProject: "Projekt ansehen",
      },

      process: {
        label: "UNSER ANSATZ",
        title: "Einfach. Klar. Schritt für Schritt.",
        description:
          "Von der ersten Idee bis zur fertigen Lösung begleiten wir Sie durch einen transparenten und unkomplizierten Prozess.",
        steps: {
          discovery: {
            number: "01",
            title: "Wir verstehen Ihr Geschäft",
            description:
              "Wir sprechen über Ihre täglichen Aufgaben, Herausforderungen und Ziele. Gemeinsam finden wir heraus, wo digitale Lösungen wirklich helfen.",
          },
          solution: {
            number: "02",
            title: "Wir entwickeln die Lösung",
            description:
              "Wir planen und entwickeln eine passende Lösung – ohne unnötige Funktionen und technische Komplexität.",
          },
          launch: {
            number: "03",
            title: "Wir bringen sie zum Einsatz",
            description:
              "Wir testen die Lösung, erklären Ihnen die Bedienung und unterstützen Sie beim Start.",
          },
        },
      },
      about: {
        label: "ÜBER SIMPLEFLOW",
        title:
          "Technologie soll Arbeit erleichtern. Nicht komplizierter machen.",
        description:
          "Wir glauben, dass auch kleine Unternehmen von moderner Technologie profitieren sollten – ohne große Budgets und ohne komplizierte Systeme.",
        principleTitle: "Unser Prinzip",
        principle:
          "Jede Funktion muss einen konkreten Nutzen haben. Jeder Klick weniger ist ein Schritt in Richtung eines einfacheren Arbeitsalltags.",
        points: {
          practical: "Praktische Lösungen statt technischer Spielereien",
          simple: "Einfache Bedienung statt unnötiger Komplexität",
          personal: "Direkte Kommunikation und individuelle Betreuung",
        },
      },

      contact: {
        label: "LASSEN SIE UNS SPRECHEN",
        title: "Was können wir für Ihr Unternehmen tun?",
        description:
          "Erzählen Sie uns kurz von Ihrer Idee oder Herausforderung. Gemeinsam finden wir eine passende Lösung.",
        form: {
          name: "Ihr Name",
          namePlaceholder: "Max Mustermann",
          email: "E-Mail-Adresse",
          emailPlaceholder: "max@unternehmen.de",
          service: "Wofür interessieren Sie sich?",
          servicePlaceholder: "Bitte auswählen",
          services: {
            website: "Smart Website",
            automation: "Business Automation",
            ai: "AI Assistant",
            booking: "Smart Booking",
            other: "Etwas anderes",
            simpleflowStart: "SimpleFlow Start – Website ab 99 €",
          },
          message: "Ihre Nachricht",
          messagePlaceholder:
            "Beschreiben Sie kurz Ihr Projekt oder Ihre Idee ...",
          submit: "Anfrage senden",
          note: "Unverbindlich und ohne Verpflichtung.",
          successTitle: "Vielen Dank für Ihre Anfrage!",
          successMessage:
            "Ihre Nachricht wurde erfolgreich übermittelt. Wir melden uns so bald wie möglich.",
          errorTitle: "Anfrage konnte nicht gesendet werden",
          errorMessage:
            "Bitte versuchen Sie es später erneut oder kontaktieren Sie uns direkt.",
          sending: "Wird gesendet...",
          reset: "Formular erneut ausfüllen",
          required: "Bitte füllen Sie dieses Feld aus.",
          invalidEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
          rateLimitTitle: "Bitte warten Sie einen Moment",
          rateLimitMessage:
            "Sie haben zu viele Anfragen in kurzer Zeit gesendet. Bitte versuchen Sie es in einigen Minuten erneut.",
        },
      },

      footer: {
        tagline: "Weniger Aufwand. Weniger Klicks. Mehr Geschäft.",
        navigation: "Navigation",
        legal: "Rechtliches",
        impressum: "Impressum",
        privacy: "Datenschutzerklärung",
        contact: "Kontakt",
        copyright: "Alle Rechte vorbehalten.",
        location: "Mayen-Koblenz, Deutschland",
      },
      legal: {
        back: "Zurück zur Startseite",
        impressumTitle: "Impressum",
        privacyTitle: "Datenschutzerklärung",
        draftNotice: "Diese Seite befindet sich noch in Vorbereitung.",
        missingInfo:
          "Die rechtlich erforderlichen Angaben werden vor der Veröffentlichung ergänzt und geprüft.",
        privacyIntro:
          "Hier informieren wir darüber, welche personenbezogenen Daten beim Besuch dieser Website verarbeitet werden und welche Rechte Sie haben.",
      },
      seo: {
        title: "SimpleFlow – Digitale Lösungen für kleine Unternehmen",
        description:
          "Moderne Websites, intelligente Automatisierung und praktische KI-Lösungen für kleine Unternehmen. Einfach, klar und effizient.",
        impressumTitle: "Impressum – SimpleFlow",
        impressumDescription:
          "Rechtliche Anbieterinformationen von SimpleFlow.",
        privacyTitle: "Datenschutzerklärung – SimpleFlow",
        privacyDescription: "Informationen zum Datenschutz bei SimpleFlow.",
      },
    },
  },
  uk: {
    translation: {
      nav: {
        services: "Послуги",
        portfolio: "Портфоліо",
        process: "Як ми працюємо",
        about: "Про нас",
        contact: "Контакти",
        cta: "Сайт від 99 €",
      },
      hero: {
        label: "DIGITAL SOLUTIONS FOR SMALL BUSINESS",
        titleStart: "Менше роботи.",
        titleAccent: "Менше кліків.",
        titleEnd: "Більше бізнесу.",
        description:
          "Ми створюємо сучасні сайти, розумну автоматизацію та практичні AI-рішення, які спрощують щоденну роботу вашого бізнесу.",
        primaryButton: "Сайт від 99 €",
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
      simpleflowStart: {
        label: "ТВІЙ СТАРТ В ІНТЕРНЕТІ",
        title: "Твій бізнес заслуговує на власний сайт.",
        description:
          "Твоя професійна цифрова візитка. Сучасна, адаптована для смартфонів і без великого бюджету.",
        priceLabel: "Твій власний сайт від",
        featureOne: "Індивідуальний сучасний дизайн",
        featureTwo: "До 4 послуг і 6 фотографій",
        featureThree: "Контакти, WhatsApp і Google Maps",
        featureFour: "Оптимізація для смартфонів і комп'ютерів",
        delivery: "Готовий лише за 5 робочих днів",
        button: "Замовити сайт",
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

      portfolio: {
        label: "НАШІ РОБОТИ",
        title: "Цифрові проєкти. Реальні рішення.",
        description:
          "Приклади сайтів і цифрових рішень, які ми розробили для різних потреб.",
        items: {
          vintage: {
            title: "Vintage Marketplace",
            category: "Інтернет-магазин",
            description: "Онлайн-майданчик для продажу вінтажних товарів.",
          },
          bestia: {
            title: "Bestia",
            category: "Краса та догляд",
            description: "Сучасний сайт для салону краси.",
          },
          wegweiser: {
            title: "Wegweiser",
            category: "Цифровий помічник",
            description: "Цифровий помічник з адміністративних процедур.",
          },
          gruenwerk: {
            title: "GrünWerk Gartenpflege",
            category: "Догляд за садом",
            description:
              "Професійний сайт компанії з догляду за садами та зеленими зонами.",
          },
        },
        viewProject: "Переглянути проєкт",
      },

      process: {
        label: "НАШ ПІДХІД",
        title: "Просто. Зрозуміло. Крок за кроком.",
        description:
          "Від першої ідеї до готового рішення ми супроводжуємо вас через прозорий і зрозумілий процес.",
        steps: {
          discovery: {
            number: "01",
            title: "Ми розуміємо ваш бізнес",
            description:
              "Обговорюємо щоденні завдання, труднощі та цілі. Разом визначаємо, де цифрові рішення справді можуть допомогти.",
          },
          solution: {
            number: "02",
            title: "Ми створюємо рішення",
            description:
              "Плануємо та розробляємо рішення відповідно до ваших потреб — без зайвих функцій і технічної складності.",
          },
          launch: {
            number: "03",
            title: "Запускаємо в роботу",
            description:
              "Тестуємо рішення, пояснюємо принцип роботи та допомагаємо вам розпочати його використання.",
          },
        },
      },
      about: {
        label: "ПРО SIMPLEFLOW",
        title: "Технології мають спрощувати роботу, а не ускладнювати її.",
        description:
          "Ми віримо, що малий бізнес також повинен мати доступ до сучасних технологій — без великих бюджетів і складних систем.",
        principleTitle: "Наш принцип",
        principle:
          "Кожна функція повинна приносити конкретну користь. Кожен зайвий клік — це можливість зробити щоденну роботу простішою.",
        points: {
          practical: "Практичні рішення замість технологій заради технологій",
          simple: "Простота використання замість зайвої складності",
          personal: "Пряме спілкування та індивідуальний підхід",
        },
      },

      contact: {
        label: "ДАВАЙТЕ ОБГОВОРИМО",
        title: "Чим ми можемо допомогти вашому бізнесу?",
        description:
          "Розкажіть коротко про вашу ідею або проблему. Разом знайдемо відповідне рішення.",
        form: {
          name: "Ваше ім’я",
          namePlaceholder: "Іван Петренко",
          email: "Електронна пошта",
          emailPlaceholder: "ivan@company.com",
          service: "Яка послуга вас цікавить?",
          servicePlaceholder: "Оберіть послугу",
          services: {
            website: "Smart Website",
            automation: "Business Automation",
            ai: "AI Assistant",
            booking: "Smart Booking",
            other: "Інше",
            simpleflowStart: "SimpleFlow Start – сайт від 99 €",
          },
          message: "Ваше повідомлення",
          messagePlaceholder: "Коротко опишіть ваш проєкт або ідею ...",
          submit: "Надіслати заявку",
          note: "Без зобов’язань і жодного тиску.",
          successTitle: "Дякуємо за ваше звернення!",
          successMessage:
            "Ваше повідомлення успішно надіслано. Ми зв'яжемося з вами найближчим часом.",
          errorTitle: "Не вдалося надіслати заявку",
          errorMessage:
            "Спробуйте ще раз пізніше або зв'яжіться з нами іншим способом.",
          sending: "Надсилання...",
          reset: "Заповнити форму ще раз",
          required: "Будь ласка, заповніть це поле.",
          invalidEmail: "Будь ласка, введіть коректну електронну адресу.",
          rateLimitTitle: "Будь ласка, зачекайте",
          rateLimitMessage:
            "Ви надіслали забагато запитів за короткий час. Будь ласка, спробуйте ще раз через кілька хвилин.",
        },
      },

      footer: {
        tagline: "Менше роботи. Менше кліків. Більше бізнесу.",
        navigation: "Навігація",
        legal: "Правова інформація",
        impressum: "Вихідні дані (Impressum)",
        privacy: "Політика конфіденційності",
        contact: "Контакти",
        copyright: "Усі права захищені.",
        location: "Регіон Mayen-Koblenz, Німеччина",
      },
      legal: {
        back: "Повернутися на головну",
        impressumTitle: "Вихідні дані (Impressum)",
        privacyTitle: "Політика конфіденційності",
        draftNotice: "Ця сторінка ще готується.",
        missingInfo:
          "Необхідні юридичні відомості будуть додані та перевірені перед публікацією.",
        privacyIntro:
          "Тут ми пояснимо, які персональні дані обробляються під час відвідування сайту та які права має користувач.",
      },
      seo: {
        title: "SimpleFlow – Цифрові рішення для малого бізнесу",
        description:
          "Сучасні сайти, розумна автоматизація та практичні AI-рішення для малого бізнесу. Просто, зрозуміло та ефективно.",
        impressumTitle: "Вихідні дані – SimpleFlow",
        impressumDescription: "Юридична інформація про SimpleFlow.",
        privacyTitle: "Політика конфіденційності – SimpleFlow",
        privacyDescription:
          "Інформація про обробку персональних даних на SimpleFlow.",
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
