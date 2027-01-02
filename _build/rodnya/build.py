#!/usr/bin/env python3
"""Builds /rodnya/: one page per language from app.html, texts from lang/*.txt, kinship words from kin.js.
Edit app.html (Russian, English and Hebrew texts are inside it) or lang/*.txt, then run this file. Never edit rodnya/*.html by hand."""
import os,re,json,html,subprocess
B=os.path.dirname(os.path.abspath(__file__));O=os.path.join(B,'..','..','rodnya');SITE='https://nikolayshcherbakov.com'
app=open(B+'/app.html').read().replace('<!--COUNT-->','<script>\n'+open(B+'/count.js').read()+'</script>') # inline: the query is cleared from the address early
HEAD={'en':('Eng','Rodnya: free family tree maker online','Build your family tree online for free: parents, grandparents, great-grandparents. Photos, stories, voices, poster and GEDCOM. Fill it in together as a family.'),
'ru':('Рус','Родня: семейное древо онлайн бесплатно','Бесплатное семейное древо онлайн: родители, деды, прадеды и вся родня. Фото, истории, голоса, плакат и GEDCOM. Заполняйте вместе с роднёй.'),
'he':('עבר','Rodnya: עץ משפחה אונליין בחינם','בונים עץ משפחה בחינם: הורים, סבים, סבתות וכל הקרובים. תמונות, סיפורים, הקלטות קול, כרזה ו-GEDCOM. ממלאים יחד עם המשפחה.')}
ORDER=['en','ru','uk','he','es','pt','fr','de','it','tr','id','ar','hi','zh','ja','ko']
js=subprocess.run(['node','-e','const K=eval(require("fs").readFileSync(process.argv[1],"utf8"));console.log(JSON.stringify(Object.fromEntries(Object.entries(K).map(([l,k])=>[l,[k.kn.toString(),k.kl]]))))',B+'/kin.js'],capture_output=True,text=True,check=True).stdout
kin=json.loads(js);T={}
os.makedirs(O+'/lang',exist_ok=True)
for f in sorted(os.listdir(B+'/lang')):
    l=f[:-4];x=dict(line.split('=',1) for line in open(f'{B}/lang/{f}').read().split('\n') if '=' in line)
    HEAD[l]=(x.pop('_name'),x.pop('_title'),x.pop('_desc'));x.setdefault('foot',HEAD[l][1]);Q={'l':x.pop('l').split('|'),'d':x.pop('d').split('|')};assert len(Q['l'])==8 and len(Q['d'])==5,l;T[l]=dict(x)
    body=json.dumps({**x,'Q':Q,'kl':kin[l][1]},ensure_ascii=False)[:-1];fn=kin[l][0];assert fn.startswith('kn(')
    open(f'{O}/lang/{l}.js','w').write(f'(window.rodnyaL??={{}})[{json.dumps(l)}]={body},{fn}}};\n')
