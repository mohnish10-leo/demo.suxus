import { getOpenAIClient } from "./openai";

export async function generateTestCases(requirement: string) {
    if (!process.env.OPENAI_API_KEY) {
        // Return mock result if no API key for demo stability
        return `# Generated Test Suite (Demo)
     
## Feature: ${requirement.substring(0, 50)}...

### Functional Test Cases
1. **Verify successful login**
   - Steps: Enter valid email, password, click login.
   - Expected: Redirect to dashboard.
2. **Verify invalid email format**
   - Steps: Enter "invalid-email", random password.
   - Expected: Show inline error.

### Edge Cases
- Login with empty fields.
- Login with SQL injection strings.
- Login when server is 500.

(Real AI generation requires valid API Key)`;
    }

    try {
        const openai = getOpenAIClient();
        const chatCompletion = await openai.chat.completions.create({
            messages: [
                { role: "system", content: "You are a QA Lead. Generate a comprehensive test case suite in Markdown format including: Feature Summary, Functional Test Cases (numbered), Edge Cases, Negative Cases, API Scenarios." },
                { role: "user", content: `Requirement: ${requirement}` }
            ],
            model: "gpt-3.5-turbo", // Cost effective
        });

        return chatCompletion.choices[0].message.content || "No content generated.";
    } catch (err) {
        console.error("OpenAI Error:", err);
        throw new Error("AI Generation failed");
    }
}
