
export default {
  async fetch(request) {
    const GITHUB_RAW_URL = "https://raw.githubusercontent.com/eror-wgd/magnus-scanner/refs/heads/main/file.html";

    try {
      const response = await fetch(GITHUB_RAW_URL);

      if (!response.ok) {
        return new Response("GitHub HTML file not found!", {
          status: 502
        });
      }

      const html = await response.text();

      return new Response(html, {
        headers: {
          "Content-Type": "text/html; charset=UTF-8",
          "Cache-Control": "no-store"
        }
      });

    } catch (error) {
      return new Response("Error loading HTML from GitHub", {
        status: 500
      });
    }
  }
};
