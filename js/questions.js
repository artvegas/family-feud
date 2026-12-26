export const CATEGORIES = [
  {
    id: 'classic',
    name: 'Classic Feud',
    icon: '🏆',
    description: 'Timeless crowd-pleasers & classic TV-style surveys'
  },
  {
    id: 'family',
    name: 'Family & Home',
    icon: '🏠',
    description: 'Relatable household habits, parents, kids & relatives'
  },
  {
    id: 'food',
    name: 'Food & Kitchen',
    icon: '🍕',
    description: 'Cravings, cooking disasters, snacks & dining out'
  },
  {
    id: 'holiday',
    name: 'Holiday & Party',
    icon: '🎄',
    description: 'Festive traditions, gifts, parties & celebrations'
  },
  {
    id: 'everyday',
    name: 'Travel & Everyday',
    icon: '✈️',
    description: 'Vacations, movies, work, pets & funny daily life'
  }
];

export const MAIN_QUESTIONS = [
  // ==================== CLASSIC FEUD (12) ====================
  {
    id: 'classic-01',
    category: 'classic',
    prompt: 'Name something people always forget when they leave the house.',
    answers: [
      { text: 'Keys', points: 32, aliases: ['house keys', 'car keys', 'key', 'my keys'] },
      { text: 'Phone', points: 25, aliases: ['cell phone', 'cellphone', 'mobile', 'smartphone', 'iphone'] },
      { text: 'Wallet / Purse', points: 18, aliases: ['wallet', 'purse', 'handbag', 'money', 'id', 'credit card'] },
      { text: 'Glasses / Sunglasses', points: 9, aliases: ['glasses', 'sunglasses', 'shades', 'reading glasses', 'eyeglasses'] },
      { text: 'Jacket / Coat', points: 7, aliases: ['jacket', 'coat', 'sweater', 'hoodie'] },
      { text: 'Umbrella', points: 5, aliases: ['rain umbrella'] },
      { text: 'Lunch / Water Bottle', points: 4, aliases: ['lunch', 'water', 'water bottle', 'coffee', 'food'] }
    ]
  },
  {
    id: 'classic-02',
    category: 'classic',
    prompt: 'Name something you find in a junk drawer.',
    answers: [
      { text: 'Batteries', points: 26, aliases: ['battery', 'aa batteries', 'dead batteries'] },
      { text: 'Rubber Bands', points: 19, aliases: ['rubber band', 'elastics', 'elastic bands'] },
      { text: 'Pens / Pencils', points: 17, aliases: ['pen', 'pens', 'pencil', 'pencils', 'sharpie', 'markers'] },
      { text: 'Tape / Glue', points: 13, aliases: ['tape', 'scotch tape', 'duct tape', 'glue', 'superglue'] },
      { text: 'Spare Keys', points: 9, aliases: ['keys', 'key', 'old keys'] },
      { text: 'Scissors', points: 7, aliases: ['scissor'] },
      { text: 'Paperclips / Nails', points: 5, aliases: ['paperclips', 'paper clips', 'screws', 'nails', 'tacks', 'pushpins'] },
      { text: 'Menus / Coupons', points: 4, aliases: ['takeout menus', 'menus', 'coupons', 'receipts', 'manuals'] }
    ]
  },
  {
    id: 'classic-03',
    category: 'classic',
    prompt: 'Name something people lie about.',
    answers: [
      { text: 'Their Age', points: 31, aliases: ['age', 'how old they are', 'birthday'] },
      { text: 'Their Weight', points: 24, aliases: ['weight', 'how much they weigh', 'pounds', 'size'] },
      { text: 'Money / Income', points: 17, aliases: ['money', 'salary', 'income', 'how much they make', 'wealth', 'finances'] },
      { text: 'Being On Their Way', points: 11, aliases: ['running late', 'being late', 'eta', 'on my way', 'traffic', 'time'] },
      { text: 'Calling In Sick', points: 7, aliases: ['being sick', 'sick day', 'skipping work', 'illness'] },
      { text: 'Liking a Gift / Food', points: 6, aliases: ['liking a gift', 'gifts', 'liking food', 'cooking', 'compliments'] },
      { text: 'Height', points: 4, aliases: ['how tall they are', 'tall'] }
    ]
  },
  {
    id: 'classic-04',
    category: 'classic',
    prompt: 'Name an animal you might see at a zoo.',
    answers: [
      { text: 'Lion', points: 25, aliases: ['lions'] },
      { text: 'Elephant', points: 22, aliases: ['elephants'] },
      { text: 'Monkey / Gorilla', points: 18, aliases: ['monkey', 'monkeys', 'gorilla', 'ape', 'chimp', 'chimpanzee'] },
      { text: 'Giraffe', points: 14, aliases: ['giraffes'] },
      { text: 'Tiger', points: 9, aliases: ['tigers'] },
      { text: 'Bear', points: 7, aliases: ['bears', 'polar bear', 'panda', 'grizzly'] },
      { text: 'Zebra', points: 5, aliases: ['zebras'] }
    ]
  },
  {
    id: 'classic-05',
    category: 'classic',
    prompt: 'Name a reason someone might be late for work.',
    answers: [
      { text: 'Traffic', points: 35, aliases: ['stuck in traffic', 'traffic jam', 'accident', 'car wreck'] },
      { text: 'Overslept', points: 28, aliases: ['slept in', 'alarm', 'alarm didnt go off', 'woke up late', 'sleep'] },
      { text: 'Car Trouble', points: 13, aliases: ['flat tire', 'car broke down', 'car wont start', 'battery died', 'gas'] },
      { text: 'Kids / Family', points: 10, aliases: ['kids', 'children', 'baby', 'school drop off', 'family'] },
      { text: 'Bad Weather', points: 8, aliases: ['weather', 'snow', 'rain', 'storm', 'ice'] },
      { text: 'Public Transit Delay', points: 6, aliases: ['train', 'bus', 'subway', 'missed the bus', 'missed the train'] }
    ]
  },
  {
    id: 'classic-06',
    category: 'classic',
    prompt: 'Name something people do while waiting in a long line.',
    answers: [
      { text: 'Look at Their Phone', points: 44, aliases: ['phone', 'scroll', 'text', 'play games', 'check phone', 'social media'] },
      { text: 'People-Watch', points: 16, aliases: ['people watch', 'look around', 'stare', 'watch people'] },
      { text: 'Talk / Chat', points: 13, aliases: ['talk', 'chat', 'talk to friends', 'gossip', 'converse'] },
      { text: 'Complain / Sigh', points: 10, aliases: ['complain', 'sigh', 'groan', 'tap foot', 'get annoyed', 'roll eyes'] },
      { text: 'Listen to Music', points: 9, aliases: ['music', 'headphones', 'podcast', 'earbuds', 'audiobook'] },
      { text: 'Check the Time', points: 5, aliases: ['check watch', 'look at watch', 'check clock', 'watch'] },
      { text: 'Read', points: 3, aliases: ['read a book', 'magazine', 'book'] }
    ]
  },
  {
    id: 'classic-07',
    category: 'classic',
    prompt: 'Name something you only buy when it is on sale.',
    answers: [
      { text: 'Clothes / Shoes', points: 31, aliases: ['clothes', 'clothing', 'shoes', 'jeans', 'dress', 'jacket'] },
      { text: 'TV / Electronics', points: 22, aliases: ['tv', 'television', 'electronics', 'laptop', 'tech', 'appliances'] },
      { text: 'Furniture / Mattress', points: 15, aliases: ['furniture', 'couch', 'sofa', 'mattress', 'bed'] },
      { text: 'Meat / Steak', points: 12, aliases: ['meat', 'steak', 'beef', 'groceries', 'seafood', 'snacks'] },
      { text: 'Holiday Decor', points: 8, aliases: ['decorations', 'christmas decorations', 'wrapping paper', 'candy'] },
      { text: 'Makeup / Perfume', points: 7, aliases: ['makeup', 'perfume', 'cosmetics', 'skincare', 'lotion'] },
      { text: 'Video Games / Books', points: 5, aliases: ['games', 'video games', 'books', 'toys'] }
    ]
  },
  {
    id: 'classic-08',
    category: 'classic',
    prompt: 'Name a superpower people wish they had.',
    answers: [
      { text: 'Flying', points: 33, aliases: ['fly', 'flight'] },
      { text: 'Invisibility', points: 24, aliases: ['invisible', 'turn invisible', 'be invisible'] },
      { text: 'Reading Minds', points: 16, aliases: ['mind reading', 'telepathy', 'read minds'] },
      { text: 'Teleportation', points: 11, aliases: ['teleport', 'teleporting', 'instant travel'] },
      { text: 'Time Travel', points: 8, aliases: ['freeze time', 'stop time', 'control time'] },
      { text: 'Super Strength', points: 5, aliases: ['strength', 'strong'] },
      { text: 'Super Speed', points: 3, aliases: ['speed', 'fast', 'run fast'] }
    ]
  },
  {
    id: 'classic-09',
    category: 'classic',
    prompt: 'Name something people do right before going to bed.',
    answers: [
      { text: 'Brush Teeth', points: 35, aliases: ['brush my teeth', 'floss', 'wash face', 'skincare'] },
      { text: 'Check Their Phone', points: 22, aliases: ['phone', 'scroll phone', 'set alarm', 'alarm'] },
      { text: 'Watch TV', points: 14, aliases: ['tv', 'netflix', 'youtube', 'television'] },
      { text: 'Read a Book', points: 11, aliases: ['read', 'reading', 'book'] },
      { text: 'Use the Bathroom', points: 8, aliases: ['bathroom', 'pee', 'restroom', 'toilet'] },
      { text: 'Lock the Doors', points: 6, aliases: ['lock doors', 'turn off lights', 'lights off', 'check locks'] },
      { text: 'Drink Water / Tea', points: 4, aliases: ['water', 'drink', 'tea', 'glass of water'] }
    ]
  },
  {
    id: 'classic-10',
    category: 'classic',
    prompt: 'Name something you never want to hear from a doctor.',
    answers: [
      { text: 'You Need Surgery', points: 29, aliases: ['surgery', 'operation', 'operate'] },
      { text: 'Oops / Uh-Oh', points: 24, aliases: ['oops', 'uh oh', 'whoops', 'thats weird', 'hmm'] },
      { text: 'Bad News / Serious Illness', points: 17, aliases: ['cancer', 'bad news', 'you are dying', 'terminal', 'not good'] },
      { text: 'This Might Hurt', points: 13, aliases: ['this will hurt', 'pinch', 'big needle', 'shot', 'painful'] },
      { text: 'We Need More Tests', points: 9, aliases: ['more tests', 'biopsy', 'not sure', 'i dont know'] },
      { text: 'Lose Weight / Diet', points: 8, aliases: ['lose weight', 'diet', 'stop eating', 'exercise more', 'cholesterol'] }
    ]
  },
  {
    id: 'classic-11',
    category: 'classic',
    prompt: 'Name a classic board game.',
    answers: [
      { text: 'Monopoly', points: 36, aliases: ['monoply'] },
      { text: 'Scrabble', points: 17, aliases: ['scrable'] },
      { text: 'Chess / Checkers', points: 14, aliases: ['chess', 'checkers'] },
      { text: 'Clue', points: 11, aliases: ['cluedo'] },
      { text: 'Sorry!', points: 8, aliases: ['sorry'] },
      { text: 'The Game of Life', points: 7, aliases: ['life', 'game of life'] },
      { text: 'Risk / Catan', points: 4, aliases: ['risk', 'catan', 'settlers of catan'] },
      { text: 'Candy Land', points: 3, aliases: ['candyland', 'chutes and ladders', 'snakes and ladders'] }
    ]
  },
  {
    id: 'classic-12',
    category: 'classic',
    prompt: 'Name something that is hard to open.',
    answers: [
      { text: 'Pickle / Tight Jar', points: 38, aliases: ['jar', 'pickle jar', 'jars', 'lid', 'jam jar', 'mason jar'] },
      { text: 'Plastic Clamshell Packaging', points: 21, aliases: ['plastic packaging', 'packaging', 'blister pack', 'plastic wrap', 'scissors package'] },
      { text: 'Wine Bottle / Champagne', points: 13, aliases: ['wine', 'wine bottle', 'cork', 'champagne'] },
      { text: 'Can / Tin', points: 10, aliases: ['can', 'soup can', 'soda can', 'tuna can'] },
      { text: 'Bag of Chips', points: 8, aliases: ['chips', 'chip bag', 'cereal bag', 'snacks'] },
      { text: 'Childproof Medicine Cap', points: 6, aliases: ['medicine bottle', 'pill bottle', 'childproof cap', 'pills'] },
      { text: 'A Coconut / Pistachio', points: 4, aliases: ['coconut', 'pistachio', 'walnut', 'oyster', 'nuts'] }
    ]
  },

  // ==================== FAMILY & HOME (12) ====================
  {
    id: 'family-01',
    category: 'family',
    prompt: 'Name something families argue about at home.',
    answers: [
      { text: 'Chores / Dishes', points: 30, aliases: ['chores', 'dishes', 'cleaning', 'trash', 'laundry', 'mess'] },
      { text: 'What to Eat for Dinner', points: 22, aliases: ['dinner', 'food', 'what to eat', 'restaurant', 'meals'] },
      { text: 'What to Watch on TV', points: 16, aliases: ['tv', 'remote', 'remote control', 'movie', 'shows', 'netflix'] },
      { text: 'The Thermostat / Temperature', points: 12, aliases: ['thermostat', 'ac', 'heat', 'temperature', 'too cold', 'too hot'] },
      { text: 'Money / Spending', points: 10, aliases: ['money', 'bills', 'finances', 'budget', 'shopping'] },
      { text: 'Screen Time / Phones', points: 6, aliases: ['phones', 'screen time', 'video games', 'ipad', 'wifi'] },
      { text: 'Bathroom Time', points: 4, aliases: ['bathroom', 'shower', 'hot water'] }
    ]
  },
  {
    id: 'family-02',
    category: 'family',
    prompt: 'Name a classic phrase every parent says.',
    answers: [
      { text: 'Because I Said So', points: 28, aliases: ['because i said so', 'i said so'] },
      { text: 'We Have Food at Home', points: 20, aliases: ['food at home', 'there is food at home'] },
      { text: 'Turn Off the Lights', points: 15, aliases: ['lights', 'turn the lights off', 'not paying to heat the neighborhood', 'close the door'] },
      { text: 'Money Doesn\'t Grow on Trees', points: 13, aliases: ['money doesnt grow on trees', 'money trees'] },
      { text: 'Clean Your Room', points: 11, aliases: ['clean room', 'pick up your toys', 'clean up'] },
      { text: 'Wait Until Your Father/Mother Gets Home', points: 7, aliases: ['wait till your dad gets home', 'ask your mother', 'ask your father'] },
      { text: 'Don\'t Make Me Turn This Car Around', points: 6, aliases: ['turn this car around', 'turn around'] }
    ]
  },
  {
    id: 'family-03',
    category: 'family',
    prompt: 'Name a household chore everyone hates doing.',
    answers: [
      { text: 'Washing Dishes', points: 26, aliases: ['dishes', 'doing dishes', 'dishwasher', 'pots and pans'] },
      { text: 'Cleaning the Bathroom', points: 24, aliases: ['bathroom', 'toilet', 'scrubbing toilet', 'shower', 'tub'] },
      { text: 'Laundry / Folding Clothes', points: 21, aliases: ['laundry', 'folding', 'folding laundry', 'ironing'] },
      { text: 'Vacuuming / Mopping', points: 12, aliases: ['vacuum', 'vacuuming', 'mopping', 'sweeping', 'floors'] },
      { text: 'Taking Out the Trash', points: 9, aliases: ['trash', 'garbage', 'taking out garbage'] },
      { text: 'Mowing the Lawn / Weeding', points: 5, aliases: ['mowing', 'lawn', 'yard work', 'weeding', 'shoveling'] },
      { text: 'Dusting', points: 3, aliases: ['dust', 'windows'] }
    ]
  },
  {
    id: 'family-04',
    category: 'family',
    prompt: 'Name something you always lose inside your own house.',
    answers: [
      { text: 'TV Remote', points: 31, aliases: ['remote', 'remote control', 'clicker'] },
      { text: 'Phone', points: 23, aliases: ['cell phone', 'cellphone', 'charger'] },
      { text: 'Keys', points: 19, aliases: ['car keys', 'house keys', 'key'] },
      { text: 'Glasses', points: 12, aliases: ['reading glasses', 'eyeglasses', 'sunglasses'] },
      { text: 'Socks', points: 8, aliases: ['matching sock', 'one sock', 'sock'] },
      { text: 'Wallet', points: 4, aliases: ['purse'] },
      { text: 'Scissors / Tape', points: 3, aliases: ['scissors', 'pen', 'hair tie', 'lip balm'] }
    ]
  },
  {
    id: 'family-05',
    category: 'family',
    prompt: 'Name something grandparents are famous for doing.',
    answers: [
      { text: 'Spoiling / Feeding You', points: 34, aliases: ['spoiling', 'feeding', 'cooking', 'baking', 'giving food', 'too much food', 'cookies'] },
      { text: 'Giving Money / Candy', points: 22, aliases: ['giving money', 'money', 'candy', 'gifts', 'presents', 'cash'] },
      { text: 'Telling Stories', points: 16, aliases: ['stories', 'old stories', 'back in my day', 'history'] },
      { text: 'Pinching Cheeks / Hugs', points: 11, aliases: ['pinching cheeks', 'hugs', 'kisses', 'cheeks'] },
      { text: 'Falling Asleep in a Chair', points: 9, aliases: ['napping', 'sleeping', 'falling asleep', 'recliner', 'snoring'] },
      { text: 'Struggling With Technology', points: 8, aliases: ['technology', 'phones', 'computers', 'wifi', 'tv remote', 'facebook'] }
    ]
  },
  {
    id: 'family-06',
    category: 'family',
    prompt: 'Name something you hurriedly hide when guests are coming over.',
    answers: [
      { text: 'Dirty Laundry / Clothes', points: 29, aliases: ['laundry', 'clothes', 'dirty clothes', 'socks', 'underwear'] },
      { text: 'Dirty Dishes', points: 22, aliases: ['dishes', 'sink', 'pots', 'pans'] },
      { text: 'Mail / Clutter / Papers', points: 18, aliases: ['clutter', 'mail', 'papers', 'junk', 'bills', 'magazines'] },
      { text: 'Kids\' Toys', points: 13, aliases: ['toys', 'legos', 'games'] },
      { text: 'Shoes', points: 8, aliases: ['sneakers', 'boots'] },
      { text: 'Trash / Pet Mess', points: 6, aliases: ['trash', 'garbage', 'litter box', 'dog toys', 'pet hair'] },
      { text: 'Good Snacks / Alcohol', points: 4, aliases: ['snacks', 'chocolate', 'candy', 'wine'] }
    ]
  },
  {
    id: 'family-07',
    category: 'family',
    prompt: 'Name something siblings always fight over.',
    answers: [
      { text: 'Front Seat of the Car', points: 27, aliases: ['shotgun', 'front seat', 'car seat', 'window seat'] },
      { text: 'TV / Video Games', points: 23, aliases: ['tv', 'remote', 'video games', 'playstation', 'xbox', 'controller', 'switch'] },
      { text: 'Toys / Clothes', points: 18, aliases: ['toys', 'clothes', 'borrowing clothes', 'shoes'] },
      { text: 'Food / Last Piece', points: 14, aliases: ['food', 'snacks', 'last slice', 'last piece', 'bigger piece', 'dessert'] },
      { text: 'Parents\' Attention', points: 9, aliases: ['attention', 'favorite child', 'who is favorite'] },
      { text: 'Bathroom', points: 5, aliases: ['shower', 'mirror'] },
      { text: 'Room / Space', points: 4, aliases: ['bedroom', 'space', 'touching me', 'side of the car'] }
    ]
  },
  {
    id: 'family-08',
    category: 'family',
    prompt: 'Name something that makes noise in the middle of the night.',
    answers: [
      { text: 'Pets (Dog / Cat)', points: 28, aliases: ['dog', 'cat', 'pets', 'barking', 'meowing', 'zoomies'] },
      { text: 'Snoring Partner / Family', points: 20, aliases: ['snoring', 'spouse', 'dad', 'husband', 'wife'] },
      { text: 'House Creaking / Pipes', points: 16, aliases: ['creaking', 'floorboards', 'pipes', 'settling', 'walls', 'furnace'] },
      { text: 'Ice Maker / Fridge', points: 13, aliases: ['fridge', 'refrigerator', 'ice maker', 'dishwasher', 'ac'] },
      { text: 'Wind / Storm / Rain', points: 10, aliases: ['wind', 'rain', 'thunder', 'storm', 'tree branches'] },
      { text: 'Smoke Detector Battery', points: 7, aliases: ['smoke detector', 'smoke alarm', 'beeping', 'chirp'] },
      { text: 'Sirens / Cars Outside', points: 6, aliases: ['sirens', 'cars', 'traffic', 'train', 'motorcycle', 'neighbors'] }
    ]
  },
  {
    id: 'family-09',
    category: 'family',
    prompt: 'Name something you keep on your nightstand.',
    answers: [
      { text: 'Phone / Charger', points: 31, aliases: ['phone', 'charger', 'cell phone', 'charging cable'] },
      { text: 'Lamp', points: 22, aliases: ['light', 'reading lamp'] },
      { text: 'Glass of Water', points: 16, aliases: ['water', 'water bottle', 'cup'] },
      { text: 'Alarm Clock', points: 12, aliases: ['clock', 'alarm'] },
      { text: 'Book', points: 8, aliases: ['books', 'kindle', 'bible', 'magazine'] },
      { text: 'Glasses', points: 6, aliases: ['eyeglasses', 'reading glasses'] },
      { text: 'Tissues / Lip Balm / Lotion', points: 5, aliases: ['tissues', 'kleenex', 'chapstick', 'lip balm', 'lotion', 'hand cream'] }
    ]
  },
  {
    id: 'family-10',
    category: 'family',
    prompt: 'Name a room in the house that gets messy the fastest.',
    answers: [
      { text: 'Kitchen', points: 34, aliases: ['the kitchen'] },
      { text: 'Living Room / Family Room', points: 22, aliases: ['living room', 'family room', 'den', 'lounge'] },
      { text: 'Bedroom / Kids\' Room', points: 20, aliases: ['bedroom', 'kids room', 'playroom', 'my room'] },
      { text: 'Bathroom', points: 12, aliases: ['restroom'] },
      { text: 'Garage / Basement', points: 7, aliases: ['garage', 'basement', 'storage'] },
      { text: 'Entryway / Mudroom', points: 5, aliases: ['entryway', 'hallway', 'mudroom', 'foyer', 'front door'] }
    ]
  },
  {
    id: 'family-11',
    category: 'family',
    prompt: 'Name something you find under the couch cushions.',
    answers: [
      { text: 'Loose Change / Coins', points: 32, aliases: ['coins', 'change', 'money', 'pennies', 'quarters'] },
      { text: 'Food Crumbs / Snacks', points: 24, aliases: ['crumbs', 'food', 'chips', 'popcorn', 'cheerios', 'candy'] },
      { text: 'TV Remote', points: 18, aliases: ['remote', 'remote control'] },
      { text: 'Phone / Keys', points: 11, aliases: ['phone', 'keys', 'earbuds', 'airpods'] },
      { text: 'Toys / Legos', points: 8, aliases: ['toys', 'lego', 'legos'] },
      { text: 'Pens / Hair Ties', points: 4, aliases: ['pens', 'pencils', 'hair ties', 'bobby pins'] },
      { text: 'Socks', points: 3, aliases: ['sock'] }
    ]
  },
  {
    id: 'family-12',
    category: 'family',
    prompt: 'Name something families do together on a rainy Sunday.',
    answers: [
      { text: 'Watch Movies / TV', points: 38, aliases: ['movie', 'movies', 'watch tv', 'netflix', 'binge watch'] },
      { text: 'Play Board / Card Games', points: 24, aliases: ['board games', 'games', 'card games', 'cards', 'family feud', 'puzzles'] },
      { text: 'Cook / Bake Together', points: 15, aliases: ['cook', 'bake', 'cooking', 'baking', 'make cookies', 'eat'] },
      { text: 'Take a Nap / Sleep In', points: 11, aliases: ['nap', 'sleep', 'relax', 'lounge', 'nothing'] },
      { text: 'Clean / Organize the House', points: 7, aliases: ['clean', 'cleaning', 'chores', 'organize'] },
      { text: 'Read', points: 5, aliases: ['reading', 'books'] }
    ]
  },

  // ==================== FOOD & KITCHEN (12) ====================
  {
    id: 'food-01',
    category: 'food',
    prompt: 'Name a popular pizza topping.',
    answers: [
      { text: 'Pepperoni', points: 39, aliases: ['peperoni'] },
      { text: 'Extra Cheese', points: 18, aliases: ['cheese', 'mozzarella'] },
      { text: 'Sausage', points: 14, aliases: ['italian sausage'] },
      { text: 'Mushrooms', points: 11, aliases: ['mushroom'] },
      { text: 'Onions / Peppers', points: 8, aliases: ['peppers', 'green peppers', 'bell peppers', 'onions', 'veggies'] },
      { text: 'Pineapple / Ham', points: 6, aliases: ['pineapple', 'ham', 'canadian bacon', 'hawaiian', 'bacon'] },
      { text: 'Olives', points: 4, aliases: ['black olives', 'olive'] }
    ]
  },
  {
    id: 'food-02',
    category: 'food',
    prompt: 'Name something people put on pancakes.',
    answers: [
      { text: 'Maple Syrup', points: 45, aliases: ['syrup', 'maple'] },
      { text: 'Butter', points: 24, aliases: ['margarine'] },
      { text: 'Whipped Cream', points: 11, aliases: ['whip cream', 'cool whip', 'cream'] },
      { text: 'Berries / Fruit', points: 10, aliases: ['strawberries', 'blueberries', 'bananas', 'fruit', 'berries'] },
      { text: 'Chocolate Chips / Nutella', points: 6, aliases: ['chocolate', 'chocolate chips', 'nutella', 'chocolate sauce'] },
      { text: 'Powdered Sugar', points: 4, aliases: ['sugar', 'icing sugar', 'peanut butter'] }
    ]
  },
  {
    id: 'food-03',
    category: 'food',
    prompt: 'Name a food that tastes even better as leftovers.',
    answers: [
      { text: 'Pizza', points: 32, aliases: ['cold pizza'] },
      { text: 'Lasagna / Pasta', points: 23, aliases: ['lasagna', 'spaghetti', 'pasta', 'mac and cheese'] },
      { text: 'Chili / Stew / Soup', points: 19, aliases: ['chili', 'stew', 'soup', 'gumbo'] },
      { text: 'Curry', points: 11, aliases: ['indian food', 'butter chicken', 'biryani', 'thai curry'] },
      { text: 'Chinese Takeout', points: 8, aliases: ['chinese', 'chinese food', 'fried rice', 'lo mein', 'noodles'] },
      { text: 'Thanksgiving Turkey / Roast', points: 7, aliases: ['turkey', 'thanksgiving', 'stuffing', 'pot roast', 'meatloaf'] }
    ]
  },
  {
    id: 'food-04',
    category: 'food',
    prompt: 'Name a condiment you almost always find in a refrigerator.',
    answers: [
      { text: 'Ketchup', points: 34, aliases: ['catsup'] },
      { text: 'Mustard', points: 23, aliases: ['yellow mustard', 'dijon'] },
      { text: 'Mayonnaise', points: 19, aliases: ['mayo'] },
      { text: 'Salad Dressing / Ranch', points: 10, aliases: ['ranch', 'salad dressing', 'dressing', 'italian dressing'] },
      { text: 'Hot Sauce', points: 6, aliases: ['sriracha', 'tabasco', 'salsa', 'chili sauce'] },
      { text: 'BBQ Sauce', points: 5, aliases: ['barbecue sauce', 'barbeque'] },
      { text: 'Soy Sauce / Relish', points: 3, aliases: ['soy sauce', 'relish', 'pickles', 'jam', 'jelly'] }
    ]
  },
  {
    id: 'food-05',
    category: 'food',
    prompt: 'Name an ice cream flavor everyone loves.',
    answers: [
      { text: 'Chocolate', points: 30, aliases: ['choco', 'fudge'] },
      { text: 'Vanilla', points: 26, aliases: ['french vanilla', 'vanilla bean'] },
      { text: 'Strawberry', points: 14, aliases: ['strawberries'] },
      { text: 'Cookies & Cream', points: 12, aliases: ['oreo', 'cookies and cream'] },
      { text: 'Mint Chocolate Chip', points: 9, aliases: ['mint', 'mint chip', 'mint choc chip'] },
      { text: 'Cookie Dough', points: 5, aliases: ['chocolate chip cookie dough'] },
      { text: 'Rocky Road / Butter Pecan', points: 4, aliases: ['rocky road', 'butter pecan', 'pistachio', 'mango', 'coffee'] }
    ]
  },
  {
    id: 'food-06',
    category: 'food',
    prompt: 'Name a food that is messy to eat.',
    answers: [
      { text: 'Ribs / Chicken Wings', points: 30, aliases: ['ribs', 'bbq ribs', 'wings', 'chicken wings', 'buffalo wings'] },
      { text: 'Spaghetti / Pasta', points: 23, aliases: ['spaghetti', 'noodles', 'pasta'] },
      { text: 'Tacos / Nachos', points: 18, aliases: ['tacos', 'taco', 'nachos', 'burrito'] },
      { text: 'Sloppy Joes / Burgers', points: 12, aliases: ['sloppy joe', 'sloppy joes', 'burger', 'burgers', 'cheeseburger'] },
      { text: 'Ice Cream Cone', points: 8, aliases: ['ice cream', 'popsicle', 'melting ice cream'] },
      { text: 'Corn on the Cob', points: 5, aliases: ['corn', 'watermelon'] },
      { text: 'Crab / Lobster', points: 4, aliases: ['crab', 'lobster', 'seafood', 'crawfish'] }
    ]
  },
  {
    id: 'food-07',
    category: 'food',
    prompt: 'Name something people eat for a midnight snack.',
    answers: [
      { text: 'Chips / Popcorn', points: 27, aliases: ['chips', 'potato chips', 'popcorn', 'pretzels', 'crackers'] },
      { text: 'Ice Cream', points: 23, aliases: ['gelato', 'popsicle'] },
      { text: 'Cookies / Cake', points: 17, aliases: ['cookies', 'oreos', 'cake', 'brownies', 'chocolate', 'candy'] },
      { text: 'Cereal', points: 13, aliases: ['bowl of cereal'] },
      { text: 'Leftover Pizza', points: 9, aliases: ['pizza', 'leftovers'] },
      { text: 'Sandwich / Cheese', points: 7, aliases: ['sandwich', 'pbj', 'peanut butter', 'cheese', 'grilled cheese', 'toast'] },
      { text: 'Ramen / Noodles', points: 4, aliases: ['ramen', 'instant noodles', 'maggi', 'noodles'] }
    ]
  },
  {
    id: 'food-08',
    category: 'food',
    prompt: 'Name a kitchen appliance you use almost every day.',
    answers: [
      { text: 'Coffee Maker / Kettle', points: 30, aliases: ['coffee maker', 'coffee machine', 'keurig', 'kettle', 'espresso'] },
      { text: 'Microwave', points: 25, aliases: ['micro'] },
      { text: 'Refrigerator', points: 19, aliases: ['fridge', 'freezer'] },
      { text: 'Stove / Oven', points: 13, aliases: ['stove', 'oven', 'range', 'cooktop'] },
      { text: 'Toaster', points: 7, aliases: ['toaster oven'] },
      { text: 'Air Fryer', points: 4, aliases: ['airfryer'] },
      { text: 'Dishwasher / Blender', points: 2, aliases: ['dishwasher', 'blender', 'rice cooker'] }
    ]
  },
  {
    id: 'food-09',
    category: 'food',
    prompt: 'Name something people put in their coffee.',
    answers: [
      { text: 'Milk / Cream', points: 42, aliases: ['milk', 'cream', 'creamer', 'half and half', 'oat milk', 'almond milk'] },
      { text: 'Sugar / Sweetener', points: 34, aliases: ['sugar', 'sweetener', 'splenda', 'stevia', 'honey', 'brown sugar'] },
      { text: 'Flavored Syrup (Vanilla/Caramel)', points: 11, aliases: ['syrup', 'vanilla', 'caramel', 'hazelnut', 'mocha', 'chocolate'] },
      { text: 'Ice', points: 6, aliases: ['ice cubes'] },
      { text: 'Cinnamon / Cocoa', points: 4, aliases: ['cinnamon', 'nutmeg', 'cocoa', 'whipped cream'] },
      { text: 'Baileys / Whiskey', points: 3, aliases: ['baileys', 'whiskey', 'alcohol', 'liquor', 'irish cream', 'rum'] }
    ]
  },
  {
    id: 'food-10',
    category: 'food',
    prompt: 'Name a movie theater snack.',
    answers: [
      { text: 'Popcorn', points: 48, aliases: ['buttered popcorn'] },
      { text: 'Candy / M&Ms', points: 22, aliases: ['candy', 'mms', 'm and ms', 'skittles', 'gummy bears', 'sour patch', 'chocolate', 'milk duds', 'twizzlers'] },
      { text: 'Soda / Slushie', points: 14, aliases: ['soda', 'coke', 'pop', 'drink', 'slushie', 'icee'] },
      { text: 'Nachos', points: 9, aliases: ['nacho', 'chips and cheese'] },
      { text: 'Hot Dog / Pretzel', points: 7, aliases: ['hot dog', 'pretzel', 'soft pretzel', 'pizza'] }
    ]
  },
  {
    id: 'food-11',
    category: 'food',
    prompt: 'Name a vegetable kids refuse to eat.',
    answers: [
      { text: 'Broccoli', points: 36, aliases: ['brocoli'] },
      { text: 'Brussels Sprouts', points: 22, aliases: ['brussel sprouts', 'sprouts'] },
      { text: 'Spinach', points: 15, aliases: ['greens', 'kale', 'lettuce'] },
      { text: 'Peas', points: 11, aliases: ['green peas', 'lima beans'] },
      { text: 'Cauliflower / Cabbage', points: 7, aliases: ['cauliflower', 'cabbage'] },
      { text: 'Asparagus / Green Beans', points: 5, aliases: ['asparagus', 'green beans', 'beans'] },
      { text: 'Carrots / Mushrooms', points: 4, aliases: ['carrots', 'mushrooms', 'onions', 'beets', 'eggplant'] }
    ]
  },
  {
    id: 'food-12',
    category: 'food',
    prompt: 'Name something you grill at a backyard barbecue.',
    answers: [
      { text: 'Burgers', points: 31, aliases: ['hamburgers', 'cheeseburgers', 'burger', 'patties'] },
      { text: 'Hot Dogs / Sausages', points: 25, aliases: ['hot dogs', 'hotdogs', 'sausages', 'brats', 'bratwurst'] },
      { text: 'Chicken', points: 16, aliases: ['chicken wings', 'chicken breasts', 'drumsticks', 'kebabs', 'skewers'] },
      { text: 'Steak', points: 12, aliases: ['steaks', 'ribeye', 'beef'] },
      { text: 'Ribs', points: 8, aliases: ['pork ribs', 'bbq ribs'] },
      { text: 'Corn / Veggies', points: 8, aliases: ['corn', 'corn on the cob', 'vegetables', 'veggies', 'peppers', 'mushrooms', 'shrimp'] }
    ]
  },

  // ==================== HOLIDAY & PARTY (12) ====================
  {
    id: 'holiday-01',
    category: 'holiday',
    prompt: 'Name something people always receive as a holiday gift.',
    answers: [
      { text: 'Socks', points: 28, aliases: ['fuzzy socks', 'sock'] },
      { text: 'Gift Card / Cash', points: 24, aliases: ['gift card', 'gift cards', 'money', 'cash'] },
      { text: 'Sweater / Pajamas', points: 18, aliases: ['sweater', 'pajamas', 'pjs', 'clothes', 'scarf', 'gloves'] },
      { text: 'Candles / Lotion', points: 11, aliases: ['candle', 'candles', 'lotion', 'perfume', 'bath bombs', 'soap'] },
      { text: 'Chocolate / Candy', points: 8, aliases: ['chocolate', 'candy', 'cookies', 'food', 'wine'] },
      { text: 'Coffee Mug', points: 6, aliases: ['mug', 'mugs', 'tumbler', 'cup'] },
      { text: 'Electronics / Toys', points: 5, aliases: ['toys', 'games', 'headphones', 'books', 'tech'] }
    ]
  },
  {
    id: 'holiday-02',
    category: 'holiday',
    prompt: 'Name a classic Christmas movie families watch every year.',
    answers: [
      { text: 'Home Alone', points: 32, aliases: ['home alone 2'] },
      { text: 'Elf', points: 24, aliases: ['will ferrell elf'] },
      { text: 'The Grinch', points: 16, aliases: ['grinch', 'how the grinch stole christmas'] },
      { text: 'It\'s a Wonderful Life', points: 10, aliases: ['wonderful life'] },
      { text: 'A Christmas Story', points: 8, aliases: ['christmas story', 'ralphie'] },
      { text: 'The Polar Express', points: 6, aliases: ['polar express'] },
      { text: 'A Charlie Brown Christmas / Die Hard', points: 4, aliases: ['charlie brown', 'die hard', 'santa clause', 'christmas vacation', 'love actually'] }
    ]
  },
  {
    id: 'holiday-03',
    category: 'holiday',
    prompt: 'Name something you see on a Christmas tree.',
    answers: [
      { text: 'Ornaments', points: 33, aliases: ['ornament', 'baubles', 'balls', 'decorations'] },
      { text: 'Lights', points: 27, aliases: ['string lights', 'fairy lights', 'christmas lights'] },
      { text: 'Star / Angel Topper', points: 19, aliases: ['star', 'angel', 'tree topper', 'topper'] },
      { text: 'Tinsel / Garland', points: 10, aliases: ['tinsel', 'garland', 'ribbon', 'beads', 'bows'] },
      { text: 'Candy Canes', points: 7, aliases: ['candy cane', 'candy'] },
      { text: 'Pine Needles / Fake Snow', points: 4, aliases: ['needles', 'snow', 'pinecones', 'popcorn string'] }
    ]
  },
  {
    id: 'holiday-04',
    category: 'holiday',
    prompt: 'Name a dish you expect at a big holiday feast.',
    answers: [
      { text: 'Turkey / Roast', points: 30, aliases: ['turkey', 'roast', 'prime rib', 'chicken'] },
      { text: 'Mashed Potatoes', points: 22, aliases: ['potatoes', 'sweet potatoes', 'yams'] },
      { text: 'Ham', points: 15, aliases: ['glazed ham'] },
      { text: 'Stuffing / Gravy', points: 13, aliases: ['stuffing', 'dressing', 'gravy'] },
      { text: 'Pie / Cake', points: 11, aliases: ['pie', 'pumpkin pie', 'apple pie', 'cake', 'dessert', 'cookies'] },
      { text: 'Mac & Cheese / Rolls', points: 5, aliases: ['mac and cheese', 'macaroni', 'rolls', 'bread', 'dinner rolls'] },
      { text: 'Cranberry Sauce / Green Beans', points: 4, aliases: ['cranberry', 'cranberry sauce', 'green bean casserole', 'salad', 'veggies'] }
    ]
  },
  {
    id: 'holiday-05',
    category: 'holiday',
    prompt: 'Name a popular New Year\'s resolution.',
    answers: [
      { text: 'Exercise / Go to the Gym', points: 34, aliases: ['exercise', 'gym', 'work out', 'workout', 'get fit', 'fitness'] },
      { text: 'Lose Weight / Eat Healthier', points: 27, aliases: ['lose weight', 'diet', 'eat healthy', 'eat healthier', 'health'] },
      { text: 'Save Money', points: 17, aliases: ['money', 'budget', 'spend less', 'pay off debt', 'invest'] },
      { text: 'Travel More', points: 8, aliases: ['travel', 'vacation'] },
      { text: 'Read More / Learn a Skill', points: 6, aliases: ['read', 'books', 'learn', 'new hobby', 'language'] },
      { text: 'Quit a Bad Habit', points: 5, aliases: ['quit smoking', 'drink less', 'less screen time', 'phone less'] },
      { text: 'Spend Time With Family', points: 3, aliases: ['family', 'friends', 'be happier', 'stress less'] }
    ]
  },
  {
    id: 'holiday-06',
    category: 'holiday',
    prompt: 'Name something people bring to a potluck party.',
    answers: [
      { text: 'Chips & Dip', points: 25, aliases: ['chips', 'dip', 'guacamole', 'salsa', 'hummus', 'spinach dip'] },
      { text: 'Dessert / Cookies / Cake', points: 22, aliases: ['dessert', 'cookies', 'cake', 'brownies', 'pie', 'cupcakes'] },
      { text: 'Salad (Potato / Pasta / Green)', points: 18, aliases: ['salad', 'potato salad', 'pasta salad', 'fruit salad', 'coleslaw'] },
      { text: 'Drinks / Wine / Soda', points: 14, aliases: ['drinks', 'wine', 'beer', 'soda', 'alcohol', 'juice', 'ice'] },
      { text: 'Casserole / Mac & Cheese', points: 10, aliases: ['casserole', 'mac and cheese', 'lasagna', 'pasta', 'baked ziti'] },
      { text: 'Wings / Meatballs', points: 7, aliases: ['wings', 'chicken', 'meatballs', 'sliders', 'sandwiches', 'pizza'] },
      { text: 'Cheese / Fruit Platter', points: 4, aliases: ['cheese', 'charcuterie', 'fruit', 'veggie tray', 'plates', 'napkins'] }
    ]
  },
  {
    id: 'holiday-07',
    category: 'holiday',
    prompt: 'Name a classic birthday party staple.',
    answers: [
      { text: 'Birthday Cake & Candles', points: 42, aliases: ['cake', 'candles', 'cupcakes', 'birthday cake'] },
      { text: 'Balloons', points: 21, aliases: ['balloon', 'streamers', 'decorations', 'banner'] },
      { text: 'Presents / Gifts', points: 16, aliases: ['presents', 'gifts', 'gift bags', 'goodie bags'] },
      { text: 'Pizza / Food', points: 9, aliases: ['pizza', 'ice cream', 'snacks'] },
      { text: 'Party Hats', points: 6, aliases: ['hats', 'noisemakers'] },
      { text: 'Singing Happy Birthday', points: 6, aliases: ['singing', 'happy birthday', 'music', 'games', 'pinata'] }
    ]
  },
  {
    id: 'holiday-08',
    category: 'holiday',
    prompt: 'Name something people leave out for Santa.',
    answers: [
      { text: 'Cookies', points: 54, aliases: ['chocolate chip cookies', 'biscuits'] },
      { text: 'Milk', points: 30, aliases: ['glass of milk', 'egg nog', 'eggnog'] },
      { text: 'Carrots (for Reindeer)', points: 10, aliases: ['carrots', 'reindeer food', 'apples', 'oats'] },
      { text: 'A Thank-You Note / Wish List', points: 4, aliases: ['note', 'letter', 'list', 'drawing'] },
      { text: 'Mince Pie / Beer / Whiskey', points: 2, aliases: ['beer', 'whiskey', 'wine', 'mince pie', 'brandy'] }
    ]
  },
  {
    id: 'holiday-09',
    category: 'holiday',
    prompt: 'Name a winter activity people enjoy in the snow.',
    answers: [
      { text: 'Building a Snowman', points: 28, aliases: ['snowman', 'snowmen'] },
      { text: 'Sledding / Tubing', points: 24, aliases: ['sledding', 'sled', 'tubing', 'toboggan'] },
      { text: 'Skiing / Snowboarding', points: 21, aliases: ['skiing', 'ski', 'snowboarding', 'snowboard'] },
      { text: 'Snowball Fight', points: 15, aliases: ['snowball', 'snowballs', 'throwing snowballs'] },
      { text: 'Ice Skating', points: 7, aliases: ['skating', 'hockey'] },
      { text: 'Making Snow Angels', points: 5, aliases: ['snow angels', 'snow angel', 'snow fort', 'igloo'] }
    ]
  },
  {
    id: 'holiday-10',
    category: 'holiday',
    prompt: 'Name something people drink to stay warm in winter.',
    answers: [
      { text: 'Hot Chocolate', points: 44, aliases: ['hot cocoa', 'cocoa'] },
      { text: 'Coffee', points: 24, aliases: ['latte', 'espresso', 'mocha'] },
      { text: 'Hot Tea / Chai', points: 19, aliases: ['tea', 'chai', 'green tea', 'herbal tea'] },
      { text: 'Apple Cider', points: 7, aliases: ['cider', 'hot cider', 'mulled wine'] },
      { text: 'Soup / Broth', points: 4, aliases: ['soup', 'broth', 'tomato soup', 'chicken soup'] },
      { text: 'Hot Toddy / Eggnog', points: 2, aliases: ['hot toddy', 'eggnog', 'whiskey', 'rum'] }
    ]
  },
  {
    id: 'holiday-11',
    category: 'holiday',
    prompt: 'Name something that happens at almost every family reunion.',
    answers: [
      { text: 'Eating Tons of Food', points: 32, aliases: ['eating', 'food', 'feast', 'bbq', 'potluck', 'cooking'] },
      { text: 'Taking Group Photos', points: 21, aliases: ['photos', 'pictures', 'group photo', 'selfies'] },
      { text: 'Gossiping / Catching Up', points: 17, aliases: ['gossip', 'talking', 'catching up', 'stories', 'reminiscing'] },
      { text: 'Someone Starts an Argument', points: 11, aliases: ['argument', 'fighting', 'drama', 'politics', 'debating'] },
      { text: 'Playing Games / Sports', points: 10, aliases: ['games', 'cards', 'board games', 'trivia', 'sports', 'karaoke'] },
      { text: 'Awkward Personal Questions', points: 9, aliases: ['personal questions', 'when are you getting married', 'kids', 'job', 'forgetting names'] }
    ]
  },
  {
    id: 'holiday-12',
    category: 'holiday',
    prompt: 'Name a sound you hear during a fireworks show.',
    answers: [
      { text: 'Boom / Bang', points: 40, aliases: ['boom', 'bang', 'explosion', 'loud pop', 'pop'] },
      { text: 'Oohs and Aahs', points: 25, aliases: ['ooh', 'aah', 'oohs', 'aahs', 'cheering', 'clapping', 'applause'] },
      { text: 'Crackle / Sizzle', points: 16, aliases: ['crackle', 'crackling', 'sizzle', 'sparkle', 'fizz'] },
      { text: 'Whistle / Whoosh', points: 10, aliases: ['whistle', 'whoosh', 'whistling', 'screaming'] },
      { text: 'Car Alarms / Barking Dogs', points: 6, aliases: ['car alarm', 'dogs barking', 'dogs', 'crying babies', 'babies'] },
      { text: 'Music', points: 3, aliases: ['band', 'patriotic music', 'songs'] }
    ]
  },

  // ==================== TRAVEL & EVERYDAY (12) ====================
  {
    id: 'everyday-01',
    category: 'everyday',
    prompt: 'Name something you pack for a beach vacation.',
    answers: [
      { text: 'Swimsuit', points: 31, aliases: ['bathing suit', 'bikini', 'trunks', 'swimwear'] },
      { text: 'Sunscreen', points: 25, aliases: ['sunblock', 'spf', 'tanning lotion'] },
      { text: 'Beach Towel', points: 16, aliases: ['towel', 'towels'] },
      { text: 'Sunglasses', points: 11, aliases: ['shades', 'glasses'] },
      { text: 'Flip-Flops / Sandals', points: 9, aliases: ['flip flops', 'sandals', 'slides', 'shoes'] },
      { text: 'Hat', points: 5, aliases: ['sun hat', 'cap', 'baseball cap'] },
      { text: 'Book / Umbrella / Chairs', points: 3, aliases: ['book', 'umbrella', 'beach chair', 'cooler', 'floatie'] }
    ]
  },
  {
    id: 'everyday-02',
    category: 'everyday',
    prompt: 'Name something annoying people do on an airplane.',
    answers: [
      { text: 'Kick the Seat', points: 27, aliases: ['kicking seat', 'kick my seat', 'kids kicking', 'pushing seat'] },
      { text: 'Recline All the Way Back', points: 21, aliases: ['recline', 'reclining seat', 'lean back'] },
      { text: 'Take Off Their Shoes / Socks', points: 16, aliases: ['shoes off', 'bare feet', 'stinky feet', 'feet', 'socks'] },
      { text: 'Hog the Armrest', points: 12, aliases: ['armrest', 'elbow', 'personal space', 'manspreading'] },
      { text: 'Talk Loudly / No Headphones', points: 11, aliases: ['loud', 'talking loud', 'no headphones', 'music loud', 'speaker', 'crying baby', 'snoring'] },
      { text: 'Stand Up Immediately at Landing', points: 7, aliases: ['stand up', 'clapping', 'rush off', 'overhead bin'] },
      { text: 'Eat Smelly Food', points: 6, aliases: ['smelly food', 'tuna', 'food', 'smell'] }
    ]
  },
  {
    id: 'everyday-03',
    category: 'everyday',
    prompt: 'Name something people do in the car during a long road trip.',
    answers: [
      { text: 'Listen to Music / Sing', points: 34, aliases: ['music', 'sing', 'singing', 'radio', 'podcasts', 'audiobook'] },
      { text: 'Sleep / Nap', points: 23, aliases: ['sleep', 'nap', 'sleeping'] },
      { text: 'Eat Snacks', points: 16, aliases: ['eat', 'snacks', 'snacking', 'chips', 'food'] },
      { text: 'Play Road Trip Games', points: 12, aliases: ['games', 'i spy', 'license plate game', '20 questions', 'trivia'] },
      { text: 'Scroll Phone / Watch Movies', points: 9, aliases: ['phone', 'ipad', 'movies', 'video games', 'text'] },
      { text: 'Ask "Are We There Yet?"', points: 6, aliases: ['are we there yet', 'talk', 'chat', 'look out window', 'bathroom stops'] }
    ]
  },
  {
    id: 'everyday-04',
    category: 'everyday',
    prompt: 'Name a job where people wear a uniform.',
    answers: [
      { text: 'Police Officer', points: 28, aliases: ['police', 'cop', 'cops', 'officer'] },
      { text: 'Doctor / Nurse', points: 22, aliases: ['nurse', 'doctor', 'paramedic', 'emt', 'scrubs', 'hospital'] },
      { text: 'Firefighter', points: 16, aliases: ['fireman', 'firefighters'] },
      { text: 'Military / Soldier', points: 12, aliases: ['army', 'navy', 'military', 'soldier', 'marines', 'air force'] },
      { text: 'Pilot / Flight Attendant', points: 9, aliases: ['pilot', 'flight attendant', 'stewardess'] },
      { text: 'Chef / Fast Food Worker', points: 7, aliases: ['chef', 'cook', 'waiter', 'fast food', 'mcdonalds', 'server'] },
      { text: 'Mail Carrier / Delivery Driver', points: 6, aliases: ['mailman', 'postal worker', 'ups', 'fedex', 'amazon', 'delivery'] }
    ]
  },
  {
    id: 'everyday-05',
    category: 'everyday',
    prompt: 'Name something you would buy first if you won the lottery.',
    answers: [
      { text: 'A Mansion / Dream House', points: 42, aliases: ['house', 'home', 'mansion', 'real estate', 'dream home'] },
      { text: 'A Luxury Car', points: 24, aliases: ['car', 'sports car', 'lamborghini', 'ferrari', 'cars', 'tesla'] },
      { text: 'A Vacation / Plane Tickets', points: 14, aliases: ['vacation', 'travel', 'trip', 'private jet', 'island'] },
      { text: 'Pay Off Debt / Mortgage', points: 10, aliases: ['pay off debt', 'debt', 'loans', 'mortgage', 'bills', 'student loans'] },
      { text: 'Gifts for Family', points: 6, aliases: ['family', 'house for parents', 'help family', 'charity'] },
      { text: 'A Yacht / Boat', points: 4, aliases: ['boat', 'yacht', 'jewelry', 'watches', 'stocks', 'investments'] }
    ]
  },
  {
    id: 'everyday-06',
    category: 'everyday',
    prompt: 'Name a sport played with a ball.',
    answers: [
      { text: 'Basketball', points: 24, aliases: ['bball'] },
      { text: 'Soccer / Football', points: 22, aliases: ['soccer', 'football', 'american football'] },
      { text: 'Baseball / Softball', points: 18, aliases: ['baseball', 'softball'] },
      { text: 'Cricket', points: 12, aliases: ['cricket ball'] },
      { text: 'Tennis', points: 11, aliases: ['table tennis', 'ping pong', 'pickleball'] },
      { text: 'Golf', points: 7, aliases: ['golfing'] },
      { text: 'Volleyball / Bowling', points: 6, aliases: ['volleyball', 'bowling', 'rugby', 'dodgeball'] }
    ]
  },
  {
    id: 'everyday-07',
    category: 'everyday',
    prompt: 'Name a popular pet besides a dog or cat.',
    answers: [
      { text: 'Fish / Goldfish', points: 33, aliases: ['fish', 'goldfish', 'betta', 'aquarium'] },
      { text: 'Bird / Parrot', points: 24, aliases: ['bird', 'parrot', 'parakeet', 'budgie', 'cockatiel'] },
      { text: 'Hamster / Guinea Pig', points: 19, aliases: ['hamster', 'guinea pig', 'gerbil', 'mouse', 'rat'] },
      { text: 'Rabbit / Bunny', points: 11, aliases: ['rabbit', 'bunny'] },
      { text: 'Turtle / Tortoise', points: 7, aliases: ['turtle', 'tortoise'] },
      { text: 'Snake / Lizard', points: 6, aliases: ['snake', 'lizard', 'gecko', 'iguana', 'bearded dragon', 'frog', 'reptile'] }
    ]
  },
  {
    id: 'everyday-08',
    category: 'everyday',
    prompt: 'Name something people take photos of on vacation.',
    answers: [
      { text: 'Landmarks / Monuments', points: 29, aliases: ['landmarks', 'monuments', 'sights', 'buildings', 'eiffel tower', 'statues'] },
      { text: 'Family / Selfies', points: 24, aliases: ['selfies', 'family', 'themselves', 'friends', 'group photos', 'kids'] },
      { text: 'Sunsets / Scenery / Beach', points: 21, aliases: ['sunset', 'sunsets', 'beach', 'ocean', 'mountains', 'nature', 'scenery', 'view'] },
      { text: 'Food & Drinks', points: 14, aliases: ['food', 'meals', 'drinks', 'restaurants', 'cocktails'] },
      { text: 'Hotel Room / Pool', points: 7, aliases: ['hotel', 'resort', 'pool', 'view from hotel'] },
      { text: 'Wildlife / Animals', points: 5, aliases: ['animals', 'wildlife', 'birds', 'dogs'] }
    ]
  },
  {
    id: 'everyday-09',
    category: 'everyday',
    prompt: 'Name a famous superhero.',
    answers: [
      { text: 'Spider-Man', points: 30, aliases: ['spiderman', 'spider man', 'peter parker'] },
      { text: 'Batman', points: 25, aliases: ['bat man', 'bruce wayne'] },
      { text: 'Superman', points: 21, aliases: ['super man', 'clark kent'] },
      { text: 'Iron Man', points: 10, aliases: ['ironman', 'tony stark'] },
      { text: 'Wonder Woman', points: 8, aliases: ['wonderwoman'] },
      { text: 'Captain America / Thor / Hulk', points: 6, aliases: ['captain america', 'thor', 'hulk', 'black panther', 'flash', 'wolverine'] }
    ]
  },
  {
    id: 'everyday-10',
    category: 'everyday',
    prompt: 'Name something that immediately ruins a picnic.',
    answers: [
      { text: 'Ants / Bugs / Bees', points: 42, aliases: ['ants', 'bugs', 'bees', 'wasps', 'mosquitoes', 'flies', 'insects'] },
      { text: 'Rain / Bad Weather', points: 31, aliases: ['rain', 'storm', 'weather', 'thunder', 'lightning'] },
      { text: 'Strong Wind', points: 12, aliases: ['wind', 'windy', 'breeze'] },
      { text: 'Forgetting Food / Utensils', points: 7, aliases: ['forgetting food', 'forgot napkins', 'forgot utensils', 'warm drinks', 'no bottle opener'] },
      { text: 'Birds / Squirrels / Dogs', points: 5, aliases: ['birds', 'seagulls', 'squirrels', 'geese', 'dogs', 'bears'] },
      { text: 'Spilling Drinks', points: 3, aliases: ['spills', 'spilled food', 'dropping food', 'mud'] }
    ]
  },
  {
    id: 'everyday-11',
    category: 'everyday',
    prompt: 'Name something people do when stuck in traffic.',
    answers: [
      { text: 'Listen to Music / Sing', points: 31, aliases: ['music', 'sing', 'radio', 'singing', 'podcasts'] },
      { text: 'Honk / Yell / Road Rage', points: 22, aliases: ['honk', 'yell', 'curse', 'swear', 'get mad', 'road rage', 'complain'] },
      { text: 'Check Phone / GPS', points: 19, aliases: ['phone', 'gps', 'google maps', 'waze', 'text', 'call'] },
      { text: 'Look at Other Drivers', points: 11, aliases: ['people watch', 'stare', 'look around', 'other cars'] },
      { text: 'Eat / Drink Coffee', points: 9, aliases: ['eat', 'snacks', 'drink', 'coffee'] },
      { text: 'Switch Lanes / Take Exits', points: 8, aliases: ['change lanes', 'switch lanes', 'reroute', 'shortcut', 'pick nose', 'fix makeup'] }
    ]
  },
  {
    id: 'everyday-12',
    category: 'everyday',
    prompt: 'Name something you borrow from a neighbor.',
    answers: [
      { text: 'Tools / Ladder', points: 34, aliases: ['tools', 'hammer', 'drill', 'ladder', 'screwdriver', 'wrench', 'saw'] },
      { text: 'Sugar / Flour / Eggs', points: 28, aliases: ['sugar', 'cup of sugar', 'flour', 'eggs', 'milk', 'butter', 'ingredients'] },
      { text: 'Lawn Mower / Yard Tools', points: 16, aliases: ['lawnmower', 'lawn mower', 'mower', 'rake', 'shovel', 'hose', 'leaf blower'] },
      { text: 'Jumper Cables', points: 10, aliases: ['jumper cables', 'cables', 'car charger'] },
      { text: 'Wi-Fi / Parking Spot', points: 6, aliases: ['wifi', 'internet', 'parking', 'chairs', 'folding chairs'] },
      { text: 'Batteries / Tape', points: 6, aliases: ['batteries', 'tape', 'extension cord', 'grill'] }
    ]
  }
];

