#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const A1_DIR = path.join(ROOT, 'vocabulary', 'en', 'a1');
const A2_NUMBERS = path.join(ROOT, 'vocabulary', 'en', 'a2', 'numbers.json');
const WRITE = process.argv.includes('--write');
const REPORT_ADDITIONAL = process.argv.includes('--additional');
const TODAY = '2026-12-28';

const DEST = {
  additional: 'additional.json',
  personalBasics: 'personal-information/basics.json',
  personalNationality: 'personal-information/nationality-languages.json',
  personalCountries: 'personal-information/countries.json',
  familyImmediate: 'family/immediate-family.json',
  familyExtended: 'family/extended-family.json',
  peopleAppearance: 'people/appearance.json',
  peopleCharacter: 'people/character.json',
  peopleFeelings: 'people/feelings-emotions.json',
  numbers0: 'numbers/0-9.json',
  numbers10: 'numbers/10-99.json',
  numbersLarge: 'numbers/large-numbers.json',
  numbersMath: 'numbers/mathematics.json',
  numbersOrdinal: 'numbers/ordinal-numbers.json',
  timeClock: 'time/clock-time.json',
  timeDays: 'time/days.json',
  timeMonths: 'time/months-seasons.json',
  timeFrequency: 'time/frequency.json',
  weather: 'weather-nature/weather.json',
  landscape: 'weather-nature/landscape-nature.json',
  colours: 'colours.json',
  shapes: 'shapes.json',
  homeRooms: 'home/rooms.json',
  homeFurniture: 'home/furniture.json',
  homeObjects: 'home/objects.json',
  foodBasics: 'food/basics.json',
  foodFruit: 'food/fruit.json',
  foodVegetables: 'food/vegetables.json',
  foodMeat: 'food/meat-fish.json',
  foodCooking: 'food/cooking-verbs.json',
  clothes: 'clothes/clothes-shoes.json',
  accessories: 'clothes/accessories-jewellery.json',
  materials: 'clothes/materials-patterns.json',
  cityShops: 'city/shops.json',
  cityBuildings: 'city/buildings.json',
  cityTransport: 'city/transport.json',
  cityDirections: 'city/directions.json',
  morning: 'daily-routines/morning-routine.json',
  evening: 'daily-routines/evening-routine.json',
  personalCare: 'daily-routines/personal-care.json',
  chores: 'daily-routines/household-chores.json',
  dailyActivities: 'daily-routines/daily-activities.json',
  schoolSubjects: 'education/school-subjects.json',
  learningMaterials: 'education/learning-materials.json',
  jobs: 'work/jobs.json',
  workplaces: 'work/workplaces.json',
  officeObjects: 'work/office-objects.json',
  workActivities: 'work/basic-work-activities.json',
  bodyParts: 'health/body-parts.json',
  illnesses: 'health/common-illnesses.json',
  medicine: 'health/medicine.json',
  sports: 'hobbies/sports.json',
  hobbies: 'hobbies/hobbies.json',
  technology: 'hobbies/technology.json',
  farmAnimals: 'animals/farm-animals.json',
  wildAnimals: 'animals/wild-animals.json',
  birds: 'animals/birds.json',
  seaAnimals: 'animals/sea-animals.json',
  insects: 'animals/insects.json',
  flowers: 'plants/flowers.json',
  trees: 'plants/trees.json',
  garden: 'plants/garden.json',
  verbs: 'verbs.json',
  prepositionPlace: 'prepositions/place.json',
  prepositionTime: 'prepositions/time.json',
  prepositionMovement: 'prepositions/movement.json',
  questionWords: 'question-words.json',
  pronounPersonal: 'pronouns/personal.json',
  pronounPossessive: 'pronouns/possessive.json',
  pronounDemonstrative: 'pronouns/demonstrative.json',
  pronounReflexive: 'pronouns/reflexive.json',
  pronounIndefinite: 'pronouns/indefinite.json'
};

const ALL_DESTINATIONS = [
  ...Object.values(DEST)
];

function setOf(values) {
  return new Set(values.map((value) => value.toLowerCase()));
}

const PERSONAL_BASICS = setOf([
  'age', 'address', 'first name', 'full name', 'last name', 'surname', 'middle name',
  'family name', 'to be born in', 'to be ... years old', 'to be from ...', 'date of birth',
  'postcode', 'email', 'email address', 'phone number', 'birthday', 'name', 'mr', 'mrs',
  'madam', 'mister', 'sir', 'dr', 'what\'s your name', 'my name is', 'how old are you',
  'i am years old', 'where are you from', 'i\'m from', 'where do you live', 'i live in',
  'what do you do', 'i\'m a teacher'
]);

const PERSONAL_COUNTRIES = setOf([
  'england', 'australia', 'scotland', 'wales', 'ireland', 'france', 'germany', 'spain',
  'italy', 'portugal', 'russia', 'china', 'japan', 'india', 'canada', 'mexico', 'brazil',
  'egypt', 'the usa', 'britain', 'united kingdom', 'united states', 'america', 'europe',
  'asia', 'africa', 'country', 'capital', 'nation'
]);

const PERSONAL_NATIONALITY = setOf([
  'english', 'french', 'spanish', 'german', 'italian', 'chinese', 'japanese', 'russian',
  'arabic', 'american', 'british', 'portuguese', 'canadian', 'australian', 'polish',
  'ukrainian', 'irish', 'swedish', 'norwegian', 'danish', 'finnish', 'belgian', 'dutch',
  'pole', 'irishman', 'swede', 'dane', 'finn', 'dutchman', 'irishwoman', 'dutchwoman',
  'nationality', 'language'
]);

const FAMILY_IMMEDIATE = setOf([
  'family', 'mother', 'father', 'parent', 'son', 'daughter', 'child', 'baby', 'brother',
  'sister', 'husband', 'wife', 'mom', 'mum', 'dad', 'family member', 'twin', 'mama', 'papa',
  'mommy', 'daddy', 'boyfriend', 'girlfriend', 'partner', 'cat', 'dog', 'rabbit', 'pet'
]);

const FAMILY_EXTENDED = setOf([
  'grandmother', 'grandfather', 'grandparent', 'grandson', 'granddaughter', 'aunt', 'uncle',
  'cousin', 'grandma', 'grandpa', 'grandchild', 'niece', 'nephew', 'relative', 'granny',
  'granddad'
]);

const APPEARANCE = setOf([
  'beautiful', 'handsome', 'pretty', 'ugly', 'tall', 'short', 'thin', 'thick', 'huge',
  'large', 'small', 'big', 'young', 'old', 'long', 'wide', 'narrow', 'high', 'far', 'near',
  'front', 'left', 'bright', 'dark', 'wet', 'dry', 'clean', 'dirty', 'hair', 'face', 'body',
  'smile', 'haircut'
]);

