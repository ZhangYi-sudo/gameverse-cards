#!/usr/bin/env python3
"""
Clean, filter, enrich, and compile our harvested Wikidata video game characters
+ top Pokémon + hand-curated legends into a compact, 100% pure video-game-character
ES module at js/data.js.
"""
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW_PATH = ROOT / "scripts" / "raw_wikidata.json"
POKEMON_PATH = ROOT / "scripts" / "raw_pokemon.json"
CURATED_PATH = ROOT / "js" / "curated.js"
OUT_PATH = ROOT / "js" / "data.js"

ENDPOINT = "https://query.wikidata.org/sparql"
HEADERS = {
    "User-Agent": "GameVerseCardsBot/1.0 (https://github.com/ZhangYi-sudo)",
    "Accept": "application/sparql-results+json",
}

def sparql(q):
    url = ENDPOINT + "?" + urllib.parse.urlencode({"query": q, "format": "json"})
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode("utf-8"))["results"]["bindings"]

def fetch_pokemon():
    if POKEMON_PATH.exists():
        return json.loads(POKEMON_PATH.read_text("utf-8"))
    print("Fetching iconic Pokémon from Wikidata...")
    q = """
SELECT ?item
       (SAMPLE(?zhcn) AS ?lzhcn) (SAMPLE(?zhs) AS ?lzhs) (SAMPLE(?zh) AS ?lzh) (SAMPLE(?en) AS ?len)
       (SAMPLE(?sl) AS ?sitelinks)
       (SAMPLE(?dZh) AS ?descZh) (SAMPLE(?dEn) AS ?descEn)
WHERE {
  ?item wdt:P1080 wd:Q17562848 .
  ?item wikibase:sitelinks ?sl .
  FILTER(?sl >= 10)
  MINUS { ?item wdt:P31 wd:Q5 }
  OPTIONAL { ?item rdfs:label ?zhcn . FILTER(LANG(?zhcn) = 'zh-cn') }
  OPTIONAL { ?item rdfs:label ?zhs . FILTER(LANG(?zhs) = 'zh-hans') }
  OPTIONAL { ?item rdfs:label ?zh . FILTER(LANG(?zh) = 'zh') }
  OPTIONAL { ?item rdfs:label ?en . FILTER(LANG(?en) = 'en') }
  OPTIONAL { ?item schema:description ?dZh . FILTER(LANG(?dZh) = 'zh') }
  OPTIONAL { ?item schema:description ?dEn . FILTER(LANG(?dEn) = 'en') }
}
GROUP BY ?item
ORDER BY DESC(?sitelinks)
LIMIT 160
"""
    rows = sparql(q)
    out = []
    for r in rows:
        en = r.get("len", {}).get("value", "")
        desc_en = (r.get("descEn", {}).get("value", "") or "").lower()
        # Only keep Pokémon species or Pokémon characters, skip locations/items/games
        if not any(k in desc_en for k in ("pokémon", "pokemon", "character", "species", "fictional")):
            continue
        if any(k in desc_en for k in ("video game", "film", "anime series", "manga", "region", "city", "town", "item", "organization", "episode", "album", "song", "company")):
            continue
        out.append({
            "qid": r["item"]["value"].split("/")[-1],
            "zh": r.get("lzhcn", {}).get("value") or r.get("lzhs", {}).get("value") or r.get("lzh", {}).get("value") or "",
            "en": en,
            "sl": int(r.get("sitelinks", {}).get("value", 0)),
            "gender": "",
            "workZh": "宝可梦",
            "workEn": "Pokémon",
            "year": 1996,
            "dev": "Game Freak",
            "country": "Q17",
            "genre": "role-playing video game",
            "descZh": r.get("descZh", {}).get("value", ""),
            "descEn": r.get("descEn", {}).get("value", ""),
            "source": "pokemon",
        })
    POKEMON_PATH.write_text(json.dumps(out, ensure_ascii=False, indent=1), "utf-8")
    print(f"  Saved {len(out)} Pokémon entries.")
    return out

# Non-video-game franchise / media blacklist (exclude characters originating outside video games)
BLACKLIST_TERMS = [
    "star wars", "星際大戰", "星球大战", "marvel", "漫威", "dc comics", "dc漫畫", "dc漫画",
    "disney", "迪士尼", "mickey", "donald duck", "goofy", "winnie the pooh", "looney tunes",
    "bugs bunny", "daffy duck", "tom and jerry", "spongebob", "海绵宝宝", "海綿寶寶",
    "simpsons", "辛普森", "south park", "family guy", "futurama", "rick and morty",
    "harry potter", "哈利波特", "lord of the rings", "middle-earth", "tolkien", "魔戒",
    "naruto", "火影忍者", "dragon ball", "七龙珠", "七龍珠", "one piece", "海贼王", "航海王",
    "bleach", "死神", "sailor moon", "美少女战士", "jojo", "evangelion", "gundam", "高达",
    "doraemon", "哆啦a梦", "hello kitty", "sanrio", "peanuts", "snoopy", "garfield",
    "transformers", "变形金刚", "teenage mutant ninja", "忍者神龟", "power rangers",
    "batman", "superman", "spider-man", "spiderman", "iron man", "x-men", "avengers",
    "wolverine", "deadpool", "joker (dc", "catwoman", "wonder woman", "flash (dc",
    "dracula", "frankenstein", "sherlock holmes", "james bond", "indiana jones",
    "robocop", "terminator", "alien (franchise", "predator", "godzilla", "哥斯拉",
    "king kong", "scooby-doo", "flintstones", "smurfs", "my little pony", "barbie",
    "vocaloid", "hatsune miku", "初音", "kasane teto", "tux", "linux", "wikipedia",
    "sesame street", "muppet", "shrek", "toy story", "frozen", "aladdin", "lion king",
    "cinderella", "snow white", "peter pan", "tarzan", "hercules (disney", "mulan",
    "buffy", "doctor who", "star trek", "星际迷航", "game of thrones", "a song of ice",
    "twilight", "hunger games", "jurassic park", "ghostbusters", "back to the future",
    "james bond", "007", "john wick", "matrix", "walking dead comics", "invincible",
    "attack on titan", "进击的巨人", "demon slayer", "鬼灭之刃", "jujutsu kaisen",
    "my hero academia", "fullmetal alchemist", "death note", "cowboy bebop", "inuyasha",
    "yu-gi-oh", "游戏王", "digimon", "数码宝贝", "beyblade", "bakugan", "hello neighbor?no",
    "bible", "greek mythology", "norse mythology", "historical", "fictional character from the",
    "novel", "comic book", "superhero", "supervillain", "film character", "television character",
    "cartoon character", "animated character", "manga character", "anime character",
    "literary character", "mythological", "folklore", "fairy tale", "mascot of",
    "fictional bear", "fictional mouse", "fictional duck", "wrestler", "footballer",
    "politician", "actor", "singer", "musician", "youtuber", "vtuber", "virtual youtuber",
    "jump force", "disney dreamlight", "lego dimensions", "fortnite icon",
    "mickey mouse", "minnie mouse", "daisy duck", "scrooge mcduck", "pluto (disney",
    "darth vader", "luke skywalker", "princess leia", "han solo", "obi-wan", "yoda",
    "palpatine", "chewbacca", "r2-d2", "c-3po", "padmé", "anakin", "boba fett", "ahsoka",
    "kylo ren", "rey (star wars", "grogu", "mandalorian", "jabba", "mad max", "系列电影", "系列電影", "电影角色", "電影角色",
    "fairy tail", "妖精的尾巴", "pokédex", "宝可梦图鉴",
]

