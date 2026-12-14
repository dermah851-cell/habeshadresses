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
    "alt": "Man in a white habesha suit densely embroidered with small gold and silver cross motifs across the chest and cuffs, wearing sunglasses on an outdoor staircase"
  },
  {
    "id": 2,
    "name": "Teal Tilet Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3350,
    "image": "images/men/men-2.jpg",
    "alt": "Man seated for a studio portrait in a white habesha shirt with turquoise and gold diamond tilet embroidery down the front placket and cuffs"
  },
  {
    "id": 3,
    "name": "Golden Cross Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3450,
    "image": "images/men/men-3.jpg",
    "alt": "Man in a white habesha suit with gold and silver cross-motif embroidery, descending an outdoor staircase in sunglasses"
  },
  {
    "id": 4,
    "name": "Short-Sleeve Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3600,
    "image": "images/men/men-4.jpg",
    "alt": "Close studio portrait of a man in a white habesha shirt with turquoise and gold diamond tilet embroidery down the front and cuffs"
  },
  {
    "id": 5,
    "name": "Silver Beaded Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3750,
    "image": "images/men/men-5.jpg",
    "alt": "Studio portrait of a smiling man in a white habesha shirt with turquoise and gold diamond-pattern tilet embroidery on the chest and cuffs"
  },
  {
    "id": 6,
    "name": "Turquoise Pattern Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3900,
    "image": "images/men/men-6.jpg",
    "alt": "Man in a white habesha shirt with mint-green and silver scalloped chevron embroidery at the chest, paired with white trousers and black boots"
  },
  {
    "id": 7,
    "name": "Rose Gold Tilet Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4000,
    "image": "images/men/men-7.jpg",
    "alt": "Bearded man in a white habesha shirt with mint-green and gold diamond tilet embroidery down the front, seated against a leaf-shadow backdrop"
  },
  {
    "id": 8,
    "name": "Two-Piece Habesha Suit",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4150,
    "image": "images/men/men-8.jpg",
    "alt": "Back view of a man in a white habesha shirt showing mint-green and silver beaded embroidery across the shoulders and down the spine"
  },
  {
    "id": 9,
    "name": "Formal Habesha Shirt, Ivory",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4300,
    "image": "images/men/men-9.jpg",
    "alt": "Man seated indoors in a white habesha shirt with teal and silver medallion embroidery filling a high mandarin collar yoke"
  },
  {
    "id": 10,
    "name": "Groom's Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4450,
    "image": "images/men/men-10.jpg",
    "alt": "Man standing in a white habesha shirt with mint-green and silver scalloped chevron embroidery at the chest, hands in pockets"
  },
  {
    "id": 11,
    "name": "Classic Embroidered Habesha Shirt Style 11",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4550,
    "image": "images/men/men-11.jpg",
    "alt": "Man leaning on a railing in a white habesha shirt with teal and silver sunburst and circular medallion embroidery sweeping across the chest"
  },
  {
    "id": 12,
    "name": "Teal Tilet Habesha Shirt Style 12",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4700,
    "image": "images/men/men-12.jpg",
    "alt": "Man descending an outdoor staircase in a white habesha suit with dense gold and silver cross-motif embroidery across the chest"
  },
  {
    "id": 13,
    "name": "Golden Cross Habesha Shirt Style 13",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 4850,
    "image": "images/men/men-13.jpg",
    "alt": "Man in a white habesha shirt with a rust, gold and pink sunburst embroidery fanning diagonally across the chest and small embroidered crosses"
  },
  {
    "id": 14,
    "name": "Short-Sleeve Habesha Shirt Style 14",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5000,
    "image": "images/men/men-14.jpg",
    "alt": "Close portrait of a man in a white habesha shirt with rust, gold and pink sunburst embroidery and embroidered crosses on the chest"
  },
  {
    "id": 15,
    "name": "Silver Beaded Habesha Shirt Style 15",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5100,
    "image": "images/men/men-15.jpg",
    "alt": "Man in a white habesha shirt with a diagonal rose-gold and cream floral medallion sash embroidery running from shoulder to hem"
  },
  {
    "id": 16,
    "name": "Turquoise Pattern Habesha Shirt Style 16",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5250,
    "image": "images/men/men-16.jpg",
    "alt": "Bearded man in a white habesha shirt with a diagonal rose-gold floral medallion embroidery band across the chest"
  },
  {
    "id": 17,
    "name": "Rose Gold Tilet Shirt Style 17",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5400,
    "image": "images/men/men-17.jpg",
    "alt": "Man adjusting the collar of a short-sleeve ivory habesha shirt trimmed with gold and pink zigzag tilet embroidery down the placket"
  },
  {
    "id": 18,
    "name": "Two-Piece Habesha Suit Style 18",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5550,
    "image": "images/men/men-18.jpg",
    "alt": "Man in a short-sleeve ivory habesha shirt with gold and pink zigzag tilet embroidery bordering the placket and sleeve cuffs"
  },
  {
    "id": 19,
    "name": "Formal Habesha Shirt, Ivory Style 19",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5650,
    "image": "images/men/men-19.jpg",
    "alt": "Man in a silver sequined habesha shirt with symmetrical medallion embroidery, standing outdoors at night with city lights in the background"
  },
  {
    "id": 20,
    "name": "Groom's Habesha Shirt Style 20",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 5800,
    "image": "images/men/men-20.jpg",
    "alt": "Side angle of a man in the same silver sequined habesha shirt with medallion embroidery, outdoors at night with city lights behind him"
  },
  {
    "id": 21,
    "name": "Cross-Embroidered Habesha Shirt",
    "category": "men",
    "categoryLabel": "Men's Clothing",
    "price": 3800,
    "image": "images/men/men-21.jpg",
    "alt": "Man wearing a white habesha shirt with an orange and gold cross-pattern embroidered yoke across the chest"
  },
  {
    "id": 22,
    "name": "Tilet Embroidered Habesha Dress",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 3950,
    "image": "images/women/women-2.jpg",
    "alt": "Woman in an off-white habesha kemis with a multicolor red, teal and gold tilet border down the center panel and cuffs, matching netela draped over her shoulder, standing in a forest setting"
  },
  {
    "id": 23,
    "name": "Netela Shawl Habesha Dress",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4050,
    "image": "images/women/women-3.jpg",
    "alt": "Woman in a cream habesha kemis with a bold multicolor red, blue and gold tilet panel down the front and on wide puffed sleeves, standing beside a stone archway"
  },
  {
    "id": 24,
    "name": "Modern Habesha Kemis",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4200,
    "image": "images/women/women-4.jpg",
    "alt": "Seated woman in a cream habesha kemis with a red, teal and gold diamond-pattern tilet border and matching netela, forest backdrop"
  },
  {
    "id": 25,
    "name": "Rainbow Tilet Habesha Dress",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4350,
    "image": "images/women/women-5.jpg",
    "alt": "Woman in a cream habesha kemis with a bold multicolor tilet panel and wide batwing sleeves, standing with arms raised before a stone archway"
  },
  {
    "id": 26,
    "name": "Elegant Off-Shoulder Habesha Dress",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4500,
    "image": "images/women/women-6.jpg",
    "alt": "Woman in a light-blue habesha dress with a dark tilet diamond border down the front, a fringed sash and a colorful embroidered cross medallion near the hem, in an outdoor garden"
  },
  {
    "id": 27,
    "name": "Long-Sleeve Habesha Kemis",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4600,
    "image": "images/women/women-7.jpg",
    "alt": "Woman in a dark charcoal habesha dress with a bold red, yellow, green and purple diamond-pattern tilet border on the sleeve and front panel, wearing a beaded headband, seated indoors"
  },
  {
    "id": 28,
    "name": "Habesha Kemis with Scarf",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4750,
    "image": "images/women/women-8.jpg",
    "alt": "Woman in a light blue-lavender habesha dress with a colorful geometric tilet border on the bodice, cuffs and hem, fringed matching sash, seated against a textured stone wall"
  },
  {
    "id": 29,
    "name": "Two-Piece Habesha Outfit",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 4900,
    "image": "images/women/women-9.jpg",
    "alt": "Woman in a cream habesha kemis with a maroon geometric tilet border down the center panel and cuffs, a striped maroon and cream netela draped over one shoulder, seated indoors"
  },
  {
    "id": 30,
    "name": "Everyday Habesha Dress",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5000,
    "image": "images/women/women-10.jpg",
    "alt": "Woman in a cream habesha kemis with a maroon, red and gold diamond tilet bib and center panel, a red cord choker with a cross pendant and a red and gold headband, striped netela over her shoulder, outdoor portrait"
  },
  {
    "id": 31,
    "name": "Classic Habesha Kemis Style 11",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5150,
    "image": "images/women/women-11.jpg",
    "alt": "Woman in a white habesha dress with a black, orange, green and yellow diamond tilet sash wrapped at the waist and trailing down the skirt, gold jewelry, studio portrait with woven wall plates behind her"
  },
  {
    "id": 32,
    "name": "Tilet Embroidered Habesha Dress Style 12",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5300,
    "image": "images/women/women-12.jpg",
    "alt": "Woman in a white habesha dress with a purple and black geometric tilet yoke bordered in purple braid, sheer white netela draped over her head, standing in a busy city street"
  },
  {
    "id": 33,
    "name": "Netela Shawl Habesha Dress Style 13",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5450,
    "image": "images/women/women-13.jpg",
    "alt": "Woman in a white habesha dress with a bold multicolor striped tilet panel down the front and on the cuffs, standing outdoors in front of greenery with a flower in her hair"
  },
  {
    "id": 34,
    "name": "Modern Habesha Kemis Style 14",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5550,
    "image": "images/women/women-14.jpg",
    "alt": "Woman seated at a traditional weaving loom in a white habesha dress with a green, red, purple and gold diamond tilet panel down the front and on the cuffs"
  },
  {
    "id": 35,
    "name": "Rainbow Tilet Habesha Dress Style 15",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5700,
    "image": "images/women/women-15.jpg",
    "alt": "Woman in a white blouse and a red and black striped woven wrap skirt tied with a red sash, modern habesha-inspired outfit, seated at an outdoor cafe"
  },
  {
    "id": 36,
    "name": "Elegant Off-Shoulder Habesha Dress Style 16",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 5850,
    "image": "images/women/women-16.jpg",
    "alt": "Woman in a white habesha dress with a black, red, white and gold diamond tilet center panel and cuffs, standing in an ornate doorway"
  },
  {
    "id": 37,
    "name": "Long-Sleeve Habesha Kemis Style 17",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6000,
    "image": "images/women/women-17.jpg",
    "alt": "Woman in a slate-blue habesha dress with a black, red, green and blue arrow-pattern tilet border and fringed matching shawl, standing outside a thatched-roof tukul hut"
  },
  {
    "id": 38,
    "name": "Habesha Kemis with Scarf Style 18",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6100,
    "image": "images/women/women-18.jpg",
    "alt": "Smiling woman in the same slate-blue habesha dress with multicolor arrow-pattern tilet embroidery, standing outside a thatched-roof hut"
  },
  {
    "id": 39,
    "name": "Two-Piece Habesha Outfit Style 19",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6250,
    "image": "images/women/women-19.jpg",
    "alt": "Woman in a white habesha dress with a bold blue, gold and multicolor chevron V-neck yoke and a large embroidered Ethiopian cross on the skirt, seated regally indoors"
  },
  {
    "id": 40,
    "name": "Everyday Habesha Dress Style 20",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6400,
    "image": "images/women/women-20.jpg",
    "alt": "Woman in a white habesha dress with a blue and gold chevron V-neck yoke and embroidered Ethiopian cross on the skirt, seated with draped fabric backdrop"
  },
  {
    "id": 41,
    "name": "Classic Habesha Kemis Style 21",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6500,
    "image": "images/women/women-21.jpg",
    "alt": "Close portrait of a woman in a white habesha dress with a blue, gold and multicolor chevron V-neck yoke, gold headpiece and choker, henna on her hands"
  },
  {
    "id": 42,
    "name": "Tilet Embroidered Habesha Dress Style 22",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6650,
    "image": "images/women/women-22.jpg",
    "alt": "Woman in a white habesha dress with an emerald green beaded V-panel bodice, sheer white netela draped over her shoulders, gold jewelry and henna-decorated hands"
  },
  {
    "id": 43,
    "name": "Netela Shawl Habesha Dress Style 23",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6800,
    "image": "images/women/women-23.jpg",
    "alt": "Woman in a white habesha dress with a blue and gold chevron V-neck yoke and embroidered cross on the skirt, seated indoors with draped fabric backdrop"
  },
  {
    "id": 44,
    "name": "Modern Habesha Kemis Style 24",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 6950,
    "image": "images/women/women-24.jpg",
    "alt": "Woman in a white habesha dress with an emerald green beaded V-panel bodice and a matching embroidered cross on the green hem border, sheer netela draped over her shoulder"
  },
  {
    "id": 45,
    "name": "Rainbow Tilet Habesha Dress Style 25",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 7050,
    "image": "images/women/women-25.jpg",
    "alt": "Woman standing in a white habesha dress with an emerald green beaded center panel and a large embroidered cross on the green hem border"
  },
  {
    "id": 46,
    "name": "Elegant Off-Shoulder Habesha Dress Style 26",
    "category": "women",
    "categoryLabel": "Women's Clothing",
    "price": 7200,
    "image": "images/women/women-26.jpg",
    "alt": "Woman in a white habesha dress with an emerald green beaded V-panel bodice, puffed sleeves trimmed in green, and an embroidered cross on the skirt"
  },
  {
    "id": 47,
    "name": "Traditional Cape Dress with Beadwork",
    "category": "cultural",
    "categoryLabel": "Cultural Clothing",
    "price": 4200,
    "image": "images/cultural/cultural-1.jpg",
    "alt": "Woman in a brown cultural wrap dress with red, white and green cross-stitch trim and beaded fringe, holding a handwoven beaded basket, studio portrait"
  },
  {
    "id": 48,
    "name": "Highland Tigray Dress",
    "category": "cultural",
    "categoryLabel": "Cultural Clothing",
    "price": 5050,
    "image": "images/cultural/cultural-2.jpg",
    "alt": "Woman in a black and white striped cultural dress with a bold red and white banded hem and cuffs, matching headscarf, standing in a grassy field"
  },
  {
    "id": 49,
    "name": "Regional Habesha Dress, Blue",
    "category": "cultural",
    "categoryLabel": "Cultural Clothing",
    "price": 5950,
    "image": "images/cultural/cultural-3.jpg",
    "alt": "Woman in a cream cultural dress with a red and black diamond tilet yoke and hem bands, loose bohemian silhouette, beaded headband, standing outdoors among trees"
  },
  {
    "id": 50,
    "name": "Traditional Cape Dress with Beadwork Style 4",
    "category": "cultural",
    "categoryLabel": "Cultural Clothing",
    "price": 6800,
    "image": "images/cultural/cultural-4.jpg",
    "alt": "Woman in a slate-blue cultural dress with black and multicolor arrow-pattern tilet embroidery and a fringed matching shawl, standing outside a thatched-roof hut"
  },
  {
    "id": 51,
    "name": "Royal Beaded Wedding Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 12000,
    "image": "images/wedding/wedding-1.jpg",
    "alt": "Bride in a modern white wedding gown with a gold beaded Ethiopian cross motif down the front panel and along the hem border, cap sleeves"
  },
  {
    "id": 52,
    "name": "Habesha Bridal Ball Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 12650,
    "image": "images/wedding/wedding-2.jpg",
    "alt": "Side view of a bride in a white wedding gown with a gold beaded Ethiopian cross motif on the skirt, twirling indoors"
  },
  {
    "id": 53,
    "name": "Off-Shoulder Wedding Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 13250,
    "image": "images/wedding/wedding-3.jpg",
    "alt": "Bride in an ivory wedding gown with wine and gold beaded tilet trim on the bodice, bell sleeves and a large beaded Ethiopian cross pendant down the front"
  },
  {
    "id": 54,
    "name": "Gold Brocade Wedding Dress",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 13900,
    "image": "images/wedding/wedding-4.jpg",
    "alt": "Bride in a white wedding gown with a gold beaded cross motif down the center front panel, standing in a hotel lobby"
  },
  {
    "id": 55,
    "name": "Classic Cross-Embroidered Bridal Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 14550,
    "image": "images/wedding/wedding-5.jpg",
    "alt": "Bride in an off-shoulder ivory wedding gown with wine and gold beaded tilet trim and a large embroidered cross pendant on the skirt"
  },
  {
    "id": 56,
    "name": "Satin Habesha Wedding Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 15200,
    "image": "images/wedding/wedding-6.jpg",
    "alt": "Bride and groom in matching cream silk brocade wedding outfits, the groom in a Nehru-collar jacket and the bride in an off-shoulder ball gown, both smiling indoors"
  },
  {
    "id": 57,
    "name": "Groom & Bride Matching Set",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 15800,
    "image": "images/wedding/wedding-7.jpg",
    "alt": "Bride in an off-shoulder ivory wedding gown with wine and gold beaded tilet trim and an embroidered cross pendant on the skirt, studio portrait"
  },
  {
    "id": 58,
    "name": "Ivory Beaded Bridal Gown",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 16450,
    "image": "images/wedding/wedding-8.jpg",
    "alt": "Bride and groom embracing in matching cream silk brocade wedding outfits with gold floral jacquard patterning"
  },
  {
    "id": 59,
    "name": "Royal Beaded Wedding Gown Style 9",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 17100,
    "image": "images/wedding/wedding-9.jpg",
    "alt": "Bride and groom dancing in matching cream silk brocade wedding outfits with gold floral jacquard patterning, indoor bedroom setting"
  },
  {
    "id": 60,
    "name": "Habesha Bridal Ball Gown Style 10",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 17750,
    "image": "images/wedding/wedding-10.jpg",
    "alt": "Bride and groom walking hand in hand in matching cream silk brocade wedding outfits with gold floral jacquard patterning"
  },
  {
    "id": 61,
    "name": "Off-Shoulder Wedding Gown Style 11",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 18350,
    "image": "images/wedding/wedding-11.jpg",
    "alt": "Bride in a white ball gown with a rust, gold and silver beaded diamond-medallion border on the skirt and a matching sweetheart bodice, studio portrait with gold-framed mirror"
  },
  {
    "id": 62,
    "name": "Gold Brocade Wedding Dress Style 12",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 19000,
    "image": "images/wedding/wedding-12.jpg",
    "alt": "Bride in a white ball gown with a rust and gold beaded diamond-medallion skirt border, standing in a gold-framed mirror studio setup"
  },
  {
    "id": 63,
    "name": "Classic Cross-Embroidered Bridal Gown Style 13",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 19650,
    "image": "images/wedding/wedding-13.jpg",
    "alt": "Front view of a bride in a white ball gown with a rust, gold and silver beaded diamond-medallion skirt border and sweetheart neckline"
  },
  {
    "id": 64,
    "name": "Satin Habesha Wedding Gown Style 14",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 20250,
    "image": "images/wedding/wedding-14.jpg",
    "alt": "Bride posing with a hand on her hip in a white ball gown with a rust and gold beaded diamond-medallion skirt border"
  },
  {
    "id": 65,
    "name": "Groom & Bride Matching Set Style 15",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 20900,
    "image": "images/wedding/wedding-15.jpg",
    "alt": "Bride in an off-shoulder ivory gown with copper and gold tilet trim down the bodice and center panel, fringed draped shawl, in a gallery-style room with framed paintings"
  },
  {
    "id": 66,
    "name": "Ivory Beaded Bridal Gown Style 16",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 21550,
    "image": "images/wedding/wedding-16.jpg",
    "alt": "Bride in a white ball gown with a rust, gold and silver beaded diamond-medallion skirt border, standing in a gold-framed mirror studio setup"
  },
  {
    "id": 67,
    "name": "Royal Beaded Wedding Gown Style 17",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 22200,
    "image": "images/wedding/wedding-17.jpg",
    "alt": "Bride seated on a sofa in a champagne satin gown with a deep V-neckline bordered in red tilet trim and a red, lavender and gold embroidered medallion skirt panel"
  },
  {
    "id": 68,
    "name": "Habesha Bridal Ball Gown Style 18",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 22800,
    "image": "images/wedding/wedding-18.jpg",
    "alt": "Bride seated in an antique chair wearing a pale gown with copper and gold beaded trim down the bodice and a matching embroidered hem border"
  },
  {
    "id": 69,
    "name": "Off-Shoulder Wedding Gown Style 19",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 23450,
    "image": "images/wedding/wedding-19.jpg",
    "alt": "Bride and groom in matching champagne wedding outfits with red and gold tilet trim, embracing outdoors in a garden"
  },
  {
    "id": 70,
    "name": "Gold Brocade Wedding Dress Style 20",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 24100,
    "image": "images/wedding/wedding-20.jpg",
    "alt": "Bride seated on a sofa in a champagne satin gown with a red tilet-trimmed V-neckline and an embroidered medallion skirt panel"
  },
  {
    "id": 71,
    "name": "Classic Cross-Embroidered Bridal Gown Style 21",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 24750,
    "image": "images/wedding/wedding-21.jpg",
    "alt": "Bride in an off-shoulder white ball gown with an ornate gold lace cathedral-arch motif bordering the hem, standing outdoors beside two horses"
  },
  {
    "id": 72,
    "name": "Satin Habesha Wedding Gown Style 22",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 25350,
    "image": "images/wedding/wedding-22.jpg",
    "alt": "Bride and groom in matching champagne wedding outfits with red and gold tilet trim, posing together in a garden"
  },
  {
    "id": 73,
    "name": "Groom & Bride Matching Set Style 23",
    "category": "wedding",
    "categoryLabel": "Wedding Dresses",
    "price": 26000,
    "image": "images/wedding/wedding-23.jpg",
    "alt": "Bride in an off-shoulder white ball gown with a gold cathedral-arch motif bordering the hem, standing on a cobblestone path beside a white horse"
  },
  {
    "id": 74,
    "name": "Handwoven Mesob Basket",
    "category": "accessories",
    "categoryLabel": "Accessories",
    "price": 1200,
    "image": "images/accessories/accessories-1.jpg",
    "alt": "Handwoven Ethiopian mesob basket with a lidded conical top in a bold red, teal, purple and tan geometric pattern"
  },
  {
    "id": 75,
    "name": "Traditional Jebena Basket",
    "category": "accessories",
    "categoryLabel": "Accessories",
    "price": 1800,
    "image": "images/accessories/accessories-2.jpg",
    "alt": "Handwoven Ethiopian lidded basket in a red, green, orange and tan zigzag pattern with a red rim trim"
  },
  {
    "id": 76,
    "name": "Decorative Wall Basket Set",
    "category": "accessories",
    "categoryLabel": "Accessories",
    "price": 2400,
    "image": "images/accessories/accessories-3.jpg",
    "alt": "Set of three round woven sunburst-pattern wall baskets in black, sage green and tan colorways mounted on a wall"
  },
  {
    "id": 77,
    "name": "Small Woven Storage Basket",
    "category": "accessories",
    "categoryLabel": "Accessories",
    "price": 3000,
    "image": "images/accessories/accessories-4.jpg",
    "alt": "Three round woven concentric-circle wall baskets in black and tan, stacked vertically above potted plants"
  },
  {
    "id": 78,
    "name": "Handwoven Mesob Basket Style 5",
    "category": "accessories",
    "categoryLabel": "Accessories",
    "price": 3600,
    "image": "images/accessories/accessories-5.jpg",
    "alt": "Handwoven Ethiopian lidded mesob basket in cream and tan with a red, orange and teal zigzag pattern and a red, yellow and green rim trim, set in a garden"
  }
];
