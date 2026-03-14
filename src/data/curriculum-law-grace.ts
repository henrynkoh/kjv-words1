import type { CurriculumWeek } from "./curriculum-types";

/** Week 1: Foundation of Grace – Laying the Cornerstone (Group 1: Easiest) */
const week1Intro =
  "This week we lay the foundation by examining scriptures that establish the contrast between the Law and Grace. We explore the distinct source of each, how salvation is offered through grace as a gift of God, and begin to see the unique message of Paul compared to the earlier ministry of Jesus, with Christ as the Cornerstone for the Church, His body.";

const week1Verses = [
  {
    id: "jn-1-17",
    reference: "John 1:17 (KJV)",
    kjv: "For the law was given by Moses, but grace and truth came by Jesus Christ.",
    korean: "율법은 모세로 말미암아 주어진 것이요, 은혜와 진리는 예수 그리스도로 말미암아 온 것이라.",
    keyPassage:
      "This verse contrasts the legal system given through Moses with the new era of grace and truth that arrived through Jesus, highlighting a change in God's dealings.",
  },
  {
    id: "eph-2-8-9",
    reference: "Ephesians 2:8-9 (KJV)",
    kjv: "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: Not of works, lest any man should boast.",
    korean:
      "너희가 믿음으로 말미암아 은혜로 구원을 받았으니 이것은 너희에게서 난 것이 아니요, 하나님의 선물이니라. 행위에서 난 것이 아니니 아무도 자랑하지 못하게 하려 하심이라.",
    keyPassage:
      "Salvation comes solely by grace through faith, not earned or deserved. This free gift of God removes all grounds for human boasting.",
  },
  {
    id: "rom-6-14",
    reference: "Romans 6:14 (KJV)",
    kjv: "For sin shall not have dominion over you: for ye are not under the law, but under grace.",
    korean: "죄가 너희를 다스리지 못하리니 이는 너희가 율법 아래 있지 아니하고 은혜 아래 있음이라.",
    keyPassage:
      "Believers are now under the power of grace, not the law. Sin no longer has dominion because the Law's demand is satisfied by Christ's sacrifice.",
  },
  {
    id: "1cor-15-3-4",
    reference: "1 Corinthians 15:3-4 (KJV)",
    kjv: "For I delivered unto you first of all that which I also received, how that Christ died for our sins according to the scriptures; And that he was buried, and that he rose again the third day according to the scriptures:",
    korean:
      "내가 받은 것을 너희에게 먼저 전하였나니 이것은 곧 성경대로 그리스도께서 우리의 죄들로 인하여 죽으시고 장사되셨다가 성경대로 셋째 날에 다시 살아나셨다는 것이라.",
    keyPassage:
      "Paul's core gospel message is Christ's substitutionary death for our sins, His burial and His resurrection—the very foundation of the grace gospel.",
  },
  {
    id: "mt-4-23",
    reference: "Matthew 4:23 (KJV)",
    kjv: "And Jesus went about all Galilee, teaching in their synagogues, and preaching the gospel of the kingdom, and healing all manner of sickness and all manner of disease among the people.",
    korean:
      "예수님께서 온 갈릴리를 두루 다니시며 그들의 회당들에서 가르치시고 왕국의 복음을 선포하시며 백성 가운데서 모든 종류의 질병과 모든 종류의 허약을 고치시니라.",
    keyPassage:
      "This reveals the initial ministry of Christ proclaiming the imminence of the kingdom, focusing on Israel, with miracles in preparation of His coming reign.",
  },
  {
    id: "rom-10-4",
    reference: "Romans 10:4 (KJV)",
    kjv: "For Christ is the end of the law for righteousness to every one that believeth.",
    korean: "그리스도께서는 믿는 모든 사람에게 의를 이루시기 위하여 율법의 끝이 되시느니라.",
    keyPassage:
      "The Law's goal is met in Christ, who is the means of righteousness for all who believe, not through perfect legal obedience, but by grace through faith.",
  },
  {
    id: "rom-3-28",
    reference: "Romans 3:28 (KJV)",
    kjv: "Therefore we conclude that a man is justified by faith without the deeds of the law.",
    korean: "그러므로 우리가 결론을 내리기를 사람이 율법의 행위와 상관없이 믿음으로 의롭게 되느니라 하노라.",
    keyPassage:
      "Righteousness is not achieved by keeping the law, but by faith in Christ, separate from human efforts, which sets free the believer through grace.",
  },
  {
    id: "gal-5-18",
    reference: "Galatians 5:18 (KJV)",
    kjv: "But if ye be led of the Spirit, ye are not under the law.",
    korean: "그러나 너희가 성령에 의해 인도받으면 율법 아래 있지 아니하니라.",
    keyPassage:
      "Believers guided by the Holy Spirit are not bound by the law, but by grace. Through grace we can now live righteously by the power of the Spirit.",
  },
  {
    id: "1cor-12-27",
    reference: "1 Corinthians 12:27 (KJV)",
    kjv: "Now ye are the body of Christ, and members in particular.",
    korean: "이제 너희는 그리스도의 몸이요, 지체들이라.",
    keyPassage:
      "The church, composed of believers in the grace dispensation, is Christ's body, a spiritual entity with each believer a functional part of the whole.",
  },
  {
    id: "gal-1-11-12",
    reference: "Galatians 1:11-12 (KJV)",
    kjv: "But I certify you, brethren, that the gospel which was preached of me is not after man. For I neither received it of man, neither was I taught it, but by the revelation of Jesus Christ.",
    korean:
      "그러나 형제들아, 내가 너희에게 확증하노니 내가 전한 복음은 사람을 따른 것이 아니니라. 이는 내가 사람에게서 그것을 받지도 아니하였고 배우지도 아니하였으나 오직 예수 그리스도의 계시로 받은 것이기 때문이라.",
    keyPassage:
      "Paul's gospel wasn't from human teaching but a direct revelation from Jesus, distinguishing it from the gospels given through the other apostles.",
  },
];

