import re

ts_path = r"D:\Andya\Lomba\budayaHackathon\frontend\src\data\provinceRepresentations.ts"
with open(ts_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

new_lines = []
for line in lines:
    if "videoTitle:" in line:
        # Extract between videoTitle: and comma or end
        m = re.search(r'videoTitle:\s*[\'"](.*)[\'"],?', line)
        if m:
            raw_val = m.group(1)
            # Remove all backslashes and quotes
            clean_val = re.sub(r'[\"\\\']', '', raw_val).strip()
            new_lines.append(f'    videoTitle: "{clean_val}",\n')
        else:
            new_lines.append(line)
    else:
        new_lines.append(line)

with open(ts_path, 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print("Sanitized all videoTitle lines in provinceRepresentations.ts")
