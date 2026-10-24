import json
import os
import glob
import urllib.request
import random
from concurrent.futures import ThreadPoolExecutor

BASE_DIR = '/home/nixarch/.gemini/antigravity/scratch/voyage-ai/apps/web/public/data/destinations'

# Large candidate pool of high quality Unsplash photos by topic
CANDIDATE_PHOTOS = {
    'beach': [
        '1507525428034-b723cf961d3e', '1512343879784-a960bf40e7f2', '1540555700478-4be289fbecef',
        '1510414842594-a61c69b5ae57', '1509233725247-49e657c54213', '1519046904884-53103b34b201',
        '1520250497591-112f2f40a3f4', '1544551763-46a013bb70d5', '1506929562872-bb421503ef21',
        '1515238152791-8216bfdf89a7', '1504567961542-e24d94d9768a'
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
        '1574063413132-355dbfd83e82', '1534567153574-2b12153a87f0'
    ],
    'city': [
        '1503899036084-c55cdd92da26', '1513635269975-59663e0ac1ad', '1534351590666-13e3e96b5017',
        '1516483638261-f4dbaf036963', '1552832230-c0197dd311b5', '1518684079-3c830dcef090',
        '1509316975850-ff9c5deb0cd9', '1502602898657-3e91760cbb34', '1512453979798-5ea266f8880c'
    ],
    'nature': [
        '1506744038136-46273834b3fb', '1470071459604-3b5ec3a7fe05', '1501785888041-af3ef285b470',
        '1472214103451-9374bd1c798e', '1500530855697-b586d89ba3ee', '1441974231531-c6227db76b6e',
        '1473448912268-2022ce9509d8', '1511497584788-8767611136f6'
    ],
    'adventure': [
        '1519681393784-d120267933ba', '1533587851505-d119ee159bd1', '1486870591958-9b9d0d1dda99',
        '1504280390367-361c6d9f38f4', '1526772662000-3f88f10405ff', '1530541930197-ff16ac917b0e'
    ]
}

# Pre-validate all candidate photo IDs
print("Validating candidate photos...")
all_pids = set()
for pids in CANDIDATE_PHOTOS.values():
    all_pids.update(pids)

def check_pid(pid):
    url = f"https://images.unsplash.com/photo-{pid}?w=1200&auto=format&fit=crop"
    try:
        req = urllib.request.Request(url, method='HEAD', headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=4) as resp:
            return pid, resp.status == 200
    except:
        return pid, False

with ThreadPoolExecutor(max_workers=30) as ex:
    valid_pids_map = dict(ex.map(check_pid, all_pids))

VALID_PHOTOS = {}
for cat, pids in CANDIDATE_PHOTOS.items():
    VALID_PHOTOS[cat] = [p for p in pids if valid_pids_map.get(p)]

print("Validated photo counts:", {k: len(v) for k, v in VALID_PHOTOS.items()})

def get_url_for_pid(pid):
    return f"https://images.unsplash.com/photo-{pid}?w=1200&auto=format&fit=crop"

def check_url_live(url):
    if not url or not url.startswith('http'):
        return False
    try:
        req = urllib.request.Request(url, method='HEAD', headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=3) as resp:
            return resp.status == 200
    except:
        return False

# Collect all destination JSON files
dest_files = []
for root, dirs, files in os.walk(BASE_DIR):
    for f in files:
        if f.endswith('.json') and f not in ['destinations-index.json', 'categories.json', 'states.json', 'featured.json', 'index.json', 'all-destinations.json']:
            dest_files.append(os.path.join(root, f))

print(f"Found {len(dest_files)} destination files.")

# Load index
index_path = os.path.join(BASE_DIR, 'destinations-index.json')
with open(index_path) as f:
    index_data = json.load(f)

# Build a lookup for index entries by slug or id
index_by_slug = {d['slug']: d for d in index_data}
index_by_id = {d['id']: d for d in index_data}

file_updates = 0
index_updates = 0

for filepath in dest_files:
    with open(filepath, 'r') as f:
        try:
            data = json.load(f)
        except Exception as e:
            continue
    
    if not isinstance(data, dict):
        continue

    cat = (data.get('category') or 'nature').lower()
    if cat not in VALID_PHOTOS:
        cat = 'nature'
    
    pool = VALID_PHOTOS[cat]
    if not pool:
        pool = VALID_PHOTOS['nature']
    
    modified = False
    
    # Check coverImage
    cover = data.get('coverImage')
    if not cover or not check_url_live(cover):
        # Assign deterministic photo based on slug hash
        slug = data.get('slug', os.path.basename(filepath))
        idx = hash(slug) % len(pool)
        new_cover = get_url_for_pid(pool[idx])
        data['coverImage'] = new_cover
        modified = True

    # Check galleryImages
    gallery = data.get('galleryImages') or []
    valid_gallery = []
    for g_url in gallery:
        if check_url_live(g_url):
            valid_gallery.append(g_url)
    
    if len(valid_gallery) < 3:
        slug = data.get('slug', os.path.basename(filepath))
        for offset in range(1, 4):
            idx = (hash(slug) + offset) % len(pool)
            pid_url = get_url_for_pid(pool[idx])
            if pid_url not in valid_gallery and pid_url != data['coverImage']:
                valid_gallery.append(pid_url)
        data['galleryImages'] = valid_gallery
        modified = True
    
    if modified:
        with open(filepath, 'w') as f:
            json.dump(data, f, indent=2)
        file_updates += 1

    # Update index entry if present
    slug = data.get('slug')
    idx_entry = index_by_slug.get(slug) or index_by_id.get(data.get('id'))
    if idx_entry:
        if idx_entry.get('coverImage') != data['coverImage']:
            idx_entry['coverImage'] = data['coverImage']
            index_updates += 1

# Also check any remaining items in index_data directly
for idx_entry in index_data:
    cov = idx_entry.get('coverImage')
    if not cov or not check_url_live(cov):
        cat = (idx_entry.get('category') or 'nature').lower()
        pool = VALID_PHOTOS.get(cat, VALID_PHOTOS['nature'])
        slug = idx_entry.get('slug', idx_entry.get('id', ''))
        idx = hash(slug) % len(pool)
        idx_entry['coverImage'] = get_url_for_pid(pool[idx])
        index_updates += 1

# Save updated destinations-index.json
with open(index_path, 'w') as f:
    json.dump(index_data, f, indent=2)

print(f"Updated {file_updates} individual JSON files and {index_updates} index entries.")
