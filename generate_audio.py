#!/usr/bin/env python3
"""Generate studio-quality neural voice MP3 clips for Calm Speech Studio using edge-tts."""

import asyncio
import hashlib
import json
import re
from pathlib import Path
import edge_tts

VOICE = "en-US-AvaMultilingualNeural"
OUT_DIR = Path(__file__).parent / "audio_hd"

PHRASES = [
    # Warm-up & test
    "D! D says duh, like duck.",
    "G! G says guh, like goat.",
    "Date, gate. Remove. Zip, zoo, buzz.",

    # Tab 1: D & G Minimal Pairs (all 42 words; "lead" uses "led")
    "date", "gate", "down", "gown", "doe", "go", "dig", "gig", "dot", "got",
    "dust", "gust", "deer", "gear", "dill", "gill", "dull", "gull", "dame", "game",
    "daze", "gaze", "bud", "bug", "mud", "mug", "bed", "beg", "led", "leg",
    "rid", "rig", "bad", "bag", "bid", "big", "did", "sad", "sag", "dud", "dug",

    # Tab 2: l / t / f Sorter (24 words)
    "l... leaf", "l... lamp", "l... lion", "l... lake",
    "l... lemon", "l... ladder", "l... ladybug", "l... log",
    "t... top", "t... tent", "t... turtle", "t... tap",
    "t... tiger", "t... train", "t... table", "t... toast",
    "f... fish", "f... fan", "f... frog", "f... feather",
    "f... fox", "f... fork", "f... flower", "f... firefly",

    # Tab 3: Word Fixer Prompts (12)
    "Get out the ads!",
    "Zombies should end up at night",
    "Can be brokable",
    "Saying I hate it while smiling at a tricky story",
    "Saying I don't get angry, I get sad after breaking a toy",
    "The thing that makes bread hot and crunchy",
    "Make the sound go up more louder!",
    "The paper got pulled into two pieces",
    "I un-remembered where my backpack is",
    "Saying I'm fine while stomping feet after losing a game",
    "Saying This is boring while staring at a hard puzzle",
    "Saying Go away while covering ears during a loud noise",

    # Tab 3: Word Fixer Targets (12)
    "Remove",
    "Zombies come out at night",
    "Breakable",
    "It feels tricky right now",
    "Frustrated or mad about the broken toy",
    "Toaster",
    "Turn up the volume",
    "Tore",
    "Forgot",
    "Disappointed about losing",
    "Stuck and needing a hint",
    "Overwhelmed by the loud noise",

    # Tab 4: /z/ vs /j/ Ladder Words
    "zip", "zoo", "buzz", "zoom", "fizz", "zebra", "zero",
    "zigzag", "puzzle", "cozy", "music", "jazz", "cheese",
    "jump", "June", "budge",

    # New Phonics th/f, L-sound & Forward Blending
    "three", "free", "thin", "fin", "thought", "fought", "bath", "laugh", "mouth", "mouse",
    "lll", "la", "lee", "leaf", "lion", "lamp", "ball", "bell",
    "shhh", "she", "shield", "ssss", "saaa", "sat", "ffff", "fiii", "suuu", "sun", "llll", "laaa", "mmmm", "maaa", "mat",

    # New Grammar Repair & Auditory Highlighting (Looked vs Is) & Starters
    "That hero is more stronger!", "stronger",
    "What did it said?", "What did it say?",
    "He goed to the cave", "He went to the cave",
    "Does the shrimp keychain LOOK real, or IS it real?", "It only LOOKS real",
    "Does the toy shark LOOK scary, or IS it dangerous?", "It only LOOKS scary",
    "Does the cloud LOOK like a dragon, or IS it a real dragon?", "It only LOOKS like a dragon",
    "Did he SAY he was done, or IS he actually finished?", "Check if he IS finished",
    "Because...", "The word means...", "It sounds like...",

    # Suggestion 1: r/l, p/f & b/v, Short vs Long Vowels, Crisp Endings
    "right", "light", "rock", "lock", "pray", "play", "grass", "glass", "road", "load",
    "pan", "fan", "pine", "fine", "berry", "very", "boat", "vote", "best", "vest",
    "sheep", "ship", "seat", "sit", "beat", "bit", "pen",
    "fast", "desk", "milk", "cold", "hand", "belt",

    # Suggestion 2: Natural English Swaps, Articles, Plurals, Irregular Past & Prepositions
    "Open the light, please!", "Turn on the light",
    "Close the TV now", "Turn off the TV",
    "I need to eat my medicine", "Take my medicine",
    "He plays the game very well!", "He is good at the game",
    "I saw big dog at the park", "I saw a big dog",
    "I ate three cookie", "I ate three cookies",
    "I want a apple", "I want an apple",
    "He buyed a new game", "He bought a new game",
    "Did you went to school?", "Did you go to school?",
    "She falled down on the grass", "She fell down",
    "The cat is inside the box. Which sentence is right?", "The cat is in the box",
    "The book is sitting on top of the desk. Which sentence is right?", "The book is on the desk",

    # Suggestion 3: Phrase Scooping, Big-Word Syllables, Micro-Stories & Starters
    "The little fox jumped over the big log.",
    "A calm bee flew past the bright flower.",
    "My friend and I walked home after school.",
    "The fast train zoomed through the dark tunnel.",
    "She put on her warm coat in the rain.",
    "dinosaur", "understand", "adventure", "important", "together", "wonderful", "caterpillar", "exciting",
    "Leo found a fuzzy spider on his desk. It looked very real and had eight long legs. When he tapped it, he laughed because it was a plastic toy.",
    "Mina checked her backpack for her house key, but it was not there. Next, she looked inside her coat pocket and found only a coin. Finally, she lifted the blue mat and spotted the shiny key.",
    "The class planned to play soccer on the field after lunch. Right before the bell rang, heavy rain started tapping on the windows. Everyone stayed inside and built a giant block castle instead.",
    "Sam stacked twenty wooden blocks into a tall tower. He was very careful and did not rush. Then his puppy wagged its tail, bumped the table, and the whole tower tumbled down.",
    "Because the story says...", "I noticed that...",

    # Grade 1 Silent Letters
    "know", "knee", "write", "wrap", "night", "climb", "thumb",

    # Grade 1 Connectors
    "It rained, blank, we stayed inside.", "It rained, so we stayed inside.",
    "We stayed inside, blank, it rained.", "We stayed inside because it rained.",
    "I like dogs, blank, my sister likes cats.", "I like dogs, but my sister likes cats.",
    "I put on my shoes, blank, walked outside.", "I put on my shoes and walked outside.",

    # Grade 1 Ask for Help (Self-Advocacy)
    "The teacher talked a little too fast. What can you say?", "Can you say that slower, please?",
    "You see a brand-new word in your book. What can you ask?", "What does this word mean?",
    "You mixed up a word and want another turn. What can you say?", "Wait—let me try again!",
    "A question feels tricky right now. What can you ask Teacher Ezra?", "Can I have a little hint?",

    # Grade 1 Homophones
    "I can see a big blue whale! Which word means using your eyes?", "see",
    "The fish swims in the sea. Which word means the ocean?", "sea",
    "I have two red apples. Which word is the number 2?", "two",
    "Can I come too? Which word means also?", "too",
    "Listen! Can you hear the bird? Which word has ear inside it?", "hear",
    "Come sit right here! Which word means in this place?", "here",

    # Grade 1 Word Linking
    "an apple", "pick it up", "turn it off", "put it on", "look at it", "come in",

    # Grade 1 Voice Melody
    "Are you ready?", "Do you like dogs?", "Where is my dog?", "What is that?",
    "I want the RED ball.", "HE has my hat!",

    # Elkonin Sound Boxes, Heart Words & Glue Blends
    "rain", "duck", "stop",
    "said", "was", "they", "what", "could", "friend", "come", "have",
    "blue", "green", "smile", "clap",

    # Grade 1 Morphological Word Parts
    "Yesterday, the frog did a jump. Which word means it happened yesterday?", "jumped",
    "You see two cats, not just one. Which word means more than one?", "cats",
    "Flip happy to mean not happy. Which word means not happy?", "unhappy",
    "The train is more fast than the bus. Which word is right?", "faster",
    "Right now, she is in the middle of a game. Which word means right now?", "playing",
    "A friend who is full of help is what?", "helpful",

    # Magic-E, Word Ladders & Bossy-R
    "cap", "cape", "kit", "kite", "hop", "hope", "cub", "cube", "tape",
    "cat", "hat", "hot", "shop", "rug", "run", "fit",
    "car", "star", "fork", "corn", "bird", "her", "surf", "turn",

    # Pronouns
    "Mina dropped her pencil. Blank picked it up.", "She picked it up.",
    "Leo kicked the soccer ball. Blank scored a goal!", "He scored a goal!",
    "Sam and Mina ran fast. Blank won the race!", "They won the race!",
    "The puppy wagged its tail. Blank was very happy!", "It was very happy!",

    # Punctuation Voices (. ? !)
    "The dog ran.", "The dog ran?", "The dog ran!",
    "We got a puppy.", "We got a puppy?", "We got a puppy!",
    "It is snowing.", "It is snowing?", "It is snowing!",
    "You found the key.", "You found the key?", "You found the key!",

    # Clue Detective (Inferencing)
    "Sam put on his raincoat and grabbed an umbrella. What is the weather like?", "It is raining outside",
    "Mina blew out seven candles on a cake while everyone clapped. What day is it?", "It is her birthday",
    "Leo shivered, put on mittens, and saw white flakes falling. What is the weather?", "It is cold and snowy",
    "The puppy ran to its empty bowl and barked softly. What does it want?", "The puppy is hungry",

    # What Would You Say? (Pragmatics)
    "Your friend dropped their puzzle and looks upset. What could you say?", "I can help you pick it up!",
    "A new classmate is sitting alone at lunch. What could you say?", "Do you want to sit with me?",
    "You accidentally bumped your friend's block tower. What could you say?", "I'm sorry! Let's rebuild it together.",
    "Your friend drew a cool dragon picture and shows you. What could you say?", "I really like your dragon!",

    # Semantic Word Maps
    "An animal (amphibian)", "Green, smooth skin, long back legs", "Hops, swims, and catches bugs", "Near a pond or lily pad",
    "A vehicle (transportation)", "Long linked cars on metal tracks", "Carries people and zooms fast", "At a train station or tunnel",
    "Weather", "Wet drops falling from gray clouds", "Waters plants and makes puddles", "Outside in the sky",
    "A school bag", "Two straps, pockets, and a zipper", "Holds books, pencils, and lunch", "On your back at school",

    # 2-Step Following Directions
    "First tap the fish, then tap the star.",
    "First tap the sun, then tap the dog.",
    "Before you tap the star, tap the dog.",
    "Tap the fish, and after that tap the sun.",
    "Before you tap the fish, tap the star.",
    # Tab 2: l / t / f Sorter (word-only so the letter name is never given away!)
    "lake", "lemon", "ladder", "ladybug", "log",
    "top", "tent", "turtle", "tap", "tiger", "table", "toast",
    "fan", "feather", "fox", "flower", "firefly",

    # WH-Questions
    "At noon, Mina ate pizza at the park. Who ate the pizza?", "Mina",
    "At noon, Mina ate pizza at the park. Where did she eat?", "At the park",
    "After school, Leo rode his bike home. When did he ride?", "After school",
    "Sam wore boots because it was muddy. Why did he wear boots?", "Because it was muddy",

    # Word Shades
    "That whale is very, very big! Pick one strong word.", "huge",
    "The little ant is very, very small! Pick one strong word.", "tiny",
    "Talk super quietly in the library! Pick one exact word.", "whisper",
    "The snow is very, very cold! Pick one strong word.", "freezing",

    # 2-Person Mini-Dialogues
    "Look over there! What animal do you see?",
    "I see a tiny green frog in the glass tank!",
    "Is it jumping right now?",
    "Yes! It just hopped onto the big rock!",
    "Are you ready to write your story?",
    "Wait—I cannot find my yellow pencil.",
    "Did you look inside your backpack?",
    "Oh! Here it is, right under my book!",
    "Oh no, it started raining outside.",
    "That is okay! We can play inside instead.",
    "What game do you want to play first?",
    "Let us build a huge castle with blocks!",
    "How does this puzzle feel right now?",
    "It feels a little tricky. Can I have a hint?",
    "Of course! Try matching the blue corner piece.",
    "Aha! That fits! Thank you, Teacher Ezra!",

    # Rhymes & Sentence Builder
    "cake", "mop", "king", "ring",
    "The small frog jumped.",
    "My dog likes red balls.",
    "Mina ate a sweet apple.",
    "The fast train went home.",
    "We play at the park.",
]


