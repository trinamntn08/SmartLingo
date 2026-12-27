import { japaneseCourse } from '@smartlingo/content';

// Authored readings for the guided Japanese dialogues, in course order.
// Word boundaries and particle pronunciations are explicit for English-speaking learners.
const pronunciations: ReadonlyMap<string, string> = new Map([
  ["こんにちは。田中です。", "Konnichiwa. Tanaka desu."],
  ["すみません。もう一度、ゆっくりお願いします。", "Sumimasen. Mou ichido, yukkuri onegai shimasu."],
  ["はい。た・な・か、です。", "Hai. Ta-na-ka, desu."],
  ["ありがとうございます。分かりました。", "Arigatou gozaimasu. Wakarimashita."],

  ["はじめまして。アレックスです。", "Hajimemashite. Arekkusu desu."],
  ["森です。どちらから来ましたか。", "Mori desu. Dochira kara kimashita ka?"],
  ["フランスから来ました。今、東京に住んでいます。", "Furansu kara kimashita. Ima, Toukyou ni sunde imasu."],
  ["私も東京に住んでいます。よろしくお願いします。", "Watashi mo Toukyou ni sunde imasu. Yoroshiku onegai shimasu."],
  ["よろしくお願いします。", "Yoroshiku onegai shimasu."],

  ["すみません。これはいくらですか。", "Sumimasen. Kore wa ikura desu ka?"],
  ["一つ三百円です。", "Hitotsu sanbyaku en desu."],
  ["これを二つください。袋はいりません。", "Kore o futatsu kudasai. Fukuro wa irimasen."],
  ["はい。六百円です。", "Hai. Roppyaku en desu."],
  ["ありがとうございます。", "Arigatou gozaimasu."],

  ["すみません。駅はどこですか。", "Sumimasen. Eki wa doko desu ka?"],
  ["まっすぐ行って、右に曲がってください。駅は左です。", "Massugu itte, migi ni magatte kudasai. Eki wa hidari desu."],
  ["ありがとうございます。駅の案内所は何時からですか。", "Arigatou gozaimasu. Eki no annaijo wa nanji kara desu ka?"],
  ["午前九時からです。", "Gozen kuji kara desu."],

  ["毎朝、何時に起きますか。", "Maiasa, nanji ni okimasu ka?"],
  ["七時に起きます。家で朝ご飯を食べます。", "Shichiji ni okimasu. Ie de asagohan o tabemasu."],
  ["週末も働きますか。", "Shuumatsu mo hatarakimasu ka?"],
  ["いいえ、週末は働きません。よく料理をします。", "Iie, shuumatsu wa hatarakimasen. Yoku ryouri o shimasu."],
  ["そうですか。私は週末も働きます。", "Sou desu ka. Watashi wa shuumatsu mo hatarakimasu."],

  ["昨日、どこに行きましたか。", "Kinou, doko ni ikimashita ka?"],
  ["公園に行きました。写真をたくさん撮りました。", "Kouen ni ikimashita. Shashin o takusan torimashita."],
  ["どうでしたか。", "Dou deshita ka?"],
  ["楽しかったです。", "Tanoshikatta desu."],
  ["写真を見せてください。", "Shashin o misete kudasai."],
  ["はい、どうぞ。", "Hai, douzo."],

  ["土曜日にこの部屋を使う予定です。予約が必要ですか。", "Doyoubi ni kono heya o tsukau yotei desu. Yoyaku ga hitsuyou desu ka?"],
  ["はい、席の予約が必要です。", "Hai, seki no yoyaku ga hitsuyou desu."],
  ["パソコンを使ってもいいですか。", "Pasokon o tsukatte mo ii desu ka?"],
  ["はい、大丈夫です。ただ、この部屋は飲食禁止です。", "Hai, daijoubu desu. Tada, kono heya wa inshoku kinshi desu."],
  ["分かりました。ありがとうございます。", "Wakarimashita. Arigatou gozaimasu."],

  ["すみません。部屋のエアコンが動きません。", "Sumimasen. Heya no eakon ga ugokimasen."],
  ["申し訳ありません。すぐ確認します。", "Moushiwake arimasen. Sugu kakunin shimasu."],
  ["ありがとうございます。部屋が寒いので、毛布を一枚お願いできますか。", "Arigatou gozaimasu. Heya ga samui node, moufu o ichimai onegai dekimasu ka?"],
  ["はい、すぐお持ちします。", "Hai, sugu omochi shimasu."],

  ["日曜日に一緒に昼ご飯を食べませんか。", "Nichiyoubi ni issho ni hirugohan o tabemasen ka?"],
  ["日曜日は都合が悪いです。土曜日はどうですか。", "Nichiyoubi wa tsugou ga warui desu. Doyoubi wa dou desu ka?"],
  ["いいですね。この店は安いですが、駅から遠いです。", "Ii desu ne. Kono mise wa yasui desu ga, eki kara tooi desu."],
  ["駅の近くの店のほうが便利ですね。", "Eki no chikaku no mise no hou ga benri desu ne."],
  ["では、土曜日の十二時に駅で会いましょう。", "Dewa, doyoubi no juuniji ni eki de aimashou."],

  ["一人で旅行したことがありますか。", "Hitori de ryokou shita koto ga arimasu ka?"],
  ["はい。先月、小さな町へ行きましたが、途中で道に迷いました。", "Hai. Sengetsu, chiisana machi e ikimashita ga, tochuu de michi ni mayoimashita."],
  ["そのとき、どうしましたか。", "Sono toki, dou shimashita ka?"],
  ["近くの店で聞きました。店の人がバス停の場所を教えてくれたので、最後のバスに間に合いました。", "Chikaku no mise de kikimashita. Mise no hito ga basutei no basho o oshiete kureta node, saigo no basu ni maniaimashita."],
  ["次の旅行では、何を変えたいですか。", "Tsugi no ryokou de wa, nani o kaetai desu ka?"],
  ["出発する前に、宿への行き方を調べたいです。", "Shuppatsu suru mae ni, yado e no ikikata o shirabetai desu."],

  ["週に二日は家で働けるといいと思います。静かですし、通勤の時間も減ります。", "Shuu ni futsuka wa ie de hatarakeru to ii to omoimasu. Shizuka desu shi, tsuukin no jikan mo herimasu."],
  ["確かに便利ですが、すぐ相談できる時間も必要だと思います。", "Tashika ni benri desu ga, sugu soudan dekiru jikan mo hitsuyou da to omoimasu."],
  ["その点は私も大切だと思います。会議の日は会社に集まるのはどうですか。", "Sono ten wa watashi mo taisetsu da to omoimasu. Kaigi no hi wa kaisha ni atsumaru no wa dou desu ka?"],
  ["いいですね。まず一か月試して、その後で話し合いましょう。", "Ii desu ne. Mazu ikkagetsu tameshite, sono ato de hanashiaimashou."],

  ["土曜日の交流会のお知らせ、何か変更がありましたか。", "Doyoubi no kouryuukai no oshirase, nanika henkou ga arimashita ka?"],
  ["はい。会場が市民センターの二階に変わりました。申し込みは木曜日の午後六時までです。", "Hai. Kaijou ga shimin sentaa no nikai ni kawarimashita. Moushikomi wa mokuyoubi no gogo rokuji made desu."],
  ["雨が降ったら、中止ですか。", "Ame ga futtara, chuushi desu ka?"],
  ["いいえ。雨の場合も室内で行うそうです。飲み物は持ってきてください。", "Iie. Ame no baai mo shitsunai de okonau sou desu. Nomimono wa motte kite kudasai."],
  ["二階までのエレベーターはありますか。", "Nikai made no erebeetaa wa arimasu ka?"],
  ["お知らせには書いてありません。あるかどうか、確認します。", "Oshirase ni wa kaite arimasen. Aru ka dou ka, kakunin shimasu."],

  ["予約した部屋が使えなくなりました。A室は五千円ですが、三時からです。", "Yoyaku shita heya ga tsukaenaku narimashita. Ee-shitsu wa gosen en desu ga, sanji kara desu."],
  ["B室なら二時から使えますね。", "Bii-shitsu nara niji kara tsukaemasu ne."],
  ["はい。ただ、八千円なので予算を超えます。A室にして、開始時間を遅らせるのはどうですか。", "Hai. Tada, hassen en na node yosan o koemasu. Ee-shitsu ni shite, kaishi jikan o okuraseru no wa dou desu ka?"],
  ["三時からなら参加できます。でも、五時には帰りたいので、四時半に終わりませんか。", "Sanji kara nara sanka dekimasu. Demo, goji ni wa kaeritai node, yojihan ni owarimasen ka?"],
  ["いいですね。今日の六時までに全員の都合を確かめます。全員が参加できれば、A室を予約します。", "Ii desu ne. Kyou no rokuji made ni zen'in no tsugou o tashikamemasu. Zen'in ga sanka dekireba, Ee-shitsu o yoyaku shimasu."],
  ["では、三時から四時半という案ですね。確認できたら、連絡してください。", "Dewa, sanji kara yojihan to iu an desu ne. Kakunin dekitara, renraku shite kudasai."],
]);

const bundledReadings = new Set(japaneseCourse.days.flatMap(day => day.blocks.flatMap(block =>
  block.kind === 'dialogue' ? block.lines.map(line => JSON.stringify([line.target, line.reading])) : [])));

/** The bundled pronunciation applies only while the corresponding authored reading matches. */
export function getJapaneseDialoguePronunciation(target: string, reading?: string): string | undefined {
  if (bundledReadings.has(JSON.stringify([target, reading]))) return pronunciations.get(target);
}
