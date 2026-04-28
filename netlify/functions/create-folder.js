import crypto from "crypto";

const CORS = {
  "Access-Control-Allow-Origin":  "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type":                 "application/json",
};

function makeJWT(email, privateKey) {
  const now = Math.floor(Date.now() / 1000);
  const header  = Buffer.from(JSON.stringify({ alg:"RS256", typ:"JWT" })).toString("base64url");
  const payload = Buffer.from(JSON.stringify({
    iss:   email,
    scope: "https://www.googleapis.com/auth/drive",
    aud:   "https://oauth2.googleapis.com/token",
    exp:   now + 3600,
    iat:   now,
  })).toString("base64url");
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(`${header}.${payload}`);
  const sig = signer.sign(privateKey, "base64url");
  return `${header}.${payload}.${sig}`;
}

async function getToken() {
  const email      = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = (process.env.GOOGLE_PRIVATE_KEY || "").replace(/\\n/g, "\n");
  const jwt = makeJWT(email, privateKey);
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method:  "POST",
    headers: { "Content-Type":"application/x-www-form-urlencoded" },
    body:    new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion:  jwt,
    }),
  });
  const data = await res.json();
  if (!data.access_token) throw new Error(`Auth failed: ${JSON.stringify(data)}`);
  return data.access_token;
}

async function drivePost(path, body, token) {
  const res = await fetch(`https://www.googleapis.com/drive/v3/${path}`, {
    method:  "POST",
    headers: { Authorization:`Bearer ${token}`, "Content-Type":"application/json" },
    body:    JSON.stringify(body),
  });
  return res.json();
}

async function driveList(q, token) {
  const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)`;
  const res = await fetch(url, { headers:{ Authorization:`Bearer ${token}` } });
  return res.json();
}

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return { statusCode:204, headers:CORS };
  if (event.httpMethod !== "POST")
    return { statusCode:405, headers:CORS, body:JSON.stringify({ error:"Method not allowed" }) };

  try {
    const { folderName } = JSON.parse(event.body);
    if (!folderName) throw new Error("folderName is required");

    const token = await getToken();

    let rootId = process.env.GOOGLE_ROOT_FOLDER_ID || null;

    if (!rootId) {
      const search = await driveList(
        `name='Mortgage Client Documents' and mimeType='application/vnd.google-apps.folder' and trashed=false`,
        token
      );
      if (search.files?.length > 0) {
        rootId = search.files[0].id;
      } else {
        const created = await drivePost("files", {
          name:     "Mortgage Client Documents",
          mimeType: "application/vnd.google-apps.folder",
        }, token);
        rootId = created.id;
      }
    }

    const sub = await drivePost("files", {
      name:     folderName,
      mimeType: "application/vnd.google-apps.folder",
      parents:  [rootId],
    }, token);

    if (!sub.id) throw new Error(`Folder creation failed: ${JSON.stringify(sub)}`);

    return {
      statusCode: 200,
      headers:    CORS,
      body:       JSON.stringify({ folderId: sub.id, folderName: sub.name }),
    };
  } catch (err) {
    console.error("[create-folder]", err);
    return { statusCode:500, headers:CORS, body:JSON.stringify({ error:err.message }) };
  }
};
