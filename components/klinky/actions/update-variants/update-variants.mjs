import klinky from "../../klinky.app.mjs";
import { buildVariantsFromInput } from "../../common/utils.mjs";

export default {
  key: "klinky-update-variants",
  name: "Update Variants",
  description:
    "Replace Klinky link variants via `PUT /public/links/{id}/variants`. [See the documentation](https://docs.klinky.io/guide/api/links).",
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
    variantsJson: {
      propDefinition: [klinky, "variantsJson"],
    },
  },
  async run({ $ }) {
    const data = buildVariantsFromInput(this.variantsJson);

    const response = await this.klinky.updateVariants({
      $,
      linkId: this.linkId,
      data,
    });

    $.export("$summary", `Updated variants for Klinky link \`${response.slug || this.linkId}\``);
    return response;
  },
};