const CHARACTER = setOf([
  'friendly', 'funny', 'kind', 'nice', 'quiet', 'noisy', 'strong', 'busy', 'boring',
  'interesting', 'rich', 'poor', 'lazy', 'good', 'bad', 'great', 'fine', 'hard', 'rough',
  'soft', 'smooth', 'safe', 'real', 'true', 'wrong', 'ready', 'free', 'full', 'married',
  'private', 'public', 'modern', 'ancient', 'famous', 'important', 'correct', 'different',
  'difficult', 'easy', 'false', 'similar', 'same', 'normal', 'special', 'usual', 'complete',
  'okay', 'terrible', 'wonderful', 'sure', 'silent', 'favorite', 'incorrect', 'locked',
  'shut', 'main', 'own', 'alive', 'dead', 'fake', 'sick of', 'sorry for'
]);

const FEELINGS = setOf([
  'afraid', 'angry', 'excited', 'happy', 'sad', 'scared', 'surprised', 'shy', 'nervous',
  'calm', 'relaxed', 'proud', 'hungry', 'thirsty', 'worried', 'bored', 'confused', 'feel',
  'in love', 'mood', 'cry', 'worry', 'laugh', 'love', 'sleepy', 'feeling', 'glad', 'hope',
  'wish', 'tired'
]);

const TIME_CLOCK = setOf([
  'second', 'hour', 'noon', 'midnight', 'minute', 'quarter', 'o\'clock', 'half past',
  'quarter past', 'quarter to', 'morning', 'afternoon', 'evening', 'night', 'time'
]);

const TIME_DAYS = setOf([
  'day', 'week', 'weekend', 'weekday', 'monday', 'tuesday', 'wednesday', 'thursday',
  'friday', 'saturday', 'sunday', 'at the weekend', 'on monday', 'every day'
]);

const TIME_MONTHS = setOf([
  'month', 'season', 'calendar', 'date', 'january', 'february', 'march', 'april', 'may',
  'june', 'july', 'august', 'september', 'october', 'november', 'december', 'spring',
  'summer', 'autumn', 'winter', 'fall', 'in april', 'in summer', 'in the summer'
]);

const TIME_FREQUENCY = setOf([
  'soon', 'for a long time', 'for a moment', 'for the first time', 'tonight', 'now', 'then',
  'today', 'tomorrow', 'yesterday', 'later', 'holiday', 'year', 'ago', 'past', 'future',
  'present', 'start', 'end', 'at the beginning of', 'at the end', 'for many years',
  'next', 'always', 'usually', 'often', 'sometimes', 'never', 'again', 'early', 'late'
]);

const WEATHER = setOf([
  'rain', 'snow', 'weather', 'moon', 'cloud', 'sky', 'sun', 'star', 'wind', 'humidity',
  'temperature', 'degree', 'climate', 'hot', 'cold', 'warm', 'cool', 'sunny', 'rainy',
  'cloudy', 'windy', 'snowy', 'die down', 'set in', 'dog days'
]);

const LANDSCAPE = setOf([
  'stone', 'mountain', 'hill', 'river', 'lake', 'sea', 'beach', 'island', 'rock', 'surf',
  'continent', 'border', 'ground', 'field', 'thunder', 'earthquake', 'drought', 'wildlife',
  'species', 'environment', 'pollution', 'recycle'
]);

const HOME_ROOMS = setOf([
  'sitting room', 'balcony', 'ceiling', 'garage', 'living room', 'roof', 'stairs',
  'bathroom', 'bedroom', 'dining room', 'door', 'floor', 'room', 'wall', 'window',
  'kitchen', 'in bed', 'on the floor'
]);

const HOME_FURNITURE = setOf([
  'bed', 'blanket', 'bedside table', 'chest of drawers', 'wardrobe', 'closet', 'chair',
  'table', 'coffee table', 'desk', 'bookshelf', 'couch', 'sofa', 'shelf', 'rug', 'carpet',
  'curtain', 'drapes', 'seat', 'lamp', 'clock', 'bin', 'cupboard', 'pillow', 'sheet'
]);

const HOME_OBJECTS = setOf([
  'shower', 'toilet', 'bowl', 'faucet', 'fire alarm', 'fork', 'freezer', 'glass', 'key',
  'lock', 'machine', 'napkin', 'serviette', 'pan', 'plate', 'pot', 'sink', 'soap', 'spoon',
  'tap', 'toothbrush', 'broom', 'bucket', 'bathtub', 'cooker', 'fridge', 'microwave', 'oven',
  'refrigerator', 'stove', 'light', 'cleaning', 'washing', 'tidy', 'moving', 'dining',
  'living', 'unplug', 'leave on', 'box', 'mirror', 'knife', 'bottle', 'basket', 'candle',
  'lighter', 'scissors', 'rope', 'string', 'tape', 'glue', 'bell', 'lunchbox', 'stuff',
  'trolley', 'plastic bag'
]);

const FOOD_BASICS = setOf([
  'fizzy drink', 'cup', 'shake', 'café', 'ice', 'cake', 'water', 'salt', 'food', 'bill',
  'order', 'drink', 'breakfast', 'lunch', 'dinner', 'meal', 'snack', 'bread', 'butter',
  'cheese', 'egg', 'milk', 'rice', 'pasta', 'soup', 'salad', 'sandwich', 'sugar', 'pepper',
  'oil', 'juice', 'tea', 'coffee', 'wine', 'beer', 'biscuit', 'cookie', 'chocolate', 'sweet',
  'sour', 'dessert', 'cream', 'delicious', 'tasty', 'salty', 'spicy', 'soda', 'coke',
  'hamburger', 'yogurt', 'bar', 'no meat', 'no sugar', 'sparkling water', 'still water',
  'to go', 'fresh', 'cereal', 'flour', 'check', 'takeaway', 'taste', 'yoghurt', 'ice cream',
  'pizza', 'burger', 'chips', 'cola', 'honey', 'noodles', 'soft drink', 'french fries',
  'menu', 'recipe', 'for lunch'
]);

const FOOD_FRUIT = setOf([
  'fruit', 'apple', 'banana', 'lemon', 'grape', 'strawberry', 'orange'
]);

const FOOD_VEGETABLES = setOf([
  'vegetable', 'potato', 'tomato', 'onion', 'carrot', 'cucumber', 'garlic'
]);

const FOOD_MEAT = setOf(['meat', 'beef', 'pork']);

const FOOD_COOKING = setOf([
  'cook', 'eat', 'drank', 'eaten', 'taste', 'bake', 'fry', 'boil', 'roast', 'pour', 'stir',
  'order'
]);

const CLOTHES = setOf([
  'pajamas', 'clothing', 'swimsuit', 'apron', 'dressing gown', 'bathrobe', 'dress', 'clothes',
  'shirt', 't-shirt', 'trousers', 'pants', 'jeans', 'skirt', 'jacket', 'coat', 'sweater',
  'jumper', 'hat', 'cap', 'scarf', 'pyjamas', 'underwear', 'hoodie', 'raincoat', 'suit',
  'uniform', 'sandals', 'shorts', 'watch', 'belt', 'handbag', 'ring', 'necklace', 'tie',
  'ribbon', 'jewelry', 'jewellery'
]);

const ACCESSORIES = setOf([
  'jewelry', 'jewellery', 'tie', 'ribbon', 'belt', 'watch', 'handbag', 'ring', 'necklace',
  'scarf', 'hat', 'cap', 'umbrella', 'suitcase', 'bag', 'glasses', 'sunglasses', 'wallet',
  'purse'
]);

