from flask import Flask, jsonify, request

app = Flask(__name__)

SYSTEMS = [
    {"id": "cardiovascular", "name": "Dolaşım Sistemi"},
    {"id": "respiratory", "name": "Solunum Sistemi"},
    {"id": "nervous", "name": "Sinir Sistemi"},
    {"id": "musculoskeletal", "name": "İskelet ve Kas Sistemi"},
]

ORGANS = [
    {
        "id": "heart",
        "name": "Kalp",
        "system": "cardiovascular",
        "model": "heart.glb",
        "description": "Kalp, kanı dolaşım sistemine pompalayan organdır.",
        "anatomy_parts": ["right_atrium", "left_atrium", "right_ventricle", "left_ventricle"],
    }
]

@app.get("/api/systems")
def get_systems():
    return jsonify(SYSTEMS)

@app.get("/api/organs")
def get_organs():
    return jsonify(ORGANS)

@app.get("/api/organs/<organ_id>")
def get_organ(organ_id):
    organ = next((o for o in ORGANS if o["id"] == organ_id), None)
    if not organ:
        return jsonify({"error": "Organ not found"}), 404
    return jsonify(organ)

@app.post("/api/body-map/analyze")
def analyze_body_map():
    data = request.get_json(silent=True) or {}
    return jsonify({
        "region": data.get("region"),
        "disclaimer": "Bilgilendirme amaçlıdır; tanı koymaz ve tedavi önermez.",
        "red_flag_check": data.get("region") == "chest_left",
    })

if __name__ == "__main__":
    app.run(debug=True)
