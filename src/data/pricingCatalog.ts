export type PricingType =
    | "fixed"
    | "from"
    | "individual"
    | "included";

export type BillingType =
    | "one-time"
    | "monthly"
    | "both";

export type ServiceCategory =
    | "website"
    | "web-functionality"
    | "business-applications"
    | "content-marketing"
    | "social-media"
    | "google"
    | "seo"
    | "analytics"
    | "ai-solutions"
    | "workflow-automation"
    | "integrations"
    | "business-processes";

export type ServiceDirection =
    | "web"
    | "marketing"
    | "automation";

export interface PricingOption {
    id: string;
    direction: ServiceDirection;
    category: ServiceCategory;

    nameKey: string;
    descriptionKey: string;

    pricingType: PricingType;
    billingType: BillingType;

    oneTimePrice?: number;
    monthlyPrice?: number;

    requiresIndividualOffer?: boolean;
    dependencies?: string[];

    available: boolean;
}

export interface PricingPackage {
    id: string;
    direction: ServiceDirection;

    nameKey: string;
    descriptionKey: string;

    billingType: BillingType;

    pricingType: PricingType;
    oneTimePrice?: number;
    monthlyPrice?: number;

    includedServices: string[];

    features: {
        key: string;
        value: string;
    }[];

    requiresIndividualOffer?: boolean;
    available: boolean;
}

