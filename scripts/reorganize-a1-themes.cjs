#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { canonicalTheme, canonicalSubTheme } = require('./lib/metadata-aliases.cjs');

const ROOT = path.resolve(__dirname, '..');
const TODAY = '2026-12-28';
const WRITE = process.argv.includes('--write');
const REPORT_ADDITIONAL = process.argv.includes('--additional');
const LANG_ARG = process.argv.includes('--lang')
  ? process.argv[process.argv.indexOf('--lang') + 1]
  : null;
const LANGS = ['ba', 'br', 'cv', 'de', 'el', 'es', 'fr', 'hy', 'it', 'ka', 'pt', 'ru', 'tt'];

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

const ALL_DESTINATIONS = [...new Set(Object.values(DEST))];

const TIME_DAYS = {
  ba: ['dushambe', 'shishambe', 'sharshamby', 'kesazhna', 'yoma', 'shambe', 'yakshambe'],
  br: ['lun', 'meurzh', 'mercher', 'yaou', 'gwener', 'sadorn', 'sul'],
  cv: ['tuntikun', 'ytlarikun', 'yunkun', 'kesnernikun', 'ernekun', 'shamatkun', 'vyrsarnikun'],
  de: ['montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag', 'sonntag'],
  el: ['deytera', 'triti', 'tetarti', 'pempti', 'paraskevi', 'sabbato', 'kyriaki'],
  es: ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'],
  fr: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
  hy: ['erkushabti', 'ereqshabti', 'choreqshabti', 'hingshabti', 'urbat', 'shabat', 'kiraki'],
  it: ['lunedi', 'martedi', 'mercoledi', 'giovedi', 'venerdi', 'sabato', 'domenica'],
  ka: ['orshabati', 'samshabati', 'otkhshabati', 'khutshabati', 'paraskevi', 'shabati', 'kvira'],
  pt: ['segunda-feira', 'terca-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sabado', 'domingo'],
  ru: ['ponedelnik', 'vtornik', 'sreda', 'chetverg', 'pyatnitsa', 'subbota', 'voskresenye'],
  tt: ['dushambe', 'sishambe', 'charshambe', 'panjeshambe', 'zhomga', 'shimba', 'yakshambe']
};

