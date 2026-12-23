const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const resultsElement = document.querySelector("#results");
const facetsElement = document.querySelector("#facets");
const statusElement = document.querySelector("#status");

let selectedCategory = "";

async function search() {
  const params = new URLSearchParams({ q: input.value });
  if (selectedCategory) params.set("category", selectedCategory);

  statusElement.textContent = "Searching...";
  resultsElement.replaceChildren();

  try {
    const response = await fetch(`/api/search?${params}`);
    const data = await response.json();

    if (!response.ok) throw new Error(data.details || data.error);

    statusElement.textContent = `${data.count} result${data.count === 1 ? "" : "s"} found`;
    renderResults(data.documents);
    renderFacets(data.facets);
  } catch (error) {
    statusElement.textContent = "";
    const message = document.createElement("p");
    message.className = "error";
    message.textContent = error.message;
    resultsElement.append(message);
  }
}

function renderResults(documents) {
  if (!documents.length) {
    const empty = document.createElement("p");
    empty.textContent = "No matching tools found.";
    resultsElement.append(empty);
    return;
  }

  for (const document of documents) {
    const card = document.createElement("article");
    card.className = "card";

    const category = document.createElement("div");
    category.className = "category";
    category.textContent = document.category;

    const title = document.createElement("h2");
    title.textContent = document.name;

    const description = document.createElement("p");
    description.textContent = document.description;

    const tags = document.createElement("div");
    tags.className = "tags";
    for (const tagName of document.tags || []) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = tagName;
      tags.append(tag);
    }

    card.append(category, title, description, tags);
    resultsElement.append(card);
  }
}

function renderFacets(facets) {
  facetsElement.replaceChildren();

  const all = document.createElement("button");
  all.type = "button";
  all.className = `facet${selectedCategory ? "" : " active"}`;
  all.textContent = "All categories";
  all.addEventListener("click", () => {
    selectedCategory = "";
    search();
  });
  facetsElement.append(all);

  for (const facet of facets) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `facet${selectedCategory === facet.value ? " active" : ""}`;
    button.textContent = `${facet.value} (${facet.count})`;
    button.addEventListener("click", () => {
      selectedCategory = selectedCategory === facet.value ? "" : facet.value;
      search();
    });
    facetsElement.append(button);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  selectedCategory = "";
  search();
});

search();
