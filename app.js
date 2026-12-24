"use strict";
const APP_VERSION = "v2026-12-25b";
const WORDS = [{"example": "I have an appointment with a client at ten.", "exampleJa": "私は10時に顧客と会う約束があります。", "meaning": "予約・約束", "pos": "noun", "word": "appointment", "level": 600}, {"example": "We need to stay within the budget this month.", "exampleJa": "今月は予算内に収める必要があります。", "meaning": "予算", "pos": "noun", "word": "budget", "level": 600}, {"example": "Our client asked for a new estimate.", "exampleJa": "取引先が新しい見積もりを求めました。", "meaning": "顧客・取引先", "pos": "noun", "word": "client", "level": 600}, {"example": "The conference will be held in Tokyo.", "exampleJa": "その会議は東京で開かれます。", "meaning": "会議", "pos": "noun", "word": "conference", "level": 600}, {"example": "The deadline for this report is Friday.", "exampleJa": "この報告書の締め切りは金曜日です。", "meaning": "締め切り", "pos": "noun", "word": "deadline", "level": 600}, {"example": "She works in the sales department.", "exampleJa": "彼女は営業部で働いています。", "meaning": "部門・部", "pos": "noun", "word": "department", "level": 600}, {"example": "Each employee received a new ID card.", "exampleJa": "各従業員が新しいIDカードを受け取りました。", "meaning": "従業員", "pos": "noun", "word": "employee", "level": 600}, {"example": "The office bought new computer equipment.", "exampleJa": "その事務所は新しいコンピューター機器を買いました。", "meaning": "設備・機器", "pos": "noun", "word": "equipment", "level": 600}, {"example": "Travel is our biggest expense.", "exampleJa": "旅費が私たちの最大の経費です。", "meaning": "経費・出費", "pos": "noun", "word": "expense", "level": 600}, {"example": "The new facility opened last week.", "exampleJa": "新しい施設が先週オープンしました。", "meaning": "施設", "pos": "noun", "word": "facility", "level": 600}, {"example": "Please send the invoice by email.", "exampleJa": "請求書をメールで送ってください。", "meaning": "請求書", "pos": "noun", "word": "invoice", "level": 600}, {"example": "My manager approved the plan.", "exampleJa": "私の上司がその計画を承認しました。", "meaning": "管理者・部長", "pos": "noun", "word": "manager", "level": 600}, {"example": "The meeting starts at three o'clock.", "exampleJa": "会議は3時に始まります。", "meaning": "会議・打ち合わせ", "pos": "noun", "word": "meeting", "level": 600}, {"example": "He accepted our offer yesterday.", "exampleJa": "彼は昨日、私たちの提案を受け入れました。", "meaning": "提案・申し出", "pos": "noun", "word": "offer", "level": 600}, {"example": "This is a good opportunity to learn.", "exampleJa": "これは学ぶ良い機会です。", "meaning": "機会", "pos": "noun", "word": "opportunity", "level": 600}, {"example": "Our company policy changed in April.", "exampleJa": "当社の方針は4月に変わりました。", "meaning": "方針・規則", "pos": "noun", "word": "policy", "level": 600}, {"example": "She applied for a manager position.", "exampleJa": "彼女は管理職の職位に応募しました。", "meaning": "職位・役職", "pos": "noun", "word": "position", "level": 600}, {"example": "The price of this printer is low.", "exampleJa": "このプリンターの価格は安いです。", "meaning": "価格", "pos": "noun", "word": "price", "level": 600}, {"example": "This product sells well online.", "exampleJa": "この製品はネットでよく売れます。", "meaning": "製品", "pos": "noun", "word": "product", "level": 600}, {"example": "Our project will finish in June.", "exampleJa": "私たちの事業は6月に終わります。", "meaning": "計画・事業", "pos": "noun", "word": "project", "level": 600}, {"example": "Please read the sales report.", "exampleJa": "営業報告書を読んでください。", "meaning": "報告書", "pos": "noun", "word": "report", "level": 600}, {"example": "I made a reservation for two nights.", "exampleJa": "私は2泊分の予約をしました。", "meaning": "予約", "pos": "noun", "word": "reservation", "level": 600}, {"example": "Check your schedule for tomorrow.", "exampleJa": "明日の予定を確認してください。", "meaning": "予定・日程", "pos": "noun", "word": "schedule", "level": 600}, {"example": "This hotel is known for good service.", "exampleJa": "このホテルは良いサービスで知られています。", "meaning": "サービス・接客", "pos": "noun", "word": "service", "level": 600}, {"example": "All staff must attend the training.", "exampleJa": "全職員が研修に出席しなければなりません。", "meaning": "職員・スタッフ", "pos": "noun", "word": "staff", "level": 600}, {"example": "We changed our supplier last year.", "exampleJa": "私たちは昨年、仕入先を変更しました。", "meaning": "供給業者・仕入先", "pos": "noun", "word": "supplier", "level": 600}, {"example": "Customers answered a short survey.", "exampleJa": "顧客が短いアンケートに答えました。", "meaning": "調査・アンケート", "pos": "noun", "word": "survey", "level": 600}, {"example": "New workers receive two weeks of training.", "exampleJa": "新入社員は2週間の研修を受けます。", "meaning": "研修・訓練", "pos": "noun", "word": "training", "level": 600}, {"example": "A customer asked about the warranty.", "exampleJa": "ある客が保証について尋ねました。", "meaning": "顧客・客", "pos": "noun", "word": "customer", "level": 600}, {"example": "Delivery will take three days.", "exampleJa": "配達には3日かかります。", "meaning": "配達・納品", "pos": "noun", "word": "delivery", "level": 600}, {"example": "You can apply for the job online.", "exampleJa": "その仕事にはネットで申し込めます。", "meaning": "申し込む・申請する", "pos": "verb", "word": "apply", "level": 600}, {"example": "I will arrange a taxi for you.", "exampleJa": "あなたのためにタクシーを手配します。", "meaning": "手配する・整える", "pos": "verb", "word": "arrange", "level": 600}, {"example": "Many people attended the seminar.", "exampleJa": "多くの人がセミナーに出席しました。", "meaning": "出席する", "pos": "verb", "word": "attend", "level": 600}, {"example": "We had to cancel the meeting.", "exampleJa": "私たちは会議を取り消さなければなりませんでした。", "meaning": "取り消す", "pos": "verb", "word": "cancel", "level": 600}, {"example": "Please complete this form today.", "exampleJa": "今日この用紙に記入を完了してください。", "meaning": "完了する", "pos": "verb", "word": "complete", "level": 600}, {"example": "Please confirm your reservation by phone.", "exampleJa": "電話で予約を確認してください。", "meaning": "確認する", "pos": "verb", "word": "confirm", "level": 600}, {"example": "Contact me if you have questions.", "exampleJa": "質問があれば私に連絡してください。", "meaning": "連絡する", "pos": "verb", "word": "contact", "level": 600}, {"example": "We decided to open a new store.", "exampleJa": "私たちは新しい店を開くことに決めました。", "meaning": "決める", "pos": "verb", "word": "decide", "level": 600}, {"example": "They deliver packages every morning.", "exampleJa": "彼らは毎朝荷物を配達します。", "meaning": "配達する・届ける", "pos": "verb", "word": "deliver", "level": 600}, {"example": "Our team developed a new app.", "exampleJa": "私たちのチームは新しいアプリを開発しました。", "meaning": "開発する", "pos": "verb", "word": "develop", "level": 600}, {"example": "The factory employs 200 people.", "exampleJa": "その工場は200人を雇用しています。", "meaning": "雇用する", "pos": "verb", "word": "employ", "level": 600}, {"example": "Sales increased last month.", "exampleJa": "先月、売上が増えました。", "meaning": "増える・増やす", "pos": "verb", "word": "increase", "level": 600}, {"example": "Please inform us of any changes.", "exampleJa": "変更があれば私たちに知らせてください。", "meaning": "知らせる", "pos": "verb", "word": "inform", "level": 600}, {"example": "Let me introduce our new product.", "exampleJa": "私たちの新製品をご紹介します。", "meaning": "紹介する・導入する", "pos": "verb", "word": "introduce", "level": 600}, {"example": "We invited clients to the event.", "exampleJa": "私たちは顧客を行事に招待しました。", "meaning": "招待する", "pos": "verb", "word": "invite", "level": 600}, {"example": "She manages a small hotel.", "exampleJa": "彼女は小さなホテルを経営しています。", "meaning": "管理する・経営する", "pos": "verb", "word": "manage", "level": 600}, {"example": "Please prepare the documents for tomorrow.", "exampleJa": "明日のために書類を準備してください。", "meaning": "準備する", "pos": "verb", "word": "prepare", "level": 600}, {"example": "The hotel provides free breakfast.", "exampleJa": "そのホテルは無料の朝食を提供します。", "meaning": "提供する", "pos": "verb", "word": "provide", "level": 600}, {"example": "You can purchase tickets at the desk.", "exampleJa": "受付でチケットを購入できます。", "meaning": "購入する", "pos": "verb", "word": "purchase", "level": 600}, {"example": "I received your email this morning.", "exampleJa": "今朝、あなたのメールを受け取りました。", "meaning": "受け取る", "pos": "verb", "word": "receive", "level": 600}, {"example": "We need to reduce office costs.", "exampleJa": "事務所の費用を減らす必要があります。", "meaning": "減らす", "pos": "verb", "word": "reduce", "level": 600}, {"example": "This job requires computer skills.", "exampleJa": "この仕事にはコンピューターの技能が必要です。", "meaning": "必要とする・要求する", "pos": "verb", "word": "require", "level": 600}, {"example": "Please review the contract carefully.", "exampleJa": "契約書を注意深く確認してください。", "meaning": "見直す・確認する", "pos": "verb", "word": "review", "level": 600}, {"example": "Submit your report by Monday.", "exampleJa": "月曜日までに報告書を提出してください。", "meaning": "提出する", "pos": "verb", "word": "submit", "level": 600}, {"example": "I suggest meeting earlier tomorrow.", "exampleJa": "明日はもっと早く会うことを提案します。", "meaning": "提案する・勧める", "pos": "verb", "word": "suggest", "level": 600}, {"example": "Our team supports new employees.", "exampleJa": "私たちのチームは新入社員を支援します。", "meaning": "支援する", "pos": "verb", "word": "support", "level": 600}, {"example": "Please update your address online.", "exampleJa": "ネットで住所を更新してください。", "meaning": "更新する・最新にする", "pos": "verb", "word": "update", "level": 600}, {"example": "Clients will visit our factory tomorrow.", "exampleJa": "顧客が明日、私たちの工場を訪問します。", "meaning": "訪れる・訪問する", "pos": "verb", "word": "visit", "level": 600}, {"example": "The company announced a new plan.", "exampleJa": "その会社は新しい計画を発表しました。", "meaning": "発表する・知らせる", "pos": "verb", "word": "announce", "level": 600}, {"example": "We plan to hire five workers.", "exampleJa": "私たちは5人の作業員を雇う予定です。", "meaning": "雇う", "pos": "verb", "word": "hire", "level": 600}, {"example": "This room is available tonight.", "exampleJa": "この部屋は今夜利用できます。", "meaning": "利用できる・入手できる", "pos": "adjective", "word": "available", "level": 600}, {"example": "The station is convenient for shoppers.", "exampleJa": "その駅は買い物客にとって便利です。", "meaning": "便利な", "pos": "adjective", "word": "convenient", "level": 600}, {"example": "What is your current address?", "exampleJa": "あなたの現在の住所は何ですか。", "meaning": "現在の", "pos": "adjective", "word": "current", "level": 600}, {"example": "This system is fast and efficient.", "exampleJa": "このシステムは速くて効率的です。", "meaning": "効率的な", "pos": "adjective", "word": "efficient", "level": 600}, {"example": "That machine is too expensive.", "exampleJa": "その機械は高すぎます。", "meaning": "高価な", "pos": "adjective", "word": "expensive", "level": 600}, {"example": "Parking is free for guests.", "exampleJa": "宿泊客の駐車は無料です。", "meaning": "無料の", "pos": "adjective", "word": "free", "level": 600}, {"example": "Safety is important at work.", "exampleJa": "職場では安全が重要です。", "meaning": "重要な", "pos": "adjective", "word": "important", "level": 600}, {"example": "We buy food from local farmers.", "exampleJa": "私たちは地元の農家から食品を買います。", "meaning": "地元の", "pos": "adjective", "word": "local", "level": 600}, {"example": "A password is necessary to log in.", "exampleJa": "ログインにはパスワードが必要です。", "meaning": "必要な", "pos": "adjective", "word": "necessary", "level": 600}, {"example": "Is it possible to change the date?", "exampleJa": "日付を変更することは可能ですか。", "meaning": "可能な", "pos": "adjective", "word": "possible", "level": 600}, {"example": "The previous manager retired in March.", "exampleJa": "前任の管理者は3月に退職しました。", "meaning": "前の・以前の", "pos": "adjective", "word": "previous", "level": 600}, {"example": "She gave professional advice.", "exampleJa": "彼女は専門的な助言をしました。", "meaning": "専門的な・プロの", "pos": "adjective", "word": "professional", "level": 600}, {"example": "Recent sales have been strong.", "exampleJa": "最近の売上は好調です。", "meaning": "最近の", "pos": "adjective", "word": "recent", "level": 600}, {"example": "We hold regular meetings on Mondays.", "exampleJa": "私たちは月曜日に定期的な会議を開きます。", "meaning": "定期的な・通常の", "pos": "adjective", "word": "regular", "level": 600}, {"example": "He is responsible for training.", "exampleJa": "彼は研修を担当しています。", "meaning": "責任がある・担当の", "pos": "adjective", "word": "responsible", "level": 600}, {"example": "The event was very successful.", "exampleJa": "その行事は大成功でした。", "meaning": "成功した", "pos": "adjective", "word": "successful", "level": 600}, {"example": "This guide is useful for visitors.", "exampleJa": "この案内は訪問者に役立ちます。", "meaning": "役立つ", "pos": "adjective", "word": "useful", "level": 600}, {"example": "The store sells various products.", "exampleJa": "その店はさまざまな製品を売っています。", "meaning": "さまざまな", "pos": "adjective", "word": "various", "level": 600}, {"example": "We need additional staff this weekend.", "exampleJa": "今週末、追加のスタッフが必要です。", "meaning": "追加の", "pos": "adjective", "word": "additional", "level": 600}, {"example": "Our annual meeting is in May.", "exampleJa": "私たちの年次会議は5月です。", "meaning": "年1回の・毎年の", "pos": "adjective", "word": "annual", "level": 600}, {"example": "Be careful with these documents.", "exampleJa": "これらの書類には注意してください。", "meaning": "注意深い", "pos": "adjective", "word": "careful", "level": 600}, {"example": "Email is a common way to contact us.", "exampleJa": "メールは私たちに連絡する一般的な方法です。", "meaning": "一般的な・共通の", "pos": "adjective", "word": "common", "level": 600}, {"example": "The train was crowded this morning.", "exampleJa": "今朝、電車は混雑していました。", "meaning": "混雑した", "pos": "adjective", "word": "crowded", "level": 600}, {"example": "These two plans are different.", "exampleJa": "これら2つの計画は異なります。", "meaning": "異なる", "pos": "adjective", "word": "different", "level": 600}, {"example": "We took an early flight to Osaka.", "exampleJa": "私たちは大阪行きの早い便に乗りました。", "meaning": "早い", "pos": "adjective", "word": "early", "level": 600}, {"example": "The meeting has already started.", "exampleJa": "会議はすでに始まっています。", "meaning": "すでに", "pos": "adverb", "word": "already", "level": 600}, {"example": "She always arrives on time.", "exampleJa": "彼女はいつも時間通りに到着します。", "meaning": "いつも", "pos": "adverb", "word": "always", "level": 600}, {"example": "Read the instructions carefully.", "exampleJa": "説明を注意深く読んでください。", "meaning": "注意深く", "pos": "adverb", "word": "carefully", "level": 600}, {"example": "We are currently hiring new staff.", "exampleJa": "私たちは現在、新しいスタッフを雇っています。", "meaning": "現在", "pos": "adverb", "word": "currently", "level": 600}, {"example": "I especially like the new design.", "exampleJa": "私は特に新しいデザインが好きです。", "meaning": "特に", "pos": "adverb", "word": "especially", "level": 600}, {"example": "The train finally arrived.", "exampleJa": "電車がついに到着しました。", "meaning": "ついに・最後に", "pos": "adverb", "word": "finally", "level": 600}, {"example": "He frequently travels for work.", "exampleJa": "彼は仕事で頻繁に出張します。", "meaning": "頻繁に", "pos": "adverb", "word": "frequently", "level": 600}, {"example": "Please reply immediately.", "exampleJa": "すぐに返信してください。", "meaning": "すぐに", "pos": "adverb", "word": "immediately", "level": 600}, {"example": "The package will probably arrive tomorrow.", "exampleJa": "荷物はおそらく明日届くでしょう。", "meaning": "おそらく", "pos": "adverb", "word": "probably", "level": 600}, {"example": "We recently opened a new office.", "exampleJa": "私たちは最近、新しい事務所を開きました。", "meaning": "最近", "pos": "adverb", "word": "recently", "level": 600}, {"example": "Please check your email regularly.", "exampleJa": "定期的にメールを確認してください。", "meaning": "定期的に", "pos": "adverb", "word": "regularly", "level": 600}, {"example": "The store will open soon.", "exampleJa": "その店はまもなく開店します。", "meaning": "まもなく", "pos": "adverb", "word": "soon", "level": 600}, {"example": "I usually start work at nine.", "exampleJa": "私は普段9時に仕事を始めます。", "meaning": "普段は・通常", "pos": "adverb", "word": "usually", "level": 600}, {"example": "The trip takes approximately two hours.", "exampleJa": "その移動には約2時間かかります。", "meaning": "約・およそ", "pos": "adverb", "word": "approximately", "level": 600}, {"example": "Please contact the manager directly.", "exampleJa": "管理者に直接連絡してください。", "meaning": "直接に", "pos": "adverb", "word": "directly", "level": 600}, {"word": "account", "pos": "noun", "meaning": "口座", "example": "Please transfer the payment to our bank account.", "exampleJa": "支払いは私たちの銀行口座へ振り込んでください。", "level": 600}, {"word": "advertisement", "pos": "noun", "meaning": "広告", "example": "The advertisement appeared in a local newspaper.", "exampleJa": "その広告は地元の新聞に掲載されました。", "level": 600}, {"word": "advice", "pos": "noun", "meaning": "助言", "example": "She gave me useful advice about the interview.", "exampleJa": "彼女は面接について役立つ助言をくれました。", "level": 600}, {"word": "agreement", "pos": "noun", "meaning": "協定", "example": "Both companies signed the agreement yesterday.", "exampleJa": "両社は昨日、その協定に署名しました。", "level": 600}, {"word": "amount", "pos": "noun", "meaning": "金額", "example": "The total amount is shown at the bottom of the bill.", "exampleJa": "合計金額は請求書の下部に表示されています。", "level": 600}, {"word": "application", "pos": "noun", "meaning": "申請", "example": "Your application must arrive by the end of June.", "exampleJa": "申請書は6月末までに届かなければなりません。", "level": 600}, {"word": "skill", "pos": "noun", "meaning": "技能", "example": "Good communication is an important skill at work.", "exampleJa": "良好なコミュニケーションは仕事で重要な技能です。", "level": 600}, {"word": "article", "pos": "noun", "meaning": "記事", "example": "I read an article about new office technology.", "exampleJa": "新しいオフィス技術についての記事を読みました。", "level": 600}, {"word": "assistance", "pos": "noun", "meaning": "援助", "example": "Thank you for your assistance during the event.", "exampleJa": "行事の間のご援助ありがとうございました。", "level": 600}, {"word": "attention", "pos": "noun", "meaning": "注意", "example": "Please pay attention to the safety instructions.", "exampleJa": "安全に関する指示に注意してください。", "level": 600}, {"word": "audience", "pos": "noun", "meaning": "聴衆", "example": "The audience asked several questions after the talk.", "exampleJa": "聴衆は講演の後にいくつか質問をしました。", "level": 600}, {"word": "benefit", "pos": "noun", "meaning": "利益", "example": "One benefit of the new system is faster service.", "exampleJa": "新システムの利益の一つは、より速いサービスです。", "level": 600}, {"word": "branch", "pos": "noun", "meaning": "支店", "example": "Our branch in Osaka opens at nine.", "exampleJa": "大阪の支店は9時に開きます。", "level": 600}, {"word": "salary", "pos": "noun", "meaning": "給料", "example": "Employees receive their salary at the end of each month.", "exampleJa": "従業員は毎月末に給料を受け取ります。", "level": 600}, {"word": "business", "pos": "noun", "meaning": "事業", "example": "She started her own business two years ago.", "exampleJa": "彼女は2年前に自分の事業を始めました。", "level": 600}, {"word": "candidate", "pos": "noun", "meaning": "候補者", "example": "Each candidate will meet the manager this week.", "exampleJa": "各候補者は今週、マネージャーと面談します。", "level": 600}, {"word": "career", "pos": "noun", "meaning": "職業上の経歴", "example": "He changed his career after ten years in banking.", "exampleJa": "彼は銀行で10年働いた後、職業上の経歴を変えました。", "level": 600}, {"word": "catalog", "pos": "noun", "meaning": "カタログ", "example": "You can find the prices in our online catalog.", "exampleJa": "価格はオンラインカタログで確認できます。", "level": 600}, {"word": "certificate", "pos": "noun", "meaning": "証明書", "example": "Please bring your certificate to the training session.", "exampleJa": "研修には証明書を持参してください。", "level": 600}, {"word": "charge", "pos": "noun", "meaning": "料金", "example": "There is an extra charge for delivery.", "exampleJa": "配達には追加料金がかかります。", "level": 600}, {"word": "choice", "pos": "noun", "meaning": "選択肢", "example": "We offer a wide choice of payment methods.", "exampleJa": "私たちは幅広い支払い方法の選択肢を提供しています。", "level": 600}, {"word": "visitor", "pos": "noun", "meaning": "訪問者", "example": "Every visitor must sign in at the front desk.", "exampleJa": "すべての訪問者は受付で記名しなければなりません。", "level": 600}, {"word": "complaint", "pos": "noun", "meaning": "苦情", "example": "The hotel received a complaint about the noisy room.", "exampleJa": "ホテルはうるさい部屋についての苦情を受けました。", "level": 600}, {"word": "condition", "pos": "noun", "meaning": "状態", "example": "The machine is in good condition.", "exampleJa": "その機械は良い状態にあります。", "level": 600}, {"word": "construction", "pos": "noun", "meaning": "建設", "example": "Construction of the new office will begin in April.", "exampleJa": "新しいオフィスの建設は4月に始まります。", "level": 600}, {"word": "content", "pos": "noun", "meaning": "内容", "example": "Please check the content of the report before sending it.", "exampleJa": "送る前に報告書の内容を確認してください。", "level": 600}, {"word": "cost", "pos": "noun", "meaning": "費用", "example": "The cost of travel has increased this year.", "exampleJa": "今年は旅行の費用が上がりました。", "level": 600}, {"word": "course", "pos": "noun", "meaning": "講座", "example": "I am taking a course in business writing.", "exampleJa": "私はビジネスライティングの講座を受けています。", "level": 600}, {"word": "decision", "pos": "noun", "meaning": "決定", "example": "The final decision will be announced tomorrow.", "exampleJa": "最終決定は明日発表されます。", "level": 600}, {"word": "degree", "pos": "noun", "meaning": "学位", "example": "She earned a degree in economics.", "exampleJa": "彼女は経済学の学位を取得しました。", "level": 600}, {"word": "demand", "pos": "noun", "meaning": "需要", "example": "Demand for electric cars is growing.", "exampleJa": "電気自動車への需要が高まっています。", "level": 600}, {"word": "description", "pos": "noun", "meaning": "説明", "example": "The job description lists the main duties.", "exampleJa": "職務説明には主な業務が記載されています。", "level": 600}, {"word": "design", "pos": "noun", "meaning": "デザイン", "example": "Customers like the simple design of the bag.", "exampleJa": "顧客はそのバッグのシンプルなデザインを気に入っています。", "level": 600}, {"word": "detail", "pos": "noun", "meaning": "詳細", "example": "Please explain each detail of the plan.", "exampleJa": "計画の各詳細を説明してください。", "level": 600}, {"word": "discount", "pos": "noun", "meaning": "割引", "example": "Members receive a ten percent discount.", "exampleJa": "会員は10パーセントの割引を受けられます。", "level": 600}, {"word": "discussion", "pos": "noun", "meaning": "議論", "example": "We had a long discussion about the budget.", "exampleJa": "私たちは予算について長い議論をしました。", "level": 600}, {"word": "document", "pos": "noun", "meaning": "書類", "example": "Please attach the document to your email.", "exampleJa": "メールに書類を添付してください。", "level": 600}, {"word": "store", "pos": "noun", "meaning": "店舗", "example": "The store closes at eight in the evening.", "exampleJa": "その店舗は夜8時に閉まります。", "level": 600}, {"word": "effect", "pos": "noun", "meaning": "影響", "example": "The new rule had a positive effect on sales.", "exampleJa": "新しい規則は売上に良い影響を与えました。", "level": 600}, {"word": "effort", "pos": "noun", "meaning": "努力", "example": "Thank you for your effort on this project.", "exampleJa": "このプロジェクトでのご努力ありがとうございます。", "level": 600}, {"word": "supervisor", "pos": "noun", "meaning": "上司", "example": "Ask your supervisor if you need a day off.", "exampleJa": "休みが必要なら上司に相談してください。", "level": 600}, {"word": "error", "pos": "noun", "meaning": "誤り", "example": "There is an error in the second paragraph.", "exampleJa": "第2段落に誤りがあります。", "level": 600}, {"word": "event", "pos": "noun", "meaning": "行事", "example": "The company event will be held in June.", "exampleJa": "会社の行事は6月に開かれます。", "level": 600}, {"word": "experience", "pos": "noun", "meaning": "経験", "example": "He has five years of experience in sales.", "exampleJa": "彼は営業で5年の経験があります。", "level": 600}, {"word": "factory", "pos": "noun", "meaning": "工場", "example": "The factory produces parts for cars.", "exampleJa": "その工場は自動車部品を生産しています。", "level": 600}, {"word": "fee", "pos": "noun", "meaning": "手数料", "example": "The bank charges a small fee for the transfer.", "exampleJa": "銀行は振込に少額の手数料を請求します。", "level": 600}, {"word": "flight", "pos": "noun", "meaning": "航空便", "example": "My flight arrives in Tokyo at noon.", "exampleJa": "私の航空便は正午に東京に到着します。", "level": 600}, {"word": "form", "pos": "noun", "meaning": "用紙", "example": "Please fill out this form in black ink.", "exampleJa": "この用紙に黒いインクで記入してください。", "level": 600}, {"word": "guest", "pos": "noun", "meaning": "客", "example": "The hotel guest asked for an extra towel.", "exampleJa": "ホテルの客はタオルをもう1枚求めました。", "level": 600}, {"word": "headquarters", "pos": "noun", "meaning": "本社", "example": "The company headquarters is located in Nagoya.", "exampleJa": "会社の本社は名古屋にあります。", "level": 600}, {"word": "vacation", "pos": "noun", "meaning": "休暇", "example": "She is on vacation until next Monday.", "exampleJa": "彼女は来週の月曜日まで休暇中です。", "level": 600}, {"word": "industry", "pos": "noun", "meaning": "産業", "example": "The tourism industry is important for this city.", "exampleJa": "観光産業はこの市にとって重要です。", "level": 600}, {"word": "information", "pos": "noun", "meaning": "情報", "example": "For more information, visit our website.", "exampleJa": "詳しい情報についてはウェブサイトをご覧ください。", "level": 600}, {"word": "instruction", "pos": "noun", "meaning": "指示", "example": "Follow the instruction on the screen.", "exampleJa": "画面の指示に従ってください。", "level": 600}, {"word": "insurance", "pos": "noun", "meaning": "保険", "example": "Travel insurance is included in the price.", "exampleJa": "旅行保険は価格に含まれています。", "level": 600}, {"word": "interest", "pos": "noun", "meaning": "興味", "example": "He has a strong interest in marketing.", "exampleJa": "彼はマーケティングに強い興味を持っています。", "level": 600}, {"word": "interview", "pos": "noun", "meaning": "面接", "example": "The interview will last about thirty minutes.", "exampleJa": "面接は約30分続くでしょう。", "level": 600}, {"word": "item", "pos": "noun", "meaning": "品目", "example": "Each item on the list must be checked.", "exampleJa": "リストの各品目を確認しなければなりません。", "level": 600}, {"word": "shipment", "pos": "noun", "meaning": "出荷", "example": "The shipment of parts will begin tomorrow.", "exampleJa": "部品の出荷は明日始まります。", "level": 600}, {"word": "website", "pos": "noun", "meaning": "ウェブサイト", "example": "You can book tickets on our website.", "exampleJa": "ウェブサイトでチケットを予約できます。", "level": 600}, {"word": "location", "pos": "noun", "meaning": "場所", "example": "The new office is in a convenient location.", "exampleJa": "新しいオフィスは便利な場所にあります。", "level": 600}, {"word": "traffic", "pos": "noun", "meaning": "交通", "example": "Traffic is heavy during the morning rush hour.", "exampleJa": "朝のラッシュアワーには交通が混雑します。", "level": 600}, {"word": "market", "pos": "noun", "meaning": "市場", "example": "The company entered a new market last year.", "exampleJa": "その会社は昨年、新しい市場に参入しました。", "level": 600}, {"word": "material", "pos": "noun", "meaning": "資料", "example": "Please read the material before the meeting.", "exampleJa": "会議の前に資料を読んでください。", "level": 600}, {"word": "member", "pos": "noun", "meaning": "会員", "example": "Each member receives a monthly newsletter.", "exampleJa": "各会員は毎月のニュースレターを受け取ります。", "level": 600}, {"word": "message", "pos": "noun", "meaning": "メッセージ", "example": "I left a message for Mr. Tanaka.", "exampleJa": "田中さんにメッセージを残しました。", "level": 600}, {"word": "method", "pos": "noun", "meaning": "方法", "example": "This method saves time and money.", "exampleJa": "この方法は時間とお金を節約します。", "level": 600}, {"word": "notice", "pos": "noun", "meaning": "お知らせ", "example": "A notice was posted on the bulletin board.", "exampleJa": "掲示板にお知らせが貼られました。", "level": 600}, {"word": "workplace", "pos": "noun", "meaning": "職場", "example": "Safety is important in every workplace.", "exampleJa": "安全はどの職場でも重要です。", "level": 600}, {"word": "order", "pos": "noun", "meaning": "注文", "example": "We received your order this morning.", "exampleJa": "今朝、ご注文を受け取りました。", "level": 600}, {"word": "organization", "pos": "noun", "meaning": "組織", "example": "She works for an international organization.", "exampleJa": "彼女は国際組織で働いています。", "level": 600}, {"word": "package", "pos": "noun", "meaning": "荷物", "example": "The package was delivered to the front desk.", "exampleJa": "荷物は受付に届けられました。", "level": 600}, {"word": "participant", "pos": "noun", "meaning": "参加者", "example": "Each participant received a name badge.", "exampleJa": "各参加者は名札を受け取りました。", "level": 600}, {"word": "partner", "pos": "noun", "meaning": "協力相手", "example": "Our partner in Korea will handle local sales.", "exampleJa": "韓国の協力相手が現地の販売を担当します。", "level": 600}, {"word": "payment", "pos": "noun", "meaning": "支払い", "example": "Payment is due within thirty days.", "exampleJa": "支払いは30日以内が期限です。", "level": 600}, {"word": "permission", "pos": "noun", "meaning": "許可", "example": "You need permission to enter this area.", "exampleJa": "この区域に入るには許可が必要です。", "level": 600}, {"word": "plan", "pos": "noun", "meaning": "計画", "example": "We made a plan for the next three months.", "exampleJa": "私たちは今後3か月の計画を立てました。", "level": 600}, {"word": "president", "pos": "noun", "meaning": "社長", "example": "The president will speak at the ceremony.", "exampleJa": "社長が式典で話します。", "level": 600}, {"word": "system", "pos": "noun", "meaning": "システム", "example": "The new system makes booking easier.", "exampleJa": "新しいシステムにより予約が簡単になります。", "level": 600}, {"word": "quality", "pos": "noun", "meaning": "品質", "example": "We check the quality of every product.", "exampleJa": "私たちはすべての製品の品質を確認します。", "level": 600}, {"word": "ticket", "pos": "noun", "meaning": "切符", "example": "Please show your ticket at the entrance.", "exampleJa": "入口で切符を見せてください。", "level": 600}, {"word": "reason", "pos": "noun", "meaning": "理由", "example": "Please tell me the reason for the delay.", "exampleJa": "遅延の理由を教えてください。", "level": 600}, {"word": "receipt", "pos": "noun", "meaning": "領収書", "example": "Keep the receipt for your records.", "exampleJa": "記録のために領収書を保管してください。", "level": 600}, {"word": "reception", "pos": "noun", "meaning": "受付", "example": "Please check in at the reception desk.", "exampleJa": "受付でチェックインしてください。", "level": 600}, {"word": "record", "pos": "noun", "meaning": "記録", "example": "Keep a record of all expenses.", "exampleJa": "すべての経費の記録を残してください。", "level": 600}, {"word": "registration", "pos": "noun", "meaning": "登録", "example": "Registration for the seminar closes on Friday.", "exampleJa": "セミナーの登録は金曜日に締め切られます。", "level": 600}, {"word": "request", "pos": "noun", "meaning": "依頼", "example": "We received a request for more information.", "exampleJa": "追加情報の依頼を受け取りました。", "level": 600}, {"word": "research", "pos": "noun", "meaning": "調査", "example": "Market research shows strong customer interest.", "exampleJa": "市場調査では顧客の強い関心が示されています。", "level": 600}, {"word": "section", "pos": "noun", "meaning": "部門", "example": "She works in the sales section.", "exampleJa": "彼女は営業部門で働いています。", "level": 600}, {"word": "security", "pos": "noun", "meaning": "警備", "example": "Security guards patrol the building at night.", "exampleJa": "警備員が夜に建物を見回ります。", "level": 600}, {"word": "accept", "pos": "verb", "meaning": "受け入れる", "example": "We accept credit cards at this store.", "exampleJa": "この店舗ではクレジットカードを受け付けています。", "level": 600}, {"word": "achieve", "pos": "verb", "meaning": "達成する", "example": "The team achieved its sales goal.", "exampleJa": "チームは売上目標を達成しました。", "level": 600}, {"word": "add", "pos": "verb", "meaning": "加える", "example": "Please add your name to the list.", "exampleJa": "リストに名前を加えてください。", "level": 600}, {"word": "address", "pos": "verb", "meaning": "取り組む", "example": "We must address this problem quickly.", "exampleJa": "この問題に素早く取り組まなければなりません。", "level": 600}, {"word": "advertise", "pos": "verb", "meaning": "宣伝する", "example": "The company will advertise the new product online.", "exampleJa": "会社は新製品をオンラインで宣伝します。", "level": 600}, {"word": "allow", "pos": "verb", "meaning": "許可する", "example": "The hotel does not allow pets.", "exampleJa": "そのホテルはペットを許可していません。", "level": 600}, {"word": "answer", "pos": "verb", "meaning": "答える", "example": "Please answer the questions in order.", "exampleJa": "質問に順番に答えてください。", "level": 600}, {"word": "appear", "pos": "verb", "meaning": "現れる", "example": "A message will appear on the screen.", "exampleJa": "画面にメッセージが現れます。", "level": 600}, {"word": "arrive", "pos": "verb", "meaning": "到着する", "example": "The train will arrive at six.", "exampleJa": "電車は6時に到着します。", "level": 600}, {"word": "ask", "pos": "verb", "meaning": "尋ねる", "example": "May I ask a question about the schedule?", "exampleJa": "予定について質問を尋ねてもよいですか。", "level": 600}, {"word": "assist", "pos": "verb", "meaning": "手伝う", "example": "Staff will assist guests with their luggage.", "exampleJa": "スタッフが客の荷物を手伝います。", "level": 600}, {"word": "avoid", "pos": "verb", "meaning": "避ける", "example": "Leave early to avoid traffic.", "exampleJa": "交通渋滞を避けるため早く出発してください。", "level": 600}, {"word": "begin", "pos": "verb", "meaning": "始まる", "example": "The meeting will begin at ten.", "exampleJa": "会議は10時に始まります。", "level": 600}, {"word": "send", "pos": "verb", "meaning": "送る", "example": "Please send the file by email.", "exampleJa": "ファイルをメールで送ってください。", "level": 600}, {"word": "solve", "pos": "verb", "meaning": "解決する", "example": "We need to solve this issue today.", "exampleJa": "今日この問題を解決する必要があります。", "level": 600}, {"word": "borrow", "pos": "verb", "meaning": "借りる", "example": "You can borrow books from the library.", "exampleJa": "図書館から本を借りることができます。", "level": 600}, {"word": "build", "pos": "verb", "meaning": "建てる", "example": "They will build a new warehouse near the port.", "exampleJa": "彼らは港の近くに新しい倉庫を建てます。", "level": 600}, {"word": "spend", "pos": "verb", "meaning": "使う", "example": "We should spend less on advertising.", "exampleJa": "広告に使うお金をもっと減らすべきです。", "level": 600}, {"word": "start", "pos": "verb", "meaning": "始める", "example": "The course will start next week.", "exampleJa": "講座は来週始まります。", "level": 600}, {"word": "carry", "pos": "verb", "meaning": "運ぶ", "example": "Workers carry boxes into the truck.", "exampleJa": "作業員は箱をトラックへ運びます。", "level": 600}, {"word": "cause", "pos": "verb", "meaning": "引き起こす", "example": "Heavy rain caused delays on the railway.", "exampleJa": "大雨が鉄道の遅延を引き起こしました。", "level": 600}, {"word": "change", "pos": "verb", "meaning": "変更する", "example": "Please change the date of my reservation.", "exampleJa": "予約の日付を変更してください。", "level": 600}, {"word": "check", "pos": "verb", "meaning": "確認する", "example": "Check the address before you send the letter.", "exampleJa": "手紙を送る前に住所を確認してください。", "level": 600}, {"word": "choose", "pos": "verb", "meaning": "選ぶ", "example": "You can choose any seat you like.", "exampleJa": "好きな席をどれでも選べます。", "level": 600}, {"word": "close", "pos": "verb", "meaning": "閉まる", "example": "The office will close at five today.", "exampleJa": "オフィスは今日5時に閉まります。", "level": 600}, {"word": "collect", "pos": "verb", "meaning": "集める", "example": "We collect feedback from customers every month.", "exampleJa": "私たちは毎月、顧客から意見を集めます。", "level": 600}, {"word": "compare", "pos": "verb", "meaning": "比較する", "example": "Compare the two prices before you buy.", "exampleJa": "買う前に2つの価格を比較してください。", "level": 600}, {"word": "consider", "pos": "verb", "meaning": "検討する", "example": "We will consider your proposal carefully.", "exampleJa": "ご提案を慎重に検討します。", "level": 600}, {"word": "contain", "pos": "verb", "meaning": "含む", "example": "The box contains ten bottles.", "exampleJa": "箱には瓶が10本含まれています。", "level": 600}, {"word": "continue", "pos": "verb", "meaning": "続ける", "example": "Please continue with your presentation.", "exampleJa": "プレゼンテーションを続けてください。", "level": 600}, {"word": "succeed", "pos": "verb", "meaning": "成功する", "example": "She worked hard and succeeded in business.", "exampleJa": "彼女は一生懸命働き、事業で成功しました。", "level": 600}, {"word": "correct", "pos": "verb", "meaning": "訂正する", "example": "Please correct the spelling of my name.", "exampleJa": "私の名前のつづりを訂正してください。", "level": 600}, {"word": "create", "pos": "verb", "meaning": "作る", "example": "The team will create a new website.", "exampleJa": "チームは新しいウェブサイトを作ります。", "level": 600}, {"word": "describe", "pos": "verb", "meaning": "述べる", "example": "Please describe your work experience.", "exampleJa": "職務経験について述べてください。", "level": 600}, {"word": "determine", "pos": "verb", "meaning": "決定する", "example": "We must determine the final price today.", "exampleJa": "今日、最終価格を決定しなければなりません。", "level": 600}, {"word": "discuss", "pos": "verb", "meaning": "話し合う", "example": "We will discuss the schedule after lunch.", "exampleJa": "昼食後に予定について話し合います。", "level": 600}, {"word": "earn", "pos": "verb", "meaning": "稼ぐ", "example": "He earns a good salary as an engineer.", "exampleJa": "彼はエンジニアとして良い給料を稼いでいます。", "level": 600}, {"word": "enter", "pos": "verb", "meaning": "入力する", "example": "Please enter your password here.", "exampleJa": "ここにパスワードを入力してください。", "level": 600}, {"word": "explain", "pos": "verb", "meaning": "説明する", "example": "Could you explain the rule again?", "exampleJa": "その規則をもう一度説明していただけますか。", "level": 600}, {"word": "express", "pos": "verb", "meaning": "表す", "example": "She expressed thanks to the staff.", "exampleJa": "彼女はスタッフへの感謝を表しました。", "level": 600}, {"word": "fail", "pos": "verb", "meaning": "失敗する", "example": "If we fail to plan, the project may be delayed.", "exampleJa": "計画に失敗すれば、プロジェクトが遅れるかもしれません。", "level": 600}, {"word": "fill", "pos": "verb", "meaning": "記入する", "example": "Please fill in your address on the form.", "exampleJa": "用紙に住所を記入してください。", "level": 600}, {"word": "take", "pos": "verb", "meaning": "かかる", "example": "The trip will take about two hours.", "exampleJa": "その旅行は約2時間かかるでしょう。", "level": 600}, {"word": "follow", "pos": "verb", "meaning": "従う", "example": "Please follow the instructions carefully.", "exampleJa": "指示に注意深く従ってください。", "level": 600}, {"word": "travel", "pos": "verb", "meaning": "旅行する", "example": "She travels to Singapore for work every month.", "exampleJa": "彼女は仕事で毎月シンガポールへ旅行します。", "level": 600}, {"word": "gain", "pos": "verb", "meaning": "得る", "example": "You will gain experience in this job.", "exampleJa": "この仕事で経験を得るでしょう。", "level": 600}, {"word": "understand", "pos": "verb", "meaning": "理解する", "example": "I understand the importance of the deadline.", "exampleJa": "締切の重要性を理解しています。", "level": 600}, {"word": "use", "pos": "verb", "meaning": "使う", "example": "You can use this room for meetings.", "exampleJa": "この部屋を会議に使うことができます。", "level": 600}, {"word": "wait", "pos": "verb", "meaning": "待つ", "example": "Please wait in the lobby.", "exampleJa": "ロビーで待ってください。", "level": 600}, {"word": "hold", "pos": "verb", "meaning": "開く", "example": "We will hold a meeting on Friday.", "exampleJa": "金曜日に会議を開きます。", "level": 600}, {"word": "work", "pos": "verb", "meaning": "働く", "example": "She works at a bank in Kyoto.", "exampleJa": "彼女は京都の銀行で働いています。", "level": 600}, {"word": "improve", "pos": "verb", "meaning": "改善する", "example": "We want to improve customer service.", "exampleJa": "顧客サービスを改善したいです。", "level": 600}, {"word": "include", "pos": "verb", "meaning": "含む", "example": "The price includes breakfast.", "exampleJa": "価格には朝食が含まれています。", "level": 600}, {"word": "indicate", "pos": "verb", "meaning": "示す", "example": "The sign indicates the way to the station.", "exampleJa": "標識は駅への道を示しています。", "level": 600}, {"word": "join", "pos": "verb", "meaning": "参加する", "example": "Would you like to join our team?", "exampleJa": "私たちのチームに参加しませんか。", "level": 600}, {"word": "keep", "pos": "verb", "meaning": "保管する", "example": "Keep the documents in a safe place.", "exampleJa": "書類を安全な場所に保管してください。", "level": 600}, {"word": "write", "pos": "verb", "meaning": "書く", "example": "Please write your name clearly.", "exampleJa": "名前をはっきり書いてください。", "level": 600}, {"word": "serve", "pos": "verb", "meaning": "勤務する", "example": "He served as manager for three years.", "exampleJa": "彼は3年間マネージャーとして勤務しました。", "level": 600}, {"word": "show", "pos": "verb", "meaning": "見せる", "example": "Please show your identification card.", "exampleJa": "身分証明書を見せてください。", "level": 600}, {"word": "leave", "pos": "verb", "meaning": "出発する", "example": "The bus will leave in ten minutes.", "exampleJa": "バスは10分後に出発します。", "level": 600}, {"word": "lend", "pos": "verb", "meaning": "貸す", "example": "The library lends books for two weeks.", "exampleJa": "図書館は本を2週間貸します。", "level": 600}, {"word": "study", "pos": "verb", "meaning": "勉強する", "example": "He studies English every evening.", "exampleJa": "彼は毎晩英語を勉強します。", "level": 600}, {"word": "lose", "pos": "verb", "meaning": "失う", "example": "Be careful not to lose your ticket.", "exampleJa": "切符を失わないよう注意してください。", "level": 600}, {"word": "teach", "pos": "verb", "meaning": "教える", "example": "She teaches computer skills to new staff.", "exampleJa": "彼女は新入社員にコンピューター技能を教えます。", "level": 600}, {"word": "meet", "pos": "verb", "meaning": "満たす", "example": "The product meets our quality standards.", "exampleJa": "その製品は私たちの品質基準を満たしています。", "level": 600}, {"word": "mention", "pos": "verb", "meaning": "言及する", "example": "He mentioned the new policy in his speech.", "exampleJa": "彼はスピーチで新しい方針に言及しました。", "level": 600}, {"word": "move", "pos": "verb", "meaning": "引っ越す", "example": "Our office will move to a larger building.", "exampleJa": "オフィスはより大きな建物へ引っ越します。", "level": 600}, {"word": "need", "pos": "verb", "meaning": "必要とする", "example": "We need more time to finish the report.", "exampleJa": "報告書を終えるにはもっと時間を必要とします。", "level": 600}, {"word": "open", "pos": "verb", "meaning": "開く", "example": "The store opens at nine every day.", "exampleJa": "店舗は毎日9時に開きます。", "level": 600}, {"word": "operate", "pos": "verb", "meaning": "操作する", "example": "Only trained staff may operate this machine.", "exampleJa": "訓練を受けたスタッフだけがこの機械を操作できます。", "level": 600}, {"word": "organize", "pos": "verb", "meaning": "手配する", "example": "She will organize the company trip.", "exampleJa": "彼女が会社の旅行を手配します。", "level": 600}, {"word": "pay", "pos": "verb", "meaning": "支払う", "example": "You can pay by credit card.", "exampleJa": "クレジットカードで支払うことができます。", "level": 600}, {"word": "perform", "pos": "verb", "meaning": "行う", "example": "Engineers perform safety tests every week.", "exampleJa": "技術者は毎週、安全テストを行います。", "level": 600}, {"word": "prefer", "pos": "verb", "meaning": "好む", "example": "I prefer tea to coffee in the morning.", "exampleJa": "朝はコーヒーよりお茶を好みます。", "level": 600}, {"word": "produce", "pos": "verb", "meaning": "生産する", "example": "The factory produces 1,000 units a day.", "exampleJa": "工場は1日に1,000個を生産します。", "level": 600}, {"word": "protect", "pos": "verb", "meaning": "守る", "example": "Use a password to protect your account.", "exampleJa": "アカウントを守るためにパスワードを使ってください。", "level": 600}, {"word": "reach", "pos": "verb", "meaning": "達する", "example": "Sales reached a record high last month.", "exampleJa": "売上は先月、過去最高に達しました。", "level": 600}, {"word": "read", "pos": "verb", "meaning": "読む", "example": "Please read the instructions before use.", "exampleJa": "使用前に説明を読んでください。", "level": 600}, {"word": "realize", "pos": "verb", "meaning": "気づく", "example": "I realized I had left my phone at home.", "exampleJa": "携帯電話を家に置いてきたことに気づきました。", "level": 600}, {"word": "recommend", "pos": "verb", "meaning": "勧める", "example": "I recommend this hotel to business travelers.", "exampleJa": "出張者にこのホテルを勧めます。", "level": 600}, {"word": "remember", "pos": "verb", "meaning": "覚えている", "example": "Do you remember the password?", "exampleJa": "パスワードを覚えていますか。", "level": 600}, {"word": "remove", "pos": "verb", "meaning": "取り除く", "example": "Please remove your shoes at the entrance.", "exampleJa": "入口で靴を取り除いてください。", "level": 600}, {"word": "replace", "pos": "verb", "meaning": "取り替える", "example": "We will replace the broken printer.", "exampleJa": "壊れたプリンターを取り替えます。", "level": 600}, {"word": "reply", "pos": "verb", "meaning": "返事をする", "example": "Please reply to this email by Friday.", "exampleJa": "金曜日までにこのメールに返事をしてください。", "level": 600}, {"word": "represent", "pos": "verb", "meaning": "代表する", "example": "She will represent our company at the conference.", "exampleJa": "彼女は会議で私たちの会社を代表します。", "level": 600}, {"word": "return", "pos": "verb", "meaning": "返す", "example": "Please return the book by next week.", "exampleJa": "来週までに本を返してください。", "level": 600}, {"word": "save", "pos": "verb", "meaning": "節約する", "example": "Buying in bulk can save money.", "exampleJa": "まとめ買いはお金を節約できます。", "level": 600}, {"word": "search", "pos": "verb", "meaning": "探す", "example": "Search the website for the product name.", "exampleJa": "ウェブサイトで製品名を探してください。", "level": 600}, {"word": "select", "pos": "verb", "meaning": "選ぶ", "example": "Select a date from the calendar.", "exampleJa": "カレンダーから日付を選んでください。", "level": 600}, {"word": "sell", "pos": "verb", "meaning": "売る", "example": "The shop sells office supplies.", "exampleJa": "その店は事務用品を売っています。", "level": 600}, {"word": "able", "pos": "adjective", "meaning": "〜できる", "example": "She is able to speak three languages.", "exampleJa": "彼女は3つの言語を話すことができます。", "level": 600}, {"word": "active", "pos": "adjective", "meaning": "活発な", "example": "He is an active member of the committee.", "exampleJa": "彼は委員会の活発なメンバーです。", "level": 600}, {"word": "actual", "pos": "adjective", "meaning": "実際の", "example": "The actual cost was lower than expected.", "exampleJa": "実際の費用は予想より低かったです。", "level": 600}, {"word": "appropriate", "pos": "adjective", "meaning": "適切な", "example": "Please wear appropriate clothing for the interview.", "exampleJa": "面接に適切な服装を着てください。", "level": 600}, {"word": "basic", "pos": "adjective", "meaning": "基本的な", "example": "The course teaches basic computer skills.", "exampleJa": "その講座は基本的なコンピューター技能を教えます。", "level": 600}, {"word": "busy", "pos": "adjective", "meaning": "忙しい", "example": "She is busy with meetings today.", "exampleJa": "彼女は今日、会議で忙しいです。", "level": 600}, {"word": "capable", "pos": "adjective", "meaning": "能力がある", "example": "She is a capable manager.", "exampleJa": "彼女は能力のあるマネージャーです。", "level": 600}, {"word": "central", "pos": "adjective", "meaning": "中央の", "example": "The hotel is in the central part of the city.", "exampleJa": "ホテルは市の中央部にあります。", "level": 600}, {"word": "certain", "pos": "adjective", "meaning": "確信している", "example": "I am certain that the report is correct.", "exampleJa": "報告書が正しいと確信しています。", "level": 600}, {"word": "clear", "pos": "adjective", "meaning": "明確な", "example": "Please give clear instructions to the team.", "exampleJa": "チームに明確な指示を出してください。", "level": 600}, {"word": "closed", "pos": "adjective", "meaning": "閉まっている", "example": "The museum is closed on Mondays.", "exampleJa": "博物館は月曜日に閉まっています。", "level": 600}, {"word": "comfortable", "pos": "adjective", "meaning": "快適な", "example": "The new chairs are very comfortable.", "exampleJa": "新しい椅子はとても快適です。", "level": 600}, {"word": "commercial", "pos": "adjective", "meaning": "商業の", "example": "This is a commercial building with many offices.", "exampleJa": "これは多くのオフィスがある商業ビルです。", "level": 600}, {"word": "concerned", "pos": "adjective", "meaning": "心配している", "example": "We are concerned about the delay.", "exampleJa": "私たちは遅延を心配しています。", "level": 600}, {"word": "confident", "pos": "adjective", "meaning": "自信のある", "example": "She felt confident before the presentation.", "exampleJa": "彼女はプレゼンテーションの前に自信がありました。", "level": 600}, {"word": "daily", "pos": "adjective", "meaning": "毎日の", "example": "Daily exercise is good for your health.", "exampleJa": "毎日の運動は健康に良いです。", "level": 600}, {"word": "private", "pos": "adjective", "meaning": "私的な", "example": "Please do not share private information.", "exampleJa": "私的な情報を共有しないでください。", "level": 600}, {"word": "difficult", "pos": "adjective", "meaning": "難しい", "example": "This question is difficult to answer.", "exampleJa": "この質問は答えるのが難しいです。", "level": 600}, {"word": "direct", "pos": "adjective", "meaning": "直接の", "example": "There is a direct flight to Seoul.", "exampleJa": "ソウルへの直接便があります。", "level": 600}, {"word": "public", "pos": "adjective", "meaning": "公共の", "example": "Public transportation is convenient in this city.", "exampleJa": "この市では公共交通が便利です。", "level": 600}, {"word": "quick", "pos": "adjective", "meaning": "迅速な", "example": "We need a quick answer from the supplier.", "exampleJa": "仕入先から迅速な回答が必要です。", "level": 600}, {"word": "entire", "pos": "adjective", "meaning": "全体の", "example": "The entire team attended the training.", "exampleJa": "チーム全体が研修に参加しました。", "level": 600}, {"word": "equal", "pos": "adjective", "meaning": "等しい", "example": "Both plans have equal cost.", "exampleJa": "両方の計画は等しい費用です。", "level": 600}, {"word": "exact", "pos": "adjective", "meaning": "正確な", "example": "Please tell me the exact time of arrival.", "exampleJa": "到着の正確な時刻を教えてください。", "level": 600}, {"word": "excellent", "pos": "adjective", "meaning": "優れた", "example": "The hotel offers excellent service.", "exampleJa": "そのホテルは優れたサービスを提供します。", "level": 600}, {"word": "ready", "pos": "adjective", "meaning": "用意ができている", "example": "The report is ready for review.", "exampleJa": "報告書は確認の用意ができています。", "level": 600}, {"word": "reasonable", "pos": "adjective", "meaning": "手頃な", "example": "The price is reasonable for this quality.", "exampleJa": "この品質に対して価格は手頃です。", "level": 600}, {"word": "extra", "pos": "adjective", "meaning": "追加の", "example": "We need extra chairs for the meeting.", "exampleJa": "会議のために追加の椅子が必要です。", "level": 600}, {"word": "familiar", "pos": "adjective", "meaning": "よく知っている", "example": "I am familiar with this software.", "exampleJa": "私はこのソフトウェアをよく知っています。", "level": 600}, {"word": "safe", "pos": "adjective", "meaning": "安全な", "example": "This area is safe at night.", "exampleJa": "この地域は夜でも安全です。", "level": 600}, {"word": "satisfied", "pos": "adjective", "meaning": "満足している", "example": "Customers are satisfied with our service.", "exampleJa": "顧客は私たちのサービスに満足しています。", "level": 600}, {"word": "financial", "pos": "adjective", "meaning": "財務の", "example": "The financial report will be ready tomorrow.", "exampleJa": "財務報告書は明日用意できます。", "level": 600}, {"word": "formal", "pos": "adjective", "meaning": "正式な", "example": "Please wear formal clothes for the ceremony.", "exampleJa": "式典には正式な服装を着てください。", "level": 600}, {"word": "general", "pos": "adjective", "meaning": "一般的な", "example": "This book gives general information about business.", "exampleJa": "この本はビジネスについての一般的な情報を提供します。", "level": 600}, {"word": "serious", "pos": "adjective", "meaning": "深刻な", "example": "The delay caused a serious problem.", "exampleJa": "遅延は深刻な問題を引き起こしました。", "level": 600}, {"word": "global", "pos": "adjective", "meaning": "世界的な", "example": "The company has a global network of offices.", "exampleJa": "その会社は世界的なオフィス網を持っています。", "level": 600}, {"word": "great", "pos": "adjective", "meaning": "すばらしい", "example": "You did a great job on the project.", "exampleJa": "プロジェクトですばらしい仕事をしました。", "level": 600}, {"word": "similar", "pos": "adjective", "meaning": "似ている", "example": "The two products are similar in design.", "exampleJa": "2つの製品はデザインが似ています。", "level": 600}, {"word": "simple", "pos": "adjective", "meaning": "単純な", "example": "The instructions are simple and clear.", "exampleJa": "指示は単純で明確です。", "level": 600}, {"word": "special", "pos": "adjective", "meaning": "特別な", "example": "Members receive a special offer this month.", "exampleJa": "会員は今月、特別な特典を受けます。", "level": 600}, {"word": "specific", "pos": "adjective", "meaning": "具体的な", "example": "Please give a specific example.", "exampleJa": "具体的な例を挙げてください。", "level": 600}, {"word": "helpful", "pos": "adjective", "meaning": "役立つ", "example": "The staff were very helpful.", "exampleJa": "スタッフはとても助けになりました。", "level": 600}, {"word": "strong", "pos": "adjective", "meaning": "強い", "example": "The company has a strong position in the market.", "exampleJa": "その会社は市場で強い立場にあります。", "level": 600}, {"word": "total", "pos": "adjective", "meaning": "合計の", "example": "The total price includes tax.", "exampleJa": "合計価格には税金が含まれています。", "level": 600}, {"word": "traditional", "pos": "adjective", "meaning": "伝統的な", "example": "The restaurant serves traditional Japanese food.", "exampleJa": "そのレストランは伝統的な日本食を提供します。", "level": 600}, {"word": "immediate", "pos": "adjective", "meaning": "即座の", "example": "We need an immediate response.", "exampleJa": "即座の回答が必要です。", "level": 600}, {"word": "individual", "pos": "adjective", "meaning": "個人の", "example": "Each individual customer has different needs.", "exampleJa": "個人の顧客それぞれに異なるニーズがあります。", "level": 600}, {"word": "industrial", "pos": "adjective", "meaning": "工業の", "example": "The factory is in an industrial area.", "exampleJa": "工場は工業地域にあります。", "level": 600}, {"word": "interested", "pos": "adjective", "meaning": "興味を持っている", "example": "She is interested in working abroad.", "exampleJa": "彼女は海外で働くことに興味を持っています。", "level": 600}, {"word": "interesting", "pos": "adjective", "meaning": "興味深い", "example": "The seminar was very interesting.", "exampleJa": "セミナーはとても興味深かったです。", "level": 600}, {"word": "international", "pos": "adjective", "meaning": "国際的な", "example": "He works for an international company.", "exampleJa": "彼は国際的な会社で働いています。", "level": 600}, {"word": "valuable", "pos": "adjective", "meaning": "貴重な", "example": "Your advice was very valuable.", "exampleJa": "あなたの助言はとても貴重でした。", "level": 600}, {"word": "late", "pos": "adjective", "meaning": "遅れた", "example": "The train was late because of snow.", "exampleJa": "電車は雪のため遅れました。", "level": 600}, {"word": "likely", "pos": "adjective", "meaning": "ありそうな", "example": "Rain is likely this afternoon.", "exampleJa": "今日の午後は雨がありそうです。", "level": 600}, {"word": "limited", "pos": "adjective", "meaning": "限られた", "example": "Seats are limited, so book early.", "exampleJa": "席は限られているので、早めに予約してください。", "level": 600}, {"word": "main", "pos": "adjective", "meaning": "主な", "example": "The main entrance is on the first floor.", "exampleJa": "主な入口は1階にあります。", "level": 600}, {"word": "major", "pos": "adjective", "meaning": "主要な", "example": "Tokyo is a major business center.", "exampleJa": "東京は主要なビジネス中心地です。", "level": 600}, {"word": "medical", "pos": "adjective", "meaning": "医療の", "example": "Medical insurance is provided by the company.", "exampleJa": "医療保険は会社から提供されます。", "level": 600}, {"word": "modern", "pos": "adjective", "meaning": "現代の", "example": "The office has modern equipment.", "exampleJa": "オフィスには現代の設備があります。", "level": 600}, {"word": "national", "pos": "adjective", "meaning": "全国の", "example": "The product is sold in national stores.", "exampleJa": "その製品は全国の店舗で売られています。", "level": 600}, {"word": "whole", "pos": "adjective", "meaning": "全体の", "example": "We spent the whole day in meetings.", "exampleJa": "私たちは1日全体を会議で過ごしました。", "level": 600}, {"word": "wide", "pos": "adjective", "meaning": "幅広い", "example": "We offer a wide range of services.", "exampleJa": "私たちは幅広いサービスを提供します。", "level": 600}, {"word": "official", "pos": "adjective", "meaning": "公式の", "example": "Please use the official form.", "exampleJa": "公式の用紙を使ってください。", "level": 600}, {"word": "original", "pos": "adjective", "meaning": "独自の", "example": "She had an original idea for the campaign.", "exampleJa": "彼女はキャンペーンについて独自の考えを持っていました。", "level": 600}, {"word": "overall", "pos": "adjective", "meaning": "全体的な", "example": "The overall result was better than expected.", "exampleJa": "全体的な結果は予想より良かったです。", "level": 600}, {"word": "particular", "pos": "adjective", "meaning": "特定の", "example": "Is there a particular color you prefer?", "exampleJa": "好む特定の色はありますか。", "level": 600}, {"word": "patient", "pos": "adjective", "meaning": "辛抱強い", "example": "Please be patient while we check your order.", "exampleJa": "注文を確認する間、辛抱強くお待ちください。", "level": 600}, {"word": "willing", "pos": "adjective", "meaning": "進んで〜する", "example": "He is willing to help new employees.", "exampleJa": "彼は進んで新入社員を手伝います。", "level": 600}, {"word": "personal", "pos": "adjective", "meaning": "個人的な", "example": "Do not use the office phone for personal calls.", "exampleJa": "個人的な電話にオフィスの電話を使わないでください。", "level": 600}, {"word": "pleasant", "pos": "adjective", "meaning": "快適な", "example": "We had a pleasant stay at the hotel.", "exampleJa": "ホテルで快適な滞在をしました。", "level": 600}, {"word": "pleased", "pos": "adjective", "meaning": "喜んでいる", "example": "We are pleased to announce the new service.", "exampleJa": "新しいサービスを発表できて喜んでいます。", "level": 600}, {"word": "popular", "pos": "adjective", "meaning": "人気のある", "example": "This restaurant is popular with tourists.", "exampleJa": "このレストランは観光客に人気があります。", "level": 600}, {"word": "positive", "pos": "adjective", "meaning": "前向きな", "example": "She has a positive attitude toward work.", "exampleJa": "彼女は仕事に対して前向きな態度を持っています。", "level": 600}, {"word": "powerful", "pos": "adjective", "meaning": "強力な", "example": "The new computer is very powerful.", "exampleJa": "新しいコンピューターはとても強力です。", "level": 600}, {"word": "present", "pos": "adjective", "meaning": "現在の", "example": "Please write your present address.", "exampleJa": "現在の住所を書いてください。", "level": 600}, {"word": "actually", "pos": "adverb", "meaning": "実際に", "example": "The price is actually lower than I thought.", "exampleJa": "価格は実際に思ったより低かったです。", "level": 600}, {"word": "quickly", "pos": "adverb", "meaning": "すぐに", "example": "Please reply quickly to this message.", "exampleJa": "このメッセージにすぐ返事をしてください。", "level": 600}, {"word": "almost", "pos": "adverb", "meaning": "ほとんど", "example": "The work is almost finished.", "exampleJa": "仕事はほとんど終わっています。", "level": 600}, {"word": "also", "pos": "adverb", "meaning": "また", "example": "She also works on Saturdays.", "exampleJa": "彼女は土曜日にも働きます。", "level": 600}, {"word": "quite", "pos": "adverb", "meaning": "かなり", "example": "The new office is quite large.", "exampleJa": "新しいオフィスはかなり大きいです。", "level": 600}, {"word": "around", "pos": "adverb", "meaning": "約", "example": "The meeting will last around one hour.", "exampleJa": "会議は約1時間続くでしょう。", "level": 600}, {"word": "rather", "pos": "adverb", "meaning": "むしろ", "example": "I would rather take the train than drive.", "exampleJa": "運転するよりむしろ電車に乗りたいです。", "level": 600}, {"word": "really", "pos": "adverb", "meaning": "本当に", "example": "Thank you, I really appreciate your help.", "exampleJa": "ありがとうございます。あなたの助けに本当に感謝します。", "level": 600}, {"word": "basically", "pos": "adverb", "meaning": "基本的には", "example": "The two plans are basically the same.", "exampleJa": "2つの計画は基本的には同じです。", "level": 600}, {"word": "certainly", "pos": "adverb", "meaning": "確かに", "example": "This will certainly improve our service.", "exampleJa": "これは確かに私たちのサービスを改善するでしょう。", "level": 600}, {"word": "clearly", "pos": "adverb", "meaning": "明確に", "example": "Please speak clearly during the presentation.", "exampleJa": "プレゼンテーション中は明確に話してください。", "level": 600}, {"word": "completely", "pos": "adverb", "meaning": "完全に", "example": "The room was completely renovated.", "exampleJa": "部屋は完全に改装されました。", "level": 600}, {"word": "easily", "pos": "adverb", "meaning": "簡単に", "example": "You can easily book online.", "exampleJa": "オンラインで簡単に予約できます。", "level": 600}, {"word": "either", "pos": "adverb", "meaning": "〜もまた（否定文で）", "example": "I do not like coffee, and I do not like tea either.", "exampleJa": "私はコーヒーが好きではなく、お茶もまた好きではありません。", "level": 600}, {"word": "safely", "pos": "adverb", "meaning": "安全に", "example": "Please drive safely in the rain.", "exampleJa": "雨の中では安全に運転してください。", "level": 600}, {"word": "enough", "pos": "adverb", "meaning": "十分に", "example": "The room is large enough for twenty people.", "exampleJa": "部屋は20人が入るのに十分に大きいです。", "level": 600}, {"word": "entirely", "pos": "adverb", "meaning": "完全に", "example": "I entirely agree with your opinion.", "exampleJa": "あなたの意見に完全に同意します。", "level": 600}, {"word": "exactly", "pos": "adverb", "meaning": "ちょうど", "example": "The meeting starts at exactly ten.", "exampleJa": "会議はちょうど10時に始まります。", "level": 600}, {"word": "extremely", "pos": "adverb", "meaning": "非常に", "example": "The new product is extremely popular.", "exampleJa": "新製品は非常に人気があります。", "level": 600}, {"word": "fairly", "pos": "adverb", "meaning": "かなり", "example": "The test was fairly easy.", "exampleJa": "テストはかなり簡単でした。", "level": 600}, {"word": "seriously", "pos": "adverb", "meaning": "真剣に", "example": "We take customer complaints seriously.", "exampleJa": "顧客の苦情を真剣に受け止めます。", "level": 600}, {"word": "fortunately", "pos": "adverb", "meaning": "幸運にも", "example": "Fortunately, the train arrived on time.", "exampleJa": "幸運にも電車は時間どおりに到着しました。", "level": 600}, {"word": "fully", "pos": "adverb", "meaning": "十分に", "example": "I fully understand your concern.", "exampleJa": "あなたの心配を十分に理解しています。", "level": 600}, {"word": "generally", "pos": "adverb", "meaning": "一般的に", "example": "Prices are generally lower online.", "exampleJa": "価格は一般的にオンラインの方が低いです。", "level": 600}, {"word": "hardly", "pos": "adverb", "meaning": "ほとんど〜ない", "example": "We hardly ever receive complaints.", "exampleJa": "私たちはほとんど苦情を受けることがありません。", "level": 600}, {"word": "highly", "pos": "adverb", "meaning": "非常に", "example": "This hotel is highly recommended.", "exampleJa": "このホテルは非常に推薦されています。", "level": 600}, {"word": "however", "pos": "adverb", "meaning": "しかしながら", "example": "The price is high; however, the quality is excellent.", "exampleJa": "価格は高いです。しかしながら、品質は優れています。", "level": 600}, {"word": "indeed", "pos": "adverb", "meaning": "本当に", "example": "It was indeed a successful event.", "exampleJa": "それは本当に成功した行事でした。", "level": 600}, {"word": "instead", "pos": "adverb", "meaning": "代わりに", "example": "We will meet online instead of in person.", "exampleJa": "対面の代わりにオンラインで会います。", "level": 600}, {"word": "shortly", "pos": "adverb", "meaning": "まもなく", "example": "The manager will arrive shortly.", "exampleJa": "マネージャーはまもなく到着します。", "level": 600}, {"word": "successfully", "pos": "adverb", "meaning": "成功して", "example": "The project was successfully completed.", "exampleJa": "プロジェクトは成功して完了しました。", "level": 600}, {"word": "simply", "pos": "adverb", "meaning": "単に", "example": "Simply fill out the form and send it.", "exampleJa": "単に用紙に記入して送ってください。", "level": 600}, {"word": "mainly", "pos": "adverb", "meaning": "主に", "example": "Our customers are mainly small businesses.", "exampleJa": "顧客は主に小規模事業です。", "level": 600}, {"word": "mostly", "pos": "adverb", "meaning": "大部分は", "example": "The staff are mostly young.", "exampleJa": "スタッフの大部分は若いです。", "level": 600}, {"word": "nearly", "pos": "adverb", "meaning": "ほとんど", "example": "Nearly all employees attended the meeting.", "exampleJa": "ほとんどすべての従業員が会議に参加しました。", "level": 600}, {"word": "never", "pos": "adverb", "meaning": "決して〜ない", "example": "We never share customer information.", "exampleJa": "顧客情報を決して共有しません。", "level": 600}, {"word": "normally", "pos": "adverb", "meaning": "通常は", "example": "The office normally opens at nine.", "exampleJa": "オフィスは通常は9時に開きます。", "level": 600}, {"word": "often", "pos": "adverb", "meaning": "しばしば", "example": "He often travels for work.", "exampleJa": "彼はしばしば仕事で旅行します。", "level": 600}, {"word": "sometimes", "pos": "adverb", "meaning": "時々", "example": "We sometimes work from home.", "exampleJa": "私たちは時々在宅で働きます。", "level": 600}, {"word": "otherwise", "pos": "adverb", "meaning": "さもなければ", "example": "Book early; otherwise, seats may sell out.", "exampleJa": "早めに予約してください。さもなければ席が売り切れるかもしれません。", "level": 600}, {"word": "particularly", "pos": "adverb", "meaning": "特に", "example": "I particularly like the design of this bag.", "exampleJa": "このバッグのデザインが特に好きです。", "level": 600}, {"word": "together", "pos": "adverb", "meaning": "一緒に", "example": "Let us work together on this project.", "exampleJa": "このプロジェクトで一緒に働きましょう。", "level": 600}, {"word": "still", "pos": "adverb", "meaning": "まだ", "example": "We are still waiting for a reply.", "exampleJa": "私たちはまだ返事を待っています。", "level": 600}, {"word": "personally", "pos": "adverb", "meaning": "個人的に", "example": "I personally think this plan will work.", "exampleJa": "個人的にこの計画はうまくいくと思います。", "level": 600}, {"word": "unfortunately", "pos": "adverb", "meaning": "残念ながら", "example": "Unfortunately, the event was canceled.", "exampleJa": "残念ながら行事は中止されました。", "level": 600}, {"example": "The acquisition of the smaller firm was completed in March.", "exampleJa": "その小規模企業の買収は3月に完了しました。", "meaning": "買収、取得", "pos": "noun", "word": "acquisition", "level": 730}, {"example": "The committee approved an amendment to the contract.", "exampleJa": "委員会は契約の修正を承認しました。", "meaning": "改正、修正", "pos": "noun", "word": "amendment", "level": 730}, {"example": "Each applicant must submit a resume by Friday.", "exampleJa": "各応募者は金曜日までに履歴書を提出しなければなりません。", "meaning": "応募者", "pos": "noun", "word": "applicant", "level": 730}, {"example": "The company offers a bonus as an incentive for meeting sales targets.", "exampleJa": "その会社は売上目標達成の奨励金としてボーナスを支給しています。", "meaning": "奨励金、動機付け", "pos": "noun", "word": "incentive", "level": 730}, {"example": "The building is the company's most valuable asset.", "exampleJa": "その建物は会社にとって最も価値のある資産です。", "meaning": "資産", "pos": "noun", "word": "asset", "level": 730}, {"example": "An external audit will begin next week.", "exampleJa": "外部監査が来週始まります。", "meaning": "監査", "pos": "noun", "word": "audit", "level": 730}, {"example": "The retailer filed for bankruptcy last year.", "exampleJa": "その小売業者は昨年破産を申請しました。", "meaning": "破産", "pos": "noun", "word": "bankruptcy", "level": 730}, {"example": "Please send me a brochure about your services.", "exampleJa": "貴社のサービスに関するパンフレットを送ってください。", "meaning": "パンフレット", "pos": "noun", "word": "brochure", "level": 730}, {"example": "The job offers generous compensation and benefits.", "exampleJa": "その仕事は手厚い報酬と福利厚生を提供しています。", "meaning": "報酬、補償", "pos": "noun", "word": "compensation", "level": 730}, {"example": "All staff must complete compliance training.", "exampleJa": "全職員は法令遵守研修を修了しなければなりません。", "meaning": "法令遵守", "pos": "noun", "word": "compliance", "level": 730}, {"example": "We offer a free consultation for new clients.", "exampleJa": "新規顧客向けに無料相談を提供しています。", "meaning": "相談、協議", "pos": "noun", "word": "consultation", "level": 730}, {"example": "She made a significant contribution to the project.", "exampleJa": "彼女はそのプロジェクトに大きく貢献しました。", "meaning": "貢献", "pos": "noun", "word": "contribution", "level": 730}, {"example": "The firm reported a deficit for the second quarter.", "exampleJa": "その会社は第2四半期の赤字を報告しました。", "meaning": "赤字", "pos": "noun", "word": "deficit", "level": 730}, {"example": "A delegation from Canada visited our factory.", "exampleJa": "カナダからの代表団が私たちの工場を訪れました。", "meaning": "代表団", "pos": "noun", "word": "delegation", "level": 730}, {"example": "Depreciation reduced the value of the equipment.", "exampleJa": "減価償却によりその設備の価値が下がりました。", "meaning": "減価償却", "pos": "noun", "word": "depreciation", "level": 730}, {"example": "Shareholders will receive a dividend in June.", "exampleJa": "株主は6月に配当を受け取ります。", "meaning": "配当", "pos": "noun", "word": "dividend", "level": 730}, {"example": "Please check your eligibility for the discount.", "exampleJa": "割引の対象資格をご確認ください。", "meaning": "資格、適格性", "pos": "noun", "word": "eligibility", "level": 730}, {"example": "We need to reduce expenditure this year.", "exampleJa": "今年は支出を削減する必要があります。", "meaning": "支出", "pos": "noun", "word": "expenditure", "level": 730}, {"example": "This printer comes with a two-year warranty.", "exampleJa": "このプリンターには2年間の保証が付いています。", "meaning": "保証（書）", "pos": "noun", "word": "warranty", "level": 730}, {"example": "We check inventory at the end of each month.", "exampleJa": "毎月末に在庫を確認します。", "meaning": "在庫", "pos": "noun", "word": "inventory", "level": 730}, {"example": "The company accepted liability for the damage.", "exampleJa": "その会社は損害に対する責任を認めました。", "meaning": "負債、責任", "pos": "noun", "word": "liability", "level": 730}, {"example": "All merchandise must be inspected before shipping.", "exampleJa": "すべての商品は出荷前に検査しなければなりません。", "meaning": "商品", "pos": "noun", "word": "merchandise", "level": 730}, {"example": "The negotiation lasted for three hours.", "exampleJa": "交渉は3時間続きました。", "meaning": "交渉", "pos": "noun", "word": "negotiation", "level": 730}, {"example": "Employers have an obligation to ensure safety.", "exampleJa": "雇用主には安全を確保する義務があります。", "meaning": "義務", "pos": "noun", "word": "obligation", "level": 730}, {"example": "Moving online helped cut overhead costs.", "exampleJa": "オンライン化により間接費を削減できました。", "meaning": "間接費、経費", "pos": "noun", "word": "overhead", "level": 730}, {"example": "He received a promotion after two years.", "exampleJa": "彼は2年後に昇進しました。", "meaning": "昇進", "pos": "noun", "word": "promotion", "level": 730}, {"example": "Revenue increased by ten percent last year.", "exampleJa": "昨年、収益は10パーセント増加しました。", "meaning": "収益、収入", "pos": "noun", "word": "revenue", "level": 730}, {"example": "There is a shortage of skilled workers.", "exampleJa": "熟練労働者が不足しています。", "meaning": "不足", "pos": "noun", "word": "shortage", "level": 730}, {"example": "The project received a government subsidy.", "exampleJa": "そのプロジェクトは政府の補助金を受けました。", "meaning": "補助金", "pos": "noun", "word": "subsidy", "level": 730}, {"example": "High turnover is a problem in this department.", "exampleJa": "高い離職率がこの部署の問題です。", "meaning": "離職率", "pos": "noun", "word": "turnover", "level": 730}, {"example": "We will allocate more funds to marketing.", "exampleJa": "マーケティングにより多くの資金を割り当てます。", "meaning": "割り当てる", "pos": "verb", "word": "allocate", "level": 730}, {"example": "We anticipate strong demand this summer.", "exampleJa": "今年の夏は強い需要を見込んでいます。", "meaning": "予想する、見込む", "pos": "verb", "word": "anticipate", "level": 730}, {"example": "The manager approved my vacation request.", "exampleJa": "上司は私の休暇申請を承認しました。", "meaning": "承認する", "pos": "verb", "word": "approve", "level": 730}, {"example": "We need to assess the risks carefully.", "exampleJa": "リスクを慎重に評価する必要があります。", "meaning": "評価する", "pos": "verb", "word": "assess", "level": 730}, {"example": "Please assign this task to a senior staff member.", "exampleJa": "この業務を上級職員に割り当ててください。", "meaning": "割り当てる、任命する", "pos": "verb", "word": "assign", "level": 730}, {"example": "Only the director can authorize this payment.", "exampleJa": "この支払いを許可できるのは取締役だけです。", "meaning": "許可する、権限を与える", "pos": "verb", "word": "authorize", "level": 730}, {"example": "Our teams collaborate on product design.", "exampleJa": "私たちのチームは製品デザインで協力しています。", "meaning": "協力する", "pos": "verb", "word": "collaborate", "level": 730}, {"example": "The airline will compensate passengers for the delay.", "exampleJa": "航空会社は遅延について乗客に補償します。", "meaning": "補償する", "pos": "verb", "word": "compensate", "level": 730}, {"example": "All products must comply with safety standards.", "exampleJa": "すべての製品は安全基準を遵守しなければなりません。", "meaning": "従う、遵守する", "pos": "verb", "word": "comply", "level": 730}, {"example": "The firm will consolidate its two offices.", "exampleJa": "その会社は2つの事務所を統合します。", "meaning": "統合する", "pos": "verb", "word": "consolidate", "level": 730}, {"example": "Everyone can contribute to reducing waste.", "exampleJa": "誰もが廃棄物削減に貢献できます。", "meaning": "貢献する", "pos": "verb", "word": "contribute", "level": 730}, {"example": "Good managers delegate tasks to their teams.", "exampleJa": "優れた管理職は業務をチームに委任します。", "meaning": "委任する", "pos": "verb", "word": "delegate", "level": 730}, {"example": "She will demonstrate the new software tomorrow.", "exampleJa": "彼女は明日新しいソフトウェアを実演します。", "meaning": "実演する、示す", "pos": "verb", "word": "demonstrate", "level": 730}, {"example": "We distribute our products across Asia.", "exampleJa": "私たちは製品をアジア全域に流通させています。", "meaning": "配布する、流通させる", "pos": "verb", "word": "distribute", "level": 730}, {"example": "This system will eliminate unnecessary paperwork.", "exampleJa": "このシステムは不要な書類作業をなくします。", "meaning": "排除する、取り除く", "pos": "verb", "word": "eliminate", "level": 730}, {"example": "We estimate the cost at five thousand dollars.", "exampleJa": "費用は5千ドルと見積もっています。", "meaning": "見積もる", "pos": "verb", "word": "estimate", "level": 730}, {"example": "Sales exceeded our expectations this month.", "exampleJa": "今月の売上は予想を超えました。", "meaning": "超える", "pos": "verb", "word": "exceed", "level": 730}, {"example": "The company will implement a new policy.", "exampleJa": "その会社は新しい方針を実施します。", "meaning": "実施する", "pos": "verb", "word": "implement", "level": 730}, {"example": "Late payments may incur additional fees.", "exampleJa": "支払いが遅れると追加料金が発生する場合があります。", "meaning": "負う、招く", "pos": "verb", "word": "incur", "level": 730}, {"example": "We are negotiating a new contract with the supplier.", "exampleJa": "仕入先と新しい契約について交渉しています。", "meaning": "交渉する", "pos": "verb", "word": "negotiate", "level": 730}, {"example": "You must obtain permission before entering.", "exampleJa": "入る前に許可を得なければなりません。", "meaning": "得る、入手する", "pos": "verb", "word": "obtain", "level": 730}, {"example": "Do not overlook the details in the report.", "exampleJa": "報告書の詳細を見落とさないでください。", "meaning": "見落とす", "pos": "verb", "word": "overlook", "level": 730}, {"example": "We postponed the meeting until next Monday.", "exampleJa": "会議を来週の月曜日まで延期しました。", "meaning": "延期する", "pos": "verb", "word": "postpone", "level": 730}, {"example": "Please prioritize urgent customer requests.", "exampleJa": "緊急の顧客要望を優先してください。", "meaning": "優先する", "pos": "verb", "word": "prioritize", "level": 730}, {"example": "The company will reimburse your travel expenses.", "exampleJa": "会社があなたの旅費を弁済します。", "meaning": "払い戻す、弁済する", "pos": "verb", "word": "reimburse", "level": 730}, {"example": "Our headquarters will relocate to Osaka.", "exampleJa": "本社は大阪へ移転します。", "meaning": "移転する", "pos": "verb", "word": "relocate", "level": 730}, {"example": "He decided to resign from his position.", "exampleJa": "彼は職を辞することに決めました。", "meaning": "辞職する", "pos": "verb", "word": "resign", "level": 730}, {"example": "Access to this area is restricted to staff.", "exampleJa": "この区域への立ち入りは職員に制限されています。", "meaning": "制限する", "pos": "verb", "word": "restrict", "level": 730}, {"example": "She supervises a team of ten people.", "exampleJa": "彼女は10人のチームを監督しています。", "meaning": "監督する", "pos": "verb", "word": "supervise", "level": 730}, {"example": "All new employees undergo training.", "exampleJa": "新入社員は全員研修を受けます。", "meaning": "受ける、経験する", "pos": "verb", "word": "undergo", "level": 730}, {"example": "We have adequate time to finish the report.", "exampleJa": "報告書を終えるのに十分な時間があります。", "meaning": "十分な、適切な", "pos": "adjective", "word": "adequate", "level": 730}, {"example": "This hotel offers affordable rooms for business travelers.", "exampleJa": "このホテルは出張者に手頃な価格の部屋を提供しています。", "meaning": "手頃な価格の", "pos": "adjective", "word": "affordable", "level": 730}, {"example": "We need a competitive price to win the contract.", "exampleJa": "契約を獲得するには競争力のある価格が必要です。", "meaning": "競争力のある", "pos": "adjective", "word": "competitive", "level": 730}, {"example": "This discount is applicable to all items.", "exampleJa": "この割引はすべての商品に適用できます。", "meaning": "適用できる、該当する", "pos": "adjective", "word": "applicable", "level": 730}, {"example": "The approximate cost is two hundred dollars.", "exampleJa": "おおよその費用は200ドルです。", "meaning": "おおよその", "pos": "adjective", "word": "approximate", "level": 730}, {"example": "The new chairs are made of durable materials.", "exampleJa": "新しい椅子は耐久性のある素材で作られています。", "meaning": "耐久性のある", "pos": "adjective", "word": "durable", "level": 730}, {"example": "We conducted a comprehensive review of the system.", "exampleJa": "システムの包括的な見直しを行いました。", "meaning": "包括的な", "pos": "adjective", "word": "comprehensive", "level": 730}, {"example": "This document contains confidential information.", "exampleJa": "この文書には機密情報が含まれています。", "meaning": "機密の", "pos": "adjective", "word": "confidential", "level": 730}, {"example": "Sales rose for three consecutive months.", "exampleJa": "売上は3か月連続で増加しました。", "meaning": "連続した", "pos": "adjective", "word": "consecutive", "level": 730}, {"example": "The project required considerable effort.", "exampleJa": "そのプロジェクトにはかなりの努力が必要でした。", "meaning": "かなりの", "pos": "adjective", "word": "considerable", "level": 730}, {"example": "Only full-time staff are eligible for the bonus.", "exampleJa": "常勤職員のみがボーナスの資格があります。", "meaning": "資格のある", "pos": "adjective", "word": "eligible", "level": 730}, {"example": "Good communication is essential for teamwork.", "exampleJa": "良好なコミュニケーションはチームワークに不可欠です。", "meaning": "不可欠な", "pos": "adjective", "word": "essential", "level": 730}, {"example": "She has extensive experience in marketing.", "exampleJa": "彼女はマーケティングで広範囲な経験を持っています。", "meaning": "広範囲にわたる", "pos": "adjective", "word": "extensive", "level": 730}, {"example": "Is it feasible to finish by Friday?", "exampleJa": "金曜日までに終えることは実行可能ですか。", "meaning": "実行可能な", "pos": "adjective", "word": "feasible", "level": 730}, {"example": "Attendance at the training is mandatory.", "exampleJa": "その研修への出席は必須です。", "meaning": "義務的な、必須の", "pos": "adjective", "word": "mandatory", "level": 730}, {"example": "Preliminary results look very promising.", "exampleJa": "予備的な結果はとても有望に見えます。", "meaning": "予備の、事前の", "pos": "adjective", "word": "preliminary", "level": 730}, {"example": "Prior approval is required for overtime.", "exampleJa": "残業には事前の承認が必要です。", "meaning": "事前の、以前の", "pos": "adjective", "word": "prior", "level": 730}, {"example": "The new service has become highly profitable.", "exampleJa": "新しいサービスは高い収益性を上げるようになりました。", "meaning": "収益性のある、儲かる", "pos": "adjective", "word": "profitable", "level": 730}, {"example": "We met with prospective clients yesterday.", "exampleJa": "昨日、見込み客と面会しました。", "meaning": "見込みのある、将来の", "pos": "adjective", "word": "prospective", "level": 730}, {"example": "He was reluctant to accept the offer.", "exampleJa": "彼はその申し出を受けることに気が進みませんでした。", "meaning": "気が進まない", "pos": "adjective", "word": "reluctant", "level": 730}, {"example": "They returned to their respective offices.", "exampleJa": "彼らはそれぞれの事務所に戻りました。", "meaning": "それぞれの", "pos": "adjective", "word": "respective", "level": 730}, {"example": "There was a significant increase in demand.", "exampleJa": "需要にかなりの増加がありました。", "meaning": "重要な、かなりの", "pos": "adjective", "word": "significant", "level": 730}, {"example": "We made substantial progress this quarter.", "exampleJa": "今四半期は相当な進展がありました。", "meaning": "相当な、実質的な", "pos": "adjective", "word": "substantial", "level": 730}, {"example": "The tentative schedule is subject to change.", "exampleJa": "仮のスケジュールは変更される可能性があります。", "meaning": "仮の、暫定的な", "pos": "adjective", "word": "tentative", "level": 730}, {"example": "Your ticket is valid for thirty days.", "exampleJa": "あなたのチケットは30日間有効です。", "meaning": "有効な", "pos": "adjective", "word": "valid", "level": 730}, {"example": "Demand rose, and prices were adjusted accordingly.", "exampleJa": "需要が増えたため、価格はそれに応じて調整されました。", "meaning": "それに応じて、したがって", "pos": "adverb", "word": "accordingly", "level": 730}, {"example": "Production costs have increased substantially this year.", "exampleJa": "今年、生産コストは大幅に増加しました。", "meaning": "大幅に、実質的に", "pos": "adverb", "word": "substantially", "level": 730}, {"example": "Costs have increased considerably this year.", "exampleJa": "今年、費用はかなり増加しました。", "meaning": "かなり", "pos": "adverb", "word": "considerably", "level": 730}, {"example": "He joined as an intern and subsequently became a manager.", "exampleJa": "彼はインターンとして入社し、その後マネージャーになりました。", "meaning": "その後、後になって", "pos": "adverb", "word": "subsequently", "level": 730}, {"example": "She communicates effectively with clients.", "exampleJa": "彼女は顧客と効果的にコミュニケーションを取ります。", "meaning": "効果的に", "pos": "adverb", "word": "effectively", "level": 730}, {"example": "This product is sold exclusively online.", "exampleJa": "この製品はオンラインでのみ独占販売されています。", "meaning": "独占的に、もっぱら", "pos": "adverb", "word": "exclusively", "level": 730}, {"example": "Sales have gradually recovered since last spring.", "exampleJa": "売上は昨春から徐々に回復しています。", "meaning": "徐々に、次第に", "pos": "adverb", "word": "gradually", "level": 730}, {"example": "You can pay by card, or alternatively in cash.", "exampleJa": "カードで支払えます。あるいは現金でも構いません。", "meaning": "あるいは、代わりに", "pos": "adverb", "word": "alternatively", "level": 730}, {"example": "The plan was initially rejected by the board.", "exampleJa": "その計画は当初、取締役会に却下されました。", "meaning": "最初に、当初", "pos": "adverb", "word": "initially", "level": 730}, {"example": "Meanwhile, the team prepared the presentation.", "exampleJa": "その間に、チームはプレゼンテーションを準備しました。", "meaning": "その間に、一方で", "pos": "adverb", "word": "meanwhile", "level": 730}, {"example": "We occasionally hold meetings online.", "exampleJa": "私たちは時々オンラインで会議を開きます。", "meaning": "時々", "pos": "adverb", "word": "occasionally", "level": 730}, {"example": "Please state precisely what you need.", "exampleJa": "必要なものを正確に述べてください。", "meaning": "正確に", "pos": "adverb", "word": "precisely", "level": 730}, {"example": "She previously worked for a bank.", "exampleJa": "彼女は以前銀行で働いていました。", "meaning": "以前に", "pos": "adverb", "word": "previously", "level": 730}, {"example": "We will respond promptly to your inquiry.", "exampleJa": "お問い合わせに迅速に対応します。", "meaning": "迅速に、すぐに", "pos": "adverb", "word": "promptly", "level": 730}, {"example": "The project will cost roughly ten thousand dollars.", "exampleJa": "そのプロジェクトにはおよそ1万ドルかかります。", "meaning": "およそ、大まかに", "pos": "adverb", "word": "roughly", "level": 730}, {"word": "analysis", "pos": "noun", "meaning": "分析", "example": "Our analysis shows that online sales grew in June.", "exampleJa": "私たちの分析では、6月にオンライン販売が伸びたことが分かります。", "level": 730}, {"word": "approval", "pos": "noun", "meaning": "承認", "example": "We need the director's approval before signing the lease.", "exampleJa": "賃貸契約に署名する前に、部長の承認が必要です。", "level": 730}, {"word": "commission", "pos": "noun", "meaning": "手数料", "example": "The agency charges a commission on every ticket sold.", "exampleJa": "その代理店は販売されたチケットごとに手数料を取ります。", "level": 730}, {"word": "competitor", "pos": "noun", "meaning": "競合他社", "example": "Our main competitor lowered its prices last week.", "exampleJa": "主な競合他社は先週価格を引き下げました。", "level": 730}, {"word": "consumer", "pos": "noun", "meaning": "消費者", "example": "Consumer demand for electric cars continues to rise.", "exampleJa": "電気自動車に対する消費者の需要は上がり続けています。", "level": 730}, {"word": "contract", "pos": "noun", "meaning": "契約", "example": "Both parties signed the contract yesterday.", "exampleJa": "両当事者は昨日契約に署名しました。", "level": 730}, {"word": "corporation", "pos": "noun", "meaning": "企業", "example": "The corporation operates stores in twelve countries.", "exampleJa": "その企業は12か国で店舗を運営しています。", "level": 730}, {"word": "correspondence", "pos": "noun", "meaning": "書簡、連絡", "example": "Please keep all correspondence with the client.", "exampleJa": "顧客とのすべての連絡記録を保管してください。", "level": 730}, {"word": "deposit", "pos": "noun", "meaning": "保証金", "example": "Guests must pay a deposit when booking the hall.", "exampleJa": "ホールを予約する際、利用者は保証金を払わなければなりません。", "level": 730}, {"word": "evaluation", "pos": "noun", "meaning": "評価", "example": "The annual evaluation will take place next month.", "exampleJa": "年次評価は来月行われます。", "level": 730}, {"word": "executive", "pos": "noun", "meaning": "幹部", "example": "A senior executive will announce the new plan.", "exampleJa": "上級幹部が新しい計画を発表します。", "level": 730}, {"word": "exhibition", "pos": "noun", "meaning": "展示会", "example": "Our products attracted attention at the exhibition.", "exampleJa": "私たちの製品は展示会で注目を集めました。", "level": 730}, {"word": "expansion", "pos": "noun", "meaning": "拡大", "example": "The expansion of the factory created new jobs.", "exampleJa": "工場の拡大により新たな雇用が生まれました。", "level": 730}, {"word": "investment", "pos": "noun", "meaning": "投資", "example": "The investment should improve our delivery network.", "exampleJa": "その投資により配送網が改善されるはずです。", "level": 730}, {"word": "maintenance", "pos": "noun", "meaning": "保守", "example": "Regular maintenance keeps the machines running safely.", "exampleJa": "定期的な保守により機械は安全に稼働します。", "level": 730}, {"word": "manufacturer", "pos": "noun", "meaning": "製造業者", "example": "The manufacturer recalled the faulty batteries.", "exampleJa": "製造業者は欠陥のある電池を回収しました。", "level": 730}, {"word": "membership", "pos": "noun", "meaning": "会員資格", "example": "Your membership expires at the end of March.", "exampleJa": "あなたの会員資格は3月末で切れます。", "level": 730}, {"word": "operation", "pos": "noun", "meaning": "運営", "example": "The new manager oversees daily operation of the store.", "exampleJa": "新しい店長は店舗の日常運営を監督しています。", "level": 730}, {"word": "passenger", "pos": "noun", "meaning": "乗客", "example": "Each passenger may carry one suitcase for free.", "exampleJa": "各乗客はスーツケース1個を無料で預けられます。", "level": 730}, {"word": "performance", "pos": "noun", "meaning": "業績", "example": "Sales performance improved in the second quarter.", "exampleJa": "第2四半期に営業業績が改善しました。", "level": 730}, {"word": "procedure", "pos": "noun", "meaning": "手順", "example": "Follow the safety procedure during the inspection.", "exampleJa": "点検中は安全手順に従ってください。", "level": 730}, {"word": "profit", "pos": "noun", "meaning": "利益", "example": "The company earned a profit despite higher costs.", "exampleJa": "コストが上がったにもかかわらず、会社は利益を上げました。", "level": 730}, {"word": "qualification", "pos": "noun", "meaning": "資格", "example": "A driver's license is a required qualification.", "exampleJa": "運転免許は必須の資格です。", "level": 730}, {"word": "quarter", "pos": "noun", "meaning": "四半期", "example": "Revenue rose in the first quarter of the year.", "exampleJa": "今年の第1四半期に売上が伸びました。", "level": 730}, {"word": "recommendation", "pos": "noun", "meaning": "提案、推薦", "example": "The consultant made several useful recommendations.", "exampleJa": "コンサルタントはいくつか有益な提案をしました。", "level": 730}, {"word": "refund", "pos": "noun", "meaning": "返金", "example": "Customers can request a refund within fourteen days.", "exampleJa": "顧客は14日以内に返金を請求できます。", "level": 730}, {"word": "regulation", "pos": "noun", "meaning": "規制", "example": "A new regulation limits factory emissions.", "exampleJa": "新しい規制により工場の排出が制限されます。", "level": 730}, {"word": "replacement", "pos": "noun", "meaning": "交換品、後任", "example": "We sent a replacement for the damaged monitor.", "exampleJa": "破損したモニターの交換品を送りました。", "level": 730}, {"word": "requirement", "pos": "noun", "meaning": "要件", "example": "Meeting the deadline is a key requirement.", "exampleJa": "締切を守ることは重要な要件です。", "level": 730}, {"word": "resident", "pos": "noun", "meaning": "住民", "example": "Local residents opposed the parking plan.", "exampleJa": "地元住民は駐車場計画に反対しました。", "level": 730}, {"word": "resource", "pos": "noun", "meaning": "資源", "example": "Time is a valuable resource for every team.", "exampleJa": "時間はどのチームにとっても貴重な資源です。", "level": 730}, {"word": "retail", "pos": "noun", "meaning": "小売", "example": "Retail sales fell during the rainy season.", "exampleJa": "雨季に小売売上は落ちました。", "level": 730}, {"word": "retirement", "pos": "noun", "meaning": "退職", "example": "She plans to travel after her retirement.", "exampleJa": "彼女は退職後に旅行する予定です。", "level": 730}, {"word": "sample", "pos": "noun", "meaning": "見本", "example": "We mailed a sample of the fabric to the client.", "exampleJa": "生地の見本を顧客に郵送しました。", "level": 730}, {"word": "solution", "pos": "noun", "meaning": "解決策", "example": "The team found a practical solution to the delay.", "exampleJa": "チームは遅延に対する実用的な解決策を見つけました。", "level": 730}, {"word": "statement", "pos": "noun", "meaning": "明細書", "example": "Check your bank statement for the transfer.", "exampleJa": "振込については銀行の明細書を確認してください。", "level": 730}, {"word": "storage", "pos": "noun", "meaning": "保管", "example": "Extra storage space is available on the second floor.", "exampleJa": "2階に追加の保管スペースがあります。", "level": 730}, {"word": "strategy", "pos": "noun", "meaning": "戦略", "example": "Our marketing strategy focuses on young families.", "exampleJa": "私たちのマーケティング戦略は若い家族に重点を置いています。", "level": 730}, {"word": "target", "pos": "noun", "meaning": "目標", "example": "The sales team reached its monthly target.", "exampleJa": "営業チームは月間目標を達成しました。", "level": 730}, {"word": "transportation", "pos": "noun", "meaning": "輸送", "example": "Transportation costs have risen this year.", "exampleJa": "今年は輸送コストが上がっています。", "level": 730}, {"word": "vacancy", "pos": "noun", "meaning": "空き", "example": "There is a vacancy in the accounting department.", "exampleJa": "経理部に空きがあります。", "level": 730}, {"word": "vendor", "pos": "noun", "meaning": "業者", "example": "We selected a vendor for office supplies.", "exampleJa": "事務用品の業者を選定しました。", "level": 730}, {"word": "venue", "pos": "noun", "meaning": "会場", "example": "The venue can hold three hundred guests.", "exampleJa": "会場は300人の来客を収容できます。", "level": 730}, {"word": "acknowledge", "pos": "verb", "meaning": "受領を知らせる", "example": "Please acknowledge receipt of this email.", "exampleJa": "このメールの受領をお知らせください。", "level": 730}, {"word": "adapt", "pos": "verb", "meaning": "適応する", "example": "Employees quickly adapted to the new system.", "exampleJa": "従業員は新しいシステムにすぐ適応しました。", "level": 730}, {"word": "assume", "pos": "verb", "meaning": "想定する", "example": "Do not assume that every customer wants a discount.", "exampleJa": "すべての顧客が割引を望むと想定しないでください。", "level": 730}, {"word": "attach", "pos": "verb", "meaning": "添付する", "example": "Attach the invoice to your message.", "exampleJa": "請求書をメッセージに添付してください。", "level": 730}, {"word": "attempt", "pos": "verb", "meaning": "試みる", "example": "The company will attempt to reduce waste.", "exampleJa": "会社は廃棄物の削減を試みます。", "level": 730}, {"word": "attract", "pos": "verb", "meaning": "引きつける", "example": "The low price attracted many first-time buyers.", "exampleJa": "低価格が多くの新規購入者を引きつけました。", "level": 730}, {"word": "calculate", "pos": "verb", "meaning": "計算する", "example": "Calculate the total cost before ordering.", "exampleJa": "注文前に総費用を計算してください。", "level": 730}, {"word": "claim", "pos": "verb", "meaning": "請求する", "example": "You can claim travel expenses after the trip.", "exampleJa": "出張後に旅費を請求できます。", "level": 730}, {"word": "clarify", "pos": "verb", "meaning": "明確にする", "example": "The manager clarified the new rules.", "exampleJa": "マネージャーは新しい規則を明確にしました。", "level": 730}, {"word": "combine", "pos": "verb", "meaning": "組み合わせる", "example": "Combine the two reports into one file.", "exampleJa": "2つの報告書を1つのファイルにまとめてください。", "level": 730}, {"word": "compete", "pos": "verb", "meaning": "競争する", "example": "Small shops compete with large chains.", "exampleJa": "小さな店は大手チェーンと競争しています。", "level": 730}, {"word": "concentrate", "pos": "verb", "meaning": "集中する", "example": "Please concentrate on finishing the proposal.", "exampleJa": "提案書を仕上げることに集中してください。", "level": 730}, {"word": "conduct", "pos": "verb", "meaning": "実施する", "example": "We conduct a survey every spring.", "exampleJa": "毎春アンケートを実施しています。", "level": 730}, {"word": "consult", "pos": "verb", "meaning": "相談する", "example": "Consult your supervisor before changing the schedule.", "exampleJa": "予定を変更する前に上司に相談してください。", "level": 730}, {"word": "coordinate", "pos": "verb", "meaning": "調整する", "example": "She coordinates deliveries with the warehouse.", "exampleJa": "彼女は倉庫と配送を調整しています。", "level": 730}, {"word": "decline", "pos": "verb", "meaning": "減少する", "example": "Profits declined during the winter months.", "exampleJa": "冬の間、利益は減少しました。", "level": 730}, {"word": "delay", "pos": "verb", "meaning": "遅らせる", "example": "Bad weather delayed the flight by an hour.", "exampleJa": "悪天候により飛行機は1時間遅れました。", "level": 730}, {"word": "depend", "pos": "verb", "meaning": "依存する", "example": "Our success depends on customer trust.", "exampleJa": "私たちの成功は顧客の信頼に依存しています。", "level": 730}, {"word": "emphasize", "pos": "verb", "meaning": "強調する", "example": "The speaker emphasized the importance of teamwork.", "exampleJa": "講演者はチームワークの重要性を強調しました。", "level": 730}, {"word": "enable", "pos": "verb", "meaning": "可能にする", "example": "The app enables users to book rooms quickly.", "exampleJa": "そのアプリにより利用者は素早く部屋を予約できます。", "level": 730}, {"word": "encourage", "pos": "verb", "meaning": "促す", "example": "We encourage staff to share new ideas.", "exampleJa": "スタッフに新しいアイデアの共有を促しています。", "level": 730}, {"word": "ensure", "pos": "verb", "meaning": "確実にする", "example": "Check the address to ensure prompt delivery.", "exampleJa": "迅速な配送を確実にするため住所を確認してください。", "level": 730}, {"word": "establish", "pos": "verb", "meaning": "設立する", "example": "They established a branch in Nagoya in 2020.", "exampleJa": "彼らは2020年に名古屋に支店を設立しました。", "level": 730}, {"word": "examine", "pos": "verb", "meaning": "調べる", "example": "The engineer examined the broken machine.", "exampleJa": "技術者は壊れた機械を調べました。", "level": 730}, {"word": "expand", "pos": "verb", "meaning": "拡大する", "example": "The retailer plans to expand overseas.", "exampleJa": "その小売業者は海外へ拡大する予定です。", "level": 730}, {"word": "expect", "pos": "verb", "meaning": "期待する、見込む", "example": "We expect sales to grow next year.", "exampleJa": "来年売上が伸びると見込んでいます。", "level": 730}, {"word": "explore", "pos": "verb", "meaning": "探る", "example": "The team explored ways to cut costs.", "exampleJa": "チームはコスト削減の方法を探りました。", "level": 730}, {"word": "extend", "pos": "verb", "meaning": "延長する", "example": "The hotel extended our checkout time.", "exampleJa": "ホテルはチェックアウト時間を延長してくれました。", "level": 730}, {"word": "feature", "pos": "verb", "meaning": "特集する、特徴とする", "example": "The magazine features interviews with local chefs.", "exampleJa": "その雑誌は地元シェフへのインタビューを特集しています。", "level": 730}, {"word": "generate", "pos": "verb", "meaning": "生み出す", "example": "The campaign generated strong interest online.", "exampleJa": "キャンペーンはオンラインで強い関心を生み出しました。", "level": 730}, {"word": "guarantee", "pos": "verb", "meaning": "保証する", "example": "We guarantee delivery within three days.", "exampleJa": "3日以内の配送を保証します。", "level": 730}, {"word": "handle", "pos": "verb", "meaning": "対応する、扱う", "example": "Our staff can handle complaints politely.", "exampleJa": "スタッフは苦情に丁寧に対応できます。", "level": 730}, {"word": "identify", "pos": "verb", "meaning": "特定する", "example": "The survey identified three major problems.", "exampleJa": "調査により3つの大きな問題が特定されました。", "level": 730}, {"word": "influence", "pos": "verb", "meaning": "影響を与える", "example": "Online reviews influence purchasing decisions.", "exampleJa": "オンラインのレビューは購入判断に影響を与えます。", "level": 730}, {"word": "install", "pos": "verb", "meaning": "設置する", "example": "Technicians installed the new air conditioner.", "exampleJa": "技術者が新しいエアコンを設置しました。", "level": 730}, {"word": "invest", "pos": "verb", "meaning": "投資する", "example": "The firm invests in employee training.", "exampleJa": "その会社は従業員研修に投資しています。", "level": 730}, {"word": "involve", "pos": "verb", "meaning": "伴う", "example": "The project involves travel to three cities.", "exampleJa": "そのプロジェクトは3都市への出張を伴います。", "level": 730}, {"word": "issue", "pos": "verb", "meaning": "発行する", "example": "The bank issued a new card to the customer.", "exampleJa": "銀行は顧客に新しいカードを発行しました。", "level": 730}, {"word": "maintain", "pos": "verb", "meaning": "維持する", "example": "We maintain high standards of service.", "exampleJa": "高いサービス水準を維持しています。", "level": 730}, {"word": "occur", "pos": "verb", "meaning": "起こる", "example": "Errors may occur during data entry.", "exampleJa": "データ入力中にエラーが起こることがあります。", "level": 730}, {"word": "participate", "pos": "verb", "meaning": "参加する", "example": "All departments will participate in the workshop.", "exampleJa": "すべての部署が研修会に参加します。", "level": 730}, {"word": "persuade", "pos": "verb", "meaning": "説得する", "example": "He persuaded the client to renew the contract.", "exampleJa": "彼は顧客に契約更新を説得しました。", "level": 730}, {"word": "prevent", "pos": "verb", "meaning": "防ぐ", "example": "Regular checks prevent serious breakdowns.", "exampleJa": "定期点検により重大な故障を防げます。", "level": 730}, {"word": "process", "pos": "verb", "meaning": "処理する", "example": "We process orders within one business day.", "exampleJa": "注文は1営業日以内に処理します。", "level": 730}, {"word": "promote", "pos": "verb", "meaning": "促進する", "example": "The campaign promotes local tourism.", "exampleJa": "キャンペーンは地元観光を促進します。", "level": 730}, {"word": "propose", "pos": "verb", "meaning": "提案する", "example": "She proposed a shorter meeting schedule.", "exampleJa": "彼女はより短い会議日程を提案しました。", "level": 730}, {"word": "qualify", "pos": "verb", "meaning": "資格を得る", "example": "You qualify for a discount as a member.", "exampleJa": "会員として割引を受ける資格があります。", "level": 730}, {"word": "recognize", "pos": "verb", "meaning": "認める、認識する", "example": "The company recognizes the value of experience.", "exampleJa": "会社は経験の価値を認めています。", "level": 730}, {"word": "refer", "pos": "verb", "meaning": "参照する、言及する", "example": "Refer to the manual for setup instructions.", "exampleJa": "設定手順については説明書を参照してください。", "level": 730}, {"word": "accurate", "pos": "adjective", "meaning": "正確な", "example": "Please provide accurate contact information.", "exampleJa": "正確な連絡先情報を提供してください。", "level": 730}, {"word": "advanced", "pos": "adjective", "meaning": "高度な", "example": "The course covers advanced spreadsheet skills.", "exampleJa": "その講座では高度な表計算スキルを扱います。", "level": 730}, {"word": "alternative", "pos": "adjective", "meaning": "代替の", "example": "We found an alternative venue for the event.", "exampleJa": "イベントの代替会場を見つけました。", "level": 730}, {"word": "ambitious", "pos": "adjective", "meaning": "意欲的な", "example": "The ambitious plan aims to double sales.", "exampleJa": "意欲的な計画は売上倍増を目指しています。", "level": 730}, {"word": "apparent", "pos": "adjective", "meaning": "明らかな", "example": "The reason for the delay became apparent.", "exampleJa": "遅延の理由が明らかになりました。", "level": 730}, {"word": "attractive", "pos": "adjective", "meaning": "魅力的な", "example": "The offer is attractive to young professionals.", "exampleJa": "その提案は若い専門職にとって魅力的です。", "level": 730}, {"word": "aware", "pos": "adjective", "meaning": "気づいている", "example": "Are you aware of the schedule change?", "exampleJa": "日程変更に気づいていますか。", "level": 730}, {"word": "brief", "pos": "adjective", "meaning": "簡潔な", "example": "Please give a brief summary of the meeting.", "exampleJa": "会議の簡潔な要約をください。", "level": 730}, {"word": "cautious", "pos": "adjective", "meaning": "慎重な", "example": "Investors remain cautious about the market.", "exampleJa": "投資家は市場について慎重な姿勢を保っています。", "level": 730}, {"word": "challenging", "pos": "adjective", "meaning": "やりがいのある", "example": "The assignment is challenging but rewarding.", "exampleJa": "その課題はやりがいがあり、得るものも大きいです。", "level": 730}, {"word": "complex", "pos": "adjective", "meaning": "複雑な", "example": "The tax rules are complex for small firms.", "exampleJa": "税規則は中小企業にとって複雑です。", "level": 730}, {"word": "constant", "pos": "adjective", "meaning": "絶え間ない", "example": "Constant updates keep customers informed.", "exampleJa": "絶え間ない更新により顧客は情報を得られます。", "level": 730}, {"word": "creative", "pos": "adjective", "meaning": "創造的な", "example": "We need a creative approach to advertising.", "exampleJa": "広告には創造的なアプローチが必要です。", "level": 730}, {"word": "crucial", "pos": "adjective", "meaning": "極めて重要な", "example": "Timing is crucial for the product launch.", "exampleJa": "製品発売にはタイミングが極めて重要です。", "level": 730}, {"word": "demanding", "pos": "adjective", "meaning": "要求の多い", "example": "The job is demanding during the holiday season.", "exampleJa": "休暇シーズンにはその仕事は要求が多くなります。", "level": 730}, {"word": "detailed", "pos": "adjective", "meaning": "詳細な", "example": "Send a detailed estimate by tomorrow.", "exampleJa": "明日までに詳細な見積書を送ってください。", "level": 730}, {"word": "diverse", "pos": "adjective", "meaning": "多様な", "example": "Our team has diverse professional backgrounds.", "exampleJa": "私たちのチームは多様な職務経歴を持っています。", "level": 730}, {"word": "eager", "pos": "adjective", "meaning": "熱心な", "example": "New employees are eager to learn.", "exampleJa": "新入社員は学ぶことに熱心です。", "level": 730}, {"word": "effective", "pos": "adjective", "meaning": "効果的な", "example": "Email is an effective way to reach clients.", "exampleJa": "メールは顧客に連絡する効果的な方法です。", "level": 730}, {"word": "exceptional", "pos": "adjective", "meaning": "並外れた", "example": "She received praise for exceptional service.", "exampleJa": "彼女は並外れたサービスで称賛を受けました。", "level": 730}, {"word": "existing", "pos": "adjective", "meaning": "既存の", "example": "Existing customers receive a special rate.", "exampleJa": "既存の顧客は特別料金を受けられます。", "level": 730}, {"word": "experienced", "pos": "adjective", "meaning": "経験豊富な", "example": "An experienced guide led the tour.", "exampleJa": "経験豊富なガイドがツアーを案内しました。", "level": 730}, {"word": "flexible", "pos": "adjective", "meaning": "柔軟な", "example": "We offer flexible working hours.", "exampleJa": "柔軟な勤務時間を提供しています。", "level": 730}, {"word": "former", "pos": "adjective", "meaning": "以前の", "example": "The former manager now works in Tokyo.", "exampleJa": "以前のマネージャーは今東京で働いています。", "level": 730}, {"word": "gradual", "pos": "adjective", "meaning": "徐々の", "example": "We expect a gradual recovery in sales.", "exampleJa": "売上の徐々の回復を見込んでいます。", "level": 730}, {"word": "independent", "pos": "adjective", "meaning": "独立した", "example": "An independent firm reviewed the accounts.", "exampleJa": "独立した会社が会計を審査しました。", "level": 730}, {"word": "initial", "pos": "adjective", "meaning": "最初の", "example": "The initial cost is higher than expected.", "exampleJa": "最初の費用は予想より高くなっています。", "level": 730}, {"word": "internal", "pos": "adjective", "meaning": "社内の", "example": "Internal meetings are held every Monday.", "exampleJa": "社内会議は毎週月曜日に開かれます。", "level": 730}, {"word": "leading", "pos": "adjective", "meaning": "主要な", "example": "She works for a leading technology company.", "exampleJa": "彼女は主要なテクノロジー企業で働いています。", "level": 730}, {"word": "mutual", "pos": "adjective", "meaning": "相互の", "example": "The agreement benefits both sides through mutual trust.", "exampleJa": "合意は相互の信頼により双方に利益をもたらします。", "level": 730}, {"word": "numerous", "pos": "adjective", "meaning": "多数の", "example": "Numerous applicants applied for the position.", "exampleJa": "多数の応募者がその職に応募しました。", "level": 730}, {"word": "obvious", "pos": "adjective", "meaning": "明らかな", "example": "There is an obvious error in the total.", "exampleJa": "合計に明らかな誤りがあります。", "level": 730}, {"word": "permanent", "pos": "adjective", "meaning": "正社員の、永続的な", "example": "She was offered a permanent position.", "exampleJa": "彼女は正社員の職を提示されました。", "level": 730}, {"word": "potential", "pos": "adjective", "meaning": "潜在的な", "example": "The survey found many potential customers.", "exampleJa": "調査により多くの潜在顧客が見つかりました。", "level": 730}, {"word": "practical", "pos": "adjective", "meaning": "実用的な", "example": "The workshop gave practical advice on budgeting.", "exampleJa": "研修会では予算管理に関する実用的な助言がありました。", "level": 730}, {"word": "precise", "pos": "adjective", "meaning": "正確な", "example": "We need precise measurements for the shelves.", "exampleJa": "棚には正確な寸法が必要です。", "level": 730}, {"word": "primary", "pos": "adjective", "meaning": "主な", "example": "Our primary goal is customer satisfaction.", "exampleJa": "私たちの主な目標は顧客満足です。", "level": 730}, {"word": "productive", "pos": "adjective", "meaning": "生産的な", "example": "It was a productive meeting with clear decisions.", "exampleJa": "明確な決定のある生産的な会議でした。", "level": 730}, {"word": "accurately", "pos": "adverb", "meaning": "正確に", "example": "Please enter your address accurately.", "exampleJa": "住所を正確に入力してください。", "level": 730}, {"word": "apparently", "pos": "adverb", "meaning": "どうやら", "example": "The store has apparently changed its hours.", "exampleJa": "その店はどうやら営業時間を変更したようです。", "level": 730}, {"word": "appropriately", "pos": "adverb", "meaning": "適切に", "example": "Dress appropriately for the client meeting.", "exampleJa": "顧客との会議に適切な服装をしてください。", "level": 730}, {"word": "briefly", "pos": "adverb", "meaning": "簡潔に", "example": "She briefly explained the new policy.", "exampleJa": "彼女は新しい方針を簡潔に説明しました。", "level": 730}, {"word": "closely", "pos": "adverb", "meaning": "注意深く", "example": "Monitor the results closely this week.", "exampleJa": "今週は結果を注意深く見守ってください。", "level": 730}, {"word": "constantly", "pos": "adverb", "meaning": "絶えず", "example": "Prices are constantly changing online.", "exampleJa": "オンラインでは価格が絶えず変わっています。", "level": 730}, {"word": "typically", "pos": "adverb", "meaning": "通常は", "example": "Deliveries typically arrive within two days.", "exampleJa": "配送は通常2日以内に到着します。", "level": 730}, {"word": "widely", "pos": "adverb", "meaning": "広く", "example": "The product is widely available in Japan.", "exampleJa": "その製品は日本で広く入手できます。", "level": 730}, {"word": "ultimately", "pos": "adverb", "meaning": "最終的に", "example": "The board ultimately approved the budget.", "exampleJa": "取締役会は最終的に予算を承認しました。", "level": 730}, {"word": "increasingly", "pos": "adverb", "meaning": "ますます", "example": "Online meetings are increasingly common.", "exampleJa": "オンライン会議はますます一般的になっています。", "level": 730}, {"word": "largely", "pos": "adverb", "meaning": "大部分は", "example": "The delay was largely due to weather.", "exampleJa": "遅延は大部分が天候によるものでした。", "level": 730}, {"word": "necessarily", "pos": "adverb", "meaning": "必ずしも", "example": "A higher price does not necessarily mean better quality.", "exampleJa": "価格が高いからといって必ずしも品質が良いとは限りません。", "level": 730}, {"word": "obviously", "pos": "adverb", "meaning": "明らかに", "example": "The instructions were obviously unclear.", "exampleJa": "指示は明らかに分かりにくいものでした。", "level": 730}, {"word": "properly", "pos": "adverb", "meaning": "適切に", "example": "Make sure the equipment works properly.", "exampleJa": "機器が適切に作動するか確認してください。", "level": 730}, {"word": "rarely", "pos": "adverb", "meaning": "めったに～ない", "example": "The manager rarely cancels meetings.", "exampleJa": "マネージャーは会議をめったに中止しません。", "level": 730}, {"word": "reasonably", "pos": "adverb", "meaning": "かなり、妥当に", "example": "The hotel is reasonably priced for its location.", "exampleJa": "そのホテルは立地の割にかなり妥当な価格です。", "level": 730}, {"word": "separately", "pos": "adverb", "meaning": "別々に", "example": "Please pack the fragile items separately.", "exampleJa": "壊れやすい品物は別々に梱包してください。", "level": 730}, {"word": "similarly", "pos": "adverb", "meaning": "同様に", "example": "Similarly, other branches reported higher sales.", "exampleJa": "同様に、他の支店も売上増加を報告しました。", "level": 730}, {"word": "slightly", "pos": "adverb", "meaning": "わずかに", "example": "Prices rose slightly in May.", "exampleJa": "5月に価格がわずかに上がりました。", "level": 730}, {"word": "steadily", "pos": "adverb", "meaning": "着実に", "example": "Sales have grown steadily since January.", "exampleJa": "1月以来、売上は着実に伸びています。", "level": 730}, {"word": "strictly", "pos": "adverb", "meaning": "厳格に", "example": "Smoking is strictly prohibited in the building.", "exampleJa": "建物内では喫煙が厳格に禁止されています。", "level": 730}, {"word": "itinerary", "pos": "noun", "meaning": "旅程表", "example": "Please review the itinerary before you leave for the conference in Chicago.", "exampleJa": "シカゴでの会議に出発する前に、旅程表を確認してください。", "level": 730}, {"word": "accommodation", "pos": "noun", "meaning": "宿泊施設", "example": "The hotel provides comfortable accommodation for business travelers.", "exampleJa": "そのホテルは出張者に快適な宿泊施設を提供しています。", "level": 730}, {"word": "warehouse", "pos": "noun", "meaning": "倉庫", "example": "The new products will be stored in a warehouse near the port.", "exampleJa": "新製品は港の近くの倉庫に保管されます。", "level": 730}, {"word": "wholesale", "pos": "noun", "meaning": "卸売", "example": "The shop buys shoes at wholesale and sells them to local customers.", "exampleJa": "その店は靴を卸売で仕入れ、地元の顧客に販売しています。", "level": 730}, {"word": "questionnaire", "pos": "noun", "meaning": "アンケート", "example": "Customers were asked to complete a questionnaire about the service.", "exampleJa": "顧客はサービスについてのアンケートに回答するよう求められました。", "level": 730}, {"word": "feedback", "pos": "noun", "meaning": "顧客からの意見", "example": "We received positive feedback from clients about the updated website.", "exampleJa": "更新されたウェブサイトについて、顧客から好意的な意見を受け取りました。", "level": 730}, {"word": "minutes", "pos": "noun", "meaning": "議事録", "example": "Ms. Lee took the minutes during yesterday's staff meeting.", "exampleJa": "リーさんは昨日のスタッフ会議で議事録を取りました。", "level": 730}, {"word": "attachment", "pos": "noun", "meaning": "添付ファイル", "example": "Please open the attachment to see the sales figures for April.", "exampleJa": "4月の売上高を見るには、添付ファイルを開いてください。", "level": 730}, {"word": "subscription", "pos": "noun", "meaning": "定期購読", "example": "Her subscription to the business magazine ends next month.", "exampleJa": "彼女のビジネス誌の定期購読は来月で終了します。", "level": 730}, {"word": "resume", "pos": "noun", "meaning": "履歴書", "example": "Applicants should send a resume and a cover letter by Friday.", "exampleJa": "応募者は金曜日までに履歴書とカバーレターを送ってください。", "level": 730}, {"word": "pension", "pos": "noun", "meaning": "年金", "example": "Employees can join the company pension plan after one year.", "exampleJa": "従業員は1年後に会社の年金制度に加入できます。", "level": 730}, {"word": "allowance", "pos": "noun", "meaning": "手当", "example": "Staff members receive a travel allowance for business trips.", "exampleJa": "スタッフは出張に対して旅行手当を受け取ります。", "level": 730}, {"word": "overtime", "pos": "noun", "meaning": "残業", "example": "The factory workers did overtime to finish the large order.", "exampleJa": "工場の作業員たちは大きな注文を終えるために残業しました。", "level": 730}, {"word": "workload", "pos": "noun", "meaning": "仕事量", "example": "Hiring two assistants will reduce the manager's workload.", "exampleJa": "アシスタントを2人雇えば、管理者の仕事量が減ります。", "level": 730}, {"word": "partnership", "pos": "noun", "meaning": "提携", "example": "The two airlines formed a partnership to share flight routes.", "exampleJa": "2つの航空会社は路線を共有するために提携を結びました。", "level": 730}, {"word": "loan", "pos": "noun", "meaning": "融資", "example": "The bank approved a loan for the restaurant's renovation.", "exampleJa": "銀行はレストランの改装のための融資を承認しました。", "level": 730}, {"word": "amenities", "pos": "noun", "meaning": "設備", "example": "The apartment building offers amenities such as a gym and a pool.", "exampleJa": "そのマンションにはジムやプールなどの設備があります。", "level": 730}, {"word": "reschedule", "pos": "verb", "meaning": "予定を変更する", "example": "We need to reschedule the training session for next Tuesday.", "exampleJa": "研修会の予定を来週の火曜日に変更する必要があります。", "level": 730}, {"word": "reject", "pos": "verb", "meaning": "却下する", "example": "The committee decided to reject the proposal because of its high cost.", "exampleJa": "委員会は費用が高いため、その提案を却下することに決めました。", "level": 730}, {"word": "revise", "pos": "verb", "meaning": "修正する", "example": "Please revise the report and send it back by noon.", "exampleJa": "報告書を修正して、正午までに送り返してください。", "level": 730}, {"word": "draft", "pos": "verb", "meaning": "起草する", "example": "The lawyer will draft a contract for the new supplier.", "exampleJa": "弁護士が新しい仕入先向けの契約書を起草します。", "level": 730}, {"word": "manufacture", "pos": "verb", "meaning": "製造する", "example": "This plant manufactures parts for electric vehicles.", "exampleJa": "この工場は電気自動車の部品を製造しています。", "level": 730}, {"word": "remind", "pos": "verb", "meaning": "思い出させる", "example": "The manager reminded the team of the deadline for the project.", "exampleJa": "管理者はチームにプロジェクトの締め切りを思い出させました。", "level": 730}, {"word": "renew", "pos": "verb", "meaning": "更新する", "example": "We plan to renew our lease for another two years.", "exampleJa": "私たちは賃貸契約をさらに2年間更新する予定です。", "level": 730}, {"word": "expire", "pos": "verb", "meaning": "期限が切れる", "example": "Your membership card will expire at the end of December.", "exampleJa": "あなたの会員カードは12月末に期限が切れます。", "level": 730}, {"word": "acquire", "pos": "verb", "meaning": "買収する", "example": "The retail chain hopes to acquire a smaller competitor this year.", "exampleJa": "その小売チェーンは今年、より小規模な競合他社を買収したいと考えています。", "level": 730}, {"word": "enroll", "pos": "verb", "meaning": "登録する", "example": "Employees can enroll in the online safety course this week.", "exampleJa": "従業員は今週、オンラインの安全講座に登録できます。", "level": 730}, {"word": "apologize", "pos": "verb", "meaning": "謝罪する", "example": "The airline apologized to passengers for the long delay.", "exampleJa": "航空会社は長時間の遅延について乗客に謝罪しました。", "level": 730}, {"word": "upcoming", "pos": "adjective", "meaning": "今度の", "example": "The upcoming workshop will focus on customer service skills.", "exampleJa": "今度の研修会は接客スキルに焦点を当てます。", "level": 730}, {"word": "sufficient", "pos": "adjective", "meaning": "十分な", "example": "We have sufficient funds to hire another designer.", "exampleJa": "私たちにはデザイナーをもう1人雇うのに十分な資金があります。", "level": 730}, {"word": "urgent", "pos": "adjective", "meaning": "緊急の", "example": "Please treat this repair request as urgent.", "exampleJa": "この修理依頼は緊急のものとして扱ってください。", "level": 730}, {"word": "monthly", "pos": "adjective", "meaning": "毎月の", "example": "The monthly sales report is due on the first Monday.", "exampleJa": "毎月の売上報告書は第1月曜日が提出期限です。", "level": 730}, {"word": "temporary", "pos": "adjective", "meaning": "一時的な", "example": "The office hired temporary workers during the busy season.", "exampleJa": "その事務所は繁忙期に一時的な労働者を雇いました。", "level": 730}, {"word": "vacant", "pos": "adjective", "meaning": "空いている", "example": "There is a vacant office on the third floor.", "exampleJa": "3階に空いているオフィスがあります。", "level": 730}, {"word": "spacious", "pos": "adjective", "meaning": "広々とした", "example": "The conference room is spacious enough for fifty people.", "exampleJa": "その会議室は50人を収容できるほど広々としています。", "level": 730}, {"word": "domestic", "pos": "adjective", "meaning": "国内の", "example": "Domestic flights depart from Terminal 1.", "exampleJa": "国内線はターミナル1から出発します。", "level": 730}, {"word": "residential", "pos": "adjective", "meaning": "住宅の", "example": "The company plans to build a hotel in a residential area.", "exampleJa": "その会社は住宅地域にホテルを建設する計画です。", "level": 730}, {"word": "complimentary", "pos": "adjective", "meaning": "無料の", "example": "Guests receive a complimentary breakfast during their stay.", "exampleJa": "宿泊客は滞在中に無料の朝食を受けられます。", "level": 730}, {"word": "refundable", "pos": "adjective", "meaning": "返金可能な", "example": "This ticket is refundable until one day before departure.", "exampleJa": "このチケットは出発の前日まで返金可能です。", "level": 730}, {"word": "punctual", "pos": "adjective", "meaning": "時間に正確な", "example": "Punctual employees are appreciated by their supervisors.", "exampleJa": "時間に正確な従業員は上司に評価されます。", "level": 730}, {"word": "beforehand", "pos": "adverb", "meaning": "前もって", "example": "Please reserve a meeting room beforehand.", "exampleJa": "前もって会議室を予約してください。", "level": 730}, {"word": "individually", "pos": "adverb", "meaning": "個別に", "example": "Each item was checked individually before shipping.", "exampleJa": "各商品は発送前に個別に確認されました。", "level": 730}, {"word": "partially", "pos": "adverb", "meaning": "部分的に", "example": "The road was partially closed because of construction work.", "exampleJa": "その道路は工事のため部分的に閉鎖されていました。", "level": 730}, {"word": "rapidly", "pos": "adverb", "meaning": "急速に", "example": "Online sales have grown rapidly over the past year.", "exampleJa": "オンライン売上は過去1年間で急速に伸びました。", "level": 730}, {"word": "annually", "pos": "adverb", "meaning": "毎年", "example": "The company holds a shareholders' meeting annually.", "exampleJa": "その会社は毎年株主総会を開催します。", "level": 730}, {"word": "nevertheless", "pos": "adverb", "meaning": "それにもかかわらず", "example": "The hotel was expensive; nevertheless, it was fully booked.", "exampleJa": "そのホテルは高かったが、それにもかかわらず満室でした。", "level": 730}, {"word": "automatically", "pos": "adverb", "meaning": "自動的に", "example": "The system automatically sends a confirmation email to customers.", "exampleJa": "そのシステムは顧客に確認メールを自動的に送信します。", "level": 730}, {"word": "abroad", "pos": "adverb", "meaning": "海外へ", "example": "Many employees travel abroad for training programs.", "exampleJa": "多くの従業員が研修プログラムのために海外へ行きます。", "level": 730}, {"word": "deliberately", "pos": "adverb", "meaning": "意図的に", "example": "The store deliberately lowered prices to attract more shoppers.", "exampleJa": "その店はより多くの買い物客を引きつけるため、意図的に価格を下げました。", "level": 730}, {"example": "Please review the agenda before tomorrow's meeting.", "exampleJa": "明日の会議の前に議題を確認してください。", "meaning": "議題", "pos": "noun", "word": "agenda", "level": 860}, {"example": "The allocation of funds will be decided next week.", "exampleJa": "資金の割り当ては来週決定される。", "meaning": "割り当て", "pos": "noun", "word": "allocation", "level": 860}, {"example": "Her annual appraisal highlighted her strong leadership.", "exampleJa": "彼女の年次評価では、優れたリーダーシップが強調された。", "meaning": "評価", "pos": "noun", "word": "appraisal", "level": 860}, {"example": "These figures serve as a benchmark for future performance.", "exampleJa": "これらの数値は将来の業績の基準となる。", "meaning": "基準", "pos": "noun", "word": "benchmark", "level": 860}, {"example": "The bank asked for collateral before approving the loan.", "exampleJa": "銀行は融資を承認する前に担保を求めた。", "meaning": "担保", "pos": "noun", "word": "collateral", "level": 860}, {"example": "We need the client's consent before sharing the data.", "exampleJa": "データを共有する前に顧客の同意が必要だ。", "meaning": "同意", "pos": "noun", "word": "consent", "level": 860}, {"example": "The contractor will repair the roof this weekend.", "exampleJa": "請負業者は今週末に屋根を修理する。", "meaning": "請負業者", "pos": "noun", "word": "contractor", "level": 860}, {"example": "Please send your credentials to the hiring manager by Monday.", "exampleJa": "月曜日までに、資格を証明する書類を採用担当者に送ってください。", "meaning": "資格証明書類", "pos": "noun", "word": "credentials", "level": 860}, {"example": "Full disclosure of the fees is required before customers sign up.", "exampleJa": "顧客が申し込む前に、料金の完全な情報開示が求められる。", "meaning": "情報開示", "pos": "noun", "word": "disclosure", "level": 860}, {"example": "There is a discrepancy between the two reports.", "exampleJa": "2つの報告書の間に相違がある。", "meaning": "相違", "pos": "noun", "word": "discrepancy", "level": 860}, {"example": "A celebrity endorsement helped the brand reach new customers.", "exampleJa": "有名人による推薦が、そのブランドの新規顧客獲得に役立った。", "meaning": "推薦", "pos": "noun", "word": "endorsement", "level": 860}, {"example": "We hired a consultant with expertise in supply chain management.", "exampleJa": "私たちはサプライチェーン管理の専門知識を持つコンサルタントを雇った。", "meaning": "専門知識", "pos": "noun", "word": "expertise", "level": 860}, {"example": "The lease on the warehouse expires at the end of June.", "exampleJa": "倉庫の賃貸借契約は6月末に満了する。", "meaning": "賃貸借契約", "pos": "noun", "word": "lease", "level": 860}, {"example": "The firm settled the litigation to avoid a lengthy trial.", "exampleJa": "その企業は長期の裁判を避けるため、訴訟を和解で解決した。", "meaning": "訴訟", "pos": "noun", "word": "litigation", "level": 860}, {"example": "She manages logistics for shipments between the port and the warehouse.", "exampleJa": "彼女は港と倉庫の間の輸送に関する物流を管理している。", "meaning": "物流", "pos": "noun", "word": "logistics", "level": 860}, {"example": "The merger created the largest bank in the region.", "exampleJa": "その合併により地域最大の銀行が誕生した。", "meaning": "合併", "pos": "noun", "word": "merger", "level": 860}, {"example": "Our main objective is to improve customer satisfaction.", "exampleJa": "私たちの主な目標は顧客満足度を高めることだ。", "meaning": "目標", "pos": "noun", "word": "objective", "level": 860}, {"example": "The economic outlook remains uncertain.", "exampleJa": "経済の見通しは依然として不透明だ。", "meaning": "見通し", "pos": "noun", "word": "outlook", "level": 860}, {"example": "All personnel must attend the safety briefing.", "exampleJa": "全職員が安全説明会に出席しなければならない。", "meaning": "職員", "pos": "noun", "word": "personnel", "level": 860}, {"example": "The procurement team negotiated lower prices for office supplies.", "exampleJa": "調達チームは事務用品の価格引き下げを交渉した。", "meaning": "調達", "pos": "noun", "word": "procurement", "level": 860}, {"example": "Higher energy costs reduced the factory's profitability last quarter.", "exampleJa": "エネルギー費用の上昇により、前四半期の工場の収益性が低下した。", "meaning": "収益性", "pos": "noun", "word": "profitability", "level": 860}, {"example": "The board approved the proposal for a new office.", "exampleJa": "取締役会は新しい事務所に関する提案を承認した。", "meaning": "提案", "pos": "noun", "word": "proposal", "level": 860}, {"example": "The sales team exceeded its quota this month.", "exampleJa": "営業チームは今月ノルマを上回った。", "meaning": "ノルマ", "pos": "noun", "word": "quota", "level": 860}, {"example": "Employees can request reimbursement for travel costs.", "exampleJa": "従業員は旅費の払い戻しを請求できる。", "meaning": "払い戻し", "pos": "noun", "word": "reimbursement", "level": 860}, {"example": "The position offers competitive remuneration and generous benefits.", "exampleJa": "その職位では競争力のある報酬と手厚い福利厚生が提供される。", "meaning": "報酬", "pos": "noun", "word": "remuneration", "level": 860}, {"example": "The restructuring will combine the two regional offices into one.", "exampleJa": "事業再編により、2つの地域拠点が1つに統合される。", "meaning": "事業再編", "pos": "noun", "word": "restructuring", "level": 860}, {"example": "The company pays a royalty for each product sold under the license.", "exampleJa": "その会社は、ライセンスに基づいて販売された製品ごとに使用料を支払う。", "meaning": "使用料", "pos": "noun", "word": "royalty", "level": 860}, {"example": "Shareholders will vote on the merger at next month's meeting.", "exampleJa": "株主は来月の会議で合併について投票する。", "meaning": "株主", "pos": "noun", "word": "shareholder", "level": 860}, {"example": "The company consulted stakeholders before changing its pricing policy.", "exampleJa": "その会社は価格政策を変更する前に利害関係者に相談した。", "meaning": "利害関係者", "pos": "noun", "word": "stakeholder", "level": 860}, {"example": "The subsidiary operates three factories overseas.", "exampleJa": "その子会社は海外で3つの工場を運営している。", "meaning": "子会社", "pos": "noun", "word": "subsidiary", "level": 860}, {"example": "The conference hall can accommodate up to three hundred guests.", "exampleJa": "その会議ホールは最大300人の客を収容できる。", "meaning": "収容する", "pos": "verb", "word": "accommodate", "level": 860}, {"example": "All drivers must adhere to the company's safety guidelines.", "exampleJa": "すべての運転手は会社の安全指針に従わなければならない。", "meaning": "従う", "pos": "verb", "word": "adhere", "level": 860}, {"example": "Flexible hours can alleviate stress during the busiest season.", "exampleJa": "柔軟な勤務時間は、最も忙しい時期のストレスを緩和できる。", "meaning": "緩和する", "pos": "verb", "word": "alleviate", "level": 860}, {"example": "Call the venue to ascertain how many seats the hall has.", "exampleJa": "会場に電話して、ホールに座席がいくつあるか確かめてください。", "meaning": "確かめる", "pos": "verb", "word": "ascertain", "level": 860}, {"example": "Please designate a contact person for the event.", "exampleJa": "イベントの連絡担当者を指定してください。", "meaning": "指定する", "pos": "verb", "word": "designate", "level": 860}, {"example": "The retailer diversified its product range to attract younger shoppers.", "exampleJa": "その小売業者は若い買い物客を引きつけるため、商品の品ぞろえを多様化した。", "meaning": "多様化する", "pos": "verb", "word": "diversify", "level": 860}, {"example": "Could you elaborate on your proposal?", "exampleJa": "あなたの提案について詳しく述べていただけますか。", "meaning": "詳しく述べる", "pos": "verb", "word": "elaborate", "level": 860}, {"example": "Training can enhance employee productivity.", "exampleJa": "研修は従業員の生産性を高めることができる。", "meaning": "高める", "pos": "verb", "word": "enhance", "level": 860}, {"example": "Please expedite the shipment so it arrives before the trade show.", "exampleJa": "展示会前に届くよう、発送を迅速に進めてください。", "meaning": "迅速に進める", "pos": "verb", "word": "expedite", "level": 860}, {"example": "The software facilitates communication between branches.", "exampleJa": "そのソフトは支店間の連絡を促進する。", "meaning": "促進する", "pos": "verb", "word": "facilitate", "level": 860}, {"example": "Analysts forecast slower growth next year.", "exampleJa": "アナリストは来年の成長鈍化を予測している。", "meaning": "予測する", "pos": "verb", "word": "forecast", "level": 860}, {"example": "The company will initiate a review of its procedures.", "exampleJa": "その会社は手続きの見直しを開始する。", "meaning": "開始する", "pos": "verb", "word": "initiate", "level": 860}, {"example": "Technicians inspect the machines every morning.", "exampleJa": "技術者は毎朝機械を検査する。", "meaning": "検査する", "pos": "verb", "word": "inspect", "level": 860}, {"example": "We will launch the new model next month.", "exampleJa": "私たちは来月新型モデルを発売する。", "meaning": "発売する", "pos": "verb", "word": "launch", "level": 860}, {"example": "Small businesses can leverage social media to reach new customers.", "exampleJa": "中小企業は新規顧客に働きかけるためにソーシャルメディアを活用できる。", "meaning": "活用する", "pos": "verb", "word": "leverage", "level": 860}, {"example": "Our designer will liaise with the printer to check the final layout.", "exampleJa": "当社のデザイナーは印刷業者と連携し、最終レイアウトを確認する。", "meaning": "連携する", "pos": "verb", "word": "liaise", "level": 860}, {"example": "Staff monitor sales data in real time.", "exampleJa": "職員は売上データをリアルタイムで監視している。", "meaning": "監視する", "pos": "verb", "word": "monitor", "level": 860}, {"example": "Please notify us of any changes to your address.", "exampleJa": "住所に変更があれば私たちに知らせてください。", "meaning": "知らせる", "pos": "verb", "word": "notify", "level": 860}, {"example": "The hotel outsources its laundry service to a local company.", "exampleJa": "そのホテルはランドリー業務を地元の会社に外注している。", "meaning": "外注する", "pos": "verb", "word": "outsource", "level": 860}, {"example": "The airline plans to overhaul its booking system this year.", "exampleJa": "その航空会社は今年、予約システムを全面的に見直す計画である。", "meaning": "全面的に見直す", "pos": "verb", "word": "overhaul", "level": 860}, {"example": "He oversees operations at the Osaka plant.", "exampleJa": "彼は大阪工場の運営を監督している。", "meaning": "監督する", "pos": "verb", "word": "oversee", "level": 860}, {"example": "The board is expected to ratify the agreement on Friday.", "exampleJa": "取締役会は金曜日にその合意を正式に承認する見込みである。", "meaning": "正式に承認する", "pos": "verb", "word": "ratify", "level": 860}, {"example": "The hotel plans to recruit ten new employees.", "exampleJa": "そのホテルは新規従業員を10人採用する計画だ。", "meaning": "採用する", "pos": "verb", "word": "recruit", "level": 860}, {"example": "They will renovate the lobby this summer.", "exampleJa": "彼らは今夏ロビーを改装する。", "meaning": "改装する", "pos": "verb", "word": "renovate", "level": 860}, {"example": "Please retain a copy of the receipt.", "exampleJa": "領収書のコピーを保持してください。", "meaning": "保持する", "pos": "verb", "word": "retain", "level": 860}, {"example": "Auditors will scrutinize every expense claim over five hundred dollars.", "exampleJa": "監査人は500ドルを超える経費請求をすべて精査する。", "meaning": "精査する", "pos": "verb", "word": "scrutinize", "level": 860}, {"example": "The marketing director will spearhead the campaign to enter overseas markets.", "exampleJa": "マーケティング部長が海外市場への参入キャンペーンを先頭に立って進める。", "meaning": "先頭に立って進める", "pos": "verb", "word": "spearhead", "level": 860}, {"example": "The new software will streamline the approval process.", "exampleJa": "新しいソフトウェアにより、承認プロセスが効率化される。", "meaning": "効率化する", "pos": "verb", "word": "streamline", "level": 860}, {"example": "Please substantiate your claim with receipts and photographs.", "exampleJa": "領収書と写真で、請求内容を裏付けてください。", "meaning": "裏付ける", "pos": "verb", "word": "substantiate", "level": 860}, {"example": "Either party may terminate the agreement with notice.", "exampleJa": "どちらの当事者も通知により契約を終了させることができる。", "meaning": "終了させる", "pos": "verb", "word": "terminate", "level": 860}, {"example": "The report is accessible to all employees online.", "exampleJa": "その報告書はオンラインで全従業員が利用しやすい。", "meaning": "利用しやすい", "pos": "adjective", "word": "accessible", "level": 860}, {"example": "The parking lot is adjacent to the main building.", "exampleJa": "駐車場は本館に隣接している。", "meaning": "隣接した", "pos": "adjective", "word": "adjacent", "level": 860}, {"example": "Regular feedback is beneficial for new employees.", "exampleJa": "定期的なフィードバックは新入社員にとって有益だ。", "meaning": "有益な", "pos": "adjective", "word": "beneficial", "level": 860}, {"example": "The job offer is conditional on a satisfactory background check.", "exampleJa": "その採用の申し出は、身元調査で問題がないことを条件としている。", "meaning": "条件付きの", "pos": "adjective", "word": "conditional", "level": 860}, {"example": "Our prices have remained consistent this year.", "exampleJa": "当社の価格は今年一貫している。", "meaning": "一貫した", "pos": "adjective", "word": "consistent", "level": 860}, {"example": "Managers have a discretionary budget for small team expenses.", "exampleJa": "管理者には、チームの少額経費に使える裁量による予算がある。", "meaning": "裁量による", "pos": "adjective", "word": "discretionary", "level": 860}, {"example": "Nonprofit organizations are exempt from the registration fee.", "exampleJa": "非営利団体は登録料が免除される。", "meaning": "免除された", "pos": "adjective", "word": "exempt", "level": 860}, {"example": "The report provides an exhaustive list of all safety requirements.", "exampleJa": "その報告書には、安全要件すべての網羅的な一覧が示されている。", "meaning": "網羅的な", "pos": "adjective", "word": "exhaustive", "level": 860}, {"example": "Details of the forthcoming workshop will be sent by email.", "exampleJa": "今度のワークショップの詳細はメールで送られる。", "meaning": "今度の", "pos": "adjective", "word": "forthcoming", "level": 860}, {"example": "The firm is known for its innovative products.", "exampleJa": "その会社は革新的な製品で知られている。", "meaning": "革新的な", "pos": "adjective", "word": "innovative", "level": 860}, {"example": "The company signed a lucrative contract with a national retailer.", "exampleJa": "その会社は全国展開の小売業者と収益性の高い契約を結んだ。", "meaning": "収益性の高い", "pos": "adjective", "word": "lucrative", "level": 860}, {"example": "Her meticulous records made the year-end review much easier.", "exampleJa": "彼女の綿密な記録により、年末のレビューがずっと容易になった。", "meaning": "綿密な", "pos": "adjective", "word": "meticulous", "level": 860}, {"example": "The hotel made notable improvements to its guest services.", "exampleJa": "そのホテルでは、宿泊客向けサービスに注目すべき改善が見られた。", "meaning": "注目すべき", "pos": "adjective", "word": "notable", "level": 860}, {"example": "Attendance at the safety briefing is obligatory for new staff.", "exampleJa": "新入社員にとって、安全説明会への出席は義務である。", "meaning": "義務的な", "pos": "adjective", "word": "obligatory", "level": 860}, {"example": "Please pay the outstanding balance by Monday.", "exampleJa": "未払いの残高を月曜日までに支払ってください。", "meaning": "未払いの", "pos": "adjective", "word": "outstanding", "level": 860}, {"example": "A prominent economist will speak at the conference.", "exampleJa": "著名な経済学者が会議で講演する。", "meaning": "著名な", "pos": "adjective", "word": "prominent", "level": 860}, {"example": "The firm protects its proprietary software with strict access controls.", "exampleJa": "その企業は厳格なアクセス管理により、独自開発のソフトウェアを保護している。", "meaning": "独自開発の", "pos": "adjective", "word": "proprietary", "level": 860}, {"example": "We have made a provisional booking for the conference room.", "exampleJa": "会議室の暫定的な予約を行った。", "meaning": "暫定的な", "pos": "adjective", "word": "provisional", "level": 860}, {"example": "The two airlines signed a reciprocal agreement on ticket sales.", "exampleJa": "2つの航空会社は航空券販売に関する相互の協定に署名した。", "meaning": "相互の", "pos": "adjective", "word": "reciprocal", "level": 860}, {"example": "We need a reliable supplier for these parts.", "exampleJa": "これらの部品には信頼できる供給業者が必要だ。", "meaning": "信頼できる", "pos": "adjective", "word": "reliable", "level": 860}, {"example": "Simultaneous interpretation is available at the seminar.", "exampleJa": "セミナーでは同時通訳が利用できる。", "meaning": "同時の", "pos": "adjective", "word": "simultaneous", "level": 860}, {"example": "The opening attracted a sizable crowd despite the rain.", "exampleJa": "雨にもかかわらず、開店にはかなりの人出があった。", "meaning": "かなり大きな", "pos": "adjective", "word": "sizable", "level": 860}, {"example": "The factory follows stringent quality checks before shipping products.", "exampleJa": "その工場では製品を出荷する前に厳格な品質検査を行っている。", "meaning": "厳格な", "pos": "adjective", "word": "stringent", "level": 860}, {"example": "This versatile tool can be used for many tasks.", "exampleJa": "この多用途の道具は多くの作業に使える。", "meaning": "多用途の", "pos": "adjective", "word": "versatile", "level": 860}, {"example": "Solar power is a viable option for the new office building.", "exampleJa": "太陽光発電は新しいオフィスビルにとって実行可能な選択肢である。", "meaning": "実行可能な", "pos": "adjective", "word": "viable", "level": 860}, {"example": "Sales fell; consequently, the budget was reduced.", "exampleJa": "売上が落ち、その結果予算が削減された。", "meaning": "その結果", "pos": "adverb", "word": "consequently", "level": 860}, {"example": "The new software processes orders efficiently.", "exampleJa": "新しいソフトは注文を効率的に処理する。", "meaning": "効率的に", "pos": "adverb", "word": "efficiently", "level": 860}, {"example": "The company eventually opened an office in Seoul.", "exampleJa": "その会社は最終的にソウルに事務所を開いた。", "meaning": "最終的に", "pos": "adverb", "word": "eventually", "level": 860}, {"example": "Henceforth, all expense claims must be submitted through the online portal.", "exampleJa": "今後は、すべての経費請求をオンラインで提出しなければならない。", "meaning": "今後は", "pos": "adverb", "word": "henceforth", "level": 860}, {"example": "She inadvertently sent the draft to the wrong client.", "exampleJa": "彼女は不注意で下書きを誤った顧客に送ってしまった。", "meaning": "不注意で", "pos": "adverb", "word": "inadvertently", "level": 860}, {"example": "She invariably checks the figures twice before sending a report.", "exampleJa": "彼女は報告書を送る前に、常に数字を2回確認する。", "meaning": "常に", "pos": "adverb", "word": "invariably", "level": 860}, {"example": "Sales rose markedly after the product was redesigned.", "exampleJa": "製品が再設計された後、売上が著しく増加した。", "meaning": "著しく", "pos": "adverb", "word": "markedly", "level": 860}, {"example": "The course is primarily for new managers.", "exampleJa": "そのコースは主に新しい管理職向けだ。", "meaning": "主に", "pos": "adverb", "word": "primarily", "level": 860}, {"example": "The office is relatively close to the station.", "exampleJa": "事務所は駅から比較的近い。", "meaning": "比較的", "pos": "adverb", "word": "relatively", "level": 860}, {"example": "Sales rose in April and May by 5 and 8 percent, respectively.", "exampleJa": "売上は4月と5月にそれぞれ5パーセントと8パーセント増加した。", "meaning": "それぞれ", "pos": "adverb", "word": "respectively", "level": 860}, {"example": "Costs decreased significantly after automation.", "exampleJa": "自動化の後、費用は大幅に減少した。", "meaning": "大幅に", "pos": "adverb", "word": "significantly", "level": 860}, {"example": "The report specifically mentions delivery delays.", "exampleJa": "報告書は配送の遅れに具体的に言及している。", "meaning": "具体的に", "pos": "adverb", "word": "specifically", "level": 860}, {"example": "The store will be temporarily closed for repairs.", "exampleJa": "その店は修理のため一時的に閉店する。", "meaning": "一時的に", "pos": "adverb", "word": "temporarily", "level": 860}, {"example": "Please review the contract thoroughly before signing.", "exampleJa": "署名する前に契約書を徹底的に確認してください。", "meaning": "徹底的に", "pos": "adverb", "word": "thoroughly", "level": 860}, {"example": "The committee unanimously approved the budget proposal.", "exampleJa": "委員会は全会一致で予算案を承認した。", "meaning": "全会一致で", "pos": "adverb", "word": "unanimously", "level": 860}, {"example": "The new policy increases accountability for department managers.", "exampleJa": "新しい方針により、部門管理者の説明責任が強まります。", "meaning": "説明責任", "pos": "noun", "word": "accountability", "level": 860}, {"example": "The support team worked overtime to clear the backlog of requests.", "exampleJa": "サポートチームは未処理の依頼を片付けるため残業しました。", "meaning": "未処理の仕事", "pos": "noun", "word": "backlog", "level": 860}, {"example": "The budget includes funds for any contingency during the project.", "exampleJa": "予算には、プロジェクト中の不測の事態に備える資金が含まれています。", "meaning": "不測の事態", "pos": "noun", "word": "contingency", "level": 860}, {"example": "The disbursement of the grant will begin next month.", "exampleJa": "助成金の支払いは来月から始まります。", "meaning": "支出金の支払い", "pos": "noun", "word": "disbursement", "level": 860}, {"example": "The company announced a downsizing of its sales division.", "exampleJa": "その会社は営業部門の人員削減を発表しました。", "meaning": "人員削減", "pos": "noun", "word": "downsizing", "level": 860}, {"example": "The young entrepreneur opened a second restaurant this year.", "exampleJa": "その若い起業家は今年、2店舗目のレストランを開きました。", "meaning": "起業家", "pos": "noun", "word": "entrepreneur", "level": 860}, {"example": "A sudden fluctuation in exchange rates affected our profits.", "exampleJa": "為替レートの急な変動が私たちの利益に影響しました。", "meaning": "変動", "pos": "noun", "word": "fluctuation", "level": 860}, {"example": "He purchased a franchise to operate a coffee shop in the station.", "exampleJa": "彼は駅でコーヒー店を経営するフランチャイズ経営権を購入しました。", "meaning": "フランチャイズ経営権", "pos": "noun", "word": "franchise", "level": 860}, {"word": "headcount", "pos": "noun", "meaning": "従業員数", "example": "The company plans to increase its headcount next year.", "exampleJa": "その会社は来年、従業員数を増やす計画です。", "level": 860}, {"example": "The firm filed for protection after months of insolvency.", "exampleJa": "その会社は数か月にわたる支払い不能の後、保護を申請しました。", "meaning": "支払い不能", "pos": "noun", "word": "insolvency", "level": 860}, {"example": "This dispute falls under the jurisdiction of the local court.", "exampleJa": "この紛争は地元裁判所の管轄に属します。", "meaning": "管轄", "pos": "noun", "word": "jurisdiction", "level": 860}, {"example": "The factory closure resulted in the layoff of eighty workers.", "exampleJa": "工場の閉鎖により、80人の労働者が一時解雇されました。", "meaning": "一時解雇", "pos": "noun", "word": "layoff", "level": 860}, {"example": "The rewards program was designed to build customer loyalty.", "exampleJa": "その特典プログラムは顧客の愛顧を築くために設計されました。", "meaning": "顧客の愛顧", "pos": "noun", "word": "loyalty", "level": 860}, {"example": "Flexible working hours have improved employee morale.", "exampleJa": "柔軟な勤務時間により、従業員の士気が向上しました。", "meaning": "士気", "pos": "noun", "word": "morale", "level": 860}, {"example": "The company found a profitable niche in luxury travel goods.", "exampleJa": "その会社は高級旅行用品の分野で収益性の高い隙間市場を見つけました。", "meaning": "隙間市場", "pos": "noun", "word": "niche", "level": 860}, {"example": "The inventor applied for a patent for the new device.", "exampleJa": "その発明家は新しい装置の特許を申請しました。", "meaning": "特許", "pos": "noun", "word": "patent", "level": 860}, {"example": "Free parking is a popular perk among our employees.", "exampleJa": "無料駐車場は従業員の間で人気のある特典です。", "meaning": "特典", "pos": "noun", "word": "perk", "level": 860}, {"example": "She diversified her portfolio to reduce investment risk.", "exampleJa": "彼女は投資リスクを減らすため、投資資産の構成を分散しました。", "meaning": "投資資産の構成", "pos": "noun", "word": "portfolio", "level": 860}, {"example": "The monthly premium for the health plan will increase slightly.", "exampleJa": "健康保険プランの月額保険料がわずかに上がります。", "meaning": "保険料", "pos": "noun", "word": "premium", "level": 860}, {"example": "The proceeds from the charity sale will fund local schools.", "exampleJa": "慈善セールの売上金は地元の学校への資金となります。", "meaning": "売上金", "pos": "noun", "word": "proceeds", "level": 860}, {"example": "A provision in the contract allows either party to cancel.", "exampleJa": "契約条項により、どちらの当事者も解約できます。", "meaning": "契約条項", "pos": "noun", "word": "provision", "level": 860}, {"example": "Most new clients come to us through a referral.", "exampleJa": "新規顧客のほとんどは紹介を通じて私たちのもとに来ます。", "meaning": "紹介", "pos": "noun", "word": "referral", "level": 860}, {"example": "Better training has improved staff retention this year.", "exampleJa": "研修の改善により、今年は従業員の定着が向上しました。", "meaning": "従業員の定着", "pos": "noun", "word": "retention", "level": 860}, {"example": "The charity faces a shortfall of ten thousand dollars.", "exampleJa": "その慈善団体は1万ドルの不足額に直面しています。", "meaning": "不足額", "pos": "noun", "word": "shortfall", "level": 860}, {"example": "The machine was built according to the client's specification.", "exampleJa": "その機械は顧客の仕様に従って作られました。", "meaning": "仕様", "pos": "noun", "word": "specification", "level": 860}, {"example": "One stipulation requires delivery within thirty days.", "exampleJa": "契約上の条件の1つでは、30日以内の納品が求められています。", "meaning": "契約上の条件", "pos": "noun", "word": "stipulation", "level": 860}, {"example": "The board discussed succession planning for the chief executive.", "exampleJa": "取締役会は最高経営責任者の後継者への交代計画について話し合いました。", "meaning": "後継者への交代", "pos": "noun", "word": "succession", "level": 860}, {"example": "The warehouse has a surplus of last year's models.", "exampleJa": "倉庫には昨年のモデルが余剰にあります。", "meaning": "余剰", "pos": "noun", "word": "surplus", "level": 860}, {"example": "Several firms submitted a tender for the construction project.", "exampleJa": "数社がその建設プロジェクトに入札を提出しました。", "meaning": "入札", "pos": "noun", "word": "tender", "level": 860}, {"example": "Orders above the threshold qualify for free shipping.", "exampleJa": "基準値を超える注文は送料無料の対象となります。", "meaning": "基準値", "pos": "noun", "word": "threshold", "level": 860}, {"example": "All employees must abide by the company's safety rules.", "exampleJa": "全従業員は会社の安全規則に従わなければなりません。", "meaning": "従う", "pos": "verb", "word": "abide", "level": 860}, {"example": "Interest will accrue on the account from the opening date.", "exampleJa": "利息は口座開設日から蓄積されます。", "meaning": "蓄積される", "pos": "verb", "word": "accrue", "level": 860}, {"example": "The report advocates stricter controls on advertising.", "exampleJa": "その報告書は広告に対するより厳しい規制を提唱しています。", "meaning": "提唱する", "pos": "verb", "word": "advocate", "level": 860}, {"example": "An independent panel will arbitrate the labor dispute.", "exampleJa": "独立した委員会が労働紛争を仲裁します。", "meaning": "仲裁する", "pos": "verb", "word": "arbitrate", "level": 860}, {"example": "The firm tried to circumvent the new tax regulations.", "exampleJa": "その会社は新しい税務規制を回避しようとしました。", "meaning": "回避する", "pos": "verb", "word": "circumvent", "level": 860}, {"example": "The manager conceded that the deadline was unrealistic.", "exampleJa": "管理者は、その締め切りが非現実的であることを認めました。", "meaning": "認める", "pos": "verb", "word": "concede", "level": 860}, {"example": "The airline curtailed flights to smaller cities.", "exampleJa": "その航空会社は小規模都市への便を削減しました。", "meaning": "削減する", "pos": "verb", "word": "curtail", "level": 860}, {"example": "The committee decided to defer the decision until Friday.", "exampleJa": "委員会は決定を金曜日まで延期することにしました。", "meaning": "延期する", "pos": "verb", "word": "defer", "level": 860}, {"example": "High prices may deter customers from buying the product.", "exampleJa": "高い価格は、顧客がその製品を買うことを思いとどまらせるかもしれません。", "meaning": "思いとどまらせる", "pos": "verb", "word": "deter", "level": 860}, {"example": "The survey was designed to elicit honest feedback.", "exampleJa": "その調査は率直な意見を引き出すために設計されました。", "meaning": "引き出す", "pos": "verb", "word": "elicit", "level": 860}, {"example": "The city council enacted a new noise ordinance.", "exampleJa": "市議会は新しい騒音条例を制定しました。", "meaning": "制定する", "pos": "verb", "word": "enact", "level": 860}, {"example": "Officers enforce traffic laws in the city center.", "exampleJa": "警官は市中心部で交通法規を執行します。", "meaning": "執行する", "pos": "verb", "word": "enforce", "level": 860}, {"example": "The position will entail frequent travel overseas.", "exampleJa": "その職務には頻繁な海外出張が伴います。", "meaning": "伴う", "pos": "verb", "word": "entail", "level": 860}, {"example": "Delays will only exacerbate the shortage of supplies.", "exampleJa": "遅れは物資不足を悪化させるだけです。", "meaning": "悪化させる", "pos": "verb", "word": "exacerbate", "level": 860}, {"example": "Guests who cancel late may forfeit their deposit.", "exampleJa": "遅れてキャンセルした宿泊客は、預け金を失う場合があります。", "meaning": "失う", "pos": "verb", "word": "forfeit", "level": 860}, {"example": "The program aims to foster cooperation between departments.", "exampleJa": "そのプログラムは部門間の協力を育むことを目指しています。", "meaning": "育む", "pos": "verb", "word": "foster", "level": 860}, {"example": "The design was found to infringe another company's patent.", "exampleJa": "そのデザインは他社の特許を侵害していると判明しました。", "meaning": "侵害する", "pos": "verb", "word": "infringe", "level": 860}, {"example": "The central bank intervened to stabilize the currency.", "exampleJa": "中央銀行は通貨を安定させるために介入しました。", "meaning": "介入する", "pos": "verb", "word": "intervene", "level": 860}, {"example": "Poor quality could jeopardize the company's reputation.", "exampleJa": "品質の低さは会社の評判を危険にさらす可能性があります。", "meaning": "危険にさらす", "pos": "verb", "word": "jeopardize", "level": 860}, {"example": "The owners decided to liquidate the business and sell its assets.", "exampleJa": "所有者たちは事業を清算し、資産を売却することに決めました。", "meaning": "清算する", "pos": "verb", "word": "liquidate", "level": 860}, {"example": "Insurance can mitigate the financial risk of accidents.", "exampleJa": "保険は事故による金銭的リスクを緩和できます。", "meaning": "緩和する", "pos": "verb", "word": "mitigate", "level": 860}, {"example": "Bad weather may preclude outdoor work tomorrow.", "exampleJa": "悪天候により、明日は屋外作業が不可能になるかもしれません。", "meaning": "不可能にする", "pos": "verb", "word": "preclude", "level": 860}, {"example": "The accountant reconciled the bank statement with our records.", "exampleJa": "会計担当者は銀行明細書を私たちの記録と照合して一致させました。", "meaning": "照合して一致させる", "pos": "verb", "word": "reconcile", "level": 860}, {"example": "We will rectify the billing error immediately.", "exampleJa": "請求の誤りを直ちに是正します。", "meaning": "是正する", "pos": "verb", "word": "rectify", "level": 860}, {"example": "Please refrain from using mobile phones during the presentation.", "exampleJa": "プレゼンテーション中は携帯電話の使用をお控えください。", "meaning": "控える", "pos": "verb", "word": "refrain", "level": 860}, {"example": "The director agreed to relinquish control of the subsidiary.", "exampleJa": "その取締役は子会社の支配権を放棄することに同意しました。", "meaning": "放棄する", "pos": "verb", "word": "relinquish", "level": 860}, {"example": "The agency may revoke the license if rules are broken.", "exampleJa": "規則に違反した場合、その機関は許可を取り消す場合があります。", "meaning": "取り消す", "pos": "verb", "word": "revoke", "level": 860}, {"example": "The charity solicits donations from local businesses.", "exampleJa": "その慈善団体は地元企業から寄付を募集しています。", "meaning": "募集する", "pos": "verb", "word": "solicit", "level": 860}, {"example": "The contract stipulates payment within fourteen days.", "exampleJa": "契約では14日以内の支払いが規定されています。", "meaning": "規定する", "pos": "verb", "word": "stipulate", "level": 860}, {"example": "Frequent delays undermined confidence in the supplier.", "exampleJa": "頻繁な遅れがその供給業者への信頼を損ないました。", "meaning": "損なう", "pos": "verb", "word": "undermine", "level": 860}, {"example": "Adverse weather conditions forced the airport to close.", "exampleJa": "不利な天候のため、空港は閉鎖を余儀なくされました。", "meaning": "不利な", "pos": "adjective", "word": "adverse", "level": 860}, {"example": "The ambiguous wording in the contract caused confusion.", "exampleJa": "契約書の曖昧な表現が混乱を引き起こしました。", "meaning": "曖昧な", "pos": "adjective", "word": "ambiguous", "level": 860}, {"example": "Employees complained about arbitrary changes to the schedule.", "exampleJa": "従業員は予定への恣意的な変更について苦情を言いました。", "meaning": "恣意的な", "pos": "adjective", "word": "arbitrary", "level": 860}, {"example": "She presented a coherent plan for expanding overseas.", "exampleJa": "彼女は海外展開に向けた一貫した計画を提示しました。", "meaning": "一貫した", "pos": "adjective", "word": "coherent", "level": 860}, {"example": "This software is compatible with older operating systems.", "exampleJa": "このソフトウェアは古いオペレーティングシステムと互換性があります。", "meaning": "互換性のある", "pos": "adjective", "word": "compatible", "level": 860}, {"example": "A quiet office is conducive to concentrated work.", "exampleJa": "静かなオフィスは集中した仕事の助けになります。", "meaning": "助けになる", "pos": "adjective", "word": "conducive", "level": 860}, {"example": "The cumulative effect of small savings was significant.", "exampleJa": "小さな節約の累積効果は大きなものでした。", "meaning": "累積の", "pos": "adjective", "word": "cumulative", "level": 860}, {"example": "Smoking is detrimental to your health.", "exampleJa": "喫煙は健康に有害です。", "meaning": "有害な", "pos": "adjective", "word": "detrimental", "level": 860}, {"example": "Please make discreet inquiries about the applicant's background.", "exampleJa": "応募者の経歴について慎重に照会してください。", "meaning": "慎重な", "pos": "adjective", "word": "discreet", "level": 860}, {"example": "The manager proposed an equitable distribution of overtime.", "exampleJa": "管理者は残業の公平な配分を提案しました。", "meaning": "公平な", "pos": "adjective", "word": "equitable", "level": 860}, {"example": "The invoice contained an erroneous charge for shipping.", "exampleJa": "請求書には送料に関する誤った請求が含まれていました。", "meaning": "誤った", "pos": "adjective", "word": "erroneous", "level": 860}, {"example": "The government announced a new fiscal policy to support small businesses.", "exampleJa": "政府は中小企業を支援する新しい財政政策を発表しました。", "meaning": "財政の", "pos": "adjective", "word": "fiscal", "level": 860}, {"example": "The company warned of imminent staff reductions.", "exampleJa": "その会社は差し迫った人員削減について警告しました。", "meaning": "差し迫った", "pos": "adjective", "word": "imminent", "level": 860}, {"example": "Risk is inherent in any new business venture.", "exampleJa": "リスクはあらゆる新規事業に本来備わっています。", "meaning": "本来備わっている", "pos": "adjective", "word": "inherent", "level": 860}, {"example": "Customer feedback is integral to product development.", "exampleJa": "顧客の意見は製品開発に不可欠です。", "meaning": "不可欠な", "pos": "adjective", "word": "integral", "level": 860}, {"example": "The watch has an intricate mechanism with many parts.", "exampleJa": "その時計には多くの部品からなる複雑な仕組みがあります。", "meaning": "複雑な", "pos": "adjective", "word": "intricate", "level": 860}, {"example": "The difference in price between the two models is negligible.", "exampleJa": "2つのモデルの価格差は無視できるほど小さいです。", "meaning": "無視できるほど小さい", "pos": "adjective", "word": "negligible", "level": 860}, {"example": "The factory replaced its obsolete equipment last year.", "exampleJa": "その工場は昨年、時代遅れの設備を交換しました。", "meaning": "時代遅れの", "pos": "adjective", "word": "obsolete", "level": 860}, {"example": "Smartphones have become pervasive in daily business.", "exampleJa": "スマートフォンは日常のビジネスに広く行き渡るようになりました。", "meaning": "広く行き渡った", "pos": "adjective", "word": "pervasive", "level": 860}, {"example": "He gave a plausible explanation for the delay.", "exampleJa": "彼は遅れについてもっともらしい説明をしました。", "meaning": "もっともらしい", "pos": "adjective", "word": "plausible", "level": 860}, {"example": "It would be prudent to save part of the bonus.", "exampleJa": "ボーナスの一部を貯蓄するのが慎重でしょう。", "meaning": "慎重な", "pos": "adjective", "word": "prudent", "level": 860}, {"example": "All products undergo rigorous quality testing.", "exampleJa": "すべての製品は厳格な品質検査を受けます。", "meaning": "厳格な", "pos": "adjective", "word": "rigorous", "level": 860}, {"example": "The company reported robust growth in overseas sales.", "exampleJa": "その会社は海外売上のしっかりした成長を報告しました。", "meaning": "しっかりした", "pos": "adjective", "word": "robust", "level": 860}, {"example": "Small businesses are susceptible to rising interest rates.", "exampleJa": "中小企業は金利上昇の影響を受けやすいです。", "meaning": "影響を受けやすい", "pos": "adjective", "word": "susceptible", "level": 860}, {"example": "Oil prices remain volatile due to supply concerns.", "exampleJa": "供給への懸念により、石油価格は変動しやすい状態が続いています。", "meaning": "変動しやすい", "pos": "adjective", "word": "volatile", "level": 860}, {"example": "Admittedly, the new system will take time to learn.", "exampleJa": "確かに、新しいシステムを覚えるには時間がかかります。", "meaning": "確かに", "pos": "adverb", "word": "admittedly", "level": 860}, {"example": "This is arguably the most important decision of the year.", "exampleJa": "これはほぼ間違いなく今年最も重要な決定です。", "meaning": "ほぼ間違いなく", "pos": "adverb", "word": "arguably", "level": 860}, {"example": "The spokesperson categorically denied the rumor.", "exampleJa": "広報担当者はその噂を断固として否定しました。", "meaning": "断固として", "pos": "adverb", "word": "categorically", "level": 860}, {"example": "Small firms were disproportionately affected by the tax increase.", "exampleJa": "中小企業は増税の影響を不釣り合いに受けました。", "meaning": "不釣り合いに", "pos": "adverb", "word": "disproportionately", "level": 860}, {"example": "The manual explicitly warns against using the device outdoors.", "exampleJa": "説明書は、その装置を屋外で使用しないよう明確に警告しています。", "meaning": "明確に", "pos": "adverb", "word": "explicitly", "level": 860}, {"example": "The contract implicitly allows renewal after one year.", "exampleJa": "その契約は、1年後の更新を暗黙のうちに認めています。", "meaning": "暗黙のうちに", "pos": "adverb", "word": "implicitly", "level": 860}, {"example": "Rising costs will inevitably lead to higher prices.", "exampleJa": "コストの上昇は必然的に価格の上昇につながります。", "meaning": "必然的に", "pos": "adverb", "word": "inevitably", "level": 860}, {"example": "The two proposals are intrinsically different in approach.", "exampleJa": "2つの提案はアプローチにおいて本質的に異なります。", "meaning": "本質的に", "pos": "adverb", "word": "intrinsically", "level": 860}, {"example": "Sales increased notably in the Asian market.", "exampleJa": "アジア市場で売上が著しく増加しました。", "meaning": "著しく", "pos": "adverb", "word": "notably", "level": 860}, {"example": "He traveled ostensibly for business, but also visited friends.", "exampleJa": "彼は表向きは仕事で旅行しましたが、友人にも会いました。", "meaning": "表向きは", "pos": "adverb", "word": "ostensibly", "level": 860}, {"example": "The equipment should be inspected periodically.", "exampleJa": "設備は定期的に点検すべきです。", "meaning": "定期的に", "pos": "adverb", "word": "periodically", "level": 860}, {"example": "The workforce is predominantly female in this department.", "exampleJa": "この部門の従業員は主として女性です。", "meaning": "主として", "pos": "adverb", "word": "predominantly", "level": 860}, {"example": "The package will presumably arrive by Friday.", "exampleJa": "その荷物はおそらく金曜日までに届きます。", "meaning": "おそらく", "pos": "adverb", "word": "presumably", "level": 860}, {"example": "The printer has been working only sporadically this week.", "exampleJa": "今週、そのプリンターは散発的にしか動いていません。", "meaning": "散発的に", "pos": "adverb", "word": "sporadically", "level": 860}, {"example": "The company unilaterally changed the terms of the agreement.", "exampleJa": "その会社は合意の条件を一方的に変更しました。", "meaning": "一方的に", "pos": "adverb", "word": "unilaterally", "level": 860}, {"word": "arbitration", "pos": "noun", "meaning": "仲裁", "example": "The two firms agreed to settle the contract dispute through arbitration.", "exampleJa": "両社は契約紛争を仲裁で解決することに合意した。", "level": 990}, {"word": "attrition", "pos": "noun", "meaning": "従業員の自然減少", "example": "The company reduced its workforce through attrition rather than layoffs.", "exampleJa": "その会社は解雇ではなく従業員の自然減少によって人員を減らした。", "level": 990}, {"word": "bottleneck", "pos": "noun", "meaning": "業務の隘路・障害", "example": "Manual data entry has become a bottleneck in the approval process.", "exampleJa": "手作業でのデータ入力が承認プロセスの隘路になっている。", "level": 990}, {"word": "counterpart", "pos": "noun", "meaning": "対応する相手・同等のもの", "example": "She met her counterpart from the Osaka office to discuss the merger.", "exampleJa": "彼女は合併について話し合うため大阪支社の対応する相手と会った。", "level": 990}, {"word": "divestiture", "pos": "noun", "meaning": "事業・資産の売却", "example": "The divestiture of the retail unit is expected to close in March.", "exampleJa": "小売部門の売却は3月に完了する見込みだ。", "level": 990}, {"word": "exemption", "pos": "noun", "meaning": "免除", "example": "Small businesses may qualify for an exemption from the new tax.", "exampleJa": "小規模事業者は新しい税金の免除を受ける資格があるかもしれない。", "level": 990}, {"word": "forfeiture", "pos": "noun", "meaning": "没収・失効", "example": "Late cancellation may result in forfeiture of the deposit.", "exampleJa": "直前のキャンセルでは保証金が没収される場合がある。", "level": 990}, {"word": "furlough", "pos": "noun", "meaning": "一時帰休", "example": "Several employees were placed on furlough during the factory shutdown.", "exampleJa": "工場の操業停止中、数人の従業員が一時帰休となった。", "level": 990}, {"word": "goodwill", "pos": "noun", "meaning": "企業の信用・のれん", "example": "The purchase price reflected the goodwill built up by the brand.", "exampleJa": "買収価格にはそのブランドが築いた信用が反映されていた。", "level": 990}, {"word": "indemnity", "pos": "noun", "meaning": "補償・賠償", "example": "The contract requires the supplier to provide indemnity against losses.", "exampleJa": "契約では供給業者に損失に対する補償が求められている。", "level": 990}, {"word": "infringement", "pos": "noun", "meaning": "権利の侵害", "example": "The court found the design to be an infringement of the patent.", "exampleJa": "裁判所はそのデザインが特許の侵害に当たると判断した。", "level": 990}, {"word": "moratorium", "pos": "noun", "meaning": "猶予期間・一時停止", "example": "The bank granted a six-month moratorium on loan repayments.", "exampleJa": "銀行は融資返済について6か月の猶予期間を認めた。", "level": 990}, {"word": "outlay", "pos": "noun", "meaning": "支出額", "example": "The initial outlay for new equipment exceeded two million yen.", "exampleJa": "新しい設備への初期支出額は200万円を超えた。", "level": 990}, {"word": "patronage", "pos": "noun", "meaning": "顧客の支持・ひいき", "example": "The restaurant thanked its regulars for their continued patronage.", "exampleJa": "そのレストランは常連客の変わらぬ支持に感謝した。", "level": 990}, {"word": "perquisite", "pos": "noun", "meaning": "役得・付加給付", "example": "A company car is a perquisite of the executive position.", "exampleJa": "社用車はその役員職の付加給付である。", "level": 990}, {"word": "predecessor", "pos": "noun", "meaning": "前任者", "example": "The new director plans to continue her predecessor's reforms.", "exampleJa": "新任の取締役は前任者の改革を続ける予定だ。", "level": 990}, {"word": "proviso", "pos": "noun", "meaning": "条件・但し書き", "example": "He accepted the offer with the proviso that he could work remotely.", "exampleJa": "彼はリモートで働けるという条件でそのオファーを受け入れた。", "level": 990}, {"word": "redundancy", "pos": "noun", "meaning": "余剰人員", "example": "Automation led to redundancy in several clerical roles.", "exampleJa": "自動化によりいくつかの事務職で余剰人員が生じた。", "level": 990}, {"word": "requisition", "pos": "noun", "meaning": "請求・要求書", "example": "Please submit a requisition before ordering office supplies.", "exampleJa": "事務用品を注文する前に請求書を提出してください。", "level": 990}, {"word": "severance", "pos": "noun", "meaning": "退職手当", "example": "Departing staff received severance based on years of service.", "exampleJa": "退職するスタッフは勤続年数に応じた退職手当を受け取った。", "level": 990}, {"word": "solicitation", "pos": "noun", "meaning": "勧誘・募集", "example": "The charity sent a solicitation for donations to local businesses.", "exampleJa": "その慈善団体は地元企業に寄付の勧誘を送った。", "level": 990}, {"word": "tenure", "pos": "noun", "meaning": "在職期間", "example": "During his tenure as CEO, profits doubled.", "exampleJa": "彼が最高経営責任者を務めた在職期間中に利益は倍増した。", "level": 990}, {"word": "underwriting", "pos": "noun", "meaning": "保険の引き受け", "example": "Stricter underwriting reduced the insurer's exposure to risk.", "exampleJa": "より厳しい保険の引き受けにより保険会社のリスクが減った。", "level": 990}, {"word": "valuation", "pos": "noun", "meaning": "評価額", "example": "Investors questioned the valuation placed on the startup.", "exampleJa": "投資家はそのスタートアップにつけられた評価額に疑問を呈した。", "level": 990}, {"word": "waiver", "pos": "noun", "meaning": "権利の放棄", "example": "Participants must sign a waiver before joining the workshop.", "exampleJa": "参加者はワークショップに参加する前に権利放棄の書面に署名しなければならない。", "level": 990}, {"word": "adjudicate", "pos": "verb", "meaning": "裁定する", "example": "An independent panel will adjudicate the insurance claim.", "exampleJa": "独立した審査委員会が保険請求を裁定する。", "level": 990}, {"word": "ameliorate", "pos": "verb", "meaning": "改善する", "example": "The new schedule should ameliorate congestion at the loading dock.", "exampleJa": "新しいスケジュールにより荷積み場の混雑が改善されるはずだ。", "level": 990}, {"word": "amortize", "pos": "verb", "meaning": "分割して償却する", "example": "The firm will amortize the loan over ten years.", "exampleJa": "その会社は10年にわたって融資を分割して償却する。", "level": 990}, {"word": "apportion", "pos": "verb", "meaning": "配分する", "example": "Costs will be apportioned among the participating departments.", "exampleJa": "費用は参加する各部門に配分される。", "level": 990}, {"word": "coerce", "pos": "verb", "meaning": "強制する", "example": "Managers must not coerce staff into working unpaid overtime.", "exampleJa": "管理者はスタッフに無給の残業を強制してはならない。", "level": 990}, {"word": "concur", "pos": "verb", "meaning": "同意する", "example": "The auditors concur with the finance team's assessment.", "exampleJa": "監査人は財務チームの評価に同意している。", "level": 990}, {"word": "convene", "pos": "verb", "meaning": "会議を開く・召集する", "example": "The board will convene an emergency meeting on Friday.", "exampleJa": "取締役会は金曜日に緊急会議を開く。", "level": 990}, {"word": "delineate", "pos": "verb", "meaning": "明確に述べる", "example": "The manual delineates each employee's responsibilities.", "exampleJa": "マニュアルには各従業員の責任が明確に述べられている。", "level": 990}, {"word": "deplete", "pos": "verb", "meaning": "使い果たす・枯渇させる", "example": "Heavy spending depleted the project's contingency fund.", "exampleJa": "多額の支出によりプロジェクトの予備費が使い果たされた。", "level": 990}, {"word": "disburse", "pos": "verb", "meaning": "支払う・支出する", "example": "The foundation will disburse grants to selected researchers.", "exampleJa": "財団は選ばれた研究者に助成金を支払う。", "level": 990}, {"word": "divulge", "pos": "verb", "meaning": "漏らす・公表する", "example": "Employees must not divulge confidential client information.", "exampleJa": "従業員は顧客の機密情報を漏らしてはならない。", "level": 990}, {"word": "encroach", "pos": "verb", "meaning": "侵害する・侵食する", "example": "The new development may encroach on protected land.", "exampleJa": "新しい開発は保護区域を侵食するかもしれない。", "level": 990}, {"word": "withhold", "pos": "verb", "meaning": "差し控える・源泉徴収する", "example": "Employers withhold income tax from each paycheck.", "exampleJa": "雇用主は各給与から所得税を源泉徴収する。", "level": 990}, {"word": "extrapolate", "pos": "verb", "meaning": "推定する", "example": "Analysts extrapolated future demand from last year's sales data.", "exampleJa": "アナリストは昨年の販売データから将来の需要を推定した。", "level": 990}, {"word": "impede", "pos": "verb", "meaning": "妨げる", "example": "Poor communication can impede progress on complex projects.", "exampleJa": "コミュニケーション不足は複雑なプロジェクトの進展を妨げることがある。", "level": 990}, {"word": "indemnify", "pos": "verb", "meaning": "補償する", "example": "The insurer agreed to indemnify the company against fire damage.", "exampleJa": "保険会社は火災による損害について会社を補償することに同意した。", "level": 990}, {"word": "invalidate", "pos": "verb", "meaning": "無効にする", "example": "A missing signature may invalidate the contract.", "exampleJa": "署名が欠けていると契約が無効になる場合がある。", "level": 990}, {"word": "prorate", "pos": "verb", "meaning": "比例配分する", "example": "Rent will be prorated for tenants who move in mid-month.", "exampleJa": "月の途中で入居する借主には家賃が比例配分される。", "level": 990}, {"word": "adamant", "pos": "adjective", "meaning": "断固とした", "example": "The director was adamant that the deadline would not move.", "exampleJa": "取締役は締め切りを変更しないと断固としていた。", "level": 990}, {"word": "alleged", "pos": "adjective", "meaning": "申し立てられた・疑いのある", "example": "The company denied the alleged violation of labor laws.", "exampleJa": "その会社は申し立てられた労働法違反を否定した。", "level": 990}, {"word": "amicable", "pos": "adjective", "meaning": "友好的な", "example": "The two partners reached an amicable settlement out of court.", "exampleJa": "両パートナーは裁判外で友好的な和解に達した。", "level": 990}, {"word": "arduous", "pos": "adjective", "meaning": "骨の折れる", "example": "Auditing ten years of records proved an arduous task.", "exampleJa": "10年分の記録の監査は骨の折れる作業だった。", "level": 990}, {"word": "commensurate", "pos": "adjective", "meaning": "見合った", "example": "Salaries should be commensurate with experience and skill.", "exampleJa": "給与は経験と技能に見合ったものであるべきだ。", "level": 990}, {"word": "contentious", "pos": "adjective", "meaning": "論争の的となる", "example": "The proposed fee increase proved highly contentious.", "exampleJa": "提案された料金値上げは大いに論争の的となった。", "level": 990}, {"word": "cumbersome", "pos": "adjective", "meaning": "煩雑な・扱いにくい", "example": "The cumbersome approval process slowed down purchasing.", "exampleJa": "煩雑な承認プロセスが購入を遅らせた。", "level": 990}, {"word": "exorbitant", "pos": "adjective", "meaning": "法外な", "example": "Customers complained about the exorbitant delivery fees.", "exampleJa": "顧客は法外な配送料について苦情を述べた。", "level": 990}, {"word": "impartial", "pos": "adjective", "meaning": "公平な・偏りのない", "example": "An impartial mediator was appointed to resolve the dispute.", "exampleJa": "紛争を解決するため公平な調停者が任命された。", "level": 990}, {"word": "incumbent", "pos": "adjective", "meaning": "現職の", "example": "The incumbent president is seeking a second term.", "exampleJa": "現職の社長は2期目を目指している。", "level": 990}, {"word": "pivotal", "pos": "adjective", "meaning": "極めて重要な", "example": "She played a pivotal role in negotiating the agreement.", "exampleJa": "彼女は合意の交渉で極めて重要な役割を果たした。", "level": 990}, {"word": "resilient", "pos": "adjective", "meaning": "回復力のある", "example": "The supply chain proved resilient during the disruption.", "exampleJa": "サプライチェーンは混乱の中でも回復力があることが分かった。", "level": 990}, {"word": "sporadic", "pos": "adjective", "meaning": "散発的な", "example": "Sporadic outages affected customers in the region.", "exampleJa": "散発的な停電がその地域の顧客に影響した。", "level": 990}, {"word": "unprecedented", "pos": "adjective", "meaning": "前例のない", "example": "The company reported unprecedented growth in online sales.", "exampleJa": "その会社はオンライン販売で前例のない成長を報告した。", "level": 990}, {"word": "allegedly", "pos": "adverb", "meaning": "伝えられるところでは", "example": "The manager allegedly approved expenses without proper receipts.", "exampleJa": "伝えられるところでは、マネージャーは適切な領収書なしに経費を承認した。", "level": 990}, {"word": "conversely", "pos": "adverb", "meaning": "逆に", "example": "Sales rose in urban areas; conversely, rural sales declined.", "exampleJa": "都市部では売上が伸び、逆に農村部では売上が減少した。", "level": 990}, {"word": "exponentially", "pos": "adverb", "meaning": "飛躍的に", "example": "Demand for the service grew exponentially after the launch.", "exampleJa": "そのサービスへの需要は発売後に飛躍的に伸びた。", "level": 990}, {"word": "expressly", "pos": "adverb", "meaning": "明確に", "example": "The policy expressly prohibits sharing passwords.", "exampleJa": "その方針ではパスワードの共有が明確に禁止されている。", "level": 990}, {"word": "hypothetically", "pos": "adverb", "meaning": "仮定として", "example": "Hypothetically, the merger could create a thousand jobs.", "exampleJa": "仮定として、その合併は千人の雇用を生むかもしれない。", "level": 990}, {"word": "incidentally", "pos": "adverb", "meaning": "ちなみに", "example": "Incidentally, the new office opens next Monday.", "exampleJa": "ちなみに、新しいオフィスは来週月曜日に開く。", "level": 990}, {"word": "intermittently", "pos": "adverb", "meaning": "断続的に", "example": "The printer has been working only intermittently all week.", "exampleJa": "プリンターは今週ずっと断続的にしか動いていない。", "level": 990}, {"word": "marginally", "pos": "adverb", "meaning": "わずかに", "example": "Profits were marginally higher than in the previous quarter.", "exampleJa": "利益は前四半期よりわずかに高かった。", "level": 990}, {"word": "overwhelmingly", "pos": "adverb", "meaning": "圧倒的に", "example": "Employees overwhelmingly supported the flexible work policy.", "exampleJa": "従業員は圧倒的に柔軟な勤務制度を支持した。", "level": 990}, {"word": "unequivocally", "pos": "adverb", "meaning": "疑いの余地なく明確に", "example": "The report unequivocally recommends closing the branch.", "exampleJa": "その報告書は支店の閉鎖を疑いの余地なく明確に勧めている。", "level": 990}, {"word": "embargo", "pos": "noun", "meaning": "禁輸措置", "example": "The government imposed an embargo on exports of the restricted components.", "exampleJa": "政府は制限対象部品の輸出に禁輸措置を課した。", "level": 990}, {"word": "escrow", "pos": "noun", "meaning": "第三者預託", "example": "The buyer's deposit will be held in escrow until the property sale closes.", "exampleJa": "買主の手付金は不動産売買が完了するまで第三者に預託される。", "level": 990}, {"word": "covenant", "pos": "noun", "meaning": "契約条項", "example": "The loan agreement contains a covenant limiting additional borrowing.", "exampleJa": "融資契約には追加借入を制限する条項が含まれている。", "level": 990}, {"word": "delinquency", "pos": "noun", "meaning": "延滞", "example": "A rise in loan delinquency prompted the bank to tighten its lending standards.", "exampleJa": "ローンの延滞増加を受け、銀行は融資基準を厳しくした。", "level": 990}, {"word": "remittance", "pos": "noun", "meaning": "送金", "example": "Please send the remittance to the account listed on the invoice.", "exampleJa": "送金は請求書に記載された口座へお願いします。", "level": 990}, {"word": "abrogate", "pos": "verb", "meaning": "廃止する", "example": "The board voted to abrogate the outdated internal regulation.", "exampleJa": "取締役会は時代遅れの社内規則を廃止することを決議した。", "level": 990}, {"word": "apprise", "pos": "verb", "meaning": "知らせる", "example": "Please apprise the client of any change to the delivery schedule.", "exampleJa": "納期に変更があれば顧客に知らせてください。", "level": 990}, {"word": "corroborate", "pos": "verb", "meaning": "裏付ける", "example": "Independent sales records corroborate the manager's forecast.", "exampleJa": "独立した売上記録が管理者の予測を裏付けている。", "level": 990}, {"word": "disallow", "pos": "verb", "meaning": "認めない", "example": "The auditor may disallow expenses that lack supporting receipts.", "exampleJa": "監査人は裏付けとなる領収書がない経費を認めない場合がある。", "level": 990}, {"word": "earmark", "pos": "verb", "meaning": "特定の目的に割り当てる", "example": "The company will earmark part of its profits for equipment upgrades.", "exampleJa": "会社は利益の一部を設備更新に充てる予定だ。", "level": 990}, {"word": "enumerate", "pos": "verb", "meaning": "列挙する", "example": "The report enumerates the risks associated with entering the new market.", "exampleJa": "その報告書は新規市場参入に伴うリスクを列挙している。", "level": 990}, {"word": "expunge", "pos": "verb", "meaning": "抹消する", "example": "The firm agreed to expunge the inaccurate entry from the customer's record.", "exampleJa": "その会社は顧客記録から不正確な記載を抹消することに同意した。", "level": 990}, {"word": "forestall", "pos": "verb", "meaning": "未然に防ぐ", "example": "Early maintenance can forestall costly equipment failures.", "exampleJa": "早期の保守により高額な設備故障を未然に防ぐことができる。", "level": 990}, {"word": "intercede", "pos": "verb", "meaning": "間に入って取りなす", "example": "The mediator interceded when negotiations between the suppliers stalled.", "exampleJa": "供給業者間の交渉が行き詰まった際、調停者が間に入った。", "level": 990}, {"word": "monetize", "pos": "verb", "meaning": "収益化する", "example": "The publisher plans to monetize its archive through subscription access.", "exampleJa": "その出版社は購読アクセスを通じて所蔵資料を収益化する計画だ。", "level": 990}, {"word": "rescind", "pos": "verb", "meaning": "取り消す", "example": "The agency decided to rescind the permit after safety violations were found.", "exampleJa": "安全違反が見つかったため、当局は許可を取り消すことを決定した。", "level": 990}, {"word": "supersede", "pos": "verb", "meaning": "取って代わる", "example": "This revised agreement will supersede all earlier versions.", "exampleJa": "この改訂版契約が以前のすべての版に取って代わる。", "level": 990}, {"word": "ancillary", "pos": "adjective", "meaning": "付随する", "example": "The hotel charges extra for ancillary services such as laundry.", "exampleJa": "そのホテルは洗濯などの付随サービスに追加料金を課す。", "level": 990}, {"word": "dilatory", "pos": "adjective", "meaning": "引き延ばしの", "example": "The committee criticized the contractor's dilatory response to repair requests.", "exampleJa": "委員会は修理依頼に対する業者の遅延的な対応を批判した。", "level": 990}, {"word": "expeditious", "pos": "adjective", "meaning": "迅速な", "example": "We appreciate your expeditious handling of the refund request.", "exampleJa": "返金依頼への迅速な対応に感謝します。", "level": 990}, {"word": "inalienable", "pos": "adjective", "meaning": "譲渡できない", "example": "The license grants a personal and inalienable right to use the software.", "exampleJa": "そのライセンスはソフトウェアを使用する個人的で譲渡できない権利を付与する。", "level": 990}, {"word": "irrevocable", "pos": "adjective", "meaning": "取り消しできない", "example": "Once submitted, the bid is irrevocable for thirty days.", "exampleJa": "提出された入札は30日間取り消しできない。", "level": 990}, {"word": "noncompliant", "pos": "adjective", "meaning": "基準に適合しない", "example": "Noncompliant products were removed from store shelves.", "exampleJa": "基準を満たさない製品は店頭から撤去された。", "level": 990}, {"word": "onerous", "pos": "adjective", "meaning": "負担の大きい", "example": "The new reporting requirements proved onerous for small branches.", "exampleJa": "新しい報告要件は小規模支店にとって過重な負担となった。", "level": 990}, {"word": "precarious", "pos": "adjective", "meaning": "不安定な", "example": "The startup's precarious cash position worried its investors.", "exampleJa": "その新興企業の不安定な資金状況は投資家を心配させた。", "level": 990}, {"word": "solvent", "pos": "adjective", "meaning": "支払能力のある", "example": "Despite falling sales, the retailer remains solvent.", "exampleJa": "売上減少にもかかわらず、その小売業者は支払能力を維持している。", "level": 990}, {"word": "unencumbered", "pos": "adjective", "meaning": "抵当などの負担のない", "example": "The company sold the warehouse as an unencumbered asset.", "exampleJa": "会社はその倉庫を抵当等の負担のない資産として売却した。", "level": 990}, {"word": "exigent", "pos": "adjective", "meaning": "緊急の", "example": "Exigent circumstances required an immediate decision from the director.", "exampleJa": "緊急の事情により取締役の即時判断が必要となった。", "level": 990}, {"word": "forthwith", "pos": "adverb", "meaning": "直ちに", "example": "Employees found in violation of the policy will be suspended forthwith.", "exampleJa": "方針違反が判明した従業員は直ちに停職となる。", "level": 990}, {"word": "heretofore", "pos": "adverb", "meaning": "これまで", "example": "The service was heretofore available only to corporate clients.", "exampleJa": "そのサービスはこれまで法人顧客のみに提供されていた。", "level": 990}, {"word": "retroactively", "pos": "adverb", "meaning": "遡及的に", "example": "The pay increase will apply retroactively to January 1.", "exampleJa": "昇給は1月1日に遡って適用される。", "level": 990}, {"word": "summarily", "pos": "adverb", "meaning": "即座に", "example": "The application was summarily rejected for missing required documents.", "exampleJa": "申請は必要書類の不足により即座に却下された。", "level": 990}, {"word": "tacitly", "pos": "adverb", "meaning": "暗黙のうちに", "example": "By continuing to use the platform, users tacitly accept the revised terms.", "exampleJa": "プラットフォームの利用を続けることで、利用者は改訂条件を暗黙のうちに受け入れる。", "level": 990}];
const WEAK_KEY = "toeic_vocab_weak_v1";
const STATS_KEY = "toeic_vocab_stats_v1";
const RECORDS_KEY = "toeic_vocab_records_v1";
const RECORDS_CAP = 50;
const MODE_LABELS = { all: "全レベル混合", "600": "600点レベル", "730": "730点レベル", "860": "860点レベル", "990": "990点レベル", weak: "苦手復習", retry: "間違えた単語の再挑戦" };
const MODE_ORDER = ["all", "600", "730", "860", "990", "weak", "retry"];
const TIME_LIMIT_MS = 10000;
const POS_LABEL = { noun: "名詞", verb: "動詞", adjective: "形容詞", adverb: "副詞" };

