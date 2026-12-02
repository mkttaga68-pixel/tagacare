// Buoc 2 cua dang nhap GitHub cho Decap CMS (site/admin/, DEC-015).
// GitHub chuyen huong ve day sau khi anh Minh bam "Authorize". Doi ma (code) lay
// access token, roi gui token ve cho cua so Decap dang mo (popup) bang postMessage,
// dung dinh dang Decap/Netlify CMS doi hoi ("authorization:github:success:...").
// Tham khao i40west/netlify-cms-cloudflare-pages (BSD-3-Clause).

function renderBody(status, content) {
  return `<!doctype html><meta charset="utf-8"><script>
    (function () {
      function receiveMessage(message) {
        window.opener.postMessage(
          'authorization:github:${status}:${JSON.stringify(content)}',
          message.origin
        );
        window.removeEventListener("message", receiveMessage, false);
      }
      window.addEventListener("message", receiveMessage, false);
      window.opener.postMessage("authorizing:github", "*");
    })();
  </script>`;
}

function htmlResponse(body, status) {
  return new Response(body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  const client_id = env.GITHUB_CLIENT_ID;
  const client_secret = env.GITHUB_CLIENT_SECRET;

  if (!client_id || !client_secret) {
    return htmlResponse(
      renderBody("error", { error: "Chua dat GITHUB_CLIENT_ID/GITHUB_CLIENT_SECRET trong Cloudflare Pages." }),
      503
    );
  }

  try {
    const url = new URL(request.url);
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");

    const cookie = request.headers.get("Cookie") || "";
    const match = cookie.match(/(?:^|;\s*)oauth_state=([^;]+)/);
    const expectedState = match ? match[1] : null;
    if (!expectedState || expectedState !== state) {
      return htmlResponse(renderBody("error", { error: "Phien dang nhap khong hop le (state khong khop). Thu dang nhap lai." }), 401);
    }

    const response = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json",
        "user-agent": "tagacare-decap-cms-oauth",
      },
      body: JSON.stringify({ client_id, client_secret, code }),
    });
    const result = await response.json();

    if (result.error) {
      return htmlResponse(renderBody("error", result), 401);
    }

    return htmlResponse(
      renderBody("success", { token: result.access_token, provider: "github" }),
      200
    );
  } catch (error) {
    return htmlResponse(renderBody("error", { error: String(error && error.message ? error.message : error) }), 500);
  }
}
