const fs = require('fs');
const path = require('path');

const TODAY = '2026-12-27';
const ROOT = path.resolve(__dirname, '..');
const concepts = [
  'full name', 'middle name', 'first name', 'last name', 'surname', 'family name',
  'age', 'birthday', 'date of birth', 'born in', 'years old', 'from',
  'phone number', 'email', 'email address', 'address', 'postcode'
];

const terms = {
  ba: [['тулы исем'],['атаның исеме'],['исем'],['фамилия'],['фамилия'],['фамилия'],['йәш'],['тыуған көн'],['тыуған көнө'],['...-да тыуған'],['... йәштә'],['...-дан'],['телефон номеры'],['электрон почта'],['электрон почта адресы'],['адрес'],['почта индексы']],
  br: [['anv klok'],['anv kreiz'],['anv-bihan'],['anv-familh'],['anv-familh'],['anv-familh'],['oad'],['deiz-ha-bloaz'],['deiziad ganedigezh'],['ganet e'],['bloaz'],['deuet eus'],['niver pellgomz'],['postel'],['chomlec’h postel'],['chomlec’h'],['kod post']],
  cv: [['тулли ят'],['атте ячӗ'],['ят'],['фамили'],['фамили'],['фамили'],['вӑхӑт'],['тӑван кун'],['çуралнӑ кун'],['... çуралнӑ'],['... çулта'],['...ран'],['телефон номерӗ'],['электрон почта'],['электрон почта адресӗ'],['адрес'],['почта индексе']],
  de: [['vollständiger Name'],['Zweitname'],['Vorname'],['Nachname'],['Nachname'],['Familienname'],['Alter'],['Geburtstag'],['Geburtsdatum'],['in ... geboren'],['... Jahre alt'],['aus ...'],['Telefonnummer'],['E-Mail'],['E-Mail-Adresse'],['Adresse'],['Postleitzahl']],
  el: [['πλήρες όνομα'],['μεσαίο όνομα'],['όνομα'],['επώνυμο'],['επώνυμο'],['επώνυμο'],['ηλικία'],['γενέθλια'],['ημερομηνία γέννησης'],['γεννημένος σε'],['... ετών'],['από ...'],['αριθμός τηλεφώνου'],['ηλεκτρονικό ταχυδρομείο'],['διεύθυνση ηλεκτρονικού ταχυδρομείου'],['διεύθυνση'],['ταχυδρομικός κώδικας']],
  en: [['full name'],['middle name'],['first name'],['last name'],['surname'],['family name'],['age'],['birthday'],['date of birth'],['to be born in'],['to be ... years old'],['to be from ...'],['phone number'],['email'],['email address'],['address'],['postcode']],
  es: [['nombre completo'],['segundo nombre'],['nombre'],['apellido'],['apellido'],['apellido'],['edad'],['cumpleaños'],['fecha de nacimiento'],['nacido en'],['tener ... años'],['ser de'],['número de teléfono'],['correo electrónico'],['dirección de correo electrónico'],['dirección'],['código postal']],
  fr: [['nom complet'],['deuxième prénom'],['prénom'],['nom de famille'],['nom de famille'],['nom de famille'],['âge'],['anniversaire'],['date de naissance'],['né à'],['avoir ... ans'],['venir de'],['numéro de téléphone'],['courriel','email'],['adresse électronique'],['adresse'],['code postal']],
  hy: [['ամբողջական անուն'],['միջին անուն'],['անուն'],['ազգանուն'],['ազգանուն'],['ազգանուն'],['տարիք'],['ծննդյան օր'],['ծննդյան ամսաթիվ'],['ծնվել է'],['... տարեկան է'],['...ից է'],['հեռախոսահամար'],['էլփոստ'],['էլփոստի հասցե'],['հասցե'],['փոստային ինդեքս']],
  it: [['nome completo'],['secondo nome'],['nome'],['cognome'],['cognome'],['cognome'],['età'],['compleanno'],['data di nascita'],['nato a'],['avere ... anni'],['essere di'],['numero di telefono'],['e-mail'],['indirizzo e-mail'],['indirizzo'],['codice postale']],
  ka: [['სრული სახელი'],['შუა სახელი'],['სახელი'],['გვარი'],['გვარი'],['გვარი'],['ასაკი'],['დაბადების დღე'],['დაბადების თარიღი'],['დაიბადა'],['... წლისაა'],['...დანაა'],['ტელეფონის ნომერი'],['ელექტრონული ფოსტა'],['ელფოსტის მისამართი'],['მისამართი'],['საფოსტო ინდექსი']],
  pt: [['nome completo'],['segundo nome'],['primeiro nome'],['apelido'],['sobrenome'],['sobrenome'],['idade'],['aniversário'],['data de nascimento'],['nascido em'],['ter ... anos'],['ser de'],['número de telefone'],['e-mail'],['endereço de e-mail'],['endereço'],['código postal']],
  ru: [['полное имя'],['отчество'],['имя'],['фамилия'],['фамилия'],['фамилия'],['возраст'],['день рождения'],['дата рождения'],['родился в'],['... лет'],['я из'],['номер телефона'],['электронная почта'],['адрес электронной почты'],['адрес'],['почтовый индекс']],
  tt: [['тулы исем'],['урта исем'],['исем'],['фамилия'],['фамилия'],['фамилия'],['яш'],['туган көн'],['туган көн датасы'],['...да туган'],['... яшьтә'],['...дан'],['телефон номеры'],['электрон почта'],['электрон почта адресы'],['адрес'],['почта индексы']]
};

