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


def connect(host, user, password):
    try:
        ftp = ftplib.FTP_TLS(host, timeout=30)
        ftp.login(user, password)
        ftp.prot_p()
        print("Connected with TLS.")
    except (ftplib.error_perm, OSError, EOFError) as e:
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
    password = getpass.getpass("FTP password (hidden): ")
    if not user or not password:
        sys.exit("User and password are needed.")
    ftp = connect(host, user, password)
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
