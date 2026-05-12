(function () {
  var LOCALE_KEY = 'crowdcart_locale';
  var SUPPORTED = ['en', 'hu', 'ro', 'bg'];
  var currentLocale = 'en';

  var T = {
    en: {
      nav: {
        home: 'Home',
        how_it_works: 'How It Works', group_buys: 'Group Buys', about: 'About', contact: 'Contact',
        log_in: 'Log in', sign_up: 'Sign up', my_crowdcart: 'My Crowdcart', account_aria: 'Account menu',
        toggle_menu: 'Toggle menu', lang_aria: 'Language'
      },
      hero: {
        title: 'Order Together. Save Together. Feel at Home.',
        subtitle: 'Affordable imports from home, powered by the Eastern European community in Eindhoven. Explore our group buys and discover products from home today!',
        cta: 'Browse Group Buys',
        carousel_aria: 'Homepage highlights',
        carousel_prev: 'Previous slide',
        carousel_next: 'Next slide',
        carousel_tablist: 'Slides',
        carousel_dot: 'Go to slide {n}'
      },
      preview: {
        title: 'Active and Upcoming Group Buys', subtitle: 'Join a group buy from your home country and start saving',
        view_all: 'View All Group Buys', loading: 'Loading...', empty: 'No active or upcoming group buys yet. Check back soon!'
      },
      how: {
        title: 'How It Works', subtitle: 'From community picks to pickup — four simple steps.',
        s1t: 'Community Picks the Products',
        s1p: 'We listen to our community before every group buy and select the products you actually want. Have a suggestion? Use our <a href="contact.html?reason=product_request" class="step-desc-link">contact page</a> to request products for future group buys.',
        s2t: 'Join the Group Buy',
        s2p: 'Found something you like? Place your order and join the group buy. Every order helps move the group closer to the minimum order amount.',
        s3t: 'Minimum Order Reached',
        s3p: 'Once the community reaches the minimum order threshold, we immediately arrange transport to the pickup location. Sharing the group buy with friends can help it fill up faster.',
        s4t: 'Pick Up & Enjoy',
        s4p: 'When your order is ready, you\'ll receive a notification with pickup details and a collection deadline. Then it\'s time to enjoy the flavors and experiences from home with friends and family.'
      },
      about: {
        title: 'About Crowdcart',
        p1: 'Crowdcart was started by four international university students in Eindhoven who noticed a simple problem. Living abroad often means giving up part of what makes home feel familiar: the foods, drinks, and products we grew up with and shared with friends and family. While local import shops offer some familiar items, the selection is often limited, expensive, or missing the things our communities truly want.',
        p2: 'That is where Crowdcart comes in. We believe the strength of international communities is in coming together. By buying together through group buys, we make it possible to import the products our community actually wants at affordable prices.',
        p3: 'Crowdcart is more than just a marketplace. It is a way to stay connected to home, celebrate traditions, and enjoy familiar experiences with the people around you. Whether it is for an upcoming holiday, a special occasion, or simply a taste of home, we want Crowdcart to become a place you can rely on.',
        p4: 'Our community decides what comes next. Every request, group buy, and order helps shape the platform together. So join us!',
        v1t: 'Community Driven', v1p: 'Our community decides what products come next. Request items, vote with your purchases, and help shape future group buys together.',
        v2t: 'Affordable Through Group Buying', v2p: 'By combining orders from internationals across Eindhoven, we can import products at prices that would normally not be possible individually.',
        v3t: 'A Taste of Home', v3p: 'From snacks and drinks to holiday essentials, Crowdcart helps you stay connected to the flavors, traditions, and experiences you miss from home.'
      },
      contact: {
        title: 'Get in Touch', subtitle: 'Have a question, suggestion, or want to partner with us? We\'d love to hear from you.',
        name: 'Your Name', email: 'Your Email', reason_label: 'Reason for contact', message: 'Message', send: 'Send Message', sending: 'Sending...',
        reason_general: 'General question', reason_product: 'Product request',
        ph_name: 'Jan de Vries', ph_email: 'jan@example.com', ph_message: 'Tell us what\'s on your mind...',
        ph_message_product: 'Please tell us which product you would like to see, which brand you prefer for this product, and which store in your home country you would buy it from. Also let us know approximately how much you would be willing to pay.',
        not_configured: 'Could not send: add EmailJS keys in js/contact.js or create the contact_submissions table in Supabase. You can still email info@crowdcart.nl.',
        sent_ok: 'Message sent successfully! We\'ll get back to you soon.',
        send_fail: 'Failed to send message. Please email us directly at info@crowdcart.nl',
        too_fast: 'Please wait a few seconds on this page before sending.',
        rate_limited: 'Too many messages sent from this browser recently. Try again later or email info@crowdcart.nl directly.'
      },
      footer: {
        tagline: 'Order Together. Save Together. Feel at Home.', quick: 'Quick Links', account: 'Account', contact_h: 'Contact',
        rights: '© 2026 Crowdcart. All rights reserved.'
      },
      gb_page: {
        title: 'Active Group Buys', subtitle: 'Join a group buy from your home country and save on imports',
        all: 'All Countries', hu: 'Hungary', ro: 'Romania', bg: 'Bulgaria', loading: 'Loading group buys...',
        empty_title: 'No active group buys', empty_text: 'Check back soon — new group buys are added regularly!',
        err_title: 'Could not load group buys', err_try: 'Please try refreshing the page.'
      },
      gb_card: {
        view_details: 'View Details', threshold: 'Threshold reached!',
        until_ship: '{amount} until we close and start shipping to {place}',
        deadline_passed: 'Deadline passed', countdown: '{d}d {h}h {m}m {s}s left',
        contrib_one: '{n} has already contributed', contrib_many: '{n} have already contributed',
        contrib_more: '{n} more contributors', contrib_avatar: 'Contributor',
        be_first: 'Be the first to contribute',
        opens_in: 'Opens in {d}d {h}h {m}m {s}s',
        open_for_orders: 'Open for orders',
        locked_label: 'Orders not open yet',
        opens_soon_banner: 'This group buy will open soon!'
      },
      gb_detail: {
        loading: 'Loading group buy...', loading_products: 'Loading products...', products: 'Products', no_products: 'No products listed yet.',
        add: 'Add', add_locked: 'Opens soon',
        cart_locked: 'Ordering unlocks when this group buy opens. You can browse products below.',
        not_open_yet: 'This group buy has not opened for orders yet.',
        cart: 'Your Cart', items: 'items', item: 'item', cart_empty: 'Your cart is empty. Add products to get started!',
        total: 'Total', place_order: 'Place Order', placing: 'Placing order...', placed: 'Order Placed',
        not_found: 'Group buy not found', browse: 'Browse all group buys',
        until_ship: '{amount} until we close and start shipping to {place}',
        threshold_ok: 'Threshold reached! Orders are being confirmed.',
        order_ok: 'Order placed! Your order is reserved until the group buy threshold is reached.',
        view_mine: 'View in My Crowdcart', order_fail: 'Failed to place order.',
        dec: 'Decrease quantity', inc: 'Increase quantity', remove: 'Remove',
        each: 'each'
      },
      my: {
        title: 'My Crowdcart',
        subtitle: 'Group buys you have joined, your items, and how close each buy is to the import threshold. You can remove lines while the group buy is still active.',
        loading: 'Loading...', empty_title: 'No group buys yet',
        empty_text: 'When you place an order, it will show up here with your items and live progress.', browse: 'Browse group buys',
        err: 'Could not load your Crowdcart data. Please refresh.',
        items: 'Items you bought', orders: 'Your orders', view_gb: 'View group buy',
        until_ship: '{amount} until we close and start shipping to {place}', threshold_done: 'Threshold reached for this group buy.',
        gb_status: 'Group buy status:', your_total: 'Your total', remove: 'Remove', locked: 'Locked',
        remove_confirm: 'Remove this product from your order? The group total will be reduced.', remove_err: 'Could not remove this item.',
        order_dot: 'Order ·', no_lines: 'No line items (orders may have been updated).'
      },
      account: {
        details: 'Your details', first: 'First name', last: 'Last name', pickup: 'Pickup location', nationality: 'Nationality',
        save: 'Save changes', saving: 'Saving...', saved: 'Saved.', save_err: 'Could not save.', logout: 'Log out'
      },
      login: {
        title: 'Welcome back', subtitle: 'Log in to your Crowdcart account', email: 'Email address', password: 'Password',
        submit: 'Log In', logging: 'Logging in...', footer: 'Don\'t have a Crowdcart account yet?', signup_link: 'Sign up here',
        err: 'Invalid email or password.', doc_title: 'Log In — Crowdcart'
      },
      signup: {
        title: 'Create your account', subtitle: 'Join Crowdcart and start saving on group imports',
        first: 'First name', last: 'Last name', email: 'Email address', password: 'Password',
        pickup: 'Pickup location', nationality: 'Nationality', nat_placeholder: 'Select your nationality',
        submit: 'Create Account', creating: 'Creating account...', footer: 'Already have an account?', login_link: 'Log in',
        success: 'Account created! Check your email to confirm your address, then log in.',
        err: 'Something went wrong. Please try again.', ph_pass: 'At least 6 characters', doc_title: 'Sign Up — Crowdcart'
      },
      nat: { hungarian: 'Hungarian', romanian: 'Romanian', bulgarian: 'Bulgarian', other: 'Other' },
      meta: {
        home_title: 'Crowdcart — Order Together. Save Together. Feel at Home.',
        gb_buys_title: 'Group Buys — Crowdcart',
        my_crowdcart_title: 'My Crowdcart — Crowdcart',
        login_title: 'Log In — Crowdcart',
        signup_title: 'Sign Up — Crowdcart',
        blog_title: 'Blog — Crowdcart',
        blog_post_title: '{title} — Crowdcart',
        contact_title: 'Contact — Crowdcart'
      },
      blog: {
        nav_link: 'Blog',
        list_title: 'Insights & Updates',
        list_subtitle: 'News, guides, and stories from the Crowdcart community',
        read_more: 'Read article',
        back: '← Back to Blog',
        loading: 'Loading posts...',
        empty_title: 'No posts yet',
        empty_text: 'Check back soon for news and updates.',
        published: 'Published',
        min_read: '{n} min read',
        not_found: 'Post not found',
        not_found_text: 'This article does not exist or has been removed.'
      }
    },
    hu: {
      nav: {
        home: 'Kezdőlap',
        how_it_works: 'Hogyan működik', group_buys: 'Közös vásárlások', about: 'Rólunk', contact: 'Kapcsolat',
        log_in: 'Belépés', sign_up: 'Regisztráció', my_crowdcart: 'Crowdcartom', account_aria: 'Fiók menü',
        toggle_menu: 'Menü megnyitása', lang_aria: 'Nyelv'
      },
      hero: {
        title: 'Rendeljetek együtt. Spóroljatok együtt. Érezzétek otthon magatokat.',
        subtitle: 'Megfizethető import otthonról, az eindhoveni kelet-európai közösség erejével. Fedezd fel a közös vásárlásainkat, és találj ma otthoni termékeket!',
        cta: 'Közös vásárlások böngészése',
        carousel_aria: 'Kezdőlap kiemelései',
        carousel_prev: 'Előző dia',
        carousel_next: 'Következő dia',
        carousel_tablist: 'Diák',
        carousel_dot: 'Ugrás a {n}. diára'
      },
      preview: {
        title: 'Aktív és Közelgő közös vásárlások', subtitle: 'Csatlakozz egy közös vásárláshoz az otthoni országod szerint és spórolj',
        view_all: 'Összes közös vásárlás', loading: 'Betöltés...', empty: 'Még nincs aktív vagy közelgő közös vásárlás. Nézz vissza később!'
      },
      how: {
        title: 'Hogyan működik', subtitle: 'Négy lépés a közösségi választástól az átvételig.',
        s1t: 'A közösség választja a termékeket',
        s1p: 'Minden közös vásárlás előtt meghallgatjuk a közösséget, és a valóban kívánt termékeket választjuk. Van javaslatod? A <a href="contact.html?reason=product_request" class="step-desc-link">kapcsolat</a> oldalon kérhetsz termékeket a közelgő vásárlásokhoz.',
        s2t: 'Csatlakozz a közös vásárláshoz',
        s2p: 'Találtál valamit? Add le a rendelésed, és csatlakozz a közös vásárláshoz. Minden rendelés közelebb visz a minimális összeghez.',
        s3t: 'Elértük a minimum rendelést',
        s3p: 'Ha a közösség eléri a küszöböt, azonnal megszervezzük a szállítást az átvételi pontra. Gyorsabban telik a vásárlás, ha megosztod barátokkal.',
        s4t: 'Átvétel és élvezd',
        s4p: 'Ha a rendelésed kész, értesítést kapsz az átvételi részletekkel és a határidővel. Utána már csak élvezd az otthon ízeit barátokkal és családdal.'
      },
      about: {
        title: 'A Crowdcartról',
        p1: 'A Crowdcartot négy eindhoveni nemzetközi egyetemista indította, akik egy egyszerű problémára figyeltek fel. Külföldön élni gyakran azt jelenti, hogy lemondunk valamiről, ami otthonossá teszi a mindennapokat: az ételekről, italokról és termékekről, amelyekhez barátokkal és családdal nőttünk fel. A helyi importboltok kínálnak ismerős termékeket, de a választék gyakran szűkös, drága, vagy hiányoznak belőle azok, amelyekre a közösségünknek valóban szüksége van.',
        p2: 'Ide jön a Crowdcart. Hiszünk abban, hogy a nemzetközi közösségek ereje az összefogásban van. Közös vásárlásokkal olyan áron importálhatunk termékeket, amelyeket a közösségünk valóban szeretne.',
        p3: 'A Crowdcart több, mint egy piactér. Kapcsolatot tart az otthonnal, ünnepli a hagyományokat, és ismerős élményeket ad a körülötted lévő emberekkel. Legyen szó közelgő ünnepről, különleges alkalomról vagy egyszerűen az otthon ízéről — olyan hellyé szeretnénk tenni a Crowdcartot, amire számíthatsz.',
        p4: 'A közösségünk dönti el, mi jön legközelebb. Minden kérés, közös vásárlás és rendelés együtt formálja a platformot. Csatlakozz hozzánk!',
        v1t: 'Közösségvezérelt', v1p: 'A közösségünk dönti el, milyen termékek jönnek legközelebb. Kérj termékeket, szavazz a vásárlásoddal, és együtt alakítsátok a jövőbeli közös vásárlásokat.',
        v2t: 'Megfizethető közös vásárlással', v2p: 'Az eindhoveni nemzetközi közösség összevont rendeléseivel olyan áron importálunk, ami egyénileg általában nem lenne elérhető.',
        v3t: 'Az otthon íze', v3p: 'Nassolnivalóktól és italoktól az ünnepi alapokig — a Crowdcart segít megőrizni a kapcsolatot azokkal az ízekkel, hagyományokkal és élményekkel, amelyeket otthonról hiányolsz.'
      },
      contact: {
        title: 'Írj nekünk', subtitle: 'Kérdésed, ötleted van, vagy partnerséget szeretnél? Szívesen hallunk felőled.',
        name: 'Neved', email: 'E-mail címed', reason_label: 'Miért írsz', message: 'Üzenet', send: 'Üzenet küldése', sending: 'Küldés...',
        reason_general: 'Általános kérdés', reason_product: 'Termékigény',
        ph_name: 'Kovács János', ph_email: 'pelda@email.hu', ph_message: 'Írd le, miben segíthetünk...',
        ph_message_product: 'Írd meg, melyik terméket szeretnéd látni, melyik márkát részesíted előnyben ehhez a termékhez, és melyik boltban vennéd meg az otthoni országodban. Kérjük, jelezd nagyjából mennyit lennél hajlandó fizetni érte.',
        not_configured: 'Nem küldhető: állítsd be az EmailJS kulcsokat a js/contact.js-ben, vagy hozd létre a contact_submissions táblát a Supabase-ban. Írhatsz közvetlenül: info@crowdcart.nl',
        sent_ok: 'Üzenet elküldve! Hamarosan jelentkezünk.',
        send_fail: 'Nem sikerült elküldeni. Írj közvetlenül: info@crowdcart.nl',
        too_fast: 'Várj néhány másodpercet az oldalon, mielőtt küldesz.',
        rate_limited: 'Túl sok üzenet érkezett erről a böngészőből. Próbáld később, vagy írj közvetlenül: info@crowdcart.nl'
      },
      footer: {
        tagline: 'Rendeljetek együtt. Spóroljatok együtt. Érezzétek otthon magatokat.', quick: 'Gyors linkek', account: 'Fiók', contact_h: 'Kapcsolat',
        rights: '© 2026 Crowdcart. Minden jog fenntartva.'
      },
      gb_page: {
        title: 'Aktív közös vásárlások', subtitle: 'Csatlakozz az otthoni országod szerint és spórolj az importon',
        all: 'Minden ország', hu: 'Magyarország', ro: 'Románia', bg: 'Bulgária', loading: 'Közös vásárlások betöltése...',
        empty_title: 'Nincs aktív közös vásárlás', empty_text: 'Nézz vissza hamarosan — gyakran érkeznek újak!',
        err_title: 'Nem sikerült betölteni', err_try: 'Frissítsd az oldalt.'
      },
      gb_card: {
        view_details: 'Részletek', threshold: 'Küszöb elérve!',
        until_ship: '{amount} hátra a zárásig és a szállításig ide: {place}',
        deadline_passed: 'Határidő lejárt', countdown: '{d}n {h}ó {m}p {s}mp hátra',
        contrib_one: '{n} már hozzájárult', contrib_many: '{n} már hozzájárultak',
        contrib_more: 'még {n} résztvevő', contrib_avatar: 'Résztvevő',
        be_first: 'Légy az első, aki hozzájárul',
        opens_in: 'Megnyílik {d}n {h}ó {m}p {s}mp múlva',
        open_for_orders: 'Nyitva a rendelésre',
        locked_label: 'A rendelés még nem nyitott',
        opens_soon_banner: 'Ez a közös vásárlás hamarosan megnyílik!'
      },
      gb_detail: {
        loading: 'Közös vásárlás betöltése...', loading_products: 'Termékek betöltése...', products: 'Termékek', no_products: 'Még nincs feltöltött termék.',
        add: 'Kosárba', add_locked: 'Hamarosan nyílik',
        cart_locked: 'A rendelés akkor nyílik meg, amikor a közös vásárlás elindul. Lent böngészheted a termékeket.',
        not_open_yet: 'Ez a közös vásárlás még nem fogad rendelést.',
        cart: 'Kosarad', items: 'tétel', item: 'tétel', cart_empty: 'A kosarad üres. Adj hozzá termékeket!',
        total: 'Összesen', place_order: 'Rendelés leadása', placing: 'Rendelés...', placed: 'Rendelés leadva',
        not_found: 'Nincs ilyen közös vásárlás', browse: 'Összes közös vásárlás',
        until_ship: '{amount} hátra a zárásig és a szállításig ide: {place}',
        threshold_ok: 'Küszöb elérve! A rendelések megerősítése folyamatban.',
        order_ok: 'Rendelésed leadtuk! Addig tartalékban marad, amíg a közös vásárlás eléri a küszöböt.',
        view_mine: 'Megtekintés a Crowdcartomban', order_fail: 'A rendelés nem sikerült.',
        dec: 'Mennyiség csökkentése', inc: 'Mennyiség növelése', remove: 'Eltávolítás',
        each: 'db'
      },
      my: {
        title: 'Crowdcartom',
        subtitle: 'Közös vásárlások, amelyekhez csatlakoztál, tételeid és az import küszöbhöz való közelség. Aktív vásárlásnál törölheted a sorokat.',
        loading: 'Betöltés...', empty_title: 'Még nincs közös vásárlás',
        empty_text: 'Ha leadsz egy rendelést, itt jelenik meg a tételeiddel és az előrehaladással.', browse: 'Közös vásárlások',
        err: 'Nem sikerült betölteni. Frissítsd az oldalt.',
        items: 'Megvásárolt termékek', orders: 'Rendeléseid', view_gb: 'Közös vásárlás megnyitása',
        until_ship: '{amount} hátra a zárásig és a szállításig ide: {place}', threshold_done: 'A közös vásárlás elérte a küszöböt.',
        gb_status: 'Állapot:', your_total: 'Összesen nálad', remove: 'Eltávolítás', locked: 'Zárolva',
        remove_confirm: 'Eltávolítod ezt a tételt? A közös összeg csökken.', remove_err: 'Nem sikerült eltávolítani.',
        order_dot: 'Rendelés ·', no_lines: 'Nincs tétel (a rendelések frissülhettek).'
      },
      account: {
        details: 'Adataid', first: 'Keresztnév', last: 'Vezetéknév', pickup: 'Átvételi hely', nationality: 'Állampolgárság',
        save: 'Mentés', saving: 'Mentés...', saved: 'Elmentve.', save_err: 'Mentés sikertelen.', logout: 'Kijelentkezés'
      },
      login: {
        title: 'Üdv újra', subtitle: 'Jelentkezz be a Crowdcart fiókodba', email: 'E-mail cím', password: 'Jelszó',
        submit: 'Belépés', logging: 'Belépés...', footer: 'Még nincs Crowdcart-fiókod?', signup_link: 'Itt regisztrálhatsz',
        err: 'Hibás e-mail vagy jelszó.', doc_title: 'Belépés — Crowdcart'
      },
      signup: {
        title: 'Fiók létrehozása', subtitle: 'Csatlakozz a Crowdcarthoz és spórolj a közös importon',
        first: 'Keresztnév', last: 'Vezetéknév', email: 'E-mail cím', password: 'Jelszó',
        pickup: 'Átvételi hely', nationality: 'Állampolgárság', nat_placeholder: 'Válassz állampolgárságot',
        submit: 'Fiók létrehozása', creating: 'Fiók létrehozása...', footer: 'Van már fiókod?', login_link: 'Belépés',
        success: 'Fiók létrehozva! Erősítsd meg az e-mailt, majd jelentkezz be.',
        err: 'Valami hiba történt. Próbáld újra.', ph_pass: 'Legalább 6 karakter', doc_title: 'Regisztráció — Crowdcart'
      },
      nat: { hungarian: 'Magyar', romanian: 'Román', bulgarian: 'Bolgár', other: 'Egyéb' },
      meta: {
        home_title: 'Crowdcart — Rendeljetek együtt. Spóroljatok együtt. Érezzétek otthon magatokat.',
        gb_buys_title: 'Közös vásárlások — Crowdcart',
        my_crowdcart_title: 'Crowdcartom — Crowdcart',
        login_title: 'Belépés — Crowdcart',
        signup_title: 'Regisztráció — Crowdcart',
        blog_title: 'Blog — Crowdcart',
        blog_post_title: '{title} — Crowdcart',
        contact_title: 'Kapcsolat — Crowdcart'
      },
      blog: {
        nav_link: 'Blog',
        list_title: 'Hírek és frissítések',
        list_subtitle: 'Hírek, útmutatók és történetek a Crowdcart közösségből',
        read_more: 'Cikk olvasása',
        back: '← Vissza a bloghoz',
        loading: 'Bejegyzések betöltése...',
        empty_title: 'Még nincs bejegyzés',
        empty_text: 'Nézz vissza hamarosan hírekért és frissítésekért.',
        published: 'Közzétéve',
        min_read: '{n} perces olvasás',
        not_found: 'Bejegyzés nem található',
        not_found_text: 'Ez a cikk nem létezik vagy eltávolították.'
      }
    },
    ro: {
      nav: {
        home: 'Acasă',
        how_it_works: 'Cum funcționează', group_buys: 'Achiziții grup', about: 'Despre', contact: 'Contact',
        log_in: 'Autentificare', sign_up: 'Înregistrare', my_crowdcart: 'Crowdcartul meu', account_aria: 'Meniu cont',
        toggle_menu: 'Deschide meniul', lang_aria: 'Limbă'
      },
      hero: {
        title: 'Comandă împreună. Economisește împreună. Simte-te ca acasă.',
        subtitle: 'Importuri accesibile de acasă, susținute de comunitatea est-europeană din Eindhoven. Explorează achizițiile noastre în grup și descoperă produse de acasă chiar azi!',
        cta: 'Vezi achizițiile grup',
        carousel_aria: 'Recomandări pe pagina principală',
        carousel_prev: 'Diapozitivul anterior',
        carousel_next: 'Diapozitivul următor',
        carousel_tablist: 'Diapozitive',
        carousel_dot: 'Mergi la diapozitivul {n}'
      },
      preview: {
        title: 'Achiziții grup Active și Viitoare', subtitle: 'Alătură-te unei achiziții după țara ta și începe să economisești',
        view_all: 'Toate achizițiile grup', loading: 'Se încarcă...', empty: 'Nicio achiziție activă sau viitoare încă. Revino curând!'
      },
      how: {
        title: 'Cum funcționează', subtitle: 'Patru pași de la alegerea comunității până la ridicare.',
        s1t: 'Comunitatea alege produsele',
        s1p: 'Ascultăm comunitatea înainte de fiecare achiziție și selectăm produsele de care ai nevoie. Sugestii? Folosește <a href="contact.html?reason=product_request" class="step-desc-link">pagina de contact</a> pentru a cere produse la achizițiile viitoare.',
        s2t: 'Alătură-te achiziției grup',
        s2p: 'Ți-a plăcut ceva? Plasează comanda și alătură-te. Fiecare comandă aduce grupul mai aproape de pragul minim.',
        s3t: 'Prag minim atins',
        s3p: 'După ce comunitatea atinge pragul, organizăm imediat transportul la punctul de ridicare. Distribuind achiziția cu prietenii, se poate umple mai repede.',
        s4t: 'Ridică și savurează',
        s4p: 'Când comanda e gata, vei primi o notificare cu detaliile de ridicare și termenul limită. Apoi savurează aromele de acasă alături de familie și prieteni.'
      },
      about: {
        title: 'Despre Crowdcart',
        p1: 'Crowdcart a fost lansat de patru studenți internaționali la Eindhoven care au observat o problemă simplă. Viața în străinătate înseamnă adesea să renunți la o parte din ce face „acasă” familiar: mâncărurile, băuturile și produsele cu care am crescut și pe care le-am împărtășit cu prietenii și familia. Deși magazinele locale oferă uneori articole familiare, selecția e adesea limitată, scumpă sau lipsește exact ce își dorește comunitatea.',
        p2: 'Aici intervine Crowdcart. Credem că forța comunităților internaționale stă în a veni împreună. Cumpărând împreună prin achiziții grup, putem importa produsele pe care comunitatea le vrea cu adevărat, la prețuri accesibile.',
        p3: 'Crowdcart e mai mult decât un marketplace. E un mod de a rămâne conectat la „acasă”, de a celebra tradiții și de a savura experiențe familiare alături de oamenii din jur. Fie că e vorba de o sărbătoare, de o ocazie specială sau pur și simplu de un gust de acasă, vrem ca Crowdcart să devină un loc pe care te poți baza.',
        p4: 'Comunitatea decide ce urmează. Fiecare cerere, achiziție grup și comandă ajută la conturarea platformei împreună. Alătură-te nouă!',
        v1t: 'Condus de comunitate', v1p: 'Comunitatea decide ce produse urmează. Solicită articole, votează prin achizițiile tale și ajută la modelarea viitoarelor achiziții grup.',
        v2t: 'Accesibil prin achiziție grup', v2p: 'Combinând comenzi de la internaționali din Eindhoven, putem importa la prețuri care, individual, ar fi greu de atins.',
        v3t: 'Un gust de acasă', v3p: 'De la gustări și băuturi la esențiale de sărbători, Crowdcart te ajută să rămâi conectat la aromele, tradițiile și experiențele pe care le simți lipsa de acasă.'
      },
      contact: {
        title: 'Scrie-ne', subtitle: 'Ai o întrebare, o sugestie sau vrei un parteneriat? Ne bucurăm să te auzim.',
        name: 'Numele tău', email: 'E-mailul tău', reason_label: 'Motivul contactării', message: 'Mesaj', send: 'Trimite mesajul', sending: 'Se trimite...',
        reason_general: 'Întrebare generală', reason_product: 'Cerere produs',
        ph_name: 'Ion Popescu', ph_email: 'tu@exemplu.com', ph_message: 'Spune-ne ce ai în minte...',
        ph_message_product: 'Spune-ne ce produs ai vrea să vezi, ce marcă preferi pentru acest produs și din ce magazin din țara ta l-ai cumpăra. Spune-ne și aproximativ cât ai fi dispus să plătești.',
        not_configured: 'Nu se poate trimite: configurează EmailJS în js/contact.js sau creează tabelul contact_submissions în Supabase. Poți scrie la info@crowdcart.nl',
        sent_ok: 'Mesaj trimis! Te contactăm în curând.',
        send_fail: 'Trimiterea a eșuat. Scrie la info@crowdcart.nl',
        too_fast: 'Așteaptă câteva secunde pe această pagină înainte de trimitere.',
        rate_limited: 'Prea multe mesaje trimise recent din acest browser. Încearcă mai târziu sau scrie la info@crowdcart.nl.'
      },
      footer: {
        tagline: 'Comandă împreună. Economisește împreună. Simte-te ca acasă.', quick: 'Linkuri rapide', account: 'Cont', contact_h: 'Contact',
        rights: '© 2026 Crowdcart. Toate drepturile rezervate.'
      },
      gb_page: {
        title: 'Achiziții grup active', subtitle: 'Alătură-te după țara ta și economisește la import',
        all: 'Toate țările', hu: 'Ungaria', ro: 'România', bg: 'Bulgaria', loading: 'Se încarcă achizițiile...',
        empty_title: 'Nicio achiziție activă', empty_text: 'Revino curând — apar achiziții noi des!',
        err_title: 'Nu s-au putut încărca achizițiile', err_try: 'Reîmprospătează pagina.'
      },
      gb_card: {
        view_details: 'Vezi detalii', threshold: 'Prag atins!',
        until_ship: '{amount} până închidem și începem livrarea la {place}',
        deadline_passed: 'Termen expirat', countdown: '{d}z {h}h {m}m {s}s rămase',
        contrib_one: '{n} a contribuit deja', contrib_many: '{n} au contribuit deja',
        contrib_more: 'încă {n} participanți', contrib_avatar: 'Participant',
        be_first: 'Fii primul care contribuie',
        opens_in: 'Se deschide în {d}z {h}h {m}m {s}s',
        open_for_orders: 'Deschis pentru comenzi',
        locked_label: 'Comenzile nu sunt încă deschise',
        opens_soon_banner: 'Această achiziție în grup se va deschide în curând!'
      },
      gb_detail: {
        loading: 'Se încarcă achiziția...', loading_products: 'Se încarcă produsele...', products: 'Produse', no_products: 'Niciun produs listat încă.',
        add: 'Adaugă', add_locked: 'Se deschide curând',
        cart_locked: 'Comenzile se deblochează când se deschide achiziția grup. Poți vedea produsele mai jos.',
        not_open_yet: 'Această achiziție grup nu este încă deschisă pentru comenzi.',
        cart: 'Coșul tău', items: 'articole', item: 'articol', cart_empty: 'Coșul e gol. Adaugă produse!',
        total: 'Total', place_order: 'Plasează comanda', placing: 'Se plasează...', placed: 'Comandă plasată',
        not_found: 'Achiziția nu există', browse: 'Toate achizițiile grup',
        until_ship: '{amount} până închidem și începem livrarea la {place}',
        threshold_ok: 'Prag atins! Comenzile sunt în confirmare.',
        order_ok: 'Comandă plasată! Rămâne rezervată până se atinge pragul achiziției grup.',
        view_mine: 'Vezi în Crowdcartul meu', order_fail: 'Plasarea comenzii a eșuat.',
        dec: 'Scade cantitatea', inc: 'Crește cantitatea', remove: 'Elimină',
        each: 'buc.'
      },
      my: {
        title: 'Crowdcartul meu',
        subtitle: 'Achizițiile la care ai participat, articolele tale și progresul spre pragul de import. Poți elimina linii cât achiziția e activă.',
        loading: 'Se încarcă...', empty_title: 'Nicio achiziție încă',
        empty_text: 'După ce plasezi o comandă, apare aici cu articolele și progresul.', browse: 'Vezi achizițiile grup',
        err: 'Nu s-au putut încărca datele. Reîmprospătează.',
        items: 'Produsele tale', orders: 'Comenzile tale', view_gb: 'Deschide achiziția',
        until_ship: '{amount} până închidem și începem livrarea la {place}', threshold_done: 'Pragul acestei achiziții a fost atins.',
        gb_status: 'Stare:', your_total: 'Totalul tău', remove: 'Elimină', locked: 'Blocat',
        remove_confirm: 'Elimini acest produs din comandă? Totalul grupului scade.', remove_err: 'Nu s-a putut elimina.',
        order_dot: 'Comandă ·', no_lines: 'Niciun articol (comenzile s-au putut actualiza).'
      },
      account: {
        details: 'Datele tale', first: 'Prenume', last: 'Nume', pickup: 'Loc ridicare', nationality: 'Naționalitate',
        save: 'Salvează', saving: 'Se salvează...', saved: 'Salvat.', save_err: 'Salvare eșuată.', logout: 'Deconectare'
      },
      login: {
        title: 'Bine ai revenit', subtitle: 'Autentifică-te în contul Crowdcart', email: 'Adresă e-mail', password: 'Parolă',
        submit: 'Autentificare', logging: 'Se conectează...', footer: 'Încă nu ai cont Crowdcart?', signup_link: 'Înregistrează-te aici',
        err: 'E-mail sau parolă incorectă.', doc_title: 'Autentificare — Crowdcart'
      },
      signup: {
        title: 'Creează cont', subtitle: 'Alătură-te Crowdcart și economisește la importul în grup',
        first: 'Prenume', last: 'Nume', email: 'Adresă e-mail', password: 'Parolă',
        pickup: 'Loc ridicare', nationality: 'Naționalitate', nat_placeholder: 'Alege naționalitatea',
        submit: 'Creează cont', creating: 'Se creează contul...', footer: 'Ai deja cont?', login_link: 'Autentificare',
        success: 'Cont creat! Confirmă e-mailul, apoi autentifică-te.',
        err: 'Ceva nu a mers. Încearcă din nou.', ph_pass: 'Minim 6 caractere', doc_title: 'Înregistrare — Crowdcart'
      },
      nat: { hungarian: 'Maghiară', romanian: 'Română', bulgarian: 'Bulgară', other: 'Altele' },
      meta: {
        home_title: 'Crowdcart — Comandă împreună. Economisește împreună. Simte-te ca acasă.',
        gb_buys_title: 'Achiziții grup — Crowdcart',
        my_crowdcart_title: 'Crowdcartul meu — Crowdcart',
        login_title: 'Autentificare — Crowdcart',
        signup_title: 'Înregistrare — Crowdcart',
        blog_title: 'Blog — Crowdcart',
        blog_post_title: '{title} — Crowdcart',
        contact_title: 'Contact — Crowdcart'
      },
      blog: {
        nav_link: 'Blog',
        list_title: 'Noutăți și actualizări',
        list_subtitle: 'Știri, ghiduri și povești din comunitatea Crowdcart',
        read_more: 'Citește articolul',
        back: '← Înapoi la Blog',
        loading: 'Se încarcă postările...',
        empty_title: 'Nicio postare încă',
        empty_text: 'Revino curând pentru știri și actualizări.',
        published: 'Publicat',
        min_read: '{n} min citire',
        not_found: 'Postare negăsită',
        not_found_text: 'Acest articol nu există sau a fost eliminat.'
      }
    },
    bg: {
      nav: {
        home: 'Начало',
        how_it_works: 'Как работи', group_buys: 'Групови поръчки', about: 'За нас', contact: 'Контакт',
        log_in: 'Вход', sign_up: 'Регистрация', my_crowdcart: 'Моят Crowdcart', account_aria: 'Меню на акаунта',
        toggle_menu: 'Меню', lang_aria: 'Език'
      },
      hero: {
        title: 'Поръчвайте заедно. Спестете заедно. Усещайте се у дома.',
        subtitle: 'Достъпен внос от вкъщи, задвижен от източноевропейската общност в Айндховен. Разгледайте груповите ни поръчки и открийте продукти от вкъщи още днес!',
        cta: 'Разгледай груповите поръчки',
        carousel_aria: 'Акценти от началната страница',
        carousel_prev: 'Предишен слайд',
        carousel_next: 'Следващ слайд',
        carousel_tablist: 'Слайдове',
        carousel_dot: 'Към слайд {n}'
      },
      preview: {
        title: 'Активни и Предстоящи групови поръчки', subtitle: 'Присъедини се според държавата си и започни да спестяваш',
        view_all: 'Всички групови поръчки', loading: 'Зареждане...', empty: 'Все още няма активни или предстоящи поръчки. Провери отново скоро!'
      },
      how: {
        title: 'Как работи', subtitle: 'Четири стъпки от избора на общността до получаване.',
        s1t: 'Общността избира продуктите',
        s1p: 'Преди всяка групова поръчка слушаме общността и подбираме продуктите, които наистина искате. Имате предложение? Използвайте <a href="contact.html?reason=product_request" class="step-desc-link">страницата за контакт</a>, за да заявите продукти за бъдещи поръчки.',
        s2t: 'Присъединете се към груповата поръчка',
        s2p: 'Хареса ли ви нещо? Направете поръчка и се присъединете. Всяка поръчка доближава групата до минималната сума.',
        s3t: 'Достигнат е минимумът',
        s3p: 'Щом общността достигне прага, веднага организираме транспорт до пункта за получаване. Споделете поръчката с приятели — така се пълни по-бързо.',
        s4t: 'Вземете и се насладете',
        s4p: 'Когато поръчката е готова, ще получите уведомление с подробности за получаване и краен срок. После е време за вкусовете от дома с близки и приятели.'
      },
      about: {
        title: 'За Crowdcart',
        p1: 'Crowdcart започна от четирима международни студенти в Айндховен, които забелязаха един прост проблем. Животът в чужбина често означава да се откажеш от част от онова, което прави „вкъщи“ познато: храните, напитките и продуктите, с които сме израснали и сме споделяли с приятели и семейство. Местните магазини за внос понякога предлагат познати неща, но изборът е ограничен, скъп или липсва онова, което общността наистина иска.',
        p2: 'Тук идва Crowdcart. Вярваме, че силата на международните общности е в събирането. С групови поръчки можем да внесем продуктите, които общността наистина желае, на достъпни цени.',
        p3: 'Crowdcart е повече от пазар. Начин е да останеш свързан с дома, да празнуваш традиции и да се наслаждаваш на познати преживявания с хората около теб — за празник, специален повод или просто вкус от дома. Искаме Crowdcart да стане място, на което можеш да разчиташ.',
        p4: 'Общността решава какво следва. Всяка заявка, групова поръчка и поръчка оформят платформата заедно. Присъедини се към нас!',
        v1t: 'Общността води', v1p: 'Общността решава кои продукти идват следващи. Заяви артикули, „гласувай“ с покупките си и помогни да оформите бъдещите групови поръчки заедно.',
        v2t: 'Достъпно чрез групов внос', v2p: 'Като обединяваме поръчки от интернационалци в Айндховен, внасяме на цени, които сами често биха били невъзможни.',
        v3t: 'Вкус от дома', v3p: 'От закуски и напитки до празнични основи — Crowdcart те държи близо до вкусовете, традициите и преживяванията, които липсват от дома.'
      },
      contact: {
        title: 'Пиши ни', subtitle: 'Имаш въпрос, предложение или искаш партньорство? Ще се радваме да чуем те.',
        name: 'Име', email: 'Имейл', reason_label: 'Причина за контакт', message: 'Съобщение', send: 'Изпрати', sending: 'Изпращане...',
        reason_general: 'Общ въпрос', reason_product: 'Заявка за продукт',
        ph_name: 'Иван Иванов', ph_email: 'ti@primer.bg', ph_message: 'Какво имаш предвид...',
        ph_message_product: 'Моля, кажете кой продукт бихте искали да видите, коя марка предпочитате за него и от кой магазин в родината ви бихте го купили. Посочете и приблизително колко бихте били готови да платите.',
        not_configured: 'Не може да се изпрати: настрой EmailJS в js/contact.js или създай таблицата contact_submissions в Supabase. Пиши на info@crowdcart.nl',
        sent_ok: 'Съобщението е изпратено! Ще се свържем скоро.',
        send_fail: 'Изпращането не успя. Пиши на info@crowdcart.nl',
        too_fast: 'Изчакай няколко секунди на страницата преди изпращане.',
        rate_limited: 'Твърде много съобщения от този браузър наскоро. Опитай по-късно или пиши на info@crowdcart.nl.'
      },
      footer: {
        tagline: 'Поръчвайте заедно. Спестете заедно. Усещайте се у дома.', quick: 'Бързи връзки', account: 'Акаунт', contact_h: 'Контакт',
        rights: '© 2026 Crowdcart. Всички права запазени.'
      },
      gb_page: {
        title: 'Активни групови поръчки', subtitle: 'Присъедини се според държавата си и спести при вноса',
        all: 'Всички държави', hu: 'Унгария', ro: 'Румъния', bg: 'България', loading: 'Зареждане на поръчките...',
        empty_title: 'Няма активни поръчки', empty_text: 'Провери отново скоро — добавяме нови често!',
        err_title: 'Неуспешно зареждане', err_try: 'Опресни страницата.'
      },
      gb_card: {
        view_details: 'Детайли', threshold: 'Прагът е достигнат!',
        until_ship: '{amount} до затваряне и изпращане до {place}',
        deadline_passed: 'Краен срок изтекъл', countdown: '{d}д {h}ч {m}м {s}с остават',
        contrib_one: '{n} вече е допринесъл', contrib_many: '{n} вече са допринесли',
        contrib_more: 'още {n} участници', contrib_avatar: 'Участник',
        be_first: 'Бъди първият, който допринася',
        opens_in: 'Отваря след {d}д {h}ч {m}м {s}с',
        open_for_orders: 'Отворено за поръчки',
        locked_label: 'Поръчките още не са отворени',
        opens_soon_banner: 'Тази групова поръчка скоро ще се отвори!'
      },
      gb_detail: {
        loading: 'Зареждане...', loading_products: 'Зареждане на продукти...', products: 'Продукти', no_products: 'Все още няма продукти.',
        add: 'Добави', add_locked: 'Скоро отваря',
        cart_locked: 'Поръчките се отключват, когато груповата поръчка отвори. Можеш да разгледаш продуктите по-долу.',
        not_open_yet: 'Тази групова поръчка още не приема поръчки.',
        cart: 'Количка', items: 'артикула', item: 'артикул', cart_empty: 'Количката е празна. Добави продукти!',
        total: 'Общо', place_order: 'Поръчай', placing: 'Поръчване...', placed: 'Поръчано',
        not_found: 'Поръчката не съществува', browse: 'Всички групови поръчки',
        until_ship: '{amount} до затваряне и изпращане до {place}',
        threshold_ok: 'Прагът е достигнат! Потвърждаваме поръчките.',
        order_ok: 'Поръчката е направена! Остава резервирана, докато груповата поръчка достигне прага.',
        view_mine: 'Виж в Моя Crowdcart', order_fail: 'Поръчката не успя.',
        dec: 'Намали количество', inc: 'Увеличи количество', remove: 'Премахни',
        each: 'бр.'
      },
      my: {
        title: 'Моят Crowdcart',
        subtitle: 'Груповите поръчки, в които участваш, твоите артикули и напредъкът към прага на вноса. Можеш да премахваш редове, докато поръчката е активна.',
        loading: 'Зареждане...', empty_title: 'Все още няма поръчки',
        empty_text: 'След като направиш поръчка, тя се появява тук с артикулите и напредъка.', browse: 'Групови поръчки',
        err: 'Неуспешно зареждане. Опресни страницата.',
        items: 'Твоите продукти', orders: 'Твоите поръчки', view_gb: 'Отвори груповата поръчка',
        until_ship: '{amount} до затваряне и изпращане до {place}', threshold_done: 'Тази групова поръчка достигна прага.',
        gb_status: 'Статус:', your_total: 'Твоят общо', remove: 'Премахни', locked: 'Заключено',
        remove_confirm: 'Премахваш ли този продукт от поръчката? Общата сума намалява.', remove_err: 'Премахването не успя.',
        order_dot: 'Поръчка ·', no_lines: 'Няма редове (поръчките може да са обновени).'
      },
      account: {
        details: 'Твоите данни', first: 'Име', last: 'Фамилия', pickup: 'Място за получаване', nationality: 'Националност',
        save: 'Запази', saving: 'Запазване...', saved: 'Запазено.', save_err: 'Грешка при запазване.', logout: 'Изход'
      },
      login: {
        title: 'Добре дошъл отново', subtitle: 'Влез в акаунта си в Crowdcart', email: 'Имейл', password: 'Парола',
        submit: 'Вход', logging: 'Влизане...', footer: 'Още нямаш акаунт в Crowdcart?', signup_link: 'Регистрирай се тук',
        err: 'Невалиден имейл или парола.', doc_title: 'Вход — Crowdcart'
      },
      signup: {
        title: 'Създай акаунт', subtitle: 'Присъедини се към Crowdcart и спести при групов внос',
        first: 'Име', last: 'Фамилия', email: 'Имейл', password: 'Парола',
        pickup: 'Място за получаване', nationality: 'Националност', nat_placeholder: 'Избери националност',
        submit: 'Създай акаунт', creating: 'Създаване...', footer: 'Вече имаш акаунт?', login_link: 'Вход',
        success: 'Акаунтът е създаден! Потвърди имейла, след това влез.',
        err: 'Нещо се обърка. Опитай отново.', ph_pass: 'Поне 6 знака', doc_title: 'Регистрация — Crowdcart'
      },
      nat: { hungarian: 'Унгарска', romanian: 'Румънска', bulgarian: 'Българска', other: 'Друго' },
      meta: {
        home_title: 'Crowdcart — Поръчвайте заедно. Спестете заедно. Усещайте се у дома.',
        gb_buys_title: 'Групови поръчки — Crowdcart',
        my_crowdcart_title: 'Моят Crowdcart — Crowdcart',
        login_title: 'Вход — Crowdcart',
        signup_title: 'Регистрация — Crowdcart',
        blog_title: 'Блог — Crowdcart',
        blog_post_title: '{title} — Crowdcart',
        contact_title: 'Контакт — Crowdcart'
      },
      blog: {
        nav_link: 'Блог',
        list_title: 'Новини и актуализации',
        list_subtitle: 'Новини, ръководства и истории от общността на Crowdcart',
        read_more: 'Прочети статията',
        back: '← Обратно към блога',
        loading: 'Зареждане на публикации...',
        empty_title: 'Все още няма публикации',
        empty_text: 'Провери отново скоро за новини и актуализации.',
        published: 'Публикувано',
        min_read: '{n} мин. четене',
        not_found: 'Публикацията не е намерена',
        not_found_text: 'Тази статия не съществува или е премахната.'
      }
    }
  };

  function walk(obj, parts, i) {
    if (!obj || i >= parts.length) return null;
    if (i === parts.length - 1) return obj[parts[i]];
    return walk(obj[parts[i]], parts, i + 1);
  }

  function t(key, vars) {
    var parts = key.split('.');
    var node = T[currentLocale] || T.en;
    var s = walk(node, parts, 0);
    if (typeof s !== 'string') {
      s = walk(T.en, parts, 0);
    }
    if (typeof s !== 'string') return key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(String(vars[k]));
      });
    }
    return s;
  }

  function nationalityToLocale(nat) {
    if (nat === 'Hungarian') return 'hu';
    if (nat === 'Romanian') return 'ro';
    if (nat === 'Bulgarian') return 'bg';
    if (nat === 'Other') return 'en';
    return 'en';
  }

  /** Nationalities that map to Crowdcart source countries (HU/RO/BG). "Other" is excluded — not a group-buy source country. */
  function isGroupBuySourceNationality(nat) {
    return nat === 'Hungarian' || nat === 'Romanian' || nat === 'Bulgarian';
  }

  function isSupported(code) {
    return SUPPORTED.indexOf(code) !== -1;
  }

  function getLocale() {
    return currentLocale;
  }

  function setRuntimeLocale(code) {
    if (!isSupported(code)) return;
    currentLocale = code;
    if (typeof document !== 'undefined') {
      document.documentElement.lang = code === 'en' ? 'en' : code;
    }
  }

  function setUserLocale(code) {
    if (!isSupported(code)) return;
    localStorage.setItem(LOCALE_KEY, code);
    setRuntimeLocale(code);
    applyDocument();
    if (typeof window.refreshCrowdcartAccountNav === 'function') {
      window.refreshCrowdcartAccountNav();
    }
    window.dispatchEvent(new CustomEvent('crowdcart:locale', { detail: { locale: code } }));
  }

  function resolveInitialLocale(session, profile) {
    var saved = localStorage.getItem(LOCALE_KEY);
    if (saved && isSupported(saved)) return saved;
    if (!session) return 'en';
    return nationalityToLocale(profile && profile.nationality);
  }

  function applyDocument() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!key) return;
      var val = t(key);
      if (el.tagName === 'TITLE') {
        document.title = val;
        return;
      }
      el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
    document.querySelectorAll('option[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    if (typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(new CustomEvent('crowdcart:i18n-applied'));
    }
  }

  function syncLangSelect() {
    var sel = document.getElementById('crowdcartLang');
    if (sel) sel.value = currentLocale;
  }

  function bindLangSelectOnce() {
    var sel = document.getElementById('crowdcartLang');
    if (!sel || sel.dataset.crowdcartBound === '1') return;
    sel.dataset.crowdcartBound = '1';
    sel.addEventListener('change', function () {
      setUserLocale(sel.value);
    });
  }

  function initPage() {
    bindLangSelectOnce();
    var quick = localStorage.getItem(LOCALE_KEY);
    if (quick && isSupported(quick)) {
      setRuntimeLocale(quick);
    } else {
      setRuntimeLocale('en');
    }
    applyDocument();
    syncLangSelect();

    if (typeof getSession !== 'function') {
      window.dispatchEvent(new CustomEvent('crowdcart:locale', { detail: { locale: currentLocale } }));
      return;
    }

    getSession().then(function (session) {
      if (!session) {
        if (!localStorage.getItem(LOCALE_KEY)) setRuntimeLocale('en');
        applyDocument();
        syncLangSelect();
        if (typeof initCrowdcartAccountNav === 'function') initCrowdcartAccountNav();
        window.dispatchEvent(new CustomEvent('crowdcart:locale', { detail: { locale: currentLocale } }));
        return;
      }
      if (typeof getProfile !== 'function') {
        if (!localStorage.getItem(LOCALE_KEY)) setRuntimeLocale('en');
        applyDocument();
        syncLangSelect();
        if (typeof initCrowdcartAccountNav === 'function') initCrowdcartAccountNav();
        window.dispatchEvent(new CustomEvent('crowdcart:locale', { detail: { locale: currentLocale } }));
        return;
      }
      return getProfile().then(function (profile) {
        if (!localStorage.getItem(LOCALE_KEY)) {
          setRuntimeLocale(resolveInitialLocale(session, profile));
        }
        applyDocument();
        syncLangSelect();
        if (typeof initCrowdcartAccountNav === 'function') initCrowdcartAccountNav();
        window.dispatchEvent(new CustomEvent('crowdcart:locale', { detail: { locale: currentLocale } }));
      }).catch(function () {
        if (!localStorage.getItem(LOCALE_KEY)) setRuntimeLocale('en');
        applyDocument();
        syncLangSelect();
        if (typeof initCrowdcartAccountNav === 'function') initCrowdcartAccountNav();
        window.dispatchEvent(new CustomEvent('crowdcart:locale', { detail: { locale: currentLocale } }));
      });
    });
  }

  window.CrowdcartI18n = {
    t: t,
    getLocale: getLocale,
    setUserLocale: setUserLocale,
    setRuntimeLocale: setRuntimeLocale,
    applyDocument: applyDocument,
    syncLangSelect: syncLangSelect,
    initPage: initPage,
    nationalityToLocale: nationalityToLocale,
    isGroupBuySourceNationality: isGroupBuySourceNationality,
    isSupported: isSupported
  };
})();
