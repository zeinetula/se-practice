#!/usr/bin/env python3
"""
deploy.py - upload site/ to InfinityFree htdocs/ over FTP.

    python deploy.py                 # from inside tsis-01/

It asks for the FTP host, user name and password (the password is typed hidden and never saved).
Find them in the InfinityFree client area -> your account -> "FTP Details".
Skips README.md, AGENTS.md, .gitignore and the message files in data/.
Standard library only.
"""
import ftplib
import getpass
import os
import sys

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site")
SKIP_FILES = {"README.md", "AGENTS.md", ".gitignore"}
SKIP_PATHS = {"data/messages.log", "data/rate.json"}
REMOTE_ROOT = "htdocs"


class WrongLogin(Exception):
    pass


def connect(host, user, password):
    """Log in with TLS; fall back to plain FTP only if TLS itself fails, never on a wrong password."""
    try:
        ftp = ftplib.FTP_TLS(host, timeout=30)
        ftp.login(user, password)
        ftp.prot_p()
        print("Connected with TLS.")
    except ftplib.error_perm as e:
        if str(e).startswith("530"):
            raise WrongLogin(str(e))
        print("TLS refused (%s), using plain FTP." % e)
        ftp = ftplib.FTP(host, timeout=30)
        ftp.login(user, password)
    except (OSError, EOFError) as e:
        print("TLS not available (%s), using plain FTP." % e)
        ftp = ftplib.FTP(host, timeout=30)
        ftp.login(user, password)
    ftp.set_pasv(True)
    return ftp


def ensure_dir(ftp, path):
    try:
        ftp.mkd(path)
    except ftplib.error_perm:
        pass  # already there


def main():
    host = input("FTP host [ftpupload.net]: ").strip() or "ftpupload.net"
    user = input("FTP user (if0_...): ").strip()
    if not user:
        sys.exit("The FTP user is needed.")
    ftp = None
    for attempt in range(3):
        # Pasting into a hidden prompt: right-click or Ctrl+Shift+V; nothing is shown, that is normal.
        password = getpass.getpass("FTP password (hidden, paste with right-click): ").strip()
        if not password:
            print("Empty password: the paste did not arrive. Try right-click to paste.")
            continue
        try:
            ftp = connect(host, user, password)
            break
        except WrongLogin:
            print("Wrong user or password (530). Copy it again from FTP Details (eye icon).")
    if ftp is None:
        sys.exit("Could not log in after 3 tries.")
    count = 0
    for here, dirs, files in os.walk(SITE):
        dirs[:] = [d for d in dirs if not d.startswith(".git")]
        rel_dir = os.path.relpath(here, SITE).replace(os.sep, "/")
        remote_dir = REMOTE_ROOT if rel_dir == "." else REMOTE_ROOT + "/" + rel_dir
        ensure_dir(ftp, remote_dir)
        for name in sorted(files):
            rel = name if rel_dir == "." else rel_dir + "/" + name
            if name in SKIP_FILES or rel in SKIP_PATHS:
                continue
            with open(os.path.join(here, name), "rb") as fh:
                ftp.storbinary("STOR " + remote_dir + "/" + name, fh)
            count += 1
            print("  uploaded", rel)
    ftp.quit()
    print("Done: %d files in %s/." % (count, REMOTE_ROOT))


if __name__ == "__main__":
    main()