# Strong positive indicators that a character IS a genuine video game character
GAME_POSITIVE_TERMS = [
    "video game", "电子游戏", "電子遊戲", "游戏角色", "遊戲角色", "电玩", "電玩",
    "mario", "马力欧", "马里奥", "瑪利歐", "zelda", "塞尔达", "薩爾達", "pokémon", "pokemon", "宝可梦", "寶可夢",
    "sonic", "索尼克", "音速小子", "final fantasy", "最终幻想", "最終幻想", "street fighter", "街头霸王", "快打旋風",
    "mortal kombat", "真人快打", "tekken", "铁拳", "鐵拳", "resident evil", "生化危机", "惡靈古堡",
    "metal gear", "合金装备", "潛龍諜影", "silent hill", "寂静岭", "沉默之丘", "castlevania", "恶魔城",
    "mega man", "洛克人", "kirby", "卡比", "metroid", "银河战士", "fire emblem", "火焰之纹章", "聖火降魔錄",
    "xenoblade", "异度神剑", "splatoon", "斯普拉遁", "animal crossing", "动物森友会", "動物森友會",
    "persona", "女神异闻录", "shin megami", "真女神转生", "dragon quest", "勇者斗恶龙", "kingdom hearts", "王国之心",
    "chrono trigger", "tales of", "传说系列", "ys ", "trails ", "轨迹", "atelier", "炼金工房",
    "dark souls", "黑暗之魂", "elden ring", "艾尔登法环", "bloodborne", "血源", "sekiro", "只狼",
    "devil may cry", "鬼泣", "bayonetta", "猎天使魔女", "monster hunter", "怪物猎人", "yakuza", "如龙",
    "grand theft auto", "侠盗猎车", "俠盜獵車", "red dead", "荒野大镖客", "碧血狂殺", "halo", "光环", "最後一戰",
    "half-life", "半衰期", "半条命", "portal", "传送门", "傳送門", "team fortress", "军团要塞", "left 4 dead", "dota",
    "warcraft", "魔兽", "魔獸", "starcraft", "星际争霸", "星海爭霸", "diablo", "暗黑破坏神", "overwatch", "守望先锋",
    "league of legends", "英雄联盟", "英雄聯盟", "valorant", "无畏契约",
    "elder scrolls", "上古卷轴", "fallout", "辐射", "doom", "毁灭战士", "quake", "wolfenstein",
    "mass effect", "质量效应", "dragon age", "龙腾世纪", "baldur's gate", "博德之门", "witcher", "巫师",
    "cyberpunk", "赛博朋克", "assassin's creed", "刺客信条", "刺客教條", "far cry", "watch dogs", "rayman", "雷曼",
    "tomb raider", "古墓丽影", "uncharted", "神秘海域", "last of us", "最后生还者", "god of war", "战神", "戰神",
    "horizon", "地平线", "ghost of tsushima", "对马岛", "ratchet", "sly cooper", "jak and daxter", "crash bandicoot", "古惑狼", "spyro",
    "bioshock", "生化奇兵", "borderlands", "无主之地", "dishonored", "耻辱", "hitman", "杀手", "call of duty", "使命召唤", "決勝時刻",
    "battlefield", "apex legends", "titanfall", "destiny", "命运", "gears of war", "战争机器", "dead space", "死亡空间",
    "minecraft", "我的世界", "terraria", "泰拉瑞亚", "undertale", "传说之下", "deltarune", "hollow knight", "空洞骑士",
    "celeste", "蔚蓝", "hades", "哈迪斯", "stardew valley", "星露谷", "cuphead", "茶杯头", "shovel knight", "铲子骑士",
    "five nights at freddy", "玩具熊", "doki doki", "心跳文学部", "touhou", "东方", "東方", "genshin", "原神",
    "honkai", "崩坏", "arknights", "明日方舟", "ace attorney", "逆转裁判", "danganronpa", "弹丸论破",
    "king of fighters", "拳皇", "fatal fury", "饿狼传说", "samurai shodown", "guilty gear", "罪恶装备", "blazblue", "soulcalibur",
    "virtua fighter", "dead or alive", "pac-man", "吃豆人", "bomberman", "炸弹人", "donkey kong", "咚奇刚", "star fox", "f-zero",
    "earthbound", "mother ", "pikmin", "皮克敏", "banjo", "conker", "shantae", "cave story", "ori ", "dead cells",
    "disco elysium", "nier", "尼尔", "drakengard", "suikoden", "幻想水浒传", "breath of fire", "golden sun", "octopath",
    "shenmue", "莎木", "jet set radio", "phantasy star", "skies of arcadia", "valkyria", "disgaea", "魔界战记",
    "mega man", "ninjagaiden", "ninja gaiden", "忍者龙剑传", "contra", "魂斗罗", "metal slug", "合金弹头",
    "plants vs. zombies", "植物大战僵尸", "angry birds", "愤怒的小鸟", "clash of clans", "brawl stars", "roblox",
    "among us", "fall guys", "fortnite", "splinter cell", "prince of persia", "波斯王子", "max payne", "alan wake",
    "control", "death stranding", "死亡搁浅", "shadow of the colossus", "okami", "大神", "viewtiful joe", "pikachu",
]

