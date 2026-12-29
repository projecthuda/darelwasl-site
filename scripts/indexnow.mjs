/**
 * Tells Bing and the other IndexNow search engines which pages exist or changed.
 * Run it by hand after a release on the live domain, never for the preview:
 *
 *   node scripts/indexnow.mjs            every page in the live sitemap
 *   node scripts/indexnow.mjs --dry-run  only list them
 *
 * The key is public by design: the search engine fetches https://waslarabia.com/<key>.txt to check
 * that the request comes from the site's owner. Google does not use IndexNow; it reads the sitemap.
 */
const HOST = "waslarabia.com";
const KEY = "b69714501bae17de792b103839009df6";

const read = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.text();
};

const sitemap = await read(`https://${HOST}/sitemap.xml`);
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error("The live sitemap lists no pages.");
if (process.argv.includes("--dry-run")) {
  console.log(urlList.join("\n"));
} else {
  const keyFile = (await read(`https://${HOST}/${KEY}.txt`)).trim();
  if (keyFile !== KEY) throw new Error("The key file on the live site does not match.");
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  console.log(`${urlList.length} pages sent, answer ${res.status}`);
}
