// kn(up, down, female): blood relation; kl: husband/wife, parents-in-law, siblings-in-law, partner's family, children-in-law, "husband: "/"wife: ", by marriage
({
uk:{kn(u,d,f){const g=(m,w)=>f?w:m,p=n=>'пра'.repeat(Math.max(0,n)),x=['','двоюрідн','троюрідн','чотириюрідн'],a=g('ий ','а '),far=g('далекий родич','далека родичка');
 if(!u&&!d)return'я';if(!d)return u===1?g('батько','мати'):p(u-2)+g('дід','бабуся');if(!u)return d===1?g('син','дочка'):p(d-2)+g('онук','онука');
 if(u===d)return u===1?g('брат','сестра'):x[u-1]?x[u-1]+a+g('брат','сестра'):far;
 if(u>d){const k=u-d;if(k===1)return d===1?g('дядько','тітка'):x[d-1]?x[d-1]+a+g('дядько','тітка'):far;return x[d]?x[d]+a+p(k-2)+g('дід','бабуся'):far}
 const k=d-u;if(k===1)return(u>1&&x[u-1]?x[u-1]+a:u>3?'далек'+a:'')+g('племінник','племінниця');return u===1&&k===2?g('внучатий племінник','внучата племінниця'):far},
 kl:[['чоловік','дружина'],['тесть / свекор','теща / свекруха'],['шурин / дівер','зовиця / своячка'],'рідня чоловіка чи дружини',['зять','невістка'],['чоловік: ','дружина: '],'родич через шлюб']},
es:{kn(u,d,f){const g=(m,w)=>f?w:m,far='pariente',o=g('segundo','segunda');if(!u&&!d)return'yo';
 if(!d)return[,g('padre','madre'),g('abuelo','abuela'),g('bisabuelo','bisabuela'),g('tatarabuelo','tatarabuela')][u]||g('antepasado','antepasada');if(!u)return[,g('hijo','hija'),g('nieto','nieta'),g('bisnieto','bisnieta'),g('tataranieto','tataranieta')][d]||'descendiente';
 if(u===d)return u===1?g('hermano','hermana'):g('primo','prima')+(['',' '+o,' '+g('tercero','tercera')][u-2]??' '+g('lejano','lejana'));
 if(u===1)return[,,g('sobrino','sobrina'),g('sobrino nieto','sobrina nieta'),g('sobrino bisnieto','sobrina bisnieta')][d]||far;if(d===1)return[,,g('tío','tía'),g('tío abuelo','tía abuela'),g('tío bisabuelo','tía bisabuela')][u]||far;
 return u===3&&d===2?g('tío ','tía ')+o:u===2&&d===3?g('sobrino ','sobrina ')+o:far},
 kl:[['marido','esposa'],['suegro','suegra'],['cuñado','cuñada'],'familia de la pareja',['yerno','nuera'],['marido: ','esposa: '],'pariente político']},
de:{kn(u,d,f){const g=(m,w)=>f?w:m,U=(n,w)=>n>0?'Ur'+'ur'.repeat(n-1)+w.toLowerCase():w,far=g('Verwandter','Verwandte');if(!u&&!d)return'ich';
 if(!d)return u===1?g('Vater','Mutter'):U(u-2,g('Großvater','Großmutter'));if(!u)return d===1?g('Sohn','Tochter'):U(d-2,g('Enkel','Enkelin'));
 if(u===d)return u===1?g('Bruder','Schwester'):g('Cousin','Cousine')+(u>2?` ${u-1}. Grades`:'');
 if(u===1)return d===2?g('Neffe','Nichte'):U(d-3,g('Großneffe','Großnichte'));if(d===1)return u===2?g('Onkel','Tante'):U(u-3,g('Großonkel','Großtante'));return far},
 kl:[['Ehemann','Ehefrau'],['Schwiegervater','Schwiegermutter'],['Schwager','Schwägerin'],'Familie des Partners',['Schwiegersohn','Schwiegertochter'],['Ehemann: ','Ehefrau: '],'angeheiratet']},
fr:{kn(u,d,f){const g=(m,w)=>f?w:m,A=(n,w)=>'arrière-'.repeat(Math.max(0,n))+w;if(!u&&!d)return'moi';
 if(!d)return u===1?g('père','mère'):A(u-2,g('grand-père','grand-mère'));if(!u)return d===1?g('fils','fille'):A(d-2,g('petit-fils','petite-fille'));
 if(u===d)return u===1?g('frère','sœur'):u===2?g('cousin','cousine'):u===3?g('cousin issu de germain','cousine issue de germain'):g('cousin éloigné','cousine éloignée');
 if(u===1)return d===2?g('neveu','nièce'):A(d-3,g('petit-neveu','petite-nièce'));if(d===1)return u===2?g('oncle','tante'):A(u-3,g('grand-oncle','grand-tante'));return g('cousin éloigné','cousine éloignée')},
 kl:[['mari','femme'],['beau-père','belle-mère'],['beau-frère','belle-sœur'],'belle-famille',['gendre','belle-fille'],['mari : ','femme : '],'parent par alliance']},
pt:{kn(u,d,f){const g=(m,w)=>f?w:m,far='parente';if(!u&&!d)return'eu';
 if(!d)return[,g('pai','mãe'),g('avô','avó'),g('bisavô','bisavó'),g('trisavô','trisavó')][u]||g('antepassado','antepassada');if(!u)return[,g('filho','filha'),g('neto','neta'),g('bisneto','bisneta'),g('trineto','trineta')][d]||'descendente';
 if(u===d)return u===1?g('irmão','irmã'):g('primo','prima')+(u>2?` de ${u-1}º grau`:'');
 if(u===1)return[,,g('sobrinho','sobrinha'),g('sobrinho-neto','sobrinha-neta'),g('sobrinho-bisneto','sobrinha-bisneta')][d]||far;if(d===1)return[,,g('tio','tia'),g('tio-avô','tia-avó'),g('tio-bisavô','tia-bisavó')][u]||far;return far},
 kl:[['marido','esposa'],['sogro','sogra'],['cunhado','cunhada'],'família do cônjuge',['genro','nora'],['marido: ','esposa: '],'parente por casamento']},
it:{kn(u,d,f){const g=(m,w)=>f?w:m,far='parente';if(!u&&!d)return'io';
 if(!d)return[,g('padre','madre'),g('nonno','nonna'),g('bisnonno','bisnonna'),g('trisnonno','trisnonna')][u]||g('antenato','antenata');if(!u)return[,g('figlio','figlia'),'nipote','pronipote'][d]||'discendente';
 if(u===d)return u===1?g('fratello','sorella'):g('cugino','cugina')+(u>2?` di ${u-1}º grado`:'');
 if(u===1)return[,,'nipote','pronipote'][d]||far;if(d===1)return[,,g('zio','zia'),g('prozio','prozia')][u]||far;return far},
 kl:[['marito','moglie'],['suocero','suocera'],['cognato','cognata'],'famiglia del partner',['genero','nuora'],['marito: ','moglie: '],'parente acquisito']},
tr:{kn(u,d,f){const g=(m,w)=>f?w:m,far='akraba',b=n=>'büyük '.repeat(Math.max(0,n));if(!u&&!d)return'ben';
 if(!d)return u===1?g('baba','anne'):u<6?b(u-2)+g('büyükbaba','büyükanne'):'ata';if(!u)return[,g('oğul','kız'),'torun','torun çocuğu'][d]||'torunların soyu';
 if(u===d)return u===1?g('erkek kardeş','kız kardeş'):u===2?'kuzen':'uzak kuzen';if(u===1)return d===2?'yeğen':d===3?'yeğen çocuğu':far;if(d===1)return u===2?g('amca / dayı','hala / teyze'):u===3?g('büyük amca / dayı','büyük hala / teyze'):far;return far},
 kl:[['koca','karı'],['kayınpeder','kayınvalide'],['kayınbirader','baldız / görümce'],'eşin ailesi',['damat','gelin'],['kocası: ','karısı: '],'evlilik yoluyla akraba']},
id:{kn(u,d,f){const g=(m,w)=>f?w:m,far='kerabat';if(!u&&!d)return'saya';
 if(!d)return[,g('ayah','ibu'),g('kakek','nenek'),'buyut'][u]||'leluhur';if(!u)return[,g('anak laki-laki','anak perempuan'),'cucu','cicit'][d]||'keturunan';
 if(u===d)return u===1?g('saudara','saudari'):u===2?'sepupu':'sepupu jauh';if(u===1)return d===2?'keponakan':d===3?'cucu keponakan':far;if(d===1)return u===2?g('paman','bibi'):u===3?'saudara kakek / nenek':far;return far},
 kl:[['suami','istri'],['ayah mertua','ibu mertua'],['ipar','ipar'],'keluarga pasangan',['menantu','menantu'],['suami: ','istri: '],'kerabat lewat pernikahan']},
// Arabic, Hindi, Chinese, Japanese and Korean name paternal and maternal kin (or elder and younger) differently; the side is not known here, so both words are given
ar:{kn(u,d,f){const g=(m,w)=>f?w:m,far=g('قريب','قريبة');if(!u&&!d)return'أنا';
 if(!d)return[,g('الأب','الأم'),g('الجد','الجدة'),g('والد الجد','والدة الجد')][u]||g('جد أعلى','جدة عليا');if(!u)return[,g('ابن','ابنة'),g('حفيد','حفيدة'),g('ابن حفيد','ابنة حفيد')][d]||'من الذرية';
 if(u===d)return u===1?g('أخ','أخت'):u===2?g('ابن عم / خال','ابنة عم / خال'):g('قريب بعيد','قريبة بعيدة');if(u===1)return d===2?g('ابن أخ / أخت','ابنة أخ / أخت'):d===3?g('حفيد أخ / أخت','حفيدة أخ / أخت'):far;if(d===1)return u===2?g('عم / خال','عمة / خالة'):u===3?g('عم / خال أحد الوالدين','عمة / خالة أحد الوالدين'):far;return far},
 kl:[['زوج','زوجة'],['حمو','حماة'],['أخو الزوج / الزوجة','أخت الزوج / الزوجة'],'عائلة الزوج / الزوجة',['زوج الابنة','زوجة الابن'],['زوج: ','زوجة: '],'قريب بالمصاهرة']},
hi:{kn(u,d,f){const g=(m,w)=>f?w:m,far='रिश्तेदार';if(!u&&!d)return'मैं';
 if(!d)return[,g('पिता','माता'),g('दादा / नाना','दादी / नानी'),g('परदादा / परनाना','परदादी / परनानी')][u]||'पूर्वज';if(!u)return[,g('बेटा','बेटी'),g('पोता / नाती','पोती / नातिन'),g('परपोता / परनाती','परपोती / परनातिन')][d]||'वंशज';
 if(u===d)return u===1?g('भाई','बहन'):u===2?g('चचेरा / ममेरा भाई','चचेरी / ममेरी बहन'):g('दूर का भाई','दूर की बहन');if(u===1)return d===2?g('भतीजा / भांजा','भतीजी / भांजी'):far;if(d===1)return u===2?g('चाचा / मामा','बुआ / मौसी'):far;return far},
 kl:[['पति','पत्नी'],['ससुर','सास'],['साला / देवर','साली / ननद'],'जीवनसाथी का परिवार',['दामाद','बहू'],['पति: ','पत्नी: '],'शादी से रिश्तेदार']},
zh:{kn(u,d,f){const g=(m,w)=>f?w:m,far='亲戚';if(!u&&!d)return'我';
 if(!d)return[,g('父亲','母亲'),g('祖父 / 外祖父','祖母 / 外祖母'),g('曾祖父','曾祖母'),g('高祖父','高祖母')][u]||'祖先';if(!u)return[,g('儿子','女儿'),g('孙子 / 外孙','孙女 / 外孙女'),g('曾孙','曾孙女'),g('玄孙','玄孙女')][d]||'后代';
 if(u===d)return u===1?g('兄弟','姐妹'):u===2?g('堂 / 表兄弟','堂 / 表姐妹'):g('远房兄弟','远房姐妹');if(u===1)return d===2?g('侄子 / 外甥','侄女 / 外甥女'):d===3?g('侄孙 / 甥孙','侄孙女 / 甥孙女'):far;if(d===1)return u===2?g('叔伯 / 舅舅','姑姑 / 姨妈'):u===3?g('叔伯祖 / 舅公','姑婆 / 姨婆'):far;return far},
 kl:[['丈夫','妻子'],['岳父 / 公公','岳母 / 婆婆'],['配偶的兄弟','配偶的姐妹'],'配偶的家人',['女婿','儿媳'],['丈夫：','妻子：'],'姻亲']},
ja:{kn(u,d,f){const g=(m,w)=>f?w:m,far='親戚';if(!u&&!d)return'私';
 if(!d)return[,g('父','母'),g('祖父','祖母'),g('曾祖父','曾祖母'),g('高祖父','高祖母')][u]||'先祖';if(!u)return[,g('息子','娘'),g('孫','孫娘'),'ひ孫','玄孫'][d]||'子孫';
 if(u===d)return u===1?g('兄弟','姉妹'):u===2?'いとこ':u===3?'はとこ':'遠い親戚';if(u===1)return d===2?g('甥','姪'):d===3?g('又甥','又姪'):far;if(d===1)return u===2?g('おじ','おば'):u===3?g('大おじ','大おば'):far;return far},
 kl:[['夫','妻'],['義父','義母'],['義理の兄弟','義理の姉妹'],'配偶者の家族',['婿','嫁'],['夫：','妻：'],'姻戚']},
ko:{kn(u,d,f){const g=(m,w)=>f?w:m,far='친척';if(!u&&!d)return'나';
 if(!d)return[,g('아버지','어머니'),g('할아버지','할머니'),g('증조할아버지','증조할머니'),g('고조할아버지','고조할머니')][u]||'조상';if(!u)return[,g('아들','딸'),g('손자','손녀'),g('증손자','증손녀'),g('고손자','고손녀')][d]||'후손';
 if(u===d)return u===1?g('형제','자매'):u===2?'사촌':u===3?'육촌':'먼 친척';if(u===1)return d===2?g('조카','조카딸'):d===3?'조카의 자녀':far;if(d===1)return u===2?g('삼촌 / 외삼촌','고모 / 이모'):u===3?g('조부모의 형제','조부모의 자매'):far;return u===3&&d===2?'오촌':far},
 kl:[['남편','아내'],['시아버지 / 장인','시어머니 / 장모'],['배우자의 형제','배우자의 자매'],'배우자의 가족',['사위','며느리'],['남편: ','아내: '],'혼인으로 맺은 친척']}
})
