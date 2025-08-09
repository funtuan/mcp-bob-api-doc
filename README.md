# API Documentation Retriever MCP

This project is an MCP (Model Context Protocol) tool designed to retrieve API documentation from a document server. It allows you to fetch specific API definitions based on feature keys.

## Features

- **TypeScript-based server:** Leveraging TypeScript for better structure and error-checking.
- **Targeted API documentation retrieval:** Fetches only the necessary API documentation using feature keys.

## Getting Started

### Prerequisites

- Node.js (v12 or higher)
- npm (or Yarn, based on your preference)

### Installation

1. Clone the repository:
   ```bash
   git clone <repo_url>
   cd api-docs-retriever-mcp
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the project:
   ```bash
   npm run build
   ```

### Configuration

This tool requires an environment variable `ENDPOINT` to be set. This variable should contain the base URL of your document server.

You can set it in your shell:
```bash
export ENDPOINT="http://your-document-server.com"
```
Or you can use a `.env` file in the root of the project.

## Usage

The primary tool provided is `get_api_docs`.

### `get_api_docs`

Retrieves API documentation from the document server.

**Input:**

- `featureKeys` (string): A comma-separated list of feature keys.

**Example:**

To retrieve the documentation for `admin.member.find` and `admin.member.create`, you would call the tool like this:

```
{
  "tool": "get_api_docs",
  "arguments": {
    "featureKeys": "admin.member.find,admin.member.create"
  }
}
```

The tool will then make a `GET` request to:
`$ENDPOINT/swagger/directory.json?featureKeys=admin.member.find,admin.member.create`

And return the JSON response.

## Development

- **`npm run build`**: Compiles TypeScript code.
- **`npm run watch`**: Watches for changes and recompiles.
- **`npm run inspector`**: Runs the MCP inspector for local testing.