# Basic Traditional -> Simplified map for common gaming words
T2S_MAP = str.maketrans({
    "傳":"传","說":"说","薩":"萨","爾":"尔","達":"达","瑪":"玛","歐":"欧","馬":"马","寶":"宝","夢":"梦",
    "劍":"剑","俠":"侠","盜":"盗","獵":"猎","車":"车","條":"条","戰":"战","鬥":"斗","龍":"龙","惡":"恶",
    "靈":"灵","古":"古","鐵":"铁","拳":"拳","風":"风","雲":"云","雷":"雷","電":"电","機":"机","裝":"装",
    "備":"备","潛":"潜","諜":"谍","滅":"灭","毀":"毁","殺":"杀","刺":"刺","教":"教","國":"国","王":"王",
    "聖":"圣","魔":"魔","神":"神","鬼":"鬼","獸":"兽","紀":"纪","元":"元","終":"终","幻":"幻","想":"想",
    "遊":"游","戲":"戏","角":"角","開":"开","發":"发","發":"发","亂":"乱","大":"大","學":"学","園":"园",
    "號":"号","線":"线","門":"门","關":"关","東":"东","亞":"亚","凱":"凯","傑":"杰","維":"维","羅":"罗",
    "蘭":"兰","潔":"洁","麗":"丽","娜":"娜","貝":"贝","萊":"莱","克":"克","斯":"斯","諾":"诺","奧":"奥",
    "蘇":"苏","湯":"汤","強":"强","約":"约","翰":"翰","頓":"顿","華":"华","長":"长","飛":"飞","紅":"红",
    "藍":"蓝","綠":"绿","黃":"黄","黑":"黑","銀":"银","金":"金","雙":"双","無":"无","極":"极","絕":"绝",
    "對":"对","時":"时","空":"空","間":"间","異":"异","界":"界","星":"星","際":"际","銀":"银","河":"河",
    "護":"护","衛":"卫","騎":"骑","師":"师","將":"将","軍":"军","團":"团","隊":"队","員":"员","長":"长",
    "點":"点","擊":"击","槍":"枪","砲":"炮","彈":"弹","閃":"闪","光":"光","影":"影","暗":"暗","夜":"夜",
    "錄":"录","記":"记","書":"书","畫":"画","音":"音","聲":"声","樂":"乐","歌":"歌","舞":"舞","愛":"爱",
    "戀":"恋","夢":"梦","願":"愿","望":"望","淚":"泪","血":"血","紅":"红","火":"火","炎":"炎","冰":"冰",
    "雪":"雪","凍":"冻","霜":"霜","霧":"雾","雨":"雨","嵐":"岚","海":"海","洋":"洋","島":"岛","山":"山",
    "森":"森","林":"林","花":"花","草":"草","樹":"树","葉":"叶","鳥":"鸟","魚":"鱼","貓":"猫","犬":"犬",
    "狼":"狼","狐":"狐","虎":"虎","獅":"狮","熊":"熊","鷹":"鹰","鳳":"凤","凰":"凰","蛇":"蛇","蟲":"虫",
    "頭":"头","臉":"脸","眼":"眼","耳":"耳","手":"手","足":"足","心":"心","魂":"魂","體":"体","骨":"骨",
    "髮":"发","衣":"衣","鎧":"铠","盾":"盾","弓":"弓","箭":"箭","斧":"斧","錘":"锤","杖":"杖","環":"环",
    "鏡":"镜","鑰":"钥","匙":"匙","寶":"宝","箱":"箱","幣":"币","獎":"奖","盃":"杯","圖":"图","鑑":"鉴",
    "檔":"档","案":"案","編":"编","輯":"辑","數":"数","據":"据","網":"网","絡":"络","頁":"页","設":"设",
    "計":"计","製":"制","作":"作","創":"创","造":"造","決":"决","勝":"胜","敗":"败","負":"负","贏":"赢",
    "輸":"输","級":"级","階":"阶","層":"层","段":"段","數":"数","萬":"万","億":"亿","億":"亿","個":"个",
    "們":"们","這":"这","那":"那","裡":"里","裏":"里","邊":"边","處":"处","從":"从","進":"进","過":"过",
    "還":"还","來":"来","歸":"归","與":"与","為":"为","於":"于","讓":"让","給":"给","對":"对","將":"将",
    "當":"当","應":"应","該":"该","會":"会","能":"能","樣":"样","種":"种","類":"类","別":"别","稱":"称",
    "號":"号","名":"名","字":"字","語":"语","話":"话","詞":"词","句":"句","題":"题","問":"问","答":"答",
    "見":"见","看":"看","聽":"听","聞":"闻","覺":"觉","感":"感","知":"知","識":"识","懂":"懂","明":"明",
    "實":"实","際":"际","真":"真","假":"假","虛":"虚","幻":"幻","現":"现","歷":"历","史":"史","代":"代",
    "舊":"旧","新":"新","後":"后","復":"复","甦":"苏","覺":"觉","醒":"醒","救":"救","贖":"赎","罪":"罪",
    "罰":"罚","審":"审","判":"判","執":"执","行":"行","運":"运","命":"命","緣":"缘","份":"份","絆":"绊",
    "總":"总","統":"统","領":"领","導":"导","主":"主","義":"义","權":"权","勢":"势","力":"力","量":"量",
    "藝":"艺","術":"术","技":"技","巧":"巧","藝":"艺","能":"能","賦":"赋","資":"资","質":"质","專":"专",
    "業":"业","職":"职","務":"务","勞":"劳","動":"动","靜":"静","變":"变","化":"化","轉":"转","換":"换",
    "離":"离","開":"开","閉":"闭","鎖":"锁","鑰":"钥","破":"破","壞":"坏","碎":"碎","裂":"裂","斷":"断",
    "續":"续","連":"连","結":"结","合":"合","組":"组","織":"织","構":"构","築":"筑","建":"建","設":"设",
    "場":"场","館":"馆","城":"城","鎮":"镇","村":"村","鄉":"乡","宮":"宫","殿":"殿","塔":"塔","橋":"桥",
    "門":"门","窗":"窗","牆":"墙","壁":"壁","階":"阶","梯":"梯","廳":"厅","室":"室","房":"房","屋":"屋",
    "號":"号","艦":"舰","船":"船","艇":"艇","機":"机","車":"车","輪":"轮","軌":"轨","道":"道","路":"路",
    "薩":"萨","瑪":"玛","潔":"洁","貝":"贝","凱":"凯","傑":"杰","邁":"迈","麥":"麦","費":"费","萊":"莱",
    "喬":"乔","亞":"亚","倫":"伦","澤":"泽","爾":"尔","納":"纳","麗":"丽","絲":"丝","蘭":"兰","蓮":"莲",
    "櫻":"樱","楓":"枫","嵐":"岚","凜":"凛","蒼":"苍","緋":"绯","翠":"翠","碧":"碧","紫":"紫","瑤":"瑶",
    "鈴":"铃","銀":"银","輝":"辉","耀":"耀","聖":"圣","賢":"贤","智":"智","勇":"勇","義":"义","禮":"礼",
    "誠":"诚","信":"信","忠":"忠","貞":"贞","烈":"烈","俠":"侠","豪":"豪","傑":"杰","霸":"霸","梟":"枭",
    "陰":"阴","陽":"阳","乾":"乾","坤":"坤","離":"离","坎":"坎","震":"震","巽":"巽","艮":"艮","兌":"兑",
    "獵":"猎","殺":"杀","斬":"斩","擊":"击","轟":"轰","爆":"爆","燒":"烧","燃":"燃","熾":"炽","烈":"烈",
    "寒":"寒","凍":"冻","蝕":"蚀","毒":"毒","詛":"诅","咒":"咒","癒":"愈","療":"疗","復":"复","活":"活",
    "喚":"唤","召":"召","駕":"驾","馭":"驭","騎":"骑","乘":"乘","飛":"飞","翔":"翔","躍":"跃","閃":"闪",
    "隱":"隐","匿":"匿","潛":"潜","伏":"伏","襲":"袭","擊":"击","禦":"御","護":"护","衛":"卫","鎮":"镇",
    "壓":"压","制":"制","馭":"驭","控":"控","操":"操","縱":"纵","擾":"扰","亂":"乱","惑":"惑","魅":"魅",
    "嘆":"叹","歎":"叹","嘯":"啸","吼":"吼","鳴":"鸣","啼":"啼","泣":"泣","笑":"笑","歡":"欢","樂":"乐",
    "憂":"忧","鬱":"郁","憤":"愤","怒":"怒","懼":"惧","驚":"惊","駭":"骇","厭":"厌","惡":"恶","憎":"憎",
    "羨":"羡","慕":"慕","敬":"敬","仰":"仰","崇":"崇","拜":"拜","祈":"祈","禱":"祷","祝":"祝","福":"福",
    "賜":"赐","賞":"赏","罰":"罚","責":"责","問":"问","詢":"询","訊":"讯","報":"报","告":"告","訴":"诉",
    "傳":"传","遞":"递","達":"达","歸":"归","還":"还","贈":"赠","送":"送","買":"买","賣":"卖","貿":"贸",
    "易":"易","價":"价","值":"值","貴":"贵","賤":"贱","貧":"贫","富":"富","財":"财","寶":"宝","貨":"货",
    "幣":"币","錢":"钱","銀":"银","銅":"铜","鐵":"铁","鋼":"钢","鉛":"铅","錫":"锡","鋁":"铝","鎂":"镁",
    "鑽":"钻","玉":"玉","瑪":"玛","瑙":"瑙","珀":"珀","珠":"珠","貝":"贝","珊":"珊","瑚":"瑚","晶":"晶",
    "鏡":"镜","鐘":"钟","錶":"表","燈":"灯","燭":"烛","爐":"炉","鍋":"锅","碗":"碗","盤":"盘","杯":"杯",
    "壺":"壶","瓶":"瓶","罐":"罐","桶":"桶","籃":"篮","筐":"筐","籠":"笼","網":"网","繩":"绳","索":"索",
    "鏈":"链","鉤":"钩","針":"针","線":"线","布":"布","帛":"帛","錦":"锦","繡":"绣","絲":"丝","綢":"绸",
    "紗":"纱","綿":"绵","絨":"绒","緞":"缎","綾":"绫","羅":"罗","綺":"绮","紈":"纨","絝":"绔","袴":"裤",
    "襪":"袜","鞋":"鞋","靴":"靴","履":"履","冠":"冠","帽":"帽","盔":"盔","冑":"胄","巾":"巾","帶":"带",
    "環":"环","珮":"佩","飾":"饰","妝":"妆","胭":"胭","脂":"脂","粉":"粉","黛":"黛","墨":"墨","筆":"笔",
    "硯":"砚","紙":"纸","捲":"卷","卷":"卷","冊":"册","籍":"籍","典":"典","經":"经","緯":"纬","紀":"纪",
    "傳":"传","誌":"志","記":"记","錄":"录","譜":"谱","圖":"图","表":"表","單":"单","清":"清",
    "俠":"侠","傳":"传","說":"说","跡":"迹","蹤":"踪","謎":"谜","團":"团","圓":"圆","滿":"满","缺":"缺",
    "殘":"残","餘":"余","剩":"剩","僅":"仅","獨":"独","孤":"孤","寡":"寡","眾":"众","群":"群","夥":"伙",
    "伴":"伴","侶":"侣","友":"友","敵":"敌","仇":"仇","怨":"怨","恩":"恩","惠":"惠","澤":"泽","德":"德",
    "仁":"仁","慈":"慈","善":"善","良":"良","純":"纯","潔":"洁","淨":"净","清":"清","濁":"浊","汙":"污",
    "穢":"秽","醜":"丑","陋":"陋","美":"美","麗":"丽","艷":"艳","豔":"艳","嬌":"娇","媚":"媚","俏":"俏",
    "俊":"俊","逸":"逸","瀟":"潇","灑":"洒","優":"优","莊":"庄","嚴":"严","肅":"肃","穆":"穆","威":"威",
    "猛":"猛","悍":"悍","勇":"勇","敢":"敢","怯":"怯","懦":"懦","弱":"弱","強":"强","壯":"壮","碩":"硕",
    "偉":"伟","巨":"巨","龐":"庞","微":"微","細":"细","纖":"纤","巧":"巧","靈":"灵","敏":"敏","捷":"捷",
    "迅":"迅","速":"速","疾":"疾","緩":"缓","慢":"慢","遲":"迟","鈍":"钝","穩":"稳","定":"定","堅":"坚",
    "固":"固","硬":"硬","剛":"刚","柔":"柔","軟":"软","脆":"脆","薄":"薄","厚":"厚","重":"重","輕":"轻",
    "高":"高","低":"低","深":"深","淺":"浅","寬":"宽","廣":"广","狹":"狭","窄":"窄","遠":"远","近":"近",
    "長":"长","短":"短","久":"久","暫":"暂","永":"永","恆":"恒","瞬":"瞬","剎":"刹","那":"那","頃":"顷",
    "刻":"刻","歲":"岁","年":"年","載":"载","紀":"纪","世":"世","屆":"届","期":"期","季":"季","節":"节",
    "歷":"历","曆":"历","晝":"昼","夜":"夜","晨":"晨","昏":"昏","曉":"晓","暮":"暮","曙":"曙","曦":"曦",
    "暉":"晖","輝":"辉","曜":"曜","耀":"耀","燦":"灿","爛":"烂","璀":"璀","璨":"璨","閃":"闪","爍":"烁",
    "熒":"荧","螢":"萤","燄":"焰","焰":"焰","煙":"烟","菸":"烟","塵":"尘","埃":"埃","霧":"雾","靄":"霭",
    "霞":"霞","霓":"霓","虹":"虹","雲":"云","霄":"霄","穹":"穹","蒼":"苍","昊":"昊","旻":"旻","宙":"宙",
    "宇":"宇","寰":"寰","塵":"尘","凡":"凡","俗":"俗","仙":"仙","俠":"侠","道":"道","佛":"佛","禪":"禅",
    "僧":"僧","尼":"尼","巫":"巫","祝":"祝","祭":"祭","司":"司","牧":"牧","教":"教","皇":"皇","帝":"帝",
    "后":"后","妃":"妃","嬪":"嫔","姬":"姬","爵":"爵","侯":"侯","伯":"伯","公":"公","卿":"卿","相":"相",
    "臣":"臣","將":"将","帥":"帅","卒":"卒","兵":"兵","衛":"卫","士":"士","俠":"侠","客":"客","盜":"盗",
    "賊":"贼","匪":"匪","寇":"寇","魔":"魔","妖":"妖","怪":"怪","精":"精","靈":"灵","鬼":"鬼","魅":"魅",
    "魍":"魍","魎":"魉","傀":"傀","儡":"儡","屍":"尸","骸":"骸","骷":"骷","髏":"髅","僵":"僵","殭":"僵",
    "屍":"尸","喪":"丧","亡":"亡","殞":"陨","隕":"陨","墜":"坠","落":"落","昇":"升","升":"升","騰":"腾",
    "躍":"跃","飛":"飞","奔":"奔","馳":"驰","驅":"驱","逐":"逐","追":"追","捕":"捕","獵":"猎","殺":"杀",
    "斬":"斩","戮":"戮","屠":"屠","殲":"歼","滅":"灭","毀":"毁","焚":"焚","燒":"烧","灼":"灼","熾":"炽",
    "煉":"炼","鍛":"锻","鑄":"铸","造":"造","修":"修","繕":"缮","補":"补","治":"治","療":"疗","癒":"愈",
    "復":"复","興":"兴","盛":"盛","衰":"衰","敗":"败","亡":"亡","絕":"绝","斷":"断","續":"续","延":"延",
    "傳":"传","承":"承","繼":"继","統":"统","緒":"绪","脈":"脉","裔":"裔","孫":"孙","祖":"祖","宗":"宗",
    "廟":"庙","祠":"祠","壇":"坛","殿":"殿","閣":"阁","樓":"楼","臺":"台","台":"台","軒":"轩","亭":"亭",
    "榭":"榭","舫":"舫","舟":"舟","帆":"帆","槳":"桨","櫓":"橹","錨":"锚","港":"港","灣":"湾","灘":"滩",
    "岸":"岸","濱":"滨","洲":"洲","嶼":"屿","礁":"礁","岩":"岩","崖":"崖","巔":"巅","峰":"峰","嶺":"岭",
    "巒":"峦","嶽":"岳","峽":"峡","谷":"谷","淵":"渊","潭":"潭","澤":"泽","沼":"沼","湖":"湖","泊":"泊",
    "溪":"溪","澗":"涧","泉":"泉","瀑":"瀑","濤":"涛","浪":"浪","湧":"涌","瀾":"澜","潮":"潮","汐":"汐",
    "滄":"沧","溟":"溟","漠":"漠","沙":"沙","礫":"砾","塵":"尘","土":"土","壤":"壤","原":"原","野":"野",
    "荒":"荒","蕪":"芜","莽":"莽","叢":"丛","荊":"荆","棘":"棘","藤":"藤","蔓":"蔓","苔":"苔","蘚":"藓",
    "蓮":"莲","荷":"荷","梅":"梅","蘭":"兰","竹":"竹","菊":"菊","松":"松","柏":"柏","梧":"梧","桐":"桐",
    "柳":"柳","楊":"杨","楓":"枫","樺":"桦","櫻":"樱","桃":"桃","杏":"杏","李":"李","梨":"梨","橘":"橘",
    "柚":"柚","橙":"橙","檸":"柠","檬":"檬","葡":"葡","萄":"萄","莓":"莓","蕉":"蕉","瓜":"瓜","果":"果",
    "穀":"谷","麥":"麦","稻":"稻","粟":"粟","糧":"粮","食":"食","饌":"馔","餚":"肴","羹":"羹","湯":"汤",
    "茶":"茶","酒":"酒","釀":"酿","醇":"醇","醉":"醉","醒":"醒","夢":"梦","眠":"眠","睡":"睡","臥":"卧",
    "坐":"坐","立":"立","行":"行","走":"走","跑":"跑","跳":"跳","躍":"跃","爬":"爬","攀":"攀","登":"登",
    "跨":"跨","越":"越","涉":"涉","渡":"渡","游":"游","泳":"泳","潛":"潜","浮":"浮","沉":"沉","沒":"没",
    "飄":"飘","蕩":"荡","搖":"摇","曳":"曳","舞":"舞","蹈":"蹈","旋":"旋","轉":"转","繞":"绕","環":"环",
    "擁":"拥","抱":"抱","牽":"牵","挽":"挽","扶":"扶","撐":"撑","扛":"扛","抬":"抬","舉":"举","托":"托",
    "握":"握","執":"执","持":"持","拿":"拿","取":"取","奪":"夺","搶":"抢","偷":"偷","竊":"窃","盜":"盗",
    "藏":"藏","匿":"匿","掩":"掩","遮":"遮","蓋":"盖","覆":"覆","埋":"埋","葬":"葬","掘":"掘","挖":"挖",
    "鑿":"凿","刻":"刻","雕":"雕","琢":"琢","磨":"磨","削":"削","切":"切","割":"割","劈":"劈","砍":"砍",
    "刺":"刺","穿":"穿","透":"透","貫":"贯","射":"射","投":"投","擲":"掷","拋":"抛","揮":"挥","舞":"舞",
    "擊":"击","打":"打","拍":"拍","捶":"捶","敲":"敲","撞":"撞","衝":"冲","突":"突","襲":"袭","攻":"攻",
    "守":"守","防":"防","擋":"挡","格":"格","架":"架","避":"避","躲":"躲","逃":"逃","遁":"遁","撤":"撤",
    "退":"退","進":"进","逼":"逼","迫":"迫","圍":"围","困":"困","封":"封","印":"印","禁":"禁","錮":"锢",
    "縛":"缚","綁":"绑","鎖":"锁","鏈":"链","釋":"释","放":"放","解":"解","救":"救","援":"援","助":"助",
    "幫":"帮","扶":"扶","護":"护","保":"保","衛":"卫","庇":"庇","佑":"佑","眷":"眷","顧":"顾","憐":"怜",
    "惜":"惜","疼":"疼","寵":"宠","愛":"爱","戀":"恋","慕":"慕","思":"思","念":"念","憶":"忆","懷":"怀",
    "忘":"忘","遺":"遗","棄":"弃","捨":"舍","離":"离","別":"别","聚":"聚","會":"会","逢":"逢","遇":"遇",
    "緣":"缘","份":"份","約":"约","誓":"誓","盟":"盟","契":"契","諾":"诺","言":"言","語":"语","談":"谈",
    "論":"论","議":"议","辯":"辩","爭":"争","鬥":"斗","戰":"战","役":"役","勝":"胜","利":"利","功":"功",
    "勳":"勋","績":"绩","譽":"誉","名":"名","聲":"声","望":"望","威":"威","嚴":"严","尊":"尊","榮":"荣",
    "耀":"耀","輝":"辉","煌":"煌","燦":"灿","爛":"烂","絢":"绚","麗":"丽","華":"华","美":"美","妙":"妙",
    "奇":"奇","異":"异","玄":"玄","奧":"奥","秘":"秘","密":"密","隱":"隐","幽":"幽","冥":"冥","玄":"玄",
})

