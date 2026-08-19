export function buildVariantsFromInput(variantsJson) {
  let variants;
  try {
    variants = JSON.parse(variantsJson);
  } catch {
    throw new Error("Variants must be valid JSON.");
  }

  if (!Array.isArray(variants) || variants.length === 0) {
    throw new Error("Variants must be a non-empty JSON array.");
  }

  return variants.map((variant) => {
    if (!variant?.label || !variant?.destination_url || typeof variant.weight !== "number") {
      throw new Error(
        'Each variant needs "label", "destination_url", and numeric "weight".',
      );
    }

    return {
      label: variant.label,
      destination_url: variant.destination_url,
      weight: variant.weight,
    };
  });
}

export function buildGeoRulesFromInput(geoRulesJson, defaultVariant) {
  let geoRules = { default: defaultVariant };

  if (!geoRulesJson) {
    return geoRules;
  }

  try {
    const parsed = JSON.parse(geoRulesJson);
    if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
      geoRules = { ...parsed, default: parsed.default || defaultVariant };
    }
  } catch {
    throw new Error("Geo rules must be valid JSON.");
  }

  return geoRules;
}

export function buildSingleVariant(destinationUrl, label = "main") {
  return [
    {
      label,
      destination_url: destinationUrl,
      weight: 100,
    },
  ];
}
