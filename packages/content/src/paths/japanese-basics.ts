import type { Scene } from './scene';

// Original study drafts. The level bands are teaching estimates for owner review.
export const japaneseBasics: Scene[] = [
  {
    slug: 'greetings', topic: 'Greeting a neighbor', title: 'Greet a neighbor and say goodbye',
    category: 'Essentials', level: 0, roles: ['Neighbor', 'Resident'],
    words: `おはようございます|good morning (polite)|おはよう ございます|先生、おはようございます。|Good morning, teacher.|せんせい、おはようございます。
こんにちは|hello (daytime)|こんにちわ|こんにちは、田中さん。|Hello, Tanaka.|こんにちは、たなかさん。
こんばんは|good evening|こんばんわ|皆さん、こんばんは。|Good evening, everyone.|みなさん、こんばんは。
おやすみなさい|good night|おやすみなさい|お母さん、おやすみなさい。|Good night, Mom.|おかあさん、おやすみなさい。
ありがとうございます|thank you (polite)|ありがとう ございます|どうもありがとうございます。|Thank you very much.|どうもありがとうございます。
すみません|excuse me or sorry|すみません|すみません、遅れました。|Sorry I’m late.|すみません、おくれました。
はい|yes|はい|はい、そうです。|Yes, that’s right.|はい、そうです。
いいえ|no|いいえ|いいえ、まだです。|No, not yet.|いいえ、まだです。
また明日|see you tomorrow|また あした|じゃあ、また明日。|Well, see you tomorrow.|じゃあ、またあした。
では、また|see you again|でわ また|では、また来週。|See you next week, then.|では、またらいしゅう。`,
    dialogue: `こんばんは、田中さん。|Good evening, Tanaka.|こんばんは、たなかさん。
こんばんは。/いつも/ありがとうございます。|Good evening. Thanks for all your help.|こんばんは。いつもありがとうございます。
では、/また明日。|See you tomorrow, then.|では、またあした。
はい、おやすみなさい。|Yes, good night.|はい、おやすみなさい。`,
    grammar: 'Add さん after someone else’s name to address them politely. The final は in こんにちは and こんばんは sounds like わ.',
    tip: 'With close friends you can shorten おはようございます to おはよう. Use the longer greeting with a new neighbor.',
  },
  {
    slug: 'introductions', topic: 'First meetings', title: 'Give your name and where you are from',
    category: 'People', level: 0, roles: ['Classmate', 'New student'],
    words: `はじめまして|nice to meet you|はじめまして|はじめまして、森です。|Nice to meet you, I’m Mori.|はじめまして、もりです。
私|I|わたし|私はリンです。|I’m Lin.|わたしはリンです。
名前|name|なまえ|お名前は？|What’s your name?|おなまえは？
学生|student|がくせい|学生です。|I’m a student.|がくせいです。
会社員|company employee|かいしゃいん|父は会社員です。|My father works for a company.|ちちはかいしゃいんです。
日本|Japan|にほん|日本は初めてです。|It’s my first time in Japan.|にほんははじめてです。
どこ|where|どこ|ご出身はどこですか。|Where are you from?|ごしゅっしんはどこですか。
出身|place of origin|しゅっしん|大阪出身です。|I’m from Osaka.|おおさかしゅっしんです。
来ました|came|きました|カナダから来ました。|I came from Canada.|カナダからきました。
よろしくお願いします|pleased to meet you|よろしく おねがいします|どうぞよろしくお願いします。|It’s a pleasure to meet you.|どうぞよろしくおねがいします。`,
    dialogue: `はじめまして、森です。|Nice to meet you, I’m Mori.|はじめまして、もりです。
はじめまして、/リンです。|Nice to meet you, I’m Lin.|はじめまして、リンです。
ご出身は/どこですか。|Where are you from?|ごしゅっしんはどこですか。
カナダです。よろしくお願いします。|Canada. Pleased to meet you.|カナダです。よろしくおねがいします。`,
    grammar: 'Put です after a name or noun for a polite statement. Adding か makes a question. You can omit 私は when it is clear you mean yourself.',
    tip: 'はじめまして opens a first meeting. よろしくお願いします often closes the introduction and signals goodwill.',
  },
  {
    slug: 'clarification', topic: 'Conversation help', title: 'Ask someone to repeat a word',
    category: 'Essentials', level: 0, roles: ['Teacher', 'Learner'],
    words: `もう一度|one more time|もう いちど|もう一度読んでください。|Please read it again.|もういちどよんでください。
ゆっくり|slowly|ゆっくり|ゆっくり話してください。|Please speak slowly.|ゆっくりはなしてください。
分かりません|I don’t understand|わかりません|まだ分かりません。|I still don’t understand.|まだわかりません。
分かりました|I understand now|わかりました|はい、分かりました。|Yes, I understand now.|はい、わかりました。
言ってください|please say it|いって ください|日本語で言ってください。|Please say it in Japanese.|にほんごでいってください。
書いてください|please write it|かいて ください|ここに書いてください。|Please write it here.|ここにかいてください。
英語|English|えいご|英語で何ですか。|What is it in English?|えいごでなんですか。
日本語|Japanese language|にほんご|日本語で何と言いますか。|How do you say it in Japanese?|にほんごでなんといいますか。
意味|meaning|いみ|どういう意味ですか。|What does it mean?|どういういみですか。
何|what (before です)|なん|これは何ですか。|What is this?|これはなんですか。`,
    dialogue: `これは切符です。|This is a ticket.|これはきっぷです。
すみません、/もう一度/言ってください。|Excuse me, please say it again.|すみません、もういちどいってください。
切符です。/電車の切符です。|It’s a ticket. A train ticket.|きっぷです。でんしゃのきっぷです。
分かりました。ありがとうございます。|I understand now. Thank you.|わかりました。ありがとうございます。`,
    grammar: 'Use a verb in its て form plus ください for a request. 言う becomes 言って and 書く becomes 書いて. Put the language before で.',
    tip: 'A quick すみません before asking for help makes an interruption sound gentler.',
  },
  {
    slug: 'counters', topic: 'Numbers and counters', title: 'Count people, bottles and sheets',
    category: 'Essentials', level: 0, roles: ['Picnic host', 'Guest'],
    words: `一つ|one item|ひとつ|りんごを一つください。|One apple, please.|りんごをひとつください。
二つ|two items|ふたつ|箱が二つあります。|There are two boxes.|はこがふたつあります。
三つ|three items|みっつ|パンを三つ買います。|I’ll buy three rolls.|パンをみっつかいます。
いくつ|how many items|いくつ|いくつ要りますか。|How many do you need?|いくついりますか。
一人|one person|ひとり|一人で来ました。|I came alone.|ひとりできました。
二人|two people|ふたり|二人です。|There are two of us.|ふたりです。
三人|three people|さんにん|三人で行きます。|Three of us will go.|さんにんでいきます。
一本|one long object|いっぽん|ペンを一本貸してください。|Please lend me one pen.|ペンをいっぽんかしてください。
二本|two long objects|にほん|水を二本買います。|I’ll buy two bottles of water.|みずをにほんかいます。
一枚|one flat item|いちまい|お皿が一枚あります。|There’s one plate.|おさらがいちまいあります。`,
    dialogue: `何人ですか。|How many people are there?|なんにんですか。
大人が/二人です。|There are two adults.|おとながふたりです。
おにぎりは/いくつ/要りますか。|How many rice balls do you need?|おにぎりはいくついりますか。
三つお願いします。|Three, please.|みっつおねがいします。`,
    grammar: 'A count can follow the noun and its particle, as in 水を二本. For people learn 一人 and 二人 separately. From 三人 the ending is usually にん.',
    tip: 'Listen for the doubled consonant in 一本 (いっぽん). Hold the pause before ぽ for one beat.',
  },
  {
    slug: 'calendar', topic: 'Calendar dates', title: 'Check the date of an event',
    category: 'Essentials', level: 0, roles: ['Visitor', 'Organizer'],
    words: `今日|today|きょう|今日は休みです。|Today is a day off.|きょうはやすみです。
明日|tomorrow|あした|明日会いましょう。|Let’s meet tomorrow.|あしたあいましょう。
今月|this month|こんげつ|今月は忙しいです。|I’m busy this month.|こんげつはいそがしいです。
来月|next month|らいげつ|来月行きます。|I’ll go next month.|らいげついきます。
何月|which month|なんがつ|誕生日は何月ですか。|What month is your birthday?|たんじょうびはなんがつですか。
何日|which day of the month|なんにち|今日は何日ですか。|What’s today’s date?|きょうはなんにちですか。
四月|April|しがつ|四月に始まります。|It starts in April.|しがつにはじまります。
一日|first day of the month|ついたち|五月一日です。|It’s May first.|ごがつついたちです。
二日|second day of the month|ふつか|六月二日に会います。|We’ll meet on June second.|ろくがつふつかにあいます。
十日|tenth day of the month|とおか|三月十日に行きます。|I’ll go on March tenth.|さんがつとおかにいきます。`,
    dialogue: `お祭りは何月ですか。|What month is the festival?|おまつりはなんがつですか。
来月の/四月です。|It’s next month, in April.|らいげつのしがつです。
四月の/何日ですか。|What day in April?|しがつのなんにちですか。
十日です。|The tenth.|とおかです。`,
    grammar: 'Say the month before the day, as in 四月十日. Use に after a specific date to say when something happens. 今日 and 明日 usually stand alone.',
    tip: 'On a calendar 一日 reads ついたち. For the length of one day the same characters usually read いちにち.',
  },
  {
    slug: 'clock', topic: 'Telling the time', title: 'Check opening and closing times',
    category: 'Essentials', level: 0, roles: ['Visitor', 'Receptionist'],
    words: `今|now|いま|今、駅です。|I’m at the station now.|いま、えきです。
何時|what time|なんじ|今何時ですか。|What time is it now?|いまなんじですか。
午前|a.m.|ごぜん|午前十時です。|It’s ten a.m.|ごぜんじゅうじです。
午後|p.m.|ごご|午後二時です。|It’s two p.m.|ごごにじです。
九時|nine o’clock|くじ|九時に開きます。|It opens at nine.|くじにあきます。
四時|four o’clock|よじ|もう四時です。|It’s four already.|もうよじです。
半|half past|はん|三時半です。|It’s half past three.|さんじはんです。
十分|ten minutes|じゅっぷん|あと十分です。|Ten more minutes.|あとじゅっぷんです。
から|from (starting time)|から|八時からです。|It’s from eight.|はちじからです。
まで|until|まで|五時までです。|It’s until five.|ごじまでです。`,
    dialogue: `何時からですか。|What time do you open?|なんじからですか。
午前/九時からです。|We open at nine a.m.|ごぜんくじからです。
今日は/何時までですか。|What time do you close today?|きょうはなんじまでですか。
午後四時半までです。|We’re open until four thirty p.m.|ごごよじはんまでです。`,
    grammar: 'Put から after a starting point and まで after an endpoint. 九時から四時まで means from nine to four. Add 半 right after 時 for half past.',
    tip: 'Timetables often use the 24-hour clock. A closing time of 16:30 is 午後四時半.',
  },
  {
    slug: 'family', topic: 'Family and relatives', title: 'Introduce people in a family photo',
    category: 'People', level: 0, roles: ['Friend', 'Photo owner'],
    words: `家族|family|かぞく|家族の写真です。|This is a family photo.|かぞくのしゃしんです。
父|my father|ちち|父は医者です。|My father is a doctor.|ちちはいしゃです。
母|my mother|はは|母は元気です。|My mother is well.|はははげんきです。
兄|my older brother|あに|兄は大学生です。|My older brother is a university student.|あにはだいがくせいです。
姉|my older sister|あね|姉は京都にいます。|My older sister is in Kyoto.|あねはきょうとにいます。
弟|my younger brother|おとうと|弟は十歳です。|My younger brother is ten.|おとうとはじゅっさいです。
妹|my younger sister|いもうと|妹が二人います。|I have two younger sisters.|いもうとがふたりいます。
お父さん|your father|おとうさん|お父さんはお元気ですか。|Is your father well?|おとうさんはおげんきですか。
お母さん|your mother|おかあさん|お母さんは先生ですか。|Is your mother a teacher?|おかあさんはせんせいですか。
子ども|child|こども|子どもが一人います。|I have one child.|こどもがひとりいます。`,
    dialogue: `ご家族の写真ですか。|Is this a photo of your family?|ごかぞくのしゃしんですか。
はい、/父と/母です。|Yes, that’s my father and mother.|はい、ちちとははです。
この人は/お姉さんですか。|Is this your older sister?|このひとはおねえさんですか。
いいえ、妹です。|No, it’s my younger sister.|いいえ、いもうとです。`,
    grammar: 'Use と between nouns to mean “and.” Use の to connect a person to a relative, as in 私の姉. To say you have a sibling, use がいます.',
    tip: 'When talking to someone outside the family, 父 and 母 refer to your own parents. お父さん and お母さん also work when speaking directly to your parents.',
  },
  {
    slug: 'food', topic: 'Food and drinks', title: 'Choose something to eat for lunch',
    category: 'Food', level: 1, roles: ['Host', 'Guest'],
    words: `ご飯|cooked rice or a meal|ごはん|ご飯を少しください。|A little rice, please.|ごはんをすこしください。
パン|bread|パン|朝はパンを食べます。|I eat bread in the morning.|あさはパンをたべます。
魚|fish|さかな|魚が好きです。|I like fish.|さかながすきです。
肉|meat|にく|肉は食べません。|I don’t eat meat.|にくはたべません。
野菜|vegetables|やさい|野菜を洗います。|I wash the vegetables.|やさいをあらいます。
卵|egg|たまご|卵が二つあります。|There are two eggs.|たまごがふたつあります。
水|water|みず|水を飲みます。|I drink water.|みずをのみます。
お茶|tea|おちゃ|温かいお茶をください。|Hot tea, please.|あたたかいおちゃをください。
食べます|eat|たべます|昼に何を食べますか。|What do you eat at noon?|ひるになにをたべますか。
飲みます|drink|のみます|何を飲みますか。|What will you drink?|なにをのみますか。`,
    dialogue: `お昼は何を食べますか。|What will you have for lunch?|おひるはなにをたべますか。
魚と/ご飯を/食べます。|I’ll have fish and rice.|さかなとごはんをたべます。
お茶も/飲みますか。|Would you like tea too?|おちゃものみますか。
はい、お願いします。|Yes, please.|はい、おねがいします。`,
    grammar: 'Mark what you eat or drink with を, pronounced お. In a follow-up question も can take its place to mean “also,” as in お茶も飲みますか。',
    tip: 'You may hear いただきます just before eating. It expresses appreciation for the meal.',
  },
  {
    slug: 'cafe', topic: 'At a café', title: 'Order a drink to go',
    category: 'Food', level: 1, roles: ['Barista', 'Customer'],
    words: `コーヒー|coffee|コーヒー|ホットコーヒーをお願いします。|Hot coffee, please.|ホットコーヒーをおねがいします。
紅茶|black tea|こうちゃ|紅茶にします。|I’ll have black tea.|こうちゃにします。
牛乳|milk|ぎゅうにゅう|牛乳を入れますか。|Would you like milk in it?|ぎゅうにゅうをいれますか。
砂糖|sugar|さとう|砂糖はいりません。|I don’t need sugar.|さとうはいりません。
氷|ice|こおり|氷なしでお願いします。|No ice, please.|こおりなしでおねがいします。
冷たい|cold to the touch|つめたい|冷たい飲み物はありますか。|Do you have any cold drinks?|つめたいのみものはありますか。
温かい|warm|あたたかい|温かいのをください。|A warm one, please.|あたたかいのをください。
一杯|one cupful|いっぱい|コーヒーを一杯ください。|One cup of coffee, please.|コーヒーをいっぱいください。
店内|inside the café|てんない|店内で飲みます。|I’ll drink it here.|てんないでのみます。
持ち帰り|takeout|もちかえり|持ち帰りはできますか。|Can I get it to go?|もちかえりはできますか。`,
    dialogue: `ご注文は？|What would you like?|ごちゅうもんは？
冷たい/紅茶を/一杯/お願いします。|One iced black tea, please.|つめたいこうちゃをいっぱいおねがいします。
店内で/お召し上がりですか。|Will you be having that here?|てんないでおめしあがりですか。
持ち帰りでお願いします。|To go, please.|もちかえりでおねがいします。`,
    grammar: 'Put an い-adjective directly before a noun, as in 冷たい紅茶. Use a choice plus でお願いします to specify how you want the order.',
    tip: 'The staff phrase お召し上がりですか politely asks about your plans to eat or drink. You can simply answer 店内で or 持ち帰りで.',
  },
  {
    slug: 'restaurant', topic: 'Restaurant orders', title: 'Order a set meal and ask for the bill',
    category: 'Food', level: 1, roles: ['Server', 'Diner'],
    words: `メニュー|menu|メニュー|メニューを見せてください。|Please show me the menu.|メニューをみせてください。
注文|order|ちゅうもん|注文をお願いします。|Could we order, please?|ちゅうもんをおねがいします。
定食|set meal|ていしょく|魚の定食にします。|I’ll have the fish set meal.|さかなのていしょくにします。
うどん|thick wheat noodles|うどん|うどんはありますか。|Do you have udon?|うどんはありますか。
みそ汁|miso soup|みそしる|みそ汁が付きます。|It comes with miso soup.|みそしるがつきます。
おすすめ|recommendation|おすすめ|今日のおすすめは何ですか。|What do you recommend today?|きょうのおすすめはなんですか。
大盛り|large serving|おおもり|ご飯は大盛りで。|A large serving of rice, please.|ごはんはおおもりで。
おいしい|delicious|おいしい|この魚はおいしいです。|This fish is delicious.|このさかなはおいしいです。
お会計|bill or payment|おかいけい|お会計をお願いします。|Could I have the bill?|おかいけいをおねがいします。
ごちそうさまでした|thank you for the meal|ごちそうさまでした|どうもごちそうさまでした。|Thank you very much for the meal.|どうもごちそうさまでした。`,
    dialogue: `ご注文はお決まりですか。|Have you decided what to order?|ごちゅうもんはおきまりですか。
魚の/定食を/お願いします。|The fish set meal, please.|さかなのていしょくをおねがいします。
ご飯は/大盛りに/しますか。|Would you like a larger serving of rice?|ごはんはおおもりにしますか。
いいえ、普通でお願いします。|No, regular, please.|いいえ、ふつうでおねがいします。`,
    grammar: 'Use noun + にします to state a choice, as in 定食にします. To ask about making a portion larger, say 大盛りにしますか.',
    tip: 'At some restaurants you take the slip on your table to the register. A quiet ごちそうさまでした is a common way to thank staff as you leave.',
  },
  {
    slug: 'shopping', topic: 'Shopping and money', title: 'Ask a price and choose how to pay',
    category: 'Services', level: 1, roles: ['Shopper', 'Cashier'],
    words: `いくら|how much|いくら|二つでいくらですか。|How much for two?|ふたつでいくらですか。
百円|one hundred yen|ひゃくえん|一つ百円です。|It’s one hundred yen each.|ひとつひゃくえんです。
千円|one thousand yen|せんえん|全部で千円です。|The total is one thousand yen.|ぜんぶでせんえんです。
安い|inexpensive|やすい|こちらのほうが安いです。|This one is cheaper.|こちらのほうがやすいです。
高い|expensive|たかい|少し高いですね。|It’s a little expensive, isn’t it?|すこしたかいですね。
現金|cash|げんきん|今日は現金で払います。|I’ll pay in cash today.|きょうはげんきんではらいます。
カード|payment card|カード|カードは使えますか。|Can I use a card?|カードはつかえますか。
お釣り|change from a payment|おつり|百円のお釣りです。|Here’s one hundred yen in change.|ひゃくえんのおつりです。
袋|bag|ふくろ|袋を一枚ください。|One bag, please.|ふくろをいちまいください。
レシート|receipt|レシート|レシートは要りません。|I don’t need a receipt.|レシートはいりません。`,
    dialogue: `このかばんはいくらですか。|How much is this bag?|このかばんはいくらですか。
二千/五百円です。|It’s two thousand five hundred yen.|にせんごひゃくえんです。
カードは/使えますか。|Can I pay by card?|カードはつかえますか。
はい、使えます。|Yes, you can.|はい、つかえます。`,
    grammar: 'Put 円 after a number. For 2,500 yen, say 二千 (two thousand), 五百 (five hundred), then 円. The particle で in 現金で marks the means of payment.',
    tip: 'The cashier may ask 袋はご利用ですか to check whether you need a bag. 袋はいりません politely declines one.',
  },
  {
    slug: 'directions', topic: 'Street directions', title: 'Find a landmark on foot',
    category: 'Travel', level: 1, roles: ['Pedestrian', 'Local'],
    words: `右|right|みぎ|右に曲がります。|Turn right.|みぎにまがります。
左|left|ひだり|左を見てください。|Please look to the left.|ひだりをみてください。
まっすぐ|straight ahead|まっすぐ|橋までまっすぐ行きます。|Go straight to the bridge.|はしまでまっすぐいきます。
角|corner|かど|次の角を曲がります。|Turn at the next corner.|つぎのかどをまがります。
信号|traffic light|しんごう|信号の前で止まります。|Stop before the traffic light.|しんごうのまえでとまります。
道|road or path|みち|この道です。|It’s this road.|このみちです。
隣|next door|となり|銀行の隣です。|It’s next to the bank.|ぎんこうのとなりです。
向かい|opposite side|むかい|店の向かいです。|It’s across from the shop.|みせのむかいです。
郵便局|post office|ゆうびんきょく|郵便局はどこですか。|Where is the post office?|ゆうびんきょくはどこですか。
曲がります|turn|まがります|ここで曲がります。|Turn here.|ここでまがります。`,
    dialogue: `すみません、郵便局はどこですか。|Excuse me, where is the post office?|すみません、ゆうびんきょくはどこですか。
次の/角を/左に/曲がってください。|Turn left at the next corner, please.|つぎのかどをひだりにまがってください。
信号の/手前ですか。|Is it before the traffic light?|しんごうのてまえですか。
はい、銀行の隣です。|Yes, next to the bank.|はい、ぎんこうのとなりです。`,
    grammar: 'In 角を左に曲がる, を marks the corner you turn at and に marks the direction. Put a landmark before の隣 to say “next to” it.',
    tip: 'If someone points while explaining, you can check your understanding with こちらですか, meaning “This way?”',
  },
  {
    slug: 'trains', topic: 'Trains and stations', title: 'Check the platform and destination',
    category: 'Travel', level: 1, roles: ['Passenger', 'Station attendant'],
    words: `駅|station|えき|駅まで歩きます。|I’ll walk to the station.|えきまであるきます。
電車|train|でんしゃ|電車で行きます。|I’ll go by train.|でんしゃでいきます。
切符|ticket|きっぷ|切符を買います。|I’ll buy a ticket.|きっぷをかいます。
改札|ticket gate|かいさつ|改札の前で待ちます。|I’ll wait in front of the ticket gate.|かいさつのまえでまちます。
ホーム|platform|ホーム|ホームに人がいます。|There are people on the platform.|ホームにひとがいます。
何番線|which track|なんばんせん|何番線から出ますか。|Which track does it leave from?|なんばんせんからでますか。
普通|local train|ふつう|普通と急行のどちらに乗りますか。|Will you take the local or the express?|ふつうときゅうこうのどちらにのりますか。
急行|express train|きゅうこう|急行はここに止まります。|The express stops here.|きゅうこうはここにとまります。
乗ります|board a vehicle|のります|次の電車に乗ります。|I’ll take the next train.|つぎのでんしゃにのります。
降ります|get off|おります|上野で降ります。|I’ll get off at Ueno.|うえのでおります。`,
    dialogue: `京都行きは何番線ですか。|Which track is the train for Kyoto on?|きょうとゆきはなんばんせんですか。
三番線から/出ます。|It leaves from track three.|さんばんせんからでます。
この/急行は/京都に/止まりますか。|Does this express stop at Kyoto?|このきゅうこうはきょうとにとまりますか。
はい、止まります。|Yes, it does.|はい、とまります。`,
    grammar: 'Attach 行き (ゆき) to a place for a destination. Use に with the vehicle you board and で with the station where you get off.',
    tip: '普通 on a departure board often marks a local service. Check the stop list as service names and stopping patterns vary by line.',
  },
  {
    slug: 'routine', topic: 'Daily routines', title: 'Describe a typical weekday',
    category: 'Home', level: 1, roles: ['Friend', 'Commuter'],
    words: `毎朝|every morning|まいあさ|毎朝走ります。|I run every morning.|まいあさはしります。
起きます|get up|おきます|平日は六時に起きます。|I get up at six on weekdays.|へいじつはろくじにおきます。
顔を洗います|wash my face|かお お あらいます|まず、顔を洗います。|First, I wash my face.|まず、かおをあらいます。
歯を磨きます|brush my teeth|は お みがきます|食後に歯を磨きます。|I brush my teeth after eating.|しょくごにはをみがきます。
朝ご飯|breakfast|あさごはん|朝ご飯はパンです。|I have bread for breakfast.|あさごはんはパンです。
出かけます|go out|でかけます|八時に出かけます。|I go out at eight.|はちじにでかけます。
帰ります|return home|かえります|歩いて帰ります。|I walk home.|あるいてかえります。
お風呂|bath|おふろ|夜、お風呂に入ります。|I take a bath at night.|よる、おふろにはいります。
寝ます|go to bed|ねます|早く寝ます。|I go to bed early.|はやくねます。
いつも|always|いつも|いつも七時に起きます。|I always get up at seven.|いつもしちじにおきます。`,
    dialogue: `毎朝何時に起きますか。|What time do you get up every morning?|まいあさなんじにおきますか。
いつも/六時半に/起きます。|I always get up at six thirty.|いつもろくじはんにおきます。
朝ご飯は/家で/食べますか。|Do you eat breakfast at home?|あさごはんはいえでたべますか。
はい、七時に食べます。|Yes, I eat at seven.|はい、しちじにたべます。`,
    grammar: 'Use に for a clock time and で for the place of an action. 毎朝 describes frequency and needs no particle. The polite ます form can describe a habit.',
    tip: 'When leaving home, you can say 行ってきます. Someone staying at home might answer 行ってらっしゃい.',
  },
  {
    slug: 'school', topic: 'School and study', title: 'Check homework with a classmate',
    category: 'Work', level: 1, roles: ['Student', 'Classmate'],
    words: `学校|school|がっこう|学校に行きます。|I go to school.|がっこうにいきます。
教室|classroom|きょうしつ|教室にいます。|I’m in the classroom.|きょうしつにいます。
先生|teacher|せんせい|先生に聞きます。|I’ll ask the teacher.|せんせいにききます。
授業|class session|じゅぎょう|授業は九時からです。|Class starts at nine.|じゅぎょうはくじからです。
教科書|textbook|きょうかしょ|教科書を開いてください。|Please open your textbook.|きょうかしょをひらいてください。
ノート|notebook|ノート|新しいノートを買います。|I’ll buy a new notebook.|あたらしいノートをかいます。
宿題|homework|しゅくだい|宿題はありますか。|Is there any homework?|しゅくだいはありますか。
漢字|kanji characters|かんじ|漢字を五つ覚えます。|I’ll learn five kanji.|かんじをいつつおぼえます。
読みます|read|よみます|本を読みます。|I read a book.|ほんをよみます。
練習します|practice|れんしゅうします|毎日練習します。|I practice every day.|まいにちれんしゅうします。`,
    dialogue: `今日の宿題は何ですか。|What’s today’s homework?|きょうのしゅくだいはなんですか。
教科書の/十ページを/読みます。|We read page ten of the textbook.|きょうかしょのじゅうページをよみます。
漢字も/練習しますか。|Do we practice kanji too?|かんじもれんしゅうしますか。
はい、ノートに書きます。|Yes, we write them in our notebooks.|はい、ノートにかきます。`,
    grammar: 'Use の to narrow down a noun. 今日の宿題 means today’s homework and 教科書の十ページ means page ten of the textbook. An action noun like 練習 can take します.',
    tip: 'Address a teacher as 先生 or add 先生 to their surname, as in 森先生. There is no need to add さん as well.',
  },
  {
    slug: 'weather', topic: 'Weather and seasons', title: 'Plan for changing weather',
    category: 'Nature', level: 1, roles: ['Visitor', 'Friend'],
    words: `春|spring|はる|春は暖かいです。|Spring is warm.|はるはあたたかいです。
夏|summer|なつ|夏は海に行きます。|I go to the beach in summer.|なつはうみにいきます。
秋|autumn|あき|秋は涼しいです。|Autumn is cool.|あきはすずしいです。
冬|winter|ふゆ|冬は雪が降ります。|It snows in winter.|ふゆはゆきがふります。
晴れ|clear weather|はれ|今日は晴れです。|It’s sunny today.|きょうははれです。
雨|rain|あめ|午後は雨です。|It’ll rain this afternoon.|ごごはあめです。
雪|snow|ゆき|雪が降っています。|It’s snowing.|ゆきがふっています。
暑い|hot weather|あつい|今日は暑いです。|It’s hot today.|きょうはあついです。
寒い|cold weather|さむい|朝は寒いです。|It’s cold in the morning.|あさはさむいです。
傘|umbrella|かさ|傘を持っていきます。|I’ll take an umbrella.|かさをもっていきます。`,
    dialogue: `明日の天気はどうですか。|What’s the weather like tomorrow?|あしたのてんきはどうですか。
午前中は/晴れです。|It’ll be sunny in the morning.|ごぜんちゅうははれです。
午後は/雨ですか。|Will it rain in the afternoon?|ごごはあめですか。
はい、傘を持っていってください。|Yes, please take an umbrella.|はい、かさをもっていってください。`,
    grammar: 'Use a noun plus です for a forecast like 雨です. Use が降ります with 雨 or 雪 to describe precipitation. For temperature, an adjective such as 寒い goes before です.',
    tip: '暑いですね is a friendly way to open a summer conversation. For a hot drink, the word is written 熱い, also pronounced あつい.',
  },
  {
    slug: 'clothing', topic: 'Clothing and fit', title: 'Try on clothes and ask for another size',
    category: 'Services', level: 1, roles: ['Shopper', 'Assistant'],
    words: `服|clothing|ふく|新しい服を買います。|I’ll buy new clothes.|あたらしいふくをかいます。
シャツ|shirt|シャツ|白いシャツが欲しいです。|I want a white shirt.|しろいシャツがほしいです。
ズボン|trousers|ズボン|このズボンは長いです。|These trousers are long.|このズボンはながいです。
靴|shoes|くつ|靴を脱ぎます。|I’ll take off my shoes.|くつをぬぎます。
帽子|hat|ぼうし|帽子をかぶります。|I put on a hat.|ぼうしをかぶります。
サイズ|size|サイズ|このサイズでいいです。|This size is fine.|このサイズでいいです。
大きい|big|おおきい|もっと大きいのはありますか。|Do you have a bigger one?|もっとおおきいのはありますか。
小さい|small|ちいさい|少し小さいです。|It’s a little small.|すこしちいさいです。
着ます|put on a shirt or coat|きます|上着を着ます。|I put on a jacket.|うわぎをきます。
履きます|put on trousers or shoes|はきます|黒い靴を履きます。|I put on black shoes.|くろいくつをはきます。`,
    dialogue: `このシャツを着てみてもいいですか。|May I try on this shirt?|このシャツをきてみてもいいですか。
はい、/こちらで/どうぞ。|Yes, right over here.|はい、こちらでどうぞ。
もう少し/大きい/サイズは/ありますか。|Do you have a slightly larger size?|もうすこしおおきいサイズはありますか。
はい、お持ちします。|Yes, I’ll bring one.|はい、おもちします。`,
    grammar: 'Verb in the て form + みる means to try doing something. Add てもいいですか to ask permission, giving 着てみてもいいですか for “May I try it on?”',
    tip: 'Some fitting rooms have a raised floor. Look for signs asking you to take off your shoes before stepping up.',
  },
  {
    slug: 'health', topic: 'Health and symptoms', title: 'Explain when a symptom started',
    category: 'Health', level: 2, roles: ['Clinician', 'Patient'],
    words: `具合|physical condition|ぐあい|具合はどうですか。|How are you feeling?|ぐあいはどうですか。
風邪|common cold|かぜ|風邪をひきました。|I caught a cold.|かぜをひきました。
熱|fever|ねつ|昨日から熱があります。|I’ve had a fever since yesterday.|きのうからねつがあります。
せき|cough|せき|せきが出ます。|I have a cough.|せきがでます。
のど|throat|のど|のどが痛いです。|My throat hurts.|のどがいたいです。
頭|head|あたま|朝から頭が痛いです。|My head has hurt since morning.|あさからあたまがいたいです。
お腹|abdomen|おなか|お腹が痛くなりました。|My stomach started to hurt.|おなかがいたくなりました。
痛い|painful|いたい|ここを押すと痛いです。|It hurts when I press here.|ここをおすといたいです。
薬|medicine|くすり|この薬を飲んでいます。|I’m taking this medicine.|このくすりをのんでいます。
病院|hospital|びょういん|昨日、病院へ行きました。|I went to the hospital yesterday.|きのう、びょういんへいきました。`,
    dialogue: `今日はどうしましたか。|What brings you in today?|きょうはどうしましたか。
昨日から/のどが/痛いです。|My throat has hurt since yesterday.|きのうからのどがいたいです。
熱も/ありますか。|Do you have a fever too?|ねつもありますか。
いいえ、でもせきが出ます。|No, but I have a cough.|いいえ、でもせきがでます。`,
    grammar: 'Put から after the time a symptom began. Follow a body part with が痛いです for pain. Use 熱があります for a fever and せきが出ます for a cough.',
    tip: 'どうしましたか at a clinic invites you to explain the problem. A brief description and a starting time give the clinician a clear first answer.',
  },
  {
    slug: 'sports', topic: 'Sports and fitness', title: 'Compare exercise habits and join a workout',
    category: 'Health', level: 2, roles: ['Gym member', 'Friend'],
    words: `運動|exercise|うんどう|朝、軽い運動をします。|I do light exercise in the morning.|あさ、かるいうんどうをします。
体育館|gymnasium|たいいくかん|体育館でバスケをします。|I play basketball in the gymnasium.|たいいくかんでバスケをします。
プール|swimming pool|プール|プールは五時までです。|The pool is open until five.|プールはごじまでです。
走る|run|はしる|公園で走るのが好きです。|I like running in the park.|こうえんではしるのがすきです。
泳ぐ|swim|およぐ|海で泳ぐことができます。|I can swim in the sea.|うみでおよぐことができます。
歩く|walk|あるく|駅まで歩くことにしました。|I decided to walk to the station.|えきまであるくことにしました。
試合|match|しあい|日曜日に試合があります。|There’s a match on Sunday.|にちようびにしあいがあります。
週に二回|twice a week|しゅう に にかい|週に二回ジムに行きます。|I go to the gym twice a week.|しゅうににかいジムにいきます。
一緒に|together|いっしょ に|一緒に走りませんか。|Would you like to run together?|いっしょにはしりませんか。
疲れる|get tired|つかれる|すぐ疲れるので、少し休みます。|I tire easily, so I’ll rest a little.|すぐつかれるので、すこしやすみます。`,
    dialogue: `どのくらい運動していますか。|How often do you exercise?|どのくらいうんどうしていますか。
週に/二回/泳いでいます。|I swim twice a week.|しゅうににかいおよいでいます。
今度/一緒に/泳ぎませんか。|Would you like to go swimming together sometime?|こんどいっしょにおよぎませんか。
いいですね。土曜日はどうですか。|That sounds good. How about Saturday?|いいですね。どようびはどうですか。`,
    grammar: 'Use a time unit + に + a count with 回 for frequency. 泳いでいます can describe a regular habit. Change the polite ending to ませんか to invite someone along.',
    tip: 'At a public pool, check for a sign about 水泳帽 (swim caps). You can ask 帽子は要りますか, “Do I need a cap?”',
  },
  {
    slug: 'hobbies', topic: 'Hobbies and entertainment', title: 'Talk about a new hobby with a friend',
    category: 'Leisure', level: 2, roles: ['Friend', 'Photographer'],
    words: `趣味|hobby|しゅみ|写真を撮るのが趣味です。|My hobby is taking photos.|しゃしんをとるのがしゅみです。
写真を撮る|take photographs|しゃしん お とる|花の写真を撮るのが好きです。|I like photographing flowers.|はなのしゃしんをとるのがすきです。
映画|movie|えいが|週末はよく映画を見ます。|I often watch movies on weekends.|しゅうまつはよくえいがをみます。
音楽|music|おんがく|音楽を聞きながら歩きます。|I walk while listening to music.|おんがくをききながらあるきます。
絵を描く|draw a picture|え お かく|絵を描くのは楽しいです。|Drawing is fun.|えをかくのはたのしいです。
小説|novel|しょうせつ|小説を読むことが多いです。|I often read novels.|しょうせつをよむことがおおいです。
ギター|guitar|ギター|ギターを弾き始めました。|I started playing guitar.|ギターをひきはじめました。
最近|recently|さいきん|最近、何をしていますか。|What have you been up to recently?|さいきん、なにをしていますか。
始める|start something|はじめる|来週、習い事を始める予定です。|I plan to start taking lessons next week.|らいしゅう、ならいごとをはじめるよていです。
好き|fond of|すき|古い映画が好きです。|I like old movies.|ふるいえいががすきです。`,
    dialogue: `最近、何か始めた？|Have you taken up anything recently?|さいきん、なにかはじめた？
写真を/撮り始めたよ。|I started taking photos.|しゃしんをとりはじめたよ。
何を/撮るのが/好き？|What do you like photographing?|なにをとるのがすき？
町の古い建物かな。|Old buildings in town, I guess.|まちのふるいたてものかな。`,
    grammar: 'A dictionary-form verb plus の turns an action into something you can like, as in 撮るのが好き. For “start doing,” replace ます with 始める, so 撮ります becomes 撮り始める.',
    tip: 'These friends use casual past forms and a rising tone for questions. With a new acquaintance, try 最近、何か始めましたか。',
  },
  {
    slug: 'animals', topic: 'Animals and nature', title: 'Describe wildlife spotted on a walk',
    category: 'Nature', level: 2, roles: ['Walker', 'Friend'],
    words: `動物|animal|どうぶつ|どんな動物を見ましたか。|What kind of animal did you see?|どんなどうぶつをみましたか。
鳥|bird|とり|鳥の声が聞こえます。|I can hear birds calling.|とりのこえがきこえます。
リス|squirrel|リス|木の上にリスがいます。|There’s a squirrel in the tree.|きのうえにリスがいます。
鹿|deer|しか|森で鹿を見ました。|I saw a deer in the forest.|もりでしかをみました。
犬|dog|いぬ|犬と散歩しています。|I’m taking a walk with my dog.|いぬとさんぽしています。
猫|cat|ねこ|猫が庭で寝ています。|A cat is sleeping in the garden.|ねこがにわでねています。
川|river|かわ|川のそばを歩きます。|I walk along the river.|かわのそばをあるきます。
森|forest|もり|森の中は静かでした。|It was quiet in the forest.|もりのなかはしずかでした。
一匹|one small animal|いっぴき|猫が一匹います。|There’s one cat.|ねこがいっぴきいます。
見つける|spot or find|みつける|リスを見つけるのは難しいです。|Squirrels are hard to spot.|リスをみつけるのはむずかしいです。`,
    dialogue: `川のそばで何を見たの？|What did you see by the river?|かわのそばでなにをみたの？
リスを/一匹/見つけたよ。|I spotted a squirrel.|リスをいっぴきみつけたよ。
木の/上に/いたの？|Was it up in a tree?|きのうえにいたの？
ううん、草の中にいたよ。|No, it was in the grass.|ううん、くさのなかにいたよ。`,
    grammar: 'Use で for the place of an action like finding and に for the location of a living thing with いる. Its casual past form is いた. A final の can ask for more detail.',
    tip: '匹 counts small animals such as squirrels. Birds often take 羽, so one bird is 一羽 (いちわ).',
  },
  {
    slug: 'feelings', topic: 'Emotions and personality', title: 'Reassure a nervous friend',
    category: 'People', level: 2, roles: ['Friend', 'Presenter'],
    words: `気持ち|feeling|きもち|その気持ち、分かるよ。|I know how you feel.|そのきもち、わかるよ。
心配|worry|しんぱい|明日のことが心配です。|I’m worried about tomorrow.|あしたのことがしんぱいです。
どきどきする|feel my heart race|どきどきする|人前で話すとどきどきする。|My heart races when I speak in public.|ひとまえではなすとどきどきする。
うれしい|happy about something|うれしい|会えてうれしいです。|I’m happy to see you.|あえてうれしいです。
悲しい|sad|かなしい|少し悲しいです。|I’m a bit sad.|すこしかなしいです。
恥ずかしい|embarrassed|はずかしい|間違えると恥ずかしいです。|I feel embarrassed when I make a mistake.|まちがえるとはずかしいです。
優しい|kind|やさしい|姉はとても優しいです。|My older sister is very kind.|あねはとてもやさしいです。
まじめ|serious and diligent|まじめ|まじめな人ですね。|They’re a diligent person, aren’t they?|まじめなひとですね。
大丈夫|all right|だいじょうぶ|きっと大丈夫だよ。|I’m sure it’ll be all right.|きっとだいじょうぶだよ。
安心する|feel relieved|あんしんする|声を聞くと安心する。|Hearing your voice puts me at ease.|こえをきくとあんしんする。`,
    dialogue: `明日の発表、心配なの？|Are you worried about tomorrow’s presentation?|あしたのはっぴょう、しんぱいなの？
うん、/人前で/話すと/どきどきするんだ。|Yeah, my heart races when I speak in public.|うん、ひとまえではなすとどきどきするんだ。
一緒に/練習して/みようか。|Shall we try practicing together?|いっしょにれんしゅうしてみようか。
ありがとう。ちょっと安心したよ。|Thanks. I feel a bit better now.|ありがとう。ちょっとあんしんしたよ。`,
    grammar: 'A plain verb plus と introduces a recurring result, as in 話すとどきどきする. Add んだ in casual speech to explain what is going on. The polite ending is んです.',
    tip: 'A close friend may say うん for yes. Use はい in a more formal conversation. The offer みようか invites the other person to try something together.',
  },
  {
    slug: 'housing', topic: 'Housing and rentals', title: 'Ask about a room before viewing it',
    category: 'Home', level: 2, roles: ['Renter', 'Agent'],
    words: `部屋|room|へや|この部屋は明るいです。|This room is bright.|このへやはあかるいです。
アパート|apartment|アパート|駅の近くのアパートを探しています。|I’m looking for an apartment near the station.|えきのちかくのアパートをさがしています。
家賃|rent|やちん|家賃は月に七万円です。|The rent is seventy thousand yen a month.|やちんはつきにななまんえんです。
台所|kitchen|だいどころ|台所が広いですね。|The kitchen is spacious, isn’t it?|だいどころがひろいですね。
玄関|entrance hall|げんかん|玄関に靴を置きます。|I leave my shoes in the entryway.|げんかんにくつをおきます。
二階|second floor|にかい|部屋は二階にあります。|The room is on the second floor.|へやはにかいにあります。
近い|nearby|ちかい|駅から近いですか。|Is it close to the station?|えきからちかいですか。
静か|quiet|しずか|静かな町に住みたいです。|I want to live in a quiet town.|しずかなまちにすみたいです。
広い|spacious|ひろい|広い部屋が希望です。|I’d like a spacious room.|ひろいへやがきぼうです。
引っ越す|move house|ひっこす|来月引っ越す予定です。|I’m planning to move next month.|らいげつひっこすよていです。`,
    dialogue: `駅に近い部屋を探しているんですが。|I’m looking for a place close to the station.|えきにちかいへやをさがしているんですが。
こちらは/駅から/歩いて/五分です。|This one is a five-minute walk from the station.|こちらはえきからあるいてごふんです。
家賃は/いくらですか。|How much is the rent?|やちんはいくらですか。
月に七万円です。今日ご覧になりますか。|Seventy thousand yen a month. Would you like to see it today?|つきにななまんえんです。きょうごらんになりますか。`,
    grammar: 'Put a description before the noun it modifies, as in 駅に近い部屋. Add な with 静か to get 静かな部屋. The ending んですが introduces a request and leaves room for a reply.',
    tip: 'In property listings, 徒歩五分 means a five-minute walk. Ask which station exit the estimate uses if the station is large.',
  },
  {
    slug: 'chores', topic: 'Household chores', title: 'Divide household tasks with a roommate',
    category: 'Home', level: 2, roles: ['Roommate', 'Housemate'],
    words: `家事|housework|かじ|家事を二人で分けます。|The two of us share the housework.|かじをふたりでわけます。
掃除|cleaning|そうじ|土曜日は部屋の掃除をします。|I clean my room on Saturdays.|どようびはへやのそうじをします。
洗濯|laundry|せんたく|朝のうちに洗濯をします。|I do laundry in the morning.|あさのうちにせんたくをします。
洗濯機|washing machine|せんたくき|洗濯機を使ってもいいですか。|May I use the washing machine?|せんたくきをつかってもいいですか。
干す|hang out to dry|ほす|服を干すのを忘れました。|I forgot to hang the clothes out to dry.|ふくをほすのをわすれました。
皿|plate|さら|食べた後で皿を洗います。|I wash the plates after eating.|たべたあとでさらをあらいます。
ごみを出す|take out the trash|ごみ お だす|ごみを出す日は火曜日です。|Trash day is Tuesday.|ごみをだすひはかようびです。
片付ける|tidy up|かたづける|机を片付けるね。|I’ll tidy up the desk.|つくえをかたづけるね。
手伝う|help with a task|てつだう|何か手伝う？|Can I help with anything?|なにかてつだう？
交代で|in turns|こうたい で|交代で料理をします。|We take turns cooking.|こうたいでりょうりをします。`,
    dialogue: `今日は私が洗濯するね。|I’ll do the laundry today.|きょうはわたしがせんたくするね。
じゃあ、/僕は/掃除を/するよ。|Then I’ll do the cleaning.|じゃあ、ぼくはそうじをするよ。
あとで/皿も/洗って/くれる？|Could you wash the dishes later too?|あとでさらもあらってくれる？
いいよ。明日は交代しよう。|Sure. Let’s switch tomorrow.|いいよ。あしたはこうたいしよう。`,
    grammar: 'For a casual favor, use a verb in its て form plus くれる with a rising tone. 洗う becomes 洗ってくれる？ For a polite request, use 洗ってくれますか。',
    tip: 'Waste sorting and collection days vary locally. Look for ごみカレンダー, a local collection calendar.',
  },
  {
    slug: 'plans', topic: 'Plans and appointments', title: 'Suggest a new time when plans change',
    category: 'People', level: 2, roles: ['Friend', 'Planner'],
    words: `予定|plan|よてい|午後は予定があります。|I have plans this afternoon.|ごごはよていがあります。
約束|prior arrangement|やくそく|友達と約束があります。|I have plans with a friend.|ともだちとやくそくがあります。
暇|free time|ひま|明日は暇ですか。|Are you free tomorrow?|あしたはひまですか。
週末|weekend|しゅうまつ|週末に会いませんか。|Would you like to meet this weekend?|しゅうまつにあいませんか。
土曜日|Saturday|どようび|土曜日は空いています。|I’m free on Saturday.|どようびはあいています。
日曜日|Sunday|にちようび|日曜日なら行けます。|I can go if it’s Sunday.|にちようびならいけます。
何曜日|which day of the week|なんようび|何曜日がいいですか。|Which day of the week works for you?|なんようびがいいですか。
待ち合わせ|meeting up|まちあわせ|待ち合わせは駅の前です。|We’re meeting in front of the station.|まちあわせはえきのまえです。
来週|next week|らいしゅう|来週なら会えます。|I can meet up next week.|らいしゅうならあえます。
変える|change something|かえる|時間を変えることはできますか。|Is it possible to change the time?|じかんをかえることはできますか。`,
    dialogue: `土曜日の約束、時間を変えてもいい？|Can we change the time we’re meeting on Saturday?|どようびのやくそく、じかんをかえてもいい？
うん、/何時なら/いい？|Sure, what time would work for you?|うん、なんじならいい？
午後/三時なら/行けるよ。|I can make it if it’s three in the afternoon.|ごごさんじならいけるよ。
じゃあ、三時に駅の前で待ち合わせよう。|Then let’s meet in front of the station at three.|じゃあ、さんじにえきのまえでまちあわせよう。`,
    grammar: 'Use a time plus なら to offer a workable condition. 三時なら行ける means “I can go if it’s three.” The potential form 行ける expresses ability or availability.',
    tip: 'With friends, 土曜日はちょっと… can signal that Saturday is difficult. Offering another time makes it clear you still want to meet.',
  },
];