const week1Discussion = [
  "What are the key differences between the law and grace as highlighted in these verses?",
  "Why is salvation called a 'gift' in Ephesians 2:8-9?",
  "How does 1 Corinthians 15:3-4 present the core of the grace gospel?",
  "How do this week's verses show that the kingdom gospel and grace gospel are distinct?",
  "How is the church the body of Christ?",
  "How did Paul receive his gospel?",
];

/** Week 2: The Grace Gospel – Building on the Foundation (Group 2) */
const week2Intro =
  "Having established the foundation of grace, this week we delve deeper into the grace gospel and its characteristics, comparing it to the kingdom gospel. We see how the law served its purpose by highlighting our need for salvation through grace, and that God's grace overcomes even the abundance of sin. We explore freedom in Christ and serving Him in newness of the Spirit, the unity of the Church, and Paul as the apostle to the Gentiles.";

const week2Verses = [
  {
    id: "gal-2-16",
    reference: "Galatians 2:16 (KJV)",
    kjv: "Knowing that a man is not justified by the works of the law, but by the faith of Jesus Christ, even we have believed in Jesus Christ, that we might be justified by the faith of Christ, and not by the works of the law: for by the works of the law shall no flesh be justified.",
    korean:
      "사람이 율법의 행위로 의롭게 되지 아니하고 오직 예수 그리스도의 믿음으로 되는 줄을 알므로 우리도 예수 그리스도를 믿었으니 이것은 우리가 율법의 행위로가 아니라 그리스도의 믿음으로 의롭게 되려 함이라. 율법의 행위로는 어떤 육체도 의롭게 될 수 없느니라.",
    keyPassage: "Justification is not achieved through adherence to the law but by faith in Jesus, for the law can never make anyone righteous.",
  },
  {
    id: "rom-5-20-21",
    reference: "Romans 5:20-21 (KJV)",
    kjv: "Moreover the law entered, that the offence might abound. But where sin abounded, grace did much more abound: That as sin hath reigned unto death, even so might grace reign through righteousness unto eternal life by Jesus Christ our Lord.",
    korean:
      "율법이 들어온 것은 범죄가 더 많아지게 하려 함이라. 그러나 죄가 더 많아진 곳에 은혜가 더욱 넘쳐났나니 이것은 죄가 사망 안에서 다스린 것같이 은혜도 의를 통하여 영원한 생명에 이르도록 예수 그리스도 우리 주로 말미암아 다스리게 하려 함이라.",
    keyPassage: "Though the law made sin more evident, God's grace is greater, providing righteousness and eternal life through Christ that overcomes sin and death.",
  },
  {
    id: "mt-10-7-8",
    reference: "Matthew 10:7-8 (KJV)",
    kjv: "And as ye go, preach, saying, The kingdom of heaven is at hand. Heal the sick, cleanse the lepers, raise the dead, cast out devils: freely ye have received, freely give.",
    korean:
      "너희가 가면서 선포하여 이르되, 하늘의 왕국이 가까이 왔다고 하라. 병든 자들을 고치고 나병 환자들을 깨끗하게 하며 죽은 자들을 일으키고 마귀들을 내쫓되 너희가 거저 받았으니 거저 주라.",
    keyPassage: "The disciples were commanded to preach the Kingdom, with miraculous validation, focusing on an earthly reign and restoration for Israel.",
  },
  {
    id: "acts-3-19-21",
    reference: "Acts 3:19-21 (KJV)",
    kjv: "Repent ye therefore, and be converted, that your sins may be blotted out, when the times of refreshing shall come from the presence of the Lord; And he shall send Jesus Christ, which before was preached unto you: Whom the heaven must receive until the times of restitution of all things, which God hath spoken by the mouth of all his holy prophets since the world began.",
    korean:
      "그러므로 너희는 회개하고 돌이키라. 그리하면 너희 죄들이 지워질 것이며 또 주께서 너희에게서 기분 좋은 때들이 이르게 하시고 너희에게 먼저 선포하신 예수 그리스도를 보내시리라. 하늘은 모든 것이 회복되는 때까지 그분을 받아야만 하리니 이 일은 하나님께서 세상이 시작된 이래로 자신의 모든 거룩한 대언자들의 입으로 말씀하신 것이라.",
    keyPassage: "Peter's sermon called for Israel's repentance so that their sins may be blotted out for a future earthly kingdom and the Messiah's return.",
  },
  {
    id: "gal-5-1",
    reference: "Galatians 5:1 (KJV)",
    kjv: "Stand fast therefore in the liberty wherewith Christ hath made us free, and be not entangled again with the yoke of bondage.",
    korean: "그러므로 그리스도께서 우리를 자유롭게 하신 그 자유 안에서 굳건히 서고 다시 속박의 멍에에 얽매이지 말라.",
    keyPassage: "Believers are urged to remain free from the constraints of the law, not return to legalism, but to enjoy the liberty Christ has already provided through grace.",
  },
  {
    id: "rom-7-6",
    reference: "Romans 7:6 (KJV)",
    kjv: "But now we are delivered from the law, that being dead wherein we were held; that we should serve in newness of spirit, and not in the oldness of the letter.",
    korean:
      "그러나 이제 우리는 우리가 붙잡혀 있던 것에서 죽음으로써 율법에서 해방되었으니 이것은 우리가 영의 새로움 안에서 섬기고 문자의 낡은 것 안에서 섬기지 아니하게 하려 함이라.",
    keyPassage: "Believers have been set free from the Law's external demands, now serving God through the Spirit and not through obedience to external rules.",
  },
  {
    id: "eph-4-4-6",
    reference: "Ephesians 4:4-6 (KJV)",
    kjv: "There is one body, and one Spirit, even as ye are called in one hope of your calling; One Lord, one faith, one baptism, One God and Father of all, who is above all, and through all, and in you all.",
    korean:
      "한 몸이 있고 한 성령이 있나니 이와 같이 너희도 너희를 부르신 소망 안에서 부르심을 받았느니라. 한 주님, 한 믿음, 한 침례가 있고 만물 위에 계시고 만물을 통하여 모든 사람 안에 계시는 한 하나님 곧 만물의 아버지께서 계시느니라.",
    keyPassage: "The unity of the Church is emphasized through a shared Spirit, Lord, faith, baptism, and God, highlighting that the Church is one and connected.",
  },
  {
    id: "rom-11-13",
    reference: "Romans 11:13 (KJV)",
    kjv: "For I speak to you Gentiles, inasmuch as I am the apostle of the Gentiles, I magnify mine office:",
    korean: "내가 너희 이방인들에게 말하노니 내가 이방인들의 사도인 만큼 내 직분을 높이노라.",
    keyPassage: "Paul directly identifies himself as the apostle to the Gentiles, highlighting his specific ministry which was a new dispensation.",
  },
  {
    id: "gal-3-24-25",
    reference: "Galatians 3:24-25 (KJV)",
    kjv: "Wherefore the law was our schoolmaster to bring us unto Christ, that we might be justified by faith. But after that faith is come, we are no longer under a schoolmaster.",
    korean:
      "그러므로 율법은 우리를 그리스도께로 인도하는 훈육 교사였으니 이것은 우리가 믿음으로 의롭게 되게 하려 함이라. 그러나 믿음이 온 뒤로는 우리가 더 이상 훈육 교사 아래 있지 아니하노라.",
    keyPassage: "The law's purpose was to point to Christ, leading us to faith; now that faith has come, the Law is no longer required.",
  },
  {
    id: "eph-4-11-12",
    reference: "Ephesians 4:11-12 (KJV)",
    kjv: "And he gave some, apostles; and some, prophets; and some, evangelists; and some, pastors and teachers; For the perfecting of the saints, for the work of the ministry, for the edifying of the body of Christ:",
    korean:
      "그분께서 어떤 사람을 사도로, 어떤 사람을 대언자로, 어떤 사람을 복음 전도자로, 어떤 사람을 목사와 교사로 주셨으니 이것은 성도들을 완전하게 하고 사역의 일을 하게 하며 그리스도의 몸을 세우게 하려 하심이라.",
    keyPassage: "Various spiritual gifts are given to the church to equip believers, to work for the ministry, and to edify the body of Christ.",
  },
];

