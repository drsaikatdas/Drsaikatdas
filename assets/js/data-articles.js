/* ============================================================
   Articles Library — data
   source.type: 'published' (সংবাদপত্রে প্রকাশিত, বাইরের লিংকসহ)
                'website'   (এই ওয়েবসাইটের জন্য লেখা সচেতনতামূলক নিবন্ধ)
   body block: string = অনুচ্ছেদ | {h} = শিরোনাম | {ul:[..]} = তালিকা | {key} = মূল বার্তা বাক্স
   ============================================================ */
const ARTICLES_DATA = [
  {
    slug: 'unripe-lychee-danger', emoji: '🍒', grad: 1, cat: 'safety', mins: 4,
    date: { bn: '৩১ মে ২০১৯', en: '31 May 2019' },
    source: { type: 'published', label: 'Haor24', url: 'https://www.haor24.net/archives/18124' },
    bn: {
      title: 'অপরিপক্ক লিচু খেলে হতে পারে খিচুনি, সাবধান…',
      excerpt: 'অপরিপক্ক লিচুতে থাকা হাইপোগ্লাইসিন এ ও মিথাইলিন সাইক্লোপ্রোপাইল গ্লাইসিন শিশুদের জন্য ক্ষতিকর হতে পারে — খিচুনি এমনকি মৃত্যু পর্যন্ত ঝুঁকি।',
      body: [
        'লিচুর মৌসুমে শিশুদের অসুস্থ হয়ে হাসপাতালে ভর্তি হওয়ার খবর প্রায়ই শোনা যায়। এর পেছনে একটি কম জানা কারণ হলো অপরিপক্ক অর্থাৎ কাঁচা লিচুতে থাকা বিষাক্ত উপাদান — হাইপোগ্লাইসিন এ (Hypoglycin A) ও মিথাইলিন সাইক্লোপ্রোপাইল গ্লাইসিন (MCPG)।',
        { h: 'কেন শিশুরা বেশি ঝুঁকিতে?' },
        'শিশুদের শরীরে গ্লাইকোজেন মজুত কম থাকে। খালি পেটে কাঁচা লিচু খেলে এসব উপাদান শরীরের গ্লুকোজ তৈরি প্রক্রিয়া ব্যাহত করে, রক্তে সুগার হঠাৎ কমে যায় — চিকিৎসা ভাষায় যাকে বলে হাইপোগ্লাইসেমিয়া। এর লক্ষণ হতে পারে ঘাম, দুর্বলতা, অস্থিরতা, খিঁচুনি এবং ক্ষেত্রবিশেষে অচেতন ভাব।',
        { h: 'বাবা-মায়ের করণীয়' },
        { ul: [
          'শিশুকে কাঁচা বা অপরিপক্ক লিচু খেতে দেবেন না — বাগানে পড়ে থাকা লিচুও সাবধানে সরিয়ে রাখুন।',
          'খালি পেটে লিচু না খাইয়ে, খাবার খাওয়ার পর পরিমিত পরিমাণে দিন।',
          'লিচু ভালোভাবে ধুয়ে, খোসা ছাড়িয়ে দিন; ছোট শিশুদের গিলে ফেলার ঝুঁকি থাকায় সাবধান থাকুন।',
          'খিঁচুনি, অতিরিক্ত ঘাম, অস্থিরতা বা ঢুলে পড়া দেখলে দেরি না করে হাসপাতালে নিন।'
        ]},
        { key: 'মূল বার্তা: লিচু মজার ফল, কিন্তু অপরিপক্ক লিচু ও খালি পেটে অতিরিক্ত লিচু শিশুর জন্য বিপজ্জনক হতে পারে। সচেতনতাই প্রতিরোধ।' },
        'মৌসুমি ফল খাওয়ানোর আগে শিশুর বয়স, পরিমাণ ও অবস্থা বিবেচনা করা প্রতিটি অভিভাবকের দায়িত্ব। সন্দেহ হলে চিকিৎসকের পরামর্শ নিন।'
      ]
    },
    en: {
      title: 'Unripe lychee can cause seizures in children — beware…',
      excerpt: 'Hypoglycin A and methylenecyclopropylglycine (MCPG) in unripe lychee can harm children — even causing seizures or death. Awareness is prevention.',
      body: [
            "During lychee season, hospitals often receive children who become ill. One less widely known cause is toxic substances in unripe, or raw, lychee: hypoglycin A and methylenecyclopropylglycine (MCPG).",
            {
                  "h": "Why are children at greater risk?"
            },
            "Children have smaller glycogen stores. Eating raw lychee on an empty stomach can disrupt the body’s glucose-production process, causing blood sugar to fall suddenly—a condition called hypoglycaemia. Symptoms can include sweating, weakness, restlessness, seizures and, in some cases, loss of consciousness.",
            {
                  "h": "What parents can do"
            },
            {
                  "ul": [
                        "Do not give children raw or unripe lychee. Remove fallen fruit from the garden carefully as well.",
                        "Do not feed lychee on an empty stomach; offer a moderate amount after food.",
                        "Wash and peel the lychee before serving. Take care with young children, who may choke.",
                        "If you see seizures, excessive sweating, restlessness or unusual drowsiness, take the child to hospital without delay."
                  ]
            },
            {
                  "key": "Key message: Lychee is a tasty fruit, but unripe lychee or too much lychee on an empty stomach can be dangerous for a child. Awareness is prevention."
            },
            "Before serving seasonal fruit, consider the child’s age, the amount and their condition. If you are unsure, ask a doctor for advice."
      ]
    }
  },
  {
    slug: 'conjunctivitis-guide', emoji: '👁', grad: 2, cat: 'eye-skin', mins: 4,
    date: { bn: '২৮ সেপ্টেম্বর ২০২২', en: '28 September 2022' },
    source: { type: 'published', label: 'Haor24', url: 'https://www.haor24.net/archives/44636' },
    bn: {
      title: 'চোখ ওঠা রোগ নিয়ে কিছু কথা',
      excerpt: 'চোখ ওঠা (কনজাংটিভাইটিস) খুবই ছোঁয়াচে। আলাদা তোয়ালে ব্যবহার, ঘন ঘন হাত ধোয়া ও চোখে হাত না দেওয়ার মতো প্রতিরোধমূলক পরামর্শ।',
      body: [
        'চোখ ওঠা অর্থাৎ কনজাংটিভাইটিস হলো চোখের সাদা অংশ ও পাতার ভেতরের পর্দার প্রদাহ। ভাইরাস, ব্যাকটেরিয়া বা অ্যালার্জি — তিন কারণেই হতে পারে। চোখ লাল হওয়া, চুলকানি, পানি পড়া ও সকালে পাতা লেগে যাওয়া এর সাধারণ লক্ষণ।',
        { h: 'কেন সহজে ছড়ায়?' },
        'এটি অত্যন্ত ছোঁয়াচে। আক্রান্তের চোখ ঘষার পর হাত দিয়ে দরজার হাতল, বই, খেলনা ধরলেই জীবাণু অন্যের চোখে যেতে পারে। স্কুলগামী শিশুদের মধ্যে এ কারণে দ্রুত ছড়ায়।',
        { h: 'প্রতিরোধ ও যত্ন' },
        { ul: [
          'পরিবারের প্রত্যেকে আলাদা তোয়ালে ও রুমাল ব্যবহার করুন।',
          'ঘন ঘন সাবান দিয়ে হাত ধোন; শিশুকে চোখ ঘষা থেকে বিরত রাখুন।',
          'বালিশের কভার ও তোয়ালে গরম পানিতে ধুয়ে রোদে শুকান।',
          'চিকিৎসকের পরামর্শ ছাড়া চোখের ড্রপ বা ওষুধ ব্যবহার করবেন না।',
          'চোখে ব্যথা, দৃষ্টি কমে যাওয়া বা আলোতে কষ্ট হলে দ্রুত চিকিৎসক দেখান।'
        ]},
        { key: 'মূল বার্তা: চোখ ওঠা প্রতিরোধে হাত ধোয়া ও আলাদা তোয়ালে ব্যবহারই সবচেয়ে কার্যকর দুই অভ্যাস।' },
        'সাধারণত ভাইরাসজনিত চোখ ওঠা কয়েক দিনে নিজে থেকে সেরে যায়, তবে লক্ষণ জটিল হলে বা দীর্ঘদিন থাকলে চিকিৎসকের পরামর্শ অবশ্যই নিন।'
      ]
    },
    en: {
      title: 'Some words about conjunctivitis (eye infection)',
      excerpt: 'Conjunctivitis is highly contagious. Separate towels, frequent hand washing and not rubbing the eyes are key preventive habits.',
      body: [
            "Conjunctivitis, commonly called “eye coming up” in Bengali, is inflammation of the white of the eye and the inner eyelid membrane. Viruses, bacteria or allergies can cause it. Redness, itching, watering and stuck eyelids in the morning are common symptoms.",
            {
                  "h": "Why does it spread easily?"
            },
            "It is highly contagious. After rubbing an infected eye, touching a door handle, book or toy with the same hand can carry the germs to another person’s eye. This is why it spreads quickly among schoolchildren.",
            {
                  "h": "Prevention and care"
            },
            {
                  "ul": [
                        "Everyone in the family should use a separate towel and handkerchief.",
                        "Wash hands frequently with soap and stop children from rubbing their eyes.",
                        "Wash pillowcases and towels in hot water and dry them in the sun.",
                        "Do not use eye drops or medicine without a doctor’s advice.",
                        "Seek prompt medical care for eye pain, reduced vision or sensitivity to light."
                  ]
            },
            {
                  "key": "Key message: Washing hands and using separate towels are the two most effective habits for preventing conjunctivitis."
            },
            "Viral conjunctivitis often clears on its own within a few days. If symptoms become complicated or persist, be sure to consult a doctor."
      ]
    }
  },
  {
    slug: 'child-fever-care', emoji: '🌡', grad: 3, cat: 'fever', mins: 5,
    date: { bn: 'ওয়েবসাইট নিবন্ধ', en: 'Website article' },
    source: { type: 'website' },
    bn: {
      title: 'শিশুর জ্বর: বাড়িতে যত্ন ও কখন হাসপাতালে যাবেন',
      excerpt: 'জ্বর নিজে রোগ নয়, শরীরের প্রতিরোধ ব্যবস্থার লক্ষণ। বাড়িতে সঠিক যত্ন আর বিপদ-লক্ষণ চেনা জানা থাকলে শিশুর কষ্ট অনেক কমানো যায়।',
      body: [
        'অভিভাবকদের কাছে শিশুর জ্বর সবচেয়ে উদ্বেগের বিষয়গুলোর একটি। মনে রাখা দরকার, জ্বর নিজে অসুখ নয় — এটি শরীরের ভেতরের সংক্রমণের বিরুদ্ধে প্রতিরোধের লক্ষণ। তাই জ্বর কমানোই একমাত্র লক্ষ্য নয়; লক্ষণ পর্যবেক্ষণ করাও জরুরি।',
        { h: 'বাড়িতে যেভাবে যত্ন নেবেন' },
        { ul: [
          'থার্মোমিটার দিয়ে তাপমাত্রা মাপুন — ৩৮°সে বা বেশি হলে তা জ্বর।',
          'বয়স অনুযায়ী চিকিৎসকের পরামর্শে জ্বরের ওষুধ দিন; নিজে অ্যান্টিবায়োটিক শুরু করবেন না।',
          'পর্যাপ্ত তরল — বুকের দুধ, পানি, ORS — ঘন ঘন অল্প অল্প করে খাওয়ান।',
          'হালকা কাপড় পরান; গা মোছার জন্য কুসুম গরম পানি ব্যবহার করুন, বরফঠান্ডা পানি নয়।',
          'বিশ্রাম নিশ্চিত করুন — জ্বরের সময় খেলাধুলা কমিয়ে দিন।'
        ]},
        { h: 'এই লক্ষণগুলো দেখলেই হাসপাতালে যান' },
        { ul: [
          'শিশু ঢুলে পড়ছে, সাড়া কম দিচ্ছে বা অচেতন ভাব',
          'খিঁচুনি হওয়া',
          'শ্বাস নিতে কষ্ট, বুক ধুকধুক করা',
          'মুখ শুকিয়ে যাওয়া, প্রস্রাব একেবারে কমে যাওয়া (পানিশূন্যতা)',
          'জ্বর ৩ দিনের বেশি থাকা বা বারবার ফিরে আসা',
          '৩ মাসের কম বয়সী শিশুর যেকোনো জ্বর'
        ]},
        { key: 'মূল বার্তা: জ্বর মাপুন, তরল দিন, লক্ষণ দেখুন — আর বিপদ-লক্ষণ দেখলেই দেরি না করে হাসপাতালে যান।' }
      ]
    },
    en: {
      title: 'Childhood fever: home care and when to go to hospital',
      excerpt: 'Fever is a sign of the body’s defence, not a disease itself. Good home care and recognising danger signs reduces a child’s suffering.',
      body: [
            "A child’s fever is one of the most worrying things for parents. Remember that fever is not a disease itself—it is a sign of the body’s defences responding to infection. The goal is not only to reduce fever; observing other symptoms is also important.",
            {
                  "h": "How to care for your child at home"
            },
            {
                  "ul": [
                        "Measure the temperature with a thermometer—38°C or higher is a fever.",
                        "Give fever medicine only as advised by a doctor for the child’s age; do not start antibiotics yourself.",
                        "Offer plenty of fluids—breast milk, water or ORS—frequently in small amounts.",
                        "Dress the child in light clothing. Use lukewarm water for sponging, not ice-cold water.",
                        "Ensure rest and reduce play during the fever."
                  ]
            },
            {
                  "h": "Go to hospital if you see these signs"
            },
            {
                  "ul": [
                        "The child is drowsy, responds poorly or seems unconscious",
                        "A seizure occurs",
                        "Difficulty breathing or chest indrawing",
                        "A dry mouth or greatly reduced urination (dehydration)",
                        "Fever lasting more than three days or repeatedly returning",
                        "Any fever in a baby younger than three months"
                  ]
            },
            {
                  "key": "Key message: Measure the fever, give fluids and watch the symptoms—and go to hospital without delay if danger signs appear."
            }
      ]
    }
  },
  {
    slug: 'diarrhoea-ors-guide', emoji: '💧', grad: 5, cat: 'stomach', mins: 5,
    date: { bn: 'ওয়েবসাইট নিবন্ধ', en: 'Website article' },
    source: { type: 'website' },
    bn: {
      title: 'ডায়রিয়া ও ORS: প্রাণ বাঁচানো সহজ একটি উপায়',
      excerpt: 'ডায়রিয়ায় মৃত্যুর প্রধান কারণ পানিশূন্যতা — রোগটি নয়। সঠিকভাবে স্যালাইন (ORS) খাওয়ালে অধিকাংশ ক্ষেত্রেই হাসপাতালের দরকার পড়ে না।',
      body: [
        'বিশ্বজুড়ে প্রাণঘাতী ডায়রিয়ার প্রধান কারণ জীবাণু নয়, পানিশূন্যতা। বারবার পায়খানা ও বমির মাধ্যমে শরীরের পানি ও লবণ বেরিয়ে যায়। শিশুর ক্ষেত্রে এটি দ্রুত বিপজ্জনক হয়ে উঠতে পারে। সুসংবাদ হলো — ORS (ওরাল রিহাইড্রেশন সল্ট) সঠিকভাবে খাওয়ালে এই ঝুঁকি অনেকাংশে এড়ানো যায়।',
        { h: 'ORS কীভাবে খাওয়াবেন' },
        { ul: [
          'এক প্যাকেট ORS নির্ধারিত পরিমাণ বিশুদ্ধ পানিতে গুলে নিন — বেশি বা কম পানিতে গুলবেন না।',
          'প্রতিবার পায়খানার পর অল্প অল্প করে ঘন ঘন খাওয়ান।',
          'বমি হলেও হাল ছাড়বেন না — ৫–১০ মিনিট অপেক্ষা করে আবার দিন।',
          'গুলিয়ে রাখা ORS ২৪ ঘণ্টার মধ্যে ব্যবহার করুন; বাকিটা ফেলে দিন।'
        ]},
        { h: 'পানিশূন্যতার লক্ষণ — এগুলো দেখলেই হাসপাতাল' },
        { ul: [
          'মুখ ও জিহ্বা শুকিয়ে যাওয়া, তৃষ্ণা বেশি হওয়া',
          'প্রস্রাব অনেক কমে যাওয়া বা একেবারে না হওয়া',
          'চোখ বসে যাওয়া',
          'শিশু নিস্তেজ, ঢুলে পড়া বা সাড়া কম দেওয়া'
        ]},
        { key: 'মূল বার্তা: ডায়রিয়া শুরু হলেই ORS শুরু করুন — চিকিৎসকের জন্য অপেক্ষা করার আগেই এই সহজ কাজটি করুন।' },
        'বুকের দুধ চালিয়ে যাওয়া জরুরি। জিঙ্ক সাপ্লিমেন্ট চিকিৎসকের পরামর্শে দেওয়া হতে পারে। পায়খানায় রক্ত, উচ্চ জ্বর বা লক্ষণ না কমলে অবশ্যই চিকিৎসককে দেখান।'
      ]
    },
    en: {
      title: 'Diarrhoea and ORS: a simple life-saving measure',
      excerpt: 'Dehydration — not the germ — is the main killer in diarrhoea. Correct ORS use prevents most hospitalisations.',
      body: [
            "Worldwide, dehydration—not the germ itself—is the main cause of death from diarrhoea. Water and salts leave the body through repeated stools and vomiting, and this can quickly become dangerous for a child. The good news is that correct use of ORS (oral rehydration salts) can prevent much of this risk.",
            {
                  "h": "How to give ORS"
            },
            {
                  "ul": [
                        "Mix one packet of ORS with the specified amount of safe water—do not use more or less water.",
                        "After every stool, give small amounts frequently.",
                        "Do not give up if the child vomits—wait five to ten minutes and try again.",
                        "Use mixed ORS within 24 hours and discard the remainder."
                  ]
            },
            {
                  "h": "Signs of dehydration—go to hospital if you see these"
            },
            {
                  "ul": [
                        "A dry mouth and tongue and increased thirst",
                        "Much reduced urination or no urination",
                        "Sunken eyes",
                        "A limp, drowsy child who responds poorly"
                  ]
            },
            {
                  "key": "Key message: Start ORS as soon as diarrhoea begins—do this simple step before waiting for medical advice."
            },
            "Continue breastfeeding. A doctor may advise zinc supplementation. Be sure to see a doctor if there is blood in the stool, a high fever or no improvement in symptoms."
      ]
    }
  },
  {
    slug: 'newborn-first-month', emoji: '👶', grad: 4, cat: 'newborn', mins: 5,
    date: { bn: 'ওয়েবসাইট নিবন্ধ', en: 'Website article' },
    source: { type: 'website' },
    bn: {
      title: 'নবজাতকের প্রথম মাস: অভিভাবকদের জন্য গাইড',
      excerpt: 'জন্মের প্রথম মাস সবচেয়ে সংবেদনশীল সময়। এই কয়েকটি বিষয় জানা থাকলে নবজাতকের নিরাপত্তা ও সুস্থ বিকাশ অনেক সহজ হয়।',
      body: [
        'নবজাতকের রোগ প্রতিরোধ ব্যবস্থা এখনো অপরিপক্ব, তাই প্রথম মাসে সামান্য অসুস্থতাও গুরুত্বের সঙ্গে দেখা উচিত। পরিষ্কার-পরিচ্ছন্নতা, উষ্ণতা আর বুকের দুধ — এই তিনটিই এই সময়ের ভিত্তি।',
        { h: 'প্রথম মাসের মূল যত্ন' },
        { ul: [
          'জন্মের পর যত দ্রুত সম্ভব বুকের দুধ শুরু করুন; প্রথম ৬ মাস শুধু বুকের দুধই যথেষ্ট।',
          'শিশুকে কোলে নেওয়ার আগে সাবান দিয়ে হাত ধুয়ে নিন; অসুস্থ কেউ থাকলে দূরে রাখুন।',
          'নাভি শুকনো ও পরিষ্কার রাখুন; নাভিতে কিছু লাগাবেন না (চিকিৎসকের নির্দেশনা ছাড়া)।',
          'শিশুকে চিত করে নিজ বিছানায় ঘুম পাড়ান; বিছানায় নরম বালিশ/খেলনা রাখবেন না।',
          'জন্মের পরপরই নির্ধারিত টিকাগুলো (BCG, OPV-0, Hepatitis-B) নিশ্চিত করুন।'
        ]},
        { h: 'এই লক্ষণে দেরি নয়' },
        { ul: [
          'শরীরের তাপমাত্রা বেশি বা ঠান্ডা হয়ে যাওয়া',
          'খেতে না চাওয়া, দুর্বল চোষণ',
          'অতিরিক্ত ঘুমানো, সাড়া না দেওয়া',
          'শ্বাস নিতে কষ্ট বা শ্বাস বন্ধ হয়ে আসার মতো শব্দ',
          'খিঁচুনি'
        ]},
        { key: 'মূল বার্তা: নবজাতকের ক্ষেত্রে “দেখি কী হয়” বলে অপেক্ষা করবেন না — সন্দেহ হলেই চিকিৎসকের সঙ্গে কথা বলুন।' }
      ]
    },
    en: {
      title: 'A newborn’s first month: a guide for parents',
      excerpt: 'The first month is the most delicate period. Cleanliness, warmth and breastfeeding form the foundation of newborn safety.',
      body: [
            "A newborn’s immune system is still immature, so even a slight illness during the first month should be taken seriously. Cleanliness, warmth and breastfeeding form the foundation of care during this time.",
            {
                  "h": "Essential care during the first month"
            },
            {
                  "ul": [
                        "Start breastfeeding as soon as possible after birth; breast milk alone is sufficient for the first six months.",
                        "Wash your hands with soap before holding the baby, and keep anyone who is ill away.",
                        "Keep the umbilical cord clean and dry; do not apply anything to it unless a doctor instructs you.",
                        "Place the baby on their back in their own bed, with no soft pillows or toys.",
                        "Make sure the scheduled vaccines at birth (BCG, OPV-0 and Hepatitis-B) are given."
                  ]
            },
            {
                  "h": "Do not delay if you see these signs"
            },
            {
                  "ul": [
                        "An unusually hot or cold body",
                        "Refusal to feed or weak sucking",
                        "Excessive sleep or failure to respond",
                        "Difficulty breathing or sounds like breathing stopping",
                        "A seizure"
                  ]
            },
            {
                  "key": "Key message: For a newborn, do not simply “wait and see”—speak with a doctor as soon as you have concerns."
            }
      ]
    }
  },
  {
    slug: 'complementary-feeding', emoji: '🥗', grad: 6, cat: 'nutrition', mins: 5,
    date: { bn: 'ওয়েবসাইট নিবন্ধ', en: 'Website article' },
    source: { type: 'website' },
    bn: {
      title: '৬ মাসের পর বাড়তি খাবার: কীভাবে শুরু করবেন',
      excerpt: 'ছয় মাস পর্যন্ত শুধু বুকের দুধ। তারপর ধীরে ধীরে বাড়তি খাবার — সঠিক নিয়মে শুরু করলে শিশুর পুষ্টি ও হজম দুটোই ভালো থাকে।',
      body: [
        'ছয় মাস বয়স থেকে শিশুর বাড়তি পুষ্টির প্রয়োজন বাড়ে, যা শুধু বুকের দুধে পূরণ হয় না। এ সময় থেকেই ধীরে ধীরে বাড়তি খাবার শুরু করার সঠিক সময়। তাড়াহুড়া না করে ধাপে ধাপে এগোন।',
        { h: 'শুরু করার নিয়ম' },
        { ul: [
          'নরম, সহজপাচ্য খাবার দিয়ে শুরু করুন — চটকানো ভাত, ডালের পানি, সেদ্ধ আলু/মিষ্টি কুমড়া, কলা।',
          'একবারে একটি নতুন খাবার দিন; ২–৩ দিন পর আরেকটি — এতে অ্যালার্জি/সমস্যা হলে কারণ ধরা যায়।',
          'ডিম (ভালোভাবে সেদ্ধ), মাছ, মুরগি, ডাল ও লাল শাক ধীরে ধীরে যোগ করুন।',
          'লবণ ও চিনি যতটা সম্ভব কম রাখুন; মধু ১ বছরের আগে নয়।',
          'খাবার যেন গলা আটকে না যায় — ছোট টুকরো ও নরম ওটুকু নিশ্চিত করুন।'
        ]},
        { h: 'যেসব খাবার এড়িয়ে চলবেন' },
        { ul: [
          'গোটা বাদাম, আঙুরের গোটা টুকরো (গলা আটকানোর ঝুঁকি)',
          'প্যাকেটজাত স্ন্যাকস, চিপস, সফট ড্রিংক ও অতিরিক্ত মিষ্টি',
          'কাঁচা বা অর্ধসেদ্ধ ডিম/মাংস'
        ]},
        { key: 'মূল বার্তা: বাড়তি খাবার ধীরে, একে একে, নরম করে — শিশুর আগ্রহ ও হজম দেখে পরিমাণ বাড়ান।' }
      ]
    },
    en: {
      title: 'Starting complementary foods after 6 months',
      excerpt: 'Breast milk alone until six months, then gradual, one-at-a-time introduction of soft foods builds nutrition safely.',
      body: [
            "From six months of age, a child’s nutritional needs increase and breast milk alone no longer meets them. This is the right time to begin complementary foods gradually. Move forward step by step without rushing.",
            {
                  "h": "How to begin"
            },
            {
                  "ul": [
                        "Start with soft, easily digestible foods—mashed rice, lentil water, boiled potato or pumpkin, and banana.",
                        "Offer one new food at a time, then another after two or three days, so any allergy or problem can be identified.",
                        "Gradually add well-cooked egg, fish, chicken, lentils and green leafy vegetables.",
                        "Keep salt and sugar to a minimum; do not give honey before one year of age.",
                        "Make sure food cannot cause choking—use small pieces and ensure it is soft enough."
                  ]
            },
            {
                  "h": "Foods to avoid"
            },
            {
                  "ul": [
                        "Whole nuts and whole pieces of grapes, which can cause choking",
                        "Packaged snacks, chips, soft drinks and excess sugar",
                        "Raw or undercooked egg and meat"
                  ]
            },
            {
                  "key": "Key message: Introduce complementary foods gradually, one at a time and in a soft form. Increase the amount according to the child’s interest and digestion."
            }
      ]
    }
  },
  {
    slug: 'vaccination-myths', emoji: '💉', grad: 8, cat: 'vaccine', mins: 6,
    date: { bn: 'ওয়েবসাইট নিবন্ধ', en: 'Website article' },
    source: { type: 'website' },
    bn: {
      title: 'টিকা নিয়ে প্রচলিত ভুল ধারণা ও সত্য',
      excerpt: '“টিকা দিলে জ্বর হবে”, “শিশু ভালো আছে বলে টিকার দরকার নেই” — এসব ভুল ধারণা প্রতিরোধযোগ্য রোগের ঝুঁকি বাড়ায়। সত্যগুলো জেনে নিন।',
      body: [
        'টিকাদান কর্মসূচি বিশ্বের সবচেয়ে সফল জনস্বাস্থ্য উদ্যোগগুলোর একটি। তবুও নানা ভুল ধারণা অভিভাবকদের দ্বিধায় ফেলে। আসুন, প্রচলিত কয়েকটি ধারণা যাচাই করি।',
        { h: 'ধারণা ১: “শিশু সুস্থ আছে, টিকার দরকার নেই”' },
        'ভুল। টিকা রোগের পর নয়, রোগের আগেই প্রতিরোধ তৈরি করে। রোগ দেখা দেওয়ার পর টিকা দিলে কাজ হয় না — তাই সময়মতো টিকা দেওয়া জরুরি।',
        { h: 'ধারণা ২: “টিকা দিলে জ্বর হবে, তাই ক্ষতি”' },
        'টিকার পর এক–দুই দিন হালকা জ্বর বা ফোলা প্রতিরোধ ব্যবস্থা সক্রিয় হওয়ার স্বাভাবিক লক্ষণ, সাধারণত নিজে থেকে সেরে যায়। বিপরীতে, প্রকৃত রোগ (হাম, পোলিও, ধনুষ্টংকার) জীবননাশী জটিলতা তৈরি করতে পারে।',
        { h: 'ধারণা ৩: “একদিন টিকা মিস হলে সব আবার শুরু করতে হবে”' },
        'সাধারণত তা নয়। মিস হলে যত দ্রুত সম্ভব কেন্দ্রে গিয়ে বাকি টিকাগুলো সম্পন্ন করুন — কার্ড সঙ্গে রাখুন।',
        { h: 'ধারণা ৪: “হালকা সর্দি থাকলে টিকা দেওয়া যায় না”' },
        'হালকা সর্দি থাকলে সাধারণত টিকা দেওয়া যায়। তবে জ্বরসহ বেশি অসুস্থ থাকলে সেদিন পেছাতে হতে পারে — কেন্দ্রের কর্মী ও চিকিৎসক সিদ্ধান্ত নেবেন।',
        { key: 'মূল বার্তা: টিকা একটি প্রতিরোধ — সময়মতো, কার্ড অনুযায়ী সব ডোজ সম্পন্ন করাই শিশুর সুরক্ষা।' }
      ]
    },
    en: {
      title: 'Common vaccine myths — and the facts',
      excerpt: '“My child is healthy so vaccines aren’t needed” and similar myths raise the risk of preventable diseases.',
      body: [
            "Immunisation is one of the most successful public-health initiatives in the world. Yet many misconceptions make parents hesitant. Let us examine a few common myths.",
            {
                  "h": "Myth 1: “My child is healthy, so vaccines are not needed”"
            },
            "This is wrong. Vaccines build protection before disease occurs; they do not work after a disease has appeared. Timely vaccination is therefore essential.",
            {
                  "h": "Myth 2: “Vaccines cause fever, so they are harmful”"
            },
            "A mild fever or swelling for one or two days after vaccination can be a normal sign that the immune system is responding and usually resolves on its own. In contrast, the actual diseases—measles, polio and tetanus—can cause life-threatening complications.",
            {
                  "h": "Myth 3: “If one dose is missed, the entire schedule must start again”"
            },
            "Usually this is not necessary. Go to a centre as soon as possible to complete the remaining doses, and keep the immunisation card with you.",
            {
                  "h": "Myth 4: “A vaccine cannot be given during a mild cold”"
            },
            "A mild cold usually does not prevent vaccination. If the child is more ill or has a fever, the dose may need to be postponed; centre staff and a doctor will decide.",
            {
                  "key": "Key message: Vaccination is protection. Complete every dose on time according to the immunisation card to protect your child."
            }
      ]
    }
  },
  {
    slug: 'cough-cold-pneumonia', emoji: '😮‍💨', grad: 7, cat: 'fever', mins: 5,
    date: { bn: 'ওয়েবসাইট নিবন্ধ', en: 'Website article' },
    source: { type: 'website' },
    bn: {
      title: 'সাধারণ সর্দি-কাশি নাকি নিউমোনিয়া? পার্থক্য চিনুন',
      excerpt: 'সব কাশিই নিউমোনিয়া নয়, কিন্তু কিছু লক্ষণ থাকলে দ্রুত চিকিৎসা জরুরি। কোন লক্ষণগুলোতে সতর্ক হবেন, জেনে নিন।',
      body: [
        'শিশুদের সর্দি-কাশি খুবই সাধারণ। বেশিরভাগ ক্ষেত্রে ভাইরাসজনিত সাধারণ সর্দি কয়েক দিনে নিজে থেকে সেরে যায়। কিন্তু নিউমোনিয়া (ফুসফুসের সংক্রমণ) শিশুদের জন্য দ্রুত বিপজ্জনক হয়ে উঠতে পারে — তাই পার্থক্য চেনা জরুরি।',
        { h: 'সাধারণত নিরাপদ মনে হওয়া লক্ষণ' },
        { ul: [
          'হালকা নাক বন্ধ/সর্দি, মাঝে মাঝে কাশি',
          'সক্রিয় খেলা ও স্বাভাবিক খাবার খাওয়া',
          'দ্রুত শ্বাস নয়, শ্বাস নিতে কষ্ট নয়'
        ]},
        { h: 'এই লক্ষণগুলো থাকলে দ্রুত দেখান / হাসপাতালে যান' },
        { ul: [
          'দ্রুত শ্বাস নেওয়া বা শ্বাস নিতে কষ্ট (বুক ধুকধুক করা)',
          'শিশু খেতে/পান করতে পারছে না',
          'ঠোঁট বা মুখ নীলচে হয়ে যাওয়া',
          'উচ্চ জ্বরসহ কাশি, বা জ্বর না কমা',
          'শিশু নিস্তেজ, ঢুলে পড়া'
        ]},
        { key: 'মূল বার্তা: শ্বাসকষ্ট মানেই অবহেলা নয় — শ্বাসের কষ্ট দেখলেই সঙ্গে সঙ্গে হাসপাতালে যান।' },
        'সন্দেহ হলে বাড়িতে পর্যবেক্ষণে না রেখে চিকিৎসককে বুকে পরীক্ষা করান। ধোঁয়া ও ধুলা থেকে শিশুকে দূরে রাখা এবং টিকাদান সম্পন্ন রাখা নিউমোনিয়ার ঝুঁকি কমায়।'
      ]
    },
    en: {
      title: 'Common cold-cough or pneumonia? Know the difference',
      excerpt: 'Most coughs are ordinary colds, but certain signs mean urgent care. Learn which warning signs matter.',
      body: [
            "Colds and coughs are very common in children. Most viral colds clear on their own within a few days. But pneumonia—an infection of the lungs—can quickly become dangerous for a child, so recognising the difference is important.",
            {
                  "h": "Signs that may suggest an ordinary cold"
            },
            {
                  "ul": [
                        "Mild nasal congestion or a runny nose and occasional cough",
                        "The child is active, playing and eating normally",
                        "Breathing is not rapid and there is no difficulty breathing"
                  ]
            },
            {
                  "h": "Seek prompt care or go to hospital if these signs appear"
            },
            {
                  "ul": [
                        "Rapid breathing or difficulty breathing, including chest indrawing",
                        "The child cannot eat or drink",
                        "Bluish lips or face",
                        "Cough with a high fever or a fever that does not improve",
                        "The child is limp or excessively drowsy"
                  ]
            },
            {
                  "key": "Key message: Breathing difficulty must never be ignored—go to hospital immediately if you see it."
            },
            "If you are unsure, do not simply observe at home; have the child examined by a doctor. Keeping the child away from smoke and dust and completing vaccinations reduces the risk of pneumonia."
      ]
    }
  },
  {
    slug: 'hand-hygiene', emoji: '🧼', grad: 2, cat: 'safety', mins: 4,
    date: { bn: 'ওয়েবসাইট নিবন্ধ', en: 'Website article' },
    source: { type: 'website' },
    bn: {
      title: 'হাত ধোয়া: সবচেয়ে সহজ ও সবচেয়ে শক্তিশালী ওষুধ',
      excerpt: 'ডায়রিয়া, চোখ ওঠা, সর্দি-কাশি — সাবান দিয়ে হাত ধোয়ার অভ্যাস এই তিনটিই প্রতিরোধে সবচেয়ে কার্যকর। শিশুকে শেখান, নিজেও মানুন।',
      body: [
        'বিশ্ব স্বাস্থ্য সংস্থার মতে, হাত ধোয়ার অভ্যাস ডায়রিয়াজনিত মৃত্যু প্রায় অর্ধেকে নামিয়ে আনতে পারে। অথচ কাজটি সবচেয়ে সহজ — সাবান ও পানি।',
        { h: 'কখন হাত ধোবেন' },
        { ul: [
          'খাওয়ার আগে ও শিশুকে খাওয়ানোর আগে',
          'টয়লেট ব্যবহারের পর',
          'বাইরে থেকে ঘরে ফিরে',
          'শিশুর ডায়পার বদলানোর পর',
          'অসুস্থ কারো সংস্পর্শের পর'
        ]},
        { h: 'কীভাবে ধোবেন' },
        'কমপক্ষে ২০ সেকেন্ড — হাতের তালু, পিঠ, আঙুলের ফাঁক ও নখের নিচে সাবান লাগিয়ে ঘষুন, তারপর পরিষ্কার পানিতে ধুয়ে শুকিয়ে নিন।',
        { key: 'মূল বার্তা: শিশুকে ছোটবেলা থেকে হাত ধোয়ার অভ্যাস শেখানোই তার জন্য আজীবনের সুরক্ষা-উপহার।' }
      ]
    },
    en: {
      title: 'Hand washing: the simplest, strongest medicine',
      excerpt: 'Soap and water prevent diarrhoea, conjunctivitis and colds. Teach children — and practise it yourself.',
      body: [
            "According to the World Health Organization, handwashing can reduce deaths from diarrhoea by nearly half. Yet the action is extremely simple: soap and water.",
            {
                  "h": "When to wash hands"
            },
            {
                  "ul": [
                        "Before eating and before feeding a child",
                        "After using the toilet",
                        "After returning home from outside",
                        "After changing a child’s nappy",
                        "After contact with someone who is ill"
                  ]
            },
            {
                  "h": "How to wash"
            },
            "Rub with soap for at least 20 seconds—palms, backs of hands, between fingers and under nails—then rinse with clean water and dry.",
            {
                  "key": "Key message: Teaching handwashing from an early age is a lifelong gift of protection for your child."
            }
      ]
    }
  },
  {
    slug: 'medicine-safety-home', emoji: '💊', grad: 6, cat: 'safety', mins: 5,
    date: { bn: 'ওয়েবসাইট নিবন্ধ', en: 'Website article' },
    source: { type: 'website' },
    bn: {
      title: 'বাড়িতে ওষুধের নিরাপদ ব্যবহার: ৭টি নিয়ম',
      excerpt: 'ভুল ওষুধ বা ভুল মাত্রা শিশুর জন্য মারাত্মক হতে পারে। বাড়িতে ওষুধ রাখা ও খাওয়ানোর সময় এই নিয়মগুলো মানুন।',
      body: [
        'শিশুদের ওষুধের মাত্রা ওজন ও বয়স অনুযায়ী নির্ধারিত হয় — প্রাপ্তবয়স্কের ওষুধ ভাগ করে দেওয়া বিপজ্জনক। বাড়িতে ওষুধ রাখা ও ব্যবহারে কয়েকটি সাধারণ নিয়ম মানলেই বড় দুর্ঘটনা এড়ানো যায়।',
        { h: '৭টি নিয়ম' },
        { ul: [
          'সব ওষুধ শিশুর নাগালের বাইরে, ঢাকনা বন্ধ করে রাখুন।',
          'চিকিৎসকের ব্যবস্থাপত্র ছাড়া অ্যান্টিবায়োটিক, স্টেরয়েড বা ঘুমের ওষুধ শুরু করবেন না।',
          'ওষুধের মেয়াদ (expiry date) নিয়মিত যাচাই করুন; মেয়াদোত্তীর্ণ ওষুধ ফেলে দিন।',
          'একই ওষুধের ডোজ মাপতে সবসময় একই মাপের চামচ/সিরিঞ্জ ব্যবহার করুন।',
          'নিজের বোঝা অনুমান নয় — লেবেলের নির্দেশনা ও চিকিৎসকের কথা মেনে চলুন।',
          'ওষুধের প্রতিক্রিয়া (র‍্যাশ, শ্বাসকষ্ট, অস্বাভাবিক ঘুম) দেখলে সঙ্গে সঙ্গে চিকিৎসককে জানান।',
          'হোমিওপ্যাথি/হারবালসহ যেকোনো ওষুধ চললে চিকিৎসককে জানান।'
        ]},
        { key: 'মূল বার্তা: ওষুধের বিষয়ে “কারো মুখে শোনা” পরামর্শ নয় — চিকিৎসকের ব্যবস্থাপত্রই একমাত্র নির্ভরযোগ্য পথ।' }
      ]
    },
    en: {
      title: 'Safe use of medicine at home: 7 rules',
      excerpt: 'Wrong medicine or dose can seriously harm a child. Follow these simple rules for storing and giving medicine at home.',
      body: [
            "Children’s medicine doses are determined according to weight and age—dividing an adult’s medicine is dangerous. Following a few simple rules for storing and giving medicine at home can help prevent major accidents.",
            {
                  "h": "Seven rules"
            },
            {
                  "ul": [
                        "Keep all medicine out of children’s reach with the cap closed.",
                        "Do not start antibiotics, steroids or sleeping medicine without a doctor’s prescription.",
                        "Check expiry dates regularly and discard expired medicine.",
                        "Always use the same measuring spoon or syringe to measure a dose of the same medicine.",
                        "Do not estimate doses yourself—follow the label instructions and your doctor’s advice.",
                        "Report a medicine reaction immediately, such as a rash, breathing difficulty or unusual sleepiness.",
                        "Tell the doctor about any other medicine being used, including homeopathic or herbal products."
                  ]
            },
            {
                  "key": "Key message: Do not rely on advice heard from others about medicine—a doctor’s prescription is the only reliable guide."
            }
      ]
    }
  }
];