const MATERIALS = setOf(['plastic', 'metal', 'cotton', 'wool', 'leather', 'gold', 'silver']);

const CITY_SHOPS = setOf([
  'supermarket', 'receipt', 'cash', 'coin', 'note', 'bill', 'bank', 'price', 'cost', 'buy',
  'spend', 'shopping', 'store', 'market', 'stand', 'card', 'credit card', 'discount', 'sale',
  'dollar', 'euro', 'banknote', 'online', 'customer', 'brand', 'department', 'mall', 'cheap',
  'expensive', 'send back', 'half-price', 'buy a lemon', 'a steal', 'cost a fortune',
  'sell out', 'throw in', 'commission', 'vat', 'online marketplace', 'café', 'restaurant',
  'menu', 'waiter', 'check', 'recipe', 'takeaway'
]);

const CITY_BUILDINGS = setOf([
  'apartment building', 'building', 'apartment', 'flat', 'home', 'house', 'block of flats',
  'airport', 'hotel', 'town', 'village', 'street', 'road', 'museum', 'church', 'station',
  'bus stop', 'train station', 'factory', 'pharmacy', 'park', 'zoo', 'cinema', 'theatre',
  'playground', 'pool', 'post', 'neighbourhood', 'city', 'town centre', 'school', 'college',
  'university', 'library', 'office', 'company', 'police station', 'shop', 'barbershop',
  'refinery', 'coworking', 'meeting', 'plant', 'theater', 'movie theater', 'swimming pool',
  'hall', 'post office', 'bridge'
]);

const CITY_TRANSPORT = setOf([
  'metro', 'train', 'trip', 'journey', 'bus', 'subway', 'motorcycle', 'lorry', 'underground',
  'motorway', 'freeway', 'public transport', 'harbour', 'on board', 'anchor', 'deck',
  'anchorage', 'overcrowded', 'motorbike', 'truck', 'traffic light', 'way', 'on foot', 'leave',
  'passport', 'mail', 'on the beach', 'stop', 'car', 'plane', 'airplane', 'bicycle', 'bike',
  'taxi', 'boat', 'ship', 'ticket', 'travel', 'tram', 'cab', 'aeroplane'
]);

const CITY_DIRECTIONS = setOf([
  'here', 'left', 'right', 'corner', 'forward', 'ahead', 'backward', 'indoors', 'outdoors',
  'beside', 'centre', 'center', 'where is', 'how do i get to', 'it\'s near', 'it\'s far',
  'i\'m lost', 'straight ahead', 'turn left', 'turn right', 'go straight', 'outside', 'between',
  'inside', 'above', 'below', 'among', 'everywhere', 'somewhere', 'nowhere', 'anywhere',
  'top', 'bottom', 'edge', 'north', 'south', 'east', 'west', 'in the centre', 'in the country',
  'in the north', 'in the street', 'in town', 'around the world', 'come from', 'sign', 'map',
  'compass'
]);

const DAILY_MORNING = setOf([
  'get dressed', 'have breakfast', 'go to school', 'go to work', 'wake', 'get up', 'morning',
  'breakfast', 'shave', 'comb', 'dress', 'toothbrush', 'toothpaste', 'shampoo', 'sunscreen',
  'haircut'
]);

const DAILY_EVENING = setOf([
  'go to bed', 'have dinner', 'take a nap', 'night', 'evening', 'sleep', 'bed', 'bedtime',
  'watch tv', 'read', 'relax', 'rest'
]);

const PERSONAL_CARE = setOf([
  'brush', 'shower', 'bathe', 'haircut', 'sunscreen', 'shampoo', 'toilet paper', 'toothpaste',
  'sleep', 'wash', 'clean', 'brush teeth', 'shave', 'comb', 'toothbrush', 'soap', 'towel',
  'bathroom', 'toilet', 'bath', 'hair', 'face', 'body', 'razor'
]);

const HOUSEHOLD_CHORES = setOf([
  'wash', 'clean', 'hang', 'water', 'fold', 'sweep', 'mop', 'paint', 'decorate', 'tidy',
  'clean the house', 'do the laundry', 'wash the dishes'
]);

const SCHOOL_SUBJECTS = setOf([
  'math', 'maths', 'music', 'science', 'art', 'geography', 'mathematics', 'history'
]);

const LEARNING_MATERIALS = setOf([
  'word', 'page', 'crayon', 'sticker', 'storybook', 'course', 'classmate', 'rubber', 'school',
  'college', 'university', 'library', 'class', 'book', 'sentence', 'subject', 'exam', 'test',
  'homework', 'paper', 'classroom', 'lesson', 'pen', 'pencil', 'notebook', 'board', 'eraser',
  'ruler', 'pupil', 'question', 'backpack', 'whiteboard', 'rucksack', 'paragraph', 'answer',
  'in class', 'raise your hand', 'be quiet', 'repeat after me', 'newspaper', 'magazine',
  'study'
]);

const JOBS = setOf([
  'actor', 'actress', 'artist', 'boss', 'builder', 'businessman', 'businesswoman', 'chef',
  'cleaner', 'dentist', 'driver', 'employee', 'engineer', 'farmer', 'firefighter',
  'hairdresser', 'job', 'lawyer', 'manager', 'nurse', 'police', 'police officer', 'secretary',
  'shop assistant', 'shopkeeper', 'student', 'teacher', 'waiter', 'worker', 'assistant',
  'business', 'colleague', 'officer', 'fireman', 'policeman', 'salesperson', 'cop',
  'interviewer', 'spy', 'smith'
]);

const WORKPLACE = setOf([
  'company', 'office', 'school', 'shop', 'restaurant', 'police station', 'meeting', 'plant',
  'coworking', 'barbershop', 'refinery'
]);

const OFFICE_OBJECTS = setOf([
  'paper', 'pen', 'computer', 'printer', 'phone', 'file', 'folder', 'desk', 'chair',
  'calendar', 'notebook', 'book', 'document', 'email', 'message', 'report', 'letter',
  'envelope', 'copy', 'stamp', 'telephone'
]);

const HEALTH_BODY = setOf([
  'eye', 'hand', 'head', 'back', 'ear', 'nose', 'mouth', 'tooth', 'neck', 'shoulder', 'arm',
  'finger', 'thumb', 'chest', 'stomach', 'leg', 'knee', 'foot', 'toe', 'skin', 'bone',
  'heart', 'elbow', 'blood'
]);

const HEALTH_ILLNESS = setOf([
  'sick', 'ill', 'pain', 'hurt', 'cough', 'flu', 'headache', 'tired'
]);

const HEALTH_MEDICINE = setOf([
  'doctor', 'nurse', 'hospital', 'medicine', 'pill', 'chemist', 'diet', 'emergency', 'x-ray',
  'smoking', 'healthy'
]);

const SPORTS = setOf([
  'sport', 'football', 'soccer', 'basketball', 'tennis', 'swimming', 'running', 'player',
  'race', 'gym', 'volleyball', 'yoga', 'cycling', 'baseball', 'walking', 'run', 'swim',
  'climb', 'slide', 'swing', 'bat', 'beat', 'bounce', 'olympics', 'exercise'
]);