export const pricingOptions: PricingOption[] = [
    // Web — Website & Design
    {
        id: "simpleflow-start",
        direction: "web",
        category: "website",
        nameKey: "pricing.options.simpleflowStart.name",
        descriptionKey: "pricing.options.simpleflowStart.description",
        pricingType: "fixed",
        billingType: "one-time",
        oneTimePrice: 99,
        available: true,
    },
    {
        id: "managed-support",
        direction: "web",
        category: "website",
        nameKey: "pricing.options.managedSupport.name",
        descriptionKey: "pricing.options.managedSupport.description",
        pricingType: "fixed",
        billingType: "monthly",
        monthlyPrice: 12.9,
        available: true,
    },
    {
        id: "additional-page",
        direction: "web",
        category: "website",
        nameKey: "pricing.options.additionalPage.name",
        descriptionKey: "pricing.options.additionalPage.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "multilingual-website",
        direction: "web",
        category: "website",
        nameKey: "pricing.options.multilingual.name",
        descriptionKey: "pricing.options.multilingual.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "extended-contact-form",
        direction: "web",
        category: "website",
        nameKey: "pricing.options.contactForm.name",
        descriptionKey: "pricing.options.contactForm.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "seo-basic",
        direction: "web",
        category: "website",
        nameKey: "pricing.options.seoBasic.name",
        descriptionKey: "pricing.options.seoBasic.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        available: true,
    },

    // Web — Web Functionality
    {
        id: "database-integration",
        direction: "web",
        category: "web-functionality",
        nameKey: "pricing.options.database.name",
        descriptionKey: "pricing.options.database.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "user-authentication",
        direction: "web",
        category: "web-functionality",
        nameKey: "pricing.options.authentication.name",
        descriptionKey: "pricing.options.authentication.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        dependencies: ["database-integration"],
        available: true,
    },
    {
        id: "online-booking",
        direction: "web",
        category: "web-functionality",
        nameKey: "pricing.options.booking.name",
        descriptionKey: "pricing.options.booking.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "api-integration",
        direction: "web",
        category: "web-functionality",
        nameKey: "pricing.options.api.name",
        descriptionKey: "pricing.options.api.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        available: true,
    },

    // Web — Business Applications
    {
        id: "customer-dashboard",
        direction: "web",
        category: "business-applications",
        nameKey: "pricing.options.customerDashboard.name",
        descriptionKey: "pricing.options.customerDashboard.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        dependencies: ["database-integration", "user-authentication"],
        available: true,
    },
    {
        id: "crm-system",
        direction: "web",
        category: "business-applications",
        nameKey: "pricing.options.crm.name",
        descriptionKey: "pricing.options.crm.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        dependencies: ["database-integration"],
        available: true,
    },
    {
        id: "admin-dashboard",
        direction: "web",
        category: "business-applications",
        nameKey: "pricing.options.adminDashboard.name",
        descriptionKey: "pricing.options.adminDashboard.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        dependencies: ["database-integration"],
        available: true,
    },
    {
        id: "custom-web-app",
        direction: "web",
        category: "business-applications",
        nameKey: "pricing.options.customApp.name",
        descriptionKey: "pricing.options.customApp.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        available: true,
    },
    // Marketing — individual services
    {
        id: "content-creation",
        direction: "marketing",
        category: "content-marketing",
        nameKey: "pricing.options.contentCreation.name",
        descriptionKey: "pricing.options.contentCreation.description",
        pricingType: "individual",
        billingType: "both",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "content-plan",
        direction: "marketing",
        category: "content-marketing",
        nameKey: "pricing.options.contentPlan.name",
        descriptionKey: "pricing.options.contentPlan.description",
        pricingType: "individual",
        billingType: "both",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "social-media-management",
        direction: "marketing",
        category: "social-media",
        nameKey: "pricing.options.socialMedia.name",
        descriptionKey: "pricing.options.socialMedia.description",
        pricingType: "individual",
        billingType: "monthly",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "google-business-profile",
        direction: "marketing",
        category: "google",
        nameKey: "pricing.options.googleBusiness.name",
        descriptionKey: "pricing.options.googleBusiness.description",
        pricingType: "individual",
        billingType: "both",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "local-seo",
        direction: "marketing",
        category: "seo",
        nameKey: "pricing.options.localSeo.name",
        descriptionKey: "pricing.options.localSeo.description",
        pricingType: "individual",
        billingType: "both",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "marketing-analytics",
        direction: "marketing",
        category: "analytics",
        nameKey: "pricing.options.marketingAnalytics.name",
        descriptionKey: "pricing.options.marketingAnalytics.description",
        pricingType: "individual",
        billingType: "monthly",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "video-content-production",
        direction: "marketing",
        category: "content-marketing",
        nameKey: "pricing.options.videoProduction.name",
        descriptionKey: "pricing.options.videoProduction.description",
        pricingType: "individual",
        billingType: "both",
        requiresIndividualOffer: true,
        available: true,
    },
    // Automation — individual services
    {
        id: "ai-assistant",
        direction: "automation",
        category: "ai-solutions",
        nameKey: "pricing.options.aiAssistant.name",
        descriptionKey: "pricing.options.aiAssistant.description",
        pricingType: "individual",
        billingType: "both",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "ai-content-generation",
        direction: "automation",
        category: "ai-solutions",
        nameKey: "pricing.options.aiContent.name",
        descriptionKey: "pricing.options.aiContent.description",
        pricingType: "individual",
        billingType: "both",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "workflow-automation",
        direction: "automation",
        category: "workflow-automation",
        nameKey: "pricing.options.workflow.name",
        descriptionKey: "pricing.options.workflow.description",
        pricingType: "individual",
        billingType: "both",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "lead-automation",
        direction: "automation",
        category: "business-processes",
        nameKey: "pricing.options.leadAutomation.name",
        descriptionKey: "pricing.options.leadAutomation.description",
        pricingType: "individual",
        billingType: "both",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "system-integrations",
        direction: "automation",
        category: "integrations",
        nameKey: "pricing.options.systemIntegrations.name",
        descriptionKey: "pricing.options.systemIntegrations.description",
        pricingType: "individual",
        billingType: "one-time",
        requiresIndividualOffer: true,
        available: true,
    },
    {
        id: "managed-automation",
        direction: "automation",
        category: "workflow-automation",
        nameKey: "pricing.options.managedAutomation.name",
        descriptionKey: "pricing.options.managedAutomation.description",
        pricingType: "individual",
        billingType: "monthly",
        requiresIndividualOffer: true,
        available: true,
    },
];