def make_filename(text: str, speed_tag: str = "norm") -> str:
    slug = re.sub(r"[^a-z0-9]+", "_", text.lower()).strip("_")[:34]
    short_hash = hashlib.md5(text.encode("utf-8")).hexdigest()[:6]
    return f"{slug}_{short_hash}_{speed_tag}.mp3"


def format_for_tts(text: str) -> str:
    m = re.match(r"^([ltf])\.\.\.\s+(.+)$", text)
    if m:
        return f"{m.group(2)}."
    return text


async def synthesize_one(sem: asyncio.Semaphore, text: str, filename: str, rate_str: str) -> None:
    out_path = OUT_DIR / filename
    if out_path.exists() and out_path.stat().st_size > 1000:
        return
    async with sem:
        tts_text = format_for_tts(text)
        communicate = edge_tts.Communicate(tts_text, VOICE, rate=rate_str)
        await communicate.save(str(out_path))


async def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    unique_phrases = list(dict.fromkeys(PHRASES))
    manifest = {}
    tasks = []
    sem = asyncio.Semaphore(10)

    for t in unique_phrases:
        norm_file = make_filename(t, "norm")
        slow_file = make_filename(t, "slow")
        manifest[t] = {
            "norm": f"audio_hd/{norm_file}",
            "slow": f"audio_hd/{slow_file}",
        }
        tasks.append(synthesize_one(sem, t, norm_file, "-10%"))
        tasks.append(synthesize_one(sem, t, slow_file, "-26%"))

    await asyncio.gather(*tasks)

    manifest_path = OUT_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"Generated {len(unique_phrases)} phrases ({len(tasks)} native HD clips) in {OUT_DIR} using {VOICE}.")


if __name__ == "__main__":
    asyncio.run(main())
