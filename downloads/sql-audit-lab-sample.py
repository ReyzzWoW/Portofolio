#!/usr/bin/env python3
"""
STUDI KASUS 5: LAB AUDIT KEAMANAN (MITIGASI SQL INJECTION & BRUTE FORCE)
Oleh: Tobar Raihan (XI TKJ 2 - SMKN 1 Tambelang)
"""

import sqlite3
import time

FAILED_ATTEMPTS = {}
MAX_ATTEMPTS = 3

def init_lab_db():
    conn = sqlite3.connect(":memory:")
    cur = conn.cursor()
    cur.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, role TEXT)")
    cur.execute("INSERT INTO users (username, role) VALUES (?, ?)", ("tobar", "netadmin"))
    conn.commit()
    return conn

def safe_login_lookup(conn, client_ip: str, username_input: str):
    if FAILED_ATTEMPTS.get(client_ip, 0) >= MAX_ATTEMPTS:
        return {"status": "BLOCKED", "reason": "Terlalu banyak percobaan login (Rate Limit aktif)"}

    # Parameterized Query (?) mencegah injeksi logika SQL
    cur = conn.cursor()
    cur.execute("SELECT id, username, role FROM users WHERE username = ?", (username_input,))
    user = cur.fetchone()

    if not user:
        FAILED_ATTEMPTS[client_ip] = FAILED_ATTEMPTS.get(client_ip, 0) + 1
        return {"status": "DENIED", "attempts": FAILED_ATTEMPTS[client_ip]}

    FAILED_ATTEMPTS[client_ip] = 0
    return {"status": "OK", "user": user}

if __name__ == "__main__":
    db = init_lab_db()
    for payload in ["' OR '1'='1", "admin' --", "tobar", "tobar"]:
        print(f"[AUDIT] Input={payload!r} -> {safe_login_lookup(db, '192.168.10.15', payload)}")
        time.sleep(0.1)
