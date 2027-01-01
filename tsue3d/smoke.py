#!/usr/bin/env python3
"""KAMPUS v0.32.4 smoke test — kampus-app/ statik to'plami to'g'riligini tekshiradi.

Ishlatish:  python3 tsue3d/smoke.py
Chiqish kodi: 0 = SMOKE PASS, 1 = xato.

Tekshiruvlar:
  • HTTP server (python http.server) orqali index.html 200 va lazy data fayllari 200
  • brand/title, DOM id'lar, emoji yo'qligi
  • window.CAMPUS / window.DISTRICTS / window.DISTRICT_ROADS inline JSON parse
  • data/d_*.bin — header'dagi bino soni == meta count; 12 tuman; jami 253 328
  • data/roads.bin — 8 844 yo'l, pointer bytes mos
  • vercel.json (Cache-Control /data must-revalidate, X-Content-Type-Options, CSP
    frame-ancestors → web.telegram.org, api/*.js functions) va api/ fayllar
  • TELEGRAM_BOT_TOKEN hech qayerda qattiq yozilmagan
"""
import json, math, os, re, struct, sys, threading, functools, http.server, socketserver, urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
APP = os.path.abspath(os.path.join(ROOT, '..', 'kampus-app'))
EXPECTED_TOTAL = 253_328
EXPECTED_ROADS = 8_844

errors, checks = [], []

def ok(msg):
    checks.append(msg)
    print('  ✓', msg)

def fail(msg):
    errors.append(msg)
    print('  ✕', msg)

def check(cond, msg):
    (ok if cond else fail)(msg)

html = open(os.path.join(APP, 'index.html'), encoding='utf-8').read()
if not html:
    fail('index.html boʻsh')
    sys.exit(1)

print('== 1) index.html asosiy ==')
check('DIGITAL TWIN v0.32.4' in html, 'brand «DIGITAL TWIN v0.32.4»')
check('<title>KAMPUS · TDIU — Toshkent 3D digital twin</title>' in html, 'title')
check('DIGITAL TWIN v0.15</span>' not in html and 'DIGITAL TWIN v0.14</span>' not in html and 'DIGITAL TWIN v0.7' not in html and 'DIGITAL TWIN v0.11' not in html and 'DIGITAL TWIN v0.12</span>' not in html and 'DIGITAL TWIN v0.13</span>' not in html, 'eski brand yoʻq')

EMOJI = re.compile('['
    '\U0001F300-\U0001FAFF'   # symbols & pictographs, emoticons, etc.
    '\U00002600-\U00002712'   # misc symbols + dingbats (U+2713 ✓ ruxsat)
    '\U00002714-\U00002714'   # heavy check mark
    '\U00002716-\U000027BF'   # ✕ U+2715 ruxsat — qolganlari emoji
    '\U0001F1E6-\U0001F1FF'   # regional indicators
    '\U0000FE00-\U0000FE0F'   # variation selectors
    '\u2705\u274C'            # white heavy check / cross mark
    ']', re.U)
bad_emoji = [m.group(0) for m in EMOJI.finditer(html)]
check(not bad_emoji, f'emoji yoʻq (topildi: {bad_emoji[:5]})')

REQUIRED_IDS = ['hud', 'quiz', 'duel', 'season', 'campus', 'checkin', 'toast',
                'r-mablag', 'r-bilim', 'r-nufuz', 'r-energy', 'hq-lvl',
                'fac-name', 'campus-name', 'queue', 'q-name', 'q-time', 'q-bar',
                'q-text', 'q-opts', 'd-text', 'd-opts', 'd-hp-p', 'd-hp-o',
                'season-list', 'poi-groups', 'checkin-code', 'checkin-go',
                'snd-toggle', 'tour-card', 'tour-name', 'tour-fact', 'tour-meta',
                'tour-step', 'tour-dots', 'tour-next', 'tour-prev', 'tour-close', 'tour-kicker']
missing = [i for i in REQUIRED_IDS if f'id="{i}"' not in html]
check(not missing, f'DOM id\'lar ({len(REQUIRED_IDS)} ta)' + (f' — YETISHMADI: {missing}' if missing else ''))

def inline_json(marker, html_text=html):
    i = html_text.find(marker)
    assert i >= 0, f'marker topilmadi: {marker}'
    j = html_text.find(';</script>', i)
    return json.loads(html_text[i + len(marker):j])

