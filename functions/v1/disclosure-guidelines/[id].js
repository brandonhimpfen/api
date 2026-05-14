import { disclosure_guidelines } from "../../_data.js";
import { errorResponse, jsonResponse, normalize } from "../../_utils.js";

export async function onRequestGet({ params }) {
  const id = normalize(params.id);
  const item = disclosure_guidelines.find((record) => normalize(record.id) === id || normalize(record.name) === id);

  if (!item) {
    return errorResponse("Resource not found", 404);
  }

  return jsonResponse(item);
}
