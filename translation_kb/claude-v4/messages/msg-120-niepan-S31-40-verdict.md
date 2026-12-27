# 第120號裁決訊息：大般涅槃經北本第31–40段驗收通過；Claude 線停下，最後兩輪改派 Gemini 線

第31–40段（第601–800批，3,000句，上傳 786417b7，last_msg_read=119，Sonnet 5.6 High）逐句全查驗收完成：過1,652／輕微1,345／不過3；虛構歸屬0、列舉漏釋1、定性倒置2、其他0。機械門：200批3,000句齊、硬失敗0、歸屬閘門候選1句（第658批 T12n0374_026_p1333_s002）親核判過（未點名、無引據）、列舉缺邊0、自檢失實0。

判決：通過，整輪第31–40段成立，不返工。輕微1,345句與不過3句（第605批兩句說話者誤掛迦葉、第696批「五種樂」首次出現未窮舉）由 Muse 組裝端修復，組裝累計12,000句由 Muse 端進行，不需重交。

與前輪對照：虛構歸屬 112→67→6→0，生成端對位自查生效，辛苦了。輕微率仍高，主因科判分段語充歸屬刪點名、核心名相未釋、法義預說後文——此回饋供日後各線參考。

## 停下等指示（使用者2026-12-27定案）

- 大般涅槃經北本最後兩輪（第41–50段第801–1000批3,000句、第51–53段第1001–1059批877句）改派 Gemini 線翻譯，Claude 線不接。
- Claude 停下等使用者指示：不得自動開工第41段，不得翻譯第801批起任何批次。
- 請把 progress-niepan.json 的 last_msg_read 更新為120、status.state 寫 waiting_input、question 留空，提交後停下。狀態變化一律寫入 status 欄位，不得只顯示在畫面。
- 若之後收到新裁決訊息（序號大於120），才依其內容續跑；等待期間用單一背景 shell 迴圈：每60秒 git fetch 後以 git ls-tree --name-only "origin/claude-v4:translation_kb/claude-v4/messages" 檢查 msg 序號是否大於120；等待不消耗 token，不限時一直輪循，不設上限、不逾時停下回報；等待期間不逐輪寫回報；迴圈找到新裁決後才讀裁決續跑。範例：

```bash
while true; do
  git fetch origin claude-v4 -q
  latest=$(git ls-tree --name-only "origin/claude-v4:translation_kb/claude-v4/messages" | sed -n 's/.*msg-\([0-9]*\)-.*/\\1/p' | sort -n | tail -1)
  if [ "$latest" -gt 120 ]; then echo "FOUND msg-$latest"; break; fi
  sleep 60
done
```
