#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ErrorCode, ListToolsRequestSchema, McpError, } from "@modelcontextprotocol/sdk/types.js";
async function main() {
    const server = new Server({
        name: "api-docs-retriever",
        version: "1.0.0",
    }, {
        capabilities: {
            tools: {}
        }
    });
    server.setRequestHandler(ListToolsRequestSchema, async () => {
        return {
            tools: [{
                    name: "get_api_docs",
                    description: "Retrieves API documentation from the document server.",
                    inputSchema: {
                        type: "object",
                        properties: {
                            featureKeys: {
                                type: "string",
                                description: "A comma-separated list of feature keys (e.g., 'admin.member.find,admin.member.create')."
                            }
                        },
                        required: ["featureKeys"]
                    }
                }]
        };
    });
    server.setRequestHandler(CallToolRequestSchema, async (request) => {
        if (request.params.name === "get_api_docs") {
            const args = request.params.arguments;
            if (typeof args?.featureKeys !== 'string') {
                throw new McpError(ErrorCode.InvalidRequest, "Argument 'featureKeys' must be a string.");
            }
            const endpoint = process.env.ENDPOINT;
            if (!endpoint) {
                throw new McpError(ErrorCode.InternalError, "ENDPOINT environment variable is not set.");
            }
            const url = `${endpoint}/swagger/directory.json?featureKeys=${args.featureKeys}`;
            try {
                const response = await fetch(url, {
                    method: 'GET',
                    headers: {
                        'accept': 'application/json'
                    }
                });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                return { toolResult: data };
            }
            catch (error) {
                if (error instanceof Error) {
                    throw new McpError(ErrorCode.InternalError, `Failed to fetch API documentation: ${error.message}`);
                }
                throw new McpError(ErrorCode.InternalError, "An unknown error occurred while fetching API documentation.");
            }
        }
        throw new McpError(ErrorCode.MethodNotFound, "Tool not found");
    });
    const transport = new StdioServerTransport();
    await server.connect(transport);
}
main().catch((error) => {
    console.error("Server error:", error);
    process.exit(1);
});
