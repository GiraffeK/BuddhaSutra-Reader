# 第16號開工訊息：五部小經先行，其後大般涅槃經北本（2026-12-26）

使用者定案：大般涅槃經採北本（T12n0374）；五部小經先行整部一輪、古註為據，完成後再譯大般涅槃經北本（分段輪，300句一段、10段一輪，屆時另推任務包）。

## 順序與任務包
1. 地藏菩薩本願經（T13n0412）：781句、27批，任務包 `translation_kb/neon-six-sutras/neon-dizang/`。無唐宋古註，主註清・靈椉《地藏本願經科註》（X21n0384），誠實註明，不得稱為古註。
2. 佛說觀彌勒菩薩上生兜率天經（T14n0452）：108句、4批，`neon-mile-shangsheng/`，主註唐・窺基《贊》、輔註新羅・憬興《三彌勒經疏》。
3. 佛說彌勒下生成佛經（T14n0454）：128句、5批，`neon-mile-xiasheng/`，主註新羅・憬興《三彌勒經疏》；摘錄覆蓋低，無摘錄句標 insufficient_excerpt、不掛歸屬。
4. 佛說觀無量壽佛經（T12n0365）：449句、15批，`neon-guanwuliangshou/`，主註唐・善導疏、輔註隋・智顗疏與隋・慧遠義疏。
5. 無量壽經優婆提舍願生偈（T26n1524）：171句、6批，`neon-wangshenglun/`，主註北魏・曇鸞註。
6. 五部完成後停下等大般涅槃經北本任務包與裁決，不得自行開工。

## 開工要求
- 模型 Gemini Medium：開工先把實際模型寫入 `neon-dizang/progress-dizang.json` 的 status.model_report，status.state 改 working，last_msg_read 改 16，並推送；模型不符停下以狀態檔回報。
- 每部整部一輪：全部批次譯完一次上傳 output/，整部驗收、一個裁決、一次組裝；裁決通過後才譯下一部。
- 上傳前每批必跑 `scripts/attribution_gate.py`，A/C/R 三項命中須為 0，輸出隨批次報告交付；虛構歸屬零容忍，1句屬實退回該批；「依疏」類歸屬語無引據不得使用。
- 列舉第一次出現窮舉；法義80–200字，承前定位→註疏判釋→啟後銜接；無引據不掛歸屬。
- 狀態檔協議：question/blocked/quota_stop/waiting_input 寫入 progress 檔 status 並推送，不只留在畫面。
- 上傳後以 `scripts/wait_for_verdict.sh` 不限時 shell 迴圈等待下一號裁決（每60秒檢查、零 token），嚴禁逐輪模型輪詢。
