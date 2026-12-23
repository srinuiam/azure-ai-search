import "dotenv/config";
import express from "express";
import { AzureKeyCredential, SearchClient } from "@azure/search-documents";

const app = express();
app.use(express.json());
app.use(express.static("public"));

const endpoint = process.env.AZURE_SEARCH_ENDPOINT;
const apiKey = process.env.AZURE_SEARCH_API_KEY;
const indexName = process.env.AZURE_SEARCH_INDEX_NAME || "ai-tools";
const port = Number(process.env.PORT || 3000);

app.get("/api/search", async (req, res) => {
  try {
    if (!endpoint || endpoint.includes("<") || !apiKey || apiKey.includes("<")) {
      return res.status(500).json({
        error: "Azure AI Search is not configured. Copy .env.example to .env and add your search service values."
      });
    }

    const query = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const category = typeof req.query.category === "string" ? req.query.category : "";
    const client = new SearchClient(endpoint, indexName, new AzureKeyCredential(apiKey));

    const options = {
      searchText: query || "*",
      top: 20,
      includeTotalCount: true,
      select: ["id", "name", "category", "description", "tags"],
      facets: ["category"],
      highlightFields: ["name", "description"]
    };

    if (category) {
      options.filter = `category eq '${category.replaceAll("'", "''")}'`;
    }

    const results = await client.search(query || "*", options);
    const documents = [];

    for await (const result of results.results) {
      documents.push({
        id: result.document.id,
        name: result.document.name,
        category: result.document.category,
        description: result.document.description,
        tags: result.document.tags,
        score: result.score
      });
    }

    const facets = [];
    if (results.facets?.category) {
      for (const facet of results.facets.category) {
        facets.push({ value: facet.value, count: facet.count });
      }
    }

    res.json({
      count: results.count ?? documents.length,
      documents,
      facets
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Search failed.",
      details: error instanceof Error ? error.message : String(error)
    });
  }
});

app.listen(port, () => {
  console.log(`Azure AI Search sample running at http://localhost:${port}`);
});