let selectedLevel = "all";
let selectedCount = 10;
let session = null;
let timerId = null;
let questionStartedAt = 0;
let timeLeftMs = TIME_LIMIT_MS;

let wbLevel = "all";
let wbQuery = "";
let wbShown = 50;
const wbOpen = {};
const listen = {
  level: "all", range: "all", section: 0, mode: "auto",
  shuffleOn: false, manualSpeak: false, stage: 1,
  list: [], index: 0, playing: false, paused: false, started: false, finished: false,
  token: 0, gapTimer: null, pendingAction: null
};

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
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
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
  if (name !== "listening") stopListening();
  stopSpeech();
  ["home", "quiz", "result", "records", "wordbook", "listening", "feedback", "backup"].forEach(n => {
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
  if ($("listen-count")) updateListenPreview();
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
  stopSpeech();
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

// ---------- 発音（Web Speech API） ----------
function speechAvailable() {
  return typeof window !== "undefined" && "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined";
}
function pickEnglishVoice() {
  if (!speechAvailable()) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  return voices.find(v => /^en[-_]US/i.test(v.lang)) ||
    voices.find(v => /^en/i.test(v.lang)) || null;
}
function makeUtterance(text, rate) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  const voice = pickEnglishVoice();
  if (voice) u.voice = voice;
  u.rate = rate || 0.9;
  return u;
}
function stopSpeech() {
  if (speechAvailable()) window.speechSynthesis.cancel();
}
function speakText(text, rate) {
  if (!speechAvailable() || !text) return false;
  stopSpeech();
  window.speechSynthesis.speak(makeUtterance(text, rate || 0.9));
  return true;
}
function currentQuizWord() {
  return session && session.questions[session.index]
    ? session.questions[session.index].word : null;
}

// ---------- 検索（一覧） ----------
function wordbookFiltered() {
  const q = wbQuery.trim().toLowerCase();
  return WORDS.filter(w => {
    if (wbLevel !== "all" && String(w.level) !== String(wbLevel)) return false;
    if (!q) return true;
    return w.word.toLowerCase().includes(q) || w.meaning.includes(q) ||
      (w.exampleJa || "").includes(q);
  });
}
function renderWordbook() {
  const list = wordbookFiltered();
  const weak = loadWeak();
  const shown = list.slice(0, wbShown);
  $("wb-count").textContent = list.length + "語中 " + shown.length + "語を表示中" +
    (wbQuery ? "（検索: " + wbQuery + "）" : "");
  $("wb-list").innerHTML = shown.map(w => {
    const key = w.word.toLowerCase();
    const isWeak = !!weak[key];
    const open = !!wbOpen[key];
    let html = '<div class="wb-row" data-word="' + escapeHtml(key) + '">' +
      '<div class="wb-main"><span class="wb-word">' + escapeHtml(w.word) + '</span>' +
      '<span class="wb-pos">' + escapeHtml(POS_LABEL[w.pos] || w.pos) + '・' + w.level + '点</span>' +
      (isWeak ? '<span class="wb-weak-mark">🎯苦手</span>' : '') +
      '<span class="wb-meaning">' + escapeHtml(w.meaning) + '</span>' +
      '<button class="icon-btn" data-action="speak" data-word="' + escapeHtml(key) + '">🔊</button></div>';
    if (open) {
      html += '<div class="wb-detail"><div>' + escapeHtml(w.example || "") + '</div>' +
        '<div class="example-ja">' + escapeHtml(w.exampleJa || "") + '</div>' +
        '<div class="wb-actions">' +
        '<button class="icon-btn" data-action="speak-example" data-word="' + escapeHtml(key) + '">🔊 例文</button>' +
        '<button class="icon-btn' + (isWeak ? ' active' : '') + '" data-action="toggle-weak" data-word="' + escapeHtml(key) + '">' +
        (isWeak ? '🎯 苦手から外す' : '🎯 苦手に追加') + '</button></div></div>';
    }
    return html + '</div>';
  }).join("") || '<p class="note">該当する単語がありません。</p>';
  const more = $("wb-more-btn");
  if (list.length > wbShown) {
    more.classList.remove("hidden");
    more.textContent = "もっと見る（残り" + (list.length - wbShown) + "語）";
  } else {
    more.classList.add("hidden");
  }
}
function findWord(key) {
  return WORDS.find(w => w.word.toLowerCase() === key) || null;
}
function onWordbookClick(e) {
  const btn = e.target.closest ? e.target.closest("[data-action]") : null;
  if (btn) {
    const w = findWord(btn.dataset.word);
    if (!w) return;
    if (btn.dataset.action === "speak") speakText(w.word, 0.9);
    else if (btn.dataset.action === "speak-example") speakText(w.example, 0.9);
    else if (btn.dataset.action === "toggle-weak") {
      const weak = loadWeak();
      const key = w.word.toLowerCase();
      if (weak[key]) delete weak[key];
      else weak[key] = Object.assign({}, w, { wrong: 0, correctStreak: 0, manual: true });
      saveWeak(weak);
      renderWordbook();
    }
    return;
  }
  const row = e.target.closest ? e.target.closest(".wb-row") : null;
  if (row) {
    const key = row.dataset.word;
    wbOpen[key] = !wbOpen[key];
    renderWordbook();
  }
}
function openWordbook() {
  stopTimer();
  wbShown = 50;
  renderWordbook();
  showScreen("wordbook");
}

// ---------- 単語帳（2段階表示・自動再生／コマ送り） ----------
function listenPool() {
  if (listen.range === "weak") {
    return Object.values(loadWeak()).filter(w =>
      listen.level === "all" || String(w.level) === String(listen.level));
  }
  const pool = listen.level === "all" ? WORDS.slice()
    : WORDS.filter(w => String(w.level) === String(listen.level));
  if (listen.range === "section") {
    return pool.slice(listen.section * 100, listen.section * 100 + 100);
  }
  return pool;
}
function listenSectionCount() {
  const pool = listen.level === "all" ? WORDS
    : WORDS.filter(w => String(w.level) === String(listen.level));
  return Math.max(1, Math.ceil(pool.length / 100));
}
function renderListenSections() {
  const wrap = $("listen-section-wrap");
  if (listen.range !== "section") { wrap.classList.add("hidden"); return; }
  wrap.classList.remove("hidden");
  const n = listenSectionCount();
  if (listen.section >= n) listen.section = 0;
  const box = $("listen-section-chips");
  box.innerHTML = "";
  for (let i = 0; i < n; i++) {
    const btn = document.createElement("button");
    btn.className = "chip" + (i === listen.section ? " selected" : "");
    btn.textContent = "Section " + (i + 1) + "（" + (i * 100 + 1) + "〜" + Math.min((i + 1) * 100, listen.level === "all" ? WORDS.length : WORDS.filter(w => String(w.level) === String(listen.level)).length) + "語目）";
    btn.dataset.section = String(i);
    btn.addEventListener("click", () => {
      listen.section = i;
      renderListenSections();
      resetListening();
    });
    box.appendChild(btn);
  }
}
function currentListenWord() {
  return listen.list[listen.index] || null;
}
function updateListenPreview() {
  renderListenSections();
  const pool = listenPool();
  const ok = speechAvailable();
  $("listen-unsupported").classList.toggle("hidden", ok);
  let msg;
  if (listen.range === "weak" && pool.length === 0) {
    msg = "苦手単語がまだありません。選手権で間違えた単語や、検索で🎯追加した単語がここに入ります。";
  } else {
    msg = "学習対象: " + pool.length + "語" + (listen.shuffleOn ? "（シャッフル）" : "");
  }
  $("listen-count").textContent = msg;
  updateListenControls();
}
function updateListenControls() {
  const pool = listenPool();
  const has = pool.length > 0;
  const ok = speechAvailable();
  const w = currentListenWord();
  $("listen-play-btn").disabled = !ok || !has;
  $("listen-step-btn").disabled = !has;
  $("listen-prev-btn").disabled = !has || (!listen.finished && listen.index === 0 && listen.stage === 1);
  $("listen-next-btn").disabled = !has || listen.finished ||
    (listen.index >= listen.list.length - 1 && listen.stage === 2);
  $("listen-speak-word-btn").disabled = !ok || !w;
  $("listen-speak-example-btn").disabled = !ok || !w;
  $("listen-play-btn").classList.toggle("hidden", listen.mode !== "auto");
  $("listen-step-btn").classList.toggle("hidden", listen.mode !== "manual");
  updateListenPlayBtn();
}
function renderListenCurrent() {
  const w = currentListenWord();
  const detail = $("listen-detail");
  if (!w) {
    $("listen-progress").textContent = listen.finished
      ? "学習が終わりました 🎉"
      : (listenPool().length === 0 ? "学習対象の単語がありません"
        : (listen.mode === "auto" ? "再生ボタンを押すと始まります" : "「意味を見る」で進めます"));
    $("listen-stage").textContent = "";
    $("listen-word").textContent = "";
    detail.classList.add("hidden");
    $("listen-step-btn").textContent = listen.finished ? "最初から" : "意味を見る";
    updateListenControls();
    return;
  }
  $("listen-progress").textContent = (listen.index + 1) + " / " + listen.list.length + "語目";
  $("listen-stage").textContent = listen.stage === 1
    ? "まず英単語だけ。意味を思い浮かべてみましょう"
    : "意味と例文を確認しましょう";
  $("listen-word").textContent = w.word;
  $("listen-pos").textContent = (POS_LABEL[w.pos] || w.pos) + " ・ " + w.level + "点レベル";
  $("listen-meaning").textContent = w.meaning;
  $("listen-example").textContent = w.example || "";
  $("listen-example-ja").textContent = w.exampleJa || "";
  detail.classList.toggle("hidden", listen.stage !== 2);
  $("listen-step-btn").textContent = listen.stage === 1 ? "意味を見る"
    : (listen.index >= listen.list.length - 1 ? "終了する" : "次の単語");
  updateListenControls();
}
function updateListenPlayBtn() {
  $("listen-play-btn").textContent = listen.playing && !listen.paused ? "⏸" : "▶";
}
function clearListenGap() {
  if (listen.gapTimer !== null) { clearTimeout(listen.gapTimer); listen.gapTimer = null; }
}
function stopListening() {
  listen.token += 1;
  listen.playing = false;
  listen.paused = false;
  listen.pendingAction = null;
  clearListenGap();
  stopSpeech();
  if ($("listen-play-btn")) updateListenPlayBtn();
}
function rebuildListenList() {
  const pool = listenPool();
  listen.list = listen.shuffleOn ? shuffle(pool) : pool.slice();
  listen.index = 0;
  listen.stage = 1;
  listen.started = false;
  listen.finished = false;
}
function resetListening() {
  stopListening();
  rebuildListenList();
  updateListenPreview();
  renderListenCurrent();
}
function listenRate() { return parseFloat($("listen-rate").value) || 0.9; }
function listenGapMs() { return Math.round((parseFloat($("listen-gap").value) || 0) * 1000); }
function scheduleListenAction(action, token) {
  listen.pendingAction = action;
  clearListenGap();
  listen.gapTimer = setTimeout(() => {
    listen.gapTimer = null;
    const act = listen.pendingAction;
    listen.pendingAction = null;
    if (token !== listen.token || !listen.playing || listen.paused) return;
    if (act) act();
  }, listenGapMs());
}
function speakAutoText(text, token, after) {
  if (token !== listen.token || !listen.playing) return;
  if (!text) { scheduleListenAction(after, token); return; }
  const u = makeUtterance(text, listenRate());
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    if (token !== listen.token || !listen.playing) return;
    scheduleListenAction(after, token);
  };
  u.onend = finish;
  u.onerror = (e) => {
    if (e && (e.error === "interrupted" || e.error === "canceled")) return;
    finish();
  };
  window.speechSynthesis.speak(u);
}
function playAutoCurrent() {
  const w = currentListenWord();
  if (!w) { finishListening(); return; }
  listen.stage = 1;
  renderListenCurrent();
  const token = ++listen.token;
  speakAutoText(w.word, token, () => {
    listen.stage = 2;
    renderListenCurrent();
    speakAutoText(w.example, token, () => {
      listen.index += 1;
      if (listen.index >= listen.list.length) finishListening();
      else playAutoCurrent();
    });
  });
}
function finishListening() {
  listen.playing = false;
  listen.paused = false;
  listen.pendingAction = null;
  clearListenGap();
  listen.index = listen.list.length;
  listen.finished = true;
  listen.started = false;
  renderListenCurrent();
  updateListenPlayBtn();
}
function toggleListenPlay() {
  if (listen.mode !== "auto" || !speechAvailable()) return;
  if (listen.playing && !listen.paused) {
    listen.paused = true;
    window.speechSynthesis.pause();
    clearListenGap();
    updateListenPlayBtn();
    return;
  }
  if (listen.playing && listen.paused) {
    listen.paused = false;
    window.speechSynthesis.resume();
    if (listen.pendingAction && listen.gapTimer === null) {
      scheduleListenAction(listen.pendingAction, listen.token);
    }
    updateListenPlayBtn();
    return;
  }
  if (!listen.list.length || listen.finished) rebuildListenList();
  if (!listen.list.length) { updateListenPreview(); renderListenCurrent(); return; }
  listen.playing = true;
  listen.paused = false;
  listen.started = true;
  listen.finished = false;
  updateListenPlayBtn();
  playAutoCurrent();
}
function maybeSpeakManual(text) {
  if (listen.mode === "manual" && listen.manualSpeak && text) {
    speakText(text, listenRate());
  }
}
function manualStep() {
  if (listen.mode !== "manual") return;
  if (listen.finished) {
    rebuildListenList();
    renderListenCurrent();
    const w = currentListenWord();
    if (w) maybeSpeakManual(w.word);
    return;
  }
  const w = currentListenWord();
  if (!w) return;
  listen.started = true;
  if (listen.stage === 1) {
    listen.stage = 2;
    renderListenCurrent();
    maybeSpeakManual(w.example);
  } else if (listen.index >= listen.list.length - 1) {
    finishListening();
  } else {
    listen.index += 1;
    listen.stage = 1;
    renderListenCurrent();
    const next = currentListenWord();
    if (next) maybeSpeakManual(next.word);
  }
}
function stepListening(delta) {
  if (!listen.list.length) {
    rebuildListenList();
    renderListenCurrent();
    return;
  }
  const wasPlaying = listen.mode === "auto" && listen.playing;
  stopListening();
  if (listen.finished) {
    listen.finished = false;
    listen.index = delta < 0 ? listen.list.length - 1 : 0;
  } else if (delta < 0 && listen.stage === 2 && listen.index === 0) {
    listen.stage = 1;
    renderListenCurrent();
    return;
  } else {
    listen.index = Math.max(0, Math.min(listen.list.length - 1, listen.index + delta));
  }
  listen.stage = 1;
  listen.started = true;
  renderListenCurrent();
  if (wasPlaying) {
    listen.playing = true;
    listen.paused = false;
    updateListenPlayBtn();
    playAutoCurrent();
  } else if (listen.mode === "manual") {
    const w = currentListenWord();
    if (w) maybeSpeakManual(w.word);
  }
}
function setListenMode(mode) {
  listen.mode = mode;
  resetListening();
}
function openListening() {
  stopTimer();
  resetListening();
  showScreen("listening");
}



