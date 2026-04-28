// Uses OAuth2 refresh token — files are owned by YOU, not a service account

const CORS = {
  "Access-Control-Allow-Origin":  "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type":                 "application/json",
};

async function getToken() {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method:  "POST",
    headers: { "Content-Type":"application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id:     process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
      grant_type:    "refresh_token",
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

    // Find or create root "Mortgage Client Documents" folder
    let rootId = process.env.GOOGLE_ROOT_FOLDER_ID || null;
    if (!rootId) {
      const search = await driveList(
        `name='Mortgage Client Documents' and mimeType='application/vnd.google-apps.folder' and trashed=false`,
        token
      );
      rootId = search.files?.[0]?.id;
      if (!rootId) {
        const created = await drivePost("files", {
          name:     "Mortgage Client Documents",
          mimeType: "application/vnd.google-apps.folder",
        }, token);
        rootId = created.id;
      }
    }

    // Create client subfolder
    const sub = await drivePost("files", {
      name:     folderName,
      mimeType: "application/vnd.google-apps.folder",
      parents:  [rootId],
    }, token);

    if (!sub.id) throw new Error(`Folder creation failed: ${JSON.stringify(sub)}`);
    console.log(`[create-folder] Created: ${sub.name} (${sub.id})`);

    return {
      statusCode: 200,
      headers:    CORS,
      body:       JSON.stringify({ folderId: sub.id, folderName: sub.name }),
    };
  } catch (err) {
    console.error("[create-folder] ERROR:", err.message);
    return { statusCode:500, headers:CORS, body:JSON.stringify({ error:err.message }) };
  }
};