const TIME_MONTHS = {
  ba: ['ghinuar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'],
  br: ['genver', 'chwevrer', 'meurzh-miz', 'ebrel', 'mae', 'mehefin', 'gouere', 'eost', 'gwengolo', 'here', 'du', 'kerzu'],
  cv: ['karlach', 'naras', 'push', 'aka', 'may', 'sertme', 'uta', 'surla', 'avan', 'yupa', 'chuk', 'rashtav'],
  de: ['januar', 'jaenner', 'februar', 'feber', 'maerz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'],
  el: ['ianouarios', 'fevrouarios', 'martios', 'aprilios', 'maios', 'iounios', 'ioulios', 'avgoustos', 'septembrios', 'oktovrios', 'noembrios', 'dekembrios'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  fr: ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'],
  hy: ['hunvar', 'yunuar', 'petrvar', 'petruar', 'mart', 'april', 'mayis', 'hunis', 'yunis', 'hulis', 'yulis', 'ogostos', 'september', 'hoktember', 'noyember', 'dektember'],
  it: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
  ka: ['ianvari', 'tebervali', 'marti', 'aprili', 'maisi', 'ivnisi', 'ivlisi', 'agvisto', 'sektemberi', 'oktomberi', 'noemberi', 'dekemberi'],
  pt: ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  ru: ['yanvar', 'fevral', 'mart', 'aprel', 'mai', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'],
  tt: ['gyynvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr']
};

const TIME_SEASONS = {
  ba: ['yaz', 'yay', 'koz', 'kysh'],
  br: ['nevez-amzer', 'hanv', 'diskar-amzer', 'goanv'],
  cv: ['surkunne', 'su', 'ker', 'khel'],
  de: ['fruehling', 'sommer', 'herbst', 'winter'],
  el: ['anoixi', 'kalokairi', 'fthinoporo', 'cheimonas'],
  es: ['primavera', 'verano', 'otono', 'invierno'],
  fr: ['printemps', 'ete', 'automne', 'hiver'],
  hy: ['garun', 'amar', 'ashun', 'dzmer'],
  it: ['primavera', 'estate', 'autunno', 'inverno'],
  ka: ['gazapkhuli', 'zapkhuli', 'shemodgoma', 'zamtari'],
  pt: ['primavera', 'verao', 'outono', 'inverno'],
  ru: ['vesna', 'leto', 'osen', 'zima'],
  tt: ['yaz', 'zhay', 'koz', 'kysh']
};

const TIME_CLOCK_IDS = {
  ba: ['irta', 'kis', 'ton', 'minut', 'sekund', 'sagat-1', 'toshton-hun'],
  br: ['mintin', 'noz', 'eilenn', 'munutenn', 'eur', 'abardaez'],
  cv: ['chas', 'kac', 'ir', 'kantar', 'sekund', 'minut', 'sehet'],
  de: ['sekunde', 'vormittag', 'nachmittag', 'mitternacht', 'mittag', 'morgen', 'abend', 'nacht', 'stunde', 'minute', 'uhr'],
  el: ['defterolepto', 'proi', 'apogeyma', 'vready', 'nychta', 'ora', 'lepto'],
  es: ['manana', 'noche', 'tarde', 'minuto', 'hora', 'segundo'],
  fr: ['matin', 'apres-midi', 'soir', 'nuit', 'heure', 'minute', 'seconde', 'matinee', 'soiree', 'minuit', 'midi'],
  hy: ['aravot', 'ereko', 'gisher', 'zham', 'rope', 'vayrkyan', 'zhamacuyc'],
  it: ['mattina', 'pomeriggio', 'sera', 'notte', 'ora', 'minuto', 'secondo', 'mezzanotte', 'mezzogiorno'],
  ka: ['dila', 'sagamo', 'game', 'shuadghe', 'shuaghame', 'tsami'],
  pt: ['manha', 'tarde', 'noite', 'madrugada', 'amanhecer', 'anoitecer', 'minuto', 'hora', 'segundo'],
  ru: ['utro', 'vecher', 'noch', 'chas', 'minuta', 'dnem', 'sekunda'],
  tt: ['ton', 'irta', 'kich', 'sagat', 'minut', 'sekund', 'kondes']
};

function idBase(entry) {
  const id = String(entry.id || '');
  const parts = id.split(':');
  return parts.length >= 3 ? parts[1].replace(/-[0-9]+$/, '') : '';
}

function timeDestination(entry, lang, pair) {
  const id = idBase(entry);
  if (pair === 'time/clock_time') return DEST.timeClock;
  if (pair === 'time/days_months_seasons') {
    if (TIME_DAYS[lang]?.includes(id)) return DEST.timeDays;
    if (TIME_MONTHS[lang]?.includes(id) || TIME_SEASONS[lang]?.includes(id)) return DEST.timeMonths;
    return DEST.timeFrequency;
  }
  if (pair === 'time/general') {
    if (TIME_CLOCK_IDS[lang]?.includes(id)) return DEST.timeClock;
    return DEST.timeFrequency;
  }
  return DEST.timeFrequency;
}

function walkJsonFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const item of fs.readdirSync(dir).sort()) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) results.push(...walkJsonFiles(fullPath));
    else if (item.endsWith('.json') && !['index.json', 'themes-index.json', 'flat-index.json', 'search-index.json'].includes(item)) {
      results.push(fullPath);
    }
  }
  return results;
}

function loadEnglishDestinationMap() {
  const map = new Map();
  const base = path.join(ROOT, 'vocabulary', 'en', 'a1');
  for (const filePath of walkJsonFiles(base)) {
    const relative = path.relative(base, filePath).split(path.sep).join('/');
    for (const entry of JSON.parse(fs.readFileSync(filePath, 'utf8'))) {
      map.set(entry.id, relative);
    }
  }
  return map;
}

const ENGLISH_DESTINATIONS = loadEnglishDestinationMap();

function entryPos(entry) {
  return entry.pos || entry.form || '';
}

function canonicalPair(entry, lang) {
  const theme = canonicalTheme(entry.theme, lang);
  const subTheme = canonicalSubTheme(entry.sub_theme, lang);
  return `${theme}/${subTheme}`;
}

