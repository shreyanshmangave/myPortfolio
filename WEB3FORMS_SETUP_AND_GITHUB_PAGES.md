# Web3Forms + GitHub Pages: one-time setup

This portfolio is already coded for **Web3Forms**, a form backend that works with GitHub Pages static websites.

## 1. Create your free Web3Forms access key

1. Open `https://web3forms.com/`.
2. Enter the delivery email: `shreyanshmangave11@gmail.com`.
3. Verify the email and copy the Access Key that Web3Forms sends you.

## 2. Paste your key into the website

1. Open `index.html`.
2. Search for this exact text:

```text
PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE
```
3. Replace **only** that placeholder with your Access Key.
4. Save the file.

Example:

```html
<input type="hidden" name="access_key" id="web3formsAccessKey" value="YOUR_REAL_ACCESS_KEY">
```

The access key is designed to be public in client-side websites. Do not put your Gmail password or any secret API key in this project.

## 3. Test locally

Open `index.html` in a browser, submit a test message, and check `shreyanshmangave11@gmail.com`. Check Promotions, Updates, and Spam once if the first email is not visible immediately.

## 4. Publish on GitHub Pages

1. Create a new GitHub repository.
2. Upload every file and folder from this project. Keep `index.html` in the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. Open the published GitHub Pages URL and submit another test message.

## Form behavior

- Website host: GitHub Pages
- Email provider: Web3Forms
- Delivery address: configured when you create your Web3Forms access key
- No PHP, Node.js server, or Netlify-only feature is required.

## Important

The button cannot deliver a real email until you add your own Web3Forms Access Key. This is required because only the inbox owner can authorize a third-party service to send form messages to that inbox.