const defs = {
  ba: ['Кешенең тулы исеме.','Исемдең урта өлөшө.','Кешенең беренсе исеме.','Кешенең фамилияһы.','Кешенең фамилияһы.','Кешенең фамилияһы.','Кешенең йәштәре.','Тыуған көнөң йышҡы көне.','Кешенең тыуған көнө, айы һәм йылы.','Кешенең бер урында тыуғанын белдереүсе һүҙ.','Кешенең йәшен белдереүсе һүҙ.','Кешенең ҡайҙан булыуын белдереүсе һүҙ.','Кешегә телефон ҡуйыу өсөн номер.','Электрон хәбәрҙәр ебәреү системаһы.','Электрон хәбәр ебәреү өсөн адрес.','Кешенең йәшәү йәки хат алыу урыны.','Почта ебәреү өсөн почта коды.'],
  br: ['Anv klok un den.','Un anv etre anv-bihan hag anv-familh.','Anv-bihan un den.','Anv-familh un den.','Anv-familh un den.','Anv-familh un den.','Niver bloazioù un den.','Deiz-ha-bloaz un den.','Deiziad, miz ha bloaz ganedigezh.','Frazen evit lavaret eno eo ganet un den.','Frazen evit lavaret oad un den.','Frazen evit lavaret deus pelec’h e teu un den.','Niver evit pellgomz gant un den.','Sistem evit kas posteloù dre ar rouedad.','Chomlec’h evit kas posteloù dre ar rouedad.','Lec’h ma vez un den pe ma resev posteloù.','Kod evit kas ur pakad dre ar post.'],
  cv: ['Кешӗн тулли ячӗ.','Ят тӑршшӗнчи урта ят.','Кешӗн пуҫламӑш ячӗ.','Кешӗн фамили.','Кешӗн фамили.','Кешӗн фамили.','Кешӗн тултарах вӑхӑчӗ.','Кешӗн тӑван кунӗ.','Кешӗн тӑван кунӗ, уйӑхӗ тата çулӗ.','Кешӗн хӑш вырӑнта çуралнине калакан сӑмах.','Кешӗн вӑхӑчӗне калакан сӑмах.','Кешӗн хӑш вырӑнтан пулнине калакан сӑмах.','Кешпе калаçма телефон номерӗ.','Электрон ҫырусем явас системӑ.','Электрон ҫыру явас адрес.','Кешӗн пурӑнакан е ҫыру илекен вырӑн.','Почта ҫыруне явас код.'],
  de: ['Der vollständige Name einer Person.','Ein Name zwischen Vor- und Nachname.','Der erste Name einer Person.','Der Familienname einer Person.','Der Familienname einer Person.','Der Familienname einer Person.','Die Anzahl der Lebensjahre einer Person.','Der jährliche Tag der Geburt.','Der Tag, Monat und das Jahr der Geburt.','Eine Wendung, die den Geburtsort nennt.','Eine Wendung, die das Alter nennt.','Eine Wendung, die die Herkunft nennt.','Eine Nummer für einen Anruf.','Ein System für elektronische Nachrichten.','Die Adresse für elektronische Nachrichten.','Der Ort, an dem jemand lebt oder Post erhält.','Eine Nummer für die Postzustellung.'],
  el: ['Το πλήρες όνομα ενός ανθρώπου.','Ένα όνομα ανάμεσα στο όνομα και το επώνυμο.','Το πρώτο όνομα ενός ανθρώπου.','Το οικογενειακό όνομα ενός ανθρώπου.','Το οικογενειακό όνομα ενός ανθρώπου.','Το οικογενειακό όνομα ενός ανθρώπου.','Ο αριθμός των ετών ζωής ενός ανθρώπου.','Η ετήσια ημέρα της γέννησης.','Η ημέρα, ο μήνας και το έτος γέννησης.','Μια φράση που δηλώνει τον τόπο γέννησης.','Μια φράση που δηλώνει την ηλικία.','Μια φράση που δηλώνει την καταγωγή.','Ένας αριθμός για τηλεφωνική επικοινωνία.','Ένα σύστημα ηλεκτρονικών μηνυμάτων.','Η διεύθυνση για ηλεκτρονικά μηνύματα.','Ο τόπος κατοικίας ή παραλαβής αλληλογραφίας.','Ένας κώδικας για ταχυδρομική παράδοση.'],
  en: ['A person’s complete name.','A name placed between a person’s first and last name.','A person’s first name.','A person’s family name.','A person’s family name.','A person’s family name.','The number of years a person has lived.','The annual day of a person’s birth.','The day, month and year a person was born.','A phrase saying a person began life in a place.','A phrase stating a person’s age in years.','A phrase stating a person’s place of origin.','A number used to call a person.','A system for sending electronic messages.','The address used for electronic messages.','A place where a person lives or receives mail.','A code used for postal delivery.'],
  es: ['El nombre completo de una persona.','Un nombre entre el nombre y el apellido.','El primer nombre de una persona.','El apellido de una persona.','El apellido de una persona.','El apellido de una persona.','El número de años que una persona ha vivido.','El día anual del nacimiento.','El día, mes y año del nacimiento.','Una frase que dice dónde nació una persona.','Una frase que dice la edad de una persona.','Una frase que dice el origen de una persona.','Un número para llamar a una persona.','Un sistema para enviar mensajes electrónicos.','La dirección para enviar mensajes electrónicos.','El lugar donde una persona vive o recibe correo.','Un código para la entrega postal.'],
  fr: ['Le nom complet d’une personne.','Un prénom placé entre le prénom et le nom de famille.','Le premier prénom d’une personne.','Le nom de famille d’une personne.','Le nom de famille d’une personne.','Le nom de famille d’une personne.','Le nombre d’années vécues par une personne.','Le jour annuel de la naissance.','Le jour, le mois et l’année de la naissance.','Une formule indiquant où une personne est née.','Une formule indiquant l’âge d’une personne.','Une formule indiquant l’origine d’une personne.','Un numéro pour appeler une personne.','Un système pour envoyer des messages électroniques.','L’adresse pour envoyer des messages électroniques.','Le lieu où une personne habite ou reçoit du courrier.','Un code pour la livraison du courrier.'],
  hy: ['Մարդու ամբողջական անունը.','Առաջին և ազգանվան միջև դրվող անուն.','Մարդու առաջին անունը.','Մարդու ազգանունը.','Մարդու ազգանունը.','Մարդու ազգանունը.','Մարդու ապրած տարիների թիվը.','Ծննդյան ամենամյա օրը.','Ծննդյան օրը, ամիսը և տարին.','Մարդու ծննդավայրը ցույց տվող արտահայտություն.','Մարդու տարիքը ցույց տվող արտահայտություն.','Մարդու ծագումը ցույց տվող արտահայտություն.','Մարդուն զանգելու համար օգտագործվող թիվ.','Էլեկտրոնային հաղորդագրություններ ուղարկելու համակարգ.','Էլեկտրոնային հաղորդագրությունների հասցե.','Մարդու բնակության կամ փոստ ստանալու վայր.','Փոստային доставման կոդ.'],
  it: ['Il nome completo di una persona.','Un nome tra il nome e il cognome.','Il primo nome di una persona.','Il cognome di una persona.','Il cognome di una persona.','Il cognome di una persona.','Il numero degli anni vissuti da una persona.','Il giorno annuale della nascita.','Il giorno, mese e anno della nascita.','Una frase che indica dove una persona è nata.','Una frase che indica l’età di una persona.','Una frase che indica l’origine di una persona.','Un numero per chiamare una persona.','Un sistema per inviare messaggi elettronici.','L’indirizzo per inviare messaggi elettronici.','Il luogo dove una persona vive o riceve posta.','Un codice per la consegna postale.'],
  ka: ['პირის სრული სახელი.','სახელი პირველი სახელისა და გვარის შორის.','პირის პირველი სახელი.','პირის გვარი.','პირის გვარი.','პირის გვარი.','პირის прожිතი წლების რაოდენობა.','დაბადების ყოველწლიური დღე.','დაბადების დღე, თვე და წელი.','ფრაზა, რომელიც ასახავს დაბადების ადგილს.','ფრაზა, რომელიც ასახავს პირის ასაკს.','ფრაზა, რომელიც ასახავს პირის წარმოშობას.','ნომერი პირის დარეკვისთვის.','ელექტრონული შეტყობინებების გაგზავნის სისტემა.','ელექტრონული შეტყობინებების მისამართი.','ადგილი, სადაც პირი ცხოვრობს ან ფოსტას იღებს.','კოდი საფოსტო доставისთვის.'],
  pt: ['O nome completo de uma pessoa.','Um nome entre o primeiro nome e o apelido.','O primeiro nome de uma pessoa.','O apelido de uma pessoa.','O apelido de uma pessoa.','O apelido de uma pessoa.','O número de anos que uma pessoa viveu.','O dia anual do nascimento.','O dia, mês e ano do nascimento.','Uma frase que diz onde uma pessoa nasceu.','Uma frase que diz a idade de uma pessoa.','Uma frase que diz a origem de uma pessoa.','Um número para telefonar a uma pessoa.','Um sistema para enviar mensagens eletrónicas.','O endereço para enviar mensagens eletrónicas.','O lugar onde uma pessoa vive ou recebe correio.','Um código para entrega postal.'],
  ru: ['Полное имя человека.','Имя между именем и фамилией.','Первое имя человека.','Фамилия человека.','Фамилия человека.','Фамилия человека.','Число прожитых человеком лет.','Ежегодный день рождения.','День, месяц и год рождения.','Фраза, которая называет место рождения.','Фраза, которая называет возраст.','Фраза, которая называет место происхождения.','Номер для телефонного звонка.','Система отправки электронных сообщений.','Адрес для электронных сообщений.','Место, где человек живёт или получает почту.','Код для почтовой доставки.'],
  tt: ['Кешенең тулы исеме.','Исемнең урта өлеше.','Кешенең беренче исеме.','Кешенең фамилиясе.','Кешенең фамилиясе.','Кешенең фамилиясе.','Кешенең яшәгән еллары саны.','Туган көннең ел саен килгән көне.','Кешенең туган көне, ае һәм елы.','Кешенең кайда туганын белдерүче сүз.','Кешенең яшен белдерүче сүз.','Кешенең кайдан икәнен белдерүче сүз.','Кешегә телефон шалтырату номеры.','Электрон хәбәрләр җибәрү системасы.','Электрон хәбәрләр җибәрү адресы.','Кешенең яшәү яки почта алу урыны.','Почта доставкасы өчен код.']
};

