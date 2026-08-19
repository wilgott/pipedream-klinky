import klinky from "../../klinky.app.mjs";

export default {
  key: "klinky-delete-link",
  name: "Delete Link",
  description:
    "Delete a Klinky link via `DELETE /public/links/{id}`. [See the documentation](https://docs.klinky.io/guide/api/links).",
  version: "0.1.0",
  annotations: {
    destructiveHint: true,
    openWorldHint: true,
    readOnlyHint: false,
  },
  type: "action",
  props: {
    klinky,
    linkId: {
      propDefinition: [klinky, "linkId"],
    },
  },
  async run({ $ }) {
    const response = await this.klinky.deleteLink({
      $,
      linkId: this.linkId,
    });

    $.export("$summary", `Deleted Klinky link \`${this.linkId}\``);
    return response;
  },
};
