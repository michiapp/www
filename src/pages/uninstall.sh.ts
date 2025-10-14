const githubUrl = 'https://raw.githubusercontent.com/michiapp/michi/main/scripts/uninstall.sh';

export async function GET() {

  const res = await fetch(githubUrl);
  if (!res.ok) {
    return new Response("Failed to fetch install script", { status: 502 });
  }

  const text = await res.text();

  return new Response(text, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
