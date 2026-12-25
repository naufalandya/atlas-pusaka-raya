import urllib.request
import urllib.parse
import re
import json

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
    'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7'
}

def search_youtube(query):
    try:
        url = "https://www.youtube.com/results?search_query=" + urllib.parse.quote(query)
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=10) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
        
        # Look for videoId
        video_ids = re.findall(r'"videoId":"([a-zA-Z0-9_-]{11})"', html)
        titles = re.findall(r'"title":\{"runs":\[\{"text":"([^"]+)"\}\]', html)
        
        # Filter unique valid IDs
        seen = set()
        results = []
        for vid in video_ids:
            if vid not in seen:
                seen.add(vid)
                results.append(vid)
                if len(results) >= 3:
                    break
        
        return results, titles[:3] if titles else []
    except Exception as e:
        print(f"Error searching {query}: {e}")
        return [], []

tests = ["dokumenter keris pusaka unesco", "dokumenter rencong aceh budayasaya", "dokumenter kujang pajajaran sunda"]
for q in tests:
    vids, titles = search_youtube(q)
    print(f"\nQuery: {q}")
    print("Video IDs:", vids)
    print("Titles:", titles)
