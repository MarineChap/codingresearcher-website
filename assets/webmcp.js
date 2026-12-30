// WebMCP: read-only tools for AI agents running in the visitor's browser.
// Experimental API; browsers without it ignore this file.
(function () {
  var contexts = [navigator.modelContext, document.modelContext].filter(function (c, i, all) {
    return c && typeof c.registerTool === "function" && all.indexOf(c) === i;
  });
  if (!contexts.length) return;

  function text(value) {
    return { content: [{ type: "text", text: value }] };
  }

  var tools = [
    {
      name: "search_pages",
      description: "Search the pages and articles of the CodingResearcher website (freelance research software engineering, accessibility audits, workshops). Returns matching titles, links and descriptions, in English and French.",
      inputSchema: {
        type: "object",
        properties: { query: { type: "string", description: "Words to look for, for example: Open Ephys plugin" } },
        required: ["query"]
      },
      annotations: { readOnlyHint: true },
      execute: async function (input) {
        var response = await fetch("/llms.txt");
        if (!response.ok) return text("The list of pages could not be loaded.");
        var words = String((input && input.query) || "").toLowerCase().split(/\s+/).filter(Boolean);
        var found = (await response.text()).split("\n").filter(function (line) {
          return line.indexOf("- [") === 0 && words.length && words.every(function (w) { return line.toLowerCase().indexOf(w) !== -1; });
        });
        return text(found.length ? found.join("\n") : "No page matches. Full list: https://codingresearcher.com/llms.txt");
      }
    },
    {
      name: "get_contact_details",
      description: "Get the contact details of CodingResearcher and what to include in a first message. Does not send anything.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true },
      execute: async function () {
        return text("Marine Guyot, CodingResearcher, Taluyers, France. Email: marine@codingresearcher.com. The first look at the code is free. Useful to include: lab and field, programming languages, how many people use the code, any deadline, and a link to the repository if it can be shared.");
      }
    }
  ];

  contexts.slice(0, 1).forEach(function (context) {
    tools.forEach(function (tool) {
      try { context.registerTool(tool); } catch (e) { /* the API is still changing */ }
    });
  });
})();