print('== 1b) game (inline) mazmuni ==')
for frag in ['buildChorsu', 'buildTVTower', 'AKADEMIK LITSEYI', 'LMARR', 'hasInterior',
             'SAYR', 'sayrStart', 'sayrUpdate', 'sayrInteract', 'window.TREES',
             'buildHotelUz', 'buildMagicCity', 'buildIceCity', 'muqarnas',
             'buildHumoArena', 'buildTashkentCity', 'arenaRoofTex', 'towerGlassTex',
             'mergeGeos', 'HUMO ARENA', 'TASHKENT CITY',
             'mapPan', 'mapZoom', 'mapReset', 'buildMapCtl', 'MAP_BOUND',
             'buildDoors', 'nearestDoor', 'enterInside', 'exitInside', 'insideBlocked',
             'INSIDE', 'DOORS', 'buildTrafficLights', 'trafficTick', 'TRAFFIC',
             'sayrNavUpdate', 'sayrNavBox', 'sayrSpeed', 'arenaRoofTex',
             'FLOOR_H', 'SNAP_FIXED', 'segIntersect', 'computeCrossings', 'CROSSINGS', 'trimRuns',
             'buildSigns', 'buildSignTextures', 'SIGN',
             'outsetPts', 'ROAD_PATCHES', 'roadPatch',
             'laneArrows', 'PED_N', 'pedLamps', 'GROUND_SHADOWS', 'DYNAMIC_SHADOWS',
             'AVATAR_URL', 'loadCADURL', 'GLTFLoader']:
    check(frag in html, f'game: {frag}')
check("b.campus === 'main'\n    ?" not in html, 'Finance-interior gate olib tashlangan (qaror)')
check(html.count("b.campus === 'main'") >= 2, 'ichki koʻrinish gate main+finance')
check(html.count('withUV') >= 2, 'mergeGeos UV (withUV) mavjud')
check(html.count('mapPan') >= 2, 'mapPan (pan boshqaruvi) mavjud')
check(html.count('sayrNavBox') >= 2, 'sayrNavBox (Sayr HUD) mavjud')
check(html.count('CROSSINGS') >= 2, 'CROSSINGS (haqiqiy kesishmalar) mavjud')
check(html.count('buildSigns') >= 1, "buildSigns (belgilari) mavjud")
check(html.count('outsetPts') >= 1, 'outsetPts (v0.14 bino sokol/karniz) mavjud')
check(html.count('roadPatch') >= 1, 'roadPatch (v0.14 yamoqlar) mavjud')
check(html.count("detail === true") >= 2 or html.count("'classic', true)") + html.count("b.style, true)") >= 2, 'extrudeInto detail chaqiruvlari ≥ 2')
check(html.count('GROUND_SHADOWS') >= 1, 'GROUND_SHADOWS (v0.15 kontakt-soya) mavjud')
check(html.count('pedLamps') >= 1, 'pedLamps (v0.15 piyoda chiroqlari) mavjud')
check(html.count('laneArrows') >= 1, 'laneArrows (v0.15 yoʻlakay strelkalar) mavjud')
avatar_path = os.path.join(APP, 'assets', 'avatar.glb')
check(os.path.exists(avatar_path) and os.path.getsize(avatar_path) > 1_000_000,
      'assets/avatar.glb mavjud (Drive qahramoni, toʻliq hajm)')
if os.path.exists(avatar_path):
    with open(avatar_path, 'rb') as avatar_file:
        avatar_data = avatar_file.read()
    check(avatar_data[:4] == b'glTF', 'avatar.glb valid GLB signature')
    if avatar_data[:4] == b'glTF':
        json_len = struct.unpack_from('<I', avatar_data, 12)[0]
        avatar_json = json.loads(avatar_data[20:20 + json_len])
        check(len(avatar_json.get('meshes', [])) >= 20,
              'avatar GLB contains Fab Creative Character meshes')
        check(len(avatar_json.get('skins', [])) > 0 and len(avatar_json.get('images', [])) > 0,
              'avatar GLB includes skeleton and embedded textures')
anims_path = os.path.join(APP, 'assets', 'avatar-anims.glb')
check(os.path.exists(anims_path) and os.path.getsize(anims_path) > 500_000,
      'assets/avatar-anims.glb mavjud (Fab Basic animatsiyalari)')
