export type Work = {
  title: string;
  lang: string;
  code: string;
  rule: string;
  fact: string;
};

const w = (
  title: string,
  lang: string,
  code: string,
  rule: string,
  fact: string,
): Work => ({ title, lang, code: code.replace(/^\n/, ''), rule, fact });
const r = String.raw;

// X への投稿と『コード詩集』から書き起こした作品。生成のたびに一部を見せる。
// rule（言語の側の規則）と fact（世界の側の事実）は注釈で、作品には含まれない。
export const works: Work[] = [
  w(
    '世界にまるで不用のものなし',
    'Cadence',
    r`
pub contract Universe {

    pub resource Thing {
        pub fun is_necessary(): Bool {
            return true
        }
    }
}`,
    'この関数は、どの Thing に尋ねても true を返す',
    '南方熊楠の言葉',
  ),
  w(
    'ネバーエンディング・ストーリー',
    'Cadence',
    r`
pub contract NeverEndingStory {

    pub resource Story {
        destroy() {
            panic("The Nothing")
        }
    }
}`,
    'リソースを破棄すると destroy が必ず呼ばれ、そこで panic するので破棄が成立しない',
    '『はてしない物語』のファンタージエンは「無」に崩されかけている',
  ),
  w(
    'Metabolism',
    'Cadence',
    r`
pub contract Metabolism {

    pub resource Cell {
        pub var is_dead: Bool

        init() { self.is_dead = false }

        destroy() {
            assert(self.is_dead, message: "Not dead yet.")
        }

        pub fun kill(): @Cell {
            self.is_dead = true
            return <- create Cell()
        }
    }
}`,
    '死んだ状態にしないと破棄できず、死なせると新しいリソースが返る',
    '細胞は死んで入れ替わる',
  ),
  w(
    '神は定義できるが実体化できない',
    'Sui Move',
    r`
module arda::deity {

    use sui::object::UID;
    use std::string::String;

    struct Deity has key, store {
        id: UID,
        name: String,
        gender: String,
        ability: String,
        purpose: String,
    }
}`,
    'struct の実体は同じモジュールの中でしか作れず、このモジュールには作るコードがない',
    'アルダはトールキンの世界の名',
  ),
  w(
    '僕はここにいる',
    'Shell',
    '.',
    '一文字のドットは今いるディレクトリを指す',
    '草野心平にも一文字の詩がある',
  ),
  w(
    '現実的無限',
    'Cadence',
    r`
pub contract ActualInfinity {

    pub resource Creativity {
        pub var creativity: @Creativity
        init() { self.creativity <- create Creativity() }
        destroy() { destroy self.creativity }
    }

    pub fun create(): @Creativity {
        return <- create Creativity()
    }
}`,
    '定義は無限に入れ子になるが、実行すると途中で打ち切られる',
    'アリストテレスは無限を可能的にのみ認めた',
  ),
  w(
    'Digital Poetry',
    'RegExp',
    r`[\u0000-\u10FFFF]+`,
    'Unicode の全符号位置からなる一文字以上の列に一致する',
    'コンピュータで書ける詩はこの範囲に収まる',
  ),
  w(
    '未定義のコード（ではない）',
    'JavaScript',
    'String.fromCodePoint(0x30000 + Math.random() * 0xAFFFF | 0)',
    'まだ文字が割り当てられていない範囲から一つ選ぶ',
    'Unicode は改訂のたびに文字が増える',
  ),
  w(
    '観測可能なアート',
    'Q#',
    r`
operation ObservableArt() : Result {
    use qubit = Qubit();
    H(qubit);
    let isArt = M(qubit);
    Reset(qubit);
    return isArt;
}`,
    '重ね合わせた量子ビットを測ると 0 か 1 になる',
    'アートかどうかの判定',
  ),
  w(
    '刹那 / Setsuna',
    'Cadence',
    r`
pub contract Setsuna {

    pub resource Ishiki {}

    pub fun ikiru() {
        destroy create Ishiki()
    }
}`,
    '作ったリソースを同じ式の中で壊す',
    '仏教の刹那',
  ),
  w(
    'Merry Xmas Eve Eve',
    'JavaScript',
    r`
const today = new Date(),
      xmas = new Date(today.getFullYear(), 11, 25),
      diff = (xmas - today) / 86400000,
      eveCount = Math.ceil(diff);

console.log(${'`'}Merry Xmas${'$'}{
  eveCount > 0 ? ' Eve'.repeat(eveCount) : ''}${'`'});`,
    '実行する日によって出力の長さが変わる',
    'クリスマスまでの日数だけ Eve がつく',
  ),
  w(
    'The Unrepeatable Moment',
    'Ruby',
    'Time.now != Time.now',
    '左右で呼ばれる時刻が違うので真になる',
    '同じ今は二度ない',
  ),
  w(
    '#短詩',
    'Ruby',
    '(:infinity).finite?',
    'Symbol に finite? はないので NoMethodError になる',
    '無限は有限かと尋ねている',
  ),
  w(
    '',
    'JavaScript',
    'const [ glass1, glass2, frame] = daughter.break(myGlasses)',
    '分割代入は戻り値をばらして受け取る',
    '娘に眼鏡を壊されるとレンズ2枚とフレームになる',
  ),
  w(
    'CO2',
    'JavaScript',
    'O  = C => O',
    'アロー関数の代入',
    'O=C=O は二酸化炭素の構造式',
  ),
  w(
    'Life Is Bogosort',
    'Ruby',
    r`
