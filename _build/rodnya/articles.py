"""Family history articles of Rodnya. Called from build.py. Sources: articles.json (order, newest first) + articles/<slug>/<lang>.json.
A language gets a page only when its file exists. Never edit rodnya/**/articles/ by hand."""
import os,json,html,shutil
from datetime import date
CSS='''@import url("https://fonts.googleapis.com/css2?family=PT+Serif:wght@700&display=swap");
:root{color-scheme:light dark;--g:#0e4a37;--a:light-dark(#0e6b4d,#9fd8bf);--card:light-dark(#fff,#12352a)}*{box-sizing:border-box}
body{margin:0;background:light-dark(#f3f7f2,#0b211a);color:light-dark(#12241d,#eaf4ee);font:18px/1.65 system-ui,sans-serif;overflow-wrap:break-word}
header{background:var(--g);color:#fff}header div{max-width:1040px;margin:auto;padding:12px 18px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}header a{color:#fff;text-decoration:none;display:inline-flex;align-items:center;gap:10px;min-height:44px}header .n{font:700 24px "PT Serif",Georgia,serif}header .n+a{margin-inline-start:auto}header img{width:40px;height:40px}
main{max-width:740px;margin:auto;padding:22px 18px 50px}main.w{max-width:1040px}h1,h2{font-family:"PT Serif",Georgia,serif;line-height:1.2;text-wrap:balance}h1{font-size:clamp(28px,6vw,42px);margin:12px 0}h2{font-size:25px;margin:34px 0 8px}h3{font-size:19px;margin:18px 0 4px;line-height:1.35}
a{color:var(--a)}p{margin:10px 0}li{margin:7px 0}ul,ol{padding-inline-start:24px}.pic{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:18px;display:block;margin:16px 0}.lead{font-size:20px}time,.nav{font-size:15px;opacity:.85}
.cta{margin:36px 0;padding:24px;border-radius:20px;background:var(--g);color:#fff}.cta h2{margin:0 0 6px}.cta a{display:inline-flex;align-items:center;min-height:50px;margin-top:8px;padding:8px 24px;border-radius:999px;background:#fff;color:#0e4a37;font-weight:700;text-decoration:none}
.l{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:18px;padding:0;list-style:none}.l li{margin:0;max-width:480px}.l a{display:block;height:100%;border-radius:18px;overflow:hidden;background:var(--card);color:inherit;text-decoration:none;box-shadow:0 2px 10px #0002}.l img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;display:block}.l b{display:block;padding:14px 16px 4px;line-height:1.3;font-size:19px}.l span{display:block;padding:0 16px 16px;font-size:16px}
.lg{display:flex;flex-wrap:wrap;gap:4px 16px;margin-top:34px;font-size:16px}.lg a{min-height:40px;display:inline-flex;align-items:center}a:focus-visible{outline:3px solid #e0a63a;outline-offset:2px}'''
def build(B,O,SITE,T,HEAD,ORDER,url):
    """returns {lang:[[slug,title],…]} for the home page and the list of sitemap groups"""
    from PIL import Image
    e=lambda s:html.escape(s,quote=False);q=html.escape;A=json.load(open(B+'/articles.json'));D={};seen=set()
    for a in A:
        assert a['slug'] not in seen,a;seen.add(a['slug']);date.fromisoformat(a['date'])
        for l in ORDER:
            f=f'{B}/articles/{a["slug"]}/{l}.json'
            if os.path.exists(f):
                d=json.load(open(f));assert d['title'] and d['description'] and d['lead'] and d['sections'],f;D[a['slug'],l]=d
    for l in ORDER:shutil.rmtree((O if l=='en' else f'{O}/{l}')+'/articles',ignore_errors=True)
    os.makedirs(O+'/articles/img',exist_ok=True);ver=[]
    for a in A:
        src=f'{B}/../../scenes/text/{a.get("pic","-")}.jpg';a['pic_ok']=os.path.exists(src)
        im=Image.open(src if a['pic_ok'] else O+'/cover.png').convert('RGB');w,h=im.size;H=min(h,round(w*9/16));y=round((h-H)*a.get('y',.5))
        im=im.crop((0,y,w,y+H)).resize((1200,675),Image.LANCZOS);im.save(f'{O}/articles/img/{a["slug"]}.jpg',quality=82,optimize=True);im.resize((800,450),Image.LANCZOS).save(f'{O}/articles/img/{a["slug"]}.webp',quality=78)
    langs=lambda s:[l for l in ORDER if (s,l) in D];iu=lambda l:url(l)+'articles/';au=lambda s,l:iu(l)+s+'/'
    idx=[l for l in ORDER if any(k[1]==l for k in D)];sm=[]
    def page(l,us,title,desc,body,ld,img,typ):
        x={**T['en'],**T[l]};path=lambda u:u[len(SITE):]
        alt=''.join(f'<link rel="alternate" hreflang="{k}" href="{u}">' for k,u in us.items())+(f'<link rel="alternate" hreflang="x-default" href="{us["en"]}">' if 'en' in us else '')
        h=f'''<!DOCTYPE html>
<html lang="{l}" dir="{"rtl" if l in("he","ar") else "ltr"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)}</title>
<meta name="description" content="{q(desc)}"><link rel="canonical" href="{us[l]}">{alt}
<meta property="og:title" content="{q(title)}"><meta property="og:description" content="{q(desc)}"><meta property="og:url" content="{us[l]}"><meta property="og:type" content="{typ}"><meta property="og:image" content="{img}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/rodnya/art/emblem.webp"><link rel="stylesheet" href="/rodnya/articles/style.css"><script src="/rodnya/count.js" defer></script>
{"".join('<script type="application/ld+json">'+json.dumps(z,ensure_ascii=False).replace("</","<\\/")+"</script>" for z in ld)}</head><body>
<header><div><a class="n" href="{path(url(l))}"><img src="/rodnya/art/emblem.webp" alt="" width="40" height="40">{e(x.get("brand","Rodnya"))}</a><a href="{path(iu(l))}">{e(x["aNav"])}</a></div></header>
{body}</body></html>
'''
        f=O+path(us[l])[len('/rodnya'):];os.makedirs(f,exist_ok=True);open(f+'index.html','w').write(h)
    def lgs(l,us):
        N=' '.join(f'<a href="{u[len(SITE):]}" hreflang="{k}" lang="{k}">{e(NAME[k])}</a>' for k,u in us.items() if k!=l);return f'<nav class="lg">{N}</nav>' if N else ''
    NAME=dict(en='English',ru='Русский',uk='Українська',he='עברית',es='Español',pt='Português',fr='Français',de='Deutsch',it='Italiano',tr='Türkçe',id='Indonesia',ar='العربية',hi='हिन्दी',zh='中文',ja='日本語',ko='한국어')
    card=lambda s,l:f'<li><a href="{au(s,l)[len(SITE):]}"><img src="/rodnya/articles/img/{s}.webp" alt="" width="800" height="450" loading="lazy"><b>{e(D[s,l]["title"])}</b><span>{e(D[s,l]["description"])}</span></a></li>'
    def cta(l):
        x={**T['en'],**T[l]};return f'<section class="cta"><h2>{e(x["aCta"])}</h2><p>{e(x["aCtaP"])}</p><a href="{url(l)[len(SITE):]}">{e(x["start"])}</a></section>'
    for l in idx:
        x={**T['en'],**T[l]};S=[a['slug'] for a in A if (a['slug'],l) in D];us={k:iu(k) for k in idx}
        page(l,us,x['aT'],x['aD'],f'<main class="w"><h1>{e(x["art"])}</h1><p class="lead">{e(x["artP"])}</p><ul class="l">{"".join(card(s,l) for s in S)}</ul>{cta(l)}{lgs(l,us)}</main>',[{'@context':'https://schema.org','@type':'CollectionPage','name':x['aT'],'url':iu(l),'inLanguage':l}],SITE+'/rodnya/cover.png','website')
    if idx:sm.append({k:iu(k) for k in idx})
    for i,a in enumerate(A):
        s=a['slug'];us={k:au(s,k) for k in langs(s)}
        if us:sm.append(us)
        for l in us:
            d=D[s,l];x={**T['en'],**T[l]};img=f'{SITE}/rodnya/articles/img/{s}.jpg';P=lambda L:''.join(f'<p>{e(p)}</p>' for p in L or [])
            b=''.join(f'<h2>{e(c["h"])}</h2>{P(c.get("p"))}'+('<ul>'+''.join(f'<li>{e(t)}</li>' for t in c['list'])+'</ul>' if c.get('list') else '')+P(c.get('after')) for c in d['sections'])
            fq=d.get('faq') or [];faq=f'<h2>{e(x["aFaq"])}</h2>'+''.join(f'<h3>{e(f["q"])}</h3><p>{e(f["a"])}</p>' for f in fq) if fq else ''
            more=[z['slug'] for z in A[i+1:]+A[:i] if (z['slug'],l) in D][:3];mr=f'<h2>{e(x["aMore"])}</h2><ul class="l">{"".join(card(z,l) for z in more)}</ul>' if more else ''
            ld=[{'@context':'https://schema.org','@type':'BlogPosting','headline':d['title'],'description':d['description'],'image':img,'datePublished':a['date'],'dateModified':a.get('updated',a['date']),'inLanguage':l,'mainEntityOfPage':us[l],'author':{'@type':'Person','name':'Nikolay Shcherbakov','url':SITE+'/'},'publisher':{'@type':'Person','name':'Nikolay Shcherbakov','url':SITE+'/'}},
             {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':n+1,'name':t,'item':u} for n,(t,u) in enumerate([(x.get('brand','Rodnya'),url(l)),(x['art'],iu(l)),(d['title'],us[l])])]}]
            if fq:ld.append({'@context':'https://schema.org','@type':'FAQPage','mainEntity':[{'@type':'Question','name':f['q'],'acceptedAnswer':{'@type':'Answer','text':f['a']}} for f in fq]})
            page(l,us,d['title'],d['description'],f'<main><article><p class="nav"><a href="{iu(l)[len(SITE):]}">{e(x["artAll"])}</a> · <time datetime="{a["date"]}">{a["date"]}</time></p><script>try{{document.querySelector("time").textContent=new Date("{a["date"]}T12:00").toLocaleDateString(document.documentElement.lang,{{dateStyle:"long"}})}}catch{{}}</script><h1>{e(d["title"])}</h1><img class="pic" src="/rodnya/articles/img/{s}.jpg" alt="" width="1200" height="675"><p class="lead">{e(d["lead"])}</p>{b}{faq}</article>{cta(l)}{mr}{lgs(l,us)}</main>',ld,img,'article')
    open(O+'/articles/style.css','w').write(CSS)
    print('articles',len(A),{a['slug']:len(langs(a['slug'])) for a in A},'no picture:',[a['slug'] for a in A if not a['pic_ok']])
    return {l:[[s,D[s,l]['title']] for s in [a['slug'] for a in A if (a['slug'],l) in D][:3]] for l in idx},sm
