// Chan truy cap cong khai vao /admin/* (CMS, trang tong quan, dashboard marketing).
// Chi la Cloudflare Pages Function, khong doi gi ben trong site/admin/.
//
// Cach bat: vao Cloudflare Pages -> project -> Settings -> Environment variables,
// them 2 bien (kieu Secret) cho moi moi truong (Production/Preview):
//   ADMIN_USER = ten dang nhap anh chon
//   ADMIN_PASS = mat khau anh chon (du dai, khong trung mat khau noi khac)
// Luu xong, deploy lai (hoac doi 1 dong code) de bien co hieu luc.
//
// Chua dat 2 bien tren -> moi nguoi (ke ca anh) deu bi chan (503), an toan hon la de ho.

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const user = env.ADMIN_USER;
  const pass = env.ADMIN_PASS;

  if (!user || !pass) {
    return new Response(
      "Trang quan tri dang khoa: chua dat ADMIN_USER / ADMIN_PASS trong Cloudflare Pages.",
      { status: 503, headers: { "content-type": "text/plain; charset=utf-8" } }
    );
  }

  const authHeader = request.headers.get("Authorization") || "";
  const [scheme, encoded] = authHeader.split(" ");
  let ok = false;
  if (scheme === "Basic" && encoded) {
    try {
      const decoded = atob(encoded);
      const sep = decoded.indexOf(":");
      const gotUser = sep === -1 ? decoded : decoded.slice(0, sep);
      const gotPass = sep === -1 ? "" : decoded.slice(sep + 1);
      ok = timingSafeEqual(gotUser, user) && timingSafeEqual(gotPass, pass);
    } catch (e) {
      ok = false;
    }
  }

  if (!ok) {
    return new Response("Can dang nhap de xem trang quan tri.", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Quan tri website", charset="UTF-8"',
        "content-type": "text/plain; charset=utf-8",
      },
    });
  }

  return next();
}
