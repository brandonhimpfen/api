import { blogging_platforms } from "../../_data.js";
import { errorResponse, jsonResponse, normalize } from "../../_utils.js";

export async function onRequestGet({ params }) {
  const id = normalize(params.id);
  const item = blogging_platforms.find((record) => normalize(record.id) === id || normalize(record.name) === id);

  if (!item) {
    return errorResponse("Resource not found", 404);
  }

  return jsonResponse(item);
}
