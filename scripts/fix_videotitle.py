import re

ts_path = r"D:\Andya\Lomba\budayaHackathon\frontend\src\data\provinceRepresentations.ts"
with open(ts_path, 'r', encoding='utf-8') as f:
    text = f.read()

# Fix unescaped quotes or trailing backslashes inside videoTitle: "..."
def fix_videotitle(match):
    val = match.group(1)
    val = val.rstrip('\\') # remove trailing backslash
    val = val.replace('"', '') # remove internal double quotes
    val = val.replace('\n', ' ').strip()
    return f'videoTitle: "{val}",'

new_text = re.sub(r'videoTitle:\s*\"(.*?)\",', fix_videotitle, text)

with open(ts_path, 'w', encoding='utf-8') as f:
    f.write(new_text)

print("Checked and sanitized videoTitle fields in provinceRepresentations.ts")
