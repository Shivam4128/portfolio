# Contact form email setup (EmailJS)

When someone submits the contact form, the site sends two emails through [EmailJS](https://www.emailjs.com):

- a notification to the site owner with the enquiry details
- a confirmation to the visitor

The code is already in place (`src/lib/contact.ts`, `sendContactEmails`). It stays inactive until the four environment variables below are set.

## Steps

1. **Create an account** at <https://dashboard.emailjs.com>. The free plan is enough for a portfolio.

2. **Add an email service.** Email Services → Add New Service → Gmail (or another provider), and connect the inbox that should send the mail. Copy the **Service ID**.

3. **Create the "notify me" template.** Email Templates → Create New Template:
    - To Email: your own address
    - Reply To: `{{email}}`
    - Subject: for example `New portfolio enquiry from {{name}}`
    - Body: use any of the variables listed below
    - Copy the **Template ID**.

4. **Create the "confirmation to visitor" template:**
    - To Email: `{{email}}`
    - Subject: for example `Thanks for reaching out, {{name}}`
    - Body: a short acknowledgement, optionally quoting `{{note}}`
    - Copy the **Template ID**.

5. **Copy the Public Key** from Account → General.
   Use only the public key. The private key must never be added to this repository.

6. **Fill in `.env`** in the project root (it is gitignored):

    ```
    VITE_EMAILJS_SERVICE_ID=<from step 2>
    VITE_EMAILJS_PUBLIC_KEY=<from step 5>
    VITE_EMAILJS_NOTIFY_TEMPLATE_ID=<from step 3>
    VITE_EMAILJS_CONFIRM_TEMPLATE_ID=<from step 4>
    ```

7. **Restart the dev server.** Vite reads `.env` only at start. Then submit the form on the About page with an address you can check.

8. **Add the same four variables in Vercel:** Project → Settings → Environment Variables, then redeploy. The deployed site does not see your local `.env`.

9. **Restrict the domain (recommended).** In EmailJS, Account → Security, limit requests to the site's domain so the public key cannot be used from elsewhere.

## Template variables

Both templates receive the same variables:

| Variable             | Contents                                   |
| -------------------- | ------------------------------------------ |
| `{{name}}`           | Visitor's name                             |
| `{{email}}`          | Visitor's email                            |
| `{{contact_number}}` | Country code and number, or "Not provided" |
| `{{note}}`           | Their message                              |
| `{{submitted_at}}`   | Date and time in IST                       |
| `{{page_url}}`       | Page the form was sent from                |

## How the form decides success

Email is optional. The Supabase save decides the outcome: as soon as the note is saved the visitor sees success, and the emails are sent in the background without being waited on. A slow, failing or unconfigured email service never delays or fails a submission. Only if the save itself fails does the form wait for the email result, and it still shows success if the notification email reached the owner.

## Troubleshooting

- **No emails, no error:** one of the four variables is empty, or the dev server was not restarted.
- **Owner email arrives, visitor email does not:** the confirmation template's To Email is not set to `{{email}}`.
- **Works locally, not on the deployed site:** the variables are missing in Vercel, or the domain restriction in EmailJS does not include the deployed domain.
