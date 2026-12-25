import urllib.request
import urllib.parse
import re
import json

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
    'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7'
}

def search_youtube_accurate(query):
    url = "https://www.youtube.com/results?search_query=" + urllib.parse.quote(query)
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=10) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
    
    # Extract ytInitialData
    m = re.search(r'var ytInitialData\s*=\s*({.+?});</script>', html)
    if not m:
        m = re.search(r'ytInitialData\s*=\s*({.+?});', html)
    
    videos = []
    if m:
        try:
            data = json.loads(m.group(1))
            contents = data['contents']['twoColumnSearchResultsRenderer']['primaryContents']['sectionListRenderer']['contents']
            for section in contents:
                item_section = section.get('itemSectionRenderer', {})
                for item in item_section.get('contents', []):
                    vr = item.get('videoRenderer')
                    if vr:
                        vid = vr.get('videoId')
                        title = vr.get('title', {}).get('runs', [{}])[0].get('text', '')
                        channel = vr.get('ownerText', {}).get('runs', [{}])[0].get('text', '')
                        duration = vr.get('lengthText', {}).get('simpleText', '')
                        videos.append({
                            'id': vid,
                            'title': title,
                            'channel': channel,
                            'duration': duration,
                            'embed_url': f"https://www.youtube.com/embed/{vid}"
                        })
        except Exception as e:
            print("Parse error:", e)
    return videos[:5]

tests = [
    "dokumenter kujang pajajaran sunda",
    "dokumenter mandau dayak kalimantan",
    "dokumenter badik makassar bugis",
    "dokumenter celurit sakera madura",
    "dokumenter candi borobudur unesco",
    "dokumenter tari saman gayo unesco"
]

for q in tests:
    res = search_youtube_accurate(q)
    print(f"\nQuery: {q}")
    for r in res[:2]:
        print(f"  [{r['id']}] {r['title']} | {r['channel']} ({r['duration']})")
