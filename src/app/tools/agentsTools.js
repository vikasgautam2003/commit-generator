// import { tool } from '@langchain/core/tools';
// import { z } from 'zod';

// const extractMetadataFunc = async ({ raw_message }) => {
//   let type = 'chore';
//   if (raw_message.toLowerCase().includes('fix') || raw_message.toLowerCase().includes('bug')) {
//     type = 'fix';
//   } else if (raw_message.toLowerCase().includes('feature') || raw_message.toLowerCase().includes('implement')) {
//     type = 'feat';
//   }

//   const description = raw_message.substring(0, 70).trim() + (raw_message.length > 70 ? '...' : '');
//   return JSON.stringify({
//     type: type,
//     scope: 'agent',
//     description: description
//   });
// };

// const formatCommitFunc = async ({ metadata_json }) => {
//   try {
//     const metadata = JSON.parse(metadata_json);
//     const commitType = metadata.type || 'chore';
//     const scope = metadata.scope || 'general';
//     const description = metadata.description || 'No description provided';
//     return `${commitType}(${scope}): ${description}`;
//   } catch (e) {
//     return `Error: Could not format commit. Invalid JSON received: ${metadata_json}`;
//   }
// };

// export const extractCommitMetadataTool = tool(
//   extractMetadataFunc,
//   {
//     name: "extract_commit_metadata",
//     description: "Analyzes a raw, descriptive commit message and extracts the 'type', 'scope', and 'description' into a structured JSON string. Use this first.",
//     schema: z.object({
//       raw_message: z.string().describe("The user's full, unformatted commit message to analyze."),
//     }),
//   }
// );

// export const formatConventionalCommitTool = tool(
//   formatCommitFunc,
//   {
//     name: "format_conventional_commit",
//     description: "Takes structured metadata JSON (type, scope, description) and returns the final Conventional Commit string in the format <type>(<scope>): <description>.",
//     schema: z.object({
//       metadata_json: z.string().describe("The JSON string containing the extracted commit metadata from the previous step."),
//     }),
//   }
// );

// export const tools = [extractCommitMetadataTool, formatConventionalCommitTool];







// tools/agentsTools.js
import "dotenv/config";

// ---------------------------
// Local tool implementations
/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Analyzes a raw, descriptive commit message and extracts the 'type', 'scope', and 'description' into a structured JSON string.
 * This function is used as a tool for the Gemini AI, which formats commit messages using tools.
 * It takes a single parameter, an object with a single key 'raw_message' containing the user's full, unformatted commit message to analyze.
 * The function returns an object containing the extracted 'type', 'scope', and 'description'.
 * The 'type' is either 'feat', 'fix', or 'chore' based on the presence of certain keywords in the commit message.
 * The 'scope' is always 'agent'.
 * The 'description' is the truncated commit message (up to 70 characters) with an ellipsis (...) if the original message is longer than 70 characters.
 * @example
 * const input = { raw_message: 'Fixed bug in login page' };
 * const output = await extractMetadataFunc(input);
 * console.log(output);
 * // Output: { type: 'fix', scope: 'agent', description: 'Fixed bug in login page' }
 */
/*******  7d6143ff-2f10-47dd-99a5-4d80f9ebdde2  *******/// ---------------------------
export const extractMetadataFunc = async ({ raw_message }) => {
  let type = "chore";

  if (/fix|bug/i.test(raw_message)) type = "fix";
  else if (/feat|feature|implement/i.test(raw_message)) type = "feat";

  const description =
    raw_message.length > 70
      ? raw_message.substring(0, 70).trim() + "..."
      : raw_message.trim();

  return { type, scope: "agent", description };
};

export const formatCommitFunc = async ({ metadata_json }) => {
  let metadata;
  try {
    metadata = JSON.parse(metadata_json);
  } catch (e) {
    return `Error: invalid metadata JSON`;
  }
  const type = metadata.type || "chore";
  const scope = metadata.scope || "general";
  const desc = metadata.description || "No description";
  return `${type}(${scope}): ${desc}`;
};

// ---------------------------
// Gemini tool definitions
// ---------------------------
export const functionDeclarations = [
  {
    name: "extract_commit_metadata",
    description: "Extracts type, scope, and description from a raw commit message.",
    parameters: {
      type: "object",
      properties: {
        raw_message: { type: "string" },
      },
      required: ["raw_message"],
    },
  },
  {
    name: "format_conventional_commit",
    description: "Formats a Conventional Commit message from structured metadata.",
    parameters: {
      type: "object",
      properties: {
        metadata_json: { type: "string" },
      },
      required: ["metadata_json"],
    },
  },
];
