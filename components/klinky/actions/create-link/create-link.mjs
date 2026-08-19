import klinky from "../../klinky.app.mjs";
import {
  buildGeoRulesFromInput,
  buildSingleVariant,
  buildVariantsFromInput,
} from "../../common/utils.mjs";

export default {
  key: "klinky-create-link",
  name: "Create Link",
  description:
    "Create a Klinky smart link via `POST /public/links`. [See the documentation](https://docs.klinky.io/guide/api/links).",
  version: "0.1.0",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: false,
  },
  type: "action",
  props: {
    klinky,
    name: {
      propDefinition: [klinky, "name"],
    },
    slug: {
      propDefinition: [klinky, "slug"],
    },
    routingType: {
      propDefinition: [klinky, "routingType"],
      default: "ab_test",
    },
    destinationUrl: {
      type: "string",
      label: "Single Destination URL",
      description: "Use for a simple short link when Variants JSON is empty",
      optional: true,
    },
    singleVariantLabel: {
      type: "string",
      label: "Single Variant Label",
      optional: true,
      default: "main",
    },
    variantsJson: {
      propDefinition: [klinky, "variantsJson"],
    },
    geoRulesJson: {
      propDefinition: [klinky, "geoRulesJson"],
    },
    defaultGeoVariant: {
      propDefinition: [klinky, "defaultGeoVariant"],
      default: "control",
    },
    enableConversionTracking: {
      propDefinition: [klinky, "enableConversionTracking"],
    },
    conversionRedirectUrl: {
      propDefinition: [klinky, "conversionRedirectUrl"],
    },
    autoWinner: {
      propDefinition: [klinky, "autoWinner"],
    },
    autoWinnerThreshold: {
      propDefinition: [klinky, "autoWinnerThreshold"],
    },
    idempotencyKey: {
      propDefinition: [klinky, "idempotencyKey"],
    },
  },
  async run({ $ }) {
    const routingType = this.routingType || "ab_test";
    const variants = this.variantsJson
      ? buildVariantsFromInput(this.variantsJson)
      : buildSingleVariant(this.destinationUrl, this.singleVariantLabel || "main");

    const data = {
      name: this.name,
      variants,
      routing_type: routingType === "geo" ? "geo" : "ab_test",
      enable_conversion_tracking: this.enableConversionTracking || false,
      auto_winner: this.autoWinner || false,
    };

    if (this.slug) data.slug = this.slug;
    if (this.conversionRedirectUrl) data.conversion_redirect_url = this.conversionRedirectUrl;
    if (this.autoWinnerThreshold) data.auto_winner_threshold = this.autoWinnerThreshold;
    if (routingType === "geo") {
      data.geo_rules = buildGeoRulesFromInput(
        this.geoRulesJson,
        this.defaultGeoVariant || "control",
      );
    }

    const headers = this.idempotencyKey
      ? { "Idempotency-Key": this.idempotencyKey }
      : undefined;

    const response = await this.klinky.createLink({
      $,
      data,
      headers,
    });

    $.export("$summary", `Created Klinky link \`${response.slug}\``);
    return response;
  },
};
