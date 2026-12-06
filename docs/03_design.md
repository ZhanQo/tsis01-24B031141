# 03 — Software Design and Architecture

## 1. Design Overview

The Personal Portfolio Website is designed as a single-page, responsive website.

The main goal is to present the student's educational background, selected coursework, interests, projects and career plans in a clear and professional way.

The interface uses a light minimalist visual style with:
- White and light-grey backgrounds.
- Blue accent colors.
- Rounded content cards.
- Consistent typography.
- Simple icons.
- Responsive layouts.

## 2. System Architecture

The website uses a static client-side architecture.

### Main Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Styling and responsive layout |
| JavaScript | Interactions and language switching |
| localStorage | Saving the selected language |
| GitHub | Source code repository |
| InfinityFree | Planned website hosting |

### Architecture Description

The website does not require a backend or database.

The browser loads the HTML document, applies CSS styles and executes JavaScript functionality.

JavaScript manages language selection, navigation interactions and the selected language preference.

The selected language is stored in the browser's localStorage so that it can be restored during a later visit.

## 3. Sitemap

The website follows a single-page structure.

Main navigation:

1. Home
2. Education
3. Selected Coursework
4. Activities & Interests
5. Projects
6. Future Plans
7. Contact
8. Privacy

The language selector provides three options:
- Kazakh (KK)
- Russian (RU)
- English (EN)

Each navigation item links to its corresponding section on the page.

## 4. Page and Component Structure

| Component | Responsibility |
|---|---|
| Header | Branding, navigation and language selector |
| Hero | Personal introduction |
| Education | School and university background |
| Selected Coursework | Selected academic subjects |
| Activities | Personal interests and hobbies |
| Projects | OpenAir KZ presentation |
| Future Plans | Career goals |
| Contact | Professional email |
| Privacy | Privacy statement |
| Footer | Closing information and navigation |

## 5. Navigation Design

The desktop layout uses a horizontal navigation bar with visible language buttons.

The mobile layout uses a compact navigation menu with a menu button.

Navigation links lead to the corresponding sections of the same page.

The language selector remains available on desktop and mobile layouts.

## 6. Multilingual Design

The website supports Kazakh, Russian and English.

Language switching is implemented using JavaScript.

The language buttons use the following identifiers:
- data-testid="lang-kk"
- data-testid="lang-ru"
- data-testid="lang-en"

When a visitor selects a language:
1. The selected language is applied to the website.
2. The HTML lang attribute is updated.
3. The selected language is saved in localStorage.
4. The website restores the saved language on a later visit.

The supported HTML language values are kk, ru and en.

## 7. Desktop and Mobile Wireframes

### Desktop Layout

The desktop design uses:
- A horizontal header.
- A prominent introduction section.
- Multi-column content cards where appropriate.
- A clear section hierarchy.
- A structured footer.

### Mobile Layout

The mobile design uses:
- A compact header.
- A collapsible navigation menu.
- A vertically stacked content layout.
- Single-column cards where necessary.
- Readable typography and accessible buttons.

The design target includes a screen width of 375 pixels without horizontal scrolling.

## 8. Design Decisions and Trade-offs

### Decision 1: Single-page architecture

**Chosen approach:** Use one HTML page with separate content sections.

**Advantages:**
- Simple navigation.
- Easy maintenance.
- No additional page loading.
- Suitable for a personal portfolio.

**Trade-off:**
- The HTML document becomes longer as content increases.
- Individual sections do not have separate page URLs.

### Decision 2: localStorage for language preference

**Chosen approach:** Save the selected language in browser localStorage.

**Advantages:**
- The language preference remains available after refreshing the page.
- No backend or database is required.
- Simple implementation.

**Trade-off:**
- The preference is stored only in the current browser.
- It is not synchronized between different devices.

### Decision 3: Responsive card-based layout

**Chosen approach:** Use flexible CSS layouts and cards.

**Advantages:**
- Consistent visual presentation.
- Easy adaptation to different screen sizes.
- Clear grouping of information.

**Trade-off:**
- Some desktop layouts must become vertically stacked on smaller screens.

## 9. Design Artifacts

The following editable design sources are maintained in the repository:

- docs/diagrams/sitemap.mmd
- docs/diagrams/desktop-wireframe.mmd
- docs/diagrams/mobile-wireframe.mmd
- docs/diagrams/use-case.puml
- docs/diagrams/component-diagram.puml

These artifacts describe the website structure, navigation, layouts, user interactions and technical components.

## 10. Conclusion

The selected architecture keeps the website simple, lightweight and maintainable.

The combination of HTML, CSS and JavaScript provides the required functionality without unnecessary backend complexity.

The responsive design and multilingual approach support the main requirements of the project.