const pluralForms = {
  ba: ['тулы исемдәр','атаның исемдәре','исемдәр','фамилиялар','фамилиялар','фамилиялар','йәштәр','тыуған көндәр','тыуған көндәр','', '', '', 'телефон номерҙары','электрон почталар','электрон почта адрестары','адрестар','почта индекстары'],
  br: ['ennoù klok','ennoù kreiz','anvioù-bihan','anvioù-familh','anvioù-familh','anvioù-familh','oadoù','deizioù-ha-bloaz','deiziadoù ganedigezh','','','', 'niveroù pellgomz','posteloù','chomlec’hioù postel','chomlec’hioù','kodoù post'],
  cv: ['тулли ятсем','атте ячӗсем','ятсем','фамилисем','фамилисем','фамилисем','вӑхӑтсем','тӑван кунсем','çуралнӑ кунсем','','','', 'телефон номерӗсем','электрон почтсем','электрон почта адресӗсем','адрессем','почта индексӗсем'],
  de: ['vollständige Namen','Zweitnamen','Vornamen','Nachnamen','Nachnamen','Familiennamen','Alter','Geburtstage','Geburtsdaten','','','', 'Telefonnummern','E-Mails','E-Mail-Adressen','Adressen','Postleitzahlen'],
  el: ['πλήρη ονόματα','μεσαία ονόματα','ονόματα','επώνυμα','επώνυμα','επώνυμα','ηλικίες','γενέθλια','ημερομηνίες γέννησης','','','', 'αριθμοί τηλεφώνου','ηλεκτρονικά ταχυδρομεία','διευθύνσεις ηλεκτρονικού ταχυδρομείου','διευθύνσεις','ταχυδρομικοί κώδικες'],
  en: ['full names','middle names','first names','last names','surnames','family names','ages','birthdays','dates of birth','','','', 'phone numbers','emails','email addresses','addresses','postcodes'],
  es: ['nombres completos','segundos nombres','nombres','apellidos','apellidos','apellidos','edades','cumpleaños','fechas de nacimiento','','','', 'números de teléfono','correos electrónicos','direcciones de correo electrónico','direcciones','códigos postales'],
  fr: ['noms complets','deuxièmes prénoms','prénoms','noms de famille','noms de famille','noms de famille','âges','anniversaires','dates de naissance','','','', 'numéros de téléphone','courriels','adresses électroniques','adresses','codes postaux'],
  hy: ['ամբողջական անուններ','միջին անուններ','անուններ','ազգանուններ','ազգանուններ','ազգանուններ','տարիքներ','ծննդյան օրեր','ծննդյան ամսաթվեր','','','', 'հեռախոսահամարներ','էլփոստեր','էլփոստի հասցեներ','հասցեներ','փոստային ինդեքսներ'],
  it: ['nomi completi','secondi nomi','nomi','cognomi','cognomi','cognomi','età','compleanni','date di nascita','','','', 'numeri di telefono','e-mail','indirizzi e-mail','indirizzi','codici postali'],
  ka: ['სრული სახელები','შუა სახელები','სახელები','გვარები','გვარები','გვარები','ასაკები','დაბადების დღეები','დაბადების თარიღები','','','', 'ტელეფონის ნომრები','ელექტრონული ფოსტები','ელფოსტის მისამართები','მისამართები','საფოსტო ინდექსები'],
  pt: ['nomes completos','segundos nomes','primeiros nomes','apelidos','sobrenomes','sobrenomes','idades','aniversários','datas de nascimento','','','', 'números de telefone','e-mails','endereços de e-mail','endereços','códigos postais'],
  ru: ['полные имена','отчества','имена','фамилии','фамилии','фамилии','возрасты','дни рождения','даты рождения','','','', 'номера телефонов','электронные почты','адреса электронной почты','адреса','почтовые индексы'],
  tt: ['тулы исемнәр','урта исемнәр','исемнәр','фамилияләр','фамилияләр','фамилияләр','яшьләр','туган көннәр','туган көн даталары','','','', 'телефон номерлары','электрон почталар','электрон почта адреслары','адреслар','почта индексы']
};

