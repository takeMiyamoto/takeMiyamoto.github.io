// 単語データ: 見出し語|品詞|意味|例文(見出し語をそのままの形で含む)|例文の訳|覚え方のコツ
// 品詞 n=名詞 v=動詞 a=形容詞 d=副詞・その他
const WORD_SRC = {
1: `
teacher|n|先生|My teacher is very kind.|私の先生はとても親切です。|teach（教える）に er（〜する人）がついて「教える人」。
student|n|生徒|I am a student at this school.|私はこの学校の生徒です。|study（勉強する）と出だしが似ている。勉強する人が student。
friend|n|友達|Ken is my best friend.|ケンは私の親友です。|つづりの中に end がいる。「友情に end（終わり）はない」と覚えよう。
family|n|家族|I love my family.|私は家族が大好きです。|ファミレスは family restaurant の略。家族で行く店！
kitchen|n|台所|My mother is in the kitchen.|母は台所にいます。|つづりは kit + chen。chicken（とり肉）とそっくりなので注意。
library|n|図書館|I read books in the library.|私は図書館で本を読みます。|l と r の両方が入る。「ライブラリ」は本や音楽を集めた場所。
station|n|駅|The station is near my house.|駅は私の家の近くにあります。|「〜ステーション」は人や物が集まる場所。電車が集まれば駅。
hospital|n|病院|My father works at a hospital.|父は病院で働いています。|hospitality（おもてなし）の仲間。人を大切に迎える場所。
morning|n|朝|I run every morning.|私は毎朝走ります。|Good morning. の morning。「よい朝を！」があいさつになった。
breakfast|n|朝食|I eat breakfast at seven.|私は7時に朝食を食べます。|break（やぶる）+ fast（断食）。寝ている間の断食をやぶるごはん！
water|n|水|I drink water every day.|私は毎日水を飲みます。|water は1つ2つと数えない。「1杯の水」は a glass of water。
music|n|音楽|I like music very much.|私は音楽がとても好きです。|最後は k ではなく c。ミュージックの「ク」は c で止める。
Sunday|n|日曜日|I play tennis on Sunday.|私は日曜日にテニスをします。|Sun（太陽）の日。曜日はいつも大文字で始め、前に on を置く。
summer|n|夏|I swim in summer.|私は夏に泳ぎます。|m が2つ並ぶ。「夏は暑くて mm（むむ）…」
brother|n|兄・弟|My brother is ten years old.|私の弟は10歳です。|英語は兄も弟も同じ brother。区別したいときは older / younger。
color|n|色|What color do you like?|あなたは何色が好きですか。|カラーペンの color。「カラー」だけど o が2つ。
picture|n|絵・写真|This is a picture of my dog.|これは私の犬の写真です。|絵も写真も picture。「写真をとる」は take a picture。
country|n|国|Japan is a beautiful country.|日本は美しい国です。|「いなか」の意味もある。カントリーソングはいなかの歌。
play|v|（スポーツを）する・演奏する|I play the piano.|私はピアノをひきます。|楽器は the をつけて play the piano。スポーツは the なしで play soccer。
study|v|勉強する|I study English every day.|私は毎日英語を勉強します。|he なら studies。y を i に変えて es をつける。
like|v|好む|I like apples.|私はリンゴが好きです。|数えられるものが好きなときは複数形。like apples と s を忘れずに。
want|v|ほしい|I want a new bike.|私は新しい自転車がほしいです。|want + 物で「〜がほしい」、want to + 動詞で「〜したい」。
eat|v|食べる|They eat rice for lunch.|彼らは昼食にごはんを食べます。|eat の中に tea（お茶）の3文字がかくれている。食後にお茶！
drink|v|飲む|I drink milk in the morning.|私は朝に牛乳を飲みます。|ドリンクバーは「飲みもののカウンター」。動詞なら「飲む」。
read|v|読む|I read a book before bed.|私は寝る前に本を読みます。|過去形も同じつづりの read。でも発音は「レッド」に変わる。
write|v|書く|Please write your name here.|ここに名前を書いてください。|最初の w は発音しない。right（正しい）と音が同じ。
speak|v|話す|I speak English a little.|私は少し英語を話します。|言葉を話す力は speak。スピーカーは「話すもの」。
live|v|住む|I live in Tokyo.|私は東京に住んでいます。|live の後ろは in + 場所。love と1文字ちがい！
know|v|知っている|I know that girl.|私はあの女の子を知っています。|k は読まない。no と同じ音なのに「知っている」。
come|v|来る|Please come to my house.|私の家に来てください。|自分や相手のいる所へ近づくのが come。はなれていくのは go。
walk|v|歩く|I walk to school.|私は歩いて学校に行きます。|l は読まない。work（働く）と音もつづりも似ているので注意。
open|v|開ける|Please open the window.|窓を開けてください。|お店の OPEN の札でおなじみ。反対は close。
big|a|大きい|That is a big dog.|あれは大きい犬です。|反対は small。比べるときは g を重ねて bigger。
small|a|小さい|My room is small.|私の部屋は小さいです。|Sサイズの S は small の S。
new|a|新しい|This is my new bag.|これは私の新しいかばんです。|news（ニュース）は「新しいこと」の集まり。
happy|a|幸せな・うれしい|I am happy today.|私は今日うれしいです。|p は2つ。happy birthday で幸せ2倍！
hungry|a|おなかがすいた|I am hungry now.|私は今おなかがすいています。|angry（怒った）とそっくり。おなかがすいた hungry は u。
busy|a|いそがしい|My mother is busy today.|母は今日いそがしいです。|bus の後ろに y。バスの運転手さんはいそがしい！
always|d|いつも|I always get up at six.|私はいつも6時に起きます。|always 100%、usually 80%、sometimes 50% くらい、never 0%。
sometimes|d|ときどき|I sometimes cook dinner.|私はときどき夕食を作ります。|some（いくつかの）+ times（回）。「何回かは」だから「ときどき」。
`,
2: `
yesterday|d|昨日|I played soccer yesterday.|私は昨日サッカーをしました。|yesterday があれば過去の合図。動詞を過去形にしよう。
weekend|n|週末|What did you do last weekend?|先週末は何をしましたか。|week（週）+ end（終わり）。週の終わりだから週末。
vacation|n|休暇|We went to Okinawa during summer vacation.|私たちは夏休みの間に沖縄へ行きました。|vacant（空っぽの）の仲間。予定が空っぽの日々！
birthday|n|誕生日|My birthday is in May.|私の誕生日は5月です。|birth（誕生）+ day（日）。th のつづりに注意。
dinner|n|夕食|We had dinner at seven.|私たちは7時に夕食を食べました。|n は2つ。n が1つの diner は「食事をする人」や「食堂」。
restaurant|n|レストラン|I ate pizza at the restaurant.|私はそのレストランでピザを食べました。|rest（休む）+ au + rant。「休む所」と覚えるとつづりが楽。
park|n|公園|We ran in the park.|私たちは公園を走りました。|駐車場は parking。park には「車をとめる」の意味もある。
movie|n|映画|I saw a movie with my sister.|私は姉と映画を見ました。|move（動く）が中にいる。「動く絵」だから movie。
homework|n|宿題|I finished my homework.|私は宿題を終えました。|home（家）+ work（仕事）。数えないので s はつけない。
subject|n|教科|My favorite subject is math.|私の大好きな教科は数学です。|メールの「件名」も subject。話のテーマのこと。
science|n|理科|We have science on Monday.|月曜日に理科があります。|c がかくれている。読まない c を忘れずに：s-c-ience。
history|n|歴史|I like Japanese history.|私は日本の歴史が好きです。|story（物語）が中に入っている。歴史は長い物語。
weather|n|天気|How is the weather today?|今日の天気はどうですか。|we + at + her と分けるとつづりを覚えやすい。
letter|n|手紙・文字|I wrote a letter to my grandmother.|私は祖母に手紙を書きました。|「文字」の意味もある。レタリングは文字のデザイン。
ticket|n|切符・チケット|I bought a ticket for the concert.|私はコンサートのチケットを買いました。|つづりは ti + cket。「チ」だけど ch ではない。
animal|n|動物|What animal do you like?|どんな動物が好きですか。|アニメ（animation）の仲間。「命がある・動く」がもと。
flower|n|花|This flower is beautiful.|この花は美しいです。|花がら＝フラワー。小麦粉の flour も同じ発音。
mountain|n|山|We climbed the mountain in August.|私たちは8月にその山に登りました。|最後は tain。Mt. Fuji の Mt. は mount（山）の略。
beach|n|浜辺|The children are playing on the beach.|子どもたちは浜辺で遊んでいます。|ビーチバレーの beach。ea で「イー」とのばす。
photo|n|写真|She is taking a photo.|彼女は写真をとっています。|ph で「フ」の音。phone（電話）も同じ ph。
listen|v|聞く|I listen to music after dinner.|私は夕食後に音楽を聞きます。|t は読まない。後ろに to が必要：listen to music。
watch|v|（テレビなどを）見る|I watch TV after school.|私は放課後にテレビを見ます。|動くものをじっと見るのが watch。腕時計も watch。
cook|v|料理する|I can cook curry.|私はカレーを料理できます。|cook は「料理人」の意味もある。cooker は人ではなく調理器具！
swim|v|泳ぐ|Can you swim fast?|あなたは速く泳げますか。|過去形は swam。ing 形は m を重ねて swimming。
sing|v|歌う|She can sing very well.|彼女はとてもじょうずに歌えます。|歌う人は singer、歌は song。i と o で大ちがい。
dance|v|踊る|They dance on the stage.|彼らはステージで踊ります。|最後は ce。ing 形は e をとって dancing。
visit|v|訪ねる|I visit my uncle every summer.|私は毎年夏におじを訪ねます。|visit の後ろに to はいらない。visit Kyoto でOK。
help|v|手伝う・助ける|Can you help me?|手伝ってくれますか。|ゲームの「ヘルプ」は助けてくれるページ。
clean|v|そうじする|I clean my room on Saturday.|私は土曜日に部屋をそうじします。|「きれいな」の意味もある。クリーニング＝きれいにすること。
use|v|使う|Can I use your pen?|あなたのペンを使ってもいいですか。|useful は「使う」が full（いっぱい）で「役に立つ」。
buy|v|買う|I want to buy new shoes.|私は新しいくつを買いたいです。|過去形は bought。u を忘れると by（〜によって）になる。
enjoy|v|楽しむ|We enjoy camping every year.|私たちは毎年キャンプを楽しみます。|joy（よろこび）が中にいる。後ろの動詞は ing 形。
wash|v|洗う|I wash the dishes after dinner.|私は夕食後に皿を洗います。|車を洗うのは car wash。she なら washes と es。
run|v|走る|Tom can run very fast.|トムはとても速く走れます。|過去形は ran。ing 形は n を重ねて running。
interesting|a|おもしろい・興味深い|This book is interesting.|この本はおもしろいです。|笑える funny とはちがい「興味をひかれる」おもしろさ。
famous|a|有名な|He is a famous singer.|彼は有名な歌手です。|最後の ous は「〜でいっぱい」。名声（fame）でいっぱい。
delicious|a|とてもおいしい|This cake is delicious.|このケーキはとてもおいしいです。|「とてもおいしい」の意味なので very はつけないのがふつう。
beautiful|a|美しい|The sky is beautiful tonight.|今夜は空が美しいです。|beauti + ful。beauty（美）がいっぱい（full）！ただし l は1つ。
difficult|a|難しい|This question is difficult.|この問題は難しいです。|f が2つ。反対は easy。
tired|a|つかれた|I was tired last night.|私は昨夜つかれていました。|「タイヤ」みたいな音。タイヤもすり減ってくたくた。
sunny|a|晴れた|It was sunny yesterday.|昨日は晴れていました。|sun の n を重ねて y。雨は rainy、くもりは cloudy。
often|d|よく・しばしば|I often play video games.|私はよくテレビゲームをします。|always と sometimes の間くらい。t は読まない人が多い。
together|d|いっしょに|Let's eat lunch together.|いっしょに昼食を食べましょう。|to + get + her に分けて書ける。「彼女を連れてきて、いっしょに」
well|d|じょうずに|He plays the guitar well.|彼はギターをじょうずにひきます。|good は物や人を、well は動作を説明する。
`,
3: `
trip|n|旅行|How was your trip to Kyoto?|京都旅行はどうでしたか。|短めの旅行が trip。「旅行に行く」は take a trip。
museum|n|博物館・美術館|We visited the museum last week.|私たちは先週、博物館を訪れました。|読みは「ミューズィアム」。最後は eum と書く。
airport|n|空港|I went to the airport by bus.|私はバスで空港に行きました。|air（空）+ port（港）。日本語とまったく同じ組み立て！
village|n|村|There is an old temple in the village.|その村には古いお寺があります。|l が2つ。小さな家（villa）が集まって village。
bridge|n|橋|You will see a long bridge.|長い橋が見えるでしょう。|レインボーブリッジの bridge。d は読まないけど書く。
street|n|通り|There are many shops on this street.|この通りにはたくさんの店があります。|ストリートダンスは「通り」で生まれたダンス。
corner|n|角|Turn left at the corner.|その角を左に曲がってください。|サッカーのコーナーキックはグラウンドの角からける。
sport|n|スポーツ|Soccer is the most popular sport in my class.|サッカーは私のクラスで一番人気のあるスポーツです。|1つなら sport、いろいろなら sports。
festival|n|お祭り|Our school festival is next month.|私たちの文化祭は来月です。|フェス＝festival の略。文化祭は school festival。
present|n|プレゼント|I will give her a present.|私は彼女にプレゼントをあげるつもりです。|「現在」の意味もある。今この時は最高のプレゼント！
dream|n|夢|My dream is to be a doctor.|私の夢は医者になることです。|寝て見る夢も将来の夢も dream。日本語と同じ。
job|n|仕事|What is your father's job?|お父さんの仕事は何ですか。|「3つの仕事」は three jobs。work は数えない、job は数える。
nurse|n|看護師|My aunt is a nurse at the hospital.|おばはその病院の看護師です。|ナースコールは看護師さんを呼ぶボタン。
language|n|言語|How many languages can you speak? The first language I learned was Japanese.|何か国語話せますか。私が最初に覚えた言語は日本語でした。|gu + age でグィッジ。「ランゲージ」の u と a の順に注意。
information|n|情報|I need more information about the tour.|私はそのツアーのもっと多くの情報が必要です。|数えない名詞なので s はつけない。i（インフォ）の看板は案内所。
minute|n|分|Wait a minute, please.|ちょっと待ってください。|1時間を「細かく」したのが分。mini の仲間。
month|n|（こよみの）月|We will move next month.|私たちは来月引っこします。|空の月は moon。moon がひと回りすると1 month。
season|n|季節|Spring is the best season for flowers.|春は花に一番いい季節です。|sea（海）+ son（息子）でつづりはばっちり。
rain|n|雨|We stayed home because of the rain.|雨のため私たちは家にいました。|動詞なら「雨が降る」。rainbow は雨の後の弓（bow）で虹。
dish|n|皿・料理|Sushi is a popular dish in Japan.|すしは日本で人気の料理です。|皿も、皿にのった料理も dish。メインディッシュ！
stay|v|滞在する|We will stay at a hotel.|私たちはホテルに滞在する予定です。|ホームステイ＝家に滞在すること。stay home は「家にいる」。
arrive|v|到着する|The train will arrive at ten.|その電車は10時に到着するでしょう。|駅など地点は arrive at、国や都市は arrive in。
leave|v|出発する|I have to leave home at eight.|私は8時に家を出なければなりません。|「置き忘れる」の意味もある。過去形は left。
finish|v|終える|I must finish my report today.|私は今日レポートを終えなければなりません。|フィニッシュ＝ゴール。後ろの動詞は ing 形にする。
start|v|始まる・始める|The game will start soon.|その試合はまもなく始まります。|begin も同じ意味。スタートラインの start。
wait|v|待つ|I have to wait for my friend.|私は友達を待たなければなりません。|「〜を待つ」は wait for 〜。for を忘れずに。
carry|v|運ぶ|Can you carry this box?|この箱を運んでくれますか。|キャリーバッグの carry。r は2つ。
catch|v|つかまえる|I want to catch a big fish.|私は大きな魚をつかまえたいです。|キャッチボールの catch。過去形は caught。
choose|v|選ぶ|Please choose one from the menu.|メニューから1つ選んでください。|選ぶときは oo（まよう2つの目）。過去形は o が1つの chose。
bring|v|持ってくる|You should bring an umbrella.|あなたはかさを持ってくるべきです。|こっちへ持ってくるのが bring、向こうへ持っていくのが take。
invite|v|招待する|I will invite her to the party.|私は彼女をパーティーに招待するつもりです。|「〜を…に招待する」は invite 人 to 場所。
practice|v|練習する|They practice baseball every day.|彼らは毎日野球を練習します。|最後は ice（アイス）。練習の後はアイスがおいしい！
remember|v|覚えている・思い出す|Do you remember my name?|私の名前を覚えていますか。|member が中にいる。メンバーの名前を覚えている！
forget|v|忘れる|Don't forget your homework.|宿題を忘れないで。|remember の反対。for + get とつづる。
sell|v|売る|They sell fresh vegetables.|彼らは新鮮な野菜を売っています。|セール（sale）は「売り出し」。sell は動詞で l が2つ。
popular|a|人気のある|This game is popular in Japan.|このゲームは日本で人気があります。|「もっと人気」は more popular。長い単語は more をつける。
expensive|a|（値段が）高い|This watch is more expensive than that one.|この腕時計はあれよりも高いです。|高さの「高い」は high / tall。お金の「高い」は expensive。
cheap|a|安い|I am looking for a cheap bag.|私は安いかばんをさがしています。|ひよこの「チープ」みたいな音。expensive の反対。
important|a|大切な・重要な|Sleep is important for your health.|睡眠は健康に大切です。|im + port + ant。中に ant（アリ）がいる。
different|a|ちがった|We have different ideas.|私たちはちがった考えを持っています。|「〜とちがう」は different from 〜。f は2つ。
heavy|a|重い|This bag is too heavy.|このかばんは重すぎます。|ヘビーは「重い」。heavy rain は「激しい雨」。
early|d|早く|I must get up early tomorrow.|私は明日早く起きなければなりません。|時間が「早い」は early、スピードが「速い」は fast。
soon|d|まもなく・すぐに|He will come back soon.|彼はまもなく戻るでしょう。|See you soon. は「またすぐ会おうね」。
tomorrow|d|明日|It will be rainy tomorrow.|明日は雨でしょう。|m は1つ、r は2つ。「明日」が来たら will の合図。
`,
4: `
hobby|n|趣味|My hobby is collecting stamps.|私の趣味は切手を集めることです。|b が2つ。「〜すること」が続くときは ing 形が便利。
idea|n|考え・アイデア|That is a good idea.|それはいい考えです。|音は「アイディア」。最初が母音なので an idea。
reason|n|理由|I have two reasons. The first reason is the price.|理由は2つあります。1つ目の理由は値段です。|英検3級の英作文でも大活躍。I have two reasons.
problem|n|問題|We talked about the problem.|私たちはその問題について話しました。|No problem. は「問題なし」。テストの問題は question。
message|n|伝言・メッセージ|Can I leave a message?|伝言を残してもいいですか。|s が2つ。電話の会話問題によく出る。
newspaper|n|新聞|My grandfather reads a newspaper every morning.|祖父は毎朝新聞を読みます。|news（ニュース）+ paper（紙）。そのまま！
program|n|番組・プログラム|I watched a TV program about pandas.|私はパンダについてのテレビ番組を見ました。|テレビ番組は TV program。大会の「プログラム」も同じ。
concert|n|コンサート|We are going to go to a concert.|私たちはコンサートに行く予定です。|つづりは con + cert。「サート」は sart ではない。
contest|n|コンテスト|She won the speech contest.|彼女はスピーチコンテストで優勝しました。|test（テスト）が中にいる。みんなで競うテスト！
prize|n|賞|He won first prize.|彼は1等賞をとりました。|price（値段）と1文字ちがい。賞は z のほう。
uniform|n|制服|We wear a school uniform.|私たちは学校の制服を着ます。|uni（1つ）+ form（形）。みんな1つの同じ形！
umbrella|n|かさ|Take your umbrella with you.|かさを持っていきなさい。|u で始まり「ア」と読むので an umbrella。l は2つ。
vegetable|n|野菜|You should eat more vegetables. Which vegetable do you like?|もっと野菜を食べるべきです。どの野菜が好きですか。|table が中にいる。野菜をテーブルに出そう！
health|n|健康|Walking is good for your health.|歩くことは健康によいです。|「健康な」は y をつけて healthy。ヘルシー！
city|n|都市・市|New York is a big city.|ニューヨークは大きな都市です。|複数形は cities。y を i に変えて es。
world|n|世界|This is the highest mountain in the world.|これは世界で一番高い山です。|「世界で一番」は in the world。word（単語）に l を足すと世界！
nature|n|自然|We must protect nature.|私たちは自然を守らなければなりません。|「ナチュラル」は「自然な」。その名詞が nature。
planet|n|惑星|The earth is a beautiful planet.|地球は美しい惑星です。|plan（計画）+ et。プラネタリウムは惑星などを見る場所。
wear|v|着ている|You don't have to wear a tie.|ネクタイをつける必要はありません。|服もめがねも帽子も wear。過去形は wore。
borrow|v|借りる|May I borrow your umbrella?|かさを借りてもいいですか。|借りるのは borrow、貸すのは lend。r は2つ。
lend|v|貸す|Can you lend me your eraser?|消しゴムを貸してくれますか。|lend 人 物 の順。send（送る）と形がそっくり。
show|v|見せる|Please show me your ticket.|チケットを見せてください。|show 人 物 で「人に物を見せる」。
tell|v|伝える・教える|Could you tell me the way to the station?|駅への道を教えてくれませんか。|道を教えるときは teach ではなく tell。
send|v|送る|I will send you an e-mail.|あなたにメールを送ります。|過去形は sent。d が t に変わる。
decide|v|決める|We have to decide the date.|私たちは日にちを決めなければなりません。|decide to 〜 で「〜しようと決める」。
hope|v|望む|I hope you like it.|気に入ってくれるといいな。|希望は hope。hop（ぴょんとはねる）に e をつける。
believe|v|信じる|I can't believe it.|信じられません。|lie（うそ）が中にいる。うそも信じちゃう？
grow|v|育つ・育てる|They grow rice in this area.|この地域では米を育てています。|grow up で「成長する、大人になる」。過去形は grew。
climb|v|登る|He likes to climb mountains.|彼は山に登るのが好きです。|最後の b は読まない。「クライム」。
travel|v|旅行する|I want to travel around the world.|私は世界中を旅行したいです。|トラベルは trip と同じ旅。動詞でよく使うのは travel。
collect|v|集める|I collect old coins.|私は古いコインを集めています。|コレクション（collection）は「集めたもの」。l は2つ。
return|v|返す・戻る|You must return this book by Friday.|この本を金曜日までに返さなければなりません。|re（ふたたび）+ turn（向きを変える）で「戻る」。
join|v|加わる・参加する|Why don't you join us?|いっしょに参加しませんか。|「ジョイント」はつなぎ目。仲間につながるのが join。
win|v|勝つ|I hope our team will win.|私たちのチームが勝つといいな。|過去形は won（ワン）。one と同じ音。
useful|a|役に立つ|This dictionary is very useful.|この辞書はとても役に立ちます。|use（使う）+ ful（いっぱい）。最後の l は1つ。
wonderful|a|すばらしい|We had a wonderful time.|私たちはすばらしい時間を過ごしました。|wonder（おどろき）+ ful（いっぱい）。
careful|a|注意深い|Be careful with the knife.|そのナイフに気をつけなさい。|care（注意）+ ful（いっぱい）。Be careful! は「気をつけて！」
sick|a|病気の|I was sick in bed yesterday.|私は昨日病気で寝ていました。|「病気で寝ている」は be sick in bed。
special|a|特別な|Today is a special day for me.|今日は私にとって特別な日です。|スペシャルの「シャ」は cia。
thirsty|a|のどがかわいた|I am thirsty, so I want some water.|のどがかわいたので水がほしいです。|hungry と thirsty はセットで覚えよう。
almost|d|ほとんど・もう少しで|It is almost three o'clock.|もうすぐ3時です。|all + most から l が1つ減って almost。
abroad|d|外国へ・海外で|I want to study abroad.|私は海外で勉強したいです。|前に to はいらない。go abroad でOK。
already|d|すでに|The movie has already started.|映画はもうすでに始まっています。|all + ready（準備）から l が1つ減って already。
again|d|もう一度・再び|Please say it again.|もう一度言ってください。|gain（得る）の前に a。「もう一度、得る」！
`,
5: `
environment|n|環境|We should think about the environment.|私たちは環境について考えるべきです。|n を忘れやすい。environ + ment と区切ろう。
experience|n|経験|It was a good experience for me.|それは私にとってよい経験でした。|ex で始まる。エクスペリエンス＝体験。
culture|n|文化|I am interested in Japanese culture.|私は日本の文化に興味があります。|カルチャーショックは文化のちがいにおどろくこと。
tradition|n|伝統|This festival is an old tradition.|このお祭りは古い伝統です。|「伝統的な」は traditional。トラッドな服の仲間。
opinion|n|意見|What is your opinion?|あなたの意見は何ですか。|In my opinion, は「私の意見では」。英作文で使える！
example|n|例|Let me give you an example.|例を1つあげましょう。|ex. は example の略。for example は「例えば」。
future|n|未来・将来|I want to be a pilot in the future.|私は将来パイロットになりたいです。|in the future をかたまりで覚えよう。
event|n|行事・イベント|The sports day is a big event.|運動会は大きな行事です。|最初が母音なので an event。
volunteer|n|ボランティア|I worked as a volunteer last summer.|私は去年の夏ボランティアとして働きました。|最後は eer。「ボランティア活動」は volunteer work。
customer|n|客|This shop has many customers. Every customer gets a card.|この店には客が多いです。どの客もカードをもらえます。|お店の客が customer。この街でもたくさん来るね！
scientist|n|科学者|She became a famous scientist.|彼女は有名な科学者になりました。|science に ist（〜する人）がついた形。
engineer|n|技術者|My brother works as an engineer.|兄は技術者として働いています。|engine（エンジン）+ er。最後は eer。
passenger|n|乗客|Every passenger must wear a seat belt.|乗客はみんなシートベルトをしなければなりません。|pass（通る）+ enger。乗り物で通っていく人。
temperature|n|温度・気温|The temperature went up to 35 degrees.|気温は35度まで上がりました。|temper + a + ture。a を忘れやすい。
accident|n|事故|There was a car accident near the station.|駅の近くで車の事故がありました。|「アクシデント」。c は2つ。
disease|n|病気|The doctor studies the disease.|その医者はその病気を研究しています。|dis（ない）+ ease（楽）。楽ではない状態。
garbage|n|ごみ|Please take out the garbage.|ごみを出してください。|数えない名詞。イギリスでは rubbish という。
earth|n|地球|The earth goes around the sun.|地球は太陽の周りを回っています。|ear（耳）が中にいる。地球の声に耳をすまそう。
invent|v|発明する|Who will invent a new machine?|だれが新しい機械を発明するでしょうか。|発明は invention。「〜によって発明された」は invented by。
discover|v|発見する|They hope to discover a new star.|彼らは新しい星を発見したいと思っています。|dis（はずす）+ cover（おおい）。カバーをはずして発見！
protect|v|守る|We need to protect wild animals.|私たちは野生動物を守る必要があります。|スポーツのプロテクターは体を守る道具。
save|v|救う・節約する|We should save water.|私たちは水を節約すべきです。|ゲームのセーブは記録を守ること。命を救うのも save。
improve|v|上達させる|I want to improve my English.|私は英語を上達させたいです。|prove（証明する）が中にいる。上達を証明しよう！
explain|v|説明する|Could you explain the rules?|ルールを説明してくれませんか。|plain（わかりやすい）が中にいる。わかりやすくするのが説明。
follow|v|ついていく・従う|Please follow me.|私についてきてください。|SNSのフォローは「ついていく」。l は2つ。
continue|v|続ける|I will continue to practice.|私は練習を続けます。|ゲームの CONTINUE? は「続ける？」
recycle|v|リサイクルする|We recycle old paper at school.|私たちは学校で古紙をリサイクルします。|re（再び）+ cycle（回る）。ぐるっと回ってまた使う。
create|v|創り出す|He wants to create a new game.|彼は新しいゲームを創り出したいです。|クリエイターは「創り出す人」。
encourage|v|はげます|My friends always encourage me.|友達はいつも私をはげましてくれます。|courage（勇気）が中にいる。勇気を入れるのがはげますこと。
share|v|分け合う|Let's share the pizza.|ピザを分け合いましょう。|シェアする、の share。考えを分け合うときも使う。
receive|v|受け取る|Did you receive my letter?|私の手紙を受け取りましたか。|c の後ろは ei。テニスのレシーブは球を受けること。
imagine|v|想像する|Can you imagine life without phones?|電話のない生活を想像できますか。|イメージ（image）の仲間。
support|v|支える|My parents support my dream.|両親は私の夢を支えてくれます。|サポーターはチームを支える人。p は2つ。
worry|v|心配する|Don't worry about the test.|テストのことは心配しないで。|Don't worry. は「心配ないよ」。後ろは about。
traditional|a|伝統的な|Kimono is traditional Japanese clothing.|着物は日本の伝統的な衣服です。|tradition（伝統）+ al で「〜の、〜的な」。
foreign|a|外国の|I like to talk with foreign people.|私は外国の人たちと話すのが好きです。|g は読まない。for + eign と書く。
convenient|a|便利な|Smartphones are very convenient.|スマートフォンはとても便利です。|コンビニ＝convenience store（便利な店）。
necessary|a|必要な|Water is necessary for life.|水は生命に必要です。|c は1つ、s は2つ。「シャツのえり1つ、そで2つ」。
successful|a|成功した|The event was successful.|そのイベントは成功しました。|c が2つ、s も2つ。成功は両手に2つずつ！
dangerous|a|危険な|It is dangerous to swim here.|ここで泳ぐのは危険です。|danger（危険）+ ous。DANGER の看板に注意。
surprised|a|おどろいた|I was surprised at the news.|私はその知らせにおどろきました。|人が主語なら surprised。物が主語なら surprising。
interested|a|興味がある|I am interested in space.|私は宇宙に興味があります。|人の気持ちは -ed。前置詞は in とセット。
suddenly|d|突然|Suddenly, it started to rain.|突然、雨が降り始めました。|sudden + ly。d は2つ。長文の流れが変わる合図！
recently|d|最近|I have been busy recently.|私は最近ずっといそがしいです。|現在完了形とよくいっしょに出てくる。
`,
6: `
advice|n|助言|Thank you for your advice.|助言をありがとう。|数えないので an advice は×。a piece of advice という。
knowledge|n|知識|Reading gives us knowledge.|読書は私たちに知識を与えてくれます。|know（知っている）+ ledge。ここでも k は読まない。
society|n|社会|Computers have changed our society.|コンピューターは私たちの社会を変えました。|social（社会の）の仲間。SNS の最初の S は social。
government|n|政府|The government made a new law.|政府は新しい法律を作りました。|govern（治める）+ ment。n を忘れやすい。
technology|n|技術|Technology makes our lives easier.|科学技術は私たちの生活を楽にします。|ハイテク＝high technology の略。
population|n|人口|The population of this town is small.|この町の人口は少ないです。|人口が多いは large、少ないは small。many は使わない。
century|n|世紀|This castle was built in the 16th century.|この城は16世紀に建てられました。|cent は100。1セントは1ドルの100分の1、100年は century。
ancestor|n|先祖|My ancestor lived in this village.|私の先祖はこの村に住んでいました。|an + ces + tor。会ったことのない昔の家族。
difference|n|ちがい|What is the difference between A and B?|AとBのちがいは何ですか。|different の仲間。t が ce に変わって名詞になる。
purpose|n|目的|What is the purpose of your visit?|訪問の目的は何ですか。|空港の入国審査で聞かれる定番の質問。
effort|n|努力|Your effort will bring success.|あなたの努力は成功をもたらすでしょう。|f が2つ。力（force）の仲間。2倍がんばる！
chance|n|機会|This is a good chance to speak English.|これは英語を話すよい機会です。|チャンス！chance to 〜 で「〜する機会」。
memory|n|思い出・記憶|The trip is a wonderful memory.|その旅行はすばらしい思い出です。|メモ（memo）の仲間。複数形は memories。
stranger|n|見知らぬ人|A stranger spoke to me.|見知らぬ人が私に話しかけてきました。|strange（見慣れない）+ r。見慣れない人！
neighbor|n|近所の人|My neighbor has two cats.|近所の人はネコを2ひき飼っています。|gh は読まない。neigh + bor。
instrument|n|楽器・道具|Can you play any musical instruments? My favorite instrument is the flute.|何か楽器をひけますか。私の大好きな楽器はフルートです。|「楽器」とはっきり言うときは musical instrument。
decision|n|決定|It was a difficult decision.|それは難しい決定でした。|decide の名詞。「決定する」は make a decision。
influence|n|影響|Music has a strong influence on people.|音楽は人々に強い影響を与えます。|インフルエンサーは影響を与える人。
communicate|v|気持ちや考えを伝え合う|We can communicate in English.|私たちは英語で考えを伝え合えます。|コミュニケーションの動詞。m は2つ。
develop|v|発達させる・開発する|They want to develop new medicine.|彼らは新しい薬を開発したいです。|developing countries は「発展途上国」。最後に e はつけない。
reduce|v|減らす|We must reduce plastic waste.|私たちはプラスチックごみを減らさなければなりません。|3R は reduce, reuse, recycle。
increase|v|増える・増やす|The number of visitors will increase.|訪問者の数は増えるでしょう。|反対は decrease。in は中へ増える、de は下へ減る。
produce|v|生産する|These farms produce good tea.|これらの農場はよいお茶を生産しています。|プロデューサーは作品を「生み出す人」。
provide|v|提供する|The school will provide lunch.|学校が昼食を提供します。|provide 人 with 物 で「人に物を提供する」。
express|v|表現する|It is hard to express my feelings.|自分の気持ちを表現するのは難しいです。|ex（外へ）+ press（押す）。気持ちを外へ押し出す！
suggest|v|提案する|I suggest taking a break.|休けいを取ることを提案します。|g は2つ。後ろの動詞は ing 形。
prepare|v|準備する|We need to prepare for the festival.|私たちはお祭りの準備をする必要があります。|pre（前もって）が目印。後ろは for。
compare|v|比べる|Let's compare the two pictures.|2枚の絵を比べましょう。|com（いっしょに）+ par（等しい）。並べて比べる。compare A with B で「AをBと比べる」。
respect|v|尊敬する|I respect my grandmother.|私は祖母を尊敬しています。|リスペクト！「見上げる」感じの単語。
introduce|v|紹介する|Let me introduce my friend.|私の友達を紹介させてください。|イントロは曲の「始まりの紹介」部分。
realize|v|気づく|I began to realize my mistake.|私は自分のまちがいに気づき始めました。|real（本当の）+ ize（〜にする）。本当のことがわかる。
disappear|v|姿を消す|Some animals will disappear soon.|まもなく姿を消す動物もいるでしょう。|dis（反対）+ appear（現れる）。s は1つ、p は2つ。
translate|v|翻訳する|Can you translate this into Japanese?|これを日本語に翻訳してくれますか。|trans（向こうへ移す）。「〜語に」は into。
graduate|v|卒業する|I will graduate from junior high school.|私は中学校を卒業します。|後ろに from が必要。グレード（段）を上りきる。
similar|a|似ている|Your idea is similar to mine.|あなたの考えは私のと似ています。|similar to 〜。似ているのに to を使うよ。
various|a|さまざまな|The store sells various kinds of fruit.|その店はさまざまな種類の果物を売っています。|バラエティ（variety）の仲間。後ろは複数。
possible|a|可能な|Is it possible to change the date?|日にちを変えることは可能ですか。|反対は im をつけて impossible。
natural|a|自然の|The area has many natural hot springs.|その地域には自然の温泉がたくさんあります。|nature（自然）の形容詞。最後は al。
modern|a|現代的な|I like modern art.|私は現代美術が好きです。|モダンなデザイン、の modern。er の後に n。
ancient|a|古代の|We studied ancient Egypt.|私たちは古代エジプトを勉強しました。|modern の反対側。最初が母音なので an ancient city。
common|a|よくある・共通の|This is a common mistake.|これはよくあるまちがいです。|m が2つ。common sense は「常識」。
confident|a|自信がある|She is confident about her answer.|彼女は自分の答えに自信があります。|勉強を続けた人がなれる状態。自信は confidence。
instead|d|その代わりに|I didn't take the bus. I walked instead.|私はバスに乗りませんでした。その代わりに歩きました。|in + stead。instead of 〜 で「〜の代わりに」。
however|d|しかしながら|However, not everyone agreed.|しかしながら、全員が賛成したわけではありません。|but の大人バージョン。長文では後ろに大事なことが来る！
`};
const WORDS = Object.entries(WORD_SRC).flatMap(([lv, t]) => t.trim().split('\n').map(l => {
  const [en, pos, ja, ex, exJa, tip] = l.split('|');
  return { id: 'w:' + en, kind: 'w', lv: +lv, en, pos, ja, ex, exJa, tip };
}));