if os.path.exists(anims_path):
    with open(anims_path, 'rb') as anims_file:
        anims_data = anims_file.read()
    check(anims_data[:4] == b'glTF', 'avatar-anims.glb valid GLB signature')
    if anims_data[:4] == b'glTF':
        json_len = struct.unpack_from('<I', anims_data, 12)[0]
        anims_json = json.loads(anims_data[20:20 + json_len])
        an = {a.get('name') for a in anims_json.get('animations', [])}
        check({'Walk_Forward', 'Run_Forward'}.issubset(an) and
              any(n in an for n in ('Idle_Relaxed', 'Idle_Breathing')),
              'avatar-anims GLB contains Idle/Walk/Run clips')
check(os.path.exists('tsue3d/vendor/GLTFLoader.js'), 'GLTFLoader vendor mavjud')
check('data-v="sayr"' in html, 'nav: Sayr tugmasi')
check('sayrJoy' in html, 'sayr: joystik DOM')
check('chorsu:        { r: 220' in html, 'LM_FLY chorsu')
check('tv_tower:      { r: 760' in html, 'LM_FLY tv_tower')
check('AudioFX' in html, 'v0.26: WebAudio synth ovoz')
check('TOUR_STOPS' in html and 'startTour' in html, 'v0.26: sayyohat (audio-gid)')
check('serviceWorker' in html and '/sw.js' in html, 'v0.26: SW registratsiyasi')
check('data-v="tour"' in html, 'v0.26: nav Sayyohat tugmasi')
check('manifest.webmanifest' in html, 'v0.26: manifest link')
check('buildCityLights' in html, "v0.27: shahar ko'cha chiroqlari")
check('CITY_LIGHT_N' in html and 'CITY_GLOW_MAT' in html, 'v0.27: CITY_* matlar')
check('BENCH_SET' in html and 'BUSH_SET' in html and 'KIOSK_SET' in html, 'v0.27: furniture setlari')
check('__CAMPUS_ROAD_NEAR' in html, "v0.27: kampus yo'l koridori")
check('buildPoiGrid' in html and 'poi-groups' in html, 'v0.28: barcha 64 POI guruhlangan')
check('buildCityLights' in html and 'otherRoadNear' in html, 'v0.28: chorrahasiz chiroq qatorlari')
check('updateSnow' in html and 'SEASON' in html, 'v0.28: fasllar + qor')
check('P_CROWN_MESH' in html and 'roofProps' in html, 'v0.28: tom detali (antenna/bak/vent)')
check('SAYR.steer' in html, 'v0.28: velosiped ruli modeli')
check('speedFactor' in html and 'YAW_CAP' in html and 'steerComfort' not in html, 'v0.32.4: rul — tezlikka qaramay aniq va yengil javob')
check('along <= step' in html and '_trackLYaw' in html, 'v0.32.4: shina izlari masofa bo‘yicha interpolatsiya')
check('halfDiag' in html and '(lm.rx || 60) + halfDiag' in html, 'v0.32.4: landmark footprint bilan OSM takrorini yashirish')
check('SNOW_LEVEL' in html, 'v0.29: qor to\'planadi (SNOW_LEVEL)')
check('TOUR_LANDMARKS' in html and 'TOUR_N' in html and 'districtOf' in html, 'v0.29: sayyohat 71 stop (landmark + OSM)')
check('tour-progress' in html, 'v0.29: sayyohat ingichka progress chiziq')
check('coverFootprint' in html, 'v0.30: binolar tom qoplamasi kafolatlangan')
check('window.refitPoiPlacement' in html and 'poiFreeAt' in html, 'v0.30: POI joylashuvi refit (yo\'l/bino ustida emas)')
check('poiVariant' in html, 'v0.30: POI variantlar (bir xil emas)')
check('TEX.asphaltSnow' in html or 'asphaltSnow' in html, 'v0.30: qor yo\'llarda ham (slush teksturasi)')
check('updateTracks' in html and 'TRACK_N' in html, 'v0.30: qorda izlar (TRACK ring buffer)')
check('asphaltSnow' in html and 'ClampToEdgeWrapping' in html, 'v0.31: asfalt slush — qoraygan ho\'l qor + chetlarda qor')
check('#efeeea' in html, 'v0.31: kampus binolari neytral (sariq palitra o\'chirildi)')
check('0xfffdf7' in html, 'v0.31: quyosh deyarli neytral (sariq tus yo\'q)')
check('DIGITAL TWIN v0.32.4' in html, 'v0.32.4: brand')
check('POI_CUSTOM' in html and "'poi-0'" in html and "'poi-16'" in html, 'v0.32: har universitet/litsey ALOHIDA (17 custom bino)')
check('keepTexture' in html and 'emissiveMap' in html, 'v0.32: fasad yozuvlari (keepTexture merge)')
check('_signBand' in html, 'v0.32: fasad yozuvi (OSM nomli, canvas)')
check('0xe9dfc8' in html and '0x5f2f36' in html and '0xc4a77e' in html, 'v0.32.1: UWED foto-asosli (krem blok + maroon skirt + rustika)')
check('9e4b3b' in html, 'v0.32.1: litseylar — akademik litsey turi (terrrakota plint)')
check('0.58, s: 0.04' in html or 'DIST_STYLE' in html, 'v0.29: neytral bino palitrasi')

