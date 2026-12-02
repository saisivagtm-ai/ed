# Builds the demo narration (macOS `say` voices) and the 30-second explainer video (HTML scenes -> Chrome screenshots -> ffmpeg).
# Everything is fictional. Usage: python3 scripts/demo-media.py
import subprocess, os, json, shutil, pathlib
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent.parent
TMP = pathlib.Path("/tmp/zened-media"); shutil.rmtree(TMP, ignore_errors=True); TMP.mkdir(parents=True)
(ROOT / "public/audio").mkdir(parents=True, exist_ok=True); (ROOT / "public/video").mkdir(parents=True, exist_ok=True)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
VOICE = {"en": ("Rishi", 150), "hi": ("Lekha", 150)}

CLIPS = {
 "what": {"en": ["Is Zenroute a courier? No. Is it an aggregator? No.", "It is software that sits on top of your delivery partners.", "It picks the best carrier for each order, tracks every parcel, fixes failed deliveries, and runs your returns.", "This is a demo with fictional data."],
          "hi": ["क्या Zenroute कूरियर है? नहीं। क्या एग्रीगेटर है? नहीं।", "यह सॉफ़्टवेयर है, जो आपके डिलीवरी पार्टनर्स के ऊपर काम करता है।", "हर ऑर्डर के लिए सबसे अच्छा कैरियर चुनता है, हर पार्सल ट्रैक करता है, फेल डिलीवरी सुलझाता है, और आपके रिटर्न चलाता है।", "यह काल्पनिक डेटा वाला डेमो है।"]},
 "veer": {"en": ["Veer is the voice A I of Zenroute.", "When a delivery fails, Veer calls your customer in Hindi or English, finds out when they will be home, and asks the carrier to try again.", "It can also confirm cash on delivery orders. All numbers in this demo are made up."],
          "hi": ["वीर Zenroute का वॉइस ए-आई है।", "डिलीवरी फेल हो जाए, तो वीर ग्राहक को हिंदी या अंग्रेज़ी में कॉल करता है, पूछता है कि वे घर पर कब होंगे, और कैरियर से दोबारा कोशिश करवाता है।", "यह कैश ऑन डिलीवरी ऑर्डर भी कन्फ़र्म कर सकता है। इस डेमो के सारे आँकड़े गढ़े हुए हैं।"]},
 "nova": {"en": ["Nova is a team of A I agents for your operations. No code needed.", "Pick a situation, like a parcel with no update for thirty six hours.", "Nova follows up with the carrier every day and tells late customers. This is demo content."],
          "hi": ["नोवा आपके ऑपरेशंस के लिए ए-आई एजेंट्स की टीम है। कोडिंग की ज़रूरत नहीं।", "कोई स्थिति चुनिए, जैसे छत्तीस घंटे से अपडेट न आया पार्सल।", "नोवा रोज़ कैरियर से फ़ॉलो-अप करता है और देरी वाले ग्राहकों को बताता है। यह डेमो कंटेंट है।"]},
 "sia": {"en": ["Sia is a support agent for online stores.", "A customer asks where their order is. Sia checks the live carrier feed and answers on WhatsApp, chat, email or voice.", "If it cannot help, a person gets the full chat. This is a fictional demo."],
         "hi": ["सिया ऑनलाइन स्टोर्स के लिए सपोर्ट एजेंट है।", "ग्राहक पूछता है कि ऑर्डर कहाँ है। सिया लाइव कैरियर फ़ीड देखकर WhatsApp, चैट, ईमेल या वॉइस पर जवाब देता है।", "अगर वह मदद न कर सके, तो इंसान को पूरी चैट मिलती है। यह काल्पनिक डेमो है।"]},
}
VIDEO = {
 "en": ["Is Zenroute a courier? No.", "Is it an aggregator? No.", "Zenroute is software that sits on top of your delivery partners.", "You keep the carriers you trust.", "For every order, it picks the best carrier.", "It fixes failed deliveries, and runs your returns.", "In this demo, one brand cut returns by forty one percent.", "Another solved seventy five percent of failed deliveries the same day.", "Six taps. Your own plan."],
 "hi": ["क्या Zenroute कूरियर है? नहीं।", "क्या एग्रीगेटर है? नहीं।", "Zenroute एक सॉफ़्टवेयर है, जो आपके डिलीवरी पार्टनर्स के ऊपर काम करता है।", "जिन कैरियर्स पर भरोसा है, वही रखिए।", "हर ऑर्डर के लिए यह सबसे अच्छा कैरियर चुनता है।", "यह फेल डिलीवरी सुलझाता है, और आपके रिटर्न चलाता है।", "इस डेमो में एक ब्रांड ने रिटर्न इकतालीस प्रतिशत घटाए।", "दूसरे ने पचहत्तर प्रतिशत फेल डिलीवरी उसी दिन सुलझाईं।", "छह टैप। आपका अपना प्लान।"],
}
GROUPS = [(0, 2), (3, 4), (5, 5), (6, 7), (8, 8)]

