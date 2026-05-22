// background.js

function isSafeShopUrl(url) {
    try {
        const { protocol, hostname } = new URL(url);
        if (protocol !== 'https:' && protocol !== 'http:') return false;
        if (hostname === 'api.clerk.io') return true;
        return SHOPS.some(shop => hostname.endsWith(shop.domain));
    } catch { return false; }
}

browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    // Handle GetRuleList request
    if (message === "GetRuleList") {
        sendResponse([{}]);
        return true;
    }

    // Handle GetTabUrl request
    if (message === "GetTabUrl") {
        if (sender.tab) sendResponse(sender.tab.url);
        return true;
    }

    // Handle findPrice action (desktop) and fetchUrl action (mobile) — same logic
    if (message.action === 'findPrice' || message.action === 'fetchUrl') {
        if (!isSafeShopUrl(message.url)) {
            sendResponse({ html: null, url: message.url });
            return true;
        }
        fetch(message.url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:125.0) Gecko/20100101 Firefox/125.0',
                'Accept-Language': 'da-DK,da;q=0.9,en-US;q=0.8,en;q=0.7',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Upgrade-Insecure-Requests': '1'
            },
            signal: AbortSignal.timeout(10000)
        })
            .then(response => {
                console.log(`[PP fetch] ${message.url.substring(0, 80)} → ${response.status}`);
                return response.text();
            })
            .then(html => sendResponse({ html, url: message.url }))
            .catch(e => {
                console.warn(`[PP fetch] failed: ${message.url.substring(0, 80)} — ${e.message}`);
                sendResponse({ html: null, url: message.url });
            });
        return true;
    }

    // Handle anonymous click stats — no IP, no user data sent or stored
    if (message.action === 'trackClickAnon') {
        const { gtin, shop, price_dkk, url, name } = message.data || {};
        fetch('https://pedalpricer.cc/api/event/click', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ gtin, shop, price_dkk, url, name }),
            signal: AbortSignal.timeout(5000)
        }).catch(() => {}); // fire-and-forget
        return false;
    }

    // Open extension popup from content script
    if (message.action === 'openPopup') {
        browser.browserAction.openPopup().catch(() => {});
        return false;
    }

    // Handle badge update from content script
    if (message.action === 'setBadge') {
        const text = message.count > 0 ? message.count.toString() : '';
        browser.browserAction.setBadgeText({ text, tabId: sender.tab?.id });
        if (message.count > 0) {
            browser.browserAction.setBadgeBackgroundColor({ color: '#4caf50', tabId: sender.tab?.id });
        }
        return false;
    }

    // Handle openTabs action (from cart widget in content script)
    if (message.action === 'openTabs') {
        const safeUrls = (message.urls || []).filter(isSafeShopUrl);
        safeUrls.forEach((url, i) => {
            browser.tabs.create({ url, active: i === safeUrls.length - 1 });
        });
        return false;
    }

    // Handle shopsUpdated action — broadcast to all tabs
    if (message.action === 'shopsUpdated') {
        browser.tabs.query({}).then(tabs => {
            tabs.forEach(tab => {
                browser.tabs.sendMessage(tab.id, {
                    action: 'shopsUpdated',
                    enabledShops: message.enabledShops
                }).catch(() => {});
            });
        });
    }
});

// Initialize storage for enabled shops (all enabled by default)
browser.storage.sync.get("enabledShops").then(data => {
    if (!data.enabledShops) {
        const defaultEnabledShops = {};
        SHOPS.forEach(shop => { defaultEnabledShops[shop.domain] = true; });
        browser.storage.sync.set({ enabledShops: defaultEnabledShops });
    }
});