// ---------- バックアップ（書き出し／読み込み） ----------
let pendingBackup = null;
function isPlainObject(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
function numOr(v, fallback) {
  const n = Number(v);
  return isFinite(n) ? n : fallback;
}
function clampInt(v, min, max) {
  return Math.max(min, Math.min(max, Math.round(numOr(v, min))));
}
function sanitizeWeak(raw) {
  if (!isPlainObject(raw)) throw new Error("苦手単語データの形式が正しくありません。");
  const out = {};
  Object.keys(raw).forEach(key => {
    const e = raw[key];
    if (!isPlainObject(e) || typeof e.word !== "string" || !e.word.trim()) return;
    const wordKey = e.word.trim().toLowerCase();
    const canonical = WORDS.find(w => w.word.toLowerCase() === wordKey);
    const base = canonical ? Object.assign({}, canonical) : {
      word: e.word.trim(),
      pos: typeof e.pos === "string" ? e.pos : "noun",
      meaning: typeof e.meaning === "string" ? e.meaning : "",
      example: typeof e.example === "string" ? e.example : "",
      exampleJa: typeof e.exampleJa === "string" ? e.exampleJa : "",
      level: clampInt(e.level, 0, 9999)
    };
    base.wrong = clampInt(e.wrong, 0, 100000);
    base.correctStreak = clampInt(e.correctStreak, 0, 100000);
    if (typeof e.lastWrong === "string" && !isNaN(new Date(e.lastWrong).getTime())) {
      base.lastWrong = e.lastWrong;
    }
    out[wordKey] = base;
  });
  return out;
}
function sanitizeStats(raw) {
  if (!isPlainObject(raw)) throw new Error("学習記録データの形式が正しくありません。");
  const answered = clampInt(raw.answered, 0, 100000000);
  return {
    answered: answered,
    correct: Math.min(answered, clampInt(raw.correct, 0, 100000000)),
    streak: clampInt(raw.streak, 0, 100000),
    lastDate: (typeof raw.lastDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastDate)) ? raw.lastDate : ""
  };
}
function sanitizeRecords(raw) {
  if (!isPlainObject(raw)) throw new Error("記録データの形式が正しくありません。");
  const out = {};
  Object.keys(raw).forEach(groupKey => {
    const parts = groupKey.split("|");
    const mode = parts[0];
    const count = parseInt(parts[1], 10);
    if (!MODE_LABELS[mode] || !isFinite(count) || count <= 0 || !Array.isArray(raw[groupKey])) return;
    const list = [];
    raw[groupKey].forEach(r => {
      if (!isPlainObject(r)) return;
      const date = typeof r.date === "string" ? r.date : "";
      if (!date || isNaN(new Date(date).getTime())) return;
      const recCount = clampInt(r.count, 1, 100000);
      const correct = Math.min(recCount, clampInt(r.correct, 0, 100000));
      list.push({
        id: typeof r.id === "string" && r.id ? r.id : (date + "-" + numOr(r.score, 0) + "-" + correct),
        mode: mode,
        modeLabel: typeof r.modeLabel === "string" && r.modeLabel ? r.modeLabel : MODE_LABELS[mode],
        count: recCount,
        score: clampInt(r.score, 0, 100000000),
        correct: correct,
        accuracy: clampInt(r.accuracy, 0, 100),
        maxCombo: clampInt(r.maxCombo, 0, 100000),
        rank: typeof r.rank === "string" ? r.rank.slice(0, 4) : "",
        date: date
      });
    });
    list.sort((a, b) => String(a.date).localeCompare(String(b.date)));
    if (list.length) out[recordGroupKey(mode, count)] = list.slice(-RECORDS_CAP);
  });
  return out;
}
function sanitizeSettings(raw) {
  if (!isPlainObject(raw)) return null;
  const level = String(raw.selectedLevel || "all");
  const count = parseInt(raw.selectedCount, 10);
  return {
    selectedLevel: MODE_LABELS[level] && level !== "weak" && level !== "retry" ? level : "all",
    selectedCount: [10, 20, 30].includes(count) ? count : 10
  };
}
function countRecords(records) {
  return Object.values(records || {}).reduce((sum, list) => sum + (Array.isArray(list) ? list.length : 0), 0);
}
function backupSummaryText(data) {
  const s = data.stats || {};
  return "苦手単語 " + Object.keys(data.weak || {}).length + "語 ・ 記録 " + countRecords(data.records) +
    "件 ・ 解いた問題 " + (s.answered || 0) + "問（正解 " + (s.correct || 0) + "問）・ 連続学習 " + (s.streak || 0) + "日";
}
function buildBackupData() {
  return {
    app: "TOEIC単語選手権",
    appId: "toeic-vocab",
    version: APP_VERSION,
    exportedAt: new Date().toISOString(),
    data: {
      weak: sanitizeWeak(loadWeak()),
      stats: sanitizeStats(loadStats()),
      records: sanitizeRecords(loadRecords()),
      settings: { selectedLevel: selectedLevel, selectedCount: selectedCount }
    }
  };
}
function validateBackup(obj) {
  if (!isPlainObject(obj)) throw new Error("バックアップファイルの形式が正しくありません。");
  if (obj.appId !== "toeic-vocab" && obj.app !== "TOEIC単語選手権") {
    throw new Error("TOEIC単語選手権のバックアップファイルではありません。");
  }
  if (!isPlainObject(obj.data)) throw new Error("バックアップの中身が見つかりません。");
  const hasAny = ["weak", "stats", "records"].some(k => k in obj.data);
  if (!hasAny) throw new Error("バックアップの中身が見つかりません。");
  return {
    version: typeof obj.version === "string" ? obj.version : "",
    exportedAt: typeof obj.exportedAt === "string" ? obj.exportedAt : "",
    data: {
      weak: "weak" in obj.data ? sanitizeWeak(obj.data.weak) : {},
      stats: "stats" in obj.data ? sanitizeStats(obj.data.stats) : sanitizeStats({}),
      records: "records" in obj.data ? sanitizeRecords(obj.data.records) : {},
      settings: sanitizeSettings(obj.data.settings)
    }
  };
}
function mergeWeak(current, incoming) {
  const out = Object.assign({}, current);
  Object.keys(incoming).forEach(key => {
    const cur = out[key];
    const inc = incoming[key];
    if (!cur) { out[key] = inc; return; }
    const curWrong = cur.wrong || 0;
    const incWrong = inc.wrong || 0;
    if (incWrong > curWrong) { out[key] = inc; return; }
    if (incWrong === curWrong) {
      const curTime = cur.lastWrong ? new Date(cur.lastWrong).getTime() : 0;
      const incTime = inc.lastWrong ? new Date(inc.lastWrong).getTime() : 0;
      if (incTime > curTime) out[key] = inc;
    }
  });
  return out;
}
function mergeStats(current, incoming) {
  const answered = Math.max(current.answered || 0, incoming.answered || 0);
  const correct = Math.min(answered, Math.max(current.correct || 0, incoming.correct || 0));
  let streakSource = current;
  if ((incoming.lastDate || "") > (current.lastDate || "")) streakSource = incoming;
  else if ((incoming.lastDate || "") === (current.lastDate || "") &&
           (incoming.streak || 0) > (current.streak || 0)) streakSource = incoming;
  return {
    answered: answered,
    correct: correct,
    streak: streakSource.streak || 0,
    lastDate: streakSource.lastDate || ""
  };
}
function mergeRecords(current, incoming) {
  const out = {};
  const keys = new Set(Object.keys(current).concat(Object.keys(incoming)));
  keys.forEach(key => {
    const seen = {};
    const list = [];
    (current[key] || []).concat(incoming[key] || []).forEach(r => {
      const dedupeKey = r.id || [r.date, r.score, r.count, r.correct, r.maxCombo].join("|");
      if (seen[dedupeKey]) return;
      seen[dedupeKey] = true;
      list.push(r);
    });
    list.sort((a, b) => String(a.date).localeCompare(String(b.date)));
    if (list.length) out[key] = list.slice(-RECORDS_CAP);
  });
  return out;
}
function renderBackupCurrent() {
  const el = $("backup-current");
  if (!el) return;
  el.textContent = "この端末のデータ: " + backupSummaryText({
    weak: loadWeak(), stats: loadStats(), records: loadRecords()
  });
}
function setBackupImportEnabled(enabled) {
  $("backup-merge-btn").disabled = !enabled;
  $("backup-overwrite-btn").disabled = !enabled;
}
function openBackup() {
  stopTimer();
  pendingBackup = null;
  setBackupImportEnabled(false);
  $("backup-import-info").textContent = "";
  $("backup-status").textContent = "";
  const fileInput = $("backup-file");
  if (fileInput) fileInput.value = "";
  renderBackupCurrent();
  showScreen("backup");
}
function exportBackup() {
  const backup = buildBackupData();
  const now = new Date();
  const ymd = now.getFullYear() + String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");
  const filename = "toeic-vocab-backup-" + ymd + ".json";
  try {
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    $("backup-status").textContent = "書き出しました（" + filename + "）。" + backupSummaryText(backup.data);
  } catch (e) {
    $("backup-status").textContent = "書き出しに失敗しました。このブラウザではファイルのダウンロードができない可能性があります。";
  }
}
function handleBackupFile(file) {
  pendingBackup = null;
  setBackupImportEnabled(false);
  $("backup-import-info").textContent = "";
  if (!file) return;
  const readText = file.text ? file.text() : new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
  Promise.resolve(readText).then(text => {
    let parsed;
    try { parsed = JSON.parse(text); }
    catch (e) { throw new Error("JSONファイルとして読み込めませんでした。"); }
    pendingBackup = validateBackup(parsed);
    const when = pendingBackup.exportedAt ? formatDate(pendingBackup.exportedAt) : "日時不明";
    const ver = pendingBackup.version ? "・" + pendingBackup.version : "";
    $("backup-import-info").textContent = "読み込むデータ（書き出し: " + when + ver + "）: " +
      backupSummaryText(pendingBackup.data) +
      "。合流は今のデータと統合し、上書きは今のデータを置き換えます。";
    $("backup-status").textContent = "";
    setBackupImportEnabled(true);
  }).catch(e => {
    pendingBackup = null;
    setBackupImportEnabled(false);
    $("backup-status").textContent = "読み込めませんでした: " + (e && e.message ? e.message : "ファイルを確認してください。") +
      " 今のデータは変更していません。";
  });
}
function applyBackup(mode) {
  if (!pendingBackup) return;
  const incoming = pendingBackup.data;
  let weak, stats, records;
  if (mode === "overwrite") {
    weak = incoming.weak;
    stats = incoming.stats;
    records = incoming.records;
    if (incoming.settings) {
      selectedLevel = incoming.settings.selectedLevel;
      selectedCount = incoming.settings.selectedCount;
    }
  } else {
    weak = mergeWeak(sanitizeWeak(loadWeak()), incoming.weak);
    stats = mergeStats(sanitizeStats(loadStats()), incoming.stats);
    records = mergeRecords(sanitizeRecords(loadRecords()), incoming.records);
  }
  const okWeak = storageSet(WEAK_KEY, weak);
  const okStats = storageSet(STATS_KEY, stats);
  const okRecords = storageSet(RECORDS_KEY, records);
  pendingBackup = null;
  setBackupImportEnabled(false);
  $("backup-import-info").textContent = "";
  const fileInput = $("backup-file");
  if (fileInput) fileInput.value = "";
  refreshHome();
  renderBackupCurrent();
  if (okWeak && okStats && okRecords) {
    $("backup-status").textContent = (mode === "overwrite" ? "上書きで取り込みました。" : "合流して取り込みました。") +
      " " + backupSummaryText({ weak: weak, stats: stats, records: records });
  } else {
    $("backup-status").textContent = "取り込みましたが、このブラウザではデータの保存ができませんでした。ブラウザの設定を確認してください。";
  }
}

