import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  de: {
    translation: {
      nav: {
        services: "Leistungen",
        marketing: "Marketing",
        pricing: "Preisrechner",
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

      marketing: {
        hero: {
          label: "DIGITALES MARKETING FÜR LOKALE UNTERNEHMEN",
          titleStart: "Mehr Sichtbarkeit.",
          titleAccent: "Mehr Anfragen. Mehr Kunden.",
          description:
            "Wir verbinden Website, digitales Marketing und intelligente Automatisierung zu einem System, das lokale Unternehmen dabei unterstützt, mehr Kunden zu gewinnen.",
          primaryButton: "Projekt besprechen",
          secondaryButton: "Unsere Leistungen",
          note: "Für kleine und lokale Unternehmen in Deutschland.",
          visualLabel: "DAS SIMPLEFLOW SYSTEM",
          visualTitle: "Vom ersten Kontakt zur Kundenanfrage",
          stepOne: "Sichtbarkeit",
          stepTwo: "Website",
          stepThree: "Anfrage",
          visualFooter: "Web · Marketing · Automation",
        },

        services: {
          label: "UNSERE MARKETING-LEISTUNGEN",
          title: "Alles, was Ihr Unternehmen online voranbringt.",
          description:
            "Wir verbinden verschiedene Marketingkanäle zu einer durchdachten Strategie, die Ihre Sichtbarkeit stärkt und mehr qualifizierte Kundenanfragen ermöglicht.",
          more: "Mehr erfahren",
          items: {
            content: {
              title: "Social Media & Content",
              description:
                "Professionelle Inhalte und regelmäßige Beiträge, die Ihr Unternehmen sichtbar machen und Vertrauen bei potenziellen Kunden aufbauen.",
            },
            google: {
              title: "Google Business Profile",
              description:
                "Optimierung Ihres Unternehmensprofils, damit lokale Kunden Sie leichter finden und direkt Kontakt aufnehmen können.",
            },
            seo: {
              title: "SEO & Online-Sichtbarkeit",
              description:
                "Suchmaschinenoptimierung und relevante Inhalte, damit Ihr Unternehmen bei Google besser gefunden wird.",
            },
            analytics: {
              title: "Kampagnen & Analytics",
              description:
                "Planung, Auswertung und Optimierung digitaler Marketingmaßnahmen auf Basis nachvollziehbarer Kennzahlen.",
            },
            automation: {
              title: "Marketing Automation",
              description:
                "Automatisierte Abläufe für Anfragen, Kommunikation und wiederkehrende Marketingaufgaben.",
            },
          },
        },

        system: {
          label: "DAS SIMPLEFLOW SYSTEM",
          title: "Aus Sichtbarkeit werden Kundenanfragen.",
          description:
            "Die einzelnen Maßnahmen greifen ineinander. So entsteht ein durchgängiger Weg vom ersten Kontakt bis zur konkreten Anfrage.",
          stages: {
            marketing: {
              title: "Marketing",
              description:
                "Wir machen Ihr Unternehmen sichtbar und erreichen potenzielle Kunden über relevante digitale Kanäle.",
            },
            web: {
              title: "Website",
              description:
                "Eine professionelle Website informiert, schafft Vertrauen und macht den nächsten Schritt einfach.",
            },
            automation: {
              title: "Automation",
              description:
                "Anfragen werden strukturiert erfasst und die nächsten Kommunikationsschritte unterstützt.",
            },
          },
          result: {
            title: "Kundenanfrage",
            description:
              "Aus Interesse wird eine konkrete Kontaktaufnahme mit Ihrem Unternehmen.",
          },
        },

        process: {
          label: "UNSER VORGEHEN",
          title: "Ein klarer Prozess. Messbare Entwicklung.",
          description:
            "Wir arbeiten strukturiert und transparent. Jede Maßnahme hat ein klares Ziel und wird regelmäßig überprüft.",
          steps: {
            analysis: {
              title: "Analyse",
              description:
                "Wir lernen Ihr Unternehmen, Ihre Zielgruppe und Ihre aktuelle Online-Präsenz kennen.",
            },
            strategy: {
              title: "Strategie",
              description:
                "Wir entwickeln einen passenden Maßnahmenplan mit klaren Prioritäten und realistischen Zielen.",
            },
            implementation: {
              title: "Umsetzung",
              description:
                "Wir setzen die vereinbarten Maßnahmen um – von Inhalten und Website bis zu Automatisierungen.",
            },
            optimization: {
              title: "Optimierung",
              description:
                "Wir beobachten die Ergebnisse, werten Kennzahlen aus und verbessern die Maßnahmen Schritt für Schritt.",
            },
          },
        },

        benefits: {
          label: "IHR MEHRWERT",
          title: "Mehr als nur Online-Präsenz.",
          description:
            "Wir schaffen eine digitale Grundlage, die Ihren Arbeitsalltag erleichtert und Ihr Unternehmen nachhaltig unterstützt.",
          items: {
            visibility: {
              title: "Mehr Sichtbarkeit",
              description:
                "Ihr Unternehmen wird dort präsent, wo potenzielle Kunden nach Ihren Leistungen suchen.",
            },
            customers: {
              title: "Mehr qualifizierte Anfragen",
              description:
                "Eine klare digitale Präsenz hilft Interessenten, Vertrauen aufzubauen und Kontakt aufzunehmen.",
            },
            time: {
              title: "Weniger manueller Aufwand",
              description:
                "Automatisierte Abläufe reduzieren wiederkehrende Aufgaben und schaffen mehr Zeit für Ihr Kerngeschäft.",
            },
            control: {
              title: "Nachvollziehbare Ergebnisse",
              description:
                "Sie behalten wichtige Kennzahlen im Blick und erkennen, welche Maßnahmen Wirkung zeigen.",
            },
          },
        },
      },

      pricing: {
        label: "INDIVIDUELLE DIGITALE LÖSUNGEN",
        title: "Stelle dein eigenes Paket zusammen.",
        description:
          "Wähle die Leistungen, die dein Unternehmen benötigt. Du erhältst eine transparente Kostenübersicht.",
        directions: {
          web: "Web & Websites",
          marketing: "Digitales Marketing",
          automation: "Automatisierung & KI",
        },
        summary: "Deine Auswahl",
        oneTime: "Einmalige Kosten",
        monthly: "Monatliche Kosten",
        individual: "Individuelles Angebot",
        individualNote:
          "Der Preis wird nach Besprechung deines Projekts ermittelt.",
        continue: "Projekt anfragen",
        selected: "Ausgewählt",
        select: "Auswählen",
        packagesTitle: "Pakete",
        servicesTitle: "Einzelne Leistungen",
        options: {
          simpleflowStart: {
            name: "SimpleFlow Start",
            description: "Professionelle One-Page-Website für den Einstieg.",
          },
          managedSupport: {
            name: "Managed Support",
            description:
              "Technische Betreuung und Unterstützung deiner Website.",
          },
          additionalPage: {
            name: "Zusätzliche Unterseite",
            description:
              "Erweiterung deiner Website um eine weitere Inhaltsseite.",
          },
          multilingual: {
            name: "Mehrsprachige Website",
            description: "Deine Website in mehreren Sprachen.",
          },
          contactForm: {
            name: "Erweitertes Kontaktformular",
            description:
              "Individuelle Formulare mit zusätzlichen Feldern und Funktionen.",
          },
          seoBasic: {
            name: "SEO Basic",
            description:
              "Grundlegende Suchmaschinenoptimierung deiner Website.",
          },
          database: {
            name: "Datenbankintegration",
            description: "Speicherung und Verwaltung deiner Geschäftsdaten.",
          },
          authentication: {
            name: "Benutzerauthentifizierung",
            description: "Sicherer Login und Benutzerkonten.",
          },
          booking: {
            name: "Online-Buchung",
            description: "Online-Terminbuchung für deine Kunden.",
          },
          api: {
            name: "API-Integration",
            description: "Verbindung deiner Website mit externen Diensten.",
          },
          customerDashboard: {
            name: "Kunden-Dashboard",
            description: "Geschützter Bereich für deine Kunden.",
          },
          crm: {
            name: "CRM-System",
            description: "Zentrale Verwaltung deiner Kunden und Anfragen.",
          },
          adminDashboard: {
            name: "Admin-Dashboard",
            description: "Zentrale Verwaltung deiner digitalen Anwendung.",
          },
          customApp: {
            name: "Individuelle Web-App",
            description: "Maßgeschneiderte Webanwendung für dein Unternehmen.",
          },
          contentCreation: {
            name: "Content-Erstellung",
            description:
              "Professionelle Texte und visuelle Inhalte für dein Unternehmen.",
          },
          contentPlan: {
            name: "Content-Plan",
            description:
              "Strukturierter Redaktionsplan für deine Social-Media-Kanäle.",
          },
          socialMedia: {
            name: "Social Media Management",
            description:
              "Planung, Veröffentlichung und Betreuung deiner Social-Media-Inhalte.",
          },
          googleBusiness: {
            name: "Google Business Profile",
            description:
              "Einrichtung und Optimierung deines Google-Unternehmensprofils.",
          },
          localSeo: {
            name: "Local SEO",
            description:
              "Optimierung deiner lokalen Sichtbarkeit in Suchmaschinen.",
          },
          marketingAnalytics: {
            name: "Marketing Analytics",
            description:
              "Analyse deiner Marketingaktivitäten und relevanter Kennzahlen.",
          },
          videoProduction: {
            name: "Video Content Production",
            description:
              "Erstellung und Bearbeitung professioneller Videos für Social Media.",
          },
          aiAssistant: {
            name: "KI-Assistent",
            description:
              "Ein intelligenter Assistent für wiederkehrende Kundenanfragen und Aufgaben.",
          },
          aiContent: {
            name: "KI-Content-Generierung",
            description:
              "Automatische Erstellung von Texten und Inhalten mit KI.",
          },
          workflow: {
            name: "Workflow-Automatisierung",
            description: "Automatisierung wiederkehrender Geschäftsabläufe.",
          },
          leadAutomation: {
            name: "Lead-Automatisierung",
            description:
              "Automatische Erfassung und Verarbeitung von Kundenanfragen.",
          },
          systemIntegrations: {
            name: "Systemintegrationen",
            description:
              "Verbindung verschiedener Anwendungen und digitaler Systeme.",
          },
          managedAutomation: {
            name: "Managed Automation",
            description:
              "Laufende Betreuung, Überwachung und Optimierung deiner Automatisierungen.",
          },
        },
        packages: {
          marketingBasic: {
            name: "Marketing Basic",
            description:
              "Der Einstieg in eine regelmäßige Social-Media-Präsenz.",
          },
          marketingStandard: {
            name: "Marketing Standard",
            description:
              "Mehr Sichtbarkeit mit zusätzlichen Marketingmaßnahmen.",
          },
          marketingPro: {
            name: "Marketing Pro",
            description:
              "Umfassende Marketingbetreuung für kontinuierliches Wachstum.",
          },
          automationBasic: {
            name: "Automation Basic",
            description:
              "Eine einfache Automatisierung für einen Geschäftsprozess.",
          },
          automationStandard: {
            name: "Automation Standard",
            description:
              "Mehrere verbundene Automatisierungen und Integrationen.",
          },
          automationPro: {
            name: "Automation Pro",
            description:
              "Eine umfassende Lösung mit KI, Integrationen und Betreuung.",
          },
        },
        perMonth: "Monat",
        oneTimeLabel: "einmalig",
        selectedServices: "Ausgewählte Leistungen",
        contactIntro: "Meine gewünschte Konfiguration:",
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
            marketing: "Digitales Marketing",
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
        marketingTitle:
          "Digitales Marketing für lokale Unternehmen – SimpleFlow",
        marketingDescription:
          "Mehr Sichtbarkeit, qualifizierte Kundenanfragen und effiziente Prozesse. SimpleFlow verbindet Web, Marketing und Automation für lokale Unternehmen.",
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
        marketing: "Маркетинг",
        pricing: "Калькулятор цін",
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

      marketing: {
        hero: {
          label: "ЦИФРОВИЙ МАРКЕТИНГ ДЛЯ ЛОКАЛЬНОГО БІЗНЕСУ",
          titleStart: "Більше видимості.",
          titleAccent: "Більше заявок. Більше клієнтів.",
          description:
            "Ми об'єднуємо сайт, цифровий маркетинг та інтелектуальну автоматизацію в єдину систему, яка допомагає локальному бізнесу залучати більше клієнтів.",
          primaryButton: "Обговорити проєкт",
          secondaryButton: "Наші послуги",
          note: "Для малого та локального бізнесу в Німеччині.",
          visualLabel: "СИСТЕМА SIMPLEFLOW",
          visualTitle: "Від першого контакту до заявки",
          stepOne: "Видимість",
          stepTwo: "Сайт",
          stepThree: "Заявка",
          visualFooter: "Web · Marketing · Automation",
        },

        services: {
          label: "НАШІ МАРКЕТИНГОВІ ПОСЛУГИ",
          title: "Усе, що допомагає вашому бізнесу розвиватися онлайн.",
          description:
            "Ми об'єднуємо різні маркетингові канали в продуману стратегію, яка підвищує видимість вашого бізнесу та допомагає отримувати більше якісних звернень.",
          more: "Дізнатися більше",
          items: {
            content: {
              title: "Соціальні мережі та контент",
              description:
                "Професійний контент і регулярні публікації, які підвищують видимість бізнесу та формують довіру потенційних клієнтів.",
            },
            google: {
              title: "Google Business Profile",
              description:
                "Оптимізація профілю компанії, щоб місцеві клієнти могли легше знаходити вас і безпосередньо зв'язуватися з вами.",
            },
            seo: {
              title: "SEO та онлайн-видимість",
              description:
                "Пошукова оптимізація та релевантний контент, щоб ваш бізнес краще знаходили в Google.",
            },
            analytics: {
              title: "Кампанії та аналітика",
              description:
                "Планування, оцінювання й оптимізація цифрового маркетингу на основі зрозумілих показників.",
            },
            automation: {
              title: "Маркетингова автоматизація",
              description:
                "Автоматизація обробки звернень, комунікації та регулярних маркетингових завдань.",
            },
          },
        },

        system: {
          label: "СИСТЕМА SIMPLEFLOW",
          title: "Від видимості до звернень клієнтів.",
          description:
            "Усі інструменти працюють разом, створюючи послідовний шлях від першого контакту до конкретного звернення.",
          stages: {
            marketing: {
              title: "Маркетинг",
              description:
                "Ми підвищуємо видимість вашого бізнесу та залучаємо потенційних клієнтів через відповідні цифрові канали.",
            },
            web: {
              title: "Вебсайт",
              description:
                "Професійний сайт інформує, формує довіру та допомагає клієнту зробити наступний крок.",
            },
            automation: {
              title: "Автоматизація",
              description:
                "Звернення системно фіксуються, а подальші кроки комунікації стають простішими.",
            },
          },
          result: {
            title: "Звернення клієнта",
            description:
              "Зацікавленість перетворюється на конкретний контакт із вашою компанією.",
          },
        },

        process: {
          label: "НАШ ПІДХІД",
          title: "Зрозумілий процес. Вимірюваний розвиток.",
          description:
            "Ми працюємо системно та прозоро. Кожен захід має чітку мету й регулярно оцінюється.",
          steps: {
            analysis: {
              title: "Аналіз",
              description:
                "Ми знайомимося з вашим бізнесом, цільовою аудиторією та поточною присутністю в інтернеті.",
            },
            strategy: {
              title: "Стратегія",
              description:
                "Розробляємо відповідний план дій із чіткими пріоритетами та реалістичними цілями.",
            },
            implementation: {
              title: "Реалізація",
              description:
                "Виконуємо узгоджені заходи — від контенту й сайту до автоматизації.",
            },
            optimization: {
              title: "Оптимізація",
              description:
                "Відстежуємо результати, аналізуємо показники та поступово вдосконалюємо заходи.",
            },
          },
        },

        benefits: {
          label: "ВАША ВИГОДА",
          title: "Більше, ніж просто присутність в інтернеті.",
          description:
            "Ми створюємо цифрову основу, яка полегшує щоденну роботу та допомагає вашому бізнесу стабільно розвиватися.",
          items: {
            visibility: {
              title: "Більше видимості",
              description:
                "Ваш бізнес присутній саме там, де потенційні клієнти шукають потрібні їм послуги.",
            },
            customers: {
              title: "Більше якісних звернень",
              description:
                "Чітка цифрова присутність допомагає зацікавленим людям сформувати довіру та зв'язатися з вами.",
            },
            time: {
              title: "Менше ручної роботи",
              description:
                "Автоматизовані процеси скорочують повторювані завдання та звільняють час для основної діяльності.",
            },
            control: {
              title: "Зрозумілі результати",
              description:
                "Ви контролюєте важливі показники та бачите, які заходи дають результат.",
            },
          },
        },
      },

      pricing: {
        label: "ІНДИВІДУАЛЬНІ ЦИФРОВІ РІШЕННЯ",
        title: "Створи власний пакет послуг.",
        description:
          "Обери послуги, які потрібні твоєму бізнесу. Ти отримаєш прозорий огляд вартості.",
        directions: {
          web: "Вебсайти та веброзробка",
          marketing: "Цифровий маркетинг",
          automation: "Автоматизація та AI",
        },
        summary: "Твій вибір",
        oneTime: "Одноразові витрати",
        monthly: "Щомісячні витрати",
        individual: "Індивідуальна пропозиція",
        individualNote:
          "Вартість визначається після обговорення твого проєкту.",
        continue: "Обговорити проєкт",
        selected: "Обрано",
        select: "Обрати",
        packagesTitle: "Пакети",
        servicesTitle: "Окремі послуги",
        options: {
          simpleflowStart: {
            name: "SimpleFlow Start",
            description: "Професійний односторінковий сайт для старту бізнесу.",
          },
          managedSupport: {
            name: "Технічна підтримка",
            description: "Технічний супровід та підтримка твого сайту.",
          },
          additionalPage: {
            name: "Додаткова сторінка",
            description: "Розширення сайту ще однією інформаційною сторінкою.",
          },
          multilingual: {
            name: "Багатомовний сайт",
            description: "Твій сайт кількома мовами.",
          },
          contactForm: {
            name: "Розширена контактна форма",
            description:
              "Індивідуальні форми з додатковими полями та функціями.",
          },
          seoBasic: {
            name: "Базове SEO",
            description: "Базова пошукова оптимізація твого сайту.",
          },
          database: {
            name: "Інтеграція бази даних",
            description: "Зберігання та управління даними твого бізнесу.",
          },
          authentication: {
            name: "Авторизація користувачів",
            description: "Безпечний вхід та облікові записи користувачів.",
          },
          booking: {
            name: "Онлайн-бронювання",
            description: "Онлайн-запис клієнтів на послуги.",
          },
          api: {
            name: "Інтеграція API",
            description: "Підключення сайту до зовнішніх сервісів.",
          },
          customerDashboard: {
            name: "Кабінет клієнта",
            description: "Захищений особистий простір для клієнтів.",
          },
          crm: {
            name: "CRM-система",
            description: "Централізоване управління клієнтами та зверненнями.",
          },
          adminDashboard: {
            name: "Панель адміністратора",
            description: "Централізоване управління цифровим продуктом.",
          },
          customApp: {
            name: "Індивідуальний вебзастосунок",
            description:
              "Вебзастосунок, створений відповідно до потреб бізнесу.",
          },
          contentCreation: {
            name: "Створення контенту",
            description:
              "Професійні тексти та візуальні матеріали для твого бізнесу.",
          },
          contentPlan: {
            name: "Контент-план",
            description: "Структурований план публікацій для соціальних мереж.",
          },
          socialMedia: {
            name: "Ведення соціальних мереж",
            description:
              "Планування, публікація та супровід контенту в соціальних мережах.",
          },
          googleBusiness: {
            name: "Google Business Profile",
            description: "Створення та оптимізація профілю компанії в Google.",
          },
          localSeo: {
            name: "Локальне SEO",
            description: "Покращення видимості бізнесу в локальному пошуку.",
          },
          marketingAnalytics: {
            name: "Маркетингова аналітика",
            description:
              "Аналіз маркетингової діяльності та важливих показників.",
          },
          videoProduction: {
            name: "Створення відеоконтенту",
            description:
              "Створення та монтаж професійних відео для соціальних мереж.",
          },
          aiAssistant: {
            name: "AI-асистент",
            description:
              "Розумний помічник для обробки типових запитів клієнтів і завдань.",
          },
          aiContent: {
            name: "AI-генерація контенту",
            description:
              "Автоматичне створення текстів і матеріалів за допомогою AI.",
          },
          workflow: {
            name: "Автоматизація робочих процесів",
            description: "Автоматизація повторюваних бізнес-процесів.",
          },
          leadAutomation: {
            name: "Автоматизація заявок",
            description:
              "Автоматичне отримання та опрацювання звернень клієнтів.",
          },
          systemIntegrations: {
            name: "Інтеграція систем",
            description:
              "З'єднання різних програм і цифрових систем між собою.",
          },
          managedAutomation: {
            name: "Супровід автоматизації",
            description:
              "Постійна підтримка, контроль та оптимізація автоматизованих процесів.",
          },
        },
        packages: {
          marketingBasic: {
            name: "Marketing Basic",
            description:
              "Початок регулярної присутності бізнесу в соціальних мережах.",
          },
          marketingStandard: {
            name: "Marketing Standard",
            description:
              "Більше видимості завдяки додатковим маркетинговим заходам.",
          },
          marketingPro: {
            name: "Marketing Pro",
            description:
              "Комплексний маркетинговий супровід для стабільного розвитку.",
          },
          automationBasic: {
            name: "Automation Basic",
            description: "Проста автоматизація одного бізнес-процесу.",
          },
          automationStandard: {
            name: "Automation Standard",
            description: "Кілька пов'язаних автоматизацій та інтеграцій.",
          },
          automationPro: {
            name: "Automation Pro",
            description: "Комплексне рішення з AI, інтеграціями та супроводом.",
          },
        },
        perMonth: "місяць",
        oneTimeLabel: "одноразово",
        selectedServices: "Вибрані послуги",
        contactIntro: "Моя бажана конфігурація:",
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
            marketing: "Цифровий маркетинг",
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
        marketingTitle:
          "Цифровий маркетинг для локального бізнесу – SimpleFlow",
        marketingDescription:
          "Більше видимості, якісних звернень і ефективні процеси. SimpleFlow об'єднує сайти, маркетинг та автоматизацію для локального бізнесу.",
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
