import { churchNotBuildingVerses } from "./verses-church";
import { eastWestVerses } from "./verses-east-west";
import { melchizedekVerses } from "./verses-melchizedek";
import { interpretationPrincipleVerses } from "./verses-interpretation";
import { selectionCriteriaVerses } from "./verses-selection";
import { truthPillarVerses } from "./verses-truth-pillar";
import { whyTragedyVerses } from "./verses-tragedy";
import { treeOfKnowledgeVerses } from "./verses-tree-of-knowledge";
import { communionVerses } from "./verses-communion";
import { prayerVerses } from "./verses-prayer";
import { livingWellVerses } from "./verses-living-well";
import { bibleReadingVerses } from "./verses-bible-reading";
import { dayOfLordVerses } from "./verses-day-of-lord";
import { whyFewHeavenVerses } from "./verses-why-few-heaven";
import { faithAsGiftVerses } from "./verses-faith-as-gift";
import { godsPromiseVerses } from "./verses-gods-promise";
import { sonsOfGodVerses } from "./verses-sons-of-god";
import { coreTeachingsVerses } from "./verses-core-teachings";
import {
  coreTeachingsSayings,
  coreTeachingsDiscussionQuestions,
} from "./core-teachings-sayings";
import { kjvOnlyVerses } from "./verses-kjv-only";
import { matthew24Verses } from "./verses-matthew-24";
import { mark13Verses } from "./verses-mark-13";
import { sevenMysteriesVerses } from "./verses-seven-mysteries";
import { freedomServanthoodVerses } from "./verses-freedom-servanthood";
import { holySpiritServiceVerses } from "./verses-holy-spirit-service";
import { worshipSpiritTruthVerses } from "./verses-worship-spirit-truth";
import { baptismMeaningVerses } from "./verses-baptism-meaning";
import { bloodHusbandVerses } from "./verses-blood-husband";
import { firstfruitsChristVerses } from "./verses-firstfruits-christ";
import { spiritSoulBodyVerses } from "./verses-spirit-soul-body";
import { resurrectionMeaningVerses } from "./verses-resurrection-meaning";
import { fellowshipVerses } from "./verses-fellowship";
import { hopeVerses } from "./verses-hope";
import { preservedBlamelessVerses } from "./verses-preserved-blameless";
import type { Topic, Verse } from "./types";

export type { Topic, Verse } from "./types";

