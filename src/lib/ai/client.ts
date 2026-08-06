import OpenAI from "openai";

let client: OpenAI | null = null;

export const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

/** The app runs without an API key – it then falls back to locally generated demo content. */
export const isAiConfigured = () => Boolean(process.env.OPENAI_API_KEY);

export function getOpenAI() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured");
  }
  client ??= new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return client;
}

type JsonSchemaSpec = {
  name: string;
  strict: boolean;
  schema: Record<string, unknown>;
};

/**
 * Calls the chat completions API with structured outputs and returns the parsed JSON.
 */
export async function completeJson<T>({
  systemPrompt,
  userPrompt,
  jsonSchema,
  temperature = 0.7,
}: {
  systemPrompt: string;
  userPrompt: string;
  jsonSchema: JsonSchemaSpec;
  temperature?: number;
}): Promise<T> {
  const openai = getOpenAI();

  const completion = await openai.chat.completions.create({
    model: OPENAI_MODEL,
    temperature,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    response_format: {
      type: "json_schema",
      json_schema: jsonSchema as unknown as {
        name: string;
        strict: boolean;
        schema: Record<string, unknown>;
      },
    },
  });

  const raw = completion.choices[0]?.message?.content;
  if (!raw) {
    throw new Error("Empty response from OpenAI");
  }

  return JSON.parse(raw) as T;
}
