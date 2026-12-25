// Six everyday dialogues. Reworded from Learn/Test, not copied from them.
// Tone changes the other person's words; the answer stays calm and plain.
export const DIALOGUE_TONES = ["curious", "hostile", "academic", "emotional"];

export const DIALOGUES = [
  { id: "evidence", questionId: "evidence", title: "No evidence for God",
    tones: {
      curious: ["How can we know God is real if we cannot see Him?", "But is that really evidence?"],
      hostile: ["Prove God scientifically, or it’s irrational.", "Then there’s no evidence."],
      academic: ["What evidence would meet a scientific standard?", "That still sounds unfalsifiable."],
      emotional: ["I want to believe, but I just don’t see proof.", "What if I’m only believing because I want comfort?"]
    },
    apologist: "What kind of proof do you mean? Science tests physical things. God made everything, so He isn’t a thing in a lab.",
    apologist2: "I wouldn’t say there is no evidence. Creation, conscience, and Jesus are evidence. We also both trust logic, even though logic isn’t tested in a lab.",
    scripture: { ref: "Romans 1:20", phrase: "his invisible attributes… have been clearly perceived" } },
  { id: "evil", questionId: "evil", title: "Evil and suffering",
    tones: {
      curious: ["If God is good, why is there so much suffering?", "Why doesn’t He stop it now?"],
      hostile: ["A good God would not allow this. So He isn’t real.", "He could stop it. He just doesn’t care."],
      academic: ["Doesn’t suffering disprove an all-good, all-powerful God?", "That does not explain every case."],
      emotional: ["If God is good, why did this happen?", "He could stop it."]
    },
    apologist: "I’m really sorry. I don’t know every reason. But suffering doesn’t mean God is absent or evil.",
    apologist2: "He will judge evil and make all things new. Jesus also suffered for us, so God is not distant from pain.",
    scripture: { ref: "Revelation 21:4", phrase: "He will wipe away every tear from their eyes" } },
  { id: "morality", questionId: "morality", title: "Morality without God",
    tones: {
      curious: ["Can’t people be good without God?", "So why bring God into it?"],
      hostile: ["I’m moral without your God. I don’t need Christianity.", "Morality is just what society agrees on."],
      academic: ["Can’t ethics stand on human well-being alone?", "Who decides what well-being means?"],
      emotional: ["Are you saying I’m a bad person because I don’t believe?", "I try hard to do right."]
    },
    apologist: "You can do real good, and I’m glad you do. My question is deeper: why is right truly right, not just preferred?",
    apologist2: "I believe God made us in His image and wrote His law on our hearts. That also shows why we need mercy, because none of us keeps that law perfectly.",
    scripture: { ref: "Romans 2:15", phrase: "the work of the law is written on their hearts" } },
  { id: "bible", questionId: "bible", title: "Can we trust the Bible?",
    tones: {
      curious: ["How do you know the Bible is true?", "What about parts that seem to disagree?"],
      hostile: ["The Bible is full of contradictions. Why trust it?", "People just changed it over time."],
      academic: ["What is your basis for biblical reliability?", "Aren’t there textual variants?"],
      emotional: ["I want to trust it, but some parts trouble me.", "What if I have doubts?"]
    },
    apologist: "That’s a fair question. Let’s look at one passage at a time instead of assuming the whole book fails.",
    apologist2: "Many hard parts become clearer in context. And the center is Jesus, who treated Scripture as God’s word and rose from the dead. Doubts are a reason to read carefully, not to walk away.",
    scripture: { ref: "2 Timothy 3:16", phrase: "All Scripture is breathed out by God" } },
  { id: "science", questionId: "science", title: "Science and Genesis",
    tones: {
      curious: ["Doesn’t science explain life without God?", "What about evolution?"],
      hostile: ["Science disproved Genesis. Christians ignore facts.", "You just reject science when it disagrees."],
      academic: ["How do you relate scientific findings to Genesis?", "Aren’t origins claims different from repeatable tests?"],
      emotional: ["I feel torn between church and science class.", "Do I have to choose?"]
    },
    apologist: "I’m thankful for science. It helps us study the world God made. The bigger question is how we interpret the past.",
    apologist2: "Facts don’t speak for themselves; we all bring starting points. I start with Scripture, so I read nature as God’s creation, not as an accident.",
    scripture: { ref: "Psalm 19:1", phrase: "The heavens declare the glory of God" } },
  { id: "hell", questionId: "hell", title: "Is hell fair?",
    tones: {
      curious: ["Would a loving God really send people to hell?", "What about good people?"],
      hostile: ["Hell makes God a monster.", "That’s just fear to control people."],
      academic: ["Is eternal punishment proportionate?", "How is that just?"],
      emotional: ["Hell scares me. What about people I love?", "Is there hope for them?"]
    },
    apologist: "It’s a serious question, and I don’t say it lightly. God is loving, and He is also just. Sin against a holy God is not small.",
    apologist2: "The good news is that Jesus bore judgment for sinners. God does not ask us to save ourselves; He calls us to turn and trust Christ.",
    scripture: { ref: "John 3:16", phrase: "whoever believes in him should not perish but have eternal life" } }
];

