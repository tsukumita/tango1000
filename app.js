"use strict";
const WORDS = [{"example": "I have an appointment with a client at ten.", "exampleJa": "私は10時に顧客と会う約束があります。", "meaning": "予約・約束", "pos": "noun", "word": "appointment", "level": 600}, {"example": "We need to stay within the budget this month.", "exampleJa": "今月は予算内に収める必要があります。", "meaning": "予算", "pos": "noun", "word": "budget", "level": 600}, {"example": "Our client asked for a new estimate.", "exampleJa": "取引先が新しい見積もりを求めました。", "meaning": "顧客・取引先", "pos": "noun", "word": "client", "level": 600}, {"example": "The conference will be held in Tokyo.", "exampleJa": "その会議は東京で開かれます。", "meaning": "会議", "pos": "noun", "word": "conference", "level": 600}, {"example": "The deadline for this report is Friday.", "exampleJa": "この報告書の締め切りは金曜日です。", "meaning": "締め切り", "pos": "noun", "word": "deadline", "level": 600}, {"example": "She works in the sales department.", "exampleJa": "彼女は営業部で働いています。", "meaning": "部門・部", "pos": "noun", "word": "department", "level": 600}, {"example": "Each employee received a new ID card.", "exampleJa": "各従業員が新しいIDカードを受け取りました。", "meaning": "従業員", "pos": "noun", "word": "employee", "level": 600}, {"example": "The office bought new computer equipment.", "exampleJa": "その事務所は新しいコンピューター機器を買いました。", "meaning": "設備・機器", "pos": "noun", "word": "equipment", "level": 600}, {"example": "Travel is our biggest expense.", "exampleJa": "旅費が私たちの最大の経費です。", "meaning": "経費・出費", "pos": "noun", "word": "expense", "level": 600}, {"example": "The new facility opened last week.", "exampleJa": "新しい施設が先週オープンしました。", "meaning": "施設", "pos": "noun", "word": "facility", "level": 600}, {"example": "Please send the invoice by email.", "exampleJa": "請求書をメールで送ってください。", "meaning": "請求書", "pos": "noun", "word": "invoice", "level": 600}, {"example": "My manager approved the plan.", "exampleJa": "私の上司がその計画を承認しました。", "meaning": "管理者・部長", "pos": "noun", "word": "manager", "level": 600}, {"example": "The meeting starts at three o'clock.", "exampleJa": "会議は3時に始まります。", "meaning": "会議・打ち合わせ", "pos": "noun", "word": "meeting", "level": 600}, {"example": "He accepted our offer yesterday.", "exampleJa": "彼は昨日、私たちの提案を受け入れました。", "meaning": "提案・申し出", "pos": "noun", "word": "offer", "level": 600}, {"example": "This is a good opportunity to learn.", "exampleJa": "これは学ぶ良い機会です。", "meaning": "機会", "pos": "noun", "word": "opportunity", "level": 600}, {"example": "Our company policy changed in April.", "exampleJa": "当社の方針は4月に変わりました。", "meaning": "方針・規則", "pos": "noun", "word": "policy", "level": 600}, {"example": "She applied for a manager position.", "exampleJa": "彼女は管理職の職位に応募しました。", "meaning": "職位・役職", "pos": "noun", "word": "position", "level": 600}, {"example": "The price of this printer is low.", "exampleJa": "このプリンターの価格は安いです。", "meaning": "価格", "pos": "noun", "word": "price", "level": 600}, {"example": "This product sells well online.", "exampleJa": "この製品はネットでよく売れます。", "meaning": "製品", "pos": "noun", "word": "product", "level": 600}, {"example": "Our project will finish in June.", "exampleJa": "私たちの事業は6月に終わります。", "meaning": "計画・事業", "pos": "noun", "word": "project", "level": 600}, {"example": "Please read the sales report.", "exampleJa": "営業報告書を読んでください。", "meaning": "報告書", "pos": "noun", "word": "report", "level": 600}, {"example": "I made a reservation for two nights.", "exampleJa": "私は2泊分の予約をしました。", "meaning": "予約", "pos": "noun", "word": "reservation", "level": 600}, {"example": "Check your schedule for tomorrow.", "exampleJa": "明日の予定を確認してください。", "meaning": "予定・日程", "pos": "noun", "word": "schedule", "level": 600}, {"example": "This hotel is known for good service.", "exampleJa": "このホテルは良いサービスで知られています。", "meaning": "サービス・接客", "pos": "noun", "word": "service", "level": 600}, {"example": "All staff must attend the training.", "exampleJa": "全職員が研修に出席しなければなりません。", "meaning": "職員・スタッフ", "pos": "noun", "word": "staff", "level": 600}, {"example": "We changed our supplier last year.", "exampleJa": "私たちは昨年、仕入先を変更しました。", "meaning": "供給業者・仕入先", "pos": "noun", "word": "supplier", "level": 600}, {"example": "Customers answered a short survey.", "exampleJa": "顧客が短いアンケートに答えました。", "meaning": "調査・アンケート", "pos": "noun", "word": "survey", "level": 600}, {"example": "New workers receive two weeks of training.", "exampleJa": "新入社員は2週間の研修を受けます。", "meaning": "研修・訓練", "pos": "noun", "word": "training", "level": 600}, {"example": "A customer asked about the warranty.", "exampleJa": "ある客が保証について尋ねました。", "meaning": "顧客・客", "pos": "noun", "word": "customer", "level": 600}, {"example": "Delivery will take three days.", "exampleJa": "配達には3日かかります。", "meaning": "配達・納品", "pos": "noun", "word": "delivery", "level": 600}, {"example": "You can apply for the job online.", "exampleJa": "その仕事にはネットで申し込めます。", "meaning": "申し込む・申請する", "pos": "verb", "word": "apply", "level": 600}, {"example": "I will arrange a taxi for you.", "exampleJa": "あなたのためにタクシーを手配します。", "meaning": "手配する・整える", "pos": "verb", "word": "arrange", "level": 600}, {"example": "Many people attended the seminar.", "exampleJa": "多くの人がセミナーに出席しました。", "meaning": "出席する", "pos": "verb", "word": "attend", "level": 600}, {"example": "We had to cancel the meeting.", "exampleJa": "私たちは会議を取り消さなければなりませんでした。", "meaning": "取り消す", "pos": "verb", "word": "cancel", "level": 600}, {"example": "Please complete this form today.", "exampleJa": "今日この用紙に記入を完了してください。", "meaning": "完了する", "pos": "verb", "word": "complete", "level": 600}, {"example": "Please confirm your reservation by phone.", "exampleJa": "電話で予約を確認してください。", "meaning": "確認する", "pos": "verb", "word": "confirm", "level": 600}, {"example": "Contact me if you have questions.", "exampleJa": "質問があれば私に連絡してください。", "meaning": "連絡する", "pos": "verb", "word": "contact", "level": 600}, {"example": "We decided to open a new store.", "exampleJa": "私たちは新しい店を開くことに決めました。", "meaning": "決める", "pos": "verb", "word": "decide", "level": 600}, {"example": "They deliver packages every morning.", "exampleJa": "彼らは毎朝荷物を配達します。", "meaning": "配達する・届ける", "pos": "verb", "word": "deliver", "level": 600}, {"example": "Our team developed a new app.", "exampleJa": "私たちのチームは新しいアプリを開発しました。", "meaning": "開発する", "pos": "verb", "word": "develop", "level": 600}, {"example": "The factory employs 200 people.", "exampleJa": "その工場は200人を雇用しています。", "meaning": "雇用する", "pos": "verb", "word": "employ", "level": 600}, {"example": "Sales increased last month.", "exampleJa": "先月、売上が増えました。", "meaning": "増える・増やす", "pos": "verb", "word": "increase", "level": 600}, {"example": "Please inform us of any changes.", "exampleJa": "変更があれば私たちに知らせてください。", "meaning": "知らせる", "pos": "verb", "word": "inform", "level": 600}, {"example": "Let me introduce our new product.", "exampleJa": "私たちの新製品をご紹介します。", "meaning": "紹介する・導入する", "pos": "verb", "word": "introduce", "level": 600}, {"example": "We invited clients to the event.", "exampleJa": "私たちは顧客を行事に招待しました。", "meaning": "招待する", "pos": "verb", "word": "invite", "level": 600}, {"example": "She manages a small hotel.", "exampleJa": "彼女は小さなホテルを経営しています。", "meaning": "管理する・経営する", "pos": "verb", "word": "manage", "level": 600}, {"example": "Please prepare the documents for tomorrow.", "exampleJa": "明日のために書類を準備してください。", "meaning": "準備する", "pos": "verb", "word": "prepare", "level": 600}, {"example": "The hotel provides free breakfast.", "exampleJa": "そのホテルは無料の朝食を提供します。", "meaning": "提供する", "pos": "verb", "word": "provide", "level": 600}, {"example": "You can purchase tickets at the desk.", "exampleJa": "受付でチケットを購入できます。", "meaning": "購入する", "pos": "verb", "word": "purchase", "level": 600}, {"example": "I received your email this morning.", "exampleJa": "今朝、あなたのメールを受け取りました。", "meaning": "受け取る", "pos": "verb", "word": "receive", "level": 600}, {"example": "We need to reduce office costs.", "exampleJa": "事務所の費用を減らす必要があります。", "meaning": "減らす", "pos": "verb", "word": "reduce", "level": 600}, {"example": "This job requires computer skills.", "exampleJa": "この仕事にはコンピューターの技能が必要です。", "meaning": "必要とする・要求する", "pos": "verb", "word": "require", "level": 600}, {"example": "Please review the contract carefully.", "exampleJa": "契約書を注意深く確認してください。", "meaning": "見直す・確認する", "pos": "verb", "word": "review", "level": 600}, {"example": "Submit your report by Monday.", "exampleJa": "月曜日までに報告書を提出してください。", "meaning": "提出する", "pos": "verb", "word": "submit", "level": 600}, {"example": "I suggest meeting earlier tomorrow.", "exampleJa": "明日はもっと早く会うことを提案します。", "meaning": "提案する・勧める", "pos": "verb", "word": "suggest", "level": 600}, {"example": "Our team supports new employees.", "exampleJa": "私たちのチームは新入社員を支援します。", "meaning": "支援する", "pos": "verb", "word": "support", "level": 600}, {"example": "Please update your address online.", "exampleJa": "ネットで住所を更新してください。", "meaning": "更新する・最新にする", "pos": "verb", "word": "update", "level": 600}, {"example": "Clients will visit our factory tomorrow.", "exampleJa": "顧客が明日、私たちの工場を訪問します。", "meaning": "訪れる・訪問する", "pos": "verb", "word": "visit", "level": 600}, {"example": "The company announced a new plan.", "exampleJa": "その会社は新しい計画を発表しました。", "meaning": "発表する・知らせる", "pos": "verb", "word": "announce", "level": 600}, {"example": "We plan to hire five workers.", "exampleJa": "私たちは5人の作業員を雇う予定です。", "meaning": "雇う", "pos": "verb", "word": "hire", "level": 600}, {"example": "This room is available tonight.", "exampleJa": "この部屋は今夜利用できます。", "meaning": "利用できる・入手できる", "pos": "adjective", "word": "available", "level": 600}, {"example": "The station is convenient for shoppers.", "exampleJa": "その駅は買い物客にとって便利です。", "meaning": "便利な", "pos": "adjective", "word": "convenient", "level": 600}, {"example": "What is your current address?", "exampleJa": "あなたの現在の住所は何ですか。", "meaning": "現在の", "pos": "adjective", "word": "current", "level": 600}, {"example": "This system is fast and efficient.", "exampleJa": "このシステムは速くて効率的です。", "meaning": "効率的な", "pos": "adjective", "word": "efficient", "level": 600}, {"example": "That machine is too expensive.", "exampleJa": "その機械は高すぎます。", "meaning": "高価な", "pos": "adjective", "word": "expensive", "level": 600}, {"example": "Parking is free for guests.", "exampleJa": "宿泊客の駐車は無料です。", "meaning": "無料の", "pos": "adjective", "word": "free", "level": 600}, {"example": "Safety is important at work.", "exampleJa": "職場では安全が重要です。", "meaning": "重要な", "pos": "adjective", "word": "important", "level": 600}, {"example": "We buy food from local farmers.", "exampleJa": "私たちは地元の農家から食品を買います。", "meaning": "地元の", "pos": "adjective", "word": "local", "level": 600}, {"example": "A password is necessary to log in.", "exampleJa": "ログインにはパスワードが必要です。", "meaning": "必要な", "pos": "adjective", "word": "necessary", "level": 600}, {"example": "Is it possible to change the date?", "exampleJa": "日付を変更することは可能ですか。", "meaning": "可能な", "pos": "adjective", "word": "possible", "level": 600}, {"example": "The previous manager retired in March.", "exampleJa": "前任の管理者は3月に退職しました。", "meaning": "前の・以前の", "pos": "adjective", "word": "previous", "level": 600}, {"example": "She gave professional advice.", "exampleJa": "彼女は専門的な助言をしました。", "meaning": "専門的な・プロの", "pos": "adjective", "word": "professional", "level": 600}, {"example": "Recent sales have been strong.", "exampleJa": "最近の売上は好調です。", "meaning": "最近の", "pos": "adjective", "word": "recent", "level": 600}, {"example": "We hold regular meetings on Mondays.", "exampleJa": "私たちは月曜日に定期的な会議を開きます。", "meaning": "定期的な・通常の", "pos": "adjective", "word": "regular", "level": 600}, {"example": "He is responsible for training.", "exampleJa": "彼は研修を担当しています。", "meaning": "責任がある・担当の", "pos": "adjective", "word": "responsible", "level": 600}, {"example": "The event was very successful.", "exampleJa": "その行事は大成功でした。", "meaning": "成功した", "pos": "adjective", "word": "successful", "level": 600}, {"example": "This guide is useful for visitors.", "exampleJa": "この案内は訪問者に役立ちます。", "meaning": "役立つ", "pos": "adjective", "word": "useful", "level": 600}, {"example": "The store sells various products.", "exampleJa": "その店はさまざまな製品を売っています。", "meaning": "さまざまな", "pos": "adjective", "word": "various", "level": 600}, {"example": "We need additional staff this weekend.", "exampleJa": "今週末、追加のスタッフが必要です。", "meaning": "追加の", "pos": "adjective", "word": "additional", "level": 600}, {"example": "Our annual meeting is in May.", "exampleJa": "私たちの年次会議は5月です。", "meaning": "年1回の・毎年の", "pos": "adjective", "word": "annual", "level": 600}, {"example": "Be careful with these documents.", "exampleJa": "これらの書類には注意してください。", "meaning": "注意深い", "pos": "adjective", "word": "careful", "level": 600}, {"example": "Email is a common way to contact us.", "exampleJa": "メールは私たちに連絡する一般的な方法です。", "meaning": "一般的な・共通の", "pos": "adjective", "word": "common", "level": 600}, {"example": "The train was crowded this morning.", "exampleJa": "今朝、電車は混雑していました。", "meaning": "混雑した", "pos": "adjective", "word": "crowded", "level": 600}, {"example": "These two plans are different.", "exampleJa": "これら2つの計画は異なります。", "meaning": "異なる", "pos": "adjective", "word": "different", "level": 600}, {"example": "We took an early flight to Osaka.", "exampleJa": "私たちは大阪行きの早い便に乗りました。", "meaning": "早い", "pos": "adjective", "word": "early", "level": 600}, {"example": "The meeting has already started.", "exampleJa": "会議はすでに始まっています。", "meaning": "すでに", "pos": "adverb", "word": "already", "level": 600}, {"example": "She always arrives on time.", "exampleJa": "彼女はいつも時間通りに到着します。", "meaning": "いつも", "pos": "adverb", "word": "always", "level": 600}, {"example": "Read the instructions carefully.", "exampleJa": "説明を注意深く読んでください。", "meaning": "注意深く", "pos": "adverb", "word": "carefully", "level": 600}, {"example": "We are currently hiring new staff.", "exampleJa": "私たちは現在、新しいスタッフを雇っています。", "meaning": "現在", "pos": "adverb", "word": "currently", "level": 600}, {"example": "I especially like the new design.", "exampleJa": "私は特に新しいデザインが好きです。", "meaning": "特に", "pos": "adverb", "word": "especially", "level": 600}, {"example": "The train finally arrived.", "exampleJa": "電車がついに到着しました。", "meaning": "ついに・最後に", "pos": "adverb", "word": "finally", "level": 600}, {"example": "He frequently travels for work.", "exampleJa": "彼は仕事で頻繁に出張します。", "meaning": "頻繁に", "pos": "adverb", "word": "frequently", "level": 600}, {"example": "Please reply immediately.", "exampleJa": "すぐに返信してください。", "meaning": "すぐに", "pos": "adverb", "word": "immediately", "level": 600}, {"example": "The package will probably arrive tomorrow.", "exampleJa": "荷物はおそらく明日届くでしょう。", "meaning": "おそらく", "pos": "adverb", "word": "probably", "level": 600}, {"example": "We recently opened a new office.", "exampleJa": "私たちは最近、新しい事務所を開きました。", "meaning": "最近", "pos": "adverb", "word": "recently", "level": 600}, {"example": "Please check your email regularly.", "exampleJa": "定期的にメールを確認してください。", "meaning": "定期的に", "pos": "adverb", "word": "regularly", "level": 600}, {"example": "The store will open soon.", "exampleJa": "その店はまもなく開店します。", "meaning": "まもなく", "pos": "adverb", "word": "soon", "level": 600}, {"example": "I usually start work at nine.", "exampleJa": "私は普段9時に仕事を始めます。", "meaning": "普段は・通常", "pos": "adverb", "word": "usually", "level": 600}, {"example": "The trip takes approximately two hours.", "exampleJa": "その移動には約2時間かかります。", "meaning": "約・およそ", "pos": "adverb", "word": "approximately", "level": 600}, {"example": "Please contact the manager directly.", "exampleJa": "管理者に直接連絡してください。", "meaning": "直接に", "pos": "adverb", "word": "directly", "level": 600}, {"example": "The acquisition of the smaller firm was completed in March.", "exampleJa": "その小規模企業の買収は3月に完了しました。", "meaning": "買収、取得", "pos": "noun", "word": "acquisition", "level": 730}, {"example": "The committee approved an amendment to the contract.", "exampleJa": "委員会は契約の修正を承認しました。", "meaning": "改正、修正", "pos": "noun", "word": "amendment", "level": 730}, {"example": "Each applicant must submit a resume by Friday.", "exampleJa": "各応募者は金曜日までに履歴書を提出しなければなりません。", "meaning": "応募者", "pos": "noun", "word": "applicant", "level": 730}, {"example": "The company offers a bonus as an incentive for meeting sales targets.", "exampleJa": "その会社は売上目標達成の奨励金としてボーナスを支給しています。", "meaning": "奨励金、動機付け", "pos": "noun", "word": "incentive", "level": 730}, {"example": "The building is the company's most valuable asset.", "exampleJa": "その建物は会社にとって最も価値のある資産です。", "meaning": "資産", "pos": "noun", "word": "asset", "level": 730}, {"example": "An external audit will begin next week.", "exampleJa": "外部監査が来週始まります。", "meaning": "監査", "pos": "noun", "word": "audit", "level": 730}, {"example": "The retailer filed for bankruptcy last year.", "exampleJa": "その小売業者は昨年破産を申請しました。", "meaning": "破産", "pos": "noun", "word": "bankruptcy", "level": 730}, {"example": "Please send me a brochure about your services.", "exampleJa": "貴社のサービスに関するパンフレットを送ってください。", "meaning": "パンフレット", "pos": "noun", "word": "brochure", "level": 730}, {"example": "The job offers generous compensation and benefits.", "exampleJa": "その仕事は手厚い報酬と福利厚生を提供しています。", "meaning": "報酬、補償", "pos": "noun", "word": "compensation", "level": 730}, {"example": "All staff must complete compliance training.", "exampleJa": "全職員は法令遵守研修を修了しなければなりません。", "meaning": "法令遵守", "pos": "noun", "word": "compliance", "level": 730}, {"example": "We offer a free consultation for new clients.", "exampleJa": "新規顧客向けに無料相談を提供しています。", "meaning": "相談、協議", "pos": "noun", "word": "consultation", "level": 730}, {"example": "She made a significant contribution to the project.", "exampleJa": "彼女はそのプロジェクトに大きく貢献しました。", "meaning": "貢献", "pos": "noun", "word": "contribution", "level": 730}, {"example": "The firm reported a deficit for the second quarter.", "exampleJa": "その会社は第2四半期の赤字を報告しました。", "meaning": "赤字", "pos": "noun", "word": "deficit", "level": 730}, {"example": "A delegation from Canada visited our factory.", "exampleJa": "カナダからの代表団が私たちの工場を訪れました。", "meaning": "代表団", "pos": "noun", "word": "delegation", "level": 730}, {"example": "Depreciation reduced the value of the equipment.", "exampleJa": "減価償却によりその設備の価値が下がりました。", "meaning": "減価償却", "pos": "noun", "word": "depreciation", "level": 730}, {"example": "Shareholders will receive a dividend in June.", "exampleJa": "株主は6月に配当を受け取ります。", "meaning": "配当", "pos": "noun", "word": "dividend", "level": 730}, {"example": "Please check your eligibility for the discount.", "exampleJa": "割引の対象資格をご確認ください。", "meaning": "資格、適格性", "pos": "noun", "word": "eligibility", "level": 730}, {"example": "We need to reduce expenditure this year.", "exampleJa": "今年は支出を削減する必要があります。", "meaning": "支出", "pos": "noun", "word": "expenditure", "level": 730}, {"example": "This printer comes with a two-year warranty.", "exampleJa": "このプリンターには2年間の保証が付いています。", "meaning": "保証（書）", "pos": "noun", "word": "warranty", "level": 730}, {"example": "We check inventory at the end of each month.", "exampleJa": "毎月末に在庫を確認します。", "meaning": "在庫", "pos": "noun", "word": "inventory", "level": 730}, {"example": "The company accepted liability for the damage.", "exampleJa": "その会社は損害に対する責任を認めました。", "meaning": "負債、責任", "pos": "noun", "word": "liability", "level": 730}, {"example": "All merchandise must be inspected before shipping.", "exampleJa": "すべての商品は出荷前に検査しなければなりません。", "meaning": "商品", "pos": "noun", "word": "merchandise", "level": 730}, {"example": "The negotiation lasted for three hours.", "exampleJa": "交渉は3時間続きました。", "meaning": "交渉", "pos": "noun", "word": "negotiation", "level": 730}, {"example": "Employers have an obligation to ensure safety.", "exampleJa": "雇用主には安全を確保する義務があります。", "meaning": "義務", "pos": "noun", "word": "obligation", "level": 730}, {"example": "Moving online helped cut overhead costs.", "exampleJa": "オンライン化により間接費を削減できました。", "meaning": "間接費、経費", "pos": "noun", "word": "overhead", "level": 730}, {"example": "He received a promotion after two years.", "exampleJa": "彼は2年後に昇進しました。", "meaning": "昇進", "pos": "noun", "word": "promotion", "level": 730}, {"example": "Revenue increased by ten percent last year.", "exampleJa": "昨年、収益は10パーセント増加しました。", "meaning": "収益、収入", "pos": "noun", "word": "revenue", "level": 730}, {"example": "There is a shortage of skilled workers.", "exampleJa": "熟練労働者が不足しています。", "meaning": "不足", "pos": "noun", "word": "shortage", "level": 730}, {"example": "The project received a government subsidy.", "exampleJa": "そのプロジェクトは政府の補助金を受けました。", "meaning": "補助金", "pos": "noun", "word": "subsidy", "level": 730}, {"example": "High turnover is a problem in this department.", "exampleJa": "高い離職率がこの部署の問題です。", "meaning": "離職率", "pos": "noun", "word": "turnover", "level": 730}, {"example": "We will allocate more funds to marketing.", "exampleJa": "マーケティングにより多くの資金を割り当てます。", "meaning": "割り当てる", "pos": "verb", "word": "allocate", "level": 730}, {"example": "We anticipate strong demand this summer.", "exampleJa": "今年の夏は強い需要を見込んでいます。", "meaning": "予想する、見込む", "pos": "verb", "word": "anticipate", "level": 730}, {"example": "The manager approved my vacation request.", "exampleJa": "上司は私の休暇申請を承認しました。", "meaning": "承認する", "pos": "verb", "word": "approve", "level": 730}, {"example": "We need to assess the risks carefully.", "exampleJa": "リスクを慎重に評価する必要があります。", "meaning": "評価する", "pos": "verb", "word": "assess", "level": 730}, {"example": "Please assign this task to a senior staff member.", "exampleJa": "この業務を上級職員に割り当ててください。", "meaning": "割り当てる、任命する", "pos": "verb", "word": "assign", "level": 730}, {"example": "Only the director can authorize this payment.", "exampleJa": "この支払いを許可できるのは取締役だけです。", "meaning": "許可する、権限を与える", "pos": "verb", "word": "authorize", "level": 730}, {"example": "Our teams collaborate on product design.", "exampleJa": "私たちのチームは製品デザインで協力しています。", "meaning": "協力する", "pos": "verb", "word": "collaborate", "level": 730}, {"example": "The airline will compensate passengers for the delay.", "exampleJa": "航空会社は遅延について乗客に補償します。", "meaning": "補償する", "pos": "verb", "word": "compensate", "level": 730}, {"example": "All products must comply with safety standards.", "exampleJa": "すべての製品は安全基準を遵守しなければなりません。", "meaning": "従う、遵守する", "pos": "verb", "word": "comply", "level": 730}, {"example": "The firm will consolidate its two offices.", "exampleJa": "その会社は2つの事務所を統合します。", "meaning": "統合する", "pos": "verb", "word": "consolidate", "level": 730}, {"example": "Everyone can contribute to reducing waste.", "exampleJa": "誰もが廃棄物削減に貢献できます。", "meaning": "貢献する", "pos": "verb", "word": "contribute", "level": 730}, {"example": "Good managers delegate tasks to their teams.", "exampleJa": "優れた管理職は業務をチームに委任します。", "meaning": "委任する", "pos": "verb", "word": "delegate", "level": 730}, {"example": "She will demonstrate the new software tomorrow.", "exampleJa": "彼女は明日新しいソフトウェアを実演します。", "meaning": "実演する、示す", "pos": "verb", "word": "demonstrate", "level": 730}, {"example": "We distribute our products across Asia.", "exampleJa": "私たちは製品をアジア全域に流通させています。", "meaning": "配布する、流通させる", "pos": "verb", "word": "distribute", "level": 730}, {"example": "This system will eliminate unnecessary paperwork.", "exampleJa": "このシステムは不要な書類作業をなくします。", "meaning": "排除する、取り除く", "pos": "verb", "word": "eliminate", "level": 730}, {"example": "We estimate the cost at five thousand dollars.", "exampleJa": "費用は5千ドルと見積もっています。", "meaning": "見積もる", "pos": "verb", "word": "estimate", "level": 730}, {"example": "Sales exceeded our expectations this month.", "exampleJa": "今月の売上は予想を超えました。", "meaning": "超える", "pos": "verb", "word": "exceed", "level": 730}, {"example": "The company will implement a new policy.", "exampleJa": "その会社は新しい方針を実施します。", "meaning": "実施する", "pos": "verb", "word": "implement", "level": 730}, {"example": "Late payments may incur additional fees.", "exampleJa": "支払いが遅れると追加料金が発生する場合があります。", "meaning": "負う、招く", "pos": "verb", "word": "incur", "level": 730}, {"example": "We are negotiating a new contract with the supplier.", "exampleJa": "仕入先と新しい契約について交渉しています。", "meaning": "交渉する", "pos": "verb", "word": "negotiate", "level": 730}, {"example": "You must obtain permission before entering.", "exampleJa": "入る前に許可を得なければなりません。", "meaning": "得る、入手する", "pos": "verb", "word": "obtain", "level": 730}, {"example": "Do not overlook the details in the report.", "exampleJa": "報告書の詳細を見落とさないでください。", "meaning": "見落とす", "pos": "verb", "word": "overlook", "level": 730}, {"example": "We postponed the meeting until next Monday.", "exampleJa": "会議を来週の月曜日まで延期しました。", "meaning": "延期する", "pos": "verb", "word": "postpone", "level": 730}, {"example": "Please prioritize urgent customer requests.", "exampleJa": "緊急の顧客要望を優先してください。", "meaning": "優先する", "pos": "verb", "word": "prioritize", "level": 730}, {"example": "The company will reimburse your travel expenses.", "exampleJa": "会社があなたの旅費を弁済します。", "meaning": "払い戻す、弁済する", "pos": "verb", "word": "reimburse", "level": 730}, {"example": "Our headquarters will relocate to Osaka.", "exampleJa": "本社は大阪へ移転します。", "meaning": "移転する", "pos": "verb", "word": "relocate", "level": 730}, {"example": "He decided to resign from his position.", "exampleJa": "彼は職を辞することに決めました。", "meaning": "辞職する", "pos": "verb", "word": "resign", "level": 730}, {"example": "Access to this area is restricted to staff.", "exampleJa": "この区域への立ち入りは職員に制限されています。", "meaning": "制限する", "pos": "verb", "word": "restrict", "level": 730}, {"example": "She supervises a team of ten people.", "exampleJa": "彼女は10人のチームを監督しています。", "meaning": "監督する", "pos": "verb", "word": "supervise", "level": 730}, {"example": "All new employees undergo training.", "exampleJa": "新入社員は全員研修を受けます。", "meaning": "受ける、経験する", "pos": "verb", "word": "undergo", "level": 730}, {"example": "We have adequate time to finish the report.", "exampleJa": "報告書を終えるのに十分な時間があります。", "meaning": "十分な、適切な", "pos": "adjective", "word": "adequate", "level": 730}, {"example": "This hotel offers affordable rooms for business travelers.", "exampleJa": "このホテルは出張者に手頃な価格の部屋を提供しています。", "meaning": "手頃な価格の", "pos": "adjective", "word": "affordable", "level": 730}, {"example": "We need a competitive price to win the contract.", "exampleJa": "契約を獲得するには競争力のある価格が必要です。", "meaning": "競争力のある", "pos": "adjective", "word": "competitive", "level": 730}, {"example": "This discount is applicable to all items.", "exampleJa": "この割引はすべての商品に適用できます。", "meaning": "適用できる、該当する", "pos": "adjective", "word": "applicable", "level": 730}, {"example": "The approximate cost is two hundred dollars.", "exampleJa": "おおよその費用は200ドルです。", "meaning": "おおよその", "pos": "adjective", "word": "approximate", "level": 730}, {"example": "The new chairs are made of durable materials.", "exampleJa": "新しい椅子は耐久性のある素材で作られています。", "meaning": "耐久性のある", "pos": "adjective", "word": "durable", "level": 730}, {"example": "We conducted a comprehensive review of the system.", "exampleJa": "システムの包括的な見直しを行いました。", "meaning": "包括的な", "pos": "adjective", "word": "comprehensive", "level": 730}, {"example": "This document contains confidential information.", "exampleJa": "この文書には機密情報が含まれています。", "meaning": "機密の", "pos": "adjective", "word": "confidential", "level": 730}, {"example": "Sales rose for three consecutive months.", "exampleJa": "売上は3か月連続で増加しました。", "meaning": "連続した", "pos": "adjective", "word": "consecutive", "level": 730}, {"example": "The project required considerable effort.", "exampleJa": "そのプロジェクトにはかなりの努力が必要でした。", "meaning": "かなりの", "pos": "adjective", "word": "considerable", "level": 730}, {"example": "Only full-time staff are eligible for the bonus.", "exampleJa": "常勤職員のみがボーナスの資格があります。", "meaning": "資格のある", "pos": "adjective", "word": "eligible", "level": 730}, {"example": "Good communication is essential for teamwork.", "exampleJa": "良好なコミュニケーションはチームワークに不可欠です。", "meaning": "不可欠な", "pos": "adjective", "word": "essential", "level": 730}, {"example": "She has extensive experience in marketing.", "exampleJa": "彼女はマーケティングで広範囲な経験を持っています。", "meaning": "広範囲にわたる", "pos": "adjective", "word": "extensive", "level": 730}, {"example": "Is it feasible to finish by Friday?", "exampleJa": "金曜日までに終えることは実行可能ですか。", "meaning": "実行可能な", "pos": "adjective", "word": "feasible", "level": 730}, {"example": "Attendance at the training is mandatory.", "exampleJa": "その研修への出席は必須です。", "meaning": "義務的な、必須の", "pos": "adjective", "word": "mandatory", "level": 730}, {"example": "Preliminary results look very promising.", "exampleJa": "予備的な結果はとても有望に見えます。", "meaning": "予備の、事前の", "pos": "adjective", "word": "preliminary", "level": 730}, {"example": "Prior approval is required for overtime.", "exampleJa": "残業には事前の承認が必要です。", "meaning": "事前の、以前の", "pos": "adjective", "word": "prior", "level": 730}, {"example": "The new service has become highly profitable.", "exampleJa": "新しいサービスは高い収益性を上げるようになりました。", "meaning": "収益性のある、儲かる", "pos": "adjective", "word": "profitable", "level": 730}, {"example": "We met with prospective clients yesterday.", "exampleJa": "昨日、見込み客と面会しました。", "meaning": "見込みのある、将来の", "pos": "adjective", "word": "prospective", "level": 730}, {"example": "He was reluctant to accept the offer.", "exampleJa": "彼はその申し出を受けることに気が進みませんでした。", "meaning": "気が進まない", "pos": "adjective", "word": "reluctant", "level": 730}, {"example": "They returned to their respective offices.", "exampleJa": "彼らはそれぞれの事務所に戻りました。", "meaning": "それぞれの", "pos": "adjective", "word": "respective", "level": 730}, {"example": "There was a significant increase in demand.", "exampleJa": "需要にかなりの増加がありました。", "meaning": "重要な、かなりの", "pos": "adjective", "word": "significant", "level": 730}, {"example": "We made substantial progress this quarter.", "exampleJa": "今四半期は相当な進展がありました。", "meaning": "相当な、実質的な", "pos": "adjective", "word": "substantial", "level": 730}, {"example": "The tentative schedule is subject to change.", "exampleJa": "仮のスケジュールは変更される可能性があります。", "meaning": "仮の、暫定的な", "pos": "adjective", "word": "tentative", "level": 730}, {"example": "Your ticket is valid for thirty days.", "exampleJa": "あなたのチケットは30日間有効です。", "meaning": "有効な", "pos": "adjective", "word": "valid", "level": 730}, {"example": "Demand rose, and prices were adjusted accordingly.", "exampleJa": "需要が増えたため、価格はそれに応じて調整されました。", "meaning": "それに応じて、したがって", "pos": "adverb", "word": "accordingly", "level": 730}, {"example": "Production costs have increased substantially this year.", "exampleJa": "今年、生産コストは大幅に増加しました。", "meaning": "大幅に、実質的に", "pos": "adverb", "word": "substantially", "level": 730}, {"example": "Costs have increased considerably this year.", "exampleJa": "今年、費用はかなり増加しました。", "meaning": "かなり", "pos": "adverb", "word": "considerably", "level": 730}, {"example": "He joined as an intern and subsequently became a manager.", "exampleJa": "彼はインターンとして入社し、その後マネージャーになりました。", "meaning": "その後、後になって", "pos": "adverb", "word": "subsequently", "level": 730}, {"example": "She communicates effectively with clients.", "exampleJa": "彼女は顧客と効果的にコミュニケーションを取ります。", "meaning": "効果的に", "pos": "adverb", "word": "effectively", "level": 730}, {"example": "This product is sold exclusively online.", "exampleJa": "この製品はオンラインでのみ独占販売されています。", "meaning": "独占的に、もっぱら", "pos": "adverb", "word": "exclusively", "level": 730}, {"example": "Sales have gradually recovered since last spring.", "exampleJa": "売上は昨春から徐々に回復しています。", "meaning": "徐々に、次第に", "pos": "adverb", "word": "gradually", "level": 730}, {"example": "You can pay by card, or alternatively in cash.", "exampleJa": "カードで支払えます。あるいは現金でも構いません。", "meaning": "あるいは、代わりに", "pos": "adverb", "word": "alternatively", "level": 730}, {"example": "The plan was initially rejected by the board.", "exampleJa": "その計画は当初、取締役会に却下されました。", "meaning": "最初に、当初", "pos": "adverb", "word": "initially", "level": 730}, {"example": "Meanwhile, the team prepared the presentation.", "exampleJa": "その間に、チームはプレゼンテーションを準備しました。", "meaning": "その間に、一方で", "pos": "adverb", "word": "meanwhile", "level": 730}, {"example": "We occasionally hold meetings online.", "exampleJa": "私たちは時々オンラインで会議を開きます。", "meaning": "時々", "pos": "adverb", "word": "occasionally", "level": 730}, {"example": "Please state precisely what you need.", "exampleJa": "必要なものを正確に述べてください。", "meaning": "正確に", "pos": "adverb", "word": "precisely", "level": 730}, {"example": "She previously worked for a bank.", "exampleJa": "彼女は以前銀行で働いていました。", "meaning": "以前に", "pos": "adverb", "word": "previously", "level": 730}, {"example": "We will respond promptly to your inquiry.", "exampleJa": "お問い合わせに迅速に対応します。", "meaning": "迅速に、すぐに", "pos": "adverb", "word": "promptly", "level": 730}, {"example": "The project will cost roughly ten thousand dollars.", "exampleJa": "そのプロジェクトにはおよそ1万ドルかかります。", "meaning": "およそ、大まかに", "pos": "adverb", "word": "roughly", "level": 730}, {"example": "Please review the agenda before tomorrow's meeting.", "exampleJa": "明日の会議の前に議題を確認してください。", "meaning": "議題", "pos": "noun", "word": "agenda", "level": 860}, {"example": "The allocation of funds will be decided next week.", "exampleJa": "資金の割り当ては来週決定される。", "meaning": "割り当て", "pos": "noun", "word": "allocation", "level": 860}, {"example": "Her annual appraisal highlighted her strong leadership.", "exampleJa": "彼女の年次評価では、優れたリーダーシップが強調された。", "meaning": "評価", "pos": "noun", "word": "appraisal", "level": 860}, {"example": "These figures serve as a benchmark for future performance.", "exampleJa": "これらの数値は将来の業績の基準となる。", "meaning": "基準", "pos": "noun", "word": "benchmark", "level": 860}, {"example": "The bank asked for collateral before approving the loan.", "exampleJa": "銀行は融資を承認する前に担保を求めた。", "meaning": "担保", "pos": "noun", "word": "collateral", "level": 860}, {"example": "We need the client's consent before sharing the data.", "exampleJa": "データを共有する前に顧客の同意が必要だ。", "meaning": "同意", "pos": "noun", "word": "consent", "level": 860}, {"example": "The contractor will repair the roof this weekend.", "exampleJa": "請負業者は今週末に屋根を修理する。", "meaning": "請負業者", "pos": "noun", "word": "contractor", "level": 860}, {"example": "Please send your credentials to the hiring manager by Monday.", "exampleJa": "月曜日までに、資格を証明する書類を採用担当者に送ってください。", "meaning": "資格証明書類", "pos": "noun", "word": "credentials", "level": 860}, {"example": "Full disclosure of the fees is required before customers sign up.", "exampleJa": "顧客が申し込む前に、料金の完全な情報開示が求められる。", "meaning": "情報開示", "pos": "noun", "word": "disclosure", "level": 860}, {"example": "There is a discrepancy between the two reports.", "exampleJa": "2つの報告書の間に相違がある。", "meaning": "相違", "pos": "noun", "word": "discrepancy", "level": 860}, {"example": "A celebrity endorsement helped the brand reach new customers.", "exampleJa": "有名人による推薦が、そのブランドの新規顧客獲得に役立った。", "meaning": "推薦", "pos": "noun", "word": "endorsement", "level": 860}, {"example": "We hired a consultant with expertise in supply chain management.", "exampleJa": "私たちはサプライチェーン管理の専門知識を持つコンサルタントを雇った。", "meaning": "専門知識", "pos": "noun", "word": "expertise", "level": 860}, {"example": "The lease on the warehouse expires at the end of June.", "exampleJa": "倉庫の賃貸借契約は6月末に満了する。", "meaning": "賃貸借契約", "pos": "noun", "word": "lease", "level": 860}, {"example": "The firm settled the litigation to avoid a lengthy trial.", "exampleJa": "その企業は長期の裁判を避けるため、訴訟を和解で解決した。", "meaning": "訴訟", "pos": "noun", "word": "litigation", "level": 860}, {"example": "She manages logistics for shipments between the port and the warehouse.", "exampleJa": "彼女は港と倉庫の間の輸送に関する物流を管理している。", "meaning": "物流", "pos": "noun", "word": "logistics", "level": 860}, {"example": "The merger created the largest bank in the region.", "exampleJa": "その合併により地域最大の銀行が誕生した。", "meaning": "合併", "pos": "noun", "word": "merger", "level": 860}, {"example": "Our main objective is to improve customer satisfaction.", "exampleJa": "私たちの主な目標は顧客満足度を高めることだ。", "meaning": "目標", "pos": "noun", "word": "objective", "level": 860}, {"example": "The economic outlook remains uncertain.", "exampleJa": "経済の見通しは依然として不透明だ。", "meaning": "見通し", "pos": "noun", "word": "outlook", "level": 860}, {"example": "All personnel must attend the safety briefing.", "exampleJa": "全職員が安全説明会に出席しなければならない。", "meaning": "職員", "pos": "noun", "word": "personnel", "level": 860}, {"example": "The procurement team negotiated lower prices for office supplies.", "exampleJa": "調達チームは事務用品の価格引き下げを交渉した。", "meaning": "調達", "pos": "noun", "word": "procurement", "level": 860}, {"example": "Higher energy costs reduced the factory's profitability last quarter.", "exampleJa": "エネルギー費用の上昇により、前四半期の工場の収益性が低下した。", "meaning": "収益性", "pos": "noun", "word": "profitability", "level": 860}, {"example": "The board approved the proposal for a new office.", "exampleJa": "取締役会は新しい事務所に関する提案を承認した。", "meaning": "提案", "pos": "noun", "word": "proposal", "level": 860}, {"example": "The sales team exceeded its quota this month.", "exampleJa": "営業チームは今月ノルマを上回った。", "meaning": "ノルマ", "pos": "noun", "word": "quota", "level": 860}, {"example": "Employees can request reimbursement for travel costs.", "exampleJa": "従業員は旅費の払い戻しを請求できる。", "meaning": "払い戻し", "pos": "noun", "word": "reimbursement", "level": 860}, {"example": "The position offers competitive remuneration and generous benefits.", "exampleJa": "その職位では競争力のある報酬と手厚い福利厚生が提供される。", "meaning": "報酬", "pos": "noun", "word": "remuneration", "level": 860}, {"example": "The restructuring will combine the two regional offices into one.", "exampleJa": "事業再編により、2つの地域拠点が1つに統合される。", "meaning": "事業再編", "pos": "noun", "word": "restructuring", "level": 860}, {"example": "The company pays a royalty for each product sold under the license.", "exampleJa": "その会社は、ライセンスに基づいて販売された製品ごとに使用料を支払う。", "meaning": "使用料", "pos": "noun", "word": "royalty", "level": 860}, {"example": "Shareholders will vote on the merger at next month's meeting.", "exampleJa": "株主は来月の会議で合併について投票する。", "meaning": "株主", "pos": "noun", "word": "shareholder", "level": 860}, {"example": "The company consulted stakeholders before changing its pricing policy.", "exampleJa": "その会社は価格政策を変更する前に利害関係者に相談した。", "meaning": "利害関係者", "pos": "noun", "word": "stakeholder", "level": 860}, {"example": "The subsidiary operates three factories overseas.", "exampleJa": "その子会社は海外で3つの工場を運営している。", "meaning": "子会社", "pos": "noun", "word": "subsidiary", "level": 860}, {"example": "The conference hall can accommodate up to three hundred guests.", "exampleJa": "その会議ホールは最大300人の客を収容できる。", "meaning": "収容する", "pos": "verb", "word": "accommodate", "level": 860}, {"example": "All drivers must adhere to the company's safety guidelines.", "exampleJa": "すべての運転手は会社の安全指針に従わなければならない。", "meaning": "従う", "pos": "verb", "word": "adhere", "level": 860}, {"example": "Flexible hours can alleviate stress during the busiest season.", "exampleJa": "柔軟な勤務時間は、最も忙しい時期のストレスを緩和できる。", "meaning": "緩和する", "pos": "verb", "word": "alleviate", "level": 860}, {"example": "Call the venue to ascertain how many seats the hall has.", "exampleJa": "会場に電話して、ホールに座席がいくつあるか確かめてください。", "meaning": "確かめる", "pos": "verb", "word": "ascertain", "level": 860}, {"example": "Please designate a contact person for the event.", "exampleJa": "イベントの連絡担当者を指定してください。", "meaning": "指定する", "pos": "verb", "word": "designate", "level": 860}, {"example": "The retailer diversified its product range to attract younger shoppers.", "exampleJa": "その小売業者は若い買い物客を引きつけるため、商品の品ぞろえを多様化した。", "meaning": "多様化する", "pos": "verb", "word": "diversify", "level": 860}, {"example": "Could you elaborate on your proposal?", "exampleJa": "あなたの提案について詳しく述べていただけますか。", "meaning": "詳しく述べる", "pos": "verb", "word": "elaborate", "level": 860}, {"example": "Training can enhance employee productivity.", "exampleJa": "研修は従業員の生産性を高めることができる。", "meaning": "高める", "pos": "verb", "word": "enhance", "level": 860}, {"example": "Please expedite the shipment so it arrives before the trade show.", "exampleJa": "展示会前に届くよう、発送を迅速に進めてください。", "meaning": "迅速に進める", "pos": "verb", "word": "expedite", "level": 860}, {"example": "The software facilitates communication between branches.", "exampleJa": "そのソフトは支店間の連絡を促進する。", "meaning": "促進する", "pos": "verb", "word": "facilitate", "level": 860}, {"example": "Analysts forecast slower growth next year.", "exampleJa": "アナリストは来年の成長鈍化を予測している。", "meaning": "予測する", "pos": "verb", "word": "forecast", "level": 860}, {"example": "The company will initiate a review of its procedures.", "exampleJa": "その会社は手続きの見直しを開始する。", "meaning": "開始する", "pos": "verb", "word": "initiate", "level": 860}, {"example": "Technicians inspect the machines every morning.", "exampleJa": "技術者は毎朝機械を検査する。", "meaning": "検査する", "pos": "verb", "word": "inspect", "level": 860}, {"example": "We will launch the new model next month.", "exampleJa": "私たちは来月新型モデルを発売する。", "meaning": "発売する", "pos": "verb", "word": "launch", "level": 860}, {"example": "Small businesses can leverage social media to reach new customers.", "exampleJa": "中小企業は新規顧客に働きかけるためにソーシャルメディアを活用できる。", "meaning": "活用する", "pos": "verb", "word": "leverage", "level": 860}, {"example": "Our designer will liaise with the printer to check the final layout.", "exampleJa": "当社のデザイナーは印刷業者と連携し、最終レイアウトを確認する。", "meaning": "連携する", "pos": "verb", "word": "liaise", "level": 860}, {"example": "Staff monitor sales data in real time.", "exampleJa": "職員は売上データをリアルタイムで監視している。", "meaning": "監視する", "pos": "verb", "word": "monitor", "level": 860}, {"example": "Please notify us of any changes to your address.", "exampleJa": "住所に変更があれば私たちに知らせてください。", "meaning": "知らせる", "pos": "verb", "word": "notify", "level": 860}, {"example": "The hotel outsources its laundry service to a local company.", "exampleJa": "そのホテルはランドリー業務を地元の会社に外注している。", "meaning": "外注する", "pos": "verb", "word": "outsource", "level": 860}, {"example": "The airline plans to overhaul its booking system this year.", "exampleJa": "その航空会社は今年、予約システムを全面的に見直す計画である。", "meaning": "全面的に見直す", "pos": "verb", "word": "overhaul", "level": 860}, {"example": "He oversees operations at the Osaka plant.", "exampleJa": "彼は大阪工場の運営を監督している。", "meaning": "監督する", "pos": "verb", "word": "oversee", "level": 860}, {"example": "The board is expected to ratify the agreement on Friday.", "exampleJa": "取締役会は金曜日にその合意を正式に承認する見込みである。", "meaning": "正式に承認する", "pos": "verb", "word": "ratify", "level": 860}, {"example": "The hotel plans to recruit ten new employees.", "exampleJa": "そのホテルは新規従業員を10人採用する計画だ。", "meaning": "採用する", "pos": "verb", "word": "recruit", "level": 860}, {"example": "They will renovate the lobby this summer.", "exampleJa": "彼らは今夏ロビーを改装する。", "meaning": "改装する", "pos": "verb", "word": "renovate", "level": 860}, {"example": "Please retain a copy of the receipt.", "exampleJa": "領収書のコピーを保持してください。", "meaning": "保持する", "pos": "verb", "word": "retain", "level": 860}, {"example": "Auditors will scrutinize every expense claim over five hundred dollars.", "exampleJa": "監査人は500ドルを超える経費請求をすべて精査する。", "meaning": "精査する", "pos": "verb", "word": "scrutinize", "level": 860}, {"example": "The marketing director will spearhead the campaign to enter overseas markets.", "exampleJa": "マーケティング部長が海外市場への参入キャンペーンを先頭に立って進める。", "meaning": "先頭に立って進める", "pos": "verb", "word": "spearhead", "level": 860}, {"example": "The new software will streamline the approval process.", "exampleJa": "新しいソフトウェアにより、承認プロセスが効率化される。", "meaning": "効率化する", "pos": "verb", "word": "streamline", "level": 860}, {"example": "Please substantiate your claim with receipts and photographs.", "exampleJa": "領収書と写真で、請求内容を裏付けてください。", "meaning": "裏付ける", "pos": "verb", "word": "substantiate", "level": 860}, {"example": "Either party may terminate the agreement with notice.", "exampleJa": "どちらの当事者も通知により契約を終了させることができる。", "meaning": "終了させる", "pos": "verb", "word": "terminate", "level": 860}, {"example": "The report is accessible to all employees online.", "exampleJa": "その報告書はオンラインで全従業員が利用しやすい。", "meaning": "利用しやすい", "pos": "adjective", "word": "accessible", "level": 860}, {"example": "The parking lot is adjacent to the main building.", "exampleJa": "駐車場は本館に隣接している。", "meaning": "隣接した", "pos": "adjective", "word": "adjacent", "level": 860}, {"example": "Regular feedback is beneficial for new employees.", "exampleJa": "定期的なフィードバックは新入社員にとって有益だ。", "meaning": "有益な", "pos": "adjective", "word": "beneficial", "level": 860}, {"example": "The job offer is conditional on a satisfactory background check.", "exampleJa": "その採用の申し出は、身元調査で問題がないことを条件としている。", "meaning": "条件付きの", "pos": "adjective", "word": "conditional", "level": 860}, {"example": "Our prices have remained consistent this year.", "exampleJa": "当社の価格は今年一貫している。", "meaning": "一貫した", "pos": "adjective", "word": "consistent", "level": 860}, {"example": "Managers have a discretionary budget for small team expenses.", "exampleJa": "管理者には、チームの少額経費に使える裁量による予算がある。", "meaning": "裁量による", "pos": "adjective", "word": "discretionary", "level": 860}, {"example": "Nonprofit organizations are exempt from the registration fee.", "exampleJa": "非営利団体は登録料が免除される。", "meaning": "免除された", "pos": "adjective", "word": "exempt", "level": 860}, {"example": "The report provides an exhaustive list of all safety requirements.", "exampleJa": "その報告書には、安全要件すべての網羅的な一覧が示されている。", "meaning": "網羅的な", "pos": "adjective", "word": "exhaustive", "level": 860}, {"example": "Details of the forthcoming workshop will be sent by email.", "exampleJa": "今度のワークショップの詳細はメールで送られる。", "meaning": "今度の", "pos": "adjective", "word": "forthcoming", "level": 860}, {"example": "The firm is known for its innovative products.", "exampleJa": "その会社は革新的な製品で知られている。", "meaning": "革新的な", "pos": "adjective", "word": "innovative", "level": 860}, {"example": "The company signed a lucrative contract with a national retailer.", "exampleJa": "その会社は全国展開の小売業者と収益性の高い契約を結んだ。", "meaning": "収益性の高い", "pos": "adjective", "word": "lucrative", "level": 860}, {"example": "Her meticulous records made the year-end review much easier.", "exampleJa": "彼女の綿密な記録により、年末のレビューがずっと容易になった。", "meaning": "綿密な", "pos": "adjective", "word": "meticulous", "level": 860}, {"example": "The hotel made notable improvements to its guest services.", "exampleJa": "そのホテルでは、宿泊客向けサービスに注目すべき改善が見られた。", "meaning": "注目すべき", "pos": "adjective", "word": "notable", "level": 860}, {"example": "Attendance at the safety briefing is obligatory for new staff.", "exampleJa": "新入社員にとって、安全説明会への出席は義務である。", "meaning": "義務的な", "pos": "adjective", "word": "obligatory", "level": 860}, {"example": "Please pay the outstanding balance by Monday.", "exampleJa": "未払いの残高を月曜日までに支払ってください。", "meaning": "未払いの", "pos": "adjective", "word": "outstanding", "level": 860}, {"example": "A prominent economist will speak at the conference.", "exampleJa": "著名な経済学者が会議で講演する。", "meaning": "著名な", "pos": "adjective", "word": "prominent", "level": 860}, {"example": "The firm protects its proprietary software with strict access controls.", "exampleJa": "その企業は厳格なアクセス管理により、独自開発のソフトウェアを保護している。", "meaning": "独自開発の", "pos": "adjective", "word": "proprietary", "level": 860}, {"example": "We have made a provisional booking for the conference room.", "exampleJa": "会議室の暫定的な予約を行った。", "meaning": "暫定的な", "pos": "adjective", "word": "provisional", "level": 860}, {"example": "The two airlines signed a reciprocal agreement on ticket sales.", "exampleJa": "2つの航空会社は航空券販売に関する相互の協定に署名した。", "meaning": "相互の", "pos": "adjective", "word": "reciprocal", "level": 860}, {"example": "We need a reliable supplier for these parts.", "exampleJa": "これらの部品には信頼できる供給業者が必要だ。", "meaning": "信頼できる", "pos": "adjective", "word": "reliable", "level": 860}, {"example": "Simultaneous interpretation is available at the seminar.", "exampleJa": "セミナーでは同時通訳が利用できる。", "meaning": "同時の", "pos": "adjective", "word": "simultaneous", "level": 860}, {"example": "The opening attracted a sizable crowd despite the rain.", "exampleJa": "雨にもかかわらず、開店にはかなりの人出があった。", "meaning": "かなり大きな", "pos": "adjective", "word": "sizable", "level": 860}, {"example": "The factory follows stringent quality checks before shipping products.", "exampleJa": "その工場では製品を出荷する前に厳格な品質検査を行っている。", "meaning": "厳格な", "pos": "adjective", "word": "stringent", "level": 860}, {"example": "This versatile tool can be used for many tasks.", "exampleJa": "この多用途の道具は多くの作業に使える。", "meaning": "多用途の", "pos": "adjective", "word": "versatile", "level": 860}, {"example": "Solar power is a viable option for the new office building.", "exampleJa": "太陽光発電は新しいオフィスビルにとって実行可能な選択肢である。", "meaning": "実行可能な", "pos": "adjective", "word": "viable", "level": 860}, {"example": "Sales fell; consequently, the budget was reduced.", "exampleJa": "売上が落ち、その結果予算が削減された。", "meaning": "その結果", "pos": "adverb", "word": "consequently", "level": 860}, {"example": "The new software processes orders efficiently.", "exampleJa": "新しいソフトは注文を効率的に処理する。", "meaning": "効率的に", "pos": "adverb", "word": "efficiently", "level": 860}, {"example": "The company eventually opened an office in Seoul.", "exampleJa": "その会社は最終的にソウルに事務所を開いた。", "meaning": "最終的に", "pos": "adverb", "word": "eventually", "level": 860}, {"example": "Henceforth, all expense claims must be submitted through the online portal.", "exampleJa": "今後は、すべての経費請求をオンラインで提出しなければならない。", "meaning": "今後は", "pos": "adverb", "word": "henceforth", "level": 860}, {"example": "She inadvertently sent the draft to the wrong client.", "exampleJa": "彼女は不注意で下書きを誤った顧客に送ってしまった。", "meaning": "不注意で", "pos": "adverb", "word": "inadvertently", "level": 860}, {"example": "She invariably checks the figures twice before sending a report.", "exampleJa": "彼女は報告書を送る前に、常に数字を2回確認する。", "meaning": "常に", "pos": "adverb", "word": "invariably", "level": 860}, {"example": "Sales rose markedly after the product was redesigned.", "exampleJa": "製品が再設計された後、売上が著しく増加した。", "meaning": "著しく", "pos": "adverb", "word": "markedly", "level": 860}, {"example": "The course is primarily for new managers.", "exampleJa": "そのコースは主に新しい管理職向けだ。", "meaning": "主に", "pos": "adverb", "word": "primarily", "level": 860}, {"example": "The office is relatively close to the station.", "exampleJa": "事務所は駅から比較的近い。", "meaning": "比較的", "pos": "adverb", "word": "relatively", "level": 860}, {"example": "Sales rose in April and May by 5 and 8 percent, respectively.", "exampleJa": "売上は4月と5月にそれぞれ5パーセントと8パーセント増加した。", "meaning": "それぞれ", "pos": "adverb", "word": "respectively", "level": 860}, {"example": "Costs decreased significantly after automation.", "exampleJa": "自動化の後、費用は大幅に減少した。", "meaning": "大幅に", "pos": "adverb", "word": "significantly", "level": 860}, {"example": "The report specifically mentions delivery delays.", "exampleJa": "報告書は配送の遅れに具体的に言及している。", "meaning": "具体的に", "pos": "adverb", "word": "specifically", "level": 860}, {"example": "The store will be temporarily closed for repairs.", "exampleJa": "その店は修理のため一時的に閉店する。", "meaning": "一時的に", "pos": "adverb", "word": "temporarily", "level": 860}, {"example": "Please review the contract thoroughly before signing.", "exampleJa": "署名する前に契約書を徹底的に確認してください。", "meaning": "徹底的に", "pos": "adverb", "word": "thoroughly", "level": 860}, {"example": "The committee unanimously approved the budget proposal.", "exampleJa": "委員会は全会一致で予算案を承認した。", "meaning": "全会一致で", "pos": "adverb", "word": "unanimously", "level": 860}];
const WEAK_KEY = "toeic_vocab_weak_v1";
const STATS_KEY = "toeic_vocab_stats_v1";
const RECORDS_KEY = "toeic_vocab_records_v1";
const RECORDS_CAP = 50;
const MODE_LABELS = { all: "全レベル混合", "600": "600点レベル", "730": "730点レベル", "860": "860点レベル", weak: "苦手復習", retry: "間違えた単語の再挑戦" };
const MODE_ORDER = ["all", "600", "730", "860", "weak", "retry"];
const TIME_LIMIT_MS = 10000;
const POS_LABEL = { noun: "名詞", verb: "動詞", adjective: "形容詞", adverb: "副詞" };

