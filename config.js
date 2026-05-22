/* config.js */
// Exchange rates — update as needed or fetch dynamically
const EXCHANGE_RATES = {
    EUR_TO_DKK: 7.45,
    EUR_TO_GBP: 0.86,
    EUR_TO_USD: 1.08
};

// Add one entry per shop you want to compare prices from.
// The extension searches each shop for the product GTIN (barcode) and extracts the price.
//
// Required fields:
//   name            — display name shown in the widget
//   domain          — used to match the current page and the shop search result URL
//   url             — search URL; the GTIN is appended automatically
//   priceSelector   — CSS selector that picks the price element on the result page
//   defaultCurrency — 'EUR' | 'DKK' | 'GBP' | 'USD'
//
// Optional fields:
//   extensionOnly   — true: skip server-side fetching (for bot-protected shops)
//   timeout         — per-shop fetch timeout in ms (default 7000)
//   vatMultiplier   — multiply fetched price by this (e.g. 1.19 for German 19% VAT)
//   urlSuffix       — string appended after the GTIN in the search URL
//   shopifySearch   — true: parse Shopify Storefront Search JSON response
//   clerkSearch     — true: parse Clerk.io search JSON response
//   inertia         — object: extract price from Inertia.js data-page attribute
//   dataProps       — object: extract price from a JSON data attribute on a DOM element
//   scriptExtract   — object: extract price via regex from inline <script> content
//   nextData        — object: extract price from Next.js __NEXT_DATA__ JSON
const SHOPS = [
    // {
    //     name: 'Example Shop',
    //     domain: 'example.com',
    //     url: 'https://www.example.com/search?q=',
    //     priceSelector: '.price',
    //     defaultCurrency: 'EUR',
    // },
];

// Product info template
const PRODUCT_INFO_TEMPLATE = {
    gtin: [],
    mpn: [],
    shop: { name: '', url: '', domain: '' },
    price: { amount: null, currency: null, rawText: '', source: '' },
    product: { name: null, brand: '', category: '' },
    referrer: { url: '', price: null, timestamp: '' },
    detectedOn: '',
    foundTimestamp: ''
};

/* Export for Node.js or attach to window for browser context */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SHOPS, EXCHANGE_RATES, PRODUCT_INFO_TEMPLATE };
} else if (typeof window !== 'undefined') {
    window.SHOPS = SHOPS;
    window.EXCHANGE_RATES = EXCHANGE_RATES;
    window.PRODUCT_INFO_TEMPLATE = PRODUCT_INFO_TEMPLATE;
}
