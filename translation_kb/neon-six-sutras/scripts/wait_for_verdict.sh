#!/usr/bin/env bash
# 等待分支上出現序號大於已知值的新裁決/訊息檔。
# 用法: wait_for_verdict.sh <branch> <messages-path> <pattern-prefix> <known-seq> [max-minutes]
# 例:   wait_for_verdict.sh claude-v4 translation_kb/claude-v4/messages msg 61
#       wait_for_verdict.sh neon-six-sutras translation_kb/neon-six-sutras/messages verdict 2
# 不限時（使用者 2026-12-24 定案）：等待不耗 token，就一直輪循、不用停止；
# 第 5 參數省略或 0＝不限時，一直等到找到新裁決為止，不逾時停下。
# （舊呼叫若傳正數分鐘數，仍照該上限逾時；新規則下不得再傳上限。）
# 找到時印出 FOUND seq=<n> 並以 0 結束。
# 等待全程只用 shell 與 git，不呼叫模型，不消耗 token；嚴禁逐輪模型輪詢。
BRANCH="$1"; MSGDIR="$2"; PREFIX="$3"; KNOWN="$4"; MAXMIN="${5:-0}"
deadline=0
if [ "$MAXMIN" -gt 0 ] 2>/dev/null; then
  deadline=$(( $(date +%s) + MAXMIN * 60 ))
fi
while :; do
  git fetch origin "$BRANCH" -q 2>/dev/null
  latest=$(git ls-tree --full-tree --name-only "origin/$BRANCH:$MSGDIR" 2>/dev/null \
    | grep -oE "${PREFIX}-[0-9]+" | grep -oE '[0-9]+' | sort -n | tail -1)
  if [ -n "$latest" ] && [ "$latest" -gt "$KNOWN" ]; then
    echo "FOUND seq=$latest"
    exit 0
  fi
  if [ "$deadline" -gt 0 ] && [ "$(date +%s)" -ge "$deadline" ]; then
    echo "TIMEOUT"
    exit 1
  fi
  sleep 60
done
