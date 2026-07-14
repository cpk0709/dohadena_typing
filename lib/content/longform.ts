import type { Tr } from "@/lib/i18n";

export interface Passage {
  id: string;
  title: string;
  author: string;
  text: string;
  tr: Tr;
}

/**
 * Public-domain openings, normalized to typeable ASCII
 * (straight quotes, hyphens instead of em dashes).
 * Translations follow widely used literary renderings.
 */
export const PASSAGES: Passage[] = [
  {
    id: "pride",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    text:
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. " +
      "However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.",
    tr: {
      ko: "재산깨나 있는 독신 남자에게 아내가 반드시 필요하다는 것은 누구나 인정하는 진리다. 그런 남자가 처음 이웃이 되었을 때 그의 감정이나 생각이 어떠한지 거의 알려져 있지 않더라도, 이 진리는 주변 가정들의 마음속에 너무나 확고하게 자리 잡고 있어서, 그는 그 집 딸들 가운데 누군가의 정당한 재산으로 여겨지기 마련이다.",
      ja: "財産のある独身男性なら妻を必要としているに違いない、というのは世間に広く認められた真理である。そのような男性が初めて近隣に越してきたとき、その気持ちや考えがどれほど知られていなくとも、この真理は周囲の家々の心にあまりにも固く根付いているため、彼はどこかの家の娘の正当な財産と見なされるのである。",
      fr: "C'est une vérité universellement reconnue qu'un célibataire pourvu d'une belle fortune doit avoir envie de se marier. Si peu que l'on connaisse les sentiments ou les vues d'un tel homme lorsqu'il arrive dans un voisinage, cette vérité est si bien ancrée dans l'esprit des familles environnantes qu'il est considéré comme la propriété légitime de l'une ou l'autre de leurs filles.",
      es: "Es una verdad universalmente reconocida que un hombre soltero, poseedor de una gran fortuna, necesita una esposa. Por poco que se conozcan los sentimientos u opiniones de tal hombre cuando llega a un vecindario, esta verdad está tan arraigada en las mentes de las familias que lo rodean, que se le considera propiedad legítima de una u otra de sus hijas.",
      zh: "凡是有钱的单身汉，总想娶位太太，这已经成了一条举世公认的真理。这样的单身汉初来乍到，尽管邻里对他的性情见解知之甚少，但这条真理早已深深印在周围人家的心中，因此他总被看作自家某个女儿理所应得的一笔财产。",
    },
  },
  {
    id: "twocities",
    title: "A Tale of Two Cities",
    author: "Charles Dickens",
    text:
      "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, " +
      "it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, " +
      "it was the spring of hope, it was the winter of despair, we had everything before us, we had nothing before us.",
    tr: {
      ko: "최고의 시절이자 최악의 시절이었다. 지혜의 시대이자 어리석음의 시대였으며, 믿음의 시기이자 불신의 시기였고, 빛의 계절이자 어둠의 계절이었다. 희망의 봄이면서 절망의 겨울이었다. 우리 앞에는 모든 것이 있었지만, 동시에 아무것도 없었다.",
      ja: "それは最良の時代であり、最悪の時代でもあった。知恵の時代であり、愚かさの時代でもあった。信念の時期であり、不信の時期でもあった。光の季節であり、闇の季節でもあった。希望の春であり、絶望の冬でもあった。我々の前にはすべてがあり、同時に何もなかった。",
      fr: "C'était le meilleur des temps, c'était le pire des temps ; c'était l'âge de la sagesse, c'était l'âge de la folie ; c'était l'époque de la foi, c'était l'époque de l'incrédulité ; c'était la saison de la lumière, c'était la saison des ténèbres ; c'était le printemps de l'espérance, c'était l'hiver du désespoir ; nous avions tout devant nous, nous n'avions rien devant nous.",
      es: "Era el mejor de los tiempos, era el peor de los tiempos; la edad de la sabiduría y también de la locura; la época de la fe y la época de la incredulidad; la estación de la Luz y la estación de las Tinieblas; la primavera de la esperanza y el invierno de la desesperación; todo lo teníamos por delante, nada teníamos por delante.",
      zh: "这是最好的时代，也是最坏的时代；这是智慧的年代，也是愚蠢的年代；这是信仰的时期，也是怀疑的时期；这是光明的季节，也是黑暗的季节；这是希望之春，也是绝望之冬；我们面前应有尽有，我们面前一无所有。",
    },
  },
  {
    id: "mobydick",
    title: "Moby-Dick",
    author: "Herman Melville",
    text:
      "Call me Ishmael. Some years ago - never mind how long precisely - having little or no money in my purse, " +
      "and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. " +
      "It is a way I have of driving off the spleen and regulating the circulation.",
    tr: {
      ko: "나를 이슈메일이라 불러 다오. 몇 해 전 - 정확히 얼마나 오래전인지는 중요치 않다 - 지갑은 거의 비어 있고 뭍에서는 딱히 흥미를 끄는 일도 없던 터라, 배를 타고 다니며 세상의 바다를 좀 둘러보자고 생각했다. 그것은 울적함을 떨쳐 내고 혈액순환을 다스리는 내 나름의 방법이다.",
      ja: "私のことはイシュメールと呼んでくれ。何年か前のこと - 正確にいつだったかはどうでもいい - 財布はほとんど空で、陸にはこれといって興味を引くものもなかったので、しばらく船に乗って世界の海を見て回ろうと思い立った。それは憂鬱を追い払い、血のめぐりを整える、私なりの方法なのだ。",
      fr: "Appelez-moi Ismaël. Il y a quelques années - peu importe combien exactement - , ayant peu ou pas d'argent en poche, et rien de particulier pour m'intéresser à terre, je songeai à naviguer un peu et à voir la partie liquide du monde. C'est une façon que j'ai de chasser la mélancolie et de régler la circulation.",
      es: "Llamadme Ismael. Hace unos años - no importa cuántos exactamente - , teniendo poco o ningún dinero en el bolsillo, y nada en particular que me interesara en tierra, pensé en navegar un poco y ver la parte acuática del mundo. Es mi manera de ahuyentar la melancolía y regular la circulación.",
      zh: "就叫我以实玛利吧。几年前 - 具体多久无关紧要 - 我囊中羞涩，岸上也没有什么让我留恋的事，便想出海航行一番，去见识见识这世界上的汪洋大海。这是我驱散心中郁结、调理血脉的老办法。",
    },
  },
  {
    id: "alice",
    title: "Alice in Wonderland",
    author: "Lewis Carroll",
    text:
      "Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: " +
      "once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, " +
      "and what is the use of a book, thought Alice, without pictures or conversations?",
    tr: {
      ko: "앨리스는 언덕에서 언니 곁에 앉아 아무것도 할 일이 없는 것에 몹시 지루해지기 시작했다. 한두 번 언니가 읽는 책을 슬쩍 들여다보았지만, 그림도 대화도 없는 책이었다. '그림도 대화도 없는 책이 대체 무슨 소용이람?' 하고 앨리스는 생각했다.",
      ja: "アリスは土手の上で姉のそばに座り、何もすることがなくて退屈し始めていた。一、二度、姉が読んでいる本をのぞいてみたが、挿絵も会話もない本だった。「挿絵も会話もない本なんて、いったい何の役に立つのかしら」とアリスは思った。",
      fr: "Alice commençait à se lasser d'être assise à côté de sa sœur sur le talus et de n'avoir rien à faire : une fois ou deux, elle avait jeté un coup d'œil sur le livre que lisait sa sœur, mais il n'y avait ni images ni dialogues. « Et à quoi bon un livre, pensait Alice, sans images ni dialogues ? »",
      es: "Alicia empezaba a cansarse de estar sentada junto a su hermana a la orilla del río sin tener nada que hacer: una o dos veces se había asomado al libro que leía su hermana, pero no tenía dibujos ni diálogos. «¿Y de qué sirve un libro», pensó Alicia, «sin dibujos ni diálogos?»",
      zh: "爱丽丝挨着姐姐坐在河岸上，无事可做，渐渐觉得无聊起来。她朝姐姐正在读的书里瞄了一两眼，可书里既没有插图也没有对话。爱丽丝心想：一本既没有插图又没有对话的书，到底有什么用呢？",
    },
  },
  {
    id: "gatsby",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    text:
      "In my younger and more vulnerable years my father gave me some advice that I've been turning over in my mind ever since. " +
      "\"Whenever you feel like criticizing any one,\" he told me, \"just remember that all the people in this world haven't had the advantages that you've had.\"",
    tr: {
      ko: "지금보다 어리고 상처받기 쉬웠던 시절, 아버지는 내게 충고 하나를 해 주셨고 나는 그 말을 지금까지 마음속으로 되새겨 왔다. \"누군가를 비판하고 싶어질 때면, 이 세상 사람 모두가 네가 누린 만큼의 혜택을 누리지는 못했다는 것을 기억하렴.\" 하고 아버지는 말씀하셨다.",
      ja: "今より若く、傷つきやすかった頃、父がある忠告をしてくれた。以来、私はその言葉をずっと心の中で反芻してきた。「誰かを批判したくなったときはな」と父は言った。「この世の誰もが、お前ほど恵まれた条件を与えられてきたわけではないことを思い出すんだ」。",
      fr: "Quand j'étais plus jeune et plus vulnérable, mon père m'a donné un conseil que je n'ai cessé de retourner dans mon esprit depuis. « Chaque fois que tu as envie de critiquer quelqu'un », m'a-t-il dit, « souviens-toi que tout le monde n'a pas eu les mêmes avantages que toi. »",
      es: "En mis años más jóvenes y vulnerables, mi padre me dio un consejo sobre el que no he dejado de reflexionar desde entonces. «Cada vez que sientas ganas de criticar a alguien», me dijo, «recuerda que no toda la gente de este mundo ha tenido las ventajas que tú has tenido».",
      zh: "在我年纪尚轻、涉世未深的时候，父亲给过我一句忠告，我至今仍反复回味。他对我说：每当你想批评别人的时候，要记住，这世上并非人人都有你所拥有的那些优越条件。",
    },
  },
  {
    id: "sherlock",
    title: "A Scandal in Bohemia",
    author: "Arthur Conan Doyle",
    text:
      "To Sherlock Holmes she is always the woman. I have seldom heard him mention her under any other name. " +
      "In his eyes she eclipses and predominates the whole of her sex. It was not that he felt any emotion akin to love for Irene Adler. " +
      "All emotions, and that one particularly, were abhorrent to his cold, precise but admirably balanced mind.",
    tr: {
      ko: "셜록 홈즈에게 그녀는 언제나 '그 여인'이다. 그가 그녀를 다른 이름으로 부르는 것을 나는 거의 들어 본 적이 없다. 그의 눈에 그녀는 모든 여성을 가리고 압도하는 존재다. 그렇다고 그가 아이린 애들러에게 사랑 비슷한 감정을 느낀 것은 아니었다. 모든 감정은, 특히 그 감정은, 그의 차갑고 정밀하며 놀랍도록 균형 잡힌 정신에는 혐오스러운 것이었다.",
      ja: "シャーロック・ホームズにとって、彼女は常に「あの女性」である。彼が彼女を他の名で呼ぶのを、私はほとんど聞いたことがない。彼の目には、彼女は女性全体を覆い隠し、圧倒する存在なのだ。とはいえ、彼がアイリーン・アドラーに恋に似た感情を抱いていたわけではない。あらゆる感情は、とりわけ恋というものは、彼の冷徹で精密な、見事に均整の取れた精神にとって忌まわしいものだった。",
      fr: "Pour Sherlock Holmes, elle est toujours « la femme ». Je l'ai rarement entendu la désigner autrement. À ses yeux, elle éclipse et domine tout son sexe. Ce n'est pas qu'il éprouvât pour Irene Adler un sentiment voisin de l'amour. Toutes les émotions, et celle-là en particulier, répugnaient à son esprit froid, précis, mais admirablement équilibré.",
      es: "Para Sherlock Holmes, ella es siempre «la mujer». Rara vez le he oído mencionarla con otro nombre. A sus ojos, ella eclipsa y domina a todo su sexo. No es que sintiera por Irene Adler una emoción parecida al amor. Todas las emociones, y esa en particular, resultaban aborrecibles para su mente fría, precisa, pero admirablemente equilibrada.",
      zh: "对夏洛克·福尔摩斯来说，她永远是那位女人。我几乎没有听他用别的称呼提起过她。在他眼中，她使整个女性都黯然失色。但这并不是说他对艾琳·艾德勒怀有类似爱情的感情。一切情感，尤其是爱情，对他那冷静、精确而又极为平衡的头脑来说，都是格格不入的。",
    },
  },
];