const PAIR_DESTINATIONS = new Map([
  ['communication/personal_info', DEST.personalBasics],
  ['family/immediate_family', DEST.familyImmediate],
  ['family/extended_family', DEST.familyExtended],
  ['family/relationships', DEST.familyImmediate],
  ['descriptors/physical_appearance', DEST.peopleAppearance],
  ['descriptors/personality_traits', DEST.peopleCharacter],
  ['descriptors/quality_condition', DEST.peopleCharacter],
  ['descriptors/size_dimension', DEST.peopleAppearance],
  ['emotions/general', DEST.peopleFeelings],
  ['emotions/negative_feelings', DEST.peopleFeelings],
  ['emotions/positive_feelings', DEST.peopleFeelings],
  ['numbers/ordinal_numbers', DEST.numbersOrdinal],
  ['numbers/general', DEST.numbersMath],
  ['time/clock_time', DEST.timeClock],
  ['time/frequency_duration', DEST.timeFrequency],
  ['time/time_periods', DEST.timeFrequency],
  ['weather/general', DEST.weather],
  ['weather/precipitation_sky', DEST.weather],
  ['weather/seasons_atmosphere', DEST.weather],
  ['weather/temperature_climate', DEST.weather],
  ['nature/general', DEST.landscape],
  ['nature/plants_trees', DEST.trees],
  ['colors/general', DEST.colours],
  ['colors/descriptors', DEST.colours],
  ['colors/primary_colors', DEST.colours],
  ['shapes/general', DEST.shapes],
  ['shapes/geometric_shapes', DEST.shapes],
  ['shapes/size_dimension', DEST.shapes],
  ['housing/rooms_spaces', DEST.homeRooms],
  ['housing/furniture', DEST.homeFurniture],
  ['housing/appliances', DEST.homeObjects],
  ['housing/home_fixtures', DEST.homeObjects],
  ['housing/building_types', DEST.cityBuildings],
  ['housing/chores', DEST.chores],
  ['housing/daily_life', DEST.personalCare],
  ['home/rooms_spaces', DEST.homeRooms],
  ['home/furniture', DEST.homeFurniture],
  ['home/appliances', DEST.homeObjects],
  ['home/home_fixtures', DEST.homeObjects],
  ['home/building_types', DEST.cityBuildings],
  ['food/meals', DEST.foodBasics],
  ['food/drinks', DEST.foodBasics],
  ['food/snacks_sweets', DEST.foodBasics],
  ['food/cooking', DEST.foodCooking],
  ['food/meat_dairy', DEST.foodMeat],
  ['clothing/everyday_wear', DEST.clothes],
  ['clothing/footwear', DEST.clothes],
  ['clothing/outerwear', DEST.clothes],
  ['clothing/weather_gear', DEST.clothes],
  ['clothing/accessories', DEST.accessories],
  ['clothing/general', DEST.clothes],
  ['travel/places_destinations', DEST.cityBuildings],
  ['travel/vehicles_transportation', DEST.cityTransport],
  ['travel/transit_booking', DEST.cityTransport],
  ['travel/vacation_lodging', DEST.cityBuildings],
  ['travel/transport', DEST.cityTransport],
  ['transport/vehicles', DEST.cityTransport],
  ['transport/public_transport', DEST.cityTransport],
  ['transport/road_traffic', DEST.cityTransport],
  ['transport/air_sea_travel', DEST.cityTransport],
  ['navigation/asking_giving_directions', DEST.cityDirections],
  ['navigation/cardinal_directions', DEST.cityDirections],
  ['navigation/spatial_orientation', DEST.cityDirections],
  ['navigation/general', DEST.cityDirections],
  ['activities/daily_life', DEST.dailyActivities],
  ['activities/daily_routines', DEST.dailyActivities],
  ['activities/general', DEST.dailyActivities],
  ['activities/hobbies', DEST.hobbies],
  ['activities/events', DEST.additional],
  ['activities/social_interaction', DEST.additional],
  ['actions/daily_routines', DEST.verbs],
  ['actions/general', DEST.verbs],
  ['actions/mental_cognition', DEST.verbs],
  ['actions/physical_actions', DEST.verbs],
  ['actions/physical_movement', DEST.verbs],
  ['actions/social_interaction', DEST.verbs],
  ['education/general', DEST.learningMaterials],
  ['education/classroom_language', DEST.learningMaterials],
  ['education/classroom_objects', DEST.learningMaterials],
  ['education/learning_activities', DEST.learningMaterials],
  ['education/school_subjects', DEST.schoolSubjects],
  ['education/subjects', DEST.schoolSubjects],
  ['education/academic_roles', DEST.jobs],
  ['work/general', DEST.workActivities],
  ['work/professions_jobs', DEST.jobs],
  ['work/workplace_locations', DEST.workplaces],
  ['work/office_business', DEST.officeObjects],
  ['health/body_parts', DEST.bodyParts],
  ['health/body_substances', DEST.bodyParts],
  ['health/conditions', DEST.illnesses],
  ['health/illness_symptoms', DEST.illnesses],
  ['health/medical_care', DEST.medicine],
  ['health/fitness_hygiene', DEST.medicine],
  ['health/general', DEST.additional],
  ['leisure/general', DEST.hobbies],
  ['leisure/entertainment_arts', DEST.hobbies],
  ['leisure/games_hobbies', DEST.hobbies],
  ['leisure/places_destinations', DEST.cityBuildings],
  ['leisure/sports', DEST.sports],
  ['sports/general', DEST.sports],
  ['sports/sports', DEST.sports],
  ['technology/general', DEST.technology],
  ['technology/devices_hardware', DEST.technology],
  ['technology/digital_media_internet', DEST.technology],
  ['technology/communication_tech', DEST.technology],
  ['technology/artificial_intelligence', DEST.technology],
  ['technology/cybersecurity', DEST.technology],
  ['internet/general', DEST.technology],
  ['internet/web_social_media', DEST.technology],
  ['media/general', DEST.hobbies],
  ['animals/farm_animals', DEST.farmAnimals],
  ['animals/general', DEST.wildAnimals],
  ['animals/insects', DEST.insects],
  ['animals/wild_animals', DEST.wildAnimals],
  ['animals/sea_creatures', DEST.seaAnimals],
  ['animals/pets', DEST.familyImmediate],
  ['objects/general', DEST.homeObjects],
  ['objects/personal_items', DEST.homeObjects],
  ['objects/appliances', DEST.homeObjects],
  ['objects/everyday_tools', DEST.homeObjects],
  ['objects/containers', DEST.homeObjects],
  ['measurement/general', DEST.numbersMath],
  ['measurement/dimensions_weight', DEST.numbersMath],
  ['measurement/units_scales', DEST.numbersMath],
  ['shopping/general', DEST.cityShops],
  ['shopping/money_currency', DEST.cityShops],
  ['shopping/stores_shops', DEST.cityShops],
  ['shopping/transactions_pricing', DEST.cityShops],
  ['money/general', DEST.cityShops],
  ['money/currency', DEST.cityShops],
  ['money/banking', DEST.cityShops],
  ['money/finance', DEST.cityShops],
  ['money/payments', DEST.cityShops],
  ['personality/personality_traits', DEST.peopleCharacter],
  ['personality/character', DEST.peopleCharacter],
  ['personality/behavior', DEST.peopleCharacter],
  ['body/body_parts', DEST.bodyParts],
  ['body/fitness_hygiene', DEST.personalCare],
  ['body/face_head', DEST.peopleAppearance],
  ['body/organs_systems', DEST.bodyParts],
  ['body/limbs', DEST.bodyParts],
  ['grammar/auxiliaries_modals', DEST.verbs],
  ['grammar/prepositions_spatial', DEST.prepositionPlace],
  ['grammar/prepositions_temporal', DEST.prepositionTime],
  ['grammar/pronouns', DEST.additional],
  ['grammar/adverbs', DEST.additional],
  ['grammar/conjunctions_connectors', DEST.additional],
  ['grammar/general', DEST.additional],
  ['communication/general', DEST.additional],
  ['communication/greetings', DEST.additional],
  ['communication/courtesy', DEST.additional],
  ['communication/social_expressions', DEST.additional],
  ['communication/questions', DEST.additional],
  ['communication/classroom_language', DEST.learningMaterials],
  ['general/general', DEST.additional],
  ['general/common_things', DEST.additional],
  ['general/miscellaneous', DEST.additional],
  ['general/abstract_concepts', DEST.additional],
  ['arts/general', DEST.hobbies],
  ['arts/fine_arts', DEST.hobbies],
  ['arts/performing_arts', DEST.hobbies],
  ['arts/literature', DEST.hobbies],
  ['arts/visual_arts', DEST.hobbies],
  ['science/general', DEST.additional],
  ['science/biology', DEST.additional],
  ['society/general', DEST.additional],
  ['society/community', DEST.additional],
  ['society/culture', DEST.additional],
  ['society/demographics', DEST.additional],
  ['society/social_structures', DEST.additional],
  ['business/general', DEST.workActivities],
  ['business/commerce', DEST.workActivities],
  ['business/management', DEST.workActivities],
  ['politics/general', DEST.additional],
  ['crime/general', DEST.additional],
  ['law/general', DEST.additional],
  ['religion/general', DEST.additional],
  ['philosophy/general', DEST.additional],
  ['environment/general', DEST.landscape],
  ['administration/official-documents', DEST.additional],
  ['customs/general', DEST.additional],
  ['history/general', DEST.additional],
  ['plants/general', DEST.garden],
  ['plants/trees', DEST.trees],
  ['plants/flowers', DEST.flowers],
  ['plants/crops_gardening', DEST.garden],
  ['city/general', DEST.cityBuildings],
  ['city/urban_places', DEST.cityBuildings],
  ['city/city_infrastructure', DEST.cityBuildings],
  ['city/public_spaces', DEST.cityBuildings],
  ['city/towns_buildings', DEST.cityBuildings],
  ['home/general', DEST.homeObjects],
  ['games/general', DEST.hobbies],
  ['games/board_card_games', DEST.hobbies],
  ['games/video_games', DEST.hobbies],
  ['games/play_toys', DEST.hobbies],
  ['music/general', DEST.hobbies],
  ['music/genres', DEST.hobbies],
  ['music/performance', DEST.hobbies],
  ['drinks/general', DEST.foodBasics],
  ['drinks/hot_beverages', DEST.foodBasics],
  ['drinks/cold_beverages', DEST.foodBasics],
  ['drinks/alcoholic_drinks', DEST.foodBasics],
  ['drinks/soft_drinks', DEST.foodBasics]
]);

