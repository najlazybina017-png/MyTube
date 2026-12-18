with open("index.html", "r", encoding="utf-8") as f:
    s = f.read()

# Убираем все повторяющиеся блоки urlInput/urlBtn
import re
s = re.sub(r'<button id="urlBtn".*?</button>', '', s, flags=re.S)
s = re.sub(r'<input id="urlInput".*?>', '', s, flags=re.S)

# Добавляем ОДИН раз поле + кнопку после addBtn
block = '''
<input id="urlInput" type="text" placeholder="Вставь ссылку..." style="width:100%;padding:12px;margin-top:8px;border-radius:8px;border:1px solid #303030;background:#1c1c1c;color:#fff;font-size:15px;">
<button id="urlBtn" style="margin-top:8px;width:100%;">➕ Добавить по ссылке</button>
'''
s = s.replace('<button id="addBtn">+ Добавить</button>', '<button id="addBtn">+ Добавить</button>' + block, 1)

# Добавляем кнопку infoBtn в шапку, если её нет
if 'id="infoBtn"' not in s:
    s = s.replace('<button id="settingsBtn">⚙</button>', '<button id="settingsBtn">⚙</button><button id="infoBtn">ℹ️</button>', 1)

with open("index.html", "w", encoding="utf-8") as f:
    f.write(s)

print("Done")
