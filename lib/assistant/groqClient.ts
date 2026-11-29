/** Groq AI client with multi-model fallback cascade. */

export async function callGroqWithFallback(
  messages: { role: string; content: string }[]
): Promise<string> {
  const groqKey = process.env.GROQ_API_KEY;
  if (!groqKey || groqKey.length < 20) throw new Error('No valid Groq key');

  const candidateModels = [
    'qwen/qwen3.8-27b',
    'openai/gpt-oss-120b',
    'openai/gpt-oss-20b',
    'groq/compound',
  ];

  for (const model of candidateModels) {
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${groqKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: 450,
          temperature: 0.75,
        }),
      });

      if (!response.ok) {
        console.warn(`Groq model ${model} returned status ${response.status}`);
        continue;
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      if (content && typeof content === 'string' && content.trim().length > 0) {
        return content.trim();
      }
    } catch (err) {
      console.warn(
        `Groq call failed for model ${model}:`,
        err instanceof Error ? err.message : err
      );
    }
  }

  throw new Error('All Groq models failed');
}