let selectedLevel = "all";
let selectedCount = 10;
let session = null;
let timerId = null;
let questionStartedAt = 0;
let timeLeftMs = TIME_LIMIT_MS;

function $(id) { return document.getElementById(id); }
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function storageGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) { return fallback; }
}
function storageSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}
function loadWeak() { return storageGet(WEAK_KEY, {}); }
function saveWeak(w) { storageSet(WEAK_KEY, w); }
function loadStats() {
  return storageGet(STATS_KEY, { answered: 0, correct: 0, streak: 0, lastDate: "" });
}
function todayStr(d) {
  const x = d || new Date();
  return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
}
function touchStreak() {
  const s = loadStats();
  const today = todayStr();
  if (s.lastDate === today) return s;
  const yesterday = todayStr(new Date(Date.now() - 86400000));
  s.streak = (s.lastDate === yesterday) ? (s.streak || 0) + 1 : 1;
  s.lastDate = today;
  storageSet(STATS_KEY, s);
  return s;
}
function recordAnswer(word, isCorrect) {
  const s = loadStats();
  s.answered = (s.answered || 0) + 1;
  if (isCorrect) s.correct = (s.correct || 0) + 1;
  storageSet(STATS_KEY, s);
  const weak = loadWeak();
  const key = word.word.toLowerCase();
  if (!isCorrect) {
    const cur = weak[key] || Object.assign({}, word, { wrong: 0, correctStreak: 0 });
    cur.wrong = (cur.wrong || 0) + 1;
    cur.correctStreak = 0;
    cur.lastWrong = new Date().toISOString();
    weak[key] = cur;
    saveWeak(weak);
  } else if (weak[key]) {
    weak[key].correctStreak = (weak[key].correctStreak || 0) + 1;
    if (weak[key].correctStreak >= 2) delete weak[key];
    saveWeak(weak);
  }
}

