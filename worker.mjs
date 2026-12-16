const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "indusgroup.co.in") {
      url.hostname = "www.indusgroup.co.in";
      return Response.redirect(url.toString(), 308);
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
