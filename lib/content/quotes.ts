import type { Tr } from "@/lib/i18n";

export interface Quote {
  text: string;
  author: string;
  source?: string;
  /** Curated translations — present on every local quote, absent on API quotes. */
  tr?: Tr;
}

/**
 * Curated offline pool: famous quotes + well-known movie lines.
 * Translations use established/official renderings where they exist.
 */
export const LOCAL_QUOTES: Quote[] = [
  {
    text: "May the Force be with you.",
    author: "Han Solo",
    source: "Star Wars",
    tr: {
      ko: "포스가 그대와 함께하기를.",
      ja: "フォースと共にあらんことを。",
      fr: "Que la Force soit avec toi.",
      es: "Que la Fuerza te acompañe.",
      zh: "愿原力与你同在。",
    },
  },
  {
    text: "I'm going to make him an offer he can't refuse.",
    author: "Vito Corleone",
    source: "The Godfather",
    tr: {
      ko: "그가 거절할 수 없는 제안을 할 거야.",
      ja: "奴が断れない提案をしてやる。",
      fr: "Je vais lui faire une offre qu'il ne pourra pas refuser.",
      es: "Le haré una oferta que no podrá rechazar.",
      zh: "我会给他开出一个无法拒绝的条件。",
    },
  },
  {
    text: "Life is like a box of chocolates. You never know what you're gonna get.",
    author: "Forrest Gump",
    source: "Forrest Gump",
    tr: {
      ko: "인생은 초콜릿 상자와 같아. 무엇을 집게 될지 아무도 모르거든.",
      ja: "人生はチョコレートの箱のようなもの。開けてみるまで何が入っているか分からない。",
      fr: "La vie, c'est comme une boîte de chocolats : on ne sait jamais sur quoi on va tomber.",
      es: "La vida es como una caja de bombones: nunca sabes lo que te va a tocar.",
      zh: "人生就像一盒巧克力，你永远不知道下一颗是什么味道。",
    },
  },
  {
    text: "Why so serious?",
    author: "The Joker",
    source: "The Dark Knight",
    tr: {
      ko: "왜 그렇게 심각해?",
      ja: "なぜそんなに深刻なんだ？",
      fr: "Pourquoi tant de sérieux ?",
      es: "¿Por qué tan serio?",
      zh: "干嘛这么严肃？",
    },
  },
  {
    text: "To infinity and beyond!",
    author: "Buzz Lightyear",
    source: "Toy Story",
    tr: {
      ko: "무한한 공간 저 너머로!",
      ja: "無限の彼方へ、さあ行くぞ！",
      fr: "Vers l'infini et au-delà !",
      es: "¡Hasta el infinito y más allá!",
      zh: "飞向宇宙，浩瀚无垠！",
    },
  },
  {
    text: "I'll be back.",
    author: "The Terminator",
    source: "The Terminator",
    tr: {
      ko: "다시 돌아오겠다.",
      ja: "また戻ってくる。",
      fr: "Je reviendrai.",
      es: "Volveré.",
      zh: "我会回来的。",
    },
  },
  {
    text: "With great power comes great responsibility.",
    author: "Uncle Ben",
    source: "Spider-Man",
    tr: {
      ko: "큰 힘에는 큰 책임이 따른다.",
      ja: "大いなる力には、大いなる責任が伴う。",
      fr: "Un grand pouvoir implique de grandes responsabilités.",
      es: "Un gran poder conlleva una gran responsabilidad.",
      zh: "能力越大，责任越大。",
    },
  },
  {
    text: "Just keep swimming.",
    author: "Dory",
    source: "Finding Nemo",
    tr: {
      ko: "계속 헤엄치는 거야.",
      ja: "泳ぎ続けるのよ。",
      fr: "Continue de nager.",
      es: "Sigue nadando.",
      zh: "继续游，别停下。",
    },
  },
  {
    text: "Do, or do not. There is no try.",
    author: "Yoda",
    source: "The Empire Strikes Back",
    tr: {
      ko: "하거나, 하지 않거나다. 해 본다는 것은 없다.",
      ja: "やるか、やらぬかだ。試しなどない。",
      fr: "Fais-le, ou ne le fais pas. Il n'y a pas d'essai.",
      es: "Hazlo o no lo hagas, pero no lo intentes.",
      zh: "要么做，要么不做，没有试试看。",
    },
  },
  {
    text: "Houston, we have a problem.",
    author: "Jim Lovell",
    source: "Apollo 13",
    tr: {
      ko: "휴스턴, 문제가 생겼다.",
      ja: "ヒューストン、問題が発生した。",
      fr: "Houston, nous avons un problème.",
      es: "Houston, tenemos un problema.",
      zh: "休斯顿，我们遇到麻烦了。",
    },
  },
  {
    text: "Elementary, my dear Watson.",
    author: "Sherlock Holmes",
    tr: {
      ko: "기본일세, 친애하는 왓슨.",
      ja: "初歩的なことだよ、ワトソン君。",
      fr: "Élémentaire, mon cher Watson.",
      es: "Elemental, mi querido Watson.",
      zh: "这很简单，亲爱的华生。",
    },
  },
  {
    text: "I am inevitable.",
    author: "Thanos",
    source: "Avengers: Endgame",
    tr: {
      ko: "나는 필연적인 존재다.",
      ja: "私は絶対なのだ。",
      fr: "Je suis inévitable.",
      es: "Soy inevitable.",
      zh: "我乃天命。",
    },
  },
  {
    text: "The stuff that dreams are made of.",
    author: "Sam Spade",
    source: "The Maltese Falcon",
    tr: {
      ko: "꿈이 만들어지는 재료지.",
      ja: "夢が作られる材料さ。",
      fr: "L'étoffe dont sont faits les rêves.",
      es: "El material del que están hechos los sueños.",
      zh: "这就是构成梦想的东西。",
    },
  },
  {
    text: "Roads? Where we're going, we don't need roads.",
    author: "Doc Brown",
    source: "Back to the Future",
    tr: {
      ko: "도로? 우리가 가는 곳엔 도로가 필요 없어.",
      ja: "道路だって？俺たちの行く所に道路なんて要らないさ。",
      fr: "Des routes ? Là où on va, on n'a pas besoin de routes.",
      es: "¿Carreteras? Adonde vamos no necesitamos carreteras.",
      zh: "公路？我们要去的地方，不需要公路。",
    },
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    tr: {
      ko: "위대한 일을 해내는 유일한 방법은 그 일을 사랑하는 것이다.",
      ja: "素晴らしい仕事をする唯一の方法は、自分のやることを愛することだ。",
      fr: "La seule façon de faire du bon travail est d'aimer ce que vous faites.",
      es: "La única forma de hacer un gran trabajo es amar lo que haces.",
      zh: "成就伟大工作的唯一方法，就是热爱你所做的事。",
    },
  },
  {
    text: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein",
    tr: {
      ko: "어려움의 한가운데에 기회가 있다.",
      ja: "困難の中にこそ機会がある。",
      fr: "Au milieu de la difficulté se trouve l'opportunité.",
      es: "En medio de la dificultad reside la oportunidad.",
      zh: "机会藏在困难之中。",
    },
  },
  {
    text: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde",
    tr: {
      ko: "너 자신이 되어라. 다른 사람은 이미 다 있으니까.",
      ja: "自分らしくあれ。他の誰かはもう存在しているのだから。",
      fr: "Soyez vous-même ; les autres sont déjà pris.",
      es: "Sé tú mismo; los demás puestos ya están ocupados.",
      zh: "做你自己，因为别人都已经有人做了。",
    },
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela",
    tr: {
      ko: "해내기 전까지는 언제나 불가능해 보인다.",
      ja: "何事も、成し遂げるまでは不可能に思えるものだ。",
      fr: "Cela semble toujours impossible jusqu'à ce que ce soit fait.",
      es: "Siempre parece imposible hasta que se hace.",
      zh: "在完成之前，一切总看似不可能。",
    },
  },
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
    tr: {
      ko: "미래를 예측하는 가장 좋은 방법은 미래를 발명하는 것이다.",
      ja: "未来を予測する最善の方法は、それを発明することだ。",
      fr: "La meilleure façon de prédire l'avenir est de l'inventer.",
      es: "La mejor manera de predecir el futuro es inventarlo.",
      zh: "预测未来的最好方式，就是创造未来。",
    },
  },
  {
    text: "Stay hungry, stay foolish.",
    author: "Steve Jobs",
    tr: {
      ko: "계속 갈망하라, 우직하게 나아가라.",
      ja: "ハングリーであれ。愚か者であれ。",
      fr: "Restez affamés, restez fous.",
      es: "Permanezcan hambrientos, permanezcan alocados.",
      zh: "求知若饥，虚心若愚。",
    },
  },
  {
    text: "Whether you think you can or you think you can't, you're right.",
    author: "Henry Ford",
    tr: {
      ko: "할 수 있다고 생각하든 할 수 없다고 생각하든, 당신 말이 맞다.",
      ja: "できると思っても、できないと思っても、どちらも正しい。",
      fr: "Que vous pensiez pouvoir ou ne pas pouvoir, vous avez raison.",
      es: "Tanto si crees que puedes como si crees que no puedes, tienes razón.",
      zh: "无论你认为自己行还是不行，你都是对的。",
    },
  },
  {
    text: "Simplicity is the ultimate sophistication.",
    author: "Leonardo da Vinci",
    tr: {
      ko: "단순함은 궁극의 정교함이다.",
      ja: "シンプルさは究極の洗練である。",
      fr: "La simplicité est la sophistication suprême.",
      es: "La sencillez es la máxima sofisticación.",
      zh: "至繁归于至简。",
    },
  },
  {
    text: "The journey of a thousand miles begins with a single step.",
    author: "Lao Tzu",
    tr: {
      ko: "천 리 길도 한 걸음부터 시작된다.",
      ja: "千里の道も一歩から。",
      fr: "Un voyage de mille lieues commence par un premier pas.",
      es: "Un viaje de mil millas comienza con un solo paso.",
      zh: "千里之行，始于足下。",
    },
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    tr: {
      ko: "성공은 끝이 아니며 실패는 치명적이지 않다. 중요한 것은 계속하려는 용기다.",
      ja: "成功は終わりではなく、失敗は致命的ではない。大切なのは続ける勇気だ。",
      fr: "Le succès n'est pas définitif, l'échec n'est pas fatal : c'est le courage de continuer qui compte.",
      es: "El éxito no es definitivo, el fracaso no es fatal: lo que cuenta es el valor para continuar.",
      zh: "成功不是终点，失败也非末日，重要的是继续前行的勇气。",
    },
  },
  {
    text: "Imagination is more important than knowledge.",
    author: "Albert Einstein",
    tr: {
      ko: "상상력은 지식보다 중요하다.",
      ja: "想像力は知識よりも重要だ。",
      fr: "L'imagination est plus importante que le savoir.",
      es: "La imaginación es más importante que el conocimiento.",
      zh: "想象力比知识更重要。",
    },
  },
  {
    text: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds",
    tr: {
      ko: "말은 쉽다. 코드를 보여 달라.",
      ja: "口で言うのは簡単だ。コードを見せろ。",
      fr: "Parler ne coûte rien. Montre-moi le code.",
      es: "Hablar es fácil. Muéstrame el código.",
      zh: "空谈无用，给我看代码。",
    },
  },
  {
    text: "Any sufficiently advanced technology is indistinguishable from magic.",
    author: "Arthur C. Clarke",
    tr: {
      ko: "충분히 발전한 기술은 마법과 구별할 수 없다.",
      ja: "十分に発達した科学技術は、魔法と見分けがつかない。",
      fr: "Toute technologie suffisamment avancée est indiscernable de la magie.",
      es: "Toda tecnología lo suficientemente avanzada es indistinguible de la magia.",
      zh: "任何足够先进的技术，都与魔法无异。",
    },
  },
  {
    text: "Programs must be written for people to read, and only incidentally for machines to execute.",
    author: "Harold Abelson",
    tr: {
      ko: "프로그램은 사람이 읽도록 작성되어야 하며, 기계가 실행하는 것은 부차적일 뿐이다.",
      ja: "プログラムは人が読むために書かれるべきであり、機械が実行するのは二の次である。",
      fr: "Les programmes doivent être écrits pour être lus par des humains, et seulement accessoirement pour être exécutés par des machines.",
      es: "Los programas deben escribirse para que la gente los lea, y solo incidentalmente para que las máquinas los ejecuten.",
      zh: "程序首先是写给人读的，只是恰好能被机器执行。",
    },
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
    tr: {
      ko: "먼저 문제를 풀어라. 그다음에 코드를 써라.",
      ja: "まず問題を解決せよ。それからコードを書け。",
      fr: "D'abord, résolvez le problème. Ensuite, écrivez le code.",
      es: "Primero resuelve el problema. Después escribe el código.",
      zh: "先解决问题，再写代码。",
    },
  },
  {
    text: "The most disastrous thing that you can ever learn is your first programming language.",
    author: "Alan Kay",
    tr: {
      ko: "당신이 배울 수 있는 가장 재앙적인 것은 첫 프로그래밍 언어다.",
      ja: "人が学びうる最も悲惨なものは、最初のプログラミング言語である。",
      fr: "La chose la plus désastreuse que vous puissiez apprendre est votre premier langage de programmation.",
      es: "Lo más desastroso que puedes llegar a aprender es tu primer lenguaje de programación.",
      zh: "你所能学到的最具灾难性的东西，就是你的第一门编程语言。",
    },
  },
  {
    text: "Not all those who wander are lost.",
    author: "J.R.R. Tolkien",
    source: "The Lord of the Rings",
    tr: {
      ko: "방황하는 자가 모두 길을 잃은 것은 아니다.",
      ja: "さまよう者すべてが道に迷っているわけではない。",
      fr: "Tous ceux qui errent ne sont pas perdus.",
      es: "No todos los que vagan están perdidos.",
      zh: "并非所有流浪者都迷失了方向。",
    },
  },
  {
    text: "It does not do to dwell on dreams and forget to live.",
    author: "Albus Dumbledore",
    source: "Harry Potter",
    tr: {
      ko: "꿈에 매달려 사는 것을 잊어서는 안 된다.",
      ja: "夢にすがって、生きることを忘れてはならんぞ。",
      fr: "Ça ne sert à rien de s'accrocher à ses rêves en oubliant de vivre.",
      es: "No conviene dejarse arrastrar por los sueños y olvidarse de vivir.",
      zh: "沉湎于虚幻的梦想，而忘记现实的生活，这是毫无益处的。",
    },
  },
];

/** Only keep quotes the user can actually type on a standard keyboard. */
function isTypeable(text: string): boolean {
  return /^[\x20-\x7E]+$/.test(text);
}

/**
 * Try the public quotes API (dummyjson.com — free, no key, CORS-enabled).
 * Returns null on any failure so callers fall back to LOCAL_QUOTES.
 * API quotes carry no translations — used only in English-only display mode.
 */
export async function fetchOnlineQuotes(): Promise<Quote[] | null> {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    const res = await fetch("https://dummyjson.com/quotes?limit=200", {
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data: { quotes?: { quote: string; author: string }[] } =
      await res.json();
    if (!data.quotes) return null;
    const pool = data.quotes
      .filter(
        (q) =>
          isTypeable(q.quote) && q.quote.length >= 25 && q.quote.length <= 150,
      )
      .map((q) => ({ text: q.quote, author: q.author }));
    return pool.length >= 10 ? pool : null;
  } catch {
    return null;
  }
}

export function randomQuote(pool: Quote[], except?: Quote): Quote {
  if (pool.length <= 1) return pool[0];
  let q = pool[Math.floor(Math.random() * pool.length)];
  while (except && q.text === except.text) {
    q = pool[Math.floor(Math.random() * pool.length)];
  }
  return q;
}