export const FAST_MONEY_SETS = [
  {
    id: 'fm-set-1',
    name: 'Classic Crowd Pleasers',
    questions: [
      {
        id: 'fm-1-1',
        prompt: 'Name a fruit you peel before eating.',
        answers: [
          { text: 'Banana', points: 48, aliases: ['bananas'] },
          { text: 'Orange', points: 30, aliases: ['oranges', 'tangerine', 'clementine', 'mandarin'] },
          { text: 'Pineapple', points: 8, aliases: ['pineapples'] },
          { text: 'Mango', points: 7, aliases: ['mangos', 'mangoes'] },
          { text: 'Kiwi', points: 4, aliases: ['kiwis', 'kiwifruit'] },
          { text: 'Grapefruit', points: 3, aliases: ['grapefruits', 'lemon', 'lime'] }
        ]
      },
      {
        id: 'fm-1-2',
        prompt: 'Name something you find in a wallet.',
        answers: [
          { text: 'Money / Cash', points: 42, aliases: ['money', 'cash', 'bills', 'dollars'] },
          { text: 'Credit / Debit Card', points: 31, aliases: ['credit card', 'debit card', 'cards', 'bank card'] },
          { text: 'ID / Driver\'s License', points: 18, aliases: ['id', 'license', 'drivers license'] },
          { text: 'Receipts', points: 5, aliases: ['receipt'] },
          { text: 'Photos', points: 4, aliases: ['pictures', 'family photo', 'business cards'] }
        ]
      },
      {
        id: 'fm-1-3',
        prompt: 'Name a color of the rainbow.',
        answers: [
          { text: 'Red', points: 34, aliases: ['crimson'] },
          { text: 'Blue', points: 28, aliases: ['indigo'] },
          { text: 'Yellow', points: 14, aliases: ['gold'] },
          { text: 'Green', points: 11, aliases: ['emerald'] },
          { text: 'Purple / Violet', points: 8, aliases: ['purple', 'violet'] },
          { text: 'Orange', points: 5, aliases: [] }
        ]
      },
      {
        id: 'fm-1-4',
        prompt: 'Name something you wear when it\'s cold outside.',
        answers: [
          { text: 'Coat / Jacket', points: 46, aliases: ['coat', 'jacket', 'parka', 'winter coat'] },
          { text: 'Hat / Beanie', points: 18, aliases: ['hat', 'beanie', 'cap'] },
          { text: 'Gloves / Mittens', points: 15, aliases: ['gloves', 'mittens'] },
          { text: 'Scarf', points: 12, aliases: ['scarves'] },
          { text: 'Sweater / Hoodie', points: 6, aliases: ['sweater', 'hoodie', 'sweatshirt'] },
          { text: 'Boots / Thick Socks', points: 3, aliases: ['boots', 'socks'] }
        ]
      },
      {
        id: 'fm-1-5',
        prompt: 'Name a common pet\'s name.',
        answers: [
          { text: 'Max', points: 30, aliases: ['maximus'] },
          { text: 'Bella', points: 24, aliases: ['belle'] },
          { text: 'Buddy / Rex', points: 17, aliases: ['buddy', 'rex', 'spot', 'rover', 'fido'] },
          { text: 'Charlie', points: 12, aliases: ['charley'] },
          { text: 'Luna / Daisy', points: 10, aliases: ['luna', 'daisy', 'lucy', 'milo', 'cooper'] },
          { text: 'Fluffy / Rocky', points: 7, aliases: ['fluffy', 'rocky', 'shadow', 'coco', 'lucky'] }
        ]
      }
    ]
  },
  {
    id: 'fm-set-2',
    name: 'Food & Fun Blitz',
    questions: [
      {
        id: 'fm-2-1',
        prompt: 'Name something people eat for breakfast.',
        answers: [
          { text: 'Eggs', points: 38, aliases: ['scrambled eggs', 'omelette', 'egg'] },
          { text: 'Cereal', points: 24, aliases: ['oatmeal'] },
          { text: 'Pancakes / Waffles', points: 18, aliases: ['pancakes', 'waffles', 'french toast'] },
          { text: 'Toast / Bagel', points: 12, aliases: ['toast', 'bagel', 'bread'] },
          { text: 'Bacon / Sausage', points: 8, aliases: ['bacon', 'sausage', 'fruit', 'yogurt'] }
        ]
      },
      {
        id: 'fm-2-2',
        prompt: 'Name a fast food chain.',
        answers: [
          { text: 'McDonald\'s', points: 49, aliases: ['mcdonalds', 'mickey ds'] },
          { text: 'Burger King', points: 14, aliases: ['bk'] },
          { text: 'Chick-fil-A', points: 13, aliases: ['chickfila', 'chick fil a'] },
          { text: 'Taco Bell', points: 10, aliases: ['tacobell'] },
          { text: 'Wendy\'s / Subway', points: 8, aliases: ['wendys', 'subway', 'kfc'] },
          { text: 'In-N-Out / Chipotle', points: 6, aliases: ['in n out', 'chipotle', 'popeyes', 'five guys', 'dominos'] }
        ]
      },
      {
        id: 'fm-2-3',
        prompt: 'Name something you use to write.',
        answers: [
          { text: 'Pen', points: 52, aliases: ['pens', 'ballpoint'] },
          { text: 'Pencil', points: 34, aliases: ['pencils', 'mechanical pencil'] },
          { text: 'Marker / Sharpie', points: 8, aliases: ['marker', 'sharpie', 'highlighter'] },
          { text: 'Crayon / Chalk', points: 6, aliases: ['crayon', 'chalk', 'keyboard'] }
        ]
      },
      {
        id: 'fm-2-4',
        prompt: 'Name a day of the week people love.',
        answers: [
          { text: 'Friday', points: 47, aliases: ['fri'] },
          { text: 'Saturday', points: 36, aliases: ['sat'] },
          { text: 'Sunday', points: 13, aliases: ['sun'] },
          { text: 'Thursday', points: 4, aliases: ['thu', 'thurs'] }
        ]
      },
      {
        id: 'fm-2-5',
        prompt: 'Name a musical instrument.',
        answers: [
          { text: 'Guitar', points: 37, aliases: ['electric guitar', 'acoustic guitar'] },
          { text: 'Piano', points: 31, aliases: ['keyboard'] },
          { text: 'Drums', points: 15, aliases: ['drum', 'drum set'] },
          { text: 'Violin', points: 9, aliases: ['fiddle', 'cello'] },
          { text: 'Trumpet / Saxophone / Flute', points: 8, aliases: ['trumpet', 'saxophone', 'sax', 'flute', 'clarinet'] }
        ]
      }
    ]
  },
  {
    id: 'fm-set-3',
    name: 'Holiday & Home Sprint',
    questions: [
      {
        id: 'fm-3-1',
        prompt: 'Name a month with a major holiday.',
        answers: [
          { text: 'December', points: 49, aliases: ['dec'] },
          { text: 'November', points: 19, aliases: ['nov'] },
          { text: 'October', points: 13, aliases: ['oct'] },
          { text: 'July', points: 10, aliases: ['jul'] },
          { text: 'January / February', points: 9, aliases: ['january', 'february', 'april', 'may'] }
        ]
      },
      {
        id: 'fm-3-2',
        prompt: 'Name something you sit on.',
        answers: [
          { text: 'Chair', points: 44, aliases: ['chairs', 'recliner', 'stool'] },
          { text: 'Couch / Sofa', points: 34, aliases: ['couch', 'sofa', 'loveseat'] },
          { text: 'Bed', points: 10, aliases: ['mattress'] },
          { text: 'Bench', points: 7, aliases: ['park bench'] },
          { text: 'Floor / Toilet', points: 5, aliases: ['floor', 'toilet', 'car seat', 'beanbag'] }
        ]
      },
      {
        id: 'fm-3-3',
        prompt: 'Name a kind of cookie.',
        answers: [
          { text: 'Chocolate Chip', points: 51, aliases: ['choc chip', 'chocolate chip cookie'] },
          { text: 'Oreo', points: 16, aliases: ['oreos', 'cookies and cream'] },
          { text: 'Sugar Cookie', points: 12, aliases: ['sugar'] },
          { text: 'Oatmeal Raisin', points: 9, aliases: ['oatmeal'] },
          { text: 'Peanut Butter', points: 7, aliases: ['pb'] },
          { text: 'Snickerdoodle / Gingerbread', points: 5, aliases: ['snickerdoodle', 'gingerbread', 'macaron', 'shortbread'] }
        ]
      },
      {
        id: 'fm-3-4',
        prompt: 'Name something with wheels.',
        answers: [
          { text: 'Car', points: 50, aliases: ['cars', 'truck', 'suv', 'bus'] },
          { text: 'Bicycle', points: 24, aliases: ['bike', 'bicycle', 'motorcycle', 'scooter'] },
          { text: 'Skateboard / Skates', points: 10, aliases: ['skateboard', 'roller skates'] },
          { text: 'Shopping Cart / Wagon', points: 8, aliases: ['shopping cart', 'cart', 'wagon', 'stroller', 'wheelbarrow'] },
          { text: 'Suitcase / Chair', points: 8, aliases: ['suitcase', 'luggage', 'office chair', 'wheelchair', 'train', 'airplane'] }
        ]
      },
      {
        id: 'fm-3-5',
        prompt: 'Name a type of weather.',
        answers: [
          { text: 'Rain', points: 37, aliases: ['rainy', 'raining', 'drizzle'] },
          { text: 'Snow', points: 26, aliases: ['snowy', 'snowing', 'blizzard'] },
          { text: 'Sunny', points: 20, aliases: ['sun', 'sunshine', 'hot', 'clear'] },
          { text: 'Windy / Stormy', points: 12, aliases: ['wind', 'windy', 'storm', 'thunderstorm', 'tornado', 'hurricane'] },
          { text: 'Cloudy / Foggy', points: 5, aliases: ['cloudy', 'clouds', 'fog', 'foggy', 'hail'] }
        ]
      }
    ]
  },
  {
    id: 'fm-set-4',
    name: 'Family Favorites Rapid-Fire',
    questions: [
      {
        id: 'fm-4-1',
        prompt: 'Name a beverage served at a party.',
        answers: [
          { text: 'Soda / Pop', points: 35, aliases: ['soda', 'coke', 'pepsi', 'sprite', 'pop'] },
          { text: 'Beer', points: 24, aliases: ['lager', 'ipa'] },
          { text: 'Wine / Champagne', points: 18, aliases: ['wine', 'champagne', 'prosecco'] },
          { text: 'Punch / Juice', points: 13, aliases: ['punch', 'juice', 'lemonade', 'mocktail', 'cocktail'] },
          { text: 'Water', points: 10, aliases: ['sparkling water', 'seltzer'] }
        ]
      },
      {
        id: 'fm-4-2',
        prompt: 'Name something you find in a school backpack.',
        answers: [
          { text: 'Books / Textbooks', points: 36, aliases: ['books', 'book', 'textbooks'] },
          { text: 'Notebooks / Paper', points: 23, aliases: ['notebooks', 'notebook', 'paper', 'binder', 'folder', 'homework'] },
          { text: 'Pens / Pencils', points: 21, aliases: ['pencils', 'pens', 'pencil case'] },
          { text: 'Lunch / Snacks', points: 10, aliases: ['lunch', 'lunchbox', 'snacks', 'water bottle'] },
          { text: 'Laptop / Calculator', points: 10, aliases: ['laptop', 'chromebook', 'ipad', 'calculator', 'charger'] }
        ]
      },
      {
        id: 'fm-4-3',
        prompt: 'Name a famous cartoon character.',
        answers: [
          { text: 'Mickey Mouse', points: 38, aliases: ['mickey', 'minnie mouse'] },
          { text: 'SpongeBob', points: 25, aliases: ['spongebob squarepants'] },
          { text: 'Bugs Bunny', points: 15, aliases: ['bugs', 'daffy duck'] },
          { text: 'Tom & Jerry / Scooby-Doo', points: 12, aliases: ['tom and jerry', 'tom', 'jerry', 'scooby doo', 'scooby'] },
          { text: 'Homer Simpson / Pikachu', points: 10, aliases: ['homer', 'bart simpson', 'simpsons', 'pikachu', 'donald duck', 'bluey'] }
        ]
      },
      {
        id: 'fm-4-4',
        prompt: 'Name a place where you have to be quiet.',
        answers: [
          { text: 'Library', points: 54, aliases: ['the library'] },
          { text: 'Movie Theater', points: 20, aliases: ['movies', 'cinema', 'theater'] },
          { text: 'Church / Temple', points: 12, aliases: ['church', 'temple', 'mosque', 'synagogue'] },
          { text: 'Hospital', points: 8, aliases: ['doctors office'] },
          { text: 'Classroom / Museum', points: 6, aliases: ['school', 'classroom', 'exam', 'museum', 'baby room'] }
        ]
      },
      {
        id: 'fm-4-5',
        prompt: 'Name something you see in the sky.',
        answers: [
          { text: 'Clouds', points: 36, aliases: ['cloud'] },
          { text: 'Sun', points: 25, aliases: ['the sun', 'sunshine'] },
          { text: 'Stars / Moon', points: 18, aliases: ['stars', 'moon', 'constellations'] },
          { text: 'Birds', points: 11, aliases: ['bird'] },
          { text: 'Airplanes', points: 10, aliases: ['airplane', 'plane', 'planes', 'jet', 'rainbow'] }
        ]
      }
    ]
  }
];
