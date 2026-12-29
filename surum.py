"""Yayından önce çalıştır: her dosyaya içeriğinden sürüm verir, tarayıcı eski dosyayı yenisiyle karıştırmaz."""
import glob, hashlib, json, re
v = lambda f: hashlib.sha1(open(f, 'rb').read().replace(b'\r\n', b'\n')).hexdigest()[:8]
s = open('index.html', encoding='utf8').read()
s = re.sub(r'<script type="importmap">.*?</script>', '', s)
m = json.dumps({'imports': {'./' + f: f'./{f}?s={v(f)}' for f in sorted(glob.glob('*.js'))}}, separators=(',', ':'))
s = re.sub(r'\./ui\.css(\?s=\w+)?', './ui.css?s=' + v('ui.css'), s)
s = re.sub(r'<script type="module".*?</script>', lambda _: f'<script type="importmap">{m}</script><script type="module">import "./main.js"</script>', s, flags=re.S)
open('index.html', 'w', encoding='utf8', newline='\n').write(s)
print('tamam')
