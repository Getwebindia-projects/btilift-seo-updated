BTI Lifts cPanel Deployment Package
===================================

1. In cPanel, open File Manager and go to public_html.
2. Back up or remove the default cPanel index file if it exists.
3. Upload the ZIP file created for this package.
4. Select the uploaded ZIP and choose Extract directly inside public_html.
5. Confirm that index.html and the assets folder are directly inside public_html
   (not inside another nested folder).
6. Open your domain in a browser and test the enquiry form.

Form email setup
----------------
The package includes consultation.php and mail_php.php because the website forms
need PHP. Your cPanel hosting account must have PHP enabled and its PHP mail()
function configured. If mail() is disabled by the host, configure SMTP through
your hosting provider or ask them to enable outgoing mail for the domain.

The enquiry recipient configured in the website is btielevators@gmail.com.
