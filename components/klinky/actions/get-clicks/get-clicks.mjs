import klinky from "../../klinky.app.mjs";

export default {
  key: "klinky-get-clicks",
  name: "Get Clicks",
  description:
    "Fetch click events for a Klinky link via `GET /public/links/{id}/clicks`. [See the documentation](https://docs.klinky.io/guide/api/links).",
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
    page: {
      propDefinition: [klinky, "page"],
      default: 1,
    },
    perPage: {
      propDefinition: [klinky, "perPage"],
      default: 50,
    },
    startDate: {
      propDefinition: [klinky, "startDate"],
    },
    endDate: {
      propDefinition: [klinky, "endDate"],
    },
  },
  async run({ $ }) {
    const params = {
      page: this.page || 1,
      per_page: this.perPage || 50,
    };

    if (this.startDate) params.start_date = this.startDate;
    if (this.endDate) params.end_date = this.endDate;

    const response = await this.klinky.getClicks({
      $,
      linkId: this.linkId,
      params,
    });

    const count = response?.items?.length || 0;
    $.export("$summary", `Fetched ${count} click event(s) for link \`${this.linkId}\``);
    return response;
  },
};
