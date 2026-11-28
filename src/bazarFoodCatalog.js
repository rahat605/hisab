const iconPath = (slug) => `/bazar-icons/${slug}.png`;

const food = (id, name, iconSlug, defaultUnit, parentId, aliases = []) => ({
  id,
  name,
  emoji: "",
  iconUrl: iconPath(iconSlug),
  defaultUnit,
  parentId,
  aliases,
});

// Comprehensive built-in Monthly Bazar catalog: everyday groceries, cooking
// ingredients, spices, sauces, baking supplies, and kitchen/cooking accessories.
// Every item uses a transparent-background PNG icon (/bazar-icons/*.png).
export const BAZAR_FOOD_CATALOG = [
  // Rice, grains, flour, and staples
  food("rice-miniket", "মিনিকেট চাল", "rice", "kg", "chal", ["miniket", "miniket rice", "miniket chal"]),
  food("rice-nazirshail", "নাজিরশাইল চাল", "rice", "kg", "chal", ["nazirshail", "nazirsail", "najirshail", "nazir rice"]),
  food("rice-kataribhog", "কাটারিভোগ চাল", "rice", "kg", "chal", ["kataribhog", "katari bhog", "aromatic rice"]),
  food("rice-basmati", "বাসমতি চাল", "rice", "kg", "chal", ["basmati", "basmoti", "basmati rice"]),
  food("rice-polao", "পোলাও চাল", "rice", "kg", "chal", ["polao chal", "pulao rice", "polao rice"]),
  food("rice-chinigura", "চিনিগুঁড়া চাল", "rice", "kg", "chal", ["chinigura", "chini gura", "chinigura chal", "chinigura rice"]),
  food("rice-kalijira", "কালিজিরা চাল", "rice", "kg", "chal", ["kalijira chal", "kalijeera rice"]),
  food("rice-atap", "আতপ চাল", "rice", "kg", "chal", ["atap", "atap rice", "sun dried rice"]),
  food("rice-siddho", "সিদ্ধ চাল", "rice", "kg", "chal", ["siddho chal", "seddho chal", "parboiled rice"]),
  food("rice-paijam", "পাইজাম চাল", "rice", "kg", "chal", ["paijam", "paijam chal", "br28", "bri 28", "guti swarna"]),
  food("rice-brown", "লাল চাল", "rice", "kg", "chal", ["lal chal", "brown rice", "red rice"]),
  food("flour-atta", "আটা", "flour-sack", "kg", "ata", ["ata", "atta", "wheat flour", "whole wheat flour"]),
  food("flour-maida", "ময়দা", "flour-sack", "kg", "ata", ["moyda", "maida", "flour", "white flour", "all purpose flour"]),
  food("flour-besan", "বেসন", "flour-sack", "kg", "ata", ["beson", "besan", "gram flour", "chickpea flour"]),
  food("flour-rice", "চালের গুঁড়া", "flour-sack", "kg", "ata", ["chaler gura", "rice flour"]),
  food("grain-suji", "সুজি", "flour-sack", "kg", "ata", ["suji", "semolina", "sooji"]),
  food("grain-cornflour", "কর্নফ্লাওয়ার", "corn", "pack", "others", ["corn flour", "cornflour", "corn starch", "cornstarch"]),
  food("grain-chira", "চিড়া", "puffed-rice", "kg", "others", ["chira", "chire", "flattened rice", "poha"]),
  food("grain-muri", "মুড়ি", "puffed-rice", "kg", "others", ["muri", "puffed rice"]),
  food("grain-khoi", "খই", "puffed-rice", "kg", "others", ["khoi", "popped rice"]),
  food("grain-oats", "ওটস", "oats", "pack", "others", ["oats", "oatmeal"]),
  food("grain-sabudana", "সাবুদানা", "oats", "pack", "others", ["sabudana", "sago", "tapioca pearls"]),

  // Lentils, beans, and legumes
  food("dal-masoor", "মসুর ডাল", "lentils", "kg", "dal", ["mosur dal", "moshur dal", "masoor dal", "red lentil", "red lentils"]),
  food("dal-mug", "মুগ ডাল", "lentils", "kg", "dal", ["mug dal", "moog dal", "mung dal", "moong dal", "green gram"]),
  food("dal-chola", "ছোলা ডাল", "beans", "kg", "dal", ["chola dal", "cholar dal", "chana dal", "boot dal", "split chickpea"]),
  food("dal-mash", "মাষকলাই ডাল", "beans", "kg", "dal", ["mash dal", "mashkalai dal", "biuli dal", "urad dal", "black gram"]),
  food("dal-arhar", "অড়হর ডাল", "lentils", "kg", "dal", ["arhar dal", "orhor dal", "toor dal", "pigeon pea"]),
  food("dal-khesari", "খেসারি ডাল", "lentils", "kg", "dal", ["khesari dal", "grass pea"]),
  food("dal-motor", "মটর ডাল", "peas", "kg", "dal", ["motor dal", "matar dal", "pea dal", "split peas"]),
  food("legume-chola", "ছোলা", "beans", "kg", "others", ["chola", "chana", "chickpea", "chickpeas", "boot"]),
  food("legume-dabli", "ডাবলি", "beans", "kg", "others", ["dabli", "white pea", "ghugni motor"]),
  food("legume-rajma", "রাজমা", "beans", "kg", "others", ["rajma", "kidney beans"]),
  food("legume-soya-chunks", "সয়া বড়ি", "beans", "pack", "others", ["soya bori", "soy chunks", "soya chunks", "meal maker"]),
  food("legume-motor", "মটরশুঁটি", "peas", "kg", "sobji", ["motor shuti", "matar", "peas", "green peas"]),
  food("legume-bean", "শিমের বিচি", "beans", "kg", "sobji", ["shimer bichi", "bean seed", "beans"]),

  // Oils and cooking fats
  food("oil-soybean", "সয়াবিন তেল", "oil-bottle", "liter", "tel", ["soyabin tel", "soybean oil", "soya oil", "soy oil"]),
  food("oil-mustard", "সরিষার তেল", "mustard-oil", "liter", "tel", ["sorishar tel", "sorisha tel", "mustard oil"]),
  food("oil-sunflower", "সূর্যমুখী তেল", "oil-bottle", "liter", "tel", ["surjomukhi tel", "sunflower oil"]),
  food("oil-rice-bran", "রাইস ব্র্যান তেল", "oil-bottle", "liter", "tel", ["rice bran oil", "ricebran oil"]),
  food("oil-olive", "অলিভ অয়েল", "olive", "liter", "tel", ["olive oil", "oliv oil"]),
  food("oil-coconut", "নারিকেল তেল", "coconut", "liter", "tel", ["narikel tel", "coconut oil"]),
  food("fat-ghee", "ঘি", "butter", "kg", "others", ["ghi", "ghee", "clarified butter"]),
  food("fat-dalda", "ডালডা", "butter", "kg", "others", ["dalda", "banaspati", "vegetable shortening"]),

  // Vegetables and leafy greens
  food("veg-potato", "আলু", "potato", "kg", "sobji", ["alu", "alo", "aloo", "aalu", "potato", "potatoes"]),
  food("veg-sweet-potato", "মিষ্টি আলু", "potato", "kg", "sobji", ["misti alu", "mishti alu", "sweet potato"]),
  food("veg-eggplant", "বেগুন", "eggplant", "kg", "sobji", ["begun", "begoon", "brinjal", "eggplant", "aubergine"]),
  food("veg-pointed-gourd", "পটল", "cucumber", "kg", "sobji", ["potol", "patol", "pointed gourd", "parwal"]),
  food("veg-bitter-gourd", "করলা", "cucumber", "kg", "sobji", ["korola", "korla", "karela", "bitter gourd", "uchche", "উচ্ছে"]),
  food("veg-tomato", "টমেটো", "tomato", "kg", "sobji", ["tomato", "tometo", "tomatto"]),
  food("veg-bottle-gourd", "লাউ", "cucumber", "pcs", "sobji", ["lau", "lao", "bottle gourd"]),
  food("veg-pumpkin", "মিষ্টি কুমড়া", "pumpkin", "kg", "sobji", ["misti kumra", "mishti kumra", "kumra", "pumpkin", "sweet pumpkin"]),
  food("veg-ash-gourd", "চাল কুমড়া", "melon", "pcs", "sobji", ["chal kumra", "chalkumra", "ash gourd", "winter melon"]),
  food("veg-ridge-gourd", "ঝিঙ্গা", "cucumber", "kg", "sobji", ["jhinga", "jhinge", "zinga", "ridge gourd"]),
  food("veg-sponge-gourd", "ধুন্দুল", "cucumber", "kg", "sobji", ["dhundul", "sponge gourd"]),
  food("veg-snake-gourd", "চিচিঙ্গা", "cucumber", "kg", "sobji", ["chichinga", "chichinge", "snake gourd"]),
  food("veg-okra", "ঢেঁড়স", "leafy-greens", "kg", "sobji", ["derosh", "dherosh", "dheros", "bhindi", "okra", "lady finger"]),
  food("veg-long-bean", "বরবটি", "peas", "kg", "sobji", ["borboti", "barbati", "long bean", "yardlong bean"]),
  food("veg-bean", "শিম", "peas", "kg", "sobji", ["shim", "sim", "bean", "flat bean", "hyacinth bean"]),
  food("veg-drumstick", "সজনে ডাটা", "herb", "kg", "sobji", ["sojne data", "shojne", "drumstick", "moringa"]),
  food("veg-cauliflower", "ফুলকপি", "broccoli", "pcs", "sobji", ["fulkopi", "phulkopi", "cauliflower"]),
  food("veg-cabbage", "বাঁধাকপি", "leafy-greens", "pcs", "sobji", ["badhakopi", "bandhakopi", "badha kopi", "cabbage"]),
  food("veg-turnip", "ওলকপি", "broccoli", "kg", "sobji", ["olkopi", "kohlrabi", "shaljom", "শালগম", "turnip"]),
  food("veg-carrot", "গাজর", "carrot", "kg", "sobji", ["gajor", "gajur", "carrot"]),
  food("veg-radish", "মুলা", "carrot", "kg", "sobji", ["mula", "mulo", "radish"]),
  food("veg-beetroot", "বিটরুট", "carrot", "kg", "sobji", ["beetroot", "beet", "bitroot"]),
  food("veg-cucumber", "শসা", "cucumber", "kg", "sobji", ["shosha", "sosa", "shasa", "cucumber", "khira", "খিরা"]),
  food("veg-green-papaya", "কাঁচা পেঁপে", "melon", "kg", "sobji", ["kacha pepe", "raw papaya", "green papaya", "pepe"]),
  food("veg-green-banana", "কাঁচা কলা", "banana", "pcs", "sobji", ["kacha kola", "raw banana", "green banana", "plantain"]),
  food("veg-banana-flower", "কলার মোচা", "banana", "pcs", "sobji", ["mocha", "kolar mocha", "banana flower", "banana blossom"]),
  food("veg-teasel-gourd", "কাঁকরোল", "cucumber", "kg", "sobji", ["kakrol", "kankrol", "teasel gourd", "spiny gourd"]),
  food("veg-taro-root", "কচুর মুখী", "potato", "kg", "sobji", ["kochur mukhi", "mukhi kochu", "taro root", "arbi"]),
  food("veg-taro-stem", "কচুর লতি", "herb", "kg", "sobji", ["kochur loti", "kochu loti", "taro stem"]),
  food("veg-red-amaranth", "লাল শাক", "leafy-greens", "pcs", "sobji", ["lal shak", "lal sak", "red spinach", "red amaranth"]),
  food("veg-spinach", "পালং শাক", "leafy-greens", "pcs", "sobji", ["palong shak", "palong", "spinach"]),
  food("veg-malabar-spinach", "পুঁই শাক", "leafy-greens", "pcs", "sobji", ["pui shak", "pui sak", "pui", "malabar spinach"]),
  food("veg-water-spinach", "কলমি শাক", "leafy-greens", "pcs", "sobji", ["kolmi shak", "kolmi sak", "kolmi", "water spinach"]),
  food("veg-bottle-gourd-leaf", "লাউ শাক", "leafy-greens", "pcs", "sobji", ["lau shak", "lao shak", "gourd leaf"]),
  food("veg-jute-leaf", "পাট শাক", "leafy-greens", "pcs", "sobji", ["pat shak", "jute leaf"]),
  food("veg-mustard-greens", "সরিষা শাক", "leafy-greens", "pcs", "sobji", ["sorisha shak", "mustard greens"]),
  food("veg-lettuce", "লেটুস পাতা", "leafy-greens", "pcs", "sobji", ["lettuce", "salad pata"]),
  food("veg-data", "ডাটা", "herb", "pcs", "sobji", ["data", "danta", "amaranth stem", "vegetable stem"]),
  food("veg-coriander-leaf", "ধনেপাতা", "herb", "gram", "sobji", ["dhonepata", "dhonia pata", "dhoniapata", "coriander leaf", "cilantro"]),
  food("veg-mint", "পুদিনাপাতা", "herb", "gram", "sobji", ["pudina pata", "pudina", "mint", "mint leaf"]),
  food("veg-curry-leaf", "কারিপাতা", "herb", "gram", "sobji", ["curry leaf", "curry leaves", "karipata"]),
  food("veg-lemon", "লেবু", "lemon", "pcs", "sobji", ["lebu", "lemon", "lime", "kagoji lebu"]),
  food("veg-broccoli", "ব্রকলি", "broccoli", "pcs", "sobji", ["broccoli", "brocoli"]),
  food("veg-capsicum", "ক্যাপসিকাম", "bell-pepper", "kg", "sobji", ["capsicum", "bell pepper", "sweet pepper"]),
  food("veg-corn", "ভুট্টা", "corn", "pcs", "sobji", ["vutta", "bhutta", "corn", "maize", "sweet corn", "baby corn"]),
  food("veg-mushroom", "মাশরুম", "mushroom", "pack", "sobji", ["mushroom", "mashroom"]),
  food("veg-raw-jackfruit", "কাঁচা কাঁঠাল", "melon", "kg", "sobji", ["kacha kathal", "raw jackfruit", "green jackfruit", "echor", "এঁচোড়"]),

  // Onion, garlic, ginger, and chilli
  food("onion-red", "পেঁয়াজ", "onion", "kg", "peyaj", ["peyaj", "piyaj", "piaz", "onion", "red onion"]),
  food("onion-spring", "পেঁয়াজ পাতা", "herb", "pcs", "peyaj", ["peyaj pata", "peyaj koli", "পেঁয়াজ কলি", "spring onion", "green onion", "scallion"]),
  food("garlic", "রসুন", "garlic", "kg", "rosun", ["rosun", "roshun", "rasun", "garlic"]),
  food("ginger-fresh", "আদা", "ginger", "gram", "ada", ["ada", "ginger", "fresh ginger"]),
  food("chilli-green", "কাঁচা মরিচ", "green-chili", "gram", "morich", ["kacha morich", "kancha morich", "green chili", "green chilli"]),
  food("chilli-naga", "বোম্বাই মরিচ", "green-chili", "pcs", "morich", ["bombai morich", "naga morich", "নাগা মরিচ", "habanero", "ghost pepper"]),
  food("chilli-dry", "শুকনা মরিচ", "chili", "gram", "morich", ["shukna morich", "sukna morich", "dry chili", "dried chilli", "red chili"]),

  // Fish, dried fish, and seafood
  food("fish-rui", "রুই", "fish", "kg", "mach", ["rui", "ruhi", "rohu", "rui fish"]),
  food("fish-katla", "কাতলা", "fish", "kg", "mach", ["katla", "catla", "katla fish"]),
  food("fish-tilapia", "তেলাপিয়া", "fish", "kg", "mach", ["tilapia", "telapiya", "telapia", "talapia"]),
  food("fish-ilish", "ইলিশ", "fish", "kg", "mach", ["ilish", "elish", "hilsa", "hilsha"]),
  food("fish-pangas", "পাঙ্গাস", "fish", "kg", "mach", ["pangash", "pangas", "pangasius"]),
  food("fish-shrimp", "চিংড়ি", "shrimp", "kg", "mach", ["chingri", "chingdi", "shrimp", "prawn", "golda chingri", "bagda chingri"]),
  food("fish-koi", "কই", "fish", "kg", "mach", ["koi", "climbing perch"]),
  food("fish-shing", "শিং", "fish", "kg", "mach", ["shing", "sing", "stinging catfish"]),
  food("fish-magur", "মাগুর", "fish", "kg", "mach", ["magur", "walking catfish"]),
  food("fish-pabda", "পাবদা", "fish", "kg", "mach", ["pabda", "pabda fish"]),
  food("fish-boal", "বোয়াল", "fish", "kg", "mach", ["boal", "wallago", "boal fish"]),
  food("fish-mrigel", "মৃগেল", "fish", "kg", "mach", ["mrigel", "mrigal", "mrigel fish"]),
  food("fish-rupchanda", "রূপচাঁদা", "fish", "kg", "mach", ["rupchanda", "rupchada", "pomfret"]),
  food("fish-tengra", "টেংরা", "fish", "kg", "mach", ["tengra", "tangra", "tengra fish"]),
  food("fish-shol", "শোল", "fish", "kg", "mach", ["shol", "snakehead fish", "taki", "টাকি"]),
  food("fish-chital", "চিতল", "fish", "kg", "mach", ["chital", "chitol", "clown knifefish"]),
  food("fish-puti", "পুঁটি", "fish", "kg", "mach", ["puti", "punti", "barb fish"]),
  food("fish-mola", "মলা মাছ", "fish", "kg", "mach", ["mola", "mola mach", "small fish"]),
  food("fish-kachki", "কাচকি", "fish", "kg", "mach", ["kachki", "kachki mach"]),
  food("fish-loitta", "লইট্টা মাছ", "fish", "kg", "mach", ["loitta", "loitta mach", "bombay duck"]),
  food("fish-bata", "বাটা", "fish", "kg", "mach", ["bata", "bata fish"]),
  food("fish-koral", "কোরাল", "fish", "kg", "mach", ["koral", "bhetki", "sea bass", "barramundi"]),
  food("fish-ayre", "আইড় মাছ", "fish", "kg", "mach", ["ayre", "air mach", "aar mach"]),
  food("fish-baim", "বাইম মাছ", "fish", "kg", "mach", ["baim", "eel fish"]),
  food("fish-salmon", "স্যালমন", "fish", "kg", "mach", ["salmon", "salman fish"]),
  food("fish-tuna", "টুনা", "fish", "pack", "mach", ["tuna", "tuna fish"]),
  food("fish-crab", "কাঁকড়া", "crab", "kg", "mach", ["kakra", "kankra", "crab"]),
  food("fish-shutki", "শুঁটকি", "dried-fish", "gram", "mach", ["shutki", "sutki", "dried fish", "dry fish", "loitta shutki", "churi shutki", "chepa shutki"]),

  // Meat and eggs
  food("meat-chicken", "মুরগি", "chicken", "kg", "mangsho", ["murgi", "morog", "chicken", "chiken", "broiler", "ব্রয়লার মুরগি"]),
  food("meat-sonali-chicken", "সোনালি মুরগি", "chicken", "kg", "mangsho", ["sonali murgi", "kock murgi", "কক মুরগি", "deshi murgi", "দেশি মুরগি"]),
  food("meat-beef", "গরুর মাংস", "meat", "kg", "mangsho", ["গরু", "goru", "gorur mangsho", "beef", "cow meat"]),
  food("meat-mutton", "খাসির মাংস", "meat", "kg", "mangsho", ["khasi", "khashi", "khasir mangsho", "mutton", "goat meat"]),
  food("meat-duck", "হাঁসের মাংস", "duck", "kg", "mangsho", ["hash", "hasher mangsho", "duck", "duck meat"]),
  food("meat-pigeon", "কবুতরের মাংস", "chicken", "pcs", "mangsho", ["kobutor", "kobutorer mangsho", "pigeon meat"]),
  food("meat-liver", "কলিজা", "meat", "kg", "mangsho", ["kolija", "liver", "beef liver", "chicken liver"]),
  food("meat-mince", "কিমা", "meat", "kg", "mangsho", ["keema", "kima", "minced meat", "ground beef"]),
  food("egg-chicken", "মুরগির ডিম", "egg", "pcs", "dim", ["murgir dim", "chicken egg", "egg", "dim"]),
  food("egg-duck", "হাঁসের ডিম", "egg", "pcs", "dim", ["hasher dim", "hash er dim", "duck egg"]),
  food("egg-quail", "কোয়েলের ডিম", "egg", "pcs", "dim", ["quail egg", "koyeler dim", "koel dim"]),

  // Spices, whole spices, and masala mixes
  food("spice-cumin", "জিরা", "cumin-powder", "gram", "mosla", ["jira", "jeera", "cumin", "cumin seed", "shahi jira"]),
  food("spice-cumin-powder", "জিরা গুঁড়া", "cumin-powder", "pack", "mosla", ["jira gura", "jira powder", "cumin powder"]),
  food("spice-turmeric", "হলুদ গুঁড়া", "turmeric-powder", "pack", "mosla", ["holud gura", "halud gura", "turmeric", "turmeric powder"]),
  food("spice-chilli-powder", "মরিচ গুঁড়া", "chili-powder", "pack", "mosla", ["morich gura", "chili powder", "chilli powder", "red chili powder", "chili flakes", "চিলি ফ্লেক্স"]),
  food("spice-coriander", "ধনিয়া গুঁড়া", "coriander-powder", "pack", "mosla", ["dhonia", "dhonia gura", "dhania powder", "coriander powder", "coriander seed"]),
  food("spice-garam", "গরম মসলা", "garam-masala", "pack", "mosla", ["gorom mosla", "garam masala", "garam mosla"]),
  food("spice-black-pepper", "গোলমরিচ", "black-pepper", "gram", "mosla", ["golmorich", "black pepper", "white pepper", "pepper"]),
  food("spice-cinnamon", "দারুচিনি", "cinnamon", "gram", "mosla", ["daruchini", "dalchini", "cinnamon"]),
  food("spice-cardamom", "এলাচ", "cardamom", "gram", "mosla", ["elach", "elaichi", "cardamom", "boro elach"]),
  food("spice-clove", "লবঙ্গ", "clove", "gram", "mosla", ["lobongo", "labanga", "clove"]),
  food("spice-bay-leaf", "তেজপাতা", "bay-leaf", "gram", "mosla", ["tejpata", "tej pata", "bay leaf"]),
  food("spice-panch-phoron", "পাঁচ ফোড়ন", "panch-phoron", "pack", "mosla", ["pach foron", "panch phoron", "five spice"]),
  food("spice-mustard-seed", "সরিষা", "panch-phoron", "gram", "mosla", ["sorisha", "mustard seed", "rai"]),
  food("spice-kalojira", "কালোজিরা", "panch-phoron", "gram", "mosla", ["kalojira", "kalo jira", "nigella seed", "black seed"]),
  food("spice-methi", "মেথি", "panch-phoron", "gram", "mosla", ["methi", "fenugreek"]),
  food("spice-radhuni", "রাঁধুনি", "panch-phoron", "gram", "mosla", ["radhuni", "mouri", "মৌরি", "fennel seed"]),
  food("spice-nutmeg", "জায়ফল ও জয়ত্রী", "spice-jar", "gram", "mosla", ["jayfol", "jaifol", "joytri", "nutmeg", "mace", "পোস্ত দানা", "poppy seed"]),
  food("spice-chicken-masala", "মুরগির মসলা", "masala-pack", "pack", "mosla", ["murgir mosla", "chicken masala", "chicken spice"]),
  food("spice-fish-masala", "মাছের মসলা", "masala-pack", "pack", "mosla", ["macher mosla", "fish masala", "fish spice"]),
  food("spice-beef-masala", "গরুর মাংসের মসলা", "masala-pack", "pack", "mosla", ["gorur mosla", "beef masala", "meat masala"]),
  food("spice-biryani-masala", "বিরিয়ানি মসলা", "masala-pack", "pack", "mosla", ["biriyani mosla", "biryani masala", "biriani masala", "tehari mosla", "তেহারি মসলা", "kacchi mosla", "roast mosla", "রোস্ট মসলা"]),
  food("spice-kabab-masala", "কাবাব মসলা", "masala-pack", "pack", "mosla", ["kabab mosla", "kebab masala"]),
  food("spice-haleem-mix", "হালিম মিক্স", "masala-pack", "pack", "mosla", ["haleem mix", "halim mix"]),
  food("spice-chat-masala", "চটপটি ও চাট মসলা", "masala-pack", "pack", "mosla", ["chotpoti mosla", "chat masala", "chaat masala"]),
  food("spice-magic-masala", "ম্যাগি স্বাদ মসলা", "masala-pack", "pack", "mosla", ["maggi masala", "magic masala", "swad mosla", "noodles masala"]),
  food("spice-rose-kewra", "গোলাপ জল ও কেওড়া জল", "sauce-bottle", "pcs", "mosla", ["golap jol", "kewra jol", "rose water", "kewra water"]),

  // Salt, sugar, sauces, condiments, and baking items
  food("seasoning-salt", "লবণ", "salt", "kg", "lobon", ["lobon", "labon", "salt"]),
  food("seasoning-black-salt", "বিট লবণ", "salt", "pack", "lobon", ["bit lobon", "black salt", "kala namak"]),
  food("seasoning-tasting-salt", "টেস্টিং সল্ট", "salt", "pack", "lobon", ["tasting salt", "msg", "ajinomoto"]),
  food("seasoning-sugar", "চিনি", "sugar", "kg", "chini", ["chini", "sugar", "white sugar", "brown sugar", "লাল চিনি"]),
  food("seasoning-jaggery", "গুড়", "honey", "kg", "others", ["gur", "gud", "jaggery", "molasses", "khejurer gur"]),
  food("seasoning-honey", "মধু", "honey", "pcs", "others", ["modhu", "madhu", "honey"]),
  food("seasoning-tamarind", "তেঁতুল", "honey", "gram", "others", ["tetul", "tamarind"]),
  food("seasoning-pickle", "আচার", "honey", "pcs", "others", ["achar", "pickle", "amer achar", "jolpai achar"]),
  food("seasoning-vinegar", "ভিনেগার", "sauce-bottle", "pcs", "others", ["vinegar", "vineger", "sirka", "সিরকা"]),
  food("seasoning-soy-sauce", "সয়া সস", "sauce-bottle", "pcs", "others", ["soya sauce", "soy sauce"]),
  food("seasoning-ketchup", "টমেটো সস", "sauce-bottle", "pcs", "others", ["tomato sauce", "ketchup", "tomato ketchup"]),
  food("seasoning-chili-sauce", "চিলি সস", "sauce-bottle", "pcs", "others", ["chili sauce", "chilli sauce", "green chili sauce", "hot sauce"]),
  food("seasoning-oyster-sauce", "ওয়েস্টার সস", "sauce-bottle", "pcs", "others", ["oyster sauce", "barbecue sauce", "bbq sauce", "fish sauce"]),
  food("seasoning-mayonnaise", "মেয়োনিজ", "sauce-bottle", "pcs", "others", ["mayonnaise", "mayo", "mayonise"]),
  food("seasoning-kasundi", "কাসুন্দি", "sauce-bottle", "pcs", "others", ["kasundi", "mustard sauce", "mustard paste"]),
  food("baking-powder", "বেকিং পাউডার", "baking-powder", "pack", "others", ["baking powder"]),
  food("baking-soda", "বেকিং সোডা", "baking-powder", "pack", "others", ["baking soda", "khabar soda", "খাবার সোডা", "sodium bicarbonate"]),
  food("baking-yeast", "ইস্ট", "baking-powder", "pack", "others", ["yeast", "dry yeast"]),
  food("baking-custard", "কাস্টার্ড পাউডার", "baking-powder", "pack", "others", ["custard powder", "custard"]),
  food("baking-cocoa", "কোকো পাউডার", "baking-powder", "pack", "others", ["cocoa powder", "coco powder"]),
  food("baking-essence", "ভ্যানিলা এসেন্স ও ফুড কালার", "baking-powder", "pcs", "others", ["vanilla essence", "food color", "food colour", "jorda rong", "আগার আগার", "agar agar"]),

  // Milk and dairy
  food("dairy-milk", "দুধ", "milk", "liter", "dudh", ["dudh", "doodh", "milk", "liquid milk", "cow milk"]),
  food("dairy-powder-milk", "গুঁড়া দুধ", "milk", "pack", "dudh", ["gura dudh", "powder milk", "milk powder", "dano", "marks milk"]),
  food("dairy-yogurt", "দই", "yogurt", "kg", "dudh", ["doi", "tok doi", "টক দই", "mishti doi", "yogurt", "yoghurt", "curd"]),
  food("dairy-butter", "মাখন", "butter", "pack", "dudh", ["makhon", "butter", "aarong butter"]),
  food("dairy-cheese", "চিজ ও পনির", "cheese", "pack", "dudh", ["cheese", "chiz", "paneer", "পনির", "mozzarella"]),
  food("dairy-cream", "ক্রিম", "milk", "pack", "dudh", ["cream", "fresh cream", "whipping cream"]),
  food("dairy-condensed-milk", "কনডেন্সড মিল্ক", "canned-food", "pcs", "dudh", ["condensed milk", "condense milk"]),

  // Fruits
  food("fruit-banana", "কলা", "banana", "pcs", "others", ["kola", "banana", "bananas", "sagor kola"]),
  food("fruit-apple", "আপেল", "apple", "kg", "others", ["apel", "apple", "apples"]),
  food("fruit-orange", "কমলা", "orange", "kg", "others", ["komola", "orange", "oranges"]),
  food("fruit-malta", "মাল্টা", "orange", "kg", "others", ["malta", "sweet orange"]),
  food("fruit-mango", "আম", "mango", "kg", "others", ["aam", "am", "mango", "mangoes"]),
  food("fruit-guava", "পেয়ারা", "pear", "kg", "others", ["peyara", "payara", "guava"]),
  food("fruit-papaya", "পাকা পেঁপে", "melon", "kg", "others", ["paka pepe", "papaya", "ripe papaya"]),
  food("fruit-pineapple", "আনারস", "pineapple", "pcs", "others", ["anaros", "anaras", "pineapple"]),
  food("fruit-watermelon", "তরমুজ", "watermelon", "pcs", "others", ["tormuj", "tarmuj", "watermelon"]),
  food("fruit-grapes", "আঙুর", "grapes", "kg", "others", ["angur", "grape", "grapes"]),
  food("fruit-pomegranate", "ডালিম", "apple", "kg", "others", ["dalim", "anar", "pomegranate"]),
  food("fruit-coconut", "নারিকেল", "coconut", "pcs", "others", ["narikel", "coconut", "kura narikel"]),
  food("fruit-date", "খেজুর", "chestnut", "kg", "others", ["khejur", "date", "dates"]),
  food("fruit-jackfruit", "কাঁঠাল", "melon", "pcs", "others", ["kathal", "jackfruit"]),
  food("fruit-lychee", "লিচু", "cherries", "pcs", "others", ["lichu", "litchi", "lychee"]),
  food("fruit-pear", "নাশপাতি", "pear", "kg", "others", ["nashpati", "pear"]),
  food("fruit-dragon", "ড্রাগন ফল", "apple", "kg", "others", ["dragon fruit", "dragon fol"]),

  // Bread, breakfast, noodles, frozen, and snacks
  food("bakery-bread", "পাউরুটি", "bread", "pack", "others", ["pauruti", "paw ruti", "bread", "loaf"]),
  food("bakery-bun", "বান রুটি", "bun", "pcs", "others", ["bun ruti", "bun", "bread bun"]),
  food("bakery-biscuit", "বিস্কুট", "biscuit", "pack", "others", ["biscuit", "biskut", "toast biscuit", "cookies", "cookie"]),
  food("bakery-cake", "কেক", "cake", "pcs", "others", ["cake", "plain cake"]),
  food("breakfast-cereal", "কর্নফ্লেক্স", "oats", "pack", "others", ["cornflakes", "corn flakes", "cereal"]),
  food("instant-noodles", "নুডলস", "noodles", "pack", "others", ["noodles", "noodle", "nuduls", "instant noodles", "ramen", "রামেন"]),
  food("pasta", "পাস্তা ও ম্যাকারনি", "pasta", "pack", "others", ["pasta", "macaroni", "ম্যাকারনি", "macaroni pasta"]),
  food("vermicelli", "সেমাই", "noodles", "pack", "others", ["semai", "shemai", "lachcha semai", "লাচ্ছা সেমাই", "vermicelli"]),
  food("chanachur", "চানাচুর", "pretzel", "pack", "others", ["chanachur", "chanachor", "snack mix"]),
  food("chips", "চিপস", "fries", "pack", "others", ["chips", "potato chips"]),
  food("popcorn", "পপকর্ন", "popcorn", "pack", "others", ["popcorn", "pop corn"]),
  food("chocolate", "চকলেট", "chocolate", "pcs", "others", ["chocolate", "choclate"]),
  food("frozen-paratha", "ফ্রোজেন পরোটা", "flatbread", "pack", "others", ["frozen porota", "frozen paratha", "paratha", "ruti"]),
  food("frozen-singara", "ফ্রোজেন সিঙ্গারা ও সমুচা", "dumpling", "pack", "others", ["frozen singara", "samosa", "somucha", "spring roll"]),
  food("frozen-nuggets", "চিকেন নাগেট", "chicken", "pack", "others", ["chicken nugget", "chicken nuggets", "nuggets"]),
  food("frozen-sausage", "সসেজ", "sausage", "pack", "others", ["sausage", "sausages"]),

  // Tea, drinks, water, nuts, and dried food
  food("drink-tea", "চা পাতা", "tea", "pack", "others", ["cha pata", "tea", "tea leaf", "tea leaves", "tea bag", "টি ব্যাগ", "green tea"]),
  food("drink-coffee", "কফি", "coffee", "pack", "others", ["coffee", "cofee", "nescafe"]),
  food("drink-water", "পানি", "water", "liter", "others", ["pani", "water", "drinking water", "mineral water"]),
  food("drink-juice", "ফলের জুস ও ট্যাং", "juice", "pack", "others", ["foler juice", "fruit juice", "juice", "tang", "ট্যাং"]),
  food("drink-soft", "কোমল পানীয়", "soft-drink", "pcs", "others", ["soft drink", "cold drink", "soda", "coke", "sprite", "pepsi", "7up"]),
  food("drink-coconut-water", "ডাব", "coconut", "pcs", "others", ["dab", "coconut water", "green coconut"]),
  food("drink-ice", "বরফ", "ice", "pack", "others", ["borof", "ice", "ice cube"]),
  food("nut-peanut", "চিনাবাদাম", "peanut", "kg", "others", ["china badam", "chinabadam", "badam", "peanut", "groundnut"]),
  food("nut-cashew", "কাজুবাদাম", "peanut", "gram", "others", ["kaju badam", "cashew", "cashew nut"]),
  food("nut-almond", "কাঠবাদাম", "chestnut", "gram", "others", ["kath badam", "almond", "almonds", "pesta badam", "pistachio"]),
  food("dried-raisin", "কিশমিশ", "grapes", "gram", "others", ["kishmish", "kismis", "raisin", "raisins"]),
  food("seed-sesame", "তিল", "panch-phoron", "gram", "others", ["til", "sesame", "sesame seed"]),

  // =========================================================================
  // Cooking & Kitchen Accessories (রান্নার সরঞ্জাম, ক্লিনিং ও কিচেন অ্যাক্সেসরিজ)
  // =========================================================================
  food("acc-dishwash-liquid", "ডিশওয়াশ লিকুইড", "dishwash-liquid", "pcs", "accessories", [
    "dishwash", "dishwash liquid", "dishwashing liquid", "vim liquid", "ভিম লিকুইড", "pril", "trix", "dish cleaner",
  ]),
  food("acc-dishwash-bar", "ভিম বার", "dishwash-bar", "pcs", "accessories", [
    "vim bar", "vim", "dishwash bar", "dish soap", "ভিম সাবান", "ডিশওয়াশ সাবান", "থালা ধোয়ার সাবান",
  ]),
  food("acc-scrubber", "মাজুনি ও স্ক্রাবার", "sponge", "pcs", "accessories", [
    "majuni", "scrubber", "sponge", "স্পঞ্জ", "scotch brite", "কচবাইট", "স্কচব্রাইট", "dish sponge", "হাড়ি মাজুনি",
  ]),
  food("acc-steel-scrubber", "স্টিল উল (তারের মাজুনি)", "steel-scrubber", "pcs", "accessories", [
    "steel wool", "wire scrubber", "steel scrubber", "tarer majuni", "তারের মাজুনি", "স্টিল মাজুনি",
  ]),
  food("acc-kitchen-tissue", "কিচেন টিস্যু", "tissue-roll", "pack", "accessories", [
    "kitchen tissue", "paper towel", "kitchen roll", "কিচেন রোল", "কিচেন টাওয়েল রোল",
  ]),
  food("acc-tissue-napkin", "টিস্যু পেপার ও ন্যাপকিন", "tissue-roll", "pack", "accessories", [
    "tissue", "tishu", "টিস্যু", "tissue paper", "napkin", "paper napkin", "ন্যাপকিন", "toilet tissue", "টয়লেট টিস্যু", "facial tissue",
  ]),
  food("acc-kitchen-towel", "কিচেন তোয়ালে ও লুছনি", "kitchen-towel", "pcs", "accessories", [
    "kitchen towel", "cleaning cloth", "duster", "luchni", "লুছনি", "নেকড়া", "গামছা", "gamcha", "microfiber cloth",
  ]),
  food("acc-garbage-bag", "ময়লার ব্যাগ", "garbage-bag", "pack", "accessories", [
    "garbage bag", "trash bag", "bin bag", "moylar bag", "waste bag", "গার্বেজ ব্যাগ", "ডাস্টবিন ব্যাগ",
  ]),
  food("acc-handwash", "হ্যান্ডওয়াশ", "handwash", "pcs", "accessories", [
    "handwash", "hand wash", "liquid soap", "হ্যান্ড ওয়াশ", "lifebuoy handwash", "savlon handwash",
  ]),
  food("acc-soap", "সাবান", "soap", "pcs", "accessories", [
    "saban", "soap", "bar soap", "washing soap", "কাপড় কাচার সাবান", "bath soap",
  ]),
  food("acc-detergent", "ডিটারজেন্ট পাউডার", "detergent", "pack", "accessories", [
    "detergent", "washing powder", "surf excel", "সার্ফ এক্সেল", "wheel powder", "rin", "ওয়াশিং পাউডার",
  ]),
  food("acc-kitchen-cleaner", "কিচেন ও ফ্লোর ক্লিনার", "cleaner-spray", "pcs", "accessories", [
    "kitchen cleaner", "floor cleaner", "lizol", "লাইজল", "phenyl", "ফিনাইল", "dettol", "ডেটল", "savlon", "bleaching powder", "ব্লিচিং পাউডার",
  ]),
  food("acc-toilet-cleaner", "হারপিক ও টয়লেট ক্লিনার", "cleaner-spray", "pcs", "accessories", [
    "harpic", "হারপিক", "toilet cleaner", "bathroom cleaner",
  ]),
  food("acc-air-freshener", "এয়ার ফ্রেশনার", "cleaner-spray", "pcs", "accessories", [
    "air freshener", "room spray", "odonil", "ওডোনিল",
  ]),
  food("acc-mosquito-coil", "মশার কয়েল", "mosquito-coil", "pack", "accessories", [
    "mosquito coil", "moshar coil", "coil", "কয়েল",
  ]),
  food("acc-mosquito-spray", "অ্যারোসল (মশার স্প্রে)", "cleaner-spray", "pcs", "accessories", [
    "aerosol", "mosquito spray", "hit spray", "মশার স্প্রে", "aci aerosol",
  ]),
  food("acc-gas-cylinder", "গ্যাস সিলিন্ডার", "gas-cylinder", "pcs", "accessories", [
    "gas cylinder", "lpg gas", "cylinder", "গ্যাস", "সিলিন্ডার", "এলপিজি গ্যাস",
  ]),
  food("acc-matchbox", "দেশলাই (ম্যাচ বক্স)", "matchbox", "pack", "accessories", [
    "matchbox", "match", "matches", "deshlai", "ম্যাচ", "ম্যাচ বক্স", "দিয়াশলাই",
  ]),
  food("acc-gas-lighter", "গ্যাস লাইটার", "gas-lighter", "pcs", "accessories", [
    "gas lighter", "lighter", "kitchen lighter", "লাইটার", "চুলা ধরানোর লাইটার",
  ]),
  food("acc-aluminium-foil", "অ্যালুমিনিয়াম ফয়েল", "foil-roll", "pack", "accessories", [
    "aluminium foil", "aluminum foil", "foil paper", "ফয়েল পেপার", "ফয়েল",
  ]),
  food("acc-food-wrap", "ফুড র‍্যাপ ও ক্লিং ফিল্ম", "foil-roll", "pack", "accessories", [
    "food wrap", "cling wrap", "cling film", "plastic wrap", "ফুড র্যাপ",
  ]),
  food("acc-baking-paper", "বেকিং পেপার", "foil-roll", "pack", "accessories", [
    "baking paper", "parchment paper", "butter paper", "বাটার পেপার",
  ]),
  food("acc-ziplock-polybag", "পলিথিন ও জিপলক ব্যাগ", "ziplock-bag", "pack", "accessories", [
    "ziplock", "ziplock bag", "polybag", "polythene", "freezer bag", "পলিথিন", "পলি ব্যাগ",
  ]),
  food("acc-toothpick", "টুথপিক ও কাঠি", "toothpick", "pack", "accessories", [
    "toothpick", "skewer", "bamboo skewer", "শাসলিক কাঠি", "কাঠি",
  ]),
  food("acc-disposable", "ওয়ান টাইম প্লেট ও গ্লাস", "plate-cup", "pack", "accessories", [
    "disposable plate", "disposable cup", "one time plate", "one time glass", "paper cup", "ওয়ান টাইম",
  ]),
  food("acc-water-filter", "পানির ফিল্টার কার্টিজ", "water-filter", "pcs", "accessories", [
    "water filter", "filter kit", "pureit kit", "পিউরইট কিট", "filter cartridge", "ফিল্টার কিট", "ফিল্টার",
  ]),
  food("acc-frying-pan", "কড়াই ও ফ্রাই প্যান", "frying-pan", "pcs", "accessories", [
    "frying pan", "fry pan", "korai", "karai", "কড়াই", "ফ্রাই প্যান", "ননস্টিক প্যান", "tawa", "তাওয়া", "wok",
  ]),
  food("acc-cooking-pot", "হাঁড়ি ও পাতিল", "cooking-pot", "pcs", "accessories", [
    "cooking pot", "patil", "পাতিল", "hari", "হাঁড়ি", "saucepan", "সসপ্যান", "ডেকচি", "dekchi",
  ]),
  food("acc-pressure-cooker", "প্রেসার কুকার", "cooking-pot", "pcs", "accessories", [
    "pressure cooker", "cooker", "রাইস কুকার", "rice cooker",
  ]),
  food("acc-spatula", "খুন্তি ও হাতা", "spatula", "pcs", "accessories", [
    "spatula", "khunti", "খুন্তি", "ladle", "hata", "হাতা", "turner",
  ]),
  food("acc-spoon-whisk", "চামচ ও ডাল ঘুটনি", "spoon", "pcs", "accessories", [
    "spoon", "chamoch", "চামচ", "dal ghutni", "ডাল ঘুটনি", "whisk", "বিটার", "fork", "কাঁটা চামচ",
  ]),
  food("acc-knife-peeler", "ছুরি, বটি ও পিলার", "knife", "pcs", "accessories", [
    "knife", "churi", "ছুরি", "boti", "বটি", "peeler", "পিলার", "সবজি কাটার", "grater", "গ্রেটার", "kitchen scissors", "কাঁচি",
  ]),
  food("acc-strainer", "ছাঁকনি ও চালনি", "strainer", "pcs", "accessories", [
    "strainer", "chakni", "chaakni", "ছাঁকনি", "চা ছাঁকনি", "tea strainer", "sieve", "চালনি", "chalni",
  ]),
  food("acc-tongs", "চিমটা (টং)", "tongs", "pcs", "accessories", [
    "tongs", "chimta", "চিমটা", "রুটি চিমটা",
  ]),
  food("acc-cutting-board", "কাটিং বোর্ড ও বেলন পিঁড়ি", "cutting-board", "pcs", "accessories", [
    "cutting board", "chopping board", "চপিং বোর্ড", "rolling pin", "belon piri", "বেলন পিঁড়ি",
  ]),
  food("acc-food-container", "টিফিন বক্স ও কন্টেইনার", "food-container", "pcs", "accessories", [
    "food container", "tiffin box", "টিফিন বক্স", "কন্টেইনার", "storage box", "airtight box", "বয়াম", "boyam", "spice jar", "মসলার বয়াম", "পানির বোতল", "water bottle", "জগ", "jug", "ফ্লাস্ক", "flask",
  ]),
  food("acc-plate-bowl", "প্লেট, বাটি ও গ্লাস", "plate-cup", "pcs", "accessories", [
    "plate", "প্লেট", "থালা", "bowl", "bati", "বাটি", "glass", "গ্লাস", "mug", "মগ", "cup", "কাপ",
  ]),
  food("acc-hotpot-apron", "হটপট ও কিচেন গ্লাভস", "cooking-pot", "pcs", "accessories", [
    "hot pot", "hotpot", "হটপট", "casserole", "apron", "অ্যাপ্রোন", "oven mitts", "kitchen gloves", "কিচেন গ্লাভস",
  ]),
];