def to_simp(s: str) -> str:
    if not s:
        return ""
    return s.translate(T2S_MAP)

def clean_name(s: str) -> str:
    if not s:
        return ""
    # Strip trailing disambiguation like " (video game character)" or "（角色）"
    s = re.sub(r"\s*[\(（][^()（）]*(character|video game|series|franchise|pokémon|pokemon|角色|人物|游戏|系列|配音)[^()（）]*[\)）]\s*$", "", s, flags=re.I)
    s = re.sub(r"\s+", " ", s).strip()
    return s

def is_blacklisted(entry) -> bool:
    blob = " ".join([
        entry.get("en",""), entry.get("zh",""),
        entry.get("workEn",""), entry.get("workZh",""),
        entry.get("descEn",""), entry.get("descZh",""),
    ]).lower()
    # Explicit non-game terms
    for bad in BLACKLIST_TERMS:
        if bad in blob:
            # Allow if clearly a video game character from a known game franchise (e.g. Castlevania Dracula? No, exclude generic Dracula; keep Alucard via curated)
            return True
    # Year before 1972 (video games didn't have named characters before 1972; Pong was 1972)
    yr = entry.get("year")
    if yr is not None and yr < 1972:
        return True
    # Must have an English or Chinese name
    en = clean_name(entry.get("en",""))
    zh = clean_name(entry.get("zh",""))
    if not en and not zh:
        return True
    if len(en) > 48 or len(zh) > 24:
        return True
    if en.startswith("List of ") or en.startswith("Category:") or "characters in " in en.lower() or "list of " in en.lower():
        return True
    # Exclude if descEn says it's a work/species/place/organization/song/etc. rather than character
    d_en = (entry.get("descEn","") or "").lower()
    if any(k in d_en for k in ("video game series", "video game by", "film by", "episode of", "song by", "album by", "fictional organization", "fictional location", "fictional weapon", "fictional vehicle", "fictional race")):
        return True
    # High sitelink items (>20) without any positive game term are almost always cross-media non-game icons
    if entry.get("sl", 0) >= 22:
        if not any(pos in blob for pos in GAME_POSITIVE_TERMS):
            return True
    return False