const week2Discussion = [
  "How does grace 'abound' when sin increases? (Romans 5:20-21)",
  "How does the law act as a 'schoolmaster'? (Galatians 3:24-25)",
  "Why should believers stand fast in their liberty and not return to legalistic requirements? (Galatians 5:1)",
  "How are believers now to serve God? (Romans 7:6)",
  "How is the church connected by one spirit?",
  "What is the significance of Paul being the apostle of the Gentiles?",
];

/** Week 3: Right Division – Understanding the Covenants and Paul's Role (Group 3) */
const week3Intro =
  "This week we explore rightly dividing the word by examining the distinctions between the old covenant under the law and the new covenant of grace, emphasizing Paul's unique role as the master builder for the church age. We see that attempts to gain righteousness by keeping the law are incompatible with grace. We explore Paul's ministry by revelation, his specific focus on the Gentiles, and the grace dispensation's unique message, a future gospel proclamation, and how the Law provides knowledge of sin but no power for change.";

const week3Verses = [
  {
    id: "gal-3-10-11",
    reference: "Galatians 3:10-11 (KJV)",
    kjv: "For as many as are of the works of the law are under the curse: for it is written, Cursed is every one that continueth not in all things which are written in the book of the law to do them. But that no man is justified by the law in the sight of God, it is evident: for, The just shall live by faith.",
    korean:
      "율법의 행위에 속한 자들은 다 저주 아래 있나니 기록된바, 누구든지 율법 책에 기록된 모든 일을 항상 행하지 아니하면 저주를 받는다 하였기 때문이라. 그러나 누구도 율법으로 하나님 앞에서 의롭게 되지 못한다는 것은 분명하니 이는 의로운 자는 믿음으로 살리라 하였기 때문이라.",
    keyPassage: "Reliance on works of the law brings a curse, as perfect obedience is required, whereas justification is given through faith, not the law.",
  },
  {
    id: "gal-5-4",
    reference: "Galatians 5:4 (KJV)",
    kjv: "Christ is become of no effect unto you, whosoever of you are justified by the law; ye are fallen from grace.",
    korean: "율법으로 의롭게 되려 하는 너희는 누구든지 그리스도와 상관없게 되었고 은혜에서 떨어져 나갔느니라.",
    keyPassage: "Seeking justification by law makes Christ's work ineffective and removes one from the grace of God, emphasizing the incompatibility of the two.",
  },
  {
    id: "mt-24-14",
    reference: "Matthew 24:14 (KJV)",
    kjv: "And this gospel of the kingdom shall be preached in all the world for a witness unto all nations; and then shall the end come.",
    korean: "이 왕국의 복음이 모든 민족에게 증언되기 위하여 온 세상에 선포되리니 그제야 끝이 오리라.",
    keyPassage: "This speaks of a future preaching of the Kingdom gospel in the tribulation for a witness before Christ's return, not the grace gospel for salvation.",
  },
  {
    id: "2cor-3-6-17",
    reference: "2 Corinthians 3:6, 17 (KJV)",
    kjv: "Who also hath made us able ministers of the new testament; not of the letter, but of the spirit: for the letter killeth, but the spirit giveth life... Now the Lord is that Spirit: and where the Spirit of the Lord is, there is liberty.",
    korean:
      "또한 그분께서 우리를 새 상속 언약의 능력 있는 사역자들로 삼으셨으니 이것은 문자가 아닌 영에 의한 것이라. 문자는 죽이나 영은 생명을 주느니라... 이제 주께서는 그 영이시니 주의 영이 있는 곳에는 자유가 있느니라.",
    keyPassage: "Ministry should be based on the Spirit, not the law, which brings condemnation but the Spirit gives life, bringing true freedom.",
  },
  {
    id: "eph-3-2-9",
    reference: "Ephesians 3:2-9 (KJV)",
    kjv: "If ye have heard of the dispensation of the grace of God which is given me to you-ward: How that by revelation he made known unto me the mystery... Which in other ages was not made known unto the sons of men... That the Gentiles should be fellowheirs, and of the same body... Unto me, who am less than the least of all saints, is this grace given, that I should preach among the Gentiles the unsearchable riches of Christ...",
    korean:
      "만일 너희가 너희를 향하여 내게 주신 하나님의 은혜의 경륜에 대하여 들었을진대 곧 계시로 그분께서 내게 그 신비를 알게 하신 것이라... 그 신비는 이제 성령으로 말미암아... 다른 시대들에는 사람들의 아들들에게 알려지지 아니하였으니 곧 이방인들이 복음으로 말미암아 그리스도 안에서 함께 상속자가 되고 같은 몸이 되고... 모든 성도들 가운데 가장 작은 자보다 더 작은 자인 내게 이 은혜를 주셨으니...",
    keyPassage: "Paul received a revelation about a mystery - that the Gentiles are now fellow heirs in the Church, the Body of Christ, which was previously hidden.",
  },
  {
    id: "1tim-2-7",
    reference: "1 Timothy 2:7 (KJV)",
    kjv: "Whereunto I am ordained a preacher, and an apostle, (I speak the truth in Christ, and lie not;) a teacher of the Gentiles.",
    korean: "내가 이 일을 위하여 선포자와 사도로 임명되었으며 (내가 그리스도 안에서 진리를 말하고 거짓말하지 아니하노니) 이방인들의 교사가 되었노라.",
    keyPassage: "Paul emphasizes his divine appointment to preach, be an apostle, and to be the teacher to the Gentiles in this current dispensation of grace.",
  },
  {
    id: "eph-5-29-30",
    reference: "Ephesians 5:29-30 (KJV)",
    kjv: "For no man ever yet hated his own flesh; but nourisheth and cherisheth it, even as the Lord the church: For we are members of his body, of his flesh, and of his bones.",
    korean:
      "자기의 육체를 미워하는 사람은 아무도 없으며 오히려 주께서 교회를 돌보시는 것같이 자기의 육체를 양육하고 소중히 여기느니라. 우리는 그분의 몸의 지체들이며 그분의 살과 뼈로 되어 있느니라.",
    keyPassage: "Christ's loving care for the Church is likened to a man's care for his own body, showing that believers are essential, intimate parts of the body.",
  },
  {
    id: "col-1-18",
    reference: "Colossians 1:18 (KJV)",
    kjv: "And he is the head of the body, the church: who is the beginning, the firstborn from the dead; that in all things he might have the preeminence.",
    korean: "그분은 몸 곧 교회의 머리시니 그분은 시작이시며 죽은 자들로부터 처음 나신 분이시니라. 이것은 그분께서 모든 일에서 으뜸이 되려 하심이라.",
    keyPassage: "Christ is the supreme head of the church, holding ultimate authority, leadership, and preeminence over the whole body.",
  },
  {
    id: "rom-3-20",
    reference: "Romans 3:20 (KJV)",
    kjv: "Therefore by the deeds of the law there shall no flesh be justified in his sight: for by the law is the knowledge of sin.",
    korean: "그러므로 율법의 행위로는 어떤 육체도 그분의 눈앞에서 의롭게 되지 못하나니 이는 율법으로는 죄를 알게 됨이라.",
    keyPassage: "The law's purpose is not to justify, but to reveal sin, highlighting human inadequacy to achieve righteousness through works.",
  },
  {
    id: "rom-4-4-5",
    reference: "Romans 4:4-5 (KJV)",
    kjv: "Now to him that worketh is the reward not reckoned of grace, but of debt. But to him that worketh not, but believeth on him that justifieth the ungodly, his faith is counted for righteousness.",
    korean:
      "이제 일하는 자에게는 그 보상이 은혜로 여겨지지 않고 빚으로 여겨지거니와 일하지 아니할지라도 경건하지 않은 자를 의롭다 하시는 분을 믿는 자에게는 그의 믿음이 의로 여겨지느니라.",
    keyPassage: "Grace is not earned by working; rather, faith in the One who justifies the ungodly is what counts for righteousness.",
  },
];

