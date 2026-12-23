import "dotenv/config";
import {
  SearchIndexClient,
  AzureKeyCredential,
  SearchIndex,
  SearchClient
} from "@azure/search-documents";
import { sampleDocuments } from "../src/sample-documents.js";

const endpoint = process.env.AZURE_SEARCH_ENDPOINT;
const apiKey = process.env.AZURE_SEARCH_API_KEY;
const indexName = process.env.AZURE_SEARCH_INDEX_NAME || "ai-tools";

if (!endpoint || endpoint.includes("<") || !apiKey || apiKey.includes("<")) {
  throw new Error("Set AZURE_SEARCH_ENDPOINT and AZURE_SEARCH_API_KEY in .env");
}

const credential = new AzureKeyCredential(apiKey);
const indexClient = new SearchIndexClient(endpoint, credential);

const index = new SearchIndex(indexName, {
  fields: [
    { name: "id", type: "Edm.String", key: true, filterable: true },
    { name: "name", type: "Edm.String", searchable: true, sortable: true },
    { name: "category", type: "Edm.String", searchable: true, filterable: true, facetable: true },
    { name: "description", type: "Edm.String", searchable: true },
    { name: "tags", type: "Collection(Edm.String)", searchable: true, filterable: true, facetable: true }
  ]
});

await indexClient.createOrUpdateIndex(index);

const searchClient = new SearchClient(endpoint, indexName, credential);
await searchClient.uploadDocuments(sampleDocuments);

console.log(`Created index '${indexName}' and uploaded ${sampleDocuments.length} documents.`);
