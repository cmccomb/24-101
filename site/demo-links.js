const siteRoot = new URL('./', import.meta.url);

export function demoPath(collection, id) {
  return `${collection}/${id}/`;
}

export function demoURL(collection, id, parameters) {
  const url = new URL(demoPath(collection, id), siteRoot);
  if (parameters?.size) url.search = parameters.toString();
  return url;
}

export function demoLocation(collection, address = location) {
  const folder = new URL(`${collection}/`, siteRoot).pathname;
  const route = address.pathname.startsWith(folder) ? address.pathname.slice(folder.length) : '';
  const [id] = route.split('/');
  if (id && id !== 'index.html') {
    return { id, parameters: new URLSearchParams(address.search) };
  }

  const [legacyId, legacyParameters] = address.hash.slice(1).split('?');
  return { id: legacyId, parameters: new URLSearchParams(legacyParameters) };
}

export function isPlainClick(event) {
  return event.button === 0 && !event.defaultPrevented &&
    !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey;
}