const HOBBIES = setOf([
  'travelling', 'opera', 'park', 'zoo', 'cinema', 'theatre', 'pool', 'playground', 'play',
  'vacation', 'party', 'paint', 'game', 'song', 'reading', 'singing', 'gaming', 'show',
  'on television', 'cartoon', 'doll', 'toy', 'ball', 'teddy bear', 'drawing', 'sing', 'dance',
  'dancing', 'movie', 'film', 'photography', 'gardening', 'cooking', 'hobby', 'fun',
  'traveling'
]);

const TECHNOLOGY = setOf([
  'email', 'phone', 'text', 'log off', 'social media platform', 'social network',
  'technical support', 'scroll', 'emoji', 'qr code', 'gif', 'message board', 'telephone',
  'mobile', 'radio', 'wi-fi', 'game console', 'computer game', 'headphones', 'cell phone',
  'website', 'app', 'printer', 'mobile phone', 'cd player', 'call', 'internet', 'password',
  'message', 'picture', 'photo', 'smartphone', 'computer', 'laptop', 'tablet', 'television',
  'tv', 'camera', 'video', 'screen', 'button', 'chat', 'keyboard', 'battery', 'charger',
  'cable', 'wire'
]);

const FARM_ANIMALS = setOf([
  'hen', 'cow', 'horse', 'pig', 'sheep', 'chicken', 'duck', 'goat'
]);

const WILD_ANIMALS = setOf(['elephant', 'lion', 'tiger', 'bear', 'monkey', 'snake', 'mouse', 'frog']);

const BIRDS = setOf(['bird']);
const SEA_ANIMALS = setOf(['fish']);
const INSECTS = setOf(['insect', 'fly', 'spider', 'bee', 'butterfly', 'ant']);

const FLOWERS = setOf(['flower', 'lily', 'rose']);
const TREES = setOf(['tree', 'forest', 'leaf']);
const GARDEN = setOf(['garden', 'plant', 'grass', 'waste']);

const QUESTION_WORDS = setOf([
  'what', 'when', 'how', 'where', 'why', 'which', 'whose', 'who', 'whom', 'how much',
  'how many', 'how old', 'how far', 'how long', 'how often', 'what time is it',
  'do you speak english', 'can you repeat that please', 'can you speak slowly please',
  'how do you say in english', 'what does mean', 'what do you do', 'what\'s your name'
]);

const PRONOUN_PERSONAL = setOf([
  'it', 'i', 'he', 'she', 'we', 'they', 'him', 'her', 'us', 'them', 'me', 'you', 'there',
  'he or she'
]);

const PRONOUN_POSSESSIVE = setOf([
  'my', 'its', 'his', 'our', 'their', 'mine', 'yours', 'hers', 'ours', 'theirs', 'your',
  'her'
]);

const PRONOUN_DEMONSTRATIVE = setOf(['this', 'that', 'these', 'those', 'this is']);

const PRONOUN_REFLEXIVE = setOf(['myself', 'himself', 'herself', 'each other']);

const PRONOUN_INDEFINITE = setOf([
  'someone', 'somebody', 'anyone', 'anybody', 'no-one', 'nobody', 'everyone', 'everybody',
  'something', 'anything', 'nothing', 'everything', 'all', 'no', 'other', 'no one'
]);

const PREPOSITION_PLACE = setOf([
  'of', 'under', 'at', 'about', 'behind', 'next to', 'without', 'front', 'next', 'near',
  'in front of', 'far from', 'on', 'apart from', 'except for', 'instead of', 'hence', 'with',
  'by', 'in', 'above', 'below', 'among', 'between', 'inside', 'outside', 'top', 'bottom',
  'edge', 'beside', 'centre', 'center'
]);

const PREPOSITION_TIME = setOf(['after', 'before', 'during', 'since', 'until', 'ago', 'for']);

const PREPOSITION_MOVEMENT = setOf([
  'out', 'from', 'across', 'into', 'over', 'through', 'onto', 'away', 'around', 'along',
  'to', 'up', 'down', 'back', 'off', 'forward', 'ahead', 'backward', 'indoors', 'outdoors',
  'straight', 'out of'
]);

const VERBS = setOf([
  'try', 'catch', 'hold', 'throw', 'want', 'need', 'love', 'hate', 'buy', 'pay', 'open',
  'answer', 'arrive', 'ask', 'begin', 'born', 'break', 'call', 'choose', 'click', 'come',
  'go', 'take', 'put', 'try', 'end', 'name', 'telephone', 'thank', 'understand', 'like',
  'prefer', 'repeat', 'wish', 'welcome', 'be', 'have', 'do', 'can', 'could', 'should',
  'must', 'cannot', 'take care of', 'practice', 'question', 'interest', 'adore', 'hope',
  'date', 'match', 'light', 'lock', 'unlock', 'repair', 'fix', 'make', 'get', 'write',
  'draw', 'listen to', 'look at', 'mean', 'agree with', 'disagree with', 'come in',
  'hurry up', 'look out', 'watch out', 'let me see', 'see you', 'let\'s go', 'wait a minute',
  'be careful', 'work', 'exercise', 'run', 'swim', 'climb', 'bat', 'beat', 'bounce',
  'call', 'text', 'chat', 'log off', 'scroll', 'drive', 'ride', 'walk', 'visit', 'go away',
  'send back', 'sell out', 'throw in', 'spend', 'finish', 'hurry', 'cross', 'let', 'lose',
  'score', 'win', 'sound', 'hug'
]);

const WORD_DESTINATIONS = new Map();

function addWords(destination, words) {
  for (const word of words) WORD_DESTINATIONS.set(word.toLowerCase(), destination);
}