def run(*a): subprocess.run(a, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
def dur(p): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)]))
def speak(text, lang, out):
    v, r = VOICE[lang]; aiff = TMP / (out.stem + ".aiff")
    run("say", "-v", v, "-r", str(r), "-o", str(aiff), text)
    run("ffmpeg", "-y", "-i", str(aiff), "-ar", "44100", "-ac", "1", str(out.with_suffix(".wav")))
    return out.with_suffix(".wav")
def join(wavs, out_mp3, gap=0.35):
    sil = TMP / "sil.wav"; run("ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", str(gap), str(sil))
    lst = TMP / "list.txt"; lst.write_text("".join(f"file '{w}'\nfile '{sil}'\n" for w in wavs))
    run("ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-c:a", "libmp3lame", "-b:a", "56k", str(out_mp3))

# 1) short narrations
for cid, langs in CLIPS.items():
    for lang, lines in langs.items():
        ws = [speak(t, lang, TMP / f"{cid}-{lang}-{i}") for i, t in enumerate(lines)]
        join(ws, ROOT / f"public/audio/{cid}-{lang}.mp3")

# 2) video narration + scenes
CSS = """*{box-sizing:border-box;margin:0}body{width:1280px;height:720px;overflow:hidden;font-family:'Helvetica Neue','Kohinoor Devanagari','Devanagari Sangam MN',sans-serif;background:#fff;color:#252525}
.bg{position:absolute;inset:0;background:radial-gradient(900px 500px at 85% -10%,#e8f0ff,transparent),#fff}
.wrap{position:absolute;inset:0;padding:56px 72px 150px;display:flex;flex-direction:column;justify-content:center}
h1{font-size:88px;line-height:1.18;font-weight:800}.blue{color:#155fff}.strike{text-decoration:line-through;text-decoration-thickness:6px;text-decoration-color:#f5b400;color:#6e6e6e}
.cap{position:absolute;left:0;right:0;bottom:0;padding:26px 72px;background:rgba(20,30,60,.92);color:#fff;font-size:30px;line-height:1.35;min-height:132px;display:flex;align-items:center}
.row{display:flex;align-items:center;gap:28px}.box{border-radius:28px;padding:30px 36px;font-size:40px;font-weight:700;text-align:center}.arrow{font-size:64px;color:#155fff}
.card{flex:1;background:#fff;border:3px solid #e8f0ff;border-radius:28px;padding:30px;box-shadow:0 12px 30px rgba(21,95,255,.12);font-size:34px;font-weight:700;text-align:center}
.card img{width:140px;height:140px;border-radius:24px;display:block;margin:0 auto 16px}.num{font-size:110px;font-weight:800;color:#155fff;line-height:1}
.tag{position:absolute;top:28px;right:40px;font-size:22px;color:#6e6e6e}"""
def page(inner, cap): return f"<!doctype html><meta charset=utf-8><style>{CSS}</style><div class=bg></div><div class=tag>ZenEd demo · fictional data</div><div class=wrap>{inner}</div><div class=cap>{cap}</div>"
COPY = {"en": dict(brand="Your brand", layer="Zenroute", car="300+ carriers", jobs=["Picks the best carrier", "Fixes failed deliveries", "Runs your returns"], s1="−41% RTO", s1b="Threadly (demo)", s2="75%", s2b="failed deliveries fixed same day (Lumera, demo)", close="6 taps. Your own plan.", sub="ZenEd by Zenroute"),
        "hi": dict(brand="आपका ब्रांड", layer="Zenroute", car="300+ कैरियर्स", jobs=["सबसे अच्छा कैरियर चुनता है", "फेल डिलीवरी सुलझाता है", "आपके रिटर्न चलाता है"], s1="−41% RTO", s1b="Threadly (डेमो)", s2="75%", s2b="फेल डिलीवरी उसी दिन सुलझीं (Lumera, डेमो)", close="6 टैप। आपका अपना प्लान।", sub="ZenEd, Zenroute की ओर से")}