def classify_entry(e):
    blob = " ".join([
        e.get("en",""), e.get("zh",""),
        e.get("workEn",""), e.get("workZh",""),
        e.get("dev",""), e.get("genre",""),
        e.get("descEn",""), e.get("descZh",""),
    ]).lower()

    # Region
    country_qid = e.get("country","")
    country_map = {
        "Q17":"JP", "Q30":"US", "Q145":"UK", "Q16":"CA", "Q148":"CN", "Q865":"CN",
        "Q36":"PL", "Q34":"SE", "Q142":"FR", "Q408":"AU", "Q884":"KR", "Q183":"EU",
        "Q55":"EU", "Q33":"EU", "Q35":"EU", "Q38":"EU", "Q29":"EU", "Q159":"EU",
    }
    region = country_map.get(country_qid, "")
    if not region:
        if any(k in blob for k in ("nintendo","capcom","square enix","konami","sega","bandai","namco","fromsoftware","atlus","snk","koei","falcom","pokemon","pokémon","mario","zelda","final fantasy","street fighter","metal gear","resident evil","sonic","kirby","metroid","fire emblem","persona","touhou","tekken","yakuza","monster hunter","castlevania","mega man","kingdom hearts","dragon quest","xenoblade","silent hill","devil may cry","bayonetta")):
            region = "JP"
        elif any(k in blob for k in ("mihoyo","hoyoverse","genshin","honkai","arknights","wukong","仙剑","古剑","轩辕剑","原神","崩坏","明日方舟","黑神话","永劫无间")):
            region = "CN"
        elif any(k in blob for k in ("witcher","cyberpunk","cd projekt")):
            region = "PL"
        elif any(k in blob for k in ("minecraft","mojang")):
            region = "SE"
        elif any(k in blob for k in ("ubisoft","rayman","dead cells")):
            region = "FR"
        elif any(k in blob for k in ("rockstar","grand theft auto","tomb raider","rare ")):
            region = "UK"
        elif any(k in blob for k in ("bioware","mass effect","dragon age","celeste","cuphead")):
            region = "CA"
        elif any(k in blob for k in ("hollow knight","cult of the lamb")):
            region = "AU"
        elif any(k in blob for k in ("blizzard","valve","riot","bungie","bethesda","naughty dog","santa monica","epic games","activision","electronic arts","halo","warcraft","starcraft","overwatch","league of legends","mortal kombat","half-life","portal","doom","fallout","elder scrolls","god of war","uncharted","last of us","undertale")):
            region = "US"
        else:
            region = "JP" if any(k in blob for k in ("jrpg","anime","shonen","samurai","ninja","shinobi")) else "US"

    # Themed pack tags (bitmask or list)
    # 0:nintendo, 1:jrpg, 2:western, 3:souls(action/souls/horror), 4:fighter(fighting/moba/esports), 5:indie, 6:cn, 7:retro
    packs = []
    if any(k in blob for k in ("nintendo","mario","zelda","pokémon","pokemon","kirby","metroid","donkey kong","fire emblem","xenoblade","splatoon","animal crossing","star fox","f-zero","earthbound","mother ","pikmin","smash bros","wario","yoshi")):
        packs.append("nintendo")
    if any(k in blob for k in ("final fantasy","dragon quest","persona","shin megami","kingdom hearts","nier","chrono","tales of","fire emblem","xenoblade","genshin","honkai","arknights","touhou","fate/","danganronpa","ace attorney","atelier","trails","ys ","suikoden","disgaea","octopath","pokémon","pokemon","role-playing","jrpg","rpg")):
        packs.append("jrpg")
    if any(k in blob for k in ("grand theft auto","red dead","god of war","halo","half-life","portal","warcraft","starcraft","diablo","overwatch","mass effect","dragon age","baldur","witcher","cyberpunk","elder scrolls","fallout","assassin","tomb raider","uncharted","last of us","horizon","bioshock","borderlands","call of duty","doom","hitman","dead space","gears of war","splinter cell","max payne","alan wake","team fortress")) or region in ("US","UK","CA","PL","EU","FR"):
        packs.append("western")
    if any(k in blob for k in ("dark souls","elden ring","bloodborne","sekiro","demon's souls","devil may cry","bayonetta","resident evil","silent hill","metal gear","monster hunter","castlevania","ninja gaiden","god of war","witcher","ghost of tsushima","dead space","hollow knight","dead cells","nier","death stranding","survival horror","hack and slash")):
        packs.append("souls")
    if any(k in blob for k in ("street fighter","tekken","mortal kombat","king of fighters","fatal fury","guilty gear","blazblue","soulcalibur","samurai shodown","virtua fighter","dead or alive","smash bros","league of legends","dota","overwatch","valorant","apex legends","counter-strike","fighting game","moba","brawler")):
        packs.append("fighter")
    if any(k in blob for k in ("minecraft","terraria","undertale","deltarune","hollow knight","celeste","hades","stardew","cuphead","shovel knight","five nights","doki doki","touhou","ori ","dead cells","disco elysium","cave story","oneshot","omori","ultrakill","among us","isaac","cult of the lamb","indie")):
        packs.append("indie")
    if region == "CN" or any(k in blob for k in ("genshin","honkai","arknights","wukong","naraka","zenless","仙剑","古剑","轩辕剑","原神","崩坏","明日方舟","黑神话","永劫无间")):
        packs.append("cn")
    yr = e.get("year")
    if yr is not None and 1972 <= yr <= 1999:
        packs.append("retro")
    if not packs:
        packs.append("jrpg" if region == "JP" else "western")

    # Pixel-art archetype
    arch = "hero"
    if any(k in blob for k in ("pokémon","pokemon","dragon","fox","cat","dog","wolf","hedgehog","kong","bear","bird","dino","yoshi","kirby","creature","monster","animal","slime","bandicoot","alien","zerg")):
        arch = "creature"
    elif any(k in blob for k in ("robot","android","cyborg","mecha","spartan","armor","halo","mega man","samus","doom","glados","animatronic","machine","ai ","protoss","terran","space marine","dead space")):
        arch = "mecha"
    elif any(k in blob for k in ("boss","villain","antagonist","demon","devil","lich","dark lord","king of","bowser","ganon","sephiroth","wesker","eggman","pyramid","dracula","monster","god of")):
        arch = "boss"
    elif any(k in blob for k in ("princess","prince","queen","king","empress","emperor","royal","duke","noble","archon")):
        arch = "royal"
    elif any(k in blob for k in ("ninja","shinobi","assassin","rogue","thief","spy","stealth","samurai","katana","kunoichi")):
        arch = "ninja"
    elif any(k in blob for k in ("mage","wizard","witch","sorcer","priest","cleric","healer","magic","druid","shaman","sage","necromancer","shrine maiden","alchemist")):
        arch = "mage"
    elif any(k in blob for k in ("knight","sword","paladin","warrior","blade","crusader","templar","valkyrie","hero of","soldier")):
        arch = "knight"
    elif any(k in blob for k in ("fighter","martial","boxer","karate","wrestler","monk","brawler","street fighter","tekken","kof","mortal kombat")):
        arch = "fighter"
    elif any(k in blob for k in ("shooter","gunner","sniper","agent","marine","commander","police","detective","mercenary","resident evil","metal gear","call of duty","overwatch","grand theft auto","half-life","portal","tomb raider","uncharted")):
        arch = "gunner"
    elif any(k in blob for k in ("cowboy","outlaw","red dead","western","pirate","explorer","adventurer","hunter")):
        arch = "cowboy"
    elif any(k in blob for k in ("minecraft","undertale","pac-man","8-bit","pixel","celeste","cuphead","hollow knight","atari","arcade")):
        arch = "pixel"

    # Gender
    g_qid = e.get("gender","")
    if g_qid in ("Q6581097","Q2449503"):
        gender = "M"
    elif g_qid in ("Q6581072","Q1052281"):
        gender = "F"
    elif any(k in blob for k in ("princess","queen","female","woman","girl","witch","lady","sister","mother","goddess","maiden","actress","heroine","公主","女王","少女","魔女","女忍者","女神")):
        gender = "F"
    elif any(k in blob for k in ("prince","king","male","man ","boy","lord","brother","father","knight","sir ","captain","doctor","professor","王子","国王","魔王","少侠","骑士","战士")):
        gender = "M"
    else:
        gender = "X"

    # Clean role
    role_map = {
        "hero":("冒险主角","Game Protagonist"),
        "knight":("剑士骑士","Blade & Knight"),
        "mage":("术士贤者","Arcane Mystic"),
        "gunner":("战术特工","Tactical Operative"),
        "ninja":("暗影刺客","Shadow Assassin"),
        "fighter":("格斗武者","Martial Fighter"),
        "creature":("奇幻生灵","Mythic Creature"),
        "mecha":("机甲战士","Cybernetic Unit"),
        "royal":("王族领袖","Royal Sovereign"),
        "boss":("传奇强敌","Iconic Boss"),
        "cowboy":("荒野游侠","Frontier Drifter"),
        "pixel":("像素传奇","Pixel Icon"),
    }
    role_zh, role_en = role_map[arch]
    if e.get("source") == "pokemon":
        role_zh, role_en = "宝可梦伙伴", "Pokémon Species"

    # Base tier from sitelinks
    sl = e.get("sl", 1)
    if sl >= 34:
        tier = 3 # SSR
    elif sl >= 14:
        tier = 2 # SR
    elif sl >= 4:
        tier = 1 # R
    else:
        tier = 0 # N

    return region, packs, arch, gender, role_zh, role_en, tier