export const DIALOGUES_KO = {
  evidence: { title: "하나님에 대한 증거가 없다",
    tones: {
      curious: ["하나님을 볼 수 없는데 어떻게 알 수 있나요?", "그것이 정말 증거인가요?"],
      hostile: ["과학적으로 하나님을 증명하세요. 아니면 비이성적입니다.", "그러면 증거가 없는 것입니다."],
      academic: ["과학적 기준을 만족할 증거는 무엇입니까?", "그래도 반증할 수 없는 주장 같습니다."],
      emotional: ["믿고 싶지만 증거가 보이지 않습니다.", "위로받고 싶어서 믿는 것뿐이면 어떡하죠?"]
    },
    apologist: "어떤 증명을 말합니까? 과학은 물질적인 것을 검사합니다. 하나님은 모든 것을 만드셨으므로 실험실 안의 물건이 아닙니다.",
    apologist2: "증거가 없다고 말하지 않겠습니다. 창조, 양심, 예수님이 증거입니다. 우리 둘 다 논리를 신뢰하지만, 논리도 실험실에서 검사하지 않습니다.",
    phrase: "그의 보이지 않는 속성들이 분명히 보여" },
  evil: { title: "악과 고통",
    tones: {
      curious: ["하나님이 선하시다면 왜 고통이 이렇게 많습니까?", "왜 지금 막지 않으십니까?"],
      hostile: ["선한 하나님은 이것을 허락하지 않을 것입니다. 그러니 하나님은 없습니다.", "막을 수 있는데도 신경 쓰지 않는 것입니다."],
      academic: ["고통은 전선하고 전능한 하나님을 부정하지 않습니까?", "그것은 모든 경우를 설명하지 못합니다."],
      emotional: ["하나님이 선하시다면 왜 이런 일이 일어났습니까?", "하나님은 막으실 수 있습니다."]
    },
    apologist: "정말 안타깝습니다. 모든 이유를 알지는 못합니다. 그러나 고통이 하나님이 안 계시거나 악하시다는 뜻은 아닙니다.",
    apologist2: "하나님은 악을 심판하시고 모든 것을 새롭게 하실 것입니다. 예수님도 우리를 위해 고난을 받으셨으므로 하나님은 고통에서 멀리 계시지 않습니다.",
    phrase: "그들의 눈에서 모든 눈물을 닦아 주시리니" },
  morality: { title: "하나님 없는 도덕",
    tones: {
      curious: ["하나님 없이도 선하게 살 수 있지 않습니까?", "그러면 왜 하나님을 끌어들입니까?"],
      hostile: ["나는 당신의 하나님 없이도 도덕적입니다. 기독교가 필요 없습니다.", "도덕은 사회가 합의한 것뿐입니다."],
      academic: ["윤리는 인간의 행복만으로 설 수 있지 않습니까?", "행복이 무엇인지는 누가 정합니까?"],
      emotional: ["믿지 않으니 제가 나쁜 사람이라는 말입니까?", "저는 바르게 살려고 힘씁니다."]
    },
    apologist: "당신은 실제로 선한 일을 할 수 있고, 저도 기쁩니다. 제 질문은 더 깊습니다. 왜 옳은 것이 단순한 선호가 아니라 참으로 옳습니까?",
    apologist2: "하나님은 우리를 하나님의 형상으로 만드시고 그분의 법을 마음에 쓰셨다고 믿습니다. 우리 중 누구도 그 법을 완전히 지키지 못하므로 자비가 필요함도 보여 줍니다.",
    phrase: "율법의 행위가 그들의 마음에 쓰여" },
  bible: { title: "성경을 신뢰할 수 있는가",
    tones: {
      curious: ["성경이 참인 것을 어떻게 압니까?", "서로 달라 보이는 부분은 어떻습니까?"],
      hostile: ["성경은 모순투성이입니다. 왜 신뢰합니까?", "사람들이 시간이 지나며 바꾸었습니다."],
      academic: ["성경의 신뢰성의 근거는 무엇입니까?", "본문 이문이 있지 않습니까?"],
      emotional: ["신뢰하고 싶지만 어떤 부분은 마음에 걸립니다.", "의심이 있으면 어떡합니까?"]
    },
    apologist: "좋은 질문입니다. 책 전체가 실패했다고 가정하지 말고 한 구절씩 살펴봅시다.",
    apologist2: "어려운 부분은 문맥 안에서 분명해지는 경우가 많습니다. 중심은 예수님이며, 예수님은 성경을 하나님의 말씀으로 대하시고 죽은 자 가운데서 살아나셨습니다. 의심은 떠나야 할 이유가 아니라 주의 깊게 읽을 이유입니다.",
    phrase: "모든 성경은 하나님의 감동으로 된 것으로" },
  science: { title: "과학과 창세기",
    tones: {
      curious: ["과학이 하나님 없이 생명을 설명하지 않습니까?", "진화는 어떻습니까?"],
      hostile: ["과학이 창세기를 반증했습니다. 그리스도인은 사실을 무시합니다.", "동의하지 않을 때만 과학을 거부합니다."],
      academic: ["과학적 발견과 창세기를 어떻게 연결합니까?", "기원에 대한 주장은 반복 가능한 검사와 다르지 않습니까?"],
      emotional: ["교회와 과학 수업 사이에서 마음이 갈립니다.", "하나를 골라야 합니까?"]
    },
    apologist: "과학에 감사합니다. 과학은 하나님이 만드신 세상을 연구하도록 돕습니다. 더 큰 질문은 과거를 어떻게 해석하느냐입니다.",
    apologist2: "사실은 스스로 말하지 않습니다. 우리 모두 출발점을 가지고 옵니다. 저는 성경에서 출발하므로 자연을 우연이 아니라 하나님의 창조로 읽습니다.",
    phrase: "하늘이 하나님의 영광을 선포하고" },
  hell: { title: "지옥은 공정한가",
    tones: {
      curious: ["사랑의 하나님이 정말 사람을 지옥에 보내십니까?", "선한 사람들은 어떻습니까?"],
      hostile: ["지옥은 하나님을 괴물로 만듭니다.", "그것은 사람을 통제하려는 두려움일 뿐입니다."],
      academic: ["영원한 형벌은 비례에 맞습니까?", "그것이 어떻게 공정합니까?"],
      emotional: ["지옥이 무섭습니다. 제가 사랑하는 사람들은 어떻습니까?", "그들에게 소망이 있습니까?"]
    },
    apologist: "진지한 질문이며 가볍게 말하지 않겠습니다. 하나님은 사랑이시고 또한 공의로우십니다. 거룩한 하나님께 대한 죄는 작지 않습니다.",
    apologist2: "좋은 소식은 예수님이 죄인들을 위해 심판을 받으셨다는 것입니다. 하나님은 우리에게 스스로 구원하라고 하지 않으시고, 돌이켜 그리스도를 신뢰하라고 부르십니다.",
    phrase: "그를 믿는 자마다 멸망하지 않고 영생을 얻게 하려 하심이라" }
};
