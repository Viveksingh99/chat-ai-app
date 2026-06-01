// import { useState } from "react";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_KEY!);

// export function useAI() {
//   const [response, setResponse] = useState<string>("");
//   const [loading, setLoading] = useState(false);

//   const askAI = async (prompt: string) => {
//     setLoading(true);
//     const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
//     const result = await model.generateContent(prompt);
//     setResponse(result.response.text());
//     setLoading(false);
//   };

//   return { response, loading, askAI };
// }

// src/lib/ai.ts

import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.NEXT_PUBLIC_GROQ_KEY,
  dangerouslyAllowBrowser: true,
});

export const askAI = async (prompt: string) => {
  const response = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [{ role: "user", content: prompt }],
  });
  return response.choices[0].message.content;
};
