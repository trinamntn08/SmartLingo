import type { Scene } from './scene';

// Original draft scenes for owner review. The three upper stages are approximate study bands.
export const japaneseAdvanced: Scene[] = [
  {
    slug: 'flight-connection', level: 3, category: 'Travel',
    topic: 'Airport connections', title: 'Find a new flight after a delay',
    roles: ['Airline agent', 'Passenger'],
    words: `乗り継ぎ|flight connection|のりつぎ|乗り継ぎに一時間あります。|I have an hour between flights.|のりつぎにいちじかんあります。
遅れる|to be late|おくれる|到着が二十分遅れます。|We’ll arrive twenty minutes late.|とうちゃくがにじゅっぷんおくれます。
搭乗口|boarding gate|とうじょうぐち|搭乗口が変わりました。|The boarding gate has changed.|とうじょうぐちがかわりました。
出発|departure|しゅっぱつ|出発は何時ですか。|What time is departure?|しゅっぱつはなんじですか。
便|flight|びん|次の便は満席です。|The next flight is full.|つぎのびんはまんせきです。
間に合う|to make it in time|まにあう|最終便に間に合いますか。|Can I make the last flight?|さいしゅうびんにまにあいますか。
空席|available seat|くうせき|窓側に空席があります。|There’s a seat available by the window.|まどがわにくうせきがあります。
預ける|to check in luggage|あずける|スーツケースを一つ預けました。|I checked one suitcase.|スーツケースをひとつあずけました。
搭乗券|boarding pass|とうじょうけん|搭乗券を見せてください。|Please show your boarding pass.|とうじょうけんをみせてください。
振り替える|to rebook on another service|ふりかえる|夜の便に振り替えました。|I rebooked you on the evening flight.|よるのびんにふりかえました。`,
    dialogue: `到着が遅れて申し訳ありません。|I’m sorry about the late arrival.|とうちゃくがおくれてもうしわけありません。
乗り継ぎの便に/間に合いそうに/ないんですが。|It looks like I won’t make my connecting flight.|のりつぎのびんにまにあいそうにないんですが。
次の便なら/まだ/空席があります。|There are still seats on the next flight.|つぎのびんならまだくうせきがあります。
では、その便に振り替えてください。|Then please rebook me on that flight.|では、そのびんにふりかえてください。`,
    grammar: 'Attach そう to the verb stem to predict what looks likely. 間に合いそうにない means it looks unlikely that you’ll make it. Ending with んですが invites help.',
    tip: '便 is read びん for a flight. At the gate, listen for a flight number followed by 便.',
  },
  {
    slug: 'quiet-room', level: 3, category: 'Travel',
    topic: 'Hotel requests', title: 'Ask to move to a quieter room',
    roles: ['Receptionist', 'Guest'],
    words: `フロント|hotel reception|フロント|フロントに電話しました。|I called reception.|フロントにでんわしました。
廊下|hallway|ろうか|廊下で声がします。|I hear voices in the hallway.|ろうかでこえがします。
騒音|noise disturbance|そうおん|外の騒音で眠れません。|I can’t sleep because of the noise outside.|そとのそうおんでねむれません。
道路沿い|along the road|どうろぞい|道路沿いにホテルがあります。|There’s a hotel along the road.|どうろぞいにホテルがあります。
中庭|courtyard|なかにわ|中庭が見えます。|I can see the courtyard.|なかにわがみえます。
空いている|to be available|あいている|ほかの部屋は空いていますか。|Is another room available?|ほかのへやはあいていますか。
移る|to move to another place|うつる|二階の部屋に移りました。|I moved to a room on the second floor.|にかいのへやにうつりました。
追加料金|extra charge|ついかりょうきん|追加料金はかかりません。|There’s no extra charge.|ついかりょうきんはかかりません。
荷物|luggage|にもつ|荷物を運びましょうか。|Shall I carry your luggage?|にもつをはこびましょうか。
部屋番号|room number|へやばんごう|部屋番号をお願いします。|May I have your room number?|へやばんごうをおねがいします。`,
    dialogue: `はい、フロントです。|Hello, this is reception.|はい、フロントです。
外の騒音で/なかなか/眠れなくて。|I’m having trouble sleeping because of the noise outside.|そとのそうおんでなかなかねむれなくて。
中庭に面した/お部屋が/空いていますよ。|We have a room available overlooking the courtyard.|なかにわにめんしたおへやがあいていますよ。
そちらに移ってもいいですか。|Could I move to that one?|そちらにうつってもいいですか。`,
    grammar: 'で marks a cause in 騒音で. なかなか with a negative verb describes difficulty. Here 眠れなくて trails off after giving the reason for calling.',
    tip: 'On a hotel call, give your room number followed by の and your name so the desk can locate your booking.',
  },
  {
    slug: 'sightseeing-route', level: 3, category: 'Travel',
    topic: 'Sightseeing routes', title: 'Fit two sights into an afternoon',
    roles: ['Local guide', 'Visitor'],
    words: `観光案内所|tourist information center|かんこうあんないじょ|駅前に観光案内所があります。|There’s a tourist information center in front of the station.|えきまえにかんこうあんないじょがあります。
見どころ|highlight worth seeing|みどころ|この町の見どころは何ですか。|What’s worth seeing in this town?|このまちのみどころはなんですか。
城跡|castle ruins|しろあと|丘の上に城跡があります。|The castle ruins are on the hill.|おかのうえにしろあとがあります。
展望台|observation deck|てんぼうだい|展望台から海が見えます。|You can see the sea from the observation deck.|てんぼうだいからうみがみえます。
入場料|admission fee|にゅうじょうりょう|入場料は五百円です。|Admission is five hundred yen.|にゅうじょうりょうはごひゃくえんです。
閉館|closing of a public building|へいかん|閉館まであと一時間です。|There’s an hour left until closing.|へいかんまであといちじかんです。
徒歩で|on foot|とほで|徒歩で十分ほどです。|It’s about ten minutes on foot.|とほでじゅっぷんほどです。
回る|to tour several places|まわる|自転車で島を回りました。|I toured the island by bike.|じてんしゃでしまをまわりました。
混む|to get crowded|こむ|昼ごろは道が混みます。|The roads get busy around noon.|ひるごろはみちがこみます。
寄る|to stop by|よる|帰りにお寺に寄りましょう。|Let’s stop by the temple on the way back.|かえりにおてらによりましょう。`,
    dialogue: `今日は何時までいられますか。|How late can you stay today?|きょうはなんじまでいられますか。
五時までに/二か所/回りたいんです。|I’d like to visit two places by five.|ごじまでににかしょまわりたいんです。
それなら、/先に/城跡に寄ってから/展望台へどうぞ。|In that case, stop by the castle ruins first and then head to the observation deck.|それなら、さきにしろあとによってからてんぼうだいへどうぞ。
どちらも徒歩で行けますか。|Can I walk to both?|どちらもとほでいけますか。`,
    grammar: 'まで marks how long something continues. までに gives a deadline. Use the て form plus から to put one stop before the next.',
    tip: '徒歩 is common on maps and signs. In conversation you’ll also hear 歩いて for “on foot.”',
  },
  {
    slug: 'salon-booking', level: 3, category: 'Services',
    topic: 'Appointment changes', title: 'Reschedule a haircut by phone',
    roles: ['Stylist', 'Client'],
    words: `美容院|hair salon|びよういん|駅の近くの美容院に通っています。|I go to a salon near the station.|えきのちかくのびよういんにかよっています。
予約する|to book|よやくする|金曜日にカットを予約しました。|I booked a haircut for Friday.|きんようびにカットをよやくしました。
都合|availability or convenience|つごう|土曜のほうが都合がいいです。|Saturday works better for me.|どようのほうがつごうがいいです。
変更する|to change a booking|へんこうする|予約の日を変更したいです。|I’d like to change the date of my appointment.|よやくのひをへんこうしたいです。
午前中|during the morning|ごぜんちゅう|午前中なら行けます。|I can come in the morning.|ごぜんちゅうならいけます。
夕方|early evening|ゆうがた|夕方に空きはありますか。|Do you have any openings in the early evening?|ゆうがたにあきはありますか。
担当|person in charge|たんとう|いつもの担当は田中さんです。|Tanaka is my usual stylist.|いつものたんとうはたなかさんです。
ずらす|to shift a time|ずらす|三十分ずらせますか。|Could we move it by half an hour?|さんじゅっぷんずらせますか。
空き|opening in a schedule|あき|水曜日に空きが出ました。|A slot opened up on Wednesday.|すいようびにあきがでました。
折り返す|to call back|おりかえす|確認して折り返します。|I’ll check and call back.|かくにんしておりかえします。`,
    dialogue: `はい、さくら美容院です。|Hello, Sakura Hair Salon.|はい、さくらびよういんです。
金曜の予約を/土曜に/変更したいんですが。|I’d like to move my Friday appointment to Saturday.|きんようのよやくをどようにへんこうしたいんですが。
午前中なら/一つ/空きがあります。|If the morning works, there’s one opening.|ごぜんちゅうならひとつあきがあります。
よかった。何時に伺えばいいですか。|Great. What time should I come in?|よかった。なんじにうかがえばいいですか。`,
    grammar: 'Use を for the booking being changed and に for the new time. 午前中なら sets the condition “if it’s in the morning.”',
    tip: '美容院 (びよういん) is a hair salon. Listen for the full よ sound to distinguish it from 病院 (びょういん), a hospital.',
  },
  {
    slug: 'emergency-call', level: 3, category: 'Health',
    topic: 'Emergency calls', title: 'Describe an incident to a dispatcher',
    roles: ['Dispatcher', 'Caller'],
    words: `救急車|ambulance|きゅうきゅうしゃ|救急車をお願いします。|Please send an ambulance.|きゅうきゅうしゃをおねがいします。
火事|fire|かじ|火事ではありません。|It isn’t a fire.|かじではありません。
救急|medical emergency|きゅうきゅう|救急です。|It’s a medical emergency.|きゅうきゅうです。
倒れる|to collapse|たおれる|男性が突然倒れました。|A man suddenly collapsed.|だんせいがとつぜんたおれました。
意識|consciousness|いしき|意識はありますか。|Is the person conscious?|いしきはありますか。
呼吸|breathing|こきゅう|呼吸は普段どおりですか。|Is the person breathing normally?|こきゅうはふだんどおりですか。
目印|landmark|めじるし|近くに目印はありますか。|Is there a landmark nearby?|ちかくにめじるしはありますか。
交差点|intersection|こうさてん|駅前の交差点にいます。|I’m at the intersection in front of the station.|えきまえのこうさてんにいます。
けが人|injured person|けがにん|けが人は二人です。|Two people are injured.|けがにんはふたりです。
応答|response|おうとう|声をかけても応答がありません。|There’s no response even when I speak to them.|こえをかけてもおうとうがありません。`,
    dialogue: `火事ですか、救急ですか。|Is it a fire or a medical emergency?|かじですか、きゅうきゅうですか。
救急です。/人が/倒れています。|A medical emergency. Someone is down.|きゅうきゅうです。ひとがたおれています。
近くに/何か/目印はありますか。|Is there any landmark nearby?|ちかくになにかめじるしはありますか。
はい、東口の交差点にある銀行の前です。|Yes, I’m in front of the bank at the east exit intersection.|はい、ひがしぐちのこうさてんにあるぎんこうのまえです。`,
    grammar: '倒れました reports that someone fell or collapsed. 倒れています describes the resulting state you can see now. With this verb, ています can mean “is down.”',
    tip: 'In an emergency, brief phrases are appropriate. State what you can observe and ask for repetition if you miss a question.',
  },
  {
    slug: 'friendship-favor', level: 3, category: 'People',
    topic: 'Friendship and favors', title: 'Thank a friend and offer to help in return',
    roles: ['Friend who helped', 'Friend moving home'],
    words: `引っ越し|moving home|ひっこし|来週は引っ越しなんだ。|I’m moving next week.|らいしゅうはひっこしなんだ。
手を貸す|to lend a hand|て お かす|ちょっと手を貸してくれる？|Can you give me a hand?|ちょっとてをかしてくれる？
助かる|to be a great help|たすかる|来てくれて本当に助かった。|It really helped that you came.|きてくれてほんとうにたすかった。
お礼|thanks or token of gratitude|おれい|お礼にご飯を作るよ。|I’ll cook for you as a thank-you.|おれいにごはんをつくるよ。
おごる|to treat someone|おごる|今度は私がおごるね。|I’ll treat you next time.|こんどはわたしがおごるね。
遠慮する|to hold back out of politeness|えんりょする|遠慮しないで食べてね。|Don’t be shy, dig in.|えんりょしないでたべてね。
困る|to be in a bind|こまる|困ったときは連絡して。|Get in touch if you’re in a bind.|こまったときはれんらくして。
お互いさま|we all help each other|おたがいさま|そんなの、お互いさまだよ。|That’s just what we do for each other.|そんなの、おたがいさまだよ。
頼る|to count on|たよる|もっと友達を頼ってもいいよ。|It’s okay to lean on your friends more.|もっとともだちをたよってもいいよ。
恩返し|returning a favor|おんがえし|やっと恩返しができた。|I finally got to return the favor.|やっとおんがえしができた。`,
    dialogue: `引っ越し、無事に終わってよかったね。|I’m glad the move went smoothly.|ひっこし、ぶじにおわってよかったね。
手を貸してくれて/本当に/助かったよ。|It really helped that you lent a hand.|てをかしてくれてほんとうにたすかったよ。
困ったときは/お互いさま/だよ。|We help each other out when things get tough.|こまったときはおたがいさまだよ。
今度は私が手伝うから、いつでも言ってね。|I’ll help you next time, so just let me know anytime.|こんどはわたしがてつだうから、いつでもいってね。`,
    grammar: 'Verb in the て form plus くれる shows that someone did something for you. 手を貸してくれて names the favor that made such a difference.',
    tip: 'お互いさま is a warm way to downplay a favor among friends. It suggests that help can go both ways.',
  },
  {
    slug: 'first-date', level: 3, category: 'People',
    topic: 'Dating and boundaries', title: 'Suggest a date and respond to a preference',
    roles: ['Ren', 'Aki'],
    words: `気になる|to be curious about|き に なる|気になる店があるんだ。|There’s a place I’m curious about.|きになるみせがあるんだ。
二人きり|just the two of us|ふたりきり|二人きりで話したい。|I’d like to talk with just the two of us.|ふたりきりではなしたい。
誘う|to invite|さそう|映画に誘ってくれてありがとう。|Thanks for inviting me to the movies.|えいがにさそってくれてありがとう。
付き合う|to date someone|つきあう|二人は去年から付き合っている。|They’ve been dating since last year.|ふたりはきょねんからつきあっている。
緊張する|to feel nervous|きんちょうする|初めてのデートで緊張した。|I was nervous on my first date.|はじめてのデートできんちょうした。
昼間|daytime|ひるま|会うなら昼間がいいな。|If we meet, I’d prefer the daytime.|あうならひるまがいいな。
無理しないで|don’t push yourself|むり しないで|忙しかったら無理しないでね。|If you’re busy, don’t push yourself.|いそがしかったらむりしないでね。
断る|to decline|ことわる|誘いを丁寧に断った。|I politely declined the invitation.|さそいをていねいにことわった。
気が合う|to hit it off|き が あう|話してみたら気が合った。|We hit it off once we got talking.|はなしてみたらきがあった。
また会いたい|I’d like to see you again|また あいたい|来週また会いたいな。|I’d like to see you again next week.|らいしゅうまたあいたいな。`,
    dialogue: `よかったら、今度二人で夕飯でもどう？|If you’re up for it, how about dinner together sometime?|よかったら、こんどふたりでゆうはんでもどう？
誘ってくれて/ありがとう。/昼間のほうが/いいな。|Thanks for asking. I’d prefer the daytime.|さそってくれてありがとう。ひるまのほうがいいな。
じゃあ、/土曜に/ランチでも/どう？|Then how about lunch on Saturday?|じゃあ、どようにランチでもどう？
うん、駅前に気になる店があるんだ。|Sure. There’s a place near the station I’ve been curious about.|うん、えきまえにきになるみせがあるんだ。`,
    grammar: 'Noun plus でも offers one possibility among others. ランチでもどう？ makes a casual suggestion. のほうがいいな states a preference gently.',
    tip: 'よかったら leaves room to decline. どう？ is casual, so use どうですか with someone you still address politely.',
  },
  {
    slug: 'film-screening', level: 3, category: 'Leisure',
    topic: 'Cinema and screenings', title: 'Choose between subtitles and dubbing',
    roles: ['Moviegoer', 'Friend'],
    words: `上映|screening|じょうえい|上映は七時からです。|The screening starts at seven.|じょうえいはしちじからです。
字幕|subtitles|じまく|日本語の字幕がついています。|It has Japanese subtitles.|にほんごのじまくがついています。
吹き替え|dubbing|ふきかえ|吹き替え版もあります。|There’s a dubbed version too.|ふきかえばんもあります。
前売り券|advance ticket|まえうりけん|前売り券を二枚買った。|I bought two advance tickets.|まえうりけんをにまいかった。
指定席|reserved seat|していせき|この劇場は全席指定席です。|All seats at this theater are reserved.|このげきじょうはぜんせきしていせきです。
予告編|trailer|よこくへん|予告編を見て興味を持った。|The trailer got me interested.|よこくへんをみてきょうみをもった。
原作|original work|げんさく|原作は短い小説だ。|The original work is a short novel.|げんさくはみじかいしょうせつだ。
俳優|actor|はいゆう|好きな俳優が出ている。|An actor I like is in it.|すきなはいゆうがでている。
結末|ending of a story|けつまつ|結末は教えないでね。|Don’t tell me the ending.|けつまつはおしえないでね。
感想|impressions|かんそう|見たら感想を聞かせて。|Tell me what you think once you’ve seen it.|みたらかんそうをきかせて。`,
    dialogue: `字幕と吹き替え、どっちにする？|Subtitles or dubbing, which shall we go for?|じまくとふきかえ、どっちにする？
俳優の声を/聞きたいから、/字幕にしよう。|Let’s go with subtitles because I want to hear the actors’ voices.|はいゆうのこえをききたいから、じまくにしよう。
それなら、/七時の回が/空いてるよ。|In that case, the seven o’clock showing has seats.|それなら、しちじのかいがあいてるよ。
じゃあ、真ん中の席を取ろうか。|Shall we get seats in the middle, then?|じゃあ、まんなかのせきをとろうか。`,
    grammar: 'Noun plus にする marks a choice. にしよう invites agreement on that choice. 空いてる is the conversational shortening of 空いている.',
    tip: 'Cinema listings often use 字幕版 and 吹替版. 版 means “version,” and the shorter spelling 吹替 is also read ふきかえ.',
  },
  {
    slug: 'mountain-trail', level: 3, category: 'Nature',
    topic: 'Hiking and trail safety', title: 'Decide when to turn back on a trail',
    roles: ['Hiker', 'Companion'],
    words: `登山口|trailhead|とざんぐち|登山口に地図があります。|There’s a map at the trailhead.|とざんぐちにちずがあります。
山頂|summit|さんちょう|山頂まであと二キロです。|It’s two more kilometers to the summit.|さんちょうまであとにキロです。
足元|ground underfoot|あしもと|足元に気をつけてください。|Watch your step.|あしもとにきをつけてください。
霧|fog|きり|急に霧が出てきた。|Fog suddenly rolled in.|きゅうにきりがでてきた。
滑りやすい|slippery|すべりやすい|雨の日は岩が滑りやすい。|The rocks get slippery on rainy days.|あめのひはいわがすべりやすい。
引き返す|to turn back|ひきかえす|ここで引き返そう。|Let’s turn back here.|ここでひきかえそう。
日が暮れる|to get dark|ひ が くれる|日が暮れる前に帰ろう。|Let’s get back before dark.|ひがくれるまえにかえろう。
道に迷う|to lose one’s way|みち に まよう|森で道に迷った。|I got lost in the forest.|もりでみちにまよった。
目立つ|to stand out|めだつ|赤い標識が目立つ。|The red sign stands out.|あかいひょうしきがめだつ。
下山する|to descend a mountain|げざんする|四時までに下山したい。|I want to be down the mountain by four.|よじまでにげざんしたい。`,
    dialogue: `霧が濃くなってきたね。|The fog’s getting thicker.|きりがこくなってきたね。
暗くなる前に/引き返したほうが/いいよ。|We’d better turn back before it gets dark.|くらくなるまえにひきかえしたほうがいいよ。
そうだね。/岩も/滑りやすくなってきたし。|True. The rocks are getting slippery too.|そうだね。いわもすべりやすくなってきたし。
足元に気をつけて、ゆっくり下りよう。|Let’s watch our step and go down slowly.|あしもとにきをつけて、ゆっくりおりよう。`,
    grammar: 'Use the dictionary form before 前に even when giving advice with the past form plus ほうがいい. くなってきた marks a change developing up to now.',
    tip: 'On a mountain sign, 下山 points toward the descent. A route marked 登山口 leads toward the trailhead.',
  },
  {
    slug: 'career-change', level: 4, category: 'Work',
    topic: 'Job interviews', title: 'Explain how past experience fits a new role',
    roles: ['Interviewer', 'Applicant'],
    words: `志望動機|reason for applying|しぼうどうき|志望動機をお聞かせください。|Please tell us why you applied.|しぼうどうきをおきかせください。
前職|previous job|ぜんしょく|前職では営業を担当していました。|I worked in sales in my previous job.|ぜんしょくではえいぎょうをたんとうしていました。
応募する|to apply for a position|おうぼする|企画の仕事に応募しました。|I applied for a planning position.|きかくのしごとにおうぼしました。
強み|personal strength|つよみ|私の強みは粘り強さです。|My strength is persistence.|わたしのつよみはねばりづよさです。
生かす|to put to good use|いかす|語学力を仕事に生かしたいです。|I’d like to put my language skills to use at work.|ごがくりょくをしごとにいかしたいです。
取り組む|to tackle a task|とりくむ|同僚と業務の改善に取り組みました。|I worked with colleagues to improve our processes.|どうりょうとぎょうむのかいぜんにとりくみました。
提案|proposal|ていあん|私の提案が採用されました。|My proposal was adopted.|わたしのていあんがさいようされました。
実績|track record|じっせき|海外での販売実績があります。|We have a track record of sales abroad.|かいがいでのはんばいじっせきがあります。
貢献する|to contribute|こうけんする|地域の発展に貢献したいです。|I’d like to contribute to the development of the area.|ちいきのはってんにこうけんしたいです。
御社|your company in speech|おんしゃ|御社の製品を長年使っています。|I’ve used your company’s products for years.|おんしゃのせいひんをながねんつかっています。`,
    dialogue: `前職での経験をどう生かしたいですか。|How would you like to put your previous experience to use?|ぜんしょくでのけいけんをどういかしたいですか。
営業で培った/聞く力を/商品開発に/生かしたいです。|I’d like to use the listening skills I developed in sales to help develop products.|えいぎょうでつちかったきくちからをしょうひんかいはつにいかしたいです。
具体的な例を/一つ/挙げていただけますか。|Could you give us one concrete example?|ぐたいてきなれいをひとつあげていただけますか。
はい。お客様の声をもとに、容器の改善を提案しました。|Yes. Based on customer feedback, I proposed improvements to the packaging.|はい。おきゃくさまのこえをもとに、ようきのかいぜんをていあんしました。`,
    grammar: '営業で培った modifies 聞く力 directly. The whole noun phrase takes を as the skill being used. に in 商品開発に specifies the area where you’ll use it.',
    tip: '御社 is customary when speaking to an interviewer. 貴社 (きしゃ) is common in written applications to a company.',
  },
  {
    slug: 'shared-files', level: 4, category: 'Technology',
    topic: 'Cloud files and permissions', title: 'Restore editing access to a shared file',
    roles: ['Project lead', 'Teammate'],
    words: `共有する|to share a file|きょうゆうする|資料をチーム内で共有しました。|I shared the materials within the team.|しりょうをチームないできょうゆうしました。
権限|permission to perform an action|けんげん|私には変更する権限がありません。|I don’t have permission to make changes.|わたしにはへんこうするけんげんがありません。
閲覧のみ|view only|えつらん のみ|このリンクは閲覧のみです。|This link is view only.|このリンクはえつらんのみです。
編集する|to edit|へんしゅうする|二人で同時に編集できます。|Two people can edit at the same time.|ふたりでどうじにへんしゅうできます。
設定|settings|せってい|共有の設定を確認します。|I’ll check the sharing settings.|きょうゆうのせっていをかくにんします。
招待する|to invite|しょうたいする|新しいメンバーをフォルダに招待しました。|I invited a new member to the folder.|あたらしいメンバーをフォルダにしょうたいしました。
上書きする|to overwrite|うわがきする|古いファイルを上書きしてしまった。|I accidentally overwrote the old file.|ふるいファイルをうわがきしてしまった。
復元する|to restore|ふくげんする|昨日の状態に復元できます。|We can restore it to yesterday’s state.|きのうのじょうたいにふくげんできます。
履歴|history or activity log|りれき|変更の履歴を見てください。|Check the change history.|へんこうのりれきをみてください。
反映される|to take effect|はんえい される|設定が反映されるまでお待ちください。|Please wait for the settings to take effect.|せっていがはんえいされるまでおまちください。`,
    dialogue: `共有した表に数字を入れてもらえますか。|Could you enter the figures in the spreadsheet I shared?|きょうゆうしたひょうにすうじをいれてもらえますか。
開けることは/開けるんですが、/編集できないんです。|I can open it all right, but I can’t edit it.|ひらけることはひらけるんですが、へんしゅうできないんです。
閲覧のみの設定に/なっていたので、/今、/権限を変更しました。|It was set to view only, so I’ve just changed your permissions.|えつらんのみのせっていになっていたので、いま、けんげんをへんこうしました。
ありがとうございます。今度は入力できました。|Thanks. I was able to enter the figures this time.|ありがとうございます。こんどはにゅうりょくできました。`,
    grammar: 'Repeating a verb around ことは concedes a point before a qualification. 開けることは開ける acknowledges that opening the file works, then んですが introduces the problem.',
    tip: 'A polite way to report a settings issue is to describe the state with になっています. This keeps the focus on what you see.',
  },
  {
    slug: 'photo-consent', level: 4, category: 'Technology',
    topic: 'Sharing photos on social media', title: 'Negotiate what appears in a post',
    roles: ['Photographer', 'Friend in the photo'],
    words: `投稿する|to post online|とうこうする|旅行の写真を投稿した。|I posted photos from my trip.|りょこうのしゃしんをとうこうした。
写り込む|to appear unintentionally in a shot|うつりこむ|通行人が写真に写り込んだ。|A passerby ended up in the photo.|つうこうにんがしゃしんにうつりこんだ。
許可|permission or consent|きょか|本人の許可を取った？|Did you get the person’s permission?|ほんにんのきょかをとった？
ぼかす|to blur|ぼかす|背景の看板をぼかしたよ。|I blurred the sign in the background.|はいけいのかんばんをぼかしたよ。
公開範囲|audience or visibility setting|こうかいはんい|公開範囲を確認しておこう。|Let’s check who can see it beforehand.|こうかいはんいをかくにんしておこう。
限定する|to limit to|げんていする|公開を友達だけに限定した。|I limited visibility to friends only.|こうかいをともだちだけにげんていした。
タグ付け|tagging|タグづけ|タグ付けはしないでほしい。|I’d rather you didn’t tag me.|タグづけはしないでほしい。
位置情報|location data|いちじょうほう|写真から位置情報を削除した。|I removed the location data from the photo.|しゃしんからいちじょうほうをさくじょした。
拡散する|to circulate widely|かくさんする|その動画は一晩で拡散した。|That video spread widely overnight.|そのどうがはひとばんでかくさんした。
削除する|to delete|さくじょする|古い投稿をいくつか削除しました。|I deleted a few old posts.|ふるいとうこうをいくつかさくじょしました。`,
    dialogue: `昨日の集合写真、投稿してもいい？|Can I post yesterday’s group photo?|きのうのしゅうごうしゃしん、とうこうしてもいい？
顔をぼかしてくれるなら/載せても/かまわないよ。|I don’t mind you posting it if you blur my face.|かおをぼかしてくれるならのせてもかまわないよ。
わかった。/公開範囲も/友達だけに/しておくね。|Got it. I’ll also set it to friends only before I post.|わかった。こうかいはんいもともだちだけにしておくね。
ありがとう。タグ付けもなしでお願い。|Thanks. No tagging either, please.|ありがとう。タグづけもなしでおねがい。`,
    grammar: 'くれるなら sets a condition involving a favor for the speaker. Verb in the て form plus もかまわない indicates permission. しておく means taking care of something in advance.',
    tip: 'In a casual request, なしでお願い is a concise way to ask someone to leave something out. In polite conversation, use なしでお願いします.',
  },
  {
    slug: 'bank-transfer', level: 4, category: 'Services',
    topic: 'Bank transfers and fees', title: 'Check the recipient and fee before sending money',
    roles: ['Bank clerk', 'Customer'],
    words: `振り込み|bank transfer|ふりこみ|家賃の振り込みをお願いします。|I’d like to transfer my rent payment.|やちんのふりこみをおねがいします。
口座|bank account|こうざ|口座を開設したばかりです。|I’ve just opened a bank account.|こうざをかいせつしたばかりです。
支店名|branch name|してんめい|支店名を入力してください。|Please enter the branch name.|してんめいをにゅうりょくしてください。
名義|registered name|めいぎ|この口座は会社の名義です。|This account is in the company’s name.|このこうざはかいしゃのめいぎです。
振込先|transfer recipient or destination|ふりこみさき|振込先をもう一度確認します。|I’ll double-check the transfer destination.|ふりこみさきをもういちどかくにんします。
手数料|service fee|てすうりょう|手数料はいくらかかりますか。|How much is the fee?|てすうりょうはいくらかかりますか。
負担する|to bear a cost|ふたんする|送料はこちらで負担します。|We’ll cover the shipping costs.|そうりょうはこちらでふたんします。
残高|account balance|ざんだか|アプリで残高を確認しました。|I checked my balance in the app.|アプリでざんだかをかくにんしました。
引き落とす|to debit an account|ひきおとす|銀行が毎月の保険料を口座から引き落とします。|The bank debits the monthly insurance premium from the account.|ぎんこうがまいつきのほけんりょうをこうざからひきおとします。
明細|itemized statement|めいさい|今月の利用明細を印刷しました。|I printed this month’s itemized statement.|こんげつのりようめいさいをいんさつしました。`,
    dialogue: `振込先の口座名義にお間違いはありませんか。|Is the recipient’s account name correct?|ふりこみさきのこうざめいぎにおまちがいはありませんか。
はい。/手数料は/私が負担することに/なっています。|Yes. The arrangement is that I cover the fee.|はい。てすうりょうはわたしがふたんすることになっています。
では、/振込金額に/手数料を加えた額を/お支払いください。|Then please pay the transfer amount plus the fee.|では、ふりこみきんがくにてすうりょうをくわえたがくをおしはらいください。
わかりました。明細もいただけますか。|Understood. Could I get an itemized statement too?|わかりました。めいさいもいただけますか。`,
    grammar: 'Verb plus ことになっている describes an established arrangement. 私が負担することになっています explains who is responsible under that arrangement. ことにした describes a decision you made.',
    tip: 'Bank screens often compress 振り込み to 振込. Both are read ふりこみ. Look for 先 to identify the destination.',
  },
  {
    slug: 'seasonal-gift', level: 4, category: 'Culture',
    topic: 'Gifts for a home visit', title: 'Offer a small gift to a host',
    roles: ['Host', 'Visitor'],
    words: `手土産|gift brought on a visit|てみやげ|手土産に地元のお菓子を選んだ。|I picked local sweets as a gift for my hosts.|てみやげにじもとのおかしをえらんだ。
お邪魔します|thank you for welcoming me in|おじゃまします|こんにちは。お邪魔します。|Hello. Thank you for welcoming me in.|こんにちは。おじゃまします。
名物|local specialty|めいぶつ|この町の名物は栗のお菓子です。|Chestnut sweets are a specialty of this town.|このまちのめいぶつはくりのおかしです。
和菓子|traditional Japanese sweets|わがし|季節の和菓子を買いました。|I bought seasonal Japanese sweets.|きせつのわがしをかいました。
詰め合わせ|assorted selection|つめあわせ|焼き菓子の詰め合わせです。|It’s an assortment of baked treats.|やきがしのつめあわせです。
日持ちする|to keep well|ひもちする|このお菓子は日持ちします。|These sweets keep well.|このおかしはひもちします。
召し上がる|to eat or drink, respectfully|めしあがる|どうぞ温かいうちに召し上がってください。|Please enjoy it while it’s warm.|どうぞあたたかいうちにめしあがってください。
お口に合う|to suit your taste|おくち に あう|お口に合うとうれしいです。|I hope you like the taste.|おくちにあうとうれしいです。
お気遣い|thoughtfulness shown to someone|おきづかい|お気遣いありがとうございます。|Thank you for being so thoughtful.|おきづかいありがとうございます。
お構いなく|please don’t go to any trouble|おかまいなく|どうぞお構いなく。|Please don’t go to any trouble for me.|どうぞおかまいなく。`,
    dialogue: `よくいらっしゃいました。どうぞお上がりください。|Welcome. Please come in.|よくいらっしゃいました。どうぞおあがりください。
お邪魔します。/これ、/地元の名物なんです。|Thank you for having me. This is a specialty from my hometown.|おじゃまします。これ、じもとのめいぶつなんです。
まあ、/お気遣い/ありがとうございます。|Oh, how thoughtful of you. Thank you.|まあ、おきづかいありがとうございます。
皆さんで召し上がっていただければうれしいです。|I’d be delighted if you all shared it.|みなさんでめしあがっていただければうれしいです。`,
    grammar: '召し上がる honors the person eating. In 召し上がっていただければうれしいです, the visitor frames the hosts enjoying the gift as a kindness they would receive.',
    tip: 'お邪魔します is a common greeting as you enter someone’s home. On leaving, you can thank the host with お邪魔しました.',
  },
  {
    slug: 'festival-procession', level: 4, category: 'Culture',
    topic: 'Neighborhood festivals', title: 'Ask how to join a festival procession',
    roles: ['Festival volunteer', 'New resident'],
    words: `夏祭り|summer festival|なつまつり|今年の夏祭りは土曜日です。|This year’s summer festival is on Saturday.|ことしのなつまつりはどようびです。
町内会|neighborhood association|ちょうないかい|町内会が祭りを企画しました。|The neighborhood association planned the festival.|ちょうないかいがまつりをきかくしました。
神輿|portable shrine|みこし|神輿が商店街を通ります。|The portable shrine will pass through the shopping street.|みこしがしょうてんがいをとおります。
担ぐ|to carry on one’s shoulder|かつぐ|みんなで神輿を担ぎます。|We carry the portable shrine together on our shoulders.|みんなでみこしをかつぎます。
はっぴ|short festival coat|はっぴ|青いはっぴを着て集合します。|We’ll meet wearing blue festival coats.|あおいはっぴをきてしゅうごうします。
貸し出し|lending service|かしだし|はっぴの貸し出しはありますか。|Are festival coats available to borrow?|はっぴのかしだしはありますか。
集合場所|meeting point|しゅうごうばしょ|集合場所は神社の前です。|The meeting point is in front of the shrine.|しゅうごうばしょはじんじゃのまえです。
行列|procession|ぎょうれつ|祭りの行列が橋を渡った。|The festival procession crossed the bridge.|まつりのぎょうれつがはしをわたった。
屋台|festival stall|やたい|屋台で焼きそばを買いました。|I bought fried noodles at a stall.|やたいでやきそばをかいました。
盆踊り|Bon festival dance|ぼんおどり|盆踊りの輪に加わった。|I joined the circle of Bon dancers.|ぼんおどりのわにくわわった。`,
    dialogue: `神輿を担ぐ方はこちらで受付をお願いします。|If you’re going to carry the shrine, please sign in here.|みこしをかつぐかたはこちらでうけつけをおねがいします。
初めてなんですが、/今からでも/参加できますか。|It’s my first time. Can I still join now?|はじめてなんですが、いまからでもさんかできますか。
ええ、/はっぴを着てから/集合場所に/お越しください。|Yes. Please put on a festival coat and come to the meeting point.|ええ、はっぴをきてからしゅうごうばしょにおこしください。
ありがとうございます。はっぴはどこで借りられますか。|Thanks. Where can I borrow a coat?|ありがとうございます。はっぴはどこでかりられますか。`,
    grammar: '今からでも asks whether starting even at this point is possible. 方 in 担ぐ方 is read かた and respectfully refers to the people carrying the shrine.',
    tip: 'Rules for carrying a 神輿 vary by festival. Ask the organizers about joining, clothing and where to gather.',
  },
  {
    slug: 'casual-chat', level: 4, category: 'People',
    topic: 'Slang and casual reactions', title: 'React to a friend’s unlikely good news',
    roles: ['Fan', 'Close friend'],
    words: `マジで|seriously|マジで|マジで当たったの？|Did you seriously win?|マジであたったの？
やばい|wild or intense, good or bad|やばい|この景色、やばいね。|This view is incredible.|このけしき、やばいね。
めっちゃ|really or super|めっちゃ|昨日はめっちゃ楽しかった。|Yesterday was so much fun.|きのうはめっちゃたのしかった。
推し|a favorite performer or character|おし|推しが新曲を出した。|My favorite artist released a new song.|おしがしんきょくをだした。
ハマる|to get really into something|ハマる|最近、このバンドにハマってる。|I’m really into this band lately.|さいきん、このバンドにハマってる。
神席|an amazing seat at a show|かみせき|最前列の神席だったよ。|It was an amazing seat in the front row.|さいぜんれつのかみせきだったよ。
うらやましい|I’m envious|うらやましい|生で見られるなんてうらやましい！|I’m so jealous you get to see them live!|なまでみられるなんてうらやましい！
ありえない|no way or impossible|ありえない|二回続けて当たるなんてありえない。|There’s no way I’d win twice in a row.|にかいつづけてあたるなんてありえない。
楽しみすぎる|to be unbelievably excited|たのしみすぎる|週末のライブが楽しみすぎる。|I’m beyond excited for the show this weekend.|しゅうまつのライブがたのしみすぎる。
あとでね|catch you later|あとでね|じゃ、またあとでね。|Okay, catch you later.|じゃ、またあとでね。`,
    dialogue: `推しのライブ、最前列が当たったんだ！|I won a front-row seat for my favorite artist’s show!|おしのライブ、さいぜんれつがあたったんだ！
マジで？/それ、/神席じゃん！|Seriously? That’s an amazing seat!|マジで？それ、かみせきじゃん！
うん、/楽しみすぎて/昨日は/眠れなかった。|Yeah, I was so excited I couldn’t sleep last night.|うん、たのしみすぎてきのうはねむれなかった。
めっちゃうらやましい！あとで感想聞かせてね。|I’m so jealous! Tell me all about it afterward.|めっちゃうらやましい！あとでかんそうきかせてね。`,
    grammar: 'Casual じゃん can spotlight something the listener can readily agree with. 楽しみすぎて links an intense feeling to its consequence. The すぎる ending is common in playful exaggeration.',
    tip: 'マジで and やばい suit very informal exchanges. Listen to the situation and tone to tell whether やばい signals delight or alarm.',
  },
  {
    slug: 'delivery-terms', level: 4, category: 'Work',
    topic: 'Business negotiations', title: 'Propose a split delivery to meet a deadline',
    roles: ['Buyer', 'Supplier'],
    words: `納期|delivery deadline|のうき|納期を一週間早められますか。|Could you bring the delivery deadline forward by a week?|のうきをいっしゅうかんはやめられますか。
見積もり|cost estimate|みつもり|見積もりをメールで送ります。|I’ll email the estimate.|みつもりをメールでおくります。
在庫|stock on hand|ざいこ|在庫が残り少なくなりました。|Our stock is running low.|ざいこがのこりすくなくなりました。
発注する|to place an order|はっちゅうする|部品を百個発注しました。|We ordered a hundred parts.|ぶひんをひゃっこはっちゅうしました。
一括で|all in one batch|いっかつで|すべて一括で納品できますか。|Can you deliver everything in one batch?|すべていっかつでのうひんできますか。
分けて納める|to deliver in installments|わけて おさめる|二回に分けて納めます。|We’ll deliver in two installments.|にかいにわけておさめます。
前倒し|moving a date forward|まえだおし|作業の前倒しを検討中です。|We’re considering starting the work earlier.|さぎょうのまえだおしをけんとうちゅうです。
調整する|to adjust or coordinate|ちょうせいする|工場と日程を調整します。|I’ll coordinate the schedule with the factory.|こうじょうとにっていをちょうせいします。
条件|terms or conditions|じょうけん|その条件でお願いします。|Please proceed on those terms.|そのじょうけんでおねがいします。
承知しました|understood, formally|しょうちしました|承知しました。すぐに手配します。|Understood. I’ll arrange it right away.|しょうちしました。すぐにてはいします。`,
    dialogue: `発注した部品ですが、今月中に一括で届きますか。|Will the parts we ordered all arrive together this month?|はっちゅうしたぶひんですが、こんげつちゅうにいっかつでとどきますか。
一括では/難しいのですが、/半数なら/今月中に/納品できます。|A single delivery would be difficult, but we can deliver half this month.|いっかつではむずかしいのですが、はんすうならこんげつちゅうにのうひんできます。
残りを/来月の五日までに/納めていただくことは/可能ですか。|Would it be possible to deliver the rest by the fifth of next month?|のこりをらいげつのいつかまでにおさめていただくことはかのうですか。
承知しました。その条件で工場と調整します。|Understood. I’ll coordinate with the factory on those terms.|しょうちしました。そのじょうけんでこうじょうとちょうせいします。`,
    grammar: '一括では sets up the difficult option, and 半数なら introduces a feasible alternative. Verb in the て form plus いただくことは可能ですか makes a formal request about feasibility.',
    tip: '五日 is read いつか. When confirming a delivery date, repeat the month and day to catch misunderstandings.',
  },
  {
    slug: 'office-call', level: 4, category: 'Work',
    topic: 'Honorifics on the phone', title: 'Take a message for an absent colleague',
    roles: ['Client', 'Receptionist'],
    words: `お世話になっております|thank you for your continued support|おせわ に なっております|いつもお世話になっております。|Thank you as always for working with us.|いつもおせわになっております。
申す|to be called, humbly|もうす|営業部の森と申します。|My name is Mori from Sales.|えいぎょうぶのもりともうします。
いらっしゃる|to be present, respectfully|いらっしゃる|山田様はいらっしゃいますか。|Is Yamada available?|やまださまはいらっしゃいますか。
席を外す|to be away from one’s desk|せき お はずす|鈴木はただいま席を外しております。|Suzuki is away from her desk at the moment.|すずきはただいませきをはずしております。
戻り次第|as soon as someone returns|もどりしだい|戻り次第、ご連絡いたします。|I’ll contact you as soon as I return.|もどりしだい、ごれんらくいたします。
伝言|message left for someone|でんごん|伝言をお願いできますか。|Could I leave a message?|でんごんをおねがいできますか。
承る|to take a request, humbly|うけたまわる|ご伝言を承ります。|I’ll take your message.|ごでんごんをうけたまわります。
申し伝える|to pass on a message, humbly|もうしつたえる|担当者に申し伝えます。|I’ll pass that on to the person in charge.|たんとうしゃにもうしつたえます。
念のため|just to make sure|ねん の ため|念のため番号を確認します。|Let me check the number just to make sure.|ねんのためばんごうをかくにんします。
失礼いたします|goodbye, formally|しつれいいたします|それでは、失礼いたします。|Goodbye, then.|それでは、しつれいいたします。`,
    dialogue: `青木商事の森と申します。佐藤様はいらっしゃいますか。|This is Mori from Aoki Trading. Is Sato available?|あおきしょうじのもりともうします。さとうさまはいらっしゃいますか。
申し訳ございません。/佐藤は/ただいま/席を外しております。|I’m sorry. Sato is away from the desk at the moment.|もうしわけございません。さとうはただいませきをはずしております。
では、/お戻りになりましたら/お電話をいただけますか。|In that case, could I have a call when Sato returns?|では、おもどりになりましたらおでんわをいただけますか。
はい、戻り次第、森様にお電話するよう申し伝えます。|Certainly. I’ll ask Sato to call you as soon as they get back.|はい、もどりしだい、もりさまにおでんわするようもうしつたえます。`,
    grammar: 'いらっしゃる and お戻りになる show respect for someone else’s actions. おります and 申し伝えます keep the receptionist’s own side humble. Verb stem plus 次第 means “as soon as.”',
    tip: 'When speaking to an outside caller, staff commonly refer to their own colleague by surname alone, even if the caller uses 様.',
  },
  {
    slug: 'idiomatic-advice', level: 5, category: 'People',
    topic: 'Idioms for difficult conversations', title: 'Advise a friend on easing a disagreement',
    roles: ['Club organizer', 'Fellow member'],
    words: `頭を抱える|to be at one’s wits’ end|あたま お かかえる|意見がまとまらず、部長は頭を抱えている。|The club president is at a loss because nobody can agree.|いけんがまとまらず、ぶちょうはあたまをかかえている。
話が平行線をたどる|for a discussion to go nowhere|はなし が へいこうせん お たどる|予算をめぐる話が平行線をたどった。|The budget discussion reached an impasse.|よさんをめぐるはなしがへいこうせんをたどった。
一歩も引かない|to refuse to budge an inch|いっぽ も ひかない|費用の件ではどちらも一歩も引かない。|Neither side will budge on costs.|ひようのけんではどちらもいっぽもひかない。
角が立つ|to cause friction|かど が たつ|そんな言い方では角が立つよ。|Putting it that way will rub people the wrong way.|そんないいかたではかどがたつよ。
水に流す|to let bygones be bygones|みず に ながす|先日のことは水に流そう。|Let’s put what happened the other day behind us.|せんじつのことはみずにながそう。
腹を割って話す|to speak openly and honestly|はら お わって はなす|一度、二人で腹を割って話したい。|I’d like us to have a frank talk, just the two of us.|いちど、ふたりではらをわってはなしたい。
耳を貸す|to give someone a hearing|みみ お かす|彼は周囲の助言に耳を貸そうとしない。|He refuses to listen to advice from those around him.|かれはしゅういのじょげんにみみをかそうとしない。
顔を立てる|to help someone save face|かお お たてる|先輩の顔を立てて、最初の挨拶をお願いした。|To show respect for our senior member’s standing, we asked her to open the meeting.|せんぱいのかおをたてて、さいしょのあいさつをおねがいした。
折り合いをつける|to reach a compromise|おりあい お つける|会場の広さと費用の折り合いをつけた。|We struck a balance between venue size and cost.|かいじょうのひろさとひようのおりあいをつけた。
胸をなで下ろす|to breathe a sigh of relief|むね お なでおろす|全員の同意が得られ、胸をなで下ろした。|I breathed a sigh of relief when everyone agreed.|ぜんいんのどういがえられ、むねをなでおろした。`,
    dialogue: `会場の件、どちらも一歩も引かなくて頭を抱えてるんだ。|I’m at my wits’ end. Neither side will budge on the venue.|かいじょうのけん、どちらもいっぽもひかなくてあたまをかかえてるんだ。
片方の顔を立てようとすると、/かえって/角が立ちかねないね。|Trying to help one side save face might actually cause friction.|かたほうのかおをたてようとすると、かえってかどがたちかねないね。
かといって、/このままでは/話が平行線をたどる/ばかりだよ。|Even so, if we go on like this, the discussion will just keep going nowhere.|かといって、このままでははなしがへいこうせんをたどるばかりだよ。
一度、予算の上限も含めて腹を割って話してみたら？|Why don’t you try having a frank talk about it, including the budget limit?|いちど、よさんのじょうげんもふくめてはらをわってはなしてみたら？`,
    grammar: 'Attach かねない to a verb stem to warn of an unwelcome possibility. かといって concedes the concern before explaining why the other option is also unsatisfactory.',
    tip: '腹を割って話す suggests an unusually candid exchange. It can sound intense for a first conversation with someone you barely know.',
  },
  {
    slug: 'community-interpreting', level: 5, category: 'Services',
    topic: 'Working with an interpreter', title: 'Clarify an ambiguous explanation at a public office',
    roles: ['Caseworker', 'Interpreter'],
    words: `逐次通訳|consecutive interpreting|ちくじつうやく|本日は逐次通訳で進めます。|We’ll use consecutive interpreting today.|ほんじつはちくじつうやくですすめます。
区切る|to break into segments|くぎる|説明を短く区切っていただけますか。|Could you break the explanation into short segments?|せつめいをみじかくくぎっていただけますか。
趣旨|main intent|しゅし|制度の趣旨を先に説明します。|I’ll explain the purpose of the system first.|せいどのしゅしをさきにせつめいします。
該当する|to fall under a category|がいとうする|どの区分に該当するか確認しましょう。|Let’s check which category applies.|どのくぶんにがいとうするかかくにんしましょう。
一律に|uniformly across the board|いちりつ に|全員に一律に適用されるわけではありません。|It doesn’t apply uniformly to everyone.|ぜんいんにいちりつにてきようされるわけではありません。
免除|exemption|めんじょ|申請すれば手数料の免除を受けられますか。|Can I get a fee exemption if I apply?|しんせいすればてすうりょうのめんじょをうけられますか。
猶予|grace period or deferral|ゆうよ|支払いの猶予を求めました。|I requested a deferral of payment.|しはらいのゆうよをもとめました。
取り違える|to mistake one thing for another|とりちがえる|免除と猶予を取り違えていました。|I had confused exemption with deferral.|めんじょとゆうよをとりちがえていました。
補足する|to add clarifying information|ほそくする|その点について一言補足します。|I’ll add a brief clarification on that point.|そのてんについてひとことほそくします。
言い換える|to rephrase|いいかえる|専門用語を使わずに言い換えてください。|Please rephrase it without using technical terms.|せんもんようごをつかわずにいいかえてください。`,
    dialogue: `この区分に該当する方は、当面、お支払いいただかなくて結構です。|Anyone in this category needn’t make a payment for the time being.|このくぶんにがいとうするかたは、とうめん、おしはらいいただかなくてけっこうです。
確認ですが、/免除されるのではなく、/支払いが猶予される/という理解で/よろしいでしょうか。|Just to check, is it correct that the payment is deferred, not waived?|かくにんですが、めんじょされるのではなく、しはらいがゆうよされるというりかいでよろしいでしょうか。
おっしゃるとおりです。/猶予期間が過ぎれば/お支払いが/必要になります。|That’s right. Payment will be required once the grace period ends.|おっしゃるとおりです。ゆうよきかんがすぎればおしはらいがひつようになります。
では、その点も含めて通訳しますので、ここでいったん区切ってください。|I’ll interpret that clarification as well, so please pause here for a moment.|では、そのてんもふくめてつうやくしますので、ここでいったんくぎってください。`,
    grammar: 'A clause followed by という理解でよろしいでしょうか asks the speaker to confirm your interpretation. のではなく rules out one reading before presenting the other.',
    tip: 'An interpreter can signal a clarification with 通訳から一点確認させてください. That identifies whose question it is before returning to the exchange.',
  },
  {
    slug: 'deposit-dispute', level: 5, category: 'Home',
    topic: 'Rental deposit disputes', title: 'Request evidence for a move-out deduction',
    roles: ['Property manager', 'Former tenant'],
    words: `退去|vacating a property|たいきょ|退去の際に部屋の写真を撮りました。|I photographed the room when I moved out.|たいきょのさいにへやのしゃしんをとりました。
敷金|rental deposit|しききん|敷金の一部が返金されました。|Part of my deposit was refunded.|しききんのいちぶがへんきんされました。
原状回復|restoration to the original condition|げんじょうかいふく|原状回復の範囲を契約書で確認します。|I’ll check the contract for the scope of restoration.|げんじょうかいふくのはんいをけいやくしょでかくにんします。
内訳|itemized breakdown|うちわけ|修理費の内訳を送ってください。|Please send a breakdown of the repair costs.|しゅうりひのうちわけをおくってください。
差し引く|to deduct|さしひく|清掃費を敷金から差し引きました。|We deducted the cleaning fee from the deposit.|せいそうひをしききんからさしひきました。
経年劣化|deterioration with age|けいねんれっか|床の変色は経年劣化によるものです。|The floor changed color with age.|ゆかのへんしょくはけいねんれっかによるものです。
借り主|tenant|かりぬし|借り主にも記録の写しを渡しました。|We also gave the tenant a copy of the record.|かりぬしにもきろくのうつしをわたしました。
立ち会い|presence at an inspection|たちあい|退去時の立ち会いは午後三時からです。|The move-out inspection with both parties present starts at three.|たいきょじのたちあいはごごさんじからです。
根拠|grounds or basis|こんきょ|請求額の根拠を示していただけますか。|Could you explain how you arrived at the amount charged?|せいきゅうがくのこんきょをしめしていただけますか。
納得がいく|to find something convincing|なっとく が いく|その説明なら納得がいきます。|I find that explanation convincing.|そのせつめいならなっとくがいきます。`,
    dialogue: `壁紙の張り替え費用を敷金から差し引く予定です。|We plan to deduct the cost of replacing the wallpaper from your deposit.|かべがみのはりかえひようをしききんからさしひくよていです。
色あせが/経年劣化によるものだとすれば、/全額を負担するのは/納得がいきません。|If the fading is due to age, I can’t see why I should pay the full amount.|いろあせがけいねんれっかによるものだとすれば、ぜんがくをふたんするのはなっとくがいきません。
では、/入居時の写真と/立ち会いの記録を/照らし合わせてみます。|In that case, I’ll compare the move-in photos with the inspection record.|では、にゅうきょじのしゃしんとたちあいのきろくをてらしあわせてみます。
助かります。あわせて請求額の内訳もお送りいただけますか。|I appreciate that. Could you also send me an itemized breakdown of the charge?|たすかります。あわせてせいきゅうがくのうちわけもおおくりいただけますか。`,
    grammar: 'だとすれば provisionally accepts a premise to explore what follows. In 全額を負担するのは, の turns paying the full amount into the topic for 納得がいきません.',
    tip: '請求額の根拠 asks why a charge was calculated that way. 内訳 asks for the individual amounts. The two requests serve different purposes.',
  },
  {
    slug: 'news-sources', level: 5, category: 'Technology',
    topic: 'Checking news sources', title: 'Challenge a headline that overstates the evidence',
    roles: ['Reporter', 'Editor'],
    words: `見出し|headline|みだし|見出しだけでは調査の限界が伝わりません。|The headline alone doesn’t convey the limits of the study.|みだしだけではちょうさのげんかいがつたわりません。
出典|source of quoted information|しゅってん|表の下に出典を明記した。|I clearly identified the source below the table.|ひょうのしたにしゅってんをめいきした。
裏付ける|to substantiate|うらづける|その主張を裏付ける資料はありますか。|Do you have material to substantiate that claim?|そのしゅちょうをうらづけるしりょうはありますか。
断定する|to state conclusively|だんていする|現段階で原因を断定するのは早い。|It’s too early to state the cause conclusively.|げんだんかいでげんいんをだんていするのははやい。
相関関係|correlation|そうかんかんけい|二つの数値に相関関係が見られた。|A correlation was observed between the two figures.|ふたつのすうちにそうかんかんけいがみられた。
因果関係|causal relationship|いんがかんけい|調査では因果関係まで検証していない。|The study didn’t go so far as to test causation.|ちょうさではいんがかんけいまでけんしょうしていない。
偏り|bias or skew|かたより|回答者の年齢に偏りがあります。|The respondents’ age distribution is skewed.|かいとうしゃのねんれいにかたよりがあります。
抜粋する|to excerpt|ばっすいする|報告書から一段落だけ抜粋した。|I excerpted just one paragraph from the report.|ほうこくしょからいちだんらくだけばっすいした。
誤解を招く|to give a misleading impression|ごかい お まねく|この図の使い方は誤解を招きかねません。|Using the chart this way could mislead people.|このずのつかいかたはごかいをまねきかねません。
訂正する|to issue a correction|ていせいする|記事の誤りを訂正しました。|We corrected an error in the article.|きじのあやまりをていせいしました。`,
    dialogue: `「読書で成績が上がる」という見出しはいかがでしょう。|How about the headline “Reading improves grades”?|「どくしょでせいせきがあがる」というみだしはいかがでしょう。
相関関係が/見られたからといって、/因果関係まで/断定できるわけでは/ありません。|Just because a correlation was observed doesn’t mean we can establish causation.|そうかんかんけいがみられたからといって、いんがかんけいまでだんていできるわけではありません。
確かに、/回答者の年齢にも/偏りが/ありますね。|That’s true. The respondents’ ages are skewed as well.|たしかに、かいとうしゃのねんれいにもかたよりがありますね。
調査対象を明記した上で、確認できた範囲に表現をとどめましょう。|Let’s specify who was surveyed and keep the wording within what we could verify.|ちょうさたいしょうをめいきしたうえで、かくにんできたはんいにひょうげんをとどめましょう。`,
    grammar: 'からといって takes an accepted fact and challenges the conclusion drawn from it. わけではない denies that the conclusion necessarily follows. まで emphasizes how far the claim goes.',
    tip: 'A headline like 読書と成績に関連 uses the noun 関連 to report an association. Ask what changed when the headline instead used the verb 上がる.',
  },
  {
    slug: 'accessible-museum', level: 5, category: 'Culture',
    topic: 'Accessible exhibitions', title: 'Evaluate an exhibition with a visitor adviser',
    roles: ['Curator', 'Visitor adviser'],
    words: `動線|route people take through a space|どうせん|来館者の動線を図面に書き込みました。|We marked the route visitors take on the plan.|らいかんしゃのどうせんをずめんにかきこみました。
段差|change in floor level|だんさ|入口の段差をなくしました。|We removed the step at the entrance.|いりぐちのだんさをなくしました。
迂回する|to take a detour|うかいする|中庭を迂回する必要があります。|You need to go around the courtyard.|なかにわをうかいするひつようがあります。
車いす|wheelchair|くるまいす|車いすで通れる幅を確保しました。|We ensured there was enough width for a wheelchair to pass.|くるまいすでとおれるはばをかくほしました。
目線|eye level|めせん|子どもの目線に合わせて絵を飾りました。|We hung the pictures at children’s eye level.|こどものめせんにあわせてえをかざりました。
音声ガイド|audio guide|おんせいガイド|音声ガイドを無料で利用できます。|An audio guide is available free of charge.|おんせいガイドをむりょうでりようできます。
点字|braille|てんじ|階数は点字でも表示されています。|Floor numbers are also shown in braille.|かいすうはてんじでもひょうじされています。
触れる|to touch|ふれる|この模型には手で触れることができます。|You can touch this model with your hands.|このもけいにはてでふれることができます。
当事者|person directly affected|とうじしゃ|当事者の声を設計に生かしました。|We drew on the experiences of those directly affected in our design.|とうじしゃのこえをせっけいにいかしました。
見落とす|to overlook|みおとす|設計段階で小さな段差を見落としていました。|We overlooked a small step at the design stage.|せっけいだんかいでちいさなだんさをみおとしていました。`,
    dialogue: `段差をなくしたことで、展示室を回りやすくなったでしょうか。|Has removing the steps made it easier to get around the gallery?|だんさをなくしたことで、てんじしつをまわりやすくなったでしょうか。
移動はしやすくなったものの、/車いすに座ったままでは/一部の解説が/読めません。|Getting around is easier, but I can’t read some labels while seated in my wheelchair.|いどうはしやすくなったものの、くるまいすにすわったままではいちぶのかいせつがよめません。
立ったときの目線しか/想定していなかったのが/盲点でした。|Our blind spot was considering only a standing visitor’s eye level.|たったときのめせんしかそうていしていなかったのがもうてんでした。
次の展示に向けて、当事者と一緒に高さを検討してみませんか。|For the next exhibition, how about reviewing the height with people directly affected?|つぎのてんじにむけて、とうじしゃといっしょにたかさをけんとうしてみませんか。`,
    grammar: 'ものの acknowledges a genuine improvement while introducing a limitation that remains. 座ったままでは describes the condition under which something is still difficult.',
    tip: 'When asking about access, specify the route, task and position. 回りやすい describes moving around, while 読みやすい concerns readability.',
  },
  {
    slug: 'food-surplus', level: 5, category: 'Food',
    topic: 'Food waste and surplus', title: 'Weigh the costs of a bakery’s waste reduction plan',
    roles: ['Bakery owner', 'Shift supervisor'],
    words: `食品ロス|waste of edible food|しょくひんロス|食品ロスを減らす取り組みを始めました。|We launched an effort to reduce edible food waste.|しょくひんロスをへらすとりくみをはじめました。
売れ残り|unsold goods|うれのこり|雨の日はパンの売れ残りが多い。|More bread goes unsold on rainy days.|あめのひはパンのうれのこりがおおい。
廃棄する|to discard|はいきする|先月廃棄した商品の数を調べました。|We checked how many products we discarded last month.|せんげつはいきしたしょうひんのかずをしらべました。
仕込み|advance food preparation|しこみ|明日の仕込みはもう終わりました。|We’ve finished the prep work for tomorrow.|あしたのしこみはもうおわりました。
需要を見込む|to anticipate demand|じゅよう お みこむ|連休中の需要を見込んで材料を仕入れた。|We bought ingredients in anticipation of holiday demand.|れんきゅうちゅうのじゅようをみこんでざいりょうをしいれた。
品切れ|an item being out of stock|しなぎれ|正午には人気商品が品切れになった。|By noon, the popular item had sold out.|しょうごにはにんきしょうひんがしなぎれになった。
値引き|price reduction|ねびき|閉店前の値引きを試しています。|We’re trying discounts shortly before closing.|へいてんまえのねびきをためしています。
採算が取れる|to cover costs and be viable|さいさん が とれる|この価格で採算が取れますか。|Can we cover our costs at this price?|このかかくでさいさんがとれますか。
試験的に|on a trial basis|しけんてき に|予約販売を試験的に始めました。|We started taking advance orders on a trial basis.|よやくはんばいをしけんてきにはじめました。
見極める|to assess carefully|みきわめる|客足の変化を見極めてから決めます。|We’ll decide once we’ve assessed the change in foot traffic.|きゃくあしのへんかをみきわめてからきめます。`,
    dialogue: `売れ残りを減らすために、仕込みの量を一律に減らそうか。|To cut down on unsold goods, should we reduce prep quantities across the board?|うれのこりをへらすために、しこみのりょうをいちりつにへらそうか。
食品ロスを減らしたい/とはいえ、/昼前に品切れになっては/元も子もありません。|Much as we want to reduce waste, selling out before noon would defeat the whole purpose.|しょくひんロスをへらしたいとはいえ、ひるまえにしなぎれになってはもともこもありません。
曜日ごとの需要を/見極めた上で、/量を調整する/ということだね。|So you mean we should assess demand for each day of the week and then adjust quantities.|ようびごとのじゅようをみきわめたうえで、りょうをちょうせいするということだね。
ええ。まずは雨の日に限って、試験的に減らしてみましょう。|Exactly. Let’s start by testing a reduction on rainy days only.|ええ。まずはあめのひにかぎって、しけんてきにへらしてみましょう。`,
    grammar: 'とはいえ concedes a goal before introducing a reservation. The pattern ては元も子もない warns that a consequence would undo the very benefit being sought.',
    tip: '売れ残り counts goods left unsold. 廃棄 counts what gets discarded. Distinguishing them makes a discussion of waste more precise.',
  },
  {
    slug: 'town-square', level: 5, category: 'Nature',
    topic: 'Public space and urban trees', title: 'Propose a compromise at a neighborhood meeting',
    roles: ['Meeting chair', 'Resident'],
    words: `再整備|redevelopment of an existing site|さいせいび|駅前広場の再整備が議題に上がった。|Redevelopment of the station plaza came up for discussion.|えきまえひろばのさいせいびがぎだいにあがった。
街路樹|trees lining a street|がいろじゅ|街路樹が夏の強い日差しを遮ります。|The street trees block the intense summer sun.|がいろじゅがなつのつよいひざしをさえぎります。
伐採|tree felling|ばっさい|住民から伐採の理由を問われました。|Residents asked us why the trees would be cut down.|じゅうみんからばっさいのりゆうをとわれました。
木陰|shade under a tree|こかげ|木陰にベンチを置いてほしいです。|I’d like benches in the shade of the trees.|こかげにベンチをおいてほしいです。
見通し|clear line of sight|みとおし|交差点の見通しをよくする必要があります。|We need to improve visibility at the intersection.|こうさてんのみとおしをよくするひつようがあります。
確保する|to secure or ensure|かくほする|歩行者の安全を確保します。|We’ll ensure pedestrian safety.|ほこうしゃのあんぜんをかくほします。
両立させる|to make two goals compatible|りょうりつさせる|利便性と景観の保全を両立させたい。|We want to combine convenience with preserving the landscape.|りべんせいとけいかんのほぜんをりょうりつさせたい。
代替案|alternative proposal|だいたいあん|住民が代替案を提出しました。|Residents submitted an alternative proposal.|じゅうみんがだいたいあんをていしゅつしました。
合意形成|consensus building|ごういけいせい|地域の合意形成には時間がかかります。|It takes time to build a local consensus.|ちいきのごういけいせいにはじかんがかかります。
踏まえる|to take into account|ふまえる|現地調査の結果を踏まえて計画を見直します。|We’ll revise the plan in light of the site survey results.|げんちちょうさのけっかをふまえてけいかくをみなおします。`,
    dialogue: `交差点の見通しを確保するため、街路樹をすべて伐採する案が出ています。|There’s a proposal to cut down all the street trees to ensure visibility at the intersection.|こうさてんのみとおしをかくほするため、がいろじゅをすべてばっさいするあんがでています。
安全を優先するにしても、/木陰まで/すべて失う必要は/ないのでは/ないでしょうか。|Even if safety comes first, do we really need to lose every bit of shade as well?|あんぜんをゆうせんするにしても、こかげまですべてうしなうひつようはないのではないでしょうか。
では、/どのような代替案を/お考えですか。|What alternatives do you have in mind, then?|では、どのようなだいたいあんをおかんがえですか。
現地調査を踏まえ、見通しを妨げる枝だけを切る案も検討していただきたいです。|In light of the site survey, I’d like you to consider trimming only the branches that block visibility.|げんちちょうさをふまえ、みとおしをさまたげるえだだけをきるあんもけんとうしていただきたいです。`,
    grammar: 'にしても grants a premise for the sake of argument. In 必要はないのではないでしょうか, 必要はない states that something is unnecessary and のではないでしょうか invites others to consider that view.',
    tip: 'A meeting contribution can open with a shared priority, then offer a specific 代替案. This gives the chair a concrete proposal to put to the group.',
  },
];
