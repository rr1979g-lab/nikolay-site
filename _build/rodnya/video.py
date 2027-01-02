"""Short video of Rodnya, 6.2 s, 1080x1920, silent, two slides: question → action. Texts: scenes/video-texts.json apps["family-tree"] (agreed with Nikolay, word for word).
python3 _build/rodnya/video.py <n 1-30> <ru|en> [out.mp4]     also writes <out>.jpg with three check frames. Needs: Pillow, playwright + chromium, ffmpeg."""
import sys,subprocess,os,json,html,tempfile
from PIL import Image
from playwright.sync_api import sync_playwright
S=os.path.dirname(os.path.abspath(__file__))+'/../../';S=os.path.normpath(S)+'/';n,l=sys.argv[1],sys.argv[2];O=sys.argv[3] if len(sys.argv)>3 else f'rodnya_{n}_{l}.mp4'
W,H=1080,1920;N=186;CUT=72;X=9;TMP=tempfile.mkdtemp()+'/'
t=next(x for x in json.load(open(S+'scenes/video-texts.json'))['apps']['family-tree'] if x['n']==n);k='' if l=='ru' else '_en'
q,a=html.escape(t['problem'+k]),html.escape(t['solution'+k]);pic=S+f'scenes/text/family-tree-{n}.jpg'
if not os.path.exists(pic):pic=S+'scenes/text/rodnya-3.jpg';print('no picture yet, using',pic)
b,c,u=('Родня','Начать бесплатно','nikolayshcherbakov.com/rodnya/ru') if l=='ru' else ('Rodnya','Start for free','nikolayshcherbakov.com/rodnya')
F=''.join(f"@font-face{{font-family:PTS;font-weight:700;src:url(file://{S}_build/rodnya/fonts/pt-serif-{s}-700-normal.woff2);unicode-range:{r}}}" for s,r in(('cyrillic','U+0400-04FF'),('latin','U+0000-00FF,U+2000-206F')))
css=F+'''*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;color:#fff;font-family:Inter,"DejaVu Sans",sans-serif;text-align:center;position:relative}.p{position:absolute;left:70px;right:70px}.t{font-family:PTS,serif;line-height:1.12;text-wrap:balance;text-shadow:0 4px 24px #000c,0 0 8px #0008}'''
size=lambda s,big:big if len(s)<34 else big-14 if len(s)<48 else big-28
P=dict(
 g1='<div style="position:absolute;inset:0;background:linear-gradient(#100d0af0,#100d0ae0 22%,#100d0a90 34%,#0000 50%,#0000 78%,#0008)"></div>',
 q=f'<div class="p t" style="top:190px;font-size:{size(q,118)}px">{q}</div>',
 g2='<div style="position:absolute;inset:0;background:linear-gradient(#06301ffa 0 36%,#06301fe0 47%,#06301f40 57%,#06301f20 62%,#06301fc8 69%,#06301fee 76%,#06301ff5)"></div>',
 e=f'<div class="p" style="top:140px"><img src="file://{S}rodnya/art/emblem.webp" style="height:230px;display:block;margin:0 auto 6px"><div class="t" style="font-size:92px;line-height:1">{b}</div></div>',
 a=f'<div class="p t" style="top:530px;font-size:{size(a,104)}px;color:#ffd75e">{a}</div>',
 c=f'<div class="p" style="top:1415px"><span style="display:inline-block;padding:34px 76px;border-radius:99px;background:linear-gradient(#ffdf55,#ffb400);color:#17230f;font-size:58px;font-weight:800;box-shadow:0 10px 30px #0008">{c}</span><div style="margin-top:30px;font-size:42px;font-weight:600">{u}</div></div>')
L={}
with sync_playwright() as p:
    br=p.chromium.launch();g=br.new_page(viewport={'width':W,'height':H})
    for k,h in P.items():
        open(TMP+'x.html','w').write(f'<!doctype html><html lang={l}><meta charset=utf-8><style>{css}</style>{h}');g.goto(f'file://{TMP}x.html');g.evaluate('document.fonts.ready');g.wait_for_timeout(120)
        if k=='a':assert g.evaluate("document.querySelector('.t').getBoundingClientRect().bottom")<960,'solution too long'
        g.screenshot(path=TMP+k+'.png',omit_background=True);L[k]=Image.open(TMP+k+'.png').convert('RGBA')
    br.close()
ease=lambda x:1-(1-max(0,min(1,x)))**3
def bg(im,z,cy):
    w,h=W/z,H/z;return im.transform((W,H),Image.AFFINE,(1/z,0,(W-w)/2,0,1/z,(H-h)*cy),Image.BICUBIC)
def put(c,L,t,z0=.9,solid=0):
    e=ease(t)
    if e<=0 and not solid:return
    z=z0+(1-z0)*e;k=L
    if z<.999:
        bx=L.getbbox();cx,cy=(bx[0]+bx[2])/2,(bx[1]+bx[3])/2;k=L.transform((W,H),Image.AFFINE,(1/z,0,cx-cx/z,0,1/z,cy-cy/z),Image.BICUBIC)
    if e<1 and not solid:k=k.copy();k.putalpha(k.getchannel('A').point(lambda v:int(v*e)))
    c.alpha_composite(k)
A,B=[Image.open(f).convert('RGB').resize((W,H)) for f in(pic,S+'scenes/text/rodnya-2.jpg')]
def one(f):
    c=bg(A,1+.07*f/CUT,.75).convert('RGBA');c.alpha_composite(L['g1']);put(c,L['q'],f/10,.95,1);return c
def two(f):
    t=f-CUT;c=bg(B,1.09-.06*t/(N-CUT),.55).convert('RGBA');c.alpha_composite(L['g2']);put(c,L['e'],t/9,.8);put(c,L['a'],(t-5)/9);put(c,L['c'],(t-17)/9,.8);return c
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-f','lavfi','-i','anullsrc=r=44100:cl=stereo','-shortest','-c:v','libx264','-crf',os.environ.get('CRF','20'),'-preset','slow','-pix_fmt','yuv420p','-maxrate','4M','-bufsize','6M','-c:a','aac','-b:a','64k','-movflags','+faststart',TMP+'o.mp4'],stdin=subprocess.PIPE);chk=[]
for f in range(N):
    c=one(f) if f<CUT else Image.blend(one(f),two(f),(f-CUT+1)/(X+1)) if f<CUT+X else two(f);c=c.convert('RGB');p.stdin.write(c.tobytes())
    if f in(0,50,180):chk.append(c.resize((360,640)))
p.stdin.close();assert p.wait()==0
import shutil;shutil.move(TMP+'o.mp4',O);M=Image.new('RGB',(1096,640))
for i,c in enumerate(chk):M.paste(c,(i*368,0))
M.save(O+'.jpg',quality=88);print(O,os.path.getsize(O)//1024,'KB')