# the three built-in languages are read from app.html itself
src=app[app.index('const RU='):app.index('const LG=')]
T.update(json.loads(subprocess.run(['node','-e',src+';const o=x=>Object.fromEntries(Object.entries(x).filter(([,v])=>typeof v==="string"));console.log(JSON.stringify({ru:o(RU),en:o(EN),he:o(HE)}))'],capture_output=True,text=True,check=True).stdout))
ls=[l for l in ORDER if l in HEAD];url=lambda l:f'{SITE}/rodnya/'+('' if l=='en' else l+'/')
alt=''.join(f'<link rel="alternate" hreflang="{l}" href="{url(l)}">' for l in ls)+f'<link rel="alternate" hreflang="x-default" href="{url("en")}">'
import sys;sys.path.insert(0,B);import articles;ART,AS=articles.build(B,O,SITE,T,HEAD,ls,url)
app=app.replace('/*ART*/{}',json.dumps(ART,ensure_ascii=False))
app=app.replace('/*LN*/[]',json.dumps([[l,HEAD[l][0]] for l in ls],ensure_ascii=False))
for l in ls:
    t,d=HEAD[l][1],HEAD[l][2];e=html.escape;x={**T['en'],**T[l]}
    ld=json.dumps({'@context':'https://schema.org','@type':'WebApplication','name':'Rodnya','url':url(l),'description':d,'inLanguage':l,'applicationCategory':'LifestyleApplication','operatingSystem':'Any','offers':{'@type':'Offer','price':'0','priceCurrency':'USD'}},ensure_ascii=False)
    head=f'<title>{e(t)}</title>\n<meta name="description" content="{e(d)}">\n<link rel="canonical" href="{url(l)}">\n{alt}\n<meta property="og:title" content="{e(t)}"><meta property="og:description" content="{e(d)}"><meta property="og:url" content="{url(l)}"><meta property="og:type" content="website"><meta property="og:image" content="{SITE}/rodnya/cover.png"><meta name="twitter:card" content="summary_large_image">\n<script type="application/ld+json">{ld}</script>'
    p=app.replace('<!--HEAD-->',head).replace('<html lang="ru" data-page="">',f'<html lang="{l}" dir="{"rtl" if l in("he","ar") else "ltr"}"'+('' if l=='en' else f' data-page="{l}"')+'>')
    x={**x,'priv':x['privC'],'privH':x['privHC']}
    p=re.sub(r'(data-t="(\w+)"[^>]*>)([^<]*)<',lambda m:m[1]+e(x.get(m[2],m[3]),quote=False)+'<',p)
    p=re.sub(r'(<h1[^>]*>)([^<|]*)\|([^<]*)',r'\1\2<em>\3</em>',p)
    if l not in('en','ru','he'):p=p.replace('<script>{',f'<script src="/rodnya/lang/{l}.js"></script>\n<script>{{',1)
    dr=O if l=='en' else f'{O}/{l}';os.makedirs(dr,exist_ok=True);open(dr+'/index.html','w').write(p)
import shutil;shutil.copy(B+'/count.js',O+'/count.js')
# privacy pages
P=open(B+'/privacy.html').read();parts=re.findall(r'<!--(\w\w)\|(.*?)-->(.*?)(?=<!--\w\w\||\Z)',P,re.S)
PD={'en':'What the free family tree site Rodnya stores and where, who can see your tree, how to delete your data, and the rules of use.','ru':'Что хранит бесплатный сайт семейных деревьев «Родня» и где, кто видит ваше древо, как удалить данные и какие правила действуют.'}
css='body{margin:0;background:light-dark(#fff,#0b211a);color:light-dark(#12241d,#eaf4ee);font:17px/1.6 system-ui,sans-serif;color-scheme:light dark}:root{color-scheme:light dark}main{max-width:720px;margin:auto;padding:24px 18px 60px}h1{line-height:1.15}h2{margin:28px 0 6px;font-size:21px}a{color:light-dark(#0e6b4d,#9fd8bf)}'
for l,title,body in parts:
    u=f'{SITE}/rodnya/'+('ru/' if l=='ru' else '')+'privacy/';dr=O+('/ru' if l=='ru' else '')+'/privacy';os.makedirs(dr,exist_ok=True)
    open(dr+'/index.html','w').write(f'<!DOCTYPE html>\n<html lang="{l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><meta name="description" content="{PD[l]}"><link rel="canonical" href="{u}"><link rel="alternate" hreflang="en" href="{SITE}/rodnya/privacy/"><link rel="alternate" hreflang="ru" href="{SITE}/rodnya/ru/privacy/"><style>{css}</style></head><body><main>{body.strip()}</main></body></html>\n')
us=[url(l) for l in ls]
open(O+'/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+''.join(f'<url><loc>{u}</loc>'+''.join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{url(l)}"/>' for l in ls)+f'<xhtml:link rel="alternate" hreflang="x-default" href="{url("en")}"/></url>\n' for u in us)+''.join(f'<url><loc>{u}</loc>'+''.join(f'<xhtml:link rel="alternate" hreflang="{k}" href="{v}"/>' for k,v in g.items())+(f'<xhtml:link rel="alternate" hreflang="x-default" href="{g["en"]}"/>' if 'en' in g else '')+'</url>\n' for g in AS for u in g.values())+'</urlset>\n')
miss={l:[k for k in T['en'] if k not in T[l] and k not in('brand','priv','privH','foot')] for l in ls};print('pages',len(ls),'missing',{l:m for l,m in miss.items() if m})