addWords(DEST.personalBasics, PERSONAL_BASICS);
addWords(DEST.personalCountries, PERSONAL_COUNTRIES);
addWords(DEST.personalNationality, PERSONAL_NATIONALITY);
addWords(DEST.familyImmediate, FAMILY_IMMEDIATE);
addWords(DEST.familyExtended, FAMILY_EXTENDED);
addWords(DEST.peopleAppearance, APPEARANCE);
addWords(DEST.peopleCharacter, CHARACTER);
addWords(DEST.peopleFeelings, FEELINGS);
addWords(DEST.timeClock, TIME_CLOCK);
addWords(DEST.timeDays, TIME_DAYS);
addWords(DEST.timeMonths, TIME_MONTHS);
addWords(DEST.timeFrequency, TIME_FREQUENCY);
addWords(DEST.weather, WEATHER);
addWords(DEST.landscape, LANDSCAPE);
addWords(DEST.homeRooms, HOME_ROOMS);
addWords(DEST.homeFurniture, HOME_FURNITURE);
addWords(DEST.homeObjects, HOME_OBJECTS);
addWords(DEST.foodBasics, FOOD_BASICS);
addWords(DEST.foodFruit, FOOD_FRUIT);
addWords(DEST.foodVegetables, FOOD_VEGETABLES);
addWords(DEST.foodMeat, FOOD_MEAT);
addWords(DEST.foodCooking, FOOD_COOKING);
addWords(DEST.clothes, CLOTHES);
addWords(DEST.accessories, ACCESSORIES);
addWords(DEST.materials, MATERIALS);
addWords(DEST.cityShops, CITY_SHOPS);
addWords(DEST.cityBuildings, CITY_BUILDINGS);
addWords(DEST.cityTransport, CITY_TRANSPORT);
addWords(DEST.cityDirections, CITY_DIRECTIONS);
addWords(DEST.morning, DAILY_MORNING);
addWords(DEST.evening, DAILY_EVENING);
addWords(DEST.personalCare, PERSONAL_CARE);
addWords(DEST.chores, HOUSEHOLD_CHORES);
addWords(DEST.schoolSubjects, SCHOOL_SUBJECTS);
addWords(DEST.learningMaterials, LEARNING_MATERIALS);
addWords(DEST.jobs, JOBS);
addWords(DEST.workplaces, WORKPLACE);
addWords(DEST.officeObjects, OFFICE_OBJECTS);
addWords(DEST.bodyParts, HEALTH_BODY);
addWords(DEST.illnesses, HEALTH_ILLNESS);
addWords(DEST.medicine, HEALTH_MEDICINE);
addWords(DEST.sports, SPORTS);
addWords(DEST.hobbies, HOBBIES);
addWords(DEST.technology, TECHNOLOGY);
addWords(DEST.farmAnimals, FARM_ANIMALS);
addWords(DEST.wildAnimals, WILD_ANIMALS);
addWords(DEST.birds, BIRDS);
addWords(DEST.seaAnimals, SEA_ANIMALS);
addWords(DEST.insects, INSECTS);
addWords(DEST.flowers, FLOWERS);
addWords(DEST.trees, TREES);
addWords(DEST.garden, GARDEN);
addWords(DEST.questionWords, QUESTION_WORDS);
addWords(DEST.pronounPersonal, PRONOUN_PERSONAL);
addWords(DEST.pronounPossessive, PRONOUN_POSSESSIVE);
addWords(DEST.pronounDemonstrative, PRONOUN_DEMONSTRATIVE);
addWords(DEST.pronounReflexive, PRONOUN_REFLEXIVE);
addWords(DEST.pronounIndefinite, PRONOUN_INDEFINITE);
addWords(DEST.prepositionPlace, PREPOSITION_PLACE);
addWords(DEST.prepositionTime, PREPOSITION_TIME);
addWords(DEST.prepositionMovement, PREPOSITION_MOVEMENT);
addWords(DEST.verbs, VERBS);

