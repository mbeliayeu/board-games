"""Render the supplied booklet into the public guide's local source assets."""

from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory

from PIL import Image

HERE = Path(__file__).resolve().parent
BOOKLET = HERE / "Skyrise_-_Rulebook_-_Booklet.pdf"
GUIDE = HERE.parent / "docs" / "skyrise"
SPLIT_SPREADS = {2, 4, 5, 6}
PAGE_PIXELS = 2000


def main():
    pages = GUIDE / "pages"
    pages.mkdir(exist_ok=True)
    with TemporaryDirectory() as work:
        for index in range(1, 8):
            prefix = Path(work) / "render"
            wide = index in SPLIT_SPREADS or index == 3
            width = PAGE_PIXELS * (2 if wide else 1)
            subprocess.run(
                ["pdftoppm", "-f", str(index), "-l", str(index), "-singlefile",
                 "-scale-to-x", str(width), "-scale-to-y", str(PAGE_PIXELS),
                 "-png", str(BOOKLET), str(prefix)],
                check=True,
            )
            with Image.open(prefix.with_suffix(".png")) as page:
                assert page.size == (width, PAGE_PIXELS)
                if index in SPLIT_SPREADS:
                    for side, left in (("left", 0), ("right", PAGE_PIXELS)):
                        half = page.crop((left, 0, left + PAGE_PIXELS, PAGE_PIXELS))
                        half.save(pages / f"{index}-{side}.webp", quality=86, method=6)
                else:
                    page.save(pages / f"{index}.webp", quality=86, method=6)
    shutil.copyfile(BOOKLET, GUIDE / "skyrise-rulebook-v1.7.pdf")


if __name__ == "__main__":
    main()
