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
 kl:[['suami','istri'],['ayah mertua','ibu mertua'],['ipar','ipar'],'keluarga pasangan',['menantu','menantu'],['suami: ','istri: '],'kerabat lewat pernikahan']}
})
