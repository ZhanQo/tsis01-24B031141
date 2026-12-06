# 06 — Deployment and Launch

## 1. Deployment Overview

The Personal Portfolio Website is a static website developed using HTML, CSS and JavaScript.

The deployment target is InfinityFree, a free web hosting platform.

The objective is to make the website publicly accessible through an HTTPS subdomain.

## 2. Hosting Environment

| Item | Configuration |
|---|---|
| Hosting provider | InfinityFree |
| Hosting type | Free web hosting |
| Application type | Static website |
| Main file | index.html |
| Supporting files | style.css, script.js |
| Deployment method | InfinityFree File Manager |
| Protocol | HTTPS |
| Backend | Not required |
| Database | Not required |

## 3. Deployment Procedure

The planned deployment process consists of the following steps:

1. Create an InfinityFree account.
2. Register a free subdomain.
3. Open the hosting Control Panel.
4. Open the File Manager.
5. Navigate to the `htdocs` directory.
6. Upload the website files from the repository's `src` directory.
7. Ensure that `index.html` is located directly inside `htdocs`.
8. Enable and verify HTTPS for the subdomain.
9. Open the public website URL.
10. Check the website functionality after deployment.

Hosting credentials must never be stored in the public GitHub repository.

## 4. Release Information

| Field | Value |
|---|---|
| Website URL | To be added after deployment |
| Hosting provider | InfinityFree |
| Release version | v1.0 |
| Final commit SHA | To be added |
| Deployment date | To be added |
| HTTPS status | Pending verification |

## 5. Post-Deployment Testing

After deployment, the following checks must be performed:

| Test | Expected Result | Status |
|---|---|---|
| Open website URL | Website loads successfully | Pending |
| HTTPS connection | Secure HTTPS connection works | Pending |
| Kazakh language | All relevant content is translated | Pending |
| Russian language | All relevant content is translated | Pending |
| English language | All relevant content is translated | Pending |
| Desktop layout | Sections display correctly | Pending |
| Mobile layout | No horizontal scrolling at 375px | Pending |
| Navigation | All navigation links work | Pending |
| Project link | OpenAir KZ GitHub opens correctly | Pending |
| Contact | University email is displayed | Pending |
| Assets | No missing CSS, JavaScript or images | Pending |

## 6. Launch Evidence

The following evidence will be collected after deployment:

- Screenshot of the public website homepage.
- Screenshot showing the HTTPS address.
- Screenshot of the website in Kazakh.
- Screenshot of the website in Russian.
- Screenshot of the website in English.
- Screenshot of the mobile version.
- Screenshot of the deployed OpenAir KZ project section.

Evidence will be stored in `docs/evidence/`.

## 7. Known Limitations

- The website is a static frontend application.
- There is no backend or database.
- Language preferences are stored locally in the browser.
- Website availability depends on the free hosting provider.
- Hosting limitations may affect deployment and performance.

## 8. Release Management

The final release will be identified using Git tag `v1.0`.

The release commit SHA will be recorded for submission.

The public GitHub repository will preserve the source code and project documentation.

## 9. Conclusion

Deployment will make the Personal Portfolio Website accessible to visitors through a public HTTPS URL.

Post-deployment testing is necessary to confirm that the hosted version behaves correctly on desktop and mobile devices and supports all three languages.