const examplePrefixes = {
  ba: 'Был ', br: 'Setu ', cv: 'Ку ', de: 'Das ist ', el: 'Αυτό είναι ',
  en: 'This is ', es: 'Esto es ', fr: 'C’est ', hy: 'Սա ', it: 'Questo è ',
  ka: 'ეს არის ', pt: 'Isso é ', ru: 'Это ', tt: 'Бу '
};
const phrasePrefixes = {
  ba: 'Мин «', br: 'Me a implij ar frazen «', cv: 'Эпӗ «', de: 'Ich benutze die Wendung „',
  el: 'Χρησιμοποιώ τη φράση «', en: 'I use the phrase “', es: 'Uso la frase «',
  fr: 'J’utilise la formule « ', hy: 'Օգտվում եմ «', it: 'Uso la frase «',
  ka: 'ვიყენებ ფრაზას «', pt: 'Uso a frase «', ru: 'Я использую фразу «',
  tt: 'Мин «'
};
const phraseSuffixes = {
  ba: '» һүҙҙе кулланам.', br: '».', cv: '» фразана усӑ куратӑп.', de: '“.',
  el: '».', en: '”.', es: '».', fr: ' ».', hy: '» արտահայտությունից։',
  it: '».', ka: '».', pt: '».', ru: '».', tt: '» фразасын кулланам.'
};

