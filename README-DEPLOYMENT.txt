BTI Elevators - Updated cPanel Deployment
===========================================

PACKAGE CONTENTS
- Website files are at the ZIP root.
- .htaccess adds 301 redirects for the four legacy PHP URLs:
  /index.php -> /
  /material-handling.php -> /material-handling.html
  /hydraulic-stacture-elevators.php -> /hydraulic-stacture-elevators.html
  /home-hydraulic-lift.php -> /home-hydraulic-lift.html

DEPLOYMENT
1. Take a complete backup of the current public_html folder.
2. Upload this ZIP to cPanel File Manager.
3. Extract it directly inside public_html (not inside another folder).
4. Confirm index.html, assets/, products/, services/, and .htaccess
   are directly inside public_html.
5. Do not delete existing form PHP files (consultation.php and mail_php.php).
6. Test the homepage, the three HTML pages, and all four old PHP URLs.

IMPORTANT
This package fixes the missing legacy URL mappings in the supplied source.
It cannot by itself prove or fix Cloudflare's reported 403 responses. After
deployment, check Cloudflare Security Events and Google Search Console for
the exact URLs that still return 403. Do not disable Cloudflare security
or broadly allow requests based only on a User-Agent string.