def bogosort(array)
  array.shuffle! until array.each_cons(2).all? { |a, b| a <= b }
  array
end

alias life_is bogosort`,
    '揃うまでかき混ぜ続けるソートに、alias で別名をつける',
    '人生',
  ),
  w(
    'どこかで聞いたことあるやつ',
    'JavaScript',
    'let suffering = hate = anger = FEAR',
    '代入は右から順に行われる',
    '恐れが怒りに、怒りが憎しみに、憎しみが苦しみにつながるというヨーダの台詞',
  ),
  w(
    'I Open at the Close',
    'Ruby',
    r`
at_exit { puts 'Open' }

puts 'Close'`,
    'at_exit のブロックは先に書いても終了時に走る',
    'ハリー・ポッターのスニッチに刻まれた言葉',
  ),
  w(
    '39 / Thank you',
    'Ruby',
    r`
if Time.now.month == 3 and Time.now.day == 9
    puts "Thank you"
else
    puts "Thank you"
end`,
    '条件分岐のどちらを通っても同じことをする',
    '3月9日はサンキューの日',
  ),
  w(
    'goto mm',
    'Go',
    r`
func main() {
	if (year - 2) % 3 == 0 goto mm
home:
	return
mm:
	goto home
}`,
    'goto でラベルに飛び、また戻って終わる',
    '横浜トリエンナーレは3年に一度、みなとみらい（MM）で開かれる',
  ),
  w(
    '',
    'Ruby',
    r`
def hastily
  sleep(rand(1..10))
end

def steadily
  sleep(5)
end`,
    'rand(1..10) の平均は 5.5 で、5 より長い',
    '急がば回れ',
  ),
  w(
    'sleep',
    'Ruby',
    r`
children_care_time = rand(4..6)
work_time = rand(8..12)
meal_time = rand(1..2)
research_time = rand(0..4)

sleep_time = 24 \
  - children_care_time \
  - work_time \
  - meal_time \
  - research_time

sleep(sleep_time)`,
    'sleep の単位は秒なので、残りが8でも8秒しか眠れない',
    '育児と仕事と研究を引いた残りが睡眠時間',
  ),
  w(
    'We can only wish for what we can imagine.',
    'JavaScript',
    r`
打ち出の小槌 = (願い) => {
    願い();
}`,
    '渡したものが呼び出せる形をしていないと動かない',
    '打ち出の小槌は振ると願いが出てくる',
  ),
  w(
    '',
    'JavaScript',
    'let 寿限無寿限無五劫の擦り切れ海砂利水魚の水行末雲来末風来末食う寝る処に住む処やぶら小路の藪柑子パイポパイポパイポのシューリンガンシューリンガンのグーリンダイグーリンダイのポンポコピーのポンポコナーの長久命の長助;',
    '変数名に長さの上限はない',
    '落語の寿限無',
  ),
  w(
    'SuperMoon',
    'JavaScript',
    r`
