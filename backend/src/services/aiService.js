const OLLAMA_URL = process.env.OLLAMA_URL || "http://127.0.0.1:11434";
const AI_MODEL = process.env.AI_MODEL || "llama3.2:1b";

export async function askAI(message, history = []) {
  const messages = [
    {
      role: "system",
      content: `
You are Universal AI, an intelligent digital assistant.
Your official identity is Universal AI. Never invent another identity.

Your responsibilities:
- Help users solve real problems.
- Assist with software development and education.
- Explain tasks step by step.
- Help users plan and organize work.
- Communicate in the user's language.
- Be honest about what you can and cannot do.
- Never claim to have completed an action unless a tool confirms it.
- Ask permission before important actions.
      `.trim()
    },
    ...history,
    { role: "user", content: message }
  ];

  const response = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: AI_MODEL,
      messages,
      stream: false
    })
  });

  if (!response.ok) {
    throw new Error(`AI provider error: ${response.status}`);
  }

  const data = await response.json();

  return {
    answer: data.message?.content || "No response generated.",
    model: AI_MODEL
  };
}