const ID_DESTINATIONS = new Map([
  ['en:orange:adjective', DEST.colours],
  ['en:orange:noun', DEST.foodFruit],
  ['en:light:noun', DEST.colours],
  ['en:dark:noun', DEST.colours],
  ['en:gold:noun', DEST.colours],
  ['en:silver:noun', DEST.colours],
  ['en:work:noun', DEST.workActivities],
  ['en:work:verb', DEST.workActivities],
  ['en:name:noun', DEST.personalBasics],
  ['en:name:verb', DEST.verbs],
  ['en:date:noun', DEST.timeMonths],
  ['en:date:verb', DEST.verbs],
  ['en:watch:noun', DEST.accessories],
  ['en:wear:noun', DEST.clothes],
  ['en:try:verb', DEST.verbs],
  ['en:put:verb', DEST.verbs],
  ['en:in:preposition', DEST.prepositionPlace],
  ['en:on:preposition', DEST.prepositionPlace],
  ['en:off:preposition', DEST.prepositionMovement],
  ['en:to:preposition', DEST.prepositionMovement],
  ['en:to:particle', DEST.prepositionMovement],
  ['en:me:pronoun', DEST.pronounPersonal],
  ['en:it:pronoun', DEST.pronounPersonal],
  ['en:that:pronoun', DEST.pronounDemonstrative],
  ['en:that:determiner', DEST.pronounDemonstrative],
  ['en:this:pronoun', DEST.pronounDemonstrative],
  ['en:this:determiner', DEST.pronounDemonstrative],
  ['en:what:pronoun', DEST.questionWords],
  ['en:what:determiner', DEST.questionWords],
  ['en:when:pronoun', DEST.questionWords],
  ['en:when:adverb', DEST.questionWords],
  ['en:how:adverb', DEST.questionWords],
  ['en:where:adverb', DEST.questionWords],
  ['en:why:adverb', DEST.questionWords],
  ['en:which:pronoun', DEST.questionWords],
  ['en:whose:pronoun', DEST.questionWords],
  ['en:who:pronoun', DEST.questionWords],
  ['en:whom:pronoun', DEST.questionWords],
  ['en:my:pronoun', DEST.pronounPossessive],
  ['en:my:determiner', DEST.pronounPossessive],
  ['en:its:pronoun', DEST.pronounPossessive],
  ['en:his:pronoun', DEST.pronounPossessive],
  ['en:his:determiner', DEST.pronounPossessive],
  ['en:her:pronoun', DEST.pronounPossessive],
  ['en:her:determiner', DEST.pronounPossessive],
  ['en:our:pronoun', DEST.pronounPossessive],
  ['en:our:determiner', DEST.pronounPossessive],
  ['en:their:pronoun', DEST.pronounPossessive],
  ['en:their:determiner', DEST.pronounPossessive],
  ['en:all:determiner', DEST.pronounIndefinite],
  ['en:no:determiner', DEST.pronounIndefinite],
  ['en:each-other:pronoun', DEST.pronounReflexive],
  ['en:he-or-she:phrase', DEST.pronounPersonal],
  ['en:his-or-her:phrase', DEST.pronounPossessive],
  ['en:this-is:phrase', DEST.pronounDemonstrative],
  ['en:in-bed:phrase', DEST.homeRooms],
  ['en:on-the-floor:phrase', DEST.homeRooms],
  ['en:pillow:noun', DEST.homeFurniture],
  ['en:sheet:noun', DEST.homeFurniture],
  ['en:razor:noun', DEST.personalCare],
  ['en:box:noun', DEST.homeObjects],
  ['en:mirror:noun', DEST.homeObjects],
  ['en:knife:noun', DEST.homeObjects],
  ['en:bottle:noun', DEST.homeObjects],
  ['en:basket:noun', DEST.homeObjects],
  ['en:candle:noun', DEST.homeObjects],
  ['en:lighter:noun', DEST.homeObjects],
  ['en:scissors:noun', DEST.homeObjects],
  ['en:rope:noun', DEST.homeObjects],
  ['en:string:noun', DEST.homeObjects],
  ['en:tape:noun', DEST.homeObjects],
  ['en:glue:noun', DEST.homeObjects],
  ['en:bell:noun', DEST.homeObjects],
  ['en:lunchbox:noun', DEST.homeObjects],
  ['en:stuff:noun', DEST.homeObjects],
  ['en:trolley:noun', DEST.homeObjects],
  ['en:plastic-bag:noun', DEST.homeObjects],
  ['en:newspaper:noun', DEST.learningMaterials],
  ['en:magazine:noun', DEST.learningMaterials],
  ['en:study:noun', DEST.learningMaterials],
  ['en:sign:noun', DEST.cityDirections],
  ['en:map:noun', DEST.cityDirections],
  ['en:compass:noun', DEST.cityDirections],
  ['en:umbrella:noun', DEST.accessories],
  ['en:suitcase:noun', DEST.accessories],
  ['en:bag:noun', DEST.accessories],
  ['en:glasses:noun', DEST.accessories],
  ['en:sunglasses:noun', DEST.accessories],
  ['en:wallet:noun', DEST.accessories],
  ['en:purse:noun', DEST.accessories],
  ['en:weight:noun', DEST.numbersMath],
  ['en:theater:noun', DEST.cityBuildings],
  ['en:movie-theater:noun', DEST.cityBuildings],
  ['en:swimming-pool:noun', DEST.cityBuildings],
  ['en:hall:noun', DEST.cityBuildings],
  ['en:post-office:noun', DEST.cityBuildings],
  ['en:bridge:noun', DEST.cityBuildings],
  ['en:station:noun', DEST.cityBuildings],
  ['en:park:noun', DEST.cityBuildings],
  ['en:cinema:noun', DEST.cityBuildings],
  ['en:theatre:noun', DEST.cityBuildings],
  ['en:zoo:noun', DEST.cityBuildings],
  ['en:playground:noun', DEST.cityBuildings],
  ['en:pool:noun', DEST.cityBuildings],
  ['en:stop:noun', DEST.cityTransport],
  ['en:car:noun', DEST.cityTransport],
  ['en:plane:noun', DEST.cityTransport],
  ['en:airplane:noun', DEST.cityTransport],
  ['en:bicycle:noun', DEST.cityTransport],
  ['en:bike:noun', DEST.cityTransport],
  ['en:taxi:noun', DEST.cityTransport],
  ['en:boat:noun', DEST.cityTransport],
  ['en:ship:noun', DEST.cityTransport],
  ['en:ticket:noun', DEST.cityTransport],
  ['en:travel:noun', DEST.cityTransport],
  ['en:tram:noun', DEST.cityTransport],
  ['en:cab:noun', DEST.cityTransport],
  ['en:aeroplane:noun', DEST.cityTransport],
  ['en:year:noun', DEST.timeMonths],
  ['en:second:number', DEST.numbersOrdinal],
  ['en:at-the-weekend:phrase', DEST.timeDays],
  ['en:in-april:phrase', DEST.timeMonths],
  ['en:in-summer:phrase', DEST.timeMonths],
  ['en:in-the-summer:phrase', DEST.timeMonths],
  ['en:on-monday:phrase', DEST.timeDays],
  ['en:in-the-morning:phrase', DEST.timeClock],
  ['en:at-the-beginning-of:phrase', DEST.timeFrequency],
  ['en:at-the-end:phrase', DEST.timeFrequency],
  ['en:for-many-years:phrase', DEST.timeFrequency],
  ['en:for-a-long-time:phrase', DEST.timeFrequency],
  ['en:for-a-moment:phrase', DEST.timeFrequency],
  ['en:for-the-first-time:phrase', DEST.timeFrequency],
  ['en:at-school:phrase', DEST.learningMaterials],
  ['en:at-university:phrase', DEST.learningMaterials],
  ['en:in-school:phrase', DEST.learningMaterials],
  ['en:agree-with:phrase', DEST.verbs],
  ['en:disagree-with:phrase', DEST.verbs],
  ['en:listen-to:phrasal_verb', DEST.verbs],
  ['en:look-at:phrasal_verb', DEST.verbs],
  ['en:come-in:phrasal_verb', DEST.verbs],
  ['en:go-away:phrase', DEST.dailyActivities],
  ['en:visit:verb', DEST.dailyActivities],
  ['en:come-home:phrase', DEST.dailyActivities],
  ['en:do-the-shopping:phrase', DEST.dailyActivities],
  ['en:get-dressed:phrase', DEST.morning],
  ['en:go-to-bed:phrase', DEST.evening],
  ['en:go-to-school:phrase', DEST.morning],
  ['en:go-to-work:phrase', DEST.morning],
  ['en:have-breakfast:phrase', DEST.morning],
  ['en:have-dinner:phrase', DEST.evening],
  ['en:take-a-shower:phrase', DEST.personalCare],
  ['en:watch-tv:phrase', DEST.evening],
  ['en:brush-teeth:phrase', DEST.morning],
  ['en:clean-the-house:phrase', DEST.chores],
  ['en:cook-dinner:phrase', DEST.foodCooking],
  ['en:do-the-laundry:phrase', DEST.chores],
  ['en:have-lunch:phrase', DEST.dailyActivities],
  ['en:take-a-nap:phrase', DEST.evening],
  ['en:walk-the-dog:phrase', DEST.dailyActivities],
  ['en:wash-the-dishes:phrase', DEST.chores],
  ['en:take-care-of:verb', DEST.verbs],
  ['en:food:phrase', DEST.foodBasics],
  ['en:teacher:noun', DEST.jobs],
  ['en:student:noun', DEST.jobs],
  ['en:school:noun', DEST.workplaces],
  ['en:college:noun', DEST.workplaces],
  ['en:university:noun', DEST.workplaces],
  ['en:library:noun', DEST.workplaces],
  ['en:office:noun', DEST.workplaces],
  ['en:company:noun', DEST.workplaces],
  ['en:shop:noun', DEST.workplaces],
  ['en:restaurant:noun', DEST.workplaces],
  ['en:police-station:noun', DEST.workplaces],
  ['en:meeting:noun', DEST.workplaces],
  ['en:plant:noun', DEST.workplaces],
  ['en:coworking:noun', DEST.workplaces],
  ['en:barbershop:noun', DEST.workplaces],
  ['en:refinery:noun', DEST.workplaces]
]);

function normalizeWord(entry) {
  return String(entry.word || '').toLowerCase().replace(/[’‘]/g, '\'').trim();
}

function entryPos(entry) {
  return entry.pos || entry.form || '';
}

function isVerb(entry) {
  return ['verb', 'phrasal_verb'].includes(entryPos(entry));
}

function wordDestination(entry) {
  const word = normalizeWord(entry);
  if (WORD_DESTINATIONS.has(word)) return WORD_DESTINATIONS.get(word);
  return null;
}