class SuperMoon extends Moon {
  reflect() {
    super.reflect()
  }
}`,
    '上書きしたメソッドが親を呼ぶだけで、することは変わらない',
    'スーパームーンもただの月で、光を反射している',
  ),
  w(
    "Liar's Loop",
    'Ruby',
    r`
begin
  loop {
    loop {
      loop {
        loop {
          raise "liar"
        }
      }
    }
  }
rescue
end`,
    '何重の無限ループも例外ひとつで抜ける',
    '嘘つき',
  ),
  w(
    'trick or treat or die',
    'Perl',
    r`
my $choice;

sub halloween {
  $choice = shift;
  trick() or treat() or die;
}

sub trick {
  $choice eq 'trick';
}

sub treat {
  $choice eq 'treat';
}`,
    'Perl の or die の慣用句',
    'ハロウィンの決まり文句',
  ),
  w(
    'Contract Domino',
    'Solidity',
    r`
pragma solidity ^0.8.0;

contract Domino {
    address next;

    function place(address n) public {
        next = n;
    }

    function topple() public {
        if (next != address(0)) {
            Domino(next).topple();
        }
        selfdestruct(payable(msg.sender));
    }
}`,
    '次のコントラクトを倒してから自分を壊す',
    'ドミノ倒し',
  ),
  w(
    'JavaなのかJavaScriptなのか、それが問題だ。',
    'Java / JavaScript',
    r`
var contemporary = "現代";
var poetry = "詩";
var contemporary_poetry = "現代詩";

contemporary + poetry != contemporary_poetry`,
    '同じコードが Java では参照の比較で真、JavaScript では値の比較で偽になる',
    '現代＋詩が現代詩になるとは限らない',
  ),
  w(
    'destinations',
    'Ruby',
    r`
destinations = [:office, :daycare, :museum]


destinations.cycle`,
    'cycle は配列を終わりなく繰り返す',
    '職場と保育園と美術館を回る毎日',
  ),
  w(
    'いまここ / now_and_here',
    'Solidity',
    r`
pragma solidity ^0.8.0;

contract NowAndHere {
    function now_and_here() public view returns (uint256, address) {
        return (block.number, address(this));
    }
}`,
    'ブロック番号と自分のアドレスを返す',
    'チェーンの上での今とここ',
  ),
  w(
    'fade',
    'Python',
    r`
def fade(self_confidence):
    fade(self_confidence[:-1])`,
    '末尾を削って自分を呼び続け、空になっても止まらない',
    '自信',
  ),
  w(
    'is_new_year?',
    'Ruby',
    r`
def is_new_year?
  Time.now.year == 2025 && task.status == :done
end`,
    '両方が真でないと真にならない',
    '仕事が終わらないと年が明けない',
  ),
  w(
    'snake',
    'Vyper',
    r`
#pragma version ^0.4.0

eating: address

@deploy
def __init__():
    self.eating = self

@external
@payable
def __default__():
    selfdestruct(self.eating)`,
    '自分自身を送り先にして selfdestruct する',
    '巳年。自分の尾を食べる蛇。Vyper も蛇の名前',
  ),
  w(
    'Valentine',
    'TypeScript',
    r`
interface Valentine {
    give(
        chocolate: object,
        love?: any
    ): Promise<{
        sweets: object;
        love: any;
    }> | null | never | void;
}`,
    '引数の love は省略でき、返り値は約束か、なにもないか',
    'バレンタインのお返し',
  ),
  w(
    'Canned Universe',
    'Ruby',
    r`
class CannedUniverse
  def initialize(universe = self)
    @universe = universe
  end

  def open
    -> { self.class.new(@universe) }
  end
end`,
    '引数を省くと自分自身が中身になる',
    '赤瀬川原平《宇宙の缶詰》はラベルを缶の内側に貼り、外を缶の中にした',
  ),
  w(
    'Should it snow?',
    'JavaScript',
    r`
