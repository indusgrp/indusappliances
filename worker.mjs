const RSC_PAGE_RE = /^(.*\/__next\.)([^/]+)\.__PAGE__\.txt$/;

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "indusgroup.co.in") {
      url.hostname = "www.indusgroup.co.in";
      return Response.redirect(url.toString(), 308);
    }

    const match = url.pathname.match(RSC_PAGE_RE);
    if (match) {
      const [, prefix, segments] = match;
      url.pathname = `${prefix}${segments.split(".").join("/")}/__PAGE__.txt`;
      return env.ASSETS.fetch(new Request(url.toString(), request));
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