print('== 2) inline JSON bloklari ==')
campus = inline_json('window.CAMPUS = ')
check('campuses' in json.dumps(campus) or 'main' in json.dumps(campus), 'CAMPUS parse + mazmun')

dist = inline_json('window.DISTRICTS = ')
check(set(dist) >= {'meta', 'districts', 'parks', 'trees', 'landmarks', 'pois', 'avenues', 'lamps'}, 'DISTRICTS kalitlari')
check(len(dist['districts']) == 12, '12 tuman')
no_b64 = all('b64' not in v and 'skipped' not in v for v in dist['districts'].values())
check(no_b64, 'inline meta\'da b64/skipped yoʻq (lazy-loading)')
total = sum(v['count'] for v in dist['districts'].values())
check(total == EXPECTED_TOTAL, f'jami bino = {total} (kutilgan {EXPECTED_TOTAL})')
meta_ok = 'ODbL' in dist['meta'].get('source', '')
check(meta_ok, 'meta source ODbL atributsiyasi bilan')
check(len(dist['landmarks']) == 7, '7 landmark (4 eski + chorsu, tv_tower, hotel_uz)')
lm = {x['id']: x for x in dist['landmarks']}
check(lm['chorsu'].get('rx') == 78 and lm['tv_tower'].get('rx') == 95 and lm['hotel_uz'].get('rx') == 105,
      'chorsu/tv_tower/hotel_uz rx radius (bin-skip)')
check(lm['magic_city'].get('rx') == 95 and lm['ice_city'].get('rx') == 80,
      'magic_city/ice_city rx radius (v0.10)')
check(all(lm[k]['x'] is not None and lm[k]['z'] is not None for k in lm), 'barcha landmark koordinatalari')
# Landmark lat/lon va x/z bir-biriga mos bo'lishi shart (proyeksiya drift'i = noto'g'ri joy).
_mlat = dist['meta']['lat0']; _mlon = dist['meta']['lon0']
_klon = 111320.0 * math.cos(math.radians(_mlat))
_proj_err = {}
for k, v in lm.items():
    _ex = (_mlon + v['x'] / _klon)
    _ez = (_mlat - v['z'] / 110574.0)
    _proj_err[k] = round(math.hypot((v['lon'] - _ex) * _klon, (v['lat'] - _ez) * 110574.0), 2)
check(all(e <= 1.0 for e in _proj_err.values()),
      f'landmark x/z <-> lat/lon mosligi <=1 m (xato: {_proj_err})')
# Haqiqiy OSM obyektlari (WGS-84 markaz) — landmark modeli shu yerda turishi shart.
_LM_OSM = {
    'tashkent_city': (41.312068, 69.251947, 30),   # way 878651866 Nest One
    'humo_arena':    (41.307971, 69.251900, 30),   # way 636288920
    'magic_city':    (41.303622, 69.245058, 40),   # way 1054961278
    'ice_city':      (41.296678, 69.247805, 40),   # way 34867570
    'chorsu':        (41.326235, 69.236244, 40),   # way 174498975
    'tv_tower':      (41.345649, 69.284743, 40),   # way 325125766
    'hotel_uz':      (41.311368, 69.282770, 40),   # way 44491343
}
_osm_err = {}
for k, (la, lo, tol) in _LM_OSM.items():
    dn = (_mlat - lm[k]['z'] / 110574.0 - la) * 110574.0
    de = (_mlon + lm[k]['x'] / _klon - lo) * _klon
    _osm_err[k] = round(math.hypot(de, dn), 1)
check(all(_osm_err[k] <= t for k, (_, _, t) in _LM_OSM.items()),
      f'landmark real OSM joyida (xato m: {_osm_err})')