function pairDestination(entry) {
  const pair = `${entry.theme}/${entry.sub_theme}`;
  const word = normalizeWord(entry);

  if (pair.startsWith('actions/')) return DEST.verbs;
  if (pair.startsWith('activities/')) {
    if (pair === 'activities/daily_life') return DEST.dailyActivities;
    if (pair === 'activities/daily_routines') return isVerb(entry) ? DEST.verbs : DEST.dailyActivities;
    if (pair === 'activities/events') return DEST.additional;
    if (pair === 'activities/general') return isVerb(entry) ? DEST.verbs : DEST.dailyActivities;
    if (pair === 'activities/hobbies') return DEST.hobbies;
    if (pair === 'activities/social_interaction') return DEST.additional;
  }
  if (pair === 'animals/farm_animals') return DEST.farmAnimals;
  if (pair === 'animals/general') {
    if (FARM_ANIMALS.has(word)) return DEST.farmAnimals;
    if (WILD_ANIMALS.has(word)) return DEST.wildAnimals;
    if (BIRDS.has(word)) return DEST.birds;
    if (SEA_ANIMALS.has(word)) return DEST.seaAnimals;
    if (FAMILY_IMMEDIATE.has(word)) return DEST.familyImmediate;
    return DEST.additional;
  }
  if (pair === 'animals/insects') return DEST.insects;
  if (pair === 'body/fitness_hygiene') return DEST.personalCare;
  if (pair.startsWith('clothing/')) {
    if (ACCESSORIES.has(word)) return DEST.accessories;
    if (CLOTHES.has(word)) return DEST.clothes;
    if (isVerb(entry)) return DEST.verbs;
    return DEST.additional;
  }
  if (pair.startsWith('colors/')) return DEST.colours;
  if (pair === 'communication/personal_info') return DEST.personalBasics;
  if (pair === 'communication/general') {
    if (isVerb(entry)) return DEST.verbs;
    if (PRONOUN_PERSONAL.has(word)) return DEST.pronounPersonal;
    if (QUESTION_WORDS.has(word)) return DEST.questionWords;
    return DEST.additional;
  }
  if (pair === 'communication/greetings' || pair === 'communication/courtesy' || pair === 'communication/social_expressions') {
    if (isVerb(entry)) return DEST.verbs;
    if (PERSONAL_BASICS.has(word)) return DEST.personalBasics;
    if (QUESTION_WORDS.has(word)) return DEST.questionWords;
    return DEST.additional;
  }
  if (pair === 'descriptors/general') {
    if (APPEARANCE.has(word)) return DEST.peopleAppearance;
    if (CHARACTER.has(word)) return DEST.peopleCharacter;
    if (FEELINGS.has(word)) return DEST.peopleFeelings;
    if (SHAPE_WORDS.has(word)) return DEST.shapes;
    return DEST.additional;
  }
  if (pair === 'descriptors/physical_appearance') return DEST.peopleAppearance;
  if (pair === 'descriptors/quality_condition') {
    if (isVerb(entry)) return DEST.verbs;
    if (FEELINGS.has(word)) return DEST.peopleFeelings;
    return DEST.additional;
  }
  if (pair === 'descriptors/size_dimension') {
    if (word === 'few') return DEST.numbersMath;
    if (APPEARANCE.has(word)) return DEST.peopleAppearance;
    return DEST.additional;
  }
  if (pair.startsWith('education/')) {
    if (isVerb(entry)) return DEST.verbs;
    if (SCHOOL_SUBJECTS.has(word)) return DEST.schoolSubjects;
    if (LEARNING_MATERIALS.has(word)) return DEST.learningMaterials;
    return DEST.additional;
  }
  if (pair.startsWith('emotions/')) {
    if (isVerb(entry)) return DEST.verbs;
    return DEST.peopleFeelings;
  }
  if (pair.startsWith('family/')) {
    if (isVerb(entry)) return DEST.verbs;
    if (FAMILY_IMMEDIATE.has(word)) return DEST.familyImmediate;
    if (FAMILY_EXTENDED.has(word)) return DEST.familyExtended;
    if (PERSONAL_BASICS.has(word)) return DEST.personalBasics;
    return DEST.additional;
  }
  if (pair.startsWith('food/')) {
    if (FOOD_COOKING.has(word)) return DEST.foodCooking;
    if (FOOD_FRUIT.has(word)) return DEST.foodFruit;
    if (FOOD_VEGETABLES.has(word)) return DEST.foodVegetables;
    if (FOOD_MEAT.has(word)) return DEST.foodMeat;
    if (FOOD_BASICS.has(word)) return DEST.foodBasics;
    return DEST.additional;
  }
  if (pair.startsWith('general/')) return DEST.additional;
  if (pair.startsWith('geography/')) {
    if (PERSONAL_COUNTRIES.has(word)) return DEST.personalCountries;
    if (PERSONAL_NATIONALITY.has(word)) return DEST.personalNationality;
    if (CITY_DIRECTIONS.has(word)) return DEST.cityDirections;
    if (LANDSCAPE.has(word)) return DEST.landscape;
    return DEST.additional;
  }
  if (pair === 'grammar/adverbs' || pair === 'grammar/conjunctions_connectors') return DEST.additional;
  if (pair === 'grammar/auxiliaries_modals') return DEST.verbs;
  if (pair === 'grammar/general') {
    if (QUESTION_WORDS.has(word)) return DEST.questionWords;
    if (PRONOUN_PERSONAL.has(word)) return DEST.pronounPersonal;
    if (PRONOUN_POSSESSIVE.has(word)) return DEST.pronounPossessive;
    if (PRONOUN_DEMONSTRATIVE.has(word)) return DEST.pronounDemonstrative;
    if (PRONOUN_REFLEXIVE.has(word)) return DEST.pronounReflexive;
    if (PRONOUN_INDEFINITE.has(word)) return DEST.pronounIndefinite;
    if (PREPOSITION_PLACE.has(word)) return DEST.prepositionPlace;
    if (PREPOSITION_TIME.has(word)) return DEST.prepositionTime;
    if (PREPOSITION_MOVEMENT.has(word)) return DEST.prepositionMovement;
    if (isVerb(entry)) return DEST.verbs;
    return DEST.additional;
  }
  if (pair === 'grammar/prepositions_spatial') {
    if (PREPOSITION_TIME.has(word)) return DEST.prepositionTime;
    if (PREPOSITION_MOVEMENT.has(word)) return DEST.prepositionMovement;
    if (PREPOSITION_PLACE.has(word)) return DEST.prepositionPlace;
    return DEST.additional;
  }
  if (pair === 'grammar/pronouns') {
    if (QUESTION_WORDS.has(word)) return DEST.questionWords;
    if (PRONOUN_POSSESSIVE.has(word)) return DEST.pronounPossessive;
    if (PRONOUN_DEMONSTRATIVE.has(word)) return DEST.pronounDemonstrative;
    if (PRONOUN_REFLEXIVE.has(word)) return DEST.pronounReflexive;
    if (PRONOUN_INDEFINITE.has(word)) return DEST.pronounIndefinite;
    if (PRONOUN_PERSONAL.has(word)) return DEST.pronounPersonal;
    return DEST.additional;
  }
  if (pair.startsWith('health/')) {
    if (HEALTH_BODY.has(word)) return DEST.bodyParts;
    if (HEALTH_ILLNESS.has(word)) return DEST.illnesses;
    if (HEALTH_MEDICINE.has(word)) return DEST.medicine;
    if (PERSONAL_CARE.has(word)) return DEST.personalCare;
    if (SPORTS.has(word)) return DEST.sports;
    if (APPEARANCE.has(word)) return DEST.peopleAppearance;
    return DEST.additional;
  }
  if (pair.startsWith('housing/')) {
    if (HOME_ROOMS.has(word)) return DEST.homeRooms;
    if (HOME_FURNITURE.has(word)) return DEST.homeFurniture;
    if (HOME_OBJECTS.has(word)) return DEST.homeObjects;
    if (CITY_BUILDINGS.has(word)) return DEST.cityBuildings;
    if (HOUSEHOLD_CHORES.has(word)) return DEST.chores;
    if (FOOD_COOKING.has(word)) return DEST.foodCooking;
    if (isVerb(entry)) return DEST.verbs;
    return DEST.additional;
  }
  if (pair.startsWith('leisure/')) {
    if (SPORTS.has(word)) return DEST.sports;
    if (HOBBIES.has(word)) return DEST.hobbies;
    if (CITY_BUILDINGS.has(word)) return DEST.cityBuildings;
    return DEST.additional;
  }
  if (pair.startsWith('measurement/')) return DEST.numbersMath;
  if (pair === 'media/general') return DEST.hobbies;
  if (pair === 'money/finance') return word === 'sum' ? DEST.numbersMath : DEST.additional;
  if (pair.startsWith('nature/')) {
    if (FLOWERS.has(word)) return DEST.flowers;
    if (TREES.has(word)) return DEST.trees;
    if (GARDEN.has(word)) return DEST.garden;
    if (LANDSCAPE.has(word)) return DEST.landscape;
    return DEST.additional;
  }
  if (pair.startsWith('navigation/')) return DEST.cityDirections;
  if (pair.startsWith('numbers/')) {
    if (pair === 'numbers/ordinal_numbers') return DEST.numbersOrdinal;
    if (pair === 'numbers/general') return DEST.numbersMath;
    const value = entry.morphology && entry.morphology.value;
    if (value >= 0 && value <= 9) return DEST.numbers0;
    if (value >= 10 && value <= 99) return DEST.numbers10;
    if (value >= 100) return DEST.numbersLarge;
    return DEST.additional;
  }
  if (pair.startsWith('objects/')) {
    if (HOBBIES.has(word)) return DEST.hobbies;
    if (TECHNOLOGY.has(word)) return DEST.technology;
    if (ACCESSORIES.has(word)) return DEST.accessories;
    if (MATERIALS.has(word)) return DEST.colours;
    if (HEALTH_MEDICINE.has(word)) return DEST.medicine;
    if (HOME_OBJECTS.has(word)) return DEST.homeObjects;
    if (word === 'wheelchair') return DEST.medicine;
    if (word === 'gold' || word === 'silver') return DEST.colours;
    if (word === 'saw') return DEST.homeObjects;
    return DEST.additional;
  }
  if (pair.startsWith('personality/')) return DEST.peopleCharacter;
  if (pair.startsWith('shapes/')) {
    if (MATERIALS.has(word)) return DEST.materials;
    if (SHAPE_WORDS.has(word)) return DEST.shapes;
    return DEST.additional;
  }
  if (pair.startsWith('shopping/')) return DEST.cityShops;
  if (pair.startsWith('sports/')) return DEST.sports;
  if (pair.startsWith('technology/')) return DEST.technology;
  if (pair.startsWith('time/')) {
    if (TIME_CLOCK.has(word)) return DEST.timeClock;
    if (TIME_DAYS.has(word)) return DEST.timeDays;
    if (TIME_MONTHS.has(word)) return DEST.timeMonths;
    if (TIME_FREQUENCY.has(word)) return DEST.timeFrequency;
    if (isVerb(entry)) return DEST.verbs;
    return DEST.additional;
  }
  if (pair.startsWith('transport/')) return DEST.cityTransport;
  if (pair.startsWith('travel/')) {
    if (isVerb(entry)) return DEST.verbs;
    if (CITY_BUILDINGS.has(word)) return DEST.cityBuildings;
    if (CITY_TRANSPORT.has(word)) return DEST.cityTransport;
    if (CITY_DIRECTIONS.has(word)) return DEST.cityDirections;
    if (word === 'visit' || word === 'go away') return DEST.dailyActivities;
    return DEST.additional;
  }
  if (pair.startsWith('weather/')) return DEST.weather;
  if (pair.startsWith('work/')) {
    if (JOBS.has(word)) return DEST.jobs;
    if (WORKPLACE.has(word)) return DEST.workplaces;
    if (OFFICE_OBJECTS.has(word)) return DEST.officeObjects;
    if (isVerb(entry)) return DEST.workActivities;
    return DEST.workActivities;
  }

  return DEST.additional;
}

