
import sqlite3
from datetime import datetime

DATABASE_NAME = "phishguard.db"


def create_table():
    connection = sqlite3.connect(DATABASE_NAME)
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS scan_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            url TEXT NOT NULL,
            prediction TEXT NOT NULL,
            risk TEXT NOT NULL,
            scan_time TEXT NOT NULL
        )
    """)

    connection.commit()
    connection.close()


def save_scan(url, prediction, risk):
    connection = sqlite3.connect(DATABASE_NAME)
    cursor = connection.cursor()

    scan_time = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    cursor.execute("""
        INSERT INTO scan_history (url, prediction, risk, scan_time)
        VALUES (?, ?, ?, ?)
    """, (url, prediction, risk, scan_time))

    connection.commit()
    connection.close()


def get_scan_history():
    connection = sqlite3.connect(DATABASE_NAME)
    cursor = connection.cursor()

    cursor.execute("""
        SELECT id, url, prediction, risk, scan_time
        FROM scan_history
        ORDER BY id DESC
    """)

    records = cursor.fetchall()
    connection.close()

    return records
