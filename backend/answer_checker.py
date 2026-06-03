"""
Fill-in-blank answer matching with normalization and synonym support.
"""

import re


def normalize(text: str) -> str:
    """Normalize answer text for comparison."""
    if not text:
        return ""
    # Strip, lowercase, remove full-width spaces and all spaces
    t = text.strip().lower()
    t = t.replace('　', '').replace(' ', '').replace('\xa0', '')
    # Remove punctuation variants
    t = t.replace('_', '').replace('-', '')
    return t


# Canonical answer -> list of acceptable aliases
SYNONYM_MAP: dict[str, list[str]] = {
    "距离平方和": ["sse", "误差平方和", "聚类平方和", "sum of squared errors", "平方距离和"],
    "离散": ["离散程度", "dissimilarity", "分散"],
    "目标": ["目标检测", "object detection", "物体检测"],
    "簇": ["簇数", "簇数量", "类别", "类别数", "类簇"],
    "归一化": ["标准化", "normalization", "standardization", "规范化"],
    "平均精度均值": ["map", "mean average precision", "平均精度", "均值平均精度"],
    "样本总数": ["总样本数", "总样本数量", "总数量"],
    "卷积": ["convolution", "卷积神经网络", "cnn"],
    "检索增强生成": ["rag", "retrieval augmented generation"],
    "向量化": ["embedding", "向量嵌入", "vectorization", "矢量化"],
    "实参": ["实际参数", "arguments", "args"],
    "形参": ["形式参数", "parameter", "params", "parameters"],
    "数量": ["数目", "个数", "number", "总数"],
    "topk": ["top-k", "top k", "top_k"],
    "聚类": ["clustering", "分群"],
    "import": ["导入"],
    "__init__.py": [],
    "dsm": ["对话状态管理模块", "dialog state management"],
    "output": ["输出"],
    "checker": ["校验器", "校验节点"],
    "labels_": ["labels", "labels属性"],
    "k": ["k值", "k参数"],
    "对": ["正确", "true", "yes", "是"],
    "错": ["错误", "false", "no", "否"],
}


def check_fill_blank(user_answer: str, correct_answer: str) -> bool:
    """
    Check if a fill-in-blank answer is correct.
    Uses multi-strategy matching:
    1. Exact match after normalization
    2. Synonym/alias match
    3. Substring containment for certain cases
    """
    u = normalize(user_answer)
    c = normalize(correct_answer)

    if not u or not c:
        return False

    # 1. Exact match
    if u == c:
        return True

    # 2. Check if user answer in canonical -> aliases
    if c in SYNONYM_MAP:
        if u in [normalize(s) for s in SYNONYM_MAP[c]]:
            return True

    # 3. Reverse: check all canonical entries
    for canonical, aliases in SYNONYM_MAP.items():
        nc = normalize(canonical)
        if nc == c:
            if u in [normalize(s) for s in aliases]:
                return True
            if u == nc:
                return True
        # Also check if correct_answer is one of the aliases
        for alias in aliases:
            if normalize(alias) == c:
                if u == normalize(canonical):
                    return True
                if u in [normalize(s) for s in aliases]:
                    return True

    # 4. For code-related answers, try without underscore normalization
    u_raw = user_answer.strip().lower().replace('　', '').replace('\xa0', '')
    c_raw = correct_answer.strip().lower().replace('　', '').replace('\xa0', '')
    if u_raw == c_raw:
        return True

    return False


def check_answer(question_type: str, user_answer: str, correct_answer: str) -> bool:
    """
    Unified answer checker for all question types.
    """
    if question_type == "single":
        # Single choice: compare letter (case-insensitive, trimmed)
        return normalize(user_answer) == normalize(correct_answer)

    elif question_type == "truefalse":
        # True/False: support "对/错" and "true/false" and "A/B" (A=对, B=错)
        u = normalize(user_answer)
        c = normalize(correct_answer)
        if u == c:
            return True
        # Map A->对, B->错
        if u == 'a' and c == '对':
            return True
        if u == 'b' and c == '错':
            return True
        # Map English
        if u in ('true', 'yes', '是') and c == '对':
            return True
        if u in ('false', 'no', '否') and c == '错':
            return True
        return False

    elif question_type == "fillblank":
        return check_fill_blank(user_answer, correct_answer)

    return False
