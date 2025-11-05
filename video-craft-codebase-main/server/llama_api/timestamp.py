# ! pip install replicate

import os
import json
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("REPLICATE_API")
os.environ["REPLICATE_API_TOKEN"] = str(api_key)

# print(api_key)

import replicate

transcriptis_data = '''
[
  {
    "is_generated": true,
    "language": "English (auto-generated)",
    "language_code": "en",
    "transcript_text": [
      {
        "duration": 3.559,
        "start": 10.0,
        "text": "hey figure one what do you see right"
      },
      {
        "duration": 5.6,
        "start": 15.16,
        "text": "now I see a red apple on a plate in the"
      },
      {
        "duration": 5.201,
        "start": 18.439,
        "text": "center of the table a drying rack with"
      },
      {
        "duration": 5.64,
        "start": 20.76,
        "text": "cups and a plate and you standing nearby"
      },
      {
        "duration": 5.28,
        "start": 23.64,
        "text": "with your hand on the table great can I"
      },
      {
        "duration": 2.52,
        "start": 26.4,
        "text": "have something to"
      },
      {
        "duration": 4.28,
        "start": 28.96,
        "text": "eat"
      },
      {
        "duration": 2.36,
        "start": 30.88,
        "text": "sure"
      },
      {
        "duration": 8.159,
        "start": 37.92,
        "text": "thing great can you explain why you did"
      },
      {
        "duration": 4.0,
        "start": 42.079,
        "text": "what you just did while you pick up this"
      },
      {
        "duration": 5.64,
        "start": 47.719,
        "text": "trash on it so I gave you the Apple"
      },
      {
        "duration": 5.72,
        "start": 51.12,
        "text": "because it's the only uh edible item I"
      },
      {
        "duration": 3.481,
        "start": 53.359,
        "text": "could provide you with from the"
      },
      {
        "duration": 3.0,
        "start": 58.92,
        "text": "table"
      },
      {
        "duration": 4.52,
        "start": 62.16,
        "text": "great so based on the scene right now"
      },
      {
        "duration": 4.081,
        "start": 65.199,
        "text": "where do you think the dishes in front"
      },
      {
        "duration": 2.6,
        "start": 66.68,
        "text": "of you go"
      },
      {
        "duration": 5.441,
        "start": 72.439,
        "text": "next the dishes on the table like that"
      },
      {
        "duration": 7.121,
        "start": 75.479,
        "text": "plate and cup are likely to go into the"
      },
      {
        "duration": 4.72,
        "start": 77.88,
        "text": "drying rack next great can you put them"
      },
      {
        "duration": 3.161,
        "start": 84.439,
        "text": "there of"
      },
      {
        "duration": 3.0,
        "start": 88.92,
        "text": "course"
      },
      {
        "duration": 7.389,
        "start": 94.64,
        "text": "[Music]"
      },
      {
        "duration": 3.561,
        "start": 102.759,
        "text": "all right so how do you think you"
      },
      {
        "duration": 5.36,
        "start": 107.439,
        "text": "did I I think I did pretty well the"
      },
      {
        "duration": 3.96,
        "start": 110.759,
        "text": "apple found its new owner the trash is"
      },
      {
        "duration": 3.64,
        "start": 112.799,
        "text": "gone and the table Weare is right where"
      },
      {
        "duration": 7.08,
        "start": 114.719,
        "text": "it"
      },
      {
        "duration": 6.881,
        "start": 116.439,
        "text": "belongs I agree thanks figure one"
      },
      {
        "duration": 4.68,
        "start": 121.799,
        "text": "you're welcome if there's anything else"
      },
      {
        "duration": 3.159,
        "start": 123.32,
        "text": "you need help with just let me"
      },
      {
        "duration": 24.57,
        "start": 127.27,
        "text": "[Music]"
      },
      {
        "duration": 3.0,
        "start": 148.84,
        "text": "know"
      }
    ],
    "video_id": "Sq1QZB5baNw"
  }
]
'''

# Prompts
# pre_prompt = "find where \"welcome\" word is there in the given transcript and give the start time (which is in seconds give in minutes in this format mm:ss) and the welcome word is present"

search_word = "welcome"
pre_prompt = f"search the text fields in the given context below the text field contains the string find the word {search_word} in those text fields and return the start time of the word"
prompt_input = json.loads(transcriptis_data)

# Generate LLM response
output = replicate.run(
    "a16z-infra/llama13b-v2-chat:df7690f1994d94e96ad9d568eac121aecf50684a0b0963b25a41cc40061269e5",  # LLM model
    input={
        "prompt": f"{pre_prompt} {prompt_input} you have to return an decimal value of the time of the given word {search_word} in an word answer",
        "temperature": 0.1,
        "top_p": 0.9,
        "max_length": 128,
        "repetition_penalty": 1,
    },
)


full_response = ""

for item in output:
    full_response += item

print(full_response)
