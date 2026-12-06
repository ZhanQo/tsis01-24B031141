# 01 — Requirements Baseline and Agile Plan

## 1. Project Overview

**Project Name:** Personal Portfolio Website

**University:** Kazakh-British Technical University (KBTU)

**Major:** ВТиПО

**Academic Year**: Third-year student

**Project Description:**

The project is a multilingual personal portfolio website that presents the student's educational background, selected coursework, interests, projects and future career goals.

The website supports Kazakh, Russian and English and is designed for desktop and mobile devices.

## 2. Target Audience

- University students and classmates.
- Teachers and academic staff.
- Recruiters and potential employers.
- People interested in software development.

## 3. User Goals

Visitors should be able to:
- Learn about the student's education.
- Explore selected university subjects.
- Discover personal interests and activities.
- View the OpenAir KZ project.
- Understand future career goals.
- Find professional contact information.
- Switch between three languages.

## 4. Project Scope

### Included
- Personal introduction.
- Education section.
- Selected coursework.
- Activities and interests.
- OpenAir KZ project presentation.
- Future career plans.
- Contact information.
- Privacy statement.
- Three-language support.
- Responsive navigation and layout.

### Excluded
- User authentication.
- Database functionality.
- Online payments.
- Private student documents.
- Publication of sensitive personal information.

## 5. Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | The website must support Kazakh, Russian and English. |
| FR-02 | Visitors must be able to switch languages. |
| FR-03 | The homepage must display a personal introduction. |
| FR-04 | The website must present the student's education. |
| FR-05 | The website must display selected coursework and interests. |
| FR-06 | The website must present the OpenAir KZ project. |
| FR-07 | The website must display future career plans and contact information. |
| FR-08 | The website must provide accessible navigation and a privacy statement. |

## 6. Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-01 | The website must be responsive on desktop, tablet and mobile devices. |
| NFR-02 | The interface must be simple and easy to navigate. |
| NFR-03 | Essential content must be translated into all three languages. |
| NFR-04 | The website must avoid exposing sensitive personal information. |
| NFR-05 | The website must use semantic HTML and accessible controls. |
| NFR-06 | The code must be organized and maintainable. |

## 7. User Stories and Acceptance Criteria

### US-01: Language Selection
**Priority:** High

As a visitor, I want to change the website language so that I can read content in my preferred language.

- AC-01: Given the homepage is open, when I select Kazakh, then the content is displayed in Kazakh.
- AC-02: Given the homepage is open, when I select Russian or English, then the selected language is displayed and the HTML language attribute is updated.

### US-02: Personal Introduction
**Priority:** High

As a visitor, I want to see a personal introduction so that I can understand who the website belongs to.

- AC-03: Given the homepage is open, when I view the introduction, then I can see the student's major and interests.
- AC-04: Given I open the website on a mobile device, then the introduction remains readable.

### US-03: Education
**Priority:** High

As a visitor, I want to explore education information so that I can understand the student's academic background.

- AC-05: Given I open the Education section, then I can see KBTU and the student's major.
- AC-06: Given I view the education history, then I can see the previous school and graduation year.

### US-04: Selected Coursework
**Priority:** High

As a visitor, I want to view selected coursework so that I can understand the student's academic interests.

- AC-07: Given I open Selected Coursework, then I can see subjects organized into categories.
- AC-08: Given I view the coursework, then the website does not display fabricated grades or achievements.

### US-05: Projects
**Priority:** High

As a visitor, I want to explore OpenAir KZ so that I can understand the student's project experience.

- AC-09: Given I open Projects, then I can see the OpenAir KZ description.
- AC-10: Given I select the GitHub project link, then the project repository opens.

### US-06: Contact and Privacy
**Priority:** Medium

As a visitor, I want to find professional contact information and understand the privacy policy.

- AC-11: Given I open Contact, then I can find the university email address.
- AC-12: Given I open Privacy, then I can read what personal information is excluded from publication.

## 8. Prioritized Agile Backlog

### Iteration 1 — Website Foundation

| Task | Priority |
|---|---|
| Create homepage and introduction | High |
| Implement education section | High |
| Add selected coursework | High |
| Add activities and interests | High |
| Create OpenAir KZ project section | High |
| Implement responsive design | High |

### Iteration 2 — Functionality and Quality

| Task | Priority |
|---|---|
| Implement three-language support | High |
| Add contact and privacy sections | High |
| Verify translations | High |
| Test mobile navigation | High |
| Check accessibility | Medium |
| Review performance and code quality | Medium |

## 9. Constraints

- Individual project development.
- AI-assisted coding using Bolt.new.
- Three required languages.
- Free InfinityFree hosting.
- No paid hosting or domain.
- No fabricated personal information.
- Compatibility with mobile and desktop browsers.

## 10. Project Risks

| Risk | Mitigation |
|---|---|
| AI-generated code errors | Review and test the source code |
| Translation inconsistencies | Verify all three languages |
| Mobile layout problems | Test at different screen widths |
| Privacy exposure | Exclude sensitive personal information |
| Hosting problems | Test the deployed HTTPS website |

## 11. Definition of Success

The project is successful when:
- All required website sections are available.
- Language switching works correctly.
- The layout is responsive.
- Essential links work correctly.
- The website is deployed through an HTTPS InfinityFree subdomain.
- Required documentation and testing evidence are provided.
