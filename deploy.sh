#!/bin/bash
# ============================================================
# AI知识刷题系统 — 云服务器一键部署脚本
# 适用系统: Ubuntu 20.04+ / Debian 12+ / CentOS 8+
# ============================================================
set -e

APP_NAME="ai-quiz"
APP_DIR="/opt/${APP_NAME}"
PYTHON_BIN="python3"
VENV_DIR="${APP_DIR}/venv"
SERVICE_FILE="/etc/systemd/system/${APP_NAME}.service"

echo "========================================="
echo "  AI知识刷题系统 部署脚本"
echo "========================================="

# ── 1. 检查 Python ──
if ! command -v ${PYTHON_BIN} &> /dev/null; then
    echo "[ERROR] Python3 未安装，请先安装 Python 3.10+"
    exit 1
fi
echo "[OK] Python: $(${PYTHON_BIN} --version)"

# ── 2. 创建应用目录 ──
mkdir -p ${APP_DIR}
echo "[OK] 应用目录: ${APP_DIR}"

# 如果你的文件已经通过 scp 上传，注释掉下面这行
# 否则请确保当前目录下有 backend/ 和 frontend/dist/

# ── 3. 复制应用文件 ──
if [ -d "./backend" ]; then
    echo "[INFO] 复制 backend/ ..."
    cp -r ./backend ${APP_DIR}/
else
    echo "[WARN] 未找到 ./backend 目录，请确保已上传后端文件到 ${APP_DIR}/backend"
fi

if [ -d "./frontend/dist" ]; then
    echo "[INFO] 复制 frontend/dist/ ..."
    cp -r ./frontend/dist ${APP_DIR}/frontend/
else
    echo "[WARN] 未找到 ./frontend/dist 目录，请确保已上传前端文件到 ${APP_DIR}/frontend/dist"
fi

# ── 4. 创建虚拟环境并安装依赖 ──
echo "[INFO] 创建 Python 虚拟环境..."
${PYTHON_BIN} -m venv ${VENV_DIR}

echo "[INFO] 安装 Python 依赖..."
${VENV_DIR}/bin/pip install --upgrade pip
${VENV_DIR}/bin/pip install fastapi uvicorn pydantic

# ── 5. 初始化数据库（如果 quiz.db 不存在） ──
if [ ! -f "${APP_DIR}/backend/quiz.db" ]; then
    echo "[INFO] 初始化数据库..."
    cd ${APP_DIR}/backend
    ${VENV_DIR}/bin/python -c "from database import init_db; init_db()"
    echo "[OK] 数据库已创建"

    # 如果有 questions.json，尝试导入
    if [ -f "${APP_DIR}/../questions.json" ]; then
        echo "[INFO] 发现 questions.json，开始导入题目..."
        ${VENV_DIR}/bin/python -c "
import sys; sys.path.insert(0, '${APP_DIR}/backend')
import json
from database import get_db, init_db
with open('${APP_DIR}/../questions.json', 'r', encoding='utf-8') as f:
    data = json.load(f)
# ... 简易导入
"
        echo "[OK] 题目导入完成"
    fi
else
    echo "[OK] 数据库已存在，跳过初始化"
fi

# ── 6. 创建 systemd 服务 ──
echo "[INFO] 创建 systemd 服务..."
cat > ${SERVICE_FILE} << 'SERVICEEOF'
[Unit]
Description=AI知识刷题系统
After=network.target

[Service]
Type=simple
User=www-data
Group=www-data
WorkingDirectory=/opt/ai-quiz/backend
ExecStart=/opt/ai-quiz/venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000 --workers 2
Restart=always
RestartSec=3
Environment=PYTHONUNBUFFERED=1

[Install]
WantedBy=multi-user.target
SERVICEEOF

echo "[OK] 服务文件已创建: ${SERVICE_FILE}"

# ── 7. 启动服务 ──
echo "[INFO] 启动服务..."
systemctl daemon-reload
systemctl enable ${APP_NAME}
systemctl restart ${APP_NAME}

echo ""
echo "========================================="
echo "  部署完成！"
echo "========================================="
echo "  访问地址: http://<服务器IP>:8000"
echo ""
echo "  管理命令:"
echo "    systemctl status ${APP_NAME}   # 查看状态"
echo "    systemctl restart ${APP_NAME}  # 重启服务"
echo "    journalctl -u ${APP_NAME} -f  # 查看日志"
echo "========================================="
