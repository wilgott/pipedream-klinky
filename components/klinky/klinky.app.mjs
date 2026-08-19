import { axios } from "@pipedream/platform";
import constants from "./common/constants.mjs";

export default {
  type: "app",
  app: "klinky",
  propDefinitions: {
    linkId: {
      type: "string",
      label: "Link ID",
      description: "UUID of the Klinky link",
      async options({ prevContext }) {
        const page = prevContext?.page || 1;
        const response = await this.listLinks({
          params: {
            page,
            per_page: constants.DEFAULT_PAGE_SIZE,
          },
        });
        const items = response?.items || [];
        return {
          options: items.map((link) => ({
            value: link.id,
            label: link.name || link.slug,
          })),
          context: {
            page: page + 1,
          },
        };
      },
    },
    name: {
      type: "string",
      label: "Name",
      description: "Display name for the link",
    },
    slug: {
      type: "string",
      label: "Slug",
      description: "Optional custom slug. Leave empty to auto-generate.",
      optional: true,
    },
    routingType: {
      type: "string",
      label: "Routing Type",
      description: "Use `ab_test` for split links or `geo` for country routing",
      optional: true,
      options: ["ab_test", "geo"],
    },
    variantsJson: {
      type: "string",
      label: "Variants JSON",
      description:
        'JSON array of variants. Example: [{"label":"control","destination_url":"https://example.com","weight":100}]',
      optional: true,
    },
    geoRulesJson: {
      type: "string",
      label: "Geo Rules JSON",
      description:
        'JSON object mapping country codes to variant labels. Example: {"US":"control","default":"control"}',
      optional: true,
    },
    defaultGeoVariant: {
      type: "string",
      label: "Default Geo Variant Label",
      description: "Variant label used when no country rule matches",
      optional: true,
    },
    enableConversionTracking: {
      type: "boolean",
      label: "Enable Conversion Tracking",
      description: "Whether conversion tracking should be enabled for the link",
      optional: true,
    },
    conversionRedirectUrl: {
      type: "string",
      label: "Conversion Redirect URL",
      optional: true,
    },
    autoWinner: {
      type: "boolean",
      label: "Auto Winner Review",
      description: "Whether automatic winner review should be enabled in Klinky",
      optional: true,
    },
    autoWinnerThreshold: {
      type: "integer",
      label: "Auto Winner Threshold",
      optional: true,
    },
    page: {
      type: "integer",
      label: "Page",
      description: "Page number for paginated results",
      optional: true,
      min: 1,
    },
    perPage: {
      type: "integer",
      label: "Per Page",
      description: "Number of records per page",
      optional: true,
      min: 1,
      max: 100,
    },
    startDate: {
      type: "string",
      label: "Start Date",
      description: "Optional ISO date/time lower bound",
      optional: true,
    },
    endDate: {
      type: "string",
      label: "End Date",
      description: "Optional ISO date/time upper bound",
      optional: true,
    },
    idempotencyKey: {
      type: "string",
      label: "Idempotency Key",
      description: "Optional key sent as Idempotency-Key header for safe retries",
      optional: true,
    },
  },
  methods: {
    _baseUrl() {
      return this.$auth.base_url || constants.DEFAULT_BASE_URL;
    },
    _headers(extraHeaders = {}) {
      return {
        "X-API-Key": this.$auth.api_key,
        "Content-Type": "application/json",
        ...extraHeaders,
      };
    },
    _makeRequest({
      $ = this,
      method = "GET",
      path,
      data,
      params,
      headers,
    } = {}) {
      return axios($, {
        method,
        url: `${this._baseUrl()}${path}`,
        headers: this._headers(headers),
        data,
        params,
      });
    },
    createLink(opts = {}) {
      return this._makeRequest({
        ...opts,
        method: "POST",
        path: "/public/links",
      });
    },
    getLink({ linkId, ...opts }) {
      return this._makeRequest({
        ...opts,
        path: `/public/links/${linkId}`,
      });
    },
    listLinks(opts = {}) {
      return this._makeRequest({
        ...opts,
        path: "/public/links",
      });
    },
    updateLink({ linkId, data, ...opts }) {
      return this._makeRequest({
        ...opts,
        method: "PUT",
        path: `/public/links/${linkId}`,
        data,
      });
    },
    updateVariants({ linkId, data, ...opts }) {
      return this._makeRequest({
        ...opts,
        method: "PUT",
        path: `/public/links/${linkId}/variants`,
        data,
      });
    },
    deleteLink({ linkId, ...opts }) {
      return this._makeRequest({
        ...opts,
        method: "DELETE",
        path: `/public/links/${linkId}`,
      });
    },
    getClicks({ linkId, ...opts }) {
      return this._makeRequest({
        ...opts,
        path: `/public/links/${linkId}/clicks`,
      });
    },
  },
};
