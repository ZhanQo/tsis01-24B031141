# 05 — AI Workflow and Agentic Code Review

## 1. Review Overview

The Personal Portfolio Website was developed with assistance from Bolt.new and ChatGPT.

The purpose of this review is to evaluate the generated source code against the project requirements, security considerations, accessibility and maintainability.

The review covers:
- HTML structure and semantic elements.
- CSS organization and responsive design.
- JavaScript functionality.
- Language switching.
- Mobile navigation.
- External links.
- Privacy considerations.

## 2. Review Scope and Sources

The following source files were inspected:

| File | Review Focus |
|---|---|
| src/index.html | HTML structure, sections, links and accessibility |
| src/style.css | Visual design and responsive styling |
| src/script.js | Language switching and interactions |

The review was based on the source code available in the public GitHub repository.

This was a source-code review. It does not replace execution of browser tests or a complete security audit.

## 3. Positive Findings

### Finding 1: Language Management

The JavaScript implementation:
- Supports Kazakh, Russian and English.
- Updates the HTML lang attribute.
- Updates the page title.
- Saves the selected language in localStorage.
- Restores the saved language when the page loads.

**Decision:** Accepted.

**Evidence:** src/script.js, setLanguage() function.

### Finding 2: Mobile Navigation

The mobile navigation:
- Uses an accessible menu button.
- Updates aria-expanded.
- Closes after selecting a navigation link.
- Supports the Escape key.

**Decision:** Accepted.

**Evidence:** src/script.js, mobile menu functionality.

### Finding 3: External Link Security

The OpenAir KZ GitHub link opens in a new tab and includes:

- target="_blank"
- rel="noopener noreferrer"

These attributes help prevent the opened page from accessing the original window through window.opener.

**Decision:** Accepted.

**Evidence:** src/index.html, OpenAir KZ project link.

## 4. AI Review Decision Table

| ID | Suggestion | Decision | Reason | Evidence |
|---|---|---|---|---|
| R-01 | Preserve language preference using localStorage | Accepted | Useful and already implemented | src/script.js |
| R-02 | Support keyboard access for mobile navigation | Accepted | Escape closes the mobile menu | src/script.js |
| R-03 | Protect external links opened in new tabs | Accepted | noopener noreferrer is implemented | src/index.html |
| R-04 | Keep GitHub only in the Projects section, not Contact | Corrected | Contact now contains only the university email | src/index.html |
| R-05 | Add a backend and database to the personal portfolio | Rejected | A static portfolio does not require server-side functionality | Project scope and architecture |

## 5. Human Review and Verification

The review findings were compared with the available source files.

The following decisions were retained:
- Keep the existing client-side language management.
- Keep keyboard support for mobile navigation.
- Keep secure external-link attributes.
- Keep the GitHub project link inside Projects.
- Avoid unnecessary backend complexity.

The source code was inspected directly rather than relying only on AI-generated descriptions.

## 6. Remaining Issues and Limitations

The following activities still require separate verification:

- Execute the website in a real browser.
- Test all three languages.
- Verify mobile navigation at 375px.
- Check all external links.
- Perform manual accessibility checks.
- Test the website after deployment.
- Review the complete OpenAir KZ technology stack against its actual repository.

No unexecuted test is reported as successful.

## 7. Conclusion

AI assistance helped with planning, website implementation, content organization and code review.

Human review remains necessary because generated code and recommendations may contain errors or unsupported assumptions.

The final implementation decisions were based on project requirements and inspection of the available source code.

The student remains responsible for understanding and verifying the submitted implementation.