let feedbackType = "感想";
function buildFeedbackText() {
  const body = ($("feedback-text").value || "").trim();
  return "【TOEIC単語選手権 フィードバック】\n種類: " + feedbackType + "\nバージョン: " + APP_VERSION + "\n\n" + body;
}
function openFeedback() {
  stopTimer();
  $("feedback-status").textContent = "";
  showScreen("feedback");
}
async function copyFeedback() {
  const body = ($("feedback-text").value || "").trim();
  if (!body) {
    $("feedback-status").textContent = "内容を入力してください。";
    return;
  }
  const text = buildFeedbackText();
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    $("feedback-status").textContent = "コピーしました。下のボタンでGitHubを開き、貼り付けて送信してください。";
  } catch (e) {
    $("feedback-status").textContent = "コピーできませんでした。入力した内容を手動でコピーして、GitHubに貼り付けてください。";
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
  $("wordbook-btn").addEventListener("click", openWordbook);
  $("listening-btn").addEventListener("click", openListening);
  $("wordbook-home-btn").addEventListener("click", goHome);
  $("listening-home-btn").addEventListener("click", goHome);
  $("feedback-btn").addEventListener("click", openFeedback);
  $("feedback-home-btn").addEventListener("click", goHome);
  $("feedback-copy-btn").addEventListener("click", copyFeedback);
  $("backup-btn").addEventListener("click", openBackup);
  $("backup-home-btn").addEventListener("click", goHome);
  $("backup-export-btn").addEventListener("click", exportBackup);
  $("backup-file").addEventListener("change", e => handleBackupFile(e.target.files && e.target.files[0]));
  $("backup-merge-btn").addEventListener("click", () => applyBackup("merge"));
  $("backup-overwrite-btn").addEventListener("click", () => {
    if (confirm("今のデータを、読み込んだデータで上書きしますか？")) applyBackup("overwrite");
  });
  bindChips("feedback-type-chips", "type", v => { feedbackType = v; });
  bindChips("wb-level-chips", "level", v => { wbLevel = v; wbShown = 50; renderWordbook(); });
  $("wb-search").addEventListener("input", e => { wbQuery = e.target.value; wbShown = 50; renderWordbook(); });
  $("wb-more-btn").addEventListener("click", () => { wbShown += 50; renderWordbook(); });
  $("wb-list").addEventListener("click", onWordbookClick);
  bindChips("listen-level-chips", "level", v => { listen.level = v; listen.section = 0; resetListening(); });
  bindChips("listen-range-chips", "range", v => { listen.range = v; listen.section = 0; resetListening(); });
  bindChips("listen-mode-chips", "mode", v => { setListenMode(v); });
  $("listen-shuffle-btn").addEventListener("click", () => {
    listen.shuffleOn = !listen.shuffleOn;
    $("listen-shuffle-btn").classList.toggle("selected", listen.shuffleOn);
    resetListening();
  });
  $("listen-manual-speak-btn").addEventListener("click", () => {
    listen.manualSpeak = !listen.manualSpeak;
    $("listen-manual-speak-btn").classList.toggle("selected", listen.manualSpeak);
    if (listen.manualSpeak && listen.mode === "manual") {
      const w = currentListenWord();
      if (w) speakText(listen.stage === 2 ? w.example : w.word, listenRate());
    } else if (!listen.manualSpeak) {
      stopSpeech();
    }
  });
  $("listen-rate").addEventListener("input", e => {
    $("listen-rate-val").textContent = parseFloat(e.target.value).toFixed(1) + "x";
  });
  $("listen-gap").addEventListener("input", e => {
    $("listen-gap-val").textContent = e.target.value + "秒";
  });
  $("listen-play-btn").addEventListener("click", toggleListenPlay);
  $("listen-step-btn").addEventListener("click", manualStep);
  $("listen-speak-word-btn").addEventListener("click", () => {
    const w = currentListenWord();
    if (w) speakText(w.word, listenRate());
  });
  $("listen-speak-example-btn").addEventListener("click", () => {
    const w = currentListenWord();
    if (w) speakText(w.example, listenRate());
  });
  $("listen-prev-btn").addEventListener("click", () => stepListening(-1));
  $("listen-next-btn").addEventListener("click", () => stepListening(1));
  $("q-speak-btn").addEventListener("click", () => {
    const w = currentQuizWord();
    if (w) speakText(w.word, 0.9);
  });
  $("fb-speak-word-btn").addEventListener("click", () => {
    const w = currentQuizWord();
    if (w) speakText(w.word, 0.9);
  });
  $("fb-speak-example-btn").addEventListener("click", () => {
    const w = currentQuizWord();
    if (w) speakText(w.example, 0.9);
  });
  if (!speechAvailable()) {
    ["q-speak-btn", "fb-speak-word-btn", "fb-speak-example-btn"].forEach(id => {
      $(id).disabled = true;
      $(id).title = "このブラウザでは音声読み上げが使えません";
    });
  }
  if (speechAvailable() && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = function () {};
  }
  refreshHome();
  showScreen("home");
}
if (typeof document !== "undefined" && document.getElementById) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
}