function loadRecords() {
  const r = storageGet(RECORDS_KEY, {});
  return (r && typeof r === "object" && !Array.isArray(r)) ? r : {};
}
function recordGroupKey(mode, count) { return mode + "|" + count; }
function getGroupRecords(mode, count) {
  const list = loadRecords()[recordGroupKey(mode, count)];
  return Array.isArray(list) ? list : [];
}
function sortedByScore(list) {
  return list.slice().sort((a, b) =>
    (b.score - a.score) || ((b.accuracy || 0) - (a.accuracy || 0)) ||
    String(a.date).localeCompare(String(b.date)));
}
function formatDate(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return (d.getMonth() + 1) + "/" + d.getDate() + " " +
    String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function recordRowHtml(rec, rank) {
  const medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : rank + "位";
  return '<div class="record-row"><span class="medal">' + medal + '</span>' +
    '<span class="rec-score">' + rec.score + '点</span>' +
    '<span>正答率' + rec.accuracy + '%（' + rec.correct + '/' + rec.count + '問）</span>' +
    '<span class="rec-meta">' + escapeHtml(rec.rank || "") + 'ランク<br>' + formatDate(rec.date) + '</span></div>';
}
function saveSessionRecord(rank) {
  const total = session.questions.length;
  const rec = {
    id: Date.now() + "-" + Math.random().toString(36).slice(2, 8),
    mode: session.modeKey,
    modeLabel: session.modeLabel,
    count: total,
    score: session.score,
    correct: session.correctCount,
    accuracy: total ? Math.round(100 * session.correctCount / total) : 0,
    maxCombo: session.maxCombo,
    rank: rank,
    date: new Date().toISOString()
  };
  const all = loadRecords();
  const key = recordGroupKey(rec.mode, rec.count);
  const prev = Array.isArray(all[key]) ? all[key] : [];
  const prevBest = prev.length ? Math.max.apply(null, prev.map(r => r.score)) : null;
  const next = prev.concat([rec]).slice(-RECORDS_CAP);
  all[key] = next;
  storageSet(RECORDS_KEY, all);
  const position = sortedByScore(next).findIndex(r => r.id === rec.id) + 1;
  return { rec: rec, position: position, prevBest: prevBest, isFirst: prev.length === 0 };
}
function renderHomeRecords() {
  const mode = selectedLevel;
  const label = MODE_LABELS[mode] || mode;
  $("home-record-title").textContent = label + "・" + selectedCount + "問の記録（同じモード・同じ問題数で比較）";
  const list = getGroupRecords(mode, selectedCount);
  const body = $("home-record-body");
  if (!list.length) {
    body.innerHTML = '<p class="note">まだ記録がありません。1回プレイすると前回の記録とTOP3がここに表示されます。</p>';
    return;
  }
  const prev = list[list.length - 1];
  let html = '<h3>前回の記録</h3><div class="record-prev">スコア <b>' + prev.score + '点</b> ・ 正答率' +
    prev.accuracy + '%（' + prev.correct + '/' + prev.count + '問）・ ' + escapeHtml(prev.rank || "") +
    'ランク ・ 最大' + prev.maxCombo + 'コンボ<br><span class="note">' + formatDate(prev.date) + '</span></div>';
  html += '<h3>TOP3</h3>' + sortedByScore(list).slice(0, 3).map((r, i) => recordRowHtml(r, i + 1)).join("");
  body.innerHTML = html;
}
function renderRecords() {
  const all = loadRecords();
  const groups = [];
  MODE_ORDER.forEach(mode => {
    const counts = Object.keys(all)
      .filter(k => k.indexOf(mode + "|") === 0)
      .map(k => parseInt(k.split("|")[1], 10))
      .filter(n => !isNaN(n))
      .sort((a, b) => a - b);
    counts.forEach(count => {
      const list = all[recordGroupKey(mode, count)];
      if (Array.isArray(list) && list.length) groups.push({ mode: mode, count: count, list: list });
    });
  });
  const box = $("records-list");
  if (!groups.length) {
    box.innerHTML = '<p class="note">まだ記録がありません。プレイを終えると、モード・問題数ごとにTOP3と履歴がここに表示されます。</p>';
    return;
  }
  box.innerHTML = groups.map(g => {
    const label = (g.list[0] && g.list[0].modeLabel) || MODE_LABELS[g.mode] || g.mode;
    const top3 = sortedByScore(g.list).slice(0, 3).map((r, i) => recordRowHtml(r, i + 1)).join("");
    const recent = g.list.slice(-10).reverse().map(r =>
      '<div class="record-row"><span class="rec-score">' + r.score + '点</span>' +
      '<span>正答率' + r.accuracy + '%（' + r.correct + '/' + r.count + '問）</span>' +
      '<span class="rec-meta">' + escapeHtml(r.rank || "") + 'ランク・最大' + r.maxCombo + 'コンボ<br>' + formatDate(r.date) + '</span></div>'
    ).join("");
    return '<h3>' + escapeHtml(label) + '・' + g.count + '問</h3><p class="note">TOP3</p>' + top3 +
      '<p class="note">直近の履歴</p>' + recent;
  }).join("");
}
function openRecords() {
  stopTimer();
  renderRecords();
  showScreen("records");
}
function confusing(a, b) {
  const x = String(a).replace(/[（）()・\s]/g, "");
  const y = String(b).replace(/[（）()・\s]/g, "");
  if (x === y) return true;
  if (x.includes(y) || y.includes(x)) return true;
  if (x.slice(0, 2) === y.slice(0, 2)) return true;
  return false;
}
function buildChoices(word) {
  const pools = [
    WORDS.filter(w => w.level === word.level && w.pos === word.pos && w.word !== word.word),
    WORDS.filter(w => w.level === word.level && w.word !== word.word),
    WORDS.filter(w => w.word !== word.word)
  ];
  const picked = [];
  for (const pool of pools) {
    for (const cand of shuffle(pool)) {
      if (picked.length >= 3) break;
      if (picked.some(p => p.meaning === cand.meaning)) continue;
      if (confusing(cand.meaning, word.meaning)) continue;
      if (picked.some(p => confusing(p.meaning, cand.meaning))) continue;
      picked.push(cand);
    }
    if (picked.length >= 3) break;
  }
  return shuffle([word].concat(picked)).map(w => ({ meaning: w.meaning, isCorrect: w.word === word.word }));
}
function makeQuestions(words) {
  return words.map(w => ({ word: w, choices: buildChoices(w) }));
}
function showScreen(name) {
  ["home", "quiz", "result", "records"].forEach(n => {
    $("screen-" + n).classList.toggle("hidden", n !== name);
  });
}
function refreshHome() {
  const weak = loadWeak();
  const weakCount = Object.keys(weak).length;
  $("weak-count").textContent = String(weakCount);
  $("weak-start-btn").disabled = weakCount === 0;
  $("weak-delete-btn").disabled = weakCount === 0;
  const s = loadStats();
  $("stat-answered").textContent = String(s.answered || 0);
  $("stat-accuracy").textContent = s.answered ? Math.round(100 * (s.correct || 0) / s.answered) + "%" : "-";
  $("stat-streak").textContent = String(s.streak || 0);
  $("word-total").textContent = String(WORDS.length);
  renderHomeRecords();
}
function goHome() {
  stopTimer();
  session = null;
  refreshHome();
  showScreen("home");
}
function startSession(words, modeLabel, modeKey) {
  if (!words.length) return;
  touchStreak();
  session = {
    questions: makeQuestions(words),
    index: 0,
    score: 0,
    combo: 0,
    maxCombo: 0,
    correctCount: 0,
    wrongWords: [],
    modeLabel: modeLabel || "",
    modeKey: modeKey || "all",
    recordSaved: false
  };
  showScreen("quiz");
  renderQuestion();
}
function startNormal() {
  const pool = selectedLevel === "all" ? WORDS : WORDS.filter(w => String(w.level) === String(selectedLevel));
  const picked = shuffle(pool).slice(0, Math.min(selectedCount, pool.length));
  startSession(picked, selectedLevel === "all" ? "全レベル混合" : selectedLevel + "点レベル", selectedLevel);
}
function startWeak() {
  const weak = Object.values(loadWeak());
  const picked = shuffle(weak).slice(0, Math.min(selectedCount, weak.length));
  startSession(picked, "苦手復習", "weak");
}
function stopTimer() {
  if (timerId !== null) { clearInterval(timerId); timerId = null; }
}
function startTimer() {
  stopTimer();
  questionStartedAt = Date.now();
  timeLeftMs = TIME_LIMIT_MS;
  updateTimerBar();
  timerId = setInterval(() => {
    timeLeftMs = TIME_LIMIT_MS - (Date.now() - questionStartedAt);
    if (timeLeftMs <= 0) {
      timeLeftMs = 0;
      stopTimer();
      $("timer-note").textContent = "時間切れ（速さボーナスなし）。答えを選んでください。";
    }
    updateTimerBar();
  }, 100);
}
function updateTimerBar() {
  $("timer-bar").style.width = Math.max(0, Math.min(100, 100 * timeLeftMs / TIME_LIMIT_MS)) + "%";
}
function renderQuestion() {
  const q = session.questions[session.index];
  $("q-progress").textContent = (session.index + 1) + " / " + session.questions.length;
  $("q-score").textContent = String(session.score);
  $("q-combo").textContent = session.combo > 1 ? session.combo + "コンボ" : "";
  $("q-word").textContent = q.word.word;
  $("q-pos").textContent = (POS_LABEL[q.word.pos] || q.word.pos) + " ・ " + q.word.level + "点レベル";
  $("timer-note").textContent = "";
  $("feedback").classList.add("hidden");
  const box = $("choices");
  box.innerHTML = "";
  q.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = choice.meaning;
    btn.addEventListener("click", () => answer(choice, btn));
    box.appendChild(btn);
  });
  startTimer();
}
function answer(choice, btn) {
  if (!session || session.answeredCurrent) return;
  session.answeredCurrent = true;
  stopTimer();
  const q = session.questions[session.index];
  const isCorrect = !!choice.isCorrect;
  const buttons = $("choices").children;
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (q.choices[i].isCorrect) buttons[i].classList.add("correct");
  }
  if (!isCorrect) btn.classList.add("wrong");
  if (isCorrect) {
    session.combo += 1;
    session.maxCombo = Math.max(session.maxCombo, session.combo);
    const bonus = Math.round(50 * Math.max(0, timeLeftMs) / TIME_LIMIT_MS);
    session.score += 100 + bonus + (session.combo - 1) * 10;
    session.correctCount += 1;
  } else {
    session.combo = 0;
    session.wrongWords.push(q.word);
  }
  recordAnswer(q.word, isCorrect);
  $("q-score").textContent = String(session.score);
  $("q-combo").textContent = session.combo > 1 ? session.combo + "コンボ" : "";
  const fb = $("feedback");
  fb.className = "feedback " + (isCorrect ? "ok" : "ng");
  $("feedback-verdict").textContent = isCorrect ? "⭕ 正解！" : "❌ 不正解";
  $("feedback-meaning").textContent = q.word.word + " = " + q.word.meaning;
  $("feedback-example").textContent = q.word.example || "";
  $("feedback-example-ja").textContent = q.word.exampleJa || "";
  $("next-btn").textContent = isCorrect ? "次の問題へ" : "確認した（次の問題へ）";
  fb.classList.remove("hidden");
}
function nextQuestion() {
  if (!session) return;
  session.answeredCurrent = false;
  session.index += 1;
  if (session.index >= session.questions.length) {
    renderResult();
  } else {
    renderQuestion();
  }
}
function renderResult() {
  stopTimer();
  const total = session.questions.length;
  const acc = total ? session.correctCount / total : 0;
  const rank = acc >= 0.9 ? "S" : acc >= 0.75 ? "A" : acc >= 0.6 ? "B" : "C";
  $("result-rank").textContent = rank;
  $("result-accuracy").textContent = "正答率 " + Math.round(acc * 100) + "%（" + session.correctCount + "/" + total + "問）";
  $("result-score").textContent = "スコア " + session.score + " ・ 最大" + session.maxCombo + "コンボ";
  if (!session.recordSaved) {
    session.recordSaved = true;
    const saved = saveSessionRecord(rank);
    let msg;
    if (saved.isFirst) msg = "🏆 初記録！ TOP3入り " + saved.position + "位";
    else if (saved.prevBest !== null && session.score > saved.prevBest) msg = "🏆 自己ベスト更新！ TOP3入り " + saved.position + "位";
    else if (saved.position <= 3) msg = "🎉 TOP3入り " + saved.position + "位";
    else msg = "自己ベストまであと" + (saved.prevBest - session.score) + "点";
    $("result-record").textContent = msg + "（" + session.modeLabel + "・" + total + "問）";
  }
  $("retry-wrong-btn").disabled = session.wrongWords.length === 0;
  $("retry-wrong-btn").textContent = session.wrongWords.length
    ? "間違えた" + session.wrongWords.length + "語だけ再挑戦"
    : "間違えた単語はありません";
  showScreen("result");
}
function retryWrong() {
  if (!session || !session.wrongWords.length) return;
  startSession(shuffle(session.wrongWords), "間違えた単語の再挑戦", "retry");
}
function deleteWeak() {
  if (!confirm("苦手単語の記録をすべて削除しますか？")) return;
  saveWeak({});
  refreshHome();
}
function bindChips(containerId, attr, onPick) {
  const box = $(containerId);
  for (let i = 0; i < box.children.length; i++) {
    const btn = box.children[i];
    btn.addEventListener("click", () => {
      for (let j = 0; j < box.children.length; j++) box.children[j].classList.remove("selected");
      btn.classList.add("selected");
      onPick(btn.dataset[attr]);
    });
  }
}
function init() {
  bindChips("level-chips", "level", v => { selectedLevel = v; renderHomeRecords(); });
  bindChips("count-chips", "count", v => { selectedCount = parseInt(v, 10); renderHomeRecords(); });
  $("start-btn").addEventListener("click", startNormal);
  $("weak-start-btn").addEventListener("click", startWeak);
  $("weak-delete-btn").addEventListener("click", deleteWeak);
  $("home-btn").addEventListener("click", goHome);
  $("next-btn").addEventListener("click", nextQuestion);
  $("retry-wrong-btn").addEventListener("click", retryWrong);
  $("result-home-btn").addEventListener("click", goHome);
  $("records-btn").addEventListener("click", openRecords);
  $("records-home-btn").addEventListener("click", goHome);
  refreshHome();
  showScreen("home");
}
if (typeof document !== "undefined" && document.getElementById) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
}
