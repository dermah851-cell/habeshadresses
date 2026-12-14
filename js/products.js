// Product catalog data: edit names, prices (in ETB) and categories here.
// category must be one of: men, women, wedding, cultural, accessories
const PRODUCTS = [
  {
    "id": 1,
    "name": "Classic Embroidered Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3200,
    "image": "images/men/men-1.jpg",
    "alt": "Man in a white habesha suit densely embroidered with small gold and silver cross motifs across the chest and cuffs, wearing sunglasses on an outdoor staircase",
    "description": "A white two-piece habesha suit with a yoke densely embroidered in small gold and silver cross motifs, echoing the crosses commonly woven into Ethiopian Orthodox tilet borders. The cuffs repeat the same pattern. A versatile choice for weddings, church holidays, and other formal gatherings."
  },
  {
    "id": 2,
    "name": "Teal Tilet Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3350,
    "image": "images/men/men-2.jpg",
    "alt": "Man seated for a studio portrait in a white habesha shirt with turquoise and gold diamond tilet embroidery down the front placket and cuffs",
    "description": "A white habesha shirt with a turquoise and gold diamond-pattern tilet panel down the front placket and matching cuffs, finished with a raised mandarin collar. The diamond lattice is a classic tilet motif traditionally hand-loomed into shamma borders. Suits church holidays or smart daily wear."
  },
  {
    "id": 3,
    "name": "Golden Cross Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3450,
    "image": "images/men/men-3.jpg",
    "alt": "Man in a white habesha suit with gold and silver cross-motif embroidery, descending an outdoor staircase in sunglasses",
    "description": "A white habesha suit finished with gold and silver cross-motif embroidery across the chest panel, in the same embroidery family as our Classic style but with its own layout. A solid option for weddings and Orthodox holiday services where guests dress in full habesha sets."
  },
  {
    "id": 4,
    "name": "Short-Sleeve Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3600,
    "image": "images/men/men-4.jpg",
    "alt": "Close studio portrait of a man in a white habesha shirt with turquoise and gold diamond tilet embroidery down the front and cuffs",
    "description": "A close-fit white habesha shirt with the turquoise and gold diamond tilet pattern running down the front and across the cuffs, paired with a mandarin collar. Lighter in construction than the full suits, making it comfortable for warmer-weather church visits or family gatherings."
  },
  {
    "id": 5,
    "name": "Silver Beaded Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3750,
    "image": "images/men/men-5.jpg",
    "alt": "Studio portrait of a smiling man in a white habesha shirt with turquoise and gold diamond-pattern tilet embroidery on the chest and cuffs",
    "description": "A white habesha shirt carrying the same turquoise and gold diamond tilet embroidery on the chest and cuffs, cut for a relaxed, slightly looser fit. A dependable choice for someone who wants the traditional look without a full formal suit."
  },
  {
    "id": 6,
    "name": "Turquoise Pattern Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3900,
    "image": "images/men/men-6.jpg",
    "alt": "Man in a white habesha shirt with mint-green and silver scalloped chevron embroidery at the chest, paired with white trousers and black boots",
    "description": "A white habesha shirt with a mint-green and silver scalloped chevron panel across the chest that narrows to a point near the waist, paired here with white trousers. The scalloped edge is a tilet detail usually reserved for dressier pieces. Suits weddings or holiday portraits."
  },
  {
    "id": 7,
    "name": "Rose Gold Tilet Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4000,
    "image": "images/men/men-7.jpg",
    "alt": "Bearded man in a white habesha shirt with mint-green and gold diamond tilet embroidery down the front, seated against a leaf-shadow backdrop",
    "description": "A white habesha shirt with mint-green and gold diamond tilet embroidery down the front, cut with a slightly dressier silhouette. The diamond pattern is woven in the same style used for generations in Ethiopian shamma weaving. Good for religious holidays and family celebrations."
  },
  {
    "id": 8,
    "name": "Two-Piece Habesha Suit",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4150,
    "image": "images/men/men-8.jpg",
    "alt": "Back view of a man in a white habesha shirt showing mint-green and silver beaded embroidery across the shoulders and down the spine",
    "description": "Shown from the back to highlight what a well-made habesha shirt looks like from behind: a mint-green and silver beaded yoke across both shoulders that tapers into a line of small cross medallions down the spine. Sold as a two-piece suit with matching trousers for weddings."
  },
  {
    "id": 9,
    "name": "Formal Habesha Shirt, Ivory",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4300,
    "image": "images/men/men-9.jpg",
    "alt": "Man seated indoors in a white habesha shirt with teal and silver medallion embroidery filling a high mandarin collar yoke",
    "description": "An ivory habesha shirt with a teal and silver medallion pattern filling a high mandarin-collar yoke, giving it a more formal, buttoned-up look than our open-collar styles. Suited to church services, graduations, and other occasions calling for a neater finish."
  },
  {
    "id": 10,
    "name": "Groom's Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4450,
    "image": "images/men/men-10.jpg",
    "alt": "Man standing in a white habesha shirt with mint-green and silver scalloped chevron embroidery at the chest, hands in pockets",
    "description": "A relaxed-fit white habesha shirt with a mint-green and silver scalloped chevron chest panel, styled here for a casual stance with hands in pockets. Despite the name, it works equally well for grooms, groomsmen, or any guest at a wedding or holiday gathering."
  },
  {
    "id": 11,
    "name": "Classic Embroidered Habesha Shirt Style 11",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4550,
    "image": "images/men/men-11.jpg",
    "alt": "Man leaning on a railing in a white habesha shirt with teal and silver sunburst and circular medallion embroidery sweeping across the chest",
    "description": "A white habesha shirt with a teal and silver sunburst-and-medallion pattern sweeping diagonally across the chest, a bolder take on the usual straight-panel tilet layout. A good option for someone who wants a traditional shirt with a more modern asymmetric design."
  },
  {
    "id": 12,
    "name": "Teal Tilet Habesha Shirt Style 12",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4700,
    "image": "images/men/men-12.jpg",
    "alt": "Man descending an outdoor staircase in a white habesha suit with dense gold and silver cross-motif embroidery across the chest",
    "description": "A white habesha suit with dense gold and silver cross-motif embroidery covering the chest panel, part of the same richly embroidered family as our earlier cross-pattern styles. Suited for weddings and major Orthodox holidays."
  },
  {
    "id": 13,
    "name": "Golden Cross Habesha Shirt Style 13",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4850,
    "image": "images/men/men-13.jpg",
    "alt": "Man in a white habesha shirt with a rust, gold and pink sunburst embroidery fanning diagonally across the chest and small embroidered crosses",
    "description": "A white habesha shirt with a rust, gold, and pink sunburst pattern fanning diagonally from the hem upward, dotted with small embroidered crosses above it. The warmer rust-and-pink colorway is a less common alternative to the usual teal or turquoise tilet work."
  },
  {
    "id": 14,
    "name": "Short-Sleeve Habesha Shirt Style 14",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5000,
    "image": "images/men/men-14.jpg",
    "alt": "Close portrait of a man in a white habesha shirt with rust, gold and pink sunburst embroidery and embroidered crosses on the chest",
    "description": "The same rust, gold, and pink sunburst embroidery as our Style 13, shown here in close detail so the fine beadwork and small embroidered crosses are easier to see before ordering. A statement piece for weddings or festive church holidays."
  },
  {
    "id": 15,
    "name": "Silver Beaded Habesha Shirt Style 15",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5100,
    "image": "images/men/men-15.jpg",
    "alt": "Man in a white habesha shirt with a diagonal rose-gold and cream floral medallion sash embroidery running from shoulder to hem",
    "description": "A white habesha shirt with a diagonal rose-gold and cream floral-medallion sash running from shoulder to hem, instead of the more common straight center panel. The sash layout gives it a distinct silhouette for weddings and formal portraits."
  },
  {
    "id": 16,
    "name": "Turquoise Pattern Habesha Shirt Style 16",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5250,
    "image": "images/men/men-16.jpg",
    "alt": "Bearded man in a white habesha shirt with a diagonal rose-gold floral medallion embroidery band across the chest",
    "description": "Another take on the diagonal rose-gold floral-medallion band, cut for a slightly broader chest panel. Pairs naturally with white trousers for a full habesha look at weddings and religious celebrations."
  },
  {
    "id": 17,
    "name": "Rose Gold Tilet Shirt Style 17",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5400,
    "image": "images/men/men-17.jpg",
    "alt": "Man adjusting the collar of a short-sleeve ivory habesha shirt trimmed with gold and pink zigzag tilet embroidery down the placket",
    "description": "A short-sleeve ivory habesha shirt trimmed in a gold and pink zigzag tilet pattern down the placket and around the cuffs. The short sleeve makes it a practical choice for warm-weather holidays or daytime wedding events."
  },
  {
    "id": 18,
    "name": "Two-Piece Habesha Suit Style 18",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5550,
    "image": "images/men/men-18.jpg",
    "alt": "Man in a short-sleeve ivory habesha shirt with gold and pink zigzag tilet embroidery bordering the placket and sleeve cuffs",
    "description": "The same gold and pink zigzag tilet trim as our Style 17, bordering the placket and sleeve cuffs of a short-sleeve ivory shirt. Sold as a two-piece set, it suits both religious holidays and more casual family gatherings."
  },
  {
    "id": 19,
    "name": "Formal Habesha Shirt, Ivory Style 19",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5650,
    "image": "images/men/men-19.jpg",
    "alt": "Man in a silver sequined habesha shirt with symmetrical medallion embroidery, standing outdoors at night with city lights in the background",
    "description": "A silver sequined habesha shirt with a symmetrical medallion pattern spanning the shoulders and chest, giving it more shine than our matte tilet styles. Its evening-appropriate sparkle suits receptions and night-time wedding celebrations."
  },
  {
    "id": 20,
    "name": "Groom's Habesha Shirt Style 20",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5800,
    "image": "images/men/men-20.jpg",
    "alt": "Side angle of a man in the same silver sequined habesha shirt with medallion embroidery, outdoors at night with city lights behind him",
    "description": "A side view of the same silver sequined medallion shirt as our Style 19, showing how the pattern wraps around the shoulder seam. A fitting choice for a groom or groomsman at an evening reception."
  },
  {
    "id": 21,
    "name": "Cross-Embroidered Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3800,
    "image": "images/men/men-21.jpg",
    "alt": "Man wearing a white habesha shirt with an orange and gold cross-pattern embroidered yoke across the chest",
    "description": "A white habesha shirt with an orange and gold cross-pattern yoke across the chest, a warmer color combination than the more common gold-and-silver crosses. A comfortable option for everyday wear during religious holidays."
  },
  {
    "id": 22,
    "name": "Tilet Embroidered Habesha Dress",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 3950,
    "image": "images/women/women-2.jpg",
    "alt": "Woman in an off-white habesha kemis with a multicolor red, teal and gold tilet border down the center panel and cuffs, matching netela draped over her shoulder, standing in a forest setting",
    "description": "An off-white habesha kemis with a multicolor red, teal, and gold tilet border running down the center panel and across the cuffs, paired with a matching netela draped over one shoulder. Suited to church holidays, weddings, and cultural celebrations."
  },
  {
    "id": 23,
    "name": "Netela Shawl Habesha Dress",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4050,
    "image": "images/women/women-3.jpg",
    "alt": "Woman in a cream habesha kemis with a bold multicolor red, blue and gold tilet panel down the front and on wide puffed sleeves, standing beside a stone archway",
    "description": "A cream habesha kemis with a bold red, blue, and gold tilet panel down the front and wide puffed sleeves that give it a fuller, more dramatic shape than slimmer styles. Works well for weddings or as a statement piece for cultural events."
  },
  {
    "id": 24,
    "name": "Modern Habesha Kemis",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4200,
    "image": "images/women/women-4.jpg",
    "alt": "Seated woman in a cream habesha kemis with a red, teal and gold diamond-pattern tilet border and matching netela, forest backdrop",
    "description": "A cream habesha kemis with a red, teal, and gold diamond-pattern tilet border and a matching netela shawl, shown seated to highlight how the fabric drapes when worn. Suited to both religious holidays and everyday formal occasions."
  },
  {
    "id": 25,
    "name": "Rainbow Tilet Habesha Dress",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4350,
    "image": "images/women/women-5.jpg",
    "alt": "Woman in a cream habesha kemis with a bold multicolor tilet panel and wide batwing sleeves, standing with arms raised before a stone archway",
    "description": "A cream habesha kemis with a bold multicolor tilet panel and wide batwing sleeves, offering more movement and drape than the puffed-sleeve styles. A striking choice for weddings or festival-day photos."
  },
  {
    "id": 26,
    "name": "Elegant Off-Shoulder Habesha Dress",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4500,
    "image": "images/women/women-6.jpg",
    "alt": "Woman in a light-blue habesha dress with a dark tilet diamond border down the front, a fringed sash and a colorful embroidered cross medallion near the hem, in an outdoor garden",
    "description": "A light-blue habesha dress with a dark tilet diamond border, a fringed sash at the waist, and a colorful embroidered cross medallion near the hem. The blue base color is a less common alternative to the usual off-white or cream."
  },
  {
    "id": 27,
    "name": "Long-Sleeve Habesha Kemis",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4600,
    "image": "images/women/women-7.jpg",
    "alt": "Woman in a dark charcoal habesha dress with a bold red, yellow, green and purple diamond-pattern tilet border on the sleeve and front panel, wearing a beaded headband, seated indoors",
    "description": "A dark charcoal habesha dress with a bold red, yellow, green, and purple diamond-pattern tilet border on the sleeve and front panel, styled here with a beaded headband. The darker base makes the multicolor embroidery stand out more than it would on white."
  },
  {
    "id": 28,
    "name": "Habesha Kemis with Scarf",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4750,
    "image": "images/women/women-8.jpg",
    "alt": "Woman in a light blue-lavender habesha dress with a colorful geometric tilet border on the bodice, cuffs and hem, fringed matching sash, seated against a textured stone wall",
    "description": "A light blue-lavender habesha dress with a colorful geometric tilet border across the bodice, cuffs, and hem, finished with a fringed sash in the same lavender tone. A softer colorway for those who want traditional embroidery without a stark white base."
  },
  {
    "id": 29,
    "name": "Two-Piece Habesha Outfit",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4900,
    "image": "images/women/women-9.jpg",
    "alt": "Woman in a cream habesha kemis with a maroon geometric tilet border down the center panel and cuffs, a striped maroon and cream netela draped over one shoulder, seated indoors",
    "description": "A cream habesha kemis with a maroon geometric tilet border down the center panel and cuffs, paired with a striped maroon-and-cream netela draped over one shoulder. A two-piece outfit suited to weddings, church holidays, or formal family photos."
  },
  {
    "id": 30,
    "name": "Everyday Habesha Dress",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5000,
    "image": "images/women/women-10.jpg",
    "alt": "Woman in a cream habesha kemis with a maroon, red and gold diamond tilet bib and center panel, a red cord choker with a cross pendant and a red and gold headband, striped netela over her shoulder, outdoor portrait",
    "description": "A cream habesha kemis with a maroon, red, and gold diamond tilet bib and center panel, styled with a red cord choker and cross pendant, a matching headband, and a striped netela. A fuller styled look for weddings and cultural celebrations."
  },
  {
    "id": 31,
    "name": "Classic Habesha Kemis Style 11",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5150,
    "image": "images/women/women-11.jpg",
    "alt": "Woman in a white habesha dress with a black, orange, green and yellow diamond tilet sash wrapped at the waist and trailing down the skirt, gold jewelry, studio portrait with woven wall plates behind her",
    "description": "A white habesha dress with a black, orange, green, and yellow diamond tilet sash wrapped at the waist and trailing down the skirt, rather than a fixed center panel. The wrap-sash styling gives it a slightly more modern silhouette while keeping the traditional tilet pattern."
  },
  {
    "id": 32,
    "name": "Tilet Embroidered Habesha Dress Style 12",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5300,
    "image": "images/women/women-12.jpg",
    "alt": "Woman in a white habesha dress with a purple and black geometric tilet yoke bordered in purple braid, sheer white netela draped over her head, standing in a busy city street",
    "description": "A white habesha dress with a purple and black geometric tilet yoke bordered in purple braid, worn here with a sheer netela draped over the head. The purple-and-black colorway is a bolder, more contemporary take on the traditional palette."
  },
  {
    "id": 33,
    "name": "Netela Shawl Habesha Dress Style 13",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5450,
    "image": "images/women/women-13.jpg",
    "alt": "Woman in a white habesha dress with a bold multicolor striped tilet panel down the front and on the cuffs, standing outdoors in front of greenery with a flower in her hair",
    "description": "A white habesha dress with a bold multicolor striped tilet panel down the front and on the cuffs, a busier pattern than the single-diamond styles. Suited to weddings, cultural festivals, or any occasion calling for a statement piece."
  },
  {
    "id": 34,
    "name": "Modern Habesha Kemis Style 14",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5550,
    "image": "images/women/women-14.jpg",
    "alt": "Woman seated at a traditional weaving loom in a white habesha dress with a green, red, purple and gold diamond tilet panel down the front and on the cuffs",
    "description": "A white habesha dress with a green, red, purple, and gold diamond tilet panel down the front and cuffs, shown here at a traditional weaving loom, a nod to the handloom process that produces this kind of border work. A good everyday option for authentic tilet detailing."
  },
  {
    "id": 35,
    "name": "Rainbow Tilet Habesha Dress Style 15",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5700,
    "image": "images/women/women-15.jpg",
    "alt": "Woman in a white blouse and a red and black striped woven wrap skirt tied with a red sash, modern habesha-inspired outfit, seated at an outdoor cafe",
    "description": "A more casual, modern take on habesha dress: a plain white blouse paired with a red-and-black striped woven wrap skirt tied with a red sash. Suited to everyday wear or casual outings where full ceremonial dress isn't needed."
  },
  {
    "id": 36,
    "name": "Elegant Off-Shoulder Habesha Dress Style 16",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5850,
    "image": "images/women/women-16.jpg",
    "alt": "Woman in a white habesha dress with a black, red, white and gold diamond tilet center panel and cuffs, standing in an ornate doorway",
    "description": "A white habesha dress with a black, red, white, and gold diamond tilet center panel and matching cuffs, photographed in front of an ornate doorway. A classic single-panel layout suited to church holidays and formal family occasions."
  },
  {
    "id": 37,
    "name": "Long-Sleeve Habesha Kemis Style 17",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6000,
    "image": "images/women/women-17.jpg",
    "alt": "Woman in a slate-blue habesha dress with a black, red, green and blue arrow-pattern tilet border and fringed matching shawl, standing outside a thatched-roof tukul hut",
    "description": "A slate-blue habesha dress with a black, red, green, and blue arrow-pattern tilet border and a fringed shawl in the same slate-blue tone. The arrow motif is a variation on the usual diamond lattice, giving the border a sharper, more angular look."
  },
  {
    "id": 38,
    "name": "Habesha Kemis with Scarf Style 18",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6100,
    "image": "images/women/women-18.jpg",
    "alt": "Smiling woman in the same slate-blue habesha dress with multicolor arrow-pattern tilet embroidery, standing outside a thatched-roof hut",
    "description": "The same slate-blue habesha dress and arrow-pattern tilet border as our Style 18, shown in a different pose so the fit and drape of the fringed shawl are easier to see before ordering."
  },
  {
    "id": 39,
    "name": "Two-Piece Habesha Outfit Style 19",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6250,
    "image": "images/women/women-19.jpg",
    "alt": "Woman in a white habesha dress with a bold blue, gold and multicolor chevron V-neck yoke and a large embroidered Ethiopian cross on the skirt, seated regally indoors",
    "description": "A white habesha dress with a bold blue, gold, and multicolor chevron V-neck yoke and a large embroidered Ethiopian cross on the skirt. The V-neck chevron style is common for weddings and major church holidays like Timkat and Meskel."
  },
  {
    "id": 40,
    "name": "Everyday Habesha Dress Style 20",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6400,
    "image": "images/women/women-20.jpg",
    "alt": "Woman in a white habesha dress with a blue and gold chevron V-neck yoke and embroidered Ethiopian cross on the skirt, seated with draped fabric backdrop",
    "description": "Another chevron V-neck habesha dress with a blue and gold yoke and an embroidered Ethiopian cross on the skirt, giving it the same formal silhouette as our Style 19 in a slightly simpler colorway."
  },
  {
    "id": 41,
    "name": "Classic Habesha Kemis Style 21",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6500,
    "image": "images/women/women-21.jpg",
    "alt": "Close portrait of a woman in a white habesha dress with a blue, gold and multicolor chevron V-neck yoke, gold headpiece and choker, henna on her hands",
    "description": "A close view of the chevron V-neck tilet yoke in blue, gold, and multiple accent colors, styled here with a gold headpiece, choker, and henna-decorated hands, a styling commonly seen at weddings and bridal events."
  },
  {
    "id": 42,
    "name": "Tilet Embroidered Habesha Dress Style 22",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6650,
    "image": "images/women/women-22.jpg",
    "alt": "Woman in a white habesha dress with an emerald green beaded V-panel bodice, sheer white netela draped over her shoulders, gold jewelry and henna-decorated hands",
    "description": "A white habesha dress with an emerald green beaded V-panel bodice, worn with a sheer white netela draped over the shoulders. The solid-color beaded panel is a more modern alternative to multicolor tilet embroidery, often chosen for weddings."
  },
  {
    "id": 43,
    "name": "Netela Shawl Habesha Dress Style 23",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6800,
    "image": "images/women/women-23.jpg",
    "alt": "Woman in a white habesha dress with a blue and gold chevron V-neck yoke and embroidered cross on the skirt, seated indoors with draped fabric backdrop",
    "description": "A seated view of the blue and gold chevron V-neck habesha dress with an embroidered cross on the skirt, showing how the fuller skirt sits and folds when worn. Suited to weddings and formal portraits."
  },
  {
    "id": 44,
    "name": "Modern Habesha Kemis Style 24",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6950,
    "image": "images/women/women-24.jpg",
    "alt": "Woman in a white habesha dress with an emerald green beaded V-panel bodice and a matching embroidered cross on the green hem border, sheer netela draped over her shoulder",
    "description": "A white habesha dress with an emerald green beaded V-panel bodice and a matching embroidered cross on a green hem border, finished with a sheer netela draped over one shoulder. The coordinated green bodice and hem give it a more tailored, cohesive look."
  },
  {
    "id": 45,
    "name": "Rainbow Tilet Habesha Dress Style 25",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 7050,
    "image": "images/women/women-25.jpg",
    "alt": "Woman standing in a white habesha dress with an emerald green beaded center panel and a large embroidered cross on the green hem border",
    "description": "A standing view of the emerald green beaded center panel and matching hem border, letting the full length of the dress and the large embroidered cross on the skirt be seen clearly before ordering."
  },
  {
    "id": 46,
    "name": "Elegant Off-Shoulder Habesha Dress Style 26",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 7200,
    "image": "images/women/women-26.jpg",
    "alt": "Woman in a white habesha dress with an emerald green beaded V-panel bodice, puffed sleeves trimmed in green, and an embroidered cross on the skirt",
    "description": "A white habesha dress with an emerald green beaded V-panel bodice and puffed sleeves trimmed in the same green, plus an embroidered cross on the skirt. The puffed sleeves add a fuller, dressier shape suited to weddings and formal celebrations."
  },
  {
    "id": 47,
    "name": "Traditional Cape Dress with Beadwork",
    "category": "cultural",
    "categoryLabel": "Cultural Clothing",
    "price": 4200,
    "image": "images/cultural/cultural-1.jpg",
    "alt": "Woman in a brown cultural wrap dress with red, white and green cross-stitch trim and beaded fringe, holding a handwoven beaded basket, studio portrait",
    "description": "A brown cultural wrap dress trimmed in red, white, and green cross-stitch embroidery with a beaded fringe along the edges, styled here with a handwoven beaded basket. A regional cultural dress style distinct from the white habesha kemis, suited for heritage events."
  },
  {
    "id": 48,
    "name": "Highland Tigray Dress",
    "category": "cultural",
    "categoryLabel": "Cultural Clothing",
    "price": 5050,
    "image": "images/cultural/cultural-2.jpg",
    "alt": "Woman in a black and white striped cultural dress with a bold red and white banded hem and cuffs, matching headscarf, standing in a grassy field",
    "description": "A black-and-white striped cultural dress with a bold red-and-white banded hem and cuffs, worn with a matching headscarf. This striped, banded style reflects the dress traditions of Ethiopia's highland regions, distinct from the embroidered tilet kemis."
  },
  {
    "id": 49,
    "name": "Regional Habesha Dress, Blue",
    "category": "cultural",
    "categoryLabel": "Cultural Clothing",
    "price": 5950,
    "image": "images/cultural/cultural-3.jpg",
    "alt": "Woman in a cream cultural dress with a red and black diamond tilet yoke and hem bands, loose bohemian silhouette, beaded headband, standing outdoors among trees",
    "description": "A cream cultural dress with a red and black diamond tilet yoke and matching hem bands, cut with a looser, more bohemian silhouette than the fitted habesha kemis. Styled with a beaded headband for a cultural festival look."
  },
  {
    "id": 50,
    "name": "Traditional Cape Dress with Beadwork Style 4",
    "category": "cultural",
    "categoryLabel": "Cultural Clothing",
    "price": 6800,
    "image": "images/cultural/cultural-4.jpg",
    "alt": "Woman in a slate-blue cultural dress with black and multicolor arrow-pattern tilet embroidery and a fringed matching shawl, standing outside a thatched-roof hut",
    "description": "A slate-blue cultural dress with black and multicolor arrow-pattern tilet embroidery and a fringed matching shawl, sharing its arrow motif with some of our habesha dress styles but cut in a regional cultural silhouette."
  },
  {
    "id": 51,
    "name": "Royal Beaded Wedding Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 12000,
    "image": "images/wedding/wedding-1.jpg",
    "alt": "Bride in a modern white wedding gown with a gold beaded Ethiopian cross motif down the front panel and along the hem border, cap sleeves",
    "description": "A modern white wedding gown with a gold beaded Ethiopian cross motif running down the front panel and along the hem border, finished with cap sleeves. Blends a Western ball-gown silhouette with a specifically Ethiopian Orthodox cross detail."
  },
  {
    "id": 52,
    "name": "Habesha Bridal Ball Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 12650,
    "image": "images/wedding/wedding-2.jpg",
    "alt": "Side view of a bride in a white wedding gown with a gold beaded Ethiopian cross motif on the skirt, twirling indoors",
    "description": "The same gold beaded Ethiopian cross motif as our Style 1, shown here from the side so the movement and fullness of the skirt are easier to picture. A ball-gown cut suited to a church or reception ceremony."
  },
  {
    "id": 53,
    "name": "Off-Shoulder Wedding Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 13250,
    "image": "images/wedding/wedding-3.jpg",
    "alt": "Bride in an ivory wedding gown with wine and gold beaded tilet trim on the bodice, bell sleeves and a large beaded Ethiopian cross pendant down the front",
    "description": "An ivory wedding gown with wine and gold beaded tilet trim on the bodice and bell sleeves, plus a large beaded Ethiopian cross pendant hanging down the front. The bell sleeves give it a more dramatic, old-world silhouette."
  },
  {
    "id": 54,
    "name": "Gold Brocade Wedding Dress",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 13900,
    "image": "images/wedding/wedding-4.jpg",
    "alt": "Bride in a white wedding gown with a gold beaded cross motif down the center front panel, standing in a hotel lobby",
    "description": "A white wedding gown with a gold beaded cross motif down the center front panel, a simpler single-panel layout compared to our more heavily beaded styles. A clean option for brides who want the cross detail without full-skirt embellishment."
  },
  {
    "id": 55,
    "name": "Classic Cross-Embroidered Bridal Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 14550,
    "image": "images/wedding/wedding-5.jpg",
    "alt": "Bride in an off-shoulder ivory wedding gown with wine and gold beaded tilet trim and a large embroidered cross pendant on the skirt",
    "description": "An off-shoulder ivory wedding gown with wine and gold beaded tilet trim and a large embroidered cross pendant on the skirt, combining an off-shoulder neckline with traditional beadwork."
  },
  {
    "id": 56,
    "name": "Satin Habesha Wedding Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 15200,
    "image": "images/wedding/wedding-6.jpg",
    "alt": "Bride and groom in matching cream silk brocade wedding outfits, the groom in a Nehru-collar jacket and the bride in an off-shoulder ball gown, both smiling indoors",
    "description": "A matching bride-and-groom set in cream silk brocade: the groom in a Nehru-collar jacket and the bride in an off-shoulder ball gown with the same gold floral jacquard pattern. A coordinated option for couples who want to dress as a pair."
  },
  {
    "id": 57,
    "name": "Groom & Bride Matching Set",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 15800,
    "image": "images/wedding/wedding-7.jpg",
    "alt": "Bride in an off-shoulder ivory wedding gown with wine and gold beaded tilet trim and an embroidered cross pendant on the skirt, studio portrait",
    "description": "The same off-shoulder ivory gown with wine and gold beaded tilet trim as our Style 5, shown in a studio portrait so the beadwork detail is easier to see before ordering."
  },
  {
    "id": 58,
    "name": "Ivory Beaded Bridal Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 16450,
    "image": "images/wedding/wedding-8.jpg",
    "alt": "Bride and groom embracing in matching cream silk brocade wedding outfits with gold floral jacquard patterning",
    "description": "A matching cream silk brocade set with gold floral jacquard patterning throughout, shown on both bride and groom embracing, a good reference for how the fabric pattern reads on both a gown and a jacket side by side."
  },
  {
    "id": 59,
    "name": "Royal Beaded Wedding Gown Style 9",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 17100,
    "image": "images/wedding/wedding-9.jpg",
    "alt": "Bride and groom dancing in matching cream silk brocade wedding outfits with gold floral jacquard patterning, indoor bedroom setting",
    "description": "The same cream silk brocade matching set with gold floral jacquard patterning, shown mid-dance to give a sense of how the fabric moves and catches light during a reception."
  },
  {
    "id": 60,
    "name": "Habesha Bridal Ball Gown Style 10",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 17750,
    "image": "images/wedding/wedding-10.jpg",
    "alt": "Bride and groom walking hand in hand in matching cream silk brocade wedding outfits with gold floral jacquard patterning",
    "description": "Another view of the cream silk brocade matching set with gold floral jacquard patterning, shown walking together to help gauge length and fit on both the gown and the groom's jacket."
  },
  {
    "id": 61,
    "name": "Off-Shoulder Wedding Gown Style 11",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 18350,
    "image": "images/wedding/wedding-11.jpg",
    "alt": "Bride in a white ball gown with a rust, gold and silver beaded diamond-medallion border on the skirt and a matching sweetheart bodice, studio portrait with gold-framed mirror",
    "description": "A white ball gown with a rust, gold, and silver beaded diamond-medallion border along the skirt and a matching sweetheart bodice. The warm rust-and-gold beading is a richer alternative to plain white or ivory ball gowns."
  },
  {
    "id": 62,
    "name": "Gold Brocade Wedding Dress Style 12",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 19000,
    "image": "images/wedding/wedding-12.jpg",
    "alt": "Bride in a white ball gown with a rust and gold beaded diamond-medallion skirt border, standing in a gold-framed mirror studio setup",
    "description": "The same rust and gold beaded diamond-medallion border as our Style 11, shown from a different angle so the skirt's embroidery pattern is easier to study before ordering."
  },
  {
    "id": 63,
    "name": "Classic Cross-Embroidered Bridal Gown Style 13",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 19650,
    "image": "images/wedding/wedding-13.jpg",
    "alt": "Front view of a bride in a white ball gown with a rust, gold and silver beaded diamond-medallion skirt border and sweetheart neckline",
    "description": "A front-facing view of the rust, gold, and silver diamond-medallion beaded skirt border with a sweetheart neckline, useful for seeing how the embellishment sits relative to the bodice."
  },
  {
    "id": 64,
    "name": "Satin Habesha Wedding Gown Style 14",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 20250,
    "image": "images/wedding/wedding-14.jpg",
    "alt": "Bride posing with a hand on her hip in a white ball gown with a rust and gold beaded diamond-medallion skirt border",
    "description": "The rust and gold diamond-medallion beaded skirt border in a relaxed standing pose, giving a sense of how the gown falls when not fully spread out."
  },
  {
    "id": 65,
    "name": "Groom & Bride Matching Set Style 15",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 20900,
    "image": "images/wedding/wedding-15.jpg",
    "alt": "Bride in an off-shoulder ivory gown with copper and gold tilet trim down the bodice and center panel, fringed draped shawl, in a gallery-style room with framed paintings",
    "description": "An off-shoulder ivory gown with copper and gold tilet trim down the bodice and center panel, finished with a fringed draped shawl. The copper tone is a warmer alternative to the more common gold or silver beading."
  },
  {
    "id": 66,
    "name": "Ivory Beaded Bridal Gown Style 16",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 21550,
    "image": "images/wedding/wedding-16.jpg",
    "alt": "Bride in a white ball gown with a rust, gold and silver beaded diamond-medallion skirt border, standing in a gold-framed mirror studio setup",
    "description": "Another angle on the rust, gold, and silver diamond-medallion beaded ball gown, included to show how the border pattern wraps fully around the skirt."
  },
  {
    "id": 67,
    "name": "Royal Beaded Wedding Gown Style 17",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 22200,
    "image": "images/wedding/wedding-17.jpg",
    "alt": "Bride seated on a sofa in a champagne satin gown with a deep V-neckline bordered in red tilet trim and a red, lavender and gold embroidered medallion skirt panel",
    "description": "A champagne satin gown with a deep V-neckline bordered in red tilet trim and a red, lavender, and gold embroidered medallion panel on the skirt. The satin base gives it more sheen than the matte ball gowns in this collection."
  },
  {
    "id": 68,
    "name": "Habesha Bridal Ball Gown Style 18",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 22800,
    "image": "images/wedding/wedding-18.jpg",
    "alt": "Bride seated in an antique chair wearing a pale gown with copper and gold beaded trim down the bodice and a matching embroidered hem border",
    "description": "A pale gown with copper and gold beaded trim down the bodice and a matching embroidered hem border, photographed in an antique chair setting that suits the gown's warmer, vintage-leaning color palette."
  },
  {
    "id": 69,
    "name": "Off-Shoulder Wedding Gown Style 19",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 23450,
    "image": "images/wedding/wedding-19.jpg",
    "alt": "Bride and groom in matching champagne wedding outfits with red and gold tilet trim, embracing outdoors in a garden",
    "description": "A matching champagne-colored bride-and-groom set trimmed in red and gold tilet embroidery, photographed outdoors in a garden setting. A coordinated option for an outdoor or garden-style wedding."
  },
  {
    "id": 70,
    "name": "Gold Brocade Wedding Dress Style 20",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 24100,
    "image": "images/wedding/wedding-20.jpg",
    "alt": "Bride seated on a sofa in a champagne satin gown with a red tilet-trimmed V-neckline and an embroidered medallion skirt panel",
    "description": "The same champagne satin gown with a red tilet-trimmed V-neckline and embroidered medallion skirt panel as our Style 17, shown seated to give a sense of how the satin folds."
  },
  {
    "id": 71,
    "name": "Classic Cross-Embroidered Bridal Gown Style 21",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 24750,
    "image": "images/wedding/wedding-21.jpg",
    "alt": "Bride in an off-shoulder white ball gown with an ornate gold lace cathedral-arch motif bordering the hem, standing outdoors beside two horses",
    "description": "An off-shoulder white ball gown with an ornate gold lace cathedral-arch motif bordering the hem, photographed outdoors with horses for a grander, storybook setting. The arch motif is a more architectural take on traditional hem embellishment."
  },
  {
    "id": 72,
    "name": "Satin Habesha Wedding Gown Style 22",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 25350,
    "image": "images/wedding/wedding-22.jpg",
    "alt": "Bride and groom in matching champagne wedding outfits with red and gold tilet trim, posing together in a garden",
    "description": "Another pose in the matching champagne bride-and-groom set with red and gold tilet trim, useful for seeing the groom's jacket pattern up close alongside the bride's gown."
  },
  {
    "id": 73,
    "name": "Groom & Bride Matching Set Style 23",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 26000,
    "image": "images/wedding/wedding-23.jpg",
    "alt": "Bride in an off-shoulder white ball gown with a gold cathedral-arch motif bordering the hem, standing on a cobblestone path beside a white horse",
    "description": "The gold cathedral-arch hem motif shown on a cobblestone path with a white horse, giving a clearer look at how the border catches light outdoors in daylight rather than a studio setting."
  },
  {
    "id": 74,
    "name": "Handwoven Mesob Basket",
    "category": "accessories",
    "categoryLabel": "Accessories",
    "price": 1200,
    "image": "images/accessories/accessories-1.jpg",
    "alt": "Handwoven Ethiopian mesob basket with a lidded conical top in a bold red, teal, purple and tan geometric pattern",
    "description": "A handwoven mesob basket with a tall conical lid, patterned in red, teal, purple, and tan in a bold geometric design. Traditionally used to serve injera and other dishes at the table, it also works well as a decorative piece."
  },
  {
    "id": 75,
    "name": "Traditional Jebena Basket",
    "category": "accessories",
    "categoryLabel": "Accessories",
    "price": 1800,
    "image": "images/accessories/accessories-2.jpg",
    "alt": "Handwoven Ethiopian lidded basket in a red, green, orange and tan zigzag pattern with a red rim trim",
    "description": "A handwoven lidded basket in a red, green, orange, and tan zigzag pattern with a red rim trim. Similar in form to the traditional mesob, sized for smaller table settings or as a standalone decorative basket."
  },
  {
    "id": 76,
    "name": "Decorative Wall Basket Set",
    "category": "accessories",
    "categoryLabel": "Accessories",
    "price": 2400,
    "image": "images/accessories/accessories-3.jpg",
    "alt": "Set of three round woven sunburst-pattern wall baskets in black, sage green and tan colorways mounted on a wall",
    "description": "A set of three round woven wall baskets in a sunburst pattern, in black, sage green, and tan colorways. Meant purely as wall decor rather than for serving, they're a common way to bring handwoven Ethiopian basketwork into a living space."
  },
  {
    "id": 77,
    "name": "Small Woven Storage Basket",
    "category": "accessories",
    "categoryLabel": "Accessories",
    "price": 3000,
    "image": "images/accessories/accessories-4.jpg",
    "alt": "Three round woven concentric-circle wall baskets in black and tan, stacked vertically above potted plants",
    "description": "Three round woven wall baskets in a concentric-circle pattern in black and tan, meant to be hung in a vertical stack. A simpler, two-tone alternative to the multicolor sunburst wall basket set."
  },
  {
    "id": 78,
    "name": "Handwoven Mesob Basket Style 5",
    "category": "accessories",
    "categoryLabel": "Accessories",
    "price": 3600,
    "image": "images/accessories/accessories-5.jpg",
    "alt": "Handwoven Ethiopian lidded mesob basket in cream and tan with a red, orange and teal zigzag pattern and a red, yellow and green rim trim, set in a garden",
    "description": "A handwoven mesob basket in cream and tan with a red, orange, and teal zigzag pattern and a red, yellow, and green rim trim. The rim colors echo the Ethiopian flag, a detail sometimes included in basketwork made for celebrations."
  }
];
