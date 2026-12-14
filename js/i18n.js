// Language (English / Amharic) and dark mode support.
// Static text is swapped via data-i18n attributes; dynamic product-grid text
// (rendered by main.js) reads TRANSLATIONS directly through getLanguage().

const TRANSLATIONS = {
  en: {
    nav_home: "Home",
    nav_shop: "Shop",
    nav_men: "Men's Clothing",
    nav_women: "Women's Clothing",
    nav_wedding: "Wedding Dresses",
    nav_cultural: "Cultural Clothing",
    nav_accessories: "Accessories",
    nav_about: "About Us",
    nav_contact: "Contact Us",
    nav_shipping: "Payment & Delivery",
    nav_blog: "Blog",
    nav_faq: "FAQ",

    cat_men: "Men's Clothing",
    cat_women: "Women's Clothing",
    cat_wedding: "Wedding Dresses",
    cat_cultural: "Cultural Clothing",
    cat_accessories: "Accessories",

    whatsapp: "WhatsApp",
    telegram: "Telegram",
    phone: "Phone",
    email_label: "Email",

    footer_brand_blurb: "Authentic Ethiopian & Eritrean traditional wear, handcrafted and delivered with care.",
    footer_shop_heading: "Shop",
    footer_company_heading: "Company",
    footer_contact_heading: "Get in Touch",
    footer_rights: "All rights reserved.",

    empty_state: "No products in this category yet.",
    order_msg_prefix: "I'd like to order:",
    order_msg_generic: "Hello! I'd like to place an order.",

    cart_title: "Your Cart",
    cart_empty: "Your cart is empty.",
    add_to_cart: "Add to cart",
    cart_remove: "Remove",
    cart_subtotal: "Subtotal",
    cart_order_whatsapp: "Order via WhatsApp",
    cart_clear: "Clear cart",
    cart_close: "Close",
    cart_each: "each",
    cart_msg_intro: "Hello! I'd like to order the following items:",
    cart_msg_total: "Total",
    view_details: "View Details",
    quick_view_close: "Close",

    shop_collection: "Shop the Collection",
    order_whatsapp: "Order on WhatsApp",
    view_all: "View All Products",
    learn_more: "Learn More About Us",
    get_in_touch_btn: "Get in Touch",
    browse_shop: "Browse the Shop",
    filter_all: "All",

    sr_all_products: "All Products",
    sr_all_men: "All Men's Clothing Products",
    sr_all_women: "All Women's Clothing Products",
    sr_all_wedding: "All Wedding Dresses",
    sr_all_cultural: "All Cultural Clothing Products",
    sr_all_accessories: "All Accessories",

    hero_h1: "Authentic Ethiopian & Eritrean Traditional Wear",
    hero_p: "Handcrafted habesha kemis, wedding gowns, men's wear and cultural accessories, made with love and delivered to your door.",
    shop_by_category_eyebrow: "Shop by Category",
    shop_by_category_h2: "Find Your Perfect Piece",
    shop_by_category_p: "From everyday habesha kemis to wedding gowns and cultural accessories.",
    featured_eyebrow: "Featured",
    featured_h2: "Popular Picks",
    featured_p: "A few favorites from our collection. Message us to order any piece.",
    how_it_works_eyebrow: "How It Works",
    how_it_works_h2: "Simple, Personal Ordering",
    how_it_works_p: "No complicated checkout: just message us and we'll take care of the rest.",
    step1_h3: "Browse",
    step1_p: "Explore our collection and pick the pieces you love.",
    step2_h3: "Message Us",
    step2_p: "Tap \"WhatsApp\" or \"Telegram\" on any item to send us your order details.",
    step3_h3: "Receive",
    step3_p: "We confirm your order, arrange payment and delivery, then ship it to you.",
    our_story_eyebrow: "Our Story",
    our_story_h2: "Rooted in Tradition, Made with Love",
    our_story_p: "Habesha Dresses brings you handcrafted Ethiopian and Eritrean traditional wear, from everyday habesha kemis to wedding gowns, men's wear and cultural accessories. Each piece celebrates the artistry of tilet weaving and the pride of Habesha heritage.",

    shop_banner_eyebrow: "Full Collection",
    shop_banner_h1: "Shop All Products",
    shop_banner_p: "Browse every piece in our collection, or filter by category.",

    men_eyebrow: "For Him",
    men_p: "Handcrafted habesha shirts and traditional menswear, from everyday wear to special occasions.",
    women_eyebrow: "For Her",
    women_p: "Beautiful habesha kemis for every occasion, from everyday elegance to special celebrations.",
    wedding_eyebrow: "Your Big Day",
    wedding_p: "Stunning bridal gowns that blend timeless Habesha tradition with modern elegance.",
    cultural_eyebrow: "Heritage",
    cultural_p: "Distinctive regional and cultural pieces that celebrate the diversity of Habesha heritage.",
    accessories_eyebrow: "Finishing Touches",
    accessories_p: "Handwoven mesob baskets and traditional pieces to complete your home or celebration.",

    about_banner_h1: "About Habesha Dresses",
    about_banner_p: "Celebrating Ethiopian and Eritrean heritage, one handcrafted piece at a time.",
    who_we_are_eyebrow: "Who We Are",
    who_we_are_h2: "Tradition, Woven by Hand",
    about_p1: "was founded out of a love for the rich textile traditions of Ethiopia and Eritrea. Every habesha kemis, shirt and gown we offer is inspired by the generations of weavers and tailors who have kept the art of tilet embroidery alive.",
    about_p2: "We work with skilled artisans to bring you authentic, well-made traditional wear, whether you're dressing for a wedding, a holiday, a cultural celebration, or simply want to carry a piece of home with you wherever you are.",
    values_eyebrow: "What We Believe",
    values_h2: "Our Values",
    value1_h3: "Authenticity",
    value1_p: "Every piece reflects genuine Habesha craftsmanship, patterns and materials.",
    value2_h3: "Quality",
    value2_p: "We carefully select each item for its fabric, embroidery and finish.",
    value3_h3: "Personal Service",
    value3_p: "No faceless checkout: you talk directly to us about your order, every time.",
    where_we_are_eyebrow: "Where We Are",
    based_in_prefix: "Based in",
    about_p3a: "We ship across Ethiopia and can arrange delivery abroad. See our",
    about_p3b: "page for details, or message us directly with any questions.",

    contact_banner_eyebrow: "We'd Love to Hear From You",
    contact_banner_p: "Have a question, a custom request, or ready to order? Reach us directly below.",
    contact_card_wa_p: "The fastest way to reach us. Send a message with the item you'd like and we'll confirm details, payment and delivery.",
    contact_card_wa_btn: "Chat on WhatsApp",
    contact_card_tg_p: "Prefer Telegram? Message us there and we'll get back to you as soon as possible.",
    contact_card_tg_btn: "Message on Telegram",
    contact_card_phone_p: "Call or text us directly during business hours.",
    contact_card_email_p: "For detailed questions or custom orders, send us an email.",
    our_location_eyebrow: "Our Location",
    our_locations_h2: "Visit Us",
    loc_shiromeda: "Shiromeda",
    loc_megenagna: "Megenagna",
    contact_browse_p: "Browse our full collection before you reach out, it helps us get your order right the first time.",

    shipping_banner_eyebrow: "Good to Know",
    shipping_banner_h1: "Payment & Delivery Information",
    shipping_banner_p: "Everything you need to know before placing your order.",
    payment_methods_h2: "Payment Methods",
    pm_li1: "Telebirr (account name: Ermiyas)",
    pm_li2: "Commercial Bank of Ethiopia (CBE)",
    pm_li3: "Bank of Abyssinia",
    pm_li4: "Cash on delivery (within Addis Ababa only)",
    pm_li5: "International bank transfer or money transfer service for orders shipped abroad",
    pm_note: "Full payment details are shared once your order is confirmed via WhatsApp or Telegram.",
    delivery_h2: "Delivery",
    dl_li1: "Addis Ababa: 1–3 business days",
    dl_li2: "Other regions in Ethiopia: 3–7 business days via courier",
    dl_li3: "International orders: 1–3 weeks depending on destination",
    dl_li4: "Delivery fees vary by location and are confirmed at the time of order",
    order_processing_h2: "Order Processing",
    op_li1: "Ready-made items: dispatched within 2–3 business days of payment confirmation",
    op_li2: "Made-to-order or custom-sized pieces: please allow 1–3 weeks for tailoring",
    op_li3: "We'll keep you updated on your order status via WhatsApp or Telegram",
    returns_h2: "Returns & Exchanges",
    rt_li1: "Please check sizing carefully before ordering. We're happy to help you choose the right fit",
    rt_li2: "Exchanges are accepted within 3 days of delivery for unworn items in original condition",
    rt_li3: "Custom-made or altered pieces are final sale",
    rt_li4: "Contact us directly to arrange any exchange",
    questions_eyebrow: "Questions?",
    questions_h2: "We're Happy to Help",
    questions_p: "Message us on WhatsApp or Telegram and we'll walk you through sizing, payment and delivery for your order.",

    blog_banner_eyebrow: "Buying Guide",
    blog_banner_h1: "The Habesha Dress Buying Guide",
    blog_banner_p: "Styles, fabrics and tips for choosing your next piece of Ethiopian or Eritrean traditional wear.",
  },

  am: {
    nav_home: "መነሻ",
    nav_shop: "ሱቅ",
    nav_men: "የወንዶች ልብስ",
    nav_women: "የሴቶች ልብስ",
    nav_wedding: "የሰርግ ቀሚስ",
    nav_cultural: "የባህል ልብስ",
    nav_accessories: "ጌጣጌጦች",
    nav_about: "ስለ እኛ",
    nav_contact: "አግኙን",
    nav_shipping: "ክፍያ እና ርክክብ",
    nav_blog: "ጦማር",
    nav_faq: "ተደጋጋሚ ጥያቄዎች",

    cat_men: "የወንዶች ልብስ",
    cat_women: "የሴቶች ልብስ",
    cat_wedding: "የሰርግ ቀሚስ",
    cat_cultural: "የባህል ልብስ",
    cat_accessories: "ጌጣጌጦች",

    whatsapp: "ዋትስአፕ",
    telegram: "ቴሌግራም",
    phone: "ስልክ",
    email_label: "ኢሜል",

    footer_brand_blurb: "ትክክለኛ የኢትዮጵያ እና የኤርትራ ባህላዊ አልባሳት፣ በጥንቃቄ የተሰሩና የሚደርስልዎ።",
    footer_shop_heading: "ሱቅ",
    footer_company_heading: "ድርጅት",
    footer_contact_heading: "ያግኙን",
    footer_rights: "መብቱ በህግ የተጠበቀ ነው።",

    empty_state: "በዚህ ምድብ ውስጥ እስካሁን ዕቃዎች የለም።",
    order_msg_prefix: "ይህን ማዘዝ እፈልጋለው:",
    order_msg_generic: "ሰላም! ትዕዛዝ ማድረግ እፈልጋለው።",

    cart_title: "የእርስዎ ጋሪ",
    cart_empty: "ጋሪዎ ባዶ ነው።",
    add_to_cart: "ወደ ጋሪ ጨምር",
    cart_remove: "አስወግድ",
    cart_subtotal: "ድምር",
    cart_order_whatsapp: "በዋትስአፕ ይዘዙ",
    cart_clear: "ጋሪ አጽዳ",
    cart_close: "ዝጋ",
    cart_each: "በእያንዳንዱ",
    cart_msg_intro: "ሰላም! የሚከተሉትን ዕቃዎች ማዘዝ እፈልጋለው:",
    cart_msg_total: "ጠቅላላ",
    view_details: "ዝርዝር ይመልከቱ",
    quick_view_close: "ዝጋ",

    shop_collection: "ግዢ ይጀምሩ",
    order_whatsapp: "በዋትስአፕ ይዘዙ",
    view_all: "ሁሉንም ዕቃዎች ይዩ",
    learn_more: "ስለ እኛ የበለጠ ይወቁ",
    get_in_touch_btn: "ያግኙን",
    browse_shop: "ሱቁን ይመልከቱ",
    filter_all: "ሁሉም",

    sr_all_products: "ሁሉም ዕቃዎች",
    sr_all_men: "ሁሉም የወንዶች ልብስ ዕቃዎች",
    sr_all_women: "ሁሉም የሴቶች ልብስ ዕቃዎች",
    sr_all_wedding: "ሁሉም የሰርግ ቀሚሶች",
    sr_all_cultural: "ሁሉም የባህል ልብስ ዕቃዎች",
    sr_all_accessories: "ሁሉም ጌጣጌጦች",

    hero_h1: "ትክክለኛ የኢትዮጵያ እና የኤርትራ ባህላዊ አልባሳት",
    hero_p: "በእጅ የተሰሩ የሀበሻ ቀሚሶች፣ የሰርግ ቀሚሶች፣ የወንዶች ልብሶችና የባህል ጌጣጌጦች፣ በፍቅር የተሰሩና እስከ እናንተ ቤት ድረስ የሚደርሱ።",
    shop_by_category_eyebrow: "በምድብ ይግዙ",
    shop_by_category_h2: "የሚመጥንዎትን ይምረጡ",
    shop_by_category_p: "ከመደበኛ የሀበሻ ቀሚስ እስከ የሰርግ ቀሚስና የባህል ጌጣጌጦች ድረስ።",
    featured_eyebrow: "ተለይተው የቀረቡ",
    featured_h2: "ተመራጭ ዕቃዎች",
    featured_p: "ከስብስባችን ውስጥ ተመራጭ ዕቃዎች። ለማዘዝ መልዕክት ይላኩልን።",
    how_it_works_eyebrow: "እንዴት እንደሚሰራ",
    how_it_works_h2: "ቀላልና ግላዊ የመዘዝ ሂደት",
    how_it_works_p: "ውስብስብ ክፍያ የለም፤ መልዕክት ብቻ ይላኩና ቀሪውን እኛ እናስተናግዳለን።",
    step1_h3: "ይመልከቱ",
    step1_p: "ስብስባችንን ይመልከቱና የወደዱትን ይምረጡ።",
    step2_h3: "መልዕክት ይላኩልን",
    step2_p: "በፈለጉት ዕቃ ላይ «ዋትስአፕ» ወይም «ቴሌግራም» ይጫኑና የትዕዛዝ ዝርዝርዎን ይላኩልን።",
    step3_h3: "ይደርስልዎታል",
    step3_p: "ትዕዛዝዎን እናረጋግጥና ክፍያና ርክክብ ካዘጋጅን በኋላ እንደርስልዎታለን።",
    our_story_eyebrow: "ታሪካችን",
    our_story_h2: "በባህል የተመሰረተ፣ በፍቅር የተሰራ",
    our_story_p: "ሀበሻ ልብሶች በእጅ የተሰሩ የኢትዮጵያና የኤርትራ ባህላዊ አልባሳትን ያቀርብልዎታል፤ ከመደበኛ የሀበሻ ቀሚስ እስከ የሰርግ ቀሚስ፣ የወንዶች ልብስና የባህል ጌጣጌጦች ድረስ። እያንዳንዱ ዕቃ የትዕልት ሽመና ጥበብንና የሀበሻ ቅርስ ክብርን ያንፀባርቃል።",

    shop_banner_eyebrow: "ሙሉ ስብስብ",
    shop_banner_h1: "ሁሉንም ዕቃዎች ይግዙ",
    shop_banner_p: "በስብስባችን ውስጥ ያለውን እያንዳንዱን ዕቃ ይመልከቱ፣ ወይም በምድብ ያጣሩ።",

    men_eyebrow: "ለወንድ",
    men_p: "በእጅ የተሰሩ የሀበሻ ሸሚዞችና ባህላዊ የወንዶች አልባሳት፣ ከዕለታዊ አልባሳት እስከ ልዩ ዝግጅቶች ድረስ።",
    women_eyebrow: "ለሴት",
    women_p: "ለማንኛውም ዝግጅት የሚመጥን ውብ የሀበሻ ቀሚስ፣ ከዕለታዊ ውበት እስከ ልዩ በዓላት ድረስ።",
    wedding_eyebrow: "ትልቁ ቀንዎ",
    wedding_p: "ዘመን ተሻጋሪ የሀበሻ ባህልን ከዘመናዊ ውበት ጋር የሚያጣምሩ ድንቅ የሰርግ ቀሚሶች።",
    cultural_eyebrow: "ቅርስ",
    cultural_p: "የሀበሻ ቅርስን ልዩነት የሚያንፀባርቁ የየአካባቢው ልዩ ባህላዊ ዕቃዎች።",
    accessories_eyebrow: "ማስዋቢያዎች",
    accessories_p: "ቤትዎን ወይም ዝግጅትዎን የሚያሟሉ በእጅ የተሰሩ የመሶብ ቅርጫቶችና ባህላዊ ዕቃዎች።",

    about_banner_h1: "ስለ ሀበሻ ልብሶች",
    about_banner_p: "የኢትዮጵያና የኤርትራ ቅርስን እያንዳንዱን በእጅ የተሰራ ዕቃ እያከበርን።",
    who_we_are_eyebrow: "እኛ ማን ነን",
    who_we_are_h2: "በእጅ የተሰራ ባህል",
    about_p1: "ለኢትዮጵያና ለኤርትራ ሃብታም የጨርቃ ጨርቅ ባህል ካለው ፍቅር የተነሳ ተመሠረተ። የምናቀርበው እያንዳንዱ የሀበሻ ቀሚስ፣ ሸሚዝና ቀሚስ ለዘመናት የኖረውን የሽመናና የልብስ ስፊ ጥበብ ያንፀባርቃል።",
    about_p2: "ለሰርግ፣ ለበዓል፣ ለባህል ዝግጅት ለመልበስ ወይም የቤትዎን ትዝታ የትም ቦታ ይዘው ለመጓዝ ፈልገው ይሁን፣ ትክክለኛና በጥንቃቄ የተሰራ ባህላዊ አልባሳት እንዲያገኙ ከብቁ የእጅ ጥበብ ባለሙያዎች ጋር እንሰራለን።",
    values_eyebrow: "የምናምንበት",
    values_h2: "እሴቶቻችን",
    value1_h3: "ትክክለኛነት",
    value1_p: "እያንዳንዱ ዕቃ እውነተኛ የሀበሻ የእጅ ጥበብ፣ ንድፍና ጥራት ያለው ጨርቅ ያንፀባርቃል።",
    value2_h3: "ጥራት",
    value2_p: "እያንዳንዱን ዕቃ ለጨርቁ፣ ለጥልፉና ለአጨራረሱ በጥንቃቄ እንመርጣለን።",
    value3_h3: "ግላዊ አገልግሎት",
    value3_p: "ስም የለሽ ክፍያ የለም፤ ስለ ትዕዛዝዎ በቀጥታ ከእኛ ጋር ሁሌም ይነጋገራሉ።",
    where_we_are_eyebrow: "የምገኝበት ቦታ",
    based_in_prefix: "የሚገኘው",
    about_p3a: "በመላው ኢትዮጵያ እናደራርሳለን፣ ለውጭ ሀገርም ርክክብ ማዘጋጀት ይቻላል። ዝርዝር ለማግኘት የ",
    about_p3b: "ገጽን ይመልከቱ፣ ወይም ጥያቄ ካለዎት በቀጥታ ይላኩልን።",

    contact_banner_eyebrow: "ከእርስዎ መስማት እንፈልጋለን",
    contact_banner_p: "ጥያቄ አለዎት፣ ልዩ ትዕዛዝ ይፈልጋሉ ወይስ ለማዘዝ ተዘጋጅተዋል? ከዚህ በታች በቀጥታ ያግኙን።",
    contact_card_wa_p: "እኛን ለማግኘት ፈጣኑ መንገድ። የሚፈልጉትን ዕቃ የያዘ መልዕክት ይላኩልን፤ ዝርዝሩን፣ ክፍያውንና ርክክቡን እናረጋግጣለን።",
    contact_card_wa_btn: "በዋትስአፕ ይወያዩ",
    contact_card_tg_p: "ቴሌግራም ይመርጣሉ? እዛ መልዕክት ይላኩልንና በተቻለ ፍጥነት እንመልስልዎታለን።",
    contact_card_tg_btn: "በቴሌግራም ይላኩ",
    contact_card_phone_p: "በስራ ሰዓት በቀጥታ ይደውሉልን ወይም ይላኩልን።",
    contact_card_email_p: "ለዝርዝር ጥያቄዎች ወይም ልዩ ትዕዛዞች ኢሜል ይላኩልን።",
    our_location_eyebrow: "የምገኝበት ቦታ",
    our_locations_h2: "ይጎብኙን",
    loc_shiromeda: "ሽሮ ሜዳ",
    loc_megenagna: "መገናኛ",
    contact_browse_p: "ከማግኘትዎ በፊት ሙሉ ስብስባችንን ይመልከቱ፣ ይህ ትዕዛዝዎን ከመጀመሪያው በትክክል እንድናደርግ ይረዳናል።",

    shipping_banner_eyebrow: "ጠቃሚ መረጃ",
    shipping_banner_h1: "የክፍያ እና ርክክብ መረጃ",
    shipping_banner_p: "ትዕዛዝ ከማድረግዎ በፊት ማወቅ ያለብዎት ነገር ሁሉ።",
    payment_methods_h2: "የክፍያ መንገዶች",
    pm_li1: "ቴሌብር (ስም: Ermiyas)",
    pm_li2: "የኢትዮጵያ ንግድ ባንክ (CBE)",
    pm_li3: "የአቢሲኒያ ባንክ",
    pm_li4: "ገንዘብ በርክክብ ጊዜ (በአዲስ አበባ ውስጥ ብቻ)",
    pm_li5: "ለውጭ ሀገር ትዕዛዞች ዓለም አቀፍ የባንክ ማስተላለፍ ወይም የገንዘብ ማስተላለፍ አገልግሎት",
    pm_note: "ትዕዛዝዎ በዋትስአፕ ወይም በቴሌግራም ከተረጋገጠ በኋላ ሙሉ የክፍያ ዝርዝር ይገለጻል።",
    delivery_h2: "ርክክብ",
    dl_li1: "አዲስ አበባ፦ 1–3 የስራ ቀናት",
    dl_li2: "በሌሎች የኢትዮጵያ አካባቢዎች፦ 3–7 የስራ ቀናት በመልዕክተኛ",
    dl_li3: "ዓለም አቀፍ ትዕዛዞች፦ እንደ መድረሻው 1–3 ሳምንታት",
    dl_li4: "የርክክብ ክፍያ እንደ አካባቢው ይለያያል እና በትዕዛዝ ጊዜ ይረጋገጣል",
    order_processing_h2: "የትዕዛዝ ሂደት",
    op_li1: "የተሰናዱ ዕቃዎች፦ ክፍያ ከተረጋገጠ በኋላ በ2–3 የስራ ቀናት ይላካሉ",
    op_li2: "በትዕዛዝ የሚሰሩ ወይም የተለየ መጠን ያላቸው ዕቃዎች፦ ለስፊት 1–3 ሳምንታት ይጠብቁ",
    op_li3: "ስለ ትዕዛዝዎ ሁኔታ በዋትስአፕ ወይም በቴሌግራም እናሳውቅዎታለን",
    returns_h2: "ተመላሽ እና ልውውጥ",
    rt_li1: "ከማዘዝዎ በፊት መጠኑን በጥንቃቄ ያረጋግጡ። ትክክለኛውን መጠን እንድንመርጥልዎ በደስታ እንረዳለን",
    rt_li2: "ያልተለበሱና ዋናው ሁኔታቸው ላይ ያሉ ዕቃዎች ከርክክብ በ3 ቀናት ውስጥ ሊለወጡ ይችላሉ",
    rt_li3: "በትዕዛዝ የተሰሩ ወይም የተቀየሩ ዕቃዎች የመጨረሻ ሽያጭ ናቸው",
    rt_li4: "ለልውውጥ በቀጥታ ያግኙን",
    questions_eyebrow: "ጥያቄ አለዎት?",
    questions_h2: "በደስታ እንረዳዎታለን",
    questions_p: "በዋትስአፕ ወይም በቴሌግራም መልዕክት ይላኩልን፤ ስለ መጠን፣ ክፍያና ርክክብ እናስረዳዎታለን።",

    blog_banner_eyebrow: "የግዢ መመሪያ",
    blog_banner_h1: "የሀበሻ ልብስ መግዣ መመሪያ",
    blog_banner_p: "ቀጣዩን የኢትዮጵያ ወይም የኤርትራ ባህላዊ ልብስዎን ለመምረጥ የሚረዱ ስልቶች፣ ጨርቆችና ምክሮች።",
  },
};

