

import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  extractMetadataFunc,
  formatCommitFunc,
  functionDeclarations,
} from "../tools/agentsTools.js";


const MODEL = "gemini-2.5-pro";
const client = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GOOGLE_API_KEY);

export async function runCommitFormatterAgent(rawMessage, log = console.log) {
  log("[STEP 1] Sending request to Gemini...");

  // ✅ Correct Gemini model setup (not `responses.create`)
  const model = client.getGenerativeModel({
    model: MODEL,
    tools: [{ functionDeclarations }],
  });

  // ✅ Ask Gemini to analyze the commit
  const result = await model.generateContent({
    contents: [
      {
        role: "user",
        parts: [
          {
            text: `You have access to two tools: extract_commit_metadata and format_conventional_commit.
Use them to process the user's commit message.
1. Call extract_commit_metadata first with the raw message.
2. Then call format_conventional_commit with the metadata JSON.
Return only the final formatted commit string.

Raw commit message:
"${rawMessage}"`,
          },
        ],
      },
    ],
  });

  // ✅ Get Gemini’s structured response
  const toolCalls = result.response?.functionCalls;

  // ✅ If Gemini calls a tool
  if (toolCalls?.length > 0) {
    log(`🧠 Gemini made ${toolCalls.length} tool call(s)`);

    for (const call of toolCalls) {
      const { name, args } = call;
      log(`🧩 Tool requested: ${name}(${JSON.stringify(args)})`);

      let resultData;
      if (name === "extract_commit_metadata") {
        resultData = await extractMetadataFunc(args);
      } else if (name === "format_conventional_commit") {
        resultData = await formatCommitFunc(args);
      }

      log(`✅ Local result: ${JSON.stringify(resultData)}`);

      // Feed the tool response back into Gemini to continue
      const followUp = await model.generateContent({
        contents: [
          { role: "model", parts: [{ functionCall: { name, args } }] },
          {
            role: "function",
            parts: [{ functionResponse: { name, response: resultData } }],
          },
        ],
      });

      const finalOutput = followUp.response?.text?.trim();
      if (finalOutput) {
        log(`[✅ FINAL] ${finalOutput}`);
        return finalOutput;
      }
    }
  }

  // ✅ Fallback if Gemini doesn’t trigger tools
  log("[WARN] No tool calls detected. Using local fallback...");
  const meta = await extractMetadataFunc({ raw_message: rawMessage });
  const formatted = await formatCommitFunc({
    metadata_json: JSON.stringify(meta),
  });
  log(`[FALLBACK] ${formatted}`);
  return formatted;
}
