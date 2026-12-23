import { describe, expect, it } from "vitest";
import { calculatePricing } from "./pricingCalculator";

describe("calculatePricing", () => {
    it("calculates the SimpleFlow Start price", () => {
        const result = calculatePricing({
            optionIds: ["simpleflow-start"],
            packageIds: [],
        });

        expect(result.oneTimeTotal).toBe(99);
        expect(result.monthlyTotal).toBe(0);
        expect(result.individualOfferItems).toEqual([]);
    });

    it("calculates monthly Managed Support", () => {
        const result = calculatePricing({
            optionIds: ["managed-support"],
            packageIds: [],
        });

        expect(result.oneTimeTotal).toBe(0);
        expect(result.monthlyTotal).toBe(12.9);
    });

    it("does not charge separately for services included in a package", () => {
        const result = calculatePricing({
            optionIds: ["content-creation", "content-plan"],
            packageIds: ["marketing-basic"],
        });

        expect(result.selectedOptionIds).toEqual([]);
        expect(result.individualOfferItems).toContain("marketing-basic");
        expect(result.individualOfferItems).not.toContain("content-creation");
        expect(result.individualOfferItems).not.toContain("content-plan");
    });

    it("adds dependencies for Customer Dashboard", () => {
        const result = calculatePricing({
            optionIds: ["customer-dashboard"],
            packageIds: [],
        });

        expect(result.individualOfferItems).toEqual(
            expect.arrayContaining([
                "customer-dashboard",
                "database-integration",
                "user-authentication",
            ]),
        );
    });
    it("does not duplicate services included in Automation Pro", () => {
        const result = calculatePricing({
            optionIds: ["ai-assistant", "workflow-automation"],
            packageIds: ["automation-pro"],
        });

        expect(result.selectedOptionIds).toEqual([]);
        expect(result.individualOfferItems).toEqual(["automation-pro"]);
    });
    it("does not duplicate shared dependencies", () => {
        const result = calculatePricing({
            optionIds: ["customer-dashboard", "crm-system"],
            packageIds: [],
        });

        expect(
            result.individualOfferItems.filter(
                (id) => id === "database-integration",
            ),
        ).toHaveLength(1);
    });

    it("keeps separately selected services that are not included in a package", () => {
        const result = calculatePricing({
            optionIds: ["video-content-production"],
            packageIds: ["marketing-basic"],
        });

        expect(result.selectedOptionIds).toContain("video-content-production");
        expect(result.individualOfferItems).toContain("marketing-basic");
        expect(result.individualOfferItems).toContain(
            "video-content-production",
        );
    });

    it("does not duplicate services included in Automation Pro", () => {
        const result = calculatePricing({
            optionIds: ["ai-assistant", "workflow-automation"],
            packageIds: ["automation-pro"],
        });

        expect(result.selectedOptionIds).toEqual([]);
        expect(result.individualOfferItems).toEqual(["automation-pro"]);
    });
});
