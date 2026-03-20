# EmailJS Setup Guide

The contact form is now configured to send real emails! Follow these steps to activate it:

## Step 1: Create an EmailJS Account

1. Go to [EmailJS](https://www.emailjs.com/) and sign up (free tier available)
2. Verify your email address

## Step 2: Set Up Email Service

1. In the EmailJS dashboard, go to **Email Services**
2. Click **Add Service** and select **Gmail** (or your preferred email provider)
3. Connect your email account (e.g., `shreyajain5903@gmail.com`)
4. Copy the **Service ID** (looks like: `service_xxxxx`)

## Step 3: Create Email Template

1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Name it something like "Contact Form"
4. Use this template structure:

```
From: {{from_name}} <{{from_email}}>
Subject: {{subject}}

Message:
{{message}}
```

5. Copy the **Template ID** (looks like: `template_xxxxx`)

## Step 4: Get Public Key

1. Go to **Account** settings
2. Find **Public Key** section
3. Copy your **Public Key** (looks like: `xxxxxxxxxxxxxx`)

## Step 5: Update Contact Form

Edit [src/components/sections/Contact.jsx](src/components/sections/Contact.jsx) and replace:

```javascript
emailjs.init('YOUR_PUBLIC_KEY_HERE') // Line 20

// And in the handleSubmit function, replace:
await emailjs.send(
  'YOUR_SERVICE_ID_HERE',      // Replace with your Service ID
  'YOUR_TEMPLATE_ID_HERE',     // Replace with your Template ID
  templateParams
)
```

## Complete Example

After getting your credentials from EmailJS:

```javascript
// Line 20 - Replace with your Public Key
emailjs.init('abc123def456')

// Line 73-74 - Replace with your IDs
await emailjs.send(
  'service_abc123',    // Your Service ID
  'template_xyz789',   // Your Template ID
  templateParams
)
```

## Testing

1. Start the dev server: `npm run dev`
2. Navigate to the Contact section
3. Fill out the form and submit
4. Check your email - you should receive the message!

## Free Tier Limits

- EmailJS free tier allows **200 emails/month**
- Perfect for a portfolio site
- Upgrade anytime if you need more

## Troubleshooting

**"Failed to send message" error:**
- Check that your Public Key, Service ID, and Template ID are correct
- Ensure your email service is active in EmailJS dashboard
- Check browser console (F12) for detailed error messages

**Email not received:**
- Check spam/junk folder
- Verify the email service is properly connected in EmailJS
- Try a test email from EmailJS dashboard first

**Rate limiting:**
- The form works immediately - no built-in rate limiting yet
- Consider adding it if you expect high traffic
- Check EmailJS docs for advanced features

## Support

- EmailJS Docs: https://www.emailjs.com/docs/
- Contact: support@emailjs.com
