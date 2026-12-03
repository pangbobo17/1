# Cold-open timing plan: VO start times + anchor map old-anim-time -> new time
import json,soundfile as sf
D=[len(sf.read(f'../vo01/{i:02d}.wav')[0])/48000 for i in range(13)]
S={}; A=[(0,0),(4.2,4.2)]
S[0]=0.6
S[1]=4.3; S[2]=S[1]+D[1]+.15; S[3]=S[2]+D[2]+.15
A+=[(4.6,S[2]),(6.6,S[2]+D[2]+.05),(6.72,S[3]),(7.45,S[3]+D[3]+.2),(9.0,max(9.0,S[3]+D[3]+1.4))]
o=A[-1][1]; S[4]=o+.1; S[5]=S[4]+D[4]+.15; S[6]=S[5]+D[5]+.2
A+=[(9.3,S[5]),(11.15,S[5]+D[5]+.05),(11.28,S[6]),(12.15,S[6]+D[6]+.1),(13.4,S[6]+D[6]+1.2)]
o=A[-1][1]; S[7]=o+.1; S[8]=S[7]+D[7]+.15; S[9]=S[8]+D[8]+.2
A+=[(13.8,S[8]),(15.75,S[8]+D[8]+.1),(15.88,S[9]),(16.65,S[9]+D[9]+.15),(18.2,S[9]+D[9]+1.5)]
S[10]=A[-1][1]+.2; A+=[(22.2,max(22.2,S[10]+D[10]+.4))]
S[11]=A[-1][1]+0.05; A+=[(25.0,A[-1][1]+2.8)]
S[12]=A[-1][1]+.4; A+=[(25.5,S[12]+.1),(26.6,S[12]+1.3),(29.4,S[12]+D[12]+2.4),(30,S[12]+D[12]+3.0)]
for (a,b),(c,d) in zip(A,A[1:]): assert c>a and d>b,(a,b,c,d)
who=json.load(open('../lines01.json'))
talk={'narr':[],'hero':[],'mom':[],'boss':[],'friend':[]}
m={'YOU':'hero','MOM':'mom','DAWSON':'boss','MAYA':'friend','VO':'narr'}
for i,(w,_) in enumerate(who): talk[m[w]].append([round(S[i],3),round(D[i],3)])
open('timing.js','w').write(f"window.ANCH={json.dumps(A)};window.TALK={json.dumps(talk)};\n"
 "window.R=function(x){const A=window.ANCH;if(x<=A[0][0])return x;for(let i=1;i<A.length;i++)if(x<=A[i][0]){const [a,b]=A[i-1],[c,d]=A[i];return b+(x-a)*(d-b)/(c-a);}const [a,b]=A[A.length-1];return x-a+b;};\n")
json.dump({'starts':[S[i] for i in range(13)],'durs':D,'anch':A,'total':A[-1][1]},open('plan.json','w'),indent=1)
print('total',A[-1][1]); print(A)