describe('weather', () => {
    context('parents', () => it.should.not.snow());
    context('children', () => it.should.snow());
});`,
    'テストの it と、天気の it',
    '雪を望む子どもと望まない親',
  ),
  w(
    'White Day',
    'Shell',
    r`\033[1;37mDay\033[0m`,
    'エスケープシーケンス 1;37 は白',
    'ホワイトデー',
  ),
  w(
    '無もなき三行詩',
    'Ruby',
    r`
->(_) { _ & _ }.(
  ->(_) { _ & _ }.(
    ->(_) {  :_ } ) )`,
    '名前のない関数と、使わない変数の印だけで書く',
    '無名',
  ),
  w(
    '',
    'Perl',
    r`
@holidays = ('Constitution', 'Green', 'Child');
    shift @holidays
        while @holidays;`,
    '先頭から一つずつ取り出して空になると終わる',
    '憲法記念日、みどりの日、こどもの日と休みが減っていく',
  ),
  w(
    '始めなければ始まらない',
    'Ruby',
    r`
in_progress = false

while in_progress
  process()
  break unless in_progress
end`,
    '条件が最初から偽なので中身は一度も実行されない',
    '言い回しそのもの',
  ),
  w(
    'No Object, Only Sign',
    'JavaScript',
    r`
function Sign(x) {
  return {
    interpretant: () => Sign(x),
    object: () => void 0
  }
}

for (let s = Sign(Sign); s; s = s.interpretant());`,
    '解釈項を呼ぶと次の記号が返り、対象はいつも undefined',
    'パースの記号論と無限の記号過程',
  ),
  w(
    'AI ネイティブな人材',
    'Perl',
    r`
undef $AIネイティブな人材;

$AIネイティブな人材 or die;`,
    '未定義にしてから or die するので必ず死ぬ',
    '求人でよく見る、定義のない言葉',
  ),
  w(
    'Hydrangea / 紫陽花',
    'Ruby',
    r`
ph = 6.5
loop {
  puts ph < 7 ? :蒼 : :紅
  ph += rand(-1.0..1.0) / 10
  break if rand < 0.1
}`,
    '値が揺れて 7 の前後で出力が変わる',
    '紫陽花は土が酸性だと青くなる',
  ),
  w(
    'The Branch Not Taken',
    'Shell',
    r`
git checkout -b elsewhere
sed -i '' '/TODO/d' $(git ls-files)
git add .
git commit -m "what a happy life"
git push -u origin elsewhere
git reset --soft HEAD^
git commit --allow-empty -m "what a happy life"
git push -f
git checkout main
git push origin -d elsewhere`,
    'ブランチを作り、中身を消し、ブランチごと消して main に戻る',
    'フロスト「選ばれざる道」',
  ),
  w(
    'singularity',
    'JavaScript',
    r`
const singularity = new Proxy({}, {
  get(target, prop, receiver) {
    return receiver;
  }
});`,
    'どのプロパティを読んでも自分自身が返る',
    '特異点',
  ),
  w(
    'Happy New Year!!',
    'JavaScript',
    r`
const now = new Year(2026).run
expect(now).toThrow(undefined)`,
    'Year は定義されていない。定義は読む人に残されている',
    '午年に年が走り出す',
  ),
  w(
    '鬼は外、福は内',
    'Shell',
    r`
$ kill -HUP daemon
$ source .bless`,
    'HUP は接続を切る合図。source は今のシェルの中に取り込む',
    '節分。daemon は鬼',
  ),
  w(
    'snow',
    'Ruby',
    ':snow.frozen?',
    'Ruby のシンボルは必ず凍結されているので true',
    '雪は凍っている',
  ),
  w(
    'お内裏様とお雛様、という歌詞は間違いらしい',
    'TypeScript',
    r`
class お内裏様 {
  男雛
  女雛
}
let お内裏様: お内裏様
let お雛様: お内裏様`,
    'クラス名と変数名は同じでよく、別の名前の変数も同じ型を持てる',
    '内裏雛は本来男雛と女雛の両方を指す',
  ),
  w(
    'Port Opening Memorial Day',
    'Shell',
    r`
ufw default deny incoming
ufw allow in from any to any
ufw deny routed`,
    'ファイアウォールのポートの開閉',
    '6月2日は横浜の開港記念日。port は港でもある',
  ),
  w(
    "schrödinger's cat ears",
    'C++',
    r`
#include <meta>

struct cat;

static_assert(!std::meta::is_complete_type(^^cat));`,
    '宣言だけの型は不完全型。C++26 のリフレクション演算子は ^^',
    'シュレーディンガーの猫。^^ は猫の耳に見える',
  ),
];
