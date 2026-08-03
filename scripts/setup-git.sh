#!/bin/bash
# Soulmark 项目 — Git / GitHub 一键配置脚本
set -e

echo "▸ 检查 Git..."
git --version

echo "▸ 配置 Git 用户信息..."
git config --global user.name "Amy Kong"
git config --global user.email "AmyKong0210@users.noreply.github.com"
git config --global init.defaultBranch main
git config --global credential.helper osxkeychain

if [ ! -f "$HOME/.ssh/id_ed25519" ]; then
  echo "▸ 生成 SSH 密钥..."
  ssh-keygen -t ed25519 -C "AmyKong0210@users.noreply.github.com" -f "$HOME/.ssh/id_ed25519" -N ""
fi

mkdir -p "$HOME/.ssh"
chmod 700 "$HOME/.ssh"
chmod 600 "$HOME/.ssh/id_ed25519" 2>/dev/null || true

if [ ! -f "$HOME/.ssh/config" ] || ! grep -q "Host github.com" "$HOME/.ssh/config" 2>/dev/null; then
  cat >> "$HOME/.ssh/config" <<'EOF'
Host github.com
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519
  AddKeysToAgent yes
  UseKeychain yes
EOF
  chmod 600 "$HOME/.ssh/config"
fi

eval "$(ssh-agent -s)"
ssh-add --apple-use-keychain "$HOME/.ssh/id_ed25519" 2>/dev/null || ssh-add "$HOME/.ssh/id_ed25519"

echo ""
echo "════════════════════════════════════════════"
echo "  请把下面这把公钥添加到 GitHub："
echo "  https://github.com/settings/ssh/new"
echo "════════════════════════════════════════════"
cat "$HOME/.ssh/id_ed25519.pub"
echo "════════════════════════════════════════════"
echo ""
echo "（公钥已尝试复制到剪贴板）"
cat "$HOME/.ssh/id_ed25519.pub" | pbcopy 2>/dev/null || true

echo ""
read -r -p "添加完成后按 Enter 测试连接…"
ssh -T git@github.com || true

echo ""
echo "▸ 推送项目..."
cd "$(dirname "$0")/.."
git remote set-url origin git@github.com:AmyKong0210/26COND_Soulmark_website_demo.git
git push -u origin main

echo ""
echo "▸ 完成！Pages 地址："
echo "  https://amykong0210.github.io/26COND_Soulmark_website_demo/"
echo ""
echo "请在 GitHub 仓库 Settings → Pages → Source 选择 GitHub Actions"