const week3Discussion = [
  "What are the consequences of seeking justification through the law? (Galatians 3:10, 5:4)",
  "What is the purpose of the kingdom gospel?",
  "How does the Spirit bring freedom? (2 Corinthians 3:6, 17)",
  "What is the mystery given to Paul, and how does it relate to the Church? (Ephesians 3:2-9)",
  "How does Christ nourish the church?",
  "What is the meaning of Christ being the head of the Church?",
  "What does it mean that faith is 'counted for righteousness'?",
];

/** Week 4: Building Wisely – Living Under Grace and Preparing for the Judgment (Group 4) */
const week4Intro =
  "This final week applies the principles of grace to daily life and prepares us for the future judgment of believers. We see how Paul was given the gospel for the Gentiles and how the cross has united both Jews and Gentiles. We examine how the church has now become Christ's body and manifestation, the importance of each member in the Church, and Christ as the supreme head. We recognize that grace isn't a license to sin but a transformative power that enables us to live righteously. We must understand that, as believers, we will stand before the Judgment Seat of Christ for reward in the future.";

const week4Verses = [
  {
    id: "acts-1-6",
    reference: "Acts 1:6 (KJV)",
    kjv: "When they therefore were come together, they asked of him, saying, Lord, wilt thou at this time restore again the kingdom to Israel?",
    korean: "그러므로 그들이 함께 모였을 때에 그분께 여쭈어 이르되, 주여, 주께서 이 때에 왕국을 이스라엘에게 다시 회복시켜 주시려 하시나이까, 하매",
    keyPassage: "Even after the resurrection, the disciples still focused on a literal, earthly kingdom restoration for Israel, not the current Church age.",
  },
  {
    id: "gal-2-7-9",
    reference: "Galatians 2:7-9 (KJV)",
    kjv: "But contrariwise, when they saw that the gospel of the uncircumcision was committed unto me, as the gospel of the circumcision was unto Peter... And when James, Cephas, and John, who seemed to be pillars, perceived the grace that was given unto me, they gave to me and Barnabas the right hands of fellowship; that we should go unto the heathen, and they unto the circumcision.",
    korean:
      "오히려 반대로 그들이 깨달은 것은 할례받지 않은 사람들의 복음이 내게 맡겨진 것같이 할례받은 사람들의 복음이 베드로에게 맡겨졌다는 것이라... 또 기둥으로 여겨지던 야고보와 게바와 요한이 내게 주신 은혜를 깨달았을 때에 그들이 나와 바나바에게 교제의 오른손을 주었으니 이것은 우리가 이방인들에게 가고 그들은 할례자들에게 가게 하려 함이라.",
    keyPassage: "Paul was designated to preach the gospel to Gentiles and Peter to the Jews; their ministries affirmed by other apostles recognizing the Grace of God given to Paul.",
  },
  {
    id: "titus-2-11-12",
    reference: "Titus 2:11-12 (KJV)",
    kjv: "For the grace of God that bringeth salvation hath appeared to all men, Teaching us that, denying ungodliness and worldly lusts, we should live soberly, righteously, and godly, in this present world;",
    korean:
      "이는 모든 사람에게 구원을 가져다주는 하나님의 은혜가 나타났기 때문이라. 그 은혜가 우리를 가르치시되 우리가 경건하지 아니함과 세상적인 정욕들을 부인하고 이 현 세상에서 신중하고 의롭고 경건하게 살아야 할 것을 가르치시느니라.",
    keyPassage: "Grace doesn't just save; it also teaches us to live godly lives in this present world by denying worldly lusts and pursuing righteousness.",
  },
  {
    id: "2tim-1-11",
    reference: "2 Timothy 1:11 (KJV)",
    kjv: "Whereunto I am appointed a preacher, and an apostle, and a teacher of the Gentiles.",
    korean: "내가 이 일을 위하여 선포자로, 사도로, 또 이방인들의 교사로 임명되었노라.",
    keyPassage: "Paul reiterates his appointed ministry as a preacher, apostle, and teacher to the Gentiles, demonstrating his calling to teach the grace gospel.",
  },
  {
    id: "rom-6-14-15",
    reference: "Romans 6:14-15 (KJV)",
    kjv: "For sin shall not have dominion over you: for ye are not under the law, but under grace. What then? shall we sin, because we are not under the law, but under grace? God forbid.",
    korean:
      "죄가 너희를 다스리지 못하리니 이는 너희가 율법 아래 있지 아니하고 은혜 아래 있음이라. 그러면 어찌하리요? 우리가 율법 아래 있지 아니하고 은혜 아래 있다고 하여 죄를 지으리요? 결코 그럴 수 없느니라.",
    keyPassage: "Believers are not under the law's constraints, but freedom under grace doesn't permit sin; grace empowers us to not sin through the Spirit.",
  },
  {
    id: "eph-1-22-23",
    reference: "Ephesians 1:22-23 (KJV)",
    kjv: "And hath put all things under his feet, and gave him to be the head over all things to the church, Which is his body, the fulness of him that filleth all in all.",
    korean:
      "또 모든 것을 그분의 발아래 두시고 그분을 모든 것 위에 교회의 머리로 주셨느니라. 그 교회는 그분의 몸이요, 모든 것 안에서 모든 것을 채우시는 분의 충만함이니라.",
    keyPassage: "Christ's authority is above all creation and he is head over the church, which is his body and manifestation on earth, and makes up his fullness.",
  },
  {
    id: "eph-2-13-16",
    reference: "Ephesians 2:13-16 (KJV)",
    kjv: "But now in Christ Jesus ye who sometimes were far off are made nigh by the blood of Christ. For he is our peace, who hath made both one, and hath broken down the middle wall of partition between us; Having abolished in his flesh the enmity, even the law of commandments contained in ordinances; for to make in himself of twain one new man, so making peace; And that he might reconcile both unto God in one body by the cross, having slain the enmity thereby:",
    korean:
      "그러나 이제 그리스도 예수 안에서 한때 멀리 떨어져 있던 너희가 그리스도의 피로 가까워졌느니라. 그분께서는 우리의 화평이시니라. 그분께서 둘을 하나로 만드시고 우리 가운데 있던 분리의 중간 담을 허무셨으니... 그분 안에서 둘로부터 한 새 사람을 만드사 화평을 이루게 하려 하심이요, 십자가로 그 원수 되게 하는 것을 죽이심으로써 둘을 한 몸으로 하나님과 화해시키려 하심이라.",
    keyPassage: "Through the blood of Christ, the middle wall of partition (law) was broken down to unite both Jews and Gentiles into one new body, the Church.",
  },
  {
    id: "1cor-12-12-27",
    reference: "1 Corinthians 12:12-27 (KJV)",
    kjv: "For as the body is one, and hath many members, and all the members of that one body, being many, are one body: so also is Christ.",
    korean: "몸이 하나인데도 많은 지체를 가지고 있고 또 그 많은 지체가 한 몸인 것같이 그리스도께서도 그러하시니라.",
    keyPassage: "The church is like a body with many individual members who are all integral for the functioning of the one body, emphasizing the importance of each believer.",
  },
  {
    id: "col-1-18-w4",
    reference: "Colossians 1:18 (KJV)",
    kjv: "And he is the head of the body, the church: who is the beginning, the firstborn from the dead; that in all things he might have the preeminence.",
    korean: "그분은 몸 곧 교회의 머리시니 그분은 시작이시며 죽은 자들로부터 처음 나신 분이시니라. 이것은 그분께서 모든 일에서 으뜸이 되려 하심이라.",
    keyPassage: "Christ is the head of the body, the church, He is the firstborn from the dead, giving him absolute preeminence in the body.",
  },
  {
    id: "eph-5-29-30-w4",
    reference: "Ephesians 5:29-30 (KJV)",
    kjv: "For no man ever yet hated his own flesh; but nourisheth and cherisheth it, even as the Lord the church: For we are members of his body, of his flesh, and of his bones.",
    korean:
      "자기의 육체를 미워하는 사람은 아무도 없으며 오히려 주께서 교회를 돌보시는 것같이 자기의 육체를 양육하고 소중히 여기느니라. 우리는 그분의 몸의 지체들이며 그분의 살과 뼈로 되어 있느니라.",
    keyPassage: "Christ's nourishment and cherishing of the church as part of Himself is shown by the way a man cares for his own body because believers are members of His very body.",
  },
];

