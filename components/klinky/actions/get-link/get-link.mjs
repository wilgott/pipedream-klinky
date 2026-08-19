import klinky from "../../klinky.app.mjs";

export default {
  key: "klinky-get-link",
  name: "Get Link",
  description:
    "Fetch one Klinky link via `GET /public/links/{id}`. [See the documentation](https://docs.klinky.io/guide/api/links).",
  version: "0.1.0",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  type: "action",
  props: {
    klinky,
    linkId: {
      propDefinition: [klinky, "linkId"],
    },
  },
  async run({ $ }) {
    const response = await this.klinky.getLink({
      $,
      linkId: this.linkId,
    });

    $.export("$summary", `Fetched Klinky link \`${response.slug || this.linkId}\``);
    return response;
  },
};