# Aniqlanadigan POI'lar ham haqiqiy OSM obyekti joyida bo'lishi shart.
# (Raqamli maktab/bog'cha, tarmoq restoranlari, park-N — placeholder, bu ro'yxatda YO'Q.)
# Mustaqil manba: OSM obyektining o'zi (way/relation/node) — koordinata Nominatim lookup
# orqali 2027-01-01 da olingan. Bu qiymatlar gen_pois.py dan ko'chirilmagan; yer siljisa,
# test yiqiladi.
#   poi-id: (OSM turi + ID, markaz lat, markaz lon, ruxsat etilgan xato m)
_POI_OSM = {
    'poi-0':  ('way/1501491817',   41.35048, 69.20427, 50),   # O'zMU
    'poi-1':  ('way/1501506144',   41.35325, 69.20516, 50),   # TDTU
    'poi-2':  ('relation/4113356', 41.35817, 69.17703, 50),   # Toshkent tibbiyot akademiyasi
    'poi-3':  ('relation/7390576', 41.27217, 69.20570, 50),   # Nizomiy nomidagi O'zMPU
    'poi-4':  ('way/1507999905',   41.33821, 69.33464, 50),   # Inha universiteti
    'poi-5':  ('node/10168052773', 41.30287, 69.31495, 50),   # IT Park University
    'poi-6':  ('way/130006920',    41.32406, 69.32098, 50),   # UWED
    'poi-7':  ('relation/9585535', 41.30129, 69.27924, 50),   # TDSHU
    'poi-8':  ('relation/1752810', 41.30661, 69.28182, 50),   # WIUT
    'poi-9':  ('way/1031957069',   41.32830, 69.42799, 50),   # AKFA / Central Asian University (264 Milliy bog)
    'poi-10': ('way/341828486',    41.35202, 69.22210, 50),   # Turin politexnika
    'poi-32': ('node/9812702417',  41.28490, 69.26440, 50),   # Besh Qozon (Glinka)
    'poi-33': ('node/13395472959', 41.34760, 69.28522, 50),   # Palov markazi
    'poi-39': ('node/1857704645',  41.31539, 69.26744, 50),   # Mustaqillik maydoni (maydon markazi; metro emas)
    'poi-40': ('way/325125766',    41.34559, 69.28475, 50),   # Toshkent teleminorasi
    'poi-41': ('way/31961842',     41.31878, 69.28511, 50),   # Oloy Bozori
    'poi-42': ('way/32003705',     41.30148, 69.24124, 100),  # O'zbekiston milliy bog'i (poligon markazi)
    'poi-43': ('relation/2529374', 41.34447, 69.31660, 100),  # Botanika bog'i (poligon markazi)
}
_pmap = {p['id']: p for p in dist['pois']}
_poi_err = {}
for pid, (_ref, la, lo, tol) in _POI_OSM.items():
    p = _pmap[pid]
    dn = (_mlat - p['z'] / 110574.0 - la) * 110574.0
    de = (_mlon + p['x'] / _klon - lo) * _klon
    _poi_err[pid] = round(math.hypot(de, dn), 1)
check(all(_poi_err[k] <= t for k, (_, _, _, t) in _POI_OSM.items()),
      f'POI real OSM obyekti markazida (xato m: {_poi_err})')

# Ikkinchi mustaqil manba: Google Maps (2027-01-01, Chrome orqali olingan nuqtalar).
# Yandex Maps bot tekshiruviga yopiq edi. Katta maydonlar (bozor, bog', maydon) uchun
# Google pin kirish nuqtasida bo'ladi — shuning uchun chegara kengroq.
_LM_GM = {  # landmark id: (Google lat, Google lon, tol m)
    'tashkent_city': (41.3120115, 69.2527619, 100),   # Nest One
    'humo_arena':    (41.3077545, 69.2521083, 80),
    'magic_city':    (41.3040548, 69.2446519, 100),
    'ice_city':      (41.2966934, 69.2476620, 80),
    'chorsu':        (41.3267357, 69.2350318, 150),
    'tv_tower':      (41.3458023, 69.2847058, 80),
    'hotel_uz':      (41.3113642, 69.2826782, 80),
}
_lm_gm_err = {}
for k, (la, lo, tol) in _LM_GM.items():
    dn = (_mlat - lm[k]['z'] / 110574.0 - la) * 110574.0
    de = (_mlon + lm[k]['x'] / _klon - lo) * _klon
    _lm_gm_err[k] = round(math.hypot(de, dn), 1)
check(all(_lm_gm_err[k] <= t for k, (_, _, t) in _LM_GM.items()),
      f'landmark Google Maps nuqtasida (xato m: {_lm_gm_err})')
