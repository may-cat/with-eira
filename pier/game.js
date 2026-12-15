(()=>{var{PI:e0,sin:V0,cos:c0}=Math,N8=(J,Q=0,$=1)=>Math.max(Q,Math.min($,J)),Z8=(J,Q,$)=>J+(Q-J)*$;function CU(J){let Q=N8(J);return Q*Q*(3-2*Q)}var M0=(J,Q,$)=>CU((J-Q)/($-Q)),t7=(J)=>Math.atan2(V0(J),c0(J)),j6=5.25,U7=7.2,EW=-43.2,SQ=-156.8,S6=57,f7=79.4,e7=136,e8=54,AH=20;function J6(J){let Q=N8(J/e8),$=M0(J,18,33),W=M0(J,0,7)*(1-M0(J,46,54)),Z=Math.PI*(1-$)+0.021*V0(J*1.41)*W,K=Q<0.16?Q*Q/0.32:Q>0.84?0.84-(1-Q)*(1-Q)/0.32:Q-0.08;return{x:U7,y:Z8(j6,2.52,$)+V0($*e0)*4.767+W*(0.103*V0(J*1.95)+0.056*V0(J*0.891)),z:Z8(EW,SQ,K/0.84),roll:Z,gravity:$,speed:W}}function PU(J){if(J<AH){let Q=M0(J,-4,19);return{x:Z8(-11.6,0,Q),y:9.91-2.16*M0(J,8,18),z:25-J,roll:0}}if(J<32){let Q=e0*M0(J,20,32);return{x:1.25*V0(Q),y:6.5+1.25*c0(Q),z:25-J,roll:Q}}return{x:U7*M0(J,32,53),y:j6,z:25-J,roll:e0}}function j9(J){return{x:3.553*M0(J,57.4,63.246)*(1-M0(J,73.39,79.18)),z:68.2-J}}function NW(J){let Q=U7,$=SQ-11.2-(J-f7);if(J>89)Q+=3.2*M0(J,89,99);if(J>=99){let W=N8((J-99)/21)*e0;Q+=21/e0*(1-c0(W)),$=-187.6-21/e0*V0(W)+Math.max(0,J-120)}return{x:Q,y:2.52+2.903*M0(J,89,106)-4.827*M0(J,111,135),z:$,roll:0}}function GW(J){return J<S6?PU(J):J<=f7?j9(J):NW(J)}function J7(J,Q=0,$=0,W=0){if(J>=S6&&J<=f7){let U=J6(Q),G=j9(J),N=j9(J+0.01).x-j9(J-0.01).x,E=-Math.atan2(N,0.02),q=G.x+$*c0(E);return{x:U.x+q*c0(U.roll)+W*V0(U.roll),y:U.y-q*V0(U.roll)+W*c0(U.roll),z:U.z+G.z-$*V0(E),heading:0,turn:E,roll:U.roll}}let Z=GW(J),K=GW(J+0.001),H=GW(J-0.001),Y=J>=AH&&J<=32||Math.abs(J-S6)<0.01||Math.abs(J-f7)<0.01?0:Math.atan2(H.x-K.x,H.z-K.z),X=c0(Z.roll)*$+V0(Z.roll)*W;return{x:Z.x+c0(Y)*X,y:Z.y+c0(Z.roll)*W-V0(Z.roll)*$,z:Z.z-V0(Y)*X,heading:Y,turn:0,roll:Z.roll}}var v6=(J)=>J>=S6&&J<=f7,{abs:v9,min:SJ,max:R6,hypot:jQ}=Math,OW=68.2,jJ=76.55,FW=-0.24,TH=(J)=>v6(J)?j9(J).x+FW:FW;function SH(J,Q=0,$=0){let W=J.p;if(!v6(W)){let H=M0(J.rest,0,1.35);return J7(W-M0(W,130,136)*1.156,J.sail,Z8(J.lane,FW,H)+$,Q)}let Z=J6(J.sail),K=J.lane+$;return{x:Z.x+K*c0(Z.roll)+Q*V0(Z.roll),y:Z.y-K*V0(Z.roll)+Q*c0(Z.roll),z:Z.z+OW-W,roll:Z.roll,heading:0,turn:J7(W,J.sail).turn}}var jH=[[-2.46,1.6,-5.51,5.51],[-3.75,-1.774,-6.8,-5.64],[-2.978,-1.574,6.321,7.597],[-3.267,-1.181,-8.956,-7.788],[3.598,4.811,6.019,8.107]];for(let J of[-3.23,3.23])for(let Q of[-7.93,7.93])jH.push([J-0.438,J+0.438,Q-0.438,Q+0.438]);function vQ(J){if(v6(J)){let K=v9(J-OW),H=SJ(4.683-0.65*(K/9.81)**6,1.134+R6(0,10.22-K)*3.17);return[-H,H]}if(J>f7){let K=1.134+0.139*M0(J,f7,81)+0.104*M0(J,89,90);return[-K,K]}let $=1.954-0.39*(M0(J,18.42,20)*(1-M0(J,32,33.34)))-0.82*M0(J,55.03,S6),W=-$,Z=$;for(let K of[1.71,6.437,36.132,43.72])W=R6(W,-1.048-1.42*R6(0,v9(J-K)-0.514));W=R6(W,-1.414-R6(0,v9(J-9.457)-0.595));for(let K of[36.725,40.45,44.175,47.9])Z=SJ(Z,1.19+R6(0,v9(J-K)-0.815));return[W,Z]}function vJ(J,Q){if(J<0||J>e7)return!1;let[$,W]=vQ(J);if(Q<$-0.0000001||Q>W+0.0000001)return!1;if(v6(J)){let Z=OW-J;for(let[K,H,Y,X]of jH)if(Q>K&&Q<H&&Z>Y&&Z<X)return!1}return!0}function qW(J,Q){let $=Math.ceil(jQ(J.p-Q.p,J.x-Q.x)/0.04);for(let W=1;W<=$;W++)if(!vJ(Z8(J.p,Q.p,W/$),Z8(J.x,Q.x,W/$)))return!1;return!0}function zU(J,Q){let $={p:J,x:Q},W=J>jJ+0.02?78.1:jJ,Z={p:W,x:TH(W)};if(qW($,Z))return[Z];let K=[$],H=new Set,Y;for(let G=0;G<K.length;G++){let N=K[G];if(N.p>73.7&&qW(N,Z)){Y=N;break}for(let[E,q]of[[1,0],[0,1],[0,-1],[-1,0]]){let F={p:N.p+E*0.2,x:N.x+q*0.2,prev:N},M=Math.round(F.p*5)*100+Math.round(F.x*5);if(F.p<57.47||F.p>78||H.has(M)||!vJ(F.p,F.x))continue;H.add(M),K.push(F)}}if(!Y)return[];let X=[Z];for(let G=Y;G.prev;G=G.prev)X.push(G);let U=[];for(let G=$,N=X.length-1;N>=0;){let E=0;while(E<N&&!qW(G,X[E]))E++;G=X[E],U.push({p:G.p,x:G.x}),N=E-1}return U}function vH(J){if(J.manual=!1,J.speed=J.strafe=0,J.detour=[],J.launch>=3.45&&v6(J.p)&&J.p<=78.24)J.detour=zU(J.p,J.lane)}function IU(J,Q){if(v6(J)||J>=19.96&&J<=32.04)return 1;let $=J7(J-0.002,0,Q),W=J7(J+0.002,0,Q);return N8(jQ(W.x-$.x,W.y-$.y,W.z-$.z)/0.004,0.63,1.66)}function wH(J,Q,$){let W=N8(J.p+Q,J.launch?57.48:0,J.sail<e8?78.22:e7),[Z,K]=vQ(W),H=N8(J.lane+$,Z,K);if(vJ(W,H)){J.p=W,J.lane=H;return}if(vJ(W,J.lane))J.p=W;if(vJ(J.p,H))J.lane=H}function yH(J,Q,$,W,Z){if(J.done)return;let K=J.cross>0&&J.cross<5.4,H=J.surge>0&&J.surge<3.36,Y=J.launch>0&&J.launch<3.45,X=J.p<20?1.814:J.p>89?1.644:1.815,U=R6(1,jQ($,W)),G=1-Math.exp(-Q*15),N=!J.manual&&!W,E=N?$:($*c0(Z)+W*V0(Z))/U,q=N?0:(W*c0(Z)-$*V0(Z))/U;if(J.speed=Z8(J.speed,E*X,G),J.strafe=Z8(J.strafe,q*X,G),v9(J.speed)<0.008)J.speed=0;if(v9(J.strafe)<0.008)J.strafe=0;let F=J.speed*Q,M=J.strafe*Q;if(!N)F/=IU(J.p,J.lane);if(N&&F>0&&J.detour.length&&!Y){let O=J.detour[0],R=jQ(O.p-J.p,O.x-J.lane),V=SJ(1,F/R6(R,0.000001));if(wH(J,(O.p-J.p)*V,(O.x-J.lane)*V),V===1)J.detour.shift();return}if(N&&J.sail<e8&&J.p>=jJ&&F>0)F=0;if(N&&F!==0){let O=TH(J.p+F);M=N8(O-J.lane,-Q*2.452,Q*2.452)}if(K||H||Y)F=0;if(!J.manual&&J.p<16.8&&F>0)F=SJ(F,R6(0,J.e-1.6-J.p));if(N&&J.p<jJ&&J.sail<e8)F=SJ(F,jJ-J.p);wH(J,F,M)}class RW{constructor(J=()=>{}){this.emit=J,this.time=0,this.p=0,this.e=2.34,this.lane=-0.24,this.strafe=0,this.manual=!1,this.detour=[],this.speed=0,this.sail=0,this.launch=0,this.surge=0,this.cross=0,this.step=0,this.flags=new Set,this.sit=0,this.rest=0,this.done=!1,this.emotion=0,this.ewalk=0,this.walk=0,this.elane=0.63}once(J,Q,$){if(Q&&!this.flags.has(J))this.flags.add(J),$()}line(J,Q,$,W=4.25){this.once(J,Q,()=>this.say($,W))}say(J,Q){this.emit("line",J,Q)}fx(J){this.emit("sound",J)}get moving(){return this.walk>0.25}get atSea(){return this.launch>0&&this.sail<e8}get flowing(){return this.cross>0&&this.cross<5.4||this.surge>0&&this.surge<3.36||this.atSea&&this.p>=76.5||this.done}hello(){if(this.emotion>0)return;if(this.emotion=2.9,this.emit("smile"),this.done)this.say("Can I sit here a little longer?",3.28);else this.say(this.sail>=e8?"Just a little longer.":this.atSea?this.sail>17&&this.sail<35?"I’ve got you.":"I’m with you.":this.p>=32?"Quite a view, isn’t it?":"I’ll wait.",2.65)}follow(){vH(this)}tick(J,Q=0,$=0,W=0){this.time+=J,this.emotion=Math.max(0,this.emotion-J);let Z=this.p,K=this.lane,H=this.e;if(!this.done&&($||Q<0))this.manual=!0;if(yH(this,J,Q,$,W),this.line("hello",this.time>0.23,"We made it. Come on, before I start giving directions with both hands.",5.3),this.line("islet",this.p>=8.364,"See the lighthouse? That’s where we’re going. First ferry out.",4),this.line("edge",this.p>=16.84,"Look at me. One more step.",3.45),this.p>=20&&!this.cross)this.fx("flip");if((this.cross>0||this.p>=20)&&this.cross<5.4)this.cross=Math.min(5.4,this.cross+J),this.p=20+12.18*this.cross/5.4;if(this.line("under",this.cross>=5.4,"There. Now you can look down.",3.8),this.once("splash",this.p>=48.75,()=>{this.fx("splash")}),(this.surge>0||this.p>=48.75)&&this.surge<3.36)this.surge=Math.min(3.36,this.surge+J),this.p=48.75-0.491*M0(this.surge,0.35,1.321)+1.622*M0(this.surge,2.05,3.36);if(this.p>=20&&this.p<=32.2||this.surge>0&&this.surge<3.36){let[E,q]=vQ(this.p);this.lane=N8(this.lane,E,q)}if(this.line("foam",this.surge>=1.1,"I usually wait this one out.",3.2),this.launch>0||v6(this.p)&&this.p>=58.25){if(!this.launch)this.fx("rope");if(this.launch+=J,this.launch<3.45)this.p=58.25;if(this.once("leave",this.launch>=3.45,()=>this.fx("horn")),this.launch>=3.45)this.sail=Math.min(e8,this.sail+J)}this.line("bow",this.sail>1.3,"Let’s go up to the bow. You can see both shores from there.",4.2),this.once("shoal",this.sail>11,()=>this.fx("leap")),this.line("hand",this.sail>=18.7,"I still hold on for this part.",4.8),this.once("rise",this.sail>=19,()=>this.fx("rise")),this.once("bell",this.sail>=e8,()=>this.fx("land")),this.line("shore",this.sail>=e8,"Here we are. On foot from here, past the lighthouse.",4.6),this.line("almost",this.p>=107,"Can you hear it now? There’s no wind at all out there.",4.3),this.line("stone",this.p>=129.87,"The first time I came here, I stayed till evening. Had to row back.",6.7);let Y=N8(this.p+3.41,2.34,e7),X=Y;if(this.p<16.8)X=Math.min(X,19.65);else if(this.p<20)X=Math.min(this.p+3.68,22.378);else if(this.p<32.3)X=this.p+3.298;if(this.p>46&&this.p<49.85)X=Math.min(this.p+3.65,51.683)-0.55*M0(this.surge,0.4,1.36)+0.592*M0(this.surge,2,2.88);if(this.p>54.8&&this.launch<3.71)X=Math.min(59.75,this.p+3.44);if(this.launch>=3.71&&this.sail<e8){if(X=Math.min(78.71,Y),this.sail>15&&this.sail<37)X=Math.min(this.p+1.68,78.19)}if(this.p>130)X=Math.min(e7+0.31,this.p+3.47);if(this.time<1.69)X=2.34;if(this.manual&&this.atSea&&this.p>=62.6&&this.lane<0)X=78.52;if(this.manual&&this.atSea&&this.p>76.99)X=77.476;let U=N8((X-this.e)*2.65,-1.62,this.p>=16.8&&this.e<32.3?3.181:2.15);if(Math.abs(U)<0.036)U=0;this.e+=U*J;let G=this.done||this.p>130?1.144:this.launch>0&&this.launch<4?1.023:this.p>=20&&this.p<32?0.067:this.atSea&&this.sail>16&&this.sail<37?0.524:0.689;if(this.manual&&!this.sit&&this.p>76.99&&this.p<79&&this.sail<e8)G=0.51;if(this.manual&&!this.sit&&this.p<55&&this.e-this.p<1.46&&this.lane>0.16)G=-0.52;this.elane=Z8(this.elane,G,1-Math.exp(-J*3.6)),this.ewalk=(this.e-H)/J;let N=Math.hypot(this.p-Z,this.lane-K);if(this.walk=N/J,this.step+=N,this.step>0.749)this.step-=0.749,this.fx(this.p>89?"gravel":this.p>=20&&this.p<57?"stone":"foot");if(this.p>=e7-0.0001&&(this.done||Math.abs(this.lane)<0.884))this.p=e7,this.done=!0,this.manual=!1,this.rest+=J;if(this.e>=e7+0.259)this.sit+=J;else if(this.e<e7-0.01)this.sit=0;this.line("sun",this.rest>6.25,"This is exactly where I wanted you to see it from.",5.7),this.once("end",this.rest>15.45,()=>this.emit("end"))}}var zY="187";var IY=0,nW=1,AY=2;var L9=1,wY=2,$J=3,l6=0,W7=1,I8=2,M9=0,rJ=1,V9=2,sW=3,iW=4,TY=5;var WJ=100,SY=101,jY=102,vY=103,yY=104,fY=200,hY=201,bY=202,xY=203,gY=204,pY=205,mY=206,lY=207,dY=208,uY=209,cY=210,nY=211,sY=212,iY=213,oY=214,aY=0,rY=1,tY=2,oW=3,eY=4,JX=5,QX=6,$X=7,WX=0,ZX=1,KX=2,Z6=0,aW=1,rW=2,tW=3,eW=4,JZ=5,QZ=6,$Z=7;var tJ=301,ZJ=302,KJ=303,G$=304,d6=1000,HJ=1001,E$=1002,s7=1003,N$=1004;var D9=1005;var Z7=1006,YJ=1007;var i7=1008;var o7=1009,HX=1010,YX=1011,eJ=1012,WZ=1013,u6=1014,C6=1015,b7=1016,ZZ=1017,KZ=1018,B9=1020,XX=35902,UX=35899,GX=1021,EX=1022,P6=1023,XJ=1026,c6=1027,NX=1028,HZ=1029,k9=1030,YZ=1031;var XZ=1033,q$=33776,F$=33777,O$=33778,R$=33779,UZ=35840,GZ=35841,EZ=35842,NZ=35843,qZ=36196,FZ=37492,OZ=37496,RZ=37488,LZ=37489,L$=37490,MZ=37491,VZ=37808,DZ=37809,BZ=37810,kZ=37811,_Z=37812,CZ=37813,PZ=37814,zZ=37815,IZ=37816,AZ=37817,wZ=37818,TZ=37819,SZ=37820,jZ=37821,vZ=36492,yZ=36494,fZ=36495,hZ=36283,bZ=36284,M$=36285,xZ=36286;var gZ=2300,V$=2301;var pZ=0,JQ=1,UJ=2;var mZ=0,qX=1,_9="",N7="srgb",A7="srgb-linear",lZ="linear",L8="srgb";var FX=512,OX=513,RX=514,dZ=515,LX=516,MX=517,uZ=518,cZ=519;var nZ="300 es",sZ=2000;function AU(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function wU(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function e9(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function VX(){let J=e9("canvas");return J.style.display="block",J}var fH={},JJ=null;function aJ(...J){let Q="THREE."+J.shift();if(JJ)JJ("log",Q,...J);else console.log(Q,...J)}function DX(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function A0(...J){J=DX(J);let Q="THREE."+J.shift();if(JJ)JJ("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function b0(...J){J=DX(J);let Q="THREE."+J.shift();if(JJ)JJ("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function F9(...J){let Q=J.join(" ");if(Q in fH)return;fH[Q]=!0,A0(...J)}function BX(J,Q,$){return new Promise(function(W,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:W()}}setTimeout(K,$)})}var kX={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class K6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let Z=W.indexOf(Q);if(Z!==-1)W.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let Z=0,K=W.length;Z<K;Z++)W[Z].call(this,J);J.target=null}}}var Q7=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hH=1234567,nJ=Math.PI/180,O9=180/Math.PI;function H6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(Q7[J&255]+Q7[J>>8&255]+Q7[J>>16&255]+Q7[J>>24&255]+"-"+Q7[Q&255]+Q7[Q>>8&255]+"-"+Q7[Q>>16&15|64]+Q7[Q>>24&255]+"-"+Q7[$&63|128]+Q7[$>>8&255]+"-"+Q7[$>>16&255]+Q7[$>>24&255]+Q7[W&255]+Q7[W>>8&255]+Q7[W>>16&255]+Q7[W>>24&255]).toLowerCase()}function o0(J,Q,$){return Math.max(Q,Math.min($,J))}function iZ(J,Q){return(J%Q+Q)%Q}function TU(J,Q,$,W,Z){return W+(J-Q)*(Z-W)/($-Q)}function SU(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function sJ(J,Q,$){return(1-$)*J+$*Q}function jU(J,Q,$,W){return sJ(J,Q,1-Math.exp(-$*W))}function vU(J,Q=1){return Q-Math.abs(iZ(J,Q*2)-Q)}function yU(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function fU(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function hU(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function bU(J,Q){return J+Math.random()*(Q-J)}function xU(J){return J*(0.5-Math.random())}function gU(J){if(J!==void 0)hH=J;let Q=hH+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function pU(J){return J*nJ}function mU(J){return J*O9}function lU(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function dU(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function oZ(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function uU(J,Q,$,W,Z){let{cos:K,sin:H}=Math,Y=K($/2),X=H($/2),U=K((Q+W)/2),G=H((Q+W)/2),N=K((Q-W)/2),E=H((Q-W)/2),q=K((W-Q)/2),F=H((W-Q)/2);switch(Z){case"XYX":J.set(Y*G,X*N,X*E,Y*U);break;case"YZY":J.set(X*E,Y*G,X*N,Y*U);break;case"ZXZ":J.set(X*N,X*E,Y*G,Y*U);break;case"XZX":J.set(Y*G,X*F,X*q,Y*U);break;case"YXY":J.set(X*q,Y*G,X*F,Y*U);break;case"ZYZ":J.set(X*F,X*q,Y*G,Y*U);break;default:A0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function D$(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function aZ(J,Q){if(Q.constructor===Float32Array)return J;let $=D$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function rZ(J,Q){if(Q.constructor===Float32Array)return J;let $=D$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var n6={DEG2RAD:nJ,RAD2DEG:O9,generateUUID:H6,clamp:o0,euclideanModulo:iZ,mapLinear:TU,inverseLerp:SU,lerp:sJ,damp:jU,pingpong:vU,smoothstep:yU,smootherstep:fU,randInt:hU,randFloat:bU,randFloatSpread:xU,seededRandom:gU,degToRad:pU,radToDeg:mU,isPowerOfTwo:lU,ceilPowerOfTwo:dU,floorPowerOfTwo:oZ,setQuaternionFromProperEuler:uU,normalize:rZ,denormalize:aZ};class L0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=o0(this.x,J.x,Q.x),this.y=o0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=o0(this.x,J,Q),this.y=o0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(o0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(o0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*$-K*W+J.x,this.y=Z*W+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class D8{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,Z,K,H){let Y=$[W+0],X=$[W+1],U=$[W+2],G=$[W+3],N=Z[K+0],E=Z[K+1],q=Z[K+2],F=Z[K+3];if(G!==F||Y!==N||X!==E||U!==q){let M=Y*N+X*E+U*q+G*F;if(M<0)N=-N,E=-E,q=-q,F=-F,M=-M;let O=1-H;if(M<0.9995){let R=Math.acos(M),V=Math.sin(R);O=Math.sin(O*R)/V,H=Math.sin(H*R)/V,Y=Y*O+N*H,X=X*O+E*H,U=U*O+q*H,G=G*O+F*H}else{Y=Y*O+N*H,X=X*O+E*H,U=U*O+q*H,G=G*O+F*H;let R=1/Math.sqrt(Y*Y+X*X+U*U+G*G);Y*=R,X*=R,U*=R,G*=R}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,W,Z,K){let H=$[W],Y=$[W+1],X=$[W+2],U=$[W+3],G=Z[K],N=Z[K+1],E=Z[K+2],q=Z[K+3];return J[Q]=H*q+U*G+Y*E-X*N,J[Q+1]=Y*q+U*N+X*G-H*E,J[Q+2]=X*q+U*E+H*N-Y*G,J[Q+3]=U*q-H*G-Y*N-X*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:Z,_order:K}=J,H=Math.cos,Y=Math.sin,X=H($/2),U=H(W/2),G=H(Z/2),N=Y($/2),E=Y(W/2),q=Y(Z/2);switch(K){case"XYZ":this._x=N*U*G+X*E*q,this._y=X*E*G-N*U*q,this._z=X*U*q+N*E*G,this._w=X*U*G-N*E*q;break;case"YXZ":this._x=N*U*G+X*E*q,this._y=X*E*G-N*U*q,this._z=X*U*q-N*E*G,this._w=X*U*G+N*E*q;break;case"ZXY":this._x=N*U*G-X*E*q,this._y=X*E*G+N*U*q,this._z=X*U*q+N*E*G,this._w=X*U*G-N*E*q;break;case"ZYX":this._x=N*U*G-X*E*q,this._y=X*E*G+N*U*q,this._z=X*U*q-N*E*G,this._w=X*U*G+N*E*q;break;case"YZX":this._x=N*U*G+X*E*q,this._y=X*E*G+N*U*q,this._z=X*U*q-N*E*G,this._w=X*U*G-N*E*q;break;case"XZY":this._x=N*U*G-X*E*q,this._y=X*E*G-N*U*q,this._z=X*U*q+N*E*G,this._w=X*U*G+N*E*q;break;default:A0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],Z=Q[8],K=Q[1],H=Q[5],Y=Q[9],X=Q[2],U=Q[6],G=Q[10],N=$+H+G;if(N>0){let E=0.5/Math.sqrt(N+1);this._w=0.25/E,this._x=(U-Y)*E,this._y=(Z-X)*E,this._z=(K-W)*E}else if($>H&&$>G){let E=2*Math.sqrt(1+$-H-G);this._w=(U-Y)/E,this._x=0.25*E,this._y=(W+K)/E,this._z=(Z+X)/E}else if(H>G){let E=2*Math.sqrt(1+H-$-G);this._w=(Z-X)/E,this._x=(W+K)/E,this._y=0.25*E,this._z=(Y+U)/E}else{let E=2*Math.sqrt(1+G-$-H);this._w=(K-W)/E,this._x=(Z+X)/E,this._y=(Y+U)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(o0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=$*U+K*H+W*X-Z*Y,this._y=W*U+K*Y+Z*H-$*X,this._z=Z*U+K*X+$*Y-W*H,this._w=K*U-$*H-W*Y-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=this.dot(J);if(H<0)$=-$,W=-W,Z=-Z,K=-K,H=-H;let Y=1-Q;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(bH.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(bH.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*W,this.y=Z[1]*Q+Z[4]*$+Z[7]*W,this.z=Z[2]*Q+Z[5]*$+Z[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*W+Z[12])*K,this.y=(Z[1]*Q+Z[5]*$+Z[9]*W+Z[13])*K,this.z=(Z[2]*Q+Z[6]*$+Z[10]*W+Z[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,Z=J.x,K=J.y,H=J.z,Y=J.w,X=2*(K*W-H*$),U=2*(H*Q-Z*W),G=2*(Z*$-K*Q);return this.x=Q+Y*X+K*G-H*U,this.y=$+Y*U+H*X-Z*G,this.z=W+Y*G+Z*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W,this.y=Z[1]*Q+Z[5]*$+Z[9]*W,this.z=Z[2]*Q+Z[6]*$+Z[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=o0(this.x,J.x,Q.x),this.y=o0(this.y,J.y,Q.y),this.z=o0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=o0(this.x,J,Q),this.y=o0(this.y,J,Q),this.z=o0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(o0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:Z}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=W*Y-Z*H,this.y=Z*K-$*Y,this.z=$*H-W*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return LW.copy(this).projectOnVector(J),this.sub(LW)}reflect(J){return this.sub(LW.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(o0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var LW=new A,bH=new D8;class g0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,W,Z,K,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X)}set(J,Q,$,W,Z,K,H,Y,X){let U=this.elements;return U[0]=J,U[1]=W,U[2]=H,U[3]=Q,U[4]=Z,U[5]=Y,U[6]=$,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[3],Y=$[6],X=$[1],U=$[4],G=$[7],N=$[2],E=$[5],q=$[8],F=W[0],M=W[3],O=W[6],R=W[1],V=W[4],C=W[7],B=W[2],P=W[5],z=W[8];return Z[0]=K*F+H*R+Y*B,Z[3]=K*M+H*V+Y*P,Z[6]=K*O+H*C+Y*z,Z[1]=X*F+U*R+G*B,Z[4]=X*M+U*V+G*P,Z[7]=X*O+U*C+G*z,Z[2]=N*F+E*R+q*B,Z[5]=N*M+E*V+q*P,Z[8]=N*O+E*C+q*z,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Q*K*U-Q*H*X-$*Z*U+$*H*Y+W*Z*X-W*K*Y}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=U*K-H*X,N=H*Y-U*Z,E=X*Z-K*Y,q=Q*G+$*N+W*E;if(q===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/q;return J[0]=G*F,J[1]=(W*X-U*$)*F,J[2]=(H*$-W*K)*F,J[3]=N*F,J[4]=(U*Q-W*Y)*F,J[5]=(W*Z-H*Q)*F,J[6]=E*F,J[7]=($*Y-X*Q)*F,J[8]=(K*Q-$*Z)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,Z,K,H){let Y=Math.cos(Z),X=Math.sin(Z);return this.set($*Y,$*X,-$*(Y*K+X*H)+K+J,-W*X,W*Y,-W*(-X*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return F9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(MW.makeScale(J,Q)),this}rotate(J){return F9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(MW.makeRotation(-J)),this}translate(J,Q){return F9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(MW.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var MW=new g0,xH=new g0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),gH=new g0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function cU(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,H){if(this.enabled===!1||K===H||!K||!H)return Z;if(this.spaces[K].transfer==="srgb")Z.r=_6(Z.r),Z.g=_6(Z.g),Z.b=_6(Z.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=t9(Z.r),Z.g=t9(Z.g),Z.b=t9(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:xH,fromXYZ:gH,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:xH,fromXYZ:gH,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var i0=cU();function _6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function t9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var y9;class tZ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(y9===void 0)y9=e9("canvas");y9.width=J.width,y9.height=J.height;let W=y9.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=y9}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=e9("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),Z=W.data;for(let K=0;K<Z.length;K++)Z[K]=_6(Z[K]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(_6(Q[$]/255)*255);else Q[$]=_6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return A0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var nU=0;class QQ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nU++}),this.uuid=H6(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let Z;if(Array.isArray(W)){Z=[];for(let K=0,H=W.length;K<H;K++)if(W[K].isDataTexture)Z.push(VW(W[K].image));else Z.push(VW(W[K]))}else Z=VW(W);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function VW(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return tZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return A0("Texture: Unable to serialize Texture."),{}}var sU=0,DW=new A;class _8 extends K6{constructor(J=_8.DEFAULT_IMAGE,Q=_8.DEFAULT_MAPPING,$=1001,W=1001,Z=1006,K=1008,H=1023,Y=1009,X=_8.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:sU++}),this.uuid=H6(),this.name="",this.source=new QQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=Z,this.minFilter=K,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new L0(0,0),this.repeat=new L0(1,1),this.center=new L0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new g0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(DW).x}get height(){return this.source.getSize(DW).y}get depth(){return this.source.getSize(DW).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){A0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){A0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}_8.DEFAULT_IMAGE=null;_8.DEFAULT_MAPPING=300;_8.DEFAULT_ANISOTROPY=1;class q8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,W=1){this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*W+K[12]*Z,this.y=K[1]*Q+K[5]*$+K[9]*W+K[13]*Z,this.z=K[2]*Q+K[6]*$+K[10]*W+K[14]*Z,this.w=K[3]*Q+K[7]*$+K[11]*W+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,Z,K=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],G=Y[8],N=Y[1],E=Y[5],q=Y[9],F=Y[2],M=Y[6],O=Y[10];if(Math.abs(U-N)<0.01&&Math.abs(G-F)<0.01&&Math.abs(q-M)<0.01){if(Math.abs(U+N)<0.1&&Math.abs(G+F)<0.1&&Math.abs(q+M)<0.1&&Math.abs(X+E+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let V=(X+1)/2,C=(E+1)/2,B=(O+1)/2,P=(U+N)/4,z=(G+F)/4,L=(q+M)/4;if(V>C&&V>B)if(V<0.01)$=0,W=0.707106781,Z=0.707106781;else $=Math.sqrt(V),W=P/$,Z=z/$;else if(C>B)if(C<0.01)$=0.707106781,W=0,Z=0.707106781;else W=Math.sqrt(C),$=P/W,Z=L/W;else if(B<0.01)$=0.707106781,W=0.707106781,Z=0;else Z=Math.sqrt(B),$=z/Z,W=L/Z;return this.set($,W,Z,Q),this}let R=Math.sqrt((M-q)*(M-q)+(G-F)*(G-F)+(N-U)*(N-U));if(Math.abs(R)<0.001)R=1;return this.x=(M-q)/R,this.y=(G-F)/R,this.z=(N-U)/R,this.w=Math.acos((X+E+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=o0(this.x,J.x,Q.x),this.y=o0(this.y,J.y,Q.y),this.z=o0(this.z,J.z,Q.z),this.w=o0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=o0(this.x,J,Q),this.y=o0(this.y,J,Q),this.z=o0(this.z,J,Q),this.w=o0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(o0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class eZ extends K6{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new q8(0,0,J,Q),this.scissorTest=!1,this.viewport=new q8(0,0,J,Q),this.textures=[];let W=$.count;for(let Z=0;Z<W;Z++)this.textures[Z]=new _8({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,Z=this.textures.length;W<Z;W++)if(this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=$,this.textures[W].isData3DTexture!==!0)this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new QQ(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class V7 extends eZ{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class B$ extends _8{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class JK extends _8{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class x0{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,W,Z,K,H,Y,X,U,G,N,E,q,F,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X,U,G,N,E,q,F,M)}set(J,Q,$,W,Z,K,H,Y,X,U,G,N,E,q,F,M){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=W,O[1]=Z,O[5]=K,O[9]=H,O[13]=Y,O[2]=X,O[6]=U,O[10]=G,O[14]=N,O[3]=E,O[7]=q,O[11]=F,O[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new x0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,W=1/f9.setFromMatrixColumn(J,0).length(),Z=1/f9.setFromMatrixColumn(J,1).length(),K=1/f9.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z,K=Math.cos($),H=Math.sin($),Y=Math.cos(W),X=Math.sin(W),U=Math.cos(Z),G=Math.sin(Z);if(J.order==="XYZ"){let N=K*U,E=K*G,q=H*U,F=H*G;Q[0]=Y*U,Q[4]=-Y*G,Q[8]=X,Q[1]=E+q*X,Q[5]=N-F*X,Q[9]=-H*Y,Q[2]=F-N*X,Q[6]=q+E*X,Q[10]=K*Y}else if(J.order==="YXZ"){let N=Y*U,E=Y*G,q=X*U,F=X*G;Q[0]=N+F*H,Q[4]=q*H-E,Q[8]=K*X,Q[1]=K*G,Q[5]=K*U,Q[9]=-H,Q[2]=E*H-q,Q[6]=F+N*H,Q[10]=K*Y}else if(J.order==="ZXY"){let N=Y*U,E=Y*G,q=X*U,F=X*G;Q[0]=N-F*H,Q[4]=-K*G,Q[8]=q+E*H,Q[1]=E+q*H,Q[5]=K*U,Q[9]=F-N*H,Q[2]=-K*X,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let N=K*U,E=K*G,q=H*U,F=H*G;Q[0]=Y*U,Q[4]=q*X-E,Q[8]=N*X+F,Q[1]=Y*G,Q[5]=F*X+N,Q[9]=E*X-q,Q[2]=-X,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let N=K*Y,E=K*X,q=H*Y,F=H*X;Q[0]=Y*U,Q[4]=F-N*G,Q[8]=q*G+E,Q[1]=G,Q[5]=K*U,Q[9]=-H*U,Q[2]=-X*U,Q[6]=E*G+q,Q[10]=N-F*G}else if(J.order==="XZY"){let N=K*Y,E=K*X,q=H*Y,F=H*X;Q[0]=Y*U,Q[4]=-G,Q[8]=X*U,Q[1]=N*G+F,Q[5]=K*U,Q[9]=E*G-q,Q[2]=q*G-E,Q[6]=H*U,Q[10]=F*G+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(iU,J,oU)}lookAt(J,Q,$){let W=this.elements;if(P7.subVectors(J,Q),P7.lengthSq()===0)P7.z=1;if(P7.normalize(),y6.crossVectors($,P7),y6.lengthSq()===0){if(Math.abs($.z)===1)P7.x+=0.0001;else P7.z+=0.0001;P7.normalize(),y6.crossVectors($,P7)}return y6.normalize(),yQ.crossVectors(P7,y6),W[0]=y6.x,W[4]=yQ.x,W[8]=P7.x,W[1]=y6.y,W[5]=yQ.y,W[9]=P7.y,W[2]=y6.z,W[6]=yQ.z,W[10]=P7.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[4],Y=$[8],X=$[12],U=$[1],G=$[5],N=$[9],E=$[13],q=$[2],F=$[6],M=$[10],O=$[14],R=$[3],V=$[7],C=$[11],B=$[15],P=W[0],z=W[4],L=W[8],_=W[12],w=W[1],b=W[5],j=W[9],p=W[13],o=W[2],T=W[6],l=W[10],a=W[14],x=W[3],K0=W[7],u=W[11],r=W[15];return Z[0]=K*P+H*w+Y*o+X*x,Z[4]=K*z+H*b+Y*T+X*K0,Z[8]=K*L+H*j+Y*l+X*u,Z[12]=K*_+H*p+Y*a+X*r,Z[1]=U*P+G*w+N*o+E*x,Z[5]=U*z+G*b+N*T+E*K0,Z[9]=U*L+G*j+N*l+E*u,Z[13]=U*_+G*p+N*a+E*r,Z[2]=q*P+F*w+M*o+O*x,Z[6]=q*z+F*b+M*T+O*K0,Z[10]=q*L+F*j+M*l+O*u,Z[14]=q*_+F*p+M*a+O*r,Z[3]=R*P+V*w+C*o+B*x,Z[7]=R*z+V*b+C*T+B*K0,Z[11]=R*L+V*j+C*l+B*u,Z[15]=R*_+V*p+C*a+B*r,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[12],K=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],G=J[6],N=J[10],E=J[14],q=J[3],F=J[7],M=J[11],O=J[15],R=Y*E-X*N,V=H*E-X*G,C=H*N-Y*G,B=K*E-X*U,P=K*N-Y*U,z=K*G-H*U;return Q*(F*R-M*V+O*C)-$*(q*R-M*B+O*P)+W*(q*V-F*B+O*z)-Z*(q*C-F*P+M*z)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[1],K=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Q*(K*U-H*X)-$*(Z*U-H*Y)+W*(Z*X-K*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=J[9],N=J[10],E=J[11],q=J[12],F=J[13],M=J[14],O=J[15],R=Q*H-$*K,V=Q*Y-W*K,C=Q*X-Z*K,B=$*Y-W*H,P=$*X-Z*H,z=W*X-Z*Y,L=U*F-G*q,_=U*M-N*q,w=U*O-E*q,b=G*M-N*F,j=G*O-E*F,p=N*O-E*M,o=R*p-V*j+C*b+B*w-P*_+z*L;if(o===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/o;return J[0]=(H*p-Y*j+X*b)*T,J[1]=(W*j-$*p-Z*b)*T,J[2]=(F*z-M*P+O*B)*T,J[3]=(N*P-G*z-E*B)*T,J[4]=(Y*w-K*p-X*_)*T,J[5]=(Q*p-W*w+Z*_)*T,J[6]=(M*C-q*z-O*V)*T,J[7]=(U*z-N*C+E*V)*T,J[8]=(K*j-H*w+X*L)*T,J[9]=($*w-Q*j-Z*L)*T,J[10]=(q*P-F*C+O*R)*T,J[11]=(G*C-U*P-E*R)*T,J[12]=(H*_-K*b-Y*L)*T,J[13]=(Q*b-$*_+W*L)*T,J[14]=(F*V-q*B-M*R)*T,J[15]=(U*B-G*V+N*R)*T,this}scale(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=Z,Q[1]*=$,Q[5]*=W,Q[9]*=Z,Q[2]*=$,Q[6]*=W,Q[10]*=Z,Q[3]*=$,Q[7]*=W,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=1-$,K=J.x,H=J.y,Y=J.z,X=Z*K,U=Z*H;return this.set(X*K+$,X*H-W*Y,X*Y+W*H,0,X*H+W*Y,U*H+$,U*Y-W*K,0,X*Y-W*H,U*Y+W*K,Z*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,Z,K){return this.set(1,$,Z,0,J,1,K,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,Z=Q._x,K=Q._y,H=Q._z,Y=Q._w,X=Z+Z,U=K+K,G=H+H,N=Z*X,E=Z*U,q=Z*G,F=K*U,M=K*G,O=H*G,R=Y*X,V=Y*U,C=Y*G,B=$.x,P=$.y,z=$.z;return W[0]=(1-(F+O))*B,W[1]=(E+C)*B,W[2]=(q-V)*B,W[3]=0,W[4]=(E-C)*P,W[5]=(1-(N+O))*P,W[6]=(M+R)*P,W[7]=0,W[8]=(q+V)*z,W[9]=(M-R)*z,W[10]=(1-(N+F))*z,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements;J.x=W[12],J.y=W[13],J.z=W[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let K=f9.set(W[0],W[1],W[2]).length(),H=f9.set(W[4],W[5],W[6]).length(),Y=f9.set(W[8],W[9],W[10]).length();if(Z<0)K=-K;u7.copy(this);let X=1/K,U=1/H,G=1/Y;return u7.elements[0]*=X,u7.elements[1]*=X,u7.elements[2]*=X,u7.elements[4]*=U,u7.elements[5]*=U,u7.elements[6]*=U,u7.elements[8]*=G,u7.elements[9]*=G,u7.elements[10]*=G,Q.setFromRotationMatrix(u7),$.x=K,$.y=H,$.z=Y,this}makePerspective(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2*Z/(Q-J),G=2*Z/($-W),N=(Q+J)/(Q-J),E=($+W)/($-W),q,F;if(Y)q=Z/(K-Z),F=K*Z/(K-Z);else if(H===2000)q=-(K+Z)/(K-Z),F=-2*K*Z/(K-Z);else if(H===2001)q=-K/(K-Z),F=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=N,X[12]=0,X[1]=0,X[5]=G,X[9]=E,X[13]=0,X[2]=0,X[6]=0,X[10]=q,X[14]=F,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2/(Q-J),G=2/($-W),N=-(Q+J)/(Q-J),E=-($+W)/($-W),q,F;if(Y)q=1/(K-Z),F=K/(K-Z);else if(H===2000)q=-2/(K-Z),F=-(K+Z)/(K-Z);else if(H===2001)q=-1/(K-Z),F=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=N,X[1]=0,X[5]=G,X[9]=0,X[13]=E,X[2]=0,X[6]=0,X[10]=q,X[14]=F,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var f9=new A,u7=new x0,iU=new A(0,0,0),oU=new A(1,1,1),y6=new A,yQ=new A,P7=new A,pH=new x0,mH=new D8;class M7{constructor(J=0,Q=0,$=0,W=M7.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,Z=W[0],K=W[4],H=W[8],Y=W[1],X=W[5],U=W[9],G=W[2],N=W[6],E=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(o0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,E),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(N,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-o0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,E),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-G,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(o0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-G,E),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-o0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(N,E),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(o0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-G,Z);else this._x=0,this._y=Math.atan2(H,E);break;case"XZY":if(this._z=Math.asin(-o0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(N,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-U,E),this._y=0;break;default:A0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return pH.makeRotationFromQuaternion(J),this.setFromRotationMatrix(pH,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return mH.setFromEuler(this),this.setFromQuaternion(mH,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}M7.DEFAULT_ORDER="XYZ";class k${constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var aU=0,lH=new A,h9=new D8,L6=new x0,fQ=new A,yJ=new A,rU=new A,tU=new D8,dH=new A(1,0,0),uH=new A(0,1,0),cH=new A(0,0,1),nH={type:"added"},eU={type:"removed"},b9={type:"childadded",child:null},BW={type:"childremoved",child:null};class R8 extends K6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:aU++}),this.uuid=H6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=R8.DEFAULT_UP.clone();let J=new A,Q=new M7,$=new D8,W=new A(1,1,1);function Z(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new x0},normalMatrix:{value:new g0}}),this.matrix=new x0,this.matrixWorld=new x0,this.matrixAutoUpdate=R8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=R8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new k$,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return h9.setFromAxisAngle(J,Q),this.quaternion.multiply(h9),this}rotateOnWorldAxis(J,Q){return h9.setFromAxisAngle(J,Q),this.quaternion.premultiply(h9),this}rotateX(J){return this.rotateOnAxis(dH,J)}rotateY(J){return this.rotateOnAxis(uH,J)}rotateZ(J){return this.rotateOnAxis(cH,J)}translateOnAxis(J,Q){return lH.copy(J).applyQuaternion(this.quaternion),this.position.add(lH.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(dH,J)}translateY(J){return this.translateOnAxis(uH,J)}translateZ(J){return this.translateOnAxis(cH,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(L6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)fQ.copy(J);else fQ.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),yJ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)L6.lookAt(yJ,fQ,this.up);else L6.lookAt(fQ,yJ,this.up);if(this.quaternion.setFromRotationMatrix(L6),W)L6.extractRotation(W.matrixWorld),h9.setFromRotationMatrix(L6),this.quaternion.premultiply(h9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return b0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(nH),b9.child=J,this.dispatchEvent(b9),b9.child=null;else b0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(eU),BW.child=J,this.dispatchEvent(BW),BW.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),L6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),L6.multiply(J.parent.matrixWorld);return J.applyMatrix4(L6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(nH),b9.child=J,this.dispatchEvent(b9),b9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let Z=0,K=W.length;Z<K;Z++)W[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yJ,J,rU),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yJ,tU,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:W}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*W,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*W,Z[14]+=W-Z[2]*Q-Z[6]*$-Z[10]*W}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let W=this.parent;if(J===!0&&W!==null)W.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let K=0,H=Z.length;K<H;K++)Z[K].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,W.name=this.name,W.castShadow=this.castShadow,W.receiveShadow=this.receiveShadow,W.visible=this.visible,W.frustumCulled=this.frustumCulled,W.renderOrder=this.renderOrder,W.static=this.static,W.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.pivot!==null)W.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)W.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)W.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((H)=>({...H})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function Z(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let G=Y[X];Z(J.shapes,G)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(Z(J.materials,this.material[Y]));W.material=H}else W.material=Z(J.materials,this.material);if(this.children.length>0){W.children=[];for(let H=0;H<this.children.length;H++)W.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];W.animations.push(Z(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),X=K(J.textures),U=K(J.images),G=K(J.shapes),N=K(J.skeletons),E=K(J.animations),q=K(J.nodes);if(H.length>0)$.geometries=H;if(Y.length>0)$.materials=Y;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(G.length>0)$.shapes=G;if(N.length>0)$.skeletons=N;if(E.length>0)$.animations=E;if(q.length>0)$.nodes=q}return $.object=W,$;function K(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}R8.DEFAULT_UP=new A(0,1,0);R8.DEFAULT_MATRIX_AUTO_UPDATE=!0;R8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class E7 extends R8{constructor(){super();this.isGroup=!0,this.type="Group"}}var J5={type:"move"};class $Q{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new E7,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new E7,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new E7,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,Z=null,K=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let F of J.hand.values()){let M=Q.getJointPose(F,$),O=this._getHandJoint(X,F);if(M!==null)O.matrix.fromArray(M.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=M.radius;O.visible=M!==null}let U=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],N=U.position.distanceTo(G.position),E=0.02,q=0.005;if(X.inputState.pinching&&N>E+q)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&N<=E-q)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&Z!==null)W=Z;if(W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(J5)}}}if(H!==null)H.visible=W!==null;if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new E7;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var _X={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},f6={h:0,s:0,l:0},hQ={h:0,s:0,l:0};function kW(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class z0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,i0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=i0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,i0.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=i0.workingColorSpace){if(J=iZ(J,1),Q=o0(Q,0,1),$=o0($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-Z;this.r=kW(K,Z,J+0.3333333333333333),this.g=kW(K,Z,J),this.b=kW(K,Z,J-0.3333333333333333)}return i0.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)A0("Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=W[1],H=W[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:A0("Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=W[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else A0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=_X[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else A0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=_6(J.r),this.g=_6(J.g),this.b=_6(J.b),this}copyLinearToSRGB(J){return this.r=t9(J.r),this.g=t9(J.g),this.b=t9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return i0.workingToColorSpace($7.copy(this),J),Math.round(o0($7.r*255,0,255))*65536+Math.round(o0($7.g*255,0,255))*256+Math.round(o0($7.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=i0.workingColorSpace){i0.workingToColorSpace($7.copy(this),Q);let{r:$,g:W,b:Z}=$7,K=Math.max($,W,Z),H=Math.min($,W,Z),Y,X,U=(H+K)/2;if(H===K)Y=0,X=0;else{let G=K-H;switch(X=U<=0.5?G/(K+H):G/(2-K-H),K){case $:Y=(W-Z)/G+(W<Z?6:0);break;case W:Y=(Z-$)/G+2;break;case Z:Y=($-W)/G+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=i0.workingColorSpace){return i0.workingToColorSpace($7.copy(this),Q),J.r=$7.r,J.g=$7.g,J.b=$7.b,J}getStyle(J="srgb"){i0.workingToColorSpace($7.copy(this),J);let{r:Q,g:$,b:W}=$7;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(f6),this.setHSL(f6.h+J,f6.s+Q,f6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(f6),J.getHSL(hQ);let $=sJ(f6.h,hQ.h,Q),W=sJ(f6.s,hQ.s,Q),Z=sJ(f6.l,hQ.l,Q);return this.setHSL($,W,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*W,this.g=Z[1]*Q+Z[4]*$+Z[7]*W,this.b=Z[2]*Q+Z[5]*$+Z[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var $7=new z0;z0.NAMES=_X;class WQ{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new z0(J),this.density=Q}clone(){return new WQ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _$ extends R8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new M7,this.environmentIntensity=1,this.environmentRotation=new M7,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var c7=new A,M6=new A,_W=new A,V6=new A,x9=new A,g9=new A,sH=new A,CW=new A,PW=new A,zW=new A,IW=new q8,AW=new q8,wW=new q8;class I7{constructor(J=new A,Q=new A,$=new A){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),c7.subVectors(J,Q),W.cross(c7);let Z=W.lengthSq();if(Z>0)return W.multiplyScalar(1/Math.sqrt(Z));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,Z){c7.subVectors(W,Q),M6.subVectors($,Q),_W.subVectors(J,Q);let K=c7.dot(c7),H=c7.dot(M6),Y=c7.dot(_W),X=M6.dot(M6),U=M6.dot(_W),G=K*X-H*H;if(G===0)return Z.set(0,0,0),null;let N=1/G,E=(X*Y-H*U)*N,q=(K*U-H*Y)*N;return Z.set(1-E-q,q,E)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,V6)===null)return!1;return V6.x>=0&&V6.y>=0&&V6.x+V6.y<=1}static getInterpolation(J,Q,$,W,Z,K,H,Y){if(this.getBarycoord(J,Q,$,W,V6)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,V6.x),Y.addScaledVector(K,V6.y),Y.addScaledVector(H,V6.z),Y}static getInterpolatedAttribute(J,Q,$,W,Z,K){return IW.setScalar(0),AW.setScalar(0),wW.setScalar(0),IW.fromBufferAttribute(J,Q),AW.fromBufferAttribute(J,$),wW.fromBufferAttribute(J,W),K.setScalar(0),K.addScaledVector(IW,Z.x),K.addScaledVector(AW,Z.y),K.addScaledVector(wW,Z.z),K}static isFrontFacing(J,Q,$,W){return c7.subVectors($,Q),M6.subVectors(J,Q),c7.cross(M6).dot(W)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return c7.subVectors(this.c,this.b),M6.subVectors(this.a,this.b),c7.cross(M6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return I7.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return I7.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,Z){return I7.getInterpolation(J,this.a,this.b,this.c,Q,$,W,Z)}containsPoint(J){return I7.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return I7.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,Z=this.c,K,H;x9.subVectors(W,$),g9.subVectors(Z,$),CW.subVectors(J,$);let Y=x9.dot(CW),X=g9.dot(CW);if(Y<=0&&X<=0)return Q.copy($);PW.subVectors(J,W);let U=x9.dot(PW),G=g9.dot(PW);if(U>=0&&G<=U)return Q.copy(W);let N=Y*G-U*X;if(N<=0&&Y>=0&&U<=0&&Y-U>0)return K=Y/(Y-U),Q.copy($).addScaledVector(x9,K);zW.subVectors(J,Z);let E=x9.dot(zW),q=g9.dot(zW);if(q>=0&&E<=q)return Q.copy(Z);let F=E*X-Y*q;if(F<=0&&X>=0&&q<=0)return H=X/(X-q),Q.copy($).addScaledVector(g9,H);let M=U*q-E*G;if(M<=0&&G-U>=0&&E-q>=0)return sH.subVectors(Z,W),H=(G-U)/(G-U+(E-q)),Q.copy(W).addScaledVector(sH,H);let O=1/(M+F+N);return K=F*O,H=N*O,Q.copy($).addScaledVector(x9,K).addScaledVector(g9,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class D7{constructor(J=new A(1/0,1/0,1/0),Q=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(n7.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(n7.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=n7.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=Z.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,n7);else n7.fromBufferAttribute(Z,K);n7.applyMatrix4(J.matrixWorld),this.expandByPoint(n7)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();bQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();bQ.copy($.boundingBox)}bQ.applyMatrix4(J.matrixWorld),this.union(bQ)}}let W=J.children;for(let Z=0,K=W.length;Z<K;Z++)this.expandByObject(W[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,n7),n7.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(fJ),xQ.subVectors(this.max,fJ),p9.subVectors(J.a,fJ),m9.subVectors(J.b,fJ),l9.subVectors(J.c,fJ),h6.subVectors(m9,p9),b6.subVectors(l9,m9),G9.subVectors(p9,l9);let Q=[0,-h6.z,h6.y,0,-b6.z,b6.y,0,-G9.z,G9.y,h6.z,0,-h6.x,b6.z,0,-b6.x,G9.z,0,-G9.x,-h6.y,h6.x,0,-b6.y,b6.x,0,-G9.y,G9.x,0];if(!TW(Q,p9,m9,l9,xQ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!TW(Q,p9,m9,l9,xQ))return!1;return gQ.crossVectors(h6,b6),Q=[gQ.x,gQ.y,gQ.z],TW(Q,p9,m9,l9,xQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,n7).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(n7).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return D6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),D6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),D6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),D6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),D6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),D6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),D6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),D6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(D6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var D6=[new A,new A,new A,new A,new A,new A,new A,new A],n7=new A,bQ=new D7,p9=new A,m9=new A,l9=new A,h6=new A,b6=new A,G9=new A,fJ=new A,xQ=new A,gQ=new A,E9=new A;function TW(J,Q,$,W,Z){for(let K=0,H=J.length-3;K<=H;K+=3){E9.fromArray(J,K);let Y=Z.x*Math.abs(E9.x)+Z.y*Math.abs(E9.y)+Z.z*Math.abs(E9.z),X=Q.dot(E9),U=$.dot(E9),G=W.dot(E9);if(Math.max(-Math.max(X,U,G),Math.min(X,U,G))>Y)return!1}return!0}var y8=new A,pQ=new L0,Q5=0;class b8 extends K6{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q5++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?D$(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,Z=this.itemSize;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)pQ.fromBufferAttribute(this,Q),pQ.applyMatrix3(J),this.setXY(Q,pQ.x,pQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)y8.fromBufferAttribute(this,Q),y8.applyMatrix3(J),this.setXYZ(Q,y8.x,y8.y,y8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)y8.fromBufferAttribute(this,Q),y8.applyMatrix4(J),this.setXYZ(Q,y8.x,y8.y,y8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)y8.fromBufferAttribute(this,Q),y8.applyNormalMatrix(J),this.setXYZ(Q,y8.x,y8.y,y8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)y8.fromBufferAttribute(this,Q),y8.transformDirection(J),this.setXYZ(Q,y8.x,y8.y,y8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):aZ(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):rZ(J,this.array)}}class C$ extends b8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class P$ extends b8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class n0 extends b8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var $5=new D7,hJ=new A,SW=new A;class w7{constructor(J=new A,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else $5.setFromPoints(J).getCenter($);let W=0;for(let Z=0,K=J.length;Z<K;Z++)W=Math.max(W,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;hJ.subVectors(J,this.center);let Q=hJ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(hJ,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else SW.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(hJ.copy(J.center).add(SW)),this.expandByPoint(hJ.copy(J.center).sub(SW));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var W5=0,h7=new x0,jW=new R8,d9=new A,z7=new D7,bJ=new D7,c8=new A;class Y8 extends K6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W5++}),this.uuid=H6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((AU(J))?P$:C$)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new g0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return h7.makeRotationFromQuaternion(J),this.applyMatrix4(h7),this}rotateX(J){return h7.makeRotationX(J),this.applyMatrix4(h7),this}rotateY(J){return h7.makeRotationY(J),this.applyMatrix4(h7),this}rotateZ(J){return h7.makeRotationZ(J),this.applyMatrix4(h7),this}translate(J,Q,$){return h7.makeTranslation(J,Q,$),this.applyMatrix4(h7),this}scale(J,Q,$){return h7.makeScale(J,Q,$),this.applyMatrix4(h7),this}lookAt(J){return jW.lookAt(J),jW.updateMatrix(),this.applyMatrix4(jW.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(d9).negate(),this.translate(d9.x,d9.y,d9.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new n0($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let Z=J[W];Q.setXYZ(W,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)A0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new D7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){b0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(z7.setFromBufferAttribute(Z),this.morphTargetsRelative)c8.addVectors(this.boundingBox.min,z7.min),this.boundingBox.expandByPoint(c8),c8.addVectors(this.boundingBox.max,z7.max),this.boundingBox.expandByPoint(c8);else this.boundingBox.expandByPoint(z7.min),this.boundingBox.expandByPoint(z7.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))b0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new w7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){b0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(J){let $=this.boundingSphere.center;if(z7.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z];if(bJ.setFromBufferAttribute(H),this.morphTargetsRelative)c8.addVectors(z7.min,bJ.min),z7.expandByPoint(c8),c8.addVectors(z7.max,bJ.max),z7.expandByPoint(c8);else z7.expandByPoint(bJ.min),z7.expandByPoint(bJ.max)}z7.getCenter($);let W=0;for(let Z=0,K=J.count;Z<K;Z++)c8.fromBufferAttribute(J,Z),W=Math.max(W,$.distanceToSquared(c8));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if(c8.fromBufferAttribute(H,X),Y)d9.fromBufferAttribute(J,X),c8.add(d9);W=Math.max(W,$.distanceToSquared(c8))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))b0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){b0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new b8(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let H=[],Y=[],X=new Uint8Array($.count);for(let _=0;_<$.count;_++)H[_]=new A,Y[_]=new A;let U=new A,G=new A,N=new A,E=new L0,q=new L0,F=new L0,M=new A,O=new A;function R(_,w,b){X[_]=X[w]=X[b]=1,U.fromBufferAttribute($,_),G.fromBufferAttribute($,w),N.fromBufferAttribute($,b),E.fromBufferAttribute(Z,_),q.fromBufferAttribute(Z,w),F.fromBufferAttribute(Z,b),G.sub(U),N.sub(U),q.sub(E),F.sub(E);let j=1/(q.x*F.y-F.x*q.y);if(!isFinite(j))return;M.copy(G).multiplyScalar(F.y).addScaledVector(N,-q.y).multiplyScalar(j),O.copy(N).multiplyScalar(q.x).addScaledVector(G,-F.x).multiplyScalar(j),H[_].add(M),H[w].add(M),H[b].add(M),Y[_].add(O),Y[w].add(O),Y[b].add(O)}let V=this.groups;if(V.length===0)V=[{start:0,count:J.count}];for(let _=0,w=V.length;_<w;++_){let b=V[_],j=b.start,p=b.count;for(let o=j,T=j+p;o<T;o+=3)R(J.getX(o+0),J.getX(o+1),J.getX(o+2))}let C=new A,B=new A,P=new A,z=new A;function L(_){P.fromBufferAttribute(W,_),z.copy(P);let w=H[_];C.copy(w),C.sub(P.multiplyScalar(P.dot(w))).normalize(),B.crossVectors(z,w);let j=B.dot(Y[_])<0?-1:1;K.setXYZW(_,C.x,C.y,C.z,j)}for(let _=0,w=$.count;_<w;++_)if(X[_])L(_);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new b8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,E=$.count;N<E;N++)$.setXYZ(N,0,0,0);let W=new A,Z=new A,K=new A,H=new A,Y=new A,X=new A,U=new A,G=new A;if(J)for(let N=0,E=J.count;N<E;N+=3){let q=J.getX(N+0),F=J.getX(N+1),M=J.getX(N+2);W.fromBufferAttribute(Q,q),Z.fromBufferAttribute(Q,F),K.fromBufferAttribute(Q,M),U.subVectors(K,Z),G.subVectors(W,Z),U.cross(G),H.fromBufferAttribute($,q),Y.fromBufferAttribute($,F),X.fromBufferAttribute($,M),H.add(U),Y.add(U),X.add(U),$.setXYZ(q,H.x,H.y,H.z),$.setXYZ(F,Y.x,Y.y,Y.z),$.setXYZ(M,X.x,X.y,X.z)}else for(let N=0,E=Q.count;N<E;N+=3)W.fromBufferAttribute(Q,N+0),Z.fromBufferAttribute(Q,N+1),K.fromBufferAttribute(Q,N+2),U.subVectors(K,Z),G.subVectors(W,Z),U.cross(G),$.setXYZ(N+0,U.x,U.y,U.z),$.setXYZ(N+1,U.x,U.y,U.z),$.setXYZ(N+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)c8.fromBufferAttribute(J,Q),c8.normalize(),J.setXYZ(Q,c8.x,c8.y,c8.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:G}=H,N=new X.constructor(Y.length*U),E=0,q=0;for(let F=0,M=Y.length;F<M;F++){if(H.isInterleavedBufferAttribute)E=Y[F]*H.data.stride+H.offset;else E=Y[F]*U;for(let O=0;O<U;O++)N[q++]=X[E++]}return new b8(N,U,G)}if(this.index===null)return A0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new Y8,$=this.index.array,W=this.attributes;for(let H in W){let Y=W[H],X=J(Y,$);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let Y=[],X=Z[H];for(let U=0,G=X.length;U<G;U++){let N=X[U],E=J(N,$);Y.push(E)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let X=K[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let X=$[Y];J.data.attributes[Y]=X.toJSON(J.data)}let W={},Z=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let G=0,N=X.length;G<N;G++){let E=X[G];U.push(E.toJSON(J.data))}if(U.length>0)W[Y]=U,Z=!0}if(Z)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let X in W){let U=W[X];this.setAttribute(X,U.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let U=[],G=Z[X];for(let N=0,E=G.length;N<E;N++)U.push(G[N].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let G=K[X];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class GJ{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=H6()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let W=0,Z=this.stride;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=iH(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),W=new this.constructor($,this.stride);return W.setUsage(this.usage),W}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=iH(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function iH(J){if(J.buffer._uuid===void 0)J.buffer._uuid=H6();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var G7=new A;class p6{constructor(J,Q,$,W=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=W,this._normalizationScale=J!==void 0?D$(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)G7.fromBufferAttribute(this,Q),G7.applyMatrix4(J),this.setXYZ(Q,G7.x,G7.y,G7.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)G7.fromBufferAttribute(this,Q),G7.applyNormalMatrix(J),this.setXYZ(Q,G7.x,G7.y,G7.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)G7.fromBufferAttribute(this,Q),G7.transformDirection(J),this.setXYZ(Q,G7.x,G7.y,G7.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){aJ("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return new b8(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new p6(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){aJ("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):aZ(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):rZ(J,this.data.array)}}var vW=new A,Z5=new A,K5=new g0;class $6{constructor(J=new A(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=vW.subVectors($,Q).cross(Z5.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let W=J.delta(vW),Z=this.normal.dot(W);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(W,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||K5.getNormalMatrix(J),W=this.coplanarPoint(vW).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var H5=0;class B7 extends K6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:H5++}),this.uuid=H6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){A0(`Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){A0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector2&&($&&$.isVector2)||W&&W.isEuler&&($&&$.isEuler)||W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(Z){let K=[];for(let H in Z){let Y=Z[H];delete Y.metadata,K.push(Y)}return K}if(Q){let Z=W(J.textures),K=W(J.images);if(Z.length>0)$.textures=Z;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new z0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new $6().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new L0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new L0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class ZQ extends B7{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new z0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var u9,xJ=new A,c9=new A,n9=new A,s9=new L0,gJ=new L0,CX=new x0,mQ=new A,pJ=new A,lQ=new A,oH=new L0,yW=new L0,aH=new L0;class z$ extends R8{constructor(J=new ZQ){super();if(this.isSprite=!0,this.type="Sprite",u9===void 0){u9=new Y8;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new GJ(Q,5);u9.setIndex([0,1,2,0,2,3]),u9.setAttribute("position",new p6($,3,0,!1)),u9.setAttribute("uv",new p6($,2,3,!1))}this.geometry=u9,this.material=J,this.center=new L0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)b0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(c9.setFromMatrixScale(this.matrixWorld),CX.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),n9.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)c9.multiplyScalar(-n9.z);let $=this.material.rotation,W,Z;if($!==0)Z=Math.cos($),W=Math.sin($);let K=this.center;dQ(mQ.set(-0.5,-0.5,0),n9,K,c9,W,Z),dQ(pJ.set(0.5,-0.5,0),n9,K,c9,W,Z),dQ(lQ.set(0.5,0.5,0),n9,K,c9,W,Z),oH.set(0,0),yW.set(1,0),aH.set(1,1);let H=J.ray.intersectTriangle(mQ,pJ,lQ,!1,xJ);if(H===null){if(dQ(pJ.set(-0.5,0.5,0),n9,K,c9,W,Z),yW.set(0,1),H=J.ray.intersectTriangle(mQ,lQ,pJ,!1,xJ),H===null)return}let Y=J.ray.origin.distanceTo(xJ);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:xJ.clone(),uv:I7.getInterpolation(xJ,mQ,pJ,lQ,oH,yW,aH,new L0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function dQ(J,Q,$,W,Z,K){if(s9.subVectors(J,$).addScalar(0.5).multiply(W),Z!==void 0)gJ.x=K*s9.x-Z*s9.y,gJ.y=Z*s9.x+K*s9.y;else gJ.copy(s9);J.copy(Q),J.x+=gJ.x,J.y+=gJ.y,J.applyMatrix4(CX)}var B6=new A,fW=new A,uQ=new A,cQ=new A;class EJ{constructor(J=new A,Q=new A(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,B6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=B6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return B6.copy(this.origin).addScaledVector(this.direction,Q),B6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){fW.copy(J).add(Q).multiplyScalar(0.5),uQ.copy(Q).sub(J).normalize(),cQ.copy(this.origin).sub(fW);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(uQ),H=cQ.dot(this.direction),Y=-cQ.dot(uQ),X=cQ.lengthSq(),U=Math.abs(1-K*K),G,N,E,q;if(U>0)if(G=K*Y-H,N=K*H-Y,q=Z*U,G>=0)if(N>=-q)if(N<=q){let F=1/U;G*=F,N*=F,E=G*(G+K*N+2*H)+N*(K*G+N+2*Y)+X}else N=Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;else N=-Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;else if(N<=-q)G=Math.max(0,-(-K*Z+H)),N=G>0?-Z:Math.min(Math.max(-Z,-Y),Z),E=-G*G+N*(N+2*Y)+X;else if(N<=q)G=0,N=Math.min(Math.max(-Z,-Y),Z),E=N*(N+2*Y)+X;else G=Math.max(0,-(K*Z+H)),N=G>0?Z:Math.min(Math.max(-Z,-Y),Z),E=-G*G+N*(N+2*Y)+X;else N=K>0?-Z:Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(W)W.copy(fW).addScaledVector(uQ,N);return E}intersectSphere(J,Q){if(J.radius<0)return null;B6.subVectors(J.center,this.origin);let $=B6.dot(this.direction),W=B6.dot(B6)-$*$,Z=J.radius*J.radius;if(W>Z)return null;let K=Math.sqrt(Z-W),H=$-K,Y=$+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,Z,K,H,Y,X=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,N=this.origin;if(X>=0)$=(J.min.x-N.x)*X,W=(J.max.x-N.x)*X;else $=(J.max.x-N.x)*X,W=(J.min.x-N.x)*X;if(U>=0)Z=(J.min.y-N.y)*U,K=(J.max.y-N.y)*U;else Z=(J.max.y-N.y)*U,K=(J.min.y-N.y)*U;if($>K||Z>W)return null;if(Z>$||isNaN($))$=Z;if(K<W||isNaN(W))W=K;if(G>=0)H=(J.min.z-N.z)*G,Y=(J.max.z-N.z)*G;else H=(J.max.z-N.z)*G,Y=(J.min.z-N.z)*G;if($>Y||H>W)return null;if(H>$||$!==$)$=H;if(Y<W||W!==W)W=Y;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,B6)!==null}intersectTriangle(J,Q,$,W,Z){let K=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,G=J.x-K.x,N=J.y-K.y,E=J.z-K.z,q=Q.x-K.x,F=Q.y-K.y,M=Q.z-K.z,O=$.x-K.x,R=$.y-K.y,V=$.z-K.z,C=Math.abs(Y),B=Math.abs(X),P=Math.abs(U),z,L,_,w,b,j,p,o,T,l,a,x;if(C>=B&&C>=P)if(_=Y,j=G,T=q,x=O,Y>=0)z=X,L=U,w=N,b=E,p=F,o=M,l=R,a=V;else z=U,L=X,w=E,b=N,p=M,o=F,l=V,a=R;else if(B>=P)if(_=X,j=N,T=F,x=R,X>=0)z=U,L=Y,w=E,b=G,p=M,o=q,l=V,a=O;else z=Y,L=U,w=G,b=E,p=q,o=M,l=O,a=V;else if(_=U,j=E,T=M,x=V,U>=0)z=Y,L=X,w=G,b=N,p=q,o=F,l=O,a=R;else z=X,L=Y,w=N,b=G,p=F,o=q,l=R,a=O;if(_===0)return null;let K0=z/_,u=L/_,r=1/_,Q0=w-K0*j,D0=b-u*j,n=p-K0*T,$0=o-u*T,C0=l-K0*x,v0=a-u*x,y0=C0*$0-v0*n,P0=Q0*v0-D0*C0,U8=n*D0-$0*Q0;if(W){if(y0<0||P0<0||U8<0)return null}else if((y0<0||P0<0||U8<0)&&(y0>0||P0>0||U8>0))return null;let t0=y0+P0+U8;if(t0===0)return null;let d0=r*(y0*j+P0*T+U8*x);if(t0>0?d0<0:d0>0)return null;return this.at(d0/t0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class s8 extends B7{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new z0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new M7,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var rH=new x0,N9=new EJ,nQ=new w7,tH=new A,sQ=new A,iQ=new A,oQ=new A,hW=new A,aQ=new A,eH=new A,rQ=new A;class x8 extends R8{constructor(J=new Y8,Q=new s8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,W=$.attributes.position,Z=$.morphAttributes.position,K=$.morphTargetsRelative;Q.fromBufferAttribute(W,J);let H=this.morphTargetInfluences;if(Z&&H){aQ.set(0,0,0);for(let Y=0,X=Z.length;Y<X;Y++){let U=H[Y],G=Z[Y];if(U===0)continue;if(hW.fromBufferAttribute(G,J),K)aQ.addScaledVector(hW,U);else aQ.addScaledVector(hW.sub(Q),U)}Q.add(aQ)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.material,Z=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(nQ.copy($.boundingSphere),nQ.applyMatrix4(Z),N9.copy(J.ray).recast(J.near),nQ.containsPoint(N9.origin)===!1){if(N9.intersectSphere(nQ,tH)===null)return;if(N9.origin.distanceToSquared(tH)>(J.far-J.near)**2)return}if(rH.copy(Z).invert(),N9.copy(J.ray).applyMatrix4(rH),$.boundingBox!==null){if(N9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,N9)}_computeIntersections(J,Q,$){let W,Z=this.geometry,K=this.material,H=Z.index,Y=Z.attributes.position,X=Z.attributes.uv,U=Z.attributes.uv1,G=Z.attributes.normal,N=Z.groups,E=Z.drawRange;if(H!==null)if(Array.isArray(K))for(let q=0,F=N.length;q<F;q++){let M=N[q],O=K[M.materialIndex],R=Math.max(M.start,E.start),V=Math.min(H.count,Math.min(M.start+M.count,E.start+E.count));for(let C=R,B=V;C<B;C+=3){let P=H.getX(C),z=H.getX(C+1),L=H.getX(C+2);if(W=tQ(this,O,J,$,X,U,G,P,z,L),W)W.faceIndex=Math.floor(C/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let q=Math.max(0,E.start),F=Math.min(H.count,E.start+E.count);for(let M=q,O=F;M<O;M+=3){let R=H.getX(M),V=H.getX(M+1),C=H.getX(M+2);if(W=tQ(this,K,J,$,X,U,G,R,V,C),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}else if(Y!==void 0)if(Array.isArray(K))for(let q=0,F=N.length;q<F;q++){let M=N[q],O=K[M.materialIndex],R=Math.max(M.start,E.start),V=Math.min(Y.count,Math.min(M.start+M.count,E.start+E.count));for(let C=R,B=V;C<B;C+=3){let P=C,z=C+1,L=C+2;if(W=tQ(this,O,J,$,X,U,G,P,z,L),W)W.faceIndex=Math.floor(C/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let q=Math.max(0,E.start),F=Math.min(Y.count,E.start+E.count);for(let M=q,O=F;M<O;M+=3){let R=M,V=M+1,C=M+2;if(W=tQ(this,K,J,$,X,U,G,R,V,C),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}}}function Y5(J,Q,$,W,Z,K,H,Y){let X;if(Q.side===1)X=W.intersectTriangle(H,K,Z,!0,Y);else X=W.intersectTriangle(Z,K,H,Q.side===0,Y);if(X===null)return null;rQ.copy(Y),rQ.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(rQ);if(U<$.near||U>$.far)return null;return{distance:U,point:rQ.clone(),object:J}}function tQ(J,Q,$,W,Z,K,H,Y,X,U){J.getVertexPosition(Y,sQ),J.getVertexPosition(X,iQ),J.getVertexPosition(U,oQ);let G=Y5(J,Q,$,W,sQ,iQ,oQ,eH);if(G){let N=new A;if(I7.getBarycoord(eH,sQ,iQ,oQ,N),Z)G.uv=I7.getInterpolatedAttribute(Z,Y,X,U,N,new L0);if(K)G.uv1=I7.getInterpolatedAttribute(K,Y,X,U,N,new L0);if(H){if(G.normal=I7.getInterpolatedAttribute(H,Y,X,U,N,new A),G.normal.dot(W.direction)>0)G.normal.multiplyScalar(-1)}let E={a:Y,b:X,c:U,normal:new A,materialIndex:0};I7.getNormal(sQ,iQ,oQ,E.normal),G.face=E,G.barycoord=N}return G}var mJ=new q8,JY=new q8,QY=new q8,X5=new q8,$Y=new x0,eQ=new A,bW=new w7,WY=new x0,xW=new EJ;class I$ extends x8{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new x0,this.bindMatrixInverse=new x0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new D7;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,eQ),this.boundingBox.expandByPoint(eQ)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new w7;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,eQ),this.boundingSphere.expandByPoint(eQ)}copy(J,Q){return super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}raycast(J,Q){let $=this.material,W=this.matrixWorld;if($===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(bW.copy(this.boundingSphere),bW.applyMatrix4(W),J.ray.intersectsSphere(bW)===!1)return;if(WY.copy(W).invert(),xW.copy(J.ray).applyMatrix4(WY),this.boundingBox!==null){if(xW.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,xW)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new q8,Q=this.geometry.attributes.skinWeight;for(let $=0,W=Q.count;$<W;$++){J.fromBufferAttribute(Q,$);let Z=1/J.manhattanLength();if(Z!==1/0)J.multiplyScalar(Z);else J.set(1,0,0,0);Q.setXYZW($,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else A0("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let $=this.skeleton,W=this.geometry;if(JY.fromBufferAttribute(W.attributes.skinIndex,J),QY.fromBufferAttribute(W.attributes.skinWeight,J),Q.isVector4)mJ.copy(Q),Q.set(0,0,0,0);else mJ.set(Q.x,Q.y,Q.z,1),Q.set(0,0,0);mJ.applyMatrix4(this.bindMatrix);for(let Z=0;Z<4;Z++){let K=QY.getComponent(Z);if(K!==0){let H=JY.getComponent(Z);$Y.multiplyMatrices($.bones[H].matrixWorld,$.boneInverses[H]),Q.addScaledVector(X5.copy(mJ).applyMatrix4($Y),K)}}if(Q.isVector4)Q.w=mJ.w;return Q.applyMatrix4(this.bindMatrixInverse)}}class KQ extends R8{constructor(){super();this.isBone=!0,this.type="Bone"}}class HQ extends _8{constructor(J=null,Q=1,$=1,W,Z,K,H,Y,X=1003,U=1003,G,N){super(null,K,H,Y,X,U,W,Z,G,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var ZY=new x0,U5=new x0;class YQ{constructor(J=[],Q=[]){this.uuid=H6(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){A0("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let $=0,W=this.bones.length;$<W;$++)this.boneInverses.push(new x0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let $=new x0;if(this.bones[J])$.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push($)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($)$.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($){if($.parent&&$.parent.isBone)$.matrix.copy($.parent.matrixWorld).invert(),$.matrix.multiply($.matrixWorld);else $.matrix.copy($.matrixWorld);$.matrix.decompose($.position,$.quaternion,$.scale)}}}update(){let J=this.bones,Q=this.boneInverses,$=this.boneMatrices,W=this.boneTexture;for(let Z=0,K=J.length;Z<K;Z++){let H=J[Z]?J[Z].matrixWorld:U5;ZY.multiplyMatrices(H,Q[Z]),ZY.toArray($,Z*16)}if(W!==null)W.needsUpdate=!0}clone(){return new YQ(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let $=new HQ(Q,J,J,1023,1015);return $.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=$,this}getBoneByName(J){for(let Q=0,$=this.bones.length;Q<$;Q++){let W=this.bones[Q];if(W.name===J)return W}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let $=0,W=J.bones.length;$<W;$++){let Z=J.bones[$],K=Q[Z];if(K===void 0)A0("Skeleton: No bone found with UUID:",Z),K=new KQ;this.bones.push(K),this.boneInverses.push(new x0().fromArray(J.boneInverses[$]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,$=this.boneInverses;for(let W=0,Z=Q.length;W<Z;W++){let K=Q[W];J.bones.push(K.uuid);let H=$[W];J.boneInverses.push(H.toArray())}return J}}class m6 extends b8{constructor(J,Q,$,W=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var i9=new x0,KY=new x0,J$=[],HY=new D7,G5=new x0,lJ=new x8,dJ=new w7;class A$ extends x8{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new m6(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<$;W++)this.setMatrixAt(W,G5)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new D7;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,i9),HY.copy(J.boundingBox).applyMatrix4(i9),this.boundingBox.union(HY)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new w7;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,i9),dJ.copy(J.boundingSphere).applyMatrix4(i9),this.boundingSphere.union(dJ)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,Z=$.length+1,K=J*Z+1;for(let H=0;H<$.length;H++)$[H]=W[K+H]}raycast(J,Q){let $=this.matrixWorld,W=this.count;if(lJ.geometry=this.geometry,lJ.material=this.material,lJ.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(dJ.copy(this.boundingSphere),dJ.applyMatrix4($),J.ray.intersectsSphere(dJ)===!1)return;for(let Z=0;Z<W;Z++){this.getMatrixAt(Z,i9),KY.multiplyMatrices($,i9),lJ.matrixWorld=KY,lJ.raycast(J,J$);for(let K=0,H=J$.length;K<H;K++){let Y=J$[K];Y.instanceId=Z,Y.object=this,Q.push(Y)}J$.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new m6(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,W=$.length+1;if(this.morphTexture===null)this.morphTexture=new HQ(new Float32Array(W*this.count),W,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let X=0;X<$.length;X++)K+=$[X];let H=this.geometry.morphTargetsRelative?1:1-K,Y=W*J;return Z[Y]=H,Z.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var q9=new w7,E5=new L0(0.5,0.5),Q$=new A;class R9{constructor(J=new $6,Q=new $6,$=new $6,W=new $6,Z=new $6,K=new $6){this.planes=[J,Q,$,W,Z,K]}set(J,Q,$,W,Z,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(W),H[4].copy(Z),H[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,Z=J.elements,K=Z[0],H=Z[1],Y=Z[2],X=Z[3],U=Z[4],G=Z[5],N=Z[6],E=Z[7],q=Z[8],F=Z[9],M=Z[10],O=Z[11],R=Z[12],V=Z[13],C=Z[14],B=Z[15];if(W[0].setComponents(X-K,E-U,O-q,B-R).normalize(),W[1].setComponents(X+K,E+U,O+q,B+R).normalize(),W[2].setComponents(X+H,E+G,O+F,B+V).normalize(),W[3].setComponents(X-H,E-G,O-F,B-V).normalize(),$)W[4].setComponents(Y,N,M,C).normalize(),W[5].setComponents(X-Y,E-N,O-M,B-C).normalize();else if(W[4].setComponents(X-Y,E-N,O-M,B-C).normalize(),Q===2000)W[5].setComponents(X+Y,E+N,O+M,B+C).normalize();else if(Q===2001)W[5].setComponents(Y,N,M,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();q9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();q9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(q9)}intersectsSprite(J){q9.center.set(0,0,0);let Q=E5.distanceTo(J.center);return q9.radius=0.7071067811865476+Q,q9.applyMatrix4(J.matrixWorld),this.intersectsSphere(q9)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(Q$.x=W.normal.x>0?J.max.x:J.min.x,Q$.y=W.normal.y>0?J.max.y:J.min.y,Q$.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(Q$)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var YY=new x0;class w${constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let W=0;W<Q.length;W++){let Z=Q[W];if(YY.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[W]===void 0)$[W]=new R9;$[W].setFromProjectionMatrix(YY,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let W=0;W<J._count;W++){if(Q[W]===void 0)Q[W]=new R9;Q[W].copy($[W])}return this._count=J._count,this}clone(){return new w$().copy(this)}}class XQ extends B7{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new z0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var X$=new A,U$=new A,XY=new x0,uJ=new EJ,$$=new w7,gW=new A,UY=new A;class NJ extends R8{constructor(J=new Y8,Q=new XQ){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let W=1,Z=Q.count;W<Z;W++)X$.fromBufferAttribute(Q,W-1),U$.fromBufferAttribute(Q,W),$[W]=$[W-1],$[W]+=X$.distanceTo(U$);J.setAttribute("lineDistance",new n0($,1))}else A0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Line.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if($$.copy($.boundingSphere),$$.applyMatrix4(W),$$.radius+=Z,J.ray.intersectsSphere($$)===!1)return;XY.copy(W).invert(),uJ.copy(J.ray).applyMatrix4(XY);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=this.isLineSegments?2:1,U=$.index,N=$.attributes.position;if(U!==null){let E=Math.max(0,K.start),q=Math.min(U.count,K.start+K.count);for(let F=E,M=q-1;F<M;F+=X){let O=U.getX(F),R=U.getX(F+1),V=W$(this,J,uJ,Y,O,R,F);if(V)Q.push(V)}if(this.isLineLoop){let F=U.getX(q-1),M=U.getX(E),O=W$(this,J,uJ,Y,F,M,q-1);if(O)Q.push(O)}}else{let E=Math.max(0,K.start),q=Math.min(N.count,K.start+K.count);for(let F=E,M=q-1;F<M;F+=X){let O=W$(this,J,uJ,Y,F,F+1,F);if(O)Q.push(O)}if(this.isLineLoop){let F=W$(this,J,uJ,Y,q-1,E,q-1);if(F)Q.push(F)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function W$(J,Q,$,W,Z,K,H){let Y=J.geometry.attributes.position;if(X$.fromBufferAttribute(Y,Z),U$.fromBufferAttribute(Y,K),$.distanceSqToSegment(X$,U$,gW,UY)>W)return;gW.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(gW);if(U<Q.near||U>Q.far)return;return{distance:U,point:UY.clone().applyMatrix4(J.matrixWorld),index:H,face:null,faceIndex:null,barycoord:null,object:J}}var GY=new A,EY=new A;class T$ extends NJ{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let W=0,Z=Q.count;W<Z;W+=2)GY.fromBufferAttribute(Q,W),EY.fromBufferAttribute(Q,W+1),$[W]=W===0?0:$[W-1],$[W+1]=$[W]+GY.distanceTo(EY);J.setAttribute("lineDistance",new n0($,1))}else A0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class S$ extends NJ{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class UQ extends B7{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new z0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var NY=new x0,cW=new EJ,Z$=new w7,K$=new A;class qJ extends R8{constructor(J=new Y8,Q=new UQ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Points.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(Z$.copy($.boundingSphere),Z$.applyMatrix4(W),Z$.radius+=Z,J.ray.intersectsSphere(Z$)===!1)return;NY.copy(W).invert(),cW.copy(J.ray).applyMatrix4(NY);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=$.index,G=$.attributes.position;if(X!==null){let N=Math.max(0,K.start),E=Math.min(X.count,K.start+K.count);for(let q=N,F=E;q<F;q++){let M=X.getX(q);K$.fromBufferAttribute(G,M),qY(K$,M,Y,W,J,Q,this)}}else{let N=Math.max(0,K.start),E=Math.min(G.count,K.start+K.count);for(let q=N,F=E;q<F;q++)K$.fromBufferAttribute(G,q),qY(K$,q,Y,W,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function qY(J,Q,$,W,Z,K,H){let Y=cW.distanceSqToPoint(J);if(Y<$){let X=new A;cW.closestPointToPoint(J,X),X.applyMatrix4(W);let U=Z.ray.origin.distanceTo(X);if(U<Z.near||U>Z.far)return;K.push({distance:U,distanceToRay:Math.sqrt(Y),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class j$ extends _8{constructor(J=[],Q=301,$,W,Z,K,H,Y,X,U){super(J,Q,$,W,Z,K,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class FJ extends _8{constructor(J,Q,$,W,Z,K,H,Y,X){super(J,Q,$,W,Z,K,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class s6 extends _8{constructor(J,Q,$=1014,W,Z,K,H=1003,Y=1003,X,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:G};super(N,W,Z,K,H,Y,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new QQ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class v$ extends s6{constructor(J,Q=1014,$=301,W,Z,K=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Q,$,W,Z,K,H,Y,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class y$ extends _8{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class i6 extends Y8{constructor(J=1,Q=1,$=1,W=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:Z,depthSegments:K};let H=this;W=Math.floor(W),Z=Math.floor(Z),K=Math.floor(K);let Y=[],X=[],U=[],G=[],N=0,E=0;q("z","y","x",-1,-1,$,Q,J,K,Z,0),q("z","y","x",1,-1,$,Q,-J,K,Z,1),q("x","z","y",1,1,J,$,Q,W,K,2),q("x","z","y",1,-1,J,$,-Q,W,K,3),q("x","y","z",1,-1,J,Q,$,W,Z,4),q("x","y","z",-1,-1,J,Q,-$,W,Z,5),this.setIndex(Y),this.setAttribute("position",new n0(X,3)),this.setAttribute("normal",new n0(U,3)),this.setAttribute("uv",new n0(G,2));function q(F,M,O,R,V,C,B,P,z,L,_){let w=C/z,b=B/L,j=C/2,p=B/2,o=P/2,T=z+1,l=L+1,a=0,x=0,K0=new A;for(let u=0;u<l;u++){let r=u*b-p;for(let Q0=0;Q0<T;Q0++){let D0=Q0*w-j;K0[F]=D0*R,K0[M]=r*V,K0[O]=o,X.push(K0.x,K0.y,K0.z),K0[F]=0,K0[M]=0,K0[O]=P>0?1:-1,U.push(K0.x,K0.y,K0.z),G.push(Q0/z),G.push(1-u/L),a+=1}}for(let u=0;u<L;u++)for(let r=0;r<z;r++){let Q0=N+r+T*u,D0=N+r+T*(u+1),n=N+(r+1)+T*(u+1),$0=N+(r+1)+T*u;Y.push(Q0,D0,$0),Y.push(D0,n,$0),x+=6}H.addGroup(E,x,_),E+=x,N+=a}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new i6(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class OJ extends Y8{constructor(J=1,Q=1,$=1,W=32,Z=1,K=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:W,heightSegments:Z,openEnded:K,thetaStart:H,thetaLength:Y};let X=this;W=Math.floor(W),Z=Math.floor(Z);let U=[],G=[],N=[],E=[],q=0,F=[],M=$/2,O=0;if(R(),K===!1){if(J>0)V(!0);if(Q>0)V(!1)}this.setIndex(U),this.setAttribute("position",new n0(G,3)),this.setAttribute("normal",new n0(N,3)),this.setAttribute("uv",new n0(E,2));function R(){let C=new A,B=new A,P=0,z=(Q-J)/$;for(let L=0;L<=Z;L++){let _=[],w=L/Z,b=w*(Q-J)+J;for(let j=0;j<=W;j++){let p=j/W,o=p*Y+H,T=Math.sin(o),l=Math.cos(o);B.x=b*T,B.y=-w*$+M,B.z=b*l,G.push(B.x,B.y,B.z),C.set(T,z,l).normalize(),N.push(C.x,C.y,C.z),E.push(p,1-w),_.push(q++)}F.push(_)}for(let L=0;L<W;L++)for(let _=0;_<Z;_++){let w=F[_][L],b=F[_+1][L],j=F[_+1][L+1],p=F[_][L+1];if(J>0||_!==0)U.push(w,b,p),P+=3;if(Q>0||_!==Z-1)U.push(b,j,p),P+=3}X.addGroup(O,P,0),O+=P}function V(C){let B=q,P=new L0,z=new A,L=0,_=C===!0?J:Q,w=C===!0?1:-1;for(let j=1;j<=W;j++)G.push(0,M*w,0),N.push(0,w,0),E.push(0.5,0.5),q++;let b=q;for(let j=0;j<=W;j++){let o=j/W*Y+H,T=Math.cos(o),l=Math.sin(o);z.x=_*l,z.y=M*w,z.z=_*T,G.push(z.x,z.y,z.z),N.push(0,w,0),P.x=T*0.5+0.5,P.y=l*0.5*w+0.5,E.push(P.x,P.y),q++}for(let j=0;j<W;j++){let p=B+j,o=b+j;if(C===!0)U.push(o,o+1,p);else U.push(o+1,o,p);L+=3}X.addGroup(O,L,C===!0?1:2),O+=L}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new OJ(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class GQ extends OJ{constructor(J=1,Q=1,$=32,W=1,Z=!1,K=0,H=Math.PI*2){super(0,J,Q,$,W,Z,K,H);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:W,openEnded:Z,thetaStart:K,thetaLength:H}}static fromJSON(J){return new GQ(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class f$ extends Y8{constructor(J=[],Q=[],$=1,W=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:W};let Z=[],K=[];if(H(W),X($),U(),this.setAttribute("position",new n0(Z,3)),this.setAttribute("normal",new n0(Z.slice(),3)),this.setAttribute("uv",new n0(K,2)),W===0)this.computeVertexNormals();else this.normalizeNormals();function H(R){let V=new A,C=new A,B=new A;for(let P=0;P<Q.length;P+=3)E(Q[P+0],V),E(Q[P+1],C),E(Q[P+2],B),Y(V,C,B,R)}function Y(R,V,C,B){let P=B+1,z=[];for(let L=0;L<=P;L++){z[L]=[];let _=R.clone().lerp(C,L/P),w=V.clone().lerp(C,L/P),b=P-L;for(let j=0;j<=b;j++)if(j===0&&L===P)z[L][j]=_;else z[L][j]=_.clone().lerp(w,j/b)}for(let L=0;L<P;L++)for(let _=0;_<2*(P-L)-1;_++){let w=Math.floor(_/2);if(_%2===0)N(z[L][w+1]),N(z[L+1][w]),N(z[L][w]);else N(z[L][w+1]),N(z[L+1][w+1]),N(z[L+1][w])}}function X(R){let V=new A;for(let C=0;C<Z.length;C+=3)V.x=Z[C+0],V.y=Z[C+1],V.z=Z[C+2],V.normalize().multiplyScalar(R),Z[C+0]=V.x,Z[C+1]=V.y,Z[C+2]=V.z}function U(){let R=new A;for(let V=0;V<Z.length;V+=3){R.x=Z[V+0],R.y=Z[V+1],R.z=Z[V+2];let C=M(R)/2/Math.PI+0.5,B=O(R)/Math.PI+0.5;K.push(C,1-B)}q(),G()}function G(){for(let R=0;R<K.length;R+=6){let V=K[R+0],C=K[R+2],B=K[R+4],P=Math.max(V,C,B),z=Math.min(V,C,B);if(P>0.9&&z<0.1){if(V<0.2)K[R+0]+=1;if(C<0.2)K[R+2]+=1;if(B<0.2)K[R+4]+=1}}}function N(R){Z.push(R.x,R.y,R.z)}function E(R,V){let C=R*3;V.x=J[C+0],V.y=J[C+1],V.z=J[C+2]}function q(){let R=new A,V=new A,C=new A,B=new A,P=new L0,z=new L0,L=new L0;for(let _=0,w=0;_<Z.length;_+=9,w+=6){R.set(Z[_+0],Z[_+1],Z[_+2]),V.set(Z[_+3],Z[_+4],Z[_+5]),C.set(Z[_+6],Z[_+7],Z[_+8]),P.set(K[w+0],K[w+1]),z.set(K[w+2],K[w+3]),L.set(K[w+4],K[w+5]),B.copy(R).add(V).add(C).divideScalar(3);let b=M(B);F(P,w+0,R,b),F(z,w+2,V,b),F(L,w+4,C,b)}}function F(R,V,C,B){if(B<0&&R.x===1)K[V]=R.x-1;if(C.x===0&&C.z===0)K[V]=B/2/Math.PI+0.5}function M(R){return Math.atan2(R.z,-R.x)}function O(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f$(J.vertices,J.indices,J.radius,J.detail)}}class a7{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){A0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,W=this.getPoint(0),Z=0;Q.push(0);for(let K=1;K<=J;K++)$=this.getPoint(K/J),Z+=$.distanceTo(W),Q.push(Z),W=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),W=0,Z=$.length,K;if(Q)K=Q;else K=J*$[Z-1];let H=0,Y=Z-1,X;while(H<=Y)if(W=Math.floor(H+(Y-H)/2),X=$[W]-K,X<0)H=W+1;else if(X>0)Y=W-1;else{Y=W;break}if(W=Y,$[W]===K)return W/(Z-1);let U=$[W],N=$[W+1]-U,E=(K-U)/N;return(W+E)/(Z-1)}getTangent(J,Q){let W=J-0.0001,Z=J+0.0001;if(W<0)W=0;if(Z>1)Z=1;let K=this.getPoint(W),H=this.getPoint(Z),Y=Q||(K.isVector2?new L0:new A);return Y.copy(H).sub(K).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new A,W=[],Z=[],K=[],H=new A,Y=new x0;for(let E=0;E<=J;E++){let q=E/J;W[E]=this.getTangentAt(q,new A)}Z[0]=new A,K[0]=new A;let X=Number.MAX_VALUE,U=Math.abs(W[0].x),G=Math.abs(W[0].y),N=Math.abs(W[0].z);if(U<=X)X=U,$.set(1,0,0);if(G<=X)X=G,$.set(0,1,0);if(N<=X)$.set(0,0,1);H.crossVectors(W[0],$).normalize(),Z[0].crossVectors(W[0],H),K[0].crossVectors(W[0],Z[0]);for(let E=1;E<=J;E++){if(Z[E]=Z[E-1].clone(),K[E]=K[E-1].clone(),H.crossVectors(W[E-1],W[E]),H.length()>Number.EPSILON){H.normalize();let q=Math.acos(o0(W[E-1].dot(W[E]),-1,1));Z[E].applyMatrix4(Y.makeRotationAxis(H,q))}K[E].crossVectors(W[E],Z[E])}if(Q===!0){let E=Math.acos(o0(Z[0].dot(Z[J]),-1,1));if(E/=J,W[0].dot(H.crossVectors(Z[0],Z[J]))>0)E=-E;for(let q=1;q<=J;q++)Z[q].applyMatrix4(Y.makeRotationAxis(W[q],E*q)),K[q].crossVectors(W[q],Z[q])}return{tangents:W,normals:Z,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class h$ extends a7{constructor(J=0,Q=0,$=1,W=1,Z=0,K=Math.PI*2,H=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=W,this.aStartAngle=Z,this.aEndAngle=K,this.aClockwise=H,this.aRotation=Y}getPoint(J,Q=new L0){let $=Q,W=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,K=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=W;while(Z>W)Z-=W;if(Z<Number.EPSILON)if(K)Z=0;else Z=W;if(this.aClockwise===!0&&!K)if(Z===W)Z=-W;else Z=Z-W;let H=this.aStartAngle+J*Z,Y=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),N=Y-this.aX,E=X-this.aY;Y=N*U-E*G+this.aX,X=N*G+E*U+this.aY}return $.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class QK extends h${constructor(J,Q,$,W,Z,K){super(J,Q,$,$,W,Z,K);this.isArcCurve=!0,this.type="ArcCurve"}}function $K(){let J=0,Q=0,$=0,W=0;function Z(K,H,Y,X){J=K,Q=Y,$=-3*K+3*H-2*Y-X,W=2*K-2*H+Y+X}return{initCatmullRom:function(K,H,Y,X,U){Z(H,Y,U*(Y-K),U*(X-H))},initNonuniformCatmullRom:function(K,H,Y,X,U,G,N){let E=(H-K)/U-(Y-K)/(U+G)+(Y-H)/G,q=(Y-H)/G-(X-H)/(G+N)+(X-Y)/N;E*=G,q*=G,Z(H,Y,E,q)},calc:function(K){let H=K*K,Y=H*K;return J+Q*K+$*H+W*Y}}}var FY=new A,OY=new A,pW=new $K,mW=new $K,lW=new $K;class RJ extends a7{constructor(J=[],Q=!1,$="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=W}getPoint(J,Q=new A){let $=Q,W=this.points,Z=W.length,K=(Z-(this.closed?0:1))*J,H=Math.floor(K),Y=K-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Z)+1)*Z;else if(Y===0&&H===Z-1)H=Z-2,Y=1;let X,U;if(this.closed||H>0)X=W[(H-1)%Z];else OY.subVectors(W[0],W[1]).add(W[0]),X=OY;let G=W[H%Z],N=W[(H+1)%Z];if(this.closed||H+2<Z)U=W[(H+2)%Z];else FY.subVectors(W[Z-1],W[Z-2]).add(W[Z-1]),U=FY;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,q=Math.pow(X.distanceToSquared(G),E),F=Math.pow(G.distanceToSquared(N),E),M=Math.pow(N.distanceToSquared(U),E);if(F<0.0001)F=1;if(q<0.0001)q=F;if(M<0.0001)M=F;pW.initNonuniformCatmullRom(X.x,G.x,N.x,U.x,q,F,M),mW.initNonuniformCatmullRom(X.y,G.y,N.y,U.y,q,F,M),lW.initNonuniformCatmullRom(X.z,G.z,N.z,U.z,q,F,M)}else if(this.curveType==="catmullrom")pW.initCatmullRom(X.x,G.x,N.x,U.x,this.tension),mW.initCatmullRom(X.y,G.y,N.y,U.y,this.tension),lW.initCatmullRom(X.z,G.z,N.z,U.z,this.tension);return $.set(pW.calc(Y),mW.calc(Y),lW.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new A().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function RY(J,Q,$,W,Z){let K=(W-Q)*0.5,H=(Z-$)*0.5,Y=J*J,X=J*Y;return(2*$-2*W+K+H)*X+(-3*$+3*W-2*K-H)*Y+K*J+$}function N5(J,Q){let $=1-J;return $*$*Q}function q5(J,Q){return 2*(1-J)*J*Q}function F5(J,Q){return J*J*Q}function iJ(J,Q,$,W){return N5(J,Q)+q5(J,$)+F5(J,W)}function O5(J,Q){let $=1-J;return $*$*$*Q}function R5(J,Q){let $=1-J;return 3*$*$*J*Q}function L5(J,Q){return 3*(1-J)*J*J*Q}function M5(J,Q){return J*J*J*Q}function oJ(J,Q,$,W,Z){return O5(J,Q)+R5(J,$)+L5(J,W)+M5(J,Z)}class WK extends a7{constructor(J=new L0,Q=new L0,$=new L0,W=new L0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new L0){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(oJ(J,W.x,Z.x,K.x,H.x),oJ(J,W.y,Z.y,K.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class ZK extends a7{constructor(J=new A,Q=new A,$=new A,W=new A){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new A){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(oJ(J,W.x,Z.x,K.x,H.x),oJ(J,W.y,Z.y,K.y,H.y),oJ(J,W.z,Z.z,K.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class KK extends a7{constructor(J=new L0,Q=new L0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new L0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new L0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class HK extends a7{constructor(J=new A,Q=new A){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new A){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class YK extends a7{constructor(J=new L0,Q=new L0,$=new L0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new L0){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(iJ(J,W.x,Z.x,K.x),iJ(J,W.y,Z.y,K.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class b$ extends a7{constructor(J=new A,Q=new A,$=new A){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new A){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(iJ(J,W.x,Z.x,K.x),iJ(J,W.y,Z.y,K.y),iJ(J,W.z,Z.z,K.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class XK extends a7{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new L0){let $=Q,W=this.points,Z=(W.length-1)*J,K=Math.floor(Z),H=Z-K,Y=W[K===0?K:K-1],X=W[K],U=W[K>W.length-2?W.length-1:K+1],G=W[K>W.length-3?W.length-1:K+2];return $.set(RY(H,Y.x,X.x,U.x,G.x),RY(H,Y.y,X.y,U.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new L0().fromArray(W))}return this}}var V5=Object.freeze({__proto__:null,ArcCurve:QK,CatmullRomCurve3:RJ,CubicBezierCurve:WK,CubicBezierCurve3:ZK,EllipseCurve:h$,LineCurve:KK,LineCurve3:HK,QuadraticBezierCurve:YK,QuadraticBezierCurve3:b$,SplineCurve:XK});class EQ extends f${constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,W=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],Z=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(W,Z,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new EQ(J.radius,J.detail)}}class T7 extends Y8{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let Z=J/2,K=Q/2,H=Math.floor($),Y=Math.floor(W),X=H+1,U=Y+1,G=J/H,N=Q/Y,E=[],q=[],F=[],M=[];for(let O=0;O<U;O++){let R=O*N-K;for(let V=0;V<X;V++){let C=V*G-Z;q.push(C,-R,0),F.push(0,0,1),M.push(V/H),M.push(1-O/Y)}}for(let O=0;O<Y;O++)for(let R=0;R<H;R++){let V=R+X*O,C=R+X*(O+1),B=R+1+X*(O+1),P=R+1+X*O;E.push(V,C,P),E.push(C,B,P)}this.setIndex(E),this.setAttribute("position",new n0(q,3)),this.setAttribute("normal",new n0(F,3)),this.setAttribute("uv",new n0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new T7(J.width,J.height,J.widthSegments,J.heightSegments)}}class Y6 extends Y8{constructor(J=1,Q=32,$=16,W=0,Z=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:Z,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(K+H,Math.PI),X=0,U=[],G=new A,N=new A,E=[],q=[],F=[],M=[];for(let O=0;O<=$;O++){let R=[],V=O/$,C=K+V*H,B=J*Math.cos(C),P=Math.sqrt(J*J-B*B),z=0;if(O===0&&K===0)z=0.5/Q;else if(O===$&&Y===Math.PI)z=-0.5/Q;for(let L=0;L<=Q;L++){let _=L/Q,w=W+_*Z;G.x=-P*Math.cos(w),G.y=B,G.z=P*Math.sin(w),q.push(G.x,G.y,G.z),N.copy(G).normalize(),F.push(N.x,N.y,N.z),M.push(_+z,1-V),R.push(X++)}U.push(R)}for(let O=0;O<$;O++)for(let R=0;R<Q;R++){let V=U[O][R+1],C=U[O][R],B=U[O+1][R],P=U[O+1][R+1];if(O!==0||K>0)E.push(V,C,P);if(O!==$-1||Y<Math.PI)E.push(C,B,P)}this.setIndex(E),this.setAttribute("position",new n0(q,3)),this.setAttribute("normal",new n0(F,3)),this.setAttribute("uv",new n0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Y6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class NQ extends Y8{constructor(J=1,Q=0.4,$=12,W=48,Z=Math.PI*2,K=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:W,arc:Z,thetaStart:K,thetaLength:H},$=Math.floor($),W=Math.floor(W);let Y=[],X=[],U=[],G=[],N=new A,E=new A,q=new A;for(let F=0;F<=$;F++){let M=K+F/$*H;for(let O=0;O<=W;O++){let R=O/W*Z;E.x=(J+Q*Math.cos(M))*Math.cos(R),E.y=(J+Q*Math.cos(M))*Math.sin(R),E.z=Q*Math.sin(M),X.push(E.x,E.y,E.z),N.x=J*Math.cos(R),N.y=J*Math.sin(R),q.subVectors(E,N).normalize(),U.push(q.x,q.y,q.z),G.push(O/W),G.push(F/$)}}for(let F=1;F<=$;F++)for(let M=1;M<=W;M++){let O=(W+1)*F+M-1,R=(W+1)*(F-1)+M-1,V=(W+1)*(F-1)+M,C=(W+1)*F+M;Y.push(O,R,C),Y.push(R,V,C)}this.setIndex(Y),this.setAttribute("position",new n0(X,3)),this.setAttribute("normal",new n0(U,3)),this.setAttribute("uv",new n0(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new NQ(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class LJ extends Y8{constructor(J=new b$(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),Q=64,$=1,W=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:W,closed:Z};let K=J.computeFrenetFrames(Q,Z);this.tangents=K.tangents,this.normals=K.normals,this.binormals=K.binormals;let H=new A,Y=new A,X=new L0,U=new A,G=[],N=[],E=[],q=[];F(),this.setIndex(q),this.setAttribute("position",new n0(G,3)),this.setAttribute("normal",new n0(N,3)),this.setAttribute("uv",new n0(E,2));function F(){for(let V=0;V<Q;V++)M(V);M(Z===!1?Q:0),R(),O()}function M(V){U=J.getPointAt(V/Q,U);let C=K.normals[V],B=K.binormals[V];for(let P=0;P<=W;P++){let z=P/W*Math.PI*2,L=Math.sin(z),_=-Math.cos(z);Y.x=_*C.x+L*B.x,Y.y=_*C.y+L*B.y,Y.z=_*C.z+L*B.z,Y.normalize(),N.push(Y.x,Y.y,Y.z),H.x=U.x+$*Y.x,H.y=U.y+$*Y.y,H.z=U.z+$*Y.z,G.push(H.x,H.y,H.z)}}function O(){for(let V=1;V<=Q;V++)for(let C=1;C<=W;C++){let B=(W+1)*(V-1)+(C-1),P=(W+1)*V+(C-1),z=(W+1)*V+C,L=(W+1)*(V-1)+C;q.push(B,P,L),q.push(P,z,L)}}function R(){for(let V=0;V<=Q;V++)for(let C=0;C<=W;C++)X.x=V/Q,X.y=C/W,E.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new LJ(new V5[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function C9(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let Z=J[$][W];if(LY(Z))if(Z.isRenderTargetTexture)A0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=Z.clone();else if(Array.isArray(Z))if(LY(Z[0])){let K=[];for(let H=0,Y=Z.length;H<Y;H++)K[H]=Z[H].clone();Q[$][W]=K}else Q[$][W]=Z.slice();else Q[$][W]=Z}}return Q}function K7(J){let Q={};for(let $=0;$<J.length;$++){let W=C9(J[$]);for(let Z in W)Q[Z]=W[Z]}return Q}function LY(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function D5(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function UK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return i0.workingColorSpace}var PX={clone:C9,merge:K7},B5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class S7 extends B7{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B5,this.fragmentShader=k5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=C9(J.uniforms),this.uniformsGroups=D5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let K=this.uniforms[W].value;if(K&&K.isTexture)Q.uniforms[W]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[W]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[W]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[W]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[W]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[W]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[W]={type:"m4",value:K.toArray()};else Q.uniforms[W]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let W=J.uniforms[$];switch(this.uniforms[$]={},W.type){case"t":this.uniforms[$].value=Q[W.value]||null;break;case"c":this.uniforms[$].value=new z0().setHex(W.value);break;case"v2":this.uniforms[$].value=new L0().fromArray(W.value);break;case"v3":this.uniforms[$].value=new A().fromArray(W.value);break;case"v4":this.uniforms[$].value=new q8().fromArray(W.value);break;case"m3":this.uniforms[$].value=new g0().fromArray(W.value);break;case"m4":this.uniforms[$].value=new x0().fromArray(W.value);break;default:this.uniforms[$].value=W.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class GK extends S7{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class x7 extends B7{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new z0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new M7,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class k7 extends x7{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new L0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return o0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new z0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new z0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new z0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return F9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){F9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class EK extends B7{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class NK extends B7{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function g6(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function cJ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}function _5(J){function Q(Z,K){return J[Z]-J[K]}let $=J.length,W=Array($);for(let Z=0;Z!==$;++Z)W[Z]=Z;return W.sort(Q),W}function MY(J,Q,$){let W=J.length,Z=new J.constructor(W);for(let K=0,H=0;H!==W;++K){let Y=$[K]*Q;for(let X=0;X!==Q;++X)Z[H++]=J[Y+X]}return Z}function C5(J,Q,$,W){let Z=1,K=J[0];while(K!==void 0&&K[W]===void 0)K=J[Z++];if(K===void 0)return;let H=K[W];if(H===void 0)return;if(Array.isArray(H))do{if(H=K[W],H!==void 0)Q.push(K.time),$.push(...H);K=J[Z++]}while(K!==void 0);else if(H.toArray!==void 0)do{if(H=K[W],H!==void 0)Q.push(K.time),H.toArray($,$.length);K=J[Z++]}while(K!==void 0);else do{if(H=K[W],H!==void 0)Q.push(K.time),$.push(H);K=J[Z++]}while(K!==void 0)}class z6{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],Z=Q[$-1];J:{Q:{let K;$:{W:if(!(J<W)){for(let H=$+2;;){if(W===void 0){if(J<Z)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=W,W=Q[++$],J<W)break Q}K=Q.length;break $}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let Y=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(W=Z,Z=Q[--$-1],J>=Z)break Q}K=$,$=0;break $}break J}while($<K){let H=$+K>>>1;if(J<Q[H])K=H;else $=H+1}if(W=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,W)}return this.interpolate_($,Z,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W;for(let K=0;K!==W;++K)Q[K]=$[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class qK extends z6{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,Z=J-2,K=J+1,H=W[Z],Y=W[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=W.length-2,H=Q+W[Z]-W[Z+1];break;default:Z=J,H=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*$-Q;break;case 2402:K=1,Y=$+W[1]-W[0];break;default:K=J-1,Y=Q}let X=($-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(Y-$),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,G=this._offsetNext,N=this._weightPrev,E=this._weightNext,q=($-Q)/(W-Q),F=q*q,M=F*q,O=-N*M+2*N*F-N*q,R=(1+N)*M+(-1.5-2*N)*F+(-0.5+N)*q+1,V=(-1-E)*M+(1.5+E)*F+0.5*q,C=E*M-E*F;for(let B=0;B!==H;++B)Z[B]=O*K[U+B]+R*K[X+B]+V*K[Y+B]+C*K[G+B];return Z}}class x$ extends z6{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=($-Q)/(W-Q),G=1-U;for(let N=0;N!==H;++N)Z[N]=K[X+N]*G+K[Y+N]*U;return Z}}class FK extends z6{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class OK extends z6{interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,G=this.outTangents;if(!U||!G){let q=($-Q)/(W-Q),F=1-q;for(let M=0;M!==H;++M)Z[M]=K[X+M]*F+K[Y+M]*q;return Z}let N=H*2,E=J-1;for(let q=0;q!==H;++q){let F=K[X+q],M=K[Y+q],O=E*N+q*2,R=G[O],V=G[O+1],C=J*N+q*2,B=U[C],P=U[C+1],z=z5($,Q,R,B,W);Z[q]=zX(z,F,V,P,M)}return Z}}function zX(J,Q,$,W,Z){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*W+J*J*J*Z}function P5(J,Q,$,W,Z){let K=1-J;return 3*K*K*($-Q)+6*K*J*(W-$)+3*J*J*(Z-W)}function z5(J,Q,$,W,Z){let K=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let Y=zX(K,Q,$,W,Z)-J;if(Math.abs(Y)<0.0000000001)break;let X=P5(K,Q,$,W,Z);if(Math.abs(X)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Y/X))}return K}class j7{constructor(J,Q,$,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=g6(Q,this.TimeBufferType),this.values=g6($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:g6(J.times,Array),values:g6(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W;if(cJ(J.settings))$.settings={inTangents:g6(J.settings.inTangents,Array),outTangents:g6(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new FK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new x$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new qK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new OK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return A0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J;if(cJ(this.settings))VY(this.settings.inTangents,J),VY(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J;if(cJ(this.settings))DY(this.settings.inTangents,J),DY(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,W=$.length,Z=0,K=W-1;while(Z!==W&&$[Z]<J)++Z;while(K!==-1&&$[K]>Q)--K;if(++K,Z!==0||K!==W){if(Z>=K)K=Math.max(K,1),Z=K-1;let H=this.getValueSize();this.times=$.slice(Z,K),this.values=this.values.slice(Z*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)b0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,Z=$.length;if(Z===0)b0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==Z;H++){let Y=$[H];if(typeof Y==="number"&&isNaN(Y)){b0("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){b0("KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if(W!==void 0){if(wU(W))for(let H=0,Y=W.length;H!==Y;++H){let X=W[H];if(isNaN(X)){b0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let H=1;H<Z;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!W){let G=H*$,N=G-$,E=G+$;for(let q=0;q!==$;++q){let F=Q[G+q];if(F!==Q[N+q]||F!==Q[E+q]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let G=H*$,N=K*$;for(let E=0;E!==$;++E)Q[N+E]=Q[G+E]}++K}}if(Z>0){J[K]=J[Z];for(let H=Z*$,Y=K*$,X=0;X!==$;++X)Q[Y+X]=Q[H+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);if(W.createInterpolant=this.createInterpolant,cJ(this.settings))W.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return W}}function VY(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]+=Q}function DY(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]*=Q}j7.prototype.ValueTypeName="";j7.prototype.TimeBufferType=Float32Array;j7.prototype.ValueBufferType=Float32Array;j7.prototype.DefaultInterpolation=2301;class o6 extends j7{constructor(J,Q,$){super(J,Q,$)}}o6.prototype.ValueTypeName="bool";o6.prototype.ValueBufferType=Array;o6.prototype.DefaultInterpolation=2300;o6.prototype.InterpolantFactoryMethodLinear=void 0;o6.prototype.InterpolantFactoryMethodSmooth=void 0;class g$ extends j7{constructor(J,Q,$,W){super(J,Q,$,W)}}g$.prototype.ValueTypeName="color";class a6 extends j7{constructor(J,Q,$,W){super(J,Q,$,W)}}a6.prototype.ValueTypeName="number";class RK extends z6{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=($-Q)/(W-Q),X=J*H;for(let U=X+H;X!==U;X+=4)D8.slerpFlat(Z,0,K,X-H,K,X,Y);return Z}}class r6 extends j7{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new RK(this.times,this.values,this.getValueSize(),J)}}r6.prototype.ValueTypeName="quaternion";r6.prototype.InterpolantFactoryMethodSmooth=void 0;class t6 extends j7{constructor(J,Q,$){super(J,Q,$)}}t6.prototype.ValueTypeName="string";t6.prototype.ValueBufferType=Array;t6.prototype.DefaultInterpolation=2300;t6.prototype.InterpolantFactoryMethodLinear=void 0;t6.prototype.InterpolantFactoryMethodSmooth=void 0;class P9 extends j7{constructor(J,Q,$,W){super(J,Q,$,W)}}P9.prototype.ValueTypeName="vector";class QJ{constructor(J="",Q=-1,$=[],W=2500){if(this.name=J,this.tracks=$,this.duration=Q,this.blendMode=W,this.uuid=H6(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],$=J.tracks,W=1/(J.fps||1);for(let K=0,H=$.length;K!==H;++K)Q.push(A5($[K]).scale(W));let Z=new this(J.name,J.duration,Q,J.blendMode);return Z.uuid=J.uuid,Z.userData=JSON.parse(J.userData||"{}"),Z}static toJSON(J){let Q=[],$=J.tracks,W={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let Z=0,K=$.length;Z!==K;++Z)Q.push(j7.toJSON($[Z]));return W}static CreateFromMorphTargetSequence(J,Q,$,W){let Z=Q.length,K=[];for(let H=0;H<Z;H++){let Y=[],X=[];Y.push((H+Z-1)%Z,H,(H+1)%Z),X.push(0,1,0);let U=_5(Y);if(Y=MY(Y,1,U),X=MY(X,1,U),!W&&Y[0]===0)Y.push(Z),X.push(X[0]);K.push(new a6(".morphTargetInfluences["+Q[H].name+"]",Y,X).scale(1/$))}return new this(J,-1,K)}static findByName(J,Q){let $=J;if(!Array.isArray(J)){let W=J;$=W.geometry&&W.geometry.animations||W.animations}for(let W=0;W<$.length;W++)if($[W].name===Q)return $[W];return null}static CreateClipsFromMorphTargetSequences(J,Q,$){let W={},Z=/^([\w-]*?)([\d]+)$/;for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=X.name.match(Z);if(U&&U.length>1){let G=U[1],N=W[G];if(!N)W[G]=N=[];N.push(X)}}let K=[];for(let H in W)K.push(this.CreateFromMorphTargetSequence(H,W[H],Q,$));return K}resetDuration(){let J=this.tracks,Q=0;for(let $=0,W=J.length;$!==W;++$){let Z=this.tracks[$];Q=Math.max(Q,Z.times[Z.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let $=0;$<this.tracks.length;$++)J.push(this.tracks[$].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function I5(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return a6;case"vector":case"vector2":case"vector3":case"vector4":return P9;case"color":return g$;case"quaternion":return r6;case"bool":case"boolean":return o6;case"string":return t6}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function A5(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=I5(J.type);if(J.times===void 0){let W=[],Z=[];C5(J.keys,W,Z,"value"),J.times=W,J.values=Z}let $;if(Q.parse!==void 0)$=Q.parse(J);else $=new Q(J.name,J.times,J.values,J.interpolation);if(cJ(J.settings))$.settings={inTangents:g6(J.settings.inTangents,Float32Array),outTangents:g6(J.settings.outTangents,Float32Array)};return $}var W6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(BY(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(BY(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function BY(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class LK{constructor(J,Q,$){let W=this,Z=!1,K=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,Z===!1){if(W.onStart!==void 0)W.onStart(U,K,H)}Z=!0},this.itemEnd=function(U){if(K++,W.onProgress!==void 0)W.onProgress(U,K,H);if(K===H){if(Z=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,G){return X.push(U,G),this},this.removeHandler=function(U){let G=X.indexOf(U);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(U){for(let G=0,N=X.length;G<N;G+=2){let E=X[G],q=X[G+1];if(E.global)E.lastIndex=0;if(E.test(U))return q}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var IX=new LK;class I6{constructor(J){if(this.manager=J!==void 0?J:IX,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,Z){$.load(J,W,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}I6.DEFAULT_MATERIAL_NAME="__DEFAULT";var k6={};class AX extends Error{constructor(J,Q){super(J);this.response=Q}}class qQ extends I6{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=W6.get(`file:${J}`);if(Z!==void 0){this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0);return}if(k6[J]!==void 0){k6[J].push({onLoad:Q,onProgress:$,onError:W});return}k6[J]=[],k6[J].push({onLoad:Q,onProgress:$,onError:W});let K=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),H=this.mimeType,Y=this.responseType;fetch(K).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)A0("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||X.body===void 0||X.body.getReader===void 0)return X;let U=k6[J],G=X.body.getReader(),N=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),E=N?parseInt(N):0,q=E!==0,F=0,M=new ReadableStream({start(O){R();function R(){G.read().then(({done:V,value:C})=>{if(V)O.close();else{F+=C.byteLength;let B=new ProgressEvent("progress",{lengthComputable:q,loaded:F,total:E});for(let P=0,z=U.length;P<z;P++){let L=U[P];if(L.onProgress)L.onProgress(B)}O.enqueue(C),R()}},(V)=>{O.error(V)})}}});return new Response(M)}else throw new AX(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(Y){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((U)=>{return new DOMParser().parseFromString(U,H)});case"json":return X.json();default:if(H==="")return X.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(H),N=G&&G[1]?G[1].toLowerCase():void 0,E=new TextDecoder(N);return X.arrayBuffer().then((q)=>E.decode(q))}}}).then((X)=>{W6.add(`file:${J}`,X);let U=k6[J];delete k6[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onLoad)E.onLoad(X)}}).catch((X)=>{let U=k6[J];if(U===void 0)throw this.manager.itemError(J),X;delete k6[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onError)E.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var o9=new WeakMap;class MK extends I6{constructor(J){super(J)}load(J,Q,$,W){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=W6.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);else{let G=o9.get(K);if(G===void 0)G=[],o9.set(K,G);G.push({onLoad:Q,onError:W})}return K}let H=e9("img");function Y(){if(U(),Q)Q(this);let G=o9.get(this)||[];for(let N=0;N<G.length;N++){let E=G[N];if(E.onLoad)E.onLoad(this)}o9.delete(this),Z.manager.itemEnd(J)}function X(G){if(U(),W)W(G);W6.remove(`image:${J}`);let N=o9.get(this)||[];for(let E=0;E<N.length;E++){let q=N[E];if(q.onError)q.onError(G)}o9.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){H.removeEventListener("load",Y,!1),H.removeEventListener("error",X,!1)}if(H.addEventListener("load",Y,!1),H.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return W6.add(`image:${J}`,H),Z.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class MJ extends I6{constructor(J){super(J)}load(J,Q,$,W){let Z=new _8,K=new MK(this.manager);return K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(H){if(Z.image=H,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,W),Z}}class VJ extends R8{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new z0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class p$ extends VJ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(R8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var dW=new x0,kY=new A,_Y=new A;class FQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new x0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new R9,this._frameExtents=new L0(1,1),this._viewportCount=1,this._viewports=[new q8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;kY.setFromMatrixPosition(J.matrixWorld),Q.position.copy(kY),_Y.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(_Y),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,W){dW.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(dW,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=W?W.z/Z.x:1,H=W?W.w/Z.y:1,Y=W?W.x/Z.x:0,X=W?W.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(dW)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var H$=new A,Y$=new D8,Q6=new A;class m$ extends R8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new x0,this.projectionMatrix=new x0,this.projectionMatrixInverse=new x0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(H$,Y$,Q6),Q6.x===1&&Q6.y===1&&Q6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(H$,Y$,Q6.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(H$,Y$,Q6),Q6.x===1&&Q6.y===1&&Q6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(H$,Y$,Q6.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var x6=new A,CY=new L0,PY=new L0;class f8 extends m${constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=O9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(nJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return O9*2*Math.atan(Math.tan(nJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){x6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(x6.x,x6.y).multiplyScalar(-J/x6.z),x6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(x6.x,x6.y).multiplyScalar(-J/x6.z)}getViewSize(J,Q){return this.getViewBounds(J,CY,PY),Q.subVectors(PY,CY)}setViewOffset(J,Q,$,W,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(nJ*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,Z=-0.5*W,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=K;Z+=K.offsetX*W/Y,Q-=K.offsetY*$/X,W*=K.width/Y,$*=K.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class wX extends FQ{constructor(){super(new f8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=O9*2*J.angle*this.focus,W=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if($!==Q.fov||W!==Q.aspect||Z!==Q.far)Q.fov=$,Q.aspect=W,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class l$ extends VJ{constructor(J,Q,$=0,W=Math.PI/3,Z=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(R8.DEFAULT_UP),this.updateMatrix(),this.target=new R8,this.distance=$,this.angle=W,this.penumbra=Z,this.decay=K,this.map=null,this.shadow=new wX}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class TX extends FQ{constructor(){super(new f8(90,1,0.5,500));this.isPointLightShadow=!0}}class z9 extends VJ{constructor(J,Q,$=0,W=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=W,this.shadow=new TX}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class DJ extends m${constructor(J=-1,Q=1,$=1,W=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,Z=$-J,K=$+J,H=W+Q,Y=W-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,K=Z+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class SX extends FQ{constructor(){super(new DJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class I9 extends VJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(R8.DEFAULT_UP),this.updateMatrix(),this.target=new R8,this.shadow=new SX}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class e6{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}var uW=new WeakMap;class d$ extends I6{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")A0("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")A0("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=W6.get(`image-bitmap:${J}`);if(K!==void 0){if(Z.manager.itemStart(J),K.then){K.then((X)=>{if(uW.has(K)===!0){if(W)W(uW.get(K));Z.manager.itemError(J),Z.manager.itemEnd(J)}else{if(Q)Q(X);Z.manager.itemEnd(J)}});return}setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);return}let H={};H.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",H.headers=this.requestHeader,H.priority=this.priority,H.cache=this.cache,H.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Y=fetch(J,H).then(function(X){return X.blob()}).then(function(X){return createImageBitmap(X,Object.assign({},Z.options,{colorSpaceConversion:"none"}))}).then(function(X){if(W6.add(`image-bitmap:${J}`,X),Q)Q(X);return Z.manager.itemEnd(J),X}).catch(function(X){if(W)W(X);uW.set(Y,X),W6.remove(`image-bitmap:${J}`),Z.manager.itemError(J),Z.manager.itemEnd(J)});W6.add(`image-bitmap:${J}`,Y),Z.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var a9=-90,r9=1;class OQ extends R8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new f8(a9,r9,J,Q);W.layers=this.layers,this.add(W);let Z=new f8(a9,r9,J,Q);Z.layers=this.layers,this.add(Z);let K=new f8(a9,r9,J,Q);K.layers=this.layers,this.add(K);let H=new f8(a9,r9,J,Q);H.layers=this.layers,this.add(H);let Y=new f8(a9,r9,J,Q);Y.layers=this.layers,this.add(Y);let X=new f8(a9,r9,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,Z,K,H,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,H,Y,X,U]=this.children,G=J.getRenderTarget(),N=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),q=J.xr.enabled;J.xr.enabled=!1;let F=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=F,J.setRenderTarget($,5,W),M&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(G,N,E),J.xr.enabled=q,$.texture.needsPMREMUpdate=!0}}class VK extends f8{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}class DK{constructor(J,Q,$){this.binding=J,this.valueSize=$;let W,Z,K;switch(Q){case"quaternion":W=this._slerp,Z=this._slerpAdditive,K=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array($*6),this._workIndex=5;break;case"string":case"bool":W=this._select,Z=this._select,K=this._setAdditiveIdentityOther,this.buffer=Array($*5);break;default:W=this._lerp,Z=this._lerpAdditive,K=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array($*5)}this._mixBufferRegion=W,this._mixBufferRegionAdditive=Z,this._setIdentity=K,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(J,Q){let $=this.buffer,W=this.valueSize,Z=J*W+W,K=this.cumulativeWeight;if(K===0){for(let H=0;H!==W;++H)$[Z+H]=$[H];K=Q}else{K+=Q;let H=Q/K;this._mixBufferRegion($,Z,0,H,W)}this.cumulativeWeight=K}accumulateAdditive(J){let Q=this.buffer,$=this.valueSize,W=$*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(Q,W,0,J,$),this.cumulativeWeightAdditive+=J}apply(J){let Q=this.valueSize,$=this.buffer,W=J*Q+Q,Z=this.cumulativeWeight,K=this.cumulativeWeightAdditive,H=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,Z<1){let Y=Q*this._origIndex;this._mixBufferRegion($,W,Y,1-Z,Q)}if(K>0)this._mixBufferRegionAdditive($,W,this._addIndex*Q,1,Q);for(let Y=Q,X=Q+Q;Y!==X;++Y)if($[Y]!==$[Y+Q]){H.setValue($,W);break}}saveOriginalState(){let J=this.binding,Q=this.buffer,$=this.valueSize,W=$*this._origIndex;J.getValue(Q,W);for(let Z=$,K=W;Z!==K;++Z)Q[Z]=Q[W+Z%$];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let J=this.valueSize*3;this.binding.setValue(this.buffer,J)}_setAdditiveIdentityNumeric(){let J=this._addIndex*this.valueSize,Q=J+this.valueSize;for(let $=J;$<Q;$++)this.buffer[$]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let J=this._origIndex*this.valueSize,Q=this._addIndex*this.valueSize;for(let $=0;$<this.valueSize;$++)this.buffer[Q+$]=this.buffer[J+$]}_select(J,Q,$,W,Z){if(W>=0.5)for(let K=0;K!==Z;++K)J[Q+K]=J[$+K]}_slerp(J,Q,$,W){D8.slerpFlat(J,Q,J,Q,J,$,W)}_slerpAdditive(J,Q,$,W,Z){let K=this._workIndex*Z;D8.multiplyQuaternionsFlat(J,K,J,Q,J,$),D8.slerpFlat(J,Q,J,Q,J,K,W)}_lerp(J,Q,$,W,Z){let K=1-W;for(let H=0;H!==Z;++H){let Y=Q+H;J[Y]=J[Y]*K+J[$+H]*W}}_lerpAdditive(J,Q,$,W,Z){for(let K=0;K!==Z;++K){let H=Q+K;J[H]=J[H]+J[$+K]*W}}}var BK="\\[\\]\\.:\\/",w5=new RegExp("["+BK+"]","g"),kK="[^"+BK+"]",T5="[^"+BK.replace("\\.","")+"]",S5=/((?:WC+[\/:])*)/.source.replace("WC",kK),j5=/(WCOD+)?/.source.replace("WCOD",T5),v5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kK),y5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kK),f5=new RegExp("^"+S5+j5+v5+y5+"$"),h5=["material","materials","bones","map"];class jX{constructor(J,Q,$){let W=$||K8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,Z=$.length;W!==Z;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class K8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||K8.parseTrackName(Q),this.node=K8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new K8(J,Q,$);else return new K8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(w5,"")}static parseTrackName(J){let Q=f5.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let Z=$.nodeName.substring(W+1);if(h5.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let K=0;K<Z.length;K++){let H=Z[K];if(H.name===Q||H.uuid===Q)return H;let Y=$(H.children);if(Y)return Y}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,Z=Q.propertyIndex;if(!J)J=K8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){A0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){b0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){b0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){b0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){b0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){b0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){b0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){b0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[W];if(K===void 0){let X=Q.nodeName;b0("PropertyBinding: Trying to update property for track: "+X+"."+W+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){b0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){b0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=W;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}K8.Composite=jX;K8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};K8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};K8.prototype.GetterByBindingType=[K8.prototype._getValue_direct,K8.prototype._getValue_array,K8.prototype._getValue_arrayElement,K8.prototype._getValue_toArray];K8.prototype.SetterByBindingTypeAndVersioning=[[K8.prototype._setValue_direct,K8.prototype._setValue_direct_setNeedsUpdate,K8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[K8.prototype._setValue_array,K8.prototype._setValue_array_setNeedsUpdate,K8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[K8.prototype._setValue_arrayElement,K8.prototype._setValue_arrayElement_setNeedsUpdate,K8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[K8.prototype._setValue_fromArray,K8.prototype._setValue_fromArray_setNeedsUpdate,K8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class _K{constructor(J,Q,$=null,W=Q.blendMode){this._mixer=J,this._clip=Q,this._localRoot=$,this.blendMode=W;let Z=Q.tracks,K=Z.length,H=Array(K),Y={endingStart:2400,endingEnd:2400};for(let X=0;X!==K;++X){let U=Z[X].createInterpolant(null);H[X]=U,U.settings=Y}this._interpolantSettings=Y,this._interpolants=H,this._propertyBindings=Array(K),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(J){return this._startTime=J,this}setLoop(J,Q){return this.loop=J,this.repetitions=Q,this}setEffectiveWeight(J){return this.weight=J,this._effectiveWeight=this.enabled?J:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(J){return this._scheduleFading(J,0,1)}fadeOut(J){return this._scheduleFading(J,1,0)}crossFadeFrom(J,Q,$=!1){if(J.fadeOut(Q),this.fadeIn(Q),$===!0){let W=this._clip.duration,Z=J._clip.duration,K=Z/W,H=W/Z;J._restoreTimeScale=J.timeScale,this._restoreTimeScale=this.timeScale,J.warp(1,K,Q),this.warp(H,1,Q)}return this}crossFadeTo(J,Q,$=!1){return J.crossFadeFrom(this,Q,$)}stopFading(){let J=this._weightInterpolant;if(J!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}setEffectiveTimeScale(J){return this.timeScale=J,this._effectiveTimeScale=this.paused?0:J,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(J){return this.timeScale=this._clip.duration/J,this.stopWarping()}syncWith(J){return this.time=J.time,this.timeScale=J.timeScale,this.stopWarping()}halt(J){return this.warp(this._effectiveTimeScale,0,J)}warp(J,Q,$){let W=this._mixer,Z=W.time,K=this.timeScale,H=this._timeScaleInterpolant;if(H===null)H=W._lendControlInterpolant(),this._timeScaleInterpolant=H;let{parameterPositions:Y,sampleValues:X}=H;return Y[0]=Z,Y[1]=Z+$,X[0]=J/K,X[1]=Q/K,this}stopWarping(){let J=this._timeScaleInterpolant;if(J!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(J,Q,$,W){if(!this.enabled){this._updateWeight(J);return}let Z=this._startTime;if(Z!==null){let Y=(J-Z)*$;if(Y<0||$===0)Q=0;else this._startTime=null,Q=$*Y}Q*=this._updateTimeScale(J);let K=this._updateTime(Q),H=this._updateWeight(J);if(H>0){let Y=this._interpolants,X=this._propertyBindings;switch(this.blendMode){case 2501:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(K),X[U].accumulateAdditive(H);break;case 2500:default:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(K),X[U].accumulate(W,H)}}}_updateWeight(J){let Q=0;if(this.enabled){Q=this.weight;let $=this._weightInterpolant;if($!==null){let W=$.evaluate(J)[0];if(Q*=W,J>$.parameterPositions[1]){if(this.stopFading(),W===0)this.enabled=!1}}}return this._effectiveWeight=Q,Q}_updateTimeScale(J){let Q=0;if(!this.paused){Q=this.timeScale;let $=this._timeScaleInterpolant;if($!==null){let W=$.evaluate(J)[0];if(Q*=W,J>$.parameterPositions[1]){if(Q===0)this.paused=!0;else{if(this._restoreTimeScale!==null)Q=this._restoreTimeScale;this.timeScale=Q}this.stopWarping()}}}return this._effectiveTimeScale=Q,Q}_updateTime(J){let Q=this._clip.duration,$=this.loop,W=this.time+J,Z=this._loopCount,K=$===2202;if(J===0){if(Z===-1)return W;return K&&(Z&1)===1?Q-W:W}if($===2200){if(Z===-1)this._loopCount=0,this._setEndings(!0,!0,!1);J:{if(W>=Q)W=Q;else if(W<0)W=0;else{this.time=W;break J}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=W,this._mixer.dispatchEvent({type:"finished",action:this,direction:J<0?-1:1})}}else{if(Z===-1)if(J>=0)Z=0,this._setEndings(!0,this.repetitions===0,K);else this._setEndings(this.repetitions===0,!0,K);if(W>=Q||W<0){let H=Math.floor(W/Q);W-=Q*H,Z+=Math.abs(H);let Y=this.repetitions-Z;if(Y<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;W=J>0?Q:0,this.time=W,this._mixer.dispatchEvent({type:"finished",action:this,direction:J>0?1:-1})}else{if(Y===1){let X=J<0;this._setEndings(X,!X,K)}else this._setEndings(!1,!1,K);this._loopCount=Z,this.time=W,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:H})}}else this._loopCount=Z,this.time=W;if(K&&(Z&1)===1)return Q-W}return W}_setEndings(J,Q,$){let W=this._interpolantSettings;if($)W.endingStart=2401,W.endingEnd=2401;else{if(J)W.endingStart=this.zeroSlopeAtStart?2401:2400;else W.endingStart=2402;if(Q)W.endingEnd=this.zeroSlopeAtEnd?2401:2400;else W.endingEnd=2402}}_scheduleFading(J,Q,$){let W=this._mixer,Z=W.time,K=this._weightInterpolant;if(K===null)K=W._lendControlInterpolant(),this._weightInterpolant=K;let{parameterPositions:H,sampleValues:Y}=K;return H[0]=Z,Y[0]=Q,H[1]=Z+J,Y[1]=$,this}}var b5=new Float32Array(1);class u$ extends K6{constructor(J){super();if(this._root=J,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(J,Q){let $=J._localRoot||this._root,W=J._clip.tracks,Z=W.length,K=J._propertyBindings,H=J._interpolants,Y=$.uuid,X=this._bindingsByRootAndName,U=X[Y];if(U===void 0)U={},X[Y]=U;for(let G=0;G!==Z;++G){let N=W[G],E=N.name,q=U[E];if(q!==void 0)++q.referenceCount,K[G]=q;else{if(q=K[G],q!==void 0){if(q._cacheIndex===null)++q.referenceCount,this._addInactiveBinding(q,Y,E);continue}let F=Q&&Q._propertyBindings[G].binding.parsedPath;q=new DK(K8.create($,E,F),N.ValueTypeName,N.getValueSize()),++q.referenceCount,this._addInactiveBinding(q,Y,E),K[G]=q}H[G].resultBuffer=q.buffer}}_activateAction(J){if(!this._isActiveAction(J)){if(J._cacheIndex===null){let $=(J._localRoot||this._root).uuid,W=J._clip.uuid,Z=this._actionsByClip[W];this._bindAction(J,Z&&Z.knownActions[0]),this._addInactiveAction(J,W,$)}let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(Z.useCount++===0)this._lendBinding(Z),Z.saveOriginalState()}this._lendAction(J)}}_deactivateAction(J){if(this._isActiveAction(J)){let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(--Z.useCount===0)Z.restoreOriginalState(),this._takeBackBinding(Z)}this._takeBackAction(J)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let J=this;this.stats={actions:{get total(){return J._actions.length},get inUse(){return J._nActiveActions}},bindings:{get total(){return J._bindings.length},get inUse(){return J._nActiveBindings}},controlInterpolants:{get total(){return J._controlInterpolants.length},get inUse(){return J._nActiveControlInterpolants}}}}_isActiveAction(J){let Q=J._cacheIndex;return Q!==null&&Q<this._nActiveActions}_addInactiveAction(J,Q,$){let W=this._actions,Z=this._actionsByClip,K=Z[Q];if(K===void 0)K={knownActions:[J],actionByRoot:{}},J._byClipCacheIndex=0,Z[Q]=K;else{let H=K.knownActions;J._byClipCacheIndex=H.length,H.push(J)}J._cacheIndex=W.length,W.push(J),K.actionByRoot[$]=J}_removeInactiveAction(J){let Q=this._actions,$=Q[Q.length-1],W=J._cacheIndex;$._cacheIndex=W,Q[W]=$,Q.pop(),J._cacheIndex=null;let Z=J._clip.uuid,K=this._actionsByClip,H=K[Z],Y=H.knownActions,X=Y[Y.length-1],U=J._byClipCacheIndex;X._byClipCacheIndex=U,Y[U]=X,Y.pop(),J._byClipCacheIndex=null;let G=H.actionByRoot,N=(J._localRoot||this._root).uuid;if(delete G[N],Y.length===0)delete K[Z];this._removeInactiveBindingsForAction(J)}_removeInactiveBindingsForAction(J){let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(--Z.referenceCount===0)this._removeInactiveBinding(Z)}}_lendAction(J){let Q=this._actions,$=J._cacheIndex,W=this._nActiveActions++,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_takeBackAction(J){let Q=this._actions,$=J._cacheIndex,W=--this._nActiveActions,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_addInactiveBinding(J,Q,$){let W=this._bindingsByRootAndName,Z=this._bindings,K=W[Q];if(K===void 0)K={},W[Q]=K;K[$]=J,J._cacheIndex=Z.length,Z.push(J)}_removeInactiveBinding(J){let Q=this._bindings,$=J.binding,W=$.rootNode.uuid,Z=$.path,K=this._bindingsByRootAndName,H=K[W],Y=Q[Q.length-1],X=J._cacheIndex;if(Y._cacheIndex=X,Q[X]=Y,Q.pop(),delete H[Z],Object.keys(H).length===0)delete K[W]}_lendBinding(J){let Q=this._bindings,$=J._cacheIndex,W=this._nActiveBindings++,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_takeBackBinding(J){let Q=this._bindings,$=J._cacheIndex,W=--this._nActiveBindings,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_lendControlInterpolant(){let J=this._controlInterpolants,Q=this._nActiveControlInterpolants++,$=J[Q];if($===void 0)$=new x$(new Float32Array(2),new Float32Array(2),1,b5),$.__cacheIndex=Q,J[Q]=$;return $}_takeBackControlInterpolant(J){let Q=this._controlInterpolants,$=J.__cacheIndex,W=--this._nActiveControlInterpolants,Z=Q[W];J.__cacheIndex=W,Q[W]=J,Z.__cacheIndex=$,Q[$]=Z}clipAction(J,Q,$){let W=Q||this._root,Z=W.uuid,K=typeof J==="string"?QJ.findByName(W,J):J,H=K!==null?K.uuid:J,Y=this._actionsByClip[H],X=null;if($===void 0)if(K!==null)$=K.blendMode;else $=2500;if(Y!==void 0){let G=Y.actionByRoot[Z];if(G!==void 0&&G.blendMode===$)return G;if(X=Y.knownActions[0],K===null)K=X._clip}if(K===null)return null;let U=new _K(this,K,Q,$);return this._bindAction(U,X),this._addInactiveAction(U,H,Z),U}existingAction(J,Q){let $=Q||this._root,W=$.uuid,Z=typeof J==="string"?QJ.findByName($,J):J,K=Z?Z.uuid:J,H=this._actionsByClip[K];if(H!==void 0)return H.actionByRoot[W]||null;return null}stopAllAction(){let J=this._actions,Q=this._nActiveActions;for(let $=Q-1;$>=0;--$)J[$].stop();return this}update(J){J*=this.timeScale;let Q=this._actions,$=this._nActiveActions,W=this.time+=J,Z=Math.sign(J),K=this._accuIndex^=1;for(let X=0;X!==$;++X)Q[X]._update(W,J,Z,K);let H=this._bindings,Y=this._nActiveBindings;for(let X=0;X!==Y;++X)H[X].apply(K);return this}setTime(J){this.time=0;for(let Q=0;Q<this._actions.length;Q++)this._actions[Q].time=0;return this.update(J)}getRoot(){return this._root}uncacheClip(J){let Q=this._actions,$=J.uuid,W=this._actionsByClip,Z=W[$];if(Z!==void 0){let K=Z.knownActions;for(let H=0,Y=K.length;H!==Y;++H){let X=K[H];this._deactivateAction(X);let U=X._cacheIndex,G=Q[Q.length-1];X._cacheIndex=null,X._byClipCacheIndex=null,G._cacheIndex=U,Q[U]=G,Q.pop(),this._removeInactiveBindingsForAction(X)}delete W[$]}}uncacheRoot(J){let Q=J.uuid,$=this._actionsByClip;for(let K in $){let H=$[K].actionByRoot,Y=H[Q];if(Y!==void 0)this._deactivateAction(Y),this._removeInactiveAction(Y)}let W=this._bindingsByRootAndName,Z=W[Q];if(Z!==void 0)for(let K in Z){let H=Z[K];H.restoreOriginalState(),this._removeInactiveBinding(H)}}uncacheAction(J,Q){let $=this.existingAction(J,Q);if($!==null)this._deactivateAction($),this._removeInactiveAction($)}}class vX{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,W){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,W)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,W){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=W,this}}function CK(J,Q,$,W){let Z=x5(W);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function x5(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)A0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function Q1(){let J=null,Q=!1,$=null,W=null;function Z(K,H){W=J.requestAnimationFrame(Z),$(K,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;W=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(W);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function g5(J){let Q=new WeakMap;function $(Y,X){let{array:U,usage:G}=Y,N=U.byteLength,E=J.createBuffer();J.bindBuffer(X,E),J.bufferData(X,U,G),Y.onUploadCallback();let q;if(U instanceof Float32Array)q=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)q=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(Y.isFloat16BufferAttribute)q=J.HALF_FLOAT;else q=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)q=J.SHORT;else if(U instanceof Uint32Array)q=J.UNSIGNED_INT;else if(U instanceof Int32Array)q=J.INT;else if(U instanceof Int8Array)q=J.BYTE;else if(U instanceof Uint8Array)q=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)q=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:E,type:q,bytesPerElement:U.BYTES_PER_ELEMENT,version:Y.version,size:N}}function W(Y,X,U){let{array:G,updateRanges:N}=X;if(J.bindBuffer(U,Y),N.length===0)J.bufferSubData(U,0,G);else{N.sort((q,F)=>q.start-F.start);let E=0;for(let q=1;q<N.length;q++){let F=N[E],M=N[q];if(M.start<=F.start+F.count+1)F.count=Math.max(F.count,M.start+M.count-F.start);else++E,N[E]=M}N.length=E+1;for(let q=0,F=N.length;q<F;q++){let M=N[q];J.bufferSubData(U,M.start*G.BYTES_PER_ELEMENT,G,M.start,M.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function H(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let G=Q.get(Y);if(!G||G.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let U=Q.get(Y);if(U===void 0)Q.set(Y,$(Y,X));else if(U.version<Y.version){if(U.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(U.buffer,Y,X),U.version=Y.version}}return{get:Z,remove:K,update:H}}var p5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m5=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,l5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n5=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,s5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i5=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,o5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t5=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,e5=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,JG=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,QG=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$G=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,WG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ZG=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,HG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,YG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,XG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,UG=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,GG=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,EG=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,NG=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qG=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FG=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OG="gl_FragColor = linearToOutputTexel( gl_FragColor );",RG=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,LG=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,MG=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,VG=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,DG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,BG=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kG=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_G=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,PG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zG=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,IG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wG=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,TG=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,SG=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jG=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vG=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fG=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hG=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,bG=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xG=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gG=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pG=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mG=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,lG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nG=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sG=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iG=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,oG=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aG=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rG=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tG=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eG=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,JE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$E=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ZE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,KE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,XE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,UE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,GE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,EE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,OE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ME=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,BE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,kE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_E=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,CE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,PE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,IE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,wE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,nE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,iE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,oE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,JN=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QN=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$N=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WN=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ZN=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KN=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,HN=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,YN=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XN=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UN=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,GN=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EN=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,NN=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qN=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,FN=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ON=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RN=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,LN=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,MN=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,s0={alphahash_fragment:p5,alphahash_pars_fragment:m5,alphamap_fragment:l5,alphamap_pars_fragment:d5,alphatest_fragment:u5,alphatest_pars_fragment:c5,aomap_fragment:n5,aomap_pars_fragment:s5,batching_pars_vertex:i5,batching_vertex:o5,begin_vertex:a5,beginnormal_vertex:r5,bsdfs:t5,iridescence_fragment:e5,bumpmap_pars_fragment:JG,clipping_planes_fragment:QG,clipping_planes_pars_fragment:$G,clipping_planes_pars_vertex:WG,clipping_planes_vertex:ZG,color_fragment:KG,color_pars_fragment:HG,color_pars_vertex:YG,color_vertex:XG,common:UG,defaultnormal_vertex:GG,displacementmap_pars_vertex:EG,displacementmap_vertex:NG,emissivemap_fragment:qG,emissivemap_pars_fragment:FG,colorspace_fragment:OG,colorspace_pars_fragment:RG,envmap_fragment:LG,envmap_common_pars_fragment:MG,envmap_pars_fragment:VG,envmap_pars_vertex:DG,envmap_physical_pars_fragment:SG,envmap_vertex:BG,fog_vertex:kG,fog_pars_vertex:_G,fog_fragment:CG,fog_pars_fragment:PG,gradientmap_pars_fragment:zG,lightmap_pars_fragment:IG,lights_lambert_fragment:AG,lights_lambert_pars_fragment:wG,lights_pars_begin:TG,lights_toon_fragment:jG,lights_toon_pars_fragment:vG,lights_phong_fragment:yG,lights_phong_pars_fragment:fG,lights_physical_fragment:hG,lights_physical_pars_fragment:bG,lights_fragment_begin:xG,lights_fragment_maps:gG,lights_fragment_end:pG,lightprobes_pars_fragment:mG,logdepthbuf_fragment:lG,logdepthbuf_pars_fragment:dG,logdepthbuf_pars_vertex:uG,logdepthbuf_vertex:cG,map_fragment:nG,map_pars_fragment:sG,map_particle_fragment:iG,map_particle_pars_fragment:oG,metalnessmap_fragment:aG,metalnessmap_pars_fragment:rG,morphinstance_vertex:tG,morphcolor_vertex:eG,morphnormal_vertex:JE,morphtarget_pars_vertex:QE,morphtarget_vertex:$E,normal_fragment_begin:WE,normal_fragment_maps:ZE,normal_pars_fragment:KE,normal_pars_vertex:HE,normal_vertex:YE,normalmap_pars_fragment:XE,clearcoat_normal_fragment_begin:UE,clearcoat_normal_fragment_maps:GE,clearcoat_pars_fragment:EE,iridescence_pars_fragment:NE,opaque_fragment:qE,packing:FE,premultiplied_alpha_fragment:OE,project_vertex:RE,dithering_fragment:LE,dithering_pars_fragment:ME,roughnessmap_fragment:VE,roughnessmap_pars_fragment:DE,shadowmap_pars_fragment:BE,shadowmap_pars_vertex:kE,shadowmap_vertex:_E,shadowmask_pars_fragment:CE,skinbase_vertex:PE,skinning_pars_vertex:zE,skinning_vertex:IE,skinnormal_vertex:AE,specularmap_fragment:wE,specularmap_pars_fragment:TE,tonemapping_fragment:SE,tonemapping_pars_fragment:jE,transmission_fragment:vE,transmission_pars_fragment:yE,uv_pars_fragment:fE,uv_pars_vertex:hE,uv_vertex:bE,worldpos_vertex:xE,background_vert:gE,background_frag:pE,backgroundCube_vert:mE,backgroundCube_frag:lE,cube_vert:dE,cube_frag:uE,depth_vert:cE,depth_frag:nE,distance_vert:sE,distance_frag:iE,equirect_vert:oE,equirect_frag:aE,linedashed_vert:rE,linedashed_frag:tE,meshbasic_vert:eE,meshbasic_frag:JN,meshlambert_vert:QN,meshlambert_frag:$N,meshmatcap_vert:WN,meshmatcap_frag:ZN,meshnormal_vert:KN,meshnormal_frag:HN,meshphong_vert:YN,meshphong_frag:XN,meshphysical_vert:UN,meshphysical_frag:GN,meshtoon_vert:EN,meshtoon_frag:NN,points_vert:qN,points_frag:FN,shadow_vert:ON,shadow_frag:RN,sprite_vert:LN,sprite_frag:MN},q0={common:{diffuse:{value:new z0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new g0},alphaMap:{value:null},alphaMapTransform:{value:new g0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new g0}},envmap:{envMap:{value:null},envMapRotation:{value:new g0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new g0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new g0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new g0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new g0},normalScale:{value:new L0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new g0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new g0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new g0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new g0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new z0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new z0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new g0},alphaTest:{value:0},uvTransform:{value:new g0}},sprite:{diffuse:{value:new z0(16777215)},opacity:{value:1},center:{value:new L0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new g0},alphaMap:{value:null},alphaMapTransform:{value:new g0},alphaTest:{value:0}}},U6={basic:{uniforms:K7([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.fog]),vertexShader:s0.meshbasic_vert,fragmentShader:s0.meshbasic_frag},lambert:{uniforms:K7([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,q0.lights,{emissive:{value:new z0(0)},envMapIntensity:{value:1}}]),vertexShader:s0.meshlambert_vert,fragmentShader:s0.meshlambert_frag},phong:{uniforms:K7([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,q0.lights,{emissive:{value:new z0(0)},specular:{value:new z0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:s0.meshphong_vert,fragmentShader:s0.meshphong_frag},standard:{uniforms:K7([q0.common,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.roughnessmap,q0.metalnessmap,q0.fog,q0.lights,{emissive:{value:new z0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:s0.meshphysical_vert,fragmentShader:s0.meshphysical_frag},toon:{uniforms:K7([q0.common,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.gradientmap,q0.fog,q0.lights,{emissive:{value:new z0(0)}}]),vertexShader:s0.meshtoon_vert,fragmentShader:s0.meshtoon_frag},matcap:{uniforms:K7([q0.common,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,{matcap:{value:null}}]),vertexShader:s0.meshmatcap_vert,fragmentShader:s0.meshmatcap_frag},points:{uniforms:K7([q0.points,q0.fog]),vertexShader:s0.points_vert,fragmentShader:s0.points_frag},dashed:{uniforms:K7([q0.common,q0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:s0.linedashed_vert,fragmentShader:s0.linedashed_frag},depth:{uniforms:K7([q0.common,q0.displacementmap]),vertexShader:s0.depth_vert,fragmentShader:s0.depth_frag},normal:{uniforms:K7([q0.common,q0.bumpmap,q0.normalmap,q0.displacementmap,{opacity:{value:1}}]),vertexShader:s0.meshnormal_vert,fragmentShader:s0.meshnormal_frag},sprite:{uniforms:K7([q0.sprite,q0.fog]),vertexShader:s0.sprite_vert,fragmentShader:s0.sprite_frag},background:{uniforms:{uvTransform:{value:new g0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:s0.background_vert,fragmentShader:s0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new g0}},vertexShader:s0.backgroundCube_vert,fragmentShader:s0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:s0.cube_vert,fragmentShader:s0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:s0.equirect_vert,fragmentShader:s0.equirect_frag},distance:{uniforms:K7([q0.common,q0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:s0.distance_vert,fragmentShader:s0.distance_frag},shadow:{uniforms:K7([q0.lights,q0.fog,{color:{value:new z0(0)},opacity:{value:1}}]),vertexShader:s0.shadow_vert,fragmentShader:s0.shadow_frag}};U6.physical={uniforms:K7([U6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new g0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new g0},clearcoatNormalScale:{value:new L0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new g0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new g0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new g0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new g0},sheen:{value:0},sheenColor:{value:new z0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new g0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new g0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new g0},transmissionSamplerSize:{value:new L0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new g0},attenuationDistance:{value:0},attenuationColor:{value:new z0(0)},specularColor:{value:new z0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new g0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new g0},anisotropyVector:{value:new L0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new g0}}]),vertexShader:s0.meshphysical_vert,fragmentShader:s0.meshphysical_frag};var c$={r:0,b:0,g:0},VN=new x0,$1=new g0;$1.set(-1,0,0,0,1,0,0,0,1);function DN(J,Q,$,W,Z,K){let H=new z0(0),Y=Z===!0?0:1,X,U,G=null,N=0,E=null;function q(V){let C=V.isScene===!0?V.background:null;if(C&&C.isTexture){let B=V.backgroundBlurriness>0;C=Q.get(C,B)}return C}function F(V){let C=!1,B=q(V);if(B===null)O(H,Y);else if(B&&B.isColor)O(B,1),C=!0;let P=J.xr.getEnvironmentBlendMode();if(P==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(P==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||C)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(V,C){let B=q(C);if(B&&B.isCubeTexture){if(U===void 0)U=new x8(new i6(1,1,1),new S7({name:"BackgroundCubeMaterial",uniforms:C9(U6.backgroundCube.uniforms),vertexShader:U6.backgroundCube.vertexShader,fragmentShader:U6.backgroundCube.fragmentShader,side:W7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(P,z,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(U);if(U.material.uniforms.envMap.value=B,U.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(VN.makeRotationFromEuler(C.backgroundRotation)).transpose(),B.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply($1);if(U.material.toneMapped=i0.getTransfer(B.colorSpace)!==L8,G!==B||N!==B.version||E!==J.toneMapping)U.material.needsUpdate=!0,G=B,N=B.version,E=J.toneMapping;U.layers.enableAll(),V.unshift(U,U.geometry,U.material,0,0,null)}else if(B&&B.isTexture){if(X===void 0)X=new x8(new T7(2,2),new S7({name:"BackgroundMaterial",uniforms:C9(U6.background.uniforms),vertexShader:U6.background.vertexShader,fragmentShader:U6.background.fragmentShader,side:l6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(X);if(X.material.uniforms.t2D.value=B,X.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,X.material.toneMapped=i0.getTransfer(B.colorSpace)!==L8,B.matrixAutoUpdate===!0)B.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(B.matrix),G!==B||N!==B.version||E!==J.toneMapping)X.material.needsUpdate=!0,G=B,N=B.version,E=J.toneMapping;X.layers.enableAll(),V.unshift(X,X.geometry,X.material,0,0,null)}}function O(V,C){V.getRGB(c$,UK(J)),$.buffers.color.setClear(c$.r,c$.g,c$.b,C,K)}function R(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(V,C=1){H.set(V),Y=C,O(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(V){Y=V,O(H,Y)},render:F,addToRenderList:M,dispose:R}}function BN(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},Z=E(null),K=Z,H=!1;function Y(j,p,o,T,l){let a=!1,x=N(j,T,o,p);if(K!==x)K=x,U(K.object);if(a=q(j,T,o,l),a)F(j,T,o,l);if(l!==null)Q.update(l,J.ELEMENT_ARRAY_BUFFER);if(a||H){if(H=!1,B(j,p,o,T),l!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(l).buffer)}}function X(){return J.createVertexArray()}function U(j){return J.bindVertexArray(j)}function G(j){return J.deleteVertexArray(j)}function N(j,p,o,T){let l=T.wireframe===!0,a=W[p.id];if(a===void 0)a={},W[p.id]=a;let x=j.isInstancedMesh===!0?j.id:0,K0=a[x];if(K0===void 0)K0={},a[x]=K0;let u=K0[o.id];if(u===void 0)u={},K0[o.id]=u;let r=u[l];if(r===void 0)r=E(X()),u[l]=r;return r}function E(j){let p=[],o=[],T=[];for(let l=0;l<$;l++)p[l]=0,o[l]=0,T[l]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:p,enabledAttributes:o,attributeDivisors:T,object:j,attributes:{},index:null}}function q(j,p,o,T){let l=K.attributes,a=p.attributes,x=0,K0=o.getAttributes();for(let u in K0)if(K0[u].location>=0){let Q0=l[u],D0=a[u];if(D0===void 0){if(u==="instanceMatrix"&&j.instanceMatrix)D0=j.instanceMatrix;if(u==="instanceColor"&&j.instanceColor)D0=j.instanceColor}if(Q0===void 0)return!0;if(Q0.attribute!==D0)return!0;if(D0&&Q0.data!==D0.data)return!0;x++}if(K.attributesNum!==x)return!0;if(K.index!==T)return!0;return!1}function F(j,p,o,T){let l={},a=p.attributes,x=0,K0=o.getAttributes();for(let u in K0)if(K0[u].location>=0){let Q0=a[u];if(Q0===void 0){if(u==="instanceMatrix"&&j.instanceMatrix)Q0=j.instanceMatrix;if(u==="instanceColor"&&j.instanceColor)Q0=j.instanceColor}let D0={};if(D0.attribute=Q0,Q0&&Q0.data)D0.data=Q0.data;l[u]=D0,x++}K.attributes=l,K.attributesNum=x,K.index=T}function M(){let j=K.newAttributes;for(let p=0,o=j.length;p<o;p++)j[p]=0}function O(j){R(j,0)}function R(j,p){let{newAttributes:o,enabledAttributes:T,attributeDivisors:l}=K;if(o[j]=1,T[j]===0)J.enableVertexAttribArray(j),T[j]=1;if(l[j]!==p)J.vertexAttribDivisor(j,p),l[j]=p}function V(){let{newAttributes:j,enabledAttributes:p}=K;for(let o=0,T=p.length;o<T;o++)if(p[o]!==j[o])J.disableVertexAttribArray(o),p[o]=0}function C(j,p,o,T,l,a,x){if(x===!0)J.vertexAttribIPointer(j,p,o,l,a);else J.vertexAttribPointer(j,p,o,T,l,a)}function B(j,p,o,T){M();let l=T.attributes,a=o.getAttributes(),x=p.defaultAttributeValues;for(let K0 in a){let u=a[K0];if(u.location>=0){let r=l[K0];if(r===void 0){if(K0==="instanceMatrix"&&j.instanceMatrix)r=j.instanceMatrix;if(K0==="instanceColor"&&j.instanceColor)r=j.instanceColor}if(r!==void 0){let{normalized:Q0,itemSize:D0}=r,n=Q.get(r);if(n===void 0)continue;let{buffer:$0,type:C0,bytesPerElement:v0}=n,y0=C0===J.INT||C0===J.UNSIGNED_INT||r.gpuType===WZ;if(r.isInterleavedBufferAttribute){let P0=r.data,U8=P0.isInterleavedBuffer===!0?P0.stride:P0.itemSize,t0=r.offset;if(P0.isInstancedInterleavedBuffer||P0.isInstancedBufferAttribute){for(let d0=0;d0<u.locationSize;d0++)R(u.location+d0,P0.meshPerAttribute);if(j.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=P0.meshPerAttribute*P0.count}else for(let d0=0;d0<u.locationSize;d0++)O(u.location+d0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let d0=0;d0<u.locationSize;d0++)C(u.location+d0,D0/u.locationSize,C0,Q0,U8*v0,(t0+D0/u.locationSize*d0)*v0,y0)}else{if(r.isInstancedBufferAttribute){for(let P0=0;P0<u.locationSize;P0++)R(u.location+P0,r.meshPerAttribute);if(j.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=r.meshPerAttribute*r.count}else for(let P0=0;P0<u.locationSize;P0++)O(u.location+P0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let P0=0;P0<u.locationSize;P0++)C(u.location+P0,D0/u.locationSize,C0,Q0,D0*v0,D0/u.locationSize*P0*v0,y0)}}else if(x!==void 0){let Q0=x[K0];if(Q0!==void 0)switch(Q0.length){case 2:J.vertexAttrib2fv(u.location,Q0);break;case 3:J.vertexAttrib3fv(u.location,Q0);break;case 4:J.vertexAttrib4fv(u.location,Q0);break;default:J.vertexAttrib1fv(u.location,Q0)}}}}V()}function P(){w();for(let j in W){let p=W[j];for(let o in p){let T=p[o];for(let l in T){let a=T[l];for(let x in a)G(a[x].object),delete a[x];delete T[l]}}delete W[j]}}function z(j){if(W[j.id]===void 0)return;let p=W[j.id];for(let o in p){let T=p[o];for(let l in T){let a=T[l];for(let x in a)G(a[x].object),delete a[x];delete T[l]}}delete W[j.id]}function L(j){for(let p in W){let o=W[p];for(let T in o){let l=o[T];if(l[j.id]===void 0)continue;let a=l[j.id];for(let x in a)G(a[x].object),delete a[x];delete l[j.id]}}}function _(j){for(let p in W){let o=W[p],T=j.isInstancedMesh===!0?j.id:0,l=o[T];if(l===void 0)continue;for(let a in l){let x=l[a];for(let K0 in x)G(x[K0].object),delete x[K0];delete l[a]}if(delete o[T],Object.keys(o).length===0)delete W[p]}}function w(){if(b(),H=!0,K===Z)return;K=Z,U(K.object)}function b(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:w,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:z,releaseStatesOfObject:_,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:O,disableUnusedAttributes:V}}function kN(J,Q,$){let W;function Z(X){W=X}function K(X,U){J.drawArrays(W,X,U),$.update(U,W,1)}function H(X,U,G){if(G===0)return;J.drawArraysInstanced(W,X,U,G),$.update(U,W,G)}function Y(X,U,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,X,0,U,0,G);let E=0;for(let q=0;q<G;q++)E+=U[q];$.update(E,W,1)}this.setMode=Z,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y}function _N(J,Q,$,W){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let L=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(L){if(L!==P6&&W.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(L){let _=L===b7&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(L!==o7&&L!==C6&&!_&&W.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(L){if(L==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",G=X(U);if(G!==U)A0("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),E=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)A0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)A0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let q=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),R=J.getParameter(J.MAX_VERTEX_ATTRIBS),V=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),C=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),z=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:E,reversedDepthBuffer:N,maxTextures:q,maxVertexTextures:F,maxTextureSize:M,maxCubemapSize:O,maxAttributes:R,maxVertexUniforms:V,maxVaryings:C,maxFragmentUniforms:B,maxSamples:P,samples:z}}function CN(J){let Q=this,$=null,W=0,Z=!1,K=!1,H=new $6,Y=new g0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(N,E){let q=N.length!==0||E||W!==0||Z;return Z=E,W=N.length,q},this.beginShadows=function(){K=!0,G(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(N,E){$=G(N,E,0)},this.setState=function(N,E,q){let{clippingPlanes:F,clipIntersection:M,clipShadows:O}=N,R=J.get(N);if(!Z||F===null||F.length===0||K&&!O)if(K)G(null);else U();else{let V=K?0:W,C=V*4,B=R.clippingState||null;X.value=B,B=G(F,E,C,q);for(let P=0;P!==C;++P)B[P]=$[P];R.clippingState=B,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=V}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function G(N,E,q,F){let M=N!==null?N.length:0,O=null;if(M!==0){if(O=X.value,F!==!0||O===null){let R=q+M*4,V=E.matrixWorldInverse;if(Y.getNormalMatrix(V),O===null||O.length<R)O=new Float32Array(R);for(let C=0,B=q;C!==M;++C,B+=4)H.copy(N[C]).applyMatrix4(V,Y),H.normal.toArray(O,B),O[B+3]=H.constant}X.value=O,X.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,O}}class i$ extends V7{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new j$(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},W=new i6(5,5,5),Z=new S7({name:"CubemapFromEquirect",uniforms:C9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:W7,blending:M9});Z.uniforms.tEquirect.value=Q;let K=new x8(W,Z),H=Q.minFilter;if(Q.minFilter===i7)Q.minFilter=Z7;return new OQ(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,W);J.setRenderTarget(Z)}}var yX=256,PN=3,zN=20,W1=256,Z1=16,IN=3,AN=new A,wN=new z0;class s${constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new OQ(1,10,null),this._boxMesh=new x8(new i6(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,W=100,Z={}){let{size:K=256,position:H=AN}=Z,Y=this._renderer;this._setSize(K);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:N,autoClearDepth:E,autoClearStencil:q}=Y,F=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,F===null)J.background=Y.getClearColor(wN);let M=new OQ($,W,U);if(M.position.copy(H),M.update(Y,J),Y.autoClear=G,Y.autoClearColor=N,Y.autoClearDepth=E,Y.autoClearStencil=q,J.background=F,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=bX(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=hX(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(yX,oZ(J))}_fromTexture(J,Q){if(J.mapping===tJ||J.mapping===ZJ)this._setSize(J.image.length===0?yX:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=fX(J,!1,!1),$=Math.log2(J)-PN;for(let W=0;W<=$;W++)Q.texture.mipmaps.push({width:J>>W,height:J>>W});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=fX(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let W=this._boxMesh,Z=this._cubeCamera;W.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),Z.update(this._renderer,W),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===tJ||J.mapping===ZJ){if(this._cubemapMaterial===null)this._cubemapMaterial=bX();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=hX();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=TN(),this._integrationMaterial=SN();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,W=this._ggxMaterial.uniforms;W.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/Z1);for(let K=0;K<=$;K++){let H=s$.lodToRoughness(K,$);if(K>$-IN)Z.roughness.value=H,this._renderCube(J,K,this._integrationMaterial);else{let Y=H>0?Math.log2(Q)+0.5*Math.log2(6/(W1*Math.pow(H,4)))+0.5:0;W.roughness.value=H,W.lodBias.value=Y,this._renderCube(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=jN();let $=this._blurMaterial,W=$.uniforms,Z=this._sourceTarget;W.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,W.envMap.value=Z.texture,this._renderCube(J,0,$),W.envMap.value=J.texture,this._renderCube(Z,0,$)}}function fX(J,Q,$){return new i$(J,{minFilter:i7,generateMipmaps:Q,type:b7,colorSpace:A7,depthBuffer:$})}function VQ(J,Q,$){return new S7({name:J,uniforms:Q,vertexShader:s0.cube_vert,fragmentShader:$,side:W7,blending:M9,depthTest:!1,depthWrite:!1})}function TN(){return VQ("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${W1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function SN(){return VQ("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Z1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jN(){return VQ("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zN}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hX(){return VQ("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bX(){return VQ("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vN(J){let Q=new WeakMap,$=new WeakMap,W=null;function Z(E,q=!1){if(E===null||E===void 0)return null;if(q)return H(E);return K(E)}function K(E){if(E&&E.isTexture){let q=E.mapping;if(q===KJ||q===G$)if(Q.has(E)){let F=Q.get(E).texture;return Y(F,E.mapping)}else{let F=E.image;if(F&&F.height>0){let M=new i$(F.height);return M.fromEquirectangularTexture(J,E),Q.set(E,M),E.addEventListener("dispose",U),Y(M.texture,E.mapping)}else return null}}return E}function H(E){if(E&&E.isTexture&&E.isPMREMTexture!==!0){let q=E.mapping,F=q===KJ||q===G$,M=q===tJ||q===ZJ;if(F||M){let O=$.get(E),R=O!==void 0?O.texture.pmremVersion:0;if(E.isRenderTargetTexture&&E.pmremVersion!==R){if(W===null)W=new s$(J);return O=F?W.fromEquirectangular(E,O):W.fromCubemap(E,O),O.texture.pmremVersion=E.pmremVersion,$.set(E,O),O.texture}else if(O!==void 0)return O.texture;else{let V=E.image;if(F&&V&&V.height>0||M&&V&&X(V)){if(W===null)W=new s$(J);return O=F?W.fromEquirectangular(E):W.fromCubemap(E),O.texture.pmremVersion=E.pmremVersion,$.set(E,O),E.addEventListener("dispose",G),O.texture}else return null}}}return E}function Y(E,q){if(q===KJ)E.mapping=tJ;else if(q===G$)E.mapping=ZJ;return E}function X(E){let q=0,F=6;for(let M=0;M<F;M++)if(E[M]!==void 0)q++;return q===F}function U(E){let q=E.target;q.removeEventListener("dispose",U);let F=Q.get(q);if(F!==void 0)Q.delete(q),F.dispose()}function G(E){let q=E.target;q.removeEventListener("dispose",G);let F=$.get(q);if(F!==void 0)$.delete(q),F.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,W!==null)W.dispose(),W=null}return{get:Z,dispose:N}}function yN(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let Z=J.getExtension(W);return Q[W]=Z,Z}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let Z=$(W);if(Z===null)F9("WebGLRenderer: "+W+" extension not supported.");return Z}}}function fN(J,Q,$,W){let Z={},K=new WeakMap,H=new FinalizationRegistry((F)=>delete Z[F]);function Y(F){X(F.target)}function X(F){if(F.index!==null)Q.remove(F.index);for(let O in F.attributes)Q.remove(F.attributes[O]);F.removeEventListener("dispose",Y),delete Z[F.id],H.unregister(F);let M=K.get(F);if(M)Q.remove(M),K.delete(F);if(W.releaseStatesOfGeometry(F),F.isInstancedBufferGeometry===!0)delete F._maxInstanceCount;$.memory.geometries--}function U(F,M){if(Z[M.id]!==void 0)return M;return M.addEventListener("dispose",Y),Z[M.id]=new WeakRef(M),H.register(M,M.id,M),$.memory.geometries++,M}function G(F){let M=F.attributes;for(let O in M)Q.update(M[O],J.ARRAY_BUFFER)}function N(F){let M=F.index,O=F.attributes.position,R=0;if(O===void 0)return;let V=M!==null?M.array.length:O.array.length/3-1,B=new(O.count>=65535?P$:C$)(Math.ceil(V/3)*6,1),P=B.array;if(M!==null){let L=M.array;R=M.version;for(let _=0,w=0;_<V;_+=3){let b=L[_+0],j=L[_+1],p=L[_+2];P[w++]=b,P[w++]=j,P[w++]=j,P[w++]=p,P[w++]=p,P[w++]=b}}else{R=O.version;for(let L=0,_=0;L<V;L+=3){let w=L+0,b=L+1,j=L+2;P[_++]=w,P[_++]=b,P[_++]=b,P[_++]=j,P[_++]=j,P[_++]=w}}B.version=R;let z=K.get(F);if(z)Q.remove(z);K.set(F,B)}function E(F){let M=K.get(F);if(M){let O=F.index;if(O!==null){if(M.version<O.version)N(F)}}else N(F);return K.get(F)}function q(){for(let F in Z){let M=Z[F].deref();if(M!==void 0)X(M)}}return{get:U,update:G,getWireframeAttribute:E,dispose:q}}function hN(J,Q,$){let W;function Z(N){W=N}let K,H;function Y(N){K=N.type,H=N.bytesPerElement}function X(N,E){J.drawElements(W,E,K,N*H),$.update(E,W,1)}function U(N,E,q){if(q===0)return;J.drawElementsInstanced(W,E,K,N*H,q),$.update(E,W,q)}function G(N,E,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,E,0,K,N,0,q);let M=0;for(let O=0;O<q;O++)M+=E[O];$.update(M,W,1)}this.setMode=Z,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=G}function bN(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(K,H,Y){switch($.calls++,H){case J.TRIANGLES:$.triangles+=Y*(K/3);break;case J.LINES:$.lines+=Y*(K/2);break;case J.LINE_STRIP:$.lines+=Y*(K-1);break;case J.LINE_LOOP:$.lines+=Y*K;break;case J.POINTS:$.points+=Y*K;break;default:b0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:W}}function xN(J,Q,$){let W=new WeakMap,Z=new q8;function K(H,Y,X){let U=H.morphTargetInfluences,G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,N=G!==void 0?G.length:0,E=W.get(Y);if(E===void 0||E.count!==N){let w=function(){L.dispose(),W.delete(Y),Y.removeEventListener("dispose",w)};if(E!==void 0)E.texture.dispose();let q=Y.morphAttributes.position!==void 0,F=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,O=Y.morphAttributes.position||[],R=Y.morphAttributes.normal||[],V=Y.morphAttributes.color||[],C=0;if(q===!0)C=1;if(F===!0)C=2;if(M===!0)C=3;let B=Y.attributes.position.count*C,P=1;if(B>Q.maxTextureSize)P=Math.ceil(B/Q.maxTextureSize),B=Q.maxTextureSize;let z=new Float32Array(B*P*4*N),L=new B$(z,B,P,N);L.type=C6,L.needsUpdate=!0;let _=C*4;for(let b=0;b<N;b++){let j=O[b],p=R[b],o=V[b],T=B*P*4*b;for(let l=0;l<j.count;l++){let a=l*_;if(q===!0)Z.fromBufferAttribute(j,l),z[T+a+0]=Z.x,z[T+a+1]=Z.y,z[T+a+2]=Z.z,z[T+a+3]=0;if(F===!0)Z.fromBufferAttribute(p,l),z[T+a+4]=Z.x,z[T+a+5]=Z.y,z[T+a+6]=Z.z,z[T+a+7]=0;if(M===!0)Z.fromBufferAttribute(o,l),z[T+a+8]=Z.x,z[T+a+9]=Z.y,z[T+a+10]=Z.z,z[T+a+11]=o.itemSize===4?Z.w:1}}E={count:N,texture:L,size:new L0(B,P)},W.set(Y,E),Y.addEventListener("dispose",w)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let q=0;for(let M=0;M<U.length;M++)q+=U[M];let F=Y.morphTargetsRelative?1:1-q;X.getUniforms().setValue(J,"morphTargetBaseInfluence",F),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",E.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:K}}function gN(J,Q,$,W,Z){let K=new WeakMap;function H(U){let G=Z.render.frame,N=U.geometry,E=Q.get(U,N);if(K.get(E)!==G)Q.update(E),K.set(E,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(K.get(U)!==G){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,G)}}if(U.isSkinnedMesh){let q=U.skeleton;if(K.get(q)!==G)q.update(),K.set(q,G)}return E}function Y(){K=new WeakMap}function X(U){let G=U.target;if(G.removeEventListener("dispose",X),W.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:H,dispose:Y}}var pN={[aW]:"LINEAR_TONE_MAPPING",[rW]:"REINHARD_TONE_MAPPING",[tW]:"CINEON_TONE_MAPPING",[eW]:"ACES_FILMIC_TONE_MAPPING",[QZ]:"AGX_TONE_MAPPING",[$Z]:"NEUTRAL_TONE_MAPPING",[JZ]:"CUSTOM_TONE_MAPPING"};function mN(J,Q,$,W,Z,K){let H=new V7(Q,$,{type:J,depthBuffer:Z,stencilBuffer:K,samples:W?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,G=new Y8;G.setAttribute("position",new n0([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new n0([0,2,0,0,2,0],2));let N=new GK({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),E=new x8(G,N),q=new DJ(-1,1,1,-1,0,1),F=null,M=null,O=!1,R,V=null,C=[],B=!1;this.setSize=function(P,z){if(H.setSize(P,z),Y!==null)Y.setSize(P,z);if(X!==null)X.setSize(P,z);for(let L=0;L<C.length;L++){let _=C[L];if(_.setSize)_.setSize(P,z)}},this.setEffects=function(P){C=P,B=C.length>0&&C[0].isRenderPass===!0;let{width:z,height:L}=H;if(C.length>0&&Y===null)Y=new V7(z,L,{type:b7,depthBuffer:!1,stencilBuffer:!1}),X=new V7(z,L,{type:b7,depthBuffer:!1,stencilBuffer:!1});let _=Z===!0&&C.some((w)=>w.needsDepthTexture===!0);if(_!==(H.depthTexture!==null)){if(_===!0&&U===null){if(U=new s6(z,L),K===!0)U.format=c6,U.type=B9}H.dispose(),H.depthTexture=_?U:null,H.resolveDepthBuffer=_,H.storeMultisampledDepthBuffer=_}for(let w=0;w<C.length;w++){let b=C[w];if(b.setSize)b.setSize(z,L);if(_&&b.needsDepthTexture===!0&&b.setDepthTexture)b.setDepthTexture(U)}},this.begin=function(P,z){if(O)return!1;if(P.toneMapping===Z6&&C.length===0)return!1;if(V=z,z!==null){let{width:L,height:_}=z;if(H.width!==L||H.height!==_)this.setSize(L,_)}if(B===!1)P.setRenderTarget(H);return R=P.toneMapping,P.toneMapping=Z6,!0},this.hasRenderPass=function(){return B},this.end=function(P,z){P.toneMapping=R,O=!0;let L=H,_=Y;for(let w=0;w<C.length;w++){let b=C[w];if(b.enabled===!1)continue;if(b.render(P,_,L,z),b.needsSwap!==!1)L=_,_=_===Y?X:Y}if(F!==P.outputColorSpace||M!==P.toneMapping){if(F=P.outputColorSpace,M=P.toneMapping,N.defines={},i0.getTransfer(F)===L8)N.defines.SRGB_TRANSFER="";let w=pN[M];if(w)N.defines[w]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=L.texture,P.setRenderTarget(V),P.render(E,q),V=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();G.dispose(),N.dispose()}}var K1=new _8,H1=new s6(1,1),Y1=new v$(1),X1=new B$,U1=new JK,G1=new j$,xX=[],gX=[],pX=new Float32Array(16),mX=new Float32Array(9),lX=new Float32Array(4);function BJ(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let Z=Q*$,K=xX[Z];if(K===void 0)K=new Float32Array(Z),xX[Z]=K;if(Q!==0){W.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=$,J[H].toArray(K,Y)}return K}function g8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function p8(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function o$(J,Q){let $=gX[Q];if($===void 0)$=new Int32Array(Q),gX[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function lN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function dN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(g8($,Q))return;J.uniform2fv(this.addr,Q),p8($,Q)}}function uN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(g8($,Q))return;J.uniform3fv(this.addr,Q),p8($,Q)}}function cN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(g8($,Q))return;J.uniform4fv(this.addr,Q),p8($,Q)}}function nN(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(g8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),p8($,Q)}else{if(g8($,W))return;lX.set(W),J.uniformMatrix2fv(this.addr,!1,lX),p8($,W)}}function sN(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(g8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),p8($,Q)}else{if(g8($,W))return;mX.set(W),J.uniformMatrix3fv(this.addr,!1,mX),p8($,W)}}function iN(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(g8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),p8($,Q)}else{if(g8($,W))return;pX.set(W),J.uniformMatrix4fv(this.addr,!1,pX),p8($,W)}}function oN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function aN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(g8($,Q))return;J.uniform2iv(this.addr,Q),p8($,Q)}}function rN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(g8($,Q))return;J.uniform3iv(this.addr,Q),p8($,Q)}}function tN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(g8($,Q))return;J.uniform4iv(this.addr,Q),p8($,Q)}}function eN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function Jq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(g8($,Q))return;J.uniform2uiv(this.addr,Q),p8($,Q)}}function Qq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(g8($,Q))return;J.uniform3uiv(this.addr,Q),p8($,Q)}}function $q(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(g8($,Q))return;J.uniform4uiv(this.addr,Q),p8($,Q)}}function a$(J){if(J.version===0)J.compareFunction=cZ,J.needsUpdate=!0;return J}function Wq(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=a$(H1);else K=K1;$.setTexture2D(Q||K,Z)}function Zq(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture3D(Q||U1,Z)}function Kq(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=a$(Y1);else K=G1;$.setTextureCube(Q||K,Z)}function Hq(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture2DArray(Q||X1,Z)}function Yq(J){switch(J){case 5126:return lN;case 35664:return dN;case 35665:return uN;case 35666:return cN;case 35674:return nN;case 35675:return sN;case 35676:return iN;case 5124:case 35670:return oN;case 35667:case 35671:return aN;case 35668:case 35672:return rN;case 35669:case 35673:return tN;case 5125:return eN;case 36294:return Jq;case 36295:return Qq;case 36296:return $q;case 35678:case 36198:case 36298:case 36306:case 35682:return Wq;case 35679:case 36299:case 36307:return Zq;case 35680:case 36300:case 36308:case 36293:return Kq;case 36289:case 36303:case 36311:case 36292:return Hq}}function Xq(J,Q){J.uniform1fv(this.addr,Q)}function Uq(J,Q){let $=BJ(Q,this.size,2);J.uniform2fv(this.addr,$)}function Gq(J,Q){let $=BJ(Q,this.size,3);J.uniform3fv(this.addr,$)}function Eq(J,Q){let $=BJ(Q,this.size,4);J.uniform4fv(this.addr,$)}function Nq(J,Q){let $=BJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function qq(J,Q){let $=BJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function Fq(J,Q){let $=BJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function Oq(J,Q){J.uniform1iv(this.addr,Q)}function Rq(J,Q){J.uniform2iv(this.addr,Q)}function Lq(J,Q){J.uniform3iv(this.addr,Q)}function Mq(J,Q){J.uniform4iv(this.addr,Q)}function Vq(J,Q){J.uniform1uiv(this.addr,Q)}function Dq(J,Q){J.uniform2uiv(this.addr,Q)}function Bq(J,Q){J.uniform3uiv(this.addr,Q)}function kq(J,Q){J.uniform4uiv(this.addr,Q)}function _q(J,Q,$){let W=this.cache,Z=Q.length,K=o$($,Z);if(!g8(W,K))J.uniform1iv(this.addr,K),p8(W,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=a$(H1);else H=K1;for(let Y=0;Y!==Z;++Y)$.setTexture2D(Q[Y]||H,K[Y])}function Cq(J,Q,$){let W=this.cache,Z=Q.length,K=o$($,Z);if(!g8(W,K))J.uniform1iv(this.addr,K),p8(W,K);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||U1,K[H])}function Pq(J,Q,$){let W=this.cache,Z=Q.length,K=o$($,Z);if(!g8(W,K))J.uniform1iv(this.addr,K),p8(W,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=a$(Y1);else H=G1;for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||H,K[Y])}function zq(J,Q,$){let W=this.cache,Z=Q.length,K=o$($,Z);if(!g8(W,K))J.uniform1iv(this.addr,K),p8(W,K);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||X1,K[H])}function Iq(J){switch(J){case 5126:return Xq;case 35664:return Uq;case 35665:return Gq;case 35666:return Eq;case 35674:return Nq;case 35675:return qq;case 35676:return Fq;case 5124:case 35670:return Oq;case 35667:case 35671:return Rq;case 35668:case 35672:return Lq;case 35669:case 35673:return Mq;case 5125:return Vq;case 36294:return Dq;case 36295:return Bq;case 36296:return kq;case 35678:case 36198:case 36298:case 36306:case 35682:return _q;case 35679:case 36299:case 36307:return Cq;case 35680:case 36300:case 36308:case 36293:return Pq;case 36289:case 36303:case 36311:case 36292:return zq}}class E1{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=Yq(Q.type)}}class N1{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=Iq(Q.type)}}class q1{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let Z=0,K=W.length;Z!==K;++Z){let H=W[Z];H.setValue(J,Q[H.id],$)}}}var PK=/(\w+)(\])?(\[|\.)?/g;function dX(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function Aq(J,Q,$){let W=J.name,Z=W.length;PK.lastIndex=0;while(!0){let K=PK.exec(W),H=PK.lastIndex,Y=K[1],X=K[2]==="]",U=K[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===Z){dX($,U===void 0?new E1(Y,J,Q):new N1(Y,J,Q));break}else{let N=$.map[Y];if(N===void 0)N=new q1(Y),dX($,N);$=N}}}class MQ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let H=J.getActiveUniform(Q,K),Y=J.getUniformLocation(Q,H.name);Aq(H,Y,this)}let W=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)W.push(K);else Z.push(K);if(W.length>0)this.seq=W.concat(Z)}setValue(J,Q,$,W){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let Z=0,K=Q.length;Z!==K;++Z){let H=Q[Z],Y=$[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,Z=J.length;W!==Z;++W){let K=J[W];if(K.id in Q)$.push(K)}return $}}function uX(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var wq=37297,Tq=0;function Sq(J,Q){let $=J.split(`
`),W=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let H=Z;H<K;H++){let Y=H+1;W.push(`${Y===Q?">":" "} ${Y}: ${$[H]}`)}return W.join(`
`)}var cX=new g0;function jq(J){i0._getMatrix(cX,i0.workingColorSpace,J);let Q=`mat3( ${cX.elements.map(($)=>$.toFixed(4))} )`;switch(i0.getTransfer(J)){case lZ:return[Q,"LinearTransferOETF"];case L8:return[Q,"sRGBTransferOETF"];default:return A0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function nX(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(W&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let Y=parseInt(H[1]);return $.toUpperCase()+`

`+K+`

`+Sq(J.getShaderSource(Q),Y)}else return K}function vq(J,Q){let $=jq(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yq={[aW]:"Linear",[rW]:"Reinhard",[tW]:"Cineon",[eW]:"ACESFilmic",[QZ]:"AgX",[$Z]:"Neutral",[JZ]:"Custom"};function fq(J,Q){let $=yq[Q];if($===void 0)return A0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var n$=new A;function hq(){i0.getLuminanceCoefficients(n$);let J=n$.x.toFixed(4),Q=n$.y.toFixed(4),$=n$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function bq(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(LQ).join(`
`)}function xq(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function gq(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<W;Z++){let K=J.getActiveAttrib(Q,Z),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;$[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return $}function LQ(J){return J!==""}function sX(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function iX(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var pq=/^[ \t]*#include +<([\w\d./]+)>/gm;function IK(J){return J.replace(pq,mq)}function mq(J,Q){let $=s0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return IK($)}var lq=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oX(J){return J.replace(lq,dq)}function dq(J,Q,$,W){let Z="";for(let K=parseInt(Q);K<parseInt($);K++)Z+=W.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function aX(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var uq={[L9]:"SHADOWMAP_TYPE_PCF",[$J]:"SHADOWMAP_TYPE_VSM"};function cq(J){return uq[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nq={[ZJ]:"ENVMAP_MODE_REFRACTION"};function sq(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return nq[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iq={[WX]:"ENVMAP_BLENDING_MULTIPLY",[ZX]:"ENVMAP_BLENDING_MIX",[KX]:"ENVMAP_BLENDING_ADD"};function oq(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return iq[J.combine]||"ENVMAP_BLENDING_NONE"}function aq(J,Q,$,W){let Z=J.getContext(),K=$.defines,H=$.vertexShader,Y=$.fragmentShader,X=cq($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=sq($),N=oq($),E=bq($),q=xq(K),F=Z.createProgram(),M,O,R=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q].filter(LQ).join(`
`),M.length>0)M+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q].filter(LQ).join(`
`),O.length>0)O+=`
`}else M=[aX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(LQ).join(`
`),O=[aX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+G:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==Z6?"#define TONE_MAPPING":"",$.toneMapping!==Z6?s0.tonemapping_pars_fragment:"",$.toneMapping!==Z6?fq("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",s0.colorspace_pars_fragment,vq("linearToOutputTexel",$.outputColorSpace),hq(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(LQ).join(`
`);if(H=IK(H),H=sX(H,$),H=iX(H,$),Y=IK(Y),Y=sX(Y,$),Y=iX(Y,$),H=oX(H),Y=oX(Y),$.isRawShaderMaterial!==!0)R=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,O=["#define varying in",$.glslVersion===nZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===nZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let V=R+M+H,C=R+O+Y,B=uX(Z,Z.VERTEX_SHADER,V),P=uX(Z,Z.FRAGMENT_SHADER,C);if(Z.attachShader(F,B),Z.attachShader(F,P),$.index0AttributeName!==void 0)Z.bindAttribLocation(F,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(F,0,"position");Z.linkProgram(F);function z(b){if(J.debug.checkShaderErrors){let j=Z.getProgramInfoLog(F)||"",p=Z.getShaderInfoLog(B)||"",o=Z.getShaderInfoLog(P)||"",T=j.trim(),l=p.trim(),a=o.trim(),x=!0,K0=!0;if(Z.getProgramParameter(F,Z.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,F,B,P);else{let u=nX(Z,B,"vertex"),r=nX(Z,P,"fragment");b0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(F,Z.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+T+`
`+u+`
`+r)}else if(T!=="")A0("WebGLProgram: Program Info Log:",T);else if(l===""||a==="")K0=!1;if(K0)b.diagnostics={runnable:x,programLog:T,vertexShader:{log:l,prefix:M},fragmentShader:{log:a,prefix:O}}}Z.deleteShader(B),Z.deleteShader(P),L=new MQ(Z,F),_=gq(Z,F)}let L;this.getUniforms=function(){if(L===void 0)z(this);return L};let _;this.getAttributes=function(){if(_===void 0)z(this);return _};let w=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=Z.getProgramParameter(F,wq);return w},this.destroy=function(){W.releaseStatesOfProgram(this),Z.deleteProgram(F),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=Tq++,this.cacheKey=Q,this.usedTimes=1,this.program=F,this.vertexShader=B,this.fragmentShader=P,this}var rq=0;class F1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let W=this._getShaderCacheForMaterial(J);if(W.has(Q)===!1)W.add(Q),Q.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new O1(J),Q.set(J,$);return $}}class O1{constructor(J){this.id=rq++,this.code=J,this.usedTimes=0}}function tq(J){return J===k9||J===L$||J===M$}function eq(J,Q,$,W,Z,K){let H=new k$,Y=new F1,X=new Set,U=[],G=new Map,N=W.logarithmicDepthBuffer,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function q(L){if(X.add(L),L===0)return"uv";return`uv${L}`}function F(L,_,w,b,j,p){let o=b.fog,T=j.geometry,l=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?b.environment:null,a=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,x=Q.get(L.envMap||l,a),K0=E[L.type],u=W.precision;if(L.precision!==null){if(u=W.getMaxPrecision(L.precision),u!==L.precision)A0("WebGLProgram.getParameters:",L.precision,"not supported, using",u,"instead.")}let r=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Q0=r!==void 0?r.length:0,D0=0;if(T.morphAttributes.position!==void 0)D0=1;if(T.morphAttributes.normal!==void 0)D0=2;if(T.morphAttributes.color!==void 0)D0=3;let n,$0,C0,v0;if(K0){let O0=U6[K0];n=O0.vertexShader,$0=O0.fragmentShader}else{n=L.vertexShader,$0=L.fragmentShader;let O0=Y.getVertexShaderStage(L),E8=Y.getFragmentShaderStage(L);Y.update(L,O0,E8),C0=O0.id,v0=E8.id}let y0=J.getRenderTarget(),P0=J.state.buffers.depth.getReversed(),U8=j.isInstancedMesh===!0,t0=j.isBatchedMesh===!0,d0=!!L.map,B8=!!L.matcap,$8=!!x,w8=$8&&x.isPMREMTexture===!0,S8=!!L.aoMap,O7=!!L.lightMap,C7=!!L.bumpMap&&L.wireframe===!1,j8=!!L.normalMap,o8=!!L.displacementMap,R7=!!L.emissiveMap,L7=!!L.metalnessMap,m7=!!L.roughnessMap,y=L.anisotropy>0,l7=L.clearcoat>0,G8=L.diffuseRoughness>0,l8=L.dispersion>0,N0=L.retroreflectivity>0,M8=L.iridescence>0,f0=L.sheen>0,p0=L.transmission>0,a8=y&&!!L.anisotropyMap,I=l7&&!!L.clearcoatMap,D=l7&&!!L.clearcoatNormalMap,f=l7&&!!L.clearcoatRoughnessMap,e=G8&&!!L.diffuseRoughnessMap,t=M8&&!!L.iridescenceMap,H0=M8&&!!L.iridescenceThicknessMap,U0=f0&&!!L.sheenColorMap,d=f0&&!!L.sheenRoughnessMap,i=!!L.specularMap,Y0=!!L.specularColorMap,S=!!L.specularIntensityMap,s=p0&&!!L.transmissionMap,c=p0&&!!L.thicknessMap,W0=!!L.gradientMap,Z0=!!L.alphaMap,E0=L.alphaTest>0,S0=!!L.alphaHash,w0=!!L.extensions,F0=Z6;if(L.toneMapped){if(y0===null||y0.isXRRenderTarget===!0)F0=J.toneMapping}let j0=w8?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,u0={shaderID:K0,shaderType:L.type,shaderName:L.name,vertexShader:n,fragmentShader:$0,defines:L.defines,customVertexShaderID:C0,customFragmentShaderID:v0,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:u,batching:t0,batchingColor:t0&&j._colorsTexture!==null,instancing:U8,instancingColor:U8&&j.instanceColor!==null,instancingMorph:U8&&j.morphTexture!==null,outputColorSpace:y0===null?J.outputColorSpace:y0.isXRRenderTarget===!0?y0.texture.colorSpace:i0.workingColorSpace,alphaToCoverage:!!L.alphaToCoverage,map:d0,matcap:B8,envMap:$8,envMapMode:$8&&x.mapping,envMapPMREM:w8,envMapMaxLod:w8?j0.length-1:null,envMapSize:w8?j0[0].width:null,aoMap:S8,lightMap:O7,bumpMap:C7,normalMap:j8,displacementMap:o8,emissiveMap:R7,normalMapObjectSpace:j8&&L.normalMapType===qX,normalMapTangentSpace:j8&&L.normalMapType===mZ,packedNormalMap:j8&&L.normalMapType===mZ&&tq(L.normalMap.format),metalnessMap:L7,roughnessMap:m7,anisotropy:y,anisotropyMap:a8,clearcoat:l7,clearcoatMap:I,clearcoatNormalMap:D,clearcoatRoughnessMap:f,diffuseRoughness:G8,diffuseRoughnessMap:e,dispersion:l8,retroreflection:N0,iridescence:M8,iridescenceMap:t,iridescenceThicknessMap:H0,sheen:f0,sheenColorMap:U0,sheenRoughnessMap:d,specularMap:i,specularColorMap:Y0,specularIntensityMap:S,transmission:p0,transmissionMap:s,thicknessMap:c,gradientMap:W0,opaque:L.transparent===!1&&L.blending===rJ&&L.alphaToCoverage===!1,alphaMap:Z0,alphaTest:E0,alphaHash:S0,combine:L.combine,mapUv:d0&&q(L.map.channel),aoMapUv:S8&&q(L.aoMap.channel),lightMapUv:O7&&q(L.lightMap.channel),bumpMapUv:C7&&q(L.bumpMap.channel),normalMapUv:j8&&q(L.normalMap.channel),displacementMapUv:o8&&q(L.displacementMap.channel),emissiveMapUv:R7&&q(L.emissiveMap.channel),metalnessMapUv:L7&&q(L.metalnessMap.channel),roughnessMapUv:m7&&q(L.roughnessMap.channel),anisotropyMapUv:a8&&q(L.anisotropyMap.channel),clearcoatMapUv:I&&q(L.clearcoatMap.channel),clearcoatNormalMapUv:D&&q(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:f&&q(L.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:e&&q(L.diffuseRoughnessMap.channel),iridescenceMapUv:t&&q(L.iridescenceMap.channel),iridescenceThicknessMapUv:H0&&q(L.iridescenceThicknessMap.channel),sheenColorMapUv:U0&&q(L.sheenColorMap.channel),sheenRoughnessMapUv:d&&q(L.sheenRoughnessMap.channel),specularMapUv:i&&q(L.specularMap.channel),specularColorMapUv:Y0&&q(L.specularColorMap.channel),specularIntensityMapUv:S&&q(L.specularIntensityMap.channel),transmissionMapUv:s&&q(L.transmissionMap.channel),thicknessMapUv:c&&q(L.thicknessMap.channel),alphaMapUv:Z0&&q(L.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(j8||y),vertexNormals:!!T.attributes.normal,vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!T.attributes.uv&&(d0||Z0),fog:!!o,useFog:L.fog===!0,fogExp2:!!o&&o.isFogExp2,flatShading:L.wireframe===!1&&(L.flatShading===!0||T.attributes.normal===void 0&&j8===!1&&(L.isMeshLambertMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isMeshPhysicalMaterial)),sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:P0,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:Q0,morphTextureStride:D0,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:p.filter((O0)=>O0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:L.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:F0,decodeVideoTexture:d0&&L.map.isVideoTexture===!0&&i0.getTransfer(L.map.colorSpace)===L8,decodeVideoTextureEmissive:R7&&L.emissiveMap.isVideoTexture===!0&&i0.getTransfer(L.emissiveMap.colorSpace)===L8,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===I8,flipSided:L.side===W7,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:w0&&L.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(w0&&L.extensions.multiDraw===!0||t0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return u0.vertexUv1s=X.has(1),u0.vertexUv2s=X.has(2),u0.vertexUv3s=X.has(3),X.clear(),u0}function M(L){let _=[];if(L.shaderID)_.push(L.shaderID);else _.push(L.customVertexShaderID),_.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let w in L.defines)_.push(w),_.push(L.defines[w]);if(L.isRawShaderMaterial===!1)O(_,L),R(_,L),_.push(J.outputColorSpace);return _.push(L.customProgramCacheKey),_.join()}function O(L,_){L.push(_.precision),L.push(_.outputColorSpace),L.push(_.envMapMode),L.push(_.envMapPMREM),L.push(_.envMapMaxLod),L.push(_.envMapSize),L.push(_.mapUv),L.push(_.alphaMapUv),L.push(_.lightMapUv),L.push(_.aoMapUv),L.push(_.bumpMapUv),L.push(_.normalMapUv),L.push(_.displacementMapUv),L.push(_.emissiveMapUv),L.push(_.metalnessMapUv),L.push(_.roughnessMapUv),L.push(_.anisotropyMapUv),L.push(_.clearcoatMapUv),L.push(_.clearcoatNormalMapUv),L.push(_.clearcoatRoughnessMapUv),L.push(_.diffuseRoughnessMapUv),L.push(_.iridescenceMapUv),L.push(_.iridescenceThicknessMapUv),L.push(_.sheenColorMapUv),L.push(_.sheenRoughnessMapUv),L.push(_.specularMapUv),L.push(_.specularColorMapUv),L.push(_.specularIntensityMapUv),L.push(_.transmissionMapUv),L.push(_.thicknessMapUv),L.push(_.combine),L.push(_.fogExp2),L.push(_.sizeAttenuation),L.push(_.morphTargetsCount),L.push(_.numSunLights),L.push(_.numDirLights),L.push(_.numPointLights),L.push(_.numSpotLights),L.push(_.numSpotLightMaps),L.push(_.numHemiLights),L.push(_.numRectAreaLights),L.push(_.numSunLightShadows),L.push(_.numDirLightShadows),L.push(_.numPointLightShadows),L.push(_.numSpotLightShadows),L.push(_.numSpotLightShadowsWithMaps),L.push(_.numLightProbes),L.push(_.numLightProbeGrids),L.push(_.shadowMapType),L.push(_.toneMapping),L.push(_.numClippingPlanes),L.push(_.numClipIntersection),L.push(_.depthPacking)}function R(L,_){if(H.disableAll(),_.instancing)H.enable(0);if(_.instancingColor)H.enable(1);if(_.instancingMorph)H.enable(2);if(_.matcap)H.enable(3);if(_.envMap)H.enable(4);if(_.normalMapObjectSpace)H.enable(5);if(_.normalMapTangentSpace)H.enable(6);if(_.clearcoat)H.enable(7);if(_.iridescence)H.enable(8);if(_.alphaTest)H.enable(9);if(_.vertexColors)H.enable(10);if(_.vertexAlphas)H.enable(11);if(_.vertexUv1s)H.enable(12);if(_.vertexUv2s)H.enable(13);if(_.vertexUv3s)H.enable(14);if(_.vertexTangents)H.enable(15);if(_.anisotropy)H.enable(16);if(_.alphaHash)H.enable(17);if(_.batching)H.enable(18);if(_.dispersion)H.enable(19);if(_.retroreflection)H.enable(24);if(_.diffuseRoughness)H.enable(25);if(_.batchingColor)H.enable(20);if(_.gradientMap)H.enable(21);if(_.packedNormalMap)H.enable(22);if(_.vertexNormals)H.enable(23);if(L.push(H.mask),H.disableAll(),_.fog)H.enable(0);if(_.useFog)H.enable(1);if(_.flatShading)H.enable(2);if(_.logarithmicDepthBuffer)H.enable(3);if(_.reversedDepthBuffer)H.enable(4);if(_.skinning)H.enable(5);if(_.morphTargets)H.enable(6);if(_.morphNormals)H.enable(7);if(_.morphColors)H.enable(8);if(_.premultipliedAlpha)H.enable(9);if(_.shadowMapEnabled)H.enable(10);if(_.doubleSided)H.enable(11);if(_.flipSided)H.enable(12);if(_.useDepthPacking)H.enable(13);if(_.dithering)H.enable(14);if(_.transmission)H.enable(15);if(_.sheen)H.enable(16);if(_.opaque)H.enable(17);if(_.pointsUvs)H.enable(18);if(_.decodeVideoTexture)H.enable(19);if(_.decodeVideoTextureEmissive)H.enable(20);if(_.alphaToCoverage)H.enable(21);if(_.numLightProbeGrids>0)H.enable(22);if(_.hasPositionAttribute)H.enable(23);L.push(H.mask)}function V(L){let _=E[L.type],w;if(_){let b=U6[_];w=PX.clone(b.uniforms)}else w=L.uniforms;return w}function C(L,_){let w=G.get(_);if(w!==void 0)++w.usedTimes;else w=new aq(J,_,L,Z),U.push(w),G.set(_,w);return w}function B(L){if(--L.usedTimes===0){let _=U.indexOf(L);U[_]=U[U.length-1],U.pop(),G.delete(L.cacheKey),L.destroy()}}function P(L){Y.remove(L)}function z(){Y.dispose()}return{getParameters:F,getProgramCacheKey:M,getUniforms:V,acquireProgram:C,releaseProgram:B,releaseShaderCache:P,programs:U,dispose:z}}function JF(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function W(H){J.delete(H)}function Z(H,Y,X){J.get(H)[Y]=X}function K(){J=new WeakMap}return{has:Q,get:$,remove:W,update:Z,dispose:K}}function QF(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function rX(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function tX(){let J=[],Q=0,$=[],W=[],Z=[];function K(){Q=0,$.length=0,W.length=0,Z.length=0}function H(E){let q=0;if(E.isInstancedMesh)q+=2;if(E.isSkinnedMesh)q+=1;return q}function Y(E,q,F,M,O,R){let V=J[Q];if(V===void 0)V={id:E.id,object:E,geometry:q,material:F,materialVariant:H(E),groupOrder:M,renderOrder:E.renderOrder,z:O,group:R},J[Q]=V;else V.id=E.id,V.object=E,V.geometry=q,V.material=F,V.materialVariant=H(E),V.groupOrder=M,V.renderOrder=E.renderOrder,V.z=O,V.group=R;return Q++,V}function X(E,q,F,M,O,R,V){if(V.reversedDepth===!0)O=-O;let C=Y(E,q,F,M,O,R);if(F.transmission>0)W.push(C);else if(F.transparent===!0)Z.push(C);else $.push(C)}function U(E,q,F,M,O,R){let V=Y(E,q,F,M,O,R);if(F.transmission>0)W.unshift(V);else if(F.transparent===!0)Z.unshift(V);else $.unshift(V)}function G(E,q){if($.length>1)$.sort(E||QF);if(W.length>1)W.sort(q||rX);if(Z.length>1)Z.sort(q||rX)}function N(){for(let E=Q,q=J.length;E<q;E++){let F=J[E];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:$,transmissive:W,transparent:Z,init:K,push:X,unshift:U,finish:N,sort:G}}function $F(){let J=new WeakMap;function Q(W,Z){let K=J.get(W),H;if(K===void 0)H=new tX,J.set(W,[H]);else if(Z>=K.length)H=new tX,K.push(H);else H=K[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function WF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new A,color:new z0};break;case"SpotLight":$={position:new A,direction:new A,color:new z0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new A,color:new z0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new A,skyColor:new z0,groundColor:new z0};break;case"RectAreaLight":$={color:new z0,position:new A,halfWidth:new A,halfHeight:new A};break}return J[Q.id]=$,$}}}function ZF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var KF=0;function HF(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function YF(J){let Q=new WF,$=ZF(),W={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)W.probe.push(new A);let Z=new A,K=new x0,H=new x0;function Y(U){let G=0,N=0,E=0;for(let p=0;p<9;p++)W.probe[p].set(0,0,0);let q=0,F=0,M=0,O=0,R=0,V=0,C=0,B=0,P=0,z=0,L=0,_=0,w=0,b=0;U.sort(HF);for(let p=0,o=U.length;p<o;p++){let T=U[p],l=T.color,a=T.intensity,x=T.distance,K0=null;if(T.shadow&&T.shadow.map)if(T.shadow.map.texture.format===k9)K0=T.shadow.map.texture;else K0=T.shadow.map.depthTexture||T.shadow.map.texture;if(T.isAmbientLight)G+=l.r*a,N+=l.g*a,E+=l.b*a;else if(T.isLightProbe){for(let u=0;u<9;u++)W.probe[u].addScaledVector(T.sh.coefficients[u],a);b++}else if(T.isSunLight){let u=Q.get(T);if(u.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let r=T.shadow,Q0=$.get(T);Q0.shadowIntensity=r.intensity,Q0.shadowBias=r.bias,Q0.shadowNormalBias=r.normalBias,Q0.shadowRadius=r.radius,Q0.shadowMapSize.copy(r.mapSize).multiply(r.getFrameExtents()),W.sunShadow[F]=Q0,W.sunShadowMap[F]=K0;let D0=r.getViewportCount();for(let n=0;n<D0;n++)W.sunShadowMatrix[M+n]=r.getMatrix(n),W.sunShadowCascade[M+n]=r._cascadeData[n];M+=D0,F++}W.sun[q]=u,q++}else if(T.isDirectionalLight){let u=Q.get(T);if(u.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let r=T.shadow,Q0=$.get(T);Q0.shadowIntensity=r.intensity,Q0.shadowBias=r.bias,Q0.shadowNormalBias=r.normalBias,Q0.shadowRadius=r.radius,Q0.shadowMapSize=r.mapSize,W.directionalShadow[O]=Q0,W.directionalShadowMap[O]=K0,W.directionalShadowMatrix[O]=T.shadow.matrix,P++}W.directional[O]=u,O++}else if(T.isSpotLight){let u=Q.get(T);u.position.setFromMatrixPosition(T.matrixWorld),u.color.copy(l).multiplyScalar(a),u.distance=x,u.coneCos=Math.cos(T.angle),u.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),u.decay=T.decay,W.spot[V]=u;let r=T.shadow;if(T.map){if(W.spotLightMap[_]=T.map,_++,r.updateMatrices(T),T.castShadow)w++}if(W.spotLightMatrix[V]=r.matrix,T.castShadow){let Q0=$.get(T);Q0.shadowIntensity=r.intensity,Q0.shadowBias=r.bias,Q0.shadowNormalBias=r.normalBias,Q0.shadowRadius=r.radius,Q0.shadowMapSize=r.mapSize,W.spotShadow[V]=Q0,W.spotShadowMap[V]=K0,L++}V++}else if(T.isRectAreaLight){let u=Q.get(T);u.color.copy(l).multiplyScalar(a),u.halfWidth.set(T.width*0.5,0,0),u.halfHeight.set(0,T.height*0.5,0),W.rectArea[C]=u,C++}else if(T.isPointLight){let u=Q.get(T);if(u.color.copy(T.color).multiplyScalar(T.intensity),u.distance=T.distance,u.decay=T.decay,T.castShadow){let r=T.shadow,Q0=$.get(T);Q0.shadowIntensity=r.intensity,Q0.shadowBias=r.bias,Q0.shadowNormalBias=r.normalBias,Q0.shadowRadius=r.radius,Q0.shadowMapSize=r.mapSize,Q0.shadowCameraNear=r.camera.near,Q0.shadowCameraFar=r.camera.far,W.pointShadow[R]=Q0,W.pointShadowMap[R]=K0,W.pointShadowMatrix[R]=T.shadow.matrix,z++}W.point[R]=u,R++}else if(T.isHemisphereLight){let u=Q.get(T);u.skyColor.copy(T.color).multiplyScalar(a),u.groundColor.copy(T.groundColor).multiplyScalar(a),W.hemi[B]=u,B++}}if(C>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=q0.LTC_FLOAT_1,W.rectAreaLTC2=q0.LTC_FLOAT_2;else W.rectAreaLTC1=q0.LTC_HALF_1,W.rectAreaLTC2=q0.LTC_HALF_2;W.ambient[0]=G,W.ambient[1]=N,W.ambient[2]=E;let j=W.hash;if(j.sunLength!==q||j.directionalLength!==O||j.pointLength!==R||j.spotLength!==V||j.rectAreaLength!==C||j.hemiLength!==B||j.numSunShadows!==F||j.numDirectionalShadows!==P||j.numPointShadows!==z||j.numSpotShadows!==L||j.numSpotMaps!==_||j.numLightProbes!==b)W.sun.length=q,W.directional.length=O,W.spot.length=V,W.rectArea.length=C,W.point.length=R,W.hemi.length=B,W.sunShadow.length=F,W.sunShadowMap.length=F,W.sunShadowMatrix.length=M,W.sunShadowCascade.length=M,W.directionalShadow.length=P,W.directionalShadowMap.length=P,W.directionalShadowMatrix.length=P,W.pointShadow.length=z,W.pointShadowMap.length=z,W.pointShadowMatrix.length=z,W.spotShadow.length=L,W.spotShadowMap.length=L,W.spotLightMatrix.length=L+_-w,W.spotLightMap.length=_,W.numSpotLightShadowsWithMaps=w,W.numLightProbes=b,j.sunLength=q,j.directionalLength=O,j.pointLength=R,j.spotLength=V,j.rectAreaLength=C,j.hemiLength=B,j.numSunShadows=F,j.numDirectionalShadows=P,j.numPointShadows=z,j.numSpotShadows=L,j.numSpotMaps=_,j.numLightProbes=b,W.version=KF++}function X(U,G){let N=0,E=0,q=0,F=0,M=0,O=0,R=G.matrixWorldInverse;for(let V=0,C=U.length;V<C;V++){let B=U[V];if(B.isSunLight){let P=W.sun[N];P.direction.setFromMatrixPosition(B.matrixWorld),P.direction.transformDirection(R),N++}else if(B.isDirectionalLight){let P=W.directional[E];P.direction.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(B.target.matrixWorld),P.direction.sub(Z),P.direction.transformDirection(R),E++}else if(B.isSpotLight){let P=W.spot[F];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(R),P.direction.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(B.target.matrixWorld),P.direction.sub(Z),P.direction.transformDirection(R),F++}else if(B.isRectAreaLight){let P=W.rectArea[M];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(R),H.identity(),K.copy(B.matrixWorld),K.premultiply(R),H.extractRotation(K),P.halfWidth.set(B.width*0.5,0,0),P.halfHeight.set(0,B.height*0.5,0),P.halfWidth.applyMatrix4(H),P.halfHeight.applyMatrix4(H),M++}else if(B.isPointLight){let P=W.point[q];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(R),q++}else if(B.isHemisphereLight){let P=W.hemi[O];P.direction.setFromMatrixPosition(B.matrixWorld),P.direction.transformDirection(R),O++}}}return{setup:Y,setupView:X,state:W}}function eX(J){let Q=new YF(J),$=[],W=[],Z=[];function K(N){G.camera=N,$.length=0,W.length=0,Z.length=0}function H(N){if(N.isLightProbeGrid)Z.push(N);else $.push(N)}function Y(N){W.push(N)}function X(){Q.setup($),Z.sort((N,E)=>N.priority-E.priority||N.id-E.id)}function U(N){Q.setupView($,N)}let G={lightsArray:$,shadowsArray:W,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:G,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function XF(J){let Q=new WeakMap;function $(Z,K=0){let H=Q.get(Z),Y;if(H===void 0)Y=new eX(J),Q.set(Z,[Y]);else if(K>=H.length)Y=new eX(J),H.push(Y);else Y=H[K];return Y}function W(){Q=new WeakMap}return{get:$,dispose:W}}var UF=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GF=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,EF=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],NF=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],J1=new x0,RQ=new A,zK=new A;function qF(J,Q,$){let W=new R9,Z=new L0,K=new L0,H=new q8,Y=new EK,X=new NK,U={},G=$.maxTextureSize,N={[l6]:W7,[W7]:l6,[I8]:I8},E=new S7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L0},radius:{value:4}},vertexShader:UF,fragmentShader:GF}),q=E.clone();q.defines.HORIZONTAL_PASS=1;let F=new Y8;F.setAttribute("position",new b8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new x8(F,E),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=L9;let R=this.type;this.render=function(z,L,_){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(z.length===0)return;if(this.type===wY)A0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=L9;let w=J.getRenderTarget(),b=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),p=J.state;if(p.setBlending(M9),p.buffers.depth.getReversed()===!0)p.buffers.color.setClear(0,0,0,0);else p.buffers.color.setClear(1,1,1,1);p.buffers.depth.setTest(!0),p.setScissorTest(!1);let o=R!==this.type;if(o)L.traverse(function(T){if(T.material)if(Array.isArray(T.material))T.material.forEach((l)=>l.needsUpdate=!0);else T.material.needsUpdate=!0});for(let T=0,l=z.length;T<l;T++){let a=z[T],x=a.shadow;if(x===void 0){A0("WebGLShadowMap:",a,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;Z.copy(x.mapSize);let K0=x.getFrameExtents();if(Z.multiply(K0),K.copy(x.mapSize),Z.x>G||Z.y>G){if(Z.x>G)K.x=Math.floor(G/K0.x),Z.x=K.x*K0.x,x.mapSize.x=K.x;if(Z.y>G)K.y=Math.floor(G/K0.y),Z.y=K.y*K0.y,x.mapSize.y=K.y}let u=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=u,x.map===null||o===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===$J){if(a.isPointLight){A0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new V7(Z.x,Z.y,{format:k9,type:b7,minFilter:Z7,magFilter:Z7,generateMipmaps:!1}),x.map.texture.name=a.name+".shadowMap",x.map.depthTexture=new s6(Z.x,Z.y,C6),x.map.depthTexture.name=a.name+".shadowMapDepth",x.map.depthTexture.format=XJ,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=s7,x.map.depthTexture.magFilter=s7}else{if(a.isPointLight)x.map=new i$(Z.x),x.map.depthTexture=new v$(Z.x,u6);else x.map=new V7(Z.x,Z.y),x.map.depthTexture=new s6(Z.x,Z.y,u6);if(x.map.depthTexture.name=a.name+".shadowMap",x.map.depthTexture.format=XJ,this.type===L9)x.map.depthTexture.compareFunction=u?uZ:dZ,x.map.depthTexture.minFilter=Z7,x.map.depthTexture.magFilter=Z7;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=s7,x.map.depthTexture.magFilter=s7}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==Z.x||x.map.height!==Z.y))x.map.setSize(Z.x,Z.y);let r=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(a.isPointLight!==!0)x.updateMatrices(a,_);let Q0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:_.layers;for(let D0=0;D0<r;D0++){let n=x.getCamera(D0);if(a.isPointLight){let{camera:$0,matrix:C0}=x,v0=a.distance||$0.far;if(v0!==$0.far)$0.far=v0,$0.updateProjectionMatrix();RQ.setFromMatrixPosition(a.matrixWorld),$0.position.copy(RQ),zK.copy($0.position),zK.add(EF[D0]),$0.up.copy(NF[D0]),$0.lookAt(zK),$0.updateMatrixWorld(),C0.makeTranslation(-RQ.x,-RQ.y,-RQ.z),J1.multiplyMatrices($0.projectionMatrix,$0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(J1,$0.coordinateSystem,$0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,D0),J.clear();else{if(D0===0)J.setRenderTarget(x.map),J.clear();let $0=x.getViewport(D0);H.set(K.x*$0.x,K.y*$0.y,K.x*$0.z,K.y*$0.w),p.viewport(H)}W=x.getFrustum(D0),B(L,_,n,a,Q0,this.type)}if(x.isPointLightShadow!==!0&&this.type===$J)V(x,_);x.needsUpdate=!1}R=this.type,O.needsUpdate=!1,J.setRenderTarget(w,b,j)};function V(z,L){let _=Q.update(M);if(E.defines.VSM_SAMPLES!==z.blurSamples)E.defines.VSM_SAMPLES=z.blurSamples,q.defines.VSM_SAMPLES=z.blurSamples,E.needsUpdate=!0,q.needsUpdate=!0;if(z.mapPass===null)z.mapPass=new V7(Z.x,Z.y,{format:k9,type:b7});else if(z.mapPass.width!==z.map.width||z.mapPass.height!==z.map.height)z.mapPass.setSize(z.map.width,z.map.height);E.uniforms.shadow_pass.value=z.map.depthTexture,E.uniforms.resolution.value.set(z.map.width,z.map.height),E.uniforms.radius.value=z.radius,J.setRenderTarget(z.mapPass),J.clear(),J.renderBufferDirect(L,null,_,E,M,null),q.uniforms.shadow_pass.value=z.mapPass.texture,q.uniforms.resolution.value.set(z.map.width,z.map.height),q.uniforms.radius.value=z.radius,J.setRenderTarget(z.map),J.clear(),J.renderBufferDirect(L,null,_,q,M,null)}function C(z,L,_,w){let b=null,j=_.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(j!==void 0)b=j;else if(b=_.isPointLight===!0?X:Y,J.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let p=b.uuid,o=L.uuid,T=U[p];if(T===void 0)T={},U[p]=T;let l=T[o];if(l===void 0)l=b.clone(),T[o]=l,L.addEventListener("dispose",P);b=l}if(b.visible=L.visible,b.wireframe=L.wireframe,w===$J)b.side=L.shadowSide!==null?L.shadowSide:L.side;else b.side=L.shadowSide!==null?L.shadowSide:N[L.side];if(b.alphaMap=L.alphaMap,b.alphaTest=L.alphaToCoverage===!0?0.5:L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let p=J.properties.get(b);p.light=_}return b}function B(z,L,_,w,b,j){if(z.visible===!1)return;if(z.layers.test(b)&&(z.isMesh||z.isLine||z.isPoints)){if((z.castShadow||z.receiveShadow&&j===$J)&&(!z.frustumCulled||z.intersectsFrustum(W))){z.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,z.matrixWorld);let T=Q.update(z),l=z.material;if(Array.isArray(l)){let a=T.groups;for(let x=0,K0=a.length;x<K0;x++){let u=a[x],r=l[u.materialIndex];if(r&&r.visible){let Q0=C(z,r,w,j);z.onBeforeShadow(J,z,L,_,T,Q0,u),J.renderBufferDirect(_,null,T,Q0,z,u),z.onAfterShadow(J,z,L,_,T,Q0,u)}}}else if(l.visible){let a=C(z,l,w,j);z.onBeforeShadow(J,z,L,_,T,a,null),J.renderBufferDirect(_,null,T,a,z,null),z.onAfterShadow(J,z,L,_,T,a,null)}}}let o=z.children;for(let T=0,l=o.length;T<l;T++)B(o[T],L,_,w,b,j)}function P(z){z.target.removeEventListener("dispose",P);for(let _ in U){let w=U[_],b=z.target.uuid;if(b in w)w[b].dispose(),delete w[b]}}}function FF(J,Q){function $(){let S=!1,s=new q8,c=null,W0=new q8(0,0,0,0);return{setMask:function(Z0){if(c!==Z0&&!S)J.colorMask(Z0,Z0,Z0,Z0),c=Z0},setLocked:function(Z0){S=Z0},setClear:function(Z0,E0,S0,w0,F0){if(F0===!0)Z0*=w0,E0*=w0,S0*=w0;if(s.set(Z0,E0,S0,w0),W0.equals(s)===!1)J.clearColor(Z0,E0,S0,w0),W0.copy(s)},reset:function(){S=!1,c=null,W0.set(-1,0,0,0)}}}function W(){let S=!1,s=!1,c=null,W0=null,Z0=null;return{setReversed:function(E0){if(s!==E0){let S0=Q.get("EXT_clip_control");if(E0)S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.ZERO_TO_ONE_EXT);else S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.NEGATIVE_ONE_TO_ONE_EXT);s=E0;let w0=Z0;Z0=null,this.setClear(w0)}},getReversed:function(){return s},setTest:function(E0){if(E0)P0(J.DEPTH_TEST);else U8(J.DEPTH_TEST)},setMask:function(E0){if(c!==E0&&!S)J.depthMask(E0),c=E0},setFunc:function(E0){if(s)E0=kX[E0];if(W0!==E0){switch(E0){case aY:J.depthFunc(J.NEVER);break;case rY:J.depthFunc(J.ALWAYS);break;case tY:J.depthFunc(J.LESS);break;case oW:J.depthFunc(J.LEQUAL);break;case eY:J.depthFunc(J.EQUAL);break;case JX:J.depthFunc(J.GEQUAL);break;case QX:J.depthFunc(J.GREATER);break;case $X:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}W0=E0}},setLocked:function(E0){S=E0},setClear:function(E0){if(Z0!==E0){if(Z0=E0,s)E0=1-E0;J.clearDepth(E0)}},reset:function(){S=!1,c=null,W0=null,Z0=null,s=!1}}}function Z(){let S=!1,s=null,c=null,W0=null,Z0=null,E0=null,S0=null,w0=null,F0=null;return{setTest:function(j0){if(!S)if(j0)P0(J.STENCIL_TEST);else U8(J.STENCIL_TEST)},setMask:function(j0){if(s!==j0&&!S)J.stencilMask(j0),s=j0},setFunc:function(j0,u0,O0){if(c!==j0||W0!==u0||Z0!==O0)J.stencilFunc(j0,u0,O0),c=j0,W0=u0,Z0=O0},setOp:function(j0,u0,O0){if(E0!==j0||S0!==u0||w0!==O0)J.stencilOp(j0,u0,O0),E0=j0,S0=u0,w0=O0},setLocked:function(j0){S=j0},setClear:function(j0){if(F0!==j0)J.clearStencil(j0),F0=j0},reset:function(){S=!1,s=null,c=null,W0=null,Z0=null,E0=null,S0=null,w0=null,F0=null}}}let K=new $,H=new W,Y=new Z,X={},U=new WeakMap,G={},N={},E={},q=new WeakMap,F=[],M=null,O=!1,R=null,V=null,C=null,B=null,P=null,z=null,L=null,_=new z0(0,0,0),w=0,b=!1,j=null,p=null,o=null,T=null,l=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,K0=0,u=J.getParameter(J.VERSION);if(u.indexOf("WebGL")!==-1)K0=parseFloat(/^WebGL (\d)/.exec(u)[1]),x=K0>=1;else if(u.indexOf("OpenGL ES")!==-1)K0=parseFloat(/^OpenGL ES (\d)/.exec(u)[1]),x=K0>=2;let r=null,Q0={},D0=J.getParameter(J.SCISSOR_BOX),n=J.getParameter(J.VIEWPORT),$0=new q8().fromArray(D0),C0=new q8().fromArray(n);function v0(S,s,c,W0){let Z0=new Uint8Array(4),E0=J.createTexture();J.bindTexture(S,E0),J.texParameteri(S,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(S,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let S0=0;S0<c;S0++)if(S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texImage3D(s,0,J.RGBA,1,1,W0,0,J.RGBA,J.UNSIGNED_BYTE,Z0);else J.texImage2D(s+S0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,Z0);return E0}let y0={};y0[J.TEXTURE_2D]=v0(J.TEXTURE_2D,J.TEXTURE_2D,1),y0[J.TEXTURE_CUBE_MAP]=v0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),y0[J.TEXTURE_2D_ARRAY]=v0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),y0[J.TEXTURE_3D]=v0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),P0(J.DEPTH_TEST),H.setFunc(oW),C7(!1),j8(nW),P0(J.CULL_FACE),S8(M9);function P0(S){if(G[S]!==!0)J.enable(S),G[S]=!0}function U8(S){if(G[S]!==!1)J.disable(S),G[S]=!1}function t0(S,s){if(E[S]!==s){if(J.bindFramebuffer(S,s),E[S]=s,S===J.DRAW_FRAMEBUFFER)E[J.FRAMEBUFFER]=s;if(S===J.FRAMEBUFFER)E[J.DRAW_FRAMEBUFFER]=s;return!0}return!1}function d0(S,s){let c=F,W0=!1;if(S){if(c=q.get(s),c===void 0)c=[],q.set(s,c);let Z0=S.textures;if(c.length!==Z0.length||c[0]!==J.COLOR_ATTACHMENT0){for(let E0=0,S0=Z0.length;E0<S0;E0++)c[E0]=J.COLOR_ATTACHMENT0+E0;c.length=Z0.length,W0=!0}}else if(c[0]!==J.BACK)c[0]=J.BACK,W0=!0;if(W0)J.drawBuffers(c)}function B8(S){if(M!==S)return J.useProgram(S),M=S,!0;return!1}let $8={[WJ]:J.FUNC_ADD,[SY]:J.FUNC_SUBTRACT,[jY]:J.FUNC_REVERSE_SUBTRACT};$8[vY]=J.MIN,$8[yY]=J.MAX;let w8={[fY]:J.ZERO,[hY]:J.ONE,[bY]:J.SRC_COLOR,[gY]:J.SRC_ALPHA,[cY]:J.SRC_ALPHA_SATURATE,[dY]:J.DST_COLOR,[mY]:J.DST_ALPHA,[xY]:J.ONE_MINUS_SRC_COLOR,[pY]:J.ONE_MINUS_SRC_ALPHA,[uY]:J.ONE_MINUS_DST_COLOR,[lY]:J.ONE_MINUS_DST_ALPHA,[nY]:J.CONSTANT_COLOR,[sY]:J.ONE_MINUS_CONSTANT_COLOR,[iY]:J.CONSTANT_ALPHA,[oY]:J.ONE_MINUS_CONSTANT_ALPHA};function S8(S,s,c,W0,Z0,E0,S0,w0,F0,j0){if(S===M9){if(O===!0)U8(J.BLEND),O=!1;return}if(O===!1)P0(J.BLEND),O=!0;if(S!==TY){if(S!==R||j0!==b){if(V!==WJ||P!==WJ)J.blendEquation(J.FUNC_ADD),V=WJ,P=WJ;if(j0)switch(S){case rJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case V9:J.blendFunc(J.ONE,J.ONE);break;case sW:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case iW:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:b0("WebGLState: Invalid blending: ",S);break}else switch(S){case rJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case V9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case sW:b0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iW:b0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:b0("WebGLState: Invalid blending: ",S);break}C=null,B=null,z=null,L=null,_.set(0,0,0),w=0,R=S,b=j0}return}if(Z0=Z0||s,E0=E0||c,S0=S0||W0,s!==V||Z0!==P)J.blendEquationSeparate($8[s],$8[Z0]),V=s,P=Z0;if(c!==C||W0!==B||E0!==z||S0!==L)J.blendFuncSeparate(w8[c],w8[W0],w8[E0],w8[S0]),C=c,B=W0,z=E0,L=S0;if(w0.equals(_)===!1||F0!==w)J.blendColor(w0.r,w0.g,w0.b,F0),_.copy(w0),w=F0;R=S,b=!1}function O7(S,s){S.side===I8?U8(J.CULL_FACE):P0(J.CULL_FACE);let c=S.side===W7;if(s)c=!c;C7(c),S.blending===rJ&&S.transparent===!1?S8(M9):S8(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),H.setFunc(S.depthFunc),H.setTest(S.depthTest),H.setMask(S.depthWrite),K.setMask(S.colorWrite);let W0=S.stencilWrite;if(Y.setTest(W0),W0)Y.setMask(S.stencilWriteMask),Y.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),Y.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass);R7(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?P0(J.SAMPLE_ALPHA_TO_COVERAGE):U8(J.SAMPLE_ALPHA_TO_COVERAGE)}function C7(S){if(j!==S){if(S)J.frontFace(J.CW);else J.frontFace(J.CCW);j=S}}function j8(S){if(S!==IY){if(P0(J.CULL_FACE),S!==p)if(S===nW)J.cullFace(J.BACK);else if(S===AY)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else U8(J.CULL_FACE);p=S}function o8(S){if(S!==o){if(x)J.lineWidth(S);o=S}}function R7(S,s,c){if(S){if(P0(J.POLYGON_OFFSET_FILL),T!==s||l!==c){if(T=s,l=c,H.getReversed())s=-s,c=-c;J.polygonOffset(s,c)}}else U8(J.POLYGON_OFFSET_FILL)}function L7(S){if(S)P0(J.SCISSOR_TEST);else U8(J.SCISSOR_TEST)}function m7(S){if(S===void 0)S=J.TEXTURE0+a-1;if(r!==S)J.activeTexture(S),r=S}function y(S,s,c){if(c===void 0)if(r===null)c=J.TEXTURE0+a-1;else c=r;let W0=Q0[c];if(W0===void 0)W0={type:void 0,texture:void 0},Q0[c]=W0;if(W0.type!==S||W0.texture!==s){if(r!==c)J.activeTexture(c),r=c;J.bindTexture(S,s||y0[S]),W0.type=S,W0.texture=s}}function l7(){let S=Q0[r];if(S!==void 0&&S.type!==void 0)J.bindTexture(S.type,null),S.type=void 0,S.texture=void 0}function G8(){try{J.compressedTexImage2D(...arguments)}catch(S){b0("WebGLState:",S)}}function l8(){try{J.compressedTexImage3D(...arguments)}catch(S){b0("WebGLState:",S)}}function N0(){try{J.texSubImage2D(...arguments)}catch(S){b0("WebGLState:",S)}}function M8(){try{J.texSubImage3D(...arguments)}catch(S){b0("WebGLState:",S)}}function f0(){try{J.compressedTexSubImage2D(...arguments)}catch(S){b0("WebGLState:",S)}}function p0(){try{J.compressedTexSubImage3D(...arguments)}catch(S){b0("WebGLState:",S)}}function a8(){try{J.texStorage2D(...arguments)}catch(S){b0("WebGLState:",S)}}function I(){try{J.texStorage3D(...arguments)}catch(S){b0("WebGLState:",S)}}function D(){try{J.texImage2D(...arguments)}catch(S){b0("WebGLState:",S)}}function f(){try{J.texImage3D(...arguments)}catch(S){b0("WebGLState:",S)}}function e(S){if(N[S]!==void 0)return N[S];else return J.getParameter(S)}function t(S,s){if(N[S]!==s)J.pixelStorei(S,s),N[S]=s}function H0(S){if($0.equals(S)===!1)J.scissor(S.x,S.y,S.z,S.w),$0.copy(S)}function U0(S){if(C0.equals(S)===!1)J.viewport(S.x,S.y,S.z,S.w),C0.copy(S)}function d(S,s){let c=U.get(s);if(c===void 0)c=new WeakMap,U.set(s,c);let W0=c.get(S);if(W0===void 0)W0=J.getUniformBlockIndex(s,S.name),J.uniformBlockBinding(s,W0,W0),c.set(S,W0)}function i(S,s,c){let Z0=U.get(s).get(S);if(X[Z0]!==c)J.bindBufferBase(J.UNIFORM_BUFFER,Z0,c),X[Z0]=c}function Y0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},N={},r=null,Q0={},E={},X={},q=new WeakMap,F=[],M=null,O=!1,R=null,V=null,C=null,B=null,P=null,z=null,L=null,_=new z0(0,0,0),w=0,b=!1,j=null,p=null,o=null,T=null,l=null,$0.set(0,0,J.canvas.width,J.canvas.height),C0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:P0,disable:U8,bindFramebuffer:t0,drawBuffers:d0,useProgram:B8,setBlending:S8,setMaterial:O7,setFlipSided:C7,setCullFace:j8,setLineWidth:o8,setPolygonOffset:R7,setScissorTest:L7,activeTexture:m7,bindTexture:y,unbindTexture:l7,compressedTexImage2D:G8,compressedTexImage3D:l8,texImage2D:D,texImage3D:f,pixelStorei:t,getParameter:e,updateUBOMapping:d,uniformBlockBinding:i,texStorage2D:a8,texStorage3D:I,texSubImage2D:N0,texSubImage3D:M8,compressedTexSubImage2D:f0,compressedTexSubImage3D:p0,scissor:H0,viewport:U0,reset:Y0}}function OF(J,Q,$,W,Z,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new L0,G=new WeakMap,N=new Set,E,q=new WeakMap,F=new Set,M=new FinalizationRegistry((I)=>F.delete(I)),O=!1;try{O=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function R(I,D){return O?new OffscreenCanvas(I,D):e9("canvas")}function V(I,D,f){let e=1,t=a8(I);if(t.width>f||t.height>f)e=f/Math.max(t.width,t.height);if(e<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let H0=Math.floor(e*t.width),U0=Math.floor(e*t.height);if(E===void 0)E=R(H0,U0);let d=D?R(H0,U0):E;return d.width=H0,d.height=U0,d.getContext("2d").drawImage(I,0,0,H0,U0),A0("WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+H0+"x"+U0+")."),d}else{if("data"in I)A0("WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+").");return I}return I}function C(I){return I.generateMipmaps}function B(I){J.generateMipmap(I)}function P(I){if(I.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function z(I,D,f,e,t,H0=!1){if(I!==null){if(J[I]!==void 0)return J[I];A0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let U0;if(e){if(U0=Q.get("EXT_texture_norm16"),!U0)A0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let d=D;if(D===J.RED){if(f===J.FLOAT)d=J.R32F;if(f===J.HALF_FLOAT)d=J.R16F;if(f===J.UNSIGNED_BYTE)d=J.R8;if(f===J.UNSIGNED_SHORT&&U0)d=U0.R16_EXT;if(f===J.SHORT&&U0)d=U0.R16_SNORM_EXT}if(D===J.RED_INTEGER){if(f===J.UNSIGNED_BYTE)d=J.R8UI;if(f===J.UNSIGNED_SHORT)d=J.R16UI;if(f===J.UNSIGNED_INT)d=J.R32UI;if(f===J.BYTE)d=J.R8I;if(f===J.SHORT)d=J.R16I;if(f===J.INT)d=J.R32I}if(D===J.RG){if(f===J.FLOAT)d=J.RG32F;if(f===J.HALF_FLOAT)d=J.RG16F;if(f===J.UNSIGNED_BYTE)d=J.RG8;if(f===J.UNSIGNED_SHORT&&U0)d=U0.RG16_EXT;if(f===J.SHORT&&U0)d=U0.RG16_SNORM_EXT}if(D===J.RG_INTEGER){if(f===J.UNSIGNED_BYTE)d=J.RG8UI;if(f===J.UNSIGNED_SHORT)d=J.RG16UI;if(f===J.UNSIGNED_INT)d=J.RG32UI;if(f===J.BYTE)d=J.RG8I;if(f===J.SHORT)d=J.RG16I;if(f===J.INT)d=J.RG32I}if(D===J.RGB_INTEGER){if(f===J.UNSIGNED_BYTE)d=J.RGB8UI;if(f===J.UNSIGNED_SHORT)d=J.RGB16UI;if(f===J.UNSIGNED_INT)d=J.RGB32UI;if(f===J.BYTE)d=J.RGB8I;if(f===J.SHORT)d=J.RGB16I;if(f===J.INT)d=J.RGB32I}if(D===J.RGBA_INTEGER){if(f===J.UNSIGNED_BYTE)d=J.RGBA8UI;if(f===J.UNSIGNED_SHORT)d=J.RGBA16UI;if(f===J.UNSIGNED_INT)d=J.RGBA32UI;if(f===J.BYTE)d=J.RGBA8I;if(f===J.SHORT)d=J.RGBA16I;if(f===J.INT)d=J.RGBA32I}if(D===J.RGB){if(f===J.UNSIGNED_SHORT&&U0)d=U0.RGB16_EXT;if(f===J.SHORT&&U0)d=U0.RGB16_SNORM_EXT;if(f===J.UNSIGNED_INT_5_9_9_9_REV)d=J.RGB9_E5;if(f===J.UNSIGNED_INT_10F_11F_11F_REV)d=J.R11F_G11F_B10F}if(D===J.RGBA){let i=H0?lZ:i0.getTransfer(t);if(f===J.FLOAT)d=J.RGBA32F;if(f===J.HALF_FLOAT)d=J.RGBA16F;if(f===J.UNSIGNED_BYTE)d=i===L8?J.SRGB8_ALPHA8:J.RGBA8;if(f===J.UNSIGNED_SHORT&&U0)d=U0.RGBA16_EXT;if(f===J.SHORT&&U0)d=U0.RGBA16_SNORM_EXT;if(f===J.UNSIGNED_SHORT_4_4_4_4)d=J.RGBA4;if(f===J.UNSIGNED_SHORT_5_5_5_1)d=J.RGB5_A1}if(d===J.R16F||d===J.R32F||d===J.RG16F||d===J.RG32F||d===J.RGBA16F||d===J.RGBA32F)Q.get("EXT_color_buffer_float");return d}function L(I,D){let f;if(I){if(D===null||D===u6||D===B9)f=J.DEPTH24_STENCIL8;else if(D===C6)f=J.DEPTH32F_STENCIL8;else if(D===eJ)f=J.DEPTH24_STENCIL8,A0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(D===null||D===u6||D===B9)f=J.DEPTH_COMPONENT24;else if(D===C6)f=J.DEPTH_COMPONENT32F;else if(D===eJ)f=J.DEPTH_COMPONENT16;return f}function _(I,D){if(C(I)===!0||I.isFramebufferTexture&&I.minFilter!==s7&&I.minFilter!==Z7)return Math.log2(Math.max(D.width,D.height))+1;else if(I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return D.mipmaps.length;else return 1}function w(I){let D=new WeakRef(I);W.get(I).__ref=D,F.add(D),M.register(I,D,D)}function b(I){let D=W.get(I).__ref;if(D===void 0)return;F.delete(D),M.unregister(D)}function j(I){o(I.target)}function p(I){T(I.target)}function o(I){if(I.removeEventListener("dispose",j),b(I),a(I),I.isVideoTexture)G.delete(I);if(I.isHTMLTexture)N.delete(I)}function T(I){I.removeEventListener("dispose",p),b(I),K0(I)}function l(){for(let I of F){let D=I.deref();if(D===void 0)continue;if(D.isRenderTarget===!0)T(D);else o(D)}F.clear(),N.clear()}function a(I){let D=W.get(I);if(D.__webglInit===void 0)return;let f=I.source,e=q.get(f);if(e){let t=e[D.__cacheKey];if(t.usedTimes--,t.usedTimes===0)x(I);if(Object.keys(e).length===0)q.delete(f)}W.remove(I)}function x(I){let D=W.get(I);J.deleteTexture(D.__webglTexture);let f=I.source,e=q.get(f);delete e[D.__cacheKey],H.memory.textures--}function K0(I){let D=W.get(I);if(D.__depthDisposeCallback)D.__depthDisposeCallback();let f=I.depthTexture;if(f&&f.renderTarget===I)o(f);if(I.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(D.__webglFramebuffer[t]))for(let H0=0;H0<D.__webglFramebuffer[t].length;H0++)J.deleteFramebuffer(D.__webglFramebuffer[t][H0]);else J.deleteFramebuffer(D.__webglFramebuffer[t]);if(D.__webglDepthbuffer)J.deleteRenderbuffer(D.__webglDepthbuffer[t])}else{if(Array.isArray(D.__webglFramebuffer))for(let t=0;t<D.__webglFramebuffer.length;t++)J.deleteFramebuffer(D.__webglFramebuffer[t]);else J.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer)J.deleteRenderbuffer(D.__webglDepthbuffer);if(D.__webglMultisampledFramebuffer)J.deleteFramebuffer(D.__webglMultisampledFramebuffer);if(D.__webglColorRenderbuffer){for(let t=0;t<D.__webglColorRenderbuffer.length;t++)if(D.__webglColorRenderbuffer[t])J.deleteRenderbuffer(D.__webglColorRenderbuffer[t])}if(D.__webglDepthRenderbuffer)J.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let e=I.textures;for(let t=0,H0=e.length;t<H0;t++){let U0=W.get(e[t]);if(U0.__webglTexture)J.deleteTexture(U0.__webglTexture),H.memory.textures--;W.remove(e[t])}W.remove(I)}let u=0;function r(){u=0}function Q0(){return u}function D0(I){u=I}function n(){let I=u;if(I>=Z.maxTextures)A0("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+Z.maxTextures);return u+=1,I}function $0(I){let D=[];return D.push(I.wrapS),D.push(I.wrapT),D.push(I.wrapR||0),D.push(I.magFilter),D.push(I.minFilter),D.push(I.anisotropy),D.push(I.internalFormat),D.push(I.format),D.push(I.type),D.push(I.generateMipmaps),D.push(I.mipmapsAutoUpdate),D.push(I.premultiplyAlpha),D.push(I.flipY),D.push(I.unpackAlignment),D.push(I.colorSpace),D.join()}function C0(I,D){let f=W.get(I);if(I.isVideoTexture)f0(I);if(I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&f.__version!==I.version){let e=I.image;if(e===null)A0("WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)A0("WebGLRenderer: Texture marked for update but image is incomplete");else{O7(f,I,D);return}}else if(I.isExternalTexture)f.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,f.__webglTexture,J.TEXTURE0+D)}function v0(I,D){let f=W.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&f.__version!==I.version){O7(f,I,D);return}else if(I.isExternalTexture)f.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,f.__webglTexture,J.TEXTURE0+D)}function y0(I,D){let f=W.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&f.__version!==I.version){O7(f,I,D);return}$.bindTexture(J.TEXTURE_3D,f.__webglTexture,J.TEXTURE0+D)}function P0(I,D){let f=W.get(I);if(I.version>0&&f.__version!==I.version){C7(f,I,D);return}$.bindTexture(J.TEXTURE_CUBE_MAP,f.__webglTexture,J.TEXTURE0+D)}let U8={[d6]:J.REPEAT,[HJ]:J.CLAMP_TO_EDGE,[E$]:J.MIRRORED_REPEAT},t0={[s7]:J.NEAREST,[N$]:J.NEAREST_MIPMAP_NEAREST,[D9]:J.NEAREST_MIPMAP_LINEAR,[Z7]:J.LINEAR,[YJ]:J.LINEAR_MIPMAP_NEAREST,[i7]:J.LINEAR_MIPMAP_LINEAR},d0={[FX]:J.NEVER,[cZ]:J.ALWAYS,[OX]:J.LESS,[dZ]:J.LEQUAL,[RX]:J.EQUAL,[uZ]:J.GEQUAL,[LX]:J.GREATER,[MX]:J.NOTEQUAL};function B8(I,D){if(D.type===C6&&Q.has("OES_texture_float_linear")===!1&&(D.magFilter===Z7||D.magFilter===YJ||D.magFilter===D9||D.magFilter===i7||D.minFilter===Z7||D.minFilter===YJ||D.minFilter===D9||D.minFilter===i7))A0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(I,J.TEXTURE_WRAP_S,U8[D.wrapS]),J.texParameteri(I,J.TEXTURE_WRAP_T,U8[D.wrapT]),I===J.TEXTURE_3D||I===J.TEXTURE_2D_ARRAY)J.texParameteri(I,J.TEXTURE_WRAP_R,U8[D.wrapR]);if(J.texParameteri(I,J.TEXTURE_MAG_FILTER,t0[D.magFilter]),J.texParameteri(I,J.TEXTURE_MIN_FILTER,t0[D.minFilter]),D.compareFunction)J.texParameteri(I,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(I,J.TEXTURE_COMPARE_FUNC,d0[D.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===s7)return;if(D.minFilter!==D9&&D.minFilter!==i7)return;if(D.type===C6&&Q.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||W.get(D).__currentAnisotropy){let f=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(I,f.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,Z.getMaxAnisotropy())),W.get(D).__currentAnisotropy=D.anisotropy}}}function $8(I,D){let f=!1;if(I.__webglInit===void 0)I.__webglInit=!0,D.addEventListener("dispose",j),w(D);let e=D.source,t=q.get(e);if(t===void 0)t={},q.set(e,t);let H0=$0(D);if(H0!==I.__cacheKey){if(t[H0]===void 0)t[H0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,f=!0;t[H0].usedTimes++;let U0=t[I.__cacheKey];if(U0!==void 0){if(t[I.__cacheKey].usedTimes--,U0.usedTimes===0)x(D)}I.__cacheKey=H0,I.__webglTexture=t[H0].texture}return f}function w8(I,D,f){return Math.floor(Math.floor(I/f)/D)}function S8(I,D,f,e){let H0=I.updateRanges;if(H0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,D.width,D.height,f,e,D.data);else{H0.sort((S,s)=>S.start-s.start);let U0=0;for(let S=1;S<H0.length;S++){let s=H0[U0],c=H0[S],W0=s.start+s.count,Z0=w8(c.start,D.width,4),E0=w8(s.start,D.width,4);if(c.start<=W0+1&&Z0===E0&&w8(c.start+c.count-1,D.width,4)===Z0)s.count=Math.max(s.count,c.start+c.count-s.start);else++U0,H0[U0]=c}H0.length=U0+1;let d=$.getParameter(J.UNPACK_ROW_LENGTH),i=$.getParameter(J.UNPACK_SKIP_PIXELS),Y0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,D.width);for(let S=0,s=H0.length;S<s;S++){let c=H0[S],W0=Math.floor(c.start/4),Z0=Math.ceil(c.count/4),E0=W0%D.width,S0=Math.floor(W0/D.width),w0=Z0,F0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,E0),$.pixelStorei(J.UNPACK_SKIP_ROWS,S0),$.texSubImage2D(J.TEXTURE_2D,0,E0,S0,w0,1,f,e,D.data)}I.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,d),$.pixelStorei(J.UNPACK_SKIP_PIXELS,i),$.pixelStorei(J.UNPACK_SKIP_ROWS,Y0)}}function O7(I,D,f){let e=J.TEXTURE_2D;if(D.isDataArrayTexture||D.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(D.isData3DTexture)e=J.TEXTURE_3D;let t=$8(I,D),H0=D.source;$.bindTexture(e,I.__webglTexture,J.TEXTURE0+f);let U0=W.get(H0);if(H0.version!==U0.__version||t===!0){if($.activeTexture(J.TEXTURE0+f),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let F0=i0.getPrimaries(i0.workingColorSpace),j0=D.colorSpace===_9?null:i0.getPrimaries(D.colorSpace),u0=D.colorSpace===_9||F0===j0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,D.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,u0)}$.pixelStorei(J.UNPACK_ALIGNMENT,D.unpackAlignment);let i=V(D.image,!1,Z.maxTextureSize);i=p0(D,i);let Y0=K.convert(D.format,D.colorSpace),S=K.convert(D.type),s=z(D.internalFormat,Y0,S,D.normalized,D.colorSpace,D.isVideoTexture);B8(e,D);let c,W0=D.mipmaps,Z0=D.isVideoTexture!==!0,E0=U0.__version===void 0||t===!0,S0=H0.dataReady,w0=_(D,i);if(D.isDepthTexture){if(s=L(D.format===c6,D.type),E0)if(Z0)$.texStorage2D(J.TEXTURE_2D,1,s,i.width,i.height);else $.texImage2D(J.TEXTURE_2D,0,s,i.width,i.height,0,Y0,S,null)}else if(D.isDataTexture)if(W0.length>0){if(Z0&&E0)$.texStorage2D(J.TEXTURE_2D,w0,s,W0[0].width,W0[0].height);for(let F0=0,j0=W0.length;F0<j0;F0++)if(c=W0[F0],Z0){if(S0)$.texSubImage2D(J.TEXTURE_2D,F0,0,0,c.width,c.height,Y0,S,c.data)}else $.texImage2D(J.TEXTURE_2D,F0,s,c.width,c.height,0,Y0,S,c.data);D.generateMipmaps=!1}else if(Z0){if(E0)$.texStorage2D(J.TEXTURE_2D,w0,s,i.width,i.height);if(S0)S8(D,i,Y0,S)}else $.texImage2D(J.TEXTURE_2D,0,s,i.width,i.height,0,Y0,S,i.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){if(Z0&&E0)$.texStorage3D(J.TEXTURE_2D_ARRAY,w0,s,W0[0].width,W0[0].height,i.depth);for(let F0=0,j0=W0.length;F0<j0;F0++)if(c=W0[F0],D.format!==P6)if(Y0!==null)if(Z0){if(S0)if(D.layerUpdates.size>0){let u0=CK(c.width,c.height,D.format,D.type);for(let O0 of D.layerUpdates){let E8=c.data.subarray(O0*u0/c.data.BYTES_PER_ELEMENT,(O0+1)*u0/c.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,O0,c.width,c.height,1,Y0,E8)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,0,c.width,c.height,i.depth,Y0,c.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,F0,s,c.width,c.height,i.depth,0,c.data,0,0);else A0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Z0){if(S0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,0,c.width,c.height,i.depth,Y0,S,c.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,F0,s,c.width,c.height,i.depth,0,Y0,S,c.data);if(D.layerUpdates.size>0)D.clearLayerUpdates()}else{if(Z0&&E0)$.texStorage2D(J.TEXTURE_2D,w0,s,W0[0].width,W0[0].height);for(let F0=0,j0=W0.length;F0<j0;F0++)if(c=W0[F0],D.format!==P6)if(Y0!==null)if(Z0){if(S0)$.compressedTexSubImage2D(J.TEXTURE_2D,F0,0,0,c.width,c.height,Y0,c.data)}else $.compressedTexImage2D(J.TEXTURE_2D,F0,s,c.width,c.height,0,c.data);else A0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Z0){if(S0)$.texSubImage2D(J.TEXTURE_2D,F0,0,0,c.width,c.height,Y0,S,c.data)}else $.texImage2D(J.TEXTURE_2D,F0,s,c.width,c.height,0,Y0,S,c.data)}else if(D.isDataArrayTexture)if(Z0){if(E0)$.texStorage3D(J.TEXTURE_2D_ARRAY,w0,s,i.width,i.height,i.depth);if(S0)if(D.layerUpdates.size>0){let F0=CK(i.width,i.height,D.format,D.type);for(let j0 of D.layerUpdates){let u0=i.data.subarray(j0*F0/i.data.BYTES_PER_ELEMENT,(j0+1)*F0/i.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,j0,i.width,i.height,1,Y0,S,u0)}D.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,i.width,i.height,i.depth,Y0,S,i.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,s,i.width,i.height,i.depth,0,Y0,S,i.data);else if(D.isData3DTexture)if(Z0){if(E0)$.texStorage3D(J.TEXTURE_3D,w0,s,i.width,i.height,i.depth);if(S0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,i.width,i.height,i.depth,Y0,S,i.data)}else $.texImage3D(J.TEXTURE_3D,0,s,i.width,i.height,i.depth,0,Y0,S,i.data);else if(D.isFramebufferTexture){if(E0)if(Z0)$.texStorage2D(J.TEXTURE_2D,w0,s,i.width,i.height);else{let{width:F0,height:j0}=i;for(let u0=0;u0<w0;u0++)$.texImage2D(J.TEXTURE_2D,u0,s,F0,j0,0,Y0,S,null),F0>>=1,j0>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in J){let F0=J.canvas;if(!F0.hasAttribute("layoutsubtree"))F0.setAttribute("layoutsubtree","true");if(i.parentNode!==F0){F0.appendChild(i),N.add(D),F0.onpaint=(j0)=>{let u0=j0.changedElements;for(let O0 of N)if(u0.includes(O0.image))O0.needsUpdate=!0},F0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,i);else{let{RGBA:u0,RGBA:O0,UNSIGNED_BYTE:E8}=J;J.texElementImage2D(J.TEXTURE_2D,0,u0,O0,E8,i)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(W0.length>0){if(Z0&&E0){let F0=a8(W0[0]);$.texStorage2D(J.TEXTURE_2D,w0,s,F0.width,F0.height)}for(let F0=0,j0=W0.length;F0<j0;F0++)if(c=W0[F0],Z0){if(S0)$.texSubImage2D(J.TEXTURE_2D,F0,0,0,Y0,S,c)}else $.texImage2D(J.TEXTURE_2D,F0,s,Y0,S,c);D.generateMipmaps=!1}else if(Z0){if(E0){let F0=a8(i);$.texStorage2D(J.TEXTURE_2D,w0,s,F0.width,F0.height)}if(S0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,Y0,S,i)}else $.texImage2D(J.TEXTURE_2D,0,s,Y0,S,i);if(C(D)&&D.mipmapsAutoUpdate===!0)B(e);if(U0.__version=H0.version,D.onUpdate)D.onUpdate(D)}I.__version=D.version}function C7(I,D,f){if(D.image.length!==6)return;let e=$8(I,D),t=D.source;$.bindTexture(J.TEXTURE_CUBE_MAP,I.__webglTexture,J.TEXTURE0+f);let H0=W.get(t);if(t.version!==H0.__version||e===!0){$.activeTexture(J.TEXTURE0+f);let U0=i0.getPrimaries(i0.workingColorSpace),d=D.colorSpace===_9?null:i0.getPrimaries(D.colorSpace),i=D.colorSpace===_9||U0===d?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,D.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,D.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,i);let Y0=D.isCompressedTexture||D.image[0].isCompressedTexture,S=D.image[0]&&D.image[0].isDataTexture,s=[];for(let O0=0;O0<6;O0++){if(!Y0&&!S)s[O0]=V(D.image[O0],!0,Z.maxCubemapSize);else s[O0]=S?D.image[O0].image:D.image[O0];s[O0]=p0(D,s[O0])}let c=s[0],W0=K.convert(D.format,D.colorSpace),Z0=K.convert(D.type),E0=z(D.internalFormat,W0,Z0,D.normalized,D.colorSpace),S0=D.isVideoTexture!==!0,w0=H0.__version===void 0||e===!0,F0=t.dataReady,j0=_(D,c);B8(J.TEXTURE_CUBE_MAP,D);let u0;if(D.isDepthTexture){if(E0=L(D.format===c6,D.type),w0)if(S0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,E0,c.width,c.height);else for(let O0=0;O0<6;O0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,E0,c.width,c.height,0,W0,Z0,null)}else if(Y0){if(S0&&w0)$.texStorage2D(J.TEXTURE_CUBE_MAP,j0,E0,c.width,c.height);for(let O0=0;O0<6;O0++){u0=s[O0].mipmaps;for(let E8=0;E8<u0.length;E8++){let d8=u0[E8];if(D.format!==P6)if(W0!==null)if(S0){if(F0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,E8,0,0,d8.width,d8.height,W0,d8.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,E8,E0,d8.width,d8.height,0,d8.data);else A0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(S0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,E8,0,0,d8.width,d8.height,W0,Z0,d8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,E8,E0,d8.width,d8.height,0,W0,Z0,d8.data)}}}else{if(u0=D.mipmaps,S0&&w0){if(u0.length>0)j0++;let O0=a8(s[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,j0,E0,O0.width,O0.height)}for(let O0=0;O0<6;O0++)if(S){if(S0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,0,0,s[O0].width,s[O0].height,W0,Z0,s[O0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,E0,s[O0].width,s[O0].height,0,W0,Z0,s[O0].data);for(let E8=0;E8<u0.length;E8++){let F6=u0[E8].image[O0].image;if(S0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,E8+1,0,0,F6.width,F6.height,W0,Z0,F6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,E8+1,E0,F6.width,F6.height,0,W0,Z0,F6.data)}}else{if(S0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,0,0,W0,Z0,s[O0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,E0,W0,Z0,s[O0]);for(let E8=0;E8<u0.length;E8++){let d8=u0[E8];if(S0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,E8+1,0,0,W0,Z0,d8.image[O0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,E8+1,E0,W0,Z0,d8.image[O0])}}}if(C(D)&&D.mipmapsAutoUpdate===!0)B(J.TEXTURE_CUBE_MAP);if(H0.__version=t.version,D.onUpdate)D.onUpdate(D)}I.__version=D.version}function j8(I,D,f,e,t,H0){let U0=K.convert(f.format,f.colorSpace),d=K.convert(f.type),i=z(f.internalFormat,U0,d,f.normalized,f.colorSpace),Y0=W.get(D),S=W.get(f);if(S.__renderTarget=D,!Y0.__hasExternalTextures){let s=Math.max(1,D.width>>H0),c=Math.max(1,D.height>>H0);if(t===J.TEXTURE_3D||t===J.TEXTURE_2D_ARRAY)$.texImage3D(t,H0,i,s,c,D.depth,0,U0,d,null);else $.texImage2D(t,H0,i,s,c,0,U0,d,null)}if($.bindFramebuffer(J.FRAMEBUFFER,I),M8(D))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,t,S.__webglTexture,0,N0(D));else if(t===J.TEXTURE_2D||t>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&t<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,t,S.__webglTexture,H0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function o8(I,D,f){if(J.bindRenderbuffer(J.RENDERBUFFER,I),D.depthBuffer){let e=D.depthTexture,t=e&&e.isDepthTexture?e.type:null,H0=L(D.stencilBuffer,t),U0=D.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(M8(D))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,N0(D),H0,D.width,D.height);else if(f)J.renderbufferStorageMultisample(J.RENDERBUFFER,N0(D),H0,D.width,D.height);else J.renderbufferStorage(J.RENDERBUFFER,H0,D.width,D.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,U0,J.RENDERBUFFER,I)}else{let e=D.textures;for(let t=0;t<e.length;t++){let H0=e[t],U0=K.convert(H0.format,H0.colorSpace),d=K.convert(H0.type),i=z(H0.internalFormat,U0,d,H0.normalized,H0.colorSpace);if(M8(D))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,N0(D),i,D.width,D.height);else if(f)J.renderbufferStorageMultisample(J.RENDERBUFFER,N0(D),i,D.width,D.height);else J.renderbufferStorage(J.RENDERBUFFER,i,D.width,D.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function R7(I,D,f){let e=D.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,I),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let t=W.get(D.depthTexture);t.__renderTarget=D;let H0=e?D.depthTexture.image[0]:D.depthTexture.image;if(!t.__webglTexture||H0.width!==D.width||H0.height!==D.height)H0.width=D.width,H0.height=D.height,D.depthTexture.needsUpdate=!0;if(e)P0(D.depthTexture,0);else C0(D.depthTexture,0);let U0=t.__webglTexture,d=N0(D),i=e?J.TEXTURE_CUBE_MAP_POSITIVE_X+f:J.TEXTURE_2D,Y0=D.depthTexture.format===c6?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(D.depthTexture.format===XJ)if(M8(D))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Y0,i,U0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,Y0,i,U0,0);else if(D.depthTexture.format===c6)if(M8(D))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Y0,i,U0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,Y0,i,U0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function L7(I){let D=W.get(I),f=I.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==I.depthTexture){let e=I.depthTexture;if(D.__depthDisposeCallback)D.__depthDisposeCallback();if(e){let t=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,e.removeEventListener("dispose",t)};e.addEventListener("dispose",t),D.__depthDisposeCallback=t}D.__boundDepthTexture=e}if(I.depthTexture&&!D.__autoAllocateDepthBuffer)if(f)for(let e=0;e<6;e++)R7(D.__webglFramebuffer[e],I,e);else if(I.texture.mipmaps.length>0)R7(D.__webglFramebuffer[0],I,0);else R7(D.__webglFramebuffer,I,0);else if(f){D.__webglDepthbuffer=[];for(let e=0;e<6;e++)if($.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer[e]),D.__webglDepthbuffer[e]===void 0)D.__webglDepthbuffer[e]=J.createRenderbuffer(),o8(D.__webglDepthbuffer[e],I,!1);else{let t=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=D.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,H0)}}else{if(I.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer);if(D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=J.createRenderbuffer(),o8(D.__webglDepthbuffer,I,!1);else{let t=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,H0=D.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,H0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,H0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function m7(I,D,f){let e=W.get(I);if(D!==void 0)j8(e.__webglFramebuffer,I,I.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(f!==void 0)L7(I)}function y(I){let D=I.texture,f=W.get(I),e=W.get(D);I.addEventListener("dispose",p),w(I);let t=I.textures,H0=I.isWebGLCubeRenderTarget===!0,U0=t.length>1;if(!U0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=D.version,H.memory.textures++}if(H0){f.__webglFramebuffer=[];for(let d=0;d<6;d++)if(D.mipmaps.length>0){f.__webglFramebuffer[d]=[];for(let i=0;i<D.mipmaps.length;i++)f.__webglFramebuffer[d][i]=J.createFramebuffer()}else f.__webglFramebuffer[d]=J.createFramebuffer()}else{if(D.mipmaps.length>0){f.__webglFramebuffer=[];for(let d=0;d<D.mipmaps.length;d++)f.__webglFramebuffer[d]=J.createFramebuffer()}else f.__webglFramebuffer=J.createFramebuffer();if(U0)for(let d=0,i=t.length;d<i;d++){let Y0=W.get(t[d]);if(Y0.__webglTexture===void 0)Y0.__webglTexture=J.createTexture(),H.memory.textures++}if(I.samples>0&&M8(I)===!1){f.__webglMultisampledFramebuffer=J.createFramebuffer(),f.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,f.__webglMultisampledFramebuffer);for(let d=0;d<t.length;d++){let i=t[d];f.__webglColorRenderbuffer[d]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,f.__webglColorRenderbuffer[d]);let Y0=K.convert(i.format,i.colorSpace),S=K.convert(i.type),s=z(i.internalFormat,Y0,S,i.normalized,i.colorSpace,I.isXRRenderTarget===!0),c=N0(I);J.renderbufferStorageMultisample(J.RENDERBUFFER,c,s,I.width,I.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+d,J.RENDERBUFFER,f.__webglColorRenderbuffer[d])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),I.depthBuffer)f.__webglDepthRenderbuffer=J.createRenderbuffer(),o8(f.__webglDepthRenderbuffer,I,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(H0){$.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),B8(J.TEXTURE_CUBE_MAP,D);for(let d=0;d<6;d++)if(D.mipmaps.length>0)for(let i=0;i<D.mipmaps.length;i++)j8(f.__webglFramebuffer[d][i],I,D,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,i);else j8(f.__webglFramebuffer[d],I,D,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,0);if(C(D))B(J.TEXTURE_CUBE_MAP);else if(D.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,D.mipmaps.length-1);$.unbindTexture()}else if(U0){for(let d=0,i=t.length;d<i;d++){let Y0=t[d],S=W.get(Y0),s=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)s=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(s,S.__webglTexture),B8(s,Y0),j8(f.__webglFramebuffer,I,Y0,J.COLOR_ATTACHMENT0+d,s,0),C(Y0))B(s)}$.unbindTexture()}else{let d=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)d=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(d,e.__webglTexture),B8(d,D),D.mipmaps.length>0)for(let i=0;i<D.mipmaps.length;i++)j8(f.__webglFramebuffer[i],I,D,J.COLOR_ATTACHMENT0,d,i);else j8(f.__webglFramebuffer,I,D,J.COLOR_ATTACHMENT0,d,0);if(C(D))B(d);else if(D.mipmaps.length>0)J.texParameteri(d,J.TEXTURE_MAX_LEVEL,D.mipmaps.length-1);$.unbindTexture()}if(I.depthBuffer)L7(I)}function l7(I){let D=I.textures;for(let f=0,e=D.length;f<e;f++){let t=D[f];if(C(t)&&t.mipmapsAutoUpdate===!0){let H0=P(I),U0=W.get(t).__webglTexture;$.bindTexture(H0,U0),B(H0),$.unbindTexture()}}}let G8=[];function l8(I){if(I.samples>0){if(M8(I)===!1){let{textures:D,width:f,height:e}=I,t=J.COLOR_BUFFER_BIT,H0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=W.get(I),d=D.length>1;if(d)for(let Y0=0;Y0<D.length;Y0++)$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Y0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+Y0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,U0.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglFramebuffer);for(let Y0=0;Y0<D.length;Y0++){if(I.resolveDepthBuffer){if(I.depthBuffer)t|=J.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)t|=J.STENCIL_BUFFER_BIT}if(d){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,U0.__webglColorRenderbuffer[Y0]);let S=W.get(D[Y0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,S,0)}if(J.blitFramebuffer(0,0,f,e,0,0,f,e,t,J.NEAREST),X===!0){if(G8.length=0,G8.push(J.COLOR_ATTACHMENT0+Y0),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1)G8.push(H0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,G8)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),d)for(let Y0=0;Y0<D.length;Y0++){$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Y0,J.RENDERBUFFER,U0.__webglColorRenderbuffer[Y0]);let S=W.get(D[Y0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+Y0,J.TEXTURE_2D,S,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&X){let D=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[D])}}}function N0(I){return Math.min(Z.maxSamples,I.samples)}function M8(I){let D=W.get(I);return I.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function f0(I){let D=H.render.frame;if(G.get(I)!==D)G.set(I,D),I.update()}function p0(I,D){let{colorSpace:f,format:e,type:t}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return D;if(f!==A7&&f!==_9)if(i0.getTransfer(f)===L8){if(e!==P6||t!==o7)A0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else b0("WebGLTextures: Unsupported texture color space:",f);return D}function a8(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)U.width=I.naturalWidth||I.width,U.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)U.width=I.displayWidth,U.height=I.displayHeight;else U.width=I.width,U.height=I.height;return U}this.allocateTextureUnit=n,this.resetTextureUnits=r,this.getTextureUnits=Q0,this.setTextureUnits=D0,this.setTexture2D=C0,this.setTexture2DArray=v0,this.setTexture3D=y0,this.setTextureCube=P0,this.rebindTextures=m7,this.setupRenderTarget=y,this.updateRenderTargetMipmap=l7,this.updateMultisampleRenderTarget=l8,this.setupDepthRenderbuffer=L7,this.setupFrameBufferTexture=j8,this.useMultisampledRTT=M8,this.dispose=l}function RF(J,Q){function $(W,Z=_9){let K,H=i0.getTransfer(Z);if(W===o7)return J.UNSIGNED_BYTE;if(W===ZZ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===KZ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===XX)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===UX)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===HX)return J.BYTE;if(W===YX)return J.SHORT;if(W===eJ)return J.UNSIGNED_SHORT;if(W===WZ)return J.INT;if(W===u6)return J.UNSIGNED_INT;if(W===C6)return J.FLOAT;if(W===b7)return J.HALF_FLOAT;if(W===GX)return J.ALPHA;if(W===EX)return J.RGB;if(W===P6)return J.RGBA;if(W===XJ)return J.DEPTH_COMPONENT;if(W===c6)return J.DEPTH_STENCIL;if(W===NX)return J.RED;if(W===HZ)return J.RED_INTEGER;if(W===k9)return J.RG;if(W===YZ)return J.RG_INTEGER;if(W===XZ)return J.RGBA_INTEGER;if(W===q$||W===F$||W===O$||W===R$)if(H===L8)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(W===q$)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===F$)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===O$)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===R$)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(W===q$)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===F$)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===O$)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===R$)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===UZ||W===GZ||W===EZ||W===NZ)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(W===UZ)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===GZ)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===EZ)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===NZ)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===qZ||W===FZ||W===OZ||W===RZ||W===LZ||W===L$||W===MZ)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(W===qZ||W===FZ)return H===L8?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(W===OZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(W===RZ)return K.COMPRESSED_R11_EAC;if(W===LZ)return K.COMPRESSED_SIGNED_R11_EAC;if(W===L$)return K.COMPRESSED_RG11_EAC;if(W===MZ)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(W===VZ||W===DZ||W===BZ||W===kZ||W===_Z||W===CZ||W===PZ||W===zZ||W===IZ||W===AZ||W===wZ||W===TZ||W===SZ||W===jZ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(W===VZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===DZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===BZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===kZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===_Z)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===CZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===PZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===zZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===IZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===AZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===wZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===TZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===SZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===jZ)return H===L8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===vZ||W===yZ||W===fZ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(W===vZ)return H===L8?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===yZ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===fZ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===hZ||W===bZ||W===M$||W===xZ)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(W===hZ)return K.COMPRESSED_RED_RGTC1_EXT;if(W===bZ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===M$)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===xZ)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===B9)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var LF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MF=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class R1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new y$(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new S7({vertexShader:LF,fragmentShader:MF,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new x8(new T7(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L1 extends K6{constructor(J,Q){super();let $=this,W=null,Z=1,K=null,H="local-floor",Y=1,X=null,U=null,G=null,N=null,E=null,q=null,F=typeof XRWebGLBinding<"u",M=new R1,O={},R=Q.getContextAttributes(),V=null,C=null,B=[],P=[],z=new L0,L=null,_=null,w=new f8;w.viewport=new q8;let b=new f8;b.viewport=new q8;let j=[w,b],p=new VK,o=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(n){let $0=B[n];if($0===void 0)$0=new $Q,B[n]=$0;return $0.getTargetRaySpace()},this.getControllerGrip=function(n){let $0=B[n];if($0===void 0)$0=new $Q,B[n]=$0;return $0.getGripSpace()},this.getHand=function(n){let $0=B[n];if($0===void 0)$0=new $Q,B[n]=$0;return $0.getHandSpace()};function l(n){let $0=P.indexOf(n.inputSource);if($0===-1)return;let C0=B[$0];if(C0!==void 0)C0.update(n.inputSource,n.frame,X||K),C0.dispatchEvent({type:n.type,data:n.inputSource})}function a(){W.removeEventListener("select",l),W.removeEventListener("selectstart",l),W.removeEventListener("selectend",l),W.removeEventListener("squeeze",l),W.removeEventListener("squeezestart",l),W.removeEventListener("squeezeend",l),W.removeEventListener("end",a),W.removeEventListener("inputsourceschange",x);for(let n=0;n<B.length;n++){let $0=P[n];if($0===null)continue;P[n]=null,B[n].disconnect($0)}o=null,T=null,M.reset();for(let n in O)delete O[n];if(J.setRenderTarget(V),E=null,N=null,G=null,W=null,C=null,D0.stop(),$.isPresenting=!1,J.setPixelRatio(L),J.setSize(z.width,z.height,!1),_!==null){let n=_.camera;n.fov=_.fov,n.zoom=_.zoom,n.updateProjectionMatrix(),_=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(n){if(Z=n,$.isPresenting===!0)A0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(n){if(H=n,$.isPresenting===!0)A0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(n){X=n},this.getBaseLayer=function(){return N!==null?N:E},this.getBinding=function(){if(G===null&&F)G=new XRWebGLBinding(W,Q);return G},this.getFrame=function(){return q},this.getSession=function(){return W},this.setSession=async function(n){if(W=n,W!==null){if(V=J.getRenderTarget(),W.addEventListener("select",l),W.addEventListener("selectstart",l),W.addEventListener("selectend",l),W.addEventListener("squeeze",l),W.addEventListener("squeezestart",l),W.addEventListener("squeezeend",l),W.addEventListener("end",a),W.addEventListener("inputsourceschange",x),R.xrCompatible!==!0)await Q.makeXRCompatible();if(L=J.getPixelRatio(),J.getSize(z),!(F&&("createProjectionLayer"in XRWebGLBinding.prototype))){let C0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:Z};E=new XRWebGLLayer(W,Q,C0),W.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),C=new V7(E.framebufferWidth,E.framebufferHeight,{format:P6,type:o7,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}else{let C0=null,v0=null,y0=null;if(R.depth)y0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,C0=R.stencil?c6:XJ,v0=R.stencil?B9:u6;let P0={colorFormat:Q.RGBA8,depthFormat:y0,scaleFactor:Z};G=this.getBinding(),N=G.createProjectionLayer(P0),W.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),C=new V7(N.textureWidth,N.textureHeight,{format:P6,type:o7,depthTexture:new s6(N.textureWidth,N.textureHeight,v0,void 0,void 0,void 0,void 0,void 0,void 0,C0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(Y),X=null,K=await W.requestReferenceSpace(H),D0.setContext(W),D0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function x(n){for(let $0=0;$0<n.removed.length;$0++){let C0=n.removed[$0],v0=P.indexOf(C0);if(v0>=0)P[v0]=null,B[v0].disconnect(C0)}for(let $0=0;$0<n.added.length;$0++){let C0=n.added[$0],v0=P.indexOf(C0);if(v0===-1){for(let P0=0;P0<B.length;P0++)if(P0>=P.length){P.push(C0),v0=P0;break}else if(P[P0]===null){P[P0]=C0,v0=P0;break}if(v0===-1)break}let y0=B[v0];if(y0)y0.connect(C0)}}function K0(n,$0){if($0===null)n.matrixWorld.copy(n.matrix);else n.matrixWorld.multiplyMatrices($0.matrixWorld,n.matrix);n.matrixWorldInverse.copy(n.matrixWorld).invert()}this.updateCamera=function(n){if(W===null)return;let{near:$0,far:C0}=n;if(M.texture!==null){if(M.depthNear>0)$0=M.depthNear;if(M.depthFar>0)C0=M.depthFar}if(p.near=b.near=w.near=$0,p.far=b.far=w.far=C0,o!==p.near||T!==p.far)W.updateRenderState({depthNear:p.near,depthFar:p.far}),o=p.near,T=p.far;p.layers.mask=n.layers.mask|6,w.layers.mask=p.layers.mask&-5,b.layers.mask=p.layers.mask&-3;let v0=n.parent,y0=p.cameras;K0(p,v0);for(let P0=0;P0<y0.length;P0++)K0(y0[P0],v0);if(p.projectionMatrix.copy(w.projectionMatrix),p.projectionMatrixInverse.copy(w.projectionMatrixInverse),_===null&&n.isPerspectiveCamera)_={camera:n,fov:n.fov,zoom:n.zoom};u(n,p,v0)};function u(n,$0,C0){if(C0===null)n.matrix.copy($0.matrixWorld);else n.matrix.copy(C0.matrixWorld),n.matrix.invert(),n.matrix.multiply($0.matrixWorld);if(n.matrix.decompose(n.position,n.quaternion,n.scale),n.updateMatrixWorld(!0),n.projectionMatrix.copy($0.projectionMatrix),n.projectionMatrixInverse.copy($0.projectionMatrixInverse),n.isPerspectiveCamera)n.fov=O9*2*Math.atan(1/n.projectionMatrix.elements[5]),n.zoom=1}this.getCamera=function(){return p},this.getFoveation=function(){if(N===null&&E===null)return;return Y},this.setFoveation=function(n){if(Y=n,N!==null)N.fixedFoveation=n;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=n},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(p)},this.getCameraTexture=function(n){return O[n]};let r=null;function Q0(n,$0){if(U=$0.getViewerPose(X||K),q=$0,U!==null){let C0=U.views;if(E!==null)J.setRenderTargetFramebuffer(C,E.framebuffer),J.setRenderTarget(C);let v0=!1;if(C0.length!==p.cameras.length)p.cameras.length=0,v0=!0;for(let t0=0;t0<C0.length;t0++){let d0=C0[t0],B8=null;if(E!==null)B8=E.getViewport(d0);else{let w8=G.getViewSubImage(N,d0);if(B8=w8.viewport,t0===0)J.setRenderTargetTextures(C,w8.colorTexture,w8.depthStencilTexture),J.setRenderTarget(C)}let $8=j[t0];if($8===void 0)$8=new f8,$8.layers.enable(t0),$8.viewport=new q8,j[t0]=$8;if($8.matrix.fromArray(d0.transform.matrix),$8.matrix.decompose($8.position,$8.quaternion,$8.scale),$8.projectionMatrix.fromArray(d0.projectionMatrix),$8.projectionMatrixInverse.copy($8.projectionMatrix).invert(),$8.viewport.set(B8.x,B8.y,B8.width,B8.height),t0===0)p.matrix.copy($8.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale);if(v0===!0)p.cameras.push($8)}let y0=W.enabledFeatures;if(y0&&y0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&F){G=$.getBinding();let t0=G.getDepthInformation(C0[0]);if(t0&&t0.isValid&&t0.texture)M.init(t0,W.renderState)}if(y0&&y0.includes("camera-access")&&F){J.state.unbindTexture(),G=$.getBinding();for(let t0=0;t0<C0.length;t0++){let d0=C0[t0].camera;if(d0){let B8=O[d0];if(!B8)B8=new y$,O[d0]=B8;let $8=G.getCameraImage(d0);B8.sourceTexture=$8}}}}for(let C0=0;C0<B.length;C0++){let v0=P[C0],y0=B[C0];if(v0!==null&&y0!==void 0)y0.update(v0,$0,X||K)}if(r)r(n,$0);if($0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:$0});q=null}let D0=new Q1;D0.setAnimationLoop(Q0),this.setAnimationLoop=function(n){r=n},this.dispose=function(){}}}var VF=new x0,M1=new g0;M1.set(-1,0,0,0,1,0,0,0,1);function DF(J,Q){function $(O,R){if(O.matrixAutoUpdate===!0)O.updateMatrix();R.value.copy(O.matrix)}function W(O,R){if(R.color.getRGB(O.fogColor.value,UK(J)),R.isFog)O.fogNear.value=R.near,O.fogFar.value=R.far;else if(R.isFogExp2)O.fogDensity.value=R.density}function Z(O,R,V,C,B){if(R.isNodeMaterial)R.uniformsNeedUpdate=!1;else if(R.isMeshBasicMaterial)K(O,R);else if(R.isMeshLambertMaterial){if(K(O,R),R.envMap)O.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshToonMaterial)K(O,R),N(O,R);else if(R.isMeshPhongMaterial){if(K(O,R),G(O,R),R.envMap)O.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshStandardMaterial){if(K(O,R),E(O,R),R.isMeshPhysicalMaterial)q(O,R,B)}else if(R.isMeshMatcapMaterial)K(O,R),F(O,R);else if(R.isMeshDepthMaterial)K(O,R);else if(R.isMeshDistanceMaterial)K(O,R),M(O,R);else if(R.isMeshNormalMaterial)K(O,R);else if(R.isLineBasicMaterial){if(H(O,R),R.isLineDashedMaterial)Y(O,R)}else if(R.isPointsMaterial)X(O,R,V,C);else if(R.isSpriteMaterial)U(O,R);else if(R.isShadowMaterial)O.color.value.copy(R.color),O.opacity.value=R.opacity;else if(R.isShaderMaterial)R.uniformsNeedUpdate=!1}function K(O,R){if(O.opacity.value=R.opacity,R.color)O.diffuse.value.copy(R.color);if(R.emissive)O.emissive.value.copy(R.emissive).multiplyScalar(R.emissiveIntensity);if(R.map)O.map.value=R.map,$(R.map,O.mapTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,$(R.alphaMap,O.alphaMapTransform);if(R.bumpMap){if(O.bumpMap.value=R.bumpMap,$(R.bumpMap,O.bumpMapTransform),O.bumpScale.value=R.bumpScale,R.side===W7)O.bumpScale.value*=-1}if(R.normalMap){if(O.normalMap.value=R.normalMap,$(R.normalMap,O.normalMapTransform),O.normalScale.value.copy(R.normalScale),R.side===W7)O.normalScale.value.negate()}if(R.displacementMap)O.displacementMap.value=R.displacementMap,$(R.displacementMap,O.displacementMapTransform),O.displacementScale.value=R.displacementScale,O.displacementBias.value=R.displacementBias;if(R.emissiveMap)O.emissiveMap.value=R.emissiveMap,$(R.emissiveMap,O.emissiveMapTransform);if(R.specularMap)O.specularMap.value=R.specularMap,$(R.specularMap,O.specularMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest;let V=Q.get(R),C=V.envMap,B=V.envMapRotation;if(C){if(O.envMap.value=C,O.envMapRotation.value.setFromMatrix4(VF.makeRotationFromEuler(B)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply(M1);O.reflectivity.value=R.reflectivity,O.ior.value=R.ior,O.refractionRatio.value=R.refractionRatio}if(R.lightMap)O.lightMap.value=R.lightMap,O.lightMapIntensity.value=R.lightMapIntensity,$(R.lightMap,O.lightMapTransform);if(R.aoMap)O.aoMap.value=R.aoMap,O.aoMapIntensity.value=R.aoMapIntensity,$(R.aoMap,O.aoMapTransform)}function H(O,R){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,R.map)O.map.value=R.map,$(R.map,O.mapTransform)}function Y(O,R){O.dashSize.value=R.dashSize,O.totalSize.value=R.dashSize+R.gapSize,O.scale.value=R.scale}function X(O,R,V,C){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,O.size.value=R.size*V,O.scale.value=C*0.5,R.map)O.map.value=R.map,$(R.map,O.uvTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,$(R.alphaMap,O.alphaMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest}function U(O,R){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,O.rotation.value=R.rotation,R.map)O.map.value=R.map,$(R.map,O.mapTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,$(R.alphaMap,O.alphaMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest}function G(O,R){O.specular.value.copy(R.specular),O.shininess.value=Math.max(R.shininess,0.0001)}function N(O,R){if(R.gradientMap)O.gradientMap.value=R.gradientMap}function E(O,R){if(O.metalness.value=R.metalness,R.metalnessMap)O.metalnessMap.value=R.metalnessMap,$(R.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=R.roughness,R.roughnessMap)O.roughnessMap.value=R.roughnessMap,$(R.roughnessMap,O.roughnessMapTransform);if(R.envMap)O.envMapIntensity.value=R.envMapIntensity}function q(O,R,V){if(O.ior.value=R.ior,R.diffuseRoughness>0){if(O.diffuseRoughness.value=R.diffuseRoughness,R.diffuseRoughnessMap)O.diffuseRoughnessMap.value=R.diffuseRoughnessMap,$(R.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(R.sheen>0){if(O.sheenColor.value.copy(R.sheenColor).multiplyScalar(R.sheen),O.sheenRoughness.value=R.sheenRoughness,R.sheenColorMap)O.sheenColorMap.value=R.sheenColorMap,$(R.sheenColorMap,O.sheenColorMapTransform);if(R.sheenRoughnessMap)O.sheenRoughnessMap.value=R.sheenRoughnessMap,$(R.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(R.clearcoat>0){if(O.clearcoat.value=R.clearcoat,O.clearcoatRoughness.value=R.clearcoatRoughness,R.clearcoatMap)O.clearcoatMap.value=R.clearcoatMap,$(R.clearcoatMap,O.clearcoatMapTransform);if(R.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=R.clearcoatRoughnessMap,$(R.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(R.clearcoatNormalMap){if(O.clearcoatNormalMap.value=R.clearcoatNormalMap,$(R.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(R.clearcoatNormalScale),R.side===W7)O.clearcoatNormalScale.value.negate()}}if(R.dispersion>0)O.dispersion.value=R.dispersion;if(R.retroreflectivity>0)O.retroreflectivity.value=R.retroreflectivity;if(R.iridescence>0){if(O.iridescence.value=R.iridescence,O.iridescenceIOR.value=R.iridescenceIOR,O.iridescenceThicknessMinimum.value=R.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=R.iridescenceThicknessMaximum,R.iridescenceMap)O.iridescenceMap.value=R.iridescenceMap,$(R.iridescenceMap,O.iridescenceMapTransform);if(R.iridescenceThicknessMap)O.iridescenceThicknessMap.value=R.iridescenceThicknessMap,$(R.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(R.transmission>0){if(O.transmission.value=R.transmission,O.transmissionSamplerMap.value=V.texture,O.transmissionSamplerSize.value.set(V.width,V.height),R.transmissionMap)O.transmissionMap.value=R.transmissionMap,$(R.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=R.thickness,R.thicknessMap)O.thicknessMap.value=R.thicknessMap,$(R.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=R.attenuationDistance,O.attenuationColor.value.copy(R.attenuationColor)}if(R.anisotropy>0){if(O.anisotropyVector.value.set(R.anisotropy*Math.cos(R.anisotropyRotation),R.anisotropy*Math.sin(R.anisotropyRotation)),R.anisotropyMap)O.anisotropyMap.value=R.anisotropyMap,$(R.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=R.specularIntensity,O.specularColor.value.copy(R.specularColor),R.specularColorMap)O.specularColorMap.value=R.specularColorMap,$(R.specularColorMap,O.specularColorMapTransform);if(R.specularIntensityMap)O.specularIntensityMap.value=R.specularIntensityMap,$(R.specularIntensityMap,O.specularIntensityMapTransform)}function F(O,R){if(R.matcap)O.matcap.value=R.matcap}function M(O,R){let V=Q.get(R).light;O.referencePosition.value.setFromMatrixPosition(V.matrixWorld),O.nearDistance.value=V.shadow.camera.near,O.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:Z}}function BF(J,Q,$,W){let Z={},K={};function H(V,C){let B=C.program;W.uniformBlockBinding(V,B,Z[V.id])}function Y(V,C){let B=Z[V.id];if(B===void 0)F(V),B=X(V),Z[V.id]=B,V.addEventListener("dispose",O);let P=C.program;W.updateUBOMapping(V,P);let z=Q.render.frame;if(K[V.id]!==z)U(V),K[V.id]=z}function X(V){let C=J.createBuffer(),B=V.__size,P=V.usage;return J.bindBuffer(J.UNIFORM_BUFFER,C),J.bufferData(J.UNIFORM_BUFFER,B,P),J.bindBuffer(J.UNIFORM_BUFFER,null),C}function U(V){let C=Z[V.id],B=V.uniforms,P=V.__cache;J.bindBuffer(J.UNIFORM_BUFFER,C);for(let z=0,L=B.length;z<L;z++){let _=B[z];if(Array.isArray(_))for(let w=0,b=_.length;w<b;w++)G(_[w],z,w,P);else G(_,z,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(V,C,B,P){if(E(V,C,B,P)===!0){let{__offset:z,value:L}=V;if(Array.isArray(L)){let _=0;for(let w=0;w<L.length;w++){let b=L[w],j=M(b,!0);N(b,V.__data,_),_+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else N(L,V.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,z,V.__data)}}function N(V,C,B){if(typeof V==="number"||typeof V==="boolean")C[B]=V;else if(V.isMatrix3)C[B]=V.elements[0],C[B+1]=V.elements[1],C[B+2]=V.elements[2],C[B+3]=0,C[B+4]=V.elements[3],C[B+5]=V.elements[4],C[B+6]=V.elements[5],C[B+7]=0,C[B+8]=V.elements[6],C[B+9]=V.elements[7],C[B+10]=V.elements[8],C[B+11]=0;else if(ArrayBuffer.isView(V))C.set(V.subarray(0,C.length-B),B);else V.toArray(C,B)}function E(V,C,B,P){let z=V.value,L=C+"_"+B;if(Array.isArray(z)){if(P[L]===void 0)P[L]=[];let _=P[L],w=!1;for(let b=0;b<z.length;b++)if(q(z[b],_,b)===!0)w=!0;return w}return q(z,P,L)}function q(V,C,B){if(C[B]===void 0){if(typeof V==="number"||typeof V==="boolean")C[B]=V;else if(ArrayBuffer.isView(V))C[B]=V.slice();else C[B]=V.clone();return!0}else{let P=C[B];if(typeof V==="number"||typeof V==="boolean"){if(P!==V)return C[B]=V,!0}else if(ArrayBuffer.isView(V))return!0;else if(P.equals(V)===!1)return P.copy(V),!0}return!1}function F(V){let C=V.uniforms,B=0,P=16;for(let L=0,_=C.length;L<_;L++){let w=Array.isArray(C[L])?C[L]:[C[L]];for(let b=0,j=w.length;b<j;b++){let p=w[b],o=Array.isArray(p.value)?p.value:[p.value],T=Array.isArray(C[L])||Array.isArray(p.value),l=B;for(let x=0,K0=o.length;x<K0;x++){let u=o[x],r=M(u,T),Q0=B%P,D0=Q0%r.boundary,n=Q0+D0;if(B+=D0,n!==0&&P-n<r.storage)B+=P-n;if(x===0)l=B;B+=r.storage}let a=p.type==="int"?Int32Array:p.type==="uint"?Uint32Array:Float32Array;p.__data=new a((B-l)/Float32Array.BYTES_PER_ELEMENT),p.__offset=l}}let z=B%P;if(z>0)B+=P-z;return V.__size=B,V.__cache={},this}function M(V,C){let B={boundary:0,storage:0};if(typeof V==="number"||typeof V==="boolean")B.boundary=4,B.storage=4;else if(V.isVector2)B.boundary=8,B.storage=8;else if(V.isVector3||V.isColor)B.boundary=16,B.storage=12;else if(V.isVector4)B.boundary=16,B.storage=16;else if(V.isMatrix3)B.boundary=16,B.storage=48;else if(V.isMatrix4)B.boundary=16,B.storage=64;else if(V.isTexture)A0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(V))B.boundary=16,B.storage=V.byteLength;else A0("WebGLRenderer: Unsupported uniform value type.",V);if(C===!0)B.boundary=16,B.storage=Math.ceil(B.storage/16)*16;return B}function O(V){let C=V.target;C.removeEventListener("dispose",O),J.deleteBuffer(Z[C.id]),delete Z[C.id],delete K[C.id]}function R(){for(let V in Z)J.deleteBuffer(Z[V]);Z={},K={}}return{bind:H,update:Y,dispose:R}}var kF=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),X6=null;function _F(){if(X6===null)X6=new HQ(kF,16,16,k9,b7),X6.name="DFG_LUT",X6.minFilter=Z7,X6.magFilter=Z7,X6.wrapS=HJ,X6.wrapT=HJ,X6.generateMipmaps=!1,X6.needsUpdate=!0;return X6}class AK{constructor(J={}){let{canvas:Q=VX(),context:$=null,depth:W=!0,stencil:Z=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:N=!1,outputBufferType:E=o7}=J;this.isWebGLRenderer=!0;let q;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");q=$.getContextAttributes().alpha}else q=K;let F=E,M=new Set([XZ,YZ,HZ]),O=new Set([o7,u6,eJ,B9,ZZ,KZ]),R=new Uint32Array(4),V=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},B=null,P=null,z=[],L=[],_=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Z6,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,b=!1,j=null,p=null,o=null,T=null;this._outputColorSpace=N7;let l=0,a=0,x=null,K0=-1,u=null,r=new q8,Q0=new q8,D0=null,n=new z0(0),$0=0,C0=Q.width,v0=Q.height,y0=1,P0=null,U8=null,t0=new q8(0,0,C0,v0),d0=new q8(0,0,C0,v0),B8=!1,$8=new R9,w8=new w$,S8=!1,O7=!1,C7=new x0,j8=new A,o8=new q8,R7={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L7=!1;function m7(){return x===null?y0:1}let y=$;function l7(k,v){return Q.getContext(k,v)}let G8,l8,N0,M8,f0,p0,a8,I,D,f,e,t,H0,U0,d,i,Y0,S,s,c,W0,Z0,E0;try{let k={alpha:!0,depth:W,stencil:Z,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${zY}`);if(Q.addEventListener("webglcontextlost",F0,!1),Q.addEventListener("webglcontextrestored",j0,!1),Q.addEventListener("webglcontextcreationerror",u0,!1),y===null){if(y=l7("webgl2",k),y===null)if(l7("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}S0()}catch(k){throw Q.removeEventListener("webglcontextlost",F0,!1),Q.removeEventListener("webglcontextrestored",j0,!1),Q.removeEventListener("webglcontextcreationerror",u0,!1),b0("WebGLRenderer: "+k.message),k}function S0(){if(G8=new yN(y),G8.init(),W0=new RF(y,G8),l8=new _N(y,G8,J,W0),N0=new FF(y,G8),l8.reversedDepthBuffer&&N)N0.buffers.depth.setReversed(!0);p=y.createFramebuffer(),o=y.createFramebuffer(),T=y.createFramebuffer(),M8=new bN(y),f0=new JF,p0=new OF(y,G8,N0,f0,l8,W0,M8),a8=new vN(w),I=new g5(y),Z0=new BN(y,I),D=new fN(y,I,M8,Z0),f=new gN(y,D,I,Z0,M8),S=new xN(y,l8,p0),d=new CN(f0),e=new eq(w,a8,G8,l8,Z0,d),t=new DF(w,f0),H0=new $F,U0=new XF(G8),Y0=new DN(w,a8,N0,f,q,Y),i=new qF(w,f,l8),E0=new BF(y,M8,l8,N0),s=new kN(y,G8,M8),c=new hN(y,G8,M8),M8.programs=e.programs,w.capabilities=l8,w.extensions=G8,w.properties=f0,w.renderLists=H0,w.shadowMap=i,w.state=N0,w.info=M8}if(F!==o7)_=new mN(F,Q.width,Q.height,H,W,Z);let w0=new L1(w,y);this.xr=w0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let k=G8.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=G8.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return y0},this.setPixelRatio=function(k){if(k===void 0)return;y0=k,this.setSize(C0,v0,!1)},this.getSize=function(k){return k.set(C0,v0)},this.setSize=function(k,v,m=!0){if(w0.isPresenting){A0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(C0=k,v0=v,Q.width=Math.floor(k*y0),Q.height=Math.floor(v*y0),m===!0)Q.style.width=k+"px",Q.style.height=v+"px";if(_!==null)_.setSize(Q.width,Q.height);this.setViewport(0,0,k,v)},this.getDrawingBufferSize=function(k){return k.set(C0*y0,v0*y0).floor()},this.setDrawingBufferSize=function(k,v,m){C0=k,v0=v,y0=m,Q.width=Math.floor(k*m),Q.height=Math.floor(v*m),this.setViewport(0,0,k,v)},this.setEffects=function(k){if(F===o7){b0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let v=0;v<k.length;v++)if(k[v].isOutputPass===!0){A0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(r)},this.getViewport=function(k){return k.copy(t0)},this.setViewport=function(k,v,m,h){if(k.isVector4)t0.set(k.x,k.y,k.z,k.w);else t0.set(k,v,m,h);N0.viewport(r.copy(t0).multiplyScalar(m7()).round())},this.getScissor=function(k){return k.copy(d0)},this.setScissor=function(k,v,m,h){if(k.isVector4)d0.set(k.x,k.y,k.z,k.w);else d0.set(k,v,m,h);N0.scissor(Q0.copy(d0).multiplyScalar(m7()).round())},this.getScissorTest=function(){return B8},this.setScissorTest=function(k){N0.setScissorTest(B8=k)},this.setOpaqueSort=function(k){P0=k},this.setTransparentSort=function(k){U8=k},this.getClearColor=function(k){return k.copy(Y0.getClearColor())},this.setClearColor=function(){Y0.setClearColor(...arguments)},this.getClearAlpha=function(){return Y0.getClearAlpha()},this.setClearAlpha=function(){Y0.setClearAlpha(...arguments)},this.clear=function(k=!0,v=!0,m=!0){let h=0;if(k){let g=!1;if(x!==null){let G0=x.texture.format;g=M.has(G0)}if(g){let G0=x.texture.type,B0=O.has(G0),X0=Y0.getClearColor(),R0=Y0.getClearAlpha(),I0=X0.r,m0=X0.g,J8=X0.b;if(B0)R[0]=I0,R[1]=m0,R[2]=J8,R[3]=R0,y.clearBufferuiv(y.COLOR,0,R);else V[0]=I0,V[1]=m0,V[2]=J8,V[3]=R0,y.clearBufferiv(y.COLOR,0,V)}else h|=y.COLOR_BUFFER_BIT}if(v)h|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(m)h|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(h!==0)y.clear(h)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),j=k},this.dispose=function(){Q.removeEventListener("webglcontextlost",F0,!1),Q.removeEventListener("webglcontextrestored",j0,!1),Q.removeEventListener("webglcontextcreationerror",u0,!1),Y0.dispose(),H0.dispose(),U0.dispose(),p0.dispose(),f0.dispose(),a8.dispose(),f.dispose(),D.dispose(),Z0.dispose(),E0.dispose(),e.dispose(),w0.dispose(),w0.removeEventListener("sessionstart",MH),w0.removeEventListener("sessionend",VH),Y9.stop()};function F0(k){k.preventDefault(),aJ("WebGLRenderer: Context Lost."),b=!0}function j0(){aJ("WebGLRenderer: Context Restored."),b=!1;let k=M8.autoReset,v=i.enabled,m=i.autoUpdate,h=i.needsUpdate,g=i.type;S0(),M8.autoReset=k,i.enabled=v,i.autoUpdate=m,i.needsUpdate=h,i.type=g}function u0(k){b0("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function O0(k){let v=k.target;v.removeEventListener("dispose",O0),E8(v)}function E8(k){d8(k),f0.remove(k)}function d8(k){let v=f0.get(k).programs;if(v!==void 0){if(v.forEach(function(m){e.releaseProgram(m)}),k.isShaderMaterial)e.releaseShaderCache(k)}}this.renderBufferDirect=function(k,v,m,h,g,G0){if(v===null)v=R7;let B0=g.isMesh&&g.matrixWorld.determinantAffine()<0,X0=BU(k,v,m,h,g);N0.setMaterial(h,B0);let R0=m.index,I0=1;if(h.wireframe===!0){if(R0=D.getWireframeAttribute(m),R0===void 0)return;I0=2}let m0=m.drawRange,J8=m.attributes.position,k0=m0.start*I0,Q8=(m0.start+m0.count)*I0;if(G0!==null)k0=Math.max(k0,G0.start*I0),Q8=Math.min(Q8,(G0.start+G0.count)*I0);if(R0!==null)k0=Math.max(k0,0),Q8=Math.min(Q8,R0.count);else if(J8!==void 0&&J8!==null)k0=Math.max(k0,0),Q8=Math.min(Q8,J8.count);let v8=Q8-k0;if(v8<0||v8===1/0)return;Z0.setup(g,h,X0,m,R0);let V8,O8=s;if(R0!==null)V8=I.get(R0),O8=c,O8.setIndex(V8);if(g.isMesh)if(h.wireframe===!0)N0.setLineWidth(h.wireframeLinewidth*m7()),O8.setMode(y.LINES);else O8.setMode(y.TRIANGLES);else if(g.isLine){let r8=h.linewidth;if(r8===void 0)r8=1;if(N0.setLineWidth(r8*m7()),g.isLineSegments)O8.setMode(y.LINES);else if(g.isLineLoop)O8.setMode(y.LINE_LOOP);else O8.setMode(y.LINE_STRIP)}else if(g.isPoints)O8.setMode(y.POINTS);else if(g.isSprite)O8.setMode(y.TRIANGLES);if(g.isBatchedMesh)if(!G8.get("WEBGL_multi_draw")){let{_multiDrawStarts:r8,_multiDrawCounts:_0,_multiDrawCount:X7}=g,H8=R0?I.get(R0).bytesPerElement:1,X9=f0.get(h).currentProgram.getUniforms();for(let t8=0;t8<X7;t8++)X9.setValue(y,"_gl_DrawID",t8),O8.render(r8[t8]/H8,_0[t8])}else O8.renderMultiDraw(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount);else if(g.isInstancedMesh)O8.renderInstances(k0,v8,g.count);else if(m.isInstancedBufferGeometry){let r8=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,_0=Math.min(m.instanceCount,r8);O8.renderInstances(k0,v8,_0)}else O8.render(k0,v8)};function F6(k,v,m,h){if(j!==null&&k.isNodeMaterial)j.setObject(h,k);if(S8===!0)d.setState(k,m,!1);if(k.transparent===!0&&k.side===I8&&k.forceSinglePass===!1)k.side=W7,k.needsUpdate=!0,TJ(k,v,h),k.side=l6,k.needsUpdate=!0,TJ(k,v,h),k.side=I8;else TJ(k,v,h)}this.compile=function(k,v,m=null){if(m===null)m=k;if(j!==null)j.renderStart(k,v,m);if(P=U0.get(m),P.init(v),L.push(P),m.traverseVisible(function(g){if(g.isLight&&g.layers.test(v.layers)){if(P.pushLight(g),g.castShadow)P.pushShadow(g)}}),k!==m)k.traverseVisible(function(g){if(g.isLight&&g.layers.test(v.layers)){if(P.pushLight(g),g.castShadow)P.pushShadow(g)}});if(P.setupLights(),j!==null)j.updateLights(P.state.lightsArray);if(O7=this.localClippingEnabled,S8=d.init(this.clippingPlanes,O7),S8===!0)d.setGlobalState(this.clippingPlanes,v);if(j!==null)i.render(P.state.shadowsArray,m,v);let h=new Set;if(k.traverse(function(g){if(!(g.isMesh||g.isPoints||g.isLine||g.isSprite))return;let G0=g.material;if(G0)if(Array.isArray(G0))for(let B0=0;B0<G0.length;B0++){let X0=G0[B0];F6(X0,m,v,g),h.add(X0)}else F6(G0,m,v,g),h.add(G0)}),P=L.pop(),j!==null)j.renderEnd();return h},this.compileAsync=function(k,v,m=null){let h=this.compile(k,v,m);return new Promise((g)=>{function G0(){if(h.forEach(function(B0){let R0=f0.get(B0).currentProgram;if(R0===void 0||R0.isReady())h.delete(B0)}),h.size===0){g(k);return}setTimeout(G0,10)}if(G8.get("KHR_parallel_shader_compile")!==null)G0();else setTimeout(G0,10)})};let XW=null;function VU(k){if(XW)XW(k)}function MH(){Y9.stop()}function VH(){Y9.start()}let Y9=new Q1;if(Y9.setAnimationLoop(VU),typeof self<"u")Y9.setContext(self);this.setAnimationLoop=function(k){XW=k,w0.setAnimationLoop(k),k===null?Y9.stop():Y9.start()},w0.addEventListener("sessionstart",MH),w0.addEventListener("sessionend",VH),this.render=function(k,v){if(v!==void 0&&v.isCamera!==!0){b0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(j!==null)j.renderStart(k,v);let m=w0.enabled===!0&&w0.isPresenting===!0,h=_!==null&&(x===null||m)&&_.begin(w,x);if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(w0.enabled===!0&&w0.isPresenting===!0&&(_===null||_.isCompositing()===!1)){if(w0.cameraAutoUpdate===!0)w0.updateCamera(v);v=w0.getCamera()}if(k.isScene===!0)k.onBeforeRender(w,k,v,x);if(P=U0.get(k,L.length),P.init(v),P.state.textureUnits=p0.getTextureUnits(),L.push(P),C7.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera)w8.setFromArrayCamera(v);else $8.setFromProjectionMatrix(C7,sZ,v.reversedDepth);if(O7=this.localClippingEnabled,S8=d.init(this.clippingPlanes,O7),B=H0.get(k,z.length),B.init(),z.push(B),this.info.render.frame++,w0.enabled===!0&&w0.isPresenting===!0){let B0=w.xr.getDepthSensingMesh();if(B0!==null)UW(B0,v,-1/0,w.sortObjects)}if(UW(k,v,0,w.sortObjects),B.finish(),j!==null)j.updateLights(P.state.lightsArray);if(w.sortObjects===!0)B.sort(P0,U8);if(L7=w0.enabled===!1||w0.isPresenting===!1||w0.hasDepthSensing()===!1,L7)Y0.addToRenderList(B,k);if(this.info.autoReset===!0)this.info.reset();if(S8===!0)d.beginShadows();let g=P.state.shadowsArray;if(i.render(g,k,v),S8===!0)d.endShadows();if((h&&_.hasRenderPass())===!1){let{opaque:B0,transmissive:X0}=B;if(P.setupLights(),v.isArrayCamera){let R0=v.cameras;if(X0.length>0)for(let I0=0,m0=R0.length;I0<m0;I0++){let J8=R0[I0];BH(B0,X0,k,J8)}if(L7)Y0.render(k);for(let I0=0,m0=R0.length;I0<m0;I0++){let J8=R0[I0];DH(B,k,J8,J8.viewport)}}else{if(X0.length>0)BH(B0,X0,k,v);if(L7)Y0.render(k);DH(B,k,v)}}if(x!==null&&a===0)p0.updateMultisampleRenderTarget(x),p0.updateRenderTargetMipmap(x);if(h)_.end(w);if(k.isScene===!0)k.onAfterRender(w,k,v);if(Z0.resetDefaultState(),K0=-1,u=null,L.pop(),L.length>0){if(P=L[L.length-1],p0.setTextureUnits(P.state.textureUnits),S8===!0)d.setGlobalState(w.clippingPlanes,P.state.camera)}else P=null;if(z.pop(),z.length>0)B=z[z.length-1];else B=null;if(j!==null)j.renderEnd()};function UW(k,v,m,h){if(k.visible===!1)return;if(k.layers.test(v.layers)){if(k.isGroup)m=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(v)}else if(k.isLight){if(P.pushLight(k),k.castShadow)P.pushShadow(k)}else if(k.isSprite){let B0=v.isArrayCamera?w8:$8;if(!k.frustumCulled||k.intersectsFrustum(B0)){if(h)o8.setFromMatrixPosition(k.matrixWorld).applyMatrix4(C7);let X0=f.update(k),R0=k.material;if(R0.visible)B.push(k,X0,R0,m,o8.z,null,v)}}else if(k.isMesh||k.isLine||k.isPoints){let B0=v.isArrayCamera?w8:$8;if(!k.frustumCulled||k.intersectsFrustum(B0)){let X0=f.update(k),R0=k.material;if(h){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();o8.copy(k.boundingSphere.center)}else{if(X0.boundingSphere===null)X0.computeBoundingSphere();o8.copy(X0.boundingSphere.center)}o8.applyMatrix4(k.matrixWorld).applyMatrix4(C7)}if(Array.isArray(R0)){let I0=X0.groups;for(let m0=0,J8=I0.length;m0<J8;m0++){let k0=I0[m0],Q8=R0[k0.materialIndex];if(Q8&&Q8.visible)B.push(k,X0,Q8,m,o8.z,k0,v)}}else if(R0.visible)B.push(k,X0,R0,m,o8.z,null,v)}}}let G0=k.children;for(let B0=0,X0=G0.length;B0<X0;B0++)UW(G0[B0],v,m,h)}function DH(k,v,m,h){let{opaque:g,transmissive:G0,transparent:B0}=k;if(P.setupLightsView(m),S8===!0)d.setGlobalState(w.clippingPlanes,m);if(h)N0.viewport(r.copy(h));if(g.length>0)wQ(g,v,m);if(G0.length>0)wQ(G0,v,m);if(B0.length>0)wQ(B0,v,m);N0.buffers.depth.setTest(!0),N0.buffers.depth.setMask(!0),N0.buffers.color.setMask(!0),N0.setPolygonOffset(!1)}function BH(k,v,m,h){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[h.id]===void 0){let k0=G8.has("EXT_color_buffer_half_float")||G8.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[h.id]=new V7(1,1,{generateMipmaps:!0,type:k0?b7:o7,minFilter:i7,samples:Math.max(4,l8.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:i0.workingColorSpace})}let G0=P.state.transmissionRenderTarget[h.id],B0=h.viewport||r;G0.setSize(B0.z*w.transmissionResolutionScale,B0.w*w.transmissionResolutionScale);let X0=w.getRenderTarget(),R0=w.getActiveCubeFace(),I0=w.getActiveMipmapLevel();if(w.setRenderTarget(G0),w.getClearColor(n),$0=w.getClearAlpha(),$0<1)w.setClearColor(16777215,0.5);if(w.clear(),L7)Y0.render(m);let m0=w.toneMapping;w.toneMapping=Z6;let J8=h.viewport;if(h.viewport!==void 0)h.viewport=void 0;if(P.setupLightsView(h),S8===!0)d.setGlobalState(w.clippingPlanes,h);if(wQ(k,m,h),p0.updateMultisampleRenderTarget(G0),p0.updateRenderTargetMipmap(G0),G8.has("WEBGL_multisampled_render_to_texture")===!1){let k0=!1;for(let Q8=0,v8=v.length;Q8<v8;Q8++){let V8=v[Q8],{object:O8,geometry:r8,material:_0,group:X7}=V8;if(_0.side===I8&&O8.layers.test(h.layers)){let H8=_0.side;_0.side=W7,_0.needsUpdate=!0,kH(O8,m,h,r8,_0,X7),_0.side=H8,_0.needsUpdate=!0,k0=!0}}if(k0===!0)p0.updateMultisampleRenderTarget(G0),p0.updateRenderTargetMipmap(G0)}if(w.setRenderTarget(X0,R0,I0),w.setClearColor(n,$0),J8!==void 0)h.viewport=J8;w.toneMapping=m0}function wQ(k,v,m){let h=v.isScene===!0?v.overrideMaterial:null;for(let g=0,G0=k.length;g<G0;g++){let B0=k[g],{object:X0,geometry:R0,group:I0}=B0,m0=B0.material;if(m0.allowOverride===!0&&h!==null)m0=h;if(X0.layers.test(m.layers))kH(X0,v,m,R0,m0,I0)}}function kH(k,v,m,h,g,G0){if(j!==null&&g.isNodeMaterial)j.setObject(k,g);if(k.onBeforeRender(w,v,m,h,g,G0),k.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),g.onBeforeRender(w,v,m,h,k,G0),g.transparent===!0&&g.side===I8&&g.forceSinglePass===!1)g.side=W7,g.needsUpdate=!0,w.renderBufferDirect(m,v,h,g,k,G0),g.side=l6,g.needsUpdate=!0,w.renderBufferDirect(m,v,h,g,k,G0),g.side=I8;else w.renderBufferDirect(m,v,h,g,k,G0);k.onAfterRender(w,v,m,h,g,G0)}function _H(k){let v=0;for(let m of k)if(m.texture!==null)v++;return v}function TJ(k,v,m){if(v.isScene!==!0)v=R7;let h=f0.get(k),g=P.state.lights,G0=P.state.shadowsArray,B0=g.state.version,X0=e.getParameters(k,g.state,G0,v,m,P.state.lightProbeGridArray),R0=e.getProgramCacheKey(X0),I0=h.programs;h.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?v.environment:null,h.fog=v.fog;let m0=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;if(h.envMap=a8.get(k.envMap||h.environment,m0),h.envMapRotation=h.environment!==null&&k.envMap===null?v.environmentRotation:k.envMapRotation,I0===void 0)k.addEventListener("dispose",O0),I0=new Map,h.programs=I0,h.programVariants=new Map;let J8=I0.get(R0);if(J8!==void 0){if(h.currentProgram===J8&&h.lightsStateVersion===B0)return PH(k,X0),J8}else{if(X0.uniforms=e.getUniforms(k),j!==null&&k.isNodeMaterial)j.build(k,m,X0);k.onBeforeCompile(X0,w),J8=e.acquireProgram(X0,R0),I0.set(R0,J8),h.uniforms=X0.uniforms}let k0=h.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)k0.clippingPlanes=d.uniform;if(PH(k,X0),h.needsLights=_U(k),h.lightsStateVersion=B0,h.needsLights)k0.ambientLightColor.value=g.state.ambient,k0.lightProbe.value=g.state.probe,k0.sunLights.value=g.state.sun,k0.sunLightShadows.value=g.state.sunShadow,k0.directionalLights.value=g.state.directional,k0.directionalLightShadows.value=g.state.directionalShadow,k0.spotLights.value=g.state.spot,k0.spotLightShadows.value=g.state.spotShadow,k0.rectAreaLights.value=g.state.rectArea,k0.ltc_1.value=g.state.rectAreaLTC1,k0.ltc_2.value=g.state.rectAreaLTC2,k0.pointLights.value=g.state.point,k0.pointLightShadows.value=g.state.pointShadow,k0.hemisphereLights.value=g.state.hemi,k0.sunShadowMatrix.value=g.state.sunShadowMatrix,k0.sunShadowCascade.value=g.state.sunShadowCascade,k0.directionalShadowMatrix.value=g.state.directionalShadowMatrix,k0.spotLightMatrix.value=g.state.spotLightMatrix,k0.spotLightMap.value=g.state.spotLightMap,k0.pointShadowMatrix.value=g.state.pointShadowMatrix;return h.numLightProbeGrids=_H(P.state.lightProbeGridArray),h.currentProgram=J8,h.uniformsList=null,J8}function DU(k,v,m,h,g){let G0=f0.get(k),B0=G0.currentProgram.id+","+h+","+g,X0=G0.programVariants.get(B0);if(X0===void 0)X0=TJ(k,v,m),G0.programVariants.set(B0,X0);else G0.currentProgram=X0,G0.uniformsList=null,G0.outputColorSpace=h,G0.toneMapping=g;return X0}function CH(k){if(k.uniformsList===null){let v=k.currentProgram.getUniforms();k.uniformsList=MQ.seqWithValue(v.seq,k.uniforms)}return k.uniformsList}function PH(k,v){let m=f0.get(k);m.outputColorSpace=v.outputColorSpace,m.batching=v.batching,m.batchingColor=v.batchingColor,m.instancing=v.instancing,m.instancingColor=v.instancingColor,m.instancingMorph=v.instancingMorph,m.skinning=v.skinning,m.morphTargets=v.morphTargets,m.morphNormals=v.morphNormals,m.morphColors=v.morphColors,m.morphTargetsCount=v.morphTargetsCount,m.numClippingPlanes=v.numClippingPlanes,m.numIntersection=v.numClipIntersection,m.vertexAlphas=v.vertexAlphas,m.vertexTangents=v.vertexTangents,m.toneMapping=v.toneMapping}function BU(k,v,m,h,g){if(v.isScene!==!0)v=R7;p0.resetTextureUnits();let G0=v.fog,B0=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?v.environment:null,X0=x===null?w.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:i0.workingColorSpace,R0=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,I0=a8.get(h.envMap||B0,R0),m0=h.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,J8=!!m.attributes.tangent&&(!!h.normalMap||h.anisotropy>0),k0=!!m.morphAttributes.position,Q8=!!m.morphAttributes.normal,v8=!!m.morphAttributes.color,V8=Z6;if(h.toneMapped){if(x===null||x.isXRRenderTarget===!0)V8=w.toneMapping}let O8=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,r8=O8!==void 0?O8.length:0,_0=f0.get(h),X7=P.state.lights;if(S8===!0){if(O7===!0||k!==u){let k8=k===u&&h.id===K0;d.setState(h,k,k8)}}let H8=!1,X9=!1;if(h.version===_0.__version){if(_0.needsLights&&_0.lightsStateVersion!==X7.state.version)H8=!0;else if(g.isBatchedMesh&&_0.batching===!1)H8=!0;else if(!g.isBatchedMesh&&_0.batching===!0)H8=!0;else if(g.isBatchedMesh&&_0.batchingColor===!0&&g._colorsTexture===null)H8=!0;else if(g.isBatchedMesh&&_0.batchingColor===!1&&g._colorsTexture!==null)H8=!0;else if(g.isInstancedMesh&&_0.instancing===!1)H8=!0;else if(!g.isInstancedMesh&&_0.instancing===!0)H8=!0;else if(g.isSkinnedMesh&&_0.skinning===!1)H8=!0;else if(!g.isSkinnedMesh&&_0.skinning===!0)H8=!0;else if(g.isInstancedMesh&&_0.instancingColor===!0&&g.instanceColor===null)H8=!0;else if(g.isInstancedMesh&&_0.instancingColor===!1&&g.instanceColor!==null)H8=!0;else if(g.isInstancedMesh&&_0.instancingMorph===!0&&g.morphTexture===null)H8=!0;else if(g.isInstancedMesh&&_0.instancingMorph===!1&&g.morphTexture!==null)H8=!0;else if(_0.envMap!==I0)H8=!0;else if(h.fog===!0&&_0.fog!==G0)H8=!0;else if(_0.numClippingPlanes!==void 0&&(_0.numClippingPlanes!==d.numPlanes||_0.numIntersection!==d.numIntersection))H8=!0;else if(_0.vertexAlphas!==m0)H8=!0;else if(_0.vertexTangents!==J8)H8=!0;else if(_0.morphTargets!==k0)H8=!0;else if(_0.morphNormals!==Q8)H8=!0;else if(_0.morphColors!==v8)H8=!0;else if(_0.morphTargetsCount!==r8)H8=!0;else if(_0.numLightProbeGrids!==_H(P.state.lightProbeGridArray))H8=!0;else if(_0.outputColorSpace!==X0||_0.toneMapping!==V8)X9=!0}else H8=!0,_0.__version=h.version;let t8=_0.currentProgram;if(H8===!0||X9===!0){if(t8=X9===!0?DU(h,v,g,X0,V8):TJ(h,v,g),j&&h.isNodeMaterial)j.onUpdateProgram(h,t8,_0)}let TQ=!1,T6=!1,U9=!1,W8=t8.getUniforms(),n8=_0.uniforms;if(N0.useProgram(t8.program))TQ=!0,T6=!0,U9=!0;if(h.id!==K0)K0=h.id,T6=!0;if(TQ||u!==k){if(N0.buffers.depth.getReversed()&&k.reversedDepth!==!0)k._reversedDepth=!0,k.updateProjectionMatrix();W8.setValue(y,"projectionMatrix",k.projectionMatrix),W8.setValue(y,"viewMatrix",k.matrixWorldInverse);let u8=W8.map.cameraPosition;if(u8!==void 0)u8.setValue(y,j8.setFromMatrixPosition(k.matrixWorld));if(l8.logarithmicDepthBuffer)W8.setValue(y,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(h.isMeshPhongMaterial||h.isMeshToonMaterial||h.isMeshLambertMaterial||h.isMeshBasicMaterial||h.isMeshStandardMaterial||h.isShaderMaterial)W8.setValue(y,"isOrthographic",k.isOrthographicCamera===!0);if(u!==k)u=k,T6=!0,U9=!0}if(_0.needsLights){if(X7.state.sunShadowMap.length>0)W8.setValue(y,"sunShadowMap",X7.state.sunShadowMap,p0);if(X7.state.directionalShadowMap.length>0)W8.setValue(y,"directionalShadowMap",X7.state.directionalShadowMap,p0);if(X7.state.spotShadowMap.length>0)W8.setValue(y,"spotShadowMap",X7.state.spotShadowMap,p0);if(X7.state.pointShadowMap.length>0)W8.setValue(y,"pointShadowMap",X7.state.pointShadowMap,p0)}if(g.isSkinnedMesh){W8.setOptional(y,g,"bindMatrix"),W8.setOptional(y,g,"bindMatrixInverse");let k8=g.skeleton;if(k8){if(k8.boneTexture===null)k8.computeBoneTexture();W8.setValue(y,"boneTexture",k8.boneTexture,p0)}}if(g.isBatchedMesh){if(W8.setOptional(y,g,"batchingTexture"),W8.setValue(y,"batchingTexture",g._matricesTexture,p0),W8.setOptional(y,g,"batchingIdTexture"),W8.setValue(y,"batchingIdTexture",g._indirectTexture,p0),W8.setOptional(y,g,"batchingColorTexture"),g._colorsTexture!==null)W8.setValue(y,"batchingColorTexture",g._colorsTexture,p0)}let d7=m.morphAttributes;if(d7.position!==void 0||d7.normal!==void 0||d7.color!==void 0)S.update(g,m,t8);if(T6||_0.receiveShadow!==g.receiveShadow)_0.receiveShadow=g.receiveShadow,W8.setValue(y,"receiveShadow",g.receiveShadow);if((h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial)&&h.envMap===null&&v.environment!==null)n8.envMapIntensity.value=v.environmentIntensity;if(n8.dfgLUT!==void 0)n8.dfgLUT.value=_F();if(T6){if(W8.setValue(y,"toneMappingExposure",w.toneMappingExposure),_0.needsLights)kU(n8,U9);if(G0&&h.fog===!0)t.refreshFogUniforms(n8,G0);if(t.refreshMaterialUniforms(n8,h,y0,v0,P.state.transmissionRenderTarget[k.id]),_0.needsLights&&_0.numLightProbeGrids>0){let k8=C,u8=0;for(let O6 of P.state.lightProbeGridArray){if(O6.texture===null)continue;k8.textures[u8]=O6.texture,k8.min[u8]=O6.boundingBox.min,k8.max[u8]=O6.boundingBox.max,k8.resolution[u8]=O6.resolution,u8++}for(let O6 in k8)k8[O6].length=u8;n8.probesSH.value=k8.textures,n8.probesMin.value=k8.min,n8.probesMax.value=k8.max,n8.probesResolution.value=k8.resolution}MQ.upload(y,CH(_0),n8,p0)}if(h.isShaderMaterial&&h.uniformsNeedUpdate===!0)MQ.upload(y,CH(_0),n8,p0),h.uniformsNeedUpdate=!1;if(h.isSpriteMaterial)W8.setValue(y,"center",g.center);if(W8.setValue(y,"modelViewMatrix",g.modelViewMatrix),W8.setValue(y,"normalMatrix",g.normalMatrix),W8.setValue(y,"modelMatrix",g.matrixWorld),h.uniformsGroups!==void 0){let k8=h.uniformsGroups;for(let u8=0,O6=k8.length;u8<O6;u8++){let IH=k8[u8];E0.update(IH,t8),E0.bind(IH,t8)}}return t8}function kU(k,v){k.ambientLightColor.needsUpdate=v,k.lightProbe.needsUpdate=v,k.sunLights.needsUpdate=v,k.sunLightShadows.needsUpdate=v,k.directionalLights.needsUpdate=v,k.directionalLightShadows.needsUpdate=v,k.pointLights.needsUpdate=v,k.pointLightShadows.needsUpdate=v,k.spotLights.needsUpdate=v,k.spotLightShadows.needsUpdate=v,k.rectAreaLights.needsUpdate=v,k.hemisphereLights.needsUpdate=v}function _U(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return l},this.getActiveMipmapLevel=function(){return a},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(k,v,m){let h=f0.get(k);if(h.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,h.__autoAllocateDepthBuffer===!1)h.__useRenderToTexture=!1;f0.get(k.texture).__webglTexture=v,f0.get(k.depthTexture).__webglTexture=h.__autoAllocateDepthBuffer?void 0:m,h.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,v){let m=f0.get(k);m.__webglFramebuffer=v,m.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(k,v=0,m=0){x=k,l=v,a=m;let h=null,g=!1,G0=!1;if(k){let X0=f0.get(k);if(X0.__useDefaultFramebuffer!==void 0){N0.bindFramebuffer(y.FRAMEBUFFER,X0.__webglFramebuffer),r.copy(k.viewport),Q0.copy(k.scissor),D0=k.scissorTest,N0.viewport(r),N0.scissor(Q0),N0.setScissorTest(D0),K0=-1;return}else if(X0.__webglFramebuffer===void 0)p0.setupRenderTarget(k);else if(X0.__hasExternalTextures)p0.rebindTextures(k,f0.get(k.texture).__webglTexture,f0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let m0=k.depthTexture;if(X0.__boundDepthTexture!==m0){if(m0!==null&&f0.has(m0)&&(k.width!==m0.image.width||k.height!==m0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");p0.setupDepthRenderbuffer(k)}}let R0=k.texture;if(R0.isData3DTexture||R0.isDataArrayTexture||R0.isCompressedArrayTexture)G0=!0;let I0=f0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(I0[v]))h=I0[v][m];else h=I0[v];g=!0}else if(k.samples>0&&p0.useMultisampledRTT(k)===!1)h=f0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(I0))h=I0[m];else h=I0;r.copy(k.viewport),Q0.copy(k.scissor),D0=k.scissorTest}else r.copy(t0).multiplyScalar(y0).floor(),Q0.copy(d0).multiplyScalar(y0).floor(),D0=B8;if(m!==0)h=p;if(N0.bindFramebuffer(y.FRAMEBUFFER,h))N0.drawBuffers(k,h);if(N0.viewport(r),N0.scissor(Q0),N0.setScissorTest(D0),g){let X0=f0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+v,X0.__webglTexture,m)}else if(G0){let X0=v;for(let R0=0;R0<k.textures.length;R0++){let I0=f0.get(k.textures[R0]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+R0,I0.__webglTexture,m,X0)}}else if(k!==null&&m!==0){let X0=f0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,X0.__webglTexture,m)}K0=-1};function zH(k){let v=f0.get(k);if(v.__readFormat!==k.format||v.__readType!==k.type)v.__readFormat=k.format,v.__readType=k.type,v.__formatReadable=l8.textureFormatReadable(k.format),v.__typeReadable=l8.textureTypeReadable(k.type);return v}if(this.readRenderTargetPixels=function(k,v,m,h,g,G0,B0,X0=0){if(!(k&&k.isWebGLRenderTarget)){b0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let R0=f0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&B0!==void 0){if(R0=R0[B0],Array.isArray(R0))R0=R0[0]}if(R0){N0.bindFramebuffer(y.FRAMEBUFFER,R0);try{let I0=k.textures[X0],m0=I0.format,J8=I0.type;if(k.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+X0);let k0=zH(I0);if(k0.__formatReadable===!1){b0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(k0.__typeReadable===!1){b0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=k.width-h&&(m>=0&&m<=k.height-g))y.readPixels(v,m,h,g,W0.convert(m0),W0.convert(J8),G0)}finally{let I0=x!==null?f0.get(x).__webglFramebuffer:null;N0.bindFramebuffer(y.FRAMEBUFFER,I0)}}},this.readRenderTargetPixelsAsync=async function(k,v,m,h,g,G0,B0,X0=0){if(!(k&&k.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let R0=f0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&B0!==void 0){if(R0=R0[B0],Array.isArray(R0))R0=R0[0]}if(R0)if(v>=0&&v<=k.width-h&&(m>=0&&m<=k.height-g)){N0.bindFramebuffer(y.FRAMEBUFFER,R0);let I0=k.textures[X0],m0=I0.format,J8=I0.type;if(k.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+X0);let k0=zH(I0);if(k0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(k0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Q8=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Q8),y.bufferData(y.PIXEL_PACK_BUFFER,G0.byteLength,y.STREAM_READ),y.readPixels(v,m,h,g,W0.convert(m0),W0.convert(J8),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null);let v8=x!==null?f0.get(x).__webglFramebuffer:null;N0.bindFramebuffer(y.FRAMEBUFFER,v8);let V8=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await BX(y,V8,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Q8),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,G0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(Q8),y.deleteSync(V8),G0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,v=null,m=0){let h=Math.pow(2,-m),g=Math.floor(k.image.width*h),G0=Math.floor(k.image.height*h),B0=v!==null?v.x:0,X0=v!==null?v.y:0;p0.setTexture2D(k,0),y.copyTexSubImage2D(y.TEXTURE_2D,m,0,0,B0,X0,g,G0),N0.unbindTexture()},this.copyTextureToTexture=function(k,v,m=null,h=null,g=0,G0=0){let B0,X0,R0,I0,m0,J8,k0,Q8,v8,V8=k.isCompressedTexture?k.mipmaps[G0]:k.image;if(m!==null)B0=m.max.x-m.min.x,X0=m.max.y-m.min.y,R0=m.isBox3?m.max.z-m.min.z:1,I0=m.min.x,m0=m.min.y,J8=m.isBox3?m.min.z:0;else{let W8=Math.pow(2,-g);if(B0=Math.floor(V8.width*W8),X0=Math.floor(V8.height*W8),k.isDataArrayTexture)R0=V8.depth;else if(k.isData3DTexture)R0=Math.floor(V8.depth*W8);else R0=1;I0=0,m0=0,J8=0}if(h!==null)k0=h.x,Q8=h.y,v8=h.z;else k0=0,Q8=0,v8=0;let O8=W0.convert(v.format),r8=W0.convert(v.type),_0;if(v.isData3DTexture)p0.setTexture3D(v,0),_0=y.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)p0.setTexture2DArray(v,0),_0=y.TEXTURE_2D_ARRAY;else p0.setTexture2D(v,0),_0=y.TEXTURE_2D;N0.activeTexture(y.TEXTURE0),N0.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,v.flipY),N0.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),N0.pixelStorei(y.UNPACK_ALIGNMENT,v.unpackAlignment);let X7=N0.getParameter(y.UNPACK_ROW_LENGTH),H8=N0.getParameter(y.UNPACK_IMAGE_HEIGHT),X9=N0.getParameter(y.UNPACK_SKIP_PIXELS),t8=N0.getParameter(y.UNPACK_SKIP_ROWS),TQ=N0.getParameter(y.UNPACK_SKIP_IMAGES);N0.pixelStorei(y.UNPACK_ROW_LENGTH,V8.width),N0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,V8.height),N0.pixelStorei(y.UNPACK_SKIP_PIXELS,I0),N0.pixelStorei(y.UNPACK_SKIP_ROWS,m0),N0.pixelStorei(y.UNPACK_SKIP_IMAGES,J8);let T6=k.isDataArrayTexture||k.isData3DTexture,U9=v.isDataArrayTexture||v.isData3DTexture;if(k.isDepthTexture){let W8=f0.get(k),n8=f0.get(v),d7=f0.get(W8.__renderTarget),k8=f0.get(n8.__renderTarget);N0.bindFramebuffer(y.READ_FRAMEBUFFER,d7.__webglFramebuffer),N0.bindFramebuffer(y.DRAW_FRAMEBUFFER,k8.__webglFramebuffer);for(let u8=0;u8<R0;u8++){if(T6)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,f0.get(k).__webglTexture,g,J8+u8),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,f0.get(v).__webglTexture,G0,v8+u8);y.blitFramebuffer(I0,m0,I0+B0,m0+X0,k0,Q8,k0+B0,Q8+X0,y.DEPTH_BUFFER_BIT,y.NEAREST)}N0.bindFramebuffer(y.READ_FRAMEBUFFER,null),N0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(g!==0||k.isRenderTargetTexture||f0.has(k)){let W8=f0.get(k),n8=f0.get(v);N0.bindFramebuffer(y.READ_FRAMEBUFFER,o),N0.bindFramebuffer(y.DRAW_FRAMEBUFFER,T);for(let d7=0;d7<R0;d7++){if(T6)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,W8.__webglTexture,g,J8+d7);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,W8.__webglTexture,g);if(U9)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,n8.__webglTexture,G0,v8+d7);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,n8.__webglTexture,G0);if(g!==0)y.blitFramebuffer(I0,m0,I0+B0,m0+X0,k0,Q8,k0+B0,Q8+X0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(U9)y.copyTexSubImage3D(_0,G0,k0,Q8,v8+d7,I0,m0,B0,X0);else y.copyTexSubImage2D(_0,G0,k0,Q8,I0,m0,B0,X0)}N0.bindFramebuffer(y.READ_FRAMEBUFFER,null),N0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(U9)if(k.isDataTexture||k.isData3DTexture)y.texSubImage3D(_0,G0,k0,Q8,v8,B0,X0,R0,O8,r8,V8.data);else if(v.isCompressedArrayTexture)y.compressedTexSubImage3D(_0,G0,k0,Q8,v8,B0,X0,R0,O8,V8.data);else y.texSubImage3D(_0,G0,k0,Q8,v8,B0,X0,R0,O8,r8,V8);else if(k.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,G0,k0,Q8,B0,X0,O8,r8,V8.data);else if(k.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,G0,k0,Q8,V8.width,V8.height,O8,V8.data);else y.texSubImage2D(y.TEXTURE_2D,G0,k0,Q8,B0,X0,O8,r8,V8);if(N0.pixelStorei(y.UNPACK_ROW_LENGTH,X7),N0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,H8),N0.pixelStorei(y.UNPACK_SKIP_PIXELS,X9),N0.pixelStorei(y.UNPACK_SKIP_ROWS,t8),N0.pixelStorei(y.UNPACK_SKIP_IMAGES,TQ),G0===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0)y.generateMipmap(_0);N0.unbindTexture()},this.initRenderTarget=function(k){if(f0.get(k).__webglFramebuffer===void 0)p0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)p0.setTextureCube(k,0);else if(k.isData3DTexture)p0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)p0.setTexture2DArray(k,0);else p0.setTexture2D(k,0);N0.unbindTexture()},this.resetState=function(){l=0,a=0,x=null,N0.reset(),Z0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sZ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=i0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=i0._getUnpackColorSpace()}}function D1(J,Q=!1){let $=J[0].index!==null,W=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),K={},H={},Y=J[0].morphTargetsRelative,X=new Y8;X.morphTargetsRelative=Y;let U=0;for(let G=0;G<J.length;++G){let N=J[G],E=0,q=0;if($!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let F in N.attributes){if(!W.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+F+'" attribute exists among all geometries, or in none of them.'),null;if(K[F]===void 0)K[F]=[];K[F].push(N.attributes[F]),E++}if(E!==W.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(Y!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let F in N.morphAttributes){if(!Z.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(N.morphAttributes[F].length!==J[0].morphAttributes[F].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+F+'" morph attribute.'),null;if(H[F]===void 0)H[F]=[];H[F].push(N.morphAttributes[F]),q++}if(q!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let F;if($)F=N.index.count;else if(N.attributes.position!==void 0)F=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;X.addGroup(U,F,G),U+=F}}if($){let G=0,N=[];for(let E=0;E<J.length;++E){let q=J[E].index;for(let F=0;F<q.count;++F)N.push(q.getX(F)+G);G+=J[E].attributes.position.count}X.setIndex(N)}for(let G in K){let N=V1(K[G]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;X.setAttribute(G,N)}for(let G in H){let N=H[G][0].length;if(N===0)continue;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[G]=[];for(let E=0;E<N;++E){let q=[];for(let M=0;M<H[G].length;++M)q.push(H[G][M][E]);let F=V1(q);if(!F)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;X.morphAttributes[G].push(F)}}return X}function V1(J){let Q,$,W,Z=-1,K=0;for(let U=0;U<J.length;++U){let G=J[U];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=G.itemSize;if($!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(W===void 0)W=G.normalized;if(W!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(Z===-1)Z=G.gpuType;if(Z!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;K+=G.count*$}let H=new Q(K),Y=new b8(H,$,W),X=0;for(let U=0;U<J.length;++U){let G=J[U];if(G.isInterleavedBufferAttribute){let N=X/$;for(let E=0,q=G.count;E<q;E++)for(let F=0;F<$;F++){let M=G.getComponent(E,F);Y.setComponent(E+N,F,M)}}else H.set(G.array,X);X+=G.count*$}if(Z!==void 0)Y.gpuType=Z;return Y}function wK(J,Q){if(Q===pZ)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===UJ||Q===JQ){let $=J.getIndex();if($===null){let K=[],H=J.getAttribute("position");if(H!==void 0){for(let Y=0;Y<H.count;Y++)K.push(Y);J.setIndex(K),$=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let W=$.count-2,Z=[];if(Q===UJ)for(let K=1;K<=W;K++)Z.push($.getX(0)),Z.push($.getX(K)),Z.push($.getX(K+1));else for(let K=0;K<W;K++)if(K%2===0)Z.push($.getX(K)),Z.push($.getX(K+1)),Z.push($.getX(K+2));else Z.push($.getX(K+2)),Z.push($.getX(K+1)),Z.push($.getX(K));if(Z.length/3!==W)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return J.setIndex(Z),J.clearGroups(),J}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}var kJ=Math.PI,k1=2*kJ,l0=(J,Q=0,$=0,W=0)=>{let Z=new E7;return Z.position.set(Q,$,W),J?.add(Z),Z};function Q9(J,Q,$){let W=document.createElement("canvas");W.width=J,W.height=Q,$(W.getContext("2d"),J,Q);let Z=new FJ(W);return Z.colorSpace=N7,Z.anisotropy=4,Z}var B1=68573,J0=()=>(B1=B1*16807%2147483647)/2147483647;function TK(J=!1){return Q9(1024,256,(Q,$,W)=>{Q.fillStyle=J?"#dd9856":"#905338",Q.fillRect(0,0,$,W);for(let Z=0;Z<2000;Z++){let K=J0()*$*1.6-0.6*$,H=J0()*W;Q.strokeStyle=J0()<0.44?"#ffe9b222":"#33140a2c",Q.lineWidth=0.25+J0()**5*6,Q.beginPath(),Q.moveTo(K,H),Q.bezierCurveTo(K+140,H+6,K+250,H-10,K+J0()*680,H+J0()*7),Q.stroke()}for(let Z=0;Z<30000;Z++)Q.fillStyle=J0()>0.5?"#ffcd812a":"#21091730",Q.fillRect(J0()*$,J0()*W,J0()*5,J0()*2);for(let Z=0;Z<3;Z++){Q.save(),Q.translate(J0()*$,J0()*W),Q.scale(4,1),Q.rotate(J0()*0.18);for(let K=1;K<=9;K++)Q.beginPath(),Q.ellipse(0,0,K*1.8,K,0,0,k1),Q.strokeStyle="#2c110935",Q.lineWidth=0.6,Q.stroke();Q.restore()}})}function _1(){let J=Q9(512,256,(Q,$,W)=>{let Z=Q.createLinearGradient(0,0,0,W);for(let[K,H]of[[0,"#86b6ce"],[0.38,"#fee8c9"],[0.47,"#092836"],[0.58,"#6d5851"],[0.82,"#26171d"],[1,"#553c26"]])Z.addColorStop(K,H);Q.fillStyle=Z,Q.fillRect(0,0,$,W);for(let K=0;K<30;K++)Q.fillStyle=["#ffe9a4","#683c25","#0b1922","#9adcec","#fff"][K%5],Q.fillRect(J0()*$,50+J0()*55,2+J0()*26,10+J0()*65)});return J.mapping=KJ,J}var a0=(J,Q=0,$=0.62,W=null)=>new x7({color:J,metalness:Q,roughness:$,map:W}),G6=(J)=>new s8({color:J}),A9={gold:a0(16760661,0.72,0.24),brass:a0(11954737,0.68,0.31),rim:a0(16770723,0.67,0.23),iron:a0(2503493,0.54,0.39),black:a0(1054754,0.26,0.56),silver:a0(10928325,0.74,0.29),teal:a0(554870,0.38,0.28),jade:a0(3253911,0.32,0.32),blue:a0(1324104,0.37,0.31),tire:a0(1907750,0.13,0.86),rust:a0(13258800,0.26,0.35),cream:a0(16768419,0.12,0.58),mint:G6(9306078),light:G6(16773047),plank:a0(16777215,0.08,0.56,TK(!0)),dark:a0(14336186,0.12,0.48,TK()),deck:a0(10261667,0.2,0.39,TK()),rope:a0(10054729),wine:a0(5972017,0.16,0.76)},SK=new Map;function DQ(J,Q){if(!SK.has(J))SK.set(J,Q());return SK.get(J)}var A8=(J,Q,$,W=0,Z=0,K=0)=>{let H=new x8(Q,$);return J.add(H),H.position.set(W,Z,K),H.castShadow=!$.transparent,H.receiveShadow=!0,H};function h0(J,Q,$,W,Z,K,H,Y,X=0){let U=DQ(["b",K,H,Y,X].join(),()=>{let G=X?4:1,N=new i6(K,H,Y,G,G,G);if(!X)return N;X=Math.min(K/2,H/2,Y/2,X);let E=N.attributes.position,q=N.attributes.normal,F=new A,M=new A(K/2-X,H/2-X,Y/2-X),O=M.clone().negate();for(let R=0;R<E.count;R++){F.fromBufferAttribute(E,R);let V=F.clone().clamp(O,M),C=F.sub(V).normalize();V.addScaledVector(C,X),E.setXYZ(R,V.x,V.y,V.z),q.setXYZ(R,C.x,C.y,C.z)}return N});return A8(J,U,Q,$,W,Z)}function T0(J,Q,$,W,Z,K,H,Y="y",X=K,U=24){let G=A8(J,DQ(["c",K,H,X,U].join(),()=>new OJ(X,K,H,U)),Q,$,W,Z);if(Y==="z")G.rotation.x=kJ/2;if(Y==="x")G.rotation.z=-kJ/2;return G}function q7(J,Q,$,W,Z,K,H,Y="z",X=k1){let U=A8(J,DQ(["t",K,H,X].join(),()=>new NQ(K,H,10,40,X)),Q,$,W,Z);if(Y==="x")U.rotation.y=kJ/2;if(Y==="y")U.rotation.x=kJ/2;return U}function E6(J,Q,$,W,Z,K,H=K,Y=K){let X=A8(J,DQ("s",()=>new Y6(1,20,14)),Q,$,W,Z);return X.scale.set(K,H,Y),X}function C8(J,Q,$,W,Z,K=10){let H=new A(...$),Y=new A(...W),X=Y.distanceTo(H),U=H.clone().lerp(Y,0.5),G=T0(J,Q,U.x,U.y,U.z,Z,X,"y",Z,K);return G.quaternion.setFromUnitVectors(new A(0,1,0),Y.sub(H).normalize()),G}function $9(J){J.updateWorldMatrix(!0,!0);let Q=J.matrixWorld.clone().invert(),$=new Map,W=[];J.traverse((Z)=>{if(!Z.isMesh||Array.isArray(Z.material)||Z.material.transparent||Z.isSkinnedMesh)return;let K=$.get(Z.material)||[],H=Z.geometry.clone();H.applyMatrix4(Q.clone().multiply(Z.matrixWorld)),K.push(H),$.set(Z.material,K),W.push(Z)});for(let Z of W)Z.removeFromParent();for(let[Z,K]of $){let H=D1(K);for(let X of K)X.dispose();let Y=A8(J,H,Z);Y.userData.baked=!0}return J}var C1=Q9(128,128,(J)=>{let Q=J.createRadialGradient(64,64,0,64,64,64);for(let[$,W]of[[0,1],[0.12,0.66],[0.36,0.27],[0.65,0.075],[1,0]])Q.addColorStop($,"rgba(255,255,255,"+W+")");J.fillStyle=Q,J.fillRect(0,0,128,128)});function N6(J,Q,$,W,Z,K=16752951,H=0.55){let Y=new z$(new ZQ({map:C1,color:K,transparent:!0,opacity:H,depthWrite:!1,blending:V9}));return Y.position.set(Q,$,W),Y.scale.setScalar(Z),Y.userData.solo=!0,J.add(Y),Y}var CF=new s8({map:C1,color:1444362,transparent:!0,opacity:0.83,depthWrite:!1});function r$(J,Q,$,W,Z,K){let H=A8(J,DQ("shade",()=>new T7(1,1)),CF,Q,$,W);return H.scale.set(Z,K,1),H.rotation.x=-kJ/2,H}var PF=()=>new A,jK=()=>new D8,_J=(J)=>J.getWorldPosition(PF());function BQ(J,Q,$,W=1){let Z=_J(J),K=_J(Q).sub(Z).normalize(),H=$.clone().sub(Z).normalize(),Y=jK().setFromUnitVectors(K,H).multiply(J.getWorldQuaternion(jK())).premultiply(J.parent.getWorldQuaternion(jK()).invert());J.quaternion.slerp(Y,W),J.updateWorldMatrix(!1,!0)}function vK(J,Q,$,W,Z,K=1){let H=_J(J),Y=_J(Q),X=_J($),U=H.distanceTo(Y),G=Y.distanceTo(X),N=W.clone().sub(H),E=n6.clamp(N.length(),Math.abs(U-G)+0.0001,U+G-0.0001);N.normalize();let q=Z.clone().addScaledVector(N,-Z.dot(N)).normalize(),F=(U*U+E*E-G*G)/(2*E),M=Math.sqrt(Math.max(0,U*U-F*F)),O=H.clone().addScaledVector(N,F).addScaledVector(q,M);return BQ(J,Q,O,K),BQ(Q,$,W,K),_J($).distanceTo(W)}function P1(J){let Q=new Map,$=new Map,W=J.clone();return z1(J,W,function(Z,K){Q.set(K,Z),$.set(Z,K)}),W.traverse(function(Z){if(!Z.isSkinnedMesh)return;let K=Z,H=Q.get(Z),Y=H.skeleton.bones;K.skeleton=H.skeleton.clone(),K.bindMatrix.copy(H.bindMatrix),K.skeleton.bones=Y.map(function(X){return $.get(X)}),K.bind(K.skeleton,K.bindMatrix)}),W}function z1(J,Q,$){$(J,Q);for(let W=0;W<J.children.length;W++)z1(J.children[W],Q.children[W],$)}class pK extends I6{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new y1(Q)}),this.register(function(Q){return new f1(Q)}),this.register(function(Q){return new h1(Q)}),this.register(function(Q){return new c1(Q)}),this.register(function(Q){return new n1(Q)}),this.register(function(Q){return new s1(Q)}),this.register(function(Q){return new x1(Q)}),this.register(function(Q){return new g1(Q)}),this.register(function(Q){return new p1(Q)}),this.register(function(Q){return new m1(Q)}),this.register(function(Q){return new v1(Q)}),this.register(function(Q){return new l1(Q)}),this.register(function(Q){return new b1(Q)}),this.register(function(Q){return new u1(Q)}),this.register(function(Q){return new d1(Q)}),this.register(function(Q){return new S1(Q)}),this.register(function(Q){return new bK(Q,r0.EXT_MESHOPT_COMPRESSION)}),this.register(function(Q){return new bK(Q,r0.KHR_MESHOPT_COMPRESSION)}),this.register(function(Q){return new i1(Q)})}load(J,Q,$,W){let Z=this,K;if(this.resourcePath!=="")K=this.resourcePath;else if(this.path!==""){let X=e6.extractUrlBase(J);K=e6.resolveURL(X,this.path)}else K=e6.extractUrlBase(J);this.manager.itemStart(J);let H=function(X){if(W)W(X);else console.error(X);Z.manager.itemError(J),Z.manager.itemEnd(J)},Y=new qQ(this.manager);Y.setPriority(this.priority),Y.setCache(this.cache),Y.setPath(this.path),Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setWithCredentials(this.withCredentials),Y.load(J,function(X){try{Z.parse(X,K,function(U){Q(U),Z.manager.itemEnd(J)},H)}catch(U){H(U)}},$,H)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,$,W){let Z,K={},H={},Y=new TextDecoder;if(typeof J==="string")Z=JSON.parse(J);else if(J instanceof ArrayBuffer)if(Y.decode(new Uint8Array(J,0,4))===o1){try{K[r0.KHR_BINARY_GLTF]=new a1(J)}catch(G){if(W)W(G);return}Z=JSON.parse(K[r0.KHR_BINARY_GLTF].content)}else Z=JSON.parse(Y.decode(J));else Z=J;if(Z.asset===void 0||Z.asset.version[0]<2){if(W)W(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let X=new QU(Z,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});X.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let G=this.pluginCallbacks[U](X);if(!G.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");H[G.name]=G,K[G.name]=!0}if(Z.extensionsUsed)for(let U=0;U<Z.extensionsUsed.length;++U){let G=Z.extensionsUsed[U],N=Z.extensionsRequired||[];switch(G){case r0.KHR_MATERIALS_UNLIT:K[G]=new j1;break;case r0.KHR_DRACO_MESH_COMPRESSION:K[G]=new r1(Z,this.dracoLoader);break;case r0.KHR_TEXTURE_TRANSFORM:K[G]=new t1;break;case r0.KHR_MESH_QUANTIZATION:K[G]=new e1;break;default:if(N.indexOf(G)>=0&&H[G]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+G+'".')}}X.setExtensions(K),X.setPlugins(H),X.parse($,W)}parseAsync(J,Q){let $=this;return new Promise(function(W,Z){$.parse(J,Q,W,Z)})}}function zF(){let J={};return{get:function(Q){return J[Q]},add:function(Q,$){J[Q]=$},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}function P8(J,Q,$){let W=J.json.materials[Q];if(W.extensions&&W.extensions[$])return W.extensions[$];return null}var r0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class S1{constructor(J){this.parser=J,this.name=r0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(Z.extensions&&Z.extensions[this.name]&&Z.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,Z.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,$="light:"+J,W=Q.cache.get($);if(W)return W;let Z=Q.json,Y=((Z.extensions&&Z.extensions[this.name]||{}).lights||[])[J],X,U=new z0(16777215);if(Y.color!==void 0)U.setRGB(Y.color[0],Y.color[1],Y.color[2],A7);let G=Y.range!==void 0?Y.range:0;switch(Y.type){case"directional":X=new I9(U),X.target.position.set(0,0,-1),X.add(X.target);break;case"point":X=new z9(U),X.distance=G;break;case"spot":X=new l$(U),X.distance=G,Y.spot=Y.spot||{},Y.spot.innerConeAngle=Y.spot.innerConeAngle!==void 0?Y.spot.innerConeAngle:0,Y.spot.outerConeAngle=Y.spot.outerConeAngle!==void 0?Y.spot.outerConeAngle:Math.PI/4,X.angle=Y.spot.outerConeAngle,X.penumbra=1-Y.spot.innerConeAngle/Y.spot.outerConeAngle,X.target.position.set(0,0,-1),X.add(X.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+Y.type)}if(X.position.set(0,0,0),q6(X,Y),Y.intensity!==void 0)X.intensity=Y.intensity;return X.name=Q.createUniqueName(Y.name||"light_"+J),W=Promise.resolve(X),Q.cache.add($,W),W}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,$=this.parser,Z=$.json.nodes[J],H=(Z.extensions&&Z.extensions[this.name]||{}).light;if(H===void 0)return null;return this._loadLight(H).then(function(Y){return $._getNodeRef(Q.cache,H,Y)})}}class j1{constructor(){this.name=r0.KHR_MATERIALS_UNLIT}getMaterialType(){return s8}extendParams(J,Q,$){let W=[];J.color=new z0(1,1,1),J.opacity=1;let Z=Q.pbrMetallicRoughness;if(Z){if(Array.isArray(Z.baseColorFactor)){let K=Z.baseColorFactor;J.color.setRGB(K[0],K[1],K[2],A7),J.opacity=K[3]}if(Z.baseColorTexture!==void 0)W.push($.assignTexture(J,"map",Z.baseColorTexture,N7))}return Promise.all(W)}}class v1{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();if($.emissiveStrength!==void 0)Q.emissiveIntensity=$.emissiveStrength;return Promise.resolve()}}class y1{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){return P8(this.parser,J,this.name)!==null?k7:null}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.clearcoatFactor!==void 0)Q.clearcoat=$.clearcoatFactor;if($.clearcoatTexture!==void 0)W.push(this.parser.assignTexture(Q,"clearcoatMap",$.clearcoatTexture));if($.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=$.clearcoatRoughnessFactor;if($.clearcoatRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"clearcoatRoughnessMap",$.clearcoatRoughnessTexture));if($.clearcoatNormalTexture!==void 0){if(W.push(this.parser.assignTexture(Q,"clearcoatNormalMap",$.clearcoatNormalTexture)),$.clearcoatNormalTexture.scale!==void 0){let Z=$.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new L0(Z,Z)}}return Promise.all(W)}}class f1{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(J){return P8(this.parser,J,this.name)!==null?k7:null}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.diffuseRoughness=$.diffuseRoughnessFactor!==void 0?$.diffuseRoughnessFactor:0,$.diffuseRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"diffuseRoughnessMap",$.diffuseRoughnessTexture));return Promise.all(W)}}class h1{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_DISPERSION}getMaterialType(J){return P8(this.parser,J,this.name)!==null?k7:null}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();return Q.dispersion=$.dispersion!==void 0?$.dispersion:0,Promise.resolve()}}class b1{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){return P8(this.parser,J,this.name)!==null?k7:null}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.iridescenceFactor!==void 0)Q.iridescence=$.iridescenceFactor;if($.iridescenceTexture!==void 0)W.push(this.parser.assignTexture(Q,"iridescenceMap",$.iridescenceTexture));if($.iridescenceIor!==void 0)Q.iridescenceIOR=$.iridescenceIor;if($.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessMinimum=$.iridescenceThicknessMinimum;if($.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessMaximum=$.iridescenceThicknessMaximum;if($.iridescenceThicknessTexture!==void 0)W.push(this.parser.assignTexture(Q,"iridescenceThicknessMap",$.iridescenceThicknessTexture));return Promise.all(W)}}class x1{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_SHEEN}getMaterialType(J){return P8(this.parser,J,this.name)!==null?k7:null}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.sheenColor=new z0(0,0,0),Q.sheenRoughness=0,Q.sheen=1,$.sheenColorFactor!==void 0){let Z=$.sheenColorFactor;Q.sheenColor.setRGB(Z[0],Z[1],Z[2],A7)}if($.sheenRoughnessFactor!==void 0)Q.sheenRoughness=$.sheenRoughnessFactor;if($.sheenColorTexture!==void 0)W.push(this.parser.assignTexture(Q,"sheenColorMap",$.sheenColorTexture,N7));if($.sheenRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"sheenRoughnessMap",$.sheenRoughnessTexture));return Promise.all(W)}}class g1{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){return P8(this.parser,J,this.name)!==null?k7:null}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.transmissionFactor!==void 0)Q.transmission=$.transmissionFactor;if($.transmissionTexture!==void 0)W.push(this.parser.assignTexture(Q,"transmissionMap",$.transmissionTexture));return Promise.all(W)}}class p1{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_VOLUME}getMaterialType(J){return P8(this.parser,J,this.name)!==null?k7:null}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.thickness=$.thicknessFactor!==void 0?$.thicknessFactor:0,$.thicknessTexture!==void 0)W.push(this.parser.assignTexture(Q,"thicknessMap",$.thicknessTexture));Q.attenuationDistance=$.attenuationDistance||1/0;let Z=$.attenuationColor||[1,1,1];return Q.attenuationColor=new z0().setRGB(Z[0],Z[1],Z[2],A7),Promise.all(W)}}class m1{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_IOR}getMaterialType(J){return P8(this.parser,J,this.name)!==null?k7:null}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();if(Q.ior=$.ior!==void 0?$.ior:1.5,Q.ior===0)Q.ior=1000;return Promise.resolve()}}class l1{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_SPECULAR}getMaterialType(J){return P8(this.parser,J,this.name)!==null?k7:null}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.specularIntensity=$.specularFactor!==void 0?$.specularFactor:1,$.specularTexture!==void 0)W.push(this.parser.assignTexture(Q,"specularIntensityMap",$.specularTexture));let Z=$.specularColorFactor||[1,1,1];if(Q.specularColor=new z0().setRGB(Z[0],Z[1],Z[2],A7),$.specularColorTexture!==void 0)W.push(this.parser.assignTexture(Q,"specularColorMap",$.specularColorTexture,N7));return Promise.all(W)}}class d1{constructor(J){this.parser=J,this.name=r0.EXT_MATERIALS_BUMP}getMaterialType(J){return P8(this.parser,J,this.name)!==null?k7:null}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.bumpScale=$.bumpFactor!==void 0?$.bumpFactor:1,$.bumpTexture!==void 0)W.push(this.parser.assignTexture(Q,"bumpMap",$.bumpTexture));return Promise.all(W)}}class u1{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){return P8(this.parser,J,this.name)!==null?k7:null}extendMaterialParams(J,Q){let $=P8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.anisotropyStrength!==void 0)Q.anisotropy=$.anisotropyStrength;if($.anisotropyRotation!==void 0)Q.anisotropyRotation=$.anisotropyRotation;if($.anisotropyTexture!==void 0)W.push(this.parser.assignTexture(Q,"anisotropyMap",$.anisotropyTexture));return Promise.all(W)}}class c1{constructor(J){this.parser=J,this.name=r0.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,$=Q.json,W=$.textures[J];if(!W.extensions||!W.extensions[this.name])return null;let Z=W.extensions[this.name],K=Q.options.ktx2Loader;if(!K)if($.extensionsRequired&&$.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,Z.source,K)}}class n1{constructor(J){this.parser=J,this.name=r0.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=W.images[K.source],Y=$.textureLoader;if(H.uri){let X=$.options.manager.getHandler(H.uri);if(X!==null)Y=X}return $.loadTextureImage(J,K.source,Y)}}class s1{constructor(J){this.parser=J,this.name=r0.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=W.images[K.source],Y=$.textureLoader;if(H.uri){let X=$.options.manager.getHandler(H.uri);if(X!==null)Y=X}return $.loadTextureImage(J,K.source,Y)}}class bK{constructor(J,Q){this.name=Q,this.parser=J}loadBufferView(J){let Q=this.parser.json,$=Q.bufferViews[J];if($.extensions&&$.extensions[this.name]){let W=$.extensions[this.name],Z=this.parser.getDependency("buffer",W.buffer),K=this.parser.options.meshoptDecoder;if(!K||!K.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return Z.then(function(H){let Y=W.byteOffset||0,X=W.byteLength||0,U=W.count,G=W.byteStride,N=new Uint8Array(H,Y,X);if(K.decodeGltfBufferAsync)return K.decodeGltfBufferAsync(U,G,N,W.mode,W.filter).then(function(E){return E.buffer});else return K.ready.then(function(){let E=new ArrayBuffer(U*G);return K.decodeGltfBuffer(new Uint8Array(E),U,G,N,W.mode,W.filter),E})})}else return null}}class i1{constructor(J){this.name=r0.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,$=Q.nodes[J];if(!$.extensions||!$.extensions[this.name]||$.mesh===void 0)return null;let W=Q.meshes[$.mesh];for(let X of W.primitives)if(X.mode!==g7.TRIANGLES&&X.mode!==g7.TRIANGLE_STRIP&&X.mode!==g7.TRIANGLE_FAN&&X.mode!==void 0)return null;let K=$.extensions[this.name].attributes,H=[],Y={};for(let X in K)H.push(this.parser.getDependency("accessor",K[X]).then((U)=>{return Y[X]=U,Y[X]}));if(H.length<1)return null;return H.push(this.parser.createNodeMesh(J)),Promise.all(H).then((X)=>{let U=X.pop(),G=U.isGroup?U.children:[U],N=X[0].count,E=[];for(let q of G){let F=new x0,M=new A,O=new D8,R=new A(1,1,1),V=new A$(q.geometry,q.material,N);for(let B=0;B<N;B++){if(Y.TRANSLATION)M.fromBufferAttribute(Y.TRANSLATION,B);if(Y.ROTATION)O.fromBufferAttribute(Y.ROTATION,B);if(Y.SCALE)R.fromBufferAttribute(Y.SCALE,B);V.setMatrixAt(B,F.compose(M,O,R))}let C=null;for(let B in Y)if(B==="_COLOR_0"){let P=Y[B];V.instanceColor=new m6(P.array,P.itemSize,P.normalized)}else if(B!=="TRANSLATION"&&B!=="ROTATION"&&B!=="SCALE"){if(C===null){let z=V.geometry;C=new Y8,C.name=z.name;for(let L in z.attributes)C.setAttribute(L,z.attributes[L]);for(let L in z.morphAttributes)C.morphAttributes[L]=z.morphAttributes[L];if(z.index!==null)C.setIndex(z.index);C.morphTargetsRelative=z.morphTargetsRelative;for(let L of z.groups)C.addGroup(L.start,L.count,L.materialIndex);if(z.boundingBox!==null)C.boundingBox=z.boundingBox.clone();if(z.boundingSphere!==null)C.boundingSphere=z.boundingSphere.clone();C.drawRange.start=z.drawRange.start,C.drawRange.count=z.drawRange.count,C.userData=Object.assign({},z.userData),V.geometry=C}let P=Y[B];C.setAttribute(B,new m6(P.array,P.itemSize,P.normalized))}R8.prototype.copy.call(V,q),this.parser.assignFinalMaterial(V),E.push(V)}if(U.isGroup)return U.clear(),U.add(...E),U;return E[0]})}}var o1="glTF",kQ=12,I1={JSON:1313821514,BIN:5130562};class a1{constructor(J){this.name=r0.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,kQ),$=new TextDecoder;if(this.header={magic:$.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==o1)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let W=this.header.length-kQ,Z=new DataView(J,kQ),K=0;while(K<W){let H=Z.getUint32(K,!0);K+=4;let Y=Z.getUint32(K,!0);if(K+=4,Y===I1.JSON){let X=new Uint8Array(J,kQ+K,H);this.content=$.decode(X)}else if(Y===I1.BIN){let X=kQ+K;this.body=J.slice(X,X+H)}K+=H}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class r1{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=r0.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let $=this.json,W=this.dracoLoader,Z=J.extensions[this.name].bufferView,K=J.extensions[this.name].attributes,H={},Y={},X={};for(let U in K){let G=xK[U]||U.toLowerCase();H[G]=K[U]}for(let U in J.attributes){let G=xK[U]||U.toLowerCase();if(K[U]!==void 0){let N=$.accessors[J.attributes[U]],E=CJ[N.componentType];X[G]=E.name,Y[G]=N.normalized===!0}}return Q.getDependency("bufferView",Z).then(function(U){return new Promise(function(G,N){W.decodeDracoFile(U,function(E){for(let q in E.attributes){let F=E.attributes[q],M=Y[q];if(M!==void 0)F.normalized=M}G(E)},H,X,A7,N)})})}}class t1{constructor(){this.name=r0.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);if(Q.rotation!==void 0){let $=Math.cos(J.rotation),W=Math.sin(J.rotation);J.matrix.set(J.repeat.x*$,J.repeat.y*W,J.offset.x,-J.repeat.x*W,J.repeat.y*$,J.offset.y,0,0,1),J.matrixAutoUpdate=!1}return J.needsUpdate=!0,J}}class e1{constructor(){this.name=r0.KHR_MESH_QUANTIZATION}}class mK extends z6{constructor(J,Q,$,W){super(J,Q,$,W)}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W*3+W;for(let K=0;K!==W;K++)Q[K]=$[Z+K];return Q}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=H*2,X=H*3,U=W-Q,G=($-Q)/U,N=G*G,E=N*G,q=J*X,F=q-X,M=-2*E+3*N,O=E-N,R=1-M,V=O-N+G;for(let C=0;C!==H;C++){let B=K[F+C+H],P=K[F+C+Y]*U,z=K[q+C+H],L=K[q+C]*U;Z[C]=R*B+V*P+M*z+O*L}return Z}}var IF=new D8;class JU extends mK{interpolate_(J,Q,$,W){let Z=super.interpolate_(J,Q,$,W);return IF.fromArray(Z).normalize().toArray(Z),Z}}var g7={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},CJ={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},A1={9728:s7,9729:Z7,9984:N$,9985:YJ,9986:D9,9987:i7},w1={33071:HJ,33648:E$,10497:d6},yK={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xK={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},W9={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},AF={CUBICSPLINE:void 0,LINEAR:V$,STEP:gZ},fK={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wF(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new x7({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:l6});return J.DefaultMaterial}function w9(J,Q,$){for(let W in $.extensions)if(J[W]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[W]=$.extensions[W]}function q6(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function TF(J,Q,$){let W=!1,Z=!1,K=!1;for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if(N.POSITION!==void 0)W=!0;if(N.NORMAL!==void 0)Z=!0;if(N.COLOR_0!==void 0)K=!0;if(W&&Z&&K)break}if(!W&&!Z&&!K)return Promise.resolve(J);let H=[],Y=[],X=[];for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if(W){let E=N.POSITION!==void 0?$.getDependency("accessor",N.POSITION):J.attributes.position;H.push(E)}if(Z){let E=N.NORMAL!==void 0?$.getDependency("accessor",N.NORMAL):J.attributes.normal;Y.push(E)}if(K){let E=N.COLOR_0!==void 0?$.getDependency("accessor",N.COLOR_0):J.attributes.color;X.push(E)}}return Promise.all([Promise.all(H),Promise.all(Y),Promise.all(X)]).then(function(U){let G=U[0],N=U[1],E=U[2];if(W)J.morphAttributes.position=G;if(Z)J.morphAttributes.normal=N;if(K)J.morphAttributes.color=E;return J.morphTargetsRelative=!0,J})}function SF(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let $=0,W=Q.weights.length;$<W;$++)J.morphTargetInfluences[$]=Q.weights[$];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let $=Q.extras.targetNames;if(J.morphTargetInfluences.length===$.length){J.morphTargetDictionary={};for(let W=0,Z=$.length;W<Z;W++)J.morphTargetDictionary[$[W]]=W}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jF(J){let Q,$=J.extensions&&J.extensions[r0.KHR_DRACO_MESH_COMPRESSION];if($)Q="draco:"+$.bufferView+":"+$.indices+":"+hK($.attributes);else Q=J.indices+":"+hK(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let W=0,Z=J.targets.length;W<Z;W++)Q+=":"+hK(J.targets[W]);return Q}function hK(J){let Q="",$=Object.keys(J).sort();for(let W=0,Z=$.length;W<Z;W++)Q+=$[W]+":"+J[$[W]]+";";return Q}function gK(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vF(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var yF=new x0;class QU{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new zF,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let $=!1,W=-1,Z=!1,K=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let H=navigator.userAgent;$=/^((?!chrome|android).)*safari/i.test(H)===!0;let Y=H.match(/Version\/(\d+)/);W=$&&Y?parseInt(Y[1],10):-1,Z=H.indexOf("Firefox")>-1,K=Z?H.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||$&&W<17||Z&&K<98)this.textureLoader=new MJ(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new d$(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qQ(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let $=this,W=this.json,Z=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(K){return K._markDefs&&K._markDefs()}),Promise.all(this._invokeAll(function(K){return K.beforeRoot&&K.beforeRoot()})).then(function(){return Promise.all([$.getDependencies("scene"),$.getDependencies("animation"),$.getDependencies("camera")])}).then(function(K){let H={scene:K[0][W.scene||0],scenes:K[0],animations:K[1],cameras:K[2],asset:W.asset,parser:$,userData:{}};return w9(Z,H,W),q6(H,W),Promise.all($._invokeAll(function(Y){return Y.afterRoot&&Y.afterRoot(H)})).then(function(){for(let Y of H.scenes)Y.updateMatrixWorld();J(H)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],$=this.json.meshes||[];for(let W=0,Z=Q.length;W<Z;W++){let K=Q[W].joints;for(let H=0,Y=K.length;H<Y;H++)J[K[H]].isBone=!0}for(let W=0,Z=J.length;W<Z;W++){let K=J[W];if(K.mesh!==void 0){if(this._addNodeRef(this.meshCache,K.mesh),K.skin!==void 0)$[K.mesh].isSkinnedMesh=!0}if(K.camera!==void 0)this._addNodeRef(this.cameraCache,K.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,$){if(J.refs[Q]<=1)return $;let W=$.clone(),Z=(K,H)=>{let Y=this.associations.get(K);if(Y!=null)this.associations.set(H,Y);for(let[X,U]of K.children.entries())Z(U,H.children[X])};return Z($,W),W.name+="_instance_"+J.uses[Q]++,W}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let $=0;$<Q.length;$++){let W=J(Q[$]);if(W)return W}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let $=[];for(let W=0;W<Q.length;W++){let Z=J(Q[W]);if(Z)$.push(Z)}return $}getDependency(J,Q){let $=J+":"+Q,W=this.cache.get($);if(!W){switch(J){case"scene":W=this.loadScene(Q);break;case"node":W=this._invokeOne(function(Z){return Z.loadNode&&Z.loadNode(Q)});break;case"mesh":W=this._invokeOne(function(Z){return Z.loadMesh&&Z.loadMesh(Q)});break;case"accessor":W=this.loadAccessor(Q);break;case"bufferView":W=this._invokeOne(function(Z){return Z.loadBufferView&&Z.loadBufferView(Q)});break;case"buffer":W=this.loadBuffer(Q);break;case"material":W=this._invokeOne(function(Z){return Z.loadMaterial&&Z.loadMaterial(Q)});break;case"texture":W=this._invokeOne(function(Z){return Z.loadTexture&&Z.loadTexture(Q)});break;case"skin":W=this.loadSkin(Q);break;case"animation":W=this._invokeOne(function(Z){return Z.loadAnimation&&Z.loadAnimation(Q)});break;case"camera":W=this.loadCamera(Q);break;default:if(W=this._invokeOne(function(Z){return Z!=this&&Z.getDependency&&Z.getDependency(J,Q)}),!W)throw Error("Unknown type: "+J);break}this.cache.add($,W)}return W}getDependencies(J){let Q=this.cache.get(J);if(!Q){let $=this,W=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all(W.map(function(Z,K){return $.getDependency(J,K)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],$=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[r0.KHR_BINARY_GLTF].body);let W=this.options;return new Promise(function(Z,K){$.load(e6.resolveURL(Q.uri,W.path),Z,void 0,function(){K(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function($){let W=Q.byteLength||0,Z=Q.byteOffset||0;return $.slice(Z,Z+W)})}loadAccessor(J){let Q=this,$=this.json,W=this.json.accessors[J];if(W.bufferView===void 0&&W.sparse===void 0){let K=yK[W.type],H=CJ[W.componentType],Y=W.normalized===!0,X=new H(W.count*K);return Promise.resolve(new b8(X,K,Y))}let Z=[];if(W.bufferView!==void 0)Z.push(this.getDependency("bufferView",W.bufferView));else Z.push(null);if(W.sparse!==void 0)Z.push(this.getDependency("bufferView",W.sparse.indices.bufferView)),Z.push(this.getDependency("bufferView",W.sparse.values.bufferView));return Promise.all(Z).then(function(K){let H=K[0],Y=yK[W.type],X=CJ[W.componentType],U=X.BYTES_PER_ELEMENT,G=U*Y,N=W.byteOffset||0,E=W.bufferView!==void 0?$.bufferViews[W.bufferView].byteStride:void 0,q=W.normalized===!0,F,M;if(E&&E!==G){let O=Math.floor(N/E),R="InterleavedBuffer:"+W.bufferView+":"+W.componentType+":"+O+":"+W.count,V=Q.cache.get(R);if(!V)F=new X(H,O*E,W.count*E/U),V=new GJ(F,E/U),Q.cache.add(R,V);M=new p6(V,Y,N%E/U,q)}else{if(H===null)F=new X(W.count*Y);else F=new X(H,N,W.count*Y);M=new b8(F,Y,q)}if(W.sparse!==void 0){let O=yK.SCALAR,R=CJ[W.sparse.indices.componentType],V=W.sparse.indices.byteOffset||0,C=W.sparse.values.byteOffset||0,B=new R(K[1],V,W.sparse.count*O),P=new X(K[2],C,W.sparse.count*Y);if(H!==null)M=new b8(M.array.slice(),M.itemSize,M.normalized);M.normalized=!1;for(let z=0,L=B.length;z<L;z++){let _=B[z];if(M.setX(_,P[z*Y]),Y>=2)M.setY(_,P[z*Y+1]);if(Y>=3)M.setZ(_,P[z*Y+2]);if(Y>=4)M.setW(_,P[z*Y+3]);if(Y>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=q}return M})}loadTexture(J){let Q=this.json,$=this.options,Z=Q.textures[J].source,K=Q.images[Z],H=this.textureLoader;if(K.uri){let Y=$.manager.getHandler(K.uri);if(Y!==null)H=Y}return this.loadTextureImage(J,Z,H)}loadTextureImage(J,Q,$){let W=this,Z=this.json,K=Z.textures[J],H=Z.images[Q],Y=(H.uri||H.bufferView)+":"+K.sampler;if(this.textureCache[Y])return this.textureCache[Y];let X=this.loadImageSource(Q,$).then(function(U){if(U.flipY=!1,U.name=K.name||H.name||"",U.name===""&&typeof H.uri==="string"&&H.uri.startsWith("data:image/")===!1)U.name=H.uri;let N=(Z.samplers||{})[K.sampler]||{};return U.magFilter=A1[N.magFilter]||Z7,U.minFilter=A1[N.minFilter]||i7,U.wrapS=w1[N.wrapS]||d6,U.wrapT=w1[N.wrapT]||d6,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==s7&&U.minFilter!==Z7,W.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[Y]=X,X}loadImageSource(J,Q){let $=this,W=this.json,Z=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((N)=>N.clone());let K=W.images[J],H=self.URL||self.webkitURL,Y=K.uri||"",X=!1,U;if(Q.isKTX2Loader===!0&&K.bufferView!==void 0)U=$.getDependency("bufferView",K.bufferView).then(function(N){return new Promise(function(E,q){Q.parse(N,E,q)})});else{if(K.bufferView!==void 0)Y=$.getDependency("bufferView",K.bufferView).then(function(N){X=!0;let E=new Blob([N],{type:K.mimeType});return Y=H.createObjectURL(E),Y});else if(K.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");U=Promise.resolve(Y).then(function(N){return new Promise(function(E,q){let F=E;if(Q.isImageBitmapLoader===!0)F=function(M){let O=new _8(M);O.needsUpdate=!0,E(O)};Q.load(e6.resolveURL(N,Z.path),F,void 0,q)})})}let G=U.then(function(N){if(X===!0)H.revokeObjectURL(Y);return q6(N,K),N.userData.mimeType=K.mimeType||vF(K.uri),N}).catch(function(N){throw console.error("THREE.GLTFLoader: Couldn't load texture",Y),N});return this.sourceCache[J]=G,G}assignTexture(J,Q,$,W){let Z=this;return this.getDependency("texture",$.index).then(function(K){if(!K)return null;if($.texCoord!==void 0&&$.texCoord>0)K=K.clone(),K.channel=$.texCoord;if(Z.extensions[r0.KHR_TEXTURE_TRANSFORM]){let H=$.extensions!==void 0?$.extensions[r0.KHR_TEXTURE_TRANSFORM]:void 0;if(H){let Y=Z.associations.get(K);K=Z.extensions[r0.KHR_TEXTURE_TRANSFORM].extendTexture(K,H),Z.associations.set(K,Y)}}if(W!==void 0)K.colorSpace=W;return J[Q]=K,K})}assignFinalMaterial(J){let{geometry:Q,material:$}=J,W=Q.attributes.tangent===void 0,Z=Q.attributes.color!==void 0,K=Q.attributes.normal===void 0;if(J.isPoints){let H="PointsMaterial:"+$.uuid,Y=this.cache.get(H);if(!Y)Y=new UQ,B7.prototype.copy.call(Y,$),Y.color.copy($.color),Y.map=$.map,Y.sizeAttenuation=!1,this.cache.add(H,Y);$=Y}else if(J.isLine){let H="LineBasicMaterial:"+$.uuid,Y=this.cache.get(H);if(!Y)Y=new XQ,B7.prototype.copy.call(Y,$),Y.color.copy($.color),Y.map=$.map,this.cache.add(H,Y);$=Y}if(W||Z||K){let H="ClonedMaterial:"+$.uuid+":";if(W)H+="derivative-tangents:";if(Z)H+="vertex-colors:";if(K)H+="flat-shading:";let Y=this.cache.get(H);if(!Y){if(Y=$.clone(),Z)Y.vertexColors=!0;if(K)Y.flatShading=!0;if(W){if(Y.normalScale)Y.normalScale.y*=-1;if(Y.clearcoatNormalScale)Y.clearcoatNormalScale.y*=-1}this.cache.add(H,Y),this.associations.set(Y,this.associations.get($))}$=Y}J.material=$}getMaterialType(){return x7}loadMaterial(J){let Q=this,$=this.json,W=this.extensions,Z=$.materials[J],K,H={},Y=Z.extensions||{},X=[];if(Y[r0.KHR_MATERIALS_UNLIT]){let G=W[r0.KHR_MATERIALS_UNLIT];K=G.getMaterialType(),X.push(G.extendParams(H,Z,Q))}else{let G=Z.pbrMetallicRoughness||{};if(H.color=new z0(1,1,1),H.opacity=1,Array.isArray(G.baseColorFactor)){let N=G.baseColorFactor;H.color.setRGB(N[0],N[1],N[2],A7),H.opacity=N[3]}if(G.baseColorTexture!==void 0)X.push(Q.assignTexture(H,"map",G.baseColorTexture,N7));if(H.metalness=G.metallicFactor!==void 0?G.metallicFactor:1,H.roughness=G.roughnessFactor!==void 0?G.roughnessFactor:1,G.metallicRoughnessTexture!==void 0)X.push(Q.assignTexture(H,"metalnessMap",G.metallicRoughnessTexture)),X.push(Q.assignTexture(H,"roughnessMap",G.metallicRoughnessTexture));K=this._invokeOne(function(N){return N.getMaterialType&&N.getMaterialType(J)}),X.push(Promise.all(this._invokeAll(function(N){return N.extendMaterialParams&&N.extendMaterialParams(J,H)})))}if(Z.doubleSided===!0)H.side=I8;let U=Z.alphaMode||fK.OPAQUE;if(U===fK.BLEND)H.transparent=!0,H.depthWrite=!1;else if(H.transparent=!1,U===fK.MASK)H.alphaTest=Z.alphaCutoff!==void 0?Z.alphaCutoff:0.5;if(Z.normalTexture!==void 0&&K!==s8){if(X.push(Q.assignTexture(H,"normalMap",Z.normalTexture)),H.normalScale=new L0(1,1),Z.normalTexture.scale!==void 0){let G=Z.normalTexture.scale;H.normalScale.set(G,G)}}if(Z.occlusionTexture!==void 0&&K!==s8){if(X.push(Q.assignTexture(H,"aoMap",Z.occlusionTexture)),Z.occlusionTexture.strength!==void 0)H.aoMapIntensity=Z.occlusionTexture.strength}if(Z.emissiveFactor!==void 0&&K!==s8){let G=Z.emissiveFactor;H.emissive=new z0().setRGB(G[0],G[1],G[2],A7)}if(Z.emissiveTexture!==void 0&&K!==s8)X.push(Q.assignTexture(H,"emissiveMap",Z.emissiveTexture,N7));return Promise.all(X).then(function(){let G=new K(H);if(Z.name)G.name=Z.name;if(q6(G,Z),Q.associations.set(G,{materials:J}),Z.extensions)w9(W,G,Z);return G})}createUniqueName(J){let Q=K8.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,$=this.extensions,W=this.primitiveCache;function Z(H){return $[r0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(H,Q).then(function(Y){return T1(Y,H,Q)})}let K=[];for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=jF(X),G=W[U];if(G)K.push(G.promise);else{let N;if(X.extensions&&X.extensions[r0.KHR_DRACO_MESH_COMPRESSION])N=Z(X);else N=T1(new Y8,X,Q);if(X.mode===g7.TRIANGLE_STRIP)N=N.then((E)=>wK(E,JQ));else if(X.mode===g7.TRIANGLE_FAN)N=N.then((E)=>wK(E,UJ));W[U]={primitive:X,promise:N},K.push(N)}}return Promise.all(K)}loadMesh(J){let Q=this,$=this.json,W=this.extensions,Z=$.meshes[J],K=Z.primitives,H=[];for(let Y=0,X=K.length;Y<X;Y++){let U=K[Y].material===void 0?wF(this.cache):this.getDependency("material",K[Y].material);H.push(U)}return H.push(Q.loadGeometries(K)),Promise.all(H).then(async function(Y){let X=Y.slice(0,Y.length-1),U=Y[Y.length-1],G=[];for(let E=0,q=U.length;E<q;E++){let F=U[E],M=K[E],O,R=X[E];if(M.mode===g7.TRIANGLES||M.mode===g7.TRIANGLE_STRIP||M.mode===g7.TRIANGLE_FAN||M.mode===void 0){let V=Z.isSkinnedMesh===!0,C=F.hasAttribute("skinIndex")&&F.hasAttribute("skinWeight");if(V&&C===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(O=V&&C?new I$(F,R):new x8(F,R),O.isSkinnedMesh===!0)O.normalizeSkinWeights()}else if(M.mode===g7.LINES)O=new T$(F,R);else if(M.mode===g7.LINE_STRIP)O=new NJ(F,R);else if(M.mode===g7.LINE_LOOP)O=new S$(F,R);else if(M.mode===g7.POINTS)O=new qJ(F,R);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);if(Object.keys(O.geometry.morphAttributes).length>0)SF(O,Z);if(O.name=Q.createUniqueName(Z.name||"mesh_"+J),q6(O,Z),M.extensions)w9(W,O,M);Q.assignFinalMaterial(O),G.push(O)}for(let E=0,q=G.length;E<q;E++)Q.associations.set(G[E],{meshes:J,primitives:E});if(G.length===1){if(Z.extensions)w9(W,G[0],Z);return G[0]}let N=new E7;if(Z.extensions)w9(W,N,Z);Q.associations.set(N,{meshes:J});for(let E=0,q=G.length;E<q;E++)N.add(G[E]);return N})}loadCamera(J){let Q,$=this.json.cameras[J],W=$[$.type];if(!W){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if($.type==="perspective")Q=new f8(n6.radToDeg(W.yfov),W.aspectRatio||1,W.znear||1,W.zfar||2000000);else if($.type==="orthographic")Q=new DJ(-W.xmag,W.xmag,W.ymag,-W.ymag,W.znear,W.zfar);if($.name)Q.name=this.createUniqueName($.name);return q6(Q,$),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],$=[];for(let W=0,Z=Q.joints.length;W<Z;W++)$.push(this._loadNodeShallow(Q.joints[W]));if(Q.inverseBindMatrices!==void 0)$.push(this.getDependency("accessor",Q.inverseBindMatrices));else $.push(null);return Promise.all($).then(function(W){let Z=W.pop(),K=W,H=[],Y=[];for(let X=0,U=K.length;X<U;X++){let G=K[X];if(G){H.push(G);let N=new x0;if(Z!==null)N.fromArray(Z.array,X*16);Y.push(N)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[X])}return new YQ(H,Y)})}loadAnimation(J){let Q=this.json,$=this,W=Q.animations[J],Z=W.name?W.name:"animation_"+J,K=[],H=[],Y=[],X=[],U=[];for(let G=0,N=W.channels.length;G<N;G++){let E=W.channels[G],q=W.samplers[E.sampler],F=E.target,M=F.node,O=W.parameters!==void 0?W.parameters[q.input]:q.input,R=W.parameters!==void 0?W.parameters[q.output]:q.output;if(F.node===void 0)continue;K.push(this.getDependency("node",M)),H.push(this.getDependency("accessor",O)),Y.push(this.getDependency("accessor",R)),X.push(q),U.push(F)}return Promise.all([Promise.all(K),Promise.all(H),Promise.all(Y),Promise.all(X),Promise.all(U)]).then(function(G){let N=G[0],E=G[1],q=G[2],F=G[3],M=G[4],O=[];for(let V=0,C=N.length;V<C;V++){let B=N[V],P=E[V],z=q[V],L=F[V],_=M[V];if(B===void 0)continue;if(B.updateMatrix)B.updateMatrix();let w=$._createAnimationTracks(B,P,z,L,_);if(w)for(let b=0;b<w.length;b++)O.push(w[b])}let R=new QJ(Z,void 0,O);return q6(R,W),R})}createNodeMesh(J){let Q=this.json,$=this,W=Q.nodes[J];if(W.mesh===void 0)return null;return $.getDependency("mesh",W.mesh).then(function(Z){let K=$._getNodeRef($.meshCache,W.mesh,Z);if(W.weights!==void 0)K.traverse(function(H){if(!H.isMesh)return;for(let Y=0,X=W.weights.length;Y<X;Y++)H.morphTargetInfluences[Y]=W.weights[Y]});return K})}loadNode(J){let Q=this.json,$=this,W=Q.nodes[J],Z=$._loadNodeShallow(J),K=[],H=W.children||[];for(let X=0,U=H.length;X<U;X++)K.push($.getDependency("node",H[X]));let Y=W.skin===void 0?Promise.resolve(null):$.getDependency("skin",W.skin);return Promise.all([Z,Promise.all(K),Y]).then(function(X){let U=X[0],G=X[1],N=X[2];if(N!==null)U.traverse(function(E){if(!E.isSkinnedMesh)return;E.bind(N,yF)});for(let E=0,q=G.length;E<q;E++)U.add(G[E]);if(U.userData.pivot!==void 0&&G.length>0){let E=U.userData.pivot,q=G[0];U.pivot=new A().fromArray(E),U.position.x-=E[0],U.position.y-=E[1],U.position.z-=E[2],q.position.set(0,0,0),delete U.userData.pivot}return U})}_loadNodeShallow(J){let Q=this.json,$=this.extensions,W=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let Z=Q.nodes[J],K=Z.name?W.createUniqueName(Z.name):"",H=[],Y=W._invokeOne(function(X){return X.createNodeMesh&&X.createNodeMesh(J)});if(Y)H.push(Y);if(Z.camera!==void 0)H.push(W.getDependency("camera",Z.camera).then(function(X){return W._getNodeRef(W.cameraCache,Z.camera,X)}));return W._invokeAll(function(X){return X.createNodeAttachment&&X.createNodeAttachment(J)}).forEach(function(X){H.push(X)}),this.nodeCache[J]=Promise.all(H).then(function(X){let U;if(Z.isBone===!0)U=new KQ;else if(X.length>1)U=new E7;else if(X.length===1)U=X[0];else U=new R8;if(U!==X[0])for(let G=0,N=X.length;G<N;G++)U.add(X[G]);if(Z.name)U.userData.name=Z.name,U.name=K;if(q6(U,Z),Z.extensions)w9($,U,Z);if(Z.matrix!==void 0){let G=new x0;G.fromArray(Z.matrix),U.applyMatrix4(G)}else{if(Z.translation!==void 0)U.position.fromArray(Z.translation);if(Z.rotation!==void 0)U.quaternion.fromArray(Z.rotation);if(Z.scale!==void 0)U.scale.fromArray(Z.scale)}if(!W.associations.has(U))W.associations.set(U,{});else if(Z.mesh!==void 0&&W.meshCache.refs[Z.mesh]>1){let G=W.associations.get(U);W.associations.set(U,{...G})}return W.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,$=this.json.scenes[J],W=this,Z=new E7;if($.name)Z.name=W.createUniqueName($.name);if(q6(Z,$),$.extensions)w9(Q,Z,$);let K=$.nodes||[],H=[];for(let Y=0,X=K.length;Y<X;Y++)H.push(W.getDependency("node",K[Y]));return Promise.all(H).then(function(Y){for(let U=0,G=Y.length;U<G;U++){let N=Y[U];if(N.parent!==null)Z.add(P1(N));else Z.add(N)}let X=(U)=>{let G=new Map;for(let[N,E]of W.associations)if(N instanceof B7||N instanceof _8)G.set(N,E);return U.traverse((N)=>{let E=W.associations.get(N);if(E!=null)G.set(N,E)}),G};return W.associations=X(Z),Z})}_createAnimationTracks(J,Q,$,W,Z){let K=[],H=J.name?J.name:J.uuid,Y=[];function X(E){if(E.morphTargetInfluences)Y.push(E.name?E.name:E.uuid)}if(W9[Z.path]===W9.weights){if(X(J),J.isGroup)J.children.forEach(X)}else Y.push(H);let U;switch(W9[Z.path]){case W9.weights:U=a6;break;case W9.rotation:U=r6;break;case W9.translation:case W9.scale:U=P9;break;default:switch($.itemSize){case 1:U=a6;break;case 2:case 3:default:U=P9;break}break}let G=W.interpolation!==void 0?AF[W.interpolation]:V$,N=this._getArrayFromAccessor($);for(let E=0,q=Y.length;E<q;E++){let F=new U(Y[E]+"."+W9[Z.path],Q.array,N,G);if(W.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(F);K.push(F)}return K}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let $=gK(Q.constructor),W=new Float32Array(Q.length);for(let Z=0,K=Q.length;Z<K;Z++)W[Z]=Q[Z]*$;Q=W}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function($){return new(this instanceof r6?JU:mK)(this.times,this.values,this.getValueSize()/3,$)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function fF(J,Q,$){let W=Q.attributes,Z=new D7;if(W.POSITION!==void 0){let Y=$.json.accessors[W.POSITION],X=Y.min,U=Y.max;if(X!==void 0&&U!==void 0){if(Z.set(new A(X[0],X[1],X[2]),new A(U[0],U[1],U[2])),Y.normalized){let G=gK(CJ[Y.componentType]);Z.min.multiplyScalar(G),Z.max.multiplyScalar(G)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let K=Q.targets;if(K!==void 0){let Y=new A,X=new A;for(let U=0,G=K.length;U<G;U++){let N=K[U];if(N.POSITION!==void 0){let E=$.json.accessors[N.POSITION],q=E.min,F=E.max;if(q!==void 0&&F!==void 0){if(X.setX(Math.max(Math.abs(q[0]),Math.abs(F[0]))),X.setY(Math.max(Math.abs(q[1]),Math.abs(F[1]))),X.setZ(Math.max(Math.abs(q[2]),Math.abs(F[2]))),E.normalized){let M=gK(CJ[E.componentType]);X.multiplyScalar(M)}Y.max(X)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}Z.expandByVector(Y)}J.boundingBox=Z;let H=new w7;Z.getCenter(H.center),H.radius=Z.min.distanceTo(Z.max)/2,J.boundingSphere=H}function T1(J,Q,$){let W=Q.attributes,Z=[];function K(H,Y){return $.getDependency("accessor",H).then(function(X){J.setAttribute(Y,X)})}for(let H in W){let Y=xK[H]||H.toLowerCase();if(Y in J.attributes)continue;Z.push(K(W[H],Y))}if(Q.indices!==void 0&&!J.index){let H=$.getDependency("accessor",Q.indices).then(function(Y){J.setIndex(Y)});Z.push(H)}if(i0.workingColorSpace!==A7&&"COLOR_0"in W)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${i0.workingColorSpace}" not supported.`);return q6(J,Q),fF(J,Q,$),Promise.all(Z).then(function(){return Q.targets!==void 0?TF(J,Q.targets,$):J})}class lK{constructor({assets:J={},width:Q=360,height:$=480}={}){if(this.canvas=document.createElement("canvas"),this.canvas.width=Q,this.canvas.height=$,this.gl=this.canvas.getContext("webgl",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),!this.gl)throw Error("WebGL unavailable for facial animation");this.assets=J,this.active=null,this.last=null,this.blinkAt=1.5,this.blinkStart=-100,this.values={brow:0,smile:0,mouth:0,tongue:0,grimace:0,gx:0,gy:0},this.ready=this.initialize()}async initialize(){let J=this.gl,Q="attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}",$=`precision highp float;varying vec2 uv;
    uniform sampler2D neutral,closed,curious,openMouth,tongueFace,sourFace;
    uniform vec2 gaze;uniform float wink,lipbite;uniform float blink,brow,smile,mouth,tongue,grimace;
    const vec2 SIZE=vec2(720.,960.);
    float oval(vec2 p,vec2 c,vec2 r){return 1.-smoothstep(.72,1.,length((p-c)/r));}
    vec4 openFace(vec2 p){vec2 q=p;for(int i=0;i<2;i++){vec2 c=i==0?vec2(280.,363.):vec2(399.,362.);vec2 z=(p-c)/vec2(29.,17.);float w=exp(-pow(abs(z.x),4.)-pow(abs(z.y),4.));q-=gaze*w;}return texture2D(neutral,q/SIZE);}
    vec4 eye(vec2 p,int side,vec4 color){
      float bl=max(blink,side==0?wink:0.)*(1.-grimace),left=side==0?248.:369.,right=side==0?310.:433.;
      float t=clamp((p.x-left)/(right-left),0.,1.);float corner=side==0?mix(355.,375.,t):mix(375.,353.,t),wave=sin(t*3.14159265);
      float top=corner-22.*wave,bottom=corner+14.*wave,shut=corner+10.*wave;
      float a=mix(top,shut,bl),b=mix(bottom,shut,bl);
      float aperture=smoothstep(a-.5,a+.5,p.y)*(1.-smoothstep(b-.5,b+.5,p.y));
      aperture*=smoothstep(left-.5,left+.5,p.x)*(1.-smoothstep(right-.5,right+.5,p.x));aperture*=1.-smoothstep(.93,.995,bl);
      vec2 c=side==0?vec2(280.,364.):vec2(400.,363.);
      float patch=oval(p,c,vec2(42.,33.))*smoothstep(0.,.16,bl);
      vec4 lid=texture2D(closed,p/SIZE),inner=openFace(vec2(p.x,top+(p.y-a)/max(b-a,1.)*(bottom-top)));
      return mix(color,mix(lid,inner,aperture),patch);
    }
    vec4 sour(vec2 p,vec4 color){
      vec2 n=p,s=p;
      for(int i=0;i<2;i++){
        vec2 c=i==0?vec2(280.,364.):vec2(399.,363.);float ratio=i==0?.55:.72;
        float m=oval(p,c,vec2(39.,26.)),scale=mix(1.,ratio,grimace);
        n.y=mix(n.y,c.y+(p.y-c.y)/scale,m);
        s.y=mix(s.y,c.y+(p.y-c.y)*ratio/scale,m);
        vec2 bc=i==0?vec2(282.,325.):vec2(394.,323.);float bm=oval(p,bc,vec2(49.,30.)),shift=i==0?13.:10.;
        n.y-=shift*grimace*bm;s.y+=shift*(1.-grimace)*bm;
      }
      float mm=oval(p,vec2(338.,460.),vec2(66.,43.));float lift=12.*smoothstep(326.,375.,p.x)*mm;
      n.y+=lift*grimace;s.y-=lift*(1.-grimace);
      // The core includes BOTH old and new brow/eye/mouth positions. An ellipse
      // feathered across the outer brow and left a translucent original behind.
      float region=smoothstep(230.,244.,p.x)*(1.-smoothstep(435.,452.,p.x));
      region*=smoothstep(274.,296.,p.y)*(1.-smoothstep(495.,520.,p.y));
      vec4 shaped=mix(texture2D(neutral,n/SIZE),texture2D(sourFace,s/SIZE),grimace);
      return mix(color,shaped,region*smoothstep(0.,.06,grimace));
    }
    void main(){
      vec2 p=uv*SIZE;float lowerLip=oval(p,vec2(337.,471.),vec2(26.,10.));p.y+=lipbite*3.*lowerLip;vec4 color=openFace(p);
      float bm=oval(p,vec2(393.,313.),vec2(53.,36.)),rise=mix(10.5,13.5,clamp((p.x-360.)/40.,0.,1.));
      vec4 moving=mix(texture2D(neutral,(p+vec2(0.,rise*brow*bm))/SIZE),texture2D(curious,(p-vec2(0.,rise*(1.-brow)*bm))/SIZE),brow);
      color=mix(color,moving,bm);color=mix(color,texture2D(curious,uv),oval(p,vec2(337.,465.),vec2(47.,22.))*smile);
      float mm=oval(p,vec2(337.,467.),vec2(53.,37.));
      vec2 om=p;om.x=337.+(p.x-337.)*(1.-.12*(1.-mouth));
      float edge=461.+12.*mouth;
      if(p.y>461.)om.y=p.y<edge?461.+(p.y-461.)/max(mouth,.015):p.y+12.*(1.-mouth);
      color=mix(color,texture2D(openMouth,om/SIZE),mm*smoothstep(0.,.12,mouth));
      // Reveal only the tongue silhouette. Compressing the whole mouth image
      // also compressed the lower lip and chin, especially for the small tip.
      vec2 tp=p;tp.y+=18.*(1.-tongue);
      float tongueY=clamp((tp.y-462.)/19.,0.,1.);
      float tongueWidth=18.*sqrt(max(0.,1.-tongueY*tongueY));
      float tongueMask=(1.-smoothstep(tongueWidth-.6,tongueWidth+.6,abs(tp.x-335.)));
      tongueMask*=smoothstep(461.5,462.5,p.y)*(1.-smoothstep(480.,481.,tp.y))*smoothstep(0.,.18,tongue);
      color=mix(color,texture2D(tongueFace,tp/SIZE),tongueMask);
      color=sour(p,color);color=eye(p,0,color);color=eye(p,1,color);gl_FragColor=color;
    }`,W=(X,U)=>{let G=J.createShader(X);if(J.shaderSource(G,U),J.compileShader(G),!J.getShaderParameter(G,J.COMPILE_STATUS))throw Error(J.getShaderInfoLog(G));return G},Z=J.createProgram();if(J.attachShader(Z,W(J.VERTEX_SHADER,"attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}")),J.attachShader(Z,W(J.FRAGMENT_SHADER,`precision highp float;varying vec2 uv;
    uniform sampler2D neutral,closed,curious,openMouth,tongueFace,sourFace;
    uniform vec2 gaze;uniform float wink,lipbite;uniform float blink,brow,smile,mouth,tongue,grimace;
    const vec2 SIZE=vec2(720.,960.);
    float oval(vec2 p,vec2 c,vec2 r){return 1.-smoothstep(.72,1.,length((p-c)/r));}
    vec4 openFace(vec2 p){vec2 q=p;for(int i=0;i<2;i++){vec2 c=i==0?vec2(280.,363.):vec2(399.,362.);vec2 z=(p-c)/vec2(29.,17.);float w=exp(-pow(abs(z.x),4.)-pow(abs(z.y),4.));q-=gaze*w;}return texture2D(neutral,q/SIZE);}
    vec4 eye(vec2 p,int side,vec4 color){
      float bl=max(blink,side==0?wink:0.)*(1.-grimace),left=side==0?248.:369.,right=side==0?310.:433.;
      float t=clamp((p.x-left)/(right-left),0.,1.);float corner=side==0?mix(355.,375.,t):mix(375.,353.,t),wave=sin(t*3.14159265);
      float top=corner-22.*wave,bottom=corner+14.*wave,shut=corner+10.*wave;
      float a=mix(top,shut,bl),b=mix(bottom,shut,bl);
      float aperture=smoothstep(a-.5,a+.5,p.y)*(1.-smoothstep(b-.5,b+.5,p.y));
      aperture*=smoothstep(left-.5,left+.5,p.x)*(1.-smoothstep(right-.5,right+.5,p.x));aperture*=1.-smoothstep(.93,.995,bl);
      vec2 c=side==0?vec2(280.,364.):vec2(400.,363.);
      float patch=oval(p,c,vec2(42.,33.))*smoothstep(0.,.16,bl);
      vec4 lid=texture2D(closed,p/SIZE),inner=openFace(vec2(p.x,top+(p.y-a)/max(b-a,1.)*(bottom-top)));
      return mix(color,mix(lid,inner,aperture),patch);
    }
    vec4 sour(vec2 p,vec4 color){
      vec2 n=p,s=p;
      for(int i=0;i<2;i++){
        vec2 c=i==0?vec2(280.,364.):vec2(399.,363.);float ratio=i==0?.55:.72;
        float m=oval(p,c,vec2(39.,26.)),scale=mix(1.,ratio,grimace);
        n.y=mix(n.y,c.y+(p.y-c.y)/scale,m);
        s.y=mix(s.y,c.y+(p.y-c.y)*ratio/scale,m);
        vec2 bc=i==0?vec2(282.,325.):vec2(394.,323.);float bm=oval(p,bc,vec2(49.,30.)),shift=i==0?13.:10.;
        n.y-=shift*grimace*bm;s.y+=shift*(1.-grimace)*bm;
      }
      float mm=oval(p,vec2(338.,460.),vec2(66.,43.));float lift=12.*smoothstep(326.,375.,p.x)*mm;
      n.y+=lift*grimace;s.y-=lift*(1.-grimace);
      // The core includes BOTH old and new brow/eye/mouth positions. An ellipse
      // feathered across the outer brow and left a translucent original behind.
      float region=smoothstep(230.,244.,p.x)*(1.-smoothstep(435.,452.,p.x));
      region*=smoothstep(274.,296.,p.y)*(1.-smoothstep(495.,520.,p.y));
      vec4 shaped=mix(texture2D(neutral,n/SIZE),texture2D(sourFace,s/SIZE),grimace);
      return mix(color,shaped,region*smoothstep(0.,.06,grimace));
    }
    void main(){
      vec2 p=uv*SIZE;float lowerLip=oval(p,vec2(337.,471.),vec2(26.,10.));p.y+=lipbite*3.*lowerLip;vec4 color=openFace(p);
      float bm=oval(p,vec2(393.,313.),vec2(53.,36.)),rise=mix(10.5,13.5,clamp((p.x-360.)/40.,0.,1.));
      vec4 moving=mix(texture2D(neutral,(p+vec2(0.,rise*brow*bm))/SIZE),texture2D(curious,(p-vec2(0.,rise*(1.-brow)*bm))/SIZE),brow);
      color=mix(color,moving,bm);color=mix(color,texture2D(curious,uv),oval(p,vec2(337.,465.),vec2(47.,22.))*smile);
      float mm=oval(p,vec2(337.,467.),vec2(53.,37.));
      vec2 om=p;om.x=337.+(p.x-337.)*(1.-.12*(1.-mouth));
      float edge=461.+12.*mouth;
      if(p.y>461.)om.y=p.y<edge?461.+(p.y-461.)/max(mouth,.015):p.y+12.*(1.-mouth);
      color=mix(color,texture2D(openMouth,om/SIZE),mm*smoothstep(0.,.12,mouth));
      // Reveal only the tongue silhouette. Compressing the whole mouth image
      // also compressed the lower lip and chin, especially for the small tip.
      vec2 tp=p;tp.y+=18.*(1.-tongue);
      float tongueY=clamp((tp.y-462.)/19.,0.,1.);
      float tongueWidth=18.*sqrt(max(0.,1.-tongueY*tongueY));
      float tongueMask=(1.-smoothstep(tongueWidth-.6,tongueWidth+.6,abs(tp.x-335.)));
      tongueMask*=smoothstep(461.5,462.5,p.y)*(1.-smoothstep(480.,481.,tp.y))*smoothstep(0.,.18,tongue);
      color=mix(color,texture2D(tongueFace,tp/SIZE),tongueMask);
      color=sour(p,color);color=eye(p,0,color);color=eye(p,1,color);gl_FragColor=color;
    }`)),J.linkProgram(Z),!J.getProgramParameter(Z,J.LINK_STATUS))throw Error(J.getProgramInfoLog(Z));J.useProgram(Z),this.program=Z;let K=J.createBuffer();J.bindBuffer(J.ARRAY_BUFFER,K),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),J.STATIC_DRAW);let H=J.getAttribLocation(Z,"a");J.enableVertexAttribArray(H),J.vertexAttribPointer(H,2,J.FLOAT,!1,0,0),this.u={};for(let X of["gaze","blink","wink","lipbite","brow","smile","mouth","tongue","grimace"])this.u[X]=J.getUniformLocation(Z,X);return await Promise.all([["neutral","neutral"],["blink","closed"],["curious","curious"],["open","openMouth"],["tongue","tongueFace"],["sour","sourFace"]].map(async([X,U],G)=>{let N=new Image;N.src=this.assets[X]??`spatial/faces/${X}.png`,await N.decode();let E=J.createTexture();J.activeTexture(J.TEXTURE0+G),J.bindTexture(J.TEXTURE_2D,E),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MAG_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE),J.texImage2D(J.TEXTURE_2D,0,J.RGBA,J.RGBA,J.UNSIGNED_BYTE,N),J.uniform1i(J.getUniformLocation(Z,U),G)})),this.loaded=!0,this}express(J,Q,$=3){this.active={name:J,start:Q,duration:$}}step({time:J=0,emotion:Q=null,pointer:$=[0,0],paused:W=!1,reduced:Z=!1,force:K=null,sleeping:H=!1}={}){if(!this.loaded)return;if(Q!==this.lastEmotion)if(this.lastEmotion=Q,Q)this.express(Q,J,4);else this.active=null;let Y=K??this.active;if(Y&&J-Y.start>Y.duration){if(!K)this.active=null;Y=null}let X=this.last===null?0.03333333333333333:Math.max(0,Math.min(0.06,J-this.last));this.last=J;let U=Y?Math.max(0,J-Y.start):0,G=Y?.name??"rest",N=Y?.duration??1/0,E=(B)=>{return B=Math.max(0,Math.min(1,B)),B*B*(3-2*B)},q=Y?E(U/0.17)*E((N-U)/0.23):0,F={brow:0,smile:0,mouth:0,tongue:0,grimace:0};if(["curious","unsure","thinking","think","connecting"].includes(G))F.brow=G==="curious"?1:0.45;if(["amused","happy","acknowledging","smile"].includes(G))F.smile=1;if(["warm","welcome"].includes(G))F.smile=0.55,F.brow=0.08;if(G==="lipbite")F.mouth=0.035,F.grimace=0.06;if(G==="squint")F.brow=0.3;if(G==="smirk")F.smile=0.65,F.brow=0.8;if(G==="wink")F.smile=0.6,F.brow=0.3;if(G==="focused")F.brow=0.15;if(G==="pondering")F.brow=0.42,F.mouth=0.08;if(G==="relieved")F.smile=0.36,F.brow=0.1;if(G==="skeptical")F.brow=0.72,F.smile=0.08;if(G==="startled")F.brow=0.32,F.mouth=0.55;if(G==="yawn")F.mouth=0.75;if(G==="laugh")F.smile=0.85,F.mouth=0.25+0.18*Math.pow(Math.sin(U*7),2);if(["attention","listening","inviting"].includes(G))F.brow=0.15,F.smile=0.15;if(G==="parted")F.mouth=0.38;if(G==="open")F.mouth=1;if(["speech","conversation","talking"].includes(G)){let B=[0.08,0.38,0.8,0.17,0.6,0.12,0.28,0.9,0.3,0.06,0.64,0.2],P=U*6%B.length,z=Math.floor(P),L=E(P-z);F.mouth=B[z]*(1-L)+B[(z+1)%B.length]*L}if(G==="tonguetip")F.tongue=0.38;if(G==="tongue")F.tongue=1;if(["sour","annoyed"].includes(G))F.grimace=1;if(G==="disagree")F.brow=0.32,F.grimace=0.3;let M=W?0:1-Math.exp(-X*17);for(let B of["brow","smile","mouth","tongue","grimace"])this.values[B]+=(F[B]*q-this.values[B])*M;if(this.values.gx+=(Math.max(-1,Math.min(1,$[0]??0))*4.5-this.values.gx)*M,this.values.gy+=(Math.max(-1,Math.min(1,$[1]??0))*2.8-this.values.gy)*M,J>=this.blinkAt)this.blinkStart=J,this.blinkAt=J+3.1+Math.random()*4;let O=(J-this.blinkStart)/0.27,R=O<0||O>1?0:O<0.35?E(O/0.35):1-E((O-0.35)/0.65),V=this.gl;V.useProgram(this.program),V.viewport(0,0,this.canvas.width,this.canvas.height),V.uniform2f(this.u.gaze,this.values.gx,this.values.gy);let C=["relieved","softblink"].includes(G)?Math.sin(Math.min(1,U/1.1)*Math.PI)*0.8:G==="yawn"?q*0.65:G==="drowsy"?q*0.45:G==="squint"?q*0.35:0;if(V.uniform1f(this.u.blink,H?1:Z?0:Math.max(C,R)),this.u.wink!==void 0)V.uniform1f(this.u.wink,G==="wink"?Math.sin(Math.min(1,U/0.8)*Math.PI)*q:0);for(let B of["brow","smile","mouth","tongue","grimace"])V.uniform1f(this.u[B],this.values[B]);if(this.u.lipbite!==void 0)V.uniform1f(this.u.lipbite,G==="lipbite"?q:0);return V.drawArrays(V.TRIANGLE_STRIP,0,4),this.state={name:G,blink:R,...this.values},this.state}}async function $U(){this.faceTexture=new FJ(this.face.canvas),this.faceTexture.flipY=!1,this.faceTexture.colorSpace=N7;let J=new Image;J.src=this.face.assets.neutral,await J.decode(),this.referenceTexture=new _8(J),this.referenceTexture.flipY=!1,this.referenceTexture.colorSpace=N7,this.referenceTexture.needsUpdate=!0;let Q=0;if(this.model.traverse(($)=>{if($.isBone&&$.name==="head")this.head=$,this.restHeadWorld=$.getWorldQuaternion(new D8);if(!$.isMesh)return;if(!$.geometry.attributes._eira_face)return;Q++;let W=(Z)=>{let K=Z.clone();return K.metalness=0,K.roughness=Math.max(0.65,K.roughness),K.envMapIntensity=0.25,K.onBeforeCompile=(H)=>{H.uniforms.eiraFace={value:this.faceTexture},H.uniforms.eiraReference={value:this.referenceTexture},H.vertexShader=`attribute vec3 _eira_face;varying vec3 vEiraFace;
`+H.vertexShader,H.vertexShader=H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEiraFace=_eira_face;`),H.fragmentShader=`uniform sampler2D eiraFace;uniform sampler2D eiraReference;varying vec3 vEiraFace;
`+H.fragmentShader,H.fragmentShader=H.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            vec3 eiraBefore=texture2D(eiraReference,vEiraFace.xy).rgb;
            vec3 eiraAfter=texture2D(eiraFace,vEiraFace.xy).rgb;
            // Add a lighting-corrected colour difference. A capped ratio cannot
            // erase a nearly black original lip/iris when that pixel becomes skin.
            float eiraBrightness=max(eiraBefore.r,max(eiraBefore.g,eiraBefore.b));
            vec3 eiraGain=mix(vec3(1.),clamp(diffuseColor.rgb/max(eiraBefore,vec3(.025)),vec3(.45),vec3(2.5)),smoothstep(.025,.10,eiraBrightness));
            vec3 eiraChanged=clamp(diffuseColor.rgb+(eiraAfter-eiraBefore)*eiraGain,0.,1.);
            float eiraMask=clamp(vEiraFace.z,0.,1.);
            eiraMask*=step(0.,vEiraFace.x)*step(vEiraFace.x,1.)*step(0.,vEiraFace.y)*step(vEiraFace.y,1.);
            diffuseColor.rgb=mix(diffuseColor.rgb,eiraChanged,eiraMask);`),H.fragmentShader=H.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 eiraPixel=vEiraFace.xy*vec2(720.,960.);
            float eiraFaceMask=smoothstep(230.,246.,eiraPixel.x)*(1.-smoothstep(435.,454.,eiraPixel.x));
            eiraFaceMask*=smoothstep(266.,290.,eiraPixel.y)*(1.-smoothstep(503.,526.,eiraPixel.y));
            eiraFaceMask*=clamp(vEiraFace.z,0.,1.);
            vec3 eiraLit=texture2D(eiraFace,vEiraFace.xy).rgb*clamp(outgoingLight/max(eiraChanged,vec3(.06)),vec3(.32),vec3(1.48));
           outgoingLight=mix(outgoingLight,eiraLit,eiraFaceMask*.85);
            #include <opaque_fragment>`)},K.customProgramCacheKey=()=>"eira-spatial-face-v1",K};$.material=Array.isArray($.material)?$.material.map(W):W($.material)}),!Q)throw Error("Model missing _EIRA_FACE projection")}var WU={pose:{upperarm_l:[0.2114255001850192,0.7620688384876992,-0.5226590052688141,-0.318398969607461],lowerarm_l:[-0.07539982183036434,-0.019623061846027967,0.09424476552146502,0.9924957066810628],hand_l:[-0.0006732841766279168,0.9728170470707495,-0.010576561357377404,0.23133238397968792],upperarm_r:[0.22137478477390127,-0.7706579523231671,0.5013108140330232,-0.3252183883558635],lowerarm_r:[-0.05945374829941896,0.013706001017095293,-0.08094615999760413,0.9948492947169485],hand_r:[0.016265353941873877,0.973730639400928,-0.00038624826761734956,-0.2271209509213189]},report:{l:{elbowOutBefore:0.031354182104147074,elbowOutAfter:0.008029615070803464,elbowDepthBefore:0.02802888508476637,elbowDepthAfter:-0.00746347327699522,wristError:0.000000006813236842161757},r:{elbowOutBefore:0.03748205479229702,elbowOutAfter:0.011569974060496716,elbowDepthBefore:0.02988936516898883,elbowDepthAfter:-0.004673079541604388,wristError:0.000000019069812531547328}}};var dK=n6.clamp;class uK{constructor(){this.root=new E7,this.rig=new E7,this.root.add(this.rig),this.clock=0,this.look=new L0}async load(J){let Q=Uint8Array.fromBase64?Uint8Array.fromBase64(J.glb):Uint8Array.from(atob(J.glb),(G)=>G.charCodeAt(0)),$=new Blob([Q]).stream().pipeThrough(new DecompressionStream("gzip")),W=new Response($).arrayBuffer().then((G)=>new pK().parseAsync(G,""));this.face=new lK({assets:J});let[Z]=await Promise.all([W,this.face.ready]);this.model=Z.scene,this.rig.add(this.model);let K={};this.model.traverse((G)=>{if(G.isBone)K[G.name]=G;if(G.isSkinnedMesh)G.frustumCulled=!1,G.skeleton.pose(),G.castShadow=!0,G.material.color.multiply(new z0(0.88,0.96,1.11))}),this.model.updateMatrixWorld(!0);let H=new D7().setFromObject(this.model),Y=H.getCenter(new A),X=2/(H.max.y-H.min.y);this.rig.scale.setScalar(X),this.rig.position.set(-Y.x*X,-H.min.y*X,-Y.z*X),this.model.updateWorldMatrix(!0,!0),this.mixer=new u$(this.model),this.clips=new Map(Z.animations.map((G)=>[G.name.replace(/^Desktop_/,""),G]));let U=this.clips.get("CalmIdle");for(let[G,N]of Object.entries(WU.pose)){let E=U.tracks.find((q)=>q.name===G+".quaternion");if(E)for(let q=0;q<E.values.length;q+=4)E.values.set(N,q)}await $U.call(this),this.fingers=Object.values(K).filter((G)=>/^(thumb|index|middle|ring|pinky)_/.test(G.name)).map((G)=>[G,G.quaternion.clone()]),this.bones=K,this.arms=["upperarm_l","upperarm_r","lowerarm_l","lowerarm_r"].map((G)=>({bone:K[G],base:K[G].quaternion.clone()})),this.neck=K.neck_01,this.spine=K.spine_03,this.headBase=this.head.quaternion.clone(),this.spineBase=this.spine.quaternion.clone(),this.ready=!0,this.play("CalmIdle")}play(J){if(!this.ready||this.active===J)return;let Q=this.mixer.clipAction(this.clips.get(J)).reset().setEffectiveWeight(1).play();if(this.action)this.action.fadeOut(0.32),Q.fadeIn(0.32);this.action=Q,this.active=J}say(J="warm",Q=3,$=!0){if(!this.ready)return;this.talkUntil=$?this.clock+Math.min(Q*0.64,3.13):0,this.face.express(J,this.clock,Q),this.nod=this.clock}step(J,Q,$,W){if(!this.ready)return;this.clock+=J;let Z=this.clock,K=this.talkUntil>Z,H=Q==="sit"?K?"Sitting_Talking":"Sitting_Idle":Q==="walk"?"Walking":Q==="watch"?"Look_Around":Z-this.nod<1.6&&Q!=="talk"?"Agree_Gesture":Q==="talk"?"CalmIdle":"CalmIdle";this.play(H),this.arms.forEach((U)=>U.bone.quaternion.copy(U.base)),this.head.quaternion.copy(this.headBase),this.spine.quaternion.copy(this.spineBase),this.mixer.update(J*(Q==="walk"?dK((this.stride||1.56)/1.56,0.74,1.58):1)),this.arms.forEach((U)=>U.base.copy(U.bone.quaternion)),this.headBase.copy(this.head.quaternion),this.spineBase.copy(this.spine.quaternion);for(let[U,G]of this.fingers)U.quaternion.copy(G);this.look.lerp(new L0(dK($,-1,1),dK(W,-1,1)),1-Math.exp(-J*5));let{x:Y,y:X}=this.look;if(this.head.quaternion.multiply(new D8().setFromEuler(new M7(X*0.14,Y*0.25,Math.sin(Z*1.1)*0.025))),this.spine.quaternion.multiply(new D8().setFromEuler(new M7(0.012*Math.sin(1.7*Z),0,0))),this.reach){let{target:U,side:G,weight:N}=this.reach,E=this.bones;if(this.root.updateWorldMatrix(!0,!0),!this.reach.open){for(let[q]of this.fingers)if(/^(index|middle|ring|pinky)_0[123]_r$/.test(q.name))q.rotateX(q.name.includes("_02_")?0.99:0.604)}if(vK(E["upperarm_"+G],E["lowerarm_"+G],E["hand_"+G],U,this.reach.pole||new A(G==="r"?-0.3:0.3,-1,0),N),this.reach.open){let{hand_r:q,middle_01_r:F}=E,M=q.getWorldPosition(new A).add(new A(0.01,-0.012,0.131).applyQuaternion(this.root.getWorldQuaternion(new D8)));BQ(q,F,M,0.807*N)}}if(Q==="sit"){let U=this.bones;this.root.updateWorldMatrix(!0,!0);for(let G of["r","l"]){let N=G==="r"?-1:1,E=this.root.localToWorld(new A(N*0.146,0.642,0.247));vK(U["upperarm_"+G],U["lowerarm_"+G],U["hand_"+G],E,new A(N*0.43,-1,-0.28).applyQuaternion(this.root.getWorldQuaternion(new D8)),0.985);let q=this.root.localToWorld(new A(N*0.092,0.633,0.374));BQ(U["hand_"+G],U["middle_01_"+G],q,0.881)}}if(Z-(this.faceTime||-1)>0.041666666666666664)this.face.step({time:Z,pointer:[Y,X],force:K?{name:"speech",start:this.nod,duration:this.talkUntil-this.nod}:null}),this.faceTexture.needsUpdate=!0,this.faceTime=Z}}var ZU=e0*2,{brass:F8,gold:A6,rim:eK,cream:JH,light:bF,iron:oK,dark:PJ,teal:pM,rope:e$,black:aK}=A9,i8=(...J)=>new A(...J),z8=a0(1327687,0.48,0.34),CQ=a0(9589810,0.62,0.34),PQ=a0(11154464,0.36,0.33),cK=a0(1321276,0.31,0.36),xF=a0(14599831,0.17,0.41),nK=G6(16764025),gF=[5587002,9982002,5334372,2635330].map((J)=>a0(J,0.176,0.627)),sK=new Map;function pF(J,Q,$,W){let Z=[J,Q,$,W].join();if(!sK.has(Z)){let K=Q9(768,Math.round(768/W),(H,Y,X)=>{H.fillStyle=$,H.fillRect(0,0,Y,X),H.lineWidth=4,H.strokeStyle=Q,H.strokeRect(7,7,Y-14,X-14),H.textAlign="center",H.textBaseline="middle",H.fillStyle=Q;let U=J.startsWith("№")?"Georgia":"Arial",G=X*0.57;H.font="bold "+G+"px "+U,G=Math.min(G,G*(Y-65)/H.measureText(J).width),H.font="bold "+G+"px "+U,H.fillText(J,Y/2,X*0.536)});sK.set(Z,new s8({map:K}))}return sK.get(Z)}var mF=new T7(1,1);function lF(J,Q,$,W,Z,K,H,Y="#ffdc94",X="#163037"){let U=A8(J,mF,pF(Q,Y,X,K/H),$,W,Z);return U.scale.set(K,H,1),U.castShadow=!1,U}function XU(J,Q,$,W,Z,K,H){h0(J,F8,$,W,Z,K+0.077,H+0.069,0.065,0.028),lF(J,Q,$,W,Z+0.035,K,H)}function JW(J,Q,$,W,Z=1){let K=l0(J,Q,$,W);K.scale.setScalar(Z),T0(K,CQ,0,-0.224,0,0.172,0.07,"y",0.15,8),T0(K,bF,0,0,0,0.137,0.4,"y",0.185,8);for(let H=0;H<4;H++){let Y=H*e0/2+e0/4;C8(K,F8,[0.141*c0(Y),-0.21,0.141*V0(Y)],[0.19*c0(Y),0.21,0.19*V0(Y)],0.014)}T0(K,F8,0,0.216,0,0.216,0.047,"y",0.23,12),T0(K,z8,0,0.304,0,0.239,0.142,"y",0.069,8),E6(K,A6,0,0.403,0,0.057),N6(K,0,0,0.102,1.72,16750645,0.49),N6(K,0,0,0.14,0.657,16764025,0.755)}var dF=a0(16777215,0.07,0.63,Q9(512,512,(J)=>{J.fillStyle="#f6d29a",J.fillRect(0,0,512,512),J.translate(256,256),J.fillStyle="#1f2c31";for(let Q=0;Q<60;Q++)J.rotate(e0/30),J.fillRect(-3,-241,6,Q%5?13:24);J.textAlign="center",J.textBaseline="middle",J.font="bold 44px Georgia";for(let Q=1;Q<=12;Q++)J.fillText(String(Q),185*V0(e0*Q/6),-185*c0(e0*Q/6))}));function uF(J,Q,$,W,Z){let K=l0(J,Q,$,W);K.scale.setScalar(Z),T0(K,z8,0,0,0,1.1,0.145,"z",1.1,48),T0(K,dF,0,0,0.083,1,0.031,"z",1,64),q7(K,F8,0,0,0.091,1.025,0.055),q7(K,eK,0,0,0.12,0.934,0.017);for(let H of[1,2]){let Y=l0(K,0,0,0.124);Y.rotation.z=H===1?2.54:-1.339,h0(Y,aK,0,H===1?0.203:0.346,0,0.046,H===1?0.574:0.793,0.013)}T0(K,F8,0,0,0.141,0.064,0.06,"z")}function KU(J,Q,$,W,Z,K=0.128){let H=[];for(let Y=0;Y<=36;Y++){let X=Y/36*e0;H.push(i8(c0(X)*Q,$+V0(X)*W,0))}A8(J,new LJ(new RJ(H),36,K,8,!1),Z)}function cF(J){let Q=l0(J);Q.rotation.y=e0/2,Q.scale.set(1.534,0.928,1.176);let $=new Y8,W=[],Z=[],K=[[0,8.01,4.43],[-0.158,8.196,4.535],[-0.58,8.032,4.406],[-1.42,7.562,3.967],[-1.51,7.44,3.933],[-2.15,6.723,3.432],[-2.832,5.992,1.461],[-2.94,5.97,0.003]],H=(U,G)=>Math.sign(U)*Math.abs(U)**G;for(let U=0;U<K.length;U++){let[G,N,E]=K[U];for(let q=0;q<=80;q++){let F=ZU*q/80;W.push(N*H(c0(F),0.63),G,E*H(V0(F),0.619));let M=U*81+q;if(U&&q<80)Z.push(M-81,M,M+1,M-81,M+1,M-80)}if(U===1||U===4){let q=Array.from({length:80},(F,M)=>i8(...W.slice((U*81+M)*3,(U*81+M)*3+3)));A8(Q,new LJ(new RJ(q,!0),96,U===1?0.068:0.046,8,!0),A6)}}$.setAttribute("position",new n0(W,3)),$.setIndex(Z),$.computeVertexNormals();let Y=[cK.clone(),PQ.clone()];Y.forEach((U)=>U.side=I8),$.addGroup(0,1920,0),$.addGroup(1920,Z.length-1920,1),A8(Q,$,Y);let X=l0(Q);for(let U=-7.188;U<7.3;U+=0.32){let G=4.424*(1-(Math.abs(U)/8.02)**3.18)**0.314;h0(X,A9.dark,U,-0.027,0,0.32,0.053,2*G)}for(let U of[-1,1]){for(let G=-6.82;G<=6.921;G+=0.916){let N=4.46*(1-(Math.abs(G)/8.01)**3.18)**0.314,E=l0(X,G,-0.733,N*U*0.976);E.rotation.y=U<0?e0:0,E.rotateY(0.4*(G/6.89)**5*U),q7(E,F8,0,0,0,0.202,0.042),T0(E,nK,0,0,0.009,0.176,0.025,"z"),N6(E,0,0,0.051,0.886,16753982,0.436)}for(let G=0;G<22;G++){let N=G*0.611-6.42,E=U*(4.324-0.566*(N/6.4)**6);if(T0(X,z8,N,0.437,E,0.031,0.845),T0(X,A6,N,0.743,E,0.049,0.138),G<21)for(let q of[0.24,0.813]){let F=U*(4.324-0.566*((N+0.611)/6.4)**6);C8(X,q>0.3?F8:z8,[N,q,E],[N+0.611,q,F],0.033)}if(G%4===0)JW(X,N,1.102,E,0.796)}for(let G of[-1,1])for(let N=0;N<3;N++){let E=G*(6.366+0.116*N),q=U*(3.65-N*0.654);T0(X,z8,E,0.426,q,0.039,0.84),C8(X,A6,[E,0.831,q],[E+0.116*G,0.831,q-0.654*U],0.034)}}h0(X,xF,0,1.101,-0.381,6.397,2.193,2.482,0.107);for(let U of[0.125,1.903,2.193])h0(X,U===2.193?z8:CQ,0,U,-0.381,6.786,0.124,2.756,0.043),h0(X,A6,0,U+0.053,-0.381,6.831,0.028,2.789);for(let U of[-1,1]){let G=l0(X,0,0,-0.381+1.25*U);if(U<0)G.rotation.y=e0;for(let E=-4;E<=4;E++){let q=E*0.674;if(h0(G,cK,q,1.166,0.021,0.598,1.219,0.083,0.061),h0(G,E===-1?z8:nK,q,1.164,0.071,0.524,1.083,0.022,0.021),h0(G,CQ,q,1.389,0.091,0.527,0.032,0.03),h0(G,CQ,q,1.163,0.098,0.034,1.11,0.033),E%2===0)N6(G,q,1.173,0.13,1.646,16753721,0.328)}for(let E of[-1,1]){let q=-0.379+E*0.563;h0(X,cK,3.194*U,1.18,q,0.12,1.238,0.997,0.025),h0(X,nK,3.261*U,1.18,q,0.022,1.106,0.868)}let N=l0(X,U*1.773,2.244,-0.346);T0(N,aK,0,0.213,0,0.764,0.414,"y",0.647,40),T0(N,PQ,0,1.144,0,0.612,1.677,"y",0.568,48),T0(N,aK,0,1.986,0,0.592,0.514,"y",0.624,48);for(let E of[0.346,0.478,1.689,2.167])q7(N,E===0.346?F8:A6,0,E,0,0.602,0.025,"y");for(let E=0;E<15;E++){let q=E*ZU/15;for(let F of[0.496,1.681,2.117])E6(N,F8,0.597*c0(q),F,0.597*V0(q),0.037)}for(let E of[-1,1])C8(N,oK,[E*0.483,1.27,0],[-1.466*U,0,E*0.853],0.018);for(let E=-1;E<2;E++)q7(X,PQ,U*3.23,0.86,-0.358+E*0.752,0.28,0.065,"x")}$9(X)}function rK(J,Q=0){let $=l0(J);h0($,Q===0?PQ:gF[Q],0,0,0,0.71,0.487,0.359,0.052);for(let W of[-1,1]){h0($,CQ,W*0.229,0,0,0.061,0.502,0.38,0.018),h0($,A6,W*0.229,0.087,0.201,0.073,0.094,0.02,0.005);for(let Z of[-1,1])for(let K of[-1,1])E6($,F8,W*0.321,Z*0.211,K*0.142,0.048)}h0($,PJ,0,0.313,0,0.214,0.038,0.061,0.012);for(let W of[-0.099,0.099])h0($,F8,W,0.278,0,0.023,0.079,0.035);return h0($,JH,0.014,0.119,0.187,0.178,0.099,0.009).rotation.z=0.227,$9($)}var lM=a0(14994597,0.03,0.87),HU=a0(7897223,0.015,0.87),zQ=a0(9864821,0.044,0.85),YU=a0(4608603,0.1,0.79),tK=G6(9895914),dM=G6(16768928);function T9(J,Q,$=0,W=0){let Z=J7(Q,0,$,W),K=l0(J,Z.x,Z.y,Z.z);return K.rotation.set(0,Z.heading,-Z.roll,"YXZ"),K}function _Q(J,Q,$){let W=J7(J,0,Q,$);return[W.x,W.y,W.z]}function t$(J,Q,$,W,Z,K,H){let Y=T9(J,Q),X=Q>19.999&&Q<32,U=Z?Math.round(Q/0.276)%4===0?A9.plank:PJ:[HU,zQ,HU,zQ][Math.floor(J0()*4)],G=X?0.2:Z?0.119:0.23,N=W*(X?1.41:1.04);if(h0(Y,U,0,-G/2,0,$,G,N,0.017),K)h0(Y,K,0,-H/2-0.117,0,$-0.169,H,N+0.103);for(let E of[-1,1]){let q=($/2-0.135)*E;if(h0(Y,X?F8:z8,q,-0.03,0,0.209,0.131,N+0.01),X||Q<57&&Q>28||Q>79&&Q<88)h0(Y,X?tK:eK,q,0.044,0,0.052,0.016,N+0.004);if(Z&&Q<57)for(let F of[0.188,0.47])T0(Y,F8,q-E*F,0.002,0,0.02,0.008,"y",0.02,8)}}function iK(J,Q,$,W,Z=2.2,K=3,H=!1){let Y=Math.ceil(($-Q)/Z);for(let X=0;X<=Y;X++){let U=Z8(Q,$,X/Y),G=T9(J,U,W),N=Z8(Q,$,(X+1)/Y);if(T0(G,z8,0,0.483,0,0.059,0.958,"y",0.049,12),T0(G,F8,0,0.174,0,0.096,0.34,"y",0.077,10),T0(G,F8,0,0.938,0,0.073,0.064),K&&X%K===0)JW(G,0,1.228,0,0.748);else E6(G,A6,0,0.985,0,0.067);if(X===Y)continue;if(!H)for(let E of[0.339,0.887]){let q=Z<1.6,F=q?4:8;for(let M=0;M<F;M++){let O=(R)=>_Q(Z8(U,N,R),W,E-(q?0.005:0.127)*V0(R*e0));C8(J,q&&E>0.8?eK:e$,O(M/F),O((M+1)/F),E<0.5?0.018:0.034,7)}}}}function nF(J){let Q=l0(J);for(let W=0;W<80;W++)t$(Q,(W+0.5)*0.25,4.963,0.25,!0,YU,0.563);for(let W=0;W<64;W++)t$(Q,20+(W+0.5)*12/64,4.027,0.1875,!0,z8,0.239);for(let W=0;W<60;W++)t$(Q,32+(W+0.5)*25/60,4.78,0.4166666666666667,!1,zQ,1.296);for(let W=0;W<9;W++)t$(Q,-0.13-0.26*W,5.17,0.26,!0,z8,0.46);for(let W of[-1,1]){iK(Q,-1.7,19.65,W*2.293,2.52,3),iK(Q,20,32,W*1.912,1.44,0),iK(Q,32.23,56.84,W*2.297,2.72,2);for(let Z=0;Z<8;Z++){let K=Z*2.744-0.76,H=T9(Q,K,W*1.891);T0(H,PJ,0,-5.62,0,0.228,10.786,"y",0.227,12);for(let Y of[-0.79,-1.021,-2.36,-6])T0(H,F8,0,Y,0,0.256,0.1,"y",0.252,12);if(Z<7)C8(Q,PJ,_Q(K,1.88*W,-0.635),_Q(K+2.744,1.88*W,-4.224),0.135)}for(let Z=33;Z<57;Z+=3.725){let K=T9(Q,Z,W*1.967);if(h0(K,YU,0,-0.741,0,0.727,1.466,0.71,0.059),h0(K,F8,0,-0.644,0,0.749,0.062,0.741),W>0&&Z>36&&Z<48)T0(K,zQ,0,2.876,0,0.389,6.118,"y",0.584,10),T0(K,z8,0,0.85,0,0.462,0.197),C8(K,zQ,[0,1.9,0],[0,0.04,-1.795],0.231)}}for(let W of[5.4,18.96,32.79,54.32]){let Z=T9(Q,W);for(let K of[-1,1]){let H=K*2.265;T0(Z,z8,H,1.6,0,0.102,3.2,"y",0.077,10);for(let Y of[0.191,2.139,2.99])T0(Z,F8,H,Y,0,0.131,0.131);C8(Z,z8,[H,2.436,0],[1.428*K,3.535,0],0.053),JW(Z,K*1.98,2.311,0,0.872)}if(KU(Z,2.269,3.125,1.282,z8,0.095),KU(Z,2.179,3.124,1.133,F8,0.036),W<10)XU(Z,"S W A L L O W     ·     0 7",0,3.68,0,3.187,0.483),uF(Z,0,3.018,0,0.357);else q7(Z,F8,0,3.921,0,0.302,0.038),q7(Z,tK,0,3.916,0,0.238,0.014),C8(Z,F8,[0,4.449,0],[0,3.534,0],0.021)}for(let W=0;W<86;W++){let Z=17+W*0.26;for(let K of[-1,1])C8(Q,tK,_Q(Z,K*1.239,0.054),_Q(Z+0.264,K*1.239,0.054),0.013,6)}for(let W of[1.71,6.437,36.132,43.72]){let Z=T9(Q,W,-1.745,0.022),K=rK(Z,1);K.position.y=0.252,K.rotation.y=0.27;let H=rK(Z,2);H.position.set(-0.126,0.744,-0.003),H.rotation.y=0.654}let $=T9(Q,9.457,-2.257,0);T0($,z8,0,0.629,0,0.533,1.26,"y",0.431),T0($,F8,0,1.19,0,0.531,0.133),T0($,z8,0,3.346,0,0.211,4.47,"y",0.151);for(let W of[-0.189,0.189]){C8($,z8,[0,1.48,W],[-4.7,6.12,W],0.085),C8($,z8,[-0.27,1.29,W],[-5,5.926,W],0.082);for(let Z=0;Z<11;Z++)C8($,F8,[-0.388*Z,1.48+0.384*Z,W],[-0.27-0.388*Z,1.29+0.384*Z,W],0.032);C8($,oK,[0,5.548,W],[-5.029,6.093,W],0.022)}return T0($,F8,-4.8,6.122,0,0.31,0.582,"z"),C8($,e$,[-4.84,6.01,0],[-4.84,0.156,0],0.028),q7($,oK,-4.84,-0.083,0,0.239,0.045),$9(J)}function sF(J){let Q=l0(J);cF(Q);for(let $ of[-1,1]){for(let Z of[-7.93,7.93]){let K=l0(Q,$*3.23,0,Z);T0(K,z8,0,0.371,0,0.143,0.784),T0(K,F8,0,0.758,0,0.188,0.095);for(let H=0;H<6;H++)q7(K,e$,0,0.163+H*0.052,0,0.173,0.027,"y")}let W=l0(Q,$*2.228,0,$>0?7.063:-8.337);if($>0)W.position.x=4.21;if($>0)W.rotation.y=e0/2;h0(W,PJ,0,0.411,0,1.55,0.113,0.56,0.052),h0(W,z8,0,0.218,0,1.39,0.38,0.48);for(let Z=0;Z<3;Z++)h0(W,PJ,0,0.61+Z*0.149,-0.245,1.539,0.121,0.089,0.036);JW(Q,$*1.597,1.087,-10.318,0.907),T0(Q,z8,$*1.597,0.371,-10.318,0.063,0.831);for(let Z of[-10.493,10.493]){let K=$*1.527;T0(Q,z8,K,0.431,Z,0.063,0.867),E6(Q,A6,K,0.885,Z,0.095);for(let H of[0.38,0.834])C8(Q,F8,[K,H,Z],[$*3.144,H,Z*0.931],0.031)}}for(let $ of[-5.002,5.002]){let W=l0(Q,0,1.152,$);if($<0)W.rotation.y=e0;XU(W,"S W A L L O W",0,0.273,0.075,2.39,0.464);for(let Z of[-1.46,1.46]){let K=l0(W,Z,0,0.08);q7(K,PQ,0,0,0,0.328,0.085);for(let H=0;H<4;H++){let Y=H*e0/2;h0(K,JH,0.329*V0(Y),0.329*c0(Y),0,0.136,0.172,0.177,0.04).rotation.z=-Y}}}for(let[$,W,Z]of[[-2.27,6.91,0.381],[-2.35,7,0.872],[-2.43,-6.167,0.356],[-3.063,-6.17,0.471]]){let K=rK(Q,1);K.position.set($,Z,W),K.rotation.y=J0()-0.5}for(let $ of[-1,1]){let W=1.145*$;C8(Q,F8,[W,0.025,11.06],[W,0.025,9.32],0.024),C8(Q,F8,[W,0.025,-11.06],[W,0.025,-9.32],0.024)}$9(Q)}class QH{constructor(J){this.pier=nF(l0(J)),this.ship=l0(J),sF(this.ship),this.mooring=l0(J);for(let Q=0;Q<23;Q++)T0(this.mooring,e$,0,0,0,0.046,1,"y",0.046,9);this.mist=[];for(let Q=0;Q<29;Q++)this.mist.push(N6(this.ship,0,0,0,0.91,16507582,0.28));this.tickets=[];for(let Q=0;Q<91;Q++){let $=l0(J),W=h0($,Q%4?JH:A9.mint,0,0,0,0.069+J0()*0.1,0.005,0.066),Z=J7(17+J0()*19,0,(J0()-0.5)*5.82);this.tickets.push({a:W,p:Z,i:Q})}}update(J,Q){let $=J6(J.sail);this.ship.position.set($.x,$.y,$.z),this.ship.rotation.z=-$.roll;let W=M0(J.launch,1.57,3.28);if(this.mooring.visible=W<1,W<1){let Z=(K)=>i8(Z8(U7-2.009,U7-3.23,K*(1-W)),j6-0.633-0.061*K-0.37*V0(e0*K)*(1-W)-W*(1-K)*2.09,Z8(-31.93,-35.28,K*(1-W)));this.mooring.children.forEach((K,H)=>{let Y=Z(H/23),X=Z((H+1)/23);K.position.copy(Y).lerp(X,0.5),K.scale.y=Y.distanceTo(X)+0.01,K.quaternion.setFromUnitVectors(i8(0,1,0),X.sub(Y).normalize())})}this.mist.forEach((Z,K)=>{let H=(K/29+Q*0.441)%1;Z.position.set(-0.393+H*(1.243+V0(K)),4.051+H*1.949,(K%2?1:-1)*2.72+H*1.924),Z.scale.setScalar(0.741+H*1.926),Z.material.opacity=(1-H)*0.25});for(let{a:Z,p:K,i:H}of this.tickets){let Y=H+Q*(0.64+0.31*V0(H));Z.position.set(K.x+V0(Y)*0.681,K.y-1.812+1.891*c0(Y),K.z+V0(Y*0.318)*0.537),Z.rotation.set(Y,Y*0.479,Y*0.756)}}}var iF=(...J)=>new A(...J),UU=`
 uniform sampler2D panoramic;
 uniform float clock;
 uniform float day;
 const vec3 sun=vec3(.417,.089,-.904);
 vec3 air(vec3 d){
  float angle=atan(d.x,-d.z);
  float column=mod(.723+angle*.636619772,2.);
  float u=1.-abs(column-1.);
  float q=d.y;
  float v=.353+q*(1.015+.37*smoothstep(-.4,.85,d.z))/(1.+.469*abs(q));
  vec3 c=texture2D(panoramic,vec2(u,clamp(v,.22,.961))).rgb;
  float guard=smoothstep(.976,1.08,column)*(1.-smoothstep(1.11,1.61,column));
  vec3 farCloud=texture2D(panoramic,vec2(.749+.122*u,clamp(v+.013,.22,.961))).rgb;
  c=mix(c,farCloud,guard);
  float zen=smoothstep(.39,.89,q);
  c=mix(c,vec3(.128,.332,.507),zen);
  c=mix(c,vec3(.484,.678,.672),1.-smoothstep(-.072,.002,q));
  c*=vec3(1.07,1.016,1.018);
  float k=clamp(dot(d,sun),0.,1.);
  c+=vec3(.53,.246,.068)*pow(k,41.)+vec3(.6,.319,.134)*pow(k,590.);
  float a=clamp(dot(d,normalize(vec3(-.281,.073,1.))),0.,1.);
  c+=vec3(1.,.51,.153)*day*(.39*pow(a,31.)+.78*pow(a,566.)+1.62*pow(a,7100.));
  return c;
 }
`,oF=`
 float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
 }
 float n(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }`,aF=`
 uniform float clock;
 uniform float tide;
 uniform float aboard;
 uniform float splash;
 uniform vec2 boat;
 float square(float v){return v*v;}
 float gaussian(float v){return exp(-v*v);}
 float swell(vec2 p){
  float t=clock;
  float a=.083*sin(p.x*1.13+p.y*.554+t*1.927)+.049*sin(-p.x*1.737+p.y*2.013+t*2.26)+.023*sin(p.y*4.92-t*2.91+p.x*.537);
  float coast=smoothstep(-175.,-162.,p.y)+.24;
  float h=(a+.151*sin(.489*p.x+.635*p.y-t*1.47))*min(coast,1.);
  float side=gaussian((p.x-10.63-.37*sin(.689*p.y+t*.87))/1.974)*gaussian((p.y+21.)/11.);
  h+=side*(4.8+.715*sin(p.y*.85+t*1.099));
  h+=splash*5.25*gaussian((p.x-7.-(1.-splash)*4.1)/3.43)*gaussian((p.y+23.95)/2.86);
  float m=gaussian((p.y-boat.y)/18.);
  h+=m*tide*16.43*gaussian((p.x-20.+tide*3.)/5.15);
  float stern=p.y-boat.y;
  h+=.32*aboard*sin((abs(p.x-boat.x)-.27*stern)*5.)*gaussian((abs(p.x-boat.x)-.27*stern-4.1)*.52)*smoothstep(-12.,5.,stern)*gaussian(stern/30.);
  return h;
 }
`;function rF(J){let $=new Y8,W=new Float32Array(2472);for(let H=0;H<824;H++)W.set([J0(),J0(),J0()],H*3);$.setAttribute("position",new b8(W,3));let Z=new S7({uniforms:{clock:{value:0},splash:{value:0},boat:{value:new L0},tide:{value:0},height:{value:0}},vertexShader:`
  uniform float clock,splash,tide,height;
  uniform vec2 boat;
  varying float opacity;
  void main(){
   float a=position.x;
   float t=fract(clock*(.28+position.z*.35)+position.y);
   vec3 p=vec3(9.78-t*5.1+position.z*.687,3.54+t*2.32+.241*sin(a*627.),-14.4-a*16.);
   opacity=.857*(1.-t);
   if(a<.53){
    p=vec3(10.59-8.3*t,2.77+position.z*2.528+2.335*t*(1.-t),-26.+a*8.);
    opacity=1.2*splash;
   }
   if(a>.77){
    p=vec3(boat.x+sin(502.*a)*8.,height-3.71+t*7.61,boat.y-14.+position.z*18.);
    opacity=tide;
   }
   vec4 q=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*q;
   gl_PointSize=clamp((8.+position.z*24.)/max(-q.z,.1),1.,22.);
  }`,fragmentShader:`
  varying float opacity;
  void main(){
    vec2 p=gl_PointCoord-.5;
    float r=length(p);
    if(r>.49)discard;
    gl_FragColor=vec4(.664,.958,.988,opacity*(.45+.53*smoothstep(.12,.49,r)));
  }`,transparent:!0,depthWrite:!1}),K=new qJ($,Z);return K.frustumCulled=!1,J.add(K),Z.uniforms}class $H{constructor(J,Q){let $=new MJ().load(Q);$.colorSpace=N7;let W=this.uniforms={panoramic:{value:$},clock:{value:0},tide:{value:0},aboard:{value:0},splash:{value:0},boat:{value:new L0},day:{value:0},mirror:{value:null},reflected:{value:0}},Z=new x8(new Y6(401,48,32),new S7({uniforms:W,side:W7,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:UU+`
    varying vec3 dir;
    void main(){gl_FragColor=vec4(air(normalize(dir)),1.);
    #include <colorspace_fragment>
    }`}));Z.renderOrder=-2,Z.frustumCulled=!1,J.add(Z);let K=new T7(2,2,246,232),H=new S7({uniforms:W,side:I8,vertexShader:aF+`
      varying vec3 world;
      varying vec4 screen;
      void main(){
       vec2 grid=position.xy;
       vec2 origin=floor(cameraPosition.xz*4.)*.25;
       vec2 p=origin+grid*(vec2(13.,17.)+grid*grid*24.+pow(abs(grid),vec2(12.))*310.);
       world=vec3(p.x,swell(p),p.y);
       gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
       screen=gl_Position;
      }`,fragmentShader:UU+oF+`
     varying vec3 world;
     varying vec4 screen;
     uniform float tide,splash,aboard,reflected;
     uniform sampler2D mirror;
     uniform vec2 boat;
     void main(){
       vec3 view=cameraPosition-world;
       float dist=length(view);
       view/=dist;
       vec2 p=world.xz;
       vec2 flow=p*vec2(1.73,3.17)+vec2(clock*.667,-clock*.861);
       float a=n(flow),b=n(flow*2.15+clock*.82),c=n(p*vec2(4.,15.)+vec2(.5,1.231)*clock);
       vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
       if(dot(normal,view)<0.)normal=-normal;
       normal=normalize(normal+vec3(a+b-.99,0.,b+c-.997)*(.143*exp(-dist*.021)+.023));
       float facing=clamp(dot(normal,view),0.,1.);
       vec3 reflectedDir=reflect(-view,normal);
       float rough=clamp(.17+pow(1.-facing,3.),.0,.934);
       vec3 sky=air(normalize(vec3(reflectedDir.x,abs(reflectedDir.y),reflectedDir.z)));
       vec3 base=mix(vec3(.006,.092,.121),vec3(.018,.458,.422),.45+.27*a+.17*sin(.427*p.x+.539*p.y+clock*.742)+.103*world.y);
       float glint=pow(max(0.,dot(sun,reflectedDir)),280.)+day*pow(max(0.,dot(normalize(vec3(-.281,.073,1.)),reflectedDir)),522.);
       vec3 water=mix(base,sky,rough*.857);
       float glow=(1.-smoothstep(-170.,-135.,p.y));
       water+=vec3(.174,.182,.084)*glow*a;
       vec2 uv=screen.xy/screen.w*.5+.5;
       uv.y=1.-uv.y;
       if(reflected>.001) {
         vec3 reflection=texture2D(mirror,clamp(uv+vec2(a-.5,b-.5)*vec2(.012,.053),.003,.997)).rgb;
         water=mix(water,reflection,reflected*.63);
       }
       water+=vec3(1.,.624,.243)*(glint*3.1+pow(glint,.139)*.194);
       float foam=smoothstep(3.43,5.576,world.y)*(.24+a*b)*.39;
       float wake=abs(abs(p.x-boat.x)-4.32-max(0.,p.y-boat.y)*.27);
       foam+=(1.-smoothstep(.08,1.82,wake))*smoothstep(-11.,1.,p.y-boat.y)*(1.-smoothstep(4.,42.,p.y-boat.y))*aboard*.596;
       water=mix(water,vec3(.72,.974,.88),clamp(foam*(c+b),0.,.892));
       water=mix(water,air(-view),smoothstep(66.,237.,dist));
       gl_FragColor=vec4(water,1.);
       #include <colorspace_fragment>
     }`}),Y=this.sheet=new x8(K,H);Y.frustumCulled=!1,J.add(Y),this.spray=rF(J),this.leaping=tF(J),this.cam=new f8,this.rt=new V7(784,480,{type:b7}),W.mirror.value=this.rt.texture,this.last=-2}reflect(J,Q,$,W){if(this.uniforms.reflected.value<=0.001||W-this.last<0.064)return;let Z=this.cam;Z.copy($),Z.position.y=-$.position.y;let K=$.getWorldDirection(iF());K.y*=-1,Z.up.set(0,1,0),Z.lookAt(Z.position.clone().add(K)),this.sheet.visible=!1,J.setRenderTarget(this.rt),J.render(Q,Z),J.setRenderTarget(null),this.sheet.visible=!0,this.last=W}update(J,Q){let $=J6(J.sail),W=this.uniforms,Z=this.spray;this.leaping($,J.sail),W.clock.value=Z.clock.value=Q,W.tide.value=Z.tide.value=V0($.gravity*e0),W.day.value=M0(J.rest,1,8),W.reflected.value=M0(J.p,127,135),W.splash.value=Z.splash.value=M0(J.surge,0.01,1.21)*(1-M0(J.surge,1.29,2.48)),W.aboard.value=$.speed,W.boat.value.set($.x,$.z),Z.boat.value.copy(W.boat.value),Z.height.value=$.y}}function tF(J){let Q=l0(J),$=new x7({metalness:0.48,roughness:0.279,vertexColors:!0,side:I8}),W=a0(8973273,0.271,0.317);W.side=I8;let Z=new Y8,K=[],H=[],Y=[],X=[[-0.516,0.014],[-0.37,0.061],[-0.182,0.096],[0.07,0.132],[0.259,0.114],[0.411,0.073],[0.49,0.022],[0.493,0.001]];for(let F=0;F<X.length;F++){let[M,O]=X[F];for(let R=0;R<12;R++){let V=R*e0/6;K.push(V0(V)*O*0.687,c0(V)*O,M);let C=new z0(16639409).lerp(new z0(1151649),M0(c0(V),-0.46,0.69));C.lerp(new z0(603716),M0(c0(V),0.652,0.929)),H.push(...C.toArray());let B=12*F+R,P=12*F+(R+1)%12;if(F)Y.push(B-12,P-12,B,B,P-12,P)}}Z.setAttribute("position",new n0(K,3)),Z.setAttribute("color",new n0(H,3)),Z.setIndex(Y),Z.computeVertexNormals();let U=new Y8;U.setAttribute("position",new n0([0,0.021,0.033,0,0.148,-0.114,0,0.195,-0.258,0,0,-0.139,0,-0.196,-0.258,0,-0.135,-0.114,0,-0.021,0.033],3)),U.setIndex([0,1,3,1,2,3,0,3,6,6,3,5,5,3,4]),U.computeVertexNormals();let G=new Y8;G.setAttribute("position",new n0([0.04,0.012,0.191,0.14,0.018,0.178,0.43,0.086,-0.27,0.065,0.028,-0.106],3)),G.setIndex([0,1,2,0,2,3]),G.computeVertexNormals();let N=new Y6(0.023,8,6),E=G6(535356),q=Array.from({length:35},(F,M)=>{let O=l0(Q),R=A8(O,U,W,0,0,-0.477);A8(O,Z,$);for(let V of[-1,1]){let C=A8(O,G,W);C.scale.x=V,A8(O,N,E,V*0.061,0.023,0.314)}return O.scale.setScalar(0.54+J0()*0.612),{o:O,tail:R,start:10.33+J0()*4.688,length:1.55+J0()*0.878,height:3.32+J0()*3.34,d:J0()*7.09,shift:J0()*5.6}});return(F,M)=>{if(Q.visible=M>10.23&&M<17.92,!Q.visible)return;for(let{o:O,tail:R,start:V,length:C,height:B,d:P,shift:z}of q){let L=(M-V)/C;if(O.visible=L>0&&L<1,!O.visible)continue;let _=F.x-8.834+L*19.191+z-3.1,w=4*L*(1-L)*B-0.26,b=F.z-13.42-P-2.874*(1-L);O.position.set(_,w,b),O.lookAt(_+19.191,w+4*(1-2*L)*B,b+2.874),O.rotateZ(0.37*V0(L*8+z)),R.rotation.y=0.72*V0(M*19.643+z)}}}var{abs:eF,floor:aM,min:JO,max:rM,sqrt:tM,pow:QO}=Math,IJ=e0*2,{gold:$O,brass:QW,dark:Z9,teal:WO,iron:HH,rim:eM,black:JV,rope:QV}=A9,zJ=a0(14994603),$W=a0(16442558),IQ=a0(11026985,0.25,0.516),_7=a0(3429718,0.448,0.46),AJ=G6(16767893),ZO=(...J)=>new A(...J),H7=(J)=>J[Math.floor(J0()*J.length)],WW=[6910272,5463858,3427377,8624194].map((J)=>a0(J,0.02,0.88)),YH=[2574394,3233344,2048566,4876589,7700787].map((J)=>a0(J,0,0.91)),Y7=[5529192,10062452,7959412,5527907,11573115].map((J)=>a0(J,0,0.926)),AQ=Q9(512,512,(J,Q,$)=>{J.fillStyle="#eee6dc",J.fillRect(0,0,Q,$);for(let W=0;W<17600;W++){let Z=J0()**7*25+0.6;J.fillStyle=J0()<0.52?"#59423313":"#ffffed18",J.fillRect(J0()*Q,J0()*$,Z,J0()*4)}for(let W=0;W<59;W++){let Z=J0()*Q,K=J0()*$,H=J0()*63+21,Y=J.createRadialGradient(Z,K,0,Z,K,H);Y.addColorStop(0,"#3f453a28"),Y.addColorStop(1,"#3f453a00"),J.fillStyle=Y,J.fillRect(Z-H,K-H,2*H,2*H)}});AQ.wrapT=AQ.wrapS=d6;AQ.repeat.set(2.23,1.35);for(let J of[...Y7,zJ,$W,IQ,...YH,...WW])J.map=AQ,J.bumpMap=AQ,J.bumpScale=0.039;var KO=Array.from({length:9},(J,Q)=>{let $=new EQ(1,Q>5?2:1),W=$.attributes.position;for(let K=0;K<W.count;K++){let H=W.getX(K),Y=W.getY(K),X=W.getZ(K),U=0.93+0.137*V0(6.34*H+4.49*X-7.27*Y+Q);W.setXYZ(K,H*U+0.131*Y,N8(Y*U,-0.732,0.721),X*U)}$.computeVertexNormals();let Z=[];for(let K=0;K<W.count;K++)Z.push(K);return $.setIndex(Z),$}),HO=Array.from({length:6},(J,Q)=>{let $=new Y6(1,23,17),W=$.attributes.position,Z=(K)=>Math.sign(K)*QO(eF(K),0.77);for(let K=0;K<W.count;K++){let H=W.getX(K),Y=W.getY(K),X=W.getZ(K),U=1+0.096*V0(6*H+8*Y-5*X+Q)+0.061*V0(15*X-17*Y+7*H+Q*4.74)+0.031*V0(36*Y+19*X+6*H);W.setXYZ(K,Z(H)*U+Y*0.168,Z(Y)*U*0.901,Z(X)*U)}return $.computeVertexNormals(),$});function p7(J,Q,$,W,Z,K,H,Y){let X=A8(J,K>1.82?H7(HO):H7(KO),Q,$,W,Z);return X.scale.set(K,H,Y),X.rotation.set((J0()-0.5)*0.29,J0()*IJ,(J0()-0.5)*0.28),X}function WH(J,Q,$,W,Z){let K=l0(J,Q,$,W);K.scale.setScalar(Z),K.rotation.z=(J0()-0.5)*0.185,T0(K,Z9,0,1.52,0,0.087,3.04,"y",0.028,7);for(let H=0;H<8;H++){let Y=0.51-H*0.048;p7(K,H7(YH.slice(0,4)),(J0()-0.5)*Y,1+H*0.36,(J0()-0.5)*Y,Y,0.84,Y)}}function ZH(J,Q,$,W,Z){let K=l0(J,Q,$,W);K.rotation.y=J0()*IJ,K.scale.setScalar(Z);let H=J0()-0.5;C8(K,Z9,[0,0,0],[H,2.77,0.09],0.127,9);for(let Y=0;Y<6;Y++){let X=Y*2.399,U=Y/6,G=1.34*(1-U)+0.131,N=[H+c0(X)*G,2.237+U*1.684,V0(X)*G];C8(K,Z9,[H*0.71,1.29+U*1.35,0.04],N,0.061,7);let E=l0(K,...N);for(let q=0;q<6;q++){let F=2.4*q;p7(E,H7(YH),c0(F)*0.491,J0()*0.433,V0(F)*0.526,0.794,0.419,0.826)}}}function YO(J,Q,$,W){for(let Z=0;Z<W;Z++){let K=IJ*Z/W;T0(J,_7,$*V0(K),Q+0.476,$*c0(K),0.039,0.952)}for(let Z of[0.25,0.917])q7(J,_7,0,Q+Z,0,$,0.051,"y")}function GU(J,Q,$,W,Z=1){let K=l0(J,Q,$,W);K.scale.setScalar(Z),T0(K,Y7[2],0,0.353,0,3.153,1.37,"y",2.99,24);let H=(Y)=>2.397-Y*0.057;for(let Y=0;Y<9;Y++){let X=1+Y*1.74;if(T0(K,Y===4||Y===5||Y===8?IQ:Y%2?zJ:$W,0,X+0.871,0,H(X),1.742,"y",H(X+1.74),40),Y%2===0)q7(K,Y===4?IQ:zJ,0,X,0,H(X),0.037,"y");for(let U=0;U<3;U++){let G=l0(K,0,X+0.837,0);G.rotation.y=U*IJ/3+Y*0.593;let N=l0(G,0,0,H(X+0.837));N.rotation.x=-0.055,h0(N,_7,0,0,0.018,0.481,0.952,0.109,0.041),h0(N,Y%3?HH:AJ,0,0.024,0.079,0.361,0.791,0.028),h0(N,zJ,0,-0.466,0.116,0.621,0.097,0.263),h0(N,QW,0,0.04,0.113,0.36,0.046,0.026)}}for(let Y of[1,-1]){let X=l0(K,0,1.123,Y*2.335);if(Y<0)X.rotation.y=e0;h0(X,_7,0,1.287,0,1.39,2.552,0.172,0.07),h0(X,Z9,0,1.22,0.117,1.175,2.398,0.12,0.021);for(let U=1;U<=4;U++)h0(X,Y7[1],0,-0.17*U,0.21*U,1.64,0.259,0.53);T0(X,QW,0,2.426,0.179,0.324,0.083,"z"),T0(X,HH,0,2.426,0.235,0.262,0.064,"z")}for(let Y of[15.984,16.372,16.79])T0(K,_7,0,Y,0,1.598+(Y-16)*0.762,0.196,"y",1.72+(Y-16)*0.753,32);for(let Y=0;Y<16;Y++){let X=Y*IJ/16;C8(K,_7,[1.44*V0(X),15.579,1.44*c0(X)],[2.124*V0(X),16.697,2.124*c0(X)],0.072)}YO(K,16.881,2.237,24),T0(K,_7,0,17.295,0,1.184,0.91),T0(K,AJ,0,18.442,0,1.002,1.456);for(let Y=0;Y<12;Y++){let X=Y*e0/6;T0(K,_7,1.139*V0(X),18.423,1.139*c0(X),0.047,1.485)}for(let Y of[17.71,18.412,19.156])q7(K,_7,0,Y,0,1.145,0.051,"y");return T0(K,_7,0,19.718,0,1.527,1.155,"y",0.127,24),T0(K,QW,0,20.894,0,0.051,1.349),E6(K,$O,0,20.325,0,0.232),N6(K,0,18.497,0,8.981,16749871,0.677),ZO(Q,$+Z*18.449,W)}function KH(J,Q,$,W,Z){let K=l0(J,Q,$,W);K.scale.setScalar(Z),K.rotation.y=J0()*0.617,h0(K,zJ,0,1.867,0,5.741,4.614,3.76);for(let H of[-1,1]){h0(K,IQ,0,4.685,H*1.076,6.392,0.185,2.788).rotation.x=0.549*H;for(let Y=-1;Y<=1;Y++){let X=l0(K,Y*1.689,2.187,H*1.901);h0(X,_7,0,0,0,0.932,1.657,0.24),h0(X,AJ,0,0,0,0.731,1.451,0.257),h0(X,Z9,0,0,0,0.057,1.556,0.296),h0(X,Z9,0,0.21,0,0.971,0.064,0.291)}}h0(K,Y7[2],1.87,5.153,-0.51,0.576,2.29,0.626)}var XO=Array.from({length:104},(J,Q)=>NW(85+Q*0.5));function XH(J,Q){let $=(J-16.41)/19.19,W=(Q+188.5)/15.91,Z=5.06-4.91*($*$+W*W)+V0(J*0.712+Q*0.218)*0.647+V0(Q*1.119-J*0.47)*0.246,K=99,H=0;for(let X of XO){let U=(J-X.x)**2+(Q-X.z)**2;if(U<K)K=U,H=X.y}K=Math.sqrt(K);let Y=M0(Q,-180,-170);if(Z-=2.08*Y,Z=Z8(Z,H-0.165,M0(K,4.681,1.341)*M0(Q,-171,-175)),Q>-173.5&&J>18)Z=Math.min(Z,0.27-(Q+173.5)*0.36);return{h:Z,d:K}}function UO(J){let Q=new T7(48,40,120,100);Q.rotateX(-e0/2),Q.translate(16,0,-188);let $=Q.attributes.position,W=[],Z=new z0(7572036),K=new z0(3954229),H=new z0(12823672);for(let Y=0;Y<$.count;Y++){let X=$.getX(Y),U=$.getZ(Y),{h:G,d:N}=XH(X,U);$.setY(Y,G+J0()*0.13-0.058);let E=Z.clone().lerp(K,J0()*0.581+0.161*V0(X+U)).lerp(H,N8((1.584-G)*0.879+(2.6-N)*0.283));W.push(E.r,E.g,E.b)}Q.setAttribute("color",new n0(W,3)),Q.computeVertexNormals(),A8(J,Q,new x7({vertexColors:!0,roughness:0.962}))}function GO(J){for(let $=0;$<174;$++){let W=f7+($+0.5)*(136.4-f7)/174,Z=J7(W,54),K=l0(J,Z.x,Z.y,Z.z);K.rotation.y=Z.heading;let H=W<89?3.56:3.298;if(W<89){h0(K,Z9,0,-0.081,0,H,0.17,0.334,0.012);for(let Y of[-1,1])if(h0(K,_7,Y*1.554,-0.29,0,0.186,0.381,0.35),$%9===1){if(T0(K,Z9,Y*1.566,-1.519,0,0.124,4.76),T0(K,QW,Y*1.566,0.741,0,0.143,0.082),$>10)T0(K,AJ,Y*1.566,0.887,0,0.09,0.181)}}else{let Y=J0()*0.67-0.315;for(let X of[-1,1]){let U=H/2-Y*X;h0(K,H7([Y7[4],Y7[1],Y7[4]]),Y+X*U/2,-0.18,0,U,0.345,W>98&&W<121?0.439:0.392,0.045)}}if($%10===0&&W>89&&W<124)for(let Y of[-1,1])T0(K,Y7[1],Y*1.682,0.283,0,0.167,0.69,"y",0.148,7),T0(K,AJ,Y*1.682,0.636,0,0.105,0.147),T0(K,_7,Y*1.682,0.761,0,0.173,0.123,"y",0.022,9)}let Q=J7(136,54);h0(J,Y7[4],Q.x,0.13,Q.z-0.13,4.65,0.908,1.318,0.177);for(let $=0;$<47;$++){let W=Q.x+($%2?1:-1)*(2.24+J0()*3.526),Z=Q.z+0.11-J0()*3.484;p7(J,H7(Y7),W,0.071,Z,1.361,J0()*0.828+0.313,0.857)}}function EO(J){let Q=[],$=[],W=[];function Z(X,U,G,N,E,q,F,M){let O=Q.length/3;Q.push(X-N,U,G,X+N,U,G,X+E,U+F,G+q),$.push(...M,...M,...M.map((R)=>R*1.28)),W.push(O,O+1,O+2)}for(let X=0;X<2452;X++){let U=90+J0()*43.38,G=J7(U,54,(J0()<0.5?1:-1)*(1.623+J0()*2.741)),{h:N}=XH(G.x,G.z);if(N<0.08)continue;let E=0.112+J0()*0.497;for(let q=0;q<8;q++)Z(G.x+J0()*0.25,N-0.08,G.z+J0()*0.19,0.037,J0()*0.38-0.19,J0()*0.32-0.16,E*(0.43+0.64*J0()),[0.113+J0()*0.17,0.207+J0()*0.178,0.046]);if(X%3===0){let q=H7([[0.854,0.097,0.037],[0.467,0.357,0.822],[0.942,0.721,0.241],[0.892,0.816,0.678]]);for(let F=0;F<4;F++)Z(G.x,N+E*0.64,G.z,0.051,V0(F*2.4)*0.078,c0(F*2.4)*0.081,0.089,q)}}let K=new Y8;K.setIndex(W),K.setAttribute("position",new n0(Q,3)),K.setAttribute("color",new n0($,3)),K.computeVertexNormals();let H=new s8({vertexColors:!0,side:I8}),Y=A8(J,K,H);Y.castShadow=!1}function EU(J,Q,$,W,Z){let K=l0(J,Q,0,$);for(let H=0;H<=26;H++){let Y=e0*(H/26),X=Z*(8.1+c0(Y)*7.138),U=W*V0(Y);if(p7(K,H7(Y7.slice(0,4)),X,U,J0()*1.871,2.487+J0()*1.485,2.017+J0()*2.192,2.871),H%2&&H>8&&H<21)p7(K,H7(WW),X,U+1.837,0.659,2.874,0.928,2.768)}}class UH{constructor(J){let Q=l0(J);UO(Q);for(let K=0;K<587;K++){let H=-5+J0()*43,Y=-206+J0()*35,{h:X,d:U}=XH(H,Y);if(X<-1.32||U<2.58)continue;let G=0.515+J0()*JO(2.64,U*0.427);if(X<0.89||J0()<0.32)p7(Q,H7(Y7),H,X-0.174,Y,G,G*0.984,G);else if(J0()<0.43)p7(Q,H7(WW),H,X,Y,G*0.737,G*0.575,G*0.77);else if(U>3.64&&X>1.196&&(H<11||H>21||Y<-194))(K%4?WH:ZH)(Q,H,X-0.312,Y,0.61+J0()*0.917)}GO(Q),this.light=GU(Q,15.95,4.435,-186.84),KH(Q,3.07,1.194,-184.299,0.814),KH(Q,29.3,1.29,-188.11,0.794);for(let K=0;K<7;K++)WH(Q,18.581+V0(K)*0.67,3.444,-184.18-K*0.534,0.924+J0()*0.374);for(let K of[-1,1]){let H=23.76+K*7.9;for(let Y=0;Y<27;Y++)p7(Q,H7(Y7),H+J0()*3,0.181,-176+J0()*12,1.46,J0()*2.671,1.79);ZH(Q,H+1.44,0.479,-172,0.813)}$9(Q),EO(J);let $=l0(J);EU($,U7+5.73,-80,11.67,1),EU($,U7-9.78,-120,12.58,-1);for(let K=0;K<41;K++){let H=K%2?1:-1,Y=U7+H*(27.7+J0()*51),X=-37-J0()*106,U=2.854+J0()*7.861;p7($,H7(Y7),Y,-0.83,X,5.349,U,6.763);for(let G=0;G<6;G++){let N=IJ*G/6;p7($,H7(Y7),Y+c0(N)*5.01,-0.4,X+V0(N)*6.05,2.63,U*(J0()*0.32+0.15),3.41)}if(K%3===0&&U>4.1){p7($,H7(WW),Y,U*0.761-0.43,X,3.98,0.986,3.139);for(let G=0;G<5;G++)WH($,Y+J0()*3-1.5,U*0.77-0.238,X+J0()*2.58-1.29,0.441+J0()*0.65)}}for(let K of[-55,-71,-89,-112,-132,-148])for(let H of[-1,1]){let Y=U7+(8.246+0.371*V0(K))*H;T0($,_7,Y,0.145,K,0.731,1.2,"y",0.494,12),T0($,H<0?IQ:WO,Y,1.133,K,0.419,1.964,"y",0.246,10),T0($,$W,Y,1.242,K,0.381,0.288),E6($,AJ,Y,2.166,K,0.204),N6($,Y,2.237,K,2.441,16757842,0.571)}for(let K=0;K<60;K++){let H=-75+J0()*118,Y=34+J0()*26;if(p7($,H7(Y7),H,2.378,Y,7.193,8.67,7.423),K%2)KH($,H,6.956,Y,1.182+J0());if(K%3===0)ZH($,H,6.957,Y,1.821)}GU($,-16.3,6.34,34.87,0.871),$9($),this.beacon=l0(J,...this.light.toArray());let W=new GQ(4.328,48,32,1,!0),Z=new s8({color:16769945,transparent:!0,opacity:0.073,blending:V9,side:I8,depthWrite:!1});A8(this.beacon,W,Z,0,0,24).rotation.x=-e0/2,this.birds=[];for(let K=0;K<26;K++){let H=l0(J),Y=[-1,1].map((U)=>{let G=l0(H),N=new Y8;N.setAttribute("position",new n0([0,0,0,U*0.46,0.08,0.173,U*0.81,-0.078,0.323,U*0.41,0.029,0,0,0,-0.225],3)),N.setIndex([0,1,3,1,2,3,0,3,4]),N.computeVertexNormals();let E=K%3?$W:HH;return E.side=I8,A8(G,N,E),G});E6(H,zJ,0,0,0,0.065,0.067,0.232),this.birds.push({a:H,wings:Y})}}update(J){this.beacon.rotation.y=J*0.591,this.birds.forEach(({a:Q,wings:$},W)=>{let Z=W*0.714+J*(0.171+0.018*(W%4)),K=9.6+W%7;Q.position.set(c0(Z)*K+U7+V0(W*3.326)*7,8.301+V0(W)*3.376+V0(Z)*1.499,-(W%4)*51.288-10+V0(Z)*K),Q.rotation.y=-Z+e0/2,Q.rotation.z=0.173*V0(Z);let H=V0(W*1.129+J*5.91)*0.342*(0.5+0.5*c0(Z*3.04));$[0].rotation.z=-H,$[1].rotation.z=H})}}class GH{constructor(J){let Q=this.renderer=new AK({canvas:J,antialias:!0,powerPreference:"high-performance"});this.cam=new f8(64,1,0.04,490);let $=this.scene=new _$;$.environment=_1(),$.environmentIntensity=0.331,$.fog=new WQ(16309176,0.00528),$.add(new p$(16773081,11325412,1.067)),this.sun=new I9(16766106,2.371),this.sun.castShadow=!0,Q.shadowMap.enabled=!0,Q.shadowMap.type=L9,Q.shadowMap.autoUpdate=!1,this.sun.shadow.mapSize.set(1536,1536),Object.assign(this.sun.shadow.camera,{left:-14,right:14,top:15,bottom:-11,near:1,far:91}),this.sun.shadow.camera.updateProjectionMatrix(),this.sun.shadow.normalBias=0.018,this.sun.shadow.bias=-0.00015,this.sun.shadow.radius=2,$.add(this.sun,this.sun.target);let W=new I9(10212830,0.981);W.position.set(-5,-6,9),this.fill=new z9(16764826,4.27,8.52),this.cool=new z9(8060917,11.31,9.12),this.cool.position.set(1.663,4.56,-6.69),$.add(W,this.fill,this.cool),this.world=new QH($),this.sea=new $H($,ASSETS.port),this.land=new UH($),this.e=new uK,this.base=l0($),this.shade=r$(this.base,0,0.066,0,1.629,1.33),this.base.add(this.e.root),this.e.root.scale.setScalar(0.91),this.size(),this.reset()}reset(){this.lookX=0,this.lookY=0,this.touched=-20,this.lastHeading=0,this.bob=0,this.eyeClock=0,this.first=!0,this.lastSun=-1,this.yaw=0,this.pitch=0,this.bodyTurn=0}size(){let J=innerWidth,Q=innerHeight;this.cam.aspect=J/Q,this.cam.fov=Q>J?79:64,this.cam.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(2190000/(J*Q)))),this.renderer.setSize(J,Q,!1)}async load(){await this.e.load(ASSETS)}turn(J,Q,$){this.lookX=t7(this.lookX-J),this.lookY=N8(this.lookY-Q,-1.272,1.32),this.touched=$}get bearing(){return t7(this.yaw+this.lookX)}nearEira(J,Q){let $=this.e.head.getWorldPosition(i8()).project(this.cam),W=this.cam.position.distanceTo(this.e.root.getWorldPosition(i8()));return $.z<1&&$.z>0&&Math.hypot(($.x+1)*innerWidth*0.5-J,(1-$.y)*innerHeight*0.5+innerHeight*0.22/W-Q)<innerHeight*0.42/W}frame(J,Q,$,W=!1,Z=!1){let K=this.cam,H=this.scene,Y=J6(J.sail),X=this.e,U=this.base,G=M0(J.rest,0.1,2.45),N=M0(J.sit,0.03,1.463),E=V0(M0(J.surge,0.06,2.171)*e0);this.bob=Z8(this.bob,N8(J.walk*0.57),1-Math.exp(-$*9)),this.eyeClock+=J.walk*$*4.22;let q=1.575-0.482*G+0.027*V0(this.eyeClock*2)*this.bob+0.009*V0(Q*1.72)-E*0.173,F=SH(J,q,this.bob*0.032*V0(this.eyeClock));if(J.manual&&!this.first)this.yaw=t7(this.yaw+t7(this.lastHeading-F.heading)*c0(F.roll));this.lastHeading=F.heading,K.position.set(F.x,F.y,F.z);let M=J7(J.e,J.sail,J.elane,0);U.position.set(M.x,M.y,M.z),U.rotation.set(0,M.heading,-M.roll,"YXZ"),X.root.position.set(0,-N*0.493,0),X.root.visible=K.position.distanceTo(U.position.clone().addScaledVector(i8(0,1,0).applyQuaternion(U.quaternion),1.557-N*0.49))>0.366,U.updateWorldMatrix(!0,!1);let O=U.worldToLocal(K.position.clone()),R=Math.atan2(O.x,O.z),V=M0(J.sail,17.114,20.056)*(1-M0(J.sail,31.59,35.846)),C=M0(J.launch,0.04,1.18)*(1-M0(J.launch,2.358,3.478)),B=O.length()<3.854,P=Math.abs(J.ewalk)>0.186&&!W&&N<0.03&&C<0.29,z=M.turn+e0;if(!P||J.ewalk<0||V>0.23||C>0.11)z=R;if(J.sit>0)z=-2.816+1.029*M0(J.rest,3.575,5.47)-0.96*M0(J.rest,9.7,12.114);if(J.sit&&J.emotion>0)z=-1.263;if(!J.sit&&J.atSea&&!P&&!J.emotion&&J.sail<52)z+=t7(-2.861-z)*(M0(J.sail,34,37.14)+M0(J.sail,8,11)*(1-M0(J.sail,15.413,17.92)));if(C>0)z+=t7(0.827-z)*C;this.bodyTurn=this.first?z:this.bodyTurn+t7(z-this.bodyTurn)*(1-Math.exp(-$*6.418)),X.root.rotation.y=this.bodyTurn,this.shade.visible=N<0.142,X.stride=Math.abs(J.ewalk);let L=J.sit&&J.rest>10&&J.emotion<=0?0.061:N8(t7(R-this.bodyTurn)*1.718,-1,1);if(X.reach=null,C>0)X.reach={side:"l",target:i8(U7-2.835,j6-0.808,-34.65),weight:C,pole:i8(-0.251,1,-0.28)};else if(V>0){let n=i8(-0.26,1.233,0.651).applyAxisAngle(i8(0,1,0),this.bodyTurn);X.reach={side:"r",target:U.localToWorld(n),weight:V,open:!0,pole:i8(-0.219,-1,0).applyQuaternion(U.quaternion)}}if(X.step($,N>0.45?"sit":P?"walk":W||B||C||V?"talk":"idle",P?0:L,P?0.21:0.018),!J.manual&&!Z&&(Q-this.touched>1.17||J.done)&&(this.touched<0||J.done||J.walk>0.26||J.sail>17&&J.sail<34))this.lookX*=Math.exp(-$*2.15),this.lookY*=Math.exp(-$*2.15);let _=M0(J.p,0,5),w=K.aspect>0.91,b=W?1:1-_,j=M0(J.p,31.86,35)*(1-M0(J.p,38,42.15)),p=M0(J.p,18,23.72)*(1-M0(J.p,26,32.19)),o=M0(J.p,89,99)*(1-M0(J.p,112,123)),T=F.turn-Z8(w?0.026:0.149,0.032,_)+b*(W&&w?0.191:0),l=-0.119-0.032*this.bob+0.062*b+0.121*j-0.111*p+0.16*o+E*0.184,a=M0(J.p,49,56.9)*(1-M0(J.p,57.5,60.9));if(l+=0.088*a,J.atSea){let n=M0(J.p,71.5,76.1);T=Z8(T,-0.035,n),l=Z8(l,-0.064,n),l-=0.158*M0(J.sail,9.43,11.741)*(1-M0(J.sail,15.262,17.448))}if(J.p>130)T-=M0(J.p,133.7,136)*0.364,l-=M0(J.p,132,136)*0.056;let x=i8(M.x,M.y,M.z).addScaledVector(i8(0,1,0).applyQuaternion(U.quaternion),1.354-0.499*N),K0=new D8().setFromEuler(new M7(0,F.heading,-F.roll,"YXZ")),u=x.sub(K.position).applyQuaternion(K0.clone().invert());if(!W&&u.z<-0.4){let n=N8((w?J.p<54?0.413:0.564:0.82)+C*0.42+0.27*V,0,w?0.864:0.942),$0=N8(Math.atan2(-u.x,-u.z),-0.92,0.92);if(!J.done)T=Z8(T,$0,n);if(!J.done)l=Z8(l,N8(Math.atan2(u.y,Math.hypot(u.x,u.z)),-0.474,0.441),n*0.684)}if(!J.manual&&J.detour.length){let n=J.detour[0];T=Math.atan2(J.lane-n.x,n.p-J.p),l=-0.119}if(J.done){let n=M0(J.rest,6.11,8.52)*(1-M0(J.rest,11.28,14.962));T=Z8(T,Z8(w?-0.363:-0.641,-0.108,n),G),l=Z8(l,Z8(-0.087,-0.026,n),G),this.zoom=n}else this.zoom=0;let r=(w?64:79)-this.zoom*(w?28:25);if(r!==K.fov)K.fov=r,K.updateProjectionMatrix();let Q0=this.first?1:J.manual?0:1-Math.exp(-$*4.44);if(this.yaw+=t7(T-this.yaw)*Q0,J.p>130)l+=0.126*M0(J.p,130,135)*(1-G);this.pitch=Z8(this.pitch,l,Q0),K.quaternion.copy(K0),K.rotateY(this.yaw+this.lookX),K.rotateX(N8(this.pitch+this.lookY,-1.488,1.488)),K.rotateZ(0.0057*V0(this.eyeClock)*this.bob+0.0027*V0(0.813*Q)+E*0.061),K.updateMatrixWorld(),this.world.update(J,Q),this.sea.update(J,Q),this.land.update(Q);let D0=M0(J.rest,0.534,8.424);if(H.fog.density=0.00528-0.00268*D0,this.sun.intensity=2.346+0.71*D0,this.sun.target.position.copy(K.position),this.sun.position.copy(K.position).add(i8(16-28*D0,16+6*D0,-29+61*D0)),this.fill.position.copy(K.position).addScaledVector(i8(0,1,0).applyQuaternion(K.quaternion),0.64),Q-this.lastSun>0.054||this.first)this.renderer.shadowMap.needsUpdate=!0,this.lastSun=Q;this.sea.reflect(this.renderer,H,K,Q),this.renderer.render(H,K),this.first=!1}}class EH{enabled=!0;unlock(){if(!this.enabled||!window.AudioContext)return;if(this.ctx){this.ctx.resume().catch(()=>{});return}let J=this.ctx=new AudioContext,Q=J.sampleRate;this.master=J.createGain(),this.master.gain.value=0.64,this.master.connect(J.destination),this.noise=J.createBuffer(1,Q*6,Q);let $=this.noise.getChannelData(0);for(let W=0;W<$.length;W++)$[W]=Math.random()*2-1;this.air=this.emit(428,1.26,0.072,0,0,!0),this.low=this.emit(92,0.69,0.156,0,0,!0),this.surf=this.emit(780,1.43,0.074,0,0,!0),this.engine=this.emit(94,8,0.001,0,0,!0)}switch(){if(this.enabled=!this.enabled,this.enabled)this.unlock();if(this.ctx)this.master.gain.setTargetAtTime(this.enabled?0.64:0,this.ctx.currentTime,0.052)}emit(J,Q,$,W,Z=0,K=!1){let H=this.ctx,Y=H.createBufferSource(),X=H.createBiquadFilter(),U=H.createGain(),G=H.currentTime+Z;if(Y.buffer=this.noise,Y.loop=K,X.type="bandpass",X.frequency.value=J,X.Q.value=Q,U.gain.value=$,Y.connect(X),X.connect(U),U.connect(this.master),Y.start(G,Math.random()*1.34),!K)U.gain.setValueAtTime(0.0001,G),U.gain.linearRampToValueAtTime($,G+Math.min(0.185,W*0.14)),U.gain.exponentialRampToValueAtTime(0.0001,G+W),Y.stop(G+W+0.02);return X.volume=U.gain,X}tick(J){if(!this.ctx||!this.enabled)return;let Q=this.ctx.currentTime,$=J.p>23&&J.p<58,W=Math.min(1,J.sail/4,(54-J.sail)/5);this.engine.volume.setTargetAtTime(0.0001+0.318*W,Q,0.281),this.engine.frequency.setTargetAtTime(82+W*27+Math.sin(J.time*8.766)*2,Q,0.109),this.surf.volume.setTargetAtTime((0.057+0.026*Math.sin(J.time*1.281)+0.126*W)*(J.p>109?0.48:1),Q,0.173),this.surf.frequency.setTargetAtTime(657+223*Math.sin(J.time*1.131)+W*346,Q,0.128),this.air.frequency.setTargetAtTime(380+143*Math.sin(0.694*J.time)+($?241:0)+W*387,this.ctx.currentTime,0.195),this.low.frequency.setTargetAtTime(81+($?89:0)+W*36,this.ctx.currentTime,0.23)}fx(J){if(!this.enabled||!this.ctx)return;let Q=(...$)=>this.emit(...$);switch(J){case"horn":Q(97,10,2.13,3.8),Q(362,3,0.57,2.56,0.31),Q(867,0.8,0.431,4,0.28);break;case"flip":Q(148,0.88,0.81,1.81),Q(902,0.79,0.331,2.18,0.297);break;case"gravel":Q(1566,0.82,0.162,0.26),Q(276,1.71,0.295,0.18);break;case"stone":Q(254,1.119,0.469,0.191),Q(881,2.77,0.093,0.173);break;case"rope":Q(347,3.8,0.273,1.48),Q(2124,2.26,0.084,0.53,0.67),Q(184,1.6,0.443,0.62,1.54);break;case"land":Q(137,1.71,0.79,1.29),Q(875,0.88,0.153,2.41,0.2);break;case"leap":for(let $=0;$<9;$++){let W=$*0.558+Math.random()*0.294;Q(1541+Math.random()*618,0.94,0.13,0.426,W),Q(881+Math.random()*243,1.675,0.168,0.34,W+0.09)}break;case"splash":Q(310,0.83,0.57,2.92,0.17),Q(2267,1.08,0.61,2.17,0.69),Q(795,1.52,0.49,3.68,0.76);break;case"rise":Q(97,0.66,0.784,3.69),Q(388,1.29,0.341,3.7,1.371);break;case"foot":Q(149+Math.random()*34,1.49,0.545,0.23),Q(1212,1.72,0.071,0.18);break;case"toss":Q(561,0.97,0.416,0.568);break;case"power":Q(93,1.3,1.473,0.98),Q(1706,3,0.31,0.168),Q(678,6,0.35,0.486,0.157);break;case"drop":Q(97,0.882,1.3,0.579),Q(529,2,0.334,0.423,0.04);break;case"take":Q(2113,1.56,0.241,0.248),Q(571,8,0.761,0.238,0.077);break;default:Q(1264,3.19,0.176,0.107),Q(397,2.84,0.46,0.112,0.021)}}}var h8=(J)=>document.getElementById(J),S9=h8("world"),OU=h8("buttons"),HW=h8("line"),OH=h8("guide"),H9=new EH,v7,X8,w6=!0,r7=!1,K9=0,NU=0,RH=0,KW=0,y7=!1,m8=null,YW=0,qU="",NH=matchMedia("(pointer:coarse)").matches,F7=new Set,wJ=h8("stick"),T8=null;function LH(){F7.clear(),m8=null,T8=null,wJ.hidden=!0,y7=!1}function qH(){if(X8.done)return;y7=!1,X8.manual=!0}function RU(){if(X8.done)return;X8.follow(),v7.touched=-1}function NO(J,Q){if(v7.nearEira(J,Q))X8.hello(),y7=!1;else if(!X8.done){if(y7=!y7,y7)RU();YW=K9}}function qO(J,Q,$){if(J==="line")HW.textContent=Q,HW.classList.add("shown"),RH=X8.time+$,v7.e.say(X8.surge>0&&X8.surge<3?"warm":X8.p<20?"curious":"warm",$);if(J==="sound")H9.fx(Q);if(J==="smile")v7.e.say("warm",3,!1);if(J==="end")h8("restart").hidden=!1}function LU(){LH(),RH=0,KW=0,X8=new RW(qO),v7.reset(),h8("restart").hidden=!0,HW.classList.remove("shown"),OH.classList.remove("shown")}function FH(){H9.unlock(),LU(),w6=!1,r7=!1,h8("home").hidden=!0,OU.hidden=!1,S9.focus()}function ZW(){if(w6)return;if(r7=!r7,LH(),h8("stopped").hidden=!r7,r7)H9.ctx?.suspend().catch(()=>{});else H9.unlock()}function FU(){let J=H9.enabled?"M14.7 8q4 4 0 8m3.3-11q7 7 0 14":"M16 9l6 6m-6 0 6-6";h8("sound").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z'+J+'"/></svg>',h8("sound").setAttribute("aria-pressed",String(H9.enabled))}function FO(){return y7||F7.has("KeyW")||F7.has("Space")||F7.has("ArrowUp")||m8&&!m8.moved&&performance.now()-m8.at>164}function MU(J){let Q=N8((J-NU)/1000,0.001,0.1);if(NU=J,requestAnimationFrame(MU),document.hidden||r7)return;if(K9+=Q,!w6){let $=T8?.moved?T8.forward:FO()||T8&&performance.now()-T8.at>165?1:F7.has("ArrowDown")||F7.has("KeyS")?-1:0,W=T8?.moved?T8.side:F7.has("KeyD")-F7.has("KeyA");if(F7.has("ArrowLeft")||F7.has("ArrowRight"))v7.turn((F7.has("ArrowRight")-F7.has("ArrowLeft"))*Q*1.633,0,K9);let Z=Math.ceil(Q/0.025);for(let X=0;X<Z;X++)X8.tick(Q/Z,$,W,v7.bearing);if(X8.time>RH)HW.classList.remove("shown");if(!X8.moving&&!X8.flowing)KW+=Q;else KW=0;let K=X8.sail>=e8||!X8.atSea||X8.sail>1.3&&X8.p<75.2,H=y7?"Tap again to stop":X8.manual?NH?"Tap the path to follow Eira":"Space to follow Eira":X8.p<4?NH?"Walk on the left. Look on the right.":"WASD to walk　·　Drag to look　·　Hold Space to follow Eira":NH?"Tap the path to follow Eira":"Hold Space to follow Eira";if(qU!==H)OH.textContent=H,qU=H;OH.classList.toggle("shown",!X8.done&&(KW>(X8.p<2&&!X8.manual?0.54:4.26)&&K&&!y7||y7&&K9-YW<2.66&&!X8.flowing));let Y=M0(X8.surge,0.551,1.116)*(1-M0(X8.surge,1.141,2.781));h8("splash").style.opacity=Y>0?String(Y):"0",OU.classList.toggle("quiet",K9-YW>3.74),H9.tick(X8)}v7.frame(X8,K9,Q,w6,!!m8?.moved)}async function OO(){for(let Q=0;Q<76;Q++){let $=document.createElement("i"),W=4+Math.random()**3*44;$.style.cssText="left:"+Math.random()*100+"%;top:"+Math.random()*100+"%;width:"+W+"px;height:"+W*(1+0.4*Math.random())+"px",h8("splash").append($)}v7=new GH(S9),await v7.load(),LU(),FU(),v7.frame(X8,0,0.01,!0),window.addEventListener("resize",()=>v7.size()),h8("play").innerHTML='<button class="primary" id="start">Walk with Eira <svg viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></button>',h8("start").onclick=FH,h8("pause").onclick=h8("resume").onclick=ZW,h8("sound").onclick=()=>{H9.switch(),FU()},h8("restart").onclick=FH,window.addEventListener("keydown",(Q)=>{if(Q.ctrlKey||Q.altKey||Q.metaKey)return;let $=Q.code;if($==="Space"||$.startsWith("Arrow"))Q.preventDefault();if(Q.repeat)return;if($==="Escape"){ZW();return}if(w6&&["Space","KeyW","ArrowUp","Enter"].includes($))FH();if(r7&&["Space","KeyW","ArrowUp","Enter"].includes($))ZW();if(w6||r7)return;if(["KeyW","KeyS","Space","ArrowUp","ArrowDown"].includes($))y7=!1;if(["KeyS","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowDown"].includes($))qH();if($==="Space")RU();if($==="KeyE")X8.hello();F7.add($)}),window.addEventListener("keyup",(Q)=>F7.delete(Q.code)),window.addEventListener("blur",LH),document.addEventListener("visibilitychange",()=>{if(document.hidden&&!w6&&!r7)ZW()}),S9.addEventListener("pointerdown",(Q)=>{if(w6||r7||Q.button!==0)return;let $=Q.pointerType==="touch",W=$&&Q.clientX<innerWidth*0.48;if(W?T8:m8)return;S9.setPointerCapture(Q.pointerId);let Z={id:Q.pointerId,x:Q.clientX,y:Q.clientY,moved:!1,at:performance.now(),finger:$};if(W)T8=Z;else m8=Z}),window.addEventListener("pointermove",(Q)=>{if(w6||r7)return;if(YW=K9,T8?.id===Q.pointerId){let K=Q.clientX-T8.x,H=Q.clientY-T8.y,Y=Math.hypot(K,H);if(!T8.moved&&Y<10)return;T8.moved=!0,qH();let X=N8((Y-6)/44)/Math.max(1,Y);T8.forward=-H*X,T8.side=K*X,wJ.hidden=!1,wJ.style.left=T8.x+"px",wJ.style.top=T8.y+"px",wJ.firstElementChild.style.transform="translate("+K*X*34+"px,"+H*X*34+"px)";return}if(!m8||m8.id!==Q.pointerId)return;let $=Q.clientX-m8.x,W=Q.clientY-m8.y;if(!m8.moved&&Math.hypot($,W)<(m8.finger?10:4))return;if(!y7&&!F7.has("Space"))qH();m8.moved=!0,m8.x=Q.clientX,m8.y=Q.clientY;let Z=m8.finger?0.0051:0.0038;v7.turn($*Z,W*Z,K9)});function J(Q){let $=T8?.id===Q.pointerId,W=$?T8:m8;if(!W||W.id!==Q.pointerId)return;if(Q.type==="pointerup"&&!W.moved)if(performance.now()-W.at<165)NO(Q.clientX,Q.clientY);else y7=!1;if($)T8=null,wJ.hidden=!0;else m8=null}S9.addEventListener("pointerup",J),S9.addEventListener("pointercancel",J),S9.addEventListener("lostpointercapture",J),document.body.classList.add("ready"),requestAnimationFrame(MU)}OO().catch((J)=>{console.error(J),h8("play").textContent="This journey needs WebGL 2. Try opening the game in Chrome."});})();
