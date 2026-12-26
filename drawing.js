// Original architectural elevation. All dimensions are illustration coordinates.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const ink='#214eac', paper='#faf9f6'
const path=(d,fill='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke-width="'+w+'"/>'
const box=(x,y,w,h,c=paper)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
const shade='url(#hatch)'
let seed=8
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
function tree(x,y,s){
 return '<g transform="translate('+x+' '+y+') scale('+s+')">'+path('M-4 0L-1 -90L4 0Z',ink)+repeat(38,()=>{
 let a=rnd()*6.28,r=46*Math.sqrt(rnd()),cx=Math.cos(a)*r,cy=Math.sin(a)*r-95
 return path('M0 -30 Q'+(cx/3)+' '+(cy+20)+' '+cx+' '+cy)+path('M'+(cx-14)+' '+cy+repeat(18,i=>'l'+(5*Math.sin(i*.35)+rnd()*4-2)+' '+(-5*Math.cos(i*.35)+rnd()*4-2))+'Z',rnd()>.6?paper:shade,.7)
 })+'</g>'
}
function column(i){
 let x=166+i*32
 return '<g transform="translate('+x+' 0)">'+box(-11,322,22,5)+box(-9,319,18,3)+path('M-8 319L-6 224H6L8 319Z',paper)+repeat(7,j=>path('M'+(j*1.8-5)+' 225L'+(j*2.15-6)+' 318','none',j>4?1.5:.6))+path('M-6 227L-11 214H11L6 227Z',shade)+box(-12,212,24,3)+box(-8,224,16,2)+path('M-9 218q5 -4 6 3M9 218q-5 -4 -6 3')+'</g>'
}
module.exports=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 440" stroke="${ink}" fill="none" stroke-linejoin="round">
<defs><pattern id="hatch" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3L3 0" stroke-width=".95"/></pattern>
<pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="${ink}" stroke="none"/></pattern></defs>
<rect x="16" y="10" width="590" height="400" fill="url(#grid)" opacity=".32"/>
<g stroke-dasharray="4 5" opacity=".43"><path d="M310 3V433M70 135H550M145 56V408M475 56V408M8 350H610"/></g>
${path('M207 124C220 21 400 21 413 124Z',paper,2)}
${repeat(41,i=>{let d=(i-20)/20;return path('M310 47Q'+(310+96*d)+' 49 '+(310+102*d)+' 124','none',i>29?1.6:.7)})}
${box(201,119,218,6)}${box(196,126,228,5,shade)}${box(191,131,238,54)}
${repeat(16,i=>box(195+i*14.7,136,9,36,shade))}
${box(52,242,516,97)}${box(46,235,528,7,shade)}
${repeat(13,i=>box(52,248+7*i,516,.1))}
${repeat(12,i=>box(67+42*i,263,20,57,shade))}
${box(146,198,328,131,shade)}
${repeat(9,i=>box(174+32*i,246,16,79,ink))}
${repeat(10,column)}
${box(143,208,334,4,ink)}${box(142,187,336,21)}${box(138,182,344,6,shade)}
<text x="310" y="202" text-anchor="middle" fill="${ink}" stroke="none" font-family="Georgia,serif" font-size="10" letter-spacing="3">LIBRARY OF COLUMBIA UNIVERSITY</text>
${path('M134 183L310 134L486 183Z',paper,2)}
${path('M155 179L310 137L465 179Z',shade)}
${path('M171 177L310 141L449 177Z',paper)}
${repeat(8,i=>box(138-i*5,328+i*4,344+i*10,4,i%3?paper:shade))}
${tree(78,353,.94)}${tree(551,352,1.02)}
${repeat(13,i=>box(100-i*6,360+i*3.6,420+i*12,3.6))}
${path('M12 408H607M78 415H440M229 420H521M68 199q7 -4 12 3q4 -10 13 -9M99 177q5 -3 9 2q4 -7 9 -6M487 91q8 -5 14 2q4 -9 13 -8', 'none',1.4)}
</svg>`
