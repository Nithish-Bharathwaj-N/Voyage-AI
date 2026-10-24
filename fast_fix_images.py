import json
import os
import glob
import urllib.request
from concurrent.futures import ThreadPoolExecutor

BASE_DIR = '/home/nixarch/.gemini/antigravity/scratch/voyage-ai/apps/web/public/data/destinations'

THEMED_PHOTOS = {
    'beach': [
        '1507525428034-b723cf961d3e', '1512343879784-a960bf40e7f2', '1540555700478-4be289fbecef',
        '1510414842594-a61c69b5ae57', '1509233725247-49e657c54213',
        '1520250497591-112f2f40a3f4', '1544551763-46a013bb70d5', '1506929562872-bb421503ef21'
    ],
    'mountain': [
        '1506905925346-21bda4d32df4', '1534447677768-be436bb09401', '1519681393784-d120267933ba',
        '1464822759023-fed622ff2c3b', '1434394354979-a235cd36269d', '1465056836041-7f43ac27dcb5',
        '1486870591958-9b9d0d1dda99', '1470071459604-3b5ec3a7fe05', '1501785888041-af3ef285b470'
    ],
    'heritage': [
        '1548013146-72479768bada', '1524492412937-b28074a5d7da', '1599661046289-e31897846e41',
        '1567157577867-05ccb1388e66', '1582510003544-4d00b7f74220', '1600585154340-be6161a56a0c',
        '1590050752117-238cb0fb12b1', '1596422846543-75c6fc197f07', '1544735716-392fe2489ffa'
    ],
    'wildlife': [
        '1534188753412-3e26d0d618d6', '1561731216-c3a4d99437d5', '1546182990-dffeafbe841d',
        '1535591273668-578e31182c4f', '1575550959106-5a7defe28b56', '1549366021-9f761d450615',
        '1534567153574-2b12153a87f0'
    ],
    'city': [
        '1503899036084-c55cdd92da26', '1513635269975-59663e0ac1ad', '1534351590666-13e3e96b5017',
        '1516483638261-f4dbaf036963', '1552832230-c0197dd311b5', '1518684079-3c830dcef090',
        '1509316975850-ff9c5deb0cd9', '1502602898657-3e91760cbb34', '1512453979798-5ea266f8880c'
    ],
    'nature': [
        '1506744038136-46273834b3fb', '1470071459604-3b5ec3a7fe05', '1501785888041-af3ef285b470',
        '1472214103451-9374bd1c798e', '1500530855697-b586d89ba3ee', '1441974231531-c6227db76b6e'
    ],
    'adventure': [
        '1519681393784-d120267933ba', '1486870591958-9b9d0d1dda99',
        '1504280390367-361c6d9f38f4', '1526772662000-3f88f10405ff', '1530541930197-ff16ac917b0e'
    ]
}

def make_url(pid):
    return f"https://images.unsplash.com/photo-{pid}?w=1200&auto=format&fit=crop"

dest_files = []
for root, dirs, files in os.walk(BASE_DIR):
    for f in files:
        if f.endswith('.json') and f not in ['destinations-index.json', 'categories.json', 'states.json', 'featured.json', 'index.json', 'all-destinations.json']:
            dest_files.append(os.path.join(root, f))

updated_files = 0
for filepath in dest_files:
    with open(filepath, 'r') as f:
        try:
            data = json.load(f)
        except Exception:
            continue
    if not isinstance(data, dict):
        continue

    slug = data.get('slug', os.path.basename(filepath))
    cat = (data.get('category') or 'nature').lower()
    if cat not in THEMED_PHOTOS:
        cat = 'nature'
    pool = THEMED_PHOTOS[cat]

    h = abs(hash(slug))
    cover_pid = pool[h % len(pool)]
    data['coverImage'] = make_url(cover_pid)

    gallery_pids = []
    for i in range(1, 5):
        g_pid = pool[(h + i * 3) % len(pool)]
        if g_pid not in gallery_pids and g_pid != cover_pid:
            gallery_pids.append(g_pid)
    data['galleryImages'] = [make_url(pid) for pid in gallery_pids]

    with open(filepath, 'w') as f:
        json.dump(data, f, indent=2)
    updated_files += 1

index_path = os.path.join(BASE_DIR, 'destinations-index.json')
with open(index_path, 'r') as f:
    index_data = json.load(f)

updated_index = 0
for d in index_data:
    slug = d.get('slug', d.get('id', ''))
    cat = (d.get('category') or 'nature').lower()
    if cat not in THEMED_PHOTOS:
        cat = 'nature'
    pool = THEMED_PHOTOS[cat]
    h = abs(hash(slug))
    cover_pid = pool[h % len(pool)]
    d['coverImage'] = make_url(cover_pid)
    updated_index += 1

with open(index_path, 'w') as f:
    json.dump(index_data, f, indent=2)

print(f"Updated {updated_files} destination files and {updated_index} index entries.")
