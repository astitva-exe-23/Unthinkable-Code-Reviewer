const { initializeGemini } = require('../config/gemini.config');

class GeminiService {
  constructor() {
    this.ai = initializeGemini();
  }

  async analyzeCode(code, fileName) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: this.buildPrompt(code, fileName),
    });

    return response.text;
  }

  buildPrompt(code, fileName) {
    return `You are an expert code reviewer. Analyze the following code file and provide a comprehensive review.

**File:** ${fileName}

**Code:**
\`\`\`
${code}
\`\`\`

**Please provide a detailed analysis in the following structure:**

## 1. Code Quality Score
Provide an overall score out of 10 for:
- Readability: X/10
- Maintainability: X/10
- Performance: X/10
- Security: X/10

## 2. Strengths
List 3-5 positive aspects of the code

## 3. Issues Found
Categorize issues by severity:
### Critical Issues
- Issue with line number and explanation

### Medium Issues
- Issue with line number and explanation

### Minor Issues
- Issue with line number and explanation

## 4. Improvement Suggestions
Provide specific, actionable recommendations

## 5. Best Practices Violations
List any violations of coding standards or best practices

## 6. Refactoring Opportunities
Suggest areas where code can be refactored for better design

Format your response in clear markdown with proper headings.`;
  }
}

module.exports = new GeminiService();
