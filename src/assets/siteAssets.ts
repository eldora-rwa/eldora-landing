const siteAssetUrls = import.meta.glob<string>("./site/*", {
  eager: true,
  import: "default",
  query: "?url",
});

export function siteAsset(fileName: string): string {
  const url = siteAssetUrls[`./site/${fileName}`];

  if (!url) {
    throw new Error(`Unknown site asset: ${fileName}`);
  }

  return url;
}