const week4Discussion = [
  "Why did the disciples ask about restoring the kingdom at that time?",
  "How do we see that the gospel of the uncircumcision was specifically given to Paul?",
  "How should grace shape our daily lives and behavior? (Titus 2:11-12)",
  "What was Paul's assigned ministry, to the Gentiles?",
  "How does grace relate to a believer's position in Christ? (Romans 6:14-15)",
  "How is the church the fullness of Christ?",
  "How does the cross break down the middle wall of partition?",
  "What is the importance of each member of the body?",
  "What is the relationship between Christ and the church, as head of the body?",
  "How do we see that we are a part of Him?",
];

export const curriculumWeeks: CurriculumWeek[] = [
  {
    week: 1,
    title: "Foundation of Grace – Laying the Cornerstone",
    intro: week1Intro,
    verses: week1Verses,
    discussionPoints: week1Discussion,
  },
  {
    week: 2,
    title: "The Grace Gospel – Building on the Foundation",
    intro: week2Intro,
    verses: week2Verses,
    discussionPoints: week2Discussion,
  },
  {
    week: 3,
    title: "Right Division – Understanding the Covenants and Paul's Role",
    intro: week3Intro,
    verses: week3Verses,
    discussionPoints: week3Discussion,
  },
  {
    week: 4,
    title: "Building Wisely – Living Under Grace and Preparing for the Judgment",
    intro: week4Intro,
    verses: week4Verses,
    discussionPoints: week4Discussion,
  },
];
