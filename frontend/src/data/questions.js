// Auto-generated from database - all 160 questions
export const questions = [
  {
    "id": 1,
    "type": "single",
    "question_text": "本地部署大模型最直接的数据安全价值是？",
    "options": [
      "A. 所有推理过程在本地完成，敏感数据无需上传云端",
      "B. 必须依赖公网API统一调用",
      "C. 需要把业务文档上传到模型厂商平台",
      "D. 只通过浏览器隐私模式保护数据"
    ],
    "correct_answer": "A",
    "explanation": "课件强调本地推理可避免代码、文档和业务数据上云。"
  },
  {
    "id": 2,
    "type": "single",
    "question_text": "在Ollama中启动Qwen3-4B对话测试的典型命令是？",
    "options": [
      "A. ollama run qwen3:4b",
      "B. ollama pull qwen3:4b",
      "C. ollama serve qwen3:4b",
      "D. ollama list qwen3:4b"
    ],
    "correct_answer": "A",
    "explanation": "命令行实操中使用ollama run qwen3:4b进入交互。"
  },
  {
    "id": 3,
    "type": "single",
    "question_text": "用于查看NVIDIA显卡状态和显存占用的常用命令是？",
    "options": [
      "A. nvidia-smi",
      "B. nvcc --version",
      "C. conda env list",
      "D. ollama list"
    ],
    "correct_answer": "A",
    "explanation": "部署排错和硬件评估常用nvidia-smi检查GPU与VRAM。"
  },
  {
    "id": 4,
    "type": "single",
    "question_text": "在本地大模型部署架构中，适合高吞吐批处理和微服务场景的方案是？",
    "options": [
      "A. vLLM + Python + FastAPI",
      "B. Ollama + Terminal",
      "C. Ollama + Open WebUI",
      "D. Dify可视化工作流"
    ],
    "correct_answer": "A",
    "explanation": "课件将vLLM + Python + FastAPI归为高并发、高吞吐批处理方案。"
  },
  {
    "id": 5,
    "type": "single",
    "question_text": "Ollama + Open WebUI主要适合哪类使用场景？",
    "options": [
      "A. 可视化聊天与友好图形界面",
      "B. 命令行批量压测",
      "C. 高并发推理微服务",
      "D. 纯API接口集成"
    ],
    "correct_answer": "A",
    "explanation": "Open WebUI提供可视化聊天界面，通常可用Docker部署。"
  },
  {
    "id": 6,
    "type": "single",
    "question_text": "RAG技术的核心思想是？",
    "options": [
      "A. 先检索外部知识，再结合问题生成答案",
      "B. 只依赖模型内部参数生成答案",
      "C. 只对用户问题做关键词分词",
      "D. 先训练分类模型再输出标签"
    ],
    "correct_answer": "A",
    "explanation": "知识库接入中强调在LLM回答前检索相关信息片段作为上下文。"
  },
  {
    "id": 7,
    "type": "single",
    "question_text": "MCP和Function Call共同体现的大模型能力扩展方向是？",
    "options": [
      "A. 让模型调用外部工具、共享上下文或进行动态路由",
      "B. 只调整模型温度和Top-P参数",
      "C. 只扩大模型上下文长度",
      "D. 只通过提示词限制输出格式"
    ],
    "correct_answer": "A",
    "explanation": "MCP、Function Call都用于增强模型与外部工具或上下文的协同。"
  },
  {
    "id": 8,
    "type": "single",
    "question_text": "Dify智能体的三大核心组件不包括下列哪一项？",
    "options": [
      "A. 对话状态管理",
      "B. 意图理解与规划",
      "C. 工具调用与执行",
      "D. 模型量化与显存压缩"
    ],
    "correct_answer": "D",
    "explanation": "Dify核心三要素是DSM、意图理解与规划、工具调用与执行。"
  },
  {
    "id": 9,
    "type": "single",
    "question_text": "Dify中的DSM主要负责什么？",
    "options": [
      "A. 管理对话上下文、流程和槽位信息",
      "B. 选择Embedding模型维度",
      "C. 生成最终回答模板",
      "D. 管理模型权重下载与缓存"
    ],
    "correct_answer": "A",
    "explanation": "DSM是智能体的短期记忆，负责多轮对话状态管理。"
  },
  {
    "id": 10,
    "type": "single",
    "question_text": "Dify工作流中用于检查执行结果结构、一致性和合规性的节点是？",
    "options": [
      "A. Checker",
      "B. Input",
      "C. Planner",
      "D. Output"
    ],
    "correct_answer": "A",
    "explanation": "课件将Checker定义为校验节点，失败时可触发重试或降级。"
  },
  {
    "id": 11,
    "type": "single",
    "question_text": "在制造业工艺咨询智能体中，最关键的知识来源通常是？",
    "options": [
      "A. 工艺知识库和标准作业程序",
      "B. 设备维修记录",
      "C. 生产排班规则",
      "D. 设备资产台账"
    ],
    "correct_answer": "A",
    "explanation": "工艺咨询场景依赖标准操作指引、步骤说明和注意事项。"
  },
  {
    "id": 12,
    "type": "single",
    "question_text": "预测性维护智能体通常需要接入哪类数据？",
    "options": [
      "A. 温度、压力、振动等设备运行参数",
      "B. 设备维修知识库文本",
      "C. 历史工单记录",
      "D. 备件库存台账"
    ],
    "correct_answer": "A",
    "explanation": "设备运维场景强调实时传感器数据、异常检测和根因分析。"
  },
  {
    "id": 13,
    "type": "single",
    "question_text": "将智能体需求从业务目标落到功能点，合理顺序是？",
    "options": [
      "A. 目标识别-关键成功因素-功能拆解-输入输出定义",
      "B. 模型选型-提示词编写-上线发布-运维监控",
      "C. 数据接入-权限配置-界面设计-用户培训",
      "D. 场景调研-数据清洗-模型训练-效果汇报"
    ],
    "correct_answer": "A",
    "explanation": "需求拆解方法论强调从目标到KSF，再到功能点和输入输出规范。"
  },
  {
    "id": 14,
    "type": "single",
    "question_text": "企业知识库建设首先要解决的典型痛点是？",
    "options": [
      "A. 非结构化数据增长、知识孤岛和检索效率低下",
      "B. 只扩大模型参数规模",
      "C. 只统一文档文件名",
      "D. 只增加人工客服数量"
    ],
    "correct_answer": "A",
    "explanation": "课件列出数据爆炸、知识孤岛、检索效率低和价值滞后等痛点。"
  },
  {
    "id": 15,
    "type": "single",
    "question_text": "工艺标准文档的典型特征是？",
    "options": [
      "A. 结构相对固定、语言严谨、精确度要求高",
      "B. 图文并茂、包含故障代码和保养说明",
      "C. 条款清晰、抽样标准和判定规则明确",
      "D. 语言自由随意、结构完全不固定"
    ],
    "correct_answer": "A",
    "explanation": "行业文档结构化中将工艺标准归纳为流程、参数、质量要求等。"
  },
  {
    "id": 16,
    "type": "single",
    "question_text": "知识库文档向量化的直接目的通常是？",
    "options": [
      "A. 把文本转成可用于相似度检索的向量表示",
      "B. 把文档切分为固定页数的PDF",
      "C. 把文档标题提取为目录清单",
      "D. 把文档按文件名排序以便人工查找"
    ],
    "correct_answer": "A",
    "explanation": "向量化和索引是知识检索、RAG问答的基础。"
  },
  {
    "id": 17,
    "type": "single",
    "question_text": "在知识库检索节点中设置Top-K的作用是？",
    "options": [
      "A. 控制返回的相关片段数量",
      "B. 控制LLM生成答案的最大字数",
      "C. 控制知识库文档上传大小",
      "D. 控制Embedding模型训练轮数"
    ],
    "correct_answer": "A",
    "explanation": "Dify实操中设置Top-K用于控制检索召回的片段数。"
  },
  {
    "id": 18,
    "type": "single",
    "question_text": "Python函数定义中，形参指的是什么？",
    "options": [
      "A. 函数定义括号中用于接收外部传入值的变量",
      "B. 函数调用时实际传入的具体数据",
      "C. 函数返回给调用者的计算结果",
      "D. 导入第三方包时使用的模块名称"
    ],
    "correct_answer": "A",
    "explanation": "形参写在函数定义处，用来接收调用函数时传入的实参。"
  },
  {
    "id": 19,
    "type": "single",
    "question_text": "调用函数时传入的具体值或变量通常称为什么？",
    "options": [
      "A. 实参",
      "B. 形参",
      "C. 返回值",
      "D. 包名"
    ],
    "correct_answer": "A",
    "explanation": "实参是在函数调用时传入的实际数据，例如add(3, 5)中的3和5。"
  },
  {
    "id": 20,
    "type": "single",
    "question_text": "机器学习中，把样本和对应标注交给算法学习并得到模型的过程称为什么？",
    "options": [
      "A. 训练",
      "B. 预测",
      "C. 归一化",
      "D. 交叉验证"
    ],
    "correct_answer": "A",
    "explanation": "第4章课件指出，把样本和标注送给算法学习的过程称为训练，训练完成后得到模型。"
  },
  {
    "id": 21,
    "type": "single",
    "question_text": "在AI辅助制作PPT时，课件建议先让大模型扮演什么角色？",
    "options": [
      "A. 课件策划师",
      "B. 视觉设计师",
      "C. 内容审核员",
      "D. 数据清洗员"
    ],
    "correct_answer": "A",
    "explanation": "方法论强调先用AI梳理逻辑和大纲，再用PPT工具做视觉设计。"
  },
  {
    "id": 22,
    "type": "single",
    "question_text": "不建议直接让AI生成PPT的主要原因是？",
    "options": [
      "A. 可能形式完整但逻辑空泛、场景不清",
      "B. 套用通用模板即可保证汇报逻辑完整",
      "C. 只要页面风格统一就不需要明确受众",
      "D. 先做视觉排版可以替代内容结构策划"
    ],
    "correct_answer": "A",
    "explanation": "课件指出直接生成常导致内容泛、逻辑弱、页面不可控。"
  },
  {
    "id": 23,
    "type": "single",
    "question_text": "公文排版自动化中，AI和Python的合理分工是？",
    "options": [
      "A. AI负责内容生成，Python负责格式规范处理",
      "B. AI负责版式检查，Python负责提出业务观点",
      "C. AI负责文件读取，Python负责撰写全部正文",
      "D. AI负责字体设置，Python负责生成会议主题"
    ],
    "correct_answer": "A",
    "explanation": "课程案例强调AI生成初稿，Python稳定、可重复地处理Word格式。"
  },
  {
    "id": 24,
    "type": "single",
    "question_text": "办公表格智能分析中，自然语言提问最适合用于？",
    "options": [
      "A. 汇总报名人数、签到率、平均分和未签到名单",
      "B. 生成报名表字段说明",
      "C. 创建培训报名问卷模板",
      "D. 按部门筛选原始报名记录"
    ],
    "correct_answer": "A",
    "explanation": "办公小浣熊案例使用自然语言完成统计分析和结论生成。"
  },
  {
    "id": 25,
    "type": "single",
    "question_text": "Notion在科研文献精读中的核心价值是？",
    "options": [
      "A. 结构化管理文献阅读信息并形成可检索知识资产",
      "B. 只保存PDF原文和下载链接",
      "C. 只生成论文参考文献格式",
      "D. 只记录论文发表年份和期刊"
    ],
    "correct_answer": "A",
    "explanation": "课件强调Notion模板将论文信息、方法、创新、结论等结构化沉淀。"
  },
  {
    "id": 26,
    "type": "single",
    "question_text": "K-Means算法属于哪类机器学习方法？",
    "options": [
      "A. 无监督学习",
      "B. 监督学习",
      "C. 强化学习",
      "D. 半监督学习"
    ],
    "correct_answer": "A",
    "explanation": "K-Means不依赖已知标签，通过距离迭代形成簇。"
  },
  {
    "id": 27,
    "type": "single",
    "question_text": "K-Means中的K表示什么？",
    "options": [
      "A. 需要划分的簇数量",
      "B. 样本总数量",
      "C. 特征总数量",
      "D. 训练轮数"
    ],
    "correct_answer": "A",
    "explanation": "K-Means需要预先指定要形成的簇数。"
  },
  {
    "id": 28,
    "type": "single",
    "question_text": "K-Means聚类的目标通常是最小化什么？",
    "options": [
      "A. 样本到所属簇中心的距离平方和",
      "B. 样本到全局原点的距离和",
      "C. 不同簇中心之间的距离和",
      "D. 训练标签的交叉熵损失"
    ],
    "correct_answer": "A",
    "explanation": "课件中的目标函数J即聚类平方和，算法希望其最小。"
  },
  {
    "id": 29,
    "type": "single",
    "question_text": "K-Means的一个典型不足是？",
    "options": [
      "A. 对初始聚类中心敏感，可能陷入局部最优",
      "B. 无需预先设定簇数量",
      "C. 对异常点完全不敏感",
      "D. 每次运行结果一定完全相同"
    ],
    "correct_answer": "A",
    "explanation": "K值和初始中心会影响聚类效果。"
  },
  {
    "id": 30,
    "type": "single",
    "question_text": "Sklearn中实现K-Means聚类常用的类是？",
    "options": [
      "A. sklearn.cluster.KMeans",
      "B. sklearn.cluster.DBSCAN",
      "C. sklearn.neighbors.KNeighborsClassifier",
      "D. sklearn.metrics.accuracy_score"
    ],
    "correct_answer": "A",
    "explanation": "课件列出cluster模块中的KMeans类。"
  },
  {
    "id": 31,
    "type": "single",
    "question_text": "KMeans对象的labels_属性表示什么？",
    "options": [
      "A. 每个样本所属簇的标签",
      "B. 各个簇中心的坐标",
      "C. 样本到最近聚类中心的距离平方和",
      "D. 模型完成迭代的次数"
    ],
    "correct_answer": "A",
    "explanation": "labels_用于记录聚类后样本分到的簇编号。"
  },
  {
    "id": 32,
    "type": "single",
    "question_text": "物流配送问题中使用K-Means的目的通常是？",
    "options": [
      "A. 按地理位置把客户聚为若干配送区域",
      "B. 按订单金额划分客户等级",
      "C. 按客户名称排序分配车辆",
      "D. 按历史投诉次数分组"
    ],
    "correct_answer": "A",
    "explanation": "课件案例将50个客户聚为5类以分配给货车。"
  },
  {
    "id": 33,
    "type": "single",
    "question_text": "KNN算法分类时主要依据什么？",
    "options": [
      "A. 与待预测样本距离最近的K个邻居类别",
      "B. 训练集中类别数量最多的样本",
      "C. 距离最远的K个样本类别",
      "D. 随机抽取的K个样本类别"
    ],
    "correct_answer": "A",
    "explanation": "KNN基于邻近样本的类别进行多数投票或加权判断。"
  },
  {
    "id": 34,
    "type": "single",
    "question_text": "KNN中的K值过小可能带来的问题是？",
    "options": [
      "A. 对噪声点敏感，泛化能力较弱",
      "B. 模型边界可能过于复杂",
      "C. 容易受到个别异常样本影响",
      "D. 预测结果一定更稳定"
    ],
    "correct_answer": "A",
    "explanation": "K值过小容易受个别异常样本影响。"
  },
  {
    "id": 35,
    "type": "single",
    "question_text": "KNN分类前通常需要做特征归一化的原因是？",
    "options": [
      "A. 避免量纲较大的特征主导距离计算",
      "B. 让所有特征都变成同一个数值",
      "C. 使标签类别自动重新排序",
      "D. 保证K值无需调参即可最优"
    ],
    "correct_answer": "A",
    "explanation": "距离算法会受特征尺度影响，归一化可提高公平性。"
  },
  {
    "id": 36,
    "type": "single",
    "question_text": "YOLO目标检测的核心特点是？",
    "options": [
      "A. 一次前向传播同时预测目标位置和类别",
      "B. 需要先生成候选区域再逐个分类",
      "C. 只能输出图像分类标签",
      "D. 只能完成语义分割掩膜预测"
    ],
    "correct_answer": "A",
    "explanation": "YOLO属于单阶段目标检测方法，速度快。"
  },
  {
    "id": 37,
    "type": "single",
    "question_text": "工业缺陷检测中使用YOLO前，最关键的数据准备环节是？",
    "options": [
      "A. 采集缺陷图像并完成规范标注",
      "B. 只采集正常样本即可训练缺陷检测",
      "C. 标注框位置可以不覆盖真实缺陷",
      "D. 训练集和验证集无需区分"
    ],
    "correct_answer": "A",
    "explanation": "缺陷检测模型训练依赖高质量图像数据集和标注。"
  },
  {
    "id": 38,
    "type": "single",
    "question_text": "YOLO模型训练效果评估常关注的指标是？",
    "options": [
      "A. Precision、Recall、mAP等检测指标",
      "B. 只看训练日志文件大小",
      "C. 只看模型文件压缩率",
      "D. 只看图片采集数量"
    ],
    "correct_answer": "A",
    "explanation": "目标检测常用精确率、召回率、mAP衡量效果。"
  },
  {
    "id": 39,
    "type": "single",
    "question_text": "深度学习中，CNN最常用于处理哪类数据？",
    "options": [
      "A. 图像和空间结构数据",
      "B. 文本序列和时间序列数据",
      "C. 表格型订单流水数据",
      "D. 知识库文档目录结构"
    ],
    "correct_answer": "A",
    "explanation": "CNN通过卷积提取局部空间特征，常用于图像识别。"
  },
  {
    "id": 40,
    "type": "single",
    "question_text": "RNN/LSTM更适合哪类任务？",
    "options": [
      "A. 序列数据建模",
      "B. 图像局部纹理提取",
      "C. 静态表格聚类",
      "D. 固定长度编号字段匹配"
    ],
    "correct_answer": "A",
    "explanation": "RNN/LSTM适合文本、时间序列等有顺序依赖的数据。"
  },
  {
    "id": 41,
    "type": "single",
    "question_text": "深度学习模型训练中，过拟合指的是？",
    "options": [
      "A. 训练集表现好但泛化到新数据表现差",
      "B. 训练集和测试集都完全无法拟合",
      "C. 模型参数量太小无法学习规律",
      "D. 模型训练轮数不足导致欠拟合"
    ],
    "correct_answer": "A",
    "explanation": "过拟合说明模型记住了训练数据细节而泛化不足。"
  },
  {
    "id": 42,
    "type": "single",
    "question_text": "正则化、数据增强、早停等方法主要用于？",
    "options": [
      "A. 缓解过拟合并提升泛化能力",
      "B. 提高训练集记忆能力而不考虑新数据表现",
      "C. 减少测试集样本数量",
      "D. 避免划分验证集"
    ],
    "correct_answer": "A",
    "explanation": "这些都是常见的泛化能力提升方法。"
  },
  {
    "id": 43,
    "type": "single",
    "question_text": "Python中用于定义函数的关键字是？",
    "options": [
      "A. def",
      "B. lambda",
      "C. class",
      "D. function"
    ],
    "correct_answer": "A",
    "explanation": "Python函数定义使用def关键字。"
  },
  {
    "id": 44,
    "type": "single",
    "question_text": "在LabelImg图像标注工具中，快捷键W、A、D的常见作用对应正确的是？",
    "options": [
      "A. W创建标注框，A切换上一张图片，D切换下一张图片",
      "B. W保存标注，A创建标注框，D删除当前标注框",
      "C. W切换下一张图片，A保存标注，D创建标注框",
      "D. W放大图片，A缩小图片，D导出标注文件"
    ],
    "correct_answer": "A",
    "explanation": "LabelImg常用快捷键中，W用于创建矩形标注框，A/D通常用于切换上一张/下一张图片。"
  },
  {
    "id": 45,
    "type": "single",
    "question_text": "批量处理生产数据时，使用Python脚本的优势是？",
    "options": [
      "A. 可重复、可自动化、可批量执行",
      "B. 便于记录处理逻辑和日志",
      "C. 适合统一清洗规则并减少手工错误",
      "D. 只能处理单条记录，无法循环"
    ],
    "correct_answer": "A",
    "explanation": "课程强调脚本可用于批量导入、清洗和预处理。"
  },
  {
    "id": 46,
    "type": "single",
    "question_text": "Hadoop生态中，HDFS主要负责什么？",
    "options": [
      "A. 分布式文件存储",
      "B. 分布式资源调度",
      "C. 分布式计算框架",
      "D. 分布式SQL查询引擎"
    ],
    "correct_answer": "A",
    "explanation": "HDFS是Hadoop的分布式文件系统。"
  },
  {
    "id": 47,
    "type": "single",
    "question_text": "HDFS中NameNode的核心职责是？",
    "options": [
      "A. 管理元数据和文件系统命名空间",
      "B. 存储实际数据块副本",
      "C. 执行Map和Reduce计算任务",
      "D. 提交Spark SQL查询"
    ],
    "correct_answer": "A",
    "explanation": "NameNode负责目录树、文件块映射等元数据管理。"
  },
  {
    "id": 48,
    "type": "single",
    "question_text": "HDFS中DataNode的主要职责是？",
    "options": [
      "A. 存储实际数据块并响应读写请求",
      "B. 维护文件目录树和块映射",
      "C. 调度YARN资源队列",
      "D. 解析Hive SQL语句"
    ],
    "correct_answer": "A",
    "explanation": "DataNode承担数据块存储与块级读写。"
  },
  {
    "id": 49,
    "type": "single",
    "question_text": "MapReduce编程模型中的Map阶段主要做什么？",
    "options": [
      "A. 将输入数据拆分处理并输出中间键值对",
      "B. 按键聚合中间结果并输出最终结果",
      "C. 负责Shuffle后的分组排序",
      "D. 将所有中间结果写入最终报表"
    ],
    "correct_answer": "A",
    "explanation": "Map阶段面向输入分片生成中间键值对。"
  },
  {
    "id": 50,
    "type": "single",
    "question_text": "MapReduce中的Reduce阶段主要做什么？",
    "options": [
      "A. 按键聚合中间结果并输出最终结果",
      "B. 把输入文件拆成多个数据分片",
      "C. 为每条记录生成中间键值对",
      "D. 负责读取HDFS块元数据"
    ],
    "correct_answer": "A",
    "explanation": "Reduce按key接收Map输出并聚合计算。"
  },
  {
    "id": 51,
    "type": "single",
    "question_text": "Hive相对于直接写MapReduce的优势是？",
    "options": [
      "A. 用类SQL语法降低大数据分析门槛",
      "B. 要求用户必须用Java编写每个查询任务",
      "C. 只支持读取本地CSV文件",
      "D. 完全不依赖任何元数据管理"
    ],
    "correct_answer": "A",
    "explanation": "Hive提供SQL风格查询并转换为底层执行任务。"
  },
  {
    "id": 52,
    "type": "single",
    "question_text": "Spark相比传统MapReduce常见优势是？",
    "options": [
      "A. 内存计算能力强，适合迭代和交互式分析",
      "B. 所有任务都必须落盘到HDFS后才能继续下一步",
      "C. 只能执行Map和Reduce两个固定阶段",
      "D. 不支持SQL类结构化数据分析"
    ],
    "correct_answer": "A",
    "explanation": "Spark核心优势之一是内存计算和更灵活的数据处理。"
  },
  {
    "id": 53,
    "type": "single",
    "question_text": "Spark SQL主要用于什么？",
    "options": [
      "A. 结构化数据查询与分析",
      "B. 非结构化图片标注与检测",
      "C. HDFS集群节点部署",
      "D. 深度学习模型训练"
    ],
    "correct_answer": "A",
    "explanation": "Spark SQL面向结构化和半结构化数据处理。"
  },
  {
    "id": 54,
    "type": "single",
    "question_text": "Spark实时处理场景中常见的数据源包括？",
    "options": [
      "A. Kafka等消息队列",
      "B. HDFS上的历史归档文件",
      "C. Hive中的离线维表",
      "D. 本地Excel静态文件"
    ],
    "correct_answer": "A",
    "explanation": "实时数据处理通常接入Kafka等流式数据源。"
  },
  {
    "id": 55,
    "type": "single",
    "question_text": "HDFS文件操作中，上传本地文件到HDFS常用的命令思想是？",
    "options": [
      "A. put或copyFromLocal",
      "B. get或copyToLocal",
      "C. ls或du",
      "D. rm或rmdir"
    ],
    "correct_answer": "A",
    "explanation": "HDFS命令行常用put/copyFromLocal上传文件。"
  },
  {
    "id": 56,
    "type": "single",
    "question_text": "AI辅助科研工具中，结构化分析文献最应关注的字段是？",
    "options": [
      "A. 研究问题、方法、创新、实验验证和结论",
      "B. 论文版式、页边距和参考文献缩进",
      "C. 作者单位、基金号和页码",
      "D. 下载链接、文件大小和保存路径"
    ],
    "correct_answer": "A",
    "explanation": "科研文献精读模板强调这些核心字段。"
  },
  {
    "id": 57,
    "type": "single",
    "question_text": "文献智能检索的核心价值是？",
    "options": [
      "A. 快速定位相关资料并辅助结构化阅读",
      "B. 只统计文档页数和文件大小",
      "C. 只生成参考文献编号",
      "D. 自动替代实验验证过程"
    ],
    "correct_answer": "A",
    "explanation": "AI检索和结构化分析能提升资料搜集与阅读效率。"
  },
  {
    "id": 58,
    "type": "single",
    "question_text": "机器学习实验中划分训练集和测试集的主要目的是什么？",
    "options": [
      "A. 评估模型在未见数据上的泛化能力",
      "B. 让模型在训练前看到全部答案",
      "C. 增加训练集重复样本比例",
      "D. 避免进行任何模型调参"
    ],
    "correct_answer": "A",
    "explanation": "测试集用于近似衡量模型对新数据的表现。"
  },
  {
    "id": 59,
    "type": "single",
    "question_text": "模型调参时，验证集的主要作用是？",
    "options": [
      "A. 辅助选择超参数并减少对测试集的过度使用",
      "B. 保存原始数据备份，避免文件丢失",
      "C. 直接替代最终测试集评估",
      "D. 用于人工录入真实标签"
    ],
    "correct_answer": "A",
    "explanation": "验证集用于模型选择和超参数调优。"
  },
  {
    "id": 60,
    "type": "single",
    "question_text": "按照学习方式划分，机器学习模型通常可以分为哪三类？",
    "options": [
      "A. 监督学习、非监督学习、强化学习",
      "B. 线性回归、逻辑回归、随机森林",
      "C. 训练集、验证集、测试集",
      "D. 精确率、召回率、F1值"
    ],
    "correct_answer": "A",
    "explanation": "第4章按学习方式将模型划分为监督学习、非监督学习和强化学习。"
  },
  {
    "id": 61,
    "type": "single",
    "question_text": "如果需要用Conda创建一个名为ai_py310、Python版本为3.10的环境，正确命令是？",
    "options": [
      "A. conda create -n ai_py310 python=3.10",
      "B. conda create ai_py310 python 3.10",
      "C. conda env create -n python=3.10",
      "D. conda activate python=3.10"
    ],
    "correct_answer": "A",
    "explanation": "创建环境应使用conda create -n 环境名 python=版本号，例如conda create -n ai_py310 python=3.10。"
  },
  {
    "id": 62,
    "type": "single",
    "question_text": "已经创建好Conda环境ai_py310后，进入该环境的正确命令是？",
    "options": [
      "A. conda activate ai_py310",
      "B. conda create -n ai_py310",
      "C. conda env list ai_py310",
      "D. conda install ai_py310"
    ],
    "correct_answer": "A",
    "explanation": "conda activate 环境名用于激活指定环境。"
  },
  {
    "id": 63,
    "type": "single",
    "question_text": "查看当前机器上已有Conda环境列表的命令是？",
    "options": [
      "A. conda env list",
      "B. conda list env",
      "C. conda activate --list",
      "D. conda create --list"
    ],
    "correct_answer": "A",
    "explanation": "conda env list用于列出已有Conda环境，便于确认环境名称和路径。"
  },
  {
    "id": 64,
    "type": "single",
    "question_text": "创建Conda环境时，-n参数的作用是？",
    "options": [
      "A. 指定环境名称",
      "B. 指定Python版本号",
      "C. 指定安装包名称",
      "D. 指定环境导出文件"
    ],
    "correct_answer": "A",
    "explanation": "-n用于指定新环境名称，例如conda create -n ai_py310 python=3.10。"
  },
  {
    "id": 65,
    "type": "single",
    "question_text": "如果想确认当前有哪些Conda环境，最合适的命令是？",
    "options": [
      "A. conda env list",
      "B. conda list",
      "C. conda info",
      "D. conda search"
    ],
    "correct_answer": "A",
    "explanation": "conda env list用于查看环境列表；conda list主要查看当前环境中的包。"
  },
  {
    "id": 66,
    "type": "single",
    "question_text": "conda activate ai_py310执行后的主要效果是？",
    "options": [
      "A. 切换到名为ai_py310的环境",
      "B. 创建名为ai_py310的环境",
      "C. 导出ai_py310环境配置",
      "D. 删除ai_py310环境"
    ],
    "correct_answer": "A",
    "explanation": "activate用于进入指定环境，使后续python和包命令在该环境中执行。"
  },
  {
    "id": 67,
    "type": "single",
    "question_text": "在本地部署大模型前，评估显存VRAM主要是为了判断什么？",
    "options": [
      "A. 模型是否能在目标硬件上加载和推理",
      "B. 模型上下文长度是否需要压缩",
      "C. 模型是否需要量化后运行",
      "D. 批处理并发数是否需要降低"
    ],
    "correct_answer": "A",
    "explanation": "显存容量决定模型权重、上下文和推理缓存能否放入GPU。"
  },
  {
    "id": 68,
    "type": "single",
    "question_text": "模型量化在本地部署中的常见作用是？",
    "options": [
      "A. 降低显存占用和推理资源需求",
      "B. 提高权重数值精度到FP64",
      "C. 增加模型参数规模",
      "D. 扩大训练数据集规模"
    ],
    "correct_answer": "A",
    "explanation": "量化可降低模型权重精度，从而减少显存和存储占用。"
  },
  {
    "id": 69,
    "type": "single",
    "question_text": "OpenAI API兼容接口在本地部署中的价值是？",
    "options": [
      "A. 便于已有应用以类似接口接入本地模型服务",
      "B. 强制所有模型使用同一量化精度",
      "C. 自动提高模型中文理解能力",
      "D. 替代模型服务的鉴权配置"
    ],
    "correct_answer": "A",
    "explanation": "Ollama Serve等方案可提供兼容接口，降低应用迁移成本。"
  },
  {
    "id": 70,
    "type": "single",
    "question_text": "在Qwen本地对话测试中，输入编程题、常识题和文案题的目的是什么？",
    "options": [
      "A. 从多任务角度验证模型能力",
      "B. 只验证模型下载是否完成",
      "C. 只测试命令行是否能退出",
      "D. 只检查模型文件大小"
    ],
    "correct_answer": "A",
    "explanation": "不同类型问题可测试中文理解、代码生成、创作和推理能力。"
  },
  {
    "id": 71,
    "type": "single",
    "question_text": "tok/s指标通常用于衡量什么？",
    "options": [
      "A. 模型每秒生成Token的速度",
      "B. 模型每次回答的最大Token数",
      "C. 模型上下文窗口的Token容量",
      "D. 模型词表中Token的总数量"
    ],
    "correct_answer": "A",
    "explanation": "tok/s是大模型推理性能测试中的常用速度指标。"
  },
  {
    "id": 72,
    "type": "single",
    "question_text": "Dify中将知识库接入LLM前通常需要添加哪个节点？",
    "options": [
      "A. 知识检索节点",
      "B. LLM节点",
      "C. 条件分支节点",
      "D. 代码执行节点"
    ],
    "correct_answer": "A",
    "explanation": "知识检索节点负责根据用户问题召回相关片段并提供给LLM。"
  },
  {
    "id": 73,
    "type": "single",
    "question_text": "在Dify提示词中引用sys.query通常代表什么？",
    "options": [
      "A. 用户当前输入的问题",
      "B. 知识检索返回的片段",
      "C. 会话唯一编号",
      "D. 模型供应商名称"
    ],
    "correct_answer": "A",
    "explanation": "sys.query通常表示用户本轮提问，可作为知识检索查询变量。"
  },
  {
    "id": 74,
    "type": "single",
    "question_text": "混合检索通常结合了哪两类检索思路？",
    "options": [
      "A. 关键词检索和向量语义检索",
      "B. 精确匹配和模糊匹配",
      "C. 标题检索和正文检索",
      "D. 本地检索和远程检索"
    ],
    "correct_answer": "A",
    "explanation": "混合检索融合关键词匹配与语义相似度召回，提高检索稳健性。"
  },
  {
    "id": 75,
    "type": "single",
    "question_text": "Embedding模型在知识库中的主要作用是？",
    "options": [
      "A. 将文本片段编码为向量用于语义检索",
      "B. 将用户问题改写为标准问句",
      "C. 将检索结果重排为固定格式",
      "D. 将答案转换为JSON输出"
    ],
    "correct_answer": "A",
    "explanation": "Embedding模型输出向量表示，是向量索引和相似度检索的基础。"
  },
  {
    "id": 76,
    "type": "single",
    "question_text": "文档切分Chunk的大小设置过大可能带来的问题是？",
    "options": [
      "A. 检索片段包含过多无关信息",
      "B. 单个知识点被拆得过细",
      "C. 向量索引无法保存任何片段",
      "D. Top-K参数自动变为0"
    ],
    "correct_answer": "A",
    "explanation": "切分过大容易引入噪声，过小又可能丢失上下文，需要平衡。"
  },
  {
    "id": 77,
    "type": "single",
    "question_text": "企业知识库权限管理的主要目的是什么？",
    "options": [
      "A. 确保不同人员只能访问授权范围内的知识",
      "B. 提升向量检索相似度算法精度",
      "C. 自动生成文档摘要字段",
      "D. 减少知识库切片数量"
    ],
    "correct_answer": "A",
    "explanation": "企业知识常含敏感内容，需要按角色、部门或业务范围控制访问。"
  },
  {
    "id": 78,
    "type": "single",
    "question_text": "知识库问答出现幻觉时，优先排查的方向是？",
    "options": [
      "A. 检索结果是否相关以及提示词是否要求依据资料回答",
      "B. Embedding模型名称是否足够简短",
      "C. 知识库文件夹颜色是否统一",
      "D. 检索节点位置是否靠近开始节点"
    ],
    "correct_answer": "A",
    "explanation": "RAG问答质量很大程度取决于召回片段相关性和提示词约束。"
  },
  {
    "id": 79,
    "type": "single",
    "question_text": "AI生成办公通知时，Prompt中明确受众、结构和字数的作用是？",
    "options": [
      "A. 让输出更符合场景和格式要求",
      "B. 让模型跳过事实核查环节",
      "C. 让提示词不需要任何背景信息",
      "D. 让文档自动满足所有审批流程"
    ],
    "correct_answer": "A",
    "explanation": "清晰约束可减少泛泛而谈，使内容更可用。"
  },
  {
    "id": 80,
    "type": "single",
    "question_text": "在Python中，使用import math的主要作用是？",
    "options": [
      "A. 导入math模块，以便使用其中的函数和常量",
      "B. 定义一个名为math的新函数",
      "C. 把当前脚本打包成安装包",
      "D. 把函数形参转换成实参"
    ],
    "correct_answer": "A",
    "explanation": "import用于导入模块或包，math模块提供sqrt、pi等常用数学功能。"
  },
  {
    "id": 81,
    "type": "single",
    "question_text": "关于Python包的说法，正确的是？",
    "options": [
      "A. 包可以组织多个模块，便于代码复用和管理",
      "B. 包只能保存一个函数，不能包含模块",
      "C. 包只能通过函数实参创建",
      "D. 包导入后会自动执行所有第三方库安装"
    ],
    "correct_answer": "A",
    "explanation": "包用于组织模块，常见导入方式包括import 包名或from 包名 import 模块。"
  },
  {
    "id": 82,
    "type": "single",
    "question_text": "使用train_test_split划分数据集时，test_size参数通常表示什么？",
    "options": [
      "A. 测试集所占比例或测试样本数量",
      "B. 训练轮数的最大值",
      "C. 模型学习率的初始值",
      "D. 特征归一化后的最大值"
    ],
    "correct_answer": "A",
    "explanation": "第4章课件说明test_size用于设置测试集占比，默认0.3表示预留30%作为测试样本。"
  },
  {
    "id": 83,
    "type": "single",
    "question_text": "AI图片生成用于PPT封面时，最需要额外检查什么？",
    "options": [
      "A. 画面文字是否清晰且没有乱码",
      "B. 只检查图片文件名是否为英文",
      "C. 只检查生成耗时是否最短",
      "D. 只检查提示词长度是否足够长"
    ],
    "correct_answer": "A",
    "explanation": "AI图片常见问题之一是文字不稳定，需要人工检查可读性。"
  },
  {
    "id": 84,
    "type": "single",
    "question_text": "K-Means中n_clusters参数用于设置什么？",
    "options": [
      "A. 簇的数量",
      "B. 最大迭代次数",
      "C. 初始化方法",
      "D. 收敛阈值"
    ],
    "correct_answer": "A",
    "explanation": "n_clusters指定要聚成多少类。"
  },
  {
    "id": 85,
    "type": "single",
    "question_text": "KMeans中的inertia_通常表示什么？",
    "options": [
      "A. 样本到最近簇中心的距离平方和",
      "B. 最终聚类中心坐标",
      "C. 样本所属簇标签",
      "D. K-Means实际迭代次数"
    ],
    "correct_answer": "A",
    "explanation": "inertia_可用于衡量簇内紧凑程度。"
  },
  {
    "id": 86,
    "type": "single",
    "question_text": "选择K-Means的K值时，常用的辅助方法是？",
    "options": [
      "A. 肘部法",
      "B. 混淆矩阵法",
      "C. ROC曲线法",
      "D. 交叉熵下降法"
    ],
    "correct_answer": "A",
    "explanation": "肘部法通过观察SSE随K变化的拐点辅助选K。"
  },
  {
    "id": 87,
    "type": "single",
    "question_text": "KNN分类中常见的距离度量是？",
    "options": [
      "A. 欧氏距离",
      "B. 交叉熵损失",
      "C. 信息增益率",
      "D. 均方误差损失"
    ],
    "correct_answer": "A",
    "explanation": "KNN常用欧氏距离、曼哈顿距离等度量样本相似度。"
  },
  {
    "id": 88,
    "type": "single",
    "question_text": "KNN在预测阶段计算量较大的原因是？",
    "options": [
      "A. 需要与训练样本计算距离",
      "B. 训练完成后不再保存训练样本",
      "C. 预测时只读取模型系数即可",
      "D. 预测阶段只执行一次规则匹配"
    ],
    "correct_answer": "A",
    "explanation": "KNN训练简单，但预测时要比较待测样本与训练样本距离。"
  },
  {
    "id": 89,
    "type": "single",
    "question_text": "YOLO标注文件通常需要包含哪些核心信息？",
    "options": [
      "A. 类别编号和边界框位置",
      "B. 学习率和训练轮数",
      "C. 置信度阈值和NMS阈值",
      "D. 数据增强方式和batch size"
    ],
    "correct_answer": "A",
    "explanation": "目标检测标注通常记录类别和框的位置坐标。"
  },
  {
    "id": 90,
    "type": "single",
    "question_text": "目标检测中的漏检主要指什么？",
    "options": [
      "A. 真实存在的目标没有被模型检测出来",
      "B. 不存在的目标被模型误报出来",
      "C. 目标类别被识别为另一个类别",
      "D. 检测框置信度超过阈值"
    ],
    "correct_answer": "A",
    "explanation": "漏检是该检出的目标没有检出；误检是把不存在或错误类别检出。"
  },
  {
    "id": 91,
    "type": "single",
    "question_text": "训练深度学习模型时，学习率过大可能导致什么？",
    "options": [
      "A. 损失震荡或难以收敛",
      "B. 验证集指标一定稳定提升",
      "C. 模型一定更快达到最优解",
      "D. 过拟合问题会自动消失"
    ],
    "correct_answer": "A",
    "explanation": "学习率过大会让参数更新步子太大，可能错过最优或震荡。"
  },
  {
    "id": 92,
    "type": "single",
    "question_text": "验证集指标开始变差时提前停止训练的方法称为？",
    "options": [
      "A. 早停",
      "B. 随机初始化",
      "C. 批量归一化",
      "D. 标签编码"
    ],
    "correct_answer": "A",
    "explanation": "早停通过监控验证集表现避免继续过拟合。"
  },
  {
    "id": 93,
    "type": "single",
    "question_text": "Python中创建虚拟环境或Conda环境的主要意义是？",
    "options": [
      "A. 隔离不同项目依赖",
      "B. 让所有项目强制共用同一包版本",
      "C. 自动提升Python代码运行精度",
      "D. 替代requirements或环境记录"
    ],
    "correct_answer": "A",
    "explanation": "环境隔离可以避免不同项目之间包版本冲突。"
  },
  {
    "id": 94,
    "type": "single",
    "question_text": "pip install命令主要用于什么？",
    "options": [
      "A. 安装Python第三方包",
      "B. 卸载Python第三方包",
      "C. 查看已安装包列表",
      "D. 查看第三方包详细信息"
    ],
    "correct_answer": "A",
    "explanation": "pip是Python包安装和管理工具。"
  },
  {
    "id": 95,
    "type": "single",
    "question_text": "在机器学习中，将数据集划分为训练集和测试集的主要目的是什么？",
    "options": [
      "A. 用训练集建立模型，用测试集评估模型在新样本上的表现",
      "B. 让测试集参与每一次参数更新以提高训练速度",
      "C. 只保留测试集，删除训练集以避免过拟合",
      "D. 把所有样本都重复放入训练集以增加数据量"
    ],
    "correct_answer": "A",
    "explanation": "第4章机器学习基础强调，训练集用于模型训练，测试集用于评估模型效果和泛化能力。"
  },
  {
    "id": 96,
    "type": "single",
    "question_text": "机器学习数据预处理中，归一化处理的主要作用是？",
    "options": [
      "A. 把不同量纲或数量级的数据缩放到可比范围内",
      "B. 把所有样本标签统一改成同一个类别",
      "C. 把训练集和测试集合并后再评估模型",
      "D. 把缺失值全部替换成字段名称"
    ],
    "correct_answer": "A",
    "explanation": "归一化是常见数据标准化方法，通常将数值缩放到指定范围，如[0,1]，以减少量纲差异影响。"
  },
  {
    "id": 97,
    "type": "single",
    "question_text": "Hive中的外部表删除后，通常会发生什么？",
    "options": [
      "A. 表元数据删除，外部数据文件通常保留",
      "B. 外部表删除时一定清空HDFS源数据",
      "C. 外部表不能指定已有数据路径",
      "D. 外部表不需要任何元数据"
    ],
    "correct_answer": "A",
    "explanation": "外部表常用于管理已有数据，删除表通常不删除外部路径数据。"
  },
  {
    "id": 98,
    "type": "single",
    "question_text": "Spark DataFrame的特点是？",
    "options": [
      "A. 带有列名和结构信息的分布式数据集",
      "B. 只能表示无结构的二进制文件",
      "C. 只能在单机内存中保存数据",
      "D. 不能执行过滤和分组操作"
    ],
    "correct_answer": "A",
    "explanation": "DataFrame以结构化方式组织分布式数据，适合SQL和分析操作。"
  },
  {
    "id": 99,
    "type": "single",
    "question_text": "Spark Structured Streaming适合处理什么任务？",
    "options": [
      "A. 持续到达的数据流计算",
      "B. 一次性离线历史数据归档",
      "C. 只用于静态维表手工录入",
      "D. 只用于本地单文件排序"
    ],
    "correct_answer": "A",
    "explanation": "Structured Streaming用于流式数据处理。"
  },
  {
    "id": 100,
    "type": "single",
    "question_text": "在生产数据分析中，按日期、产线、班次分组统计属于哪类操作？",
    "options": [
      "A. 分组聚合",
      "B. 模型量化",
      "C. 文本向量化",
      "D. 目标检测标注"
    ],
    "correct_answer": "A",
    "explanation": "分组聚合用于按维度汇总产量、缺陷数、合格率等指标。"
  },
  {
    "id": 101,
    "type": "truefalse",
    "question_text": "本地部署大模型可以降低敏感数据上传外部平台的风险。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "推理在本地完成是本地部署的重要安全价值。"
  },
  {
    "id": 102,
    "type": "truefalse",
    "question_text": "Ollama只能用于训练模型，不能用于运行和管理本地模型。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "Ollama主要用于模型管理与运行。"
  },
  {
    "id": 103,
    "type": "truefalse",
    "question_text": "CUDA版本和显卡驱动匹配是GPU推理环境配置的重要事项。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "部署课件强调驱动与CUDA版本匹配。"
  },
  {
    "id": 104,
    "type": "truefalse",
    "question_text": "RAG要求模型完全不使用外部知识库，只依赖训练参数。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "RAG正是通过检索外部知识增强生成。"
  },
  {
    "id": 105,
    "type": "truefalse",
    "question_text": "Dify智能体中的DSM可以帮助维持多轮对话上下文。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "DSM管理状态、槽位和流程。"
  },
  {
    "id": 106,
    "type": "truefalse",
    "question_text": "规则引擎在复杂多轮动态场景中维护成本通常较低。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "课件指出规则库需持续人工维护，成本较高。"
  },
  {
    "id": 107,
    "type": "truefalse",
    "question_text": "智能体中的工具调用可用于查询知识库、调用API或执行代码。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "工具调用是智能体与外部世界交互的能力。"
  },
  {
    "id": 108,
    "type": "truefalse",
    "question_text": "需求拆解时，只要先选模型，就不需要定义输入输出规范。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "清晰输入输出规范是模块化开发和测试基础。"
  },
  {
    "id": 109,
    "type": "truefalse",
    "question_text": "企业知识库能帮助把分散知识固化为显性知识资产。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "知识传承是知识库融合应用的核心价值之一。"
  },
  {
    "id": 110,
    "type": "truefalse",
    "question_text": "工艺标准、设备手册、质检规范都可以作为行业知识库的重要文档来源。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "课件列举了多类行业文档。"
  },
  {
    "id": 111,
    "type": "truefalse",
    "question_text": "知识库向量索引主要是为了让检索能够基于语义相似度进行。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "向量化支持语义检索。"
  },
  {
    "id": 112,
    "type": "truefalse",
    "question_text": "在知识库问答中，Top-K越大一定越好，不存在噪声风险。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "Top-K过大可能引入无关片段，需要结合场景调优。"
  },
  {
    "id": 113,
    "type": "truefalse",
    "question_text": "Python函数定义中的形参和函数调用时传入的实参是同一个概念。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "形参位于函数定义处，实参位于函数调用处，二者相关但不是同一概念。"
  },
  {
    "id": 114,
    "type": "truefalse",
    "question_text": "监督学习使用成对数据进行学习，即输入数据和对应输出标签组成的数据对。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "监督学习使用已有标注数据，算法通过分析输入与输出之间的关系完成学习。"
  },
  {
    "id": 115,
    "type": "truefalse",
    "question_text": "AI生成公文初稿后，Python可用于批量规范字体、缩进和行距。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "课程案例强调Python负责格式。"
  },
  {
    "id": 116,
    "type": "truefalse",
    "question_text": "AI辅助制作PPT时，越宽泛的提示词通常越容易获得精准业务汇报。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "宽泛提示词容易导致内容空泛、逻辑弱。"
  },
  {
    "id": 117,
    "type": "truefalse",
    "question_text": "Notion文献模板有助于将阅读过程结构化。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "模板包含基本信息、核心问题、方法、创新等字段。"
  },
  {
    "id": 118,
    "type": "truefalse",
    "question_text": "K-Means是典型的监督学习分类算法。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "K-Means是无监督聚类算法。"
  },
  {
    "id": 119,
    "type": "truefalse",
    "question_text": "K-Means聚类结果中的簇标签0、1、2通常没有天然优先级含义。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "簇编号只是区分不同簇。"
  },
  {
    "id": 120,
    "type": "truefalse",
    "question_text": "K-Means的初始中心不会影响最终结果。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "初始中心是K-Means敏感因素。"
  },
  {
    "id": 121,
    "type": "truefalse",
    "question_text": "SSE越小通常说明簇内样本越紧凑。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "误差平方和越小，离散程度越低。"
  },
  {
    "id": 122,
    "type": "truefalse",
    "question_text": "KNN预测时需要计算待预测样本与训练样本之间的距离。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "KNN依赖近邻距离。"
  },
  {
    "id": 123,
    "type": "truefalse",
    "question_text": "KNN完全不受特征尺度影响，因此无需考虑归一化。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "距离计算会受量纲影响。"
  },
  {
    "id": 124,
    "type": "truefalse",
    "question_text": "YOLO属于目标检测算法，可同时输出目标类别和位置。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "YOLO一次预测类别与边界框。"
  },
  {
    "id": 125,
    "type": "truefalse",
    "question_text": "工业缺陷检测中，数据标注质量会直接影响模型效果。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "高质量标注是训练有效检测模型的基础。"
  },
  {
    "id": 126,
    "type": "truefalse",
    "question_text": "CNN适合图像特征提取，RNN/LSTM适合序列数据建模。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "这是深度学习基础模型的典型适配场景。"
  },
  {
    "id": 127,
    "type": "truefalse",
    "question_text": "过拟合意味着模型在新数据上一定表现更好。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "过拟合通常导致泛化下降。"
  },
  {
    "id": 128,
    "type": "truefalse",
    "question_text": "Python虚拟环境有助于隔离不同项目的依赖。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "Conda或venv用于管理依赖环境。"
  },
  {
    "id": 129,
    "type": "truefalse",
    "question_text": "Python脚本适合批量处理重复性数据清洗任务。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "脚本化处理可提高重复任务效率。"
  },
  {
    "id": 130,
    "type": "truefalse",
    "question_text": "HDFS是Hadoop生态中的分布式文件系统。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "HDFS负责分布式存储。"
  },
  {
    "id": 131,
    "type": "truefalse",
    "question_text": "NameNode通常负责保存HDFS中的实际数据块副本。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "实际数据块由DataNode保存，NameNode管理元数据。"
  },
  {
    "id": 132,
    "type": "truefalse",
    "question_text": "MapReduce的核心思想包括Map和Reduce两个主要阶段。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "Map生成中间键值对，Reduce聚合输出。"
  },
  {
    "id": 133,
    "type": "truefalse",
    "question_text": "Hive提供类SQL接口，可降低大数据查询分析门槛。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "Hive以SQL风格语法操作大数据。"
  },
  {
    "id": 134,
    "type": "truefalse",
    "question_text": "Spark只能用于离线批处理，不能做实时处理。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "Spark可用于批处理、SQL和实时数据处理等场景。"
  },
  {
    "id": 135,
    "type": "truefalse",
    "question_text": "Spark SQL可以用于结构化数据查询与统计。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "Spark SQL面向结构化数据分析。"
  },
  {
    "id": 136,
    "type": "truefalse",
    "question_text": "模型评估只看训练集准确率就足够。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "还需验证集、测试集和业务指标评估泛化能力。"
  },
  {
    "id": 137,
    "type": "truefalse",
    "question_text": "质量数据预测模型训练前应进行数据清洗、特征工程和标准化等处理。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "机器学习流程包含清洗、特征工程和预处理。"
  },
  {
    "id": 138,
    "type": "truefalse",
    "question_text": "文档智能检索和结构化分析可辅助文献阅读与报告撰写。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "课程目标包含文献检索、结构化分析和辅助撰写。"
  },
  {
    "id": 139,
    "type": "truefalse",
    "question_text": "智能体与大模型的关系中，大模型通常是能力引擎而不是全部决策系统。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "对",
    "explanation": "课件强调模型提供认知能力，智能体还包含状态、规划、工具等。"
  },
  {
    "id": 140,
    "type": "truefalse",
    "question_text": "企业知识库只适合客服场景，不适合制造、质检或设备运维。",
    "options": [
      "对",
      "错"
    ],
    "correct_answer": "错",
    "explanation": "课件列出智能制造、汽车、医疗、金融等多行业场景。"
  },
  {
    "id": 141,
    "type": "fillblank",
    "question_text": "在Ollama命令行中启动Qwen3-4B模型的命令是：____。",
    "options": null,
    "correct_answer": "ollama run qwen3:4b",
    "explanation": "该命令来自本地部署实操环节。"
  },
  {
    "id": 142,
    "type": "fillblank",
    "question_text": "RAG的中文含义通常是____。",
    "options": null,
    "correct_answer": "检索增强生成",
    "explanation": "RAG通过检索外部知识增强模型回答。"
  },
  {
    "id": 143,
    "type": "fillblank",
    "question_text": "Dify智能体中负责管理对话上下文、状态和槽位的模块简称为____。",
    "options": null,
    "correct_answer": "DSM",
    "explanation": "DSM即对话状态管理。"
  },
  {
    "id": 144,
    "type": "fillblank",
    "question_text": "Dify工作流常见结构包括Input、Planner、Executor、Checker和____。",
    "options": null,
    "correct_answer": "Output",
    "explanation": "Output负责以固定格式返回处理结果。"
  },
  {
    "id": 145,
    "type": "fillblank",
    "question_text": "企业知识库建设中，将文本转换为向量表示的过程称为____。",
    "options": null,
    "correct_answer": "向量化",
    "explanation": "向量化是语义检索和索引构建基础。"
  },
  {
    "id": 146,
    "type": "fillblank",
    "question_text": "知识检索节点中用于控制返回相关片段数量的参数通常叫____。",
    "options": null,
    "correct_answer": "Top-K",
    "explanation": "Top-K决定召回候选片段数量。"
  },
  {
    "id": 147,
    "type": "fillblank",
    "question_text": "Python中导入模块或包常用的关键字是____。",
    "options": null,
    "correct_answer": "import",
    "explanation": "import关键字用于导入模块或包，例如import math。"
  },
  {
    "id": 148,
    "type": "fillblank",
    "question_text": "Python中创建包目录后，常用____文件标识该目录可作为包使用。",
    "options": null,
    "correct_answer": "__init__.py",
    "explanation": "__init__.py是Python包目录中常见的初始化文件，用于标识和组织包。"
  },
  {
    "id": 149,
    "type": "fillblank",
    "question_text": "Python函数调用时，传给形参的具体数据称为____。",
    "options": null,
    "correct_answer": "实参",
    "explanation": "实参是在调用函数时传入的实际数据。"
  },
  {
    "id": 150,
    "type": "fillblank",
    "question_text": "Python函数定义括号中，用于接收调用时传入数据的变量称为____。",
    "options": null,
    "correct_answer": "形参",
    "explanation": "形参写在函数定义处，用来接收实参。"
  },
  {
    "id": 151,
    "type": "fillblank",
    "question_text": "K-Means中，K表示需要划分的____数量。",
    "options": null,
    "correct_answer": "簇",
    "explanation": "K是预设簇数。"
  },
  {
    "id": 152,
    "type": "fillblank",
    "question_text": "K-Means的优化目标通常是最小化样本到簇中心的____。",
    "options": null,
    "correct_answer": "距离平方和",
    "explanation": "即聚类平方和或SSE。"
  },
  {
    "id": 153,
    "type": "fillblank",
    "question_text": "Sklearn中KMeans对象的____属性记录每个样本所属簇标签。",
    "options": null,
    "correct_answer": "labels_",
    "explanation": "labels_保存聚类标签。"
  },
  {
    "id": 154,
    "type": "fillblank",
    "question_text": "K-Means后处理常用SSE评估簇内____程度。",
    "options": null,
    "correct_answer": "离散",
    "explanation": "SSE越小通常簇越紧凑。"
  },
  {
    "id": 155,
    "type": "fillblank",
    "question_text": "KNN中的K表示参与投票或判断的最近邻居____。",
    "options": null,
    "correct_answer": "数量",
    "explanation": "K表示参与分类或回归判断的最近邻居数量。"
  },
  {
    "id": 156,
    "type": "fillblank",
    "question_text": "为避免不同量纲影响KNN距离计算，常进行特征____。",
    "options": null,
    "correct_answer": "归一化",
    "explanation": "归一化使特征尺度更可比。"
  },
  {
    "id": 157,
    "type": "fillblank",
    "question_text": "YOLO是常见的____检测算法。",
    "options": null,
    "correct_answer": "目标",
    "explanation": "YOLO用于检测目标类别与位置。"
  },
  {
    "id": 158,
    "type": "fillblank",
    "question_text": "目标检测评估中，mAP表示____。",
    "options": null,
    "correct_answer": "平均精度均值",
    "explanation": "mAP是目标检测常用综合指标。"
  },
  {
    "id": 159,
    "type": "fillblank",
    "question_text": "CNN中文常译为____神经网络。",
    "options": null,
    "correct_answer": "卷积",
    "explanation": "CNN擅长图像空间特征提取。"
  },
  {
    "id": 160,
    "type": "fillblank",
    "question_text": "模型效果评估中，准确率Accuracy的计算方法是：预测正确的样本数 / ____。",
    "options": null,
    "correct_answer": "样本总数",
    "explanation": "准确率表示分类正确的样本占全部样本的比例，计算公式为Accuracy=预测正确的样本数/样本总数。"
  }
];
