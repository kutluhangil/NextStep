// A click reads the current tab once and opens the filled form next to it.
chrome.action.onClicked.addListener(async (tab) => {
  let url = 'https://nextstep.kutluhangil.dev/add';
  try {
    const [{ result }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['capture.js'] });
    if (result) url = result;
  } catch {
    // Chrome does not let extensions read its own pages; the empty form still opens.
  }
  await chrome.tabs.create({ url, index: tab.index + 1 });
});
