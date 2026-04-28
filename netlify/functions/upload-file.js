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

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return { statusCode:204, headers:CORS };
  if (event.httpMethod !== "POST")
    return { statusCode:405, headers:CORS, body:JSON.stringify({ error:"Method not allowed" }) };

  try {
    const { folderId, fileName, mimeType, fileData } = JSON.parse(event.body);
    if (!folderId || !fileName || !fileData) throw new Error("Missing required fields");

    const token      = await getToken();
    const mime       = mimeType || "application/octet-stream";
    const boundary   = `boundary_${Date.now()}`;
    const fileBuffer = Buffer.from(fileData, "base64");

    const metaJson = JSON.stringify({ name: fileName, parents: [folderId] });
    const partOne  = Buffer.from(
      `--${boundary}\r\n` +
      `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
      `${metaJson}\r\n` +
      `--${boundary}\r\n` +
      `Content-Type: ${mime}\r\n\r\n`
    );
    const partTwo = Buffer.from(`\r\n--${boundary}--`);
    const body    = Buffer.concat([partOne, fileBuffer, partTwo]);

    console.log(`[upload-file] Uploading "${fileName}" (${fileBuffer.length} bytes)`);

    const res = await fetch(
      "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name",
      {
        method:  "POST",
        headers: {
          Authorization:    `Bearer ${token}`,
          "Content-Type":   `multipart/related; boundary=${boundary}`,
          "Content-Length": String(body.length),
        },
        body,
      }
    );

    const data = await res.json();
    console.log(`[upload-file] Response:`, JSON.stringify(data));
    if (!data.id) throw new Error(`Drive rejected upload: ${JSON.stringify(data)}`);

    return {
      statusCode: 200,
      headers:    CORS,
      body:       JSON.stringify({ fileId: data.id, fileName: data.name }),
    };
  } catch (err) {
    console.error("[upload-file] ERROR:", err.message);
    return { statusCode:500, headers:CORS, body:JSON.stringify({ error:err.message }) };
  }
};
