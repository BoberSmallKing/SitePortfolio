import json, os
from datetime import datetime
from flask import Flask, render_template, request, jsonify, flash

app = Flask(__name__)
app.secret_key = "change-me"

DATA = os.path.join(app.root_path, "data")
def load(name):
    with open(os.path.join(DATA, name), encoding="utf-8") as f:
        return json.load(f)

@app.route("/")
def index():
    return render_template(
        "index.html",
        projects=load("projects.json"),
        testimonials=load("testimonials.json"),
        year=datetime.now().year,
    )

@app.post("/api/contact")
def contact():
    payload = {
        "name": request.form.get("name", "").strip(),
        "email": request.form.get("email", "").strip(),
        "message": request.form.get("message", "").strip(),
        "ts": datetime.now().isoformat(),
    }
    if not payload["email"] or not payload["message"]:
        flash("Заполните e-mail и сообщение.", "error")
        return jsonify({"ok": False}), 400
    # TODO: отправить на почту / в Telegram-бота / в БД
    with open(os.path.join(DATA, "leads.jsonl"), "a", encoding="utf-8") as f:
        f.write(json.dumps(payload, ensure_ascii=False) + "\n")
    flash("Спасибо! Я отвечу в течение дня.", "success")
    return jsonify({"ok": True})

if __name__ == "__main__":
    app.run(debug=True)