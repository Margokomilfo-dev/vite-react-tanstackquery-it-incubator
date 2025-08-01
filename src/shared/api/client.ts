import createClient from "openapi-fetch";
import type { paths } from "./schema";

export const client = createClient<paths>({
    baseUrl: "https://musicfun.it-incubator.app/api/1.0/",
    headers: {
        'api-key': 'bec3c8ba-9e82-4cd0-bd24-7eb6ee83a3db'
    }
});
