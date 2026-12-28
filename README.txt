YOGAKIDS BRIGHT CLOUD THEME WEBSITE
===================================

Files: index.html, about.html, services.html, gallery.html, contact.html
Shared parts: partials/header.html and partials/footer.html
Styles: css/style.css | Interactions: js/script.js

RUN ON MAC / VS CODE
1. Extract yogakids-bright-cloud.zip
2. Open the extracted yogakids-bright folder in VS Code.
3. Open Terminal in VS Code and run:

   cd ~/Downloads/yogakids-bright
   python3 -m http.server 8000

4. Open http://localhost:8000

Important: run through a local server, not by double-clicking the HTML files, because the shared header/footer are loaded with fetch().

ADMISSION MODAL
The header and footer are shared partial files. Clicking Admission Enquiry opens the glass-effect form as an overlay on the current page. It does not navigate away. Close with X, click outside or press Escape.

BEFORE PUBLISHING
- Replace sample images with real YogaKids photographs.
- Add founder name/story, actual teacher profiles and verified experience figure.
- Confirm class age eligibility, CBSE affiliation/recognition wording, timings and facilities. Do not claim CBSE affiliation unless officially applicable.
- Replace phone, email, address and WhatsApp details.
- Replace map with the exact school location.
- Add images/yogakids-school-video.mp4 for the gallery video or replace the video source.
- Connect enquiry forms to an actual backend, email or form service. The current form only shows demo feedback and does not transmit submissions.
- Replace the sample testimonial with a real parent review and permission.
