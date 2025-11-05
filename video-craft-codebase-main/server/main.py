from flask import Flask, jsonify, request
from flask_cors import CORS
from youtube_transcript_api import YouTubeTranscriptApi

from mymath import add

app = Flask(__name__)
cors = CORS(app, origins='*')

@app.route("/api/users", methods=['GET'])
def users():
    return jsonify(
        {
            "users": [
                'user1',
                'user2',
                'user3'
            ]
        }
    )
    
@app.route("/api/result", methods=['GET'])
def addition():
    num1 = int(request.args.get('num1', 0))  # Get num1 parameter from request
    num2 = int(request.args.get('num2', 0))  # Get num2 parameter from request
    result = add(num1, num2)
    return jsonify({"result": result})


@app.route("/api/transcripts", methods=['GET'])
def transcripts():
    video_id = str(request.args.get('video_id', 'bINR3bzegaI'))  # Corrected parameter name
    # video_id = 'bINR3bzegaI'
    # return jsonify(video_id)
    try:
        transcript_list = YouTubeTranscriptApi.list_transcripts(video_id)
        transcripts_data = []
        for transcript in transcript_list:
            translated_transcript = transcript.fetch()
            if transcript.language_code == 'en':
                transcripts_data.append({
                    "video_id": transcript.video_id,
                    "language": transcript.language,
                    "language_code": transcript.language_code,
                    "is_generated": transcript.is_generated,
                    "transcript_text": translated_transcript
                })
        return jsonify(transcripts_data)
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == "__main__":
    app.run(debug=True, port=8080)
