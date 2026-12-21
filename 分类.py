"""仓库和网页共用主题。显式分类优先，未标注时按关键词推断。"""
import re
rules={
'设计':r'设计系统|视觉设计|界面设计|网页设计|平面设计|配色|字体|排版|插画|素材|图标|figma|typography|design system|\b(ui|ux|design)\b',
'AI 与智能体':r'智能体|人工智能|大模型|机器学习|深度学习|提示词|\b(ai|mcp|llm|agents?|rag|gpt)\b',
'教育与课程':r'课程|教学|师训|教材|教育|教案|课件|education',
'产品与商业':r'产品设计|产品经理|产品分析|竞品|商业|市场调研|增长|创业',
'开发工具':r'开发工具|开发框架|编程|调试器|编辑器|前端|后端|debugger|developer',
'安全与逆向':r'逆向|反编译|二进制分析|网络安全|reverse engineering|security',
'数据与科研':r'数据分析|可视化|科研|论文|统计|数据集|arxiv|dataset',
'影音创作':r'视频|音频|动画|剪辑|摄影|配音|video|audio',
'效率与办公':r'自动化|工作流|效率|办公|笔记|知识管理|ppt|excel',
'资源合集':r'awesome[- ]|合集|资源库|导航站|资源目录',
'待分类':r'(?!)'}
def classify(label,context):
    m=re.match('【([^】]+)】',label)
    if m and m[1] in rules:return m[1],label[m.end():].strip()
    for text in (label,context):
        for key,pat in rules.items():
            if re.search(pat,text,re.I):return key,label
    return '待分类',label
