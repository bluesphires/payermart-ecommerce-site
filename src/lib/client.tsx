import { liteClient as algoliasearch } from "algoliasearch/lite";
import { instantMeiliSearch } from '@meilisearch/instant-meilisearch'

const algoliaId = process.env.NEXT_PUBLIC_ALGOLIA_ID || "supersecret";
const algoliaSearchKey = process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY || "supersecret";

const meiliSearchHost = process.env.NEXT_PUBLIC_MEILISEARCH_HOST || "http://localhost:7700";
const meiliSearchKey = process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY || "supersecret";

const searchProvider = process.env.NEXT_PUBLIC_SEARCH_PROVIDER;

// Create clients
export const client = algoliasearch(algoliaId, algoliaSearchKey);
export const meiliClient = instantMeiliSearch(meiliSearchHost, meiliSearchKey).searchClient as any;

// Choose client based on provider
// export const client =
//   searchProvider === "algolia"
//     ? algoliaClient
//     : meiliClient;