_POI_GM = {  # poi id: (Google lat, Google lon, tol m)
    'poi-0':  (41.3503720, 69.2057274, 150),
    'poi-1':  (41.3525405, 69.2067382, 200),
    'poi-2':  (41.3574180, 69.1760290, 150),
    'poi-4':  (41.3385250, 69.3345300, 100),
    'poi-5':  (41.3031369, 69.3142289, 100),
    'poi-6':  (41.3245987, 69.3217229, 120),
    'poi-7':  (41.3017623, 69.2789644, 100),
    'poi-8':  (41.3069797, 69.2833793, 150),
    'poi-9':  (41.3284744, 69.4282954, 100),
    'poi-10': (41.3507034, 69.2210652, 200),
    'poi-32': (41.2848434, 69.2644052, 50),
    'poi-39': (41.3152564, 69.2666269, 100),
    'poi-40': (41.3458023, 69.2847058, 50),
    'poi-41': (41.3193617, 69.2853387, 100),
    'poi-42': (41.3040132, 69.2409455, 350),
    'poi-43': (41.3448377, 69.3106849, 600),
}
_poi_gm_err = {}
for pid, (la, lo, tol) in _POI_GM.items():
    p = _pmap[pid]
    dn = (_mlat - p['z'] / 110574.0 - la) * 110574.0
    de = (_mlon + p['x'] / _klon - lo) * _klon
    _poi_gm_err[pid] = round(math.hypot(de, dn), 1)
check(all(_poi_gm_err[k] <= t for k, (_, _, t) in _POI_GM.items()),
      f'POI Google Maps nuqtasida (xato m: {_poi_gm_err})')
check(len(dist['parks']) == 20 and len(dist['trees']) == 1879
      and len(dist['pois']) == 64 and len(dist['avenues']) == 10 and len(dist['lamps']) == 1529,
      'parks/trees/pois/avenues/lamps sonlari')

# Sayyohat faktlari (2027-01-01 da manbalar bilan tekshirilgan) — eski xato matnlar
# qaytib kelmasligi va tuzatilganlari joyida turishi kerak.
_BAD_FACTS = ['TDIU bitiruvchilari', '«Metallurg» xokkey', '2016-yilgi IIHF',
              '«Iqtisodiyot tarixi» darsligidagi', 'Gumbaz diametri 32 m', 'Tayanch 85 m',
              'Ochgan 2016', '2022-yilda ochilgan megakompleks']
_bad_found = [x for x in _BAD_FACTS if x in html]
check(not _bad_found, f'sayyohat faktlarida eski xato yoʻq (topildi: {_bad_found})')
_GOOD_FACTS = ['Ochilgan 2019', '2021-yil 1-iyunda ochilgan', 'Gumbaz diametri ~86 m',
               'Oyoqlari 93 m', '266,5 m, 51 qavat', '1985-yil 15-yanvarda ishga tushgan']
_missing_facts = [x for x in _GOOD_FACTS if x not in html]
check(not _missing_facts, f'tuzatilgan faktlar html da (yetishmadi: {_missing_facts})')
# Taxminiy (OSM'da tasdiqlanmagan) POI lar UI'da «taxminiy» deb belgilangan bo'lishi shart.
_approx = [p['id'] for p in dist['pois'] if p['id'].startswith('poi-') and 'taxminiy' in p['info']]
_proc_parks = [p['id'] for p in dist['pois'] if 'yashil zona' in p['name']]
check(len(_approx) == 26 and not (set(_approx) & set(_POI_OSM))
      and len(_proc_parks) == 20
      and all(_pmap[i]['info'].startswith('Protsedural') for i in _proc_parks),
      f'taxminiy POI lar belgilangan ({len(_approx)} ta) va 20 protsedural park')
for k, v in dist['districts'].items():
    xs = [p[0] for p in v['ring']]; zs = [p[1] for p in v['ring']]
    rb = [min(xs), min(zs), max(xs), max(zs)]
    check(rb == v['bbox'], f'{k}: bbox == ring bbox')

roads_ptr = inline_json('window.DISTRICT_ROADS = ')
check(roads_ptr.get('file') == 'data/roads.bin', 'DISTRICT_ROADS.file = data/roads.bin')
check(roads_ptr.get('count') == EXPECTED_ROADS, f'DISTRICT_ROADS.count = {EXPECTED_ROADS}')
check(isinstance(roads_ptr.get('bytes'), int) and roads_ptr['bytes'] > 0, 'DISTRICT_ROADS.bytes')

