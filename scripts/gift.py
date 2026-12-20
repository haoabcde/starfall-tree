"""Create one offline, tap-to-reveal Christmas card from the included letter scene."""
import argparse
import json
from pathlib import Path

from make import create

ROOT = Path(__file__).resolve().parents[1]


def main():
    cli = argparse.ArgumentParser(description="做一棵点一下才会显示名字的圣诞树")
    cli.add_argument("name", help="点树后出现的名字、昵称或短句，最多 12 字")
    cli.add_argument("-o", "--output", type=Path, default=Path("out/christmas.html"))
    cli.add_argument("--wish", default="", help="树下的祝福语。不要在这里提前写出名字。")
    cli.add_argument("--no-fireworks", action="store_true")
    args = cli.parse_args()
    name = args.name.strip()
    if not name:
        cli.error("请填写一个名字或短句")
    output = args.output
    if output.suffix.lower() != ".html":
        cli.error("文件名需以 .html 结尾")
    try:
        source = ROOT / "examples"
        card = json.loads((source / "letter.json").read_text(encoding="utf-8"))
        card.update(title="送你一棵圣诞树", to="", words=name, wish=args.wish,
                    auto=False, fireworks=not args.no_fireworks)
        html = create(card, (source / "letter.js").read_text(encoding="utf-8"))
        output.parent.mkdir(parents=True, exist_ok=True)
        with output.open("x", encoding="utf-8") as f:
            f.write(html)
    except FileExistsError:
        cli.error("文件已存在，请用 -o 指定新文件名")
    except (ValueError, OSError) as exc:
        cli.error(str(exc))
    print(output)


if __name__ == "__main__":
    main()
