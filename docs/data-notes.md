# データの判断根拠

`src/data` 以下のJSONに入力した日付について、出典と確認が必要な点を全メンバー分記録する。

## 書き方

人物ごとに、以下の形式で書く。出典の選び方は[データ追加の進め方](https://github.com/djkazunoko/hpdays/issues/44#issuecomment-7506407720)に従う。

```markdown
### 名前（member-id）

- 研修生加入：YYYY-MM-DD（[出典名](URL)）
- グループ加入：YYYY-MM-DD（[出典名](URL)）
- グループ卒業：YYYY-MM-DD（[出典名](URL)）
- H!P加入：YYYY-MM-DD（[出典名](URL)）
- H!P卒業：YYYY-MM-DD（[出典名](URL)）
- 要確認：迷った点を1文で
- 精査済み：YYYY-MM-DD
```

- 項目名と順番は固定し、該当しない行は書かない。「グループ卒業」がない人は現役を表す
- 「H!P加入」「H!P卒業」は、`members.json` に明示値を持つ人だけ書く
- 出典は1つの日付につき1つとし、実際に開いて日付を確認したURLだけを書く
- 引用、公演名、参考情報は書かない
- 同期で内容が同じ場合も、省略せず人物ごとに書く
- 「要確認」は、出典どうしが食い違う場合、どの日を採用するか迷った場合、出典が見つからない場合に書く
- 「精査済み」はリリース後の精査を終えた人にだけ書く。この形式で「精査済み」がない人は未精査を表す

モーニング娘。9〜18期、アンジュルム1・2期、ロージークロニクルの結成メンバーは、この形式を決める前に書いたもので、書き直さない。
これらの記載にある「暫定」は、確かな根拠が得られていないが、根拠を示した上で仮に決めた値を表す。

## モーニング娘。

### 中澤裕子（nakazawa-yuko）

- グループ加入：1997-09-14（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2001-04-15（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- H!P卒業：2009-03-31（[公式ニュースのスナップショット](https://web.archive.org/web/20090508042542/http://www.helloproject.com:80/news/hello_0810191500.html)、[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-10153669268.html)）

### 石黒彩（ishiguro-aya）

- グループ加入：1997-09-14（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2000-01-07（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 飯田圭織（iida-kaori）

- グループ加入：1997-09-14（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2005-01-30（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- H!P卒業：2009-03-31（[公式ニュースのスナップショット](https://web.archive.org/web/20090508042542/http://www.helloproject.com:80/news/hello_0810191500.html)、[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-10153669268.html)）

### 安倍なつみ（abe-natsumi）

- グループ加入：1997-09-14（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2004-01-25（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- H!P卒業：2009-03-31（[公式ニュースのスナップショット](https://web.archive.org/web/20090508042542/http://www.helloproject.com:80/news/hello_0810191500.html)、[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-10153669268.html)）

### 福田明日香（fukuda-asuka）

- グループ加入：1997-09-14（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：1999-04-18（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 保田圭（yasuda-kei）

- グループ加入：1998-05-03（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2003-05-05（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- H!P卒業：2009-03-31（[公式ニュースのスナップショット](https://web.archive.org/web/20090508042542/http://www.helloproject.com:80/news/hello_0810191500.html)、[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-10153669268.html)）

### 矢口真里（yaguchi-mari）

- グループ加入：1998-05-03（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2005-04-14（[公式ニュースのスナップショット](https://web.archive.org/web/20140309053354/http://www.helloproject.com/news/050414-1.html)）
- H!P卒業：2009-03-31（[公式ニュースのスナップショット](https://web.archive.org/web/20090508042542/http://www.helloproject.com:80/news/hello_0810191500.html)、[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-10153669268.html)）

### 市井紗耶香（ichii-sayaka）

- グループ加入：1998-05-03（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2000-05-21（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 後藤真希（goto-maki）

- グループ加入：1999-08-22（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2002-09-23（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- H!P卒業：2007-10-28（[公式ニュースのスナップショット](https://web.archive.org/web/20071030140405/http://www.helloproject.com:80/newslist/goto_0710290900.html)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 石川梨華（ishikawa-rika）

- グループ加入：2000-04-16（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2005-05-07（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- H!P卒業：2009-03-31（[公式ニュースのスナップショット](https://web.archive.org/web/20090508042542/http://www.helloproject.com:80/news/hello_0810191500.html)、[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-10153669268.html)）

### 吉澤ひとみ（yoshizawa-hitomi）

- グループ加入：2000-04-16（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2007-05-06（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- H!P卒業：2009-03-31（[公式ニュースのスナップショット](https://web.archive.org/web/20090508042542/http://www.helloproject.com:80/news/hello_0810191500.html)、[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-10153669268.html)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 辻希美（tsuji-nozomi）

- グループ加入：2000-04-16（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2004-08-01（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- H!P卒業：2009-03-31（[公式ニュースのスナップショット](https://web.archive.org/web/20090508042542/http://www.helloproject.com:80/news/hello_0810191500.html)、[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-10153669268.html)）

### 加護亜依（kago-ai）

- グループ加入：2000-04-16（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2004-08-01（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- H!P卒業：2007-03-26（[所属事務所の発表のスナップショット](https://web.archive.org/web/20070416163818/http://www.up-front-works.jp/schedule.html#070326-1)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 高橋愛（takahashi-ai）

- グループ加入：2001-08-26（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2011-09-30（[本人のブログ](https://ameblo.jp/takahashiai-blog/entry-11034563574.html)）

### 紺野あさ美（konno-asami）

- グループ加入：2001-08-26（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2006-07-23（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- H!P卒業：2009-03-31（[公式ニュースのスナップショット](https://web.archive.org/web/20090508042542/http://www.helloproject.com:80/news/hello_0810191500.html)、[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-10153669268.html)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 小川麻琴（ogawa-makoto）

- グループ加入：2001-08-26（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2006-08-27（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- H!P卒業：2009-03-31（[公式ニュースのスナップショット](https://web.archive.org/web/20090508042542/http://www.helloproject.com:80/news/hello_0810191500.html)、[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-10153669268.html)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 新垣里沙（niigaki-risa）

- グループ加入：2001-08-26（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2012-05-18（[本人のブログのスナップショット](https://web.archive.org/web/20140725091701/http://ameblo.jp/nigaki-risa/entry-11254337788.html)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 藤本美貴（fujimoto-miki）

- グループ加入：2003-01-06（[公式ニュースのスナップショット](https://web.archive.org/web/20050209090248/http://www.helloproject.com:80/news/miki.html)）
- グループ卒業：2007-06-01（[公式ニュースのスナップショット](https://web.archive.org/web/20110616040526/http://www.helloproject.com/news/hujimoto_0706011852.html)）
- H!P加入：2002-01-02（[Wikipedia「藤本美貴」](https://ja.wikipedia.org/wiki/%E8%97%A4%E6%9C%AC%E7%BE%8E%E8%B2%B4)）
- H!P卒業：2009-03-31（[公式ニュースのスナップショット](https://web.archive.org/web/20090508042542/http://www.helloproject.com:80/news/hello_0810191500.html)、[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-10153669268.html)）

### 亀井絵里（kamei-eri）

- グループ加入：2003-01-19（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2010-12-15（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 道重さゆみ（michishige-sayumi）

- グループ加入：2003-01-19（[公式プロフィールのスナップショット](https://web.archive.org/web/20140424052320/http://helloproject.com/morningmusume/profile/sayumi_michishige/)）
- グループ卒業：2014-11-26（[本人のブログ](https://ameblo.jp/sayumimichishige-blog/entry-11957542334.html)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 田中れいな（tanaka-reina）

- グループ加入：2003-01-19（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2013-05-21（[本人のブログ](https://ameblo.jp/tanakareina-blog/entry-11535217754.html)）

### 久住小春（kusumi-koharu）

- グループ加入：2005-05-01（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2009-12-06（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### 光井愛佳（mitsui-aika）

- グループ加入：2006-12-10（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2012-05-18（[公式ニュースのスナップショット](https://web.archive.org/web/20131230232016/http://www.helloproject.com/news/1205041300_musume.html)）
- H!P卒業：2018-11-03（[公式ニュース](https://helloproject.com/news/9497/)）
- 要確認：メンバーIDの公式の英字表記は確認できていない

### ジュンジュン（junjun）

- グループ加入：2007-03-15（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2010-12-15（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- 要確認：生年月日はWikipediaによる実際の誕生日としたが、在籍時の公式プロフィールでは2月11日とされ、メンバーIDの公式の英字表記は確認できていない

### リンリン（rinrin）

- 研修生加入：2007-01-02（[Wikipedia「ハロー!プロジェクトの作品・出演一覧」](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AD%E3%83%BC!%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88%E3%81%AE%E4%BD%9C%E5%93%81%E3%83%BB%E5%87%BA%E6%BC%94%E4%B8%80%E8%A6%A7)）
- グループ加入：2007-03-15（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- グループ卒業：2010-12-15（[Wikipedia「モーニング娘。」](https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E5%A8%98%E3%80%82)）
- 要確認：研修生加入日は、ファンの間で加入日とされている、エッグ留学生として出演したコンサートの初日としたが、一次情報では確認できておらず、メンバーIDも公式プロフィールのURL（profile_rinrin）に倣ったもの

### 譜久村聖（fukumura-mizuki）

- 研修生加入日：2008-06-22
  - 「2008 ハロー!プロジェクト新人公演6月 〜赤坂HOP!〜」でハロプロエッグとして紹介された日
    - [本人のブログ「10周年☆」（2018-06-22）](https://ameblo.jp/morningmusume-9ki/entry-12385665754.html)に「6月22日は 譜久村聖がハロプロエッグとしてご挨拶した日」「ハロー！在籍10周年を迎えました」とある
    - [Wikipedia](https://ja.wikipedia.org/wiki/%E8%AD%9C%E4%B9%85%E6%9D%91%E8%81%96)
- モーニング娘。加入日：2011-01-02
  - [公式プロフィールのスナップショット（2023-11-29）](https://web.archive.org/web/20231129152115/http://www.helloproject.com/morningmusume/profile/mizuki_fukumura/)のハロー！プロジェクト加入日（モーニング娘。加入日）
  - 「Hello! Project 2011 WINTER」（中野サンプラザ）でモーニング娘。9期として発表された日
- グループ卒業日：2023-11-29
  - 卒業公演「モーニング娘。'23 コンサートツアー秋『Neverending Shine Show 〜聖域〜』譜久村聖 卒業スペシャル」の日（横浜アリーナ）。モーニング娘。と同時にH!Pも卒業
    - [Wikipedia](https://ja.wikipedia.org/wiki/%E8%AD%9C%E4%B9%85%E6%9D%91%E8%81%96)
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/morningmusume-9ki/entry-12830642501.html)（2023-11-30未明）

### 生田衣梨奈（ikuta-erina）

- モーニング娘。加入日：2011-01-02
  - [公式プロフィールのスナップショット（2025-06-24）](https://web.archive.org/web/20250624155906/https://www.helloproject.com/morningmusume/profile/erina_ikuta/)のハロー！プロジェクト加入日（モーニング娘。加入日）
- グループ卒業日：2025-07-08
  - 卒業公演「モーニング娘。'25 コンサートツアー春 Mighty Magic DX〜生田衣梨奈を見送って〜」の日（日本武道館）。モーニング娘。と同時にH!Pも卒業
    - [Wikipedia](https://ja.wikipedia.org/wiki/%E7%94%9F%E7%94%B0%E8%A1%A3%E6%A2%A8%E5%A5%88)
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/morningmusume-9ki/entry-12915370996.html)（2025-07-08）

### 鞘師里保（sayashi-riho）

- モーニング娘。加入日：2011-01-02
  - [公式プロフィールのスナップショット（2015-12-06）](https://web.archive.org/web/20151206204530/http://www.helloproject.com:80/morningmusume/profile/riho_sayashi)のハロー！プロジェクト加入日
- グループ卒業日：2015-12-31
  - 卒業公演「Hello! Project COUNTDOWN PARTY 2015 〜GOOD BYE & HELLO〜」の日（中野サンプラザ）
    - [Wikipedia](https://ja.wikipedia.org/wiki/%E9%9E%98%E5%B8%AB%E9%87%8C%E4%BF%9D)
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/morningmusume-9ki/entry-12112462917.html)（2015-12-31）
- H!P卒業日（明示値）：2018-11-30
  - モーニング娘。卒業後もH!Pに在籍し、事務所との専属マネージメント契約の終了と同時にH!Pを卒業した。グループ在籍からはH!P卒業日を導出できない
    - [鞘師里保に関するお知らせ（2018-12-07）](https://helloproject.com/news/9630/)に「11月末日をもって弊社との専属マネージメント契約を終了いたしました。同時にハロー！プロジェクトも卒業となります」とある
  - 参考：2019-03-30の「ひなフェス」へのゲスト出演は、H!P卒業後のためH!P在籍に含めない

### 鈴木香音（suzuki-kanon）

- モーニング娘。加入日：2011-01-02
  - [公式プロフィールのスナップショット（2016-05-31）](https://web.archive.org/web/20160531154428/http://www.helloproject.com/morningmusume/profile/kanonn_suzuki/)のハロー！プロジェクト加入日
- グループ卒業日：2016-05-31
  - 卒業公演「モーニング娘。'16 コンサートツアー春〜EMOTION IN MOTION〜」ファイナルの日（日本武道館）。モーニング娘。と同時にH!Pも卒業
    - [Wikipedia](https://ja.wikipedia.org/wiki/%E9%88%B4%E6%9C%A8%E9%A6%99%E9%9F%B3)
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/morningmusume-9ki/entry-12166108646.html)（2016-05-31）

### 飯窪春菜（iikubo-haruna）

- モーニング娘。加入日：2011-09-29
  - [公式プロフィールのスナップショット（2018-12-15）](https://web.archive.org/web/20181215195053/https://helloproject.com/morningmusume/profile/haruna_iikubo/)のハロー！プロジェクト加入日（モーニング娘。加入日）
  - 日本武道館の「モーニング娘。コンサートツアー2011秋 愛BELIEVE〜高橋愛 卒業記念スペシャル〜」でモーニング娘。10期として発表された日
  - 参考：[モーニング娘。10期加入の公式ニュース](https://helloproject.com/news/1204/)は2011-09-30
  - 参考：[オリコンの記事](https://www.oricon.co.jp/news/2002254/full/)
- グループ卒業日：2018-12-16
  - 卒業公演「モーニング娘。'18コンサートツアー秋〜GET SET, GO!〜ファイナル 飯窪春菜卒業スペシャル」の日（日本武道館）。モーニング娘。と同時にH!Pも卒業
    - [ツアーファイナル（日本武道館）のチケット先行受付の公式ニュース](https://helloproject.com/news/9417/)
    - [卒業スペシャル（12月16日）のライブビューイングの公式ニュース](https://helloproject.com/news/9558/)
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/morningmusume-10ki/entry-12426409802.html)（2018-12-16）
  - 参考：[卒業に関する公式ニュース](https://helloproject.com/news/9019/)は2018-08-17。秋ツアーをもって卒業すると発表された

### 石田亜佑美（ishida-ayumi）

- モーニング娘。加入日：2011-09-29
  - [公式プロフィールのスナップショット（2024-12-04）](https://web.archive.org/web/20241204160518/https://helloproject.com/morningmusume/profile/ayumi_ishida/)のハロー！プロジェクト加入日（モーニング娘。加入日）
  - 参考：[モーニング娘。10期加入の公式ニュース](https://helloproject.com/news/1204/)は2011-09-30
  - 参考：[オリコンの記事](https://www.oricon.co.jp/news/2002254/full/)
- グループ卒業日：2024-12-06
  - 卒業公演「モーニング娘。'24 コンサートツアー秋 WE CAN DANCE !〜Blå Eld〜石田亜佑美 FINAL」の日（横浜アリーナ）。モーニング娘。と同時にH!Pも卒業
    - [卒業公演の日時・会場を発表した本人のブログ](https://ameblo.jp/morningmusume-10ki/entry-12869288959.html)（2024-09-29）
    - [卒業公演のライブビューイングの公式ニュース](https://helloproject.com/news/18137/)
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/morningmusume-10ki/entry-12877624713.html)（2024-12-07未明）
  - 参考：[卒業に関する公式ニュース](https://helloproject.com/news/17477/)は2024-05-26。秋ツアーをもって卒業すると発表された

### 佐藤優樹（satou-masaki）

- モーニング娘。加入日：2011-09-29
  - [公式プロフィールのスナップショット（2021-12-13）](https://web.archive.org/web/20211213073004/http://helloproject.com/morningmusume/profile/masaki_satou/)のハロー！プロジェクト加入日（モーニング娘。加入日）
  - 参考：[モーニング娘。10期加入の公式ニュース](https://helloproject.com/news/1204/)は2011-09-30
  - 参考：[オリコンの記事](https://www.oricon.co.jp/news/2002254/full/)
- グループ卒業日：2021-12-13
  - 卒業公演「モーニング娘。'21 コンサート Teenage Solution 〜佐藤優樹 卒業スペシャル〜」の日（日本武道館）。モーニング娘。と同時にH!Pも卒業
    - [卒業に関する公式ニュース](https://helloproject.com/news/13590/)（2021-09-24）。12月13日の日本武道館公演を卒業公演とすると発表された
    - [卒業スペシャルのライブビューイングの公式ニュース](https://helloproject.com/news/13800/)
    - [本人の最後のブログ](https://ameblo.jp/morningmusume-10ki/entry-12715422540.html)（2021-12-13）。卒業公演の当日、公演前に投稿された

### 工藤遥（kudou-haruka）

- 研修生加入日：2010-03-27
  - ハロプロエッグの新メンバーとして初お披露目された「2010 ハロー！プロジェクト新人公演 3月 〜横浜GOLD!〜」の日（横浜BLITZ）
    - [ナタリーの記事（2010-05-01）](https://natalie.mu/music/news/31352)に「今年3月の『ハロー！プロジェクト新人公演』にて初お披露目された工藤遥」とある
    - [当時の公式サイトの公演案内のスナップショット](https://web.archive.org/web/20100301200543/http://www.helloproject.com:80/event/1002101915_live_egg.html)により、3月の新人公演は3月27日の1日だけの開催
    - [Wikipedia「ハロプロ研修生」](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AD%E3%83%97%E3%83%AD%E7%A0%94%E4%BF%AE%E7%94%9F)に、この公演で工藤遥・長澤和奏・木沢留那がハロプロエッグのメンバーとなることが発表されたとある
  - 参考：Wikipediaでは「2010年1月ごろ、ハロプロエッグに加入」。出典は『Top Yell』2012年6月号で、一次資料は未確認
- モーニング娘。加入日：2011-09-29
  - [公式プロフィールのスナップショット（2017-12-11）](https://web.archive.org/web/20171211115726/http://helloproject.com/morningmusume/profile/haruka_kudou/)のハロー！プロジェクト加入日（モーニング娘。加入日）
  - [モーニング娘。10期加入の公式ニュース](https://helloproject.com/news/1204/)は2011-09-30。ハロプロエッグとして紹介されている
  - 参考：[オリコンの記事](https://www.oricon.co.jp/news/2002254/full/)
- グループ卒業日：2017-12-11
  - 卒業公演「モーニング娘。誕生20周年記念コンサートツアー2017秋〜We are MORNING MUSUME。〜工藤遥卒業スペシャル」の日（日本武道館）。モーニング娘。と同時にH!Pも卒業
    - [卒業スペシャル 12/11日本武道館公演のチケット追加販売の公式ニュース](https://helloproject.com/news/7860/)
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/morningmusume-10ki/entry-12335668563.html)（2017-12-12未明）
  - 参考：[卒業に関する公式ニュース](https://helloproject.com/news/6849/)は2017-04-29。秋ツアーをもって卒業すると発表された

### 小田さくら（oda-sakura）

- 研修生加入日：2011-10-01（暫定）
  - Wikipediaの記載による。出典は『アイドル最前線2013』の座談会での本人の発言で、一次資料は未確認
  - 参考：[オリコンの記事](https://www.oricon.co.jp/news/2016797/full/)では2011-11
  - 参考：お披露目は2011-11-12「ハロプロ エッグ 文化祭 11月 〜新メン(!?)を迎えて〜」
- モーニング娘。加入日：2012-09-14
  - [公式プロフィール](https://helloproject.com/morningmusume/sakura_oda/)のモーニング娘。加入日
  - 参考：[モーニング娘。11期加入の公式ニュース](https://helloproject.com/news/732/)
- グループ卒業日：2026-12-11
  - 卒業公演「モーニング娘。'26 コンサートツアー秋「超 Heartful 11 コスモス」～小田さくら FINAL～」の日（横浜アリーナ）。モーニング娘。と同時にH!Pも卒業
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/morningmusume-10ki/entry-12987223452.html)（2026-12-11）
    - [卒業を発表した本人のブログ](https://ameblo.jp/morningmusume-10ki/entry-12913963214.html)に「2026年をもってモーニング娘。及びハロー！プロジェクトを卒業する予定」とある

### 尾形春水（ogata-haruna）

- モーニング娘。加入日：2014-09-30
  - [モーニング娘。12期加入の公式ニュース](https://helloproject.com/news/2066/)
  - 参考：[モーニング娘。12期お披露目の動画](https://youtu.be/vUj72notDz4)
- グループ卒業日：2018-06-20
  - 卒業公演の日（日本武道館）。モーニング娘。と同時にH!Pも卒業
    - [卒業コンサートの動画（ハロ！ステ）](https://youtu.be/pphUVAQT60o)

### 野中美希（nonaka-miki）

- モーニング娘。加入日：2014-09-30
  - [公式プロフィール](https://helloproject.com/morningmusume/miki_nonaka/)のモーニング娘。加入日
  - 参考：[モーニング娘。12期加入の公式ニュース](https://helloproject.com/news/2066/)
  - 参考：[モーニング娘。12期お披露目の動画](https://youtu.be/vUj72notDz4)

### 牧野真莉愛（makino-maria）

- 研修生加入日：2012-11-01
  - [モーニング娘。12期加入の公式ニュース](https://helloproject.com/news/2066/)に研修生17期としての加入日が記載されている
  - 参考：研修生17期の同期である金澤朋子が、[ブログ](https://ameblo.jp/juicejuice-official/entry-12707563890.html)でこの日を加入記念日としている
  - 参考：[研修生加入の発表](https://helloproject.com/news/632/)は2012-11-20
  - 参考：お披露目は2012-12-09「ハロプロ研修生 発表会 2012 〜12月の生タマゴShow!〜」
- モーニング娘。加入日：2014-09-30
  - [モーニング娘。12期加入の公式ニュース](https://helloproject.com/news/2066/)
  - 参考：[モーニング娘。12期お披露目の動画](https://youtu.be/vUj72notDz4)
- グループ卒業日：2026-06-24
  - 卒業公演の日（日本武道館）。モーニング娘。と同時にH!Pも卒業

### 羽賀朱音（haga-akane）

- 研修生加入日：2013-09-22
  - [モーニング娘。12期加入の公式ニュース](https://helloproject.com/news/2066/)に研修生20期としての加入日が記載されている
- モーニング娘。加入日：2014-09-30
  - [モーニング娘。12期加入の公式ニュース](https://helloproject.com/news/2066/)
  - 参考：[モーニング娘。12期お披露目の動画](https://youtu.be/vUj72notDz4)
- グループ卒業日：2025-12-05
  - 卒業公演の日（横浜アリーナ）。モーニング娘。と同時にH!Pも卒業

### 加賀楓（kaga-kaede）

- 研修生加入日：2012-11-01
  - [モーニング娘。12期加入の公式ニュース](https://helloproject.com/news/2066/)に、研修生17期の同期である牧野真莉愛の研修生加入日が記載されている
  - 研修生17期の同期である金澤朋子が、[ブログ](https://ameblo.jp/juicejuice-official/entry-12707563890.html)でこの日を加入記念日としている
  - 参考：[研修生加入の発表](https://helloproject.com/news/632/)は2012-11-20
  - 参考：お披露目は2012-12-09「ハロプロ研修生 発表会 2012 〜12月の生タマゴShow!〜」
- モーニング娘。加入日：2016-12-12
  - [モーニング娘。13期加入の公式ニュース](https://helloproject.com/news/6173/)
  - [モーニング娘。13期お披露目の動画](https://youtu.be/qWqzzGUMMCg)
  - 参考：[モーニング娘。13期発表の事前告知](https://helloproject.com/news/6098/)は2016-11-23
- グループ卒業日：2022-12-10
  - 卒業公演の日（日本武道館）。モーニング娘。と同時にH!Pも卒業

### 横山玲奈（yokoyama-reina）

- 研修生加入日：2016-08-17
  - [研修生加入の発表](https://helloproject.com/news/5550/)
- モーニング娘。加入日：2016-12-12
  - [モーニング娘。13期加入の公式ニュース](https://helloproject.com/news/6173/)
  - [モーニング娘。13期お披露目の動画](https://youtu.be/qWqzzGUMMCg)
  - 参考：[モーニング娘。13期発表の事前告知](https://helloproject.com/news/6098/)は2016-11-23
- グループ卒業日：2025-12-05
  - 卒業公演の日（横浜アリーナ）。モーニング娘。と同時にH!Pも卒業

### 森戸知沙希（morito-chisaki）

- H!P加入日（明示値）：2014-11-05
  - 研修生歴がなく、カントリー・ガールズからモーニング娘。に移籍した。カントリー・ガールズはデータに登録しないため、研修生歴とグループ在籍からはH!P加入日を導出できない
  - カントリー・ガールズの新メンバーとして発表された日
    - [カントリー・ガールズ加入の動画](https://youtu.be/k_TQdeMQb1U)
  - 参考：[BARKSの記事](https://barks.jp/news/?id=1000109355)。公式ニュース（https://helloproject.com/news/2183/ とされる）は削除されており未確認
- モーニング娘。加入日：2017-06-26
  - モーニング娘。への移籍とカントリー・ガールズとの兼任が発表された日
    - [ハロー！プロジェクト 新体制について](https://helloproject.com/news/7272/)
    - [ハロ！ステ号外 〜ハロー！プロジェクト2017新体制決定スペシャル〜](https://youtu.be/890hhENEH30)
- グループ卒業日：2022-06-20
  - 卒業公演の日（日本武道館）。モーニング娘。と同時にH!Pも卒業

### 北川莉央（kitagawa-rio）

- モーニング娘。加入日：2019-06-22
  - 公式プロフィール（卒業により削除）のモーニング娘。加入日
  - 参考：[モーニング娘。15期加入の公式ニュース](https://helloproject.com/news/10573/)
- グループ卒業日：2025-12-27
  - 「モーニング娘。'25 北川莉央 FCソロライブ 〜Thank you for everything〜」の日。モーニング娘。と同時にH!Pも卒業

### 岡村ほまれ（okamura-homare）

- モーニング娘。加入日：2019-06-22
  - [公式プロフィール](https://helloproject.com/morningmusume/homare_okamura/)のモーニング娘。加入日
  - 参考：[モーニング娘。15期加入の公式ニュース](https://helloproject.com/news/10573/)

### 山﨑愛生（yamazaki-mei）

- 研修生加入日：2016-07-30
  - ハロプロ研修生北海道としての初お披露目の日。[本人のブログ](https://ameblo.jp/morningmusume15ki/entry-12974260829.html)でこの日を記念日としている
  - [「ハロプロ研修生北海道」始動のお知らせ](https://helloproject.com/news/5383/)（2016-07-16）に、メンバーの初お披露目は7月30日とある
- モーニング娘。加入日：2019-06-22
  - [公式プロフィール](https://helloproject.com/morningmusume/mei_yamazaki/)のモーニング娘。加入日
  - 参考：[モーニング娘。15期加入の公式ニュース](https://helloproject.com/news/10573/)

### 櫻井梨央（sakurai-rio）

- モーニング娘。加入日：2022-06-29
  - [公式プロフィール](https://helloproject.com/morningmusume/rio_sakurai/)のモーニング娘。加入日

### 井上春華（inoue-haruka）

- モーニング娘。加入日：2023-05-23
  - [公式プロフィール](https://helloproject.com/morningmusume/haruka_inoue/)のモーニング娘。加入日

### 弓桁朱琴（yumigeta-ako）

- モーニング娘。加入日：2023-05-23
  - [公式プロフィール](https://helloproject.com/morningmusume/ako_yumigeta/)のモーニング娘。加入日

### 杉原明紗（sugihara-meisa）

- 研修生加入日：2024-02-07
  - [研修生加入の発表](https://helloproject.com/news/16974/)
  - [研修生加入発表の動画](https://youtu.be/ObeXaKRzL-c)
- モーニング娘。加入日：2026-03-21
  - [公式プロフィール](https://helloproject.com/morningmusume/meisa_sugihara/)のモーニング娘。加入日

### 安田美結（yasuda-miyu）

- モーニング娘。加入日：2026-06-24
  - [公式プロフィール](https://helloproject.com/morningmusume/miyu_yasuda/)のモーニング娘。加入日
  - [モーニング娘。18期3人の加入のお知らせ](https://helloproject.com/news/20505/)
  - 参考：[加入発表の動画](https://youtu.be/oCjI5Tg6lqc)は2026-06-11。公式プロフィールでは、同じモーニング娘。18期の鈴木もあ・石川華望と同じく日本武道館でのお披露目の日を加入日としている

### 鈴木もあ（suzuki-moa）

- 研修生加入日：2025-02-05
  - [研修生加入発表の動画](https://youtu.be/bmx8V7XQEWY)の日。ハロ！ステで発表された
  - 参考：[研修生加入の公式ニュース](https://helloproject.com/news/18447/)は2025-02-06
- モーニング娘。加入日：2026-06-24
  - [公式プロフィール](https://helloproject.com/morningmusume/moa_suzuki/)のモーニング娘。加入日
  - [モーニング娘。18期3人の加入のお知らせ](https://helloproject.com/news/20505/)
  - 参考：[加入発表の動画](https://youtu.be/LM7BSqWoqDA)は2026-06-02

### 石川華望（ishikawa-hanano）

- 研修生加入日：2025-02-05
  - 研修生37期の同期である鈴木もあと同じく、[研修生加入発表の動画](https://youtu.be/bmx8V7XQEWY)の日
  - 参考：[研修生加入の公式ニュース](https://helloproject.com/news/18447/)は2025-02-06
- モーニング娘。加入日：2026-06-24
  - [公式プロフィール](https://helloproject.com/morningmusume/hanano_ishikawa/)のモーニング娘。加入日
  - [モーニング娘。18期3人の加入のお知らせ](https://helloproject.com/news/20505/)
  - 参考：[加入発表の動画](https://youtu.be/r2pGrST2FFg)は2026-05-28

## アンジュルム

スマイレージ時代の在籍も、アンジュルムの在籍として記録する。

- 要確認：卒業メンバーの公式プロフィールのスナップショットは未確認

### 和田彩花（wada-ayaka）

- 研修生加入日：2004-08-10
  - 「ハロプロエッグオーディション2004」の合格者（ハロプロエッグ1期）が発表された日
    - [つんく♂オフィシャルウェブサイトのコメント「『美勇伝』結成にあたって」](https://www.tsunku.net/officialcommentdetail.php?@DB_ID@=22)（2004-08-10）
- アンジュルム加入日：2009-04-04
  - ハロプロエッグの新人公演で、新ユニット（のちのスマイレージ）の結成とメンバーが発表された日
    - [つんく♂のブログ「新ユニット」](https://ameblo.jp/tsunku-blog/entry-10236415393.html)
  - 参考：ユニット名の決定は[つんく♂のブログ「Ｓ/ｍｉｌｅａｇｅ ユニット名 由来・意味について」](https://ameblo.jp/tsunku-blog/entry-10252505908.html)
- グループ卒業日：2019-06-18
  - 卒業公演「ハロプロ プレミアム アンジュルム コンサートツアー 2019春 ファイナル 和田彩花卒業スペシャル 輪廻転生 〜あるとき生まれた愛の提唱〜」の日（日本武道館）。アンジュルムと同時にH!Pも卒業
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/angerme-ayakawada/entry-12483118150.html)に「昨日、無事に未来を迎えました。」とある
  - 参考：卒業の発表は[公式ニュース](https://helloproject.com/news/8379/)（2018-04-05）と[本人のブログ「皆さまへ」](https://ameblo.jp/angerme-ayakawada/entry-12366075751.html)。

### 前田憂佳（maeda-yuuka）

- メンバーIDのローマ字は、公式ブログのURLに倣って `yuuka` とした
  - [公式ブログのスナップショット（2010-03-01）](https://web.archive.org/web/20100301165122/ameblo.jp/yuuka-maeda-blog/)
- 研修生加入日：2004-08-10
  - 「ハロプロエッグオーディション2004」の合格者（ハロプロエッグ1期）が発表された日
    - [つんく♂オフィシャルウェブサイトのコメント「『美勇伝』結成にあたって」](https://www.tsunku.net/officialcommentdetail.php?@DB_ID@=22)（2004-08-10）
- アンジュルム加入日：2009-04-04
  - ハロプロエッグの新人公演で、新ユニット（のちのスマイレージ）の結成とメンバーが発表された日
    - [つんく♂のブログ「新ユニット」](https://ameblo.jp/tsunku-blog/entry-10236415393.html)
  - 参考：ユニット名の決定は[つんく♂のブログ「Ｓ/ｍｉｌｅａｇｅ ユニット名 由来・意味について」](https://ameblo.jp/tsunku-blog/entry-10252505908.html)
- グループ卒業日：2011-12-31
  - ファンクラブ限定イベント「S/mileage Mega Bank vol.4」の日（東京メルパルクホール）。スマイレージと同時にH!Pも卒業
    - [公式ニュース「スマイレージに関する大事なお知らせ」](https://helloproject.com/news/1179/)（2011-10-25）に「前田憂佳は２０１１年１２月３１日をもって、スマイレージ及び、ハロー！プロジェクトを卒業する事をご報告させて頂きます。」とある
    - [卒業イベント後の本人の最後のブログ「ありがとうございました！」](https://web.archive.org/web/20120118112435/ameblo.jp/yuuka-maeda-blog/entry-11123380956.html)（2012-01-01）

### 福田花音（fukuda-kanon）

- 研修生加入日：2004-08-10
  - 「ハロプロエッグオーディション2004」の合格者（ハロプロエッグ1期）が発表された日
    - [つんく♂オフィシャルウェブサイトのコメント「『美勇伝』結成にあたって」](https://www.tsunku.net/officialcommentdetail.php?@DB_ID@=22)（2004-08-10）
- アンジュルム加入日：2009-04-04
  - ハロプロエッグの新人公演で、新ユニット（のちのスマイレージ）の結成とメンバーが発表された日
    - [つんく♂のブログ「新ユニット」](https://ameblo.jp/tsunku-blog/entry-10236415393.html)
  - 参考：ユニット名の決定は[つんく♂のブログ「Ｓ/ｍｉｌｅａｇｅ ユニット名 由来・意味について」](https://ameblo.jp/tsunku-blog/entry-10252505908.html)
- グループ卒業日：2015-11-29
  - 卒業公演「アンジュルム ファーストコンサートツアー2015秋『百花繚乱』〜福田花音卒業スペシャル〜」の日（日本武道館）。アンジュルムと同時にH!Pも卒業
    - [卒業公演後の本人の最後のブログ「ありがとう」](https://ameblo.jp/angerme-kanonfukuda/entry-12101128094.html)（2015-11-29）に「わたし、福田花音は 11月29日、無事にアンジュルム及びハロー！プロジェクトを卒業しました。」とある
    - [公式ニュース](https://helloproject.com/news/3903/)（2015-11-27）に、卒業公演が11月29日に日本武道館で行われるとある

### 小川紗季（ogawa-saki）

- 研修生加入日：2004-08-10
  - 「ハロプロエッグオーディション2004」の合格者（ハロプロエッグ1期）が発表された日
    - [つんく♂オフィシャルウェブサイトのコメント「『美勇伝』結成にあたって」](https://www.tsunku.net/officialcommentdetail.php?@DB_ID@=22)（2004-08-10）
- アンジュルム加入日：2009-04-04
  - ハロプロエッグの新人公演で、新ユニット（のちのスマイレージ）の結成とメンバーが発表された日
    - [つんく♂のブログ「新ユニット」](https://ameblo.jp/tsunku-blog/entry-10236415393.html)
  - 参考：ユニット名の決定は[つんく♂のブログ「Ｓ/ｍｉｌｅａｇｅ ユニット名 由来・意味について」](https://ameblo.jp/tsunku-blog/entry-10252505908.html)
- グループ卒業日：2011-08-27
  - シングル「有頂天LOVE」のライブイベントの日（名古屋・東別院ホール）。スマイレージと同時にH!Pも卒業
    - [公式ニュース「スマイレージに関する大事なお知らせ」](https://helloproject.com/news/1260/)（2011-08-24）に「小川紗季は8月27日に名古屋　東別院ホールで行われる『有頂天LOVE』ライブイベントを もって、スマイレージ及び、ハロー！プロジェクトを卒業する事をご報告させて頂きます。」とある
    - [つんく♂のブログ「スマイレージ 小川紗季卒業に関してのコメント」](https://ameblo.jp/tsunku-blog/entry-10995152843.html)（2011-08-24）に「８月２７日付けで小川紗季をスマイレージ及びハロー！プロジェクトより卒業させることになりました。」とある

### 中西香菜（nakanishi-kana）

- アンジュルム加入日：2011-08-14（サブメンバーとして加入）
  - サブメンバーとして加入した日。サブメンバーも在籍とみなすため、正式メンバーへの昇格日は使わない
    - [公式ニュース「スマイレージ 新メンバー決定！」](https://helloproject.com/news/1272/)（2011-08-14）
    - [つんく♂のブログ「スマイレージ新メンバーに関して。」](https://ameblo.jp/tsunku-blog/entry-10985651072.html)（2011-08-14）に「以上の五人がサブメンバーとして合格しました。」とある
  - 参考：2011-10-16に正式メンバーへの昇格が発表された（[公式ニュース「サブメンバーから正メンバーへ！ 正メンバー発表！！」](https://helloproject.com/news/1186/)）
- グループ卒業日：2019-12-10
  - 卒業公演「アンジュルム ライブツアー 2019夏秋『Next Page』〜中西香菜卒業スペシャル〜」の日（豊洲PIT）。アンジュルムと同時にH!Pも卒業
    - [公式ニュース「アンジュルム 中西香菜の卒業に関するお知らせ」](https://helloproject.com/news/11044/)（2019-09-30）に「12月10日のツアー最終公演をもってアンジュルム及びハロー！プロジェクトを卒業することになりました。」とある
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/angerme-amerika/entry-12555778197.html)（2019-12-11）に「ついに12/10卒業ライブ終わってしまいました」とある

### 小数賀芙由香（kosuga-fuyuka）

グループ在籍の後に研修生になったため、H!P加入日はグループ加入日から導出される。

- アンジュルム加入日：2011-08-14（サブメンバーとして加入）
  - サブメンバーとして加入した日。
    - [公式ニュース「スマイレージ 新メンバー決定！」](https://helloproject.com/news/1272/)（2011-08-14）
    - [つんく♂のブログ「スマイレージ新メンバーに関して。」](https://ameblo.jp/tsunku-blog/entry-10985651072.html)（2011-08-14）に「以上の五人がサブメンバーとして合格しました。」とある
  - 参考：正式メンバーには昇格していない（[公式ニュース「サブメンバーから正メンバーへ！ 正メンバー発表！！」](https://helloproject.com/news/1186/)）
- グループ卒業日：2011-09-09
  - [公式ニュース「スマイレージ・サブメンバー 小数賀芙由香に関するお知らせ」](https://helloproject.com/news/1240/)（2011-09-09）に「スマイレージ・サブメンバーとしての活動は一旦白紙に戻し、治療に専念する事になりました」とある
- 研修生加入日：2012-03-31
  - 「ハロプロ研修生 発表会 2012 〜3月の生タマゴShow！〜」（日本橋三井ホール）でハロプロ研修生の新メンバーとして紹介された日
    - [公式ニュース「ハロプロ研修生 発表会 2012 〜3月の生タマゴShow！〜 追加出演者決定！」](https://helloproject.com/news/998/)（2012-03-16）に出演者として名前がある
  - 参考：上記の公式ニュース（2011-09-09）に「ハロプロ エッグ（ハロプロ研修生）として再スタートする予定です」とある
  - 参考：[Wikipedia「ハロプロ研修生」](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AD%E3%83%97%E3%83%AD%E7%A0%94%E4%BF%AE%E7%94%9F)には「2012年2月にハロプロ研修生に加入」とある（出典は『ハロー!チャンネル』vol.9）
- H!P卒業日（明示値）：2014-05-04（暫定）
  - スマイレージ離脱後もハロプロ研修生としてH!Pに在籍したため、グループ在籍からはH!P卒業日を導出できない
  - 「ハロプロ研修生 発表会2014 〜春の公開実力診断テスト〜」で、研修生としての活動を終了したことが発表された日
    - [BARKSの記事](https://barks.jp/news/720286/)（2014-05-04）に「元スマイレージサブメンバーにも選抜された小数賀芙由香が、本人の希望により研修活動を終了したことも、あわせて報告された」とある
    - [Wikipedia「ハロプロ研修生」](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AD%E3%83%97%E3%83%AD%E7%A0%94%E4%BF%AE%E7%94%9F)
  - 要確認：実際の活動終了日と、公式の発表は未確認

### 竹内朱莉（takeuchi-akari）

- 研修生加入日：2008-06-22
  - 「2008 ハロー!プロジェクト新人公演6月 〜赤坂HOP!〜」でハロプロエッグとして紹介された日。譜久村聖と同じ扱いとした
    - [Wikipedia](https://ja.wikipedia.org/wiki/%E7%AB%B9%E5%86%85%E6%9C%B1%E8%8E%89)に「ハロプロエッグに加わったことが発表された」とある
  - 参考：同じWikipediaに「ハロプロエッグにはその約半年前から所属していた」とある
- アンジュルム加入日：2011-08-14（サブメンバーとして加入）
  - サブメンバーとして加入した日。サブメンバーも在籍とみなすため、正式メンバーへの昇格日は使わない
    - [公式ニュース「スマイレージ 新メンバー決定！」](https://helloproject.com/news/1272/)（2011-08-14）
    - [つんく♂のブログ「スマイレージ新メンバーに関して。」](https://ameblo.jp/tsunku-blog/entry-10985651072.html)（2011-08-14）に「以上の五人がサブメンバーとして合格しました。」とある
    - [公式ニュース](https://helloproject.com/news/1268/)（2011-08-17）に「8/14(日)のハロープロジェクトのコンサートで発表があった通り」「竹内朱莉・勝田里奈の2名がサブメンバーとして、スマイレージに加入」とある
  - 参考：2011-10-16に正式メンバーへの昇格が発表された（[公式ニュース「サブメンバーから正メンバーへ！ 正メンバー発表！！」](https://helloproject.com/news/1186/)）
- グループ卒業日：2023-06-21
  - 卒業公演「ANGERME CONCERT 2023 BIG LOVE 竹内朱莉 FINAL LIVE『アンジュルムより愛をこめて』」の日（横浜アリーナ）。アンジュルムと同時にH!Pも卒業
    - [公式ニュース](https://helloproject.com/news/16056/)（2023-06-12）に、この公演が6月21日に横浜アリーナで行われるとある
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/angerme-amerika/entry-12809001394.html)（2023-06-22）に「12年間本当にありがとうございました！！！」とある
  - 参考：卒業の発表は[公式ニュース「アンジュルム 竹内朱莉の卒業に関するお知らせ」](https://helloproject.com/news/15466/)（2022-12-20）。この時点では「2023年に予定されている春ツアーをもって アンジュルム及びハロー！プロジェクトを卒業」で、日付は未定だった

### 勝田里奈（katsuta-rina）

- 研修生加入日：2009-06-07
  - 「2009 ハロー!プロジェクト新人公演6月 〜中野STEP!〜」（中野サンプラザ）でハロプロエッグとして初めてお披露目された日
    - この公演の映像はDVD「2009 ハロー！プロジェクト新人公演6月～中野STEP！～」として発売された（[「2009 ハロー！プロジェクト新人公演9月〜横浜JUMP!〜」のグッズページのスナップショット](https://web.archive.org/web/20090922174755/http://www.helloproject.com/goods/tour/09_hellojump/index.html)）
    - [Wikipedia](https://ja.wikipedia.org/wiki/%E5%8B%9D%E7%94%B0%E9%87%8C%E5%A5%88)に、この日の公演で「ハロプロエッグに加わったことが発表された」とある
- アンジュルム加入日：2011-08-14（サブメンバーとして加入）
  - サブメンバーとして加入した日。サブメンバーも在籍とみなすため、正式メンバーへの昇格日は使わない
    - [公式ニュース「スマイレージ 新メンバー決定！」](https://helloproject.com/news/1272/)（2011-08-14）
    - [つんく♂のブログ「スマイレージ新メンバーに関して。」](https://ameblo.jp/tsunku-blog/entry-10985651072.html)（2011-08-14）に「以上の五人がサブメンバーとして合格しました。」とある
    - [公式ニュース](https://helloproject.com/news/1268/)（2011-08-17）に「8/14(日)のハロープロジェクトのコンサートで発表があった通り」「竹内朱莉・勝田里奈の2名がサブメンバーとして、スマイレージに加入」とある
  - 参考：2011-10-16に正式メンバーへの昇格が発表された（[公式ニュース「サブメンバーから正メンバーへ！ 正メンバー発表！！」](https://helloproject.com/news/1186/)）
- グループ卒業日：2019-09-25
  - 卒業公演「アンジュルム ライブツアー 2019秋『Next Page』〜勝田里奈卒業スペシャル〜」の日（パシフィコ横浜 国立大ホール）。アンジュルムと同時にH!Pも卒業
    - [公式ニュース「アンジュルム 勝田里奈の卒業に関するお知らせ」](https://helloproject.com/news/10596/)（2019-06-26）に「今年の9月25日 パシフィコ横浜でのコンサートをもって、 アンジュルム及びハロー！プロジェクトを卒業することになりました。」とある
    - [卒業公演後の本人の最後のブログ](https://ameblo.jp/angerme-amerika/entry-12529871644.html)（2019-09-26）に「昨日、9/25をもちましてアンジュルム及びハロー！プロジェクトを卒業しました。」とある

### 田村芽実（tamura-meimi）

- アンジュルム加入日：2011-08-14（サブメンバーとして加入）
  - サブメンバーとして加入した日。サブメンバーも在籍とみなすため、正式メンバーへの昇格日は使わない
    - [公式ニュース「スマイレージ 新メンバー決定！」](https://helloproject.com/news/1272/)（2011-08-14）
    - [つんく♂のブログ「スマイレージ新メンバーに関して。」](https://ameblo.jp/tsunku-blog/entry-10985651072.html)（2011-08-14）に「以上の五人がサブメンバーとして合格しました。」とある
  - 参考：2011-10-16に正式メンバーへの昇格が発表された（[公式ニュース「サブメンバーから正メンバーへ！ 正メンバー発表！！」](https://helloproject.com/news/1186/)）
- グループ卒業日：2016-05-30
  - 卒業公演「アンジュルム コンサートツアー2016春『九位一体』〜田村芽実卒業スペシャル〜」の日（日本武道館）。アンジュルムと同時にH!Pも卒業
    - [Wikipedia](https://ja.wikipedia.org/wiki/%E7%94%B0%E6%9D%91%E8%8A%BD%E5%AE%9F)に「2016年5月30日、日本武道館で行われた（中略）をもって、アンジュルムおよびハロー!プロジェクトを卒業」とある
    - [卒業公演後の本人の最後のブログ「愛をありがとう。田村芽実ですっ。」](https://ameblo.jp/angerme-amerika/entry-12165778188.html)（2016-05-31未明）に「今日のステージは、本当に楽しかった。」とある
  - 参考：卒業の発表は[公式ニュース「アンジュルム 田村芽実に関するお知らせ」](https://helloproject.com/news/4010/)（2015-12-20）。この時点では「2016年の春にアンジュルム、およびハロー！プロジェクトを卒業致します。」で、日付は未定だった

### 室田瑞希（murota-mizuki）

- 研修生加入：2012-03-01（[公式ニュースのスナップショット](https://web.archive.org/web/20150429155310/http://www.helloproject.com/news/2076/)）
- グループ加入：2014-10-04（[公式ニュースのスナップショット](https://web.archive.org/web/20150429155310/http://www.helloproject.com/news/2076/)）
- グループ卒業：2020-03-22（[本人のブログ](https://ameblo.jp/angerme-ss-shin/entry-12584111667.html)）

### 相川茉穂（aikawa-maho）

- 研修生加入：2014-04-01（[公式ニュースのスナップショット](https://web.archive.org/web/20150429155310/http://www.helloproject.com/news/2076/)）
- グループ加入：2014-10-04（[公式ニュースのスナップショット](https://web.archive.org/web/20150429155310/http://www.helloproject.com/news/2076/)）
- グループ卒業：2017-12-31（[公式ニュース](https://helloproject.com/news/7975/)）

### 佐々木莉佳子（sasaki-rikako）

- 研修生加入：2013-03-01（[公式ニュースのスナップショット](https://web.archive.org/web/20150429155310/http://www.helloproject.com/news/2076/)）
- グループ加入：2014-10-04（[公式ニュースのスナップショット](https://web.archive.org/web/20150429155310/http://www.helloproject.com/news/2076/)）
- グループ卒業：2024-06-19（[本人のブログ](https://ameblo.jp/angerme-ss-shin/entry-12857038048.html)）

### 上國料萌衣（kamikokuryo-moe）

- グループ加入：2015-11-11（[公式プロフィールのスナップショット](https://web.archive.org/web/20250609164338/https://helloproject.com/angerme/profile/moe_kamikokuryo/)）
- グループ卒業：2025-06-18（[本人のブログ](https://ameblo.jp/angerme-ss-shin/entry-12911413924.html)）

### 笠原桃奈（kasahara-momona）

- 研修生加入：2015-04-01（[公式プロフィールのスナップショット](https://web.archive.org/web/20160616181747/http://www.helloproject.com/helloprokenshusei/profile/momona_kasahara/)）
- グループ加入：2016-07-16（[公式ニュース](https://helloproject.com/news/5378/)）
- グループ卒業：2021-11-15（[本人のブログ](https://ameblo.jp/angerme-ss-shin/entry-12710448729.html)）

### 川村文乃（kawamura-ayano）

- 研修生加入：2016-08-17（[公式ニュース](https://helloproject.com/news/5550/)）
- グループ加入：2017-06-26（[公式ニュース](https://helloproject.com/news/7272/)）
- グループ卒業：2024-11-28（[本人のブログ](https://ameblo.jp/angerme-ss-shin/entry-12876682772.html)）

### 船木結（funaki-musubu）

- 研修生加入：2013-09-22（[Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AD%E3%83%97%E3%83%AD%E7%A0%94%E4%BF%AE%E7%94%9F)）
- グループ加入：2017-06-26（[公式ニュース](https://helloproject.com/news/7272/)）
- グループ卒業：2020-12-09（[本人のブログ](https://ameblo.jp/angerme-ss-shin/entry-12643091309.html)）

### 太田遥香（oota-haruka）

- 研修生加入：2016-07-30（[本人のブログ](https://ameblo.jp/angerme-new/entry-12499458821.html)、[公式ニュース](https://helloproject.com/news/5383/)）
- グループ加入：2018-11-23（[公式ニュース](https://helloproject.com/news/9581/)）
- グループ卒業：2020-10-13（[公式ニュース](https://helloproject.com/news/12467/)）
- H!P卒業：2022-03-31（[事務所のお知らせのスナップショット](https://web.archive.org/web/20220406120522/https://www.up-front-promotion.co.jp/information/detail/14333)）
- 要確認：メンバーIDは公式プロフィールのURL（haruka_oota）に倣ったが、公式の英字表記は確認できていない

### 伊勢鈴蘭（ise-layla）

- グループ加入：2018-11-23（[公式プロフィール](https://helloproject.com/angerme/layla_ise/)）

### 橋迫鈴（hashisako-rin）

- 研修生加入：2016-08-17（[公式ニュース](https://helloproject.com/news/5550/)）
- グループ加入：2019-07-03（[公式プロフィール](https://helloproject.com/angerme/rin_hashisako/)）
- 要確認：研修生加入日は新メンバーとして発表された日としたが、アンジュルム加入時の公式ニュースには2016年9月から所属とある

### 川名凜（kawana-rin）

- グループ加入：2020-11-02（[公式プロフィール](https://helloproject.com/angerme/rin_kawana/)）

### 為永幸音（tamenaga-shion）

- 研修生加入：2017-12-10（[公式ニュース](https://helloproject.com/news/7928/)）
- グループ加入：2020-11-02（[公式プロフィール](https://helloproject.com/angerme/shion_tamenaga/)）

### 松本わかな（matsumoto-wakana）

- グループ加入：2020-11-02（[公式プロフィール](https://helloproject.com/angerme/wakana_matsumoto/)）

### 平山遊季（hirayama-yuki）

- 研修生加入：2019-08-02（[公式ニュース](https://helloproject.com/news/10744/)）
- グループ加入：2021-12-30（[公式プロフィール](https://helloproject.com/angerme/yuki_hirayama/)）

### 下井谷幸穂（shimoitani-yukiho）

- 研修生加入：2022-08-09（[公式ニュース](https://helloproject.com/news/14926/)）
- グループ加入：2023-05-23（[公式プロフィール](https://helloproject.com/angerme/yukiho_shimoitani/)）

### 後藤花（goto-hana）

- 研修生加入：2022-02-15（[公式ニュース](https://helloproject.com/news/14168/)）
- グループ加入：2023-05-23（[公式プロフィール](https://helloproject.com/angerme/hana_goto/)）

### 長野桃羽（nagano-momoha）

- 研修生加入：2025-02-05（[Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AD%E3%83%97%E3%83%AD%E7%A0%94%E4%BF%AE%E7%94%9F)）
- グループ加入：2025-08-16（[公式プロフィール](https://helloproject.com/angerme/momoha_nagano/)）
- 要確認：研修生加入日は、同期の鈴木もあに合わせて動画で発表された日としたが、公式ニュースは2025-02-06付け

### 吉田光里（yoshida-hikari）

- 研修生加入：2024-02-07（[公式ニュース](https://helloproject.com/news/16974/)）
- グループ加入：2026-12-02（[公式プロフィール](https://helloproject.com/angerme/hikari_yoshida/)）

### 坂本葵花（sakamoto-aoi）

- 研修生加入：2025-02-05（[Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AD%E3%83%97%E3%83%AD%E7%A0%94%E4%BF%AE%E7%94%9F)）
- グループ加入：2026-12-02（[公式プロフィール](https://helloproject.com/angerme/aoi_sakamoto/)）
- 要確認：研修生加入日は、同期の鈴木もあに合わせて動画で発表された日としたが、公式ニュースは2025-02-06付け

## Juice=Juice

結成メンバーのグループ加入日は、在籍当時の公式プロフィールで「Juice=Juice結成日」とされている2013-02-25とした。
ただし、新ユニットの結成が発表された2013-02-03を結成日とする扱いもある。

- 2013-02-03：6人による新ユニットの結成が発表された日
  - [公式ニュース「ハロプロ研修生内、新ユニット結成のお知らせ。」](https://helloproject.com/news/523/)に「ひとまず結成し、適正を再確認し、追加増員、もしくは減員含め、良き時点でユニット名含め、正式メンバーとして発表していきたいと思っています。」とある
  - [植村あかりのブログ](https://ameblo.jp/juicejuice-official/entry-12787541041.html)（2023-02-03）に「今日で結成10周年」とある。同日に「Juice=Juice FCイベント2023 ～Miracle×Juice×Box×結成Party！～」が開催された
- 2013-02-25：グループ名「Juice=Juice」が発表された日
  - [つんく♂のブログ「ハロプロ研修生新ユニットに関して」](https://ameblo.jp/tsunku-blog/entry-11478354838.html)（2013-02-25）
  - [公式ニュース「ハロプロ研修生内新ユニット、グループ名決定＆初披露！！」](https://helloproject.com/news/492/)（2013-02-26）
  - [植村あかりの公式プロフィールのスナップショット](https://web.archive.org/web/20240603123505/http://www.helloproject.com/juicejuice/profile/akari_uemura/)に「2013年2月25日 (Juice=Juice結成日)」とある
  - [植村あかりの卒業公演後のブログ](https://ameblo.jp/juicejuice-official/entry-12857175370.html)に「Juice=Juice在籍期間11年と111日」とある

### 宮崎由加（miyazaki-yuka）

- グループ加入：2013-02-25（[公式プロフィールのスナップショット](https://web.archive.org/web/20190617231503/http://www.helloproject.com/juicejuice/profile/yuka_miyazaki/)）
- グループ卒業：2019-06-17（[本人のブログ](https://ameblo.jp/juicejuice-official/entry-12482672018.html)）

### 金澤朋子（kanazawa-tomoko）

- 研修生加入：2012-11-01（[本人のブログ](https://ameblo.jp/juicejuice-official/entry-12707563890.html)）
- グループ加入：2013-02-25（[公式プロフィールのスナップショット](https://web.archive.org/web/20200514143043/http://www.helloproject.com/juicejuice/profile/tomoko_kanazawa/)）
- グループ卒業：2021-11-24（[本人のブログ](https://ameblo.jp/juicejuice-official/entry-12712110099.html)）
- 要確認：メンバーIDは公式プロフィールのURL（tomoko_kanazawa）に倣ったが、公式の英字表記は確認できていない

### 高木紗友希（takagi-sayuki）

- 研修生加入：2009-11-23（[Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AD%E3%83%97%E3%83%AD%E7%A0%94%E4%BF%AE%E7%94%9F)）
- グループ加入：2013-02-25（[公式プロフィールのスナップショット](https://web.archive.org/web/20200514141425/http://www.helloproject.com/juicejuice/profile/sayuki_takagi/)）
- グループ卒業：2021-02-12（[公式ニュース](https://helloproject.com/news/12828/)）
- 要確認：メンバーIDは公式プロフィールのURL（sayuki_takagi）に倣ったが、公式の英字表記は確認できていない

### 大塚愛菜（otsuka-aina）

- 研修生加入：2011-07-12（[公式ファンクラブのグッズ情報のスナップショット](https://web.archive.org/web/20111006132407/https://www.up-fc.jp/helloproject/news_Info.php?id=2472)）
- グループ加入：2013-02-25（[つんく♂のブログ](https://ameblo.jp/tsunku-blog/entry-11478354838.html)）
- グループ卒業：2013-07-05（[公式ニュース](https://helloproject.com/news/321/)）
- 要確認：研修生加入日は、FCイベントで新人3人の生写真の販売が始まった最初の日（大塚の分は2011-07-13から）にそろえたもので、メンバーIDも公式の英字表記を確認できていない

### 宮本佳林（miyamoto-karin）

- 研修生加入：2008-11-24（[Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AD%E3%83%97%E3%83%AD%E7%A0%94%E4%BF%AE%E7%94%9F)）
- グループ加入：2013-02-25（[公式プロフィールのスナップショット](https://web.archive.org/web/20200513065415/http://www.helloproject.com/juicejuice/profile/karin_miyamoto/)）
- グループ卒業：2020-12-10（[本人のブログ](https://ameblo.jp/juicejuice-official/entry-12643234322.html)）
- 要確認：研修生加入日は新人公演で加入が発表された日としたが、本人のブログには2008年6月頃からレッスンに参加していたとある

### 植村あかり（uemura-akari）

- 研修生加入：2012-03-31（[公式ニュース](https://helloproject.com/news/998/)）
- グループ加入：2013-02-25（[公式プロフィールのスナップショット](https://web.archive.org/web/20240603123505/http://www.helloproject.com/juicejuice/profile/akari_uemura/)）
- グループ卒業：2024-06-14（[本人のブログ](https://ameblo.jp/juicejuice-official/entry-12857175370.html)）

### 段原瑠々（dambara-ruru）

- 研修生加入：2013-09-22（[Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AD%E3%83%97%E3%83%AD%E7%A0%94%E4%BF%AE%E7%94%9F)）
- グループ加入：2017-06-26（[公式プロフィール](https://helloproject.com/juicejuice/ruru_dambara/)）

### 梁川奈々美（yanagawa-nanami）

- 研修生加入：2015-04-01（[公式プロフィールのスナップショット](https://web.archive.org/web/20150706224524/http://helloproject.com/helloprokenshusei/profile/nanami_yanagawa/)）
- グループ加入：2017-06-26（[公式ニュース](https://helloproject.com/news/7272/)）
- グループ卒業：2019-03-11（[本人のブログ](https://ameblo.jp/juicejuice-official/entry-12446061243.html)）
- 要確認：メンバーIDは公式プロフィールのURL（nanami_yanagawa）に倣ったが、公式の英字表記は確認できていない

### 稲場愛香（inaba-manaka）

- 研修生加入：2013-05-05（[本人のブログ](https://ameblo.jp/juicejuice-official/entry-12741170762.html)）
- グループ加入：2018-06-13（[公式ニュース](https://helloproject.com/news/8726/)）
- グループ卒業：2022-05-30（[本人のブログ](https://ameblo.jp/juicejuice-official/entry-12745635756.html)）

### 工藤由愛（kudo-yume）

- 研修生加入：2016-07-30（[本人のブログ](https://ameblo.jp/juicejuice-official/entry-12499525290.html)、[公式ニュース](https://helloproject.com/news/5383/)）
- グループ加入：2019-06-14（[公式プロフィール](https://helloproject.com/juicejuice/yume_kudou/)）

### 松永里愛（matsunaga-riai）

- 研修生加入：2017-03-06（[公式ニュース](https://helloproject.com/news/6548/)）
- グループ加入：2019-06-14（[公式プロフィール](https://helloproject.com/juicejuice/riai_matsunaga/)）

### 井上玲音（inoue-rei）

- 研修生加入：2014-11-29（[Wikipedia](https://ja.wikipedia.org/wiki/%E4%BA%95%E4%B8%8A%E7%8E%B2%E9%9F%B3)）
- グループ加入：2020-04-01（[公式プロフィール](https://helloproject.com/juicejuice/rei_inoue/)）
- 要確認：研修生加入日は発表会で新メンバーとして紹介された日としたが、一次情報では確認できていない

### 有澤一華（arisawa-ichika）

- 研修生加入：2020-11-04（[公式ニュース](https://helloproject.com/news/12526/)）
- グループ加入：2021-07-07（[公式プロフィール](https://helloproject.com/juicejuice/ichika_arisawa/)）

### 入江里咲（irie-risa）

- グループ加入：2021-07-07（[公式プロフィール](https://helloproject.com/juicejuice/risa_irie/)）

### 江端妃咲（ebata-kisaki）

- 研修生加入：2019-08-02（[公式ニュース](https://helloproject.com/news/10744/)）
- グループ加入：2021-07-07（[公式プロフィール](https://helloproject.com/juicejuice/kisaki_ebata/)）

### 石山咲良（ishiyama-sakura）

- 研修生加入：2020-11-04（[公式ニュース](https://helloproject.com/news/12526/)）
- グループ加入：2022-06-29（[公式プロフィール](https://helloproject.com/juicejuice/sakura_ishiyama/)）

### 遠藤彩加里（endo-akari）

- グループ加入：2022-06-29（[公式プロフィール](https://helloproject.com/juicejuice/akari_endo/)）

### 川嶋美楓（kawashima-mifu）

- 研修生加入：2021-08-24（[公式ニュース](https://helloproject.com/news/13490/)）
- グループ加入：2023-05-23（[公式プロフィール](https://helloproject.com/juicejuice/mifu_kawashima/)）

### 林仁愛（hayashi-niina）

- 研修生加入：2023-03-28（[公式ニュース](https://helloproject.com/news/15790/)）
- グループ加入：2025-06-23（[公式プロフィール](https://helloproject.com/juicejuice/niina_hayashi/)）

## つばきファクトリー

### 小片リサ（ogata-risa）

- 研修生加入：2014-11-29（[Wikipedia](https://ja.wikipedia.org/wiki/%E5%B0%8F%E7%89%87%E3%83%AA%E3%82%B5)）
- グループ加入：2015-04-29（[谷本安美のブログ](https://ameblo.jp/tsubaki-factory/entry-12898549216.html)）
- グループ卒業：2020-12-28（[公式ニュース](https://helloproject.com/news/12711/)）
- 要確認：研修生加入日は発表会で新メンバーとして紹介された日としたが、公式プロフィールのスナップショットには2014年11月とだけある

### 山岸理子（yamagishi-riko）

- 研修生加入：2012-06-17（[本人のブログ](https://ameblo.jp/tsubaki-factory/entry-12748799827.html)）
- グループ加入：2015-04-29（[谷本安美のブログ](https://ameblo.jp/tsubaki-factory/entry-12898549216.html)）
- グループ卒業：2023-11-06（[本人のブログ](https://ameblo.jp/tsubaki-factory/entry-12827728588.html)）

### 新沼希空（niinuma-kisora）

- 研修生加入：2013-09-22（[本人のブログ](https://ameblo.jp/tsubaki-factory/entry-12528591550.html)）
- グループ加入：2015-04-29（[谷本安美のブログ](https://ameblo.jp/tsubaki-factory/entry-12898549216.html)）
- グループ卒業：2024-06-10（[本人のブログ](https://ameblo.jp/tsubaki-factory/entry-12855654276.html)）

### 谷本安美（tanimoto-ami）

- 研修生加入：2014-11-29（[Wikipedia](https://ja.wikipedia.org/wiki/%E8%B0%B7%E6%9C%AC%E5%AE%89%E7%BE%8E)）
- グループ加入：2015-04-29（[本人のブログ](https://ameblo.jp/tsubaki-factory/entry-12898549216.html)）
- 要確認：研修生加入日は発表会で新メンバーとして紹介された日としたが、公式プロフィールのスナップショットには2014年11月とだけある

### 岸本ゆめの（kishimoto-yumeno）

- 研修生加入：2012-11-01（[金澤朋子のブログ](https://ameblo.jp/juicejuice-official/entry-12707563890.html)）
- グループ加入：2015-04-29（[谷本安美のブログ](https://ameblo.jp/tsubaki-factory/entry-12898549216.html)）
- グループ卒業：2023-11-06（[本人のブログ](https://ameblo.jp/tsubaki-factory/entry-12827643827.html)）
- 要確認：研修生加入日は、同期の金澤朋子のブログに合わせた

### 浅倉樹々（asakura-kiki）

- 研修生加入：2014-10-25（[本人のブログ](https://ameblo.jp/tsubaki-factory/entry-12706067483.html)）
- グループ加入：2015-04-29（[谷本安美のブログ](https://ameblo.jp/tsubaki-factory/entry-12898549216.html)）
- グループ卒業：2023-04-02（[本人のブログ](https://ameblo.jp/tsubaki-factory/entry-12796698618.html)）

### 小野瑞歩（ono-mizuho）

- 研修生加入：2015-04-01（[公式プロフィールのスナップショット](https://web.archive.org/web/20150707005739/http://helloproject.com/helloprokenshusei/profile/mizuho_ono/)）
- グループ加入：2016-08-13（[公式プロフィール](https://helloproject.com/tsubakifactory/mizuho_ono/)）

### 小野田紗栞（onoda-saori）

- 研修生加入：2014-10-25（[本人のブログ](https://ameblo.jp/tsubaki-factory/entry-12706077943.html)）
- グループ加入：2016-08-13（[公式プロフィール](https://helloproject.com/tsubakifactory/saori_onoda/)）

### 秋山眞緒（akiyama-mao）

- 研修生加入：2015-04-01（[公式プロフィールのスナップショット](https://web.archive.org/web/20150707002529/http://helloproject.com/helloprokenshusei/profile/mao_akiyama/)）
- グループ加入：2016-08-13（[公式プロフィールのスナップショット](https://web.archive.org/web/20240609222313/http://www.helloproject.com/tsubakifactory/profile/mao_akiyama/)）
- グループ卒業：2026-10-26（[本人のブログ](https://ameblo.jp/tsubaki-factory/entry-12982725566.html)）

### 河西結心（kasai-yuumi）

- グループ加入：2021-07-07（[公式プロフィール](https://helloproject.com/tsubakifactory/yuumi_kasai/)）

### 八木栞（yagi-shiori）

- グループ加入：2021-07-07（[公式プロフィールのスナップショット](https://web.archive.org/web/20240302175900/http://www.helloproject.com/tsubakifactory/profile/shiori_yagi/)）
- グループ卒業：2025-04-30（[本人のブログ](https://ameblo.jp/tsubaki-factory/entry-12899119350.html)）

### 福田真琳（fukuda-marine）

- グループ加入：2021-07-07（[公式プロフィール](https://helloproject.com/tsubakifactory/marine_fukuda/)）

### 豫風瑠乃（yofu-runo）

- 研修生加入：2019-08-02（[公式ニュース](https://helloproject.com/news/10744/)）
- グループ加入：2021-07-07（[公式プロフィール](https://helloproject.com/tsubakifactory/runo_yofu/)）

### 石井泉羽（ishii-mihane）

- グループ加入：2024-02-07（[公式プロフィール](https://helloproject.com/tsubakifactory/mihane_ishii/)）

### 村田結生（murata-yuu）

- グループ加入：2024-02-07（[公式プロフィール](https://helloproject.com/tsubakifactory/yuu_murata/)）

### 土居楓奏（doi-fuka）

- グループ加入：2024-02-07（[公式プロフィール](https://helloproject.com/tsubakifactory/fuka_doi/)）

### 西村乙輝（nishimura-itsuki）

- 研修生加入：2024-02-07（[公式ニュース](https://helloproject.com/news/16974/)）
- グループ加入：2025-08-16（[公式プロフィール](https://helloproject.com/tsubakifactory/itsuki_nishimura/)）

## BEYOOOOONDS

結成メンバーのグループ加入日は、BEYOOOOONDSの結成が発表され、結成記念日とされている2018-10-19とした。
公式プロフィールのハロー！プロジェクト加入日は、一岡・高瀬・清野が2017-05-05（デビュー発表日）、ほかの6人が2018-06-09（グループ加入日）で、いずれもBEYOOOOONDSの結成より前の日になっている。

- 2018-10-19：BEYOOOOONDSの結成とグループ名が発表された日
  - [公式ニュース「新グループ、グループ名決定のお知らせ」](https://helloproject.com/news/9386/)
  - [前田こころのブログ](https://ameblo.jp/beyooooonds-rfro/entry-12704905138.html)（2021-10-19）に「本日、10月19日で」「結成3周年を迎えました」とある

### 一岡伶奈（ichioka-reina）

- 研修生加入：2012-11-01（[金澤朋子のブログ](https://ameblo.jp/juicejuice-official/entry-12707563890.html)）
- グループ加入：2018-10-19（[公式ニュース](https://helloproject.com/news/9386/)）
- グループ卒業：2024-03-01（[公式ニュース](https://helloproject.com/news/17058/)）
- 要確認：研修生加入日は同期の金澤朋子のブログに合わせたが、公式プロフィールのスナップショットには2012年12月とあり、メンバーIDも公式の英字表記を確認できていない

### 高瀬くるみ（takase-kurumi）

- 研修生加入：2015-03-08（[本人のツアー日記のスナップショット](https://web.archive.org/web/20150309071806/http://www.up-fc.jp/helloproject/member/egg/blog_tamago/?cat=47&m=20150308)）
- グループ加入：2018-10-19（[公式ニュース](https://helloproject.com/news/9386/)）
- グループ卒業：2026-06-16（[本人のブログ](https://ameblo.jp/beyooooonds-rfro/entry-12969985214.html)）

### 島倉りか（shimakura-rika）

- 研修生加入：2017-03-06（[公式ニュース](https://helloproject.com/news/6548/)）
- グループ加入：2018-10-19（[公式ニュース](https://helloproject.com/news/9386/)）
- グループ卒業：2025-06-09（[本人のブログ](https://ameblo.jp/beyooooonds-chicatetsu/entry-12909683686.html)）
- 要確認：メンバーIDは公式プロフィールのURL（rika_shimakura）に倣ったが、公式の英字表記は確認できていない

### 前田こころ（maeda-kokoro）

- 研修生加入：2015-04-01（[公式プロフィールのスナップショット](https://web.archive.org/web/20170707175505/http://www.helloproject.com/helloprokenshusei/profile/kokoro_maeda)）
- グループ加入：2018-10-19（[公式ニュース](https://helloproject.com/news/9386/)）

### 山﨑夢羽（yamazaki-yuhane）

- 研修生加入：2016-08-17（[公式ニュース](https://helloproject.com/news/5550/)）
- グループ加入：2018-10-19（[公式ニュース](https://helloproject.com/news/9386/)）
- グループ卒業：2024-06-27（[本人のブログ](https://ameblo.jp/beyooooonds-rfro/entry-12857910945.html)）
- 要確認：メンバーIDは公式プロフィールのURL（yuhane_yamazaki）に倣ったが、公式の英字表記は確認できていない

### 西田汐里（nishida-shiori）

- 研修生加入：2016-08-17（[公式ニュース](https://helloproject.com/news/5550/)）
- グループ加入：2018-10-19（[公式ニュース](https://helloproject.com/news/9386/)）

### 江口紗耶（eguchi-saya）

- 研修生加入：2017-03-06（[公式ニュース](https://helloproject.com/news/6548/)）
- グループ加入：2018-10-19（[公式ニュース](https://helloproject.com/news/9386/)）

### 岡村美波（okamura-minami）

- 研修生加入：2017-03-06（[公式ニュース](https://helloproject.com/news/6548/)）
- グループ加入：2018-10-19（[公式ニュース](https://helloproject.com/news/9386/)）

### 清野桃々姫（kiyono-momohime）

- 研修生加入：2016-01-15（[公式ニュース](https://helloproject.com/news/4162/)）
- グループ加入：2018-10-19（[公式ニュース](https://helloproject.com/news/9386/)）

### 平井美葉（hirai-miyo）

- グループ加入：2018-12-03（[公式プロフィール](https://helloproject.com/beyooooonds/miyo_hirai/)）

### 小林萌花（kobayashi-honoka）

- グループ加入：2018-12-03（[公式プロフィール](https://helloproject.com/beyooooonds/honoka_kobayashi/)）

### 里吉うたの（satoyoshi-utano）

- グループ加入：2018-12-03（[公式プロフィール](https://helloproject.com/beyooooonds/utano_satoyoshi/)）

### 小島はな（kojima-hana）

- グループ加入：2026-06-16（[公式プロフィール](https://helloproject.com/beyooooonds/hana_kojima/)）

### 大坪茉乃（otsubo-mano）

- 研修生加入：2024-02-07（[公式ニュース](https://helloproject.com/news/16974/)）
- グループ加入：2026-06-16（[公式プロフィール](https://helloproject.com/beyooooonds/mano_otsubo/)）

### 杉山結菜（sugiyama-yuna）

- グループ加入：2026-06-16（[公式プロフィール](https://helloproject.com/beyooooonds/yuna_sugiyama/)）

## OCHA NORMA

グループ加入日は全員、OCHA NORMAの結成日の2021-12-12とした。

### 斉藤円香（saito-madoka）

- 研修生加入：2018-11-01（[公式ニュース](https://helloproject.com/news/9463/)）
- グループ加入：2021-12-12（[中山夏月姫のブログ](https://ameblo.jp/ocha-norma/entry-12832312528.html)）

### 広本瑠璃（hiromoto-ruli）

- 研修生加入：2019-08-02（[公式ニュース](https://helloproject.com/news/10744/)）
- グループ加入：2021-12-12（[中山夏月姫のブログ](https://ameblo.jp/ocha-norma/entry-12832312528.html)）

### 石栗奏美（ishiguri-kanami）

- 研修生加入：2016-07-30（[本人のブログ](https://ameblo.jp/ocha-norma/entry-12756141129.html)、[公式ニュース](https://helloproject.com/news/5383/)）
- グループ加入：2021-12-12（[中山夏月姫のブログ](https://ameblo.jp/ocha-norma/entry-12832312528.html)）
- グループ卒業：2025-03-21（[公式ニュース](https://helloproject.com/news/18643/)）
- 要確認：メンバーIDは公式プロフィールのURL（kanami_ishiguri）に倣ったが、公式の英字表記は確認できていない

### 米村姫良々（yonemura-kirara）

- 研修生加入：2016-01-15（[公式ニュース](https://helloproject.com/news/4162/)）
- グループ加入：2021-12-12（[中山夏月姫のブログ](https://ameblo.jp/ocha-norma/entry-12832312528.html)）

### 窪田七海（kubota-nanami）

- 研修生加入：2017-12-10（[公式ニュース](https://helloproject.com/news/7928/)）
- グループ加入：2021-12-12（[中山夏月姫のブログ](https://ameblo.jp/ocha-norma/entry-12832312528.html)）

### 田代すみれ（tashiro-sumire）

- グループ加入：2021-12-12（[中山夏月姫のブログ](https://ameblo.jp/ocha-norma/entry-12832312528.html)）
- グループ卒業：2025-03-11（[公式ニュース](https://helloproject.com/news/18596/)）
- 要確認：メンバーIDは公式プロフィールのURL（sumire_tashiro）に倣ったが、公式の英字表記は確認できていない

### 中山夏月姫（nakayama-natsume）

- 研修生加入：2017-03-06（[公式ニュース](https://helloproject.com/news/6548/)）
- グループ加入：2021-12-12（[本人のブログ](https://ameblo.jp/ocha-norma/entry-12832312528.html)）

### 西﨑美空（nishizaki-miku）

- 研修生加入：2019-08-02（[公式ニュース](https://helloproject.com/news/10744/)）
- グループ加入：2021-12-12（[中山夏月姫のブログ](https://ameblo.jp/ocha-norma/entry-12832312528.html)）

### 北原もも（kitahara-momo）

- 研修生加入：2019-08-02（[公式ニュース](https://helloproject.com/news/10744/)）
- グループ加入：2021-12-12（[中山夏月姫のブログ](https://ameblo.jp/ocha-norma/entry-12832312528.html)）

### 筒井澪心（tsutsui-roko）

- グループ加入：2021-12-12（[中山夏月姫のブログ](https://ameblo.jp/ocha-norma/entry-12832312528.html)）

## ロージークロニクル

グループ加入日は全員2024-06-16とした。公式プロフィールでは全員の「ハロー！プロジェクト加入」が「2024年6月16日 (ロージークロニクル結成日)」となっている。
「Hello! Project 研修生発表会 2024 6月『リリー』」（Zepp DiverCity）で、グループ名と島川波菜・相馬優芽の加入が発表された日。

- 参考：[Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%AD%E3%83%BC%E3%82%B8%E3%83%BC%E3%82%AF%E3%83%AD%E3%83%8B%E3%82%AF%E3%83%AB)に「この日をグループ結成日、メンバー全員のハロー!プロジェクト加入日としている」とある
- 参考：島川波菜・相馬優芽を除く7人は、[2023-05-23の公式ニュース](https://helloproject.com/news/15959/)で、ハロプロ研修生ユニット'23として2024年に新グループでデビューすることが発表されていた。ハロプロ研修生ユニットは研修生として扱うため、この日はグループ加入日としない
- 要確認：松原ユリヤ以外の研修生加入日は、[Wikipedia「ハロプロ研修生」](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AD%E3%83%97%E3%83%AD%E7%A0%94%E4%BF%AE%E7%94%9F)と、その出典の公式ニュースによる発表日とした。公式発表の加入日や、本人のブログでの加入記念日は未確認

### 橋田歩果（hashida-honoka）

- 研修生加入日：2019-08-02
  - [研修生加入の発表](https://helloproject.com/news/10744/)
  - [Wikipedia](https://ja.wikipedia.org/wiki/%E6%A9%8B%E7%94%B0%E6%AD%A9%E6%9E%9C)
- ロージークロニクル加入日：2024-06-16
  - [公式プロフィール](https://helloproject.com/rosychronicle/honoka_hashida/)のハロー！プロジェクト加入日（ロージークロニクル結成日）

### 吉田姫杷（yoshida-hinoha）

- 研修生加入日：2021-08-24
  - [研修生加入の発表](https://helloproject.com/news/13490/)
- ロージークロニクル加入日：2024-06-16
  - [公式プロフィール](https://helloproject.com/rosychronicle/hinoha_yoshida/)のハロー！プロジェクト加入日（ロージークロニクル結成日）
- 参考：[2023-05-23の公式ニュース](https://helloproject.com/news/15959/)で、ハロプロ研修生ユニット'23への加入が発表された

### 小野田華凜（onoda-karin）

- 研修生加入日：2018-11-01
  - [研修生加入の発表](https://helloproject.com/news/9463/)
- ロージークロニクル加入日：2024-06-16
  - [公式プロフィール](https://helloproject.com/rosychronicle/karin_onoda/)のハロー！プロジェクト加入日（ロージークロニクル結成日）

### 村越彩菜（murakoshi-ayana）

- 研修生加入日：2019-08-02
  - [研修生加入の発表](https://helloproject.com/news/10744/)
- ロージークロニクル加入日：2024-06-16
  - [公式プロフィール](https://helloproject.com/rosychronicle/ayana_murakoshi/)のハロー！プロジェクト加入日（ロージークロニクル結成日）

### 植村葉純（uemura-hasumi）

- 研修生加入日：2019-08-02
  - [研修生加入の発表](https://helloproject.com/news/10744/)
- ロージークロニクル加入日：2024-06-16
  - [公式プロフィール](https://helloproject.com/rosychronicle/hasumi_uemura/)のハロー！プロジェクト加入日（ロージークロニクル結成日）

### 松原ユリヤ（matsubara-yulia）

- 研修生加入日：2017-12-10
  - 「Hello! Project 研修生発表会 2017 12月 〜Conti→New!〜」東京公演（Zepp Tokyo）で、同期の7人がお披露目された日
    - [本人のブログ「加入して7周年！！」（2024-12-10）](https://ameblo.jp/rosychronicle/entry-12878098421.html)に「今日12月10日でハロプロ研修生に加入して、7周年を迎えました」「2017年12月10日のハロプロ研修生発表会の東京公演、同期７人一緒にZepp Tokyoのステージに上がりました」とある
    - [研修生加入の公式ニュース](https://helloproject.com/news/7928/)（2017-12-11）に、新メンバー7人が12/10の東京公演に出演したとある
- ロージークロニクル加入日：2024-06-16
  - [公式プロフィール](https://helloproject.com/rosychronicle/yulia_matsubara/)のハロー！プロジェクト加入日（ロージークロニクル結成日）

### 島川波菜（shimakawa-hana）

- 研修生加入日：2024-02-07
  - [研修生加入の発表](https://helloproject.com/news/16974/)
- ロージークロニクル加入日：2024-06-16
  - [公式プロフィール](https://helloproject.com/rosychronicle/hana_shimakawa/)のハロー！プロジェクト加入日（ロージークロニクル結成日）

### 上村麗菜（kamimura-rena）

- 研修生加入日：2022-08-09
  - [研修生加入の発表](https://helloproject.com/news/14926/)
- ロージークロニクル加入日：2024-06-16
  - [公式プロフィール](https://helloproject.com/rosychronicle/rena_kamimura/)のハロー！プロジェクト加入日（ロージークロニクル結成日）
- 参考：[2023-05-23の公式ニュース](https://helloproject.com/news/15959/)で、ハロプロ研修生ユニット'23への加入が発表された

### 相馬優芽（soma-yume）

- 研修生加入日：2024-02-07
  - [研修生加入の発表](https://helloproject.com/news/16974/)
- ロージークロニクル加入日：2024-06-16
  - [公式プロフィール](https://helloproject.com/rosychronicle/yume_soma/)のハロー！プロジェクト加入日（ロージークロニクル結成日）
