const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };


import { getModelPreference } from '@/lib/storage';

function getModel() {
  return getModelPreference() === 'advanced' ? 'claude_opus_4_8' : undefined;
}

export async function generateChatResponse(prompt, history = []) {
  const context = history.length > 0
    ? `Previous conversation:\n${history.map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n\n')}\n\nNew user message: ${prompt}\n\nRespond as a knowledgeable AI assistant:`
    : prompt;

  const result = await db.integrations.Core.InvokeLLM({
    prompt: context,
    model: getModel(),
  });
  return typeof result === 'string' ? result : String(result);
}

export async function generateCode(prompt, history = []) {
  const context = history.length > 0
    ? `Previous context:\n${history.map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n\n')}\n\nNew request: ${prompt}`
    : prompt;

  const fullPrompt = `You are an expert software engineer. Generate complete, production-ready, working code for the following request. Always wrap code in markdown code blocks with the correct language tag. Include brief explanations.\n\n${context}`;

  const result = await db.integrations.Core.InvokeLLM({
    prompt: fullPrompt,

  });
  return typeof result === 'string' ? result : String(result);
}

export async function generateGame(prompt) {
  const fullPrompt = `You are a master game developer. Create a COMPLETE, PLAYABLE game based on this concept: ${prompt}

Requirements:
- Single self-contained HTML file (all CSS and JavaScript inline)
- Canvas-based rendering
- Game loop using requestAnimationFrame
- Player controls (keyboard and/or mouse)
- Score tracking displayed on screen
- Win/lose conditions
- Polished visuals with effects
- Mobile-responsive canvas

Return ONLY the complete HTML code in a single \`\`\`html code block.`;

  const result = await db.integrations.Core.InvokeLLM({
    prompt: fullPrompt,
    model: getModel(),
  });
  return typeof result === 'string' ? result : String(result);
}

export async function generateImage(prompt) {
  const result = await db.integrations.Core.GenerateImage({
    prompt: prompt,
  });
  return result.url;
}

export async function uploadFile(file) {
  const result = await db.integrations.Core.UploadFile({ file });
  return result.file_url;
}

export async function analyzeDocument(fileUrl, question) {
  const result = await db.integrations.Core.InvokeLLM({
    prompt: `Analyze this document and answer the following question: ${question}\n\nProvide a detailed, accurate response based on the document content. If the question cannot be answered from the document, say so.`,
    file_urls: [fileUrl],
    model: getModel(),
  });
  return typeof result === 'string' ? result : String(result);
}

export async function webResearch(prompt) {
  const result = await db.integrations.Core.InvokeLLM({
    prompt: `Research the following topic thoroughly using real-time web search. Provide a comprehensive summary, key findings, and cite your sources with URLs.\n\nTopic: ${prompt}`,
    add_context_from_internet: true,
    model: "gemini_3_flash",
    response_json_schema: {
      type: "object",
      properties: {
        summary: { type: "string", description: "A comprehensive summary of the research findings" },
        key_findings: { type: "array", items: { type: "string" }, description: "Key findings as bullet points" },
        sources: { type: "array", items: {
          type: "object",
          properties: {
            title: { type: "string" },
            url: { type: "string" }
          }
        }, description: "Sources with titles and URLs" }
      },
      required: ["summary", "key_findings", "sources"]
    }
  });
  return result;
}

export async function generateVideo(prompt) {
  const result = await db.integrations.Core.GenerateVideo({
    prompt: prompt,
  });
  return result.url;
}