export const pricingPackages: PricingPackage[] = [
    {
        id: "marketing-basic",
        direction: "marketing",
        nameKey: "pricing.packages.marketingBasic.name",
        descriptionKey: "pricing.packages.marketingBasic.description",
        billingType: "monthly",
        pricingType: "individual",
        requiresIndividualOffer: true,
        includedServices: [
            "content-creation",
            "content-plan",
            "social-media-management",
        ],
        features: [
            { key: "postsPerMonth", value: "4" },
            { key: "platforms", value: "Facebook, Instagram, TikTok" },
            { key: "contentCreation", value: "included" },
            { key: "contentAdaptation", value: "included" },
            { key: "contentCalendar", value: "included" },
            { key: "clientApproval", value: "included" },
            { key: "revisionRounds", value: "1" },
            { key: "googleBusiness", value: "not-included" },
            { key: "analytics", value: "not-included" },
            { key: "messageManagement", value: "not-included" },
            { key: "localSeo", value: "not-included" },
        ],
        available: true,
    },
    {
        id: "marketing-standard",
        direction: "marketing",
        nameKey: "pricing.packages.marketingStandard.name",
        descriptionKey: "pricing.packages.marketingStandard.description",
        billingType: "monthly",
        pricingType: "individual",
        requiresIndividualOffer: true,
        includedServices: [
            "content-creation",
            "content-plan",
            "social-media-management",
            "google-business-profile",
            "local-seo",
            "marketing-analytics",
        ],
        features: [
            { key: "postsPerMonth", value: "8" },
            { key: "platforms", value: "Facebook, Instagram, TikTok" },
            { key: "contentCreation", value: "included" },
            { key: "contentAdaptation", value: "included" },
            { key: "contentCalendar", value: "included" },
            { key: "clientApproval", value: "included" },
            { key: "revisionRounds", value: "2" },
            { key: "googleBusiness", value: "included" },
            { key: "analytics", value: "basic" },
            { key: "messageManagement", value: "limited" },
            { key: "localSeo", value: "basic" },
        ],
        available: true,
    },
    {
        id: "marketing-pro",
        direction: "marketing",
        nameKey: "pricing.packages.marketingPro.name",
        descriptionKey: "pricing.packages.marketingPro.description",
        billingType: "monthly",
        pricingType: "individual",
        requiresIndividualOffer: true,
        includedServices: [
            "content-creation",
            "content-plan",
            "social-media-management",
            "google-business-profile",
            "local-seo",
            "marketing-analytics",
        ],
        features: [
            { key: "postsPerMonth", value: "12" },
            { key: "platforms", value: "Facebook, Instagram, TikTok" },
            { key: "contentCreation", value: "included" },
            { key: "contentAdaptation", value: "included" },
            { key: "contentCalendar", value: "included" },
            { key: "clientApproval", value: "included" },
            { key: "revisionRounds", value: "2" },
            { key: "priorityProcessing", value: "included" },
            { key: "googleBusiness", value: "included" },
            { key: "analytics", value: "advanced" },
            { key: "messageManagement", value: "regular" },
            { key: "localSeo", value: "advanced" },
        ],
        available: true,
    },
    {
        id: "automation-basic",
        direction: "automation",
        nameKey: "pricing.packages.automationBasic.name",
        descriptionKey: "pricing.packages.automationBasic.description",
        billingType: "monthly",
        pricingType: "individual",
        requiresIndividualOffer: true,
        includedServices: [
            "workflow-automation",
        ],
        features: [
            { key: "automationScope", value: "one-process" },
            { key: "integrations", value: "basic" },
            { key: "aiFeatures", value: "optional" },
            { key: "support", value: "individual" },
        ],
        available: true,
    },
    {
        id: "automation-standard",
        direction: "automation",
        nameKey: "pricing.packages.automationStandard.name",
        descriptionKey: "pricing.packages.automationStandard.description",
        billingType: "monthly",
        pricingType: "individual",
        requiresIndividualOffer: true,
        includedServices: [
            "workflow-automation",
            "lead-automation",
            "system-integrations",
        ],
        features: [
            { key: "automationScope", value: "multiple-processes" },
            { key: "integrations", value: "multiple" },
            { key: "aiFeatures", value: "optional" },
            { key: "support", value: "included" },
        ],
        available: true,
    },
    {
        id: "automation-pro",
        direction: "automation",
        nameKey: "pricing.packages.automationPro.name",
        descriptionKey: "pricing.packages.automationPro.description",
        billingType: "monthly",
        pricingType: "individual",
        requiresIndividualOffer: true,
        includedServices: [
            "ai-assistant",
            "ai-content-generation",
            "workflow-automation",
            "lead-automation",
            "system-integrations",
            "managed-automation",
        ],
        features: [
            { key: "automationScope", value: "complex-solution" },
            { key: "integrations", value: "advanced" },
            { key: "aiFeatures", value: "included" },
            { key: "support", value: "priority" },
        ],
        available: true,
    },
];
