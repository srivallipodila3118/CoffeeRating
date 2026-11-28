from flask import Flask, render_template, jsonify
import sqlite3

app = Flask(__name__)

DATABASE = "coffee.db"

coffees = [
    "Cappuccino",
    "Latte",
    "Cold Coffee",
    "Espresso",
    "Mocha",
    "Caramel Macchiato",
    "Americano",
    "Vanilla Latte",
    "Coffee Frappe",
    "Dalgona Coffee",
    "Hazelnut Coffee",
    "Spanish Latte",
    "Affogato",
    "Irish Cream Coffee",
    "South Indian Filter Coffee"
]


def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def initialize_database():
    conn = get_db()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS coffees (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT UNIQUE NOT NULL,
            votes INTEGER DEFAULT 0
        )
    """)

    for coffee in coffees:
        conn.execute(
            "INSERT OR IGNORE INTO coffees (name) VALUES (?)",
            (coffee,)
        )

    conn.commit()
    conn.close()


@app.route("/")
def home():
    conn = get_db()
    coffee_list = conn.execute(
        "SELECT * FROM coffees ORDER BY votes DESC"
    ).fetchall()
    conn.close()

    return render_template("index.html", coffees=coffee_list)


@app.route("/vote/<int:coffee_id>", methods=["POST"])
def vote(coffee_id):
    conn = get_db()

    cursor = conn.execute(
        "UPDATE coffees SET votes = votes + 1 WHERE id = ?",
        (coffee_id,)
    )

    conn.commit()

    if cursor.rowcount == 0:
        conn.close()
        return jsonify({"error": "Coffee not found"}), 404

    result = conn.execute(
        "SELECT votes FROM coffees WHERE id = ?",
        (coffee_id,)
    ).fetchone()

    conn.close()

    return jsonify({"votes": result["votes"]})

initialize_database()

if __name__ == "__main__":
    app.run(debug=True)