const THEME_DESTINATIONS = new Map([
  ['personal-information', DEST.personalBasics],
  ['family', DEST.familyImmediate],
  ['people', DEST.peopleCharacter],
  ['numbers', DEST.numbersMath],
  ['time', DEST.timeFrequency],
  ['weather', DEST.weather],
  ['nature', DEST.landscape],
  ['colors', DEST.colours],
  ['shapes', DEST.shapes],
  ['home', DEST.homeObjects],
  ['housing', DEST.homeObjects],
  ['food', DEST.foodBasics],
  ['clothing', DEST.clothes],
  ['city', DEST.cityBuildings],
  ['travel', DEST.cityTransport],
  ['transport', DEST.cityTransport],
  ['navigation', DEST.cityDirections],
  ['activities', DEST.dailyActivities],
  ['education', DEST.learningMaterials],
  ['work', DEST.workActivities],
  ['health', DEST.additional],
  ['leisure', DEST.hobbies],
  ['sports', DEST.sports],
  ['technology', DEST.technology],
  ['animals', DEST.wildAnimals],
  ['plants', DEST.garden],
  ['actions', DEST.verbs],
  ['grammar', DEST.additional],
  ['communication', DEST.additional],
  ['general', DEST.additional],
  ['objects', DEST.homeObjects],
  ['measurement', DEST.numbersMath],
  ['shopping', DEST.cityShops],
  ['media', DEST.hobbies],
  ['internet', DEST.technology],
  ['money', DEST.cityShops],
  ['business', DEST.workActivities],
  ['science', DEST.additional],
  ['society', DEST.additional],
  ['politics', DEST.additional],
  ['crime', DEST.additional],
  ['law', DEST.additional],
  ['religion', DEST.additional],
  ['philosophy', DEST.additional],
  ['environment', DEST.landscape],
  ['administration', DEST.additional],
  ['customs', DEST.additional],
  ['history', DEST.additional],
  ['arts', DEST.hobbies],
  ['games', DEST.hobbies],
  ['music', DEST.hobbies],
  ['personality', DEST.peopleCharacter],
  ['descriptors', DEST.peopleCharacter],
  ['emotions', DEST.peopleFeelings],
  ['body', DEST.bodyParts],
  ['geography', DEST.additional]
]);

