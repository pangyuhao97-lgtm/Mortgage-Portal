# MortgagePro — Document Portal

A professional client-facing mortgage document collection portal that uploads
directly to your Google Drive. Built with React + Vite + Netlify Functions.

---

## How it works

1. Client visits your Netlify URL
2. Selects nationality → employment profile → enters details → uploads documents
3. On "Submit!", files go directly into your Google Drive under:
   `Mortgage Client Documents / [Client Name] — [Profile] — [Date]`

---

## Step-by-Step Deployment

### STEP 1 — Set up Google Cloud & Service Account

A Service Account lets the app upload to YOUR Google Drive on behalf of any visitor.

1. Go to https://console.cloud.google.com
2. Create a new project (e.g. "MortgagePro")
3. In the left menu → **APIs & Services** → **Enable APIs**
4. Search for **Google Drive API** → click Enable
5. Go to **APIs & Services** → **Credentials**
6. Click **+ Create Credentials** → **Service Account**
   - Name: `mortgage-portal-uploader`
   - Click **Create and Continue** → **Done**
7. Click the service account you just created → **Keys** tab
8. **Add Key** → **Create new key** → **JSON** → Download the file
9. Open the JSON file — you need two values:
   - `client_email`  → this is your `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key`   → this is your `GOOGLE_PRIVATE_KEY`

### STEP 2 — Share your Google Drive folder with the Service Account

The service account needs permission to write to your Drive.

1. Open **Google Drive** in your browser
2. Create a folder called **"Mortgage Client Documents"** (or any name you like)
3. Right-click the folder → **Share**
4. Paste the service account email (e.g. `mortgage-portal-uploader@your-project.iam.gserviceaccount.com`)
5. Set permission to **Editor** → Share
6. Copy the folder ID from the URL:
   `https://drive.google.com/drive/folders/`**`1AbCdEfGhIjKlMnOpQrStUvWxYz`**
   → Save this as `GOOGLE_ROOT_FOLDER_ID`

### STEP 3 — Deploy to Netlify

**Option A: Deploy via Netlify UI (recommended for beginners)**

1. Push this project to a GitHub repository
2. Go to https://app.netlify.com → **Add new site** → **Import from Git**
3. Select your repo → Build settings are auto-detected from `netlify.toml`
4. Click **Deploy site**

**Option B: Deploy via Netlify CLI**

```bash
npm install -g netlify-cli
netlify login
netlify init      # follow prompts
netlify deploy --prod
```

### STEP 4 — Add Environment Variables in Netlify

1. In Netlify dashboard → your site → **Site configuration** → **Environment variables**
2. Add the following variables:

| Key | Value |
|-----|-------|
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | `your-service-account@project.iam.gserviceaccount.com` |
| `GOOGLE_PRIVATE_KEY` | The full private key string from the JSON file (including `-----BEGIN...-----`) |
| `GOOGLE_ROOT_FOLDER_ID` | The folder ID from Step 2 |

> **Important for GOOGLE_PRIVATE_KEY:** Copy the value exactly from the JSON file.
> It should look like: `"-----BEGIN RSA PRIVATE KEY-----\nMIIE...\n-----END RSA PRIVATE KEY-----\n"`
> Keep the `\n` characters — do NOT replace them with actual newlines in the Netlify UI.

3. After adding variables → **Trigger a new deploy** (Deploys tab → Trigger deploy)

### STEP 5 — Share with clients

Your portal is now live at: `https://your-site-name.netlify.app`

- Send this link to clients via WhatsApp, email, or add it to your website
- Every submission creates a new folder in your Google Drive automatically
- You'll see: `Mortgage Client Documents / John Tan — Malaysian Working in SG — 28-04-2026`

---

## Local Development

```bash
npm install
cp .env.example .env.local    # fill in your real credentials
npx netlify dev               # runs frontend + functions together on :8888
```

---

## File size limits

Netlify Functions accept up to **6 MB per request** by default.
Most PDF scans and photos are well under this limit.
If a client has very large files, ask them to compress PDFs before uploading
(e.g. using https://smallpdf.com).

---

## Customisation

- **Branding**: Update the logo name and colour `C.gold` in `src/App.jsx`
- **Add your name/contact**: Edit the success screen in `src/App.jsx` (Step 5 section)
- **Custom domain**: In Netlify → Domain management → Add custom domain

---

## Tech Stack

- **Frontend**: React 18 + Vite 5
- **Backend**: Netlify Serverless Functions (Node.js)
- **Storage**: Google Drive API v3 via Service Account
- **Hosting**: Netlify (free tier supports this fully)