print('== 3) data/*.bin fayllari ==')
data_dir = os.path.join(APP, 'data')
bins_total = 0
for k, v in dist['districts'].items():
    p = os.path.join(data_dir, f'd_{k}.bin')
    if not os.path.exists(p):
        fail(f'{k}: fayl yoʻq'); continue
    size = os.path.getsize(p)
    check(size == v['bytes'], f'{k}: bytes {size} == meta {v["bytes"]}')
    raw = open(p, 'rb').read()
    n_hdr = struct.unpack_from('<I', raw, 0)[0]
    off = 4
    valid = True
    try:
        for _ in range(n_hdr):
            x0, z0, n_pts, h = struct.unpack_from('<hhBB', raw, off)
            off += 6 + (n_pts - 1) * 4
        valid = (off == len(raw))
    except struct.error:
        valid = False
    check(valid and n_hdr == v['count'], f'{k}: bin walk ok, hdr bino = {n_hdr} == count {v["count"]}')
    bins_total += n_hdr
check(bins_total == EXPECTED_TOTAL, f'jami bino (fayllardan) = {bins_total}')

rp = os.path.join(data_dir, 'roads.bin')
raw = open(rp, 'rb').read()
check(len(raw) == roads_ptr['bytes'], f'roads.bin bytes {len(raw)} == pointer {roads_ptr["bytes"]}')
off, nways = 0, 0
while off + 6 <= len(raw):
    n_pts = raw[off + 1]
    off += 6 + (n_pts - 1) * 4
    nways += 1
check(off == len(raw) and nways == EXPECTED_ROADS, f'roads.bin walk: {nways} yoʻl == {EXPECTED_ROADS}')

print('== 4) HTTP server orqali ==')
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

handler = functools.partial(Quiet, directory=APP)
with socketserver.TCPServer(('127.0.0.1', 0), handler) as httpd:
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    def get(path):
        with urllib.request.urlopen(f'http://127.0.0.1:{port}/{path}', timeout=10) as r:
            return r.status, r.read()
    st, body = get('index.html')
    check(st == 200 and b'DIGITAL TWIN v0.32.4' in body, 'index.html 200 + brand')
    st, _ = get('data/roads.bin')
    check(st == 200, 'data/roads.bin 200')
    st, moto_body = get('assets/moto.glb')
    check(st == 200 and moto_body[:4] == b'glTF' and len(moto_body) > 100_000,
          'assets/moto.glb 200 + valid GLB')
    st, tree_body = get('assets/tree-vf.glb')
    check(st == 200 and tree_body[:4] == b'glTF' and len(tree_body) > 100_000,
          'assets/tree-vf.glb 200 + valid GLB')
    st, avatar_new_body = get('assets/avatar.glb?v=3')
    check(st == 200 and avatar_new_body[:4] == b'glTF' and len(avatar_new_body) > 1_000_000,
          'assets/avatar.glb?v=3 served')
    st, anims_body = get('assets/avatar-anims.glb?v=1')
    check(st == 200 and anims_body[:4] == b'glTF' and len(anims_body) > 500_000,
          'assets/avatar-anims.glb?v=1 served')
    for k in dist['districts']:
        st, body = get(f'data/d_{k}.bin')
        check(st == 200 and len(body) == dist['districts'][k]['bytes'], f'data/d_{k}.bin 200 + size')
    httpd.shutdown()

print('== 4b) PWA (v0.26) ==')
pwa_path = os.path.join(APP, 'manifest.webmanifest')
check(os.path.exists(pwa_path), 'manifest.webmanifest mavjud')
if os.path.exists(pwa_path):
    mfest = json.load(open(pwa_path, encoding='utf-8'))
    check(mfest.get('display') == 'standalone', 'manifest: standalone display')
    check(mfest.get('theme_color') == '#0b1220', 'manifest: theme_color')
    check(any(i.get('sizes') == '512x512' for i in mfest.get('icons', [])), 'manifest: 512x512 icon')
sw_path = os.path.join(APP, 'sw.js')
check(os.path.exists(sw_path), 'sw.js mavjud')
if os.path.exists(sw_path):
    sw = open(sw_path, encoding='utf-8').read()
    check('kampus-v0.32.4' in sw, 'sw.js: cache versiyasi v0.32.4')
    check('/data/' in sw, 'sw.js: /data/ keshi bor')
    check("url.pathname.startsWith('/api/')" in sw, 'sw.js: /api/ keshlanmaydi')
    check("url.pathname.startsWith('/data/')" in sw and 'caches.match(req)' in sw,
          'sw.js: /data/ network-first (immutable emas)')
