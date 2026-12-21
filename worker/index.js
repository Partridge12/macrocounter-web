const APEX = "macrocounter.app";
const WWW = "www.macrocounter.app";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = (request.headers.get("host") || url.hostname).split(":")[0].toLowerCase();

    if (host === WWW || url.hostname === WWW) {
      const dest = new URL(request.url);
      dest.protocol = "https:";
      dest.hostname = APEX;
      dest.host = APEX;
      return Response.redirect(dest.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