export const topics: Topic[] = [
  {
    id: "life-and-choice",
    category: "생명과 선택",
    title: "생명과 선택에 대하여",
    promptKo: "사람의 영과 짐승의 영, 그리고 생명과 사망 가운데 생명을 택하라는 하나님의 부르심을 함께 나누기 위한 주제입니다.",
    verses: [
      {
        id: "eccl-3-21",
        reference: "전도서 3:21",
        kjv: "Who knoweth the spirit of man that goeth upward, and the spirit of the beast that goeth downward to the earth?",
        korean: "위로 올라가는 사람의 영과 땅으로 내려가는 짐승의 영을 아는 자가 누구냐?",
      },
      {
        id: "deut-30-19",
        reference: "신명기 30:19",
        kjv: "I call heaven and earth to record this day against you, that I have set before you life and death, blessing and cursing: therefore choose life, that both thou and thy seed may live:",
        korean:
          "내가 이 날 하늘과 땅을 불러 너희를 대적하여 증언하게 하노라. 내가 생명과 사망과 복과 저주를 네 앞에 두었은즉 그러므로 너와 네 씨가 살기 위하여 생명을 택하라.",
      },
    ],
  },
  {
    id: "narrow-gate",
    category: "구원과 진리",
    title: "좁은 문과 진리를 찾는 태도",
    promptKo: "좁은 문으로 들어가라 하신 말씀과, 전심으로 하나님을 찾는 자에게 주시는 약속을 나누는 주제입니다.",
    verses: [
      {
        id: "mt-7-13-14",
        reference: "마태복음 7:13-14",
        kjv: "Enter ye in at the strait gate: for wide is the gate, and broad is the way, that leadeth to destruction, and many there be which go in thereat: Because strait is the gate, and narrow is the way, which leadeth unto life, and few there be that find it.",
        korean:
          "너희는 좁은 문으로 들어가라. 멸망으로 인도하는 문은 넓고 그 길이 넓어 그리로 들어가는 자가 많고 생명으로 인도하는 문은 좁고 그 길이 협착하여 그것을 찾는 자가 적으니라.",
      },
      {
        id: "jer-29-13",
        reference: "예레미야 29:13",
        kjv: "And ye shall seek me, and find me, when ye shall search for me with all your heart.",
        korean: "또 너희가 너희의 온 마음을 다하여 나를 찾으면 나를 찾고 나를 만나리라.",
      },
    ],
  },
  {
    id: "false-workers-discernment",
    category: "분별",
    title: "거짓 사역자와 참된 분별",
    promptKo: "빛의 천사로 가장하는 사탄과 거짓 사역자들을 분별하도록 돕는 말씀들입니다.",
    verses: [
      {
        id: "2cor-11-13-15",
        reference: "고린도후서 11:13-15",
        kjv: "For such are false apostles, deceitful workers, transforming themselves into the apostles of Christ. And no marvel; for Satan himself is transformed into an angel of light. Therefore it is no great thing if his ministers also be transformed as the ministers of righteousness; whose end shall be according to their works.",
        korean:
          "그러한 자들은 거짓 사도요 속이는 일꾼이며 자기를 그리스도의 사도로 가장하는 자들이니라. 그것은 결코 이상한 일이 아니니 사탄도 자기를 빛의 천사로 가장하느니라. 그러므로 그의 사역자들 또한 의의 사역자로 가장한다 하여도 그것은 결코 큰 일이 아니니라. 그들의 마지막은 그들의 행위대로 되리라.",
      },
    ],
  },
  {
    id: "eternal-life-in-christ",
    category: "영생과 복음",
    title: "영생과 예수 그리스도를 믿는 믿음",
    promptKo:
      "성경이 증언하는 예수 그리스도와, 그분을 믿는 믿음을 통해 얻는 영존하는 생명에 대한 말씀들입니다.",
    verses: [
      {
        id: "jn-5-39",
        reference: "요한복음 5:39",
        kjv: "Search the scriptures; for in them ye think ye have eternal life: and they are they which testify of me.",
        korean:
          "성경 기록들을 탐구하라. 너희가 그것들 안에서 영생을 얻는 줄로 생각하거니와 그것들은 곧 나에 대하여 증언하는 것들이니라.",
      },
      {
        id: "jn-6-40",
        reference: "요한복음 6:40",
        kjv: "And this is the will of him that sent me, that every one which seeth the Son, and believeth on him, may have everlasting life: and I will raise him up at the last day.",
        korean:
          "나를 보내신 분의 뜻은 이것이니 곧 아들을 보고 그를 믿는 자마다 영존하는 생명을 얻는 것이니라. 마지막 날에 내가 그를 일으키리라.",
      },
      {
        id: "jn-12-50",
        reference: "요한복음 12:50",
        kjv: "And I know that his commandment is life everlasting: whatsoever I speak therefore, even as the Father said unto me, so I speak.",
        korean:
          "나는 그분의 명령이 영존하는 생명인 줄 아노라. 그러므로 내가 무엇을 말하든지 아버께서 내게 말씀하신 그대로 말하노라.",
      },
      {
        id: "1pet-1-9",
        reference: "베드로전서 1:9",
        kjv: "Receiving the end of your faith, even the salvation of your souls.",
        korean: "너희 믿음의 결말 곧 너희 혼의 구원을 받았기 때문이라.",
      },
      {
        id: "eph-2-8",
        reference: "에베소서 2:8",
        kjv: "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God:",
        korean:
          "너희가 믿음을 통해 은혜로 구원을 받았나니 그것은 너희 자신에게서 난 것이 아니요 하나님의 선물이라.",
      },
    ],
  },
  {
    id: "assurance-of-faith",
    category: "믿음의 확신",
    title: "믿음의 확신에 관한 예시",
    promptKo: "믿음의 확신 가운데 나아가도록 돕는 말씀들을 모은 주제입니다.",
    verses: [
      {
        id: "lk-1-1",
        reference: "누가복음 1:1",
        kjv: "Forasmuch as many have taken in hand to set forth in order a declaration of those things which are most surely believed among us,",
        korean:
          "우리 가운데서 가장 확실히 믿어지는 그 일들에 관하여 차례대로 선언문을 작성하려고 손을 댄 사람이 많으므로",
      },
      {
        id: "heb-10-22",
        reference: "히브리서 10:22",
        kjv: "Let us draw near with a true heart in full assurance of faith, having our hearts sprinkled from an evil conscience, and our bodies washed with pure water.",
        korean:
          "우리 마음이 뿌림을 받아 악한 양심으로부터 벗어났고 우리 몸은 순수한 물로 씻겼으니 우리가 믿음의 충만한 확신 속에서 진실한 마음으로 가까이 다가가자.",
      },
      {
        id: "acts-8-37",
        reference: "사도행전 8:37",
        kjv: "And Philip said, If thou believest with all thine heart, thou mayest. And he answered and said, I believe that Jesus Christ is the Son of God.",
        korean:
          "빌립이 이르되, 만일 당신이 마음을 다하여 믿으면 가능하니라, 하니 그가 응답하여 이르되, 예수 그리스도께서 하나님의 아들이심을 내가 믿노라, 하니라.",
      },
    ],
  },
  {
    id: "discipline-and-ages",
    category: "심판과 징계",
    title: "심판과 징계, 그리고 시대적 구분",
    promptKo:
      "주님의 징계와 의롭게 하심, 그리고 시대적 구분 속에서 복음을 바르게 이해하도록 돕는 말씀들입니다.",
    verses: [
      {
        id: "1cor-11-32",
        reference: "고린도전서 11:32",
        kjv: "But when we are judged, we are chastened of the Lord, that we should not be condemned with the world.",
        korean:
          "우리가 심판을 받으면 주께 징계를 받나니 이것은 우리가 세상과 함께 정죄받지 아니하게 하려 함이라.",
      },
      {
        id: "rom-4-2-3",
        reference: "로마서 4:2-3",
        kjv: "For if Abraham were justified by works, he hath whereof to glory; but not before God. For what saith the scripture? Abraham believed God, and it was counted unto him for righteousness.",
        korean:
          "만일 아브라함이 행위로 의롭게 되었으면 그에게 자랑할 것이 있으려니와 하나님 앞에서는 없느니라. 성경 기록이 무엇이라 말하느냐? 아브라함이 하나님을 믿으매 그것을 그에게 의로 여기셨느니라, 하느니라.",
      },
      {
        id: "jam-2-21-24",
        reference: "야고보서 2:21, 24",
        kjv: "Was not Abraham our father justified by works, when he had offered Isaac his son upon the altar? ... Ye see then how that by works a man is justified, and not by faith only.",
        korean:
          "우리 조상 아브라함이 자기 아들 이삭을 제단 위에 드릴 때에 행위로 의롭게 되지 아니하였느냐? ... 그런즉 사람이 행위로 의롭게 되고 단지 믿음으로만 되지 아니함을 너희가 보느니라.",
      },
      {
        id: "gal-2-7-8",
        reference: "갈라디아서 2:7-8",
        kjv: "But contrariwise, when they saw that the gospel of the uncircumcision was committed unto me, as the gospel of the circumcision was unto Peter; (For he that wrought effectually in Peter to the apostleship of the circumcision, the same was mighty in me toward the Gentiles:)",
        korean:
          "도리어 베드로에게 할례자들의 복음이 맡겨진 것 같이 무할례자들의 복음이 내게 맡겨진 것을 그들이 보았는데 (베드로 안에서 효력 있게 일하사 할례자들을 위한 사도 직분에 이르게 하신 분께서 내 안에서도 강력하게 일하사 이방인들을 향하게 하셨느니라.)",
      },
      {
        id: "lk-12-48",
        reference: "누가복음 12:48",
        kjv: "... For unto whomsoever much is given, of him shall be much required: and to whom men have committed much, of him they will ask the more.",
        korean:
          "... 누구든지 많이 받은 자에게는 사람들이 많이 요구할 것이요, 사람들이 많이 맡긴 자에게는 더 많이 달라고 하리라.",
      },
      {
        id: "1jn-3-9",
        reference: "요한일서 3:9",
        kjv: "Whosoever is born of God doth not commit sin; for his seed remaineth in him: and he cannot sin, because he is born of God.",
        korean:
          "누구든지 하나님에게서 난 자는 죄를 범하지 아니하나니 이는 그분의 씨가 그 속에 머물러 있기 때문이라. 그는 하나님에게서 났으므로 죄를 지을 수 없느니라.",
      },
      {
        id: "mt-23-15",
        reference: "마태복음 23:15",
        kjv: "Woe unto you, scribes and Pharisees, hypocrites! for ye compass sea and land to make one proselyte, and when he is made, ye make him twofold more the child of hell than yourselves.",
        korean:
          "서기관들과 바리새인들, 위선자들아, 너희에게 화가 있을지어다! 너희가 개종자 하나를 만들기 위해 바다와 육지를 두루 다니다가 만들면 그를 너희보다 두 배나 더 지옥 자식이 되게 하는도다.",
      },
    ],
  },
  {
    id: "persecution-and-life",
    category: "박해와 성도의 생활",
    title: "박해와 성도의 생활",
    promptKo:
      "그리스도 예수 안에서 경건하게 살고자 하는 자들이 겪는 박해와, 성도의 삶에 대한 권면을 모은 주제입니다.",
    verses: [
      {
        id: "2tim-3-12",
        reference: "디모데후서 3:12",
        kjv: "Yea, and all that will live godly in Christ Jesus shall suffer persecution.",
        korean:
          "참으로 그리스도 예수님 안에서 경건하게 살고자 하는 모든 자는 박해를 받으리라.",
      },
      {
        id: "2tim-1-8",
        reference: "디모데후서 1:8",
        kjv: "Be not thou therefore ashamed of the testimony of our Lord, nor of me his prisoner: but be thou partaker of the afflictions of the gospel according to the power of God;",
        korean:
          "그러므로 너는 우리 주의 증언과 그분의 갇힌 자 된 나를 부끄러워하지 말고 오직 하나님의 권능에 따라 복음의 고난에 참여하는 자가 되라.",
      },
      {
        id: "mt-5-11-12",
        reference: "마태복음 5:11-12",
        kjv: "Blessed are ye, when men shall revile you, and persecute you, and shall say all manner of evil against you falsely, for my sake. Rejoice, and be exceeding glad: for great is your reward in heaven: for so persecuted they the prophets which were before you.",
        korean:
          "나로 인해 사람들이 너희를 욕하고 박해하며 너희를 대적하여 거짓으로 온갖 종류의 악한 말을 할 때에 너희에게 복이 있나니 기뻐하고 즐거워하라. 하늘에서 너희의 보상이 크니라. 그들이 너희 앞에 있던 대언자들을 이같이 박해하였느니라.",
      },
      {
        id: "acts-2-42",
        reference: "사도행전 2:42",
        kjv: "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers.",
        korean:
          "그들이 흔들리지 아니하며 사도들의 교리와 교제 안에 머물고 빵을 나누며 기도하더라.",
      },
      {
        id: "heb-5-12",
        reference: "히브리서 5:12",
        kjv: "For when for the time ye ought to be teachers, ye have need that one teach you again which be the first principles of the oracles of God; and are become such as have need of milk, and not of strong meat.",
        korean:
          "시간으로 보건대 너희가 마땅히 가르치는 자들이 되었어야 할 터이나 하나님의 말씀들의 기초 원리들을 다시 누군가에게 배워야 할 필요가 너희에게 있나니 너희가 단단한 음식이 아니라 젖을 먹어야 하는 자들이 되었도다.",
      },
      {
        id: "titus-2-10",
        reference: "디도서 2:10",
        kjv: "Not purloining, but shewing all good fidelity; that they may adorn the doctrine of God our Saviour in all things.",
        korean:
          "가로채지 말고 온전히 선한 신실함을 보이게 하라. 이것은 그들이 모든 일에서 하나님 곧 우리 구원자의 교리를 아름답게 꾸미게 하려 함이라.",
      },
      {
        id: "isa-53-2",
        reference: "이사야 53:2",
        kjv: "For he shall grow up before him as a tender plant, and as a root out of a dry ground: he hath no form nor comeliness; and when we shall see him, there is no beauty that we should desire him.",
        korean:
          "그가 그분 앞에서 연한 초목같이, 마른 땅에서 나온 뿌리같이 자라리니 그에게는 모양도 없고 우아함도 없으며 우리가 그를 볼 때에 그를 흠모할 만한 아름다움이 없도다.",
      },
    ],
  },
  {
    id: "east-and-west",
    category: "결단과 방향",
    title: "동과 서는 반대 방향입니다",
    promptKo: "동쪽(세상, 죄, 죽음)과 서쪽(하나님, 빛, 생명)이 공존할 수 없음을 깨닫고, 동쪽과 결별하여 서쪽으로 나아가는 결단을 나누기 위한 주제입니다. 거듭난 후에도 세상에 미련을 두거나 숨겨둔 우상이 있으면 풍성한 복을 누리지 못함을 경고합니다.",
    verses: eastWestVerses,
  },
  {
    id: "church-not-building",
    category: "교회",
    title: "교회는 건물이 아닙니다",
    promptKo: "교회와 성전은 거듭난 성도 자신과 주님과의 결합임을 나눕니다. 장소(건물)는 교제를 돕는 수단일 뿐 본질이 아니며, 성도 개개인이 곧 성령님이 거하시는 성전입니다.",
    verses: churchNotBuildingVerses,
  },
  {
    id: "selection-criteria",
    category: "선택",
    title: "선택의 기준",
    promptKo: "어떤 교회를 선택할지, 진리의 문을 어떻게 찾을지에 대한 말씀입니다. 참된 교회는 건물의 화려함이 아닌, 영생의 복음이 선포되고 그 복음으로 생명이 태어나고 있는지로 판단해야 합니다.",
    verses: selectionCriteriaVerses,
  },
  {
    id: "interpretation-principles",
    category: "성경 공부",
    title: "성경 해석의 원칙",
    promptKo: "성경 해석의 기준: 논리적 일관성, 반복되는 패턴(이사야 28:10), 예수 그리스도 중심, 기초 원리(젖)의 숙달 후 단단한 음식. 성경 공부의 목적은 지식의 자랑이 아니라 하나님의 원리를 찾아 삶에 적용하고 구원의 소망을 견고히 하는 것입니다.",
    verses: interpretationPrincipleVerses,
  },
  {
    id: "why-tragedy",
    category: "고난과 섭리",
    title: "하나님은 왜 비극적인 일들을 허락하실까?",
    promptKo: "이 세상이 현재 사탄의 왕국임을 인정하는 데서 시작하여, 하나님의 공정한 보상과 성도가 비극으로부터 자신을 지키는 실천적 대안을 나눕니다. 비극의 원인은 인간이 통치권을 넘겨준 사탄의 왕국이기 때문이며, 하나님은 모든 억울함을 완벽하게 보상하십니다.",
    verses: whyTragedyVerses,
  },
  {
    id: "truth-pillar",
    category: "진리와 예정",
    title: "진리의 기둥과 터, 하나님의 목적과 예정",
    promptKo: "교회는 살아 계신 하나님의 집이요 진리의 기둥과 터입니다. 하나님의 정하신 목적, 미리 아심, 예정, 선택받은 자들에 대한 말씀을 나눕니다.",
    verses: truthPillarVerses,
  },
  {
    id: "melchizedek",
    category: "제사장과 왕국",
    title: "멜기세덱과 제사장 예수·남편 예수",
    promptKo: "멜기세덱의 등장, 하늘에 있는 성소의 제사장, 왕과 제사장의 겸직, 새 하늘 새 땅의 성전, 오순절 성령 강림과 주의 날, 그리스도와 교회(남편과 아내)의 관계를 나눕니다. 제사장 예수(환란/유대인 복음)와 남편 예수(은혜/바울 복음)의 구분을 성경 구절로 살펴봅니다.",
    verses: melchizedekVerses,
  },
  {
    id: "tree-of-knowledge",
    category: "창세기",
    title: "선악과를 만드신 이유",
    promptKo: "선악과는 인간을 심판하기 위한 함정이 아니라, 하나님과의 사랑의 관계를 확인하기 위한 선택권이자, 죄에 빠졌을 때를 대비한 치료제(복음)였음을 나눕니다. 사랑은 강요될 수 없으며 선택의 자유가 있어야 합니다.",
    verses: treeOfKnowledgeVerses,
  },
  {
    id: "sons-of-god",
    category: "창세기",
    title: "창세기 6장 하나님의 아들들의 정체",
    promptKo: "생명은 같은 종 안에서만 태어난다는 원칙. 하나님의 아들들을 천사로 보는 해석의 모순(천사는 살·뼈·피·성별이 없음)과, 한 피의 원칙·아담은 하나님의 아들이었음을 나눕니다. 예수님이 왜 우리와 똑같은 피를 가진 몸으로 오셔야 했는지 대속의 핵심과 연결합니다.",
    verses: sonsOfGodVerses,
  },
  {
    id: "communion",
    category: "예배",
    title: "성찬식의 본질",
    promptKo: "성찬의 본질은 빵과 포도주를 먹는 행위가 아니라, 예수 그리스도의 몸과 피의 효력이 곧 나의 것임을 마음으로 깨닫고 믿는 것입니다. 대속의 신비와 연합의 원리, 의인으로의 신분 변화를 나눕니다.",
    verses: communionVerses,
  },
  {
    id: "prayer",
    category: "실천",
    title: "기도하는 방법",
    promptKo: "기도는 하나님과의 24시간 대화입니다. 구하라·찾으라·두드리라, 먼저 그분의 왕국과 의를 구하라, 쉬지 말고 기도하라. 믿음이 선물이므로 믿어지지 않을 때는 믿음을 도와달라고 구하는 것까지 나눕니다.",
    verses: prayerVerses,
  },
  {
    id: "living-well",
    category: "실천",
    title: "잘 사는 방법",
    promptKo: "하나님을 향한 두려움과 그분으로 인한 기쁨의 균형. 두려움으로 섬기고 떨며 즐거워하라. 성령 안에서 걸을 때 육신의 욕망을 이루지 않음. 하나님의 왕국은 의와 화평과 기쁨입니다.",
    verses: livingWellVerses,
  },
  {
    id: "bible-reading",
    category: "성경 공부",
    title: "구약·신약 개관 및 성경 읽는 법",
    promptKo: "성경은 일차적으로 유대인을 위해 기록되었고, 구약은 그림자·신약은 참 형상입니다. 베드로는 할례자(유대인), 바울은 무할례자(이방인) 복음을 맡았고, 모든 창조와 제사·예언은 예수 그리스도 한 분을 가리킵니다.",
    verses: bibleReadingVerses,
  },
  {
    id: "day-of-lord",
    category: "종말",
    title: "주의 날 (The Day of the Lord)",
    promptKo: "주 예수의 날(환란 전 휴거·심판석·혼인), 주의 날 1(환란 끝 지상 재림·민족 심판), 주의 날 2(백보좌 심판·우주 해체)의 시점과 대상 구분을 나눕니다.",
    verses: dayOfLordVerses,
  },
  {
    id: "why-few-heaven",
    category: "구원과 심판",
    title: "왜 아주 일부만 천국에 갈까?",
    promptKo: "귀한 것은 희소해야 한다는 창조 원리. 다이아몬드처럼 시련의 고온 고압을 견딘 소수만 보배가 됨. 거짓 사역자 분별, 눈물로 씨 뿌리는 자의 기쁨, 성도의 죽음이 주 보시기에 귀함을 나눕니다.",
    verses: whyFewHeavenVerses,
  },
  {
    id: "faith-as-gift",
    category: "믿음의 확신",
    title: "선물로 받는 신비한 믿음",
    promptKo: "인간의 의지로 믿으려는 노력과, 하나님이 선물로 주시는 예수 그리스도의 믿음을 구분합니다. 십자가 대속이 의심 없이 사실로 믿어지는 순간 영생을 얻고, 지성의 눈이 열립니다.",
    verses: faithAsGiftVerses,
  },
  {
    id: "gods-promise",
    category: "영생과 복음",
    title: "하나님의 약속",
    promptKo: "우리는 의로우신 남편(예수님)과 한 몸이 되는 순간 남편의 신분을 따라 의인으로 인정받습니다. 대속의 완성, 부활 시 죄짓지 않는 몸으로의 변화, 믿음의 선물을 나눕니다.",
    verses: godsPromiseVerses,
  },
  {
    id: "core-teachings",
    category: "예수님 말씀과 교훈",
    title: "예수님 말씀과 핵심 교훈 요약",
    promptKo: "예수님이 행한 일을 믿지 않으면 죄값을 스스로 갚아야 함; 기록되지 않은 많은 기적을 행한 것은 나를 믿고 영생을 얻도록 하기 위함; 아버지가 나를 보낸 것 같이 나도 너희를 보내노니 성령을 받으라; 보혜사 성령이 오시면 이른 말을 생각나게 하고 모른 것은 알려주시리라; 성령을 따르는 자에게는 정죄함이 없음; 스스로 점검하라—성령 안에 있는지 악한 영을 따르는지; 하나님 뜻과 사람의 교훈을 분별하라; 율법의 행위로는 의롭게 될 자가 없고 율법은 죄를 알게 하신 목적; 하나님의 뜻을 행하는 것은 하나님이 보내신 자를 믿는 것; 이전 기록은 우리의 배움을 위함. 나세렛 예수는 누구신가, 지옥·죽음·하나님의 일·말씀 사모·바르게 나누어 공부하라 등 핵심 질문에 대한 말씀으로 대상·상황·지식 수준에 맞게 대화할 수 있습니다.",
    verses: coreTeachingsVerses,
    sayings: coreTeachingsSayings,
    discussionQuestions: coreTeachingsDiscussionQuestions,
  },
  {
    id: "kjv-only",
    category: "성경과 보존",
    title: "King James Only – 보존된 말씀",
    promptKo:
      "KJV가 보존된 하나님의 말씀으로 믿는 입장을 나눕니다. 두 계열(비잔틴/Received Text vs 알렉산드리아), 번역자와 영감, 누락된 구절과 교리 변경, 수학적 패턴(칠, 1611), 왕의 말씀의 권위(전도서 8:4), 영적 열매를 참고하여 대상·상황에 맞게 설명합니다.",
    verses: kjvOnlyVerses,
  },
  {
    id: "matthew-24",
    category: "종말",
    title: "마태복음 24장 – 올리벳 강론",
    promptKo:
      "예수님이 유대인에게 하신 예언으로, 대부분 7년 환란과 지상 재림(아마겔돈)에 해당함을 바르게 나눕니다. 세 가지 질문(성전 파괴, 주의 오심의 표적, 세상 끝), 거짓 그리스도·환란·끝까지 견디는 자의 구원(육적 생존), 한 사람은 데려가고 한 사람은 남김(심판/남김의 맥락), 하늘의 표적과 인자의 오심. 교회 시대 휴거와 구분하여 설명합니다.",
    verses: matthew24Verses,
  },
  {
    id: "mark-13",
    category: "종말",
    title: "마가복음 13장 – 위험한 세상과 끝까지 견딤",
    promptKo:
      "성전 파괴 예언, 거짓 그리스도와 속임, 전쟁·지진·기근(고통의 시작), 핍박과 복음의 전파, 끝까지 견디는 자가 구원받음(진정한 믿음의 증거). 세상이 나아지지 않고 재난이 계속됨을 말씀대로 설명합니다.",
    verses: mark13Verses,
  },
  {
    id: "seven-mysteries",
    category: "신비와 교리",
    title: "성경의 일곱 신비",
    promptKo:
      "경건의 신비(하나님이 육신으로 나타나심), 내주의 신비(그리스도가 너희 안에), 그리스도와 교회의 신비(한 몸·신부), 휴거의 신비(다 변화됨), 불법의 신비(적그리스도·막는 자), 바벨론 신비(큰 창녀·일곱 산), 이스라엘 회복의 신비(부분적 흑암·이방인의 충만·온 이스라엘이 구원). 대상에 맞게 한두 신비씩 깊이 있게 나눕니다.",
    verses: sevenMysteriesVerses,
  },
  {
    id: "freedom-servanthood",
    category: "신앙생활",
    title: "자유와 종의 신분",
    promptKo: "그리스도께서 주신 자유(율법의 정죄·지옥의 공포로부터의 해방)와, 이제 스스로 그리스도의 종·군사가 되는 신분을 나눕니다. 자유인이 된 우리가 사랑으로 주님을 섬기고, 개미처럼 부지런히 교제를 지키며 규칙적인 삶으로 육신을 억제하는 태도를 돕습니다.",
    verses: freedomServanthoodVerses,
  },
  {
    id: "holy-spirit-service",
    category: "성령",
    title: "성령의 서비스",
    promptKo: "성령은 우리의 무의식(영)을 붙들어 하나님스러운 판단과 행동을 하게 하며, 그리스도의 몸(교회)의 일원으로 살게 하는 실질적인 힘입니다. 성령의 증언, 중보 기도, 말씀을 기억나게 하심, 교제를 통한 충전을 나눕니다.",
    verses: holySpiritServiceVerses,
  },
  {
    id: "worship-spirit-truth",
    category: "예배",
    title: "영과 진리로 드리는 예배",
    promptKo: "예배의 본질은 영과 진리로 드리는 것이며, 진리는 예수 그리스도의 대속을 깨닫고 믿는 것, 영은 그리스도의 몸 된 교회의 지체로서 자신의 역할을 다하는 삶입니다. 생명을 바치는 예배, 몸을 드리는 합당한 예배를 나눕니다.",
    verses: worshipSpiritTruthVerses,
  },
  {
    id: "baptism-meaning",
    category: "예배",
    title: "침례의 의미",
    promptKo: "침례의 본질은 물 의식이 아니라 말씀과 성령을 통해 양심·혼·몸의 죄성이 씻기는 사건입니다. 물 침례(회개), 예수 그리스도의 이름으로 침례(구원), 성령 침례(거듭남), 십자가 침례(부활), 그리스도 안으로 침례(한 몸) 다섯 가지를 나눕니다.",
    verses: baptismMeaningVerses,
  },
  {
    id: "blood-husband",
    category: "예배",
    title: "피의 남편: 할례의 실체",
    promptKo: "할례는 저주받은 옛 몸과 결별하고 그리스도와 연합하여 새 몸을 입는 언약입니다. 출애굽기 4장 모세와 십보라의 사건은 예수 그리스도가 우리의 피의 남편이 되셔서 죽음에서 건져내시는 모형입니다. 그리스도의 할례와 마음의 할례를 나눕니다.",
    verses: bloodHusbandVerses,
  },
  {
    id: "firstfruits-christ",
    category: "교리",
    title: "첫열매들 그리스도",
    promptKo: "구원은 의인 되는 것이 아니라 의로우신 머리(예수)와 저주받은 몸(우리)이 결합하여 하나의 의로운 새 사람으로 인정받는 것입니다. 부활의 첫열매이신 그리스도와 그분과 한 몸인 교회가 이미 하늘에 함께 앉아 있는 영원한 보장을 나눕니다.",
    verses: firstfruitsChristVerses,
  },
  {
    id: "spirit-soul-body",
    category: "교리",
    title: "영, 혼, 몸 그리고 피",
    promptKo: "인간은 영(무의식), 혼(의식), 몸(물질·욕구)으로 이루어져 있습니다. 피는 육신의 생명이자 대속 맥락에서 사망의 고통을 의미합니다. 예수님과 한 육체가 되는 신비, 그리스도의 할례로 저주받은 몸이 처리됨을 나눕니다.",
    verses: spiritSoulBodyVerses,
  },
  {
    id: "preserved-blameless-mystery",
    category: "교리",
    title: "흠 없이 보존되는 영·혼·몸과 신비",
    promptKo:
      "데살로니가전서 5장과 관련 구절들을 통해 우리 영·혼·몸이 주 예수 그리스도의 오실 때까지 흠 없이 보존되도록 하시는 하나님의 신실하심을 나눕니다. 구약과 신약에 걸쳐 하나님의 혼과 마음, 옛적부터 계신 이, 바울에게 계시된 신비, 약함 가운데 온전해지는 은혜, 바울의 고난과 만족, 지역 교회의 질서와 권면을 함께 살핍니다.",
    verses: preservedBlamelessVerses,
  },
  {
    id: "resurrection-meaning",
    category: "교리",
    title: "부활의 참된 의미",
    promptKo: "부활은 죽었다 살아나는 것이 아니라 죄짓고 썩는 몸이 죄짓지 않고 썩지 않는 완벽한 몸으로 바뀌는 것입니다. 아담 이후 몸에 임한 저주와 구원의 완성으로서 몸의 회복, 예수님의 대속과 우리의 소망을 나눕니다.",
    verses: resurrectionMeaningVerses,
  },
  {
    id: "fellowship",
    category: "실천",
    title: "교제의 본질과 방법",
    promptKo: "교제는 예수님의 새 계명인 서로 사랑하라를 실천하는 예배의 연장선입니다. 성경 구절 중심으로 나누고, 봉사하는 마음으로 참여하며, 듣기는 빨리 말하기는 더디 하고, 얼굴을 마주 대할 때 기쁨이 충만함을 나눕니다. 뒷담화 금지와 지체 단절이 필요한 경우도 다룹니다.",
    verses: fellowshipVerses,
  },
  {
    id: "hope",
    category: "실천",
    title: "소망 (Hope)",
    promptKo: "성경적 소망은 막연한 바람이 아니라 창조주가 보증하신 살아 있는 약속입니다. 산 소망(부활로 말미암은 확실성), 보이지 않는 영원한 것(몸의 구속·새 하늘 새 땅), 성령의 인치심(보증), 혼의 닻으로서의 소망을 나눕니다.",
    verses: hopeVerses,
  },
];