function posDestination(entry) {
  const pos = entryPos(entry).toLowerCase();
  if (['verb', 'phrasal_verb'].includes(pos)) return DEST.verbs;
  if (['preposition', 'postposition'].includes(pos)) return DEST.prepositionPlace;
  if (pos === 'pronoun') return DEST.additional;
  if (pos === 'determiner') return DEST.additional;
  if (['number', 'numeral'].includes(pos)) return DEST.numbersMath;
  return null;
}

function numberDestination(entry, lang) {
  const value = entry.morphology && entry.morphology.value;
  if (canonicalSubTheme(entry.sub_theme, lang) === 'ordinal_numbers') return DEST.numbersOrdinal;
  if (typeof value === 'number') {
    if (value >= 0 && value <= 9) return DEST.numbers0;
    if (value >= 10 && value <= 99) return DEST.numbers10;
    if (value >= 100) return DEST.numbersLarge;
  }
  return DEST.numbersMath;
}

function geographyDestination(entry, pair) {
  if (pair === 'geography/nationalities_languages') {
    return entry.countability === 'invariable'
      ? DEST.personalCountries
      : DEST.personalNationality;
  }
  if (pair === 'geography/countries_regions') return DEST.personalCountries;
  if (pair === 'geography/landscape_features') return DEST.landscape;
  return DEST.additional;
}