def scenes(c, h):
    img = lambda n: f"file://{ROOT}/public/img/{n}.svg"
    return [
      f"<h1><span class=strike>{h[0]}</span><br><span class=strike>{h[1]}</span><br><span class=blue>{'Neither.' if c['brand']=='Your brand' else 'दोनों नहीं।'}</span></h1>",
      f"<div class=row style='justify-content:center'><div class=box style='background:#e8f0ff'>{c['brand']}</div><div class=arrow>→</div><div class=box style='background:#155fff;color:#fff'>{c['layer']}</div><div class=arrow>→</div><div class=box style='background:#f6f6f6'>{c['car']}</div></div>",
      f"<div class=row style='align-items:stretch'><div class=card><img src='{img('nova')}'>{c['jobs'][0]}</div><div class=card><img src='{img('veer')}'>{c['jobs'][1]}</div><div class=card><img src='{img('sia')}'>{c['jobs'][2]}</div></div>",
      f"<div class=row style='gap:48px'><div class=card style='padding:44px'><div class=num>{c['s1'].split(' ')[0]}</div><div style='font-size:36px;margin-top:14px'>{c['s1b']}</div></div><div class=card style='padding:44px'><div class=num>{c['s2']}</div><div style='font-size:32px;margin-top:14px'>{c['s2b']}</div></div></div>",
      f"<h1 class=blue style='font-size:80px'>{c['close']}</h1><p style='margin-top:30px;font-size:44px;font-weight:700'>{c['sub']}</p>",
    ]
for lang in ("en", "hi"):
    lines = VIDEO[lang]; ws = [speak(t, lang, TMP / f"v-{lang}-{i}") for i, t in enumerate(lines)]
    join(ws, ROOT / f"public/audio/video-{lang}.mp3")
    ds = [dur(w) + 0.35 for w in ws]; segs = []
    for gi, (a, b) in enumerate(GROUPS):
        cap = " ".join(lines[a:b + 1]); html = TMP / f"s-{lang}-{gi}.html"
        html.write_text(page(scenes(COPY[lang], lines)[gi], cap))
        png = TMP / f"s-{lang}-{gi}.png"
        run(CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--screenshot={png}", "--window-size=1280,720", f"file://{html}")
        seg = TMP / f"seg-{lang}-{gi}.mp4"
        run("ffmpeg", "-y", "-loop", "1", "-i", str(png), "-t", f"{sum(ds[a:b+1]):.2f}", "-r", "24", "-vf", "scale=960:540,format=yuv420p", "-c:v", "libx264", "-crf", "30", "-preset", "slow", str(seg)); segs.append(seg)
    lst = TMP / f"v-{lang}.txt"; lst.write_text("".join(f"file '{s}'\n" for s in segs))
    run("ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-i", str(ROOT / f"public/audio/video-{lang}.mp3"), "-c:v", "copy", "-c:a", "aac", "-b:a", "64k", "-shortest", "-movflags", "+faststart", str(ROOT / f"public/video/what-{lang}.mp4"))
    Image.open(TMP / f"s-{lang}-0.png").convert("RGB").resize((960, 540)).save(ROOT / f"public/video/poster-{lang}.webp", quality=70)
    print(lang, "video seconds:", round(sum(ds), 1))
