# 04 — Testing, Security and Quality Assurance

## 1. Testing Overview

The purpose of testing is to verify that the Personal Portfolio Website meets its functional and non-functional requirements.

Testing focuses on:
- Navigation and section accessibility.
- Three-language functionality.
- Responsive design.
- External links.
- Accessibility.
- Privacy and security.
- Browser compatibility.

Testing results will be recorded in `docs/tests.csv`.

## 2. Testing Strategy

The project uses three testing approaches.

### 2.1 Functional Testing

Verify that:
- Navigation links open the correct sections.
- All three language buttons work.
- Language changes update the website content.
- The selected language is saved in localStorage.
- External GitHub links open correctly.
- Mobile navigation works.

### 2.2 Responsive Testing

Check the website at:
- Desktop: 1366px width.
- Tablet: 768px width.
- Mobile: 375px width.

Verify that:
- No horizontal scrolling occurs.
- Text remains readable.
- Cards fit the screen.
- Navigation remains accessible.
- Buttons are easy to use.

### 2.3 Security and Privacy Testing

Check that:
- No passwords or API keys are present in public files.
- No personal phone number is published.
- Private academic documents are not exposed.
- External links use HTTPS.
- No unnecessary personal information is displayed.

## 3. Test Environment

| Item | Environment |
|---|---|
| Operating System | Windows |
| Browser | Google Chrome |
| Website | Personal Portfolio Website |
| Source Repository | GitHub |
| Development Platform | Bolt.new |
| Languages | Kazakh, Russian, English |
| Target Mobile Width | 375px |

## 4. Functional Test Cases

The following tests cover the acceptance criteria defined in `01_requirements.md`.

| Test ID | Acceptance Criteria | Test Description |
|---|---|---|
| T-01 | AC-01 | Verify Kazakh language selection |
| T-02 | AC-02 | Verify Russian and English language selection and HTML lang attribute |
| T-03 | AC-03 | Verify personal introduction information |
| T-04 | AC-04 | Verify mobile introduction readability |
| T-05 | AC-05 | Verify KBTU education information |
| T-06 | AC-06 | Verify previous school and graduation year |
| T-07 | AC-07 | Verify selected coursework categories |
| T-08 | AC-08 | Verify that no fabricated grades or achievements are displayed |
| T-09 | AC-09 | Verify OpenAir KZ project description |
| T-10 | AC-10 | Verify GitHub repository link |
| T-11 | AC-11 | Verify university email in Contact |
| T-12 | AC-12 | Verify Privacy section content |

## 5. Additional Quality Tests

Additional checks should cover:

- Mobile navigation menu.
- Website appearance on tablet.
- Website appearance on desktop.
- Browser refresh and language preference persistence.
- Image alternative text.
- Missing assets and broken links.
- HTTPS availability after deployment.

## 6. Manual Testing

Manual testing should include at least one additional person.

The tester should:
1. Open the website.
2. Navigate through all main sections.
3. Switch between Kazakh, Russian and English.
4. Open the OpenAir KZ GitHub link.
5. Check the mobile layout.
6. Report any confusing navigation or display problems.

The tester's actual feedback should be recorded after the test.

## 7. Defect Management

Any discovered defect should be recorded with:
- Test ID.
- Description of the problem.
- Expected behavior.
- Actual behavior.
- Correction made.
- Retest result.

A defect should only be marked as fixed after verification.

## 8. Test Evidence

Screenshots and other testing evidence will be stored in:

`docs/evidence/`

Evidence should include:
- Language switching.
- Desktop layout.
- Mobile layout.
- Education and coursework.
- OpenAir KZ project.
- Contact and Privacy sections.
- Relevant test results.

## 9. Testing Limitations

The website is a static frontend application.

It does not currently use user authentication, server-side processing or a private database.

Some testing activities depend on the final deployed website and must be repeated after hosting.

## 10. Conclusion

Testing is necessary to ensure that the portfolio website is functional, accessible, responsive and safe for public presentation.

Only tests that have actually been executed should be recorded as PASS or FAIL in the test results file.