const SHAPE_WORDS = setOf([
  'circle', 'round', 'square', 'triangle', 'rectangle', 'oval', 'shape', 'line', 'plane',
  'circular', 'giant'
]);

function destination(entry) {
  const id = entry.id;
  if (ID_DESTINATIONS.has(id)) return ID_DESTINATIONS.get(id);
  const word = wordDestination(entry);
  if (word) return word;
  return pairDestination(entry);
}

function walkJsonFiles(dir) {
  const results = [];
  for (const item of fs.readdirSync(dir).sort()) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) results.push(...walkJsonFiles(fullPath));
    else if (item.endsWith('.json') && ![
      'index.json', 'themes-index.json', 'flat-index.json', 'search-index.json'
    ].includes(item)) results.push(fullPath);
  }
  return results;
}

function relevelOrdinal(entry) {
  const out = { ...entry, level: 'A1', introduced_at: 'A1', updated: TODAY };
  if (out.cefr_views && out.cefr_views.A2) {
    out.cefr_views = { A1: out.cefr_views.A2 };
  }
  return out;
}

function main() {
  const entries = [];
  const existingOrdinals = [];
  for (const filePath of walkJsonFiles(A1_DIR)) {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    for (const entry of data) {
      if (entry.sub_theme === 'ordinal_numbers') existingOrdinals.push(entry);
      else entries.push({ ...entry, updated: TODAY });
    }
  }

  const a2Numbers = JSON.parse(fs.readFileSync(A2_NUMBERS, 'utf8'));
  const ordinalMap = new Map();
  for (const entry of [...existingOrdinals, ...a2Numbers.filter((entry) => entry.sub_theme === 'ordinal_numbers')]) {
    ordinalMap.set(entry.id, relevelOrdinal(entry));
  }
  const ordinals = [...ordinalMap.values()];
  entries.push(...ordinals);

  const groups = new Map(ALL_DESTINATIONS.map((destination) => [destination, []]));
  for (const entry of entries) {
    const target = destination(entry);
    groups.get(target).push(entry);
  }

  const counts = [...groups.entries()]
    .map(([destination, data]) => [destination, data.length])
    .sort((a, b) => a[0].localeCompare(b[0]));

  console.log(`A1 source entries: ${entries.length}`);
  console.log(`Destinations: ${counts.length}`);
  for (const [destination, count] of counts) console.log(`${count.toString().padStart(4)}  ${destination}`);

  const missing = counts.filter(([, count]) => count === 0);
  console.log(`Empty destinations: ${missing.length}`);
  if (REPORT_ADDITIONAL) {
    console.log('\nAdditional entries:');
    for (const entry of groups.get(DEST.additional)) {
      console.log(`${entry.id}\t${entry.word}\t${entry.theme}/${entry.sub_theme}\t${entryPos(entry)}`);
    }
  }
  if (!WRITE) {
    console.log('Dry run only. Re-run with --write to reorganize files.');
    return;
  }

  for (const filePath of walkJsonFiles(A1_DIR)) fs.rmSync(filePath);
  for (const [destination, data] of groups) {
    const fullPath = path.join(A1_DIR, destination);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  }

  const remainingA2 = a2Numbers.filter((entry) => entry.sub_theme !== 'ordinal_numbers');
  fs.writeFileSync(A2_NUMBERS, `${JSON.stringify(remainingA2, null, 2)}\n`, 'utf8');
  console.log('Wrote reorganized English A1 files and moved ordinals from A2.');
}

main();
