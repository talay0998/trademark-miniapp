#!/bin/bash
# 推送代码到GitHub并触发自动构建

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "========================================"
echo "  商标交易平台 - GitHub自动构建"
echo "========================================"
echo ""

# 检查Git是否安装
if ! command -v git &> /dev/null; then
    echo -e "${RED}错误: Git未安装${NC}"
    exit 1
fi

# 检查是否在Git仓库中
if [ ! -d .git ]; then
    echo -e "${YELLOW}初始化Git仓库...${NC}"
    git init
fi

# 检查远程仓库
REMOTE_URL=$(git remote get-url origin 2>/dev/null)
if [ -z "$REMOTE_URL" ]; then
    echo -e "${YELLOW}请输入GitHub仓库地址:${NC}"
    echo "示例: https://github.com/用户名/仓库名.git"
    read -p "> " REPO_URL
    
    if [ -z "$REPO_URL" ]; then
        echo -e "${RED}错误: 未输入仓库地址${NC}"
        exit 1
    fi
    
    git remote add origin "$REPO_URL"
fi

# 显示当前远程仓库
echo -e "${GREEN}远程仓库: ${REMOTE_URL:-$(git remote get-url origin)}${NC}"
echo ""

# 添加所有文件
echo -e "${YELLOW}添加文件到暂存区...${NC}"
git add .

# 显示状态
echo -e "${YELLOW}当前状态:${NC}"
git status --short
echo ""

# 提交
COMMIT_MSG="更新: $(date '+%Y-%m-%d %H:%M:%S')"
echo -e "${YELLOW}提交信息: ${COMMIT_MSG}${NC}"
git commit -m "$COMMIT_MSG"

# 推送
echo -e "${YELLOW}推送到GitHub...${NC}"
git push -u origin main 2>/dev/null || git push -u origin master

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}  推送成功!${NC}"
    echo -e "${GREEN}========================================${NC}"
    echo ""
    echo -e "GitHub Actions将自动开始构建..."
    echo -e "请访问: $(git remote get-url origin | sed 's/\.git$//')/actions"
else
    echo -e "${RED}推送失败，请检查网络或权限${NC}"
fi