function destination(entry, lang) {
  if (entry.concept && ENGLISH_DESTINATIONS.has(entry.concept)) {
    return ENGLISH_DESTINATIONS.get(entry.concept);
  }

  const pair = canonicalPair(entry, lang);
  if (pair.startsWith('geography/')) return geographyDestination(entry, pair);
  if (pair.startsWith('numbers/')) return numberDestination(entry, lang);
  if (pair.startsWith('time/')) return timeDestination(entry, lang, pair);
  if (PAIR_DESTINATIONS.has(pair)) return PAIR_DESTINATIONS.get(pair);

  const theme = canonicalTheme(entry.theme, lang);
  if (THEME_DESTINATIONS.has(theme)) return THEME_DESTINATIONS.get(theme);

  return posDestination(entry) || DEST.additional;
}

function relevelOrdinal(entry) {
  const out = { ...entry, level: 'A1', introduced_at: 'A1', updated: TODAY };
  if (out.cefr_views && out.cefr_views.A2) {
    out.cefr_views = { A1: out.cefr_views.A2 };
  }
  return out;
}

function removeEmptyDirs(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!item.isDirectory()) continue;
    const fullPath = path.join(dir, item.name);
    removeEmptyDirs(fullPath);
    if (fs.readdirSync(fullPath).length === 0) fs.rmdirSync(fullPath);
  }
}

function processLanguage(lang) {
  const a1Dir = path.join(ROOT, 'vocabulary', lang, 'a1');
  const a2Numbers = path.join(ROOT, 'vocabulary', lang, 'a2', 'numbers.json');
  const entries = [];
  const existingOrdinals = [];

  for (const filePath of walkJsonFiles(a1Dir)) {
    for (const entry of JSON.parse(fs.readFileSync(filePath, 'utf8'))) {
      if (canonicalSubTheme(entry.sub_theme, lang) === 'ordinal_numbers') {
        existingOrdinals.push(entry);
      } else {
        entries.push({ ...entry, updated: TODAY });
      }
    }
  }

  const a2 = JSON.parse(fs.readFileSync(a2Numbers, 'utf8'));
  const ordinalMap = new Map();
  for (const entry of [...existingOrdinals, ...a2.filter((item) => canonicalSubTheme(item.sub_theme, lang) === 'ordinal_numbers')]) {
    ordinalMap.set(entry.id, relevelOrdinal(entry));
  }
  entries.push(...ordinalMap.values());

  const groups = new Map(ALL_DESTINATIONS.map((destination) => [destination, []]));
  for (const entry of entries) {
    const target = destination(entry, lang);
    if (!groups.has(target)) groups.set(target, []);
    groups.get(target).push(entry);
  }

  const counts = [...groups.entries()]
    .map(([target, data]) => [target, data.length])
    .sort((a, b) => a[0].localeCompare(b[0]));

  console.log(`\n${lang}: ${entries.length} entries, ${counts.length} destinations`);
  for (const [target, count] of counts) console.log(`${count.toString().padStart(5)}  ${target}`);

  if (REPORT_ADDITIONAL) {
    console.log(`\nAdditional ${lang}:`);
    for (const entry of groups.get(DEST.additional)) {
      console.log(`${entry.id}\t${entry.word}\t${canonicalPair(entry, lang)}\t${entryPos(entry)}`);
    }
  }

  if (!WRITE) return;

  for (const filePath of walkJsonFiles(a1Dir)) fs.rmSync(filePath);
  for (const [target, data] of groups) {
    if (data.length === 0) continue;
    const fullPath = path.join(a1Dir, target);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  }
  removeEmptyDirs(a1Dir);

  const remainingA2 = a2.filter((item) => canonicalSubTheme(item.sub_theme, lang) !== 'ordinal_numbers');
  fs.writeFileSync(a2Numbers, `${JSON.stringify(remainingA2, null, 2)}\n`, 'utf8');
}

function main() {
  const langs = LANG_ARG ? [LANG_ARG] : LANGS;
  for (const lang of langs) processLanguage(lang);
  if (!WRITE) console.log('\nDry run only. Re-run with --write to reorganize files.');
  else console.log('\nReorganized A1 files and moved ordinals to A1.');
}

main();