const cyrillicMaps = {
  ba: {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya',ә:'a',ө:'o',ү:'u',ң:'ng',җ:'zh',һ:'h',ҡ:'q',ғ:'gh',ҙ:'z',ҫ:'s'},
  cv: {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya',ӑ:'ă',ӗ:'ĕ',ҫ:'ś',ӳ:'ü'},
  ru: {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'},
  tt: {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya',ә:'a',ө:'o',ү:'u',ң:'ng',җ:'zh',һ:'h'}
};
const armenianMap = {ա:'a',բ:'b',գ:'g',դ:'d',ե:'e',զ:'z',է:'e',ը:'y',թ:'t',ժ:'zh',ի:'i',լ:'l',խ:'kh',ծ:'ts',կ:'k',հ:'h',ձ:'dz',ղ:'gh',ճ:'ch',մ:'m',յ:'y',ն:'n',շ:'sh',ո:'o',չ:'ch',պ:'p',ջ:'j',ռ:'r',ս:'s',վ:'v',տ:'t',ր:'r',ց:'ts',ւ:'u',փ:'p',ք:'q',օ:'o',ֆ:'f'};
const georgianMap = {ა:'a',ბ:'b',გ:'g',დ:'d',ე:'e',ვ:'v',ზ:'z',თ:'t',ი:'i',კ:'k',ლ:'l',მ:'m',ნ:'n',ო:'o',პ:'p',ჟ:'zh',რ:'r',ს:'s',ტ:'t',უ:'u',ფ:'p',ქ:'k',ღ:'gh',ყ:'q',შ:'sh',ჩ:'ch',ც:'ts',ძ:'dz',წ:'ts',ჭ:'ch',ხ:'kh',ჯ:'j',ჰ:'h'};
const greekMap = {α:'a',β:'v',γ:'g',δ:'d',ε:'e',ζ:'z',η:'i',θ:'th',ι:'i',κ:'k',λ:'l',μ:'m',ν:'n',ξ:'x',ο:'o',π:'p',ρ:'r',σ:'s',ς:'s',τ:'t',υ:'y',φ:'f',χ:'ch',ψ:'ps',ω:'o',ά:'a',έ:'e',ή:'i',ί:'i',ό:'o',ύ:'y',ώ:'o'};

function transliterate(lang, text) {
  const map = lang === 'hy' ? armenianMap : lang === 'ka' ? georgianMap : lang === 'el' ? greekMap : cyrillicMaps[lang];
  if (!map) return text;
  return [...text].map(ch => map[ch] ?? map[ch.toLowerCase()] ?? ch).join('');
}

function slugify(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}

function makeEntry(lang, concept, word, id, definition, plural) {
  const phrase = concept === 'born in' || concept === 'years old' || concept === 'from';
  const entry = {
    id,
    word,
    language: lang,
    level: 'A1',
    introduced_at: 'A1',
    cefr_views: {
      A1: {
        definitions: [definition],
        examples: [phrase ? `${phrasePrefixes[lang]}${word}${phraseSuffixes[lang]}` : `${examplePrefixes[lang]}${word}.`]
      }
    },
    theme: 'communication',
    sub_theme: 'personal_info',
    updated: TODAY,
    no_emoji: true,
    pos: phrase ? 'sentence' : 'noun',
    unit_type: phrase ? 'sentence' : 'word',
    register: 'neutral',
    sense: concept.replace(/[^a-z]+/g,'-').replace(/^-|-$/g,''),
    sense_label: word,
    no_antonym: true,
    status: 'needs_review'
  };
  if (phrase) {
    entry.form = 'phrase';
  } else {
    entry.form = 'noun';
    entry.countability = 'countable';
    entry.plural_form = plural;
  }
  if (['ba','cv','el','hy','ka','ru','tt'].includes(lang)) {
    entry.transliteration = transliterate(lang, word);
  } else {
    entry.transcription = `/${word.toLowerCase()}/`;
  }
  return entry;
}

const filesByLang = {};
const rowsByFile = new Map();
const entriesById = new Map();
const entriesByWord = new Map();
for (const lang of Object.keys(terms)) {
  const dir = path.join(ROOT, 'vocabulary', lang, 'a1');
  filesByLang[lang] = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => path.join(dir, f));
  for (const file of filesByLang[lang]) {
    const rows = readJson(file);
    rowsByFile.set(file, rows);
    for (const entry of rows) {
      entriesById.set(entry.id, { entry, file, rows });
      const key = `${lang}:${String(entry.word || '').toLowerCase()}`;
      if (!entriesByWord.has(key)) entriesByWord.set(key, []);
      entriesByWord.get(key).push({ entry, file, rows });
    }
  }
}

const conceptIds = {};
const usedIds = new Set();
const changedFiles = new Set();
const newIds = {};

for (const lang of Object.keys(terms)) {
  conceptIds[lang] = {};
  newIds[lang] = [];
  for (let i = 0; i < concepts.length; i += 1) {
    const concept = concepts[i];
    const alternatives = terms[lang][i];
    const word = alternatives[0];
    const phrase = concept === 'born in' || concept === 'years old' || concept === 'from';
    const desiredPos = phrase ? 'sentence' : 'noun';
    let found = null;
    for (const alternative of alternatives) {
      const candidates = entriesByWord.get(`${lang}:${alternative.toLowerCase()}`) || [];
      found = candidates.find(x => !usedIds.has(x.entry.id) && x.entry.pos === desiredPos);
      if (found) break;
    }
    if (found) {
      const entry = found.entry;
      entry.theme = 'communication';
      entry.sub_theme = 'personal_info';
      entry.updated = TODAY;
      entry.sense = concept.replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
      entry.sense_label = word;
      entry.no_antonym = true;
      delete entry.antonym_ids;
      delete entry.synonym_ids;
      changedFiles.add(found.file);
      usedIds.add(entry.id);
      conceptIds[lang][concept] = entry.id;
      continue;
    }
    const base = slugify(transliterate(lang, word));
    let id = `${lang}:${base}:${phrase ? 'sentence' : 'noun'}`;
    let suffix = 1;
    while (entriesById.has(id) || usedIds.has(id)) {
      id = `${lang}:${base}-${suffix}:${phrase ? 'sentence' : 'noun'}`;
      suffix += 1;
    }
    const entry = makeEntry(lang, concept, word, id, defs[lang][i], pluralForms[lang][i]);
    const file = path.join(ROOT, 'vocabulary', lang, 'a1', 'personal-info.json');
    if (!rowsByFile.has(file)) rowsByFile.set(file, []);
    const rows = rowsByFile.get(file);
    rows.push(entry);
    entriesById.set(id, { entry, file, rows });
    entriesByWord.set(`${lang}:${word.toLowerCase()}`, [{ entry, file, rows }]);
    changedFiles.add(file);
    usedIds.add(id);
    conceptIds[lang][concept] = id;
    newIds[lang].push(id);
  }
}

for (const lang of Object.keys(terms)) {
  const ids = conceptIds[lang];
  const setSynonyms = (concept, related) => {
    const entry = entriesById.get(ids[concept]).entry;
    entry.synonym_ids = related.map(c => ids[c]);
  };
  setSynonyms('last name', ['surname','family name']);
  setSynonyms('surname', ['last name','family name']);
  setSynonyms('family name', ['last name','surname']);
  setSynonyms('email', ['email address']);
  setSynonyms('email address', ['email']);
}

for (const file of changedFiles) writeJson(file, rowsByFile.get(file));

const report = ['# Personal information review, 2026-12-27', '', 'All newly authored entries carry `status: needs_review`. Native-speaker confirmation is needed for the words, forms, transliterations and monolingual definitions.', '', 'Sources checked: existing A1 entries, repository transliteration conventions, the schema and the local A1 quality rules. No external native-speaker source was available.', ''];
for (const lang of Object.keys(terms)) {
  report.push(`## ${lang}`, '', ...newIds[lang].map(id => `- \`${id}\``), '');
}
fs.writeFileSync(path.join(ROOT, 'reports', 'needs-review', 'personal-information-2026-12-27.md'), report.join('\n') + '\n');

const counts = Object.fromEntries(Object.entries(newIds).map(([lang, ids]) => [lang, ids.length]));
console.log(JSON.stringify({ concepts: concepts.length, languages: Object.keys(terms).length, newEntries: Object.values(counts).reduce((a,b) => a+b,0), counts }, null, 2));
