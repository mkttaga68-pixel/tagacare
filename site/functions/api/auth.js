// Buoc 1 cua dang nhap GitHub cho Decap CMS (site/admin/, DEC-015).
// Decap mo popup toi /api/auth, ham nay chuyen huong sang trang GitHub xin quyen.
// Can 2 secret GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET dat trong Cloudflare Pages
// (xem production/tai-lieu/huong-dan-quan-tri-cms.md).
// Tham khao cau truc tu i40west/netlify-cms-cloudflare-pages (BSD-3-Clause), them
// cookie "state" de chong gia mao (CSRF) ma ban goc chua co.

export async function onRequest(context) {
  const { request, env } = context;
  const client_id = env.GITHUB_CLIENT_ID;

  if (!client_id) {
    return new Response(
      "Chua dat GITHUB_CLIENT_ID trong Cloudflare Pages. Xem huong-dan-quan-tri-cms.md.",
      { status: 503, headers: { "content-type": "text/plain; charset=utf-8" } }
    );
  }

  try {
    const url = new URL(request.url);
    const state = Array.from(crypto.getRandomValues(new Uint8Array(16)))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    const redirectUrl = new URL("https://github.com/login/oauth/authorize");
    redirectUrl.searchParams.set("client_id", client_id);
    redirectUrl.searchParams.set("redirect_uri", url.origin + "/api/callback");
    redirectUrl.searchParams.set("scope", "repo user");
    redirectUrl.searchParams.set("state", state);

    return new Response(null, {
      status: 302,
      headers: {
        Location: redirectUrl.href,
        "Set-Cookie": `oauth_state=${state}; Max-Age=300; Path=/api; HttpOnly; Secure; SameSite=Lax`,
      },
    });
  } catch (error) {
    return new Response(String(error && error.message ? error.message : error), { status: 500 });
  }
}
