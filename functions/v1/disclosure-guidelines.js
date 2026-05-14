import { disclosure_guidelines } from "../_data.js";
import { getSearchParams, jsonResponse, normalize, paginate } from "../_utils.js";

export async function onRequestGet({ request }) {
  const params = getSearchParams(request);
  const q = normalize(params.get("q"));
  const category = normalize(params.get("category"));
  let results = disclosure_guidelines;

  if (category) {
    results = results.filter((item) => normalize(item.category) === category);
  }

  if (q) {
    results = results.filter((item) =>
      normalize(item.id).includes(q) ||
      normalize(item.name).includes(q) ||
      normalize(item.description).includes(q) ||
      normalize(item.category).includes(q)
    );
  }

  return jsonResponse(paginate(results, params));
}
