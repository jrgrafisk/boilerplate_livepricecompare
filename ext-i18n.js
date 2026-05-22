/* ext-i18n.js — extension translations (DA/EN) */
const EXT_STRINGS = {
    da: {
        searching:           'Søger priser...',
        price_comparison:    'Prissammenligning',
        cart:                'Kurv',
        back_to_prices:      '← Priser',
        back_to_prices_title:'Tilbage til priser',
        cart_empty:          'Din kurv er tom. Tilføj produkter via prissammenligningen.',
        collect_order:       'Saml din ordre hos',
        best_partial:        'Bedste delvise match',
        not_all_available:   'Ikke alle produkter tilgængeligt:',
        partial_note:        '* Delsum — ikke alle produkter er med',
        in_cart:             '✓ I kurven',
        add_to_cart:         '➕ Tilføj til kurv',
        shops_tab:           'Butikker',
        cart_tab:            'Kurv',
        save:                'Gem',
        saved:               'Gemt!',
        save_error:          'Fejl - Prøv igen',
        shop_added:          '✓ Tilføjet',
        shop_removed:        '✗ Fjernet fra sammenligning',
        request_site:        'Anmod om tilføjelse af dette site',
        opening_mail:        'Åbner email-klient...',
        check_mail:          'Se venligst din email-klient.',
        language:            'Sprog',
        lang_da:             'Dansk',
        lang_en:             'English',
        premium_title:       '✨ Optimer indkøb på tværs af shops',
        premium_desc:        'Sammensæt din ordre for laveste samlede pris inkl. fragt. Kommer snart.',
        cart_note:           'Priser ekskl. fragt',
        products_available:  (c, n) => `${c} af ${n} produkter tilgængeligt`,
        open_all_at:         (s)    => `Åbn alle hos ${s} →`,
        open_all_at_title:   (s)    => `Åbn alle hos ${s}`,
        open_n_at:           (c, s) => `Åbn ${c} produkt${c !== 1 ? 'er' : ''} hos ${s}`,
        products_count:      (n)    => `Produkter (${n})`,
        request_site_for:    (h)    => `Anmod om tilføjelse af ${h}`,
        cart_count:          (n)    => `Kurv (${n})`,
        unknown_product:     'Ukendt produkt',
        no_match:            'Kan ikke finde match for dette produkt.',
        web_search:          (name) => `Prøv en web-søgning 🔍`,
        no_prices_found:     'Ingen priser fundet',
        prices_summary:      (count, price, shop) => `${count} ${count === 1 ? 'pris' : 'priser'} · Bedste: ${price} kr. (${shop})`,
        error_retry:         'Der opstod en fejl. Prøv igen senere.',
        no_match_other:      'Vi kunne ikke finde dette produkt på andre shops',
        no_match_no_compare: 'Ingen andre butikker at sammenligne med.',
        no_match_title:      (name) => `Ingen match på ${name || 'dette produkt'}`,
        see_product:         'Se produkt',
        show_all_shops:      (n) => `Vis alle shops (${n} mere) ▼`,
        hide_extra_shops:    'Skjul ekstra shops ▲',
        mpn_disclaimer:      '*Match fundet via butikkens varenummer - dette er et kvalificeret gæt',
        price_disclaimer:    'Priser kan variere grundet anden model og/eller moms.',
        eur_rate_note:       (rate) => `EUR-priser er omregnet med fast kurs ${rate} kr./€ og kan variere.`,
        drag_to_move:        'Træk for at flytte',
        show_comparison:     'Vis prissammenligning',
        search_ean:          (gtin) => `🔍 Søg EAN ${gtin} på nettet`,
        cheapest_at:         (shop, price) => `Billigste: ${shop} — ${price} kr.`,
        retailer:            'Forhandler',
        price_header:        'Pris',
        mail_body:           (url) => `Hej,\n\nJeg ønsker, at følgende site tilføjes til PriceCompare:\n${url}`,
    },
    en: {
        searching:           'Searching prices...',
        price_comparison:    'Price comparison',
        cart:                'Cart',
        back_to_prices:      '← Prices',
        back_to_prices_title:'Back to prices',
        cart_empty:          'Your cart is empty. Add products via price comparison.',
        collect_order:       'Place your order at',
        best_partial:        'Best partial match',
        not_all_available:   'Not all products available:',
        partial_note:        '* Subtotal — not all products included',
        in_cart:             '✓ In cart',
        add_to_cart:         '➕ Add to cart',
        shops_tab:           'Shops',
        cart_tab:            'Cart',
        save:                'Save',
        saved:               'Saved!',
        save_error:          'Error - Try again',
        shop_added:          '✓ Added',
        shop_removed:        '✗ Removed from comparison',
        request_site:        'Request addition of this site',
        opening_mail:        'Opening email client...',
        check_mail:          'Please check your email client.',
        language:            'Language',
        lang_da:             'Dansk',
        lang_en:             'English',
        premium_title:       '✨ Optimize purchases across shops',
        premium_desc:        'Build your order for the lowest total price incl. shipping. Coming soon.',
        cart_note:           'Prices excl. shipping',
        products_available:  (c, n) => `${c} of ${n} products available`,
        open_all_at:         (s)    => `Open all at ${s} →`,
        open_all_at_title:   (s)    => `Open all at ${s}`,
        open_n_at:           (c, s) => `Open ${c} product${c !== 1 ? 's' : ''} at ${s}`,
        products_count:      (n)    => `Products (${n})`,
        request_site_for:    (h)    => `Request addition of ${h}`,
        cart_count:          (n)    => `Cart (${n})`,
        unknown_product:     'Unknown product',
        no_match:            'Cannot find a match for this product.',
        web_search:          (name) => `Try a web search 🔍`,
        no_prices_found:     'No prices found',
        prices_summary:      (count, price, shop) => `${count} ${count === 1 ? 'price' : 'prices'} · Best: ${price} (${shop})`,
        error_retry:         'An error occurred. Please try again later.',
        no_match_other:      'We couldn\'t find this product in other shops',
        no_match_no_compare: 'No other shops to compare with.',
        no_match_title:      (name) => `No match for ${name || 'this product'}`,
        see_product:         'View product',
        show_all_shops:      (n) => `Show all shops (${n} more) ▼`,
        hide_extra_shops:    'Hide extra shops ▲',
        mpn_disclaimer:      '*Match found via shop item number - this is a qualified guess',
        price_disclaimer:    'Prices may vary due to different model and/or VAT.',
        eur_rate_note:       (rate) => `Prices converted at fixed rate ${rate} and may vary.`,
        drag_to_move:        'Drag to move',
        show_comparison:     'Show price comparison',
        search_ean:          (gtin) => `🔍 Search EAN ${gtin} online`,
        cheapest_at:         (shop, price) => `Cheapest: ${shop} — ${price}`,
        retailer:            'Retailer',
        price_header:        'Price',
        mail_body:           (url) => `Hi,\n\nPlease add the following site to PriceCompare:\n${url}`,
    }
};

let _lang = 'da';

async function extLoadLang() {
    try {
        const data = await browser.storage.sync.get('ppLang');
        _lang = data.ppLang || (navigator.language?.startsWith('da') ? 'da' : 'en');
    } catch (e) {
        _lang = 'da';
    }
}

function t(key, ...args) {
    const val = EXT_STRINGS[_lang]?.[key] ?? EXT_STRINGS['da'][key];
    if (typeof val === 'function') return val(...args);
    return val ?? key;
}

function extGetLang() { return _lang; }

async function extSetLang(lang) {
    _lang = lang;
    await browser.storage.sync.set({ ppLang: lang });
}
