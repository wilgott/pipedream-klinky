import klinky from "../../klinky.app.mjs";

export default {
  key: "klinky-list-links",
  name: "List Links",
  description:
    "List Klinky links via `GET /public/links`. [See the documentation](https://docs.klinky.io/guide/api/links).",
  version: "0.1.0",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  type: "action",
  props: {
    klinky,
    page: {
      propDefinition: [klinky, "page"],
      default: 1,
    },
    perPage: {
      propDefinition: [klinky, "perPage"],
      default: 20,
    },
  },
  async run({ $ }) {
    const response = await this.klinky.listLinks({
      $,
      params: {
        page: this.page || 1,
        per_page: this.perPage || 20,
      },
    });

    const count = response?.items?.length || 0;
    $.export("$summary", `Fetched ${count} Klinky link(s)`);
    return response;
  },
};
