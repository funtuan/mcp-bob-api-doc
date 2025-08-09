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

This tool is an MCP server and is meant to be used by an MCP client. For local development and testing, you can use the `@modelcontextprotocol/inspector`.

### Using the MCP Inspector

1.  **Start the Inspector:**
    Run the following command in your terminal. This will start the server and open an interactive client to communicate with it.
    ```bash
    npm run inspector
    ```

2.  **List Available Tools:**
    The inspector will connect to the server. To see a list of available tools, you can send a `listTools` request. The server should respond with the `get_api_docs` tool.

3.  **Call the `get_api_docs` Tool:**
    To call the tool, you need to send a `callTool` request. Paste the following JSON into the inspector. Remember to set the `ENDPOINT` environment variable before running the inspector.

    **Request:**
    ```json
    {
      "method": "callTool",
      "params": {
        "name": "get_api_docs",
        "arguments": {
          "featureKeys": "admin.member.find,admin.member.create"
        }
      }
    }
    ```

    **Explanation:**
    - `method`: Specifies the action, which is `callTool`.
    - `params.name`: The name of the tool to call, `get_api_docs`.
    - `params.arguments`: The arguments for the tool, in this case, the `featureKeys`.

4.  **Receive the Response:**
    The server will execute the tool. It will make a `GET` request to:
    `$ENDPOINT/swagger/directory.json?featureKeys=admin.member.find,admin.member.create`

    The JSON response from that server will be returned to you in the inspector as the `toolResult`.

## Development

- **`npm run build`**: Compiles TypeScript code.
- **`npm run watch`**: Watches for changes and recompiles.
- **`npm run inspector`**: Runs the MCP inspector for local testing.