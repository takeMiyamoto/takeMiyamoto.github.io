// 文法問題: [単元, 問題文( )が空所, 訳, 正解, {まちがい選択肢: なぜダメか}, 解説]
// 解説中の [[正|誤]] は、プレイヤーがうめる穴になる
const GRAMMAR_SRC = {
1: [
['be動詞','I ( ) from Osaka.','私は大阪の出身です。','am',{is:'is は he / she / it などの相棒',are:'are は you / we / they の相棒',be:'be は変身前のすがた。このままでは使えない'},'be動詞は主語で変身する。I の相棒は [[am|is]] だけ！'],
['be動詞','My sister ( ) a nurse.','私の姉は看護師です。','is',{am:'am は I 専用',are:'are は you や複数の人・物用',do:'do は一般動詞の文を助ける役'},'My sister は「彼女」と同じ1人。だから be動詞は [[is|are]]。'],
['be動詞','Ken and I ( ) good friends.','ケンと私は仲のよい友達です。','are',{am:'I が見えるけど、主語は2人！',is:'is は1人・1つのとき',was:'was は過去で、しかも1人のとき'},'I につられないで！ Ken and I は2人だから「私たち」と同じ。be動詞は [[are|am]]。'],
['一般動詞','( ) you play tennis?','あなたはテニスをしますか。','Do',{Are:'play という動詞があるので be動詞はいらない',Does:'Does は he / she / it のとき',Is:'Is は be動詞の文で、1人・1つのとき'},'文に play（一般動詞）がある。だから疑問文は [[Do|Are]] で始める。'],
['一般動詞','I ( ) like carrots.','私はニンジンが好きではありません。',"don't",{"am not":'like があるので be動詞は使わない',"isn't":'like があるので be動詞は使わない',not:'not だけでは否定文にできない。助っ人が必要'},"一般動詞を打ち消すときは、動詞の前に [[don't|am not]] を置く。"],
['三人称単数','My brother ( ) soccer every day.','兄は毎日サッカーをします。','plays',{play:'主語が he と同じ1人なので s が必要',playing:'ing だけでは文の動詞になれない',"is play":'is と動詞の原形は並べない'},'主語が I と you 以外の1人で今の話なら、動詞に [[s|ing]] をつける。'],
['三人称単数','( ) your father drive a car?','お父さんは車を運転しますか。','Does',{Do:'your father は1人なので Do ではない',Is:'drive があるので be動詞は使わない',Are:'drive があるので be動詞は使わない'},'疑問文では Does が s を引き受ける。だから後ろの動詞は [[原形|s つき]] にもどる。'],
['三人称単数',"She doesn't ( ) coffee.",'彼女はコーヒーを飲みません。','drink',{drinks:"doesn't がすでに s を持っている。s は1文に1つ",drinking:'ing 形は be動詞といっしょに使う',drank:"doesn't の後ろに過去形は来ない"},"doesn't が s を持っていってしまうので、動詞は [[drink|drinks]] のまま。"],
['疑問詞','( ) is your birthday?','あなたの誕生日はいつですか。','When',{Where:'Where は「どこ」',Who:'Who は「だれ」',What:'What は「何」'},'「いつ」は [[When|Where]]。Where は here（ここ）が入っているから「場所」と覚えよう。'],
['疑問詞','( ) do you live?','あなたはどこに住んでいますか。','Where',{When:'When は「いつ」',Why:'Why は「なぜ」',Which:'Which は「どちら」'},'場所をたずねるのは [[Where|When]]。中に here（ここ）が見える！'],
['代名詞','I know Tom. I like ( ).','私はトムを知っています。私は彼が好きです。','him',{he:'he は「彼は」。主語のときの形',his:'his は「彼の」「彼のもの」',her:'her は女の人のとき'},'動詞の後ろの「〜を」は he – his – him の3番目。だから [[him|he]]。'],
['複数形','I have two ( ).','私は箱を2つ持っています。','boxes',{box:'two（2つ）なので複数形に',boxs:'x で終わる単語は s だけではダメ',"box's":"'s は「〜の」の意味"},'x / s / sh / ch で終わる単語の複数形は、発音しやすいように [[es|s]] をつける。'],
],
2: [
['canの文','My sister can ( ) well.','姉はじょうずに泳げます。','swim',{swims:'can の後ろでは s はつかない',swimming:'can の後ろに ing 形は来ない',swam:'can の後ろに過去形は来ない'},'can は強い助っ人。後ろの動詞は、主語がだれでも [[原形|s つき]] になる。'],
['canの文','( ) I open the window?','窓を開けてもいいですか。','Can',{Am:'open があるので be動詞は使わない',Does:'Does は I には使わない',Is:'open があるので be動詞は使わない'},'Can I 〜? は「〜してもいいですか」と [[許可|予定]] を求める言い方。'],
['現在進行形','He is ( ) a book now.','彼は今、本を読んでいます。','reading',{read:'is の後ろに原形は来ない',reads:'is と reads で動詞が2つになってしまう',"to read":'「読むこと」の意味になってしまう'},'now は「今まさに」の合図。be動詞 + [[ing 形|原形]] で「〜している」。'],
['現在進行形','( ) they playing tennis?','彼らはテニスをしていますか。','Are',{Do:'playing がある。Do の後ろは原形',Is:'they は複数なので Is ではない',Does:'playing がある。Does の後ろは原形'},'ing 形を見つけたら、相棒は [[be動詞|do / does]]。疑問文では前に出す。'],
['過去形','I ( ) to Kyoto last year.','私は去年京都に行きました。','went',{go:'last year は過去の話',goed:'go は不規則変化。goed という形はない',gone:'gone は have と使う形'},'last year は過去の合図。go は不規則で [[went|goed]] に大変身！'],
['過去形','( ) you watch TV last night?','昨夜テレビを見ましたか。','Did',{Do:'last night があるので過去にする',Were:'watch（一般動詞）があるので be動詞は使わない',Are:'watch があるので be動詞は使わない'},'過去の疑問文は [[Did|Do]] で始める。主語がだれでも同じだから楽！'],
['過去形',"I didn't ( ) breakfast.",'私は朝食を食べませんでした。','eat',{ate:"didn't がもう過去を表している",eaten:'eaten は have などと使う形',eating:'ing 形は be動詞といっしょ'},"didn't が「過去」を引き受けたので、動詞は [[eat|ate]] にもどる。"],
['be動詞の過去','We ( ) in the park then.','私たちはそのとき公園にいました。','were',{was:'was は I / he / she / it のとき',are:'then（そのとき）は過去の話',did:'did は一般動詞の過去を助ける役'},'am / is の過去は was、are の過去は [[were|was]]。'],
['疑問詞','( ) bag is this? — It\'s mine.','これはだれのかばんですか。— 私のものです。','Whose',{Who:'Who は「だれ」。持ち主は聞けない',"Who's":"Who's は Who is の短縮形。音は同じ！",Which:'Which は「どちらの」'},"「だれの」は [[Whose|Who's]]。Who's は Who is のことなので別人！"],
['疑問詞','How ( ) CDs do you have?','あなたはCDを何枚持っていますか。','many',{much:'much は数えられないもの（水やお金）と値段',long:'How long は「どのくらい長く」',old:'How old は「何歳」'},'CDs は数えられる。だから How [[many|much]]。'],
['命令文',"( ) run in the classroom.",'教室で走らないで。',"Don't",{Not:'Not だけで命令文は始められない',"Isn't":'run があるので be動詞は使わない',"Doesn't":'「〜するな」に主語はいない'},"「〜するな」は [[Don't|Not]] + 動詞の原形。"],
['前置詞','I get up ( ) six.','私は6時に起きます。','at',{on:'on は曜日や日付',in:'in は月・季節・年',to:'to は「〜へ」という向き'},'時間の前置詞は大きさで決まる。時刻のような「点」は [[at|in]]。'],
],
3: [
['未来の文','It ( ) rain tomorrow.','明日は雨が降るでしょう。','will',{is:'is の後ろに原形 rain は来ない',does:'does は今のことを表す',did:'did は過去'},'「〜でしょう」と未来を予想するときは [[will|did]] + 動詞の原形。'],
['未来の文','I am ( ) to visit my aunt.','私はおばを訪ねるつもりです。','going',{go:'am の後ろに原形は来ない',will:'am と will は並べられない',went:'未来の話なので過去形は合わない'},'前から決めていた予定は be [[going to|go to]] + 動詞の原形。'],
['have to','She ( ) to get up early.','彼女は早く起きなければなりません。','has',{have:'主語が She なので have が変身する',must:'must の後ろに to はつけない',is:'is to とは言わない'},'「〜しなければならない」の have to は、主語が She だと [[has to|have to]] に変わる。'],
['have to',"You ( ) have to go.",'あなたは行く必要はありません。',"don't",{"mustn't":"mustn't have to とは並べられない","aren't":'have は一般動詞なので be動詞は使わない',not:'not だけでは否定文にならない'},"don't have to は「[[〜する必要はない|〜してはいけない]]」。mustn't と意味がちがう！"],
['助動詞','You ( ) not touch it.','それにさわってはいけません。','must',{are:'touch があるので be動詞は使わない',have:'have not とは言わない',do:'「〜してはいけない」と強く禁じるなら must'},"must not は「[[〜してはいけない|〜しなくてよい]]」という強い禁止。"],
['助動詞','( ) I help you?','お手伝いしましょうか。','Shall',{Did:'Did は過去の疑問文',Am:'help があるので be動詞は使わない',Does:'Does は I には使わない'},'Shall I 〜? は「[[私が〜しましょうか|あなたが〜しますか]]」という申し出。'],
['There is の文','There ( ) three cats under the table.','テーブルの下にネコが3びきいます。','are',{is:'three cats は複数',be:'be はこのままでは使えない',have:'There have とは言わない'},'There の次の be動詞は、[[後ろの名詞|There]] の数で決まる。three cats だから are！'],
['比較','Ken is ( ) than Tom.','ケンはトムよりも背が高い。','taller',{tall:'than があるので比較級に',tallest:'「一番」のときは the tallest',"more tall":'短い単語には er をつける'},'than（〜よりも）は比較級の合図。短い単語は後ろに [[er|est]]。'],
['比較','This is the ( ) river in Japan.','これは日本で一番長い川です。','longest',{long:'「一番」なので形が変わる',longer:'longer は2つを比べるとき',"most long":'短い単語には est をつける'},'the と in Japan（日本の中で）がそろったら「一番」。短い単語は [[est|er]]。'],
['比較','I like dogs ( ) than cats.','私はネコよりも犬が好きです。','better',{best:'best は「一番好き」のとき',good:'good は比べるときに変身する',well:'well は比べるときに変身する'},'like A [[better|best]] than B で「BよりAが好き」。good → better → best と変わる！'],
['比較','My bag is as ( ) as yours.','私のかばんはあなたのと同じくらい大きいです。','big',{bigger:'as と as の間は変身しない',biggest:'as と as の間は変身しない',"more big":'as と as の間は元の形'},'as 〜 as にはさまれた形容詞は、[[元の形|比較級]] のまま。サンドイッチで動けない！'],
['接続詞','( ) I got home, my mother was cooking.','私が家に着いたとき、母は料理をしていました。','When',{Because:'Because は「〜なので」',If:'If は「もし〜なら」',But:'But は「しかし」'},'「いつ？」の When は、文をつなぐと「[[〜するとき|〜なので]]」の意味になる。'],
],
4: [
['不定詞','I want ( ) a doctor.','私は医者になりたいです。','to be',{be:'want と be をつなぐ to が必要',being:'want の後ろは ing 形ではなく to',"to am":'to の後ろは必ず原形'},'want の後ろに動詞を続けるなら [[to + 原形|ing 形]]。'],
['不定詞','I went to the store ( ) some milk.','私は牛乳を買うために店に行きました。','to buy',{bought:'went と bought で動詞が2つになる',buy:'つなぐ to が必要',"for buy":'for の後ろに原形は来ない'},'「〜するために」と目的を言うときは [[to buy|for buy]]。'],
['不定詞','I have a lot of homework ( ).','私にはするべき宿題がたくさんあります。','to do',{do:'homework を説明するには to が必要',did:'過去形では後ろから説明できない',done:'done は「された」の意味になる'},'homework to do は「[[するべき|した]] 宿題」。to do が後ろから説明している。'],
['動名詞','I enjoyed ( ) with her.','私は彼女と話すのを楽しみました。','talking',{"to talk":'enjoy は to 〜 が苦手',talk:'動詞が2つ続いてしまう',talked:'動詞が2つ続いてしまう'},'enjoy と finish の後ろは [[ing 形|to 〜]]。「楽しい ing」と覚えよう。'],
['動名詞','She is good at ( ) pictures.','彼女は絵をかくのが得意です。','drawing',{draw:'前置詞 at の後ろに原形は来ない',"to draw":'前置詞の後ろに to 〜 は来ない',draws:'前置詞の後ろに動詞はそのまま来ない'},'at などの前置詞の後ろの動詞は [[ing 形|to 〜]] に変える。'],
['文型','My uncle gave ( ) a watch.','おじは私に腕時計をくれました。','me',{I:'I は主語専用',my:'my は「私の」。a と並べない',"to me":'to me なら文の最後：gave a watch to me'},'give は [[人→物|物→人]] の順。gave me a watch となる。'],
['文型','You ( ) tired.','あなたはつかれているように見えます。','look',{see:'see は「〜が見える」',watch:'watch は「じっと見る」',"look at":'look at は「〜を見る」'},'look + 形容詞は「[[〜に見える|〜を見る]]」。at がつくと「〜を見る」に変わる！'],
['接続詞','I will stay home ( ) it rains.','もし雨が降ったら、私は家にいます。','if',{but:'but は「しかし」',or:'or は「または」',before:'before は「〜の前に」'},'if の後ろは未来のことでも [[現在形|will]] を使う。だから rains！'],
['接続詞','I think ( ) English is fun.','英語は楽しいと私は思います。','that',{what:'what は「何」',but:'but は「しかし」',if:'if は「もし〜なら」'},'「〜だと思う」の「と」にあたるのが [[that|what]]。会話ではよく省略される。'],
['受け身','This book is ( ) by many people.','この本は多くの人に読まれています。','read',{reading:'「本が読んでいる」になってしまう',reads:'is と reads で動詞が2つ',"to read":'「読むこと」になってしまう'},'「〜される」は be動詞 + [[過去分詞|ing 形]]。read は形が変わらない変わり者！'],
['受け身','English is ( ) in many countries.','英語は多くの国で話されています。','spoken',{spoke:'spoke は過去形',speaking:'「英語が話している」になってしまう',speak:'is の後ろに原形は来ない'},'speak – spoke – [[spoken|spoke]]。受け身では3番目の形を使う。'],
['過去進行形','I was ( ) a bath at eight.','私は8時にお風呂に入っていました。','taking',{take:'was の後ろに原形は来ない',took:'was と took で動詞が2つ',takes:'was と takes で動詞が2つ'},'was / were + ing 形は「[[〜していた|〜された]]」。過去のある瞬間の動画！'],
],
5: [
['現在完了','I have ( ) in Tokyo for ten years.','私は10年間東京に住んでいます。','lived',{live:'have の後ろに原形は来ない',living:'ing にするなら have been living',lives:'have の後ろに s つきは来ない'},'過去から今までつながっている話は have + [[過去分詞|原形]]。'],
['現在完了','She has been sick ( ) Monday.','彼女は月曜日からずっと病気です。','since',{for:'for の後ろは「期間の長さ」',from:'完了形の「〜からずっと」には since',at:'at は時刻に使う'},'スタート地点（月曜日）なら [[since|for]]、長さ（3日間）なら for。'],
['現在完了','Have you ( ) been to Canada?','あなたは今までにカナダへ行ったことがありますか。','ever',{never:'never は「一度もない」',yet:'yet は文の最後に置く',already:'already は「もうすでに」'},'「今までに」と経験を聞くときは [[ever|yet]]。答えは never も使える。'],
['現在完了','I have not finished lunch ( ).','私はまだ昼食を終えていません。','yet',{already:'already は「もうすでに」でふつうの文に',ever:'ever は「今までに」',since:'since は「〜から」'},'否定文の yet は「[[まだ|もう]]」、疑問文の yet は「もう」。二つの顔を持つ！'],
['受け身','This temple ( ) built in 1600.','このお寺は1600年に建てられました。','was',{is:'1600年は過去',has:'has built は「建てた」になる',were:'This temple は1つ'},'過去の受け身は be動詞だけを過去にする：[[was built|is built]]。'],
['不定詞の応用','It is important ( ) books.','本を読むことは大切です。','to read',{read:'つなぐ to が必要',reads:'It is とつながらない',"for read":'for の後ろに原形は来ない'},'It は仮の主語。本当の主語は後ろの [[to read books|important]]。'],
['不定詞の応用','I don\'t know ( ) to use this.','私はこれの使い方がわかりません。','how',{what:'what to use は「何を使うか」',where:'where to use は「どこで使うか」',when:'when to use は「いつ使うか」'},'how to + 原形は「[[〜のしかた|〜する時]]」。'],
['不定詞の応用','My mother told me ( ) my room.','母は私に部屋をそうじするように言いました。','to clean',{clean:'tell 人 の後ろには to が必要',cleaning:'tell 人 の後ろに ing 形は来ない',cleaned:'動詞が2つになってしまう'},'tell + 人 + [[to 〜|ing 形]] で「人に〜するように言う」。'],
['関係代名詞','I have a friend ( ) lives in Canada.','私にはカナダに住んでいる友達がいます。','who',{which:'which は物や動物',whose:'whose は「その人の〜」',what:'what は前の名詞を説明できない'},'前の名詞が「人」なら [[who|which]] で説明をつなぐ。'],
['関係代名詞','This is the book ( ) made me happy.','これは私を幸せにしてくれた本です。','which',{who:'who は人のとき',whose:'whose は「その〜の」',where:'where は場所で、後ろに主語が必要'},'前の名詞が「物」なら [[which|who]] か that でつなぐ。'],
['分詞','The boy ( ) over there is Ken.','あそこで走っている男の子はケンです。','running',{runs:'is もあるので動詞が2つになる',run:'つなぐ形になっていない',ran:'is もあるので動詞が2つになる'},'「〜している男の子」は boy の後ろに [[running|runs]] を置いて説明する。'],
['分詞','I got a letter ( ) in English.','私は英語で書かれた手紙をもらいました。','written',{writing:'「書いている手紙」になってしまう',wrote:'got と wrote で動詞が2つ',write:'got と write で動詞が2つ'},'手紙は「書かれる」側。だから [[過去分詞|ing 形]] の written！'],
],
6: [
['現在完了進行形','It has been ( ) since this morning.','今朝からずっと雨が降っています。','raining',{rain:'been の後ろに原形は来ない',rained:'天気の rain は受け身にしない',rains:'been の後ろに s つきは来ない'},'「今までずっと〜し続けている」は have / has been + [[ing 形|原形]]。'],
['間接疑問文','I don\'t know where ( ).','私は彼がどこに住んでいるか知りません。','he lives',{"does he live":'文の中に入ると疑問文の順ではなくなる',"he live":'主語が he なので s が必要',"lives he":'主語が先'},'文の中に入った疑問詞の後ろは [[主語 + 動詞|疑問文の順番]]。ふつうの順にもどる。'],
['間接疑問文','Do you know what ( )?','これが何か知っていますか。','this is',{"is this":'文の中では主語が先',this:'動詞が足りない',"does this":'be動詞の文に does は使わない'},'What is this? が文の中に入ると what [[this is|is this]] に。'],
['付加疑問','You are tired, ( ) you?','つかれているよね？',"aren't",{are:'ふつうの文には否定をつける',"don't":'前が be動詞なので be動詞で受ける',"isn't":'主語が you なので are の仲間'},'「〜だよね？」は前と逆にする。前が You are なら [[aren\'t|are]] you?'],
['仮定法','If I ( ) a bird, I could fly.','もし私が鳥なら、飛べるのに。','were',{am:'現実とはちがう話なので過去形に',will:'if の中で will は使わない',be:'be はこのままでは使えない'},'ありえない「もしも」は、わざと [[過去形|現在形]] にして現実からはなす。'],
['仮定法','I wish I ( ) speak French.','フランス語が話せたらなあ。','could',{can:'現実とちがう願いなので過去形に',will:'現実とちがう願いなので過去形に',do:'「〜できたら」なので can の仲間'},'I wish の後ろは [[過去形|現在形]]。今できないから願っている。'],
['文型','The news made me ( ).','その知らせは私を悲しくさせました。','sad',{sadly:'「悲しく」につられないで。ここは形容詞',"to sad":'to はいらない',sadness:'「私＝悲しみ」ではおかしい'},'make 人 [[形容詞|副詞]] で「人を〜にする」。me = sad の関係！'],
['文型','We call ( ) Ko.','私たちは彼女をコウと呼びます。','her',{she:'she は主語専用',hers:'hers は「彼女のもの」',"to her":'call の後ろに to はいらない'},'call A B で「[[AをBと呼ぶ|AにBを電話する]]」。A には her / him などが入る。'],
['不定詞の応用','This box is ( ) heavy to carry.','この箱は重すぎて運べません。','too',{so:'so は so 〜 that … の形で使う',very:'very 〜 to … という形はない',enough:'enough は形容詞の後ろ'},'too 〜 to … は「〜すぎて [[…できない|…できる]]」。not がないのに否定の意味！'],
['不定詞の応用','He is ( ) to drive a car.','彼は車を運転できる年齢です。','old enough',{"enough old":'enough は形容詞の後ろに置く',"too old":'「年をとりすぎて運転できない」になる',"so old":'so 〜 to … という形はない'},'enough は形容詞の [[後ろ|前]] に置く、ひかえめなやつ。'],
['関係代名詞','The cake ( ) you made was great.','あなたが作ったケーキは最高でした。','that',{who:'who は人のとき',whose:'whose は「その〜の」',what:'what は前の名詞を説明できない'},'後ろに you made と主語があるときは that を [[省略できる|省略できない]]。The cake you made でもOK。'],
['受け身','The mountain is covered ( ) snow.','その山は雪でおおわれています。','with',{by:'「だれがしたか」なら by',of:'of は made of（〜でできている）など',at:'at は surprised at など'},'「〜でおおわれている」は be covered [[with|by]]。かたまりで覚えよう。'],
]};
// 並べ替え専用: [単元, 英文, 訳, 解説]
const ORDER_SRC = {
1: [['疑問詞','What time do you get up?','あなたは何時に起きますか。','What time（何時）を [[文の最初|文の最後]] に置き、後ろは do you 〜? の順。'],
['一般動詞','I do not have a cat.','私はネコを飼っていません。','do not は動詞 have の [[前|後ろ]] に置く。'],
['三人称単数','She plays the piano on Friday.','彼女は金曜日にピアノをひきます。','英語は「主語 → 動詞 → 何を → いつ」。「いつ」は [[最後|最初]] が定位置。']],
2: [['現在進行形','What are you doing now?','あなたは今、何をしていますか。','What の後ろは [[are you|you are]] の順。疑問文だから入れかわる。'],
['過去形','Where did you go last Sunday?','この前の日曜日はどこへ行きましたか。','Where + did + 主語 + 動詞の [[原形|過去形]]。'],
['canの文','How many languages can he speak?','彼は何か国語を話せますか。','How many の後ろにはすぐ [[数えるもの|can]] を置く。']],
3: [['There is の文','There is a library near my school.','私の学校の近くに図書館があります。','There is + 物 + 場所。場所は [[最後|最初]] に置く。'],
['比較','She is the best singer in my class.','彼女は私のクラスで一番歌がじょうずです。','最上級には [[the|a]] をつける。「一番」は1人だから。'],
['have to','Do I have to go now?','私は今行かなければなりませんか。','have to の疑問文は [[Do|Am]] で始める。']],
4: [['不定詞','I have something to tell you.','あなたに話したいことがあります。','something [[to tell|telling]] you で「あなたに話すべき何か」。'],
['文型','Will you show me your notebook?','ノートを見せてくれますか。','show の後ろは [[人→物|物→人]] の順。'],
['受け身','This picture was painted by my father.','この絵は父によってかかれました。','「〜によって」は [[by|from]] + 人。']],
5: [['現在完了','I have never seen such a big dog.','私はこんなに大きい犬を見たことがありません。','never は have と過去分詞の [[間|後ろ]] に入る。'],
['英作文（意見）','I like summer because I can swim in the sea.','海で泳げるので、私は夏が好きです。','理由を言うときは意見の後ろに [[because|so]] + 主語 + 動詞。3級の英作文の基本形！'],
['英作文（意見）','I have two reasons for my opinion.','私の意見には理由が2つあります。','意見 → [[理由|あいさつ]] を2つ、の順が3級の英作文の型。']],
6: [['間接疑問文','Can you tell me where the station is?','駅がどこにあるか教えてくれますか。','where の後ろは [[the station is|is the station]]。'],
['英作文（意見）','I would like to live in a big city.','私は大都市に住みたいです。','would like to は [[want to|have to]] のていねいな言い方。'],
['英作文（意見）','Second, reading books gives us new ideas.','第二に、本を読むことは私たちに新しい考えをくれます。','2つ目の理由は [[Second|Two]], で始めると読みやすい。']]
};
const GRAMMAR = [
  ...Object.entries(GRAMMAR_SRC).flatMap(([lv, a]) => a.map(([pt, q, ja, ans, bad, why]) =>
    ({ id: 'g:' + q, kind: 'g', lv: +lv, pt, q, ja, ans, bad, why }))),
  ...Object.entries(ORDER_SRC).flatMap(([lv, a]) => a.map(([pt, en, ja, why]) =>
    ({ id: 'o:' + en, kind: 'o', lv: +lv, pt, en, ja, why })))
];
// 長文: 問い [質問, 正解, [誤答], 根拠となる本文の文, 解説]
const READING = [
{ lv:1, t:'お店のポスター', type:'掲示', b:['Sunny Bakery','We open at 7:00 and close at 5:00.','We are closed on Mondays.','Our apple pie is very popular. Please try it!'], ja:'サニーベーカリー。7時開店、5時閉店。月曜は休みです。アップルパイがとても人気です。ぜひ食べてみてください。', qs:[
 ['When is the bakery closed?','On Mondays.',['On Sundays.','At 7:00.'],'We are closed on Mondays.','店の名前の Sunny は Sunday ではない！ When（いつ）の答えは closed の近くにある。'],
 ['What is popular at the shop?','The apple pie.',['The coffee.','The milk.'],'Our apple pie is very popular. Please try it!','質問の popular を本文でさがすと、同じ文に答えがいる。']]},
{ lv:1, t:'エミの自己紹介', type:'紹介文', b:['My name is Emi.','I am twelve years old.','I have a brother. His name is Taku.','He likes soccer, but I like music.','I play the piano every day.'], ja:'私の名前はエミ。12歳です。兄弟が1人いて、名前はタク。彼はサッカーが好きですが、私は音楽が好きです。毎日ピアノをひきます。', qs:[
 ['What does Emi like?','Music.',['Soccer.','Tennis.'],'He likes soccer, but I like music.','He はタク、I はエミ。but の前後で人が入れかわるところがワナ！'],
 ['Who is Taku?',"Emi's brother.",["Emi's teacher.","Emi's father."],'I have a brother. His name is Taku.','His（彼の）は、すぐ前の a brother をさしている。']]},
{ lv:2, t:'沖縄からの手紙', type:'手紙', b:['Dear Mike,','I am in Okinawa with my family.','Yesterday we went to the beach and swam.','Today it is rainy, so we are staying at the hotel.','See you next week!','Yuki'], ja:'マイクへ。家族と沖縄にいます。昨日は浜辺へ行って泳ぎました。今日は雨なのでホテルにいます。また来週！ ユキ', qs:[
 ['What did Yuki do yesterday?','She swam at the beach.',['She stayed at the hotel.','She met Mike.'],'Yesterday we went to the beach and swam.','yesterday と today の2つの日が出てくる。質問の yesterday にしるしをつけよう。'],
 ['How is the weather today?','It is rainy.',['It is sunny.','It is snowy.'],'Today it is rainy, so we are staying at the hotel.','so は「だから」。雨だから → ホテル、という流れ。']]},
{ lv:2, t:'なくしたかばん', type:'物語', b:['Last Saturday, Ben went to the library.','He read a book about animals there.','When he got home, he did not have his bag.','He called the library. His bag was under the chair.','Ben was very happy.'], ja:'先週の土曜、ベンは図書館へ行き、動物の本を読みました。家に着くと、かばんがありませんでした。図書館に電話すると、かばんはいすの下にありました。ベンはとても喜びました。', qs:[
 ['Where was the bag?','Under the chair.',['At his house.','In the park.'],'He called the library. His bag was under the chair.','Where（どこ）には場所の言葉で答える。under は「〜の下に」。'],
 ['What did Ben read about?','Animals.',['Bags.','Libraries.'],'He read a book about animals there.','about の後ろが「何について」の答え。']]},
{ lv:3, t:'文化祭のお知らせ', type:'掲示', b:['School Festival','Date: October 12','Time: 10:00 – 15:00','You can enjoy music in the gym and eat curry in the cafeteria.','You have to bring your own cup.','If it rains, we will have the festival on October 13.'], ja:'文化祭。10月12日10時〜15時。体育館で音楽、食堂でカレーを楽しめます。自分のコップを持ってくること。雨なら10月13日に行います。', qs:[
 ['What do people have to bring?','A cup.',['Curry.','An umbrella.'],'You have to bring your own cup.','have to（〜しなければならない）を見つければ一発！'],
 ['What will happen if it rains?','The festival will be on October 13.',['The festival will start at 15:00.','People will eat in the gym.'],'If it rains, we will have the festival on October 13.','掲示の問題では If の文がねらわれやすい。']]},
{ lv:3, t:'ケイトのメール', type:'Eメール', b:['Hi Hana,','Thank you for the present. The blue T-shirt is very cool!','I will wear it on my trip to the mountains next week.','I am going to go there with my uncle.','I will show you some photos after the trip.','Kate'], ja:'ハナへ。プレゼントありがとう。青いTシャツはとてもかっこいい！来週の山への旅行で着ます。おじと行く予定です。旅行の後に写真を見せるね。ケイト', qs:[
 ['What did Hana give Kate?','A T-shirt.',['A photo.','A trip.'],'Thank you for the present. The blue T-shirt is very cool!','「ハナがあげた」＝「ケイトがお礼を言った物」。言いかえに気づこう。'],
 ['Who will go to the mountains with Kate?','Her uncle.',['Hana.','Her mother.'],'I am going to go there with my uncle.','there は the mountains のこと。with の後ろがいっしょに行く人。']]},
{ lv:4, t:'料理部のスピーチ', type:'物語', b:['Ryo joined the cooking club last year.','At first, he was not good at cooking.','He decided to practice at home every weekend.','His sister ate his food and gave him some advice.','Last month, he won a prize at the cooking contest.','He wants to have his own restaurant someday.'], ja:'リョウは昨年、料理部に入りました。最初は料理が苦手で、毎週末、家で練習することに決めました。姉が食べて助言をくれました。先月、料理コンテストで賞をとりました。いつか自分のレストランを持ちたいと思っています。', qs:[
 ['How did Ryo become better at cooking?','He practiced at home.',['He joined a contest.','He worked at a restaurant.'],'He decided to practice at home every weekend.','How（どうやって）は「方法」を聞いている。結果のコンテストは引っかけ！'],
 ['What is his dream?','To have a restaurant.',['To win a prize.','To teach his sister.'],'He wants to have his own restaurant someday.','dream と want to は同じ意味の言いかえ。someday（いつか）が合図。']]},
{ lv:4, t:'チョコレートの話', type:'説明文', b:['Chocolate is loved by people all over the world.','It is made from cacao beans.','Long ago, people in Mexico did not eat chocolate. They drank it.','It was not sweet, and they used it as medicine, too.','Later, people in Europe added sugar to it.'], ja:'チョコレートは世界中の人に愛されています。カカオ豆から作られます。昔、メキシコの人々は食べずに飲んでいました。甘くはなく、薬としても使っていました。後に、ヨーロッパの人々が砂糖を加えました。', qs:[
 ['What did people in Mexico do long ago?','They drank chocolate.',['They ate sweet chocolate.','They sold sugar.'],'Long ago, people in Mexico did not eat chocolate. They drank it.','not を読み落とすとワナにかかる。It は chocolate。'],
 ['Who added sugar?','People in Europe.',['People in Mexico.','Doctors.'],'Later, people in Europe added sugar to it.','Later（後に）で場面が変わる。時間の言葉は目印！']]},
{ lv:5, t:'海をきれいに', type:'説明文', b:['Every year, a lot of plastic garbage goes into the sea.','Sea animals sometimes eat it because it looks like food.','A group of students in Kobe wanted to protect the sea.','They have cleaned the beach every month since 2020.','They also tell children how to recycle plastic.','Now more than 200 people have joined them.'], ja:'毎年、多くのプラスチックごみが海に入ります。食べ物に似ているので海の動物が食べてしまうことがあります。神戸の生徒たちは海を守りたいと思い、2020年から毎月浜辺をそうじしています。子どもたちにリサイクルのしかたも教えます。今では200人以上が参加しています。', qs:[
 ['Why do sea animals eat plastic?','Because it looks like food.',['Because it is in Kobe.','Because children give it to them.'],'Sea animals sometimes eat it because it looks like food.','Why の答えは because の後ろ。look like は「〜のように見える」。'],
 ['What have the students done since 2020?','They have cleaned the beach.',['They have made plastic.','They have moved to Kobe.'],'They have cleaned the beach every month since 2020.','since 2020 が質問と本文の両方にある。同じ言葉が場所を教えてくれる。']]},
{ lv:5, t:'マラソンの手伝い', type:'Eメール', b:['Dear Mr. Brown,','I heard that you are looking for volunteers for the city marathon.','I am interested in helping because I want to improve my English.','I have worked as a volunteer twice before.','Could you tell me what time I should come?','Aya Sato'], ja:'ブラウン先生へ。市のマラソンのボランティアを探していると聞きました。英語を上達させたいので、手伝うことに興味があります。以前に2回ボランティアをしたことがあります。何時に行けばよいか教えていただけますか。佐藤アヤ', qs:[
 ['Why does Aya want to help?','She wants to improve her English.',['She wants to run fast.','She wants to meet a doctor.'],'I am interested in helping because I want to improve my English.','want to help = be interested in helping。言いかえを見ぬこう。'],
 ['What does Aya ask Mr. Brown?','When she should come.',['How much it is.','Where he lives.'],'Could you tell me what time I should come?','what time が選択肢では When に変身している。']]},
{ lv:6, t:'点字を作った少年', type:'説明文', b:['Louis Braille was born in France in 1809.','When he was a small child, he lost his sight in an accident.','He loved learning, but there were few books for blind people.','At school, he learned about a system of dots that soldiers used at night.','It was too difficult, so he made it simpler.','He was only fifteen when he created his own system.','Today, braille is used all over the world.'], ja:'ルイ・ブライユは1809年にフランスで生まれました。幼いころ事故で視力を失いました。学ぶことが大好きでしたが、目の見えない人のための本はほとんどありませんでした。学校で、兵士が夜に使う点の仕組みを知りました。難しすぎたので、もっと簡単にしました。自分の仕組みを作ったとき、まだ15歳でした。今日、点字は世界中で使われています。', qs:[
 ['Why did Braille change the system?','It was too difficult.',['It was too expensive.','It was used in France.'],'It was too difficult, so he made it simpler.','so（だから）の前が理由。Why と so はセットで考えよう。'],
 ['How old was he when he made his system?','Fifteen.',['Eighteen.','Nine.'],'He was only fifteen when he created his own system.','made が本文では created。言いかえのプロになろう！']]},
{ lv:6, t:'ロボットのいるカフェ', type:'説明文', b:['There is a special cafe in Tokyo.','Robots bring drinks to the customers there.','However, the robots do not move by themselves.','They are controlled by people who cannot leave their homes easily.','Some of them are sick, and others take care of their families.','Thanks to the robots, they can work and communicate with many people.'], ja:'東京に特別なカフェがあります。ロボットが客に飲み物を運びます。しかし、ロボットは自分で動いているのではありません。家から簡単に出られない人たちが操作しています。病気の人や、家族の世話をしている人がいます。ロボットのおかげで、働いたり多くの人と交流したりできるのです。', qs:[
 ['Who controls the robots?',"People who can't leave home easily.",['The customers of the cafe.','The robots themselves.'],'They are controlled by people who cannot leave their homes easily.','However の後ろに一番言いたいことが来る。3級長文の鉄則！'],
 ['What can the workers do with the robots?','Talk with many people.',['Travel by themselves.','Buy a new house.'],'Thanks to the robots, they can work and communicate with many people.','communicate → talk の言いかえ。']]},
].map((r, i) => ({ id: 'r:' + i, kind: 'r', ...r }));
const LEVELS = [null,
 { name:'屋台', sub:'中1 前半', goal:'be動詞・一般動詞・三人称単数' },
 { name:'小さなお店', sub:'中1 後半', goal:'can・進行形・過去形' },
 { name:'人気店', sub:'英検4級 前半', goal:'未来・助動詞・比較' },
 { name:'商店街の顔', sub:'英検4級 後半', goal:'不定詞・動名詞・受け身' },
 { name:'百貨店', sub:'英検3級 前半', goal:'現在完了・関係代名詞' },
 { name:'世界の名店', sub:'英検3級 後半', goal:'間接疑問・仮定法・長文' }];
