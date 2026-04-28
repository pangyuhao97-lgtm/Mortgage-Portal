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

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return { statusCode:204, headers:CORS };
  if (event.httpMethod !== "POST")
    return { statusCode:405, headers:CORS, body:JSON.stringify({ error:"Method not allowed" }) };

  try {
    const { folderId, fileName, mimeType, fileData } = JSON.parse(event.body);
    if (!folderId || !fileName || !fileData) throw new Error("Missing required fields");

    const token    = await getToken();
    const mime     = mimeType || "application/octet-stream";
    const boundary = `boundary_${Date.now()}`;

    // Multipart upload: metadata + base64 file content
    const body = [
      `--${boundary}`,
      "Content-Type: application/json; charset=UTF-8",
      "",
      JSON.stringify({ name: fileName, parents: [folderId] }),
      "",
      `--${boundary}`,
      `Content-Type: ${mime}`,
      "Content-Transfer-Encoding: base64",
      "",
      fileData,
      `--${boundary}--`,
    ].join("\r\n");

    const res = await fetch(
      "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name",
      {
        method:  "POST",
        headers: {
          Authorization:  `Bearer ${token}`,
          "Content-Type": `multipart/related; boundary=${boundary}`,
        },
        body,
      }
    );

    const data = await res.json();
    if (!data.id) throw new Error(`Upload failed: ${JSON.stringify(data)}`);

    return {
      statusCode: 200,
      headers:    CORS,
      body:       JSON.stringify({ fileId: data.id, fileName: data.name }),
    };
  } catch (err) {
    console.error("[upload-file]", err);
    return { statusCode:500, headers:CORS, body:JSON.stringify({ error:err.message }) };
  }
};
