"""Pack a local starfall scene. Python 3 standard library only."""
from pathlib import Path
import json
import argparse
import re

DEFAULTS = {"lettering":"english","title":"岁岁平安","to":"","wish":"明年也一起看雪吧","from":"","theme":"green","music":True,
            "auto": True,"effects":["galaxy"],"words":"","fireworks":False}
MARKER = '<script type="application/json" id="card-data">'
SLOT = '/* starfall-art */'


def validate(data, art):
    if not isinstance(data,dict):
        raise ValueError("用一个 JSON 对象描述贺卡")
    extra=set(data)-set(DEFAULTS)
    if extra and not art:
        raise ValueError(f"需要用 --art 实现这些自定义字段后再打包 {sorted(extra)}")
    card = {**DEFAULTS,**data}
    for key, limit in [('title',8),('to',12),('from',12),('wish',36),('words',12)]:
        if not isinstance(card[key],str) or len(card[key])>limit:
            raise ValueError(f"{key} 请填写不超过 {limit} 个字符的文字，长信可由扩展绘制")
    if card['lettering'] not in ('english','chinese','none'):
        raise ValueError('lettering 请用 english、chinese 或 none')
    if card['theme'] not in ('green','blue','pink'):
        raise ValueError("基础配色为 green、blue、pink，其他用扩展调色")
    if any(type(card[k]) is not bool for k in ('music','auto','fireworks')):
        raise ValueError("music、auto 和 fireworks 使用 true 或 false")
    seq=card['effects']
    if not isinstance(seq,list) or any(k not in ('heart','text','galaxy','custom') for k in seq):
        raise ValueError("effects 是粒子目标数组，烟花用 fireworks，原创造型用 custom 和 --art")
    if 'custom' in seq and not art:
        raise ValueError("custom 需要传入带 point 函数的 --art 文件")
    if any(x==y for x,y in zip(seq,seq[1:])):
        raise ValueError("请合并连续重复的目标")
    if not seq and not card['fireworks'] and not art:
        raise ValueError("请给一个粒子目标、烟花或自编互动")
    return card


def create(data, art=''):
    card=validate(data,art)
    if re.search(r'</script',art,re.I):
        raise ValueError("扩展只能放 JavaScript，不可嵌入 script 结束标签")
    html=(Path(__file__).resolve().parents[1]/'assets'/'tree.html').read_text(encoding='utf-8')
    if html.count(MARKER)!=1 or html.count(SLOT)!=1:
        raise ValueError("缺失模板标记，请使用原始模板")
    before,rest=html.split(MARKER)
    payload=json.dumps(card,ensure_ascii=True,allow_nan=False).replace('<',r'\u003c')
    tail=rest[rest.index('</script>'):].replace(SLOT,art)
    return before+MARKER+payload+tail


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("config",type=Path)
    cli.add_argument("output",type=Path)
    cli.add_argument("--art",type=Path,help="自行编写的离线 JS 扩展，不要传入不可信代码")
    args=cli.parse_args()
    if args.output.suffix.lower()!='.html':
        cli.error("输出文件名要以 .html 结尾")
    try:
        page=create(json.loads(args.config.read_text(encoding='utf-8-sig')),
                    args.art.read_text(encoding='utf-8-sig') if args.art else '')
        with args.output.open('x',encoding='utf-8') as f:
            f.write(page)
    except (ValueError,OSError) as err:
        cli.error(str(err))
    print(args.output)
