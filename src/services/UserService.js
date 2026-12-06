import {request} from "@/api/HttpClient.js";

const RESOURCE_PATH = "/users";

export function getUsers(signal) {
  return request(RESOURCE_PATH, { signal })
    .then(rsp => rsp.json());
}
