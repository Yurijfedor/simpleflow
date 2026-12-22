import { pricingOptions, pricingPackages } from "../data/pricingCatalog";

export interface PricingSelection {
    optionIds: string[];
    packageIds: string[];
}

export interface PricingCalculation {
    oneTimeTotal: number;
    monthlyTotal: number;
    individualOfferItems: string[];
    selectedOptionIds: string[];
    selectedPackageIds: string[];
}

function collectOptionIdsWithDependencies(
    optionIds: string[],
): string[] {
    const result = new Set<string>();

    function addOption(id: string) {
        if (result.has(id)) return;

        const option = pricingOptions.find((item) => item.id === id);
        if (!option) return;

        result.add(id);

        option.dependencies?.forEach(addOption);
    }

    optionIds.forEach(addOption);

    return [...result];
}

export function calculatePricing(
    selection: PricingSelection,
): PricingCalculation {
    const selectedPackages = pricingPackages.filter((item) =>
        selection.packageIds.includes(item.id)
    );

    const includedServiceIds = new Set(
        selectedPackages.flatMap((item) => item.includedServices),
    );

    const optionIdsWithDependencies = collectOptionIdsWithDependencies(
        selection.optionIds,
    );

    const selectedOptions = pricingOptions.filter(
        (item) =>
            optionIdsWithDependencies.includes(item.id) &&
            !includedServiceIds.has(item.id),
    );

    let oneTimeTotal = 0;
    let monthlyTotal = 0;

    const individualOfferItems: string[] = [];

    for (const option of selectedOptions) {
        if (
            option.pricingType === "individual" ||
            option.requiresIndividualOffer
        ) {
            individualOfferItems.push(option.id);
            continue;
        }

        if (
            option.billingType === "one-time" || option.billingType === "both"
        ) {
            oneTimeTotal += option.oneTimePrice ?? 0;
        }

        if (option.billingType === "monthly" || option.billingType === "both") {
            monthlyTotal += option.monthlyPrice ?? 0;
        }
    }

    for (const selectedPackage of selectedPackages) {
        if (
            selectedPackage.pricingType === "individual" ||
            selectedPackage.requiresIndividualOffer
        ) {
            individualOfferItems.push(selectedPackage.id);
            continue;
        }

        if (
            selectedPackage.billingType === "one-time" ||
            selectedPackage.billingType === "both"
        ) {
            oneTimeTotal += selectedPackage.oneTimePrice ?? 0;
        }

        if (
            selectedPackage.billingType === "monthly" ||
            selectedPackage.billingType === "both"
        ) {
            monthlyTotal += selectedPackage.monthlyPrice ?? 0;
        }
    }

    return {
        oneTimeTotal,
        monthlyTotal,
        individualOfferItems,
        selectedOptionIds: selectedOptions.map((item) => item.id),
        selectedPackageIds: selectedPackages.map((item) => item.id),
    };
}
