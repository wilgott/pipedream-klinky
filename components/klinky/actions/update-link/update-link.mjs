import klinky from "../../klinky.app.mjs";
import { buildGeoRulesFromInput } from "../../common/utils.mjs";

export default {
  key: "klinky-update-link",
  name: "Update Link",
  description:
    "Update Klinky link metadata via `PUT /public/links/{id}`. [See the documentation](https://docs.klinky.io/guide/api/links).",
  version: "0.1.0",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: false,
  },
  type: "action",
  props: {
    klinky,
    linkId: {
      propDefinition: [klinky, "linkId"],
    },
    updatedName: {
      type: "string",
      label: "Updated Name",
      optional: true,
    },
    isActive: {
      type: "boolean",
      label: "Active",
      description: "Whether the link should remain active",
      optional: true,
    },
    geoRulesJson: {
      propDefinition: [klinky, "geoRulesJson"],
    },
    defaultGeoVariant: {
      propDefinition: [klinky, "defaultGeoVariant"],
      default: "control",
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
  },
  async run({ $ }) {
    const data = {};

    if (this.updatedName) data.name = this.updatedName;
    if (typeof this.isActive === "boolean") data.is_active = this.isActive;
    if (this.conversionRedirectUrl) data.conversion_redirect_url = this.conversionRedirectUrl;
    if (typeof this.autoWinner === "boolean") data.auto_winner = this.autoWinner;
    if (this.autoWinnerThreshold) data.auto_winner_threshold = this.autoWinnerThreshold;
    if (this.geoRulesJson) {
      data.geo_rules = buildGeoRulesFromInput(
        this.geoRulesJson,
        this.defaultGeoVariant || "control",
      );
    }

    const response = await this.klinky.updateLink({
      $,
      linkId: this.linkId,
      data,
    });

    $.export("$summary", `Updated Klinky link \`${response.slug || this.linkId}\``);
    return response;
  },
};