export function normalizeBazarFoodSearch(value) {
  return String(value || "")
    .normalize("NFKC")
    .replace(/[\u0981\u200B-\u200D\uFEFF]/g, "")
    .toLocaleLowerCase("en")
    .replace(/[’'`]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function editDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let row = 1; row <= a.length; row += 1) {
    const current = [row];
    for (let column = 1; column <= b.length; column += 1) {
      current[column] = Math.min(
        current[column - 1] + 1,
        previous[column] + 1,
        previous[column - 1] + (a[row - 1] === b[column - 1] ? 0 : 1),
      );
    }
    previous.splice(0, previous.length, ...current);
  }
  return previous[b.length];
}

export function getBazarFoodSearchScore(item, rawQuery) {
  const query = normalizeBazarFoodSearch(rawQuery);
  if (!query) return Number.POSITIVE_INFINITY;
  const name = normalizeBazarFoodSearch(item?.name);
  const aliases = (item?.aliases || []).map(normalizeBazarFoodSearch).filter(Boolean);
  const terms = [name, ...aliases];

  if (name === query) return 0;
  if (aliases.includes(query)) return 1;
  if (name.startsWith(query)) return 2;
  if (aliases.some((term) => term.startsWith(query))) return 3;
  if (terms.some((term) => term.split(" ").some((word) => word.startsWith(query)))) return 4;
  if (terms.some((term) => term.includes(query))) return 5;

  const queryTokens = query.split(" ");
  if (queryTokens.length > 1 && terms.some((term) => queryTokens.every((token) => term.includes(token)))) {
    return 6;
  }

  if (/^[a-z0-9 ]+$/i.test(query) && query.length >= 4) {
    const maxDistance = query.length >= 8 ? 2 : 1;
    const closest = Math.min(
      ...terms.flatMap((term) => [term, ...term.split(" ")]).map((term) => editDistance(term, query)),
    );
    if (closest <= maxDistance) return 7 + closest;
  }

  return Number.POSITIVE_INFINITY;
}

export function searchBazarFoodCatalog(query, limit = 18) {
  const normalized = normalizeBazarFoodSearch(query);
  if (!normalized) return [];
  return BAZAR_FOOD_CATALOG
    .map((item, catalogIndex) => ({
      item,
      catalogIndex,
      score: getBazarFoodSearchScore(item, normalized),
    }))
    .filter((result) => Number.isFinite(result.score))
    .sort((a, b) => a.score - b.score || a.catalogIndex - b.catalogIndex)
    .slice(0, limit)
    .map((result) => ({ ...result.item, searchScore: result.score }));
}

export function findBazarFoodCatalogItem(value) {
  const normalized = normalizeBazarFoodSearch(value);
  if (!normalized) return null;
  const withoutCategory = normalized
    .replace(/^(সবজি|মাছ|মাংস|মসলা|মশলা|কিচেন সরঞ্জাম)\s*[-–:]?\s*/, "")
    .trim();
  return BAZAR_FOOD_CATALOG.find((item) => {
    const terms = [item.name, ...(item.aliases || [])].map(normalizeBazarFoodSearch);
    return terms.some((term) => term === normalized || term === withoutCategory);
  }) || null;
}

const BAZAR_HISTORY_CATEGORY_TERMS = {
  chal: ["চাল", "chal", "chaal", "rice", "chawl"],
  dal: ["ডাল", "dal", "daal", "lentil", "lentils"],
  tel: ["তেল", "tel", "oil", "cooking oil"],
  sobji: ["সবজি", "sobji", "shobji", "vegetable", "vegetables", "veg", "veggie", "veggies", "tarkari", "torkari"],
  mangsho: ["মাংস", "mangsho", "mangso", "meat", "gosht", "gosto"],
  mach: ["মাছ", "mach", "maach", "fish"],
  dim: ["ডিম", "dim", "deem", "egg", "eggs"],
  mosla: ["মসলা", "মশলা", "mosla", "moshla", "masala", "spice", "spices"],
  peyaj: ["পেঁয়াজ", "পেঁয়াজ", "পেয়াজ", "পিয়াজ", "peyaj", "piyaj", "piaz", "peaj", "onion", "onions"],
  morich: ["মরিচ", "morich", "marich", "chili", "chilli", "chillies", "pepper"],
  rosun: ["রসুন", "rosun", "roshun", "rasun", "garlic"],
  ada: ["আদা", "ada", "ginger"],
  lobon: ["লবণ", "lobon", "labon", "salt"],
  chini: ["চিনি", "chini", "sugar"],
  ata: ["আটা", "ময়দা", "ata", "atta", "moyda", "maida", "flour"],
  dudh: ["দুধ", "dudh", "doodh", "milk", "dairy"],
  accessories: ["কিচেন সরঞ্জাম", "রান্নার সরঞ্জাম", "accessories", "kitchen", "utensils", "cleaning", "dishwash"],
};

const BAZAR_UNIT_NOISE = new Set([
  "kg", "kilogram", "gram", "gm", "g", "liter", "litre", "l", "ml",
  "pcs", "pc", "piece", "pieces", "pack", "packet", "tray", "dozen",
  "bundle", "ati", "bottle", "can", "box", "ta", "ti",
]);

function extractItemNamesFromRaw(rawItems) {
  let list = Array.isArray(rawItems) ? rawItems : null;
  if (!list && typeof rawItems === "string") {
    try {
      const parsed = JSON.parse(rawItems);
      if (Array.isArray(parsed)) list = parsed;
    } catch {
      return rawItems
        .split(/[,;\n]+/)
        .map((part) => part.trim())
        .filter(Boolean);
    }
  }
  if (!list) return [];
  return list
    .map((entry) => {
      if (typeof entry === "string") return entry.trim();
      if (!entry || typeof entry !== "object") return "";
      const val = entry.item ?? entry.name ?? entry.title;
      return String(typeof val === "string" ? val : (val?.name ?? val?.item ?? "")).trim();
    })
    .filter(Boolean);
}

const NORMALIZED_CATALOG_INDEX = BAZAR_FOOD_CATALOG.map((item) => {
  const terms = [item.name, ...(item.aliases || [])]
    .map(normalizeBazarFoodSearch)
    .filter(Boolean);
  return {
    id: item.id,
    parentId: item.parentId,
    terms,
    termWords: Array.from(new Set(terms.flatMap((t) => t.split(" ")))).filter(Boolean),
  };
});

const NORMALIZED_CATEGORY_ENTRIES = Object.entries(BAZAR_HISTORY_CATEGORY_TERMS).map(
  ([parentId, rawTerms]) => ({
    parentId,
    terms: rawTerms.map(normalizeBazarFoodSearch).filter(Boolean),
  }),
);

function hasWholePhrase(haystack, phrase) {
  if (!haystack || !phrase) return false;
  if (haystack === phrase) return true;
  if (!haystack.includes(phrase)) return false;
  const hayWords = haystack.split(" ");
  const phraseWords = phrase.split(" ");
  if (phraseWords.length === 1) return hayWords.includes(phraseWords[0]);
  for (let i = 0; i <= hayWords.length - phraseWords.length; i += 1) {
    let ok = true;
    for (let j = 0; j < phraseWords.length; j += 1) {
      if (hayWords[i + j] !== phraseWords[j]) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}

function resolveEntrySearchSignals(rawItems) {
  const catalogMatches = new Set();
  const groupMatches = new Set();
  const names = extractItemNamesFromRaw(rawItems);

  for (const rawName of names) {
    const stripped = String(rawName || "")
      .replace(/\([^)]*\)/g, " ")
      .replace(/৳\s*[\d.,]+/g, " ")
      .trim();
    const parts = stripped
      .split(/\s*[-–:]\s*/)
      .map(normalizeBazarFoodSearch)
      .filter(Boolean);
    const fullNorm = normalizeBazarFoodSearch(stripped);
    const filteredFull = fullNorm
      .split(" ")
      .filter((w) => w && !BAZAR_UNIT_NOISE.has(w) && !/^\d+(?:\.\d+)?$/.test(w))
      .join(" ");

    const candidates = Array.from(new Set([fullNorm, filteredFull, ...parts].filter(Boolean)));
    const words = Array.from(
      new Set(
        candidates
          .flatMap((c) => c.split(" "))
          .filter((w) => w && !BAZAR_UNIT_NOISE.has(w) && !/^\d+(?:\.\d+)?$/.test(w)),
      ),
    );

    for (const cat of NORMALIZED_CATALOG_INDEX) {
      const hit = candidates.some((cand) =>
        cat.terms.some((term) => hasWholePhrase(cand, term)),
      ) || words.some((word) => word.length >= 2 && cat.terms.includes(word));
      if (hit) {
        catalogMatches.add(cat.id);
        if (cat.parentId && cat.parentId !== "others") groupMatches.add(cat.parentId);
      }
    }

    for (const grp of NORMALIZED_CATEGORY_ENTRIES) {
      const hit = candidates.some((cand) =>
        grp.terms.some((term) => hasWholePhrase(cand, term)),
      ) || words.some((word) => word.length >= 2 && grp.terms.includes(word));
      if (hit) {
        groupMatches.add(grp.parentId);
      }
    }
  }

  return { catalogMatches, groupMatches };
}

/** Match monthly bazar history entries across English, Banglish, Bangla, and minor spelling typos. */
export function matchesBazarHistorySearch(rawItems, rawQuery, extraText = "") {
  const query = normalizeBazarFoodSearch(rawQuery);
  if (!query) return true;

  const summary = extractItemNamesFromRaw(rawItems).join(", ");
  const normalizedHaystack = normalizeBazarFoodSearch(`${summary} ${extraText}`);
  if (normalizedHaystack.includes(query)) return true;

  const queryTokens = query.split(" ").filter(Boolean);
  if (queryTokens.length > 1 && queryTokens.every((tok) => normalizedHaystack.includes(tok))) {
    return true;
  }

  if (query.length < 2) return false;

  const { catalogMatches, groupMatches } = resolveEntrySearchSignals(rawItems);
  if (!catalogMatches.size && !groupMatches.size) return false;

  const queryCatalogHits = searchBazarFoodCatalog(query, 30);
  if (queryCatalogHits.some((hit) => catalogMatches.has(hit.id))) {
    return true;
  }

  for (const grp of NORMALIZED_CATEGORY_ENTRIES) {
    if (!groupMatches.has(grp.parentId)) continue;
    const grpHit = grp.terms.some(
      (term) =>
        term === query ||
        term.startsWith(query) ||
        term.split(" ").some((word) => word.startsWith(query)) ||
        (/^[a-z0-9 ]+$/i.test(query) &&
          query.length >= 4 &&
          Math.min(
            ...grp.terms
              .filter((t) => /^[a-z0-9 ]+$/i.test(t))
              .flatMap((t) => [t, ...t.split(" ")])
              .map((t) => editDistance(t, query)),
          ) <= (query.length >= 8 ? 2 : 1)),
    );
    if (grpHit) return true;
  }

  if (queryTokens.length > 1) {
    const meaningfulTokens = queryTokens.filter((tok) => tok.length >= 2 && !BAZAR_UNIT_NOISE.has(tok));
    if (meaningfulTokens.length > 0) {
      return meaningfulTokens.every((tok) => matchesBazarHistorySearch(rawItems, tok, extraText));
    }
  }

  return false;
}