def parse_curated_ids():
    text = CURATED_PATH.read_text("utf-8")
    ids = set(re.findall(r'id:"([^"]+)"', text))
    ens = set()
    for m in re.findall(r'en:"([^"]+)"', text):
        ens.add(m.lower())
        ens.add(re.sub(r"\s*\([^)]*\)", "", m).strip().lower())
    zhs = set()
    for m in re.findall(r'zh:"([^"]+)"', text):
        zhs.add(m)
        zhs.add(re.sub(r"\s*[\(（][^()（）]*[\)）]", "", m).strip())
    return ids, ens, zhs

def main():
    raw = json.loads(RAW_PATH.read_text("utf-8"))
    pokes = fetch_pokemon()
    combined = raw + pokes

    curated_ids, curated_ens, curated_zhs = parse_curated_ids()
    print(f"Curated characters: {len(curated_ids)}")

    # Dictionaries for compact encoding
    REGIONS = ["JP","US","UK","CA","CN","PL","SE","FR","AU","KR","EU"]
    ARCHS = ["hero","knight","mage","gunner","ninja","fighter","creature","mecha","royal","boss","cowboy","pixel"]
    PACK_BITS = {"nintendo":1,"jrpg":2,"western":4,"souls":8,"fighter":16,"indie":32,"cn":64,"retro":128}
    GENDERS = {"M":0,"F":1,"X":2}

    seen_qids = set(curated_ids)
    seen_names = set(curated_ens) | set(z.lower() for z in curated_zhs)

    clean_rows = []
    skipped = 0
    for e in combined:
        qid = e["qid"]
        if qid in seen_qids:
            continue
        if is_blacklisted(e):
            skipped += 1
            continue
        en = clean_name(e.get("en",""))
        zh = to_simp(clean_name(e.get("zh","")))
        if not zh:
            zh = en
        if not en:
            en = zh
        norm_en = en.lower()
        norm_zh = zh.lower()
        # Check fuzzy collision with curated (e.g. "Mario" or "Link" or "Cloud Strife")
        if norm_en in seen_names or norm_zh in seen_names:
            continue
        seen_qids.add(qid)
        seen_names.add(norm_en)
        if norm_zh:
            seen_names.add(norm_zh)

        work_en = clean_name(e.get("workEn","")) or "Classic Video Game"
        work_zh = to_simp(clean_name(e.get("workZh",""))) or work_en
        yr = e.get("year")
        if not yr or yr < 1972 or yr > 2026:
            yr = 0

        region, packs, arch, gender, role_zh, role_en, tier = classify_entry(e)
        r_idx = REGIONS.index(region) if region in REGIONS else 1
        a_idx = ARCHS.index(arch)
        p_mask = 0
        for p in packs:
            p_mask |= PACK_BITS.get(p, 0)
        g_idx = GENDERS[gender]

        # Compact tuple:
        # [qid, zh, en, workZh, workEn, year, sl, tier, g_idx, r_idx, a_idx, p_mask, roleZh, roleEn]
        clean_rows.append([
            qid, zh, en, work_zh, work_en, yr, e.get("sl", 1), tier, g_idx, r_idx, a_idx, p_mask, role_zh, role_en
        ])

    # Sort by sitelinks desc
    clean_rows.sort(key=lambda x: (-x[6], x[0]))

    # Stats summary
    tier_counts = [0, 0, 0, 0, 0]
    for r in clean_rows:
        tier_counts[r[7]] += 1
    print(f"Filtered out: {skipped}")
    print(f"Clean Wikidata characters kept: {len(clean_rows)}")
    print(f"Tier breakdown (Wikidata only) N/R/SR/SSR/UR: {tier_counts}")
    print(f"Total library (Curated + Wikidata): {len(clean_rows) + len(curated_ids)}")
    print("Sample top 20 Wikidata characters:")
    for r in clean_rows[:20]:
        print(f"  {r[0]:10} T{r[7]} sl={r[6]:2} yr={r[5]:4} {r[1]:16} | {r[2]:24} | {r[3][:22]}")

    # Write compact JS module
    js_lines = [
        "// Auto-generated compact video game character database (Wikidata + Pokemon)",
        "// Row format: [id, zh, en, gameZh, gameEn, year, sitelinks, baseTier, genderIdx, regionIdx, archIdx, packMask, roleZh, roleEn]",
        f"export const REGIONS = {json.dumps(REGIONS)};",
        f"export const ARCHETYPES = {json.dumps(ARCHS)};",
        f"export const PACK_BITS = {json.dumps(PACK_BITS)};",
        "export const WIKIDATA_CHARACTERS = [",
    ]
    for r in clean_rows:
        js_lines.append(json.dumps(r, ensure_ascii=False, separators=(",", ":")) + ",")
    js_lines.append("];\n")

    OUT_PATH.write_text("\n".join(js_lines), "utf-8")
    size_kb = OUT_PATH.stat().st_size / 1024
    print(f"Wrote {OUT_PATH} ({size_kb:.1f} KB)")

if __name__ == "__main__":
    main()
