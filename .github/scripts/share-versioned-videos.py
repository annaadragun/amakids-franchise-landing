import hashlib
import os
from pathlib import Path
import re
import shutil
import sys
from urllib.parse import unquote, urlsplit, urlunsplit


VIDEO_ATTRIBUTE = re.compile(
    r"""(?P<prefix>(?<![\w-])(?:src|href)\s*=\s*(?P<quote>["']))"""
    r"""(?P<url>[^"']+\.mp4(?:[?#][^"']*)?)(?P=quote)"""
)

public = Path(sys.argv[1]).resolve()
shared = public / "shared" / "release-videos"
shared.mkdir(parents=True, exist_ok=True)

for version in sorted((public / "versions").iterdir()):
    if not version.is_dir():
        continue
    videos = {}

    for page in version.rglob("*.html"):
        def replace_video(match):
            url = urlsplit(match["url"])
            if url.scheme or url.netloc or url.path.startswith("/"):
                return match[0]
            source = (page.parent / unquote(url.path)).resolve()
            if not source.is_relative_to(version) or not source.is_file():
                return match[0]
            if not source.match("modules/*/videos/*.mp4"):
                return match[0]

            if source not in videos:
                digest = hashlib.sha256(source.read_bytes()).hexdigest()
                destination = shared / f"{digest}.mp4"
                if not destination.exists():
                    shutil.copyfile(source, destination)
                videos[source] = destination

            relative = os.path.relpath(videos[source], page.parent)
            replacement = urlunsplit(("", "", relative, url.query, url.fragment))
            return f'{match["prefix"]}{replacement}{match["quote"]}'

        html = page.read_text(encoding="utf-8")
        updated = VIDEO_ATTRIBUTE.sub(replace_video, html)
        if updated != html:
            page.write_text(updated, encoding="utf-8")

    for source in videos:
        source.unlink()
