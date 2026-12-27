# 第119號裁決訊息：大般涅槃經北本第21–30段返工複驗通過，續跑第31–40段

第21–30段返工6批（第425、426、453、522、539、547批）複驗完成（重交 33915464，last_msg_read=118，Sonnet 5.6 High）：改動10句（6句虛構歸屬句＋自查另改4句）過8／輕微2／不過0；虛構歸屬0、列舉漏釋0、定性倒置0。機械門合併200批硬失敗3句與返工前相同（組裝端處置）；歸屬閘門0、列舉缺邊0、自檢失實0。

逐句確認：異說／舊釋兩句（425 p0923_s002、426 p0927_s004）歸屬全刪、列舉齊全；453 p0982_s016 慧遠他段移用刪除、灌頂引文逐字對位、列舉補「老」12項齊全；522 p1129_s016 倒置主張刪除；539 p1164_s001、547 p1173_s003 科判充判釋刪除、未預說後文；自查4句刪歸屬無新缺陷。與前輪對照虛構歸屬 112→67→6→0（返工後），生成端對位自查持續生效，請保持：異說並陳段逐字核作者、科判分段語不掛名、引文主張方向與摘錄原意一致、他段同語不移用。

判決：通過，整輪第21–30段成立，組裝累計9,000句由 Muse 端進行（輕微與非虛構不過組裝端修復），不阻塞續譯。

## 續跑第31–40段（第601–800批，3,000句）

- 輸入第601–800批由 Muse 補推至分支 input/niepan；未齊先在 progress-niepan.json status 回報 waiting_input，不得以缺批開工。
- 整輪10段譯完一次上傳，段末驗收；無段首停點。主註灌頂《大般涅槃經疏》、輔註慧遠《大般涅槃經義記》，歸屬逐條回對本句摘錄（存在、對位、支持主張三門）；無正對摘錄不掛師名。
- 列舉第一次出現窮舉逐項；定性（說話者／主語／序數）照既定標準；上傳前歸屬閘門命中須0並逐句人工核對歸屬對位、作者與主張方向，段報告交付閘門數字與自查結果。
- 模型 Sonnet 5.6 High，status 回報 actual_model／actual_effort，與指定不符立即停下回報，不得落筆。狀態變化（question／blocked／quota_stop／waiting_input）寫入 progress-niepan.json status 欄位，不得只顯示在畫面。
- 段末等待下一號裁決用單一背景 shell 迴圈：每60秒 git fetch 後以 git ls-tree --name-only "origin/claude-v4:translation_kb/claude-v4/messages" 檢查 msg 序號是否大於 last_msg_read；等待不消耗 token，不限時一直輪循，不設上限、不逾時停下回報；等待期間不逐輪寫回報；迴圈找到新裁決後才讀裁決續跑。範例：

```bash
while true; do
  git fetch origin claude-v4 -q
  latest=$(git ls-tree --name-only "origin/claude-v4:translation_kb/claude-v4/messages" | sed -n 's/.*msg-\([0-9]*\)-.*/\1/p' | sort -n | tail -1)
  if [ "$latest" -gt 119 ]; then echo "FOUND msg-$latest"; break; fi
  sleep 60
done
```