function getLanguage() {
  try {
    return localStorage.getItem("habesha-lang") || "en";
  } catch (e) {
    return "en";
  }
}

function dict() {
  return TRANSLATIONS[getLanguage()] || TRANSLATIONS.en;
}

function applyLanguage(lang) {
  const safeLang = TRANSLATIONS[lang] ? lang : "en";
  try {
    localStorage.setItem("habesha-lang", safeLang);
  } catch (e) {}
  document.documentElement.lang = safeLang === "am" ? "am" : "en";
  const d = TRANSLATIONS[safeLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (d[key] !== undefined) el.textContent = d[key];
  });
  const toggle = document.getElementById("lang-toggle");
  if (toggle) toggle.textContent = safeLang === "am" ? "EN" : "አዛ";
  document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: safeLang } }));
}

function initLanguageToggle() {
  const actions = document.querySelector(".header-actions");
  if (!actions || document.getElementById("lang-toggle")) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "lang-toggle";
  btn.className = "lang-toggle";
  btn.setAttribute("aria-label", "Switch language / ቀንቀ ይቀያር");
  btn.textContent = getLanguage() === "am" ? "EN" : "አዛ";
  btn.addEventListener("click", () => {
    applyLanguage(getLanguage() === "am" ? "en" : "am");
  });
  actions.insertBefore(btn, actions.firstChild);
}

function getTheme() {
  try {
    const stored = localStorage.getItem("habesha-theme");
    if (stored === "dark" || stored === "light") return stored;
  } catch (e) {}
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  const safeTheme = theme === "dark" ? "dark" : "light";
  try {
    localStorage.setItem("habesha-theme", safeTheme);
  } catch (e) {}
  if (safeTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  const toggle = document.getElementById("theme-toggle");
  if (toggle) toggle.textContent = safeTheme === "dark" ? "☀️" : "🌙";
}

function initThemeToggle() {
  const actions = document.querySelector(".header-actions");
  if (!actions || document.getElementById("theme-toggle")) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "theme-toggle";
  btn.className = "theme-toggle";
  btn.setAttribute("aria-label", "Toggle dark mode");
  btn.textContent = getTheme() === "dark" ? "☀️" : "🌙";
  btn.addEventListener("click", () => {
    applyTheme(getTheme() === "dark" ? "light" : "dark");
  });
  actions.insertBefore(btn, actions.firstChild);
}

applyLanguage(getLanguage());
initLanguageToggle();
initThemeToggle();
