#!/usr/bin/env bash
# 等待分支上出現序號大於已知值的新裁決/訊息檔。
# 用法: wait_for_verdict.sh <branch> <messages-path> <pattern-prefix> <known-seq> [max-minutes]
# 例:   wait_for_verdict.sh neon-tanjing translation_kb/neon-tanjing/messages verdict 2 60
#       wait_for_verdict.sh claude-v4 translation_kb/claude-v4/messages msg 19 180
# 找到時印出 FOUND seq=<n> 並以 0 結束；逾時印出 TIMEOUT 以 1 結束。
# 等待全程只用 shell 與 git，不呼叫模型，不消耗 token。
BRANCH="$1"; MSGDIR="$2"; PREFIX="$3"; KNOWN="$4"; MAXMIN="${5:-60}"
deadline=$(( $(date +%s) + MAXMIN * 60 ))
while [ "$(date +%s)" -lt "$deadline" ]; do
  git fetch origin "$BRANCH" -q 2>/dev/null
  latest=$(git ls-tree --name-only "origin/$BRANCH:$MSGDIR" 2>/dev/null \
    | grep -oE "${PREFIX}-[0-9]+" | grep -oE '[0-9]+' | sort -n | tail -1)
  if [ -n "$latest" ] && [ "$latest" -gt "$KNOWN" ]; then
    echo "FOUND seq=$latest"
    exit 0
  fi
  sleep 60
done
echo "TIMEOUT"
exit 1