for icon in ['assets/icon-192.png', 'assets/icon-512.png', 'assets/apple-touch-icon.png']:
    p = os.path.join(APP, icon)
    check(os.path.exists(p) and os.path.getsize(p) > 1000, f'{icon} mavjud (>1 KB)')

print('== 5) vercel.json + api/ ==')
moto_path = os.path.join(APP, 'assets', 'moto.glb')
check(os.path.exists(moto_path) and os.path.getsize(moto_path) > 100_000, 'moto.glb exists and is non-empty')
if os.path.exists(moto_path):
    with open(moto_path, 'rb') as moto_file:
        check(moto_file.read(4) == b'glTF', 'moto.glb has valid GLB signature')
html_src = open(os.path.join(APP, 'index.html'), encoding='utf-8').read()
check("'/assets/moto.glb'" in html_src and 'userMotoModel' in html_src,
      'game loads supplied motorcycle GLB model')
check('MOTO_RIDER_SEAT' in html_src and 'placeMotoRider(v, SAYR.yaw)' in html_src,
      'motorcycle rider is placed at the driver saddle, not the sidecar')
check('moto-textures' not in html_src and "model.name = 'vintage_scooter'" in html_src,
      'game uses Fab Vintage Scooter GLB with embedded materials')
check("'/assets/tree-vf.glb'" in html_src and "getObjectByName('Lowpoly_Tree_06')" in html_src and 'supplied: true' in html_src,
      'game uses Fab Low Poly Tree Set variant, without procedural tree fallback')
check('new THREE.IcosahedronGeometry(2.9, 0)' not in html_src and 'new THREE.CylinderGeometry(0.34, 0.52, 3.6, 5)' not in html_src,
      'previous generated low-poly trees are removed')
check("window.AVATAR_DATA_URI || '/assets/avatar.glb?v=3'" in html_src and 'avatar-anims.glb?v=1' in html_src,
      'site loads versioned Fab avatar + animation GLBs to bypass stale service-worker cache')
check('function buildPerson() {' in html_src and '// Faqat foydalanuvchi bergan GLB' in html_src,
      'avatar uses only supplied GLB; no block-character fallback')
check('roundBoxGeo' not in html_src and 'facePatchGeo' not in html_src,
      'procedural Roblox-like body geometry removed')
vj = json.load(open(os.path.join(APP, 'vercel.json'), encoding='utf-8'))
hdrs = {h['source']: h['headers'] for h in vj.get('headers', [])}
check(vj.get('outputDirectory') == '.', 'vercel.json: publish static files from project root')
check('/data/(.*)' in hdrs and any(x['value'] == 'public, max-age=0, must-revalidate' for x in hdrs['/data/(.*)']),
      'vercel.json: /data/(.*) → revalidate (hashli nom yo\u02bbq)')
check('/index.html' in hdrs and any('must-revalidate' in x['value'] for x in hdrs['/index.html']),
      'vercel.json: /index.html revalidate')
all_hdr = {x['key']: x['value'] for h in vj.get('headers', []) for x in h['headers']}
check(all_hdr.get('X-Content-Type-Options') == 'nosniff', 'vercel.json: nosniff')
check('web.telegram.org' in all_hdr.get('Content-Security-Policy', ''), 'vercel.json: CSP frame-ancestors web.telegram.org')
check("script-src 'self'" in all_hdr.get('Content-Security-Policy', ''), 'vercel.json: CSP script-src cheklovi')
check('api/*.js' in vj.get('functions', {}), 'vercel.json: api/*.js functions')

TOKEN_RE = re.compile(r'[0-9]{8,12}:[A-Za-z0-9_-]{30,}')
for fn in ['api/telegram.js', 'api/setup.js']:
    p = os.path.join(APP, fn)
    check(os.path.exists(p) and os.path.getsize(p) > 100, f'{fn} mavjud')
    src = open(p, encoding='utf-8').read()
    check('process.env.TELEGRAM_BOT_TOKEN' in src, f'{fn}: token env\'dan o\'qiladi')
    check('process.env.TELEGRAM_WEBHOOK_SECRET' in src, f'{fn}: webhook secret env\'dan o\'qiladi')
    check(not TOKEN_RE.search(src), f'{fn}: qattiq token yoʻq')

print()
if errors:
    print(f'SMOKE FAIL — {len(errors)} xato ({len(checks)} tekshiruvdan oʻtdi):')
    for e in errors:
        print('  -', e)
    sys.exit(1)
print(f'SMOKE PASS — {len(checks)} tekshiruv oʻtdi (jami bino {total}, yoʻllar {EXPECTED_ROADS})')
