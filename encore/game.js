(()=>{var U9=60,c8=4.5,a9=8,S6=10.6,j6=11.6,jJ=12.2,BY=0.92,v6=2.74,v7=(J,Q,$)=>Math.abs(J-Q)<=$,L8=(J)=>J==="tram"?-1:J==="gate"?1:0;var _Y=()=>({hold:0,met:0,heading:0,edge:0,route:null,invited:0,yank:!1,beamX:3.56,center:0,found:0,lit:!1,covered:0,span:0,endHold:0,ready:0,firstLight:0,off:0,glare:0,flash:0,scurry:0,rushing:0,wandering:0,signal:null,success:!1,reason:null});function BW(J,Q){return(J.at(Q).stride-J.at(Q-1).stride)*60}function CY(J,Q,$){let[W,Z,K]=Q,Y=$/60,X=W.at($),H=Z?.at($),U={...J},G=W.cue&&$>=W.cue.frame?$-W.cue.frame:-1,N=Z?.cue&&$>=Z.cue.frame?$-Z.cue.frame:-1,E=BW(W,$);if(G>=0&&G<25.2&&E>1)U.yank=!0;if(Y>=4.5&&Y<=8&&!U.met){let F=G>=48&&v7(X.x,0,0.92)&&E<0.55;if(U.hold=F?U.hold+1:0,U.hold>=45)U.met=$}if(U.met&&!U.route&&Y<=10.6){let F=v7(Math.abs(X.x),2.74,1.05)?Math.sign(X.x):0;if(U.edge=F&&F===U.heading?U.edge+1:0,U.heading=F,U.edge>=21)U.route=F<0?"tram":"gate",U.invited=$}if(Y>4.5&&Y<=11.6&&E>3.1)U.scurry++,U.rushing++;if(U.route&&Y<=11.6&&!v7(X.x,L8(U.route)*2.74,1.18))U.wandering++;if(N>=0){if(U.beamX+=(H.x-U.beamX)*0.135,U.lit=N>=9&&v7(X.x,U.beamX,1.23),Y>=4.5&&Y<=8&&U.lit&&v7(U.beamX,0,1.07)&&v7(X.x,0,1.07)){if(U.center++,!U.found&&U.center>=28)U.found=$}if(Y>=4.5&&Y<11.6){if(BW(Z,$)>3.1&&Math.abs(U.beamX)<1.02)U.glare++,U.flash=$;if(BW(Z,$)>3.1)U.scurry++}}if(Y>=4.5&&Y<=11.6&&!U.ready){if(U.span++,U.lit)U.covered++;let F=U.route&&U.found&&U.lit&&v7(U.beamX,L8(U.route)*2.74,1.16);if(U.endHold=F?U.endHold+1:0,U.endHold>=32&&U.covered>=U.span*0.48){if(U.ready=$,!U.firstLight)U.firstLight=$;U.off=0}}if(U.ready&&!U.success&&Y<=12.2){if(U.off=U.lit&&v7(U.beamX,L8(U.route)*2.74,1.22)?0:U.off+1,U.off>16)U.ready=0,U.endHold=0}if(K?.cue?.frame===$)U.signal=K.cue.id,U.reason=Y>12.2?"late":!U.ready?U.firstLight?"gone":"early":U.route!==U.signal?"opposite":null,U.success=!U.reason;return U}var mQ={dark:["The moon never rose","Raise the moon on the left and return to the middle window."],missed:["The shadow walked past","When Eira raises her hand, stand still in the middle circle until she answers."],lost:["Nowhere to go","Once she answers, wait by the left or right window."],unlit:["The station stayed dark","Switch on the spotlight on the right. Walk the beam to the centre."],alone:["The light missed the shadow","Stop in the centre with your shadow while Eira holds up her hand."],broken:["Darkness ahead","Follow the shadow with the beam from the centre to your chosen window. Stay there."],silent:["The station closed","Signal at your chosen exit while Eira waits in the light."],gone:["The light moved on","Keep the beam at the exit. In take three, signal while the arch is lit."],early:["Too early","Wait until the light reaches the exit and Eira is ready to step out."],opposite:["Different paths","Signal on the side your shadow chose."],late:["The last tram left","Signal while the circle by the exit is lit."]},_W=(J)=>!J.yank&&J.scurry<=9&&!J.glare&&J.wandering<=16&&J.covered>=0.8*J.span&&J.ready===J.firstLight,CW=(J)=>J.yank||J.wandering>16||J.rushing>9;function zW(J){let Q=J.beat,$=!J.cues.moon?"dark":!Q.met?"missed":!Q.route?"lost":!J.cues.beam?"unlit":!Q.found?"alone":!Q.firstLight?"broken":!Q.ready&&!Q.signal?"gone":!Q.signal?"silent":Q.reason,W=["dark","missed","lost"].includes($)?0:["unlit","alone","broken","gone"].includes($)?1:2,Z=Q.success&&_W(Q),[K,Y]=mQ[$]||[];return{reason:$,which:W,title:K,hint:Y,graceful:Z,won:Q.success}}function zY(J){let Q=zW(J);if(Q.won)return Q.graceful?"You waited for me to take the first step. I noticed.":"I lost you a couple of times. I’m glad you waited.";if(Q.which===0)return"I thought it would come back. Let’s try again. Stay at the window until I see you.";if(Q.which===1)return"I saw you in the window. Then it went dark.";if(Q.reason==="opposite")return"I followed you. But you called me the other way.";if(Q.reason==="early")return"I hadn’t made up my mind yet.";return"I waited till the last moment. Then I sat back down."}var lQ=1/U9,A9={moon:{x:-3.56,z:3.85,name:"Raise the moon",label:"Moon",icon:"moon"},beam:{x:3.56,z:3.85,name:"Turn on the light",label:"Spotlight",icon:"beam"},tram:{x:-2.42,z:2.1,name:"Ring bell",label:"Tram",icon:"tram"},gate:{x:2.42,z:2.1,name:"Open gate",label:"Walk to the sea",icon:"gate"}},w5=[["moon"],["beam"],["tram","gate"]],S5=()=>({x:0,z:4.15,yaw:Math.PI,stride:0,walk:0}),PW=(J,Q,$)=>Math.max(Q,Math.min(J,$)),kY=(J,Q,$)=>J+Math.atan2(Math.sin(Q-J),Math.cos(Q-J))*$,PY=(J,Q)=>Math.hypot(J.x-Q.x,J.z-Q.z),j5=(J)=>J<0?-1:1;class IY{constructor(){this.frames=[S5()],this.beats=[_Y()],this.cue=null}at(J){let Q=PW(J,0,this.frames.length-1),$=this.frames[Math.floor(Q)];if(J>this.frames.length-1)return{...$,walk:0};if(Number.isInteger(Q))return $;let W=this.frames[Math.ceil(Q)],Z=Q%1,K=(Y)=>$[Y]+(W[Y]-$[Y])*Z;return{x:K("x"),z:K("z"),yaw:kY($.yaw,W.yaw,Z),stride:K("stride"),walk:K("walk")}}}class kW{constructor(){this.tapes=[],this.serial=0,this.effects=[],this.redo(0)}get t(){return this.frame/U9}get part(){return this.tapes.length}get house(){return this.phase==="show"||this.phase==="end"}get live(){return this.phase==="record"}get targets(){return this.live&&!this.current.cue?w5[this.part]:[]}get near(){return this.targets.find((J)=>PY(this.p,A9[J])<=1.19)}get p(){return this.current.at(this.frame)}get all(){return this.house?this.tapes:[...this.tapes,this.current]}get cues(){return Object.fromEntries(this.all.filter((J)=>J.cue).map((J)=>[J.cue.id,J.cue.frame/U9]))}get beat(){let J=this.current.beats;return J[Math.min(J.length-1,Math.floor(this.frame))]}get verdict(){return zW(this)}get departure(){return this.cues.tram??this.cues.gate??1/0}get duration(){if(this.house)return this.beatAtEnd.success?this.departure+14.25:Math.max(18,Number.isFinite(this.departure)?this.departure+4.5:0);return[12.25,12.25,13.55][this.part]}get beatAtEnd(){return this.current.beats.at(-1)}get canFinish(){if(!this.live||this.part!==2||!this.current.cue)return!1;return this.t>=Math.max(11.6,this.departure+1.25)}get deficient(){return this.part===0?!this.beat.route:this.part===1?!this.beat.ready:!1}get previous(){return this.tapes.at(-1)?.beats.at(-1)}get zones(){if(!this.live||this.part===2||!this.current.cue)return[];if(!this.part)return this.beat.met?this.beat.route?[]:["left","right"]:["middle"];if(!this.previous.route)return[];return this.beat.found?this.beat.ready?[]:[this.previous.route==="tram"?"left":"right"]:["middle"]}walkTo(J){if(this.live&&["left","right","middle"].includes(J))this.dest={x:{left:-v6,right:v6,middle:0}[J],z:this.part===0?2.99:4.62,zone:J}}resetClock(){this.frame=this.transition=0,this.dest=this.queued=null,this.serial++,this.effects.length=0,this.effects.push("start")}redo(J=Math.min(this.part,2),Q=!1){this.tapes.length=J,this.current=new IY,this.phase="record",this.running=Q,this.resetClock()}replay(){if(this.part!==3)return;this.phase="show",this.running=!0,this.resetClock()}go(J){if(!this.targets.includes(J))return;if(this.near===J){this.act();return}this.dest={x:A9[J].x-j5(A9[J].x)*0.58,z:A9[J].z+0.38,id:J}}moveTo(J,Q){if(this.live)this.dest={x:J,z:Q}}act(){if(!this.live)return;if(this.canFinish){this.finish();return}if(this.near)this.queued=this.near,this.running=!0,this.dest=null;else if(this.targets.length===1)this.go(this.targets[0])}finish(){if(!this.live&&this.phase!=="review")return;this.phase=this.part===2?"curtain":"rewind",this.transition=0,this.lastFrame=this.frame,this.dest=null,this.effects.push(this.phase)}tick(J={}){if(this.phase==="end"||this.phase==="review")return;if(this.phase==="curtain"||this.phase==="rewind"){let Q=this.phase==="rewind",$=this.transition=Math.min(1,this.transition+1/(U9*(Q?1.54:1.04)));if(Q)this.frame=this.lastFrame*(1-$*$*(3-2*$));if($>=1)if(this.tapes.push(this.current),this.part===3)this.replay();else this.redo(this.part);return}if(this.live){let Q=J.x||0,$=J.z||0;if(Q||$)this.dest=null;let W=this.p;if(this.dest){if(Q=this.dest.x-W.x,$=this.dest.z-W.z,Math.hypot(Q,$)<0.06)this.dest=null,Q=$=0}if(!this.running&&!Q&&!$&&!this.queued)return;if(!this.running)this.effects.push("roll");this.running=!0;let Z=Math.hypot(Q,$),K=(J.fast?4:2.47)*lQ,Y=this.dest?Math.min(1,K/(Z||1)):K/Math.max(1,Z);Q=PW(W.x+Q*Y,-4.1,4.1),$=PW(W.z+$*Y,1.94,5.04);for(let F of Object.values(A9)){let q=PY({x:Q,z:$},F);if(q<0.46&&q>0)Q=F.x+(Q-F.x)*0.46/q,$=F.z+($-F.z)*0.46/q}if(this.dest&&Math.hypot(Q-W.x,$-W.z)<0.00025)this.dest=null;if(this.frame++,this.queued)this.current.cue={frame:this.frame,id:this.queued},this.queued=null;let X=this.current.cue,H=X&&this.frame-X.frame<23?A9[X.id]:null,U=Math.hypot(Q-W.x,$-W.z),G=H?Math.atan2(H.x-Q,H.z-$):U>0.0001?Math.atan2(Q-W.x,$-W.z):W.yaw,N={x:Q,z:$,yaw:kY(W.yaw,G,0.26),stride:W.stride+U,walk:W.walk+(Math.min(1,U*U9/1.7)-W.walk)*0.25};this.current.frames.push(N);let E=CY(this.current.beats.at(-1),this.all,this.frame);if(this.current.beats.push(E),Math.floor(W.stride/0.62)!==Math.floor(N.stride/0.62))this.effects.push("step")}else this.frame++;for(let Q of this.all)if(Q.cue?.frame===this.frame)this.effects.push(Q.cue.id);if(this.frame>=Math.round(this.duration*U9))if(this.house)this.phase="end",this.effects.push("end");else if(this.deficient)this.phase="review",this.dest=null;else this.finish()}}var zX="187";var PX=0,YZ=1,kX=2;var N6=1,IX=2,ZJ=3,K7=0,V8=1,x9=2,F6=0,JQ=1,D8=2,XZ=3,HZ=4,AX=5;var KJ=100,TX=101,wX=102,SX=103,jX=104,vX=200,yX=201,fX=202,hX=203,bX=204,xX=205,gX=206,pX=207,mX=208,lX=209,dX=210,uX=211,cX=212,nX=213,sX=214,iX=0,oX=1,aX=2,UZ=3,rX=4,tX=5,eX=6,JH=7,QH=0,$H=1,WH=2,Y7=0,GZ=1,EZ=2,NZ=3,FZ=4,qZ=5,OZ=6,RZ=7;var QQ=301,YJ=302,XJ=303,_$=304,HJ=1000,UJ=1001,C$=1002,o8=1003,z$=1004;var q6=1005;var K8=1006,GJ=1007;var a8=1008;var r8=1009,ZH=1010,KH=1011,$Q=1012,LZ=1013,l7=1014,k7=1015,X7=1016,VZ=1017,DZ=1018,O6=1020,YH=35902,XH=35899,HH=1021,UH=1022,I7=1023,EJ=1026,d7=1027,GH=1028,MZ=1029,R6=1030,BZ=1031;var _Z=1033,P$=33776,k$=33777,I$=33778,A$=33779,CZ=35840,zZ=35841,PZ=35842,kZ=35843,IZ=36196,AZ=37492,TZ=37496,wZ=37488,SZ=37489,T$=37490,jZ=37491,vZ=37808,yZ=37809,fZ=37810,hZ=37811,bZ=37812,xZ=37813,gZ=37814,pZ=37815,mZ=37816,lZ=37817,dZ=37818,uZ=37819,cZ=37820,nZ=37821,sZ=36492,iZ=36494,oZ=36495,aZ=36283,rZ=36284,w$=36285,tZ=36286;var eZ=2300,S$=2301;var JK=0,WQ=1,NJ=2;var QK=0,EH=1,L6="",w8="srgb",S8="srgb-linear",$K="linear",V9="srgb";var NH=512,FH=513,qH=514,WK=515,OH=516,RH=517,ZK=518,KK=519;var YK="300 es",XK=2000;function v5(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function y5(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function JJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function LH(){let J=JJ("canvas");return J.style.display="block",J}var AY={},QJ=null;function aJ(...J){let Q="THREE."+J.shift();if(QJ)QJ("log",Q,...J);else console.log(Q,...J)}function VH(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function S0(...J){J=VH(J);let Q="THREE."+J.shift();if(QJ)QJ("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function g0(...J){J=VH(J);let Q="THREE."+J.shift();if(QJ)QJ("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function H6(...J){let Q=J.join(" ");if(Q in AY)return;AY[Q]=!0,S0(...J)}function DH(J,Q,$){return new Promise(function(W,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:W()}}setTimeout(K,$)})}var MH={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class H7{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let Z=W.indexOf(Q);if(Z!==-1)W.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let Z=0,K=W.length;Z<K;Z++)W[Z].call(this,J);J.target=null}}}var W8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],TY=1234567,nJ=Math.PI/180,U6=180/Math.PI;function t8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(W8[J&255]+W8[J>>8&255]+W8[J>>16&255]+W8[J>>24&255]+"-"+W8[Q&255]+W8[Q>>8&255]+"-"+W8[Q>>16&15|64]+W8[Q>>24&255]+"-"+W8[$&63|128]+W8[$>>8&255]+"-"+W8[$>>16&255]+W8[$>>24&255]+W8[W&255]+W8[W>>8&255]+W8[W>>16&255]+W8[W>>24&255]).toLowerCase()}function s0(J,Q,$){return Math.max(Q,Math.min($,J))}function HK(J,Q){return(J%Q+Q)%Q}function f5(J,Q,$,W,Z){return W+(J-Q)*(Z-W)/($-Q)}function h5(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function sJ(J,Q,$){return(1-$)*J+$*Q}function b5(J,Q,$,W){return sJ(J,Q,1-Math.exp(-$*W))}function x5(J,Q=1){return Q-Math.abs(HK(J,Q*2)-Q)}function g5(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function p5(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function m5(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function l5(J,Q){return J+Math.random()*(Q-J)}function d5(J){return J*(0.5-Math.random())}function u5(J){if(J!==void 0)TY=J;let Q=TY+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function c5(J){return J*nJ}function n5(J){return J*U6}function s5(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function i5(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function UK(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function o5(J,Q,$,W,Z){let{cos:K,sin:Y}=Math,X=K($/2),H=Y($/2),U=K((Q+W)/2),G=Y((Q+W)/2),N=K((Q-W)/2),E=Y((Q-W)/2),F=K((W-Q)/2),q=Y((W-Q)/2);switch(Z){case"XYX":J.set(X*G,H*N,H*E,X*U);break;case"YZY":J.set(H*E,X*G,H*N,X*U);break;case"ZXZ":J.set(H*N,H*E,X*G,X*U);break;case"XZX":J.set(X*G,H*q,H*F,X*U);break;case"YXY":J.set(H*F,X*G,H*q,X*U);break;case"ZYZ":J.set(H*q,H*F,X*G,X*U);break;default:S0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function j$(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function GK(J,Q){if(Q.constructor===Float32Array)return J;let $=j$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function EK(J,Q){if(Q.constructor===Float32Array)return J;let $=j$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var U7={DEG2RAD:nJ,RAD2DEG:U6,generateUUID:t8,clamp:s0,euclideanModulo:HK,mapLinear:f5,inverseLerp:h5,lerp:sJ,damp:b5,pingpong:x5,smoothstep:g5,smootherstep:p5,randInt:m5,randFloat:l5,randFloatSpread:d5,seededRandom:u5,degToRad:c5,radToDeg:n5,isPowerOfTwo:s5,ceilPowerOfTwo:i5,floorPowerOfTwo:UK,setQuaternionFromProperEuler:o5,normalize:EK,denormalize:GK};class H0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(s0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(s0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*$-K*W+J.x,this.y=Z*W+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class C9{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,Z,K,Y){let X=$[W+0],H=$[W+1],U=$[W+2],G=$[W+3],N=Z[K+0],E=Z[K+1],F=Z[K+2],q=Z[K+3];if(G!==q||X!==N||H!==E||U!==F){let V=X*N+H*E+U*F+G*q;if(V<0)N=-N,E=-E,F=-F,q=-q,V=-V;let O=1-Y;if(V<0.9995){let R=Math.acos(V),B=Math.sin(R);O=Math.sin(O*R)/B,Y=Math.sin(Y*R)/B,X=X*O+N*Y,H=H*O+E*Y,U=U*O+F*Y,G=G*O+q*Y}else{X=X*O+N*Y,H=H*O+E*Y,U=U*O+F*Y,G=G*O+q*Y;let R=1/Math.sqrt(X*X+H*H+U*U+G*G);X*=R,H*=R,U*=R,G*=R}}J[Q]=X,J[Q+1]=H,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,W,Z,K){let Y=$[W],X=$[W+1],H=$[W+2],U=$[W+3],G=Z[K],N=Z[K+1],E=Z[K+2],F=Z[K+3];return J[Q]=Y*F+U*G+X*E-H*N,J[Q+1]=X*F+U*N+H*G-Y*E,J[Q+2]=H*F+U*E+Y*N-X*G,J[Q+3]=U*F-Y*G-X*N-H*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:Z,_order:K}=J,Y=Math.cos,X=Math.sin,H=Y($/2),U=Y(W/2),G=Y(Z/2),N=X($/2),E=X(W/2),F=X(Z/2);switch(K){case"XYZ":this._x=N*U*G+H*E*F,this._y=H*E*G-N*U*F,this._z=H*U*F+N*E*G,this._w=H*U*G-N*E*F;break;case"YXZ":this._x=N*U*G+H*E*F,this._y=H*E*G-N*U*F,this._z=H*U*F-N*E*G,this._w=H*U*G+N*E*F;break;case"ZXY":this._x=N*U*G-H*E*F,this._y=H*E*G+N*U*F,this._z=H*U*F+N*E*G,this._w=H*U*G-N*E*F;break;case"ZYX":this._x=N*U*G-H*E*F,this._y=H*E*G+N*U*F,this._z=H*U*F-N*E*G,this._w=H*U*G+N*E*F;break;case"YZX":this._x=N*U*G+H*E*F,this._y=H*E*G+N*U*F,this._z=H*U*F-N*E*G,this._w=H*U*G-N*E*F;break;case"XZY":this._x=N*U*G-H*E*F,this._y=H*E*G-N*U*F,this._z=H*U*F+N*E*G,this._w=H*U*G+N*E*F;break;default:S0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],Z=Q[8],K=Q[1],Y=Q[5],X=Q[9],H=Q[2],U=Q[6],G=Q[10],N=$+Y+G;if(N>0){let E=0.5/Math.sqrt(N+1);this._w=0.25/E,this._x=(U-X)*E,this._y=(Z-H)*E,this._z=(K-W)*E}else if($>Y&&$>G){let E=2*Math.sqrt(1+$-Y-G);this._w=(U-X)/E,this._x=0.25*E,this._y=(W+K)/E,this._z=(Z+H)/E}else if(Y>G){let E=2*Math.sqrt(1+Y-$-G);this._w=(Z-H)/E,this._x=(W+K)/E,this._y=0.25*E,this._z=(X+U)/E}else{let E=2*Math.sqrt(1+G-$-Y);this._w=(K-W)/E,this._x=(Z+H)/E,this._y=(X+U)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(s0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,Y=Q._x,X=Q._y,H=Q._z,U=Q._w;return this._x=$*U+K*Y+W*H-Z*X,this._y=W*U+K*X+Z*Y-$*H,this._z=Z*U+K*H+$*X-W*Y,this._w=K*U-$*Y-W*X-Z*H,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,Y=this.dot(J);if(Y<0)$=-$,W=-W,Z=-Z,K=-K,Y=-Y;let X=1-Q;if(Y<0.9995){let H=Math.acos(Y),U=Math.sin(H);X=Math.sin(X*H)/U,Q=Math.sin(Q*H)/U,this._x=this._x*X+$*Q,this._y=this._y*X+W*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+K*Q,this._onChangeCallback()}else this._x=this._x*X+$*Q,this._y=this._y*X+W*Q,this._z=this._z*X+Z*Q,this._w=this._w*X+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(wY.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(wY.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*W,this.y=Z[1]*Q+Z[4]*$+Z[7]*W,this.z=Z[2]*Q+Z[5]*$+Z[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*W+Z[12])*K,this.y=(Z[1]*Q+Z[5]*$+Z[9]*W+Z[13])*K,this.z=(Z[2]*Q+Z[6]*$+Z[10]*W+Z[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,Z=J.x,K=J.y,Y=J.z,X=J.w,H=2*(K*W-Y*$),U=2*(Y*Q-Z*W),G=2*(Z*$-K*Q);return this.x=Q+X*H+K*G-Y*U,this.y=$+X*U+Y*H-Z*G,this.z=W+X*G+Z*U-K*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W,this.y=Z[1]*Q+Z[5]*$+Z[9]*W,this.z=Z[2]*Q+Z[6]*$+Z[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this.z=s0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this.z=s0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(s0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:Z}=J,K=Q.x,Y=Q.y,X=Q.z;return this.x=W*X-Z*Y,this.y=Z*K-$*X,this.z=$*Y-W*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return IW.copy(this).projectOnVector(J),this.sub(IW)}reflect(J){return this.sub(IW.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(s0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var IW=new S,wY=new C9;class m0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,W,Z,K,Y,X,H){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,Y,X,H)}set(J,Q,$,W,Z,K,Y,X,H){let U=this.elements;return U[0]=J,U[1]=W,U[2]=Y,U[3]=Q,U[4]=Z,U[5]=X,U[6]=$,U[7]=K,U[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],Y=$[3],X=$[6],H=$[1],U=$[4],G=$[7],N=$[2],E=$[5],F=$[8],q=W[0],V=W[3],O=W[6],R=W[1],B=W[4],M=W[7],D=W[2],P=W[5],k=W[8];return Z[0]=K*q+Y*R+X*D,Z[3]=K*V+Y*B+X*P,Z[6]=K*O+Y*M+X*k,Z[1]=H*q+U*R+G*D,Z[4]=H*V+U*B+G*P,Z[7]=H*O+U*M+G*k,Z[2]=N*q+E*R+F*D,Z[5]=N*V+E*B+F*P,Z[8]=N*O+E*M+F*k,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],Y=J[5],X=J[6],H=J[7],U=J[8];return Q*K*U-Q*Y*H-$*Z*U+$*Y*X+W*Z*H-W*K*X}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],Y=J[5],X=J[6],H=J[7],U=J[8],G=U*K-Y*H,N=Y*X-U*Z,E=H*Z-K*X,F=Q*G+$*N+W*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let q=1/F;return J[0]=G*q,J[1]=(W*H-U*$)*q,J[2]=(Y*$-W*K)*q,J[3]=N*q,J[4]=(U*Q-W*X)*q,J[5]=(W*Z-Y*Q)*q,J[6]=E*q,J[7]=($*X-H*Q)*q,J[8]=(K*Q-$*Z)*q,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,Z,K,Y){let X=Math.cos(Z),H=Math.sin(Z);return this.set($*X,$*H,-$*(X*K+H*Y)+K+J,-W*H,W*X,-W*(-H*K+X*Y)+Y+Q,0,0,1),this}scale(J,Q){return H6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(AW.makeScale(J,Q)),this}rotate(J){return H6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(AW.makeRotation(-J)),this}translate(J,Q){return H6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(AW.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var AW=new m0,SY=new m0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),jY=new m0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function a5(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,Y){if(this.enabled===!1||K===Y||!K||!Y)return Z;if(this.spaces[K].transfer==="srgb")Z.r=P7(Z.r),Z.g=P7(Z.g),Z.b=P7(Z.b);if(this.spaces[K].primaries!==this.spaces[Y].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")Z.r=t6(Z.r),Z.g=t6(Z.g),Z.b=t6(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,Y){return Z.copy(this.spaces[Y].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:SY,fromXYZ:jY,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:SY,fromXYZ:jY,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var o0=a5();function P7(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function t6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var y6;class NK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(y6===void 0)y6=JJ("canvas");y6.width=J.width,y6.height=J.height;let W=y6.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=y6}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=JJ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),Z=W.data;for(let K=0;K<Z.length;K++)Z[K]=P7(Z[K]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(P7(Q[$]/255)*255);else Q[$]=P7(Q[$]);return{data:Q,width:J.width,height:J.height}}else return S0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var r5=0;class ZQ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r5++}),this.uuid=t8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let Z;if(Array.isArray(W)){Z=[];for(let K=0,Y=W.length;K<Y;K++)if(W[K].isDataTexture)Z.push(TW(W[K].image));else Z.push(TW(W[K]))}else Z=TW(W);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function TW(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return NK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return S0("Texture: Unable to serialize Texture."),{}}var t5=0,wW=new S;class k9 extends H7{constructor(J=k9.DEFAULT_IMAGE,Q=k9.DEFAULT_MAPPING,$=1001,W=1001,Z=1006,K=1008,Y=1023,X=1009,H=k9.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:t5++}),this.uuid=t8(),this.name="",this.source=new ZQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=Z,this.minFilter=K,this.anisotropy=H,this.format=Y,this.internalFormat=null,this.type=X,this.offset=new H0(0,0),this.repeat=new H0(1,1),this.center=new H0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new m0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wW).x}get height(){return this.source.getSize(wW).y}get depth(){return this.source.getSize(wW).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){S0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){S0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}k9.DEFAULT_IMAGE=null;k9.DEFAULT_MAPPING=300;k9.DEFAULT_ANISOTROPY=1;class O9{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,W=1){this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*W+K[12]*Z,this.y=K[1]*Q+K[5]*$+K[9]*W+K[13]*Z,this.z=K[2]*Q+K[6]*$+K[10]*W+K[14]*Z,this.w=K[3]*Q+K[7]*$+K[11]*W+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,Z,K=0.01,Y=0.1,X=J.elements,H=X[0],U=X[4],G=X[8],N=X[1],E=X[5],F=X[9],q=X[2],V=X[6],O=X[10];if(Math.abs(U-N)<0.01&&Math.abs(G-q)<0.01&&Math.abs(F-V)<0.01){if(Math.abs(U+N)<0.1&&Math.abs(G+q)<0.1&&Math.abs(F+V)<0.1&&Math.abs(H+E+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(H+1)/2,M=(E+1)/2,D=(O+1)/2,P=(U+N)/4,k=(G+q)/4,L=(F+V)/4;if(B>M&&B>D)if(B<0.01)$=0,W=0.707106781,Z=0.707106781;else $=Math.sqrt(B),W=P/$,Z=k/$;else if(M>D)if(M<0.01)$=0.707106781,W=0,Z=0.707106781;else W=Math.sqrt(M),$=P/W,Z=L/W;else if(D<0.01)$=0.707106781,W=0.707106781,Z=0;else Z=Math.sqrt(D),$=k/Z,W=L/Z;return this.set($,W,Z,Q),this}let R=Math.sqrt((V-F)*(V-F)+(G-q)*(G-q)+(N-U)*(N-U));if(Math.abs(R)<0.001)R=1;return this.x=(V-F)/R,this.y=(G-q)/R,this.z=(N-U)/R,this.w=Math.acos((H+E+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this.z=s0(this.z,J.z,Q.z),this.w=s0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this.z=s0(this.z,J,Q),this.w=s0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(s0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class FK extends H7{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new O9(0,0,J,Q),this.scissorTest=!1,this.viewport=new O9(0,0,J,Q),this.textures=[];let W=$.count;for(let Z=0;Z<W;Z++)this.textures[Z]=new k9({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,Z=this.textures.length;W<Z;W++)if(this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=$,this.textures[W].isData3DTexture!==!0)this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new ZQ(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class x8 extends FK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class v$ extends k9{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class qK extends k9{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class p0{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,W,Z,K,Y,X,H,U,G,N,E,F,q,V){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,Y,X,H,U,G,N,E,F,q,V)}set(J,Q,$,W,Z,K,Y,X,H,U,G,N,E,F,q,V){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=W,O[1]=Z,O[5]=K,O[9]=Y,O[13]=X,O[2]=H,O[6]=U,O[10]=G,O[14]=N,O[3]=E,O[7]=F,O[11]=q,O[15]=V,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new p0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,W=1/f6.setFromMatrixColumn(J,0).length(),Z=1/f6.setFromMatrixColumn(J,1).length(),K=1/f6.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z,K=Math.cos($),Y=Math.sin($),X=Math.cos(W),H=Math.sin(W),U=Math.cos(Z),G=Math.sin(Z);if(J.order==="XYZ"){let N=K*U,E=K*G,F=Y*U,q=Y*G;Q[0]=X*U,Q[4]=-X*G,Q[8]=H,Q[1]=E+F*H,Q[5]=N-q*H,Q[9]=-Y*X,Q[2]=q-N*H,Q[6]=F+E*H,Q[10]=K*X}else if(J.order==="YXZ"){let N=X*U,E=X*G,F=H*U,q=H*G;Q[0]=N+q*Y,Q[4]=F*Y-E,Q[8]=K*H,Q[1]=K*G,Q[5]=K*U,Q[9]=-Y,Q[2]=E*Y-F,Q[6]=q+N*Y,Q[10]=K*X}else if(J.order==="ZXY"){let N=X*U,E=X*G,F=H*U,q=H*G;Q[0]=N-q*Y,Q[4]=-K*G,Q[8]=F+E*Y,Q[1]=E+F*Y,Q[5]=K*U,Q[9]=q-N*Y,Q[2]=-K*H,Q[6]=Y,Q[10]=K*X}else if(J.order==="ZYX"){let N=K*U,E=K*G,F=Y*U,q=Y*G;Q[0]=X*U,Q[4]=F*H-E,Q[8]=N*H+q,Q[1]=X*G,Q[5]=q*H+N,Q[9]=E*H-F,Q[2]=-H,Q[6]=Y*X,Q[10]=K*X}else if(J.order==="YZX"){let N=K*X,E=K*H,F=Y*X,q=Y*H;Q[0]=X*U,Q[4]=q-N*G,Q[8]=F*G+E,Q[1]=G,Q[5]=K*U,Q[9]=-Y*U,Q[2]=-H*U,Q[6]=E*G+F,Q[10]=N-q*G}else if(J.order==="XZY"){let N=K*X,E=K*H,F=Y*X,q=Y*H;Q[0]=X*U,Q[4]=-G,Q[8]=H*U,Q[1]=N*G+q,Q[5]=K*U,Q[9]=E*G-F,Q[2]=F*G-E,Q[6]=Y*U,Q[10]=q*G+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(e5,J,JG)}lookAt(J,Q,$){let W=this.elements;if(I8.subVectors(J,Q),I8.lengthSq()===0)I8.z=1;if(I8.normalize(),y7.crossVectors($,I8),y7.lengthSq()===0){if(Math.abs($.z)===1)I8.x+=0.0001;else I8.z+=0.0001;I8.normalize(),y7.crossVectors($,I8)}return y7.normalize(),dQ.crossVectors(I8,y7),W[0]=y7.x,W[4]=dQ.x,W[8]=I8.x,W[1]=y7.y,W[5]=dQ.y,W[9]=I8.y,W[2]=y7.z,W[6]=dQ.z,W[10]=I8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],Y=$[4],X=$[8],H=$[12],U=$[1],G=$[5],N=$[9],E=$[13],F=$[2],q=$[6],V=$[10],O=$[14],R=$[3],B=$[7],M=$[11],D=$[15],P=W[0],k=W[4],L=W[8],C=W[12],A=W[1],y=W[5],w=W[9],h=W[13],u=W[2],T=W[6],m=W[10],s=W[14],b=W[3],Z0=W[7],n=W[11],t=W[15];return Z[0]=K*P+Y*A+X*u+H*b,Z[4]=K*k+Y*y+X*T+H*Z0,Z[8]=K*L+Y*w+X*m+H*n,Z[12]=K*C+Y*h+X*s+H*t,Z[1]=U*P+G*A+N*u+E*b,Z[5]=U*k+G*y+N*T+E*Z0,Z[9]=U*L+G*w+N*m+E*n,Z[13]=U*C+G*h+N*s+E*t,Z[2]=F*P+q*A+V*u+O*b,Z[6]=F*k+q*y+V*T+O*Z0,Z[10]=F*L+q*w+V*m+O*n,Z[14]=F*C+q*h+V*s+O*t,Z[3]=R*P+B*A+M*u+D*b,Z[7]=R*k+B*y+M*T+D*Z0,Z[11]=R*L+B*w+M*m+D*n,Z[15]=R*C+B*h+M*s+D*t,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[12],K=J[1],Y=J[5],X=J[9],H=J[13],U=J[2],G=J[6],N=J[10],E=J[14],F=J[3],q=J[7],V=J[11],O=J[15],R=X*E-H*N,B=Y*E-H*G,M=Y*N-X*G,D=K*E-H*U,P=K*N-X*U,k=K*G-Y*U;return Q*(q*R-V*B+O*M)-$*(F*R-V*D+O*P)+W*(F*B-q*D+O*k)-Z*(F*M-q*P+V*k)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[1],K=J[5],Y=J[9],X=J[2],H=J[6],U=J[10];return Q*(K*U-Y*H)-$*(Z*U-Y*X)+W*(Z*H-K*X)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],Y=J[5],X=J[6],H=J[7],U=J[8],G=J[9],N=J[10],E=J[11],F=J[12],q=J[13],V=J[14],O=J[15],R=Q*Y-$*K,B=Q*X-W*K,M=Q*H-Z*K,D=$*X-W*Y,P=$*H-Z*Y,k=W*H-Z*X,L=U*q-G*F,C=U*V-N*F,A=U*O-E*F,y=G*V-N*q,w=G*O-E*q,h=N*O-E*V,u=R*h-B*w+M*y+D*A-P*C+k*L;if(u===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/u;return J[0]=(Y*h-X*w+H*y)*T,J[1]=(W*w-$*h-Z*y)*T,J[2]=(q*k-V*P+O*D)*T,J[3]=(N*P-G*k-E*D)*T,J[4]=(X*A-K*h-H*C)*T,J[5]=(Q*h-W*A+Z*C)*T,J[6]=(V*M-F*k-O*B)*T,J[7]=(U*k-N*M+E*B)*T,J[8]=(K*w-Y*A+H*L)*T,J[9]=($*A-Q*w-Z*L)*T,J[10]=(F*P-q*M+O*R)*T,J[11]=(G*M-U*P-E*R)*T,J[12]=(Y*C-K*y-X*L)*T,J[13]=(Q*y-$*C+W*L)*T,J[14]=(q*B-F*D-V*R)*T,J[15]=(U*D-G*B+N*R)*T,this}scale(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=Z,Q[1]*=$,Q[5]*=W,Q[9]*=Z,Q[2]*=$,Q[6]*=W,Q[10]*=Z,Q[3]*=$,Q[7]*=W,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=1-$,K=J.x,Y=J.y,X=J.z,H=Z*K,U=Z*Y;return this.set(H*K+$,H*Y-W*X,H*X+W*Y,0,H*Y+W*X,U*Y+$,U*X-W*K,0,H*X-W*Y,U*X+W*K,Z*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,Z,K){return this.set(1,$,Z,0,J,1,K,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,Z=Q._x,K=Q._y,Y=Q._z,X=Q._w,H=Z+Z,U=K+K,G=Y+Y,N=Z*H,E=Z*U,F=Z*G,q=K*U,V=K*G,O=Y*G,R=X*H,B=X*U,M=X*G,D=$.x,P=$.y,k=$.z;return W[0]=(1-(q+O))*D,W[1]=(E+M)*D,W[2]=(F-B)*D,W[3]=0,W[4]=(E-M)*P,W[5]=(1-(N+O))*P,W[6]=(V+R)*P,W[7]=0,W[8]=(F+B)*k,W[9]=(V-R)*k,W[10]=(1-(N+q))*k,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements;J.x=W[12],J.y=W[13],J.z=W[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let K=f6.set(W[0],W[1],W[2]).length(),Y=f6.set(W[4],W[5],W[6]).length(),X=f6.set(W[8],W[9],W[10]).length();if(Z<0)K=-K;n8.copy(this);let H=1/K,U=1/Y,G=1/X;return n8.elements[0]*=H,n8.elements[1]*=H,n8.elements[2]*=H,n8.elements[4]*=U,n8.elements[5]*=U,n8.elements[6]*=U,n8.elements[8]*=G,n8.elements[9]*=G,n8.elements[10]*=G,Q.setFromRotationMatrix(n8),$.x=K,$.y=Y,$.z=X,this}makePerspective(J,Q,$,W,Z,K,Y=2000,X=!1){let H=this.elements,U=2*Z/(Q-J),G=2*Z/($-W),N=(Q+J)/(Q-J),E=($+W)/($-W),F,q;if(X)F=Z/(K-Z),q=K*Z/(K-Z);else if(Y===2000)F=-(K+Z)/(K-Z),q=-2*K*Z/(K-Z);else if(Y===2001)F=-K/(K-Z),q=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return H[0]=U,H[4]=0,H[8]=N,H[12]=0,H[1]=0,H[5]=G,H[9]=E,H[13]=0,H[2]=0,H[6]=0,H[10]=F,H[14]=q,H[3]=0,H[7]=0,H[11]=-1,H[15]=0,this}makeOrthographic(J,Q,$,W,Z,K,Y=2000,X=!1){let H=this.elements,U=2/(Q-J),G=2/($-W),N=-(Q+J)/(Q-J),E=-($+W)/($-W),F,q;if(X)F=1/(K-Z),q=K/(K-Z);else if(Y===2000)F=-2/(K-Z),q=-(K+Z)/(K-Z);else if(Y===2001)F=-1/(K-Z),q=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return H[0]=U,H[4]=0,H[8]=0,H[12]=N,H[1]=0,H[5]=G,H[9]=0,H[13]=E,H[2]=0,H[6]=0,H[10]=F,H[14]=q,H[3]=0,H[7]=0,H[11]=0,H[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var f6=new S,n8=new p0,e5=new S(0,0,0),JG=new S(1,1,1),y7=new S,dQ=new S,I8=new S,vY=new p0,yY=new C9;class b8{constructor(J=0,Q=0,$=0,W=b8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,Z=W[0],K=W[4],Y=W[8],X=W[1],H=W[5],U=W[9],G=W[2],N=W[6],E=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(s0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,E),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(N,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-s0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(Y,E),this._z=Math.atan2(X,H);else this._y=Math.atan2(-G,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(s0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-G,E),this._z=Math.atan2(-K,H);else this._y=0,this._z=Math.atan2(X,Z);break;case"ZYX":if(this._y=Math.asin(-s0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(N,E),this._z=Math.atan2(X,Z);else this._x=0,this._z=Math.atan2(-K,H);break;case"YZX":if(this._z=Math.asin(s0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,H),this._y=Math.atan2(-G,Z);else this._x=0,this._y=Math.atan2(Y,E);break;case"XZY":if(this._z=Math.asin(-s0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(N,H),this._y=Math.atan2(Y,Z);else this._x=Math.atan2(-U,E),this._y=0;break;default:S0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return vY.makeRotationFromQuaternion(J),this.setFromRotationMatrix(vY,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return yY.setFromEuler(this),this.setFromQuaternion(yY,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}b8.DEFAULT_ORDER="XYZ";class KQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var QG=0,fY=new S,h6=new C9,D7=new p0,uQ=new S,vJ=new S,$G=new S,WG=new C9,hY=new S(1,0,0),bY=new S(0,1,0),xY=new S(0,0,1),gY={type:"added"},ZG={type:"removed"},b6={type:"childadded",child:null},SW={type:"childremoved",child:null};class L9 extends H7{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:QG++}),this.uuid=t8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=L9.DEFAULT_UP.clone();let J=new S,Q=new b8,$=new C9,W=new S(1,1,1);function Z(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new p0},normalMatrix:{value:new m0}}),this.matrix=new p0,this.matrixWorld=new p0,this.matrixAutoUpdate=L9.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=L9.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new KQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return h6.setFromAxisAngle(J,Q),this.quaternion.multiply(h6),this}rotateOnWorldAxis(J,Q){return h6.setFromAxisAngle(J,Q),this.quaternion.premultiply(h6),this}rotateX(J){return this.rotateOnAxis(hY,J)}rotateY(J){return this.rotateOnAxis(bY,J)}rotateZ(J){return this.rotateOnAxis(xY,J)}translateOnAxis(J,Q){return fY.copy(J).applyQuaternion(this.quaternion),this.position.add(fY.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(hY,J)}translateY(J){return this.translateOnAxis(bY,J)}translateZ(J){return this.translateOnAxis(xY,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(D7.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)uQ.copy(J);else uQ.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),vJ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)D7.lookAt(vJ,uQ,this.up);else D7.lookAt(uQ,vJ,this.up);if(this.quaternion.setFromRotationMatrix(D7),W)D7.extractRotation(W.matrixWorld),h6.setFromRotationMatrix(D7),this.quaternion.premultiply(h6.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return g0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(gY),b6.child=J,this.dispatchEvent(b6),b6.child=null;else g0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(ZG),SW.child=J,this.dispatchEvent(SW),SW.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),D7.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),D7.multiply(J.parent.matrixWorld);return J.applyMatrix4(D7),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(gY),b6.child=J,this.dispatchEvent(b6),b6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let Z=0,K=W.length;Z<K;Z++)W[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vJ,J,$G),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vJ,WG,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:W}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*W,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*W,Z[14]+=W-Z[2]*Q-Z[6]*$-Z[10]*W}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let W=this.parent;if(J===!0&&W!==null)W.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let K=0,Y=Z.length;K<Y;K++)Z[K].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,W.name=this.name,W.castShadow=this.castShadow,W.receiveShadow=this.receiveShadow,W.visible=this.visible,W.frustumCulled=this.frustumCulled,W.renderOrder=this.renderOrder,W.static=this.static,W.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.pivot!==null)W.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)W.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)W.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function Z(Y,X){if(Y[X.uuid]===void 0)Y[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=Z(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let X=Y.shapes;if(Array.isArray(X))for(let H=0,U=X.length;H<U;H++){let G=X[H];Z(J.shapes,G)}else Z(J.shapes,X)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let X=0,H=this.material.length;X<H;X++)Y.push(Z(J.materials,this.material[X]));W.material=Y}else W.material=Z(J.materials,this.material);if(this.children.length>0){W.children=[];for(let Y=0;Y<this.children.length;Y++)W.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let Y=0;Y<this.animations.length;Y++){let X=this.animations[Y];W.animations.push(Z(J.animations,X))}}if(Q){let Y=K(J.geometries),X=K(J.materials),H=K(J.textures),U=K(J.images),G=K(J.shapes),N=K(J.skeletons),E=K(J.animations),F=K(J.nodes);if(Y.length>0)$.geometries=Y;if(X.length>0)$.materials=X;if(H.length>0)$.textures=H;if(U.length>0)$.images=U;if(G.length>0)$.shapes=G;if(N.length>0)$.skeletons=N;if(E.length>0)$.animations=E;if(F.length>0)$.nodes=F}return $.object=W,$;function K(Y){let X=[];for(let H in Y){let U=Y[H];delete U.metadata,X.push(U)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}L9.DEFAULT_UP=new S(0,1,0);L9.DEFAULT_MATRIX_AUTO_UPDATE=!0;L9.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class E8 extends L9{constructor(){super();this.isGroup=!0,this.type="Group"}}var KG={type:"move"};class YQ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new E8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new E8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new E8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,Z=null,K=null,Y=this._targetRay,X=this._grip,H=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(H&&J.hand){K=!0;for(let q of J.hand.values()){let V=Q.getJointPose(q,$),O=this._getHandJoint(H,q);if(V!==null)O.matrix.fromArray(V.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=V.radius;O.visible=V!==null}let U=H.joints["index-finger-tip"],G=H.joints["thumb-tip"],N=U.position.distanceTo(G.position),E=0.02,F=0.005;if(H.inputState.pinching&&N>E+F)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&N<=E-F)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1;if(X.eventsEnabled)X.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(Y!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&Z!==null)W=Z;if(W!==null){if(Y.matrix.fromArray(W.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,W.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(W.linearVelocity);else Y.hasLinearVelocity=!1;if(W.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(W.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(KG)}}}if(Y!==null)Y.visible=W!==null;if(X!==null)X.visible=Z!==null;if(H!==null)H.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new E8;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var BH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},f7={h:0,s:0,l:0},cQ={h:0,s:0,l:0};function jW(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class f0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,o0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=o0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,o0.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=o0.workingColorSpace){if(J=HK(J,1),Q=s0(Q,0,1),$=s0($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-Z;this.r=jW(K,Z,J+0.3333333333333333),this.g=jW(K,Z,J),this.b=jW(K,Z,J-0.3333333333333333)}return o0.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)S0("Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=W[1],Y=W[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:S0("Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=W[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else S0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=BH[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else S0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=P7(J.r),this.g=P7(J.g),this.b=P7(J.b),this}copyLinearToSRGB(J){return this.r=t6(J.r),this.g=t6(J.g),this.b=t6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return o0.workingToColorSpace(Z8.copy(this),J),Math.round(s0(Z8.r*255,0,255))*65536+Math.round(s0(Z8.g*255,0,255))*256+Math.round(s0(Z8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=o0.workingColorSpace){o0.workingToColorSpace(Z8.copy(this),Q);let{r:$,g:W,b:Z}=Z8,K=Math.max($,W,Z),Y=Math.min($,W,Z),X,H,U=(Y+K)/2;if(Y===K)X=0,H=0;else{let G=K-Y;switch(H=U<=0.5?G/(K+Y):G/(2-K-Y),K){case $:X=(W-Z)/G+(W<Z?6:0);break;case W:X=(Z-$)/G+2;break;case Z:X=($-W)/G+4;break}X/=6}return J.h=X,J.s=H,J.l=U,J}getRGB(J,Q=o0.workingColorSpace){return o0.workingToColorSpace(Z8.copy(this),Q),J.r=Z8.r,J.g=Z8.g,J.b=Z8.b,J}getStyle(J="srgb"){o0.workingToColorSpace(Z8.copy(this),J);let{r:Q,g:$,b:W}=Z8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(f7),this.setHSL(f7.h+J,f7.s+Q,f7.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(f7),J.getHSL(cQ);let $=sJ(f7.h,cQ.h,Q),W=sJ(f7.s,cQ.s,Q),Z=sJ(f7.l,cQ.l,Q);return this.setHSL($,W,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*W,this.g=Z[1]*Q+Z[4]*$+Z[7]*W,this.b=Z[2]*Q+Z[5]*$+Z[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Z8=new f0;f0.NAMES=BH;class y$ extends L9{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new b8,this.environmentIntensity=1,this.environmentRotation=new b8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var s8=new S,M7=new S,vW=new S,B7=new S,x6=new S,g6=new S,pY=new S,yW=new S,fW=new S,hW=new S,bW=new O9,xW=new O9,gW=new O9;class T8{constructor(J=new S,Q=new S,$=new S){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),s8.subVectors(J,Q),W.cross(s8);let Z=W.lengthSq();if(Z>0)return W.multiplyScalar(1/Math.sqrt(Z));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,Z){s8.subVectors(W,Q),M7.subVectors($,Q),vW.subVectors(J,Q);let K=s8.dot(s8),Y=s8.dot(M7),X=s8.dot(vW),H=M7.dot(M7),U=M7.dot(vW),G=K*H-Y*Y;if(G===0)return Z.set(0,0,0),null;let N=1/G,E=(H*X-Y*U)*N,F=(K*U-Y*X)*N;return Z.set(1-E-F,F,E)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,B7)===null)return!1;return B7.x>=0&&B7.y>=0&&B7.x+B7.y<=1}static getInterpolation(J,Q,$,W,Z,K,Y,X){if(this.getBarycoord(J,Q,$,W,B7)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(Z,B7.x),X.addScaledVector(K,B7.y),X.addScaledVector(Y,B7.z),X}static getInterpolatedAttribute(J,Q,$,W,Z,K){return bW.setScalar(0),xW.setScalar(0),gW.setScalar(0),bW.fromBufferAttribute(J,Q),xW.fromBufferAttribute(J,$),gW.fromBufferAttribute(J,W),K.setScalar(0),K.addScaledVector(bW,Z.x),K.addScaledVector(xW,Z.y),K.addScaledVector(gW,Z.z),K}static isFrontFacing(J,Q,$,W){return s8.subVectors($,Q),M7.subVectors(J,Q),s8.cross(M7).dot(W)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return s8.subVectors(this.c,this.b),M7.subVectors(this.a,this.b),s8.cross(M7).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return T8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return T8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,Z){return T8.getInterpolation(J,this.a,this.b,this.c,Q,$,W,Z)}containsPoint(J){return T8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return T8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,Z=this.c,K,Y;x6.subVectors(W,$),g6.subVectors(Z,$),yW.subVectors(J,$);let X=x6.dot(yW),H=g6.dot(yW);if(X<=0&&H<=0)return Q.copy($);fW.subVectors(J,W);let U=x6.dot(fW),G=g6.dot(fW);if(U>=0&&G<=U)return Q.copy(W);let N=X*G-U*H;if(N<=0&&X>=0&&U<=0&&X-U>0)return K=X/(X-U),Q.copy($).addScaledVector(x6,K);hW.subVectors(J,Z);let E=x6.dot(hW),F=g6.dot(hW);if(F>=0&&E<=F)return Q.copy(Z);let q=E*H-X*F;if(q<=0&&H>=0&&F<=0)return Y=H/(H-F),Q.copy($).addScaledVector(g6,Y);let V=U*F-E*G;if(V<=0&&G-U>=0&&E-F>=0)return pY.subVectors(Z,W),Y=(G-U)/(G-U+(E-F)),Q.copy(W).addScaledVector(pY,Y);let O=1/(V+q+N);return K=q*O,Y=N*O,Q.copy($).addScaledVector(x6,K).addScaledVector(g6,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class M8{constructor(J=new S(1/0,1/0,1/0),Q=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(i8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(i8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=i8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,Y=Z.count;K<Y;K++){if(J.isMesh===!0)J.getVertexPosition(K,i8);else i8.fromBufferAttribute(Z,K);i8.applyMatrix4(J.matrixWorld),this.expandByPoint(i8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();nQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();nQ.copy($.boundingBox)}nQ.applyMatrix4(J.matrixWorld),this.union(nQ)}}let W=J.children;for(let Z=0,K=W.length;Z<K;Z++)this.expandByObject(W[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,i8),i8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(yJ),sQ.subVectors(this.max,yJ),p6.subVectors(J.a,yJ),m6.subVectors(J.b,yJ),l6.subVectors(J.c,yJ),h7.subVectors(m6,p6),b7.subVectors(l6,m6),Z6.subVectors(p6,l6);let Q=[0,-h7.z,h7.y,0,-b7.z,b7.y,0,-Z6.z,Z6.y,h7.z,0,-h7.x,b7.z,0,-b7.x,Z6.z,0,-Z6.x,-h7.y,h7.x,0,-b7.y,b7.x,0,-Z6.y,Z6.x,0];if(!pW(Q,p6,m6,l6,sQ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!pW(Q,p6,m6,l6,sQ))return!1;return iQ.crossVectors(h7,b7),Q=[iQ.x,iQ.y,iQ.z],pW(Q,p6,m6,l6,sQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,i8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(i8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return _7[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),_7[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),_7[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),_7[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),_7[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),_7[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),_7[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),_7[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(_7),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var _7=[new S,new S,new S,new S,new S,new S,new S,new S],i8=new S,nQ=new M8,p6=new S,m6=new S,l6=new S,h7=new S,b7=new S,Z6=new S,yJ=new S,sQ=new S,iQ=new S,K6=new S;function pW(J,Q,$,W,Z){for(let K=0,Y=J.length-3;K<=Y;K+=3){K6.fromArray(J,K);let X=Z.x*Math.abs(K6.x)+Z.y*Math.abs(K6.y)+Z.z*Math.abs(K6.z),H=Q.dot(K6),U=$.dot(K6),G=W.dot(K6);if(Math.max(-Math.max(H,U,G),Math.min(H,U,G))>X)return!1}return!0}var f9=new S,oQ=new H0,YG=0;class S9 extends H7{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:YG++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?j$(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,Z=this.itemSize;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)oQ.fromBufferAttribute(this,Q),oQ.applyMatrix3(J),this.setXY(Q,oQ.x,oQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)f9.fromBufferAttribute(this,Q),f9.applyMatrix3(J),this.setXYZ(Q,f9.x,f9.y,f9.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)f9.fromBufferAttribute(this,Q),f9.applyMatrix4(J),this.setXYZ(Q,f9.x,f9.y,f9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)f9.fromBufferAttribute(this,Q),f9.applyNormalMatrix(J),this.setXYZ(Q,f9.x,f9.y,f9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)f9.fromBufferAttribute(this,Q),f9.transformDirection(J),this.setXYZ(Q,f9.x,f9.y,f9.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):GK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):EK(J,this.array)}}class f$ extends S9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class h$ extends S9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class e0 extends S9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var XG=new M8,fJ=new S,mW=new S;class j8{constructor(J=new S,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else XG.setFromPoints(J).getCenter($);let W=0;for(let Z=0,K=J.length;Z<K;Z++)W=Math.max(W,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;fJ.subVectors(J,this.center);let Q=fJ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(fJ,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else mW.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(fJ.copy(J.center).add(mW)),this.expandByPoint(fJ.copy(J.center).sub(mW));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var HG=0,f8=new p0,lW=new L9,d6=new S,A8=new M8,hJ=new M8,u9=new S;class N9 extends H7{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:HG++}),this.uuid=t8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((v5(J))?h$:f$)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new m0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return f8.makeRotationFromQuaternion(J),this.applyMatrix4(f8),this}rotateX(J){return f8.makeRotationX(J),this.applyMatrix4(f8),this}rotateY(J){return f8.makeRotationY(J),this.applyMatrix4(f8),this}rotateZ(J){return f8.makeRotationZ(J),this.applyMatrix4(f8),this}translate(J,Q,$){return f8.makeTranslation(J,Q,$),this.applyMatrix4(f8),this}scale(J,Q,$){return f8.makeScale(J,Q,$),this.applyMatrix4(f8),this}lookAt(J){return lW.lookAt(J),lW.updateMatrix(),this.applyMatrix4(lW.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(d6).negate(),this.translate(d6.x,d6.y,d6.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new e0($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let Z=J[W];Q.setXYZ(W,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)S0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new M8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){g0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(A8.setFromBufferAttribute(Z),this.morphTargetsRelative)u9.addVectors(this.boundingBox.min,A8.min),this.boundingBox.expandByPoint(u9),u9.addVectors(this.boundingBox.max,A8.max),this.boundingBox.expandByPoint(u9);else this.boundingBox.expandByPoint(A8.min),this.boundingBox.expandByPoint(A8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))g0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new j8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){g0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(J){let $=this.boundingSphere.center;if(A8.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let Y=Q[Z];if(hJ.setFromBufferAttribute(Y),this.morphTargetsRelative)u9.addVectors(A8.min,hJ.min),A8.expandByPoint(u9),u9.addVectors(A8.max,hJ.max),A8.expandByPoint(u9);else A8.expandByPoint(hJ.min),A8.expandByPoint(hJ.max)}A8.getCenter($);let W=0;for(let Z=0,K=J.count;Z<K;Z++)u9.fromBufferAttribute(J,Z),W=Math.max(W,$.distanceToSquared(u9));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let Y=Q[Z],X=this.morphTargetsRelative;for(let H=0,U=Y.count;H<U;H++){if(u9.fromBufferAttribute(Y,H),X)d6.fromBufferAttribute(J,H),u9.add(d6);W=Math.max(W,$.distanceToSquared(u9))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))g0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){g0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new S9(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let Y=[],X=[],H=new Uint8Array($.count);for(let C=0;C<$.count;C++)Y[C]=new S,X[C]=new S;let U=new S,G=new S,N=new S,E=new H0,F=new H0,q=new H0,V=new S,O=new S;function R(C,A,y){H[C]=H[A]=H[y]=1,U.fromBufferAttribute($,C),G.fromBufferAttribute($,A),N.fromBufferAttribute($,y),E.fromBufferAttribute(Z,C),F.fromBufferAttribute(Z,A),q.fromBufferAttribute(Z,y),G.sub(U),N.sub(U),F.sub(E),q.sub(E);let w=1/(F.x*q.y-q.x*F.y);if(!isFinite(w))return;V.copy(G).multiplyScalar(q.y).addScaledVector(N,-F.y).multiplyScalar(w),O.copy(N).multiplyScalar(F.x).addScaledVector(G,-q.x).multiplyScalar(w),Y[C].add(V),Y[A].add(V),Y[y].add(V),X[C].add(O),X[A].add(O),X[y].add(O)}let B=this.groups;if(B.length===0)B=[{start:0,count:J.count}];for(let C=0,A=B.length;C<A;++C){let y=B[C],w=y.start,h=y.count;for(let u=w,T=w+h;u<T;u+=3)R(J.getX(u+0),J.getX(u+1),J.getX(u+2))}let M=new S,D=new S,P=new S,k=new S;function L(C){P.fromBufferAttribute(W,C),k.copy(P);let A=Y[C];M.copy(A),M.sub(P.multiplyScalar(P.dot(A))).normalize(),D.crossVectors(k,A);let w=D.dot(X[C])<0?-1:1;K.setXYZW(C,M.x,M.y,M.z,w)}for(let C=0,A=$.count;C<A;++C)if(H[C])L(C);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new S9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,E=$.count;N<E;N++)$.setXYZ(N,0,0,0);let W=new S,Z=new S,K=new S,Y=new S,X=new S,H=new S,U=new S,G=new S;if(J)for(let N=0,E=J.count;N<E;N+=3){let F=J.getX(N+0),q=J.getX(N+1),V=J.getX(N+2);W.fromBufferAttribute(Q,F),Z.fromBufferAttribute(Q,q),K.fromBufferAttribute(Q,V),U.subVectors(K,Z),G.subVectors(W,Z),U.cross(G),Y.fromBufferAttribute($,F),X.fromBufferAttribute($,q),H.fromBufferAttribute($,V),Y.add(U),X.add(U),H.add(U),$.setXYZ(F,Y.x,Y.y,Y.z),$.setXYZ(q,X.x,X.y,X.z),$.setXYZ(V,H.x,H.y,H.z)}else for(let N=0,E=Q.count;N<E;N+=3)W.fromBufferAttribute(Q,N+0),Z.fromBufferAttribute(Q,N+1),K.fromBufferAttribute(Q,N+2),U.subVectors(K,Z),G.subVectors(W,Z),U.cross(G),$.setXYZ(N+0,U.x,U.y,U.z),$.setXYZ(N+1,U.x,U.y,U.z),$.setXYZ(N+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)u9.fromBufferAttribute(J,Q),u9.normalize(),J.setXYZ(Q,u9.x,u9.y,u9.z)}toNonIndexed(){function J(Y,X){let{array:H,itemSize:U,normalized:G}=Y,N=new H.constructor(X.length*U),E=0,F=0;for(let q=0,V=X.length;q<V;q++){if(Y.isInterleavedBufferAttribute)E=X[q]*Y.data.stride+Y.offset;else E=X[q]*U;for(let O=0;O<U;O++)N[F++]=H[E++]}return new S9(N,U,G)}if(this.index===null)return S0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new N9,$=this.index.array,W=this.attributes;for(let Y in W){let X=W[Y],H=J(X,$);Q.setAttribute(Y,H)}let Z=this.morphAttributes;for(let Y in Z){let X=[],H=Z[Y];for(let U=0,G=H.length;U<G;U++){let N=H[U],E=J(N,$);X.push(E)}Q.morphAttributes[Y]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let Y=0,X=K.length;Y<X;Y++){let H=K[Y];Q.addGroup(H.start,H.count,H.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let X=this.parameters;for(let H in X)if(X[H]!==void 0)J[H]=X[H];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let H=$[X];J.data.attributes[X]=H.toJSON(J.data)}let W={},Z=!1;for(let X in this.morphAttributes){let H=this.morphAttributes[X],U=[];for(let G=0,N=H.length;G<N;G++){let E=H[G];U.push(E.toJSON(J.data))}if(U.length>0)W[X]=U,Z=!0}if(Z)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere=Y.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let H in W){let U=W[H];this.setAttribute(H,U.clone(Q))}let Z=J.morphAttributes;for(let H in Z){let U=[],G=Z[H];for(let N=0,E=G.length;N<E;N++)U.push(G[N].clone(Q));this.morphAttributes[H]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let H=0,U=K.length;H<U;H++){let G=K[H];this.addGroup(G.start,G.count,G.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class FJ{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=t8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let W=0,Z=this.stride;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=mY(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),W=new this.constructor($,this.stride);return W.setUsage(this.usage),W}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=mY(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function mY(J){if(J.buffer._uuid===void 0)J.buffer._uuid=t8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var G8=new S;class p7{constructor(J,Q,$,W=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=W,this._normalizationScale=J!==void 0?j$(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)G8.fromBufferAttribute(this,Q),G8.applyMatrix4(J),this.setXYZ(Q,G8.x,G8.y,G8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)G8.fromBufferAttribute(this,Q),G8.applyNormalMatrix(J),this.setXYZ(Q,G8.x,G8.y,G8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)G8.fromBufferAttribute(this,Q),G8.transformDirection(J),this.setXYZ(Q,G8.x,G8.y,G8.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){aJ("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return new S9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new p7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){aJ("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):GK(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):EK(J,this.data.array)}}var dW=new S,UG=new S,GG=new m0;class h8{constructor(J=new S(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=dW.subVectors($,Q).cross(UG.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let W=J.delta(dW),Z=this.normal.dot(W);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(W,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||GG.getNormalMatrix(J),W=this.coplanarPoint(dW).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var EG=0;class B8 extends H7{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:EG++}),this.uuid=t8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new f0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){S0(`Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){S0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector2&&($&&$.isVector2)||W&&W.isEuler&&($&&$.isEuler)||W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(Z){let K=[];for(let Y in Z){let X=Z[Y];delete X.metadata,K.push(X)}return K}if(Q){let Z=W(J.textures),K=W(J.images);if(Z.length>0)$.textures=Z;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new f0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new h8().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new H0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new H0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class XQ extends B8{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new f0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var u6,bJ=new S,c6=new S,n6=new S,s6=new H0,xJ=new H0,_H=new p0,aQ=new S,gJ=new S,rQ=new S,lY=new H0,uW=new H0,dY=new H0;class b$ extends L9{constructor(J=new XQ){super();if(this.isSprite=!0,this.type="Sprite",u6===void 0){u6=new N9;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new FJ(Q,5);u6.setIndex([0,1,2,0,2,3]),u6.setAttribute("position",new p7($,3,0,!1)),u6.setAttribute("uv",new p7($,2,3,!1))}this.geometry=u6,this.material=J,this.center=new H0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)g0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(c6.setFromMatrixScale(this.matrixWorld),_H.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),n6.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)c6.multiplyScalar(-n6.z);let $=this.material.rotation,W,Z;if($!==0)Z=Math.cos($),W=Math.sin($);let K=this.center;tQ(aQ.set(-0.5,-0.5,0),n6,K,c6,W,Z),tQ(gJ.set(0.5,-0.5,0),n6,K,c6,W,Z),tQ(rQ.set(0.5,0.5,0),n6,K,c6,W,Z),lY.set(0,0),uW.set(1,0),dY.set(1,1);let Y=J.ray.intersectTriangle(aQ,gJ,rQ,!1,bJ);if(Y===null){if(tQ(gJ.set(-0.5,0.5,0),n6,K,c6,W,Z),uW.set(0,1),Y=J.ray.intersectTriangle(aQ,rQ,gJ,!1,bJ),Y===null)return}let X=J.ray.origin.distanceTo(bJ);if(X<J.near||X>J.far)return;Q.push({distance:X,point:bJ.clone(),uv:T8.getInterpolation(bJ,aQ,gJ,rQ,lY,uW,dY,new H0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function tQ(J,Q,$,W,Z,K){if(s6.subVectors(J,$).addScalar(0.5).multiply(W),Z!==void 0)xJ.x=K*s6.x-Z*s6.y,xJ.y=Z*s6.x+K*s6.y;else xJ.copy(s6);J.copy(Q),J.x+=xJ.x,J.y+=xJ.y,J.applyMatrix4(_H)}var C7=new S,cW=new S,eQ=new S,J$=new S;class V6{constructor(J=new S,Q=new S(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,C7)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=C7.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return C7.copy(this.origin).addScaledVector(this.direction,Q),C7.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){cW.copy(J).add(Q).multiplyScalar(0.5),eQ.copy(Q).sub(J).normalize(),J$.copy(this.origin).sub(cW);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(eQ),Y=J$.dot(this.direction),X=-J$.dot(eQ),H=J$.lengthSq(),U=Math.abs(1-K*K),G,N,E,F;if(U>0)if(G=K*X-Y,N=K*Y-X,F=Z*U,G>=0)if(N>=-F)if(N<=F){let q=1/U;G*=q,N*=q,E=G*(G+K*N+2*Y)+N*(K*G+N+2*X)+H}else N=Z,G=Math.max(0,-(K*N+Y)),E=-G*G+N*(N+2*X)+H;else N=-Z,G=Math.max(0,-(K*N+Y)),E=-G*G+N*(N+2*X)+H;else if(N<=-F)G=Math.max(0,-(-K*Z+Y)),N=G>0?-Z:Math.min(Math.max(-Z,-X),Z),E=-G*G+N*(N+2*X)+H;else if(N<=F)G=0,N=Math.min(Math.max(-Z,-X),Z),E=N*(N+2*X)+H;else G=Math.max(0,-(K*Z+Y)),N=G>0?Z:Math.min(Math.max(-Z,-X),Z),E=-G*G+N*(N+2*X)+H;else N=K>0?-Z:Z,G=Math.max(0,-(K*N+Y)),E=-G*G+N*(N+2*X)+H;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(W)W.copy(cW).addScaledVector(eQ,N);return E}intersectSphere(J,Q){if(J.radius<0)return null;C7.subVectors(J.center,this.origin);let $=C7.dot(this.direction),W=C7.dot(C7)-$*$,Z=J.radius*J.radius;if(W>Z)return null;let K=Math.sqrt(Z-W),Y=$-K,X=$+K;if(X<0)return null;if(Y<0)return this.at(X,Q);return this.at(Y,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,Z,K,Y,X,H=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,N=this.origin;if(H>=0)$=(J.min.x-N.x)*H,W=(J.max.x-N.x)*H;else $=(J.max.x-N.x)*H,W=(J.min.x-N.x)*H;if(U>=0)Z=(J.min.y-N.y)*U,K=(J.max.y-N.y)*U;else Z=(J.max.y-N.y)*U,K=(J.min.y-N.y)*U;if($>K||Z>W)return null;if(Z>$||isNaN($))$=Z;if(K<W||isNaN(W))W=K;if(G>=0)Y=(J.min.z-N.z)*G,X=(J.max.z-N.z)*G;else Y=(J.max.z-N.z)*G,X=(J.min.z-N.z)*G;if($>X||Y>W)return null;if(Y>$||$!==$)$=Y;if(X<W||W!==W)W=X;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,C7)!==null}intersectTriangle(J,Q,$,W,Z){let K=this.origin,Y=this.direction,X=Y.x,H=Y.y,U=Y.z,G=J.x-K.x,N=J.y-K.y,E=J.z-K.z,F=Q.x-K.x,q=Q.y-K.y,V=Q.z-K.z,O=$.x-K.x,R=$.y-K.y,B=$.z-K.z,M=Math.abs(X),D=Math.abs(H),P=Math.abs(U),k,L,C,A,y,w,h,u,T,m,s,b;if(M>=D&&M>=P)if(C=X,w=G,T=F,b=O,X>=0)k=H,L=U,A=N,y=E,h=q,u=V,m=R,s=B;else k=U,L=H,A=E,y=N,h=V,u=q,m=B,s=R;else if(D>=P)if(C=H,w=N,T=q,b=R,H>=0)k=U,L=X,A=E,y=G,h=V,u=F,m=B,s=O;else k=X,L=U,A=G,y=E,h=F,u=V,m=O,s=B;else if(C=U,w=E,T=V,b=B,U>=0)k=X,L=H,A=G,y=N,h=F,u=q,m=O,s=R;else k=H,L=X,A=N,y=G,h=q,u=F,m=R,s=O;if(C===0)return null;let Z0=k/C,n=L/C,t=1/C,K0=A-Z0*w,A0=y-n*w,a=h-Z0*T,W0=u-n*T,P0=m-Z0*b,h0=s-n*b,b0=P0*W0-h0*a,k0=K0*h0-A0*P0,E9=a*A0-W0*K0;if(W){if(b0<0||k0<0||E9<0)return null}else if((b0<0||k0<0||E9<0)&&(b0>0||k0>0||E9>0))return null;let t0=b0+k0+E9;if(t0===0)return null;let c0=t*(b0*w+k0*T+E9*b);if(t0>0?c0<0:c0>0)return null;return this.at(c0/t0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class h9 extends B8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new f0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new b8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var uY=new p0,Y6=new V6,Q$=new j8,cY=new S,$$=new S,W$=new S,Z$=new S,nW=new S,K$=new S,nY=new S,Y$=new S;class n9 extends L9{constructor(J=new N9,Q=new h9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let Y=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,W=$.attributes.position,Z=$.morphAttributes.position,K=$.morphTargetsRelative;Q.fromBufferAttribute(W,J);let Y=this.morphTargetInfluences;if(Z&&Y){K$.set(0,0,0);for(let X=0,H=Z.length;X<H;X++){let U=Y[X],G=Z[X];if(U===0)continue;if(nW.fromBufferAttribute(G,J),K)K$.addScaledVector(nW,U);else K$.addScaledVector(nW.sub(Q),U)}Q.add(K$)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.material,Z=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(Q$.copy($.boundingSphere),Q$.applyMatrix4(Z),Y6.copy(J.ray).recast(J.near),Q$.containsPoint(Y6.origin)===!1){if(Y6.intersectSphere(Q$,cY)===null)return;if(Y6.origin.distanceToSquared(cY)>(J.far-J.near)**2)return}if(uY.copy(Z).invert(),Y6.copy(J.ray).applyMatrix4(uY),$.boundingBox!==null){if(Y6.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,Y6)}_computeIntersections(J,Q,$){let W,Z=this.geometry,K=this.material,Y=Z.index,X=Z.attributes.position,H=Z.attributes.uv,U=Z.attributes.uv1,G=Z.attributes.normal,N=Z.groups,E=Z.drawRange;if(Y!==null)if(Array.isArray(K))for(let F=0,q=N.length;F<q;F++){let V=N[F],O=K[V.materialIndex],R=Math.max(V.start,E.start),B=Math.min(Y.count,Math.min(V.start+V.count,E.start+E.count));for(let M=R,D=B;M<D;M+=3){let P=Y.getX(M),k=Y.getX(M+1),L=Y.getX(M+2);if(W=X$(this,O,J,$,H,U,G,P,k,L),W)W.faceIndex=Math.floor(M/3),W.face.materialIndex=V.materialIndex,Q.push(W)}}else{let F=Math.max(0,E.start),q=Math.min(Y.count,E.start+E.count);for(let V=F,O=q;V<O;V+=3){let R=Y.getX(V),B=Y.getX(V+1),M=Y.getX(V+2);if(W=X$(this,K,J,$,H,U,G,R,B,M),W)W.faceIndex=Math.floor(V/3),Q.push(W)}}else if(X!==void 0)if(Array.isArray(K))for(let F=0,q=N.length;F<q;F++){let V=N[F],O=K[V.materialIndex],R=Math.max(V.start,E.start),B=Math.min(X.count,Math.min(V.start+V.count,E.start+E.count));for(let M=R,D=B;M<D;M+=3){let P=M,k=M+1,L=M+2;if(W=X$(this,O,J,$,H,U,G,P,k,L),W)W.faceIndex=Math.floor(M/3),W.face.materialIndex=V.materialIndex,Q.push(W)}}else{let F=Math.max(0,E.start),q=Math.min(X.count,E.start+E.count);for(let V=F,O=q;V<O;V+=3){let R=V,B=V+1,M=V+2;if(W=X$(this,K,J,$,H,U,G,R,B,M),W)W.faceIndex=Math.floor(V/3),Q.push(W)}}}}function NG(J,Q,$,W,Z,K,Y,X){let H;if(Q.side===1)H=W.intersectTriangle(Y,K,Z,!0,X);else H=W.intersectTriangle(Z,K,Y,Q.side===0,X);if(H===null)return null;Y$.copy(X),Y$.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(Y$);if(U<$.near||U>$.far)return null;return{distance:U,point:Y$.clone(),object:J}}function X$(J,Q,$,W,Z,K,Y,X,H,U){J.getVertexPosition(X,$$),J.getVertexPosition(H,W$),J.getVertexPosition(U,Z$);let G=NG(J,Q,$,W,$$,W$,Z$,nY);if(G){let N=new S;if(T8.getBarycoord(nY,$$,W$,Z$,N),Z)G.uv=T8.getInterpolatedAttribute(Z,X,H,U,N,new H0);if(K)G.uv1=T8.getInterpolatedAttribute(K,X,H,U,N,new H0);if(Y){if(G.normal=T8.getInterpolatedAttribute(Y,X,H,U,N,new S),G.normal.dot(W.direction)>0)G.normal.multiplyScalar(-1)}let E={a:X,b:H,c:U,normal:new S,materialIndex:0};T8.getNormal($$,W$,Z$,E.normal),G.face=E,G.barycoord=N}return G}var pJ=new O9,sY=new O9,iY=new O9,FG=new O9,oY=new p0,H$=new S,sW=new j8,aY=new p0,iW=new V6;class x$ extends n9{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new p0,this.bindMatrixInverse=new p0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new M8;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,H$),this.boundingBox.expandByPoint(H$)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new j8;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,H$),this.boundingSphere.expandByPoint(H$)}copy(J,Q){return super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}raycast(J,Q){let $=this.material,W=this.matrixWorld;if($===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(sW.copy(this.boundingSphere),sW.applyMatrix4(W),J.ray.intersectsSphere(sW)===!1)return;if(aY.copy(W).invert(),iW.copy(J.ray).applyMatrix4(aY),this.boundingBox!==null){if(iW.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,iW)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new O9,Q=this.geometry.attributes.skinWeight;for(let $=0,W=Q.count;$<W;$++){J.fromBufferAttribute(Q,$);let Z=1/J.manhattanLength();if(Z!==1/0)J.multiplyScalar(Z);else J.set(1,0,0,0);Q.setXYZW($,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else S0("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let $=this.skeleton,W=this.geometry;if(sY.fromBufferAttribute(W.attributes.skinIndex,J),iY.fromBufferAttribute(W.attributes.skinWeight,J),Q.isVector4)pJ.copy(Q),Q.set(0,0,0,0);else pJ.set(Q.x,Q.y,Q.z,1),Q.set(0,0,0);pJ.applyMatrix4(this.bindMatrix);for(let Z=0;Z<4;Z++){let K=iY.getComponent(Z);if(K!==0){let Y=sY.getComponent(Z);oY.multiplyMatrices($.bones[Y].matrixWorld,$.boneInverses[Y]),Q.addScaledVector(FG.copy(pJ).applyMatrix4(oY),K)}}if(Q.isVector4)Q.w=pJ.w;return Q.applyMatrix4(this.bindMatrixInverse)}}class HQ extends L9{constructor(){super();this.isBone=!0,this.type="Bone"}}class UQ extends k9{constructor(J=null,Q=1,$=1,W,Z,K,Y,X,H=1003,U=1003,G,N){super(null,K,Y,X,H,U,W,Z,G,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var rY=new p0,qG=new p0;class GQ{constructor(J=[],Q=[]){this.uuid=t8(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){S0("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let $=0,W=this.bones.length;$<W;$++)this.boneInverses.push(new p0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let $=new p0;if(this.bones[J])$.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push($)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($)$.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($){if($.parent&&$.parent.isBone)$.matrix.copy($.parent.matrixWorld).invert(),$.matrix.multiply($.matrixWorld);else $.matrix.copy($.matrixWorld);$.matrix.decompose($.position,$.quaternion,$.scale)}}}update(){let J=this.bones,Q=this.boneInverses,$=this.boneMatrices,W=this.boneTexture;for(let Z=0,K=J.length;Z<K;Z++){let Y=J[Z]?J[Z].matrixWorld:qG;rY.multiplyMatrices(Y,Q[Z]),rY.toArray($,Z*16)}if(W!==null)W.needsUpdate=!0}clone(){return new GQ(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let $=new UQ(Q,J,J,1023,1015);return $.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=$,this}getBoneByName(J){for(let Q=0,$=this.bones.length;Q<$;Q++){let W=this.bones[Q];if(W.name===J)return W}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let $=0,W=J.bones.length;$<W;$++){let Z=J.bones[$],K=Q[Z];if(K===void 0)S0("Skeleton: No bone found with UUID:",Z),K=new HQ;this.bones.push(K),this.boneInverses.push(new p0().fromArray(J.boneInverses[$]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,$=this.boneInverses;for(let W=0,Z=Q.length;W<Z;W++){let K=Q[W];J.bones.push(K.uuid);let Y=$[W];J.boneInverses.push(Y.toArray())}return J}}class m7 extends S9{constructor(J,Q,$,W=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var i6=new p0,tY=new p0,U$=[],eY=new M8,OG=new p0,mJ=new n9,lJ=new j8;class g$ extends n9{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new m7(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<$;W++)this.setMatrixAt(W,OG)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new M8;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,i6),eY.copy(J.boundingBox).applyMatrix4(i6),this.boundingBox.union(eY)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new j8;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,i6),lJ.copy(J.boundingSphere).applyMatrix4(i6),this.boundingSphere.union(lJ)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,Z=$.length+1,K=J*Z+1;for(let Y=0;Y<$.length;Y++)$[Y]=W[K+Y]}raycast(J,Q){let $=this.matrixWorld,W=this.count;if(mJ.geometry=this.geometry,mJ.material=this.material,mJ.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(lJ.copy(this.boundingSphere),lJ.applyMatrix4($),J.ray.intersectsSphere(lJ)===!1)return;for(let Z=0;Z<W;Z++){this.getMatrixAt(Z,i6),tY.multiplyMatrices($,i6),mJ.matrixWorld=tY,mJ.raycast(J,U$);for(let K=0,Y=U$.length;K<Y;K++){let X=U$[K];X.instanceId=Z,X.object=this,Q.push(X)}U$.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new m7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,W=$.length+1;if(this.morphTexture===null)this.morphTexture=new UQ(new Float32Array(W*this.count),W,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let H=0;H<$.length;H++)K+=$[H];let Y=this.geometry.morphTargetsRelative?1:1-K,X=W*J;return Z[X]=Y,Z.set($,X+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var X6=new j8,RG=new H0(0.5,0.5),G$=new S;class G6{constructor(J=new h8,Q=new h8,$=new h8,W=new h8,Z=new h8,K=new h8){this.planes=[J,Q,$,W,Z,K]}set(J,Q,$,W,Z,K){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(W),Y[4].copy(Z),Y[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,Z=J.elements,K=Z[0],Y=Z[1],X=Z[2],H=Z[3],U=Z[4],G=Z[5],N=Z[6],E=Z[7],F=Z[8],q=Z[9],V=Z[10],O=Z[11],R=Z[12],B=Z[13],M=Z[14],D=Z[15];if(W[0].setComponents(H-K,E-U,O-F,D-R).normalize(),W[1].setComponents(H+K,E+U,O+F,D+R).normalize(),W[2].setComponents(H+Y,E+G,O+q,D+B).normalize(),W[3].setComponents(H-Y,E-G,O-q,D-B).normalize(),$)W[4].setComponents(X,N,V,M).normalize(),W[5].setComponents(H-X,E-N,O-V,D-M).normalize();else if(W[4].setComponents(H-X,E-N,O-V,D-M).normalize(),Q===2000)W[5].setComponents(H+X,E+N,O+V,D+M).normalize();else if(Q===2001)W[5].setComponents(X,N,V,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();X6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();X6.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(X6)}intersectsSprite(J){X6.center.set(0,0,0);let Q=RG.distanceTo(J.center);return X6.radius=0.7071067811865476+Q,X6.applyMatrix4(J.matrixWorld),this.intersectsSphere(X6)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(G$.x=W.normal.x>0?J.max.x:J.min.x,G$.y=W.normal.y>0?J.max.y:J.min.y,G$.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(G$)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var JX=new p0;class p${constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let W=0;W<Q.length;W++){let Z=Q[W];if(JX.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[W]===void 0)$[W]=new G6;$[W].setFromProjectionMatrix(JX,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let W=0;W<J._count;W++){if(Q[W]===void 0)Q[W]=new G6;Q[W].copy($[W])}return this._count=J._count,this}clone(){return new p$().copy(this)}}class EQ extends B8{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new f0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var D$=new S,M$=new S,QX=new p0,dJ=new V6,E$=new j8,oW=new S,$X=new S;class qJ extends L9{constructor(J=new N9,Q=new EQ){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let W=1,Z=Q.count;W<Z;W++)D$.fromBufferAttribute(Q,W-1),M$.fromBufferAttribute(Q,W),$[W]=$[W-1],$[W]+=D$.distanceTo(M$);J.setAttribute("lineDistance",new e0($,1))}else S0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Line.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(E$.copy($.boundingSphere),E$.applyMatrix4(W),E$.radius+=Z,J.ray.intersectsSphere(E$)===!1)return;QX.copy(W).invert(),dJ.copy(J.ray).applyMatrix4(QX);let Y=Z/((this.scale.x+this.scale.y+this.scale.z)/3),X=Y*Y,H=this.isLineSegments?2:1,U=$.index,N=$.attributes.position;if(U!==null){let E=Math.max(0,K.start),F=Math.min(U.count,K.start+K.count);for(let q=E,V=F-1;q<V;q+=H){let O=U.getX(q),R=U.getX(q+1),B=N$(this,J,dJ,X,O,R,q);if(B)Q.push(B)}if(this.isLineLoop){let q=U.getX(F-1),V=U.getX(E),O=N$(this,J,dJ,X,q,V,F-1);if(O)Q.push(O)}}else{let E=Math.max(0,K.start),F=Math.min(N.count,K.start+K.count);for(let q=E,V=F-1;q<V;q+=H){let O=N$(this,J,dJ,X,q,q+1,q);if(O)Q.push(O)}if(this.isLineLoop){let q=N$(this,J,dJ,X,F-1,E,F-1);if(q)Q.push(q)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let Y=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}}function N$(J,Q,$,W,Z,K,Y){let X=J.geometry.attributes.position;if(D$.fromBufferAttribute(X,Z),M$.fromBufferAttribute(X,K),$.distanceSqToSegment(D$,M$,oW,$X)>W)return;oW.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(oW);if(U<Q.near||U>Q.far)return;return{distance:U,point:$X.clone().applyMatrix4(J.matrixWorld),index:Y,face:null,faceIndex:null,barycoord:null,object:J}}var WX=new S,ZX=new S;class m$ extends qJ{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let W=0,Z=Q.count;W<Z;W+=2)WX.fromBufferAttribute(Q,W),ZX.fromBufferAttribute(Q,W+1),$[W]=W===0?0:$[W-1],$[W+1]=$[W]+WX.distanceTo(ZX);J.setAttribute("lineDistance",new e0($,1))}else S0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class l$ extends qJ{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class e8 extends B8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new f0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var KX=new p0,QZ=new V6,F$=new j8,q$=new S;class G7 extends L9{constructor(J=new N9,Q=new e8){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Points.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(F$.copy($.boundingSphere),F$.applyMatrix4(W),F$.radius+=Z,J.ray.intersectsSphere(F$)===!1)return;KX.copy(W).invert(),QZ.copy(J.ray).applyMatrix4(KX);let Y=Z/((this.scale.x+this.scale.y+this.scale.z)/3),X=Y*Y,H=$.index,G=$.attributes.position;if(H!==null){let N=Math.max(0,K.start),E=Math.min(H.count,K.start+K.count);for(let F=N,q=E;F<q;F++){let V=H.getX(F);q$.fromBufferAttribute(G,V),YX(q$,V,X,W,J,Q,this)}}else{let N=Math.max(0,K.start),E=Math.min(G.count,K.start+K.count);for(let F=N,q=E;F<q;F++)q$.fromBufferAttribute(G,F),YX(q$,F,X,W,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let Y=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}}function YX(J,Q,$,W,Z,K,Y){let X=QZ.distanceSqToPoint(J);if(X<$){let H=new S;QZ.closestPointToPoint(J,H),H.applyMatrix4(W);let U=Z.ray.origin.distanceTo(H);if(U<Z.near||U>Z.far)return;K.push({distance:U,distanceToRay:Math.sqrt(X),point:H,index:Q,face:null,faceIndex:null,barycoord:null,object:Y})}}class d$ extends k9{constructor(J=[],Q=301,$,W,Z,K,Y,X,H,U){super(J,Q,$,W,Z,K,Y,X,H,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class OJ extends k9{constructor(J,Q,$,W,Z,K,Y,X,H){super(J,Q,$,W,Z,K,Y,X,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class u7 extends k9{constructor(J,Q,$=1014,W,Z,K,Y=1003,X=1003,H,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:G};super(N,W,Z,K,Y,X,U,$,H);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new ZQ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class u$ extends u7{constructor(J,Q=1014,$=301,W,Z,K=1003,Y=1003,X,H=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Q,$,W,Z,K,Y,X,H);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class c$ extends k9{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class c7 extends N9{constructor(J=1,Q=1,$=1,W=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:Z,depthSegments:K};let Y=this;W=Math.floor(W),Z=Math.floor(Z),K=Math.floor(K);let X=[],H=[],U=[],G=[],N=0,E=0;F("z","y","x",-1,-1,$,Q,J,K,Z,0),F("z","y","x",1,-1,$,Q,-J,K,Z,1),F("x","z","y",1,1,J,$,Q,W,K,2),F("x","z","y",1,-1,J,$,-Q,W,K,3),F("x","y","z",1,-1,J,Q,$,W,Z,4),F("x","y","z",-1,-1,J,Q,-$,W,Z,5),this.setIndex(X),this.setAttribute("position",new e0(H,3)),this.setAttribute("normal",new e0(U,3)),this.setAttribute("uv",new e0(G,2));function F(q,V,O,R,B,M,D,P,k,L,C){let A=M/k,y=D/L,w=M/2,h=D/2,u=P/2,T=k+1,m=L+1,s=0,b=0,Z0=new S;for(let n=0;n<m;n++){let t=n*y-h;for(let K0=0;K0<T;K0++){let A0=K0*A-w;Z0[q]=A0*R,Z0[V]=t*B,Z0[O]=u,H.push(Z0.x,Z0.y,Z0.z),Z0[q]=0,Z0[V]=0,Z0[O]=P>0?1:-1,U.push(Z0.x,Z0.y,Z0.z),G.push(K0/k),G.push(1-n/L),s+=1}}for(let n=0;n<L;n++)for(let t=0;t<k;t++){let K0=N+t+T*n,A0=N+t+T*(n+1),a=N+(t+1)+T*(n+1),W0=N+(t+1)+T*n;X.push(K0,A0,W0),X.push(A0,a,W0),b+=6}Y.addGroup(E,b,C),E+=b,N+=s}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new c7(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class D6 extends N9{constructor(J=1,Q=32,$=0,W=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:W},Q=Math.max(3,Q);let Z=[],K=[],Y=[],X=[],H=new S,U=new H0;K.push(0,0,0),Y.push(0,0,1),X.push(0.5,0.5);for(let G=0,N=3;G<=Q;G++,N+=3){let E=$+G/Q*W;H.x=J*Math.cos(E),H.y=J*Math.sin(E),K.push(H.x,H.y,H.z),Y.push(0,0,1),U.x=(K[N]/J+1)/2,U.y=(K[N+1]/J+1)/2,X.push(U.x,U.y)}for(let G=1;G<=Q;G++)Z.push(G,G+1,0);this.setIndex(Z),this.setAttribute("position",new e0(K,3)),this.setAttribute("normal",new e0(Y,3)),this.setAttribute("uv",new e0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new D6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class M6 extends N9{constructor(J=1,Q=1,$=1,W=32,Z=1,K=!1,Y=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:W,heightSegments:Z,openEnded:K,thetaStart:Y,thetaLength:X};let H=this;W=Math.floor(W),Z=Math.floor(Z);let U=[],G=[],N=[],E=[],F=0,q=[],V=$/2,O=0;if(R(),K===!1){if(J>0)B(!0);if(Q>0)B(!1)}this.setIndex(U),this.setAttribute("position",new e0(G,3)),this.setAttribute("normal",new e0(N,3)),this.setAttribute("uv",new e0(E,2));function R(){let M=new S,D=new S,P=0,k=(Q-J)/$;for(let L=0;L<=Z;L++){let C=[],A=L/Z,y=A*(Q-J)+J;for(let w=0;w<=W;w++){let h=w/W,u=h*X+Y,T=Math.sin(u),m=Math.cos(u);D.x=y*T,D.y=-A*$+V,D.z=y*m,G.push(D.x,D.y,D.z),M.set(T,k,m).normalize(),N.push(M.x,M.y,M.z),E.push(h,1-A),C.push(F++)}q.push(C)}for(let L=0;L<W;L++)for(let C=0;C<Z;C++){let A=q[C][L],y=q[C+1][L],w=q[C+1][L+1],h=q[C][L+1];if(J>0||C!==0)U.push(A,y,h),P+=3;if(Q>0||C!==Z-1)U.push(y,w,h),P+=3}H.addGroup(O,P,0),O+=P}function B(M){let D=F,P=new H0,k=new S,L=0,C=M===!0?J:Q,A=M===!0?1:-1;for(let w=1;w<=W;w++)G.push(0,V*A,0),N.push(0,A,0),E.push(0.5,0.5),F++;let y=F;for(let w=0;w<=W;w++){let u=w/W*X+Y,T=Math.cos(u),m=Math.sin(u);k.x=C*m,k.y=V*A,k.z=C*T,G.push(k.x,k.y,k.z),N.push(0,A,0),P.x=T*0.5+0.5,P.y=m*0.5*A+0.5,E.push(P.x,P.y),F++}for(let w=0;w<W;w++){let h=D+w,u=y+w;if(M===!0)U.push(u,u+1,h);else U.push(u+1,u,h);L+=3}H.addGroup(O,L,M===!0?1:2),O+=L}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M6(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class g8{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){S0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,W=this.getPoint(0),Z=0;Q.push(0);for(let K=1;K<=J;K++)$=this.getPoint(K/J),Z+=$.distanceTo(W),Q.push(Z),W=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),W=0,Z=$.length,K;if(Q)K=Q;else K=J*$[Z-1];let Y=0,X=Z-1,H;while(Y<=X)if(W=Math.floor(Y+(X-Y)/2),H=$[W]-K,H<0)Y=W+1;else if(H>0)X=W-1;else{X=W;break}if(W=X,$[W]===K)return W/(Z-1);let U=$[W],N=$[W+1]-U,E=(K-U)/N;return(W+E)/(Z-1)}getTangent(J,Q){let W=J-0.0001,Z=J+0.0001;if(W<0)W=0;if(Z>1)Z=1;let K=this.getPoint(W),Y=this.getPoint(Z),X=Q||(K.isVector2?new H0:new S);return X.copy(Y).sub(K).normalize(),X}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new S,W=[],Z=[],K=[],Y=new S,X=new p0;for(let E=0;E<=J;E++){let F=E/J;W[E]=this.getTangentAt(F,new S)}Z[0]=new S,K[0]=new S;let H=Number.MAX_VALUE,U=Math.abs(W[0].x),G=Math.abs(W[0].y),N=Math.abs(W[0].z);if(U<=H)H=U,$.set(1,0,0);if(G<=H)H=G,$.set(0,1,0);if(N<=H)$.set(0,0,1);Y.crossVectors(W[0],$).normalize(),Z[0].crossVectors(W[0],Y),K[0].crossVectors(W[0],Z[0]);for(let E=1;E<=J;E++){if(Z[E]=Z[E-1].clone(),K[E]=K[E-1].clone(),Y.crossVectors(W[E-1],W[E]),Y.length()>Number.EPSILON){Y.normalize();let F=Math.acos(s0(W[E-1].dot(W[E]),-1,1));Z[E].applyMatrix4(X.makeRotationAxis(Y,F))}K[E].crossVectors(W[E],Z[E])}if(Q===!0){let E=Math.acos(s0(Z[0].dot(Z[J]),-1,1));if(E/=J,W[0].dot(Y.crossVectors(Z[0],Z[J]))>0)E=-E;for(let F=1;F<=J;F++)Z[F].applyMatrix4(X.makeRotationAxis(W[F],E*F)),K[F].crossVectors(W[F],Z[F])}return{tangents:W,normals:Z,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class NQ extends g8{constructor(J=0,Q=0,$=1,W=1,Z=0,K=Math.PI*2,Y=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=W,this.aStartAngle=Z,this.aEndAngle=K,this.aClockwise=Y,this.aRotation=X}getPoint(J,Q=new H0){let $=Q,W=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,K=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=W;while(Z>W)Z-=W;if(Z<Number.EPSILON)if(K)Z=0;else Z=W;if(this.aClockwise===!0&&!K)if(Z===W)Z=-W;else Z=Z-W;let Y=this.aStartAngle+J*Z,X=this.aX+this.xRadius*Math.cos(Y),H=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),N=X-this.aX,E=H-this.aY;X=N*U-E*G+this.aX,H=N*G+E*U+this.aY}return $.set(X,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class OK extends NQ{constructor(J,Q,$,W,Z,K){super(J,Q,$,$,W,Z,K);this.isArcCurve=!0,this.type="ArcCurve"}}function RK(){let J=0,Q=0,$=0,W=0;function Z(K,Y,X,H){J=K,Q=X,$=-3*K+3*Y-2*X-H,W=2*K-2*Y+X+H}return{initCatmullRom:function(K,Y,X,H,U){Z(Y,X,U*(X-K),U*(H-Y))},initNonuniformCatmullRom:function(K,Y,X,H,U,G,N){let E=(Y-K)/U-(X-K)/(U+G)+(X-Y)/G,F=(X-Y)/G-(H-Y)/(G+N)+(H-X)/N;E*=G,F*=G,Z(Y,X,E,F)},calc:function(K){let Y=K*K,X=Y*K;return J+Q*K+$*Y+W*X}}}var XX=new S,HX=new S,aW=new RK,rW=new RK,tW=new RK;class RJ extends g8{constructor(J=[],Q=!1,$="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=W}getPoint(J,Q=new S){let $=Q,W=this.points,Z=W.length,K=(Z-(this.closed?0:1))*J,Y=Math.floor(K),X=K-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/Z)+1)*Z;else if(X===0&&Y===Z-1)Y=Z-2,X=1;let H,U;if(this.closed||Y>0)H=W[(Y-1)%Z];else HX.subVectors(W[0],W[1]).add(W[0]),H=HX;let G=W[Y%Z],N=W[(Y+1)%Z];if(this.closed||Y+2<Z)U=W[(Y+2)%Z];else XX.subVectors(W[Z-1],W[Z-2]).add(W[Z-1]),U=XX;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,F=Math.pow(H.distanceToSquared(G),E),q=Math.pow(G.distanceToSquared(N),E),V=Math.pow(N.distanceToSquared(U),E);if(q<0.0001)q=1;if(F<0.0001)F=q;if(V<0.0001)V=q;aW.initNonuniformCatmullRom(H.x,G.x,N.x,U.x,F,q,V),rW.initNonuniformCatmullRom(H.y,G.y,N.y,U.y,F,q,V),tW.initNonuniformCatmullRom(H.z,G.z,N.z,U.z,F,q,V)}else if(this.curveType==="catmullrom")aW.initCatmullRom(H.x,G.x,N.x,U.x,this.tension),rW.initCatmullRom(H.y,G.y,N.y,U.y,this.tension),tW.initCatmullRom(H.z,G.z,N.z,U.z,this.tension);return $.set(aW.calc(X),rW.calc(X),tW.calc(X)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new S().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function UX(J,Q,$,W,Z){let K=(W-Q)*0.5,Y=(Z-$)*0.5,X=J*J,H=J*X;return(2*$-2*W+K+Y)*H+(-3*$+3*W-2*K-Y)*X+K*J+$}function LG(J,Q){let $=1-J;return $*$*Q}function VG(J,Q){return 2*(1-J)*J*Q}function DG(J,Q){return J*J*Q}function iJ(J,Q,$,W){return LG(J,Q)+VG(J,$)+DG(J,W)}function MG(J,Q){let $=1-J;return $*$*$*Q}function BG(J,Q){let $=1-J;return 3*$*$*J*Q}function _G(J,Q){return 3*(1-J)*J*J*Q}function CG(J,Q){return J*J*J*Q}function oJ(J,Q,$,W,Z){return MG(J,Q)+BG(J,$)+_G(J,W)+CG(J,Z)}class n$ extends g8{constructor(J=new H0,Q=new H0,$=new H0,W=new H0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new H0){let $=Q,W=this.v0,Z=this.v1,K=this.v2,Y=this.v3;return $.set(oJ(J,W.x,Z.x,K.x,Y.x),oJ(J,W.y,Z.y,K.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class LK extends g8{constructor(J=new S,Q=new S,$=new S,W=new S){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new S){let $=Q,W=this.v0,Z=this.v1,K=this.v2,Y=this.v3;return $.set(oJ(J,W.x,Z.x,K.x,Y.x),oJ(J,W.y,Z.y,K.y,Y.y),oJ(J,W.z,Z.z,K.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class s$ extends g8{constructor(J=new H0,Q=new H0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new H0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new H0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class VK extends g8{constructor(J=new S,Q=new S){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new S){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new S){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class i$ extends g8{constructor(J=new H0,Q=new H0,$=new H0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new H0){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(iJ(J,W.x,Z.x,K.x),iJ(J,W.y,Z.y,K.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class o$ extends g8{constructor(J=new S,Q=new S,$=new S){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new S){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(iJ(J,W.x,Z.x,K.x),iJ(J,W.y,Z.y,K.y),iJ(J,W.z,Z.z,K.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class a$ extends g8{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new H0){let $=Q,W=this.points,Z=(W.length-1)*J,K=Math.floor(Z),Y=Z-K,X=W[K===0?K:K-1],H=W[K],U=W[K>W.length-2?W.length-1:K+1],G=W[K>W.length-3?W.length-1:K+2];return $.set(UX(Y,X.x,H.x,U.x,G.x),UX(Y,X.y,H.y,U.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new H0().fromArray(W))}return this}}var $Z=Object.freeze({__proto__:null,ArcCurve:OK,CatmullRomCurve3:RJ,CubicBezierCurve:n$,CubicBezierCurve3:LK,EllipseCurve:NQ,LineCurve:s$,LineCurve3:VK,QuadraticBezierCurve:i$,QuadraticBezierCurve3:o$,SplineCurve:a$});class DK extends g8{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $Z[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),W=this.getCurveLengths(),Z=0;while(Z<W.length){if(W[Z]>=$){let K=W[Z]-$,Y=this.curves[Z],X=Y.getLength(),H=X===0?0:1-K/X;return Y.getPointAt(H,Q)}Z++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,W=this.curves.length;$<W;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let W=0,Z=this.curves;W<Z.length;W++){let K=Z[W],Y=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,X=K.getPoints(Y);for(let H=0;H<X.length;H++){let U=X[H];if($&&$.equals(U))continue;Q.push(U),$=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let W=J.curves[Q];this.curves.push(W.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let W=this.curves[Q];J.curves.push(W.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let W=J.curves[Q];this.curves.push(new $Z[W.type]().fromJSON(W))}return this.cacheLengths=null,this}}class B$ extends DK{constructor(J){super();if(this.type="Path",this.currentPoint=new H0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new s$(this.currentPoint.clone(),new H0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,W){let Z=new i$(this.currentPoint.clone(),new H0(J,Q),new H0($,W));return this.curves.push(Z),this.currentPoint.set($,W),this}bezierCurveTo(J,Q,$,W,Z,K){let Y=new n$(this.currentPoint.clone(),new H0(J,Q),new H0($,W),new H0(Z,K));return this.curves.push(Y),this.currentPoint.set(Z,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new a$(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,W,Z,K){let Y=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+Y,Q+X,$,W,Z,K),this}absarc(J,Q,$,W,Z,K){return this.absellipse(J,Q,$,$,W,Z,K),this}ellipse(J,Q,$,W,Z,K,Y,X){let H=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+H,Q+U,$,W,Z,K,Y,X),this}absellipse(J,Q,$,W,Z,K,Y,X){let H=new NQ(J,Q,$,W,Z,K,Y,X);if(this.curves.length>0){let G=H.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(H);let U=H.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class B6 extends B${constructor(J){super(J);this.uuid=t8(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,W=this.holes.length;$<W;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let W=J.holes[Q];this.holes.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let W=this.holes[Q];J.holes.push(W.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let W=J.holes[Q];this.holes.push(new B$().fromJSON(W))}return this}}function zG(J,Q,$=2){let W=Q&&Q.length,Z=W?Q[0]*$:J.length,K=CH(J,0,Z,$,!0),Y=[];if(!K||K.next===K.prev)return Y;let X,H,U;if(W)K=TG(J,Q,K,$);if(J.length>80*$){X=J[0],H=J[1];let G=X,N=H;for(let E=$;E<Z;E+=$){let F=J[E],q=J[E+1];if(F<X)X=F;if(q<H)H=q;if(F>G)G=F;if(q>N)N=q}U=Math.max(G-X,N-H),U=U!==0?32767/U:0}return rJ(K,Y,$,X,H,U,0),Y}function CH(J,Q,$,W,Z){let K;if(Z===pG(J,Q,$,W)>0)for(let Y=Q;Y<$;Y+=W)K=GX(Y/W|0,J[Y],J[Y+1],K);else for(let Y=$-W;Y>=Q;Y-=W)K=GX(Y/W|0,J[Y],J[Y+1],K);if(K&&$J(K,K.next))eJ(K),K=K.next;return K}function E6(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,W;do if(W=!1,!$.steiner&&($J($,$.next)||P9($.prev,$,$.next)===0)){if(eJ($),$=Q=$.prev,$===$.next)break;W=!0}else $=$.next;while(W||$!==Q);return Q}function rJ(J,Q,$,W,Z,K,Y){if(!J)return;if(!Y&&K)yG(J,W,Z,K);let X=J;while(J.prev!==J.next){let{prev:H,next:U}=J;if(K?kG(J,W,Z,K):PG(J)){Q.push(H.i,J.i,U.i),eJ(J),J=U.next,X=U.next;continue}if(J=U,J===X){if(!Y)rJ(E6(J),Q,$,W,Z,K,1);else if(Y===1)J=IG(E6(J),Q),rJ(J,Q,$,W,Z,K,2);else if(Y===2)AG(J,Q,$,W,Z,K);break}}}function PG(J){let Q=J.prev,$=J,W=J.next;if(P9(Q,$,W)>=0)return!1;let Z=Q.x,K=$.x,Y=W.x,X=Q.y,H=$.y,U=W.y,G=Math.min(Z,K,Y),N=Math.min(X,H,U),E=Math.max(Z,K,Y),F=Math.max(X,H,U),q=W.next;while(q!==Q){if(q.x>=G&&q.x<=E&&q.y>=N&&q.y<=F&&uJ(Z,X,K,H,Y,U,q.x,q.y)&&P9(q.prev,q,q.next)>=0)return!1;q=q.next}return!0}function kG(J,Q,$,W){let Z=J.prev,K=J,Y=J.next;if(P9(Z,K,Y)>=0)return!1;let X=Z.x,H=K.x,U=Y.x,G=Z.y,N=K.y,E=Y.y,F=Math.min(X,H,U),q=Math.min(G,N,E),V=Math.max(X,H,U),O=Math.max(G,N,E),R=WZ(F,q,Q,$,W),B=WZ(V,O,Q,$,W),M=J.prevZ,D=J.nextZ;while(M&&M.z>=R&&D&&D.z<=B){if(M.x>=F&&M.x<=V&&M.y>=q&&M.y<=O&&M!==Z&&M!==Y&&uJ(X,G,H,N,U,E,M.x,M.y)&&P9(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,D.x>=F&&D.x<=V&&D.y>=q&&D.y<=O&&D!==Z&&D!==Y&&uJ(X,G,H,N,U,E,D.x,D.y)&&P9(D.prev,D,D.next)>=0)return!1;D=D.nextZ}while(M&&M.z>=R){if(M.x>=F&&M.x<=V&&M.y>=q&&M.y<=O&&M!==Z&&M!==Y&&uJ(X,G,H,N,U,E,M.x,M.y)&&P9(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(D&&D.z<=B){if(D.x>=F&&D.x<=V&&D.y>=q&&D.y<=O&&D!==Z&&D!==Y&&uJ(X,G,H,N,U,E,D.x,D.y)&&P9(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function IG(J,Q){let $=J;do{let W=$.prev,Z=$.next.next;if(!$J(W,Z)&&PH(W,$,$.next,Z)&&tJ(W,Z)&&tJ(Z,W))Q.push(W.i,$.i,Z.i),eJ($),eJ($.next),$=J=Z;$=$.next}while($!==J);return E6($)}function AG(J,Q,$,W,Z,K){let Y=J;do{let X=Y.next.next;while(X!==Y.prev){if(Y.i!==X.i&&bG(Y,X)){let H=kH(Y,X);Y=E6(Y,Y.next),H=E6(H,H.next),rJ(Y,Q,$,W,Z,K,0),rJ(H,Q,$,W,Z,K,0);return}X=X.next}Y=Y.next}while(Y!==J)}function TG(J,Q,$,W){let Z=[];for(let K=0,Y=Q.length;K<Y;K++){let X=Q[K]*W,H=K<Y-1?Q[K+1]*W:J.length,U=CH(J,X,H,W,!1);if(U===U.next)U.steiner=!0;Z.push(hG(U))}Z.sort(wG);for(let K=0;K<Z.length;K++)$=SG(Z[K],$);return $}function wG(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let W=(J.next.y-J.y)/(J.next.x-J.x),Z=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=W-Z}}return $}function SG(J,Q){let $=jG(J,Q);if(!$)return Q;let W=kH($,J);return E6(W,W.next),E6($,$.next)}function jG(J,Q){let $=Q,W=J.x,Z=J.y,K=-1/0,Y;if($J(J,$))return $;do{if($J(J,$.next))return $.next;else if(Z<=$.y&&Z>=$.next.y&&$.next.y!==$.y){let N=$.x+(Z-$.y)*($.next.x-$.x)/($.next.y-$.y);if(N<=W&&N>K){if(K=N,Y=$.x<$.next.x?$:$.next,N===W)return Y}}$=$.next}while($!==Q);if(!Y)return null;let X=Y,H=Y.x,U=Y.y,G=1/0;$=Y;do{if(W>=$.x&&$.x>=H&&W!==$.x&&zH(Z<U?W:K,Z,H,U,Z<U?K:W,Z,$.x,$.y)){let N=Math.abs(Z-$.y)/(W-$.x);if(tJ($,J)&&(N<G||N===G&&($.x>Y.x||$.x===Y.x&&vG(Y,$))))Y=$,G=N}$=$.next}while($!==X);return Y}function vG(J,Q){return P9(J.prev,J,Q.prev)<0&&P9(Q.next,J,J.next)<0}function yG(J,Q,$,W){let Z=J;do{if(Z.z===0)Z.z=WZ(Z.x,Z.y,Q,$,W);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==J);Z.prevZ.nextZ=null,Z.prevZ=null,fG(Z)}function fG(J){let Q,$=1;do{let W=J,Z;J=null;let K=null;Q=0;while(W){Q++;let Y=W,X=0;for(let U=0;U<$;U++)if(X++,Y=Y.nextZ,!Y)break;let H=$;while(X>0||H>0&&Y){if(X!==0&&(H===0||!Y||W.z<=Y.z))Z=W,W=W.nextZ,X--;else Z=Y,Y=Y.nextZ,H--;if(K)K.nextZ=Z;else J=Z;Z.prevZ=K,K=Z}W=Y}K.nextZ=null,$*=2}while(Q>1);return J}function WZ(J,Q,$,W,Z){return J=(J-$)*Z|0,Q=(Q-W)*Z|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function hG(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function zH(J,Q,$,W,Z,K,Y,X){return(Z-Y)*(Q-X)>=(J-Y)*(K-X)&&(J-Y)*(W-X)>=($-Y)*(Q-X)&&($-Y)*(K-X)>=(Z-Y)*(W-X)}function uJ(J,Q,$,W,Z,K,Y,X){return!(J===Y&&Q===X)&&zH(J,Q,$,W,Z,K,Y,X)}function bG(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!xG(J,Q)&&(tJ(J,Q)&&tJ(Q,J)&&gG(J,Q)&&(P9(J.prev,J,Q.prev)||P9(J,Q.prev,Q))||$J(J,Q)&&P9(J.prev,J,J.next)>0&&P9(Q.prev,Q,Q.next)>0)}function P9(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function $J(J,Q){return J.x===Q.x&&J.y===Q.y}function PH(J,Q,$,W){let Z=R$(P9(J,Q,$)),K=R$(P9(J,Q,W)),Y=R$(P9($,W,J)),X=R$(P9($,W,Q));if(Z!==K&&Y!==X)return!0;if(Z===0&&O$(J,$,Q))return!0;if(K===0&&O$(J,W,Q))return!0;if(Y===0&&O$($,J,W))return!0;if(X===0&&O$($,Q,W))return!0;return!1}function O$(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function R$(J){return J>0?1:J<0?-1:0}function xG(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&PH($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function tJ(J,Q){return P9(J.prev,J,J.next)<0?P9(J,Q,J.next)>=0&&P9(J,J.prev,Q)>=0:P9(J,Q,J.prev)<0||P9(J,J.next,Q)<0}function gG(J,Q){let $=J,W=!1,Z=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if($.y>K!==$.next.y>K&&$.next.y!==$.y&&Z<($.next.x-$.x)*(K-$.y)/($.next.y-$.y)+$.x)W=!W;$=$.next}while($!==J);return W}function kH(J,Q){let $=ZZ(J.i,J.x,J.y),W=ZZ(Q.i,Q.x,Q.y),Z=J.next,K=Q.prev;return J.next=Q,Q.prev=J,$.next=Z,Z.prev=$,W.next=$,$.prev=W,K.next=W,W.prev=K,W}function GX(J,Q,$,W){let Z=ZZ(J,Q,$);if(!W)Z.prev=Z,Z.next=Z;else Z.next=W.next,Z.prev=W,W.next.prev=Z,W.next=Z;return Z}function eJ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function ZZ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pG(J,Q,$,W){let Z=0;for(let K=Q,Y=$-W;K<$;K+=W)Z+=(J[Y]-J[K])*(J[K+1]+J[Y+1]),Y=K;return Z}class IH{static triangulate(J,Q,$=2){return zG(J,Q,$)}}class e6{static area(J){let Q=J.length,$=0;for(let W=Q-1,Z=0;Z<Q;W=Z++)$+=J[W].x*J[Z].y-J[Z].x*J[W].y;return $*0.5}static isClockWise(J){return e6.area(J)<0}static triangulateShape(J,Q){let $=[],W=[],Z=[];EX(J),NX($,J);let K=J.length;Q.forEach(EX);for(let X=0;X<Q.length;X++)W.push(K),K+=Q[X].length,NX($,Q[X]);let Y=IH.triangulate($,W);for(let X=0;X<Y.length;X+=3)Z.push(Y.slice(X,X+3));return Z}}function EX(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function NX(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class FQ extends N9{constructor(J=[new H0(0,-0.5),new H0(0.5,0),new H0(0,0.5)],Q=12,$=0,W=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:W},Q=Math.floor(Q),W=s0(W,0,Math.PI*2);let Z=[],K=[],Y=[],X=[],H=[],U=1/Q,G=new S,N=new H0,E=new S,F=new S,q=new S,V=0,O=0;for(let R=0;R<=J.length-1;R++)switch(R){case 0:V=J[R+1].x-J[R].x,O=J[R+1].y-J[R].y,E.x=O*1,E.y=-V,E.z=O*0,q.copy(E),E.normalize(),X.push(E.x,E.y,E.z);break;case J.length-1:q.normalize(),X.push(q.x,q.y,q.z);break;default:V=J[R+1].x-J[R].x,O=J[R+1].y-J[R].y,E.x=O*1,E.y=-V,E.z=O*0,F.copy(E),E.x+=q.x,E.y+=q.y,E.z+=q.z,E.normalize(),X.push(E.x,E.y,E.z),q.copy(F)}for(let R=0;R<=Q;R++){let B=$+R*U*W,M=Math.sin(B),D=Math.cos(B);for(let P=0;P<=J.length-1;P++){G.x=J[P].x*M,G.y=J[P].y,G.z=J[P].x*D,K.push(G.x,G.y,G.z),N.x=R/Q,N.y=P/(J.length-1),Y.push(N.x,N.y);let k=X[3*P+0]*M,L=X[3*P+1],C=X[3*P+0]*D;H.push(k,L,C)}}for(let R=0;R<Q;R++)for(let B=0;B<J.length-1;B++){let M=B+R*J.length,D=M,P=M+J.length,k=M+J.length+1,L=M+1;Z.push(D,P,L),Z.push(k,L,P)}this.setIndex(Z),this.setAttribute("position",new e0(K,3)),this.setAttribute("uv",new e0(Y,2)),this.setAttribute("normal",new e0(H,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new FQ(J.points,J.segments,J.phiStart,J.phiLength)}}class p8 extends N9{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let Z=J/2,K=Q/2,Y=Math.floor($),X=Math.floor(W),H=Y+1,U=X+1,G=J/Y,N=Q/X,E=[],F=[],q=[],V=[];for(let O=0;O<U;O++){let R=O*N-K;for(let B=0;B<H;B++){let M=B*G-Z;F.push(M,-R,0),q.push(0,0,1),V.push(B/Y),V.push(1-O/X)}}for(let O=0;O<X;O++)for(let R=0;R<Y;R++){let B=R+H*O,M=R+H*(O+1),D=R+1+H*(O+1),P=R+1+H*O;E.push(B,M,P),E.push(M,D,P)}this.setIndex(E),this.setAttribute("position",new e0(F,3)),this.setAttribute("normal",new e0(q,3)),this.setAttribute("uv",new e0(V,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new p8(J.width,J.height,J.widthSegments,J.heightSegments)}}class _6 extends N9{constructor(J=new B6([new H0(0,0.5),new H0(-0.5,-0.5),new H0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],W=[],Z=[],K=[],Y=0,X=0;if(Array.isArray(J)===!1)H(J);else for(let U=0;U<J.length;U++)H(J[U]),this.addGroup(Y,X,U),Y+=X,X=0;this.setIndex($),this.setAttribute("position",new e0(W,3)),this.setAttribute("normal",new e0(Z,3)),this.setAttribute("uv",new e0(K,2));function H(U){let G=W.length/3,N=U.extractPoints(Q),E=N.shape,F=N.holes;if(e6.isClockWise(E)===!1)E=E.reverse();for(let V=0,O=F.length;V<O;V++){let R=F[V];if(e6.isClockWise(R)===!0)F[V]=R.reverse()}let q=e6.triangulateShape(E,F);for(let V=0,O=F.length;V<O;V++){let R=F[V];E=E.concat(R)}for(let V=0,O=E.length;V<O;V++){let R=E[V];W.push(R.x,R.y,0),Z.push(0,0,1),K.push(R.x,R.y)}for(let V=0,O=q.length;V<O;V++){let R=q[V],B=R[0]+G,M=R[1]+G,D=R[2]+G;$.push(B,M,D),X+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return mG(Q,J)}static fromJSON(J,Q){let $=[];for(let W=0,Z=J.shapes.length;W<Z;W++){let K=Q[J.shapes[W]];$.push(K)}return new _6($,J.curveSegments)}}function mG(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let Z=J[$];Q.shapes.push(Z.uuid)}else Q.shapes.push(J.uuid);return Q}class qQ extends N9{constructor(J=1,Q=32,$=16,W=0,Z=Math.PI*2,K=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:Z,thetaStart:K,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let X=Math.min(K+Y,Math.PI),H=0,U=[],G=new S,N=new S,E=[],F=[],q=[],V=[];for(let O=0;O<=$;O++){let R=[],B=O/$,M=K+B*Y,D=J*Math.cos(M),P=Math.sqrt(J*J-D*D),k=0;if(O===0&&K===0)k=0.5/Q;else if(O===$&&X===Math.PI)k=-0.5/Q;for(let L=0;L<=Q;L++){let C=L/Q,A=W+C*Z;G.x=-P*Math.cos(A),G.y=D,G.z=P*Math.sin(A),F.push(G.x,G.y,G.z),N.copy(G).normalize(),q.push(N.x,N.y,N.z),V.push(C+k,1-B),R.push(H++)}U.push(R)}for(let O=0;O<$;O++)for(let R=0;R<Q;R++){let B=U[O][R+1],M=U[O][R],D=U[O+1][R],P=U[O+1][R+1];if(O!==0||K>0)E.push(B,M,P);if(O!==$-1||X<Math.PI)E.push(M,D,P)}this.setIndex(E),this.setAttribute("position",new e0(F,3)),this.setAttribute("normal",new e0(q,3)),this.setAttribute("uv",new e0(V,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new qQ(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class OQ extends N9{constructor(J=1,Q=0.4,$=12,W=48,Z=Math.PI*2,K=0,Y=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:W,arc:Z,thetaStart:K,thetaLength:Y},$=Math.floor($),W=Math.floor(W);let X=[],H=[],U=[],G=[],N=new S,E=new S,F=new S;for(let q=0;q<=$;q++){let V=K+q/$*Y;for(let O=0;O<=W;O++){let R=O/W*Z;E.x=(J+Q*Math.cos(V))*Math.cos(R),E.y=(J+Q*Math.cos(V))*Math.sin(R),E.z=Q*Math.sin(V),H.push(E.x,E.y,E.z),N.x=J*Math.cos(R),N.y=J*Math.sin(R),F.subVectors(E,N).normalize(),U.push(F.x,F.y,F.z),G.push(O/W),G.push(q/$)}}for(let q=1;q<=$;q++)for(let V=1;V<=W;V++){let O=(W+1)*q+V-1,R=(W+1)*(q-1)+V-1,B=(W+1)*(q-1)+V,M=(W+1)*q+V;X.push(O,R,M),X.push(R,B,M)}this.setIndex(X),this.setAttribute("position",new e0(H,3)),this.setAttribute("normal",new e0(U,3)),this.setAttribute("uv",new e0(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new OQ(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class LJ extends N9{constructor(J=new o$(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),Q=64,$=1,W=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:W,closed:Z};let K=J.computeFrenetFrames(Q,Z);this.tangents=K.tangents,this.normals=K.normals,this.binormals=K.binormals;let Y=new S,X=new S,H=new H0,U=new S,G=[],N=[],E=[],F=[];q(),this.setIndex(F),this.setAttribute("position",new e0(G,3)),this.setAttribute("normal",new e0(N,3)),this.setAttribute("uv",new e0(E,2));function q(){for(let B=0;B<Q;B++)V(B);V(Z===!1?Q:0),R(),O()}function V(B){U=J.getPointAt(B/Q,U);let M=K.normals[B],D=K.binormals[B];for(let P=0;P<=W;P++){let k=P/W*Math.PI*2,L=Math.sin(k),C=-Math.cos(k);X.x=C*M.x+L*D.x,X.y=C*M.y+L*D.y,X.z=C*M.z+L*D.z,X.normalize(),N.push(X.x,X.y,X.z),Y.x=U.x+$*X.x,Y.y=U.y+$*X.y,Y.z=U.z+$*X.z,G.push(Y.x,Y.y,Y.z)}}function O(){for(let B=1;B<=Q;B++)for(let M=1;M<=W;M++){let D=(W+1)*(B-1)+(M-1),P=(W+1)*B+(M-1),k=(W+1)*B+M,L=(W+1)*(B-1)+M;F.push(D,P,L),F.push(P,k,L)}}function R(){for(let B=0;B<=Q;B++)for(let M=0;M<=W;M++)H.x=B/Q,H.y=M/W,E.push(H.x,H.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new LJ(new $Z[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function C6(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let Z=J[$][W];if(FX(Z))if(Z.isRenderTargetTexture)S0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=Z.clone();else if(Array.isArray(Z))if(FX(Z[0])){let K=[];for(let Y=0,X=Z.length;Y<X;Y++)K[Y]=Z[Y].clone();Q[$][W]=K}else Q[$][W]=Z.slice();else Q[$][W]=Z}}return Q}function Y8(J){let Q={};for(let $=0;$<J.length;$++){let W=C6(J[$]);for(let Z in W)Q[Z]=W[Z]}return Q}function FX(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function lG(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function MK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return o0.workingColorSpace}var AH={clone:C6,merge:Y8},dG=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uG=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class J7 extends B8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dG,this.fragmentShader=uG,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=C6(J.uniforms),this.uniformsGroups=lG(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let K=this.uniforms[W].value;if(K&&K.isTexture)Q.uniforms[W]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[W]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[W]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[W]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[W]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[W]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[W]={type:"m4",value:K.toArray()};else Q.uniforms[W]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let W=J.uniforms[$];switch(this.uniforms[$]={},W.type){case"t":this.uniforms[$].value=Q[W.value]||null;break;case"c":this.uniforms[$].value=new f0().setHex(W.value);break;case"v2":this.uniforms[$].value=new H0().fromArray(W.value);break;case"v3":this.uniforms[$].value=new S().fromArray(W.value);break;case"v4":this.uniforms[$].value=new O9().fromArray(W.value);break;case"m3":this.uniforms[$].value=new m0().fromArray(W.value);break;case"m4":this.uniforms[$].value=new p0().fromArray(W.value);break;default:this.uniforms[$].value=W.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class BK extends J7{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class n7 extends B8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new f0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new f0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new b8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class _8 extends n7{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return s0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new f0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new f0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new f0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return H6('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){H6('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class _K extends B8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class CK extends B8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function g7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function cJ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}function cG(J){function Q(Z,K){return J[Z]-J[K]}let $=J.length,W=Array($);for(let Z=0;Z!==$;++Z)W[Z]=Z;return W.sort(Q),W}function qX(J,Q,$){let W=J.length,Z=new J.constructor(W);for(let K=0,Y=0;Y!==W;++K){let X=$[K]*Q;for(let H=0;H!==Q;++H)Z[Y++]=J[X+H]}return Z}function nG(J,Q,$,W){let Z=1,K=J[0];while(K!==void 0&&K[W]===void 0)K=J[Z++];if(K===void 0)return;let Y=K[W];if(Y===void 0)return;if(Array.isArray(Y))do{if(Y=K[W],Y!==void 0)Q.push(K.time),$.push(...Y);K=J[Z++]}while(K!==void 0);else if(Y.toArray!==void 0)do{if(Y=K[W],Y!==void 0)Q.push(K.time),Y.toArray($,$.length);K=J[Z++]}while(K!==void 0);else do{if(Y=K[W],Y!==void 0)Q.push(K.time),$.push(Y);K=J[Z++]}while(K!==void 0)}class A7{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],Z=Q[$-1];J:{Q:{let K;$:{W:if(!(J<W)){for(let Y=$+2;;){if(W===void 0){if(J<Z)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(Z=W,W=Q[++$],J<W)break Q}K=Q.length;break $}if(!(J>=Z)){let Y=Q[1];if(J<Y)$=2,Z=Y;for(let X=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(W=Z,Z=Q[--$-1],J>=Z)break Q}K=$,$=0;break $}break J}while($<K){let Y=$+K>>>1;if(J<Q[Y])K=Y;else $=Y+1}if(W=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,W)}return this.interpolate_($,Z,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W;for(let K=0;K!==W;++K)Q[K]=$[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class zK extends A7{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,Z=J-2,K=J+1,Y=W[Z],X=W[K];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,Y=2*Q-$;break;case 2402:Z=W.length-2,Y=Q+W[Z]-W[Z+1];break;default:Z=J,Y=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,X=2*$-Q;break;case 2402:K=1,X=$+W[1]-W[0];break;default:K=J-1,X=Q}let H=($-Q)*0.5,U=this.valueSize;this._weightPrev=H/(Q-Y),this._weightNext=H/(X-$),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,X=J*Y,H=X-Y,U=this._offsetPrev,G=this._offsetNext,N=this._weightPrev,E=this._weightNext,F=($-Q)/(W-Q),q=F*F,V=q*F,O=-N*V+2*N*q-N*F,R=(1+N)*V+(-1.5-2*N)*q+(-0.5+N)*F+1,B=(-1-E)*V+(1.5+E)*q+0.5*F,M=E*V-E*q;for(let D=0;D!==Y;++D)Z[D]=O*K[U+D]+R*K[H+D]+B*K[X+D]+M*K[G+D];return Z}}class r$ extends A7{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,X=J*Y,H=X-Y,U=($-Q)/(W-Q),G=1-U;for(let N=0;N!==Y;++N)Z[N]=K[H+N]*G+K[X+N]*U;return Z}}class PK extends A7{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class kK extends A7{interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,X=J*Y,H=X-Y,U=this.inTangents,G=this.outTangents;if(!U||!G){let F=($-Q)/(W-Q),q=1-F;for(let V=0;V!==Y;++V)Z[V]=K[H+V]*q+K[X+V]*F;return Z}let N=Y*2,E=J-1;for(let F=0;F!==Y;++F){let q=K[H+F],V=K[X+F],O=E*N+F*2,R=G[O],B=G[O+1],M=J*N+F*2,D=U[M],P=U[M+1],k=iG($,Q,R,D,W);Z[F]=TH(k,q,B,P,V)}return Z}}function TH(J,Q,$,W,Z){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*W+J*J*J*Z}function sG(J,Q,$,W,Z){let K=1-J;return 3*K*K*($-Q)+6*K*J*(W-$)+3*J*J*(Z-W)}function iG(J,Q,$,W,Z){let K=(J-Q)/(Z-Q);for(let Y=0;Y<8;Y++){let X=TH(K,Q,$,W,Z)-J;if(Math.abs(X)<0.0000000001)break;let H=sG(K,Q,$,W,Z);if(Math.abs(H)<0.0000000001)break;K=Math.max(0,Math.min(1,K-X/H))}return K}class v8{constructor(J,Q,$,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=g7(Q,this.TimeBufferType),this.values=g7($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:g7(J.times,Array),values:g7(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W;if(cJ(J.settings))$.settings={inTangents:g7(J.settings.inTangents,Array),outTangents:g7(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new PK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new r$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new zK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new kK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return S0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J;if(cJ(this.settings))OX(this.settings.inTangents,J),OX(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J;if(cJ(this.settings))RX(this.settings.inTangents,J),RX(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,W=$.length,Z=0,K=W-1;while(Z!==W&&$[Z]<J)++Z;while(K!==-1&&$[K]>Q)--K;if(++K,Z!==0||K!==W){if(Z>=K)K=Math.max(K,1),Z=K-1;let Y=this.getValueSize();this.times=$.slice(Z,K),this.values=this.values.slice(Z*Y,K*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)g0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,Z=$.length;if(Z===0)g0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let Y=0;Y!==Z;Y++){let X=$[Y];if(typeof X==="number"&&isNaN(X)){g0("KeyframeTrack: Time is not a valid number.",this,Y,X),J=!1;break}if(K!==null&&K>X){g0("KeyframeTrack: Out of order keys.",this,Y,X,K),J=!1;break}K=X}if(W!==void 0){if(y5(W))for(let Y=0,X=W.length;Y!==X;++Y){let H=W[Y];if(isNaN(H)){g0("KeyframeTrack: Value is not a valid number.",this,Y,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let Y=1;Y<Z;++Y){let X=!1,H=J[Y],U=J[Y+1];if(H!==U&&(Y!==1||H!==J[0]))if(!W){let G=Y*$,N=G-$,E=G+$;for(let F=0;F!==$;++F){let q=Q[G+F];if(q!==Q[N+F]||q!==Q[E+F]){X=!0;break}}}else X=!0;if(X){if(Y!==K){J[K]=J[Y];let G=Y*$,N=K*$;for(let E=0;E!==$;++E)Q[N+E]=Q[G+E]}++K}}if(Z>0){J[K]=J[Z];for(let Y=Z*$,X=K*$,H=0;H!==$;++H)Q[X+H]=Q[Y+H];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);if(W.createInterpolant=this.createInterpolant,cJ(this.settings))W.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return W}}function OX(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]+=Q}function RX(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]*=Q}v8.prototype.ValueTypeName="";v8.prototype.TimeBufferType=Float32Array;v8.prototype.ValueBufferType=Float32Array;v8.prototype.DefaultInterpolation=2301;class s7 extends v8{constructor(J,Q,$){super(J,Q,$)}}s7.prototype.ValueTypeName="bool";s7.prototype.ValueBufferType=Array;s7.prototype.DefaultInterpolation=2300;s7.prototype.InterpolantFactoryMethodLinear=void 0;s7.prototype.InterpolantFactoryMethodSmooth=void 0;class t$ extends v8{constructor(J,Q,$,W){super(J,Q,$,W)}}t$.prototype.ValueTypeName="color";class i7 extends v8{constructor(J,Q,$,W){super(J,Q,$,W)}}i7.prototype.ValueTypeName="number";class IK extends A7{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,X=($-Q)/(W-Q),H=J*Y;for(let U=H+Y;H!==U;H+=4)C9.slerpFlat(Z,0,K,H-Y,K,H,X);return Z}}class o7 extends v8{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new IK(this.times,this.values,this.getValueSize(),J)}}o7.prototype.ValueTypeName="quaternion";o7.prototype.InterpolantFactoryMethodSmooth=void 0;class a7 extends v8{constructor(J,Q,$){super(J,Q,$)}}a7.prototype.ValueTypeName="string";a7.prototype.ValueBufferType=Array;a7.prototype.DefaultInterpolation=2300;a7.prototype.InterpolantFactoryMethodLinear=void 0;a7.prototype.InterpolantFactoryMethodSmooth=void 0;class z6 extends v8{constructor(J,Q,$,W){super(J,Q,$,W)}}z6.prototype.ValueTypeName="vector";class WJ{constructor(J="",Q=-1,$=[],W=2500){if(this.name=J,this.tracks=$,this.duration=Q,this.blendMode=W,this.uuid=t8(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],$=J.tracks,W=1/(J.fps||1);for(let K=0,Y=$.length;K!==Y;++K)Q.push(aG($[K]).scale(W));let Z=new this(J.name,J.duration,Q,J.blendMode);return Z.uuid=J.uuid,Z.userData=JSON.parse(J.userData||"{}"),Z}static toJSON(J){let Q=[],$=J.tracks,W={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let Z=0,K=$.length;Z!==K;++Z)Q.push(v8.toJSON($[Z]));return W}static CreateFromMorphTargetSequence(J,Q,$,W){let Z=Q.length,K=[];for(let Y=0;Y<Z;Y++){let X=[],H=[];X.push((Y+Z-1)%Z,Y,(Y+1)%Z),H.push(0,1,0);let U=cG(X);if(X=qX(X,1,U),H=qX(H,1,U),!W&&X[0]===0)X.push(Z),H.push(H[0]);K.push(new i7(".morphTargetInfluences["+Q[Y].name+"]",X,H).scale(1/$))}return new this(J,-1,K)}static findByName(J,Q){let $=J;if(!Array.isArray(J)){let W=J;$=W.geometry&&W.geometry.animations||W.animations}for(let W=0;W<$.length;W++)if($[W].name===Q)return $[W];return null}static CreateClipsFromMorphTargetSequences(J,Q,$){let W={},Z=/^([\w-]*?)([\d]+)$/;for(let Y=0,X=J.length;Y<X;Y++){let H=J[Y],U=H.name.match(Z);if(U&&U.length>1){let G=U[1],N=W[G];if(!N)W[G]=N=[];N.push(H)}}let K=[];for(let Y in W)K.push(this.CreateFromMorphTargetSequence(Y,W[Y],Q,$));return K}resetDuration(){let J=this.tracks,Q=0;for(let $=0,W=J.length;$!==W;++$){let Z=this.tracks[$];Q=Math.max(Q,Z.times[Z.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let $=0;$<this.tracks.length;$++)J.push(this.tracks[$].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function oG(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return i7;case"vector":case"vector2":case"vector3":case"vector4":return z6;case"color":return t$;case"quaternion":return o7;case"bool":case"boolean":return s7;case"string":return a7}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function aG(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=oG(J.type);if(J.times===void 0){let W=[],Z=[];nG(J.keys,W,Z,"value"),J.times=W,J.values=Z}let $;if(Q.parse!==void 0)$=Q.parse(J);else $=new Q(J.name,J.times,J.values,J.interpolation);if(cJ(J.settings))$.settings={inTangents:g7(J.settings.inTangents,Float32Array),outTangents:g7(J.settings.outTangents,Float32Array)};return $}var Z7={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(LX(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(LX(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function LX(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class AK{constructor(J,Q,$){let W=this,Z=!1,K=0,Y=0,X=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(Y++,Z===!1){if(W.onStart!==void 0)W.onStart(U,K,Y)}Z=!0},this.itemEnd=function(U){if(K++,W.onProgress!==void 0)W.onProgress(U,K,Y);if(K===Y){if(Z=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),X)return X(U);return U},this.setURLModifier=function(U){return X=U,this},this.addHandler=function(U,G){return H.push(U,G),this},this.removeHandler=function(U){let G=H.indexOf(U);if(G!==-1)H.splice(G,2);return this},this.getHandler=function(U){for(let G=0,N=H.length;G<N;G+=2){let E=H[G],F=H[G+1];if(E.global)E.lastIndex=0;if(E.test(U))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var wH=new AK;class T7{constructor(J){if(this.manager=J!==void 0?J:wH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,Z){$.load(J,W,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}T7.DEFAULT_MATERIAL_NAME="__DEFAULT";var z7={};class SH extends Error{constructor(J,Q){super(J);this.response=Q}}class RQ extends T7{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=Z7.get(`file:${J}`);if(Z!==void 0){this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0);return}if(z7[J]!==void 0){z7[J].push({onLoad:Q,onProgress:$,onError:W});return}z7[J]=[],z7[J].push({onLoad:Q,onProgress:$,onError:W});let K=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),Y=this.mimeType,X=this.responseType;fetch(K).then((H)=>{if(H.status===200||H.status===0){if(H.status===0)S0("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||H.body===void 0||H.body.getReader===void 0)return H;let U=z7[J],G=H.body.getReader(),N=H.headers.get("X-File-Size")||H.headers.get("Content-Length"),E=N?parseInt(N):0,F=E!==0,q=0,V=new ReadableStream({start(O){R();function R(){G.read().then(({done:B,value:M})=>{if(B)O.close();else{q+=M.byteLength;let D=new ProgressEvent("progress",{lengthComputable:F,loaded:q,total:E});for(let P=0,k=U.length;P<k;P++){let L=U[P];if(L.onProgress)L.onProgress(D)}O.enqueue(M),R()}},(B)=>{O.error(B)})}}});return new Response(V)}else throw new SH(`fetch for "${H.url}" responded with ${H.status}: ${H.statusText}`,H)}).then((H)=>{switch(X){case"arraybuffer":return H.arrayBuffer();case"blob":return H.blob();case"document":return H.text().then((U)=>{return new DOMParser().parseFromString(U,Y)});case"json":return H.json();default:if(Y==="")return H.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(Y),N=G&&G[1]?G[1].toLowerCase():void 0,E=new TextDecoder(N);return H.arrayBuffer().then((F)=>E.decode(F))}}}).then((H)=>{Z7.add(`file:${J}`,H);let U=z7[J];delete z7[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onLoad)E.onLoad(H)}}).catch((H)=>{let U=z7[J];if(U===void 0)throw this.manager.itemError(J),H;delete z7[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onError)E.onError(H)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var o6=new WeakMap;class TK extends T7{constructor(J){super(J)}load(J,Q,$,W){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=Z7.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);else{let G=o6.get(K);if(G===void 0)G=[],o6.set(K,G);G.push({onLoad:Q,onError:W})}return K}let Y=JJ("img");function X(){if(U(),Q)Q(this);let G=o6.get(this)||[];for(let N=0;N<G.length;N++){let E=G[N];if(E.onLoad)E.onLoad(this)}o6.delete(this),Z.manager.itemEnd(J)}function H(G){if(U(),W)W(G);Z7.remove(`image:${J}`);let N=o6.get(this)||[];for(let E=0;E<N.length;E++){let F=N[E];if(F.onError)F.onError(G)}o6.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){Y.removeEventListener("load",X,!1),Y.removeEventListener("error",H,!1)}if(Y.addEventListener("load",X,!1),Y.addEventListener("error",H,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Y.crossOrigin=this.crossOrigin}return Z7.add(`image:${J}`,Y),Z.manager.itemStart(J),Y.fetchPriority=this.priority,Y.src=J,Y}}class e$ extends T7{constructor(J){super(J)}load(J,Q,$,W){let Z=new k9,K=new TK(this.manager);return K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(Y){if(Z.image=Y,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,W),Z}}class VJ extends L9{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new f0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class JW extends VJ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(L9.DEFAULT_UP),this.updateMatrix(),this.groundColor=new f0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var eW=new p0,VX=new S,DX=new S;class LQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new p0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new G6,this._frameExtents=new H0(1,1),this._viewportCount=1,this._viewports=[new O9(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;VX.setFromMatrixPosition(J.matrixWorld),Q.position.copy(VX),DX.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(DX),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,W){eW.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(eW,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=W?W.z/Z.x:1,Y=W?W.w/Z.y:1,X=W?W.x/Z.x:0,H=W?W.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+X,0,0.5*Y,0,0.5*Y+H,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+X,0,0.5*Y,0,0.5*Y+H,0,0,0.5,0.5,0,0,0,1);Q.multiply(eW)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var L$=new S,V$=new C9,W7=new S;class QW extends L9{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new p0,this.projectionMatrix=new p0,this.projectionMatrixInverse=new p0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(L$,V$,W7),W7.x===1&&W7.y===1&&W7.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(L$,V$,W7.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(L$,V$,W7),W7.x===1&&W7.y===1&&W7.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(L$,V$,W7.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var x7=new S,MX=new H0,BX=new H0;class c9 extends QW{constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=U6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(nJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return U6*2*Math.atan(Math.tan(nJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){x7.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(x7.x,x7.y).multiplyScalar(-J/x7.z),x7.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(x7.x,x7.y).multiplyScalar(-J/x7.z)}getViewSize(J,Q){return this.getViewBounds(J,MX,BX),Q.subVectors(BX,MX)}setViewOffset(J,Q,$,W,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(nJ*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,Z=-0.5*W,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:H}=K;Z+=K.offsetX*W/X,Q-=K.offsetY*$/H,W*=K.width/X,$*=K.height/H}let Y=this.filmOffset;if(Y!==0)Z+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class jH extends LQ{constructor(){super(new c9(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=U6*2*J.angle*this.focus,W=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if($!==Q.fov||W!==Q.aspect||Z!==Q.far)Q.fov=$,Q.aspect=W,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class DJ extends VJ{constructor(J,Q,$=0,W=Math.PI/3,Z=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(L9.DEFAULT_UP),this.updateMatrix(),this.target=new L9,this.distance=$,this.angle=W,this.penumbra=Z,this.decay=K,this.map=null,this.shadow=new jH}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class vH extends LQ{constructor(){super(new c9(90,1,0.5,500));this.isPointLightShadow=!0}}class MJ extends VJ{constructor(J,Q,$=0,W=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=W,this.shadow=new vH}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class BJ extends QW{constructor(J=-1,Q=1,$=1,W=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,Z=$-J,K=$+J,Y=W+Q,X=W-Q;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=H*this.view.offsetX,K=Z+H*this.view.width,Y-=U*this.view.offsetY,X=Y-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,Y,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class yH extends LQ{constructor(){super(new BJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class P6 extends VJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(L9.DEFAULT_UP),this.updateMatrix(),this.target=new L9,this.shadow=new yH}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class r7{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}var JZ=new WeakMap;class $W extends T7{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")S0("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")S0("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=Z7.get(`image-bitmap:${J}`);if(K!==void 0){if(Z.manager.itemStart(J),K.then){K.then((H)=>{if(JZ.has(K)===!0){if(W)W(JZ.get(K));Z.manager.itemError(J),Z.manager.itemEnd(J)}else{if(Q)Q(H);Z.manager.itemEnd(J)}});return}setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);return}let Y={};Y.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",Y.headers=this.requestHeader,Y.priority=this.priority,Y.cache=this.cache,Y.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let X=fetch(J,Y).then(function(H){return H.blob()}).then(function(H){return createImageBitmap(H,Object.assign({},Z.options,{colorSpaceConversion:"none"}))}).then(function(H){if(Z7.add(`image-bitmap:${J}`,H),Q)Q(H);return Z.manager.itemEnd(J),H}).catch(function(H){if(W)W(H);JZ.set(X,H),Z7.remove(`image-bitmap:${J}`),Z.manager.itemError(J),Z.manager.itemEnd(J)});Z7.add(`image-bitmap:${J}`,X),Z.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var a6=-90,r6=1;class VQ extends L9{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new c9(a6,r6,J,Q);W.layers=this.layers,this.add(W);let Z=new c9(a6,r6,J,Q);Z.layers=this.layers,this.add(Z);let K=new c9(a6,r6,J,Q);K.layers=this.layers,this.add(K);let Y=new c9(a6,r6,J,Q);Y.layers=this.layers,this.add(Y);let X=new c9(a6,r6,J,Q);X.layers=this.layers,this.add(X);let H=new c9(a6,r6,J,Q);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,Z,K,Y,X]=Q;for(let H of Q)this.remove(H);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Q)this.add(H),H.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,Y,X,H,U]=this.children,G=J.getRenderTarget(),N=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let q=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let V=!1;if(J.isWebGLRenderer===!0)V=J.state.buffers.depth.getReversed();else V=J.reversedDepthBuffer;if(J.setRenderTarget($,0,W),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,W),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,W),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,3,W),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),J.setRenderTarget($,4,W),V&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),$.texture.mipmapsAutoUpdate=q,J.setRenderTarget($,5,W),V&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(G,N,E),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class wK extends c9{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}class SK{constructor(J,Q,$){this.binding=J,this.valueSize=$;let W,Z,K;switch(Q){case"quaternion":W=this._slerp,Z=this._slerpAdditive,K=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array($*6),this._workIndex=5;break;case"string":case"bool":W=this._select,Z=this._select,K=this._setAdditiveIdentityOther,this.buffer=Array($*5);break;default:W=this._lerp,Z=this._lerpAdditive,K=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array($*5)}this._mixBufferRegion=W,this._mixBufferRegionAdditive=Z,this._setIdentity=K,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(J,Q){let $=this.buffer,W=this.valueSize,Z=J*W+W,K=this.cumulativeWeight;if(K===0){for(let Y=0;Y!==W;++Y)$[Z+Y]=$[Y];K=Q}else{K+=Q;let Y=Q/K;this._mixBufferRegion($,Z,0,Y,W)}this.cumulativeWeight=K}accumulateAdditive(J){let Q=this.buffer,$=this.valueSize,W=$*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(Q,W,0,J,$),this.cumulativeWeightAdditive+=J}apply(J){let Q=this.valueSize,$=this.buffer,W=J*Q+Q,Z=this.cumulativeWeight,K=this.cumulativeWeightAdditive,Y=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,Z<1){let X=Q*this._origIndex;this._mixBufferRegion($,W,X,1-Z,Q)}if(K>0)this._mixBufferRegionAdditive($,W,this._addIndex*Q,1,Q);for(let X=Q,H=Q+Q;X!==H;++X)if($[X]!==$[X+Q]){Y.setValue($,W);break}}saveOriginalState(){let J=this.binding,Q=this.buffer,$=this.valueSize,W=$*this._origIndex;J.getValue(Q,W);for(let Z=$,K=W;Z!==K;++Z)Q[Z]=Q[W+Z%$];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let J=this.valueSize*3;this.binding.setValue(this.buffer,J)}_setAdditiveIdentityNumeric(){let J=this._addIndex*this.valueSize,Q=J+this.valueSize;for(let $=J;$<Q;$++)this.buffer[$]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let J=this._origIndex*this.valueSize,Q=this._addIndex*this.valueSize;for(let $=0;$<this.valueSize;$++)this.buffer[Q+$]=this.buffer[J+$]}_select(J,Q,$,W,Z){if(W>=0.5)for(let K=0;K!==Z;++K)J[Q+K]=J[$+K]}_slerp(J,Q,$,W){C9.slerpFlat(J,Q,J,Q,J,$,W)}_slerpAdditive(J,Q,$,W,Z){let K=this._workIndex*Z;C9.multiplyQuaternionsFlat(J,K,J,Q,J,$),C9.slerpFlat(J,Q,J,Q,J,K,W)}_lerp(J,Q,$,W,Z){let K=1-W;for(let Y=0;Y!==Z;++Y){let X=Q+Y;J[X]=J[X]*K+J[$+Y]*W}}_lerpAdditive(J,Q,$,W,Z){for(let K=0;K!==Z;++K){let Y=Q+K;J[Y]=J[Y]+J[$+K]*W}}}var jK="\\[\\]\\.:\\/",rG=new RegExp("["+jK+"]","g"),vK="[^"+jK+"]",tG="[^"+jK.replace("\\.","")+"]",eG=/((?:WC+[\/:])*)/.source.replace("WC",vK),J1=/(WCOD+)?/.source.replace("WCOD",tG),Q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vK),$1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vK),W1=new RegExp("^"+eG+J1+Q1+$1+"$"),Z1=["material","materials","bones","map"];class fH{constructor(J,Q,$){let W=$||X9.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,Z=$.length;W!==Z;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class X9{constructor(J,Q,$){this.path=Q,this.parsedPath=$||X9.parseTrackName(Q),this.node=X9.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new X9(J,Q,$);else return new X9.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(rG,"")}static parseTrackName(J){let Q=W1.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let Z=$.nodeName.substring(W+1);if(Z1.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let K=0;K<Z.length;K++){let Y=Z[K];if(Y.name===Q||Y.uuid===Q)return Y;let X=$(Y.children);if(X)return X}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,Z=Q.propertyIndex;if(!J)J=X9.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){S0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let H=Q.objectIndex;switch($){case"materials":if(!J.material){g0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){g0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){g0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===H){H=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){g0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){g0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){g0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(H!==void 0){if(J[H]===void 0){g0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let K=J[W];if(K===void 0){let H=Q.nodeName;g0("PropertyBinding: Trying to update property for track: "+H+"."+W+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(Z!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){g0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){g0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}X=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))X=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=W;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}X9.Composite=fH;X9.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};X9.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};X9.prototype.GetterByBindingType=[X9.prototype._getValue_direct,X9.prototype._getValue_array,X9.prototype._getValue_arrayElement,X9.prototype._getValue_toArray];X9.prototype.SetterByBindingTypeAndVersioning=[[X9.prototype._setValue_direct,X9.prototype._setValue_direct_setNeedsUpdate,X9.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[X9.prototype._setValue_array,X9.prototype._setValue_array_setNeedsUpdate,X9.prototype._setValue_array_setMatrixWorldNeedsUpdate],[X9.prototype._setValue_arrayElement,X9.prototype._setValue_arrayElement_setNeedsUpdate,X9.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[X9.prototype._setValue_fromArray,X9.prototype._setValue_fromArray_setNeedsUpdate,X9.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class yK{constructor(J,Q,$=null,W=Q.blendMode){this._mixer=J,this._clip=Q,this._localRoot=$,this.blendMode=W;let Z=Q.tracks,K=Z.length,Y=Array(K),X={endingStart:2400,endingEnd:2400};for(let H=0;H!==K;++H){let U=Z[H].createInterpolant(null);Y[H]=U,U.settings=X}this._interpolantSettings=X,this._interpolants=Y,this._propertyBindings=Array(K),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(J){return this._startTime=J,this}setLoop(J,Q){return this.loop=J,this.repetitions=Q,this}setEffectiveWeight(J){return this.weight=J,this._effectiveWeight=this.enabled?J:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(J){return this._scheduleFading(J,0,1)}fadeOut(J){return this._scheduleFading(J,1,0)}crossFadeFrom(J,Q,$=!1){if(J.fadeOut(Q),this.fadeIn(Q),$===!0){let W=this._clip.duration,Z=J._clip.duration,K=Z/W,Y=W/Z;J._restoreTimeScale=J.timeScale,this._restoreTimeScale=this.timeScale,J.warp(1,K,Q),this.warp(Y,1,Q)}return this}crossFadeTo(J,Q,$=!1){return J.crossFadeFrom(this,Q,$)}stopFading(){let J=this._weightInterpolant;if(J!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}setEffectiveTimeScale(J){return this.timeScale=J,this._effectiveTimeScale=this.paused?0:J,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(J){return this.timeScale=this._clip.duration/J,this.stopWarping()}syncWith(J){return this.time=J.time,this.timeScale=J.timeScale,this.stopWarping()}halt(J){return this.warp(this._effectiveTimeScale,0,J)}warp(J,Q,$){let W=this._mixer,Z=W.time,K=this.timeScale,Y=this._timeScaleInterpolant;if(Y===null)Y=W._lendControlInterpolant(),this._timeScaleInterpolant=Y;let{parameterPositions:X,sampleValues:H}=Y;return X[0]=Z,X[1]=Z+$,H[0]=J/K,H[1]=Q/K,this}stopWarping(){let J=this._timeScaleInterpolant;if(J!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(J,Q,$,W){if(!this.enabled){this._updateWeight(J);return}let Z=this._startTime;if(Z!==null){let X=(J-Z)*$;if(X<0||$===0)Q=0;else this._startTime=null,Q=$*X}Q*=this._updateTimeScale(J);let K=this._updateTime(Q),Y=this._updateWeight(J);if(Y>0){let X=this._interpolants,H=this._propertyBindings;switch(this.blendMode){case 2501:for(let U=0,G=X.length;U!==G;++U)X[U].evaluate(K),H[U].accumulateAdditive(Y);break;case 2500:default:for(let U=0,G=X.length;U!==G;++U)X[U].evaluate(K),H[U].accumulate(W,Y)}}}_updateWeight(J){let Q=0;if(this.enabled){Q=this.weight;let $=this._weightInterpolant;if($!==null){let W=$.evaluate(J)[0];if(Q*=W,J>$.parameterPositions[1]){if(this.stopFading(),W===0)this.enabled=!1}}}return this._effectiveWeight=Q,Q}_updateTimeScale(J){let Q=0;if(!this.paused){Q=this.timeScale;let $=this._timeScaleInterpolant;if($!==null){let W=$.evaluate(J)[0];if(Q*=W,J>$.parameterPositions[1]){if(Q===0)this.paused=!0;else{if(this._restoreTimeScale!==null)Q=this._restoreTimeScale;this.timeScale=Q}this.stopWarping()}}}return this._effectiveTimeScale=Q,Q}_updateTime(J){let Q=this._clip.duration,$=this.loop,W=this.time+J,Z=this._loopCount,K=$===2202;if(J===0){if(Z===-1)return W;return K&&(Z&1)===1?Q-W:W}if($===2200){if(Z===-1)this._loopCount=0,this._setEndings(!0,!0,!1);J:{if(W>=Q)W=Q;else if(W<0)W=0;else{this.time=W;break J}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=W,this._mixer.dispatchEvent({type:"finished",action:this,direction:J<0?-1:1})}}else{if(Z===-1)if(J>=0)Z=0,this._setEndings(!0,this.repetitions===0,K);else this._setEndings(this.repetitions===0,!0,K);if(W>=Q||W<0){let Y=Math.floor(W/Q);W-=Q*Y,Z+=Math.abs(Y);let X=this.repetitions-Z;if(X<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;W=J>0?Q:0,this.time=W,this._mixer.dispatchEvent({type:"finished",action:this,direction:J>0?1:-1})}else{if(X===1){let H=J<0;this._setEndings(H,!H,K)}else this._setEndings(!1,!1,K);this._loopCount=Z,this.time=W,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:Y})}}else this._loopCount=Z,this.time=W;if(K&&(Z&1)===1)return Q-W}return W}_setEndings(J,Q,$){let W=this._interpolantSettings;if($)W.endingStart=2401,W.endingEnd=2401;else{if(J)W.endingStart=this.zeroSlopeAtStart?2401:2400;else W.endingStart=2402;if(Q)W.endingEnd=this.zeroSlopeAtEnd?2401:2400;else W.endingEnd=2402}}_scheduleFading(J,Q,$){let W=this._mixer,Z=W.time,K=this._weightInterpolant;if(K===null)K=W._lendControlInterpolant(),this._weightInterpolant=K;let{parameterPositions:Y,sampleValues:X}=K;return Y[0]=Z,X[0]=Q,Y[1]=Z+J,X[1]=$,this}}var K1=new Float32Array(1);class WW extends H7{constructor(J){super();if(this._root=J,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(J,Q){let $=J._localRoot||this._root,W=J._clip.tracks,Z=W.length,K=J._propertyBindings,Y=J._interpolants,X=$.uuid,H=this._bindingsByRootAndName,U=H[X];if(U===void 0)U={},H[X]=U;for(let G=0;G!==Z;++G){let N=W[G],E=N.name,F=U[E];if(F!==void 0)++F.referenceCount,K[G]=F;else{if(F=K[G],F!==void 0){if(F._cacheIndex===null)++F.referenceCount,this._addInactiveBinding(F,X,E);continue}let q=Q&&Q._propertyBindings[G].binding.parsedPath;F=new SK(X9.create($,E,q),N.ValueTypeName,N.getValueSize()),++F.referenceCount,this._addInactiveBinding(F,X,E),K[G]=F}Y[G].resultBuffer=F.buffer}}_activateAction(J){if(!this._isActiveAction(J)){if(J._cacheIndex===null){let $=(J._localRoot||this._root).uuid,W=J._clip.uuid,Z=this._actionsByClip[W];this._bindAction(J,Z&&Z.knownActions[0]),this._addInactiveAction(J,W,$)}let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(Z.useCount++===0)this._lendBinding(Z),Z.saveOriginalState()}this._lendAction(J)}}_deactivateAction(J){if(this._isActiveAction(J)){let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(--Z.useCount===0)Z.restoreOriginalState(),this._takeBackBinding(Z)}this._takeBackAction(J)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let J=this;this.stats={actions:{get total(){return J._actions.length},get inUse(){return J._nActiveActions}},bindings:{get total(){return J._bindings.length},get inUse(){return J._nActiveBindings}},controlInterpolants:{get total(){return J._controlInterpolants.length},get inUse(){return J._nActiveControlInterpolants}}}}_isActiveAction(J){let Q=J._cacheIndex;return Q!==null&&Q<this._nActiveActions}_addInactiveAction(J,Q,$){let W=this._actions,Z=this._actionsByClip,K=Z[Q];if(K===void 0)K={knownActions:[J],actionByRoot:{}},J._byClipCacheIndex=0,Z[Q]=K;else{let Y=K.knownActions;J._byClipCacheIndex=Y.length,Y.push(J)}J._cacheIndex=W.length,W.push(J),K.actionByRoot[$]=J}_removeInactiveAction(J){let Q=this._actions,$=Q[Q.length-1],W=J._cacheIndex;$._cacheIndex=W,Q[W]=$,Q.pop(),J._cacheIndex=null;let Z=J._clip.uuid,K=this._actionsByClip,Y=K[Z],X=Y.knownActions,H=X[X.length-1],U=J._byClipCacheIndex;H._byClipCacheIndex=U,X[U]=H,X.pop(),J._byClipCacheIndex=null;let G=Y.actionByRoot,N=(J._localRoot||this._root).uuid;if(delete G[N],X.length===0)delete K[Z];this._removeInactiveBindingsForAction(J)}_removeInactiveBindingsForAction(J){let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(--Z.referenceCount===0)this._removeInactiveBinding(Z)}}_lendAction(J){let Q=this._actions,$=J._cacheIndex,W=this._nActiveActions++,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_takeBackAction(J){let Q=this._actions,$=J._cacheIndex,W=--this._nActiveActions,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_addInactiveBinding(J,Q,$){let W=this._bindingsByRootAndName,Z=this._bindings,K=W[Q];if(K===void 0)K={},W[Q]=K;K[$]=J,J._cacheIndex=Z.length,Z.push(J)}_removeInactiveBinding(J){let Q=this._bindings,$=J.binding,W=$.rootNode.uuid,Z=$.path,K=this._bindingsByRootAndName,Y=K[W],X=Q[Q.length-1],H=J._cacheIndex;if(X._cacheIndex=H,Q[H]=X,Q.pop(),delete Y[Z],Object.keys(Y).length===0)delete K[W]}_lendBinding(J){let Q=this._bindings,$=J._cacheIndex,W=this._nActiveBindings++,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_takeBackBinding(J){let Q=this._bindings,$=J._cacheIndex,W=--this._nActiveBindings,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_lendControlInterpolant(){let J=this._controlInterpolants,Q=this._nActiveControlInterpolants++,$=J[Q];if($===void 0)$=new r$(new Float32Array(2),new Float32Array(2),1,K1),$.__cacheIndex=Q,J[Q]=$;return $}_takeBackControlInterpolant(J){let Q=this._controlInterpolants,$=J.__cacheIndex,W=--this._nActiveControlInterpolants,Z=Q[W];J.__cacheIndex=W,Q[W]=J,Z.__cacheIndex=$,Q[$]=Z}clipAction(J,Q,$){let W=Q||this._root,Z=W.uuid,K=typeof J==="string"?WJ.findByName(W,J):J,Y=K!==null?K.uuid:J,X=this._actionsByClip[Y],H=null;if($===void 0)if(K!==null)$=K.blendMode;else $=2500;if(X!==void 0){let G=X.actionByRoot[Z];if(G!==void 0&&G.blendMode===$)return G;if(H=X.knownActions[0],K===null)K=H._clip}if(K===null)return null;let U=new yK(this,K,Q,$);return this._bindAction(U,H),this._addInactiveAction(U,Y,Z),U}existingAction(J,Q){let $=Q||this._root,W=$.uuid,Z=typeof J==="string"?WJ.findByName($,J):J,K=Z?Z.uuid:J,Y=this._actionsByClip[K];if(Y!==void 0)return Y.actionByRoot[W]||null;return null}stopAllAction(){let J=this._actions,Q=this._nActiveActions;for(let $=Q-1;$>=0;--$)J[$].stop();return this}update(J){J*=this.timeScale;let Q=this._actions,$=this._nActiveActions,W=this.time+=J,Z=Math.sign(J),K=this._accuIndex^=1;for(let H=0;H!==$;++H)Q[H]._update(W,J,Z,K);let Y=this._bindings,X=this._nActiveBindings;for(let H=0;H!==X;++H)Y[H].apply(K);return this}setTime(J){this.time=0;for(let Q=0;Q<this._actions.length;Q++)this._actions[Q].time=0;return this.update(J)}getRoot(){return this._root}uncacheClip(J){let Q=this._actions,$=J.uuid,W=this._actionsByClip,Z=W[$];if(Z!==void 0){let K=Z.knownActions;for(let Y=0,X=K.length;Y!==X;++Y){let H=K[Y];this._deactivateAction(H);let U=H._cacheIndex,G=Q[Q.length-1];H._cacheIndex=null,H._byClipCacheIndex=null,G._cacheIndex=U,Q[U]=G,Q.pop(),this._removeInactiveBindingsForAction(H)}delete W[$]}}uncacheRoot(J){let Q=J.uuid,$=this._actionsByClip;for(let K in $){let Y=$[K].actionByRoot,X=Y[Q];if(X!==void 0)this._deactivateAction(X),this._removeInactiveAction(X)}let W=this._bindingsByRootAndName,Z=W[Q];if(Z!==void 0)for(let K in Z){let Y=Z[K];Y.restoreOriginalState(),this._removeInactiveBinding(Y)}}uncacheAction(J,Q){let $=this.existingAction(J,Q);if($!==null)this._deactivateAction($),this._removeInactiveAction($)}}var _X=new p0;class ZW{constructor(J,Q,$=0,W=1/0){this.ray=new V6(J,Q),this.near=$,this.far=W,this.camera=null,this.layers=new KQ,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else g0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return _X.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_X),this}intersectObject(J,Q=!0,$=[]){return KZ(J,this,$,Q),$.sort(CX),$}intersectObjects(J,Q=!0,$=[]){for(let W=0,Z=J.length;W<Z;W++)KZ(J[W],this,$,Q);return $.sort(CX),$}}function CX(J,Q){return J.distance-Q.distance}function KZ(J,Q,$,W){let Z=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)Z=!1}if(Z===!0&&W===!0){let K=J.children;for(let Y=0,X=K.length;Y<X;Y++)KZ(K[Y],Q,$,!0)}}class hH{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,W){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,W)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,W){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=W,this}}function fK(J,Q,$,W){let Z=Y1(W);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function Y1(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)S0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function ZU(){let J=null,Q=!1,$=null,W=null;function Z(K,Y){W=J.requestAnimationFrame(Z),$(K,Y)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;W=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(W);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function X1(J){let Q=new WeakMap;function $(X,H){let{array:U,usage:G}=X,N=U.byteLength,E=J.createBuffer();J.bindBuffer(H,E),J.bufferData(H,U,G),X.onUploadCallback();let F;if(U instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)F=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(X.isFloat16BufferAttribute)F=J.HALF_FLOAT;else F=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)F=J.SHORT;else if(U instanceof Uint32Array)F=J.UNSIGNED_INT;else if(U instanceof Int32Array)F=J.INT;else if(U instanceof Int8Array)F=J.BYTE;else if(U instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:E,type:F,bytesPerElement:U.BYTES_PER_ELEMENT,version:X.version,size:N}}function W(X,H,U){let{array:G,updateRanges:N}=H;if(J.bindBuffer(U,X),N.length===0)J.bufferSubData(U,0,G);else{N.sort((F,q)=>F.start-q.start);let E=0;for(let F=1;F<N.length;F++){let q=N[E],V=N[F];if(V.start<=q.start+q.count+1)q.count=Math.max(q.count,V.start+V.count-q.start);else++E,N[E]=V}N.length=E+1;for(let F=0,q=N.length;F<q;F++){let V=N[F];J.bufferSubData(U,V.start*G.BYTES_PER_ELEMENT,G,V.start,V.count)}H.clearUpdateRanges()}H.onUploadCallback()}function Z(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function K(X){if(X.isInterleavedBufferAttribute)X=X.data;let H=Q.get(X);if(H)J.deleteBuffer(H.buffer),Q.delete(X)}function Y(X,H){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let G=Q.get(X);if(!G||G.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let U=Q.get(X);if(U===void 0)Q.set(X,$(X,H));else if(U.version<X.version){if(U.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(U.buffer,X,H),U.version=X.version}}return{get:Z,remove:K,update:Y}}var H1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U1=`#ifdef USE_ALPHAHASH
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
#endif`,G1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q1=`#ifdef USE_AOMAP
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
#endif`,O1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R1=`#ifdef USE_BATCHING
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
#endif`,L1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B1=`#ifdef USE_IRIDESCENCE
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
#endif`,_1=`#ifdef USE_BUMPMAP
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S1=`#define PI 3.141592653589793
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
} // validated`,j1=`vec3 transformedNormal = objectNormal;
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
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b1="gl_FragColor = linearToOutputTexel( gl_FragColor );",x1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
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
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e1=`#ifdef USE_ENVMAP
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
#endif`,JE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,QE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$E=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZE=`PhysicalMaterial material;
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
#endif`,KE=`uniform sampler2D dfgLUT;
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
}`,YE=`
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
#endif`,XE=`#if defined( RE_IndirectDiffuse )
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
#endif`,HE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,UE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,GE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,EE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,RE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LE=`#if defined( USE_POINTS_UV )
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
#endif`,VE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ME=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BE=`#if defined( USE_MORPHCOLORS )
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
#endif`,_E=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CE=`#ifdef USE_MORPHTARGETS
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
#endif`,zE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,IE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wE=`#ifdef USE_NORMALMAP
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
#endif`,SE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nE=`float getShadowMask() {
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
}`,sE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iE=`#ifdef USE_SKINNING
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
#endif`,oE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aE=`#ifdef USE_SKINNING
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
#endif`,rE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,JN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,QN=`#ifdef USE_TRANSMISSION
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
#endif`,$N=`#ifdef USE_TRANSMISSION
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
#endif`,WN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HN=`uniform sampler2D t2D;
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
}`,UN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GN=`uniform float backgroundBlurriness;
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
}`,EN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FN=`#include <common>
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
}`,qN=`#if DEPTH_PACKING == 3200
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
}`,ON=`#define DISTANCE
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
}`,RN=`#define DISTANCE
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
}`,LN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DN=`uniform float scale;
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
}`,MN=`uniform vec3 diffuse;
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
}`,BN=`#include <common>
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
}`,_N=`uniform vec3 diffuse;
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
}`,CN=`#define LAMBERT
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
}`,zN=`#define LAMBERT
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
}`,PN=`#define MATCAP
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
}`,kN=`#define MATCAP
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
}`,IN=`#define NORMAL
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
}`,AN=`#define NORMAL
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
}`,TN=`#define PHONG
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
}`,wN=`#define PHONG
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
}`,SN=`#define STANDARD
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
}`,jN=`#define STANDARD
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
}`,vN=`#define TOON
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
}`,yN=`#define TOON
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
}`,fN=`uniform float size;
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
}`,hN=`uniform vec3 diffuse;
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
}`,bN=`#include <common>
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
}`,xN=`uniform vec3 color;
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
}`,gN=`uniform float rotation;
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
}`,pN=`uniform vec3 diffuse;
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
}`,i0={alphahash_fragment:H1,alphahash_pars_fragment:U1,alphamap_fragment:G1,alphamap_pars_fragment:E1,alphatest_fragment:N1,alphatest_pars_fragment:F1,aomap_fragment:q1,aomap_pars_fragment:O1,batching_pars_vertex:R1,batching_vertex:L1,begin_vertex:V1,beginnormal_vertex:D1,bsdfs:M1,iridescence_fragment:B1,bumpmap_pars_fragment:_1,clipping_planes_fragment:C1,clipping_planes_pars_fragment:z1,clipping_planes_pars_vertex:P1,clipping_planes_vertex:k1,color_fragment:I1,color_pars_fragment:A1,color_pars_vertex:T1,color_vertex:w1,common:S1,defaultnormal_vertex:j1,displacementmap_pars_vertex:v1,displacementmap_vertex:y1,emissivemap_fragment:f1,emissivemap_pars_fragment:h1,colorspace_fragment:b1,colorspace_pars_fragment:x1,envmap_fragment:g1,envmap_common_pars_fragment:p1,envmap_pars_fragment:m1,envmap_pars_vertex:l1,envmap_physical_pars_fragment:e1,envmap_vertex:d1,fog_vertex:u1,fog_pars_vertex:c1,fog_fragment:n1,fog_pars_fragment:s1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:o1,lights_lambert_fragment:a1,lights_lambert_pars_fragment:r1,lights_pars_begin:t1,lights_toon_fragment:JE,lights_toon_pars_fragment:QE,lights_phong_fragment:$E,lights_phong_pars_fragment:WE,lights_physical_fragment:ZE,lights_physical_pars_fragment:KE,lights_fragment_begin:YE,lights_fragment_maps:XE,lights_fragment_end:HE,lightprobes_pars_fragment:UE,logdepthbuf_fragment:GE,logdepthbuf_pars_fragment:EE,logdepthbuf_pars_vertex:NE,logdepthbuf_vertex:FE,map_fragment:qE,map_pars_fragment:OE,map_particle_fragment:RE,map_particle_pars_fragment:LE,metalnessmap_fragment:VE,metalnessmap_pars_fragment:DE,morphinstance_vertex:ME,morphcolor_vertex:BE,morphnormal_vertex:_E,morphtarget_pars_vertex:CE,morphtarget_vertex:zE,normal_fragment_begin:PE,normal_fragment_maps:kE,normal_pars_fragment:IE,normal_pars_vertex:AE,normal_vertex:TE,normalmap_pars_fragment:wE,clearcoat_normal_fragment_begin:SE,clearcoat_normal_fragment_maps:jE,clearcoat_pars_fragment:vE,iridescence_pars_fragment:yE,opaque_fragment:fE,packing:hE,premultiplied_alpha_fragment:bE,project_vertex:xE,dithering_fragment:gE,dithering_pars_fragment:pE,roughnessmap_fragment:mE,roughnessmap_pars_fragment:lE,shadowmap_pars_fragment:dE,shadowmap_pars_vertex:uE,shadowmap_vertex:cE,shadowmask_pars_fragment:nE,skinbase_vertex:sE,skinning_pars_vertex:iE,skinning_vertex:oE,skinnormal_vertex:aE,specularmap_fragment:rE,specularmap_pars_fragment:tE,tonemapping_fragment:eE,tonemapping_pars_fragment:JN,transmission_fragment:QN,transmission_pars_fragment:$N,uv_pars_fragment:WN,uv_pars_vertex:ZN,uv_vertex:KN,worldpos_vertex:YN,background_vert:XN,background_frag:HN,backgroundCube_vert:UN,backgroundCube_frag:GN,cube_vert:EN,cube_frag:NN,depth_vert:FN,depth_frag:qN,distance_vert:ON,distance_frag:RN,equirect_vert:LN,equirect_frag:VN,linedashed_vert:DN,linedashed_frag:MN,meshbasic_vert:BN,meshbasic_frag:_N,meshlambert_vert:CN,meshlambert_frag:zN,meshmatcap_vert:PN,meshmatcap_frag:kN,meshnormal_vert:IN,meshnormal_frag:AN,meshphong_vert:TN,meshphong_frag:wN,meshphysical_vert:SN,meshphysical_frag:jN,meshtoon_vert:vN,meshtoon_frag:yN,points_vert:fN,points_frag:hN,shadow_vert:bN,shadow_frag:xN,sprite_vert:gN,sprite_frag:pN},O0={common:{diffuse:{value:new f0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new m0}},envmap:{envMap:{value:null},envMapRotation:{value:new m0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new m0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new m0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new m0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new m0},normalScale:{value:new H0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new m0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new m0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new m0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new m0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new f0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new f0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0},uvTransform:{value:new m0}},sprite:{diffuse:{value:new f0(16777215)},opacity:{value:1},center:{value:new H0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}}},N7={basic:{uniforms:Y8([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.fog]),vertexShader:i0.meshbasic_vert,fragmentShader:i0.meshbasic_frag},lambert:{uniforms:Y8([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new f0(0)},envMapIntensity:{value:1}}]),vertexShader:i0.meshlambert_vert,fragmentShader:i0.meshlambert_frag},phong:{uniforms:Y8([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new f0(0)},specular:{value:new f0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:i0.meshphong_vert,fragmentShader:i0.meshphong_frag},standard:{uniforms:Y8([O0.common,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.roughnessmap,O0.metalnessmap,O0.fog,O0.lights,{emissive:{value:new f0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:i0.meshphysical_vert,fragmentShader:i0.meshphysical_frag},toon:{uniforms:Y8([O0.common,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.gradientmap,O0.fog,O0.lights,{emissive:{value:new f0(0)}}]),vertexShader:i0.meshtoon_vert,fragmentShader:i0.meshtoon_frag},matcap:{uniforms:Y8([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,{matcap:{value:null}}]),vertexShader:i0.meshmatcap_vert,fragmentShader:i0.meshmatcap_frag},points:{uniforms:Y8([O0.points,O0.fog]),vertexShader:i0.points_vert,fragmentShader:i0.points_frag},dashed:{uniforms:Y8([O0.common,O0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:i0.linedashed_vert,fragmentShader:i0.linedashed_frag},depth:{uniforms:Y8([O0.common,O0.displacementmap]),vertexShader:i0.depth_vert,fragmentShader:i0.depth_frag},normal:{uniforms:Y8([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,{opacity:{value:1}}]),vertexShader:i0.meshnormal_vert,fragmentShader:i0.meshnormal_frag},sprite:{uniforms:Y8([O0.sprite,O0.fog]),vertexShader:i0.sprite_vert,fragmentShader:i0.sprite_frag},background:{uniforms:{uvTransform:{value:new m0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:i0.background_vert,fragmentShader:i0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new m0}},vertexShader:i0.backgroundCube_vert,fragmentShader:i0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:i0.cube_vert,fragmentShader:i0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:i0.equirect_vert,fragmentShader:i0.equirect_frag},distance:{uniforms:Y8([O0.common,O0.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:i0.distance_vert,fragmentShader:i0.distance_frag},shadow:{uniforms:Y8([O0.lights,O0.fog,{color:{value:new f0(0)},opacity:{value:1}}]),vertexShader:i0.shadow_vert,fragmentShader:i0.shadow_frag}};N7.physical={uniforms:Y8([N7.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new m0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new m0},clearcoatNormalScale:{value:new H0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new m0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new m0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new m0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new m0},sheen:{value:0},sheenColor:{value:new f0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new m0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new m0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new m0},transmissionSamplerSize:{value:new H0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new m0},attenuationDistance:{value:0},attenuationColor:{value:new f0(0)},specularColor:{value:new f0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new m0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new m0},anisotropyVector:{value:new H0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new m0}}]),vertexShader:i0.meshphysical_vert,fragmentShader:i0.meshphysical_frag};var KW={r:0,b:0,g:0},mN=new p0,KU=new m0;KU.set(-1,0,0,0,1,0,0,0,1);function lN(J,Q,$,W,Z,K){let Y=new f0(0),X=Z===!0?0:1,H,U,G=null,N=0,E=null;function F(B){let M=B.isScene===!0?B.background:null;if(M&&M.isTexture){let D=B.backgroundBlurriness>0;M=Q.get(M,D)}return M}function q(B){let M=!1,D=F(B);if(D===null)O(Y,X);else if(D&&D.isColor)O(D,1),M=!0;let P=J.xr.getEnvironmentBlendMode();if(P==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(P==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||M)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function V(B,M){let D=F(M);if(D&&D.isCubeTexture){if(U===void 0)U=new n9(new c7(1,1,1),new J7({name:"BackgroundCubeMaterial",uniforms:C6(N7.backgroundCube.uniforms),vertexShader:N7.backgroundCube.vertexShader,fragmentShader:N7.backgroundCube.fragmentShader,side:V8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(P,k,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(U);if(U.material.uniforms.envMap.value=D,U.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(mN.makeRotationFromEuler(M.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(KU);if(U.material.toneMapped=o0.getTransfer(D.colorSpace)!==V9,G!==D||N!==D.version||E!==J.toneMapping)U.material.needsUpdate=!0,G=D,N=D.version,E=J.toneMapping;U.layers.enableAll(),B.unshift(U,U.geometry,U.material,0,0,null)}else if(D&&D.isTexture){if(H===void 0)H=new n9(new p8(2,2),new J7({name:"BackgroundMaterial",uniforms:C6(N7.background.uniforms),vertexShader:N7.background.vertexShader,fragmentShader:N7.background.fragmentShader,side:K7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),H.geometry.deleteAttribute("normal"),Object.defineProperty(H.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(H);if(H.material.uniforms.t2D.value=D,H.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,H.material.toneMapped=o0.getTransfer(D.colorSpace)!==V9,D.matrixAutoUpdate===!0)D.updateMatrix();if(H.material.uniforms.uvTransform.value.copy(D.matrix),G!==D||N!==D.version||E!==J.toneMapping)H.material.needsUpdate=!0,G=D,N=D.version,E=J.toneMapping;H.layers.enableAll(),B.unshift(H,H.geometry,H.material,0,0,null)}}function O(B,M){B.getRGB(KW,MK(J)),$.buffers.color.setClear(KW.r,KW.g,KW.b,M,K)}function R(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(H!==void 0)H.geometry.dispose(),H.material.dispose(),H=void 0}return{getClearColor:function(){return Y},setClearColor:function(B,M=1){Y.set(B),X=M,O(Y,X)},getClearAlpha:function(){return X},setClearAlpha:function(B){X=B,O(Y,X)},render:q,addToRenderList:V,dispose:R}}function dN(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},Z=E(null),K=Z,Y=!1;function X(w,h,u,T,m){let s=!1,b=N(w,T,u,h);if(K!==b)K=b,U(K.object);if(s=F(w,T,u,m),s)q(w,T,u,m);if(m!==null)Q.update(m,J.ELEMENT_ARRAY_BUFFER);if(s||Y){if(Y=!1,D(w,h,u,T),m!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(m).buffer)}}function H(){return J.createVertexArray()}function U(w){return J.bindVertexArray(w)}function G(w){return J.deleteVertexArray(w)}function N(w,h,u,T){let m=T.wireframe===!0,s=W[h.id];if(s===void 0)s={},W[h.id]=s;let b=w.isInstancedMesh===!0?w.id:0,Z0=s[b];if(Z0===void 0)Z0={},s[b]=Z0;let n=Z0[u.id];if(n===void 0)n={},Z0[u.id]=n;let t=n[m];if(t===void 0)t=E(H()),n[m]=t;return t}function E(w){let h=[],u=[],T=[];for(let m=0;m<$;m++)h[m]=0,u[m]=0,T[m]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:h,enabledAttributes:u,attributeDivisors:T,object:w,attributes:{},index:null}}function F(w,h,u,T){let m=K.attributes,s=h.attributes,b=0,Z0=u.getAttributes();for(let n in Z0)if(Z0[n].location>=0){let K0=m[n],A0=s[n];if(A0===void 0){if(n==="instanceMatrix"&&w.instanceMatrix)A0=w.instanceMatrix;if(n==="instanceColor"&&w.instanceColor)A0=w.instanceColor}if(K0===void 0)return!0;if(K0.attribute!==A0)return!0;if(A0&&K0.data!==A0.data)return!0;b++}if(K.attributesNum!==b)return!0;if(K.index!==T)return!0;return!1}function q(w,h,u,T){let m={},s=h.attributes,b=0,Z0=u.getAttributes();for(let n in Z0)if(Z0[n].location>=0){let K0=s[n];if(K0===void 0){if(n==="instanceMatrix"&&w.instanceMatrix)K0=w.instanceMatrix;if(n==="instanceColor"&&w.instanceColor)K0=w.instanceColor}let A0={};if(A0.attribute=K0,K0&&K0.data)A0.data=K0.data;m[n]=A0,b++}K.attributes=m,K.attributesNum=b,K.index=T}function V(){let w=K.newAttributes;for(let h=0,u=w.length;h<u;h++)w[h]=0}function O(w){R(w,0)}function R(w,h){let{newAttributes:u,enabledAttributes:T,attributeDivisors:m}=K;if(u[w]=1,T[w]===0)J.enableVertexAttribArray(w),T[w]=1;if(m[w]!==h)J.vertexAttribDivisor(w,h),m[w]=h}function B(){let{newAttributes:w,enabledAttributes:h}=K;for(let u=0,T=h.length;u<T;u++)if(h[u]!==w[u])J.disableVertexAttribArray(u),h[u]=0}function M(w,h,u,T,m,s,b){if(b===!0)J.vertexAttribIPointer(w,h,u,m,s);else J.vertexAttribPointer(w,h,u,T,m,s)}function D(w,h,u,T){V();let m=T.attributes,s=u.getAttributes(),b=h.defaultAttributeValues;for(let Z0 in s){let n=s[Z0];if(n.location>=0){let t=m[Z0];if(t===void 0){if(Z0==="instanceMatrix"&&w.instanceMatrix)t=w.instanceMatrix;if(Z0==="instanceColor"&&w.instanceColor)t=w.instanceColor}if(t!==void 0){let{normalized:K0,itemSize:A0}=t,a=Q.get(t);if(a===void 0)continue;let{buffer:W0,type:P0,bytesPerElement:h0}=a,b0=P0===J.INT||P0===J.UNSIGNED_INT||t.gpuType===LZ;if(t.isInterleavedBufferAttribute){let k0=t.data,E9=k0.isInterleavedBuffer===!0?k0.stride:k0.itemSize,t0=t.offset;if(k0.isInstancedInterleavedBuffer||k0.isInstancedBufferAttribute){for(let c0=0;c0<n.locationSize;c0++)R(n.location+c0,k0.meshPerAttribute);if(w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=k0.meshPerAttribute*k0.count}else for(let c0=0;c0<n.locationSize;c0++)O(n.location+c0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let c0=0;c0<n.locationSize;c0++)M(n.location+c0,A0/n.locationSize,P0,K0,E9*h0,(t0+A0/n.locationSize*c0)*h0,b0)}else{if(t.isInstancedBufferAttribute){for(let k0=0;k0<n.locationSize;k0++)R(n.location+k0,t.meshPerAttribute);if(w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=t.meshPerAttribute*t.count}else for(let k0=0;k0<n.locationSize;k0++)O(n.location+k0);J.bindBuffer(J.ARRAY_BUFFER,W0);for(let k0=0;k0<n.locationSize;k0++)M(n.location+k0,A0/n.locationSize,P0,K0,A0*h0,A0/n.locationSize*k0*h0,b0)}}else if(b!==void 0){let K0=b[Z0];if(K0!==void 0)switch(K0.length){case 2:J.vertexAttrib2fv(n.location,K0);break;case 3:J.vertexAttrib3fv(n.location,K0);break;case 4:J.vertexAttrib4fv(n.location,K0);break;default:J.vertexAttrib1fv(n.location,K0)}}}}B()}function P(){A();for(let w in W){let h=W[w];for(let u in h){let T=h[u];for(let m in T){let s=T[m];for(let b in s)G(s[b].object),delete s[b];delete T[m]}}delete W[w]}}function k(w){if(W[w.id]===void 0)return;let h=W[w.id];for(let u in h){let T=h[u];for(let m in T){let s=T[m];for(let b in s)G(s[b].object),delete s[b];delete T[m]}}delete W[w.id]}function L(w){for(let h in W){let u=W[h];for(let T in u){let m=u[T];if(m[w.id]===void 0)continue;let s=m[w.id];for(let b in s)G(s[b].object),delete s[b];delete m[w.id]}}}function C(w){for(let h in W){let u=W[h],T=w.isInstancedMesh===!0?w.id:0,m=u[T];if(m===void 0)continue;for(let s in m){let b=m[s];for(let Z0 in b)G(b[Z0].object),delete b[Z0];delete m[s]}if(delete u[T],Object.keys(u).length===0)delete W[h]}}function A(){if(y(),Y=!0,K===Z)return;K=Z,U(K.object)}function y(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:X,reset:A,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:k,releaseStatesOfObject:C,releaseStatesOfProgram:L,initAttributes:V,enableAttribute:O,disableUnusedAttributes:B}}function uN(J,Q,$){let W;function Z(H){W=H}function K(H,U){J.drawArrays(W,H,U),$.update(U,W,1)}function Y(H,U,G){if(G===0)return;J.drawArraysInstanced(W,H,U,G),$.update(U,W,G)}function X(H,U,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,H,0,U,0,G);let E=0;for(let F=0;F<G;F++)E+=U[F];$.update(E,W,1)}this.setMode=Z,this.render=K,this.renderInstances=Y,this.renderMultiDraw=X}function cN(J,Q,$,W){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let L=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function Y(L){if(L!==I7&&W.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(L){let C=L===X7&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(L!==r8&&L!==k7&&!C&&W.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function H(L){if(L==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",G=H(U);if(G!==U)S0("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),E=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)S0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)S0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),q=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),R=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),M=J.getParameter(J.MAX_VARYING_VECTORS),D=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),k=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:H,textureFormatReadable:Y,textureTypeReadable:X,precision:U,logarithmicDepthBuffer:E,reversedDepthBuffer:N,maxTextures:F,maxVertexTextures:q,maxTextureSize:V,maxCubemapSize:O,maxAttributes:R,maxVertexUniforms:B,maxVaryings:M,maxFragmentUniforms:D,maxSamples:P,samples:k}}function nN(J){let Q=this,$=null,W=0,Z=!1,K=!1,Y=new h8,X=new m0,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(N,E){let F=N.length!==0||E||W!==0||Z;return Z=E,W=N.length,F},this.beginShadows=function(){K=!0,G(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(N,E){$=G(N,E,0)},this.setState=function(N,E,F){let{clippingPlanes:q,clipIntersection:V,clipShadows:O}=N,R=J.get(N);if(!Z||q===null||q.length===0||K&&!O)if(K)G(null);else U();else{let B=K?0:W,M=B*4,D=R.clippingState||null;H.value=D,D=G(q,E,M,F);for(let P=0;P!==M;++P)D[P]=$[P];R.clippingState=D,this.numIntersection=V?this.numPlanes:0,this.numPlanes+=B}};function U(){if(H.value!==$)H.value=$,H.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function G(N,E,F,q){let V=N!==null?N.length:0,O=null;if(V!==0){if(O=H.value,q!==!0||O===null){let R=F+V*4,B=E.matrixWorldInverse;if(X.getNormalMatrix(B),O===null||O.length<R)O=new Float32Array(R);for(let M=0,D=F;M!==V;++M,D+=4)Y.copy(N[M]).applyMatrix4(B,X),Y.normal.toArray(O,D),O[D+3]=Y.constant}H.value=O,H.needsUpdate=!0}return Q.numPlanes=V,Q.numIntersection=0,O}}class HW extends x8{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new d$(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new c7(5,5,5),Z=new J7({name:"CubemapFromEquirect",uniforms:C6($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:V8,blending:F6});Z.uniforms.tEquirect.value=Q;let K=new n9(W,Z),Y=Q.minFilter;if(Q.minFilter===a8)Q.minFilter=K8;return new VQ(1,10,this).update(J,K),Q.minFilter=Y,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,W);J.setRenderTarget(Z)}}var bH=256,sN=3,iN=20,YU=256,XU=16,oN=3,aN=new S,rN=new f0;class XW{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new VQ(1,10,null),this._boxMesh=new n9(new c7(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,W=100,Z={}){let{size:K=256,position:Y=aN}=Z,X=this._renderer;this._setSize(K);let H=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:N,autoClearDepth:E,autoClearStencil:F}=X,q=J.background;if(X.autoClear=!0,X.autoClearColor=!0,X.autoClearDepth=!0,X.autoClearStencil=!0,q===null)J.background=X.getClearColor(rN);let V=new VQ($,W,U);if(V.position.copy(Y),V.update(X,J),X.autoClear=G,X.autoClearColor=N,X.autoClearDepth=E,X.autoClearStencil=F,J.background=q,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(H,Q);return this._applyPMREM(H),H}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=pH(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=gH(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(bH,UK(J))}_fromTexture(J,Q){if(J.mapping===QQ||J.mapping===YJ)this._setSize(J.image.length===0?bH:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=xH(J,!1,!1),$=Math.log2(J)-sN;for(let W=0;W<=$;W++)Q.texture.mipmaps.push({width:J>>W,height:J>>W});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=xH(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let W=this._boxMesh,Z=this._cubeCamera;W.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),Z.update(this._renderer,W),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===QQ||J.mapping===YJ){if(this._cubemapMaterial===null)this._cubemapMaterial=pH();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=gH();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=tN(),this._integrationMaterial=eN();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,W=this._ggxMaterial.uniforms;W.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/XU);for(let K=0;K<=$;K++){let Y=XW.lodToRoughness(K,$);if(K>$-oN)Z.roughness.value=Y,this._renderCube(J,K,this._integrationMaterial);else{let X=Y>0?Math.log2(Q)+0.5*Math.log2(6/(YU*Math.pow(Y,4)))+0.5:0;W.roughness.value=Y,W.lodBias.value=X,this._renderCube(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=JF();let $=this._blurMaterial,W=$.uniforms,Z=this._sourceTarget;W.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,W.envMap.value=Z.texture,this._renderCube(J,0,$),W.envMap.value=J.texture,this._renderCube(Z,0,$)}}function xH(J,Q,$){return new HW(J,{minFilter:a8,generateMipmaps:Q,type:X7,colorSpace:S8,depthBuffer:$})}function _Q(J,Q,$){return new J7({name:J,uniforms:Q,vertexShader:i0.cube_vert,fragmentShader:$,side:V8,blending:F6,depthTest:!1,depthWrite:!1})}function tN(){return _Q("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${YU}u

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
	`)}function eN(){return _Q("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:XU}},`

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
	`)}function JF(){return _Q("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iN}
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
	`)}function gH(){return _Q("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pH(){return _Q("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function QF(J){let Q=new WeakMap,$=new WeakMap,W=null;function Z(E,F=!1){if(E===null||E===void 0)return null;if(F)return Y(E);return K(E)}function K(E){if(E&&E.isTexture){let F=E.mapping;if(F===XJ||F===_$)if(Q.has(E)){let q=Q.get(E).texture;return X(q,E.mapping)}else{let q=E.image;if(q&&q.height>0){let V=new HW(q.height);return V.fromEquirectangularTexture(J,E),Q.set(E,V),E.addEventListener("dispose",U),X(V.texture,E.mapping)}else return null}}return E}function Y(E){if(E&&E.isTexture&&E.isPMREMTexture!==!0){let F=E.mapping,q=F===XJ||F===_$,V=F===QQ||F===YJ;if(q||V){let O=$.get(E),R=O!==void 0?O.texture.pmremVersion:0;if(E.isRenderTargetTexture&&E.pmremVersion!==R){if(W===null)W=new XW(J);return O=q?W.fromEquirectangular(E,O):W.fromCubemap(E,O),O.texture.pmremVersion=E.pmremVersion,$.set(E,O),O.texture}else if(O!==void 0)return O.texture;else{let B=E.image;if(q&&B&&B.height>0||V&&B&&H(B)){if(W===null)W=new XW(J);return O=q?W.fromEquirectangular(E):W.fromCubemap(E),O.texture.pmremVersion=E.pmremVersion,$.set(E,O),E.addEventListener("dispose",G),O.texture}else return null}}}return E}function X(E,F){if(F===XJ)E.mapping=QQ;else if(F===_$)E.mapping=YJ;return E}function H(E){let F=0,q=6;for(let V=0;V<q;V++)if(E[V]!==void 0)F++;return F===q}function U(E){let F=E.target;F.removeEventListener("dispose",U);let q=Q.get(F);if(q!==void 0)Q.delete(F),q.dispose()}function G(E){let F=E.target;F.removeEventListener("dispose",G);let q=$.get(F);if(q!==void 0)$.delete(F),q.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,W!==null)W.dispose(),W=null}return{get:Z,dispose:N}}function $F(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let Z=J.getExtension(W);return Q[W]=Z,Z}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let Z=$(W);if(Z===null)H6("WebGLRenderer: "+W+" extension not supported.");return Z}}}function WF(J,Q,$,W){let Z={},K=new WeakMap,Y=new FinalizationRegistry((q)=>delete Z[q]);function X(q){H(q.target)}function H(q){if(q.index!==null)Q.remove(q.index);for(let O in q.attributes)Q.remove(q.attributes[O]);q.removeEventListener("dispose",X),delete Z[q.id],Y.unregister(q);let V=K.get(q);if(V)Q.remove(V),K.delete(q);if(W.releaseStatesOfGeometry(q),q.isInstancedBufferGeometry===!0)delete q._maxInstanceCount;$.memory.geometries--}function U(q,V){if(Z[V.id]!==void 0)return V;return V.addEventListener("dispose",X),Z[V.id]=new WeakRef(V),Y.register(V,V.id,V),$.memory.geometries++,V}function G(q){let V=q.attributes;for(let O in V)Q.update(V[O],J.ARRAY_BUFFER)}function N(q){let V=q.index,O=q.attributes.position,R=0;if(O===void 0)return;let B=V!==null?V.array.length:O.array.length/3-1,D=new(O.count>=65535?h$:f$)(Math.ceil(B/3)*6,1),P=D.array;if(V!==null){let L=V.array;R=V.version;for(let C=0,A=0;C<B;C+=3){let y=L[C+0],w=L[C+1],h=L[C+2];P[A++]=y,P[A++]=w,P[A++]=w,P[A++]=h,P[A++]=h,P[A++]=y}}else{R=O.version;for(let L=0,C=0;L<B;L+=3){let A=L+0,y=L+1,w=L+2;P[C++]=A,P[C++]=y,P[C++]=y,P[C++]=w,P[C++]=w,P[C++]=A}}D.version=R;let k=K.get(q);if(k)Q.remove(k);K.set(q,D)}function E(q){let V=K.get(q);if(V){let O=q.index;if(O!==null){if(V.version<O.version)N(q)}}else N(q);return K.get(q)}function F(){for(let q in Z){let V=Z[q].deref();if(V!==void 0)H(V)}}return{get:U,update:G,getWireframeAttribute:E,dispose:F}}function ZF(J,Q,$){let W;function Z(N){W=N}let K,Y;function X(N){K=N.type,Y=N.bytesPerElement}function H(N,E){J.drawElements(W,E,K,N*Y),$.update(E,W,1)}function U(N,E,F){if(F===0)return;J.drawElementsInstanced(W,E,K,N*Y,F),$.update(E,W,F)}function G(N,E,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,E,0,K,N,0,F);let V=0;for(let O=0;O<F;O++)V+=E[O];$.update(V,W,1)}this.setMode=Z,this.setIndex=X,this.render=H,this.renderInstances=U,this.renderMultiDraw=G}function KF(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(K,Y,X){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=X*(K/3);break;case J.LINES:$.lines+=X*(K/2);break;case J.LINE_STRIP:$.lines+=X*(K-1);break;case J.LINE_LOOP:$.lines+=X*K;break;case J.POINTS:$.points+=X*K;break;default:g0("WebGLInfo: Unknown draw mode:",Y);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:W}}function YF(J,Q,$){let W=new WeakMap,Z=new O9;function K(Y,X,H){let U=Y.morphTargetInfluences,G=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,N=G!==void 0?G.length:0,E=W.get(X);if(E===void 0||E.count!==N){let A=function(){L.dispose(),W.delete(X),X.removeEventListener("dispose",A)};if(E!==void 0)E.texture.dispose();let F=X.morphAttributes.position!==void 0,q=X.morphAttributes.normal!==void 0,V=X.morphAttributes.color!==void 0,O=X.morphAttributes.position||[],R=X.morphAttributes.normal||[],B=X.morphAttributes.color||[],M=0;if(F===!0)M=1;if(q===!0)M=2;if(V===!0)M=3;let D=X.attributes.position.count*M,P=1;if(D>Q.maxTextureSize)P=Math.ceil(D/Q.maxTextureSize),D=Q.maxTextureSize;let k=new Float32Array(D*P*4*N),L=new v$(k,D,P,N);L.type=k7,L.needsUpdate=!0;let C=M*4;for(let y=0;y<N;y++){let w=O[y],h=R[y],u=B[y],T=D*P*4*y;for(let m=0;m<w.count;m++){let s=m*C;if(F===!0)Z.fromBufferAttribute(w,m),k[T+s+0]=Z.x,k[T+s+1]=Z.y,k[T+s+2]=Z.z,k[T+s+3]=0;if(q===!0)Z.fromBufferAttribute(h,m),k[T+s+4]=Z.x,k[T+s+5]=Z.y,k[T+s+6]=Z.z,k[T+s+7]=0;if(V===!0)Z.fromBufferAttribute(u,m),k[T+s+8]=Z.x,k[T+s+9]=Z.y,k[T+s+10]=Z.z,k[T+s+11]=u.itemSize===4?Z.w:1}}E={count:N,texture:L,size:new H0(D,P)},W.set(X,E),X.addEventListener("dispose",A)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let F=0;for(let V=0;V<U.length;V++)F+=U[V];let q=X.morphTargetsRelative?1:1-F;H.getUniforms().setValue(J,"morphTargetBaseInfluence",q),H.getUniforms().setValue(J,"morphTargetInfluences",U)}H.getUniforms().setValue(J,"morphTargetsTexture",E.texture,$),H.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:K}}function XF(J,Q,$,W,Z){let K=new WeakMap;function Y(U){let G=Z.render.frame,N=U.geometry,E=Q.get(U,N);if(K.get(E)!==G)Q.update(E),K.set(E,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",H)===!1)U.addEventListener("dispose",H);if(K.get(U)!==G){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,G)}}if(U.isSkinnedMesh){let F=U.skeleton;if(K.get(F)!==G)F.update(),K.set(F,G)}return E}function X(){K=new WeakMap}function H(U){let G=U.target;if(G.removeEventListener("dispose",H),W.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:Y,dispose:X}}var HF={[GZ]:"LINEAR_TONE_MAPPING",[EZ]:"REINHARD_TONE_MAPPING",[NZ]:"CINEON_TONE_MAPPING",[FZ]:"ACES_FILMIC_TONE_MAPPING",[OZ]:"AGX_TONE_MAPPING",[RZ]:"NEUTRAL_TONE_MAPPING",[qZ]:"CUSTOM_TONE_MAPPING"};function UF(J,Q,$,W,Z,K){let Y=new x8(Q,$,{type:J,depthBuffer:Z,stencilBuffer:K,samples:W?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),X=null,H=null,U=null,G=new N9;G.setAttribute("position",new e0([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new e0([0,2,0,0,2,0],2));let N=new BK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),E=new n9(G,N),F=new BJ(-1,1,1,-1,0,1),q=null,V=null,O=!1,R,B=null,M=[],D=!1;this.setSize=function(P,k){if(Y.setSize(P,k),X!==null)X.setSize(P,k);if(H!==null)H.setSize(P,k);for(let L=0;L<M.length;L++){let C=M[L];if(C.setSize)C.setSize(P,k)}},this.setEffects=function(P){M=P,D=M.length>0&&M[0].isRenderPass===!0;let{width:k,height:L}=Y;if(M.length>0&&X===null)X=new x8(k,L,{type:X7,depthBuffer:!1,stencilBuffer:!1}),H=new x8(k,L,{type:X7,depthBuffer:!1,stencilBuffer:!1});let C=Z===!0&&M.some((A)=>A.needsDepthTexture===!0);if(C!==(Y.depthTexture!==null)){if(C===!0&&U===null){if(U=new u7(k,L),K===!0)U.format=d7,U.type=O6}Y.dispose(),Y.depthTexture=C?U:null,Y.resolveDepthBuffer=C,Y.storeMultisampledDepthBuffer=C}for(let A=0;A<M.length;A++){let y=M[A];if(y.setSize)y.setSize(k,L);if(C&&y.needsDepthTexture===!0&&y.setDepthTexture)y.setDepthTexture(U)}},this.begin=function(P,k){if(O)return!1;if(P.toneMapping===Y7&&M.length===0)return!1;if(B=k,k!==null){let{width:L,height:C}=k;if(Y.width!==L||Y.height!==C)this.setSize(L,C)}if(D===!1)P.setRenderTarget(Y);return R=P.toneMapping,P.toneMapping=Y7,!0},this.hasRenderPass=function(){return D},this.end=function(P,k){P.toneMapping=R,O=!0;let L=Y,C=X;for(let A=0;A<M.length;A++){let y=M[A];if(y.enabled===!1)continue;if(y.render(P,C,L,k),y.needsSwap!==!1)L=C,C=C===X?H:X}if(q!==P.outputColorSpace||V!==P.toneMapping){if(q=P.outputColorSpace,V=P.toneMapping,N.defines={},o0.getTransfer(q)===V9)N.defines.SRGB_TRANSFER="";let A=HF[V];if(A)N.defines[A]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=L.texture,P.setRenderTarget(B),P.render(E,F),B=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(Y.dispose(),X!==null)X.dispose();if(H!==null)H.dispose();G.dispose(),N.dispose()}}var HU=new k9,UU=new u7(1,1),GU=new u$(1),EU=new v$,NU=new qK,FU=new d$,mH=[],lH=[],dH=new Float32Array(16),uH=new Float32Array(9),cH=new Float32Array(4);function _J(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let Z=Q*$,K=mH[Z];if(K===void 0)K=new Float32Array(Z),mH[Z]=K;if(Q!==0){W.toArray(K,0);for(let Y=1,X=0;Y!==Q;++Y)X+=$,J[Y].toArray(K,X)}return K}function g9(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function p9(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function UW(J,Q){let $=lH[Q];if($===void 0)$=new Int32Array(Q),lH[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function GF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function EF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(g9($,Q))return;J.uniform2fv(this.addr,Q),p9($,Q)}}function NF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(g9($,Q))return;J.uniform3fv(this.addr,Q),p9($,Q)}}function FF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(g9($,Q))return;J.uniform4fv(this.addr,Q),p9($,Q)}}function qF(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(g9($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),p9($,Q)}else{if(g9($,W))return;cH.set(W),J.uniformMatrix2fv(this.addr,!1,cH),p9($,W)}}function OF(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(g9($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),p9($,Q)}else{if(g9($,W))return;uH.set(W),J.uniformMatrix3fv(this.addr,!1,uH),p9($,W)}}function RF(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(g9($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),p9($,Q)}else{if(g9($,W))return;dH.set(W),J.uniformMatrix4fv(this.addr,!1,dH),p9($,W)}}function LF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function VF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(g9($,Q))return;J.uniform2iv(this.addr,Q),p9($,Q)}}function DF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(g9($,Q))return;J.uniform3iv(this.addr,Q),p9($,Q)}}function MF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(g9($,Q))return;J.uniform4iv(this.addr,Q),p9($,Q)}}function BF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function _F(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(g9($,Q))return;J.uniform2uiv(this.addr,Q),p9($,Q)}}function CF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(g9($,Q))return;J.uniform3uiv(this.addr,Q),p9($,Q)}}function zF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(g9($,Q))return;J.uniform4uiv(this.addr,Q),p9($,Q)}}function GW(J){if(J.version===0)J.compareFunction=KK,J.needsUpdate=!0;return J}function PF(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=GW(UU);else K=HU;$.setTexture2D(Q||K,Z)}function kF(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture3D(Q||NU,Z)}function IF(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=GW(GU);else K=FU;$.setTextureCube(Q||K,Z)}function AF(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture2DArray(Q||EU,Z)}function TF(J){switch(J){case 5126:return GF;case 35664:return EF;case 35665:return NF;case 35666:return FF;case 35674:return qF;case 35675:return OF;case 35676:return RF;case 5124:case 35670:return LF;case 35667:case 35671:return VF;case 35668:case 35672:return DF;case 35669:case 35673:return MF;case 5125:return BF;case 36294:return _F;case 36295:return CF;case 36296:return zF;case 35678:case 36198:case 36298:case 36306:case 35682:return PF;case 35679:case 36299:case 36307:return kF;case 35680:case 36300:case 36308:case 36293:return IF;case 36289:case 36303:case 36311:case 36292:return AF}}function wF(J,Q){J.uniform1fv(this.addr,Q)}function SF(J,Q){let $=_J(Q,this.size,2);J.uniform2fv(this.addr,$)}function jF(J,Q){let $=_J(Q,this.size,3);J.uniform3fv(this.addr,$)}function vF(J,Q){let $=_J(Q,this.size,4);J.uniform4fv(this.addr,$)}function yF(J,Q){let $=_J(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function fF(J,Q){let $=_J(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function hF(J,Q){let $=_J(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function bF(J,Q){J.uniform1iv(this.addr,Q)}function xF(J,Q){J.uniform2iv(this.addr,Q)}function gF(J,Q){J.uniform3iv(this.addr,Q)}function pF(J,Q){J.uniform4iv(this.addr,Q)}function mF(J,Q){J.uniform1uiv(this.addr,Q)}function lF(J,Q){J.uniform2uiv(this.addr,Q)}function dF(J,Q){J.uniform3uiv(this.addr,Q)}function uF(J,Q){J.uniform4uiv(this.addr,Q)}function cF(J,Q,$){let W=this.cache,Z=Q.length,K=UW($,Z);if(!g9(W,K))J.uniform1iv(this.addr,K),p9(W,K);let Y;if(this.type===J.SAMPLER_2D_SHADOW)Y=GW(UU);else Y=HU;for(let X=0;X!==Z;++X)$.setTexture2D(Q[X]||Y,K[X])}function nF(J,Q,$){let W=this.cache,Z=Q.length,K=UW($,Z);if(!g9(W,K))J.uniform1iv(this.addr,K),p9(W,K);for(let Y=0;Y!==Z;++Y)$.setTexture3D(Q[Y]||NU,K[Y])}function sF(J,Q,$){let W=this.cache,Z=Q.length,K=UW($,Z);if(!g9(W,K))J.uniform1iv(this.addr,K),p9(W,K);let Y;if(this.type===J.SAMPLER_CUBE_SHADOW)Y=GW(GU);else Y=FU;for(let X=0;X!==Z;++X)$.setTextureCube(Q[X]||Y,K[X])}function iF(J,Q,$){let W=this.cache,Z=Q.length,K=UW($,Z);if(!g9(W,K))J.uniform1iv(this.addr,K),p9(W,K);for(let Y=0;Y!==Z;++Y)$.setTexture2DArray(Q[Y]||EU,K[Y])}function oF(J){switch(J){case 5126:return wF;case 35664:return SF;case 35665:return jF;case 35666:return vF;case 35674:return yF;case 35675:return fF;case 35676:return hF;case 5124:case 35670:return bF;case 35667:case 35671:return xF;case 35668:case 35672:return gF;case 35669:case 35673:return pF;case 5125:return mF;case 36294:return lF;case 36295:return dF;case 36296:return uF;case 35678:case 36198:case 36298:case 36306:case 35682:return cF;case 35679:case 36299:case 36307:return nF;case 35680:case 36300:case 36308:case 36293:return sF;case 36289:case 36303:case 36311:case 36292:return iF}}class qU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=TF(Q.type)}}class OU{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=oF(Q.type)}}class RU{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let Z=0,K=W.length;Z!==K;++Z){let Y=W[Z];Y.setValue(J,Q[Y.id],$)}}}var hK=/(\w+)(\])?(\[|\.)?/g;function nH(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function aF(J,Q,$){let W=J.name,Z=W.length;hK.lastIndex=0;while(!0){let K=hK.exec(W),Y=hK.lastIndex,X=K[1],H=K[2]==="]",U=K[3];if(H)X=X|0;if(U===void 0||U==="["&&Y+2===Z){nH($,U===void 0?new qU(X,J,Q):new OU(X,J,Q));break}else{let N=$.map[X];if(N===void 0)N=new RU(X),nH($,N);$=N}}}class BQ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let Y=J.getActiveUniform(Q,K),X=J.getUniformLocation(Q,Y.name);aF(Y,X,this)}let W=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)W.push(K);else Z.push(K);if(W.length>0)this.seq=W.concat(Z)}setValue(J,Q,$,W){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let Z=0,K=Q.length;Z!==K;++Z){let Y=Q[Z],X=$[Y.id];if(X.needsUpdate!==!1)Y.setValue(J,X.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,Z=J.length;W!==Z;++W){let K=J[W];if(K.id in Q)$.push(K)}return $}}function sH(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var rF=37297,tF=0;function eF(J,Q){let $=J.split(`
`),W=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let Y=Z;Y<K;Y++){let X=Y+1;W.push(`${X===Q?">":" "} ${X}: ${$[Y]}`)}return W.join(`
`)}var iH=new m0;function Jq(J){o0._getMatrix(iH,o0.workingColorSpace,J);let Q=`mat3( ${iH.elements.map(($)=>$.toFixed(4))} )`;switch(o0.getTransfer(J)){case $K:return[Q,"LinearTransferOETF"];case V9:return[Q,"sRGBTransferOETF"];default:return S0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function oH(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(W&&K==="")return"";let Y=/ERROR: 0:(\d+)/.exec(K);if(Y){let X=parseInt(Y[1]);return $.toUpperCase()+`

`+K+`

`+eF(J.getShaderSource(Q),X)}else return K}function Qq(J,Q){let $=Jq(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $q={[GZ]:"Linear",[EZ]:"Reinhard",[NZ]:"Cineon",[FZ]:"ACESFilmic",[OZ]:"AgX",[RZ]:"Neutral",[qZ]:"Custom"};function Wq(J,Q){let $=$q[Q];if($===void 0)return S0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var YW=new S;function Zq(){o0.getLuminanceCoefficients(YW);let J=YW.x.toFixed(4),Q=YW.y.toFixed(4),$=YW.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Kq(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(MQ).join(`
`)}function Yq(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function Xq(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<W;Z++){let K=J.getActiveAttrib(Q,Z),Y=K.name,X=1;if(K.type===J.FLOAT_MAT2)X=2;if(K.type===J.FLOAT_MAT3)X=3;if(K.type===J.FLOAT_MAT4)X=4;$[Y]={type:K.type,location:J.getAttribLocation(Q,Y),locationSize:X}}return $}function MQ(J){return J!==""}function aH(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function rH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var Hq=/^[ \t]*#include +<([\w\d./]+)>/gm;function xK(J){return J.replace(Hq,Uq)}function Uq(J,Q){let $=i0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return xK($)}var Gq=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tH(J){return J.replace(Gq,Eq)}function Eq(J,Q,$,W){let Z="";for(let K=parseInt(Q);K<parseInt($);K++)Z+=W.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function eH(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var Nq={[N6]:"SHADOWMAP_TYPE_PCF",[ZJ]:"SHADOWMAP_TYPE_VSM"};function Fq(J){return Nq[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qq={[YJ]:"ENVMAP_MODE_REFRACTION"};function Oq(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return qq[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rq={[QH]:"ENVMAP_BLENDING_MULTIPLY",[$H]:"ENVMAP_BLENDING_MIX",[WH]:"ENVMAP_BLENDING_ADD"};function Lq(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return Rq[J.combine]||"ENVMAP_BLENDING_NONE"}function Vq(J,Q,$,W){let Z=J.getContext(),K=$.defines,Y=$.vertexShader,X=$.fragmentShader,H=Fq($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=Oq($),N=Lq($),E=Kq($),F=Yq(K),q=Z.createProgram(),V,O,R=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(V=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(MQ).join(`
`),V.length>0)V+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(MQ).join(`
`),O.length>0)O+=`
`}else V=[eH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+H:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(MQ).join(`
`),O=[eH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+G:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+H:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==Y7?"#define TONE_MAPPING":"",$.toneMapping!==Y7?i0.tonemapping_pars_fragment:"",$.toneMapping!==Y7?Wq("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",i0.colorspace_pars_fragment,Qq("linearToOutputTexel",$.outputColorSpace),Zq(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(MQ).join(`
`);if(Y=xK(Y),Y=aH(Y,$),Y=rH(Y,$),X=xK(X),X=aH(X,$),X=rH(X,$),Y=tH(Y),X=tH(X),$.isRawShaderMaterial!==!0)R=`#version 300 es
`,V=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+V,O=["#define varying in",$.glslVersion===YK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===YK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let B=R+V+Y,M=R+O+X,D=sH(Z,Z.VERTEX_SHADER,B),P=sH(Z,Z.FRAGMENT_SHADER,M);if(Z.attachShader(q,D),Z.attachShader(q,P),$.index0AttributeName!==void 0)Z.bindAttribLocation(q,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(q,0,"position");Z.linkProgram(q);function k(y){if(J.debug.checkShaderErrors){let w=Z.getProgramInfoLog(q)||"",h=Z.getShaderInfoLog(D)||"",u=Z.getShaderInfoLog(P)||"",T=w.trim(),m=h.trim(),s=u.trim(),b=!0,Z0=!0;if(Z.getProgramParameter(q,Z.LINK_STATUS)===!1)if(b=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,q,D,P);else{let n=oH(Z,D,"vertex"),t=oH(Z,P,"fragment");g0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(q,Z.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+T+`
`+n+`
`+t)}else if(T!=="")S0("WebGLProgram: Program Info Log:",T);else if(m===""||s==="")Z0=!1;if(Z0)y.diagnostics={runnable:b,programLog:T,vertexShader:{log:m,prefix:V},fragmentShader:{log:s,prefix:O}}}Z.deleteShader(D),Z.deleteShader(P),L=new BQ(Z,q),C=Xq(Z,q)}let L;this.getUniforms=function(){if(L===void 0)k(this);return L};let C;this.getAttributes=function(){if(C===void 0)k(this);return C};let A=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=Z.getProgramParameter(q,rF);return A},this.destroy=function(){W.releaseStatesOfProgram(this),Z.deleteProgram(q),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=tF++,this.cacheKey=Q,this.usedTimes=1,this.program=q,this.vertexShader=D,this.fragmentShader=P,this}var Dq=0;class LU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let W=this._getShaderCacheForMaterial(J);if(W.has(Q)===!1)W.add(Q),Q.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new VU(J),Q.set(J,$);return $}}class VU{constructor(J){this.id=Dq++,this.code=J,this.usedTimes=0}}function Mq(J){return J===R6||J===T$||J===w$}function Bq(J,Q,$,W,Z,K){let Y=new KQ,X=new LU,H=new Set,U=[],G=new Map,N=W.logarithmicDepthBuffer,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(L){if(H.add(L),L===0)return"uv";return`uv${L}`}function q(L,C,A,y,w,h){let u=y.fog,T=w.geometry,m=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?y.environment:null,s=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,b=Q.get(L.envMap||m,s),Z0=E[L.type],n=W.precision;if(L.precision!==null){if(n=W.getMaxPrecision(L.precision),n!==L.precision)S0("WebGLProgram.getParameters:",L.precision,"not supported, using",n,"instead.")}let t=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,K0=t!==void 0?t.length:0,A0=0;if(T.morphAttributes.position!==void 0)A0=1;if(T.morphAttributes.normal!==void 0)A0=2;if(T.morphAttributes.color!==void 0)A0=3;let a,W0,P0,h0;if(Z0){let L0=N7[Z0];a=L0.vertexShader,W0=L0.fragmentShader}else{a=L.vertexShader,W0=L.fragmentShader;let L0=X.getVertexShaderStage(L),q9=X.getFragmentShaderStage(L);X.update(L,L0,q9),P0=L0.id,h0=q9.id}let b0=J.getRenderTarget(),k0=J.state.buffers.depth.getReversed(),E9=w.isInstancedMesh===!0,t0=w.isBatchedMesh===!0,c0=!!L.map,B9=!!L.matcap,Z9=!!b,w9=Z9&&b.isPMREMTexture===!0,j9=!!L.aoMap,q8=!!L.lightMap,k8=!!L.bumpMap&&L.wireframe===!1,v9=!!L.normalMap,e9=!!L.displacementMap,O8=!!L.emissiveMap,R8=!!L.metalnessMap,l8=!!L.roughnessMap,f=L.anisotropy>0,d8=L.clearcoat>0,F9=L.diffuseRoughness>0,m9=L.dispersion>0,q0=L.retroreflectivity>0,D9=L.iridescence>0,x0=L.sheen>0,l0=L.transmission>0,J8=f&&!!L.anisotropyMap,I=d8&&!!L.clearcoatMap,_=d8&&!!L.clearcoatNormalMap,x=d8&&!!L.clearcoatRoughnessMap,J0=F9&&!!L.diffuseRoughnessMap,r=D9&&!!L.iridescenceMap,X0=D9&&!!L.iridescenceThicknessMap,E0=x0&&!!L.sheenColorMap,d=x0&&!!L.sheenRoughnessMap,o=!!L.specularMap,U0=!!L.specularColorMap,j=!!L.specularIntensityMap,i=l0&&!!L.transmissionMap,c=l0&&!!L.thicknessMap,$0=!!L.gradientMap,Y0=!!L.alphaMap,F0=L.alphaTest>0,v0=!!L.alphaHash,j0=!!L.extensions,R0=Y7;if(L.toneMapped){if(b0===null||b0.isXRRenderTarget===!0)R0=J.toneMapping}let y0=w9?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,n0={shaderID:Z0,shaderType:L.type,shaderName:L.name,vertexShader:a,fragmentShader:W0,defines:L.defines,customVertexShaderID:P0,customFragmentShaderID:h0,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:n,batching:t0,batchingColor:t0&&w._colorsTexture!==null,instancing:E9,instancingColor:E9&&w.instanceColor!==null,instancingMorph:E9&&w.morphTexture!==null,outputColorSpace:b0===null?J.outputColorSpace:b0.isXRRenderTarget===!0?b0.texture.colorSpace:o0.workingColorSpace,alphaToCoverage:!!L.alphaToCoverage,map:c0,matcap:B9,envMap:Z9,envMapMode:Z9&&b.mapping,envMapPMREM:w9,envMapMaxLod:w9?y0.length-1:null,envMapSize:w9?y0[0].width:null,aoMap:j9,lightMap:q8,bumpMap:k8,normalMap:v9,displacementMap:e9,emissiveMap:O8,normalMapObjectSpace:v9&&L.normalMapType===EH,normalMapTangentSpace:v9&&L.normalMapType===QK,packedNormalMap:v9&&L.normalMapType===QK&&Mq(L.normalMap.format),metalnessMap:R8,roughnessMap:l8,anisotropy:f,anisotropyMap:J8,clearcoat:d8,clearcoatMap:I,clearcoatNormalMap:_,clearcoatRoughnessMap:x,diffuseRoughness:F9,diffuseRoughnessMap:J0,dispersion:m9,retroreflection:q0,iridescence:D9,iridescenceMap:r,iridescenceThicknessMap:X0,sheen:x0,sheenColorMap:E0,sheenRoughnessMap:d,specularMap:o,specularColorMap:U0,specularIntensityMap:j,transmission:l0,transmissionMap:i,thicknessMap:c,gradientMap:$0,opaque:L.transparent===!1&&L.blending===JQ&&L.alphaToCoverage===!1,alphaMap:Y0,alphaTest:F0,alphaHash:v0,combine:L.combine,mapUv:c0&&F(L.map.channel),aoMapUv:j9&&F(L.aoMap.channel),lightMapUv:q8&&F(L.lightMap.channel),bumpMapUv:k8&&F(L.bumpMap.channel),normalMapUv:v9&&F(L.normalMap.channel),displacementMapUv:e9&&F(L.displacementMap.channel),emissiveMapUv:O8&&F(L.emissiveMap.channel),metalnessMapUv:R8&&F(L.metalnessMap.channel),roughnessMapUv:l8&&F(L.roughnessMap.channel),anisotropyMapUv:J8&&F(L.anisotropyMap.channel),clearcoatMapUv:I&&F(L.clearcoatMap.channel),clearcoatNormalMapUv:_&&F(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:x&&F(L.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J0&&F(L.diffuseRoughnessMap.channel),iridescenceMapUv:r&&F(L.iridescenceMap.channel),iridescenceThicknessMapUv:X0&&F(L.iridescenceThicknessMap.channel),sheenColorMapUv:E0&&F(L.sheenColorMap.channel),sheenRoughnessMapUv:d&&F(L.sheenRoughnessMap.channel),specularMapUv:o&&F(L.specularMap.channel),specularColorMapUv:U0&&F(L.specularColorMap.channel),specularIntensityMapUv:j&&F(L.specularIntensityMap.channel),transmissionMapUv:i&&F(L.transmissionMap.channel),thicknessMapUv:c&&F(L.thicknessMap.channel),alphaMapUv:Y0&&F(L.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(v9||f),vertexNormals:!!T.attributes.normal,vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!T.attributes.uv&&(c0||Y0),fog:!!u,useFog:L.fog===!0,fogExp2:!!u&&u.isFogExp2,flatShading:L.wireframe===!1&&(L.flatShading===!0||T.attributes.normal===void 0&&v9===!1&&(L.isMeshLambertMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isMeshPhysicalMaterial)),sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:k0,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:K0,morphTextureStride:A0,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:h.filter((L0)=>L0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:L.dithering,shadowMapEnabled:J.shadowMap.enabled&&A.length>0,shadowMapType:J.shadowMap.type,toneMapping:R0,decodeVideoTexture:c0&&L.map.isVideoTexture===!0&&o0.getTransfer(L.map.colorSpace)===V9,decodeVideoTextureEmissive:O8&&L.emissiveMap.isVideoTexture===!0&&o0.getTransfer(L.emissiveMap.colorSpace)===V9,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===x9,flipSided:L.side===V8,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:j0&&L.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j0&&L.extensions.multiDraw===!0||t0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return n0.vertexUv1s=H.has(1),n0.vertexUv2s=H.has(2),n0.vertexUv3s=H.has(3),H.clear(),n0}function V(L){let C=[];if(L.shaderID)C.push(L.shaderID);else C.push(L.customVertexShaderID),C.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let A in L.defines)C.push(A),C.push(L.defines[A]);if(L.isRawShaderMaterial===!1)O(C,L),R(C,L),C.push(J.outputColorSpace);return C.push(L.customProgramCacheKey),C.join()}function O(L,C){L.push(C.precision),L.push(C.outputColorSpace),L.push(C.envMapMode),L.push(C.envMapPMREM),L.push(C.envMapMaxLod),L.push(C.envMapSize),L.push(C.mapUv),L.push(C.alphaMapUv),L.push(C.lightMapUv),L.push(C.aoMapUv),L.push(C.bumpMapUv),L.push(C.normalMapUv),L.push(C.displacementMapUv),L.push(C.emissiveMapUv),L.push(C.metalnessMapUv),L.push(C.roughnessMapUv),L.push(C.anisotropyMapUv),L.push(C.clearcoatMapUv),L.push(C.clearcoatNormalMapUv),L.push(C.clearcoatRoughnessMapUv),L.push(C.diffuseRoughnessMapUv),L.push(C.iridescenceMapUv),L.push(C.iridescenceThicknessMapUv),L.push(C.sheenColorMapUv),L.push(C.sheenRoughnessMapUv),L.push(C.specularMapUv),L.push(C.specularColorMapUv),L.push(C.specularIntensityMapUv),L.push(C.transmissionMapUv),L.push(C.thicknessMapUv),L.push(C.combine),L.push(C.fogExp2),L.push(C.sizeAttenuation),L.push(C.morphTargetsCount),L.push(C.numSunLights),L.push(C.numDirLights),L.push(C.numPointLights),L.push(C.numSpotLights),L.push(C.numSpotLightMaps),L.push(C.numHemiLights),L.push(C.numRectAreaLights),L.push(C.numSunLightShadows),L.push(C.numDirLightShadows),L.push(C.numPointLightShadows),L.push(C.numSpotLightShadows),L.push(C.numSpotLightShadowsWithMaps),L.push(C.numLightProbes),L.push(C.numLightProbeGrids),L.push(C.shadowMapType),L.push(C.toneMapping),L.push(C.numClippingPlanes),L.push(C.numClipIntersection),L.push(C.depthPacking)}function R(L,C){if(Y.disableAll(),C.instancing)Y.enable(0);if(C.instancingColor)Y.enable(1);if(C.instancingMorph)Y.enable(2);if(C.matcap)Y.enable(3);if(C.envMap)Y.enable(4);if(C.normalMapObjectSpace)Y.enable(5);if(C.normalMapTangentSpace)Y.enable(6);if(C.clearcoat)Y.enable(7);if(C.iridescence)Y.enable(8);if(C.alphaTest)Y.enable(9);if(C.vertexColors)Y.enable(10);if(C.vertexAlphas)Y.enable(11);if(C.vertexUv1s)Y.enable(12);if(C.vertexUv2s)Y.enable(13);if(C.vertexUv3s)Y.enable(14);if(C.vertexTangents)Y.enable(15);if(C.anisotropy)Y.enable(16);if(C.alphaHash)Y.enable(17);if(C.batching)Y.enable(18);if(C.dispersion)Y.enable(19);if(C.retroreflection)Y.enable(24);if(C.diffuseRoughness)Y.enable(25);if(C.batchingColor)Y.enable(20);if(C.gradientMap)Y.enable(21);if(C.packedNormalMap)Y.enable(22);if(C.vertexNormals)Y.enable(23);if(L.push(Y.mask),Y.disableAll(),C.fog)Y.enable(0);if(C.useFog)Y.enable(1);if(C.flatShading)Y.enable(2);if(C.logarithmicDepthBuffer)Y.enable(3);if(C.reversedDepthBuffer)Y.enable(4);if(C.skinning)Y.enable(5);if(C.morphTargets)Y.enable(6);if(C.morphNormals)Y.enable(7);if(C.morphColors)Y.enable(8);if(C.premultipliedAlpha)Y.enable(9);if(C.shadowMapEnabled)Y.enable(10);if(C.doubleSided)Y.enable(11);if(C.flipSided)Y.enable(12);if(C.useDepthPacking)Y.enable(13);if(C.dithering)Y.enable(14);if(C.transmission)Y.enable(15);if(C.sheen)Y.enable(16);if(C.opaque)Y.enable(17);if(C.pointsUvs)Y.enable(18);if(C.decodeVideoTexture)Y.enable(19);if(C.decodeVideoTextureEmissive)Y.enable(20);if(C.alphaToCoverage)Y.enable(21);if(C.numLightProbeGrids>0)Y.enable(22);if(C.hasPositionAttribute)Y.enable(23);L.push(Y.mask)}function B(L){let C=E[L.type],A;if(C){let y=N7[C];A=AH.clone(y.uniforms)}else A=L.uniforms;return A}function M(L,C){let A=G.get(C);if(A!==void 0)++A.usedTimes;else A=new Vq(J,C,L,Z),U.push(A),G.set(C,A);return A}function D(L){if(--L.usedTimes===0){let C=U.indexOf(L);U[C]=U[U.length-1],U.pop(),G.delete(L.cacheKey),L.destroy()}}function P(L){X.remove(L)}function k(){X.dispose()}return{getParameters:q,getProgramCacheKey:V,getUniforms:B,acquireProgram:M,releaseProgram:D,releaseShaderCache:P,programs:U,dispose:k}}function _q(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let X=J.get(Y);if(X===void 0)X={},J.set(Y,X);return X}function W(Y){J.delete(Y)}function Z(Y,X,H){J.get(Y)[X]=H}function K(){J=new WeakMap}return{has:Q,get:$,remove:W,update:Z,dispose:K}}function Cq(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function JU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function QU(){let J=[],Q=0,$=[],W=[],Z=[];function K(){Q=0,$.length=0,W.length=0,Z.length=0}function Y(E){let F=0;if(E.isInstancedMesh)F+=2;if(E.isSkinnedMesh)F+=1;return F}function X(E,F,q,V,O,R){let B=J[Q];if(B===void 0)B={id:E.id,object:E,geometry:F,material:q,materialVariant:Y(E),groupOrder:V,renderOrder:E.renderOrder,z:O,group:R},J[Q]=B;else B.id=E.id,B.object=E,B.geometry=F,B.material=q,B.materialVariant=Y(E),B.groupOrder=V,B.renderOrder=E.renderOrder,B.z=O,B.group=R;return Q++,B}function H(E,F,q,V,O,R,B){if(B.reversedDepth===!0)O=-O;let M=X(E,F,q,V,O,R);if(q.transmission>0)W.push(M);else if(q.transparent===!0)Z.push(M);else $.push(M)}function U(E,F,q,V,O,R){let B=X(E,F,q,V,O,R);if(q.transmission>0)W.unshift(B);else if(q.transparent===!0)Z.unshift(B);else $.unshift(B)}function G(E,F){if($.length>1)$.sort(E||Cq);if(W.length>1)W.sort(F||JU);if(Z.length>1)Z.sort(F||JU)}function N(){for(let E=Q,F=J.length;E<F;E++){let q=J[E];if(q.id===null)break;q.id=null,q.object=null,q.geometry=null,q.material=null,q.group=null}}return{opaque:$,transmissive:W,transparent:Z,init:K,push:H,unshift:U,finish:N,sort:G}}function zq(){let J=new WeakMap;function Q(W,Z){let K=J.get(W),Y;if(K===void 0)Y=new QU,J.set(W,[Y]);else if(Z>=K.length)Y=new QU,K.push(Y);else Y=K[Z];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function Pq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new S,color:new f0};break;case"SpotLight":$={position:new S,direction:new S,color:new f0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new S,color:new f0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new S,skyColor:new f0,groundColor:new f0};break;case"RectAreaLight":$={color:new f0,position:new S,halfWidth:new S,halfHeight:new S};break}return J[Q.id]=$,$}}}function kq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var Iq=0;function Aq(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function Tq(J){let Q=new Pq,$=kq(),W={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)W.probe.push(new S);let Z=new S,K=new p0,Y=new p0;function X(U){let G=0,N=0,E=0;for(let h=0;h<9;h++)W.probe[h].set(0,0,0);let F=0,q=0,V=0,O=0,R=0,B=0,M=0,D=0,P=0,k=0,L=0,C=0,A=0,y=0;U.sort(Aq);for(let h=0,u=U.length;h<u;h++){let T=U[h],m=T.color,s=T.intensity,b=T.distance,Z0=null;if(T.shadow&&T.shadow.map)if(T.shadow.map.texture.format===R6)Z0=T.shadow.map.texture;else Z0=T.shadow.map.depthTexture||T.shadow.map.texture;if(T.isAmbientLight)G+=m.r*s,N+=m.g*s,E+=m.b*s;else if(T.isLightProbe){for(let n=0;n<9;n++)W.probe[n].addScaledVector(T.sh.coefficients[n],s);y++}else if(T.isSunLight){let n=Q.get(T);if(n.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let t=T.shadow,K0=$.get(T);K0.shadowIntensity=t.intensity,K0.shadowBias=t.bias,K0.shadowNormalBias=t.normalBias,K0.shadowRadius=t.radius,K0.shadowMapSize.copy(t.mapSize).multiply(t.getFrameExtents()),W.sunShadow[q]=K0,W.sunShadowMap[q]=Z0;let A0=t.getViewportCount();for(let a=0;a<A0;a++)W.sunShadowMatrix[V+a]=t.getMatrix(a),W.sunShadowCascade[V+a]=t._cascadeData[a];V+=A0,q++}W.sun[F]=n,F++}else if(T.isDirectionalLight){let n=Q.get(T);if(n.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let t=T.shadow,K0=$.get(T);K0.shadowIntensity=t.intensity,K0.shadowBias=t.bias,K0.shadowNormalBias=t.normalBias,K0.shadowRadius=t.radius,K0.shadowMapSize=t.mapSize,W.directionalShadow[O]=K0,W.directionalShadowMap[O]=Z0,W.directionalShadowMatrix[O]=T.shadow.matrix,P++}W.directional[O]=n,O++}else if(T.isSpotLight){let n=Q.get(T);n.position.setFromMatrixPosition(T.matrixWorld),n.color.copy(m).multiplyScalar(s),n.distance=b,n.coneCos=Math.cos(T.angle),n.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),n.decay=T.decay,W.spot[B]=n;let t=T.shadow;if(T.map){if(W.spotLightMap[C]=T.map,C++,t.updateMatrices(T),T.castShadow)A++}if(W.spotLightMatrix[B]=t.matrix,T.castShadow){let K0=$.get(T);K0.shadowIntensity=t.intensity,K0.shadowBias=t.bias,K0.shadowNormalBias=t.normalBias,K0.shadowRadius=t.radius,K0.shadowMapSize=t.mapSize,W.spotShadow[B]=K0,W.spotShadowMap[B]=Z0,L++}B++}else if(T.isRectAreaLight){let n=Q.get(T);n.color.copy(m).multiplyScalar(s),n.halfWidth.set(T.width*0.5,0,0),n.halfHeight.set(0,T.height*0.5,0),W.rectArea[M]=n,M++}else if(T.isPointLight){let n=Q.get(T);if(n.color.copy(T.color).multiplyScalar(T.intensity),n.distance=T.distance,n.decay=T.decay,T.castShadow){let t=T.shadow,K0=$.get(T);K0.shadowIntensity=t.intensity,K0.shadowBias=t.bias,K0.shadowNormalBias=t.normalBias,K0.shadowRadius=t.radius,K0.shadowMapSize=t.mapSize,K0.shadowCameraNear=t.camera.near,K0.shadowCameraFar=t.camera.far,W.pointShadow[R]=K0,W.pointShadowMap[R]=Z0,W.pointShadowMatrix[R]=T.shadow.matrix,k++}W.point[R]=n,R++}else if(T.isHemisphereLight){let n=Q.get(T);n.skyColor.copy(T.color).multiplyScalar(s),n.groundColor.copy(T.groundColor).multiplyScalar(s),W.hemi[D]=n,D++}}if(M>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=O0.LTC_FLOAT_1,W.rectAreaLTC2=O0.LTC_FLOAT_2;else W.rectAreaLTC1=O0.LTC_HALF_1,W.rectAreaLTC2=O0.LTC_HALF_2;W.ambient[0]=G,W.ambient[1]=N,W.ambient[2]=E;let w=W.hash;if(w.sunLength!==F||w.directionalLength!==O||w.pointLength!==R||w.spotLength!==B||w.rectAreaLength!==M||w.hemiLength!==D||w.numSunShadows!==q||w.numDirectionalShadows!==P||w.numPointShadows!==k||w.numSpotShadows!==L||w.numSpotMaps!==C||w.numLightProbes!==y)W.sun.length=F,W.directional.length=O,W.spot.length=B,W.rectArea.length=M,W.point.length=R,W.hemi.length=D,W.sunShadow.length=q,W.sunShadowMap.length=q,W.sunShadowMatrix.length=V,W.sunShadowCascade.length=V,W.directionalShadow.length=P,W.directionalShadowMap.length=P,W.directionalShadowMatrix.length=P,W.pointShadow.length=k,W.pointShadowMap.length=k,W.pointShadowMatrix.length=k,W.spotShadow.length=L,W.spotShadowMap.length=L,W.spotLightMatrix.length=L+C-A,W.spotLightMap.length=C,W.numSpotLightShadowsWithMaps=A,W.numLightProbes=y,w.sunLength=F,w.directionalLength=O,w.pointLength=R,w.spotLength=B,w.rectAreaLength=M,w.hemiLength=D,w.numSunShadows=q,w.numDirectionalShadows=P,w.numPointShadows=k,w.numSpotShadows=L,w.numSpotMaps=C,w.numLightProbes=y,W.version=Iq++}function H(U,G){let N=0,E=0,F=0,q=0,V=0,O=0,R=G.matrixWorldInverse;for(let B=0,M=U.length;B<M;B++){let D=U[B];if(D.isSunLight){let P=W.sun[N];P.direction.setFromMatrixPosition(D.matrixWorld),P.direction.transformDirection(R),N++}else if(D.isDirectionalLight){let P=W.directional[E];P.direction.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(Z),P.direction.transformDirection(R),E++}else if(D.isSpotLight){let P=W.spot[q];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(R),P.direction.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(Z),P.direction.transformDirection(R),q++}else if(D.isRectAreaLight){let P=W.rectArea[V];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(R),Y.identity(),K.copy(D.matrixWorld),K.premultiply(R),Y.extractRotation(K),P.halfWidth.set(D.width*0.5,0,0),P.halfHeight.set(0,D.height*0.5,0),P.halfWidth.applyMatrix4(Y),P.halfHeight.applyMatrix4(Y),V++}else if(D.isPointLight){let P=W.point[F];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(R),F++}else if(D.isHemisphereLight){let P=W.hemi[O];P.direction.setFromMatrixPosition(D.matrixWorld),P.direction.transformDirection(R),O++}}}return{setup:X,setupView:H,state:W}}function $U(J){let Q=new Tq(J),$=[],W=[],Z=[];function K(N){G.camera=N,$.length=0,W.length=0,Z.length=0}function Y(N){if(N.isLightProbeGrid)Z.push(N);else $.push(N)}function X(N){W.push(N)}function H(){Q.setup($),Z.sort((N,E)=>N.priority-E.priority||N.id-E.id)}function U(N){Q.setupView($,N)}let G={lightsArray:$,shadowsArray:W,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:G,setupLights:H,setupLightsView:U,pushLight:Y,pushShadow:X}}function wq(J){let Q=new WeakMap;function $(Z,K=0){let Y=Q.get(Z),X;if(Y===void 0)X=new $U(J),Q.set(Z,[X]);else if(K>=Y.length)X=new $U(J),Y.push(X);else X=Y[K];return X}function W(){Q=new WeakMap}return{get:$,dispose:W}}var Sq=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jq=`uniform sampler2D shadow_pass;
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
}`,vq=[new S(1,0,0),new S(-1,0,0),new S(0,1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1)],yq=[new S(0,-1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1),new S(0,-1,0),new S(0,-1,0)],WU=new p0,DQ=new S,bK=new S;function fq(J,Q,$){let W=new G6,Z=new H0,K=new H0,Y=new O9,X=new _K,H=new CK,U={},G=$.maxTextureSize,N={[K7]:V8,[V8]:K7,[x9]:x9},E=new J7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H0},radius:{value:4}},vertexShader:Sq,fragmentShader:jq}),F=E.clone();F.defines.HORIZONTAL_PASS=1;let q=new N9;q.setAttribute("position",new S9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let V=new n9(q,E),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=N6;let R=this.type;this.render=function(k,L,C){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(k.length===0)return;if(this.type===IX)S0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=N6;let A=J.getRenderTarget(),y=J.getActiveCubeFace(),w=J.getActiveMipmapLevel(),h=J.state;if(h.setBlending(F6),h.buffers.depth.getReversed()===!0)h.buffers.color.setClear(0,0,0,0);else h.buffers.color.setClear(1,1,1,1);h.buffers.depth.setTest(!0),h.setScissorTest(!1);let u=R!==this.type;if(u)L.traverse(function(T){if(T.material)if(Array.isArray(T.material))T.material.forEach((m)=>m.needsUpdate=!0);else T.material.needsUpdate=!0});for(let T=0,m=k.length;T<m;T++){let s=k[T],b=s.shadow;if(b===void 0){S0("WebGLShadowMap:",s,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;Z.copy(b.mapSize);let Z0=b.getFrameExtents();if(Z.multiply(Z0),K.copy(b.mapSize),Z.x>G||Z.y>G){if(Z.x>G)K.x=Math.floor(G/Z0.x),Z.x=K.x*Z0.x,b.mapSize.x=K.x;if(Z.y>G)K.y=Math.floor(G/Z0.y),Z.y=K.y*Z0.y,b.mapSize.y=K.y}let n=J.state.buffers.depth.getReversed();if(b.camera._reversedDepth=n,b.map===null||u===!0){if(b.map!==null){if(b.map.depthTexture!==null)b.map.depthTexture.dispose(),b.map.depthTexture=null;b.map.dispose()}if(this.type===ZJ){if(s.isPointLight){S0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new x8(Z.x,Z.y,{format:R6,type:X7,minFilter:K8,magFilter:K8,generateMipmaps:!1}),b.map.texture.name=s.name+".shadowMap",b.map.depthTexture=new u7(Z.x,Z.y,k7),b.map.depthTexture.name=s.name+".shadowMapDepth",b.map.depthTexture.format=EJ,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=o8,b.map.depthTexture.magFilter=o8}else{if(s.isPointLight)b.map=new HW(Z.x),b.map.depthTexture=new u$(Z.x,l7);else b.map=new x8(Z.x,Z.y),b.map.depthTexture=new u7(Z.x,Z.y,l7);if(b.map.depthTexture.name=s.name+".shadowMap",b.map.depthTexture.format=EJ,this.type===N6)b.map.depthTexture.compareFunction=n?ZK:WK,b.map.depthTexture.minFilter=K8,b.map.depthTexture.magFilter=K8;else b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=o8,b.map.depthTexture.magFilter=o8}b.camera.updateProjectionMatrix()}if(b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==Z.x||b.map.height!==Z.y))b.map.setSize(Z.x,Z.y);let t=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();if(s.isPointLight!==!0)b.updateMatrices(s,C);let K0=(b.camera.layers.mask&4294967294)!==0?b.camera.layers:C.layers;for(let A0=0;A0<t;A0++){let a=b.getCamera(A0);if(s.isPointLight){let{camera:W0,matrix:P0}=b,h0=s.distance||W0.far;if(h0!==W0.far)W0.far=h0,W0.updateProjectionMatrix();DQ.setFromMatrixPosition(s.matrixWorld),W0.position.copy(DQ),bK.copy(W0.position),bK.add(vq[A0]),W0.up.copy(yq[A0]),W0.lookAt(bK),W0.updateMatrixWorld(),P0.makeTranslation(-DQ.x,-DQ.y,-DQ.z),WU.multiplyMatrices(W0.projectionMatrix,W0.matrixWorldInverse),b._frustum.setFromProjectionMatrix(WU,W0.coordinateSystem,W0.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)J.setRenderTarget(b.map,A0),J.clear();else{if(A0===0)J.setRenderTarget(b.map),J.clear();let W0=b.getViewport(A0);Y.set(K.x*W0.x,K.y*W0.y,K.x*W0.z,K.y*W0.w),h.viewport(Y)}W=b.getFrustum(A0),D(L,C,a,s,K0,this.type)}if(b.isPointLightShadow!==!0&&this.type===ZJ)B(b,C);b.needsUpdate=!1}R=this.type,O.needsUpdate=!1,J.setRenderTarget(A,y,w)};function B(k,L){let C=Q.update(V);if(E.defines.VSM_SAMPLES!==k.blurSamples)E.defines.VSM_SAMPLES=k.blurSamples,F.defines.VSM_SAMPLES=k.blurSamples,E.needsUpdate=!0,F.needsUpdate=!0;if(k.mapPass===null)k.mapPass=new x8(Z.x,Z.y,{format:R6,type:X7});else if(k.mapPass.width!==k.map.width||k.mapPass.height!==k.map.height)k.mapPass.setSize(k.map.width,k.map.height);E.uniforms.shadow_pass.value=k.map.depthTexture,E.uniforms.resolution.value.set(k.map.width,k.map.height),E.uniforms.radius.value=k.radius,J.setRenderTarget(k.mapPass),J.clear(),J.renderBufferDirect(L,null,C,E,V,null),F.uniforms.shadow_pass.value=k.mapPass.texture,F.uniforms.resolution.value.set(k.map.width,k.map.height),F.uniforms.radius.value=k.radius,J.setRenderTarget(k.map),J.clear(),J.renderBufferDirect(L,null,C,F,V,null)}function M(k,L,C,A){let y=null,w=C.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(w!==void 0)y=w;else if(y=C.isPointLight===!0?H:X,J.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let h=y.uuid,u=L.uuid,T=U[h];if(T===void 0)T={},U[h]=T;let m=T[u];if(m===void 0)m=y.clone(),T[u]=m,L.addEventListener("dispose",P);y=m}if(y.visible=L.visible,y.wireframe=L.wireframe,A===ZJ)y.side=L.shadowSide!==null?L.shadowSide:L.side;else y.side=L.shadowSide!==null?L.shadowSide:N[L.side];if(y.alphaMap=L.alphaMap,y.alphaTest=L.alphaToCoverage===!0?0.5:L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let h=J.properties.get(y);h.light=C}return y}function D(k,L,C,A,y,w){if(k.visible===!1)return;if(k.layers.test(y)&&(k.isMesh||k.isLine||k.isPoints)){if((k.castShadow||k.receiveShadow&&w===ZJ)&&(!k.frustumCulled||k.intersectsFrustum(W))){k.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,k.matrixWorld);let T=Q.update(k),m=k.material;if(Array.isArray(m)){let s=T.groups;for(let b=0,Z0=s.length;b<Z0;b++){let n=s[b],t=m[n.materialIndex];if(t&&t.visible){let K0=M(k,t,A,w);k.onBeforeShadow(J,k,L,C,T,K0,n),J.renderBufferDirect(C,null,T,K0,k,n),k.onAfterShadow(J,k,L,C,T,K0,n)}}}else if(m.visible){let s=M(k,m,A,w);k.onBeforeShadow(J,k,L,C,T,s,null),J.renderBufferDirect(C,null,T,s,k,null),k.onAfterShadow(J,k,L,C,T,s,null)}}}let u=k.children;for(let T=0,m=u.length;T<m;T++)D(u[T],L,C,A,y,w)}function P(k){k.target.removeEventListener("dispose",P);for(let C in U){let A=U[C],y=k.target.uuid;if(y in A)A[y].dispose(),delete A[y]}}}function hq(J,Q){function $(){let j=!1,i=new O9,c=null,$0=new O9(0,0,0,0);return{setMask:function(Y0){if(c!==Y0&&!j)J.colorMask(Y0,Y0,Y0,Y0),c=Y0},setLocked:function(Y0){j=Y0},setClear:function(Y0,F0,v0,j0,R0){if(R0===!0)Y0*=j0,F0*=j0,v0*=j0;if(i.set(Y0,F0,v0,j0),$0.equals(i)===!1)J.clearColor(Y0,F0,v0,j0),$0.copy(i)},reset:function(){j=!1,c=null,$0.set(-1,0,0,0)}}}function W(){let j=!1,i=!1,c=null,$0=null,Y0=null;return{setReversed:function(F0){if(i!==F0){let v0=Q.get("EXT_clip_control");if(F0)v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.ZERO_TO_ONE_EXT);else v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.NEGATIVE_ONE_TO_ONE_EXT);i=F0;let j0=Y0;Y0=null,this.setClear(j0)}},getReversed:function(){return i},setTest:function(F0){if(F0)k0(J.DEPTH_TEST);else E9(J.DEPTH_TEST)},setMask:function(F0){if(c!==F0&&!j)J.depthMask(F0),c=F0},setFunc:function(F0){if(i)F0=MH[F0];if($0!==F0){switch(F0){case iX:J.depthFunc(J.NEVER);break;case oX:J.depthFunc(J.ALWAYS);break;case aX:J.depthFunc(J.LESS);break;case UZ:J.depthFunc(J.LEQUAL);break;case rX:J.depthFunc(J.EQUAL);break;case tX:J.depthFunc(J.GEQUAL);break;case eX:J.depthFunc(J.GREATER);break;case JH:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}$0=F0}},setLocked:function(F0){j=F0},setClear:function(F0){if(Y0!==F0){if(Y0=F0,i)F0=1-F0;J.clearDepth(F0)}},reset:function(){j=!1,c=null,$0=null,Y0=null,i=!1}}}function Z(){let j=!1,i=null,c=null,$0=null,Y0=null,F0=null,v0=null,j0=null,R0=null;return{setTest:function(y0){if(!j)if(y0)k0(J.STENCIL_TEST);else E9(J.STENCIL_TEST)},setMask:function(y0){if(i!==y0&&!j)J.stencilMask(y0),i=y0},setFunc:function(y0,n0,L0){if(c!==y0||$0!==n0||Y0!==L0)J.stencilFunc(y0,n0,L0),c=y0,$0=n0,Y0=L0},setOp:function(y0,n0,L0){if(F0!==y0||v0!==n0||j0!==L0)J.stencilOp(y0,n0,L0),F0=y0,v0=n0,j0=L0},setLocked:function(y0){j=y0},setClear:function(y0){if(R0!==y0)J.clearStencil(y0),R0=y0},reset:function(){j=!1,i=null,c=null,$0=null,Y0=null,F0=null,v0=null,j0=null,R0=null}}}let K=new $,Y=new W,X=new Z,H={},U=new WeakMap,G={},N={},E={},F=new WeakMap,q=[],V=null,O=!1,R=null,B=null,M=null,D=null,P=null,k=null,L=null,C=new f0(0,0,0),A=0,y=!1,w=null,h=null,u=null,T=null,m=null,s=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,Z0=0,n=J.getParameter(J.VERSION);if(n.indexOf("WebGL")!==-1)Z0=parseFloat(/^WebGL (\d)/.exec(n)[1]),b=Z0>=1;else if(n.indexOf("OpenGL ES")!==-1)Z0=parseFloat(/^OpenGL ES (\d)/.exec(n)[1]),b=Z0>=2;let t=null,K0={},A0=J.getParameter(J.SCISSOR_BOX),a=J.getParameter(J.VIEWPORT),W0=new O9().fromArray(A0),P0=new O9().fromArray(a);function h0(j,i,c,$0){let Y0=new Uint8Array(4),F0=J.createTexture();J.bindTexture(j,F0),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let v0=0;v0<c;v0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(i,0,J.RGBA,1,1,$0,0,J.RGBA,J.UNSIGNED_BYTE,Y0);else J.texImage2D(i+v0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,Y0);return F0}let b0={};b0[J.TEXTURE_2D]=h0(J.TEXTURE_2D,J.TEXTURE_2D,1),b0[J.TEXTURE_CUBE_MAP]=h0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),b0[J.TEXTURE_2D_ARRAY]=h0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),b0[J.TEXTURE_3D]=h0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),Y.setClear(1),X.setClear(0),k0(J.DEPTH_TEST),Y.setFunc(UZ),k8(!1),v9(YZ),k0(J.CULL_FACE),j9(F6);function k0(j){if(G[j]!==!0)J.enable(j),G[j]=!0}function E9(j){if(G[j]!==!1)J.disable(j),G[j]=!1}function t0(j,i){if(E[j]!==i){if(J.bindFramebuffer(j,i),E[j]=i,j===J.DRAW_FRAMEBUFFER)E[J.FRAMEBUFFER]=i;if(j===J.FRAMEBUFFER)E[J.DRAW_FRAMEBUFFER]=i;return!0}return!1}function c0(j,i){let c=q,$0=!1;if(j){if(c=F.get(i),c===void 0)c=[],F.set(i,c);let Y0=j.textures;if(c.length!==Y0.length||c[0]!==J.COLOR_ATTACHMENT0){for(let F0=0,v0=Y0.length;F0<v0;F0++)c[F0]=J.COLOR_ATTACHMENT0+F0;c.length=Y0.length,$0=!0}}else if(c[0]!==J.BACK)c[0]=J.BACK,$0=!0;if($0)J.drawBuffers(c)}function B9(j){if(V!==j)return J.useProgram(j),V=j,!0;return!1}let Z9={[KJ]:J.FUNC_ADD,[TX]:J.FUNC_SUBTRACT,[wX]:J.FUNC_REVERSE_SUBTRACT};Z9[SX]=J.MIN,Z9[jX]=J.MAX;let w9={[vX]:J.ZERO,[yX]:J.ONE,[fX]:J.SRC_COLOR,[bX]:J.SRC_ALPHA,[dX]:J.SRC_ALPHA_SATURATE,[mX]:J.DST_COLOR,[gX]:J.DST_ALPHA,[hX]:J.ONE_MINUS_SRC_COLOR,[xX]:J.ONE_MINUS_SRC_ALPHA,[lX]:J.ONE_MINUS_DST_COLOR,[pX]:J.ONE_MINUS_DST_ALPHA,[uX]:J.CONSTANT_COLOR,[cX]:J.ONE_MINUS_CONSTANT_COLOR,[nX]:J.CONSTANT_ALPHA,[sX]:J.ONE_MINUS_CONSTANT_ALPHA};function j9(j,i,c,$0,Y0,F0,v0,j0,R0,y0){if(j===F6){if(O===!0)E9(J.BLEND),O=!1;return}if(O===!1)k0(J.BLEND),O=!0;if(j!==AX){if(j!==R||y0!==y){if(B!==KJ||P!==KJ)J.blendEquation(J.FUNC_ADD),B=KJ,P=KJ;if(y0)switch(j){case JQ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case D8:J.blendFunc(J.ONE,J.ONE);break;case XZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case HZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:g0("WebGLState: Invalid blending: ",j);break}else switch(j){case JQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case D8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case XZ:g0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case HZ:g0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:g0("WebGLState: Invalid blending: ",j);break}M=null,D=null,k=null,L=null,C.set(0,0,0),A=0,R=j,y=y0}return}if(Y0=Y0||i,F0=F0||c,v0=v0||$0,i!==B||Y0!==P)J.blendEquationSeparate(Z9[i],Z9[Y0]),B=i,P=Y0;if(c!==M||$0!==D||F0!==k||v0!==L)J.blendFuncSeparate(w9[c],w9[$0],w9[F0],w9[v0]),M=c,D=$0,k=F0,L=v0;if(j0.equals(C)===!1||R0!==A)J.blendColor(j0.r,j0.g,j0.b,R0),C.copy(j0),A=R0;R=j,y=!1}function q8(j,i){j.side===x9?E9(J.CULL_FACE):k0(J.CULL_FACE);let c=j.side===V8;if(i)c=!c;k8(c),j.blending===JQ&&j.transparent===!1?j9(F6):j9(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),Y.setFunc(j.depthFunc),Y.setTest(j.depthTest),Y.setMask(j.depthWrite),K.setMask(j.colorWrite);let $0=j.stencilWrite;if(X.setTest($0),$0)X.setMask(j.stencilWriteMask),X.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),X.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);O8(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?k0(J.SAMPLE_ALPHA_TO_COVERAGE):E9(J.SAMPLE_ALPHA_TO_COVERAGE)}function k8(j){if(w!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);w=j}}function v9(j){if(j!==PX){if(k0(J.CULL_FACE),j!==h)if(j===YZ)J.cullFace(J.BACK);else if(j===kX)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else E9(J.CULL_FACE);h=j}function e9(j){if(j!==u){if(b)J.lineWidth(j);u=j}}function O8(j,i,c){if(j){if(k0(J.POLYGON_OFFSET_FILL),T!==i||m!==c){if(T=i,m=c,Y.getReversed())i=-i,c=-c;J.polygonOffset(i,c)}}else E9(J.POLYGON_OFFSET_FILL)}function R8(j){if(j)k0(J.SCISSOR_TEST);else E9(J.SCISSOR_TEST)}function l8(j){if(j===void 0)j=J.TEXTURE0+s-1;if(t!==j)J.activeTexture(j),t=j}function f(j,i,c){if(c===void 0)if(t===null)c=J.TEXTURE0+s-1;else c=t;let $0=K0[c];if($0===void 0)$0={type:void 0,texture:void 0},K0[c]=$0;if($0.type!==j||$0.texture!==i){if(t!==c)J.activeTexture(c),t=c;J.bindTexture(j,i||b0[j]),$0.type=j,$0.texture=i}}function d8(){let j=K0[t];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function F9(){try{J.compressedTexImage2D(...arguments)}catch(j){g0("WebGLState:",j)}}function m9(){try{J.compressedTexImage3D(...arguments)}catch(j){g0("WebGLState:",j)}}function q0(){try{J.texSubImage2D(...arguments)}catch(j){g0("WebGLState:",j)}}function D9(){try{J.texSubImage3D(...arguments)}catch(j){g0("WebGLState:",j)}}function x0(){try{J.compressedTexSubImage2D(...arguments)}catch(j){g0("WebGLState:",j)}}function l0(){try{J.compressedTexSubImage3D(...arguments)}catch(j){g0("WebGLState:",j)}}function J8(){try{J.texStorage2D(...arguments)}catch(j){g0("WebGLState:",j)}}function I(){try{J.texStorage3D(...arguments)}catch(j){g0("WebGLState:",j)}}function _(){try{J.texImage2D(...arguments)}catch(j){g0("WebGLState:",j)}}function x(){try{J.texImage3D(...arguments)}catch(j){g0("WebGLState:",j)}}function J0(j){if(N[j]!==void 0)return N[j];else return J.getParameter(j)}function r(j,i){if(N[j]!==i)J.pixelStorei(j,i),N[j]=i}function X0(j){if(W0.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),W0.copy(j)}function E0(j){if(P0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),P0.copy(j)}function d(j,i){let c=U.get(i);if(c===void 0)c=new WeakMap,U.set(i,c);let $0=c.get(j);if($0===void 0)$0=J.getUniformBlockIndex(i,j.name),J.uniformBlockBinding(i,$0,$0),c.set(j,$0)}function o(j,i,c){let Y0=U.get(i).get(j);if(H[Y0]!==c)J.bindBufferBase(J.UNIFORM_BUFFER,Y0,c),H[Y0]=c}function U0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},N={},t=null,K0={},E={},H={},F=new WeakMap,q=[],V=null,O=!1,R=null,B=null,M=null,D=null,P=null,k=null,L=null,C=new f0(0,0,0),A=0,y=!1,w=null,h=null,u=null,T=null,m=null,W0.set(0,0,J.canvas.width,J.canvas.height),P0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),Y.reset(),X.reset()}return{buffers:{color:K,depth:Y,stencil:X},enable:k0,disable:E9,bindFramebuffer:t0,drawBuffers:c0,useProgram:B9,setBlending:j9,setMaterial:q8,setFlipSided:k8,setCullFace:v9,setLineWidth:e9,setPolygonOffset:O8,setScissorTest:R8,activeTexture:l8,bindTexture:f,unbindTexture:d8,compressedTexImage2D:F9,compressedTexImage3D:m9,texImage2D:_,texImage3D:x,pixelStorei:r,getParameter:J0,updateUBOMapping:d,uniformBlockBinding:o,texStorage2D:J8,texStorage3D:I,texSubImage2D:q0,texSubImage3D:D9,compressedTexSubImage2D:x0,compressedTexSubImage3D:l0,scissor:X0,viewport:E0,reset:U0}}function bq(J,Q,$,W,Z,K,Y){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new H0,G=new WeakMap,N=new Set,E,F=new WeakMap,q=new Set,V=new FinalizationRegistry((I)=>q.delete(I)),O=!1;try{O=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function R(I,_){return O?new OffscreenCanvas(I,_):JJ("canvas")}function B(I,_,x){let J0=1,r=J8(I);if(r.width>x||r.height>x)J0=x/Math.max(r.width,r.height);if(J0<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X0=Math.floor(J0*r.width),E0=Math.floor(J0*r.height);if(E===void 0)E=R(X0,E0);let d=_?R(X0,E0):E;return d.width=X0,d.height=E0,d.getContext("2d").drawImage(I,0,0,X0,E0),S0("WebGLRenderer: Texture has been resized from ("+r.width+"x"+r.height+") to ("+X0+"x"+E0+")."),d}else{if("data"in I)S0("WebGLRenderer: Image in DataTexture is too big ("+r.width+"x"+r.height+").");return I}return I}function M(I){return I.generateMipmaps}function D(I){J.generateMipmap(I)}function P(I){if(I.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function k(I,_,x,J0,r,X0=!1){if(I!==null){if(J[I]!==void 0)return J[I];S0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let E0;if(J0){if(E0=Q.get("EXT_texture_norm16"),!E0)S0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let d=_;if(_===J.RED){if(x===J.FLOAT)d=J.R32F;if(x===J.HALF_FLOAT)d=J.R16F;if(x===J.UNSIGNED_BYTE)d=J.R8;if(x===J.UNSIGNED_SHORT&&E0)d=E0.R16_EXT;if(x===J.SHORT&&E0)d=E0.R16_SNORM_EXT}if(_===J.RED_INTEGER){if(x===J.UNSIGNED_BYTE)d=J.R8UI;if(x===J.UNSIGNED_SHORT)d=J.R16UI;if(x===J.UNSIGNED_INT)d=J.R32UI;if(x===J.BYTE)d=J.R8I;if(x===J.SHORT)d=J.R16I;if(x===J.INT)d=J.R32I}if(_===J.RG){if(x===J.FLOAT)d=J.RG32F;if(x===J.HALF_FLOAT)d=J.RG16F;if(x===J.UNSIGNED_BYTE)d=J.RG8;if(x===J.UNSIGNED_SHORT&&E0)d=E0.RG16_EXT;if(x===J.SHORT&&E0)d=E0.RG16_SNORM_EXT}if(_===J.RG_INTEGER){if(x===J.UNSIGNED_BYTE)d=J.RG8UI;if(x===J.UNSIGNED_SHORT)d=J.RG16UI;if(x===J.UNSIGNED_INT)d=J.RG32UI;if(x===J.BYTE)d=J.RG8I;if(x===J.SHORT)d=J.RG16I;if(x===J.INT)d=J.RG32I}if(_===J.RGB_INTEGER){if(x===J.UNSIGNED_BYTE)d=J.RGB8UI;if(x===J.UNSIGNED_SHORT)d=J.RGB16UI;if(x===J.UNSIGNED_INT)d=J.RGB32UI;if(x===J.BYTE)d=J.RGB8I;if(x===J.SHORT)d=J.RGB16I;if(x===J.INT)d=J.RGB32I}if(_===J.RGBA_INTEGER){if(x===J.UNSIGNED_BYTE)d=J.RGBA8UI;if(x===J.UNSIGNED_SHORT)d=J.RGBA16UI;if(x===J.UNSIGNED_INT)d=J.RGBA32UI;if(x===J.BYTE)d=J.RGBA8I;if(x===J.SHORT)d=J.RGBA16I;if(x===J.INT)d=J.RGBA32I}if(_===J.RGB){if(x===J.UNSIGNED_SHORT&&E0)d=E0.RGB16_EXT;if(x===J.SHORT&&E0)d=E0.RGB16_SNORM_EXT;if(x===J.UNSIGNED_INT_5_9_9_9_REV)d=J.RGB9_E5;if(x===J.UNSIGNED_INT_10F_11F_11F_REV)d=J.R11F_G11F_B10F}if(_===J.RGBA){let o=X0?$K:o0.getTransfer(r);if(x===J.FLOAT)d=J.RGBA32F;if(x===J.HALF_FLOAT)d=J.RGBA16F;if(x===J.UNSIGNED_BYTE)d=o===V9?J.SRGB8_ALPHA8:J.RGBA8;if(x===J.UNSIGNED_SHORT&&E0)d=E0.RGBA16_EXT;if(x===J.SHORT&&E0)d=E0.RGBA16_SNORM_EXT;if(x===J.UNSIGNED_SHORT_4_4_4_4)d=J.RGBA4;if(x===J.UNSIGNED_SHORT_5_5_5_1)d=J.RGB5_A1}if(d===J.R16F||d===J.R32F||d===J.RG16F||d===J.RG32F||d===J.RGBA16F||d===J.RGBA32F)Q.get("EXT_color_buffer_float");return d}function L(I,_){let x;if(I){if(_===null||_===l7||_===O6)x=J.DEPTH24_STENCIL8;else if(_===k7)x=J.DEPTH32F_STENCIL8;else if(_===$Q)x=J.DEPTH24_STENCIL8,S0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===l7||_===O6)x=J.DEPTH_COMPONENT24;else if(_===k7)x=J.DEPTH_COMPONENT32F;else if(_===$Q)x=J.DEPTH_COMPONENT16;return x}function C(I,_){if(M(I)===!0||I.isFramebufferTexture&&I.minFilter!==o8&&I.minFilter!==K8)return Math.log2(Math.max(_.width,_.height))+1;else if(I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return _.mipmaps.length;else return 1}function A(I){let _=new WeakRef(I);W.get(I).__ref=_,q.add(_),V.register(I,_,_)}function y(I){let _=W.get(I).__ref;if(_===void 0)return;q.delete(_),V.unregister(_)}function w(I){u(I.target)}function h(I){T(I.target)}function u(I){if(I.removeEventListener("dispose",w),y(I),s(I),I.isVideoTexture)G.delete(I);if(I.isHTMLTexture)N.delete(I)}function T(I){I.removeEventListener("dispose",h),y(I),Z0(I)}function m(){for(let I of q){let _=I.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)T(_);else u(_)}q.clear(),N.clear()}function s(I){let _=W.get(I);if(_.__webglInit===void 0)return;let x=I.source,J0=F.get(x);if(J0){let r=J0[_.__cacheKey];if(r.usedTimes--,r.usedTimes===0)b(I);if(Object.keys(J0).length===0)F.delete(x)}W.remove(I)}function b(I){let _=W.get(I);J.deleteTexture(_.__webglTexture);let x=I.source,J0=F.get(x);delete J0[_.__cacheKey],Y.memory.textures--}function Z0(I){let _=W.get(I);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let x=I.depthTexture;if(x&&x.renderTarget===I)u(x);if(I.isWebGLCubeRenderTarget)for(let r=0;r<6;r++){if(Array.isArray(_.__webglFramebuffer[r]))for(let X0=0;X0<_.__webglFramebuffer[r].length;X0++)J.deleteFramebuffer(_.__webglFramebuffer[r][X0]);else J.deleteFramebuffer(_.__webglFramebuffer[r]);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer[r])}else{if(Array.isArray(_.__webglFramebuffer))for(let r=0;r<_.__webglFramebuffer.length;r++)J.deleteFramebuffer(_.__webglFramebuffer[r]);else J.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)J.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let r=0;r<_.__webglColorRenderbuffer.length;r++)if(_.__webglColorRenderbuffer[r])J.deleteRenderbuffer(_.__webglColorRenderbuffer[r])}if(_.__webglDepthRenderbuffer)J.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let J0=I.textures;for(let r=0,X0=J0.length;r<X0;r++){let E0=W.get(J0[r]);if(E0.__webglTexture)J.deleteTexture(E0.__webglTexture),Y.memory.textures--;W.remove(J0[r])}W.remove(I)}let n=0;function t(){n=0}function K0(){return n}function A0(I){n=I}function a(){let I=n;if(I>=Z.maxTextures)S0("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+Z.maxTextures);return n+=1,I}function W0(I){let _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.mipmapsAutoUpdate),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function P0(I,_){let x=W.get(I);if(I.isVideoTexture)x0(I);if(I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&x.__version!==I.version){let J0=I.image;if(J0===null)S0("WebGLRenderer: Texture marked for update but no image data found.");else if(J0.complete===!1)S0("WebGLRenderer: Texture marked for update but image is incomplete");else{q8(x,I,_);return}}else if(I.isExternalTexture)x.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,x.__webglTexture,J.TEXTURE0+_)}function h0(I,_){let x=W.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&x.__version!==I.version){q8(x,I,_);return}else if(I.isExternalTexture)x.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,x.__webglTexture,J.TEXTURE0+_)}function b0(I,_){let x=W.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&x.__version!==I.version){q8(x,I,_);return}$.bindTexture(J.TEXTURE_3D,x.__webglTexture,J.TEXTURE0+_)}function k0(I,_){let x=W.get(I);if(I.version>0&&x.__version!==I.version){k8(x,I,_);return}$.bindTexture(J.TEXTURE_CUBE_MAP,x.__webglTexture,J.TEXTURE0+_)}let E9={[HJ]:J.REPEAT,[UJ]:J.CLAMP_TO_EDGE,[C$]:J.MIRRORED_REPEAT},t0={[o8]:J.NEAREST,[z$]:J.NEAREST_MIPMAP_NEAREST,[q6]:J.NEAREST_MIPMAP_LINEAR,[K8]:J.LINEAR,[GJ]:J.LINEAR_MIPMAP_NEAREST,[a8]:J.LINEAR_MIPMAP_LINEAR},c0={[NH]:J.NEVER,[KK]:J.ALWAYS,[FH]:J.LESS,[WK]:J.LEQUAL,[qH]:J.EQUAL,[ZK]:J.GEQUAL,[OH]:J.GREATER,[RH]:J.NOTEQUAL};function B9(I,_){if(_.type===k7&&Q.has("OES_texture_float_linear")===!1&&(_.magFilter===K8||_.magFilter===GJ||_.magFilter===q6||_.magFilter===a8||_.minFilter===K8||_.minFilter===GJ||_.minFilter===q6||_.minFilter===a8))S0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(I,J.TEXTURE_WRAP_S,E9[_.wrapS]),J.texParameteri(I,J.TEXTURE_WRAP_T,E9[_.wrapT]),I===J.TEXTURE_3D||I===J.TEXTURE_2D_ARRAY)J.texParameteri(I,J.TEXTURE_WRAP_R,E9[_.wrapR]);if(J.texParameteri(I,J.TEXTURE_MAG_FILTER,t0[_.magFilter]),J.texParameteri(I,J.TEXTURE_MIN_FILTER,t0[_.minFilter]),_.compareFunction)J.texParameteri(I,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(I,J.TEXTURE_COMPARE_FUNC,c0[_.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===o8)return;if(_.minFilter!==q6&&_.minFilter!==a8)return;if(_.type===k7&&Q.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||W.get(_).__currentAnisotropy){let x=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(I,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,Z.getMaxAnisotropy())),W.get(_).__currentAnisotropy=_.anisotropy}}}function Z9(I,_){let x=!1;if(I.__webglInit===void 0)I.__webglInit=!0,_.addEventListener("dispose",w),A(_);let J0=_.source,r=F.get(J0);if(r===void 0)r={},F.set(J0,r);let X0=W0(_);if(X0!==I.__cacheKey){if(r[X0]===void 0)r[X0]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,x=!0;r[X0].usedTimes++;let E0=r[I.__cacheKey];if(E0!==void 0){if(r[I.__cacheKey].usedTimes--,E0.usedTimes===0)b(_)}I.__cacheKey=X0,I.__webglTexture=r[X0].texture}return x}function w9(I,_,x){return Math.floor(Math.floor(I/x)/_)}function j9(I,_,x,J0){let X0=I.updateRanges;if(X0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,_.width,_.height,x,J0,_.data);else{X0.sort((j,i)=>j.start-i.start);let E0=0;for(let j=1;j<X0.length;j++){let i=X0[E0],c=X0[j],$0=i.start+i.count,Y0=w9(c.start,_.width,4),F0=w9(i.start,_.width,4);if(c.start<=$0+1&&Y0===F0&&w9(c.start+c.count-1,_.width,4)===Y0)i.count=Math.max(i.count,c.start+c.count-i.start);else++E0,X0[E0]=c}X0.length=E0+1;let d=$.getParameter(J.UNPACK_ROW_LENGTH),o=$.getParameter(J.UNPACK_SKIP_PIXELS),U0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,_.width);for(let j=0,i=X0.length;j<i;j++){let c=X0[j],$0=Math.floor(c.start/4),Y0=Math.ceil(c.count/4),F0=$0%_.width,v0=Math.floor($0/_.width),j0=Y0,R0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,F0),$.pixelStorei(J.UNPACK_SKIP_ROWS,v0),$.texSubImage2D(J.TEXTURE_2D,0,F0,v0,j0,1,x,J0,_.data)}I.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,d),$.pixelStorei(J.UNPACK_SKIP_PIXELS,o),$.pixelStorei(J.UNPACK_SKIP_ROWS,U0)}}function q8(I,_,x){let J0=J.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)J0=J.TEXTURE_2D_ARRAY;if(_.isData3DTexture)J0=J.TEXTURE_3D;let r=Z9(I,_),X0=_.source;$.bindTexture(J0,I.__webglTexture,J.TEXTURE0+x);let E0=W.get(X0);if(X0.version!==E0.__version||r===!0){if($.activeTexture(J.TEXTURE0+x),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let R0=o0.getPrimaries(o0.workingColorSpace),y0=_.colorSpace===L6?null:o0.getPrimaries(_.colorSpace),n0=_.colorSpace===L6||R0===y0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,n0)}$.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment);let o=B(_.image,!1,Z.maxTextureSize);o=l0(_,o);let U0=K.convert(_.format,_.colorSpace),j=K.convert(_.type),i=k(_.internalFormat,U0,j,_.normalized,_.colorSpace,_.isVideoTexture);B9(J0,_);let c,$0=_.mipmaps,Y0=_.isVideoTexture!==!0,F0=E0.__version===void 0||r===!0,v0=X0.dataReady,j0=C(_,o);if(_.isDepthTexture){if(i=L(_.format===d7,_.type),F0)if(Y0)$.texStorage2D(J.TEXTURE_2D,1,i,o.width,o.height);else $.texImage2D(J.TEXTURE_2D,0,i,o.width,o.height,0,U0,j,null)}else if(_.isDataTexture)if($0.length>0){if(Y0&&F0)$.texStorage2D(J.TEXTURE_2D,j0,i,$0[0].width,$0[0].height);for(let R0=0,y0=$0.length;R0<y0;R0++)if(c=$0[R0],Y0){if(v0)$.texSubImage2D(J.TEXTURE_2D,R0,0,0,c.width,c.height,U0,j,c.data)}else $.texImage2D(J.TEXTURE_2D,R0,i,c.width,c.height,0,U0,j,c.data);_.generateMipmaps=!1}else if(Y0){if(F0)$.texStorage2D(J.TEXTURE_2D,j0,i,o.width,o.height);if(v0)j9(_,o,U0,j)}else $.texImage2D(J.TEXTURE_2D,0,i,o.width,o.height,0,U0,j,o.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(Y0&&F0)$.texStorage3D(J.TEXTURE_2D_ARRAY,j0,i,$0[0].width,$0[0].height,o.depth);for(let R0=0,y0=$0.length;R0<y0;R0++)if(c=$0[R0],_.format!==I7)if(U0!==null)if(Y0){if(v0)if(_.layerUpdates.size>0){let n0=fK(c.width,c.height,_.format,_.type);for(let L0 of _.layerUpdates){let q9=c.data.subarray(L0*n0/c.data.BYTES_PER_ELEMENT,(L0+1)*n0/c.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,L0,c.width,c.height,1,U0,q9)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,0,c.width,c.height,o.depth,U0,c.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,R0,i,c.width,c.height,o.depth,0,c.data,0,0);else S0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(v0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,0,c.width,c.height,o.depth,U0,j,c.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,R0,i,c.width,c.height,o.depth,0,U0,j,c.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(Y0&&F0)$.texStorage2D(J.TEXTURE_2D,j0,i,$0[0].width,$0[0].height);for(let R0=0,y0=$0.length;R0<y0;R0++)if(c=$0[R0],_.format!==I7)if(U0!==null)if(Y0){if(v0)$.compressedTexSubImage2D(J.TEXTURE_2D,R0,0,0,c.width,c.height,U0,c.data)}else $.compressedTexImage2D(J.TEXTURE_2D,R0,i,c.width,c.height,0,c.data);else S0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(v0)$.texSubImage2D(J.TEXTURE_2D,R0,0,0,c.width,c.height,U0,j,c.data)}else $.texImage2D(J.TEXTURE_2D,R0,i,c.width,c.height,0,U0,j,c.data)}else if(_.isDataArrayTexture)if(Y0){if(F0)$.texStorage3D(J.TEXTURE_2D_ARRAY,j0,i,o.width,o.height,o.depth);if(v0)if(_.layerUpdates.size>0){let R0=fK(o.width,o.height,_.format,_.type);for(let y0 of _.layerUpdates){let n0=o.data.subarray(y0*R0/o.data.BYTES_PER_ELEMENT,(y0+1)*R0/o.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,y0,o.width,o.height,1,U0,j,n0)}_.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,o.width,o.height,o.depth,U0,j,o.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,i,o.width,o.height,o.depth,0,U0,j,o.data);else if(_.isData3DTexture)if(Y0){if(F0)$.texStorage3D(J.TEXTURE_3D,j0,i,o.width,o.height,o.depth);if(v0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,o.width,o.height,o.depth,U0,j,o.data)}else $.texImage3D(J.TEXTURE_3D,0,i,o.width,o.height,o.depth,0,U0,j,o.data);else if(_.isFramebufferTexture){if(F0)if(Y0)$.texStorage2D(J.TEXTURE_2D,j0,i,o.width,o.height);else{let{width:R0,height:y0}=o;for(let n0=0;n0<j0;n0++)$.texImage2D(J.TEXTURE_2D,n0,i,R0,y0,0,U0,j,null),R0>>=1,y0>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in J){let R0=J.canvas;if(!R0.hasAttribute("layoutsubtree"))R0.setAttribute("layoutsubtree","true");if(o.parentNode!==R0){R0.appendChild(o),N.add(_),R0.onpaint=(y0)=>{let n0=y0.changedElements;for(let L0 of N)if(n0.includes(L0.image))L0.needsUpdate=!0},R0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,o);else{let{RGBA:n0,RGBA:L0,UNSIGNED_BYTE:q9}=J;J.texElementImage2D(J.TEXTURE_2D,0,n0,L0,q9,o)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if($0.length>0){if(Y0&&F0){let R0=J8($0[0]);$.texStorage2D(J.TEXTURE_2D,j0,i,R0.width,R0.height)}for(let R0=0,y0=$0.length;R0<y0;R0++)if(c=$0[R0],Y0){if(v0)$.texSubImage2D(J.TEXTURE_2D,R0,0,0,U0,j,c)}else $.texImage2D(J.TEXTURE_2D,R0,i,U0,j,c);_.generateMipmaps=!1}else if(Y0){if(F0){let R0=J8(o);$.texStorage2D(J.TEXTURE_2D,j0,i,R0.width,R0.height)}if(v0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,U0,j,o)}else $.texImage2D(J.TEXTURE_2D,0,i,U0,j,o);if(M(_)&&_.mipmapsAutoUpdate===!0)D(J0);if(E0.__version=X0.version,_.onUpdate)_.onUpdate(_)}I.__version=_.version}function k8(I,_,x){if(_.image.length!==6)return;let J0=Z9(I,_),r=_.source;$.bindTexture(J.TEXTURE_CUBE_MAP,I.__webglTexture,J.TEXTURE0+x);let X0=W.get(r);if(r.version!==X0.__version||J0===!0){$.activeTexture(J.TEXTURE0+x);let E0=o0.getPrimaries(o0.workingColorSpace),d=_.colorSpace===L6?null:o0.getPrimaries(_.colorSpace),o=_.colorSpace===L6||E0===d?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,o);let U0=_.isCompressedTexture||_.image[0].isCompressedTexture,j=_.image[0]&&_.image[0].isDataTexture,i=[];for(let L0=0;L0<6;L0++){if(!U0&&!j)i[L0]=B(_.image[L0],!0,Z.maxCubemapSize);else i[L0]=j?_.image[L0].image:_.image[L0];i[L0]=l0(_,i[L0])}let c=i[0],$0=K.convert(_.format,_.colorSpace),Y0=K.convert(_.type),F0=k(_.internalFormat,$0,Y0,_.normalized,_.colorSpace),v0=_.isVideoTexture!==!0,j0=X0.__version===void 0||J0===!0,R0=r.dataReady,y0=C(_,c);B9(J.TEXTURE_CUBE_MAP,_);let n0;if(_.isDepthTexture){if(F0=L(_.format===d7,_.type),j0)if(v0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,F0,c.width,c.height);else for(let L0=0;L0<6;L0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,F0,c.width,c.height,0,$0,Y0,null)}else if(U0){if(v0&&j0)$.texStorage2D(J.TEXTURE_CUBE_MAP,y0,F0,c.width,c.height);for(let L0=0;L0<6;L0++){n0=i[L0].mipmaps;for(let q9=0;q9<n0.length;q9++){let l9=n0[q9];if(_.format!==I7)if($0!==null)if(v0){if(R0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,q9,0,0,l9.width,l9.height,$0,l9.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,q9,F0,l9.width,l9.height,0,l9.data);else S0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(v0){if(R0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,q9,0,0,l9.width,l9.height,$0,Y0,l9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,q9,F0,l9.width,l9.height,0,$0,Y0,l9.data)}}}else{if(n0=_.mipmaps,v0&&j0){if(n0.length>0)y0++;let L0=J8(i[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,y0,F0,L0.width,L0.height)}for(let L0=0;L0<6;L0++)if(j){if(v0){if(R0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,0,0,i[L0].width,i[L0].height,$0,Y0,i[L0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,F0,i[L0].width,i[L0].height,0,$0,Y0,i[L0].data);for(let q9=0;q9<n0.length;q9++){let L7=n0[q9].image[L0].image;if(v0){if(R0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,q9+1,0,0,L7.width,L7.height,$0,Y0,L7.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,q9+1,F0,L7.width,L7.height,0,$0,Y0,L7.data)}}else{if(v0){if(R0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,0,0,$0,Y0,i[L0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,F0,$0,Y0,i[L0]);for(let q9=0;q9<n0.length;q9++){let l9=n0[q9];if(v0){if(R0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,q9+1,0,0,$0,Y0,l9.image[L0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,q9+1,F0,$0,Y0,l9.image[L0])}}}if(M(_)&&_.mipmapsAutoUpdate===!0)D(J.TEXTURE_CUBE_MAP);if(X0.__version=r.version,_.onUpdate)_.onUpdate(_)}I.__version=_.version}function v9(I,_,x,J0,r,X0){let E0=K.convert(x.format,x.colorSpace),d=K.convert(x.type),o=k(x.internalFormat,E0,d,x.normalized,x.colorSpace),U0=W.get(_),j=W.get(x);if(j.__renderTarget=_,!U0.__hasExternalTextures){let i=Math.max(1,_.width>>X0),c=Math.max(1,_.height>>X0);if(r===J.TEXTURE_3D||r===J.TEXTURE_2D_ARRAY)$.texImage3D(r,X0,o,i,c,_.depth,0,E0,d,null);else $.texImage2D(r,X0,o,i,c,0,E0,d,null)}if($.bindFramebuffer(J.FRAMEBUFFER,I),D9(_))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J0,r,j.__webglTexture,0,q0(_));else if(r===J.TEXTURE_2D||r>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&r<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,J0,r,j.__webglTexture,X0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function e9(I,_,x){if(J.bindRenderbuffer(J.RENDERBUFFER,I),_.depthBuffer){let J0=_.depthTexture,r=J0&&J0.isDepthTexture?J0.type:null,X0=L(_.stencilBuffer,r),E0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(D9(_))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,q0(_),X0,_.width,_.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,q0(_),X0,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,X0,_.width,_.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,E0,J.RENDERBUFFER,I)}else{let J0=_.textures;for(let r=0;r<J0.length;r++){let X0=J0[r],E0=K.convert(X0.format,X0.colorSpace),d=K.convert(X0.type),o=k(X0.internalFormat,E0,d,X0.normalized,X0.colorSpace);if(D9(_))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,q0(_),o,_.width,_.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,q0(_),o,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,o,_.width,_.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function O8(I,_,x){let J0=_.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let r=W.get(_.depthTexture);r.__renderTarget=_;let X0=J0?_.depthTexture.image[0]:_.depthTexture.image;if(!r.__webglTexture||X0.width!==_.width||X0.height!==_.height)X0.width=_.width,X0.height=_.height,_.depthTexture.needsUpdate=!0;if(J0)k0(_.depthTexture,0);else P0(_.depthTexture,0);let E0=r.__webglTexture,d=q0(_),o=J0?J.TEXTURE_CUBE_MAP_POSITIVE_X+x:J.TEXTURE_2D,U0=_.depthTexture.format===d7?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(_.depthTexture.format===EJ)if(D9(_))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,o,E0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,U0,o,E0,0);else if(_.depthTexture.format===d7)if(D9(_))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,o,E0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,U0,o,E0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function R8(I){let _=W.get(I),x=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){let J0=I.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if(J0){let r=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J0.removeEventListener("dispose",r)};J0.addEventListener("dispose",r),_.__depthDisposeCallback=r}_.__boundDepthTexture=J0}if(I.depthTexture&&!_.__autoAllocateDepthBuffer)if(x)for(let J0=0;J0<6;J0++)O8(_.__webglFramebuffer[J0],I,J0);else if(I.texture.mipmaps.length>0)O8(_.__webglFramebuffer[0],I,0);else O8(_.__webglFramebuffer,I,0);else if(x){_.__webglDepthbuffer=[];for(let J0=0;J0<6;J0++)if($.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[J0]),_.__webglDepthbuffer[J0]===void 0)_.__webglDepthbuffer[J0]=J.createRenderbuffer(),e9(_.__webglDepthbuffer[J0],I,!1);else{let r=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=_.__webglDepthbuffer[J0];J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,X0)}}else{if(I.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=J.createRenderbuffer(),e9(_.__webglDepthbuffer,I,!1);else{let r=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=_.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,X0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function l8(I,_,x){let J0=W.get(I);if(_!==void 0)v9(J0.__webglFramebuffer,I,I.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(x!==void 0)R8(I)}function f(I){let _=I.texture,x=W.get(I),J0=W.get(_);I.addEventListener("dispose",h),A(I);let r=I.textures,X0=I.isWebGLCubeRenderTarget===!0,E0=r.length>1;if(!E0){if(J0.__webglTexture===void 0)J0.__webglTexture=J.createTexture();J0.__version=_.version,Y.memory.textures++}if(X0){x.__webglFramebuffer=[];for(let d=0;d<6;d++)if(_.mipmaps.length>0){x.__webglFramebuffer[d]=[];for(let o=0;o<_.mipmaps.length;o++)x.__webglFramebuffer[d][o]=J.createFramebuffer()}else x.__webglFramebuffer[d]=J.createFramebuffer()}else{if(_.mipmaps.length>0){x.__webglFramebuffer=[];for(let d=0;d<_.mipmaps.length;d++)x.__webglFramebuffer[d]=J.createFramebuffer()}else x.__webglFramebuffer=J.createFramebuffer();if(E0)for(let d=0,o=r.length;d<o;d++){let U0=W.get(r[d]);if(U0.__webglTexture===void 0)U0.__webglTexture=J.createTexture(),Y.memory.textures++}if(I.samples>0&&D9(I)===!1){x.__webglMultisampledFramebuffer=J.createFramebuffer(),x.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,x.__webglMultisampledFramebuffer);for(let d=0;d<r.length;d++){let o=r[d];x.__webglColorRenderbuffer[d]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,x.__webglColorRenderbuffer[d]);let U0=K.convert(o.format,o.colorSpace),j=K.convert(o.type),i=k(o.internalFormat,U0,j,o.normalized,o.colorSpace,I.isXRRenderTarget===!0),c=q0(I);J.renderbufferStorageMultisample(J.RENDERBUFFER,c,i,I.width,I.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+d,J.RENDERBUFFER,x.__webglColorRenderbuffer[d])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),I.depthBuffer)x.__webglDepthRenderbuffer=J.createRenderbuffer(),e9(x.__webglDepthRenderbuffer,I,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(X0){$.bindTexture(J.TEXTURE_CUBE_MAP,J0.__webglTexture),B9(J.TEXTURE_CUBE_MAP,_);for(let d=0;d<6;d++)if(_.mipmaps.length>0)for(let o=0;o<_.mipmaps.length;o++)v9(x.__webglFramebuffer[d][o],I,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,o);else v9(x.__webglFramebuffer[d],I,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,0);if(M(_))D(J.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);$.unbindTexture()}else if(E0){for(let d=0,o=r.length;d<o;d++){let U0=r[d],j=W.get(U0),i=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)i=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(i,j.__webglTexture),B9(i,U0),v9(x.__webglFramebuffer,I,U0,J.COLOR_ATTACHMENT0+d,i,0),M(U0))D(i)}$.unbindTexture()}else{let d=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)d=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(d,J0.__webglTexture),B9(d,_),_.mipmaps.length>0)for(let o=0;o<_.mipmaps.length;o++)v9(x.__webglFramebuffer[o],I,_,J.COLOR_ATTACHMENT0,d,o);else v9(x.__webglFramebuffer,I,_,J.COLOR_ATTACHMENT0,d,0);if(M(_))D(d);else if(_.mipmaps.length>0)J.texParameteri(d,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);$.unbindTexture()}if(I.depthBuffer)R8(I)}function d8(I){let _=I.textures;for(let x=0,J0=_.length;x<J0;x++){let r=_[x];if(M(r)&&r.mipmapsAutoUpdate===!0){let X0=P(I),E0=W.get(r).__webglTexture;$.bindTexture(X0,E0),D(X0),$.unbindTexture()}}}let F9=[];function m9(I){if(I.samples>0){if(D9(I)===!1){let{textures:_,width:x,height:J0}=I,r=J.COLOR_BUFFER_BIT,X0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,E0=W.get(I),d=_.length>1;if(d)for(let U0=0;U0<_.length;U0++)$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,E0.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglFramebuffer);for(let U0=0;U0<_.length;U0++){if(I.resolveDepthBuffer){if(I.depthBuffer)r|=J.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)r|=J.STENCIL_BUFFER_BIT}if(d){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,E0.__webglColorRenderbuffer[U0]);let j=W.get(_[U0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,j,0)}if(J.blitFramebuffer(0,0,x,J0,0,0,x,J0,r,J.NEAREST),H===!0){if(F9.length=0,F9.push(J.COLOR_ATTACHMENT0+U0),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1)F9.push(X0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,F9)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),d)for(let U0=0;U0<_.length;U0++){$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.RENDERBUFFER,E0.__webglColorRenderbuffer[U0]);let j=W.get(_[U0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,E0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.TEXTURE_2D,j,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&H){let _=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[_])}}}function q0(I){return Math.min(Z.maxSamples,I.samples)}function D9(I){let _=W.get(I);return I.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function x0(I){let _=Y.render.frame;if(G.get(I)!==_)G.set(I,_),I.update()}function l0(I,_){let{colorSpace:x,format:J0,type:r}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return _;if(x!==S8&&x!==L6)if(o0.getTransfer(x)===V9){if(J0!==I7||r!==r8)S0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else g0("WebGLTextures: Unsupported texture color space:",x);return _}function J8(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)U.width=I.naturalWidth||I.width,U.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)U.width=I.displayWidth,U.height=I.displayHeight;else U.width=I.width,U.height=I.height;return U}this.allocateTextureUnit=a,this.resetTextureUnits=t,this.getTextureUnits=K0,this.setTextureUnits=A0,this.setTexture2D=P0,this.setTexture2DArray=h0,this.setTexture3D=b0,this.setTextureCube=k0,this.rebindTextures=l8,this.setupRenderTarget=f,this.updateRenderTargetMipmap=d8,this.updateMultisampleRenderTarget=m9,this.setupDepthRenderbuffer=R8,this.setupFrameBufferTexture=v9,this.useMultisampledRTT=D9,this.dispose=m}function xq(J,Q){function $(W,Z=L6){let K,Y=o0.getTransfer(Z);if(W===r8)return J.UNSIGNED_BYTE;if(W===VZ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===DZ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===YH)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===XH)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===ZH)return J.BYTE;if(W===KH)return J.SHORT;if(W===$Q)return J.UNSIGNED_SHORT;if(W===LZ)return J.INT;if(W===l7)return J.UNSIGNED_INT;if(W===k7)return J.FLOAT;if(W===X7)return J.HALF_FLOAT;if(W===HH)return J.ALPHA;if(W===UH)return J.RGB;if(W===I7)return J.RGBA;if(W===EJ)return J.DEPTH_COMPONENT;if(W===d7)return J.DEPTH_STENCIL;if(W===GH)return J.RED;if(W===MZ)return J.RED_INTEGER;if(W===R6)return J.RG;if(W===BZ)return J.RG_INTEGER;if(W===_Z)return J.RGBA_INTEGER;if(W===P$||W===k$||W===I$||W===A$)if(Y===V9)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(W===P$)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===k$)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===I$)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===A$)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(W===P$)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===k$)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===I$)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===A$)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===CZ||W===zZ||W===PZ||W===kZ)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(W===CZ)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===zZ)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===PZ)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===kZ)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===IZ||W===AZ||W===TZ||W===wZ||W===SZ||W===T$||W===jZ)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(W===IZ||W===AZ)return Y===V9?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(W===TZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(W===wZ)return K.COMPRESSED_R11_EAC;if(W===SZ)return K.COMPRESSED_SIGNED_R11_EAC;if(W===T$)return K.COMPRESSED_RG11_EAC;if(W===jZ)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(W===vZ||W===yZ||W===fZ||W===hZ||W===bZ||W===xZ||W===gZ||W===pZ||W===mZ||W===lZ||W===dZ||W===uZ||W===cZ||W===nZ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(W===vZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===yZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===fZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===hZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===bZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===xZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===gZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===pZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===mZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===lZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===dZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===uZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===cZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===nZ)return Y===V9?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===sZ||W===iZ||W===oZ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(W===sZ)return Y===V9?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===iZ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===oZ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===aZ||W===rZ||W===w$||W===tZ)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(W===aZ)return K.COMPRESSED_RED_RGTC1_EXT;if(W===rZ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===w$)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===tZ)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===O6)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var gq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pq=`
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

}`;class DU{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new c$(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new J7({vertexShader:gq,fragmentShader:pq,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new n9(new p8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class MU extends H7{constructor(J,Q){super();let $=this,W=null,Z=1,K=null,Y="local-floor",X=1,H=null,U=null,G=null,N=null,E=null,F=null,q=typeof XRWebGLBinding<"u",V=new DU,O={},R=Q.getContextAttributes(),B=null,M=null,D=[],P=[],k=new H0,L=null,C=null,A=new c9;A.viewport=new O9;let y=new c9;y.viewport=new O9;let w=[A,y],h=new wK,u=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let W0=D[a];if(W0===void 0)W0=new YQ,D[a]=W0;return W0.getTargetRaySpace()},this.getControllerGrip=function(a){let W0=D[a];if(W0===void 0)W0=new YQ,D[a]=W0;return W0.getGripSpace()},this.getHand=function(a){let W0=D[a];if(W0===void 0)W0=new YQ,D[a]=W0;return W0.getHandSpace()};function m(a){let W0=P.indexOf(a.inputSource);if(W0===-1)return;let P0=D[W0];if(P0!==void 0)P0.update(a.inputSource,a.frame,H||K),P0.dispatchEvent({type:a.type,data:a.inputSource})}function s(){W.removeEventListener("select",m),W.removeEventListener("selectstart",m),W.removeEventListener("selectend",m),W.removeEventListener("squeeze",m),W.removeEventListener("squeezestart",m),W.removeEventListener("squeezeend",m),W.removeEventListener("end",s),W.removeEventListener("inputsourceschange",b);for(let a=0;a<D.length;a++){let W0=P[a];if(W0===null)continue;P[a]=null,D[a].disconnect(W0)}u=null,T=null,V.reset();for(let a in O)delete O[a];if(J.setRenderTarget(B),E=null,N=null,G=null,W=null,M=null,A0.stop(),$.isPresenting=!1,J.setPixelRatio(L),J.setSize(k.width,k.height,!1),C!==null){let a=C.camera;a.fov=C.fov,a.zoom=C.zoom,a.updateProjectionMatrix(),C=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){if(Z=a,$.isPresenting===!0)S0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){if(Y=a,$.isPresenting===!0)S0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||K},this.setReferenceSpace=function(a){H=a},this.getBaseLayer=function(){return N!==null?N:E},this.getBinding=function(){if(G===null&&q)G=new XRWebGLBinding(W,Q);return G},this.getFrame=function(){return F},this.getSession=function(){return W},this.setSession=async function(a){if(W=a,W!==null){if(B=J.getRenderTarget(),W.addEventListener("select",m),W.addEventListener("selectstart",m),W.addEventListener("selectend",m),W.addEventListener("squeeze",m),W.addEventListener("squeezestart",m),W.addEventListener("squeezeend",m),W.addEventListener("end",s),W.addEventListener("inputsourceschange",b),R.xrCompatible!==!0)await Q.makeXRCompatible();if(L=J.getPixelRatio(),J.getSize(k),!(q&&("createProjectionLayer"in XRWebGLBinding.prototype))){let P0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:Z};E=new XRWebGLLayer(W,Q,P0),W.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),M=new x8(E.framebufferWidth,E.framebufferHeight,{format:I7,type:r8,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}else{let P0=null,h0=null,b0=null;if(R.depth)b0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,P0=R.stencil?d7:EJ,h0=R.stencil?O6:l7;let k0={colorFormat:Q.RGBA8,depthFormat:b0,scaleFactor:Z};G=this.getBinding(),N=G.createProjectionLayer(k0),W.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),M=new x8(N.textureWidth,N.textureHeight,{format:I7,type:r8,depthTexture:new u7(N.textureWidth,N.textureHeight,h0,void 0,void 0,void 0,void 0,void 0,void 0,P0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(X),H=null,K=await W.requestReferenceSpace(Y),A0.setContext(W),A0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return V.getDepthTexture()};function b(a){for(let W0=0;W0<a.removed.length;W0++){let P0=a.removed[W0],h0=P.indexOf(P0);if(h0>=0)P[h0]=null,D[h0].disconnect(P0)}for(let W0=0;W0<a.added.length;W0++){let P0=a.added[W0],h0=P.indexOf(P0);if(h0===-1){for(let k0=0;k0<D.length;k0++)if(k0>=P.length){P.push(P0),h0=k0;break}else if(P[k0]===null){P[k0]=P0,h0=k0;break}if(h0===-1)break}let b0=D[h0];if(b0)b0.connect(P0)}}function Z0(a,W0){if(W0===null)a.matrixWorld.copy(a.matrix);else a.matrixWorld.multiplyMatrices(W0.matrixWorld,a.matrix);a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if(W===null)return;let{near:W0,far:P0}=a;if(V.texture!==null){if(V.depthNear>0)W0=V.depthNear;if(V.depthFar>0)P0=V.depthFar}if(h.near=y.near=A.near=W0,h.far=y.far=A.far=P0,u!==h.near||T!==h.far)W.updateRenderState({depthNear:h.near,depthFar:h.far}),u=h.near,T=h.far;h.layers.mask=a.layers.mask|6,A.layers.mask=h.layers.mask&-5,y.layers.mask=h.layers.mask&-3;let h0=a.parent,b0=h.cameras;Z0(h,h0);for(let k0=0;k0<b0.length;k0++)Z0(b0[k0],h0);if(h.projectionMatrix.copy(A.projectionMatrix),h.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&a.isPerspectiveCamera)C={camera:a,fov:a.fov,zoom:a.zoom};n(a,h,h0)};function n(a,W0,P0){if(P0===null)a.matrix.copy(W0.matrixWorld);else a.matrix.copy(P0.matrixWorld),a.matrix.invert(),a.matrix.multiply(W0.matrixWorld);if(a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy(W0.projectionMatrix),a.projectionMatrixInverse.copy(W0.projectionMatrixInverse),a.isPerspectiveCamera)a.fov=U6*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1}this.getCamera=function(){return h},this.getFoveation=function(){if(N===null&&E===null)return;return X},this.setFoveation=function(a){if(X=a,N!==null)N.fixedFoveation=a;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=a},this.hasDepthSensing=function(){return V.texture!==null},this.getDepthSensingMesh=function(){return V.getMesh(h)},this.getCameraTexture=function(a){return O[a]};let t=null;function K0(a,W0){if(U=W0.getViewerPose(H||K),F=W0,U!==null){let P0=U.views;if(E!==null)J.setRenderTargetFramebuffer(M,E.framebuffer),J.setRenderTarget(M);let h0=!1;if(P0.length!==h.cameras.length)h.cameras.length=0,h0=!0;for(let t0=0;t0<P0.length;t0++){let c0=P0[t0],B9=null;if(E!==null)B9=E.getViewport(c0);else{let w9=G.getViewSubImage(N,c0);if(B9=w9.viewport,t0===0)J.setRenderTargetTextures(M,w9.colorTexture,w9.depthStencilTexture),J.setRenderTarget(M)}let Z9=w[t0];if(Z9===void 0)Z9=new c9,Z9.layers.enable(t0),Z9.viewport=new O9,w[t0]=Z9;if(Z9.matrix.fromArray(c0.transform.matrix),Z9.matrix.decompose(Z9.position,Z9.quaternion,Z9.scale),Z9.projectionMatrix.fromArray(c0.projectionMatrix),Z9.projectionMatrixInverse.copy(Z9.projectionMatrix).invert(),Z9.viewport.set(B9.x,B9.y,B9.width,B9.height),t0===0)h.matrix.copy(Z9.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale);if(h0===!0)h.cameras.push(Z9)}let b0=W.enabledFeatures;if(b0&&b0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&q){G=$.getBinding();let t0=G.getDepthInformation(P0[0]);if(t0&&t0.isValid&&t0.texture)V.init(t0,W.renderState)}if(b0&&b0.includes("camera-access")&&q){J.state.unbindTexture(),G=$.getBinding();for(let t0=0;t0<P0.length;t0++){let c0=P0[t0].camera;if(c0){let B9=O[c0];if(!B9)B9=new c$,O[c0]=B9;let Z9=G.getCameraImage(c0);B9.sourceTexture=Z9}}}}for(let P0=0;P0<D.length;P0++){let h0=P[P0],b0=D[P0];if(h0!==null&&b0!==void 0)b0.update(h0,W0,H||K)}if(t)t(a,W0);if(W0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:W0});F=null}let A0=new ZU;A0.setAnimationLoop(K0),this.setAnimationLoop=function(a){t=a},this.dispose=function(){}}}var mq=new p0,BU=new m0;BU.set(-1,0,0,0,1,0,0,0,1);function lq(J,Q){function $(O,R){if(O.matrixAutoUpdate===!0)O.updateMatrix();R.value.copy(O.matrix)}function W(O,R){if(R.color.getRGB(O.fogColor.value,MK(J)),R.isFog)O.fogNear.value=R.near,O.fogFar.value=R.far;else if(R.isFogExp2)O.fogDensity.value=R.density}function Z(O,R,B,M,D){if(R.isNodeMaterial)R.uniformsNeedUpdate=!1;else if(R.isMeshBasicMaterial)K(O,R);else if(R.isMeshLambertMaterial){if(K(O,R),R.envMap)O.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshToonMaterial)K(O,R),N(O,R);else if(R.isMeshPhongMaterial){if(K(O,R),G(O,R),R.envMap)O.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshStandardMaterial){if(K(O,R),E(O,R),R.isMeshPhysicalMaterial)F(O,R,D)}else if(R.isMeshMatcapMaterial)K(O,R),q(O,R);else if(R.isMeshDepthMaterial)K(O,R);else if(R.isMeshDistanceMaterial)K(O,R),V(O,R);else if(R.isMeshNormalMaterial)K(O,R);else if(R.isLineBasicMaterial){if(Y(O,R),R.isLineDashedMaterial)X(O,R)}else if(R.isPointsMaterial)H(O,R,B,M);else if(R.isSpriteMaterial)U(O,R);else if(R.isShadowMaterial)O.color.value.copy(R.color),O.opacity.value=R.opacity;else if(R.isShaderMaterial)R.uniformsNeedUpdate=!1}function K(O,R){if(O.opacity.value=R.opacity,R.color)O.diffuse.value.copy(R.color);if(R.emissive)O.emissive.value.copy(R.emissive).multiplyScalar(R.emissiveIntensity);if(R.map)O.map.value=R.map,$(R.map,O.mapTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,$(R.alphaMap,O.alphaMapTransform);if(R.bumpMap){if(O.bumpMap.value=R.bumpMap,$(R.bumpMap,O.bumpMapTransform),O.bumpScale.value=R.bumpScale,R.side===V8)O.bumpScale.value*=-1}if(R.normalMap){if(O.normalMap.value=R.normalMap,$(R.normalMap,O.normalMapTransform),O.normalScale.value.copy(R.normalScale),R.side===V8)O.normalScale.value.negate()}if(R.displacementMap)O.displacementMap.value=R.displacementMap,$(R.displacementMap,O.displacementMapTransform),O.displacementScale.value=R.displacementScale,O.displacementBias.value=R.displacementBias;if(R.emissiveMap)O.emissiveMap.value=R.emissiveMap,$(R.emissiveMap,O.emissiveMapTransform);if(R.specularMap)O.specularMap.value=R.specularMap,$(R.specularMap,O.specularMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest;let B=Q.get(R),M=B.envMap,D=B.envMapRotation;if(M){if(O.envMap.value=M,O.envMapRotation.value.setFromMatrix4(mq.makeRotationFromEuler(D)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply(BU);O.reflectivity.value=R.reflectivity,O.ior.value=R.ior,O.refractionRatio.value=R.refractionRatio}if(R.lightMap)O.lightMap.value=R.lightMap,O.lightMapIntensity.value=R.lightMapIntensity,$(R.lightMap,O.lightMapTransform);if(R.aoMap)O.aoMap.value=R.aoMap,O.aoMapIntensity.value=R.aoMapIntensity,$(R.aoMap,O.aoMapTransform)}function Y(O,R){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,R.map)O.map.value=R.map,$(R.map,O.mapTransform)}function X(O,R){O.dashSize.value=R.dashSize,O.totalSize.value=R.dashSize+R.gapSize,O.scale.value=R.scale}function H(O,R,B,M){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,O.size.value=R.size*B,O.scale.value=M*0.5,R.map)O.map.value=R.map,$(R.map,O.uvTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,$(R.alphaMap,O.alphaMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest}function U(O,R){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,O.rotation.value=R.rotation,R.map)O.map.value=R.map,$(R.map,O.mapTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,$(R.alphaMap,O.alphaMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest}function G(O,R){O.specular.value.copy(R.specular),O.shininess.value=Math.max(R.shininess,0.0001)}function N(O,R){if(R.gradientMap)O.gradientMap.value=R.gradientMap}function E(O,R){if(O.metalness.value=R.metalness,R.metalnessMap)O.metalnessMap.value=R.metalnessMap,$(R.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=R.roughness,R.roughnessMap)O.roughnessMap.value=R.roughnessMap,$(R.roughnessMap,O.roughnessMapTransform);if(R.envMap)O.envMapIntensity.value=R.envMapIntensity}function F(O,R,B){if(O.ior.value=R.ior,R.diffuseRoughness>0){if(O.diffuseRoughness.value=R.diffuseRoughness,R.diffuseRoughnessMap)O.diffuseRoughnessMap.value=R.diffuseRoughnessMap,$(R.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(R.sheen>0){if(O.sheenColor.value.copy(R.sheenColor).multiplyScalar(R.sheen),O.sheenRoughness.value=R.sheenRoughness,R.sheenColorMap)O.sheenColorMap.value=R.sheenColorMap,$(R.sheenColorMap,O.sheenColorMapTransform);if(R.sheenRoughnessMap)O.sheenRoughnessMap.value=R.sheenRoughnessMap,$(R.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(R.clearcoat>0){if(O.clearcoat.value=R.clearcoat,O.clearcoatRoughness.value=R.clearcoatRoughness,R.clearcoatMap)O.clearcoatMap.value=R.clearcoatMap,$(R.clearcoatMap,O.clearcoatMapTransform);if(R.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=R.clearcoatRoughnessMap,$(R.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(R.clearcoatNormalMap){if(O.clearcoatNormalMap.value=R.clearcoatNormalMap,$(R.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(R.clearcoatNormalScale),R.side===V8)O.clearcoatNormalScale.value.negate()}}if(R.dispersion>0)O.dispersion.value=R.dispersion;if(R.retroreflectivity>0)O.retroreflectivity.value=R.retroreflectivity;if(R.iridescence>0){if(O.iridescence.value=R.iridescence,O.iridescenceIOR.value=R.iridescenceIOR,O.iridescenceThicknessMinimum.value=R.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=R.iridescenceThicknessMaximum,R.iridescenceMap)O.iridescenceMap.value=R.iridescenceMap,$(R.iridescenceMap,O.iridescenceMapTransform);if(R.iridescenceThicknessMap)O.iridescenceThicknessMap.value=R.iridescenceThicknessMap,$(R.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(R.transmission>0){if(O.transmission.value=R.transmission,O.transmissionSamplerMap.value=B.texture,O.transmissionSamplerSize.value.set(B.width,B.height),R.transmissionMap)O.transmissionMap.value=R.transmissionMap,$(R.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=R.thickness,R.thicknessMap)O.thicknessMap.value=R.thicknessMap,$(R.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=R.attenuationDistance,O.attenuationColor.value.copy(R.attenuationColor)}if(R.anisotropy>0){if(O.anisotropyVector.value.set(R.anisotropy*Math.cos(R.anisotropyRotation),R.anisotropy*Math.sin(R.anisotropyRotation)),R.anisotropyMap)O.anisotropyMap.value=R.anisotropyMap,$(R.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=R.specularIntensity,O.specularColor.value.copy(R.specularColor),R.specularColorMap)O.specularColorMap.value=R.specularColorMap,$(R.specularColorMap,O.specularColorMapTransform);if(R.specularIntensityMap)O.specularIntensityMap.value=R.specularIntensityMap,$(R.specularIntensityMap,O.specularIntensityMapTransform)}function q(O,R){if(R.matcap)O.matcap.value=R.matcap}function V(O,R){let B=Q.get(R).light;O.referencePosition.value.setFromMatrixPosition(B.matrixWorld),O.nearDistance.value=B.shadow.camera.near,O.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:Z}}function dq(J,Q,$,W){let Z={},K={};function Y(B,M){let D=M.program;W.uniformBlockBinding(B,D,Z[B.id])}function X(B,M){let D=Z[B.id];if(D===void 0)q(B),D=H(B),Z[B.id]=D,B.addEventListener("dispose",O);let P=M.program;W.updateUBOMapping(B,P);let k=Q.render.frame;if(K[B.id]!==k)U(B),K[B.id]=k}function H(B){let M=J.createBuffer(),D=B.__size,P=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,M),J.bufferData(J.UNIFORM_BUFFER,D,P),J.bindBuffer(J.UNIFORM_BUFFER,null),M}function U(B){let M=Z[B.id],D=B.uniforms,P=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,M);for(let k=0,L=D.length;k<L;k++){let C=D[k];if(Array.isArray(C))for(let A=0,y=C.length;A<y;A++)G(C[A],k,A,P);else G(C,k,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(B,M,D,P){if(E(B,M,D,P)===!0){let{__offset:k,value:L}=B;if(Array.isArray(L)){let C=0;for(let A=0;A<L.length;A++){let y=L[A],w=V(y,!0);N(y,B.__data,C),C+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else N(L,B.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,k,B.__data)}}function N(B,M,D){if(typeof B==="number"||typeof B==="boolean")M[D]=B;else if(B.isMatrix3)M[D]=B.elements[0],M[D+1]=B.elements[1],M[D+2]=B.elements[2],M[D+3]=0,M[D+4]=B.elements[3],M[D+5]=B.elements[4],M[D+6]=B.elements[5],M[D+7]=0,M[D+8]=B.elements[6],M[D+9]=B.elements[7],M[D+10]=B.elements[8],M[D+11]=0;else if(ArrayBuffer.isView(B))M.set(B.subarray(0,M.length-D),D);else B.toArray(M,D)}function E(B,M,D,P){let k=B.value,L=M+"_"+D;if(Array.isArray(k)){if(P[L]===void 0)P[L]=[];let C=P[L],A=!1;for(let y=0;y<k.length;y++)if(F(k[y],C,y)===!0)A=!0;return A}return F(k,P,L)}function F(B,M,D){if(M[D]===void 0){if(typeof B==="number"||typeof B==="boolean")M[D]=B;else if(ArrayBuffer.isView(B))M[D]=B.slice();else M[D]=B.clone();return!0}else{let P=M[D];if(typeof B==="number"||typeof B==="boolean"){if(P!==B)return M[D]=B,!0}else if(ArrayBuffer.isView(B))return!0;else if(P.equals(B)===!1)return P.copy(B),!0}return!1}function q(B){let M=B.uniforms,D=0,P=16;for(let L=0,C=M.length;L<C;L++){let A=Array.isArray(M[L])?M[L]:[M[L]];for(let y=0,w=A.length;y<w;y++){let h=A[y],u=Array.isArray(h.value)?h.value:[h.value],T=Array.isArray(M[L])||Array.isArray(h.value),m=D;for(let b=0,Z0=u.length;b<Z0;b++){let n=u[b],t=V(n,T),K0=D%P,A0=K0%t.boundary,a=K0+A0;if(D+=A0,a!==0&&P-a<t.storage)D+=P-a;if(b===0)m=D;D+=t.storage}let s=h.type==="int"?Int32Array:h.type==="uint"?Uint32Array:Float32Array;h.__data=new s((D-m)/Float32Array.BYTES_PER_ELEMENT),h.__offset=m}}let k=D%P;if(k>0)D+=P-k;return B.__size=D,B.__cache={},this}function V(B,M){let D={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")D.boundary=4,D.storage=4;else if(B.isVector2)D.boundary=8,D.storage=8;else if(B.isVector3||B.isColor)D.boundary=16,D.storage=12;else if(B.isVector4)D.boundary=16,D.storage=16;else if(B.isMatrix3)D.boundary=16,D.storage=48;else if(B.isMatrix4)D.boundary=16,D.storage=64;else if(B.isTexture)S0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(B))D.boundary=16,D.storage=B.byteLength;else S0("WebGLRenderer: Unsupported uniform value type.",B);if(M===!0)D.boundary=16,D.storage=Math.ceil(D.storage/16)*16;return D}function O(B){let M=B.target;M.removeEventListener("dispose",O),J.deleteBuffer(Z[M.id]),delete Z[M.id],delete K[M.id]}function R(){for(let B in Z)J.deleteBuffer(Z[B]);Z={},K={}}return{bind:Y,update:X,dispose:R}}var uq=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),E7=null;function cq(){if(E7===null)E7=new UQ(uq,16,16,R6,X7),E7.name="DFG_LUT",E7.minFilter=K8,E7.magFilter=K8,E7.wrapS=UJ,E7.wrapT=UJ,E7.generateMipmaps=!1,E7.needsUpdate=!0;return E7}class gK{constructor(J={}){let{canvas:Q=LH(),context:$=null,depth:W=!0,stencil:Z=!1,alpha:K=!1,antialias:Y=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:H=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:N=!1,outputBufferType:E=r8}=J;this.isWebGLRenderer=!0;let F;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=$.getContextAttributes().alpha}else F=K;let q=E,V=new Set([_Z,BZ,MZ]),O=new Set([r8,l7,$Q,O6,VZ,DZ]),R=new Uint32Array(4),B=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},D=null,P=null,k=[],L=[],C=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Y7,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,y=!1,w=null,h=null,u=null,T=null;this._outputColorSpace=w8;let m=0,s=0,b=null,Z0=-1,n=null,t=new O9,K0=new O9,A0=null,a=new f0(0),W0=0,P0=Q.width,h0=Q.height,b0=1,k0=null,E9=null,t0=new O9(0,0,P0,h0),c0=new O9(0,0,P0,h0),B9=!1,Z9=new G6,w9=new p$,j9=!1,q8=!1,k8=new p0,v9=new S,e9=new O9,O8={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},R8=!1;function l8(){return b===null?b0:1}let f=$;function d8(z,v){return Q.getContext(z,v)}let F9,m9,q0,D9,x0,l0,J8,I,_,x,J0,r,X0,E0,d,o,U0,j,i,c,$0,Y0,F0;try{let z={alpha:!0,depth:W,stencil:Z,antialias:Y,premultipliedAlpha:X,preserveDrawingBuffer:H,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${zX}`);if(Q.addEventListener("webglcontextlost",R0,!1),Q.addEventListener("webglcontextrestored",y0,!1),Q.addEventListener("webglcontextcreationerror",n0,!1),f===null){if(f=d8("webgl2",z),f===null)if(d8("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}v0()}catch(z){throw Q.removeEventListener("webglcontextlost",R0,!1),Q.removeEventListener("webglcontextrestored",y0,!1),Q.removeEventListener("webglcontextcreationerror",n0,!1),g0("WebGLRenderer: "+z.message),z}function v0(){if(F9=new $F(f),F9.init(),$0=new xq(f,F9),m9=new cN(f,F9,J,$0),q0=new hq(f,F9),m9.reversedDepthBuffer&&N)q0.buffers.depth.setReversed(!0);h=f.createFramebuffer(),u=f.createFramebuffer(),T=f.createFramebuffer(),D9=new KF(f),x0=new _q,l0=new bq(f,F9,q0,x0,m9,$0,D9),J8=new QF(A),I=new X1(f),Y0=new dN(f,I),_=new WF(f,I,D9,Y0),x=new XF(f,_,I,Y0,D9),j=new YF(f,m9,l0),d=new nN(x0),J0=new Bq(A,J8,F9,m9,Y0,d),r=new lq(A,x0),X0=new zq,E0=new wq(F9),U0=new lN(A,J8,q0,x,F,X),o=new fq(A,x,m9),F0=new dq(f,D9,m9,q0),i=new uN(f,F9,D9),c=new ZF(f,F9,D9),D9.programs=J0.programs,A.capabilities=m9,A.extensions=F9,A.properties=x0,A.renderLists=X0,A.shadowMap=o,A.state=q0,A.info=D9}if(q!==r8)C=new UF(q,Q.width,Q.height,Y,W,Z);let j0=new MU(A,f);this.xr=j0,this.getContext=function(){return f},this.getContextAttributes=function(){return f.getContextAttributes()},this.forceContextLoss=function(){let z=F9.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=F9.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return b0},this.setPixelRatio=function(z){if(z===void 0)return;b0=z,this.setSize(P0,h0,!1)},this.getSize=function(z){return z.set(P0,h0)},this.setSize=function(z,v,l=!0){if(j0.isPresenting){S0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(P0=z,h0=v,Q.width=Math.floor(z*b0),Q.height=Math.floor(v*b0),l===!0)Q.style.width=z+"px",Q.style.height=v+"px";if(C!==null)C.setSize(Q.width,Q.height);this.setViewport(0,0,z,v)},this.getDrawingBufferSize=function(z){return z.set(P0*b0,h0*b0).floor()},this.setDrawingBufferSize=function(z,v,l){P0=z,h0=v,b0=l,Q.width=Math.floor(z*l),Q.height=Math.floor(v*l),this.setViewport(0,0,z,v)},this.setEffects=function(z){if(q===r8){g0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let v=0;v<z.length;v++)if(z[v].isOutputPass===!0){S0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(t)},this.getViewport=function(z){return z.copy(t0)},this.setViewport=function(z,v,l,g){if(z.isVector4)t0.set(z.x,z.y,z.z,z.w);else t0.set(z,v,l,g);q0.viewport(t.copy(t0).multiplyScalar(l8()).round())},this.getScissor=function(z){return z.copy(c0)},this.setScissor=function(z,v,l,g){if(z.isVector4)c0.set(z.x,z.y,z.z,z.w);else c0.set(z,v,l,g);q0.scissor(K0.copy(c0).multiplyScalar(l8()).round())},this.getScissorTest=function(){return B9},this.setScissorTest=function(z){q0.setScissorTest(B9=z)},this.setOpaqueSort=function(z){k0=z},this.setTransparentSort=function(z){E9=z},this.getClearColor=function(z){return z.copy(U0.getClearColor())},this.setClearColor=function(){U0.setClearColor(...arguments)},this.getClearAlpha=function(){return U0.getClearAlpha()},this.setClearAlpha=function(){U0.setClearAlpha(...arguments)},this.clear=function(z=!0,v=!0,l=!0){let g=0;if(z){let p=!1;if(b!==null){let N0=b.texture.format;p=V.has(N0)}if(p){let N0=b.texture.type,M0=O.has(N0),G0=U0.getClearColor(),V0=U0.getClearAlpha(),T0=G0.r,d0=G0.g,Q9=G0.b;if(M0)R[0]=T0,R[1]=d0,R[2]=Q9,R[3]=V0,f.clearBufferuiv(f.COLOR,0,R);else B[0]=T0,B[1]=d0,B[2]=Q9,B[3]=V0,f.clearBufferiv(f.COLOR,0,B)}else g|=f.COLOR_BUFFER_BIT}if(v)g|=f.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(l)g|=f.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(g!==0)f.clear(g)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),w=z},this.dispose=function(){Q.removeEventListener("webglcontextlost",R0,!1),Q.removeEventListener("webglcontextrestored",y0,!1),Q.removeEventListener("webglcontextcreationerror",n0,!1),U0.dispose(),X0.dispose(),E0.dispose(),l0.dispose(),x0.dispose(),J8.dispose(),x.dispose(),_.dispose(),Y0.dispose(),F0.dispose(),J0.dispose(),j0.dispose(),j0.removeEventListener("sessionstart",EY),j0.removeEventListener("sessionend",NY),Q6.stop()};function R0(z){z.preventDefault(),aJ("WebGLRenderer: Context Lost."),y=!0}function y0(){aJ("WebGLRenderer: Context Restored."),y=!1;let z=D9.autoReset,v=o.enabled,l=o.autoUpdate,g=o.needsUpdate,p=o.type;v0(),D9.autoReset=z,o.enabled=v,o.autoUpdate=l,o.needsUpdate=g,o.type=p}function n0(z){g0("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function L0(z){let v=z.target;v.removeEventListener("dispose",L0),q9(v)}function q9(z){l9(z),x0.remove(z)}function l9(z){let v=x0.get(z).programs;if(v!==void 0){if(v.forEach(function(l){J0.releaseProgram(l)}),z.isShaderMaterial)J0.releaseShaderCache(z)}}this.renderBufferDirect=function(z,v,l,g,p,N0){if(v===null)v=O8;let M0=p.isMesh&&p.matrixWorld.determinantAffine()<0,G0=I5(z,v,l,g,p);q0.setMaterial(g,M0);let V0=l.index,T0=1;if(g.wireframe===!0){if(V0=_.getWireframeAttribute(l),V0===void 0)return;T0=2}let d0=l.drawRange,Q9=l.attributes.position,_0=d0.start*T0,$9=(d0.start+d0.count)*T0;if(N0!==null)_0=Math.max(_0,N0.start*T0),$9=Math.min($9,(N0.start+N0.count)*T0);if(V0!==null)_0=Math.max(_0,0),$9=Math.min($9,V0.count);else if(Q9!==void 0&&Q9!==null)_0=Math.max(_0,0),$9=Math.min($9,Q9.count);let y9=$9-_0;if(y9<0||y9===1/0)return;Y0.setup(p,g,G0,l,V0);let M9,R9=i;if(V0!==null)M9=I.get(V0),R9=c,R9.setIndex(M9);if(p.isMesh)if(g.wireframe===!0)q0.setLineWidth(g.wireframeLinewidth*l8()),R9.setMode(f.LINES);else R9.setMode(f.TRIANGLES);else if(p.isLine){let Q8=g.linewidth;if(Q8===void 0)Q8=1;if(q0.setLineWidth(Q8*l8()),p.isLineSegments)R9.setMode(f.LINES);else if(p.isLineLoop)R9.setMode(f.LINE_LOOP);else R9.setMode(f.LINE_STRIP)}else if(p.isPoints)R9.setMode(f.POINTS);else if(p.isSprite)R9.setMode(f.TRIANGLES);if(p.isBatchedMesh)if(!F9.get("WEBGL_multi_draw")){let{_multiDrawStarts:Q8,_multiDrawCounts:C0,_multiDrawCount:U8}=p,H9=V0?I.get(V0).bytesPerElement:1,$6=x0.get(g).currentProgram.getUniforms();for(let $8=0;$8<U8;$8++)$6.setValue(f,"_gl_DrawID",$8),R9.render(Q8[$8]/H9,C0[$8])}else R9.renderMultiDraw(p._multiDrawStarts,p._multiDrawCounts,p._multiDrawCount);else if(p.isInstancedMesh)R9.renderInstances(_0,y9,p.count);else if(l.isInstancedBufferGeometry){let Q8=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,C0=Math.min(l.instanceCount,Q8);R9.renderInstances(_0,y9,C0)}else R9.render(_0,y9)};function L7(z,v,l,g){if(w!==null&&z.isNodeMaterial)w.setObject(g,z);if(j9===!0)d.setState(z,l,!1);if(z.transparent===!0&&z.side===x9&&z.forceSinglePass===!1)z.side=V8,z.needsUpdate=!0,SJ(z,v,g),z.side=K7,z.needsUpdate=!0,SJ(z,v,g),z.side=x9;else SJ(z,v,g)}this.compile=function(z,v,l=null){if(l===null)l=z;if(w!==null)w.renderStart(z,v,l);if(P=E0.get(l),P.init(v),L.push(P),l.traverseVisible(function(p){if(p.isLight&&p.layers.test(v.layers)){if(P.pushLight(p),p.castShadow)P.pushShadow(p)}}),z!==l)z.traverseVisible(function(p){if(p.isLight&&p.layers.test(v.layers)){if(P.pushLight(p),p.castShadow)P.pushShadow(p)}});if(P.setupLights(),w!==null)w.updateLights(P.state.lightsArray);if(q8=this.localClippingEnabled,j9=d.init(this.clippingPlanes,q8),j9===!0)d.setGlobalState(this.clippingPlanes,v);if(w!==null)o.render(P.state.shadowsArray,l,v);let g=new Set;if(z.traverse(function(p){if(!(p.isMesh||p.isPoints||p.isLine||p.isSprite))return;let N0=p.material;if(N0)if(Array.isArray(N0))for(let M0=0;M0<N0.length;M0++){let G0=N0[M0];L7(G0,l,v,p),g.add(G0)}else L7(N0,l,v,p),g.add(N0)}),P=L.pop(),w!==null)w.renderEnd();return g},this.compileAsync=function(z,v,l=null){let g=this.compile(z,v,l);return new Promise((p)=>{function N0(){if(g.forEach(function(M0){let V0=x0.get(M0).currentProgram;if(V0===void 0||V0.isReady())g.delete(M0)}),g.size===0){p(z);return}setTimeout(N0,10)}if(F9.get("KHR_parallel_shader_compile")!==null)N0();else setTimeout(N0,10)})};let DW=null;function P5(z){if(DW)DW(z)}function EY(){Q6.stop()}function NY(){Q6.start()}let Q6=new ZU;if(Q6.setAnimationLoop(P5),typeof self<"u")Q6.setContext(self);this.setAnimationLoop=function(z){DW=z,j0.setAnimationLoop(z),z===null?Q6.stop():Q6.start()},j0.addEventListener("sessionstart",EY),j0.addEventListener("sessionend",NY),this.render=function(z,v){if(v!==void 0&&v.isCamera!==!0){g0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(w!==null)w.renderStart(z,v);let l=j0.enabled===!0&&j0.isPresenting===!0,g=C!==null&&(b===null||l)&&C.begin(A,b);if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(j0.enabled===!0&&j0.isPresenting===!0&&(C===null||C.isCompositing()===!1)){if(j0.cameraAutoUpdate===!0)j0.updateCamera(v);v=j0.getCamera()}if(z.isScene===!0)z.onBeforeRender(A,z,v,b);if(P=E0.get(z,L.length),P.init(v),P.state.textureUnits=l0.getTextureUnits(),L.push(P),k8.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera)w9.setFromArrayCamera(v);else Z9.setFromProjectionMatrix(k8,XK,v.reversedDepth);if(q8=this.localClippingEnabled,j9=d.init(this.clippingPlanes,q8),D=X0.get(z,k.length),D.init(),k.push(D),this.info.render.frame++,j0.enabled===!0&&j0.isPresenting===!0){let M0=A.xr.getDepthSensingMesh();if(M0!==null)MW(M0,v,-1/0,A.sortObjects)}if(MW(z,v,0,A.sortObjects),D.finish(),w!==null)w.updateLights(P.state.lightsArray);if(A.sortObjects===!0)D.sort(k0,E9);if(R8=j0.enabled===!1||j0.isPresenting===!1||j0.hasDepthSensing()===!1,R8)U0.addToRenderList(D,z);if(this.info.autoReset===!0)this.info.reset();if(j9===!0)d.beginShadows();let p=P.state.shadowsArray;if(o.render(p,z,v),j9===!0)d.endShadows();if((g&&C.hasRenderPass())===!1){let{opaque:M0,transmissive:G0}=D;if(P.setupLights(),v.isArrayCamera){let V0=v.cameras;if(G0.length>0)for(let T0=0,d0=V0.length;T0<d0;T0++){let Q9=V0[T0];qY(M0,G0,z,Q9)}if(R8)U0.render(z);for(let T0=0,d0=V0.length;T0<d0;T0++){let Q9=V0[T0];FY(D,z,Q9,Q9.viewport)}}else{if(G0.length>0)qY(M0,G0,z,v);if(R8)U0.render(z);FY(D,z,v)}}if(b!==null&&s===0)l0.updateMultisampleRenderTarget(b),l0.updateRenderTargetMipmap(b);if(g)C.end(A);if(z.isScene===!0)z.onAfterRender(A,z,v);if(Y0.resetDefaultState(),Z0=-1,n=null,L.pop(),L.length>0){if(P=L[L.length-1],l0.setTextureUnits(P.state.textureUnits),j9===!0)d.setGlobalState(A.clippingPlanes,P.state.camera)}else P=null;if(k.pop(),k.length>0)D=k[k.length-1];else D=null;if(w!==null)w.renderEnd()};function MW(z,v,l,g){if(z.visible===!1)return;if(z.layers.test(v.layers)){if(z.isGroup)l=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(v)}else if(z.isLight){if(P.pushLight(z),z.castShadow)P.pushShadow(z)}else if(z.isSprite){let M0=v.isArrayCamera?w9:Z9;if(!z.frustumCulled||z.intersectsFrustum(M0)){if(g)e9.setFromMatrixPosition(z.matrixWorld).applyMatrix4(k8);let G0=x.update(z),V0=z.material;if(V0.visible)D.push(z,G0,V0,l,e9.z,null,v)}}else if(z.isMesh||z.isLine||z.isPoints){let M0=v.isArrayCamera?w9:Z9;if(!z.frustumCulled||z.intersectsFrustum(M0)){let G0=x.update(z),V0=z.material;if(g){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();e9.copy(z.boundingSphere.center)}else{if(G0.boundingSphere===null)G0.computeBoundingSphere();e9.copy(G0.boundingSphere.center)}e9.applyMatrix4(z.matrixWorld).applyMatrix4(k8)}if(Array.isArray(V0)){let T0=G0.groups;for(let d0=0,Q9=T0.length;d0<Q9;d0++){let _0=T0[d0],$9=V0[_0.materialIndex];if($9&&$9.visible)D.push(z,G0,$9,l,e9.z,_0,v)}}else if(V0.visible)D.push(z,G0,V0,l,e9.z,null,v)}}}let N0=z.children;for(let M0=0,G0=N0.length;M0<G0;M0++)MW(N0[M0],v,l,g)}function FY(z,v,l,g){let{opaque:p,transmissive:N0,transparent:M0}=z;if(P.setupLightsView(l),j9===!0)d.setGlobalState(A.clippingPlanes,l);if(g)q0.viewport(t.copy(g));if(p.length>0)gQ(p,v,l);if(N0.length>0)gQ(N0,v,l);if(M0.length>0)gQ(M0,v,l);q0.buffers.depth.setTest(!0),q0.buffers.depth.setMask(!0),q0.buffers.color.setMask(!0),q0.setPolygonOffset(!1)}function qY(z,v,l,g){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[g.id]===void 0){let _0=F9.has("EXT_color_buffer_half_float")||F9.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[g.id]=new x8(1,1,{generateMipmaps:!0,type:_0?X7:r8,minFilter:a8,samples:Math.max(4,m9.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:o0.workingColorSpace})}let N0=P.state.transmissionRenderTarget[g.id],M0=g.viewport||t;N0.setSize(M0.z*A.transmissionResolutionScale,M0.w*A.transmissionResolutionScale);let G0=A.getRenderTarget(),V0=A.getActiveCubeFace(),T0=A.getActiveMipmapLevel();if(A.setRenderTarget(N0),A.getClearColor(a),W0=A.getClearAlpha(),W0<1)A.setClearColor(16777215,0.5);if(A.clear(),R8)U0.render(l);let d0=A.toneMapping;A.toneMapping=Y7;let Q9=g.viewport;if(g.viewport!==void 0)g.viewport=void 0;if(P.setupLightsView(g),j9===!0)d.setGlobalState(A.clippingPlanes,g);if(gQ(z,l,g),l0.updateMultisampleRenderTarget(N0),l0.updateRenderTargetMipmap(N0),F9.has("WEBGL_multisampled_render_to_texture")===!1){let _0=!1;for(let $9=0,y9=v.length;$9<y9;$9++){let M9=v[$9],{object:R9,geometry:Q8,material:C0,group:U8}=M9;if(C0.side===x9&&R9.layers.test(g.layers)){let H9=C0.side;C0.side=V8,C0.needsUpdate=!0,OY(R9,l,g,Q8,C0,U8),C0.side=H9,C0.needsUpdate=!0,_0=!0}}if(_0===!0)l0.updateMultisampleRenderTarget(N0),l0.updateRenderTargetMipmap(N0)}if(A.setRenderTarget(G0,V0,T0),A.setClearColor(a,W0),Q9!==void 0)g.viewport=Q9;A.toneMapping=d0}function gQ(z,v,l){let g=v.isScene===!0?v.overrideMaterial:null;for(let p=0,N0=z.length;p<N0;p++){let M0=z[p],{object:G0,geometry:V0,group:T0}=M0,d0=M0.material;if(d0.allowOverride===!0&&g!==null)d0=g;if(G0.layers.test(l.layers))OY(G0,v,l,V0,d0,T0)}}function OY(z,v,l,g,p,N0){if(w!==null&&p.isNodeMaterial)w.setObject(z,p);if(z.onBeforeRender(A,v,l,g,p,N0),z.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),p.onBeforeRender(A,v,l,g,z,N0),p.transparent===!0&&p.side===x9&&p.forceSinglePass===!1)p.side=V8,p.needsUpdate=!0,A.renderBufferDirect(l,v,g,p,z,N0),p.side=K7,p.needsUpdate=!0,A.renderBufferDirect(l,v,g,p,z,N0),p.side=x9;else A.renderBufferDirect(l,v,g,p,z,N0);z.onAfterRender(A,v,l,g,p,N0)}function RY(z){let v=0;for(let l of z)if(l.texture!==null)v++;return v}function SJ(z,v,l){if(v.isScene!==!0)v=O8;let g=x0.get(z),p=P.state.lights,N0=P.state.shadowsArray,M0=p.state.version,G0=J0.getParameters(z,p.state,N0,v,l,P.state.lightProbeGridArray),V0=J0.getProgramCacheKey(G0),T0=g.programs;g.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?v.environment:null,g.fog=v.fog;let d0=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;if(g.envMap=J8.get(z.envMap||g.environment,d0),g.envMapRotation=g.environment!==null&&z.envMap===null?v.environmentRotation:z.envMapRotation,T0===void 0)z.addEventListener("dispose",L0),T0=new Map,g.programs=T0,g.programVariants=new Map;let Q9=T0.get(V0);if(Q9!==void 0){if(g.currentProgram===Q9&&g.lightsStateVersion===M0)return VY(z,G0),Q9}else{if(G0.uniforms=J0.getUniforms(z),w!==null&&z.isNodeMaterial)w.build(z,l,G0);z.onBeforeCompile(G0,A),Q9=J0.acquireProgram(G0,V0),T0.set(V0,Q9),g.uniforms=G0.uniforms}let _0=g.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)_0.clippingPlanes=d.uniform;if(VY(z,G0),g.needsLights=T5(z),g.lightsStateVersion=M0,g.needsLights)_0.ambientLightColor.value=p.state.ambient,_0.lightProbe.value=p.state.probe,_0.sunLights.value=p.state.sun,_0.sunLightShadows.value=p.state.sunShadow,_0.directionalLights.value=p.state.directional,_0.directionalLightShadows.value=p.state.directionalShadow,_0.spotLights.value=p.state.spot,_0.spotLightShadows.value=p.state.spotShadow,_0.rectAreaLights.value=p.state.rectArea,_0.ltc_1.value=p.state.rectAreaLTC1,_0.ltc_2.value=p.state.rectAreaLTC2,_0.pointLights.value=p.state.point,_0.pointLightShadows.value=p.state.pointShadow,_0.hemisphereLights.value=p.state.hemi,_0.sunShadowMatrix.value=p.state.sunShadowMatrix,_0.sunShadowCascade.value=p.state.sunShadowCascade,_0.directionalShadowMatrix.value=p.state.directionalShadowMatrix,_0.spotLightMatrix.value=p.state.spotLightMatrix,_0.spotLightMap.value=p.state.spotLightMap,_0.pointShadowMatrix.value=p.state.pointShadowMatrix;return g.numLightProbeGrids=RY(P.state.lightProbeGridArray),g.currentProgram=Q9,g.uniformsList=null,Q9}function k5(z,v,l,g,p){let N0=x0.get(z),M0=N0.currentProgram.id+","+g+","+p,G0=N0.programVariants.get(M0);if(G0===void 0)G0=SJ(z,v,l),N0.programVariants.set(M0,G0);else N0.currentProgram=G0,N0.uniformsList=null,N0.outputColorSpace=g,N0.toneMapping=p;return G0}function LY(z){if(z.uniformsList===null){let v=z.currentProgram.getUniforms();z.uniformsList=BQ.seqWithValue(v.seq,z.uniforms)}return z.uniformsList}function VY(z,v){let l=x0.get(z);l.outputColorSpace=v.outputColorSpace,l.batching=v.batching,l.batchingColor=v.batchingColor,l.instancing=v.instancing,l.instancingColor=v.instancingColor,l.instancingMorph=v.instancingMorph,l.skinning=v.skinning,l.morphTargets=v.morphTargets,l.morphNormals=v.morphNormals,l.morphColors=v.morphColors,l.morphTargetsCount=v.morphTargetsCount,l.numClippingPlanes=v.numClippingPlanes,l.numIntersection=v.numClipIntersection,l.vertexAlphas=v.vertexAlphas,l.vertexTangents=v.vertexTangents,l.toneMapping=v.toneMapping}function I5(z,v,l,g,p){if(v.isScene!==!0)v=O8;l0.resetTextureUnits();let N0=v.fog,M0=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?v.environment:null,G0=b===null?A.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:o0.workingColorSpace,V0=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,T0=J8.get(g.envMap||M0,V0),d0=g.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,Q9=!!l.attributes.tangent&&(!!g.normalMap||g.anisotropy>0),_0=!!l.morphAttributes.position,$9=!!l.morphAttributes.normal,y9=!!l.morphAttributes.color,M9=Y7;if(g.toneMapped){if(b===null||b.isXRRenderTarget===!0)M9=A.toneMapping}let R9=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,Q8=R9!==void 0?R9.length:0,C0=x0.get(g),U8=P.state.lights;if(j9===!0){if(q8===!0||z!==n){let z9=z===n&&g.id===Z0;d.setState(g,z,z9)}}let H9=!1,$6=!1;if(g.version===C0.__version){if(C0.needsLights&&C0.lightsStateVersion!==U8.state.version)H9=!0;else if(p.isBatchedMesh&&C0.batching===!1)H9=!0;else if(!p.isBatchedMesh&&C0.batching===!0)H9=!0;else if(p.isBatchedMesh&&C0.batchingColor===!0&&p._colorsTexture===null)H9=!0;else if(p.isBatchedMesh&&C0.batchingColor===!1&&p._colorsTexture!==null)H9=!0;else if(p.isInstancedMesh&&C0.instancing===!1)H9=!0;else if(!p.isInstancedMesh&&C0.instancing===!0)H9=!0;else if(p.isSkinnedMesh&&C0.skinning===!1)H9=!0;else if(!p.isSkinnedMesh&&C0.skinning===!0)H9=!0;else if(p.isInstancedMesh&&C0.instancingColor===!0&&p.instanceColor===null)H9=!0;else if(p.isInstancedMesh&&C0.instancingColor===!1&&p.instanceColor!==null)H9=!0;else if(p.isInstancedMesh&&C0.instancingMorph===!0&&p.morphTexture===null)H9=!0;else if(p.isInstancedMesh&&C0.instancingMorph===!1&&p.morphTexture!==null)H9=!0;else if(C0.envMap!==T0)H9=!0;else if(g.fog===!0&&C0.fog!==N0)H9=!0;else if(C0.numClippingPlanes!==void 0&&(C0.numClippingPlanes!==d.numPlanes||C0.numIntersection!==d.numIntersection))H9=!0;else if(C0.vertexAlphas!==d0)H9=!0;else if(C0.vertexTangents!==Q9)H9=!0;else if(C0.morphTargets!==_0)H9=!0;else if(C0.morphNormals!==$9)H9=!0;else if(C0.morphColors!==y9)H9=!0;else if(C0.morphTargetsCount!==Q8)H9=!0;else if(C0.numLightProbeGrids!==RY(P.state.lightProbeGridArray))H9=!0;else if(C0.outputColorSpace!==G0||C0.toneMapping!==M9)$6=!0}else H9=!0,C0.__version=g.version;let $8=C0.currentProgram;if(H9===!0||$6===!0){if($8=$6===!0?k5(g,v,p,G0,M9):SJ(g,v,p),w&&g.isNodeMaterial)w.onUpdateProgram(g,$8,C0)}let pQ=!1,j7=!1,W6=!1,Y9=$8.getUniforms(),o9=C0.uniforms;if(q0.useProgram($8.program))pQ=!0,j7=!0,W6=!0;if(g.id!==Z0)Z0=g.id,j7=!0;if(pQ||n!==z){if(q0.buffers.depth.getReversed()&&z.reversedDepth!==!0)z._reversedDepth=!0,z.updateProjectionMatrix();Y9.setValue(f,"projectionMatrix",z.projectionMatrix),Y9.setValue(f,"viewMatrix",z.matrixWorldInverse);let d9=Y9.map.cameraPosition;if(d9!==void 0)d9.setValue(f,v9.setFromMatrixPosition(z.matrixWorld));if(m9.logarithmicDepthBuffer)Y9.setValue(f,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(g.isMeshPhongMaterial||g.isMeshToonMaterial||g.isMeshLambertMaterial||g.isMeshBasicMaterial||g.isMeshStandardMaterial||g.isShaderMaterial)Y9.setValue(f,"isOrthographic",z.isOrthographicCamera===!0);if(n!==z)n=z,j7=!0,W6=!0}if(C0.needsLights){if(U8.state.sunShadowMap.length>0)Y9.setValue(f,"sunShadowMap",U8.state.sunShadowMap,l0);if(U8.state.directionalShadowMap.length>0)Y9.setValue(f,"directionalShadowMap",U8.state.directionalShadowMap,l0);if(U8.state.spotShadowMap.length>0)Y9.setValue(f,"spotShadowMap",U8.state.spotShadowMap,l0);if(U8.state.pointShadowMap.length>0)Y9.setValue(f,"pointShadowMap",U8.state.pointShadowMap,l0)}if(p.isSkinnedMesh){Y9.setOptional(f,p,"bindMatrix"),Y9.setOptional(f,p,"bindMatrixInverse");let z9=p.skeleton;if(z9){if(z9.boneTexture===null)z9.computeBoneTexture();Y9.setValue(f,"boneTexture",z9.boneTexture,l0)}}if(p.isBatchedMesh){if(Y9.setOptional(f,p,"batchingTexture"),Y9.setValue(f,"batchingTexture",p._matricesTexture,l0),Y9.setOptional(f,p,"batchingIdTexture"),Y9.setValue(f,"batchingIdTexture",p._indirectTexture,l0),Y9.setOptional(f,p,"batchingColorTexture"),p._colorsTexture!==null)Y9.setValue(f,"batchingColorTexture",p._colorsTexture,l0)}let u8=l.morphAttributes;if(u8.position!==void 0||u8.normal!==void 0||u8.color!==void 0)j.update(p,l,$8);if(j7||C0.receiveShadow!==p.receiveShadow)C0.receiveShadow=p.receiveShadow,Y9.setValue(f,"receiveShadow",p.receiveShadow);if((g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial)&&g.envMap===null&&v.environment!==null)o9.envMapIntensity.value=v.environmentIntensity;if(o9.dfgLUT!==void 0)o9.dfgLUT.value=cq();if(j7){if(Y9.setValue(f,"toneMappingExposure",A.toneMappingExposure),C0.needsLights)A5(o9,W6);if(N0&&g.fog===!0)r.refreshFogUniforms(o9,N0);if(r.refreshMaterialUniforms(o9,g,b0,h0,P.state.transmissionRenderTarget[z.id]),C0.needsLights&&C0.numLightProbeGrids>0){let z9=M,d9=0;for(let V7 of P.state.lightProbeGridArray){if(V7.texture===null)continue;z9.textures[d9]=V7.texture,z9.min[d9]=V7.boundingBox.min,z9.max[d9]=V7.boundingBox.max,z9.resolution[d9]=V7.resolution,d9++}for(let V7 in z9)z9[V7].length=d9;o9.probesSH.value=z9.textures,o9.probesMin.value=z9.min,o9.probesMax.value=z9.max,o9.probesResolution.value=z9.resolution}BQ.upload(f,LY(C0),o9,l0)}if(g.isShaderMaterial&&g.uniformsNeedUpdate===!0)BQ.upload(f,LY(C0),o9,l0),g.uniformsNeedUpdate=!1;if(g.isSpriteMaterial)Y9.setValue(f,"center",p.center);if(Y9.setValue(f,"modelViewMatrix",p.modelViewMatrix),Y9.setValue(f,"normalMatrix",p.normalMatrix),Y9.setValue(f,"modelMatrix",p.matrixWorld),g.uniformsGroups!==void 0){let z9=g.uniformsGroups;for(let d9=0,V7=z9.length;d9<V7;d9++){let MY=z9[d9];F0.update(MY,$8),F0.bind(MY,$8)}}return $8}function A5(z,v){z.ambientLightColor.needsUpdate=v,z.lightProbe.needsUpdate=v,z.sunLights.needsUpdate=v,z.sunLightShadows.needsUpdate=v,z.directionalLights.needsUpdate=v,z.directionalLightShadows.needsUpdate=v,z.pointLights.needsUpdate=v,z.pointLightShadows.needsUpdate=v,z.spotLights.needsUpdate=v,z.spotLightShadows.needsUpdate=v,z.rectAreaLights.needsUpdate=v,z.hemisphereLights.needsUpdate=v}function T5(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return m},this.getActiveMipmapLevel=function(){return s},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(z,v,l){let g=x0.get(z);if(g.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,g.__autoAllocateDepthBuffer===!1)g.__useRenderToTexture=!1;x0.get(z.texture).__webglTexture=v,x0.get(z.depthTexture).__webglTexture=g.__autoAllocateDepthBuffer?void 0:l,g.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,v){let l=x0.get(z);l.__webglFramebuffer=v,l.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(z,v=0,l=0){b=z,m=v,s=l;let g=null,p=!1,N0=!1;if(z){let G0=x0.get(z);if(G0.__useDefaultFramebuffer!==void 0){q0.bindFramebuffer(f.FRAMEBUFFER,G0.__webglFramebuffer),t.copy(z.viewport),K0.copy(z.scissor),A0=z.scissorTest,q0.viewport(t),q0.scissor(K0),q0.setScissorTest(A0),Z0=-1;return}else if(G0.__webglFramebuffer===void 0)l0.setupRenderTarget(z);else if(G0.__hasExternalTextures)l0.rebindTextures(z,x0.get(z.texture).__webglTexture,x0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let d0=z.depthTexture;if(G0.__boundDepthTexture!==d0){if(d0!==null&&x0.has(d0)&&(z.width!==d0.image.width||z.height!==d0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");l0.setupDepthRenderbuffer(z)}}let V0=z.texture;if(V0.isData3DTexture||V0.isDataArrayTexture||V0.isCompressedArrayTexture)N0=!0;let T0=x0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(T0[v]))g=T0[v][l];else g=T0[v];p=!0}else if(z.samples>0&&l0.useMultisampledRTT(z)===!1)g=x0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(T0))g=T0[l];else g=T0;t.copy(z.viewport),K0.copy(z.scissor),A0=z.scissorTest}else t.copy(t0).multiplyScalar(b0).floor(),K0.copy(c0).multiplyScalar(b0).floor(),A0=B9;if(l!==0)g=h;if(q0.bindFramebuffer(f.FRAMEBUFFER,g))q0.drawBuffers(z,g);if(q0.viewport(t),q0.scissor(K0),q0.setScissorTest(A0),p){let G0=x0.get(z.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_CUBE_MAP_POSITIVE_X+v,G0.__webglTexture,l)}else if(N0){let G0=v;for(let V0=0;V0<z.textures.length;V0++){let T0=x0.get(z.textures[V0]);f.framebufferTextureLayer(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0+V0,T0.__webglTexture,l,G0)}}else if(z!==null&&l!==0){let G0=x0.get(z.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,G0.__webglTexture,l)}Z0=-1};function DY(z){let v=x0.get(z);if(v.__readFormat!==z.format||v.__readType!==z.type)v.__readFormat=z.format,v.__readType=z.type,v.__formatReadable=m9.textureFormatReadable(z.format),v.__typeReadable=m9.textureTypeReadable(z.type);return v}if(this.readRenderTargetPixels=function(z,v,l,g,p,N0,M0,G0=0){if(!(z&&z.isWebGLRenderTarget)){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let V0=x0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&M0!==void 0){if(V0=V0[M0],Array.isArray(V0))V0=V0[0]}if(V0){q0.bindFramebuffer(f.FRAMEBUFFER,V0);try{let T0=z.textures[G0],d0=T0.format,Q9=T0.type;if(z.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+G0);let _0=DY(T0);if(_0.__formatReadable===!1){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_0.__typeReadable===!1){g0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=z.width-g&&(l>=0&&l<=z.height-p))f.readPixels(v,l,g,p,$0.convert(d0),$0.convert(Q9),N0)}finally{let T0=b!==null?x0.get(b).__webglFramebuffer:null;q0.bindFramebuffer(f.FRAMEBUFFER,T0)}}},this.readRenderTargetPixelsAsync=async function(z,v,l,g,p,N0,M0,G0=0){if(!(z&&z.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let V0=x0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&M0!==void 0){if(V0=V0[M0],Array.isArray(V0))V0=V0[0]}if(V0)if(v>=0&&v<=z.width-g&&(l>=0&&l<=z.height-p)){q0.bindFramebuffer(f.FRAMEBUFFER,V0);let T0=z.textures[G0],d0=T0.format,Q9=T0.type;if(z.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+G0);let _0=DY(T0);if(_0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $9=f.createBuffer();f.bindBuffer(f.PIXEL_PACK_BUFFER,$9),f.bufferData(f.PIXEL_PACK_BUFFER,N0.byteLength,f.STREAM_READ),f.readPixels(v,l,g,p,$0.convert(d0),$0.convert(Q9),0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null);let y9=b!==null?x0.get(b).__webglFramebuffer:null;q0.bindFramebuffer(f.FRAMEBUFFER,y9);let M9=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0);return f.flush(),await DH(f,M9,4),f.bindBuffer(f.PIXEL_PACK_BUFFER,$9),f.getBufferSubData(f.PIXEL_PACK_BUFFER,0,N0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),f.deleteBuffer($9),f.deleteSync(M9),N0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,v=null,l=0){let g=Math.pow(2,-l),p=Math.floor(z.image.width*g),N0=Math.floor(z.image.height*g),M0=v!==null?v.x:0,G0=v!==null?v.y:0;l0.setTexture2D(z,0),f.copyTexSubImage2D(f.TEXTURE_2D,l,0,0,M0,G0,p,N0),q0.unbindTexture()},this.copyTextureToTexture=function(z,v,l=null,g=null,p=0,N0=0){let M0,G0,V0,T0,d0,Q9,_0,$9,y9,M9=z.isCompressedTexture?z.mipmaps[N0]:z.image;if(l!==null)M0=l.max.x-l.min.x,G0=l.max.y-l.min.y,V0=l.isBox3?l.max.z-l.min.z:1,T0=l.min.x,d0=l.min.y,Q9=l.isBox3?l.min.z:0;else{let Y9=Math.pow(2,-p);if(M0=Math.floor(M9.width*Y9),G0=Math.floor(M9.height*Y9),z.isDataArrayTexture)V0=M9.depth;else if(z.isData3DTexture)V0=Math.floor(M9.depth*Y9);else V0=1;T0=0,d0=0,Q9=0}if(g!==null)_0=g.x,$9=g.y,y9=g.z;else _0=0,$9=0,y9=0;let R9=$0.convert(v.format),Q8=$0.convert(v.type),C0;if(v.isData3DTexture)l0.setTexture3D(v,0),C0=f.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)l0.setTexture2DArray(v,0),C0=f.TEXTURE_2D_ARRAY;else l0.setTexture2D(v,0),C0=f.TEXTURE_2D;q0.activeTexture(f.TEXTURE0),q0.pixelStorei(f.UNPACK_FLIP_Y_WEBGL,v.flipY),q0.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),q0.pixelStorei(f.UNPACK_ALIGNMENT,v.unpackAlignment);let U8=q0.getParameter(f.UNPACK_ROW_LENGTH),H9=q0.getParameter(f.UNPACK_IMAGE_HEIGHT),$6=q0.getParameter(f.UNPACK_SKIP_PIXELS),$8=q0.getParameter(f.UNPACK_SKIP_ROWS),pQ=q0.getParameter(f.UNPACK_SKIP_IMAGES);q0.pixelStorei(f.UNPACK_ROW_LENGTH,M9.width),q0.pixelStorei(f.UNPACK_IMAGE_HEIGHT,M9.height),q0.pixelStorei(f.UNPACK_SKIP_PIXELS,T0),q0.pixelStorei(f.UNPACK_SKIP_ROWS,d0),q0.pixelStorei(f.UNPACK_SKIP_IMAGES,Q9);let j7=z.isDataArrayTexture||z.isData3DTexture,W6=v.isDataArrayTexture||v.isData3DTexture;if(z.isDepthTexture){let Y9=x0.get(z),o9=x0.get(v),u8=x0.get(Y9.__renderTarget),z9=x0.get(o9.__renderTarget);q0.bindFramebuffer(f.READ_FRAMEBUFFER,u8.__webglFramebuffer),q0.bindFramebuffer(f.DRAW_FRAMEBUFFER,z9.__webglFramebuffer);for(let d9=0;d9<V0;d9++){if(j7)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,x0.get(z).__webglTexture,p,Q9+d9),f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,x0.get(v).__webglTexture,N0,y9+d9);f.blitFramebuffer(T0,d0,T0+M0,d0+G0,_0,$9,_0+M0,$9+G0,f.DEPTH_BUFFER_BIT,f.NEAREST)}q0.bindFramebuffer(f.READ_FRAMEBUFFER,null),q0.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(p!==0||z.isRenderTargetTexture||x0.has(z)){let Y9=x0.get(z),o9=x0.get(v);q0.bindFramebuffer(f.READ_FRAMEBUFFER,u),q0.bindFramebuffer(f.DRAW_FRAMEBUFFER,T);for(let u8=0;u8<V0;u8++){if(j7)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,Y9.__webglTexture,p,Q9+u8);else f.framebufferTexture2D(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,Y9.__webglTexture,p);if(W6)f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,o9.__webglTexture,N0,y9+u8);else f.framebufferTexture2D(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,o9.__webglTexture,N0);if(p!==0)f.blitFramebuffer(T0,d0,T0+M0,d0+G0,_0,$9,_0+M0,$9+G0,f.COLOR_BUFFER_BIT,f.NEAREST);else if(W6)f.copyTexSubImage3D(C0,N0,_0,$9,y9+u8,T0,d0,M0,G0);else f.copyTexSubImage2D(C0,N0,_0,$9,T0,d0,M0,G0)}q0.bindFramebuffer(f.READ_FRAMEBUFFER,null),q0.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(W6)if(z.isDataTexture||z.isData3DTexture)f.texSubImage3D(C0,N0,_0,$9,y9,M0,G0,V0,R9,Q8,M9.data);else if(v.isCompressedArrayTexture)f.compressedTexSubImage3D(C0,N0,_0,$9,y9,M0,G0,V0,R9,M9.data);else f.texSubImage3D(C0,N0,_0,$9,y9,M0,G0,V0,R9,Q8,M9);else if(z.isDataTexture)f.texSubImage2D(f.TEXTURE_2D,N0,_0,$9,M0,G0,R9,Q8,M9.data);else if(z.isCompressedTexture)f.compressedTexSubImage2D(f.TEXTURE_2D,N0,_0,$9,M9.width,M9.height,R9,M9.data);else f.texSubImage2D(f.TEXTURE_2D,N0,_0,$9,M0,G0,R9,Q8,M9);if(q0.pixelStorei(f.UNPACK_ROW_LENGTH,U8),q0.pixelStorei(f.UNPACK_IMAGE_HEIGHT,H9),q0.pixelStorei(f.UNPACK_SKIP_PIXELS,$6),q0.pixelStorei(f.UNPACK_SKIP_ROWS,$8),q0.pixelStorei(f.UNPACK_SKIP_IMAGES,pQ),N0===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0)f.generateMipmap(C0);q0.unbindTexture()},this.initRenderTarget=function(z){if(x0.get(z).__webglFramebuffer===void 0)l0.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)l0.setTextureCube(z,0);else if(z.isData3DTexture)l0.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)l0.setTexture2DArray(z,0);else l0.setTexture2D(z,0);q0.unbindTexture()},this.resetState=function(){m=0,s=0,b=null,q0.reset(),Y0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return XK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=o0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=o0._getUnpackColorSpace()}}var{sin:w0,cos:_9,PI:a0,abs:BV,hypot:_V,min:CV,max:zV,atan2:nq}=Math,{clamp:X8,lerp:PV}=U7,N8=(...J)=>new S(...J),kV=N8(0,1,0),IV=N8(0,0,1);function z0(J,Q,$){let W=X8(($-J)/(Q-J),0,1);return W*W*(3-2*W)}var CJ=(J,Q,$)=>J+nq(w0(Q-J),_9(Q-J))*$;function EW(J){let Q=new Map,$=new Map,W=J.clone();return _U(J,W,function(Z,K){Q.set(K,Z),$.set(Z,K)}),W.traverse(function(Z){if(!Z.isSkinnedMesh)return;let K=Z,Y=Q.get(Z),X=Y.skeleton.bones;K.skeleton=Y.skeleton.clone(),K.bindMatrix.copy(Y.bindMatrix),K.skeleton.bones=X.map(function(H){return $.get(H)}),K.bind(K.skeleton,K.bindMatrix)}),W}function _U(J,Q,$){$(J,Q);for(let W=0;W<J.children.length;W++)_U(J.children[W],Q.children[W],$)}var sq=()=>new S,pK=()=>new C9,zJ=(J)=>J.getWorldPosition(sq());function CQ(J,Q,$,W=1){let Z=zJ(J),K=zJ(Q).sub(Z).normalize(),Y=$.clone().sub(Z).normalize(),X=pK().setFromUnitVectors(K,Y).multiply(J.getWorldQuaternion(pK())).premultiply(J.parent.getWorldQuaternion(pK()).invert());J.quaternion.slerp(X,W),J.updateWorldMatrix(!1,!0)}function mK(J,Q,$,W,Z,K=1){let Y=zJ(J),X=zJ(Q),H=zJ($),U=Y.distanceTo(X),G=X.distanceTo(H),N=W.clone().sub(Y),E=U7.clamp(N.length(),Math.abs(U-G)+0.0001,U+G-0.0001);N.normalize();let F=Z.clone().addScaledVector(N,-Z.dot(N)).normalize(),q=(U*U+E*E-G*G)/(2*E),V=Math.sqrt(Math.max(0,U*U-q*q)),O=Y.clone().addScaledVector(N,q).addScaledVector(F,V);return CQ(J,Q,O,K),CQ(Q,$,W,K),zJ($).distanceTo(W)}function zU(J,Q=!1){let $=J[0].index!==null,W=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),K={},Y={},X=J[0].morphTargetsRelative,H=new N9;H.morphTargetsRelative=X;let U=0;for(let G=0;G<J.length;++G){let N=J[G],E=0,F=0;if($!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let q in N.attributes){if(!W.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+q+'" attribute exists among all geometries, or in none of them.'),null;if(K[q]===void 0)K[q]=[];K[q].push(N.attributes[q]),E++}if(E!==W.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(X!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let q in N.morphAttributes){if(!Z.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(N.morphAttributes[q].length!==J[0].morphAttributes[q].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+q+'" morph attribute.'),null;if(Y[q]===void 0)Y[q]=[];Y[q].push(N.morphAttributes[q]),F++}if(F!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let q;if($)q=N.index.count;else if(N.attributes.position!==void 0)q=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;H.addGroup(U,q,G),U+=q}}if($){let G=0,N=[];for(let E=0;E<J.length;++E){let F=J[E].index;for(let q=0;q<F.count;++q)N.push(F.getX(q)+G);G+=J[E].attributes.position.count}H.setIndex(N)}for(let G in K){let N=CU(K[G]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;H.setAttribute(G,N)}for(let G in Y){let N=Y[G][0].length;if(N===0)continue;H.morphAttributes=H.morphAttributes||{},H.morphAttributes[G]=[];for(let E=0;E<N;++E){let F=[];for(let V=0;V<Y[G].length;++V)F.push(Y[G][V][E]);let q=CU(F);if(!q)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;H.morphAttributes[G].push(q)}}return H}function CU(J){let Q,$,W,Z=-1,K=0;for(let U=0;U<J.length;++U){let G=J[U];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=G.itemSize;if($!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(W===void 0)W=G.normalized;if(W!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(Z===-1)Z=G.gpuType;if(Z!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;K+=G.count*$}let Y=new Q(K),X=new S9(Y,$,W),H=0;for(let U=0;U<J.length;++U){let G=J[U];if(G.isInterleavedBufferAttribute){let N=H/$;for(let E=0,F=G.count;E<F;E++)for(let q=0;q<$;q++){let V=G.getComponent(E,q);X.setComponent(E+N,q,V)}}else Y.set(G.array,H);H+=G.count*$}if(Z!==void 0)X.gpuType=Z;return X}function lK(J,Q){if(Q===JK)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===NJ||Q===WQ){let $=J.getIndex();if($===null){let K=[],Y=J.getAttribute("position");if(Y!==void 0){for(let X=0;X<Y.count;X++)K.push(X);J.setIndex(K),$=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let W=$.count-2,Z=[];if(Q===NJ)for(let K=1;K<=W;K++)Z.push($.getX(0)),Z.push($.getX(K)),Z.push($.getX(K+1));else for(let K=0;K<W;K++)if(K%2===0)Z.push($.getX(K)),Z.push($.getX(K+1)),Z.push($.getX(K+2));else Z.push($.getX(K+2)),Z.push($.getX(K+1)),Z.push($.getX(K));if(Z.length/3!==W)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return J.setIndex(Z),J.clearGroups(),J}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}class oK extends T7{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new jU(Q)}),this.register(function(Q){return new vU(Q)}),this.register(function(Q){return new yU(Q)}),this.register(function(Q){return new dU(Q)}),this.register(function(Q){return new uU(Q)}),this.register(function(Q){return new cU(Q)}),this.register(function(Q){return new hU(Q)}),this.register(function(Q){return new bU(Q)}),this.register(function(Q){return new xU(Q)}),this.register(function(Q){return new gU(Q)}),this.register(function(Q){return new SU(Q)}),this.register(function(Q){return new pU(Q)}),this.register(function(Q){return new fU(Q)}),this.register(function(Q){return new lU(Q)}),this.register(function(Q){return new mU(Q)}),this.register(function(Q){return new TU(Q)}),this.register(function(Q){return new nK(Q,r0.EXT_MESHOPT_COMPRESSION)}),this.register(function(Q){return new nK(Q,r0.KHR_MESHOPT_COMPRESSION)}),this.register(function(Q){return new nU(Q)})}load(J,Q,$,W){let Z=this,K;if(this.resourcePath!=="")K=this.resourcePath;else if(this.path!==""){let H=r7.extractUrlBase(J);K=r7.resolveURL(H,this.path)}else K=r7.extractUrlBase(J);this.manager.itemStart(J);let Y=function(H){if(W)W(H);else console.error(H);Z.manager.itemError(J),Z.manager.itemEnd(J)},X=new RQ(this.manager);X.setPriority(this.priority),X.setCache(this.cache),X.setPath(this.path),X.setResponseType("arraybuffer"),X.setRequestHeader(this.requestHeader),X.setWithCredentials(this.withCredentials),X.load(J,function(H){try{Z.parse(H,K,function(U){Q(U),Z.manager.itemEnd(J)},Y)}catch(U){Y(U)}},$,Y)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,$,W){let Z,K={},Y={},X=new TextDecoder;if(typeof J==="string")Z=JSON.parse(J);else if(J instanceof ArrayBuffer)if(X.decode(new Uint8Array(J,0,4))===sU){try{K[r0.KHR_BINARY_GLTF]=new iU(J)}catch(G){if(W)W(G);return}Z=JSON.parse(K[r0.KHR_BINARY_GLTF].content)}else Z=JSON.parse(X.decode(J));else Z=J;if(Z.asset===void 0||Z.asset.version[0]<2){if(W)W(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let H=new eU(Z,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});H.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let G=this.pluginCallbacks[U](H);if(!G.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");Y[G.name]=G,K[G.name]=!0}if(Z.extensionsUsed)for(let U=0;U<Z.extensionsUsed.length;++U){let G=Z.extensionsUsed[U],N=Z.extensionsRequired||[];switch(G){case r0.KHR_MATERIALS_UNLIT:K[G]=new wU;break;case r0.KHR_DRACO_MESH_COMPRESSION:K[G]=new oU(Z,this.dracoLoader);break;case r0.KHR_TEXTURE_TRANSFORM:K[G]=new aU;break;case r0.KHR_MESH_QUANTIZATION:K[G]=new rU;break;default:if(N.indexOf(G)>=0&&Y[G]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+G+'".')}}H.setExtensions(K),H.setPlugins(Y),H.parse($,W)}parseAsync(J,Q){let $=this;return new Promise(function(W,Z){$.parse(J,Q,W,Z)})}}function iq(){let J={};return{get:function(Q){return J[Q]},add:function(Q,$){J[Q]=$},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}function I9(J,Q,$){let W=J.json.materials[Q];if(W.extensions&&W.extensions[$])return W.extensions[$];return null}var r0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class TU{constructor(J){this.parser=J,this.name=r0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(Z.extensions&&Z.extensions[this.name]&&Z.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,Z.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,$="light:"+J,W=Q.cache.get($);if(W)return W;let Z=Q.json,X=((Z.extensions&&Z.extensions[this.name]||{}).lights||[])[J],H,U=new f0(16777215);if(X.color!==void 0)U.setRGB(X.color[0],X.color[1],X.color[2],S8);let G=X.range!==void 0?X.range:0;switch(X.type){case"directional":H=new P6(U),H.target.position.set(0,0,-1),H.add(H.target);break;case"point":H=new MJ(U),H.distance=G;break;case"spot":H=new DJ(U),H.distance=G,X.spot=X.spot||{},X.spot.innerConeAngle=X.spot.innerConeAngle!==void 0?X.spot.innerConeAngle:0,X.spot.outerConeAngle=X.spot.outerConeAngle!==void 0?X.spot.outerConeAngle:Math.PI/4,H.angle=X.spot.outerConeAngle,H.penumbra=1-X.spot.innerConeAngle/X.spot.outerConeAngle,H.target.position.set(0,0,-1),H.add(H.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+X.type)}if(H.position.set(0,0,0),F7(H,X),X.intensity!==void 0)H.intensity=X.intensity;return H.name=Q.createUniqueName(X.name||"light_"+J),W=Promise.resolve(H),Q.cache.add($,W),W}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,$=this.parser,Z=$.json.nodes[J],Y=(Z.extensions&&Z.extensions[this.name]||{}).light;if(Y===void 0)return null;return this._loadLight(Y).then(function(X){return $._getNodeRef(Q.cache,Y,X)})}}class wU{constructor(){this.name=r0.KHR_MATERIALS_UNLIT}getMaterialType(){return h9}extendParams(J,Q,$){let W=[];J.color=new f0(1,1,1),J.opacity=1;let Z=Q.pbrMetallicRoughness;if(Z){if(Array.isArray(Z.baseColorFactor)){let K=Z.baseColorFactor;J.color.setRGB(K[0],K[1],K[2],S8),J.opacity=K[3]}if(Z.baseColorTexture!==void 0)W.push($.assignTexture(J,"map",Z.baseColorTexture,w8))}return Promise.all(W)}}class SU{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();if($.emissiveStrength!==void 0)Q.emissiveIntensity=$.emissiveStrength;return Promise.resolve()}}class jU{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){return I9(this.parser,J,this.name)!==null?_8:null}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.clearcoatFactor!==void 0)Q.clearcoat=$.clearcoatFactor;if($.clearcoatTexture!==void 0)W.push(this.parser.assignTexture(Q,"clearcoatMap",$.clearcoatTexture));if($.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=$.clearcoatRoughnessFactor;if($.clearcoatRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"clearcoatRoughnessMap",$.clearcoatRoughnessTexture));if($.clearcoatNormalTexture!==void 0){if(W.push(this.parser.assignTexture(Q,"clearcoatNormalMap",$.clearcoatNormalTexture)),$.clearcoatNormalTexture.scale!==void 0){let Z=$.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new H0(Z,Z)}}return Promise.all(W)}}class vU{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(J){return I9(this.parser,J,this.name)!==null?_8:null}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.diffuseRoughness=$.diffuseRoughnessFactor!==void 0?$.diffuseRoughnessFactor:0,$.diffuseRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"diffuseRoughnessMap",$.diffuseRoughnessTexture));return Promise.all(W)}}class yU{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_DISPERSION}getMaterialType(J){return I9(this.parser,J,this.name)!==null?_8:null}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();return Q.dispersion=$.dispersion!==void 0?$.dispersion:0,Promise.resolve()}}class fU{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){return I9(this.parser,J,this.name)!==null?_8:null}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.iridescenceFactor!==void 0)Q.iridescence=$.iridescenceFactor;if($.iridescenceTexture!==void 0)W.push(this.parser.assignTexture(Q,"iridescenceMap",$.iridescenceTexture));if($.iridescenceIor!==void 0)Q.iridescenceIOR=$.iridescenceIor;if($.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessMinimum=$.iridescenceThicknessMinimum;if($.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessMaximum=$.iridescenceThicknessMaximum;if($.iridescenceThicknessTexture!==void 0)W.push(this.parser.assignTexture(Q,"iridescenceThicknessMap",$.iridescenceThicknessTexture));return Promise.all(W)}}class hU{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_SHEEN}getMaterialType(J){return I9(this.parser,J,this.name)!==null?_8:null}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.sheenColor=new f0(0,0,0),Q.sheenRoughness=0,Q.sheen=1,$.sheenColorFactor!==void 0){let Z=$.sheenColorFactor;Q.sheenColor.setRGB(Z[0],Z[1],Z[2],S8)}if($.sheenRoughnessFactor!==void 0)Q.sheenRoughness=$.sheenRoughnessFactor;if($.sheenColorTexture!==void 0)W.push(this.parser.assignTexture(Q,"sheenColorMap",$.sheenColorTexture,w8));if($.sheenRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"sheenRoughnessMap",$.sheenRoughnessTexture));return Promise.all(W)}}class bU{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){return I9(this.parser,J,this.name)!==null?_8:null}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.transmissionFactor!==void 0)Q.transmission=$.transmissionFactor;if($.transmissionTexture!==void 0)W.push(this.parser.assignTexture(Q,"transmissionMap",$.transmissionTexture));return Promise.all(W)}}class xU{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_VOLUME}getMaterialType(J){return I9(this.parser,J,this.name)!==null?_8:null}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.thickness=$.thicknessFactor!==void 0?$.thicknessFactor:0,$.thicknessTexture!==void 0)W.push(this.parser.assignTexture(Q,"thicknessMap",$.thicknessTexture));Q.attenuationDistance=$.attenuationDistance||1/0;let Z=$.attenuationColor||[1,1,1];return Q.attenuationColor=new f0().setRGB(Z[0],Z[1],Z[2],S8),Promise.all(W)}}class gU{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_IOR}getMaterialType(J){return I9(this.parser,J,this.name)!==null?_8:null}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();if(Q.ior=$.ior!==void 0?$.ior:1.5,Q.ior===0)Q.ior=1000;return Promise.resolve()}}class pU{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_SPECULAR}getMaterialType(J){return I9(this.parser,J,this.name)!==null?_8:null}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.specularIntensity=$.specularFactor!==void 0?$.specularFactor:1,$.specularTexture!==void 0)W.push(this.parser.assignTexture(Q,"specularIntensityMap",$.specularTexture));let Z=$.specularColorFactor||[1,1,1];if(Q.specularColor=new f0().setRGB(Z[0],Z[1],Z[2],S8),$.specularColorTexture!==void 0)W.push(this.parser.assignTexture(Q,"specularColorMap",$.specularColorTexture,w8));return Promise.all(W)}}class mU{constructor(J){this.parser=J,this.name=r0.EXT_MATERIALS_BUMP}getMaterialType(J){return I9(this.parser,J,this.name)!==null?_8:null}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.bumpScale=$.bumpFactor!==void 0?$.bumpFactor:1,$.bumpTexture!==void 0)W.push(this.parser.assignTexture(Q,"bumpMap",$.bumpTexture));return Promise.all(W)}}class lU{constructor(J){this.parser=J,this.name=r0.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){return I9(this.parser,J,this.name)!==null?_8:null}extendMaterialParams(J,Q){let $=I9(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.anisotropyStrength!==void 0)Q.anisotropy=$.anisotropyStrength;if($.anisotropyRotation!==void 0)Q.anisotropyRotation=$.anisotropyRotation;if($.anisotropyTexture!==void 0)W.push(this.parser.assignTexture(Q,"anisotropyMap",$.anisotropyTexture));return Promise.all(W)}}class dU{constructor(J){this.parser=J,this.name=r0.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,$=Q.json,W=$.textures[J];if(!W.extensions||!W.extensions[this.name])return null;let Z=W.extensions[this.name],K=Q.options.ktx2Loader;if(!K)if($.extensionsRequired&&$.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,Z.source,K)}}class uU{constructor(J){this.parser=J,this.name=r0.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],Y=W.images[K.source],X=$.textureLoader;if(Y.uri){let H=$.options.manager.getHandler(Y.uri);if(H!==null)X=H}return $.loadTextureImage(J,K.source,X)}}class cU{constructor(J){this.parser=J,this.name=r0.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],Y=W.images[K.source],X=$.textureLoader;if(Y.uri){let H=$.options.manager.getHandler(Y.uri);if(H!==null)X=H}return $.loadTextureImage(J,K.source,X)}}class nK{constructor(J,Q){this.name=Q,this.parser=J}loadBufferView(J){let Q=this.parser.json,$=Q.bufferViews[J];if($.extensions&&$.extensions[this.name]){let W=$.extensions[this.name],Z=this.parser.getDependency("buffer",W.buffer),K=this.parser.options.meshoptDecoder;if(!K||!K.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return Z.then(function(Y){let X=W.byteOffset||0,H=W.byteLength||0,U=W.count,G=W.byteStride,N=new Uint8Array(Y,X,H);if(K.decodeGltfBufferAsync)return K.decodeGltfBufferAsync(U,G,N,W.mode,W.filter).then(function(E){return E.buffer});else return K.ready.then(function(){let E=new ArrayBuffer(U*G);return K.decodeGltfBuffer(new Uint8Array(E),U,G,N,W.mode,W.filter),E})})}else return null}}class nU{constructor(J){this.name=r0.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,$=Q.nodes[J];if(!$.extensions||!$.extensions[this.name]||$.mesh===void 0)return null;let W=Q.meshes[$.mesh];for(let H of W.primitives)if(H.mode!==m8.TRIANGLES&&H.mode!==m8.TRIANGLE_STRIP&&H.mode!==m8.TRIANGLE_FAN&&H.mode!==void 0)return null;let K=$.extensions[this.name].attributes,Y=[],X={};for(let H in K)Y.push(this.parser.getDependency("accessor",K[H]).then((U)=>{return X[H]=U,X[H]}));if(Y.length<1)return null;return Y.push(this.parser.createNodeMesh(J)),Promise.all(Y).then((H)=>{let U=H.pop(),G=U.isGroup?U.children:[U],N=H[0].count,E=[];for(let F of G){let q=new p0,V=new S,O=new C9,R=new S(1,1,1),B=new g$(F.geometry,F.material,N);for(let D=0;D<N;D++){if(X.TRANSLATION)V.fromBufferAttribute(X.TRANSLATION,D);if(X.ROTATION)O.fromBufferAttribute(X.ROTATION,D);if(X.SCALE)R.fromBufferAttribute(X.SCALE,D);B.setMatrixAt(D,q.compose(V,O,R))}let M=null;for(let D in X)if(D==="_COLOR_0"){let P=X[D];B.instanceColor=new m7(P.array,P.itemSize,P.normalized)}else if(D!=="TRANSLATION"&&D!=="ROTATION"&&D!=="SCALE"){if(M===null){let k=B.geometry;M=new N9,M.name=k.name;for(let L in k.attributes)M.setAttribute(L,k.attributes[L]);for(let L in k.morphAttributes)M.morphAttributes[L]=k.morphAttributes[L];if(k.index!==null)M.setIndex(k.index);M.morphTargetsRelative=k.morphTargetsRelative;for(let L of k.groups)M.addGroup(L.start,L.count,L.materialIndex);if(k.boundingBox!==null)M.boundingBox=k.boundingBox.clone();if(k.boundingSphere!==null)M.boundingSphere=k.boundingSphere.clone();M.drawRange.start=k.drawRange.start,M.drawRange.count=k.drawRange.count,M.userData=Object.assign({},k.userData),B.geometry=M}let P=X[D];M.setAttribute(D,new m7(P.array,P.itemSize,P.normalized))}L9.prototype.copy.call(B,F),this.parser.assignFinalMaterial(B),E.push(B)}if(U.isGroup)return U.clear(),U.add(...E),U;return E[0]})}}var sU="glTF",zQ=12,PU={JSON:1313821514,BIN:5130562};class iU{constructor(J){this.name=r0.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,zQ),$=new TextDecoder;if(this.header={magic:$.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==sU)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let W=this.header.length-zQ,Z=new DataView(J,zQ),K=0;while(K<W){let Y=Z.getUint32(K,!0);K+=4;let X=Z.getUint32(K,!0);if(K+=4,X===PU.JSON){let H=new Uint8Array(J,zQ+K,Y);this.content=$.decode(H)}else if(X===PU.BIN){let H=zQ+K;this.body=J.slice(H,H+Y)}K+=Y}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class oU{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=r0.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let $=this.json,W=this.dracoLoader,Z=J.extensions[this.name].bufferView,K=J.extensions[this.name].attributes,Y={},X={},H={};for(let U in K){let G=sK[U]||U.toLowerCase();Y[G]=K[U]}for(let U in J.attributes){let G=sK[U]||U.toLowerCase();if(K[U]!==void 0){let N=$.accessors[J.attributes[U]],E=PJ[N.componentType];H[G]=E.name,X[G]=N.normalized===!0}}return Q.getDependency("bufferView",Z).then(function(U){return new Promise(function(G,N){W.decodeDracoFile(U,function(E){for(let F in E.attributes){let q=E.attributes[F],V=X[F];if(V!==void 0)q.normalized=V}G(E)},Y,H,S8,N)})})}}class aU{constructor(){this.name=r0.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);if(Q.rotation!==void 0){let $=Math.cos(J.rotation),W=Math.sin(J.rotation);J.matrix.set(J.repeat.x*$,J.repeat.y*W,J.offset.x,-J.repeat.x*W,J.repeat.y*$,J.offset.y,0,0,1),J.matrixAutoUpdate=!1}return J.needsUpdate=!0,J}}class rU{constructor(){this.name=r0.KHR_MESH_QUANTIZATION}}class aK extends A7{constructor(J,Q,$,W){super(J,Q,$,W)}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W*3+W;for(let K=0;K!==W;K++)Q[K]=$[Z+K];return Q}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,Y=this.valueSize,X=Y*2,H=Y*3,U=W-Q,G=($-Q)/U,N=G*G,E=N*G,F=J*H,q=F-H,V=-2*E+3*N,O=E-N,R=1-V,B=O-N+G;for(let M=0;M!==Y;M++){let D=K[q+M+Y],P=K[q+M+X]*U,k=K[F+M+Y],L=K[F+M]*U;Z[M]=R*D+B*P+V*k+O*L}return Z}}var oq=new C9;class tU extends aK{interpolate_(J,Q,$,W){let Z=super.interpolate_(J,Q,$,W);return oq.fromArray(Z).normalize().toArray(Z),Z}}var m8={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},PJ={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kU={9728:o8,9729:K8,9984:z$,9985:GJ,9986:q6,9987:a8},IU={33071:UJ,33648:C$,10497:HJ},dK={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sK={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},t7={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},aq={CUBICSPLINE:void 0,LINEAR:S$,STEP:eZ},uK={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function rq(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new n7({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:K7});return J.DefaultMaterial}function k6(J,Q,$){for(let W in $.extensions)if(J[W]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[W]=$.extensions[W]}function F7(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function tq(J,Q,$){let W=!1,Z=!1,K=!1;for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if(N.POSITION!==void 0)W=!0;if(N.NORMAL!==void 0)Z=!0;if(N.COLOR_0!==void 0)K=!0;if(W&&Z&&K)break}if(!W&&!Z&&!K)return Promise.resolve(J);let Y=[],X=[],H=[];for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if(W){let E=N.POSITION!==void 0?$.getDependency("accessor",N.POSITION):J.attributes.position;Y.push(E)}if(Z){let E=N.NORMAL!==void 0?$.getDependency("accessor",N.NORMAL):J.attributes.normal;X.push(E)}if(K){let E=N.COLOR_0!==void 0?$.getDependency("accessor",N.COLOR_0):J.attributes.color;H.push(E)}}return Promise.all([Promise.all(Y),Promise.all(X),Promise.all(H)]).then(function(U){let G=U[0],N=U[1],E=U[2];if(W)J.morphAttributes.position=G;if(Z)J.morphAttributes.normal=N;if(K)J.morphAttributes.color=E;return J.morphTargetsRelative=!0,J})}function eq(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let $=0,W=Q.weights.length;$<W;$++)J.morphTargetInfluences[$]=Q.weights[$];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let $=Q.extras.targetNames;if(J.morphTargetInfluences.length===$.length){J.morphTargetDictionary={};for(let W=0,Z=$.length;W<Z;W++)J.morphTargetDictionary[$[W]]=W}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function JO(J){let Q,$=J.extensions&&J.extensions[r0.KHR_DRACO_MESH_COMPRESSION];if($)Q="draco:"+$.bufferView+":"+$.indices+":"+cK($.attributes);else Q=J.indices+":"+cK(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let W=0,Z=J.targets.length;W<Z;W++)Q+=":"+cK(J.targets[W]);return Q}function cK(J){let Q="",$=Object.keys(J).sort();for(let W=0,Z=$.length;W<Z;W++)Q+=$[W]+":"+J[$[W]]+";";return Q}function iK(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function QO(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var $O=new p0;class eU{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new iq,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let $=!1,W=-1,Z=!1,K=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let Y=navigator.userAgent;$=/^((?!chrome|android).)*safari/i.test(Y)===!0;let X=Y.match(/Version\/(\d+)/);W=$&&X?parseInt(X[1],10):-1,Z=Y.indexOf("Firefox")>-1,K=Z?Y.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||$&&W<17||Z&&K<98)this.textureLoader=new e$(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new $W(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new RQ(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let $=this,W=this.json,Z=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(K){return K._markDefs&&K._markDefs()}),Promise.all(this._invokeAll(function(K){return K.beforeRoot&&K.beforeRoot()})).then(function(){return Promise.all([$.getDependencies("scene"),$.getDependencies("animation"),$.getDependencies("camera")])}).then(function(K){let Y={scene:K[0][W.scene||0],scenes:K[0],animations:K[1],cameras:K[2],asset:W.asset,parser:$,userData:{}};return k6(Z,Y,W),F7(Y,W),Promise.all($._invokeAll(function(X){return X.afterRoot&&X.afterRoot(Y)})).then(function(){for(let X of Y.scenes)X.updateMatrixWorld();J(Y)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],$=this.json.meshes||[];for(let W=0,Z=Q.length;W<Z;W++){let K=Q[W].joints;for(let Y=0,X=K.length;Y<X;Y++)J[K[Y]].isBone=!0}for(let W=0,Z=J.length;W<Z;W++){let K=J[W];if(K.mesh!==void 0){if(this._addNodeRef(this.meshCache,K.mesh),K.skin!==void 0)$[K.mesh].isSkinnedMesh=!0}if(K.camera!==void 0)this._addNodeRef(this.cameraCache,K.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,$){if(J.refs[Q]<=1)return $;let W=$.clone(),Z=(K,Y)=>{let X=this.associations.get(K);if(X!=null)this.associations.set(Y,X);for(let[H,U]of K.children.entries())Z(U,Y.children[H])};return Z($,W),W.name+="_instance_"+J.uses[Q]++,W}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let $=0;$<Q.length;$++){let W=J(Q[$]);if(W)return W}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let $=[];for(let W=0;W<Q.length;W++){let Z=J(Q[W]);if(Z)$.push(Z)}return $}getDependency(J,Q){let $=J+":"+Q,W=this.cache.get($);if(!W){switch(J){case"scene":W=this.loadScene(Q);break;case"node":W=this._invokeOne(function(Z){return Z.loadNode&&Z.loadNode(Q)});break;case"mesh":W=this._invokeOne(function(Z){return Z.loadMesh&&Z.loadMesh(Q)});break;case"accessor":W=this.loadAccessor(Q);break;case"bufferView":W=this._invokeOne(function(Z){return Z.loadBufferView&&Z.loadBufferView(Q)});break;case"buffer":W=this.loadBuffer(Q);break;case"material":W=this._invokeOne(function(Z){return Z.loadMaterial&&Z.loadMaterial(Q)});break;case"texture":W=this._invokeOne(function(Z){return Z.loadTexture&&Z.loadTexture(Q)});break;case"skin":W=this.loadSkin(Q);break;case"animation":W=this._invokeOne(function(Z){return Z.loadAnimation&&Z.loadAnimation(Q)});break;case"camera":W=this.loadCamera(Q);break;default:if(W=this._invokeOne(function(Z){return Z!=this&&Z.getDependency&&Z.getDependency(J,Q)}),!W)throw Error("Unknown type: "+J);break}this.cache.add($,W)}return W}getDependencies(J){let Q=this.cache.get(J);if(!Q){let $=this,W=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all(W.map(function(Z,K){return $.getDependency(J,K)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],$=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[r0.KHR_BINARY_GLTF].body);let W=this.options;return new Promise(function(Z,K){$.load(r7.resolveURL(Q.uri,W.path),Z,void 0,function(){K(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function($){let W=Q.byteLength||0,Z=Q.byteOffset||0;return $.slice(Z,Z+W)})}loadAccessor(J){let Q=this,$=this.json,W=this.json.accessors[J];if(W.bufferView===void 0&&W.sparse===void 0){let K=dK[W.type],Y=PJ[W.componentType],X=W.normalized===!0,H=new Y(W.count*K);return Promise.resolve(new S9(H,K,X))}let Z=[];if(W.bufferView!==void 0)Z.push(this.getDependency("bufferView",W.bufferView));else Z.push(null);if(W.sparse!==void 0)Z.push(this.getDependency("bufferView",W.sparse.indices.bufferView)),Z.push(this.getDependency("bufferView",W.sparse.values.bufferView));return Promise.all(Z).then(function(K){let Y=K[0],X=dK[W.type],H=PJ[W.componentType],U=H.BYTES_PER_ELEMENT,G=U*X,N=W.byteOffset||0,E=W.bufferView!==void 0?$.bufferViews[W.bufferView].byteStride:void 0,F=W.normalized===!0,q,V;if(E&&E!==G){let O=Math.floor(N/E),R="InterleavedBuffer:"+W.bufferView+":"+W.componentType+":"+O+":"+W.count,B=Q.cache.get(R);if(!B)q=new H(Y,O*E,W.count*E/U),B=new FJ(q,E/U),Q.cache.add(R,B);V=new p7(B,X,N%E/U,F)}else{if(Y===null)q=new H(W.count*X);else q=new H(Y,N,W.count*X);V=new S9(q,X,F)}if(W.sparse!==void 0){let O=dK.SCALAR,R=PJ[W.sparse.indices.componentType],B=W.sparse.indices.byteOffset||0,M=W.sparse.values.byteOffset||0,D=new R(K[1],B,W.sparse.count*O),P=new H(K[2],M,W.sparse.count*X);if(Y!==null)V=new S9(V.array.slice(),V.itemSize,V.normalized);V.normalized=!1;for(let k=0,L=D.length;k<L;k++){let C=D[k];if(V.setX(C,P[k*X]),X>=2)V.setY(C,P[k*X+1]);if(X>=3)V.setZ(C,P[k*X+2]);if(X>=4)V.setW(C,P[k*X+3]);if(X>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}V.normalized=F}return V})}loadTexture(J){let Q=this.json,$=this.options,Z=Q.textures[J].source,K=Q.images[Z],Y=this.textureLoader;if(K.uri){let X=$.manager.getHandler(K.uri);if(X!==null)Y=X}return this.loadTextureImage(J,Z,Y)}loadTextureImage(J,Q,$){let W=this,Z=this.json,K=Z.textures[J],Y=Z.images[Q],X=(Y.uri||Y.bufferView)+":"+K.sampler;if(this.textureCache[X])return this.textureCache[X];let H=this.loadImageSource(Q,$).then(function(U){if(U.flipY=!1,U.name=K.name||Y.name||"",U.name===""&&typeof Y.uri==="string"&&Y.uri.startsWith("data:image/")===!1)U.name=Y.uri;let N=(Z.samplers||{})[K.sampler]||{};return U.magFilter=kU[N.magFilter]||K8,U.minFilter=kU[N.minFilter]||a8,U.wrapS=IU[N.wrapS]||HJ,U.wrapT=IU[N.wrapT]||HJ,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==o8&&U.minFilter!==K8,W.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[X]=H,H}loadImageSource(J,Q){let $=this,W=this.json,Z=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((N)=>N.clone());let K=W.images[J],Y=self.URL||self.webkitURL,X=K.uri||"",H=!1,U;if(Q.isKTX2Loader===!0&&K.bufferView!==void 0)U=$.getDependency("bufferView",K.bufferView).then(function(N){return new Promise(function(E,F){Q.parse(N,E,F)})});else{if(K.bufferView!==void 0)X=$.getDependency("bufferView",K.bufferView).then(function(N){H=!0;let E=new Blob([N],{type:K.mimeType});return X=Y.createObjectURL(E),X});else if(K.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");U=Promise.resolve(X).then(function(N){return new Promise(function(E,F){let q=E;if(Q.isImageBitmapLoader===!0)q=function(V){let O=new k9(V);O.needsUpdate=!0,E(O)};Q.load(r7.resolveURL(N,Z.path),q,void 0,F)})})}let G=U.then(function(N){if(H===!0)Y.revokeObjectURL(X);return F7(N,K),N.userData.mimeType=K.mimeType||QO(K.uri),N}).catch(function(N){throw console.error("THREE.GLTFLoader: Couldn't load texture",X),N});return this.sourceCache[J]=G,G}assignTexture(J,Q,$,W){let Z=this;return this.getDependency("texture",$.index).then(function(K){if(!K)return null;if($.texCoord!==void 0&&$.texCoord>0)K=K.clone(),K.channel=$.texCoord;if(Z.extensions[r0.KHR_TEXTURE_TRANSFORM]){let Y=$.extensions!==void 0?$.extensions[r0.KHR_TEXTURE_TRANSFORM]:void 0;if(Y){let X=Z.associations.get(K);K=Z.extensions[r0.KHR_TEXTURE_TRANSFORM].extendTexture(K,Y),Z.associations.set(K,X)}}if(W!==void 0)K.colorSpace=W;return J[Q]=K,K})}assignFinalMaterial(J){let{geometry:Q,material:$}=J,W=Q.attributes.tangent===void 0,Z=Q.attributes.color!==void 0,K=Q.attributes.normal===void 0;if(J.isPoints){let Y="PointsMaterial:"+$.uuid,X=this.cache.get(Y);if(!X)X=new e8,B8.prototype.copy.call(X,$),X.color.copy($.color),X.map=$.map,X.sizeAttenuation=!1,this.cache.add(Y,X);$=X}else if(J.isLine){let Y="LineBasicMaterial:"+$.uuid,X=this.cache.get(Y);if(!X)X=new EQ,B8.prototype.copy.call(X,$),X.color.copy($.color),X.map=$.map,this.cache.add(Y,X);$=X}if(W||Z||K){let Y="ClonedMaterial:"+$.uuid+":";if(W)Y+="derivative-tangents:";if(Z)Y+="vertex-colors:";if(K)Y+="flat-shading:";let X=this.cache.get(Y);if(!X){if(X=$.clone(),Z)X.vertexColors=!0;if(K)X.flatShading=!0;if(W){if(X.normalScale)X.normalScale.y*=-1;if(X.clearcoatNormalScale)X.clearcoatNormalScale.y*=-1}this.cache.add(Y,X),this.associations.set(X,this.associations.get($))}$=X}J.material=$}getMaterialType(){return n7}loadMaterial(J){let Q=this,$=this.json,W=this.extensions,Z=$.materials[J],K,Y={},X=Z.extensions||{},H=[];if(X[r0.KHR_MATERIALS_UNLIT]){let G=W[r0.KHR_MATERIALS_UNLIT];K=G.getMaterialType(),H.push(G.extendParams(Y,Z,Q))}else{let G=Z.pbrMetallicRoughness||{};if(Y.color=new f0(1,1,1),Y.opacity=1,Array.isArray(G.baseColorFactor)){let N=G.baseColorFactor;Y.color.setRGB(N[0],N[1],N[2],S8),Y.opacity=N[3]}if(G.baseColorTexture!==void 0)H.push(Q.assignTexture(Y,"map",G.baseColorTexture,w8));if(Y.metalness=G.metallicFactor!==void 0?G.metallicFactor:1,Y.roughness=G.roughnessFactor!==void 0?G.roughnessFactor:1,G.metallicRoughnessTexture!==void 0)H.push(Q.assignTexture(Y,"metalnessMap",G.metallicRoughnessTexture)),H.push(Q.assignTexture(Y,"roughnessMap",G.metallicRoughnessTexture));K=this._invokeOne(function(N){return N.getMaterialType&&N.getMaterialType(J)}),H.push(Promise.all(this._invokeAll(function(N){return N.extendMaterialParams&&N.extendMaterialParams(J,Y)})))}if(Z.doubleSided===!0)Y.side=x9;let U=Z.alphaMode||uK.OPAQUE;if(U===uK.BLEND)Y.transparent=!0,Y.depthWrite=!1;else if(Y.transparent=!1,U===uK.MASK)Y.alphaTest=Z.alphaCutoff!==void 0?Z.alphaCutoff:0.5;if(Z.normalTexture!==void 0&&K!==h9){if(H.push(Q.assignTexture(Y,"normalMap",Z.normalTexture)),Y.normalScale=new H0(1,1),Z.normalTexture.scale!==void 0){let G=Z.normalTexture.scale;Y.normalScale.set(G,G)}}if(Z.occlusionTexture!==void 0&&K!==h9){if(H.push(Q.assignTexture(Y,"aoMap",Z.occlusionTexture)),Z.occlusionTexture.strength!==void 0)Y.aoMapIntensity=Z.occlusionTexture.strength}if(Z.emissiveFactor!==void 0&&K!==h9){let G=Z.emissiveFactor;Y.emissive=new f0().setRGB(G[0],G[1],G[2],S8)}if(Z.emissiveTexture!==void 0&&K!==h9)H.push(Q.assignTexture(Y,"emissiveMap",Z.emissiveTexture,w8));return Promise.all(H).then(function(){let G=new K(Y);if(Z.name)G.name=Z.name;if(F7(G,Z),Q.associations.set(G,{materials:J}),Z.extensions)k6(W,G,Z);return G})}createUniqueName(J){let Q=X9.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,$=this.extensions,W=this.primitiveCache;function Z(Y){return $[r0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(Y,Q).then(function(X){return AU(X,Y,Q)})}let K=[];for(let Y=0,X=J.length;Y<X;Y++){let H=J[Y],U=JO(H),G=W[U];if(G)K.push(G.promise);else{let N;if(H.extensions&&H.extensions[r0.KHR_DRACO_MESH_COMPRESSION])N=Z(H);else N=AU(new N9,H,Q);if(H.mode===m8.TRIANGLE_STRIP)N=N.then((E)=>lK(E,WQ));else if(H.mode===m8.TRIANGLE_FAN)N=N.then((E)=>lK(E,NJ));W[U]={primitive:H,promise:N},K.push(N)}}return Promise.all(K)}loadMesh(J){let Q=this,$=this.json,W=this.extensions,Z=$.meshes[J],K=Z.primitives,Y=[];for(let X=0,H=K.length;X<H;X++){let U=K[X].material===void 0?rq(this.cache):this.getDependency("material",K[X].material);Y.push(U)}return Y.push(Q.loadGeometries(K)),Promise.all(Y).then(async function(X){let H=X.slice(0,X.length-1),U=X[X.length-1],G=[];for(let E=0,F=U.length;E<F;E++){let q=U[E],V=K[E],O,R=H[E];if(V.mode===m8.TRIANGLES||V.mode===m8.TRIANGLE_STRIP||V.mode===m8.TRIANGLE_FAN||V.mode===void 0){let B=Z.isSkinnedMesh===!0,M=q.hasAttribute("skinIndex")&&q.hasAttribute("skinWeight");if(B&&M===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(O=B&&M?new x$(q,R):new n9(q,R),O.isSkinnedMesh===!0)O.normalizeSkinWeights()}else if(V.mode===m8.LINES)O=new m$(q,R);else if(V.mode===m8.LINE_STRIP)O=new qJ(q,R);else if(V.mode===m8.LINE_LOOP)O=new l$(q,R);else if(V.mode===m8.POINTS)O=new G7(q,R);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+V.mode);if(Object.keys(O.geometry.morphAttributes).length>0)eq(O,Z);if(O.name=Q.createUniqueName(Z.name||"mesh_"+J),F7(O,Z),V.extensions)k6(W,O,V);Q.assignFinalMaterial(O),G.push(O)}for(let E=0,F=G.length;E<F;E++)Q.associations.set(G[E],{meshes:J,primitives:E});if(G.length===1){if(Z.extensions)k6(W,G[0],Z);return G[0]}let N=new E8;if(Z.extensions)k6(W,N,Z);Q.associations.set(N,{meshes:J});for(let E=0,F=G.length;E<F;E++)N.add(G[E]);return N})}loadCamera(J){let Q,$=this.json.cameras[J],W=$[$.type];if(!W){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if($.type==="perspective")Q=new c9(U7.radToDeg(W.yfov),W.aspectRatio||1,W.znear||1,W.zfar||2000000);else if($.type==="orthographic")Q=new BJ(-W.xmag,W.xmag,W.ymag,-W.ymag,W.znear,W.zfar);if($.name)Q.name=this.createUniqueName($.name);return F7(Q,$),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],$=[];for(let W=0,Z=Q.joints.length;W<Z;W++)$.push(this._loadNodeShallow(Q.joints[W]));if(Q.inverseBindMatrices!==void 0)$.push(this.getDependency("accessor",Q.inverseBindMatrices));else $.push(null);return Promise.all($).then(function(W){let Z=W.pop(),K=W,Y=[],X=[];for(let H=0,U=K.length;H<U;H++){let G=K[H];if(G){Y.push(G);let N=new p0;if(Z!==null)N.fromArray(Z.array,H*16);X.push(N)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[H])}return new GQ(Y,X)})}loadAnimation(J){let Q=this.json,$=this,W=Q.animations[J],Z=W.name?W.name:"animation_"+J,K=[],Y=[],X=[],H=[],U=[];for(let G=0,N=W.channels.length;G<N;G++){let E=W.channels[G],F=W.samplers[E.sampler],q=E.target,V=q.node,O=W.parameters!==void 0?W.parameters[F.input]:F.input,R=W.parameters!==void 0?W.parameters[F.output]:F.output;if(q.node===void 0)continue;K.push(this.getDependency("node",V)),Y.push(this.getDependency("accessor",O)),X.push(this.getDependency("accessor",R)),H.push(F),U.push(q)}return Promise.all([Promise.all(K),Promise.all(Y),Promise.all(X),Promise.all(H),Promise.all(U)]).then(function(G){let N=G[0],E=G[1],F=G[2],q=G[3],V=G[4],O=[];for(let B=0,M=N.length;B<M;B++){let D=N[B],P=E[B],k=F[B],L=q[B],C=V[B];if(D===void 0)continue;if(D.updateMatrix)D.updateMatrix();let A=$._createAnimationTracks(D,P,k,L,C);if(A)for(let y=0;y<A.length;y++)O.push(A[y])}let R=new WJ(Z,void 0,O);return F7(R,W),R})}createNodeMesh(J){let Q=this.json,$=this,W=Q.nodes[J];if(W.mesh===void 0)return null;return $.getDependency("mesh",W.mesh).then(function(Z){let K=$._getNodeRef($.meshCache,W.mesh,Z);if(W.weights!==void 0)K.traverse(function(Y){if(!Y.isMesh)return;for(let X=0,H=W.weights.length;X<H;X++)Y.morphTargetInfluences[X]=W.weights[X]});return K})}loadNode(J){let Q=this.json,$=this,W=Q.nodes[J],Z=$._loadNodeShallow(J),K=[],Y=W.children||[];for(let H=0,U=Y.length;H<U;H++)K.push($.getDependency("node",Y[H]));let X=W.skin===void 0?Promise.resolve(null):$.getDependency("skin",W.skin);return Promise.all([Z,Promise.all(K),X]).then(function(H){let U=H[0],G=H[1],N=H[2];if(N!==null)U.traverse(function(E){if(!E.isSkinnedMesh)return;E.bind(N,$O)});for(let E=0,F=G.length;E<F;E++)U.add(G[E]);if(U.userData.pivot!==void 0&&G.length>0){let E=U.userData.pivot,F=G[0];U.pivot=new S().fromArray(E),U.position.x-=E[0],U.position.y-=E[1],U.position.z-=E[2],F.position.set(0,0,0),delete U.userData.pivot}return U})}_loadNodeShallow(J){let Q=this.json,$=this.extensions,W=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let Z=Q.nodes[J],K=Z.name?W.createUniqueName(Z.name):"",Y=[],X=W._invokeOne(function(H){return H.createNodeMesh&&H.createNodeMesh(J)});if(X)Y.push(X);if(Z.camera!==void 0)Y.push(W.getDependency("camera",Z.camera).then(function(H){return W._getNodeRef(W.cameraCache,Z.camera,H)}));return W._invokeAll(function(H){return H.createNodeAttachment&&H.createNodeAttachment(J)}).forEach(function(H){Y.push(H)}),this.nodeCache[J]=Promise.all(Y).then(function(H){let U;if(Z.isBone===!0)U=new HQ;else if(H.length>1)U=new E8;else if(H.length===1)U=H[0];else U=new L9;if(U!==H[0])for(let G=0,N=H.length;G<N;G++)U.add(H[G]);if(Z.name)U.userData.name=Z.name,U.name=K;if(F7(U,Z),Z.extensions)k6($,U,Z);if(Z.matrix!==void 0){let G=new p0;G.fromArray(Z.matrix),U.applyMatrix4(G)}else{if(Z.translation!==void 0)U.position.fromArray(Z.translation);if(Z.rotation!==void 0)U.quaternion.fromArray(Z.rotation);if(Z.scale!==void 0)U.scale.fromArray(Z.scale)}if(!W.associations.has(U))W.associations.set(U,{});else if(Z.mesh!==void 0&&W.meshCache.refs[Z.mesh]>1){let G=W.associations.get(U);W.associations.set(U,{...G})}return W.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,$=this.json.scenes[J],W=this,Z=new E8;if($.name)Z.name=W.createUniqueName($.name);if(F7(Z,$),$.extensions)k6(Q,Z,$);let K=$.nodes||[],Y=[];for(let X=0,H=K.length;X<H;X++)Y.push(W.getDependency("node",K[X]));return Promise.all(Y).then(function(X){for(let U=0,G=X.length;U<G;U++){let N=X[U];if(N.parent!==null)Z.add(EW(N));else Z.add(N)}let H=(U)=>{let G=new Map;for(let[N,E]of W.associations)if(N instanceof B8||N instanceof k9)G.set(N,E);return U.traverse((N)=>{let E=W.associations.get(N);if(E!=null)G.set(N,E)}),G};return W.associations=H(Z),Z})}_createAnimationTracks(J,Q,$,W,Z){let K=[],Y=J.name?J.name:J.uuid,X=[];function H(E){if(E.morphTargetInfluences)X.push(E.name?E.name:E.uuid)}if(t7[Z.path]===t7.weights){if(H(J),J.isGroup)J.children.forEach(H)}else X.push(Y);let U;switch(t7[Z.path]){case t7.weights:U=i7;break;case t7.rotation:U=o7;break;case t7.translation:case t7.scale:U=z6;break;default:switch($.itemSize){case 1:U=i7;break;case 2:case 3:default:U=z6;break}break}let G=W.interpolation!==void 0?aq[W.interpolation]:S$,N=this._getArrayFromAccessor($);for(let E=0,F=X.length;E<F;E++){let q=new U(X[E]+"."+t7[Z.path],Q.array,N,G);if(W.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(q);K.push(q)}return K}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let $=iK(Q.constructor),W=new Float32Array(Q.length);for(let Z=0,K=Q.length;Z<K;Z++)W[Z]=Q[Z]*$;Q=W}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function($){return new(this instanceof o7?tU:aK)(this.times,this.values,this.getValueSize()/3,$)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function WO(J,Q,$){let W=Q.attributes,Z=new M8;if(W.POSITION!==void 0){let X=$.json.accessors[W.POSITION],H=X.min,U=X.max;if(H!==void 0&&U!==void 0){if(Z.set(new S(H[0],H[1],H[2]),new S(U[0],U[1],U[2])),X.normalized){let G=iK(PJ[X.componentType]);Z.min.multiplyScalar(G),Z.max.multiplyScalar(G)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let K=Q.targets;if(K!==void 0){let X=new S,H=new S;for(let U=0,G=K.length;U<G;U++){let N=K[U];if(N.POSITION!==void 0){let E=$.json.accessors[N.POSITION],F=E.min,q=E.max;if(F!==void 0&&q!==void 0){if(H.setX(Math.max(Math.abs(F[0]),Math.abs(q[0]))),H.setY(Math.max(Math.abs(F[1]),Math.abs(q[1]))),H.setZ(Math.max(Math.abs(F[2]),Math.abs(q[2]))),E.normalized){let V=iK(PJ[E.componentType]);H.multiplyScalar(V)}X.max(H)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}Z.expandByVector(X)}J.boundingBox=Z;let Y=new j8;Z.getCenter(Y.center),Y.radius=Z.min.distanceTo(Z.max)/2,J.boundingSphere=Y}function AU(J,Q,$){let W=Q.attributes,Z=[];function K(Y,X){return $.getDependency("accessor",Y).then(function(H){J.setAttribute(X,H)})}for(let Y in W){let X=sK[Y]||Y.toLowerCase();if(X in J.attributes)continue;Z.push(K(W[Y],X))}if(Q.indices!==void 0&&!J.index){let Y=$.getDependency("accessor",Q.indices).then(function(X){J.setIndex(X)});Z.push(Y)}if(o0.workingColorSpace!==S8&&"COLOR_0"in W)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${o0.workingColorSpace}" not supported.`);return F7(J,Q),WO(J,Q,$),Promise.all(Z).then(function(){return Q.targets!==void 0?tq(J,Q.targets,$):J})}class rK{constructor({assets:J={},width:Q=360,height:$=480}={}){if(this.canvas=document.createElement("canvas"),this.canvas.width=Q,this.canvas.height=$,this.gl=this.canvas.getContext("webgl",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),!this.gl)throw Error("WebGL unavailable for facial animation");this.assets=J,this.active=null,this.last=null,this.blinkAt=1.5,this.blinkStart=-100,this.values={brow:0,smile:0,mouth:0,tongue:0,grimace:0,gx:0,gy:0},this.ready=this.initialize()}async initialize(){let J=this.gl,Q="attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}",$=`precision highp float;varying vec2 uv;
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
    }`,W=(H,U)=>{let G=J.createShader(H);if(J.shaderSource(G,U),J.compileShader(G),!J.getShaderParameter(G,J.COMPILE_STATUS))throw Error(J.getShaderInfoLog(G));return G},Z=J.createProgram();if(J.attachShader(Z,W(J.VERTEX_SHADER,"attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}")),J.attachShader(Z,W(J.FRAGMENT_SHADER,`precision highp float;varying vec2 uv;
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
    }`)),J.linkProgram(Z),!J.getProgramParameter(Z,J.LINK_STATUS))throw Error(J.getProgramInfoLog(Z));J.useProgram(Z),this.program=Z;let K=J.createBuffer();J.bindBuffer(J.ARRAY_BUFFER,K),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),J.STATIC_DRAW);let Y=J.getAttribLocation(Z,"a");J.enableVertexAttribArray(Y),J.vertexAttribPointer(Y,2,J.FLOAT,!1,0,0),this.u={};for(let H of["gaze","blink","wink","lipbite","brow","smile","mouth","tongue","grimace"])this.u[H]=J.getUniformLocation(Z,H);return await Promise.all([["neutral","neutral"],["blink","closed"],["curious","curious"],["open","openMouth"],["tongue","tongueFace"],["sour","sourFace"]].map(async([H,U],G)=>{let N=new Image;N.src=this.assets[H]??`spatial/faces/${H}.png`,await N.decode();let E=J.createTexture();J.activeTexture(J.TEXTURE0+G),J.bindTexture(J.TEXTURE_2D,E),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MAG_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE),J.texImage2D(J.TEXTURE_2D,0,J.RGBA,J.RGBA,J.UNSIGNED_BYTE,N),J.uniform1i(J.getUniformLocation(Z,U),G)})),this.loaded=!0,this}express(J,Q,$=3){this.active={name:J,start:Q,duration:$}}step({time:J=0,emotion:Q=null,pointer:$=[0,0],paused:W=!1,reduced:Z=!1,force:K=null,sleeping:Y=!1}={}){if(!this.loaded)return;if(Q!==this.lastEmotion)if(this.lastEmotion=Q,Q)this.express(Q,J,4);else this.active=null;let X=K??this.active;if(X&&J-X.start>X.duration){if(!K)this.active=null;X=null}let H=this.last===null?0.03333333333333333:Math.max(0,Math.min(0.06,J-this.last));this.last=J;let U=X?Math.max(0,J-X.start):0,G=X?.name??"rest",N=X?.duration??1/0,E=(D)=>{return D=Math.max(0,Math.min(1,D)),D*D*(3-2*D)},F=X?E(U/0.17)*E((N-U)/0.23):0,q={brow:0,smile:0,mouth:0,tongue:0,grimace:0};if(["curious","unsure","thinking","think","connecting"].includes(G))q.brow=G==="curious"?1:0.45;if(["amused","happy","acknowledging","smile"].includes(G))q.smile=1;if(["warm","welcome"].includes(G))q.smile=0.55,q.brow=0.08;if(G==="lipbite")q.mouth=0.035,q.grimace=0.06;if(G==="squint")q.brow=0.3;if(G==="smirk")q.smile=0.65,q.brow=0.8;if(G==="wink")q.smile=0.6,q.brow=0.3;if(G==="focused")q.brow=0.15;if(G==="pondering")q.brow=0.42,q.mouth=0.08;if(G==="relieved")q.smile=0.36,q.brow=0.1;if(G==="skeptical")q.brow=0.72,q.smile=0.08;if(G==="startled")q.brow=0.32,q.mouth=0.55;if(G==="yawn")q.mouth=0.75;if(G==="laugh")q.smile=0.85,q.mouth=0.25+0.18*Math.pow(Math.sin(U*7),2);if(["attention","listening","inviting"].includes(G))q.brow=0.15,q.smile=0.15;if(G==="parted")q.mouth=0.38;if(G==="open")q.mouth=1;if(["speech","conversation","talking"].includes(G)){let D=[0.08,0.38,0.8,0.17,0.6,0.12,0.28,0.9,0.3,0.06,0.64,0.2],P=U*6%D.length,k=Math.floor(P),L=E(P-k);q.mouth=D[k]*(1-L)+D[(k+1)%D.length]*L}if(G==="tonguetip")q.tongue=0.38;if(G==="tongue")q.tongue=1;if(["sour","annoyed"].includes(G))q.grimace=1;if(G==="disagree")q.brow=0.32,q.grimace=0.3;let V=W?0:1-Math.exp(-H*17);for(let D of["brow","smile","mouth","tongue","grimace"])this.values[D]+=(q[D]*F-this.values[D])*V;if(this.values.gx+=(Math.max(-1,Math.min(1,$[0]??0))*4.5-this.values.gx)*V,this.values.gy+=(Math.max(-1,Math.min(1,$[1]??0))*2.8-this.values.gy)*V,J>=this.blinkAt)this.blinkStart=J,this.blinkAt=J+3.1+Math.random()*4;let O=(J-this.blinkStart)/0.27,R=O<0||O>1?0:O<0.35?E(O/0.35):1-E((O-0.35)/0.65),B=this.gl;B.useProgram(this.program),B.viewport(0,0,this.canvas.width,this.canvas.height),B.uniform2f(this.u.gaze,this.values.gx,this.values.gy);let M=["relieved","softblink"].includes(G)?Math.sin(Math.min(1,U/1.1)*Math.PI)*0.8:G==="yawn"?F*0.65:G==="drowsy"?F*0.45:G==="squint"?F*0.35:0;if(B.uniform1f(this.u.blink,Y?1:Z?0:Math.max(M,R)),this.u.wink!==void 0)B.uniform1f(this.u.wink,G==="wink"?Math.sin(Math.min(1,U/0.8)*Math.PI)*F:0);for(let D of["brow","smile","mouth","tongue","grimace"])B.uniform1f(this.u[D],this.values[D]);if(this.u.lipbite!==void 0)B.uniform1f(this.u.lipbite,G==="lipbite"?F:0);return B.drawArrays(B.TRIANGLE_STRIP,0,4),this.state={name:G,blink:R,...this.values},this.state}}async function J5(){this.faceTexture=new OJ(this.face.canvas),this.faceTexture.flipY=!1,this.faceTexture.colorSpace=w8;let J=new Image;J.src=this.face.assets.neutral,await J.decode(),this.referenceTexture=new k9(J),this.referenceTexture.flipY=!1,this.referenceTexture.colorSpace=w8,this.referenceTexture.needsUpdate=!0;let Q=0;if(this.model.traverse(($)=>{if($.isBone&&$.name==="head")this.head=$,this.restHeadWorld=$.getWorldQuaternion(new C9);if(!$.isMesh)return;if(!$.geometry.attributes._eira_face)return;Q++;let W=(Z)=>{let K=Z.clone();return K.metalness=0,K.roughness=Math.max(0.65,K.roughness),K.envMapIntensity=0.25,K.onBeforeCompile=(Y)=>{Y.uniforms.eiraFace={value:this.faceTexture},Y.uniforms.eiraReference={value:this.referenceTexture},Y.vertexShader=`attribute vec3 _eira_face;varying vec3 vEiraFace;
`+Y.vertexShader,Y.vertexShader=Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEiraFace=_eira_face;`),Y.fragmentShader=`uniform sampler2D eiraFace;uniform sampler2D eiraReference;varying vec3 vEiraFace;
`+Y.fragmentShader,Y.fragmentShader=Y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            vec3 eiraBefore=texture2D(eiraReference,vEiraFace.xy).rgb;
            vec3 eiraAfter=texture2D(eiraFace,vEiraFace.xy).rgb;
            // Add a lighting-corrected colour difference. A capped ratio cannot
            // erase a nearly black original lip/iris when that pixel becomes skin.
            float eiraBrightness=max(eiraBefore.r,max(eiraBefore.g,eiraBefore.b));
            vec3 eiraGain=mix(vec3(1.),clamp(diffuseColor.rgb/max(eiraBefore,vec3(.025)),vec3(.45),vec3(2.5)),smoothstep(.025,.10,eiraBrightness));
            vec3 eiraChanged=clamp(diffuseColor.rgb+(eiraAfter-eiraBefore)*eiraGain,0.,1.);
            float eiraMask=clamp(vEiraFace.z,0.,1.);
            eiraMask*=step(0.,vEiraFace.x)*step(vEiraFace.x,1.)*step(0.,vEiraFace.y)*step(vEiraFace.y,1.);
            diffuseColor.rgb=mix(diffuseColor.rgb,eiraChanged,eiraMask);`),Y.fragmentShader=Y.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 eiraPixel=vEiraFace.xy*vec2(720.,960.);
            float eiraFaceMask=smoothstep(230.,246.,eiraPixel.x)*(1.-smoothstep(435.,454.,eiraPixel.x));
            eiraFaceMask*=smoothstep(266.,290.,eiraPixel.y)*(1.-smoothstep(503.,526.,eiraPixel.y));
            eiraFaceMask*=clamp(vEiraFace.z,0.,1.);
            vec3 eiraLit=texture2D(eiraFace,vEiraFace.xy).rgb*clamp(outgoingLight/max(eiraChanged,vec3(.06)),vec3(.32),vec3(1.48));
           outgoingLight=mix(outgoingLight,eiraLit,eiraFaceMask*.85);
            #include <opaque_fragment>`)},K.customProgramCacheKey=()=>"eira-spatial-face-v1",K};$.material=Array.isArray($.material)?$.material.map(W):W($.material)}),!Q)throw Error("Model missing _EIRA_FACE projection")}var Q5={pose:{upperarm_l:[0.2114255001850192,0.7620688384876992,-0.5226590052688141,-0.318398969607461],lowerarm_l:[-0.07539982183036434,-0.019623061846027967,0.09424476552146502,0.9924957066810628],hand_l:[-0.0006732841766279168,0.9728170470707495,-0.010576561357377404,0.23133238397968792],upperarm_r:[0.22137478477390127,-0.7706579523231671,0.5013108140330232,-0.3252183883558635],lowerarm_r:[-0.05945374829941896,0.013706001017095293,-0.08094615999760413,0.9948492947169485],hand_r:[0.016265353941873877,0.973730639400928,-0.00038624826761734956,-0.2271209509213189]},report:{l:{elbowOutBefore:0.031354182104147074,elbowOutAfter:0.008029615070803464,elbowDepthBefore:0.02802888508476637,elbowDepthAfter:-0.00746347327699522,wristError:0.000000006813236842161757},r:{elbowOutBefore:0.03748205479229702,elbowOutAfter:0.011569974060496716,elbowDepthBefore:0.02988936516898883,elbowDepthAfter:-0.004673079541604388,wristError:0.000000019069812531547328}}};var NW=U7.clamp;class FW{constructor(){this.root=new E8,this.rig=new E8,this.root.add(this.rig),this.clock=0,this.look=new H0}async load(J,Q){let $=Q?Promise.resolve({scene:EW(Q.model),animations:[...Q.clips.values()]}):this.unpack(J);this.face=new rK({assets:J});let[W]=await Promise.all([$,this.face.ready]);this.model=W.scene,this.rig.add(this.model);let Z={};this.model.traverse((U)=>{if(U.isBone)Z[U.name]=U;if(U.isSkinnedMesh){if(U.frustumCulled=!1,U.skeleton.pose(),U.castShadow=!0,!Q)U.material.color.multiply(new f0(0.88,0.96,1.11))}}),this.model.updateMatrixWorld(!0);let K=new M8().setFromObject(this.model),Y=K.getCenter(new S),X=2/(K.max.y-K.min.y);this.rig.scale.setScalar(X),this.rig.position.set(-Y.x*X,-K.min.y*X,-Y.z*X),this.model.updateWorldMatrix(!0,!0),this.mixer=new WW(this.model),this.clips=new Map(W.animations.map((U)=>[U.name.replace(/^Desktop_/,""),U]));let H=this.clips.get("CalmIdle");for(let[U,G]of Object.entries(Q5.pose)){let N=H.tracks.find((E)=>E.name===U+".quaternion");if(N)for(let E=0;E<N.values.length;E+=4)N.values.set(G,E)}await J5.call(this),this.fingers=Object.values(Z).filter((U)=>/^(thumb|index|middle|ring|pinky)_/.test(U.name)).map((U)=>[U,U.quaternion.clone()]),this.bones=Z,this.arms=["upperarm_l","upperarm_r","lowerarm_l","lowerarm_r"].map((U)=>({bone:Z[U],base:Z[U].quaternion.clone()})),this.neck=Z.neck_01,this.spine=Z.spine_03,this.headBase=this.head.quaternion.clone(),this.spineBase=this.spine.quaternion.clone(),this.ready=!0,this.play("CalmIdle")}unpack(J){let Q=Uint8Array.fromBase64?Uint8Array.fromBase64(J.glb):Uint8Array.from(atob(J.glb),(W)=>W.charCodeAt(0)),$=new Blob([Q]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response($).arrayBuffer().then((W)=>new oK().parseAsync(W,""))}play(J){if(!this.ready||this.active===J)return;let Q=this.mixer.clipAction(this.clips.get(J)).reset().setEffectiveWeight(1).play();if(this.action){let $=J==="Walking"||J==="Running"?0.133:0.234;this.action.fadeOut($),Q.fadeIn($)}this.action=Q,this.active=J}say(J="warm",Q=3,$=!0){if(!this.ready)return;this.talkUntil=$?this.clock+Math.min(Q*0.64,3.13):0,this.face.express(J,this.clock,Q),this.nod=this.clock}reset(){this.mixer.stopAllAction(),this.action=this.active=void 0,this.talkUntil=0,this.nod=-10,this.look.set(0,0),this.play("CalmIdle")}step(J,Q,$,W){if(!this.ready)return;this.clock+=J;let Z=this.clock,K=this.talkUntil>Z,Y=Q==="run"?"Running":Q==="jump"?"Arm_Stretch":Q==="kneel"?"Floor_Kneel":Q==="sit"?K?"Sitting_Talking":"Sitting_Idle":Q==="walk"?"Walking":Q==="watch"?"Look_Around":Z-this.nod<1.6&&Q!=="talk"?"Agree_Gesture":Q==="talk"?"CalmIdle":"CalmIdle";this.play(Y),this.arms.forEach((G)=>G.bone.quaternion.copy(G.base)),this.head.quaternion.copy(this.headBase),this.spine.quaternion.copy(this.spineBase);let X=Q==="walk"?NW((this.stride||1.56)/1.56,0.075,1.8):Q==="run"?NW(this.stride/3.45,0.75,1.32):Q==="jump"?0.74:1;this.action.setEffectiveTimeScale(X),this.mixer.update(J),this.arms.forEach((G)=>G.base.copy(G.bone.quaternion)),this.headBase.copy(this.head.quaternion),this.spineBase.copy(this.spine.quaternion);for(let[G,N]of this.fingers)G.quaternion.copy(N);this.look.lerp(new H0(NW($,-1,1),NW(W,-1,1)),1-Math.exp(-J*5));let{x:H,y:U}=this.look;if(this.head.quaternion.multiply(new C9().setFromEuler(new b8(U*0.14,H*0.25,Math.sin(Z*1.1)*0.025))),this.spine.quaternion.multiply(new C9().setFromEuler(new b8(0.012*Math.sin(1.7*Z),0,0))),this.reach){let{target:G,side:N,weight:E}=this.reach,F=this.bones;if(this.root.updateWorldMatrix(!0,!0),!this.reach.open){for(let[q]of this.fingers)if(/^(index|middle|ring|pinky)_0[123]_r$/.test(q.name))q.rotateX(q.name.includes("_02_")?0.99:0.604)}if(mK(F["upperarm_"+N],F["lowerarm_"+N],F["hand_"+N],G,this.reach.pole||new S(N==="r"?-0.3:0.3,-1,0),E),this.reach.open&&N==="r"){let{hand_r:q,middle_01_r:V}=F,O=q.getWorldPosition(new S).add(new S(this.reach.palm?-0.099:0.01,this.reach.palm?0.05:-0.012,0.131).applyQuaternion(this.root.getWorldQuaternion(new C9)));CQ(q,V,O,0.807*E)}}if(Q==="sit"){let G=this.bones;this.root.updateWorldMatrix(!0,!0);for(let N of["r","l"]){let E=N==="r"?-1:1,F=this.root.localToWorld(new S(E*0.146,0.642,0.247));mK(G["upperarm_"+N],G["lowerarm_"+N],G["hand_"+N],F,new S(E*0.43,-1,-0.28).applyQuaternion(this.root.getWorldQuaternion(new C9)),0.985);let q=this.root.localToWorld(new S(E*0.092,0.633,0.374));CQ(G["hand_"+N],G["middle_01_"+N],q,0.881)}}if(Z-(this.faceTime||-1)>0.041666666666666664)this.face.step({time:Z,pointer:[H,U],force:K?{name:"speech",start:this.nod,duration:this.talkUntil-this.nod}:null}),this.faceTexture.needsUpdate=!0,this.faceTime=Z}}var kJ=Math.PI,W5=2*kJ,J9=(J,Q=0,$=0,W=0)=>{let Z=new E8;return Z.position.set(Q,$,W),J?.add(Z),Z};function q7(J,Q,$){let W=document.createElement("canvas");W.width=J,W.height=Q,$(W.getContext("2d"),J,Q);let Z=new OJ(W);return Z.colorSpace=w8,Z.anisotropy=4,Z}var $5=68573,B0=()=>($5=$5*16807%2147483647)/2147483647;function PQ(J=!1){return q7(1024,256,(Q,$,W)=>{Q.fillStyle=J?"#dd9856":"#905338",Q.fillRect(0,0,$,W);for(let Z=0;Z<2000;Z++){let K=B0()*$*1.6-0.6*$,Y=B0()*W;Q.strokeStyle=B0()<0.44?"#ffe9b222":"#33140a2c",Q.lineWidth=0.25+B0()**5*6,Q.beginPath(),Q.moveTo(K,Y),Q.bezierCurveTo(K+140,Y+6,K+250,Y-10,K+B0()*680,Y+B0()*7),Q.stroke()}for(let Z=0;Z<30000;Z++)Q.fillStyle=B0()>0.5?"#ffcd812a":"#21091730",Q.fillRect(B0()*$,B0()*W,B0()*5,B0()*2);for(let Z=0;Z<3;Z++){Q.save(),Q.translate(B0()*$,B0()*W),Q.scale(4,1),Q.rotate(B0()*0.18);for(let K=1;K<=9;K++)Q.beginPath(),Q.ellipse(0,0,K*1.8,K,0,0,W5),Q.strokeStyle="#2c110935",Q.lineWidth=0.6,Q.stroke();Q.restore()}})}function Z5(){let J=q7(512,256,(Q,$,W)=>{let Z=Q.createLinearGradient(0,0,0,W);for(let[K,Y]of[[0,"#86b6ce"],[0.38,"#fee8c9"],[0.47,"#092836"],[0.58,"#6d5851"],[0.82,"#26171d"],[1,"#553c26"]])Z.addColorStop(K,Y);Q.fillStyle=Z,Q.fillRect(0,0,$,W);for(let K=0;K<30;K++)Q.fillStyle=["#ffe9a4","#683c25","#0b1922","#9adcec","#fff"][K%5],Q.fillRect(B0()*$,50+B0()*55,2+B0()*26,10+B0()*65)});return J.mapping=XJ,J}var G9=(J,Q=0,$=0.62,W=null)=>new n7({color:J,metalness:Q,roughness:$,map:W}),F8=(J)=>new h9({color:J}),e={gold:G9(16760661,0.72,0.24),brass:G9(11954737,0.68,0.31),rim:G9(16770723,0.67,0.23),iron:G9(2503493,0.54,0.39),black:G9(1054754,0.26,0.56),silver:G9(10928325,0.74,0.29),teal:G9(554870,0.38,0.28),jade:G9(3253911,0.32,0.32),blue:G9(1324104,0.37,0.31),tire:G9(1907750,0.13,0.86),rust:G9(13258800,0.26,0.35),cream:G9(16768419,0.12,0.58),mint:F8(9306078),light:F8(16773047),plank:G9(16777215,0.08,0.56,PQ(!0)),dark:G9(14336186,0.12,0.48,PQ()),deck:G9(10261667,0.2,0.39,PQ()),rope:G9(10054729),wine:G9(5972017,0.16,0.76)},tK=new Map;function kQ(J,Q){if(!tK.has(J))tK.set(J,Q());return tK.get(J)}var b9=(J,Q,$,W=0,Z=0,K=0)=>{let Y=new n9(Q,$);return J.add(Y),Y.position.set(W,Z,K),Y.castShadow=!$.transparent,Y.receiveShadow=!0,Y};function u0(J,Q,$,W,Z,K,Y,X,H=0){let U=kQ(["b",K,Y,X,H].join(),()=>{let G=H?4:1,N=new c7(K,Y,X,G,G,G);if(!H)return N;H=Math.min(K/2,Y/2,X/2,H);let E=N.attributes.position,F=N.attributes.normal,q=new S,V=new S(K/2-H,Y/2-H,X/2-H),O=V.clone().negate();for(let R=0;R<E.count;R++){q.fromBufferAttribute(E,R);let B=q.clone().clamp(O,V),M=q.sub(B).normalize();B.addScaledVector(M,H),E.setXYZ(R,B.x,B.y,B.z),F.setXYZ(R,M.x,M.y,M.z)}return N});return b9(J,U,Q,$,W,Z)}function D0(J,Q,$,W,Z,K,Y,X="y",H=K,U=24){let G=b9(J,kQ(["c",K,Y,H,U].join(),()=>new M6(H,K,Y,U)),Q,$,W,Z);if(X==="z")G.rotation.x=kJ/2;if(X==="x")G.rotation.z=-kJ/2;return G}function T9(J,Q,$,W,Z,K,Y,X="z",H=W5){let U=b9(J,kQ(["t",K,Y,H].join(),()=>new OQ(K,Y,K>0.6?8:6,K>4?84:K>1?48:K>0.35?24:16,H)),Q,$,W,Z);if(X==="x")U.rotation.y=kJ/2;if(X==="y")U.rotation.x=kJ/2;return U}function W9(J,Q,$,W,Z,K,Y=K,X=K){let H=b9(J,kQ("s",()=>new qQ(1,16,11)),Q,$,W,Z);return H.scale.set(K,Y,X),H}function IQ(J,Q,$,W,Z,K=10){let Y=new S(...$),X=new S(...W),H=X.distanceTo(Y),U=Y.clone().lerp(X,0.5),G=D0(J,Q,U.x,U.y,U.z,Z,H,"y",Z,K);return G.quaternion.setFromUnitVectors(new S(0,1,0),X.sub(Y).normalize()),G}function s9(J){J.updateWorldMatrix(!0,!0);let Q=J.matrixWorld.clone().invert(),$=new Map,W=[];J.traverse((Z)=>{if(!Z.isMesh||Array.isArray(Z.material)||Z.material.transparent||Z.isSkinnedMesh)return;let K=$.get(Z.material)||[],Y=Z.geometry.clone();if(!Y.index)Y.setIndex(Array.from({length:Y.attributes.position.count},(X,H)=>H));Y.applyMatrix4(Q.clone().multiply(Z.matrixWorld)),K.push(Y),$.set(Z.material,K),W.push(Z)});for(let Z of W)Z.removeFromParent();for(let[Z,K]of $){let Y=zU(K);for(let H of K)H.dispose();let X=b9(J,Y,Z);X.userData.baked=!0}return J}var K5=q7(128,128,(J)=>{let Q=J.createRadialGradient(64,64,0,64,64,64);for(let[$,W]of[[0,1],[0.12,0.66],[0.36,0.27],[0.65,0.075],[1,0]])Q.addColorStop($,"rgba(255,255,255,"+W+")");J.fillStyle=Q,J.fillRect(0,0,128,128)});function r9(J,Q,$,W,Z,K=16752951,Y=0.55){let X=new b$(new XQ({map:K5,color:K,transparent:!0,opacity:Y,depthWrite:!1,blending:D8}));return X.position.set(Q,$,W),X.scale.setScalar(Z),X.userData.solo=!0,J.add(X),X}var KO=new h9({map:K5,color:1444362,transparent:!0,opacity:0.83,depthWrite:!1});function e7(J,Q,$,W,Z,K){let Y=b9(J,kQ("shade",()=>new p8(1,1)),KO,Q,$,W);return Y.scale.set(Z,K,1),Y.rotation.x=-kJ/2,Y}var{brass:eK,gold:Y5,iron:YO,rim:XO,light:HO}=e,UO=F8(6619119);function IJ(J,Q,$,W,Z,K,Y){let X=new MJ(Z,K,Y,1.77);return X.position.set(Q,$,W),J.add(X),X}function X5(J,Q,$,W,Z=1,K=HO){let Y=J9(J,Q,$,W);Y.scale.setScalar(Z),D0(Y,eK,0,0.099,0,0.211,0.19,"y",0.146,8),D0(Y,YO,0,0.39,0,0.09,0.43,"y",0.054,8),D0(Y,Y5,0,0.64,0,0.109,0.123,"y",0.189,8),D0(Y,K,0,0.968,0,0.195,0.49,"y",0.217,8);for(let X=0;X<8;X++){let H=X*a0/4;D0(Y,eK,0.211*w0(H),0.95,0.211*_9(H),0.016,0.587,"y",0.016,6)}return D0(Y,eK,0,1.26,0,0.283,0.138,"y",0.074,8),T9(Y,XO,0,0.729,0,0.21,0.023,"y"),W9(Y,Y5,0,1.391,0,0.044,0.111,0.044),r9(Y,0,1,0.08,2.38,K===UO?3336447:16751925,0.86),Y}var I6=a0*2,H8=G9(1060932,0.33,0.41),QY=G9(418664,0.27,0.39),TQ=G9(11346225,0.24,0.46),AJ=G9(8918057,0.02,0.88),AQ=F8(16762484),qW=F8(16773311);function H5(J,Q,$,W,Z,K,Y,X=!1){let H=new h9({map:Q,transparent:X,depthWrite:!X,side:x9}),U=b9(J,new p8(K,Y),H,$,W,Z);return U.castShadow=!1,U}function OW(J,Q,$,W,Z,K,Y,X=!1){let H=q7(1024,256,(G,N,E)=>{G.fillStyle=X?"#ffdb95":"#16343e",G.fillRect(0,0,N,E),G.fillStyle=G.strokeStyle=X?"#34243a":"#ffe6b4",G.lineWidth=7,G.strokeRect(16,16,N-32,E-32),G.lineWidth=2,G.strokeRect(26,26,N-52,E-52),G.font=X?"italic 126px Title":"600 91px Body",G.textAlign="center",G.textBaseline="middle",G.fillText(Q,N/2,E*0.49,N*0.86);for(let F of[51,N-51])G.beginPath(),G.arc(F,128,9,0,I6),G.fill()}),U=H5(J,H,$,W,Z,K,Y);return U.material.side=K7,U}function U5(J,Q,$,W){J.beginPath();for(let Z=0;Z<8;Z++){let K=Z*a0/4,Y=Z%2?0.24*W:W;J.lineTo(Q+0.72*Y*w0(K),$+Y*_9(K))}J.closePath(),J.fill()}function GO(){return q7(3072,1536,(J,Q,$)=>{let Z=J.createLinearGradient(0,0,0,1072);[[0,"#060e26"],[0.47,"#10204c"],[0.73,"#205080"],[0.88,"#4785a0"],[1,"#ed9588"]].forEach(([Y,X])=>Z.addColorStop(Y,X)),J.fillStyle=Z,J.fillRect(0,0,Q,1072);for(let Y=0;Y<1650;Y++){let X=B0()**7*2.9+0.43,H=B0()*Q,U=B0()*1072;if(J.fillStyle=Y%4?"#ffe9be":"#a2edff",Y%12===0)U5(J,H,U,3*X);else J.beginPath(),J.arc(H,U,X,0,I6),J.fill()}for(let Y=0;Y<42;Y++){let X=B0()*Q,H=470+B0()*520;J.fillStyle="rgba(255,195,169,"+(0.03+B0()*0.1)+")",J.beginPath(),J.ellipse(X,H,B0()*340+60,B0()*11+0.8,-0.028,0,I6),J.fill()}for(let Y=0;Y<3;Y++){J.beginPath(),J.moveTo(0,1072);for(let X=0;X<=Q+14;X+=13)J.lineTo(X,1072-(1.4-Y*0.4)*(0.5+Math.abs(X/Q-0.5))*Math.abs(60*w0(X*0.009+Y)+20*w0(X*0.021)+89+B0()*9));J.lineTo(Q,1072),J.fillStyle=["#7b7994","#405d80","#22426a"][Y],J.fill()}let K=J.createLinearGradient(0,1072,0,$);K.addColorStop(0,"#5892a9"),K.addColorStop(0.21,"#234e76"),K.addColorStop(1,"#09162e"),J.fillStyle=K,J.fillRect(0,1072,Q,$-1072);for(let Y=0;Y<7000;Y++){let X=B0()*Q,H=B0()*($-1072);J.fillStyle=Math.abs(X-Q*0.444)<B0()*(H*0.37+33)?"#ffcd8a99":Y%3?"#8fdfeb3b":"#071e3899",J.fillRect(X,1072+H,1+B0()*29,B0()*2+0.32)}for(let Y=0;Y<3;Y++)for(let X=0;X<Q;){let H=21+B0()*69,U=Math.abs(X-Q*0.526);if(U<330+Y*148){X+=H;continue}let G=1090+Y*55+Math.pow(U/1470,2)*Y*100,N=G-(U-310)*0.33-B0()*130-44,E=["#354669","#182e50","#0e1935"][Y];J.fillStyle=E,J.fillRect(X,N,H,G-N),J.beginPath(),J.moveTo(X-3,N+1),J.lineTo(X+H*0.5,N-H*0.5),J.lineTo(X+H+3,N+1),J.fill(),J.fillRect(X+H*0.72,N-H*0.48,5,H*0.41),J.fillStyle="#ffbd801f",J.fillRect(X,N,H*0.1,G-N);for(let F=X+8;F<X+H-6;F+=13)for(let q=N+9;q<G-10;q+=20)if(B0()>0.56)J.fillStyle=["#ffe9ab","#fdb179","#ffd27b99","#97deed88"][Math.floor(B0()*4)],J.fillRect(F,q,5,9);for(let F=0;F<18;F++)J.fillStyle="#e99c6455",J.fillRect(X+B0()*H,G+B0()*67,B0()*17,2);X+=H}J.save(),J.translate(1820,1066),J.fillStyle="#132745",J.beginPath(),J.moveTo(-145,10),J.lineTo(-42,-13),J.lineTo(50,-5),J.lineTo(230,12),J.fill(),J.beginPath(),J.moveTo(-22,0),J.lineTo(-12,-134),J.lineTo(12,-134),J.lineTo(23,0),J.fill(),J.fillRect(-21,-145,42,12),J.fillRect(-13,-167,26,23),J.fillStyle="#ffeba3",J.fillRect(-10,-164,20,16),J.fillStyle="#ffd38550",J.beginPath(),J.moveTo(0,-157),J.lineTo(580,-221),J.lineTo(580,-105),J.fill(),J.restore();for(let Y=0;Y<65000;Y++)J.fillStyle=Y%2?"#ffdfaa11":"#06152c1a",J.fillRect(B0()*Q,B0()*$,2,2)})}function EO(J){let Q=J9(J,-0.91,0,-1.55),$=q7(768,768,(Z,K,Y)=>{let X=Z.createRadialGradient(320,304,58,384,384,386);X.addColorStop(0,"#fff9d6"),X.addColorStop(0.78,"#ffe29a"),X.addColorStop(1,"#faac4d"),Z.fillStyle=X,Z.fillRect(0,0,K,Y);for(let H=0;H<175;H++){let U=B0()*K,G=B0()*Y,N=B0()**4*62+2;Z.strokeStyle="#c777212d",Z.lineWidth=2,Z.fillStyle="#d67a2616",Z.beginPath(),Z.arc(U,G,N,0,I6),Z.fill(),Z.stroke()}for(let H=0;H<25000;H++)Z.fillStyle=H%2?"#d5883525":"#fff7cd55",Z.fillRect(B0()*K,B0()*Y,B0()*5,B0()*4);Z.strokeStyle="#eea549",Z.lineWidth=4;for(let H of[354,365])Z.beginPath(),Z.arc(384,384,H,0,I6),Z.stroke();Z.fillStyle="#ebad4c";for(let H=0;H<44;H++)U5(Z,384+337*w0(H*I6/44),384+337*_9(H*I6/44),10)});b9(Q,new D6(0.99,100),new h9({map:$}),0,0,0.03),D0(Q,e.gold,0,0,0,1.005,0.05,"z",1.005,100);for(let Z of[-0.57,0.57])D0(Q,e.gold,Z,5.86,0,0.011,10),T9(Q,e.rim,Z,0.85,0.01,0.056,0.013);let W=C8(Q,0,0,-0.05,6.27,6.27,16756304,0.57);return W.rotation.x=0,Q}function JY(J,Q,$,W){let Y=new p8(1,1,132,26),X=Y.attributes.position,H=[];for(let G=0;G<X.count;G++){let N=X.getX(G)+0.5,E=X.getY(G)+0.5,F=N*48+E*0.79+0.4*w0(10*N+E*2.8),q=w0(F)+0.24*w0(2*F+0.4);X.setXYZ(G,Q*($+2.9*N+0.79*w0(E*a0*1.52)*(1-N)),E*7.6-0.18+0.08*w0(F),W+0.19*q+0.11*w0(10*E+N));let V=(0.64+0.32*q)*(0.32+0.68*(1-N));H.push(V,V,V)}Y.setAttribute("color",new e0(H,3)),Y.computeVertexNormals();let U=G9(12457011,0.05,0.79);U.side=x9,U.vertexColors=!0,b9(J,Y,U);for(let G of[0,0.072]){let N=[];for(let E=0;E<=48;E++){let F=E/48;N.push(N8(Q*($+0.79*w0(F*a0*1.52)+G),7.6*F-0.14,W+0.29+0.11*w0(10*F)))}b9(J,new LJ(new RJ(N),54,0.024,7,!1),e.gold)}}function NO(J){for(let Q of[-1,1]){JY(J,Q,4.94,-1.58),JY(J,Q,4.65,0.85),JY(J,Q,5.05,3.2);for(let $ of[5.26,5.45,5.53])D0(J,e.brass,$*Q,3.1,3.76,$===5.26?0.13:0.055,6.3);for(let $=0;$<18;$++){let W=0.14+$*0.34;if(W9(J,AQ,5.25*Q,W,3.9,0.05),$%3===0)r9(J,5.25*Q,W,3.95,0.72,16747056,0.43)}}for(let Q=-2;Q<=2;Q++){let $=Q*2.34,W=new p8(1,1,64,18),Z=W.attributes.position;for(let Y=0;Y<Z.count;Y++){let X=Z.getX(Y)*2,H=Z.getY(Y)+0.5,U=(1-X*X)*(0.65-H*0.3);Z.setXYZ(Y,$+1.23*X,6.04-U+H*1.65,2.1+0.125*_9(29*H+U*3)+0.15*U)}W.computeVertexNormals(),b9(J,W,AJ);let K=Array.from({length:31},(Y,X)=>N8($+(X/15-1)*1.23,6.03-0.65*(1-(X/15-1)**2),2.28));b9(J,new LJ(new RJ(K),32,0.038,8,!1),e.gold)}}function C8(J,Q,$,W,Z,K,Y,X=0.72,H=0){let U=q7(256,256,(N)=>{let E=N.createRadialGradient(128,128,0,128,128,128);E.addColorStop(0,"#fff"),E.addColorStop(H,"#fffa"),E.addColorStop(1,"#fff0"),N.fillStyle=E,N.fillRect(0,0,256,256)}),G=b9(J,new p8(Z,K),new h9({map:U,color:Y,transparent:!0,opacity:X,blending:D8,depthWrite:!1}),Q,$,W);return G.rotation.x=-a0/2,G}function G5(J){let Q=J9(J);for(let H of[-1,1])u0(Q,e.wine,6.04*H,3.18,2.52,0.16,7.22,7.08);H5(Q,GO(),0,2.77,-5.7,21,10.5);let $=G9(9602200,0.086,0.51,PQ());for(let H=-16;H<=17;H++){let U=H*0.334;u0(Q,$,0,-0.064,U,11.8,0.128,0.33);for(let G of[-4.6,-2.62,2.62,4.6])D0(Q,e.brass,G,0.002,U,0.017,0.007,"y",0.017,6)}u0(Q,e.black,0,-0.28,0,12,0.31,11.9);for(let H of[1.32,1.46,5.53,5.62])u0(Q,e.gold,0,0.005,H,10.3,0.01,0.023);for(let H=-10;H<=10;H++){let U=H*0.49;if(u0(Q,e.brass,U,0.08,5.715,0.206,0.114,0.19,0.018),W9(Q,AQ,U,0.139,5.725,0.065,0.044,0.058),r9(Q,U,0.15,5.75,0.71,16750135,0.57),H%2===0)C8(Q,U,0.01,5.25,0.84,1.64,16743975,0.22)}for(let H of[-4.26,-1.42,1.42,4.26]){D0(Q,H8,H,2.316,-2.41,0.102,4.78,"y",0.102,12);for(let U of[0.26,1.16,2.97,3.38,4.16,4.71])D0(Q,e.gold,H,U,-2.41,0.142,0.06),D0(Q,QY,H,U-0.12,-2.41,0.126,0.14);u0(Q,H8,H,0.44,-2.41,0.325,0.88,0.34,0.03),W9(Q,e.gold,H,4.85,-2.41,0.091,0.156,0.091)}for(let H of[-2.84,0,2.84]){for(let[U,G,N]of[[1.42,H8,0.102],[1.33,e.gold,0.024],[1.53,e.brass,0.036]])T9(Q,G,H,3.21,-2.41,U,N,"z",a0);for(let U=0;U<=12;U++){let G=a0*U/12;W9(Q,U%2?e.rim:AQ,H+1.42*_9(G),3.21+1.42*w0(G),-2.292,0.035)}for(let U of[0.17,0.85,0.92])u0(Q,U===0.85?e.gold:H8,H,U,-2.41,2.85,0.052,0.095);for(let U=-5;U<=5;U++)D0(Q,H8,H+U*0.23,0.49,-2.41,0.022,0.78)}NO(Q);for(let H=0;H<21;H++){let U=-5+H*0.5,G=3.6+B0()*2.58,N=-2+B0()*2;if(Math.abs(U+0.91)<1.17)continue;let E=0.038+B0()*0.132;D0(Q,e.brass,U,(7+G)/2,N,0.005,7-G);let F=new B6;for(let q=0;q<=8;q++){let V=q*a0/4,O=q%2?E*0.25:E;F[q?"lineTo":"moveTo"](O*0.65*w0(V),O*_9(V))}b9(Q,new _6(F),H%2?e.rim:qW,U,G,N),r9(Q,U,G,N,0.78,16759112,0.38)}for(let H=0;H<70;H++){let U=(B0()-0.5)*9.85,G=B0()*5.4;if(Math.abs(U)<2.6&&B0()<0.8)continue;u0(Q,H%4?e.gold:e.cream,U,0.014,G,0.035+B0()*0.061,0.003,0.035).rotation.y=B0()*3}s9(Q);let W=EO(J),Z=C8(J,-0.85,0.012,1.6,2.2,8.6,16758635,0.26),K=new N9,Y=[];for(let H=0;H<1050;H++)Y.push(B0()*11-5.5,B0()*6.6,B0()*8-4);K.setAttribute("position",new e0(Y,3));let X=new G7(K,new e8({color:16769185,size:0.017,transparent:!0,opacity:0.58,depthWrite:!1,blending:D8}));return J.add(X),(H,U,G=!1,N=!1)=>{let E=z0(0,1.8,U),F=Math.max(0,U-1.6);if(W.position.y=-1.05+3.31*z0(0,0.95,U)+1.08*z0(1.16,1.86,U)+0.155*w0(F*7)*Math.exp(-F*1.85),W.position.x=-0.91+w0(0.97*H)*0.046+0.13*w0(F*4)*Math.exp(-F*0.84),W.rotation.z=_9(0.98*H)*0.017+w0(F*5.2)*0.048*Math.exp(-F),N){let q=Math.max(0,U-0.18),V=0.33*w0(q*4.62)*Math.exp(-q*0.28);W.rotation.z+=V,W.position.x+=V*3.86,W.position.y+=V*V*1.95}if(W.scale.setScalar(G?0.465:1),G)W.position.y=2.006+0.02*w0(H),W.position.x=(innerWidth<innerHeight?-0.648:-0.47)+0.024*_9(H*0.5);Z.material.opacity=E*0.27,X.rotation.y=0.042*w0(H*0.4),X.position.y=0.2*w0(H*0.65)}}function RW(J,Q,$,W,Z=0,K=!1){let Y=J9(J,Q,$,W);Y.rotation.y=Z;let X=K?0.72:0.547;for(let H of[-1,1]){for(let U of[-1,1])D0(Y,e.brass,H*(X/2-0.06),0.225,0.21*U,0.031,0.45),D0(Y,e.gold,H*(X/2-0.06),0.067,0.21*U,0.042,0.034);if(D0(Y,e.brass,H*(X/2-0.043),0.736,-0.246,0.029,0.63),W9(Y,e.rim,H*(X/2-0.043),1.058,-0.246,0.042),K)u0(Y,e.dark,H*X/2,0.67,0,0.083,0.086,0.557,0.03)}u0(Y,e.gold,0,0.37,0,X,0.061,0.55,0.013),u0(Y,AJ,0,0.433,0,X,0.1,0.547,0.038),u0(Y,e.brass,0,0.811,-0.277,X,0.443,0.077,0.034);for(let H of[-1,1])u0(Y,AJ,0,0.813,-0.27+H*0.041,X-0.032,0.397,0.08,0.038);return s9(Y)}function FO(J){let Q=J9(J);u0(Q,TQ,0,0.137,0,2.77,0.212,1.04,0.064),u0(Q,e.dark,0,0.194,0.576,1.79,0.084,0.269,0.018),u0(Q,e.gold,0,0.194,0.711,1.79,0.066,0.028),u0(Q,e.gold,0,0.163,0,2.81,0.048,1.02,0.022);for(let W of[-1.03,1.03])D0(Q,e.black,W,0.14,0.483,0.166,0.081,"z"),D0(Q,e.gold,W,0.14,0.541,0.102,0.041,"z"),D0(Q,TQ,W,0.14,0.565,0.056,0.027,"z");for(let W of[-1.28,1.28])D0(Q,e.gold,W,1.13,0,0.035,1.88),u0(Q,TQ,W,0.461,0.083,0.163,0.576,0.88,0.04),W9(Q,qW,W,0.601,0.536,0.091),r9(Q,W,0.605,0.621,1.13,16750641,0.73);IQ(Q,e.gold,[-1.28,0.97,0],[-1.06,0.97,0],0.025),W9(Q,e.rim,-1.078,0.97,0,0.052),u0(Q,TQ,0,2.07,0,2.97,0.178,0.86,0.066),u0(Q,e.rim,0,2.016,0,2.98,0.034,0.89),OW(Q,"9   •   TO THE SEA",0,2.175,0.455,1.39,0.347);for(let W=-5;W<=5;W++)W9(Q,AQ,W*0.238,1.978,0.34,0.031);for(let W of[-1,1])IQ(Q,e.iron,[0,2.21,0],[0.5*W,2.57,0],0.019),IQ(Q,e.iron,[0.5*W,2.57,0],[0,2.91,0],0.019);u0(Q,e.gold,0,2.916,0,0.44,0.03,0.046),e7(Q,0,0.02,0,3.8,1.55),s9(Q),RW(Q,0.483,0.243,-0.017);let $=RW(Q,-0.384,0.243,-0.018);return(W,Z=!1)=>{if(Q.visible=W>0,Z){Q.position.set(-8.66+17.32*z0(0,4.24,W),0,-1.69),Q.rotation.z=0.013*w0(9*W),$.position.x=-0.384,$.rotation.y=0;return}let K=1-(1-Math.min(1,Math.max(0,W/2.63)))**3,Y=z0(7.5,12,W);return Q.position.set(-8.66+8.23*K-7.86*Y,0,0.225),Q.rotation.z=0.014*w0(W*9)*(1-z0(2,3.1,W)+Y),$.position.x=-0.384-0.323*z0(3.12,3.86,W),$.rotation.y=-0.28*z0(3.12,3.93,W),Q.position.x}}function qO(J){let Q=J9(J);for(let H of[-1,1])u0(Q,H8,2.47+H*0.545,0.249,-0.939,0.113,0.485,0.512,0.028),D0(Q,H8,2.47+H*0.545,0.714,-1.158,0.048,0.8);for(let H=0;H<4;H++)u0(Q,e.plank,2.47,0.485,-1.162+H*0.144,1.54,0.069,0.136,0.013);for(let H=0;H<3;H++)u0(Q,e.dark,2.47,0.718+H*0.136,-1.154,1.55,0.117,0.086,0.018);e7(Q,2.47,0.015,-0.936,2.39,1.1);for(let H of[-3.92,3.62]){D0(Q,H8,H,0.981,-1.17,0.071,2.04,"y",0.047),D0(Q,H8,H,0.22,-1.17,0.129,0.421,"y",0.105);for(let U of[0.36,1.82])D0(Q,e.gold,H,U,-1.17,0.124,0.044);X5(Q,H,1.89,-1.17,0.74),C8(Q,H,0.018,-0.93,2.17,2.35,16751156,0.32)}let $=q7(512,512,(H)=>{H.fillStyle="#ffeabc",H.fillRect(0,0,512,512),H.translate(256,256),H.fillStyle="#19273b";for(let U=0;U<60;U++)H.fillRect(-3,-237,6,U%5?15:35),H.rotate(a0/30);H.rotate(-0.43),H.fillRect(-9,-153,18,176),H.beginPath(),H.arc(0,0,19,0,2*a0),H.fill()}),W=J9(Q,-3.18,2.12,-1.13);u0(W,e.brass,-0.39,0,0,0.768,0.067,0.05),D0(W,e.gold,0,0,0,0.405,0.165,"z",0.405,64),b9(W,new D6(0.351,64),new h9({map:$}),0,0,0.085),T9(W,H8,0,0,0.093,0.376,0.018),C8(Q,-3.11,0.013,-0.27,1.74,2.21,15764534,0.22);for(let H of[3.21,4.49])D0(Q,H8,H,0.76,0.183,0.068,1.52),W9(Q,e.rim,H,1.57,0.183,0.091);s9(Q);let Z=J9(J,-3.18,2.12,-1.025);u0(Z,H8,0,0.125,0,0.021,0.293,0.012),W9(Z,e.brass,0,0,0.018,0.032);let K=J9(J,4.49,0.051,0.183);for(let H of[0.18,1.14])u0(K,QY,-0.64,H,0,1.28,0.08,0.069);for(let H=1;H<=7;H++)D0(K,e.gold,-0.16*H,0.684,0,0.021,1.13),W9(K,e.rim,-0.16*H,1.259,0,0.046);W9(K,e.gold,-1.19,0.982,0.072,0.088),s9(K);let Y=J9(J,3.2,1.92,0.201);D0(J,e.gold,3.21,1.817,0.18,0.021,0.44),u0(Y,e.brass,0,0,0,1.77,0.47,0.073,0.03),OW(Y,"Last departure",0,0,0.041,1.73,0.432),OW(Y,"On foot to the sea",0,0,-0.041,1.73,0.432,!0).rotation.y=a0;let X=J9(J);for(let H=-3;H<=3;H++){let U=H*0.058;W9(X,AJ,U,-0.262,0.022*w0(H),0.079,0.32-0.022*_9(H*2),0.067),W9(X,AJ,U,0,-0.111,0.079,0.077,0.192)}return T9(X,e.brass,0,-0.055,0,0.071,0.016),s9(X),(H,U,G,N,E)=>{Z.rotation.z=0.197-G*0.094,K.rotation.y=-1.52*z0(0,1.25,N)*(E?1-z0(1.47,2.13,N):1),Y.rotation.y=a0*z0(6.56,7.23,H);let F=z0(3.31,3.91,H);if(X.visible=H<10.91,X.position.set(1.97,0.556,-0.682),U)X.position.lerp(U,F);X.rotation.set(-0.33*F,1.34*F,0.1*F*w0(H*5))}}function OO(J,Q){let{x:$,z:W}=A9[Q],Z=J9(J,$,0,W),K=J9(J,$,0,W),Y=$<0;D0(Z,H8,0,0.065,0,0.29,0.12,"y",0.243),D0(Z,e.gold,0,0.13,0,0.234,0.048),D0(Z,H8,0,0.427,0,0.126,0.59,"y",0.088),D0(Z,e.brass,0,0.717,0,0.204,0.123,"y",0.245);for(let G of[0.2,0.615,0.79])D0(Z,e.gold,0,G,0,G===0.79?0.244:0.149,0.038);if(e7(Z,0,0.013,0,1.14,1.02),Q==="moon"){T9(K,e.gold,0,1.014,0,0.275,0.04);for(let G=0;G<6;G++)IQ(K,e.brass,[0,1.014,0],[0.268*w0(G*a0/3),1.014+0.268*_9(G*a0/3),0],0.021);D0(K,e.iron,0,1.014,0,0.095,0.244,"z"),D0(K,e.rim,0,1.014,0.133,0.066,0.048,"z"),D0(K,e.cream,0.204,1.014,0.093,0.043,0.184,"z");for(let G=0;G<2;G++)D0(Z,e.rope,-0.22+0.43*G,3.92,-0.14,0.017,5.91)}else if(Q==="beam"){let G=J9(K,0,1.016,0);G.rotation.x=0.64,G.rotation.y=-0.69,D0(G,H8,0,0,0,0.205,0.52,"z",0.156),D0(G,e.gold,0,0,-0.238,0.22,0.077,"z"),D0(G,qW,0,0,-0.282,0.173,0.016,"z");for(let N of[0,0.064,0.13])T9(G,e.brass,0,0,N,0.195,0.015);T9(Z,e.gold,0,1.02,0,0.274,0.021,"z",a0).rotation.z=a0}else if(Q==="tram")W9(K,e.gold,0,0.91,0,0.219,0.182,0.219),D0(K,e.brass,0,0.817,0,0.24,0.085,"y",0.194),W9(K,e.rim,0,1.091,0,0.054);else T9(K,e.gold,0,1.016,0,0.111,0.033),D0(K,e.rim,0,0.884,0,0.034,0.218);s9(Z),s9(K);let X=T9(J,F8(16767623),$,0.028,W,0.605,0.016,"y"),H=r9(J,$,1.02,W+0.14,1.54),U=C8(J,$,0.015,W,2.29,1.98,16750631,0.42);return(G,N,E)=>{let F=Math.max(0,N);if(X.visible=E,X.scale.setScalar(1+0.084*w0(G*4.28)),U.material.opacity=E?0.38+0.13*w0(G*4):0.084,H.material.opacity=E?0.49+0.23*w0(G*4):N>=0?0.34:0.06,Q==="moon"){let q=2*a0*z0(0,1.8,F);K.rotation.z=q,K.position.set($+1.014*w0(q),1.014*(1-_9(q)),W)}else if(Q==="beam")K.rotation.y=w0(F*5)*Math.exp(-F*2);else K.position.y=-0.118*w0(z0(0,0.61,F)*a0)}}function E5(J){let Q=qO(J),$=FO(J),W=Object.keys(A9).map((H)=>[H,OO(J,H)]),Z=new DJ(16768151,0,12,0.31,0.52,1.7);Z.position.set(3.85,5.76,3.33),J.add(Z,Z.target);let K=b9(J,new M6(0.13,1.58,1,44,1,!0),new J7({transparent:!0,depthWrite:!1,blending:D8,side:x9,uniforms:{brightness:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float brightness;void main(){gl_FragColor=vec4(1.,.76,.36,(.042+.068*p.y+.15*pow(p.y,5.))*brightness);}"})),Y=C8(J,0,0.014,0,3.7,2.98,16761195,0.3,0.76),X=r9(J,3.76,5.52,3.21,2.63,16764792);return(H,U,G,N,E,F,q)=>{for(let[C,A]of W)A(H,H-(U[C]??1/0),G.includes(C));let V=H-(U.beam??1/0),O=z0(0,0.24,V)*(1-0.59*z0(0.28,0.306,V)*(1-z0(0.34,0.406,V)))*(1-z0(9.44,10.76,N)),R=q?.beamX??3.56,B=z0(0,2.12,N),M=N8(R+(E.x-R)*B,0,-0.17+(E.z+0.17)*B),D=q?.success?1:1-z0(12.28,14.04,H),P=q?.flash?1-z0(0,0.42,H-q.flash/60):0,k=O*D*(1+P*0.98);Z.color.setHex(P>0.3?14742527:16768151),Y.material.color.setHex(P>0.3?13953791:16761195),Z.target.position.copy(M),Z.intensity=k*76,K.position.copy(Z.position).lerp(M,0.5),K.scale.y=Z.position.distanceTo(M),K.quaternion.setFromUnitVectors(N8(0,1,0),Z.position.clone().sub(M).normalize()),K.material.uniforms.brightness.value=k*1.6,Y.position.copy(M).y=0.014,Y.material.opacity=0.51*k,X.material.opacity=k;let L=U.gate!==void 0;Q(L?N:-1,F,H,H-(U.gate??1/0),!q?.success),$(H-(U.tram??1/0),!q?.success)}}var wQ=[6549221,16747680,13412095,16760916],RO=G9(1189694,0.22,0.52),$Y=G9(4990503,0.1,0.76),LO=F8(1382190);function WY(J,Q,$,W=1){let Z=new FQ($.map(([Y,X])=>new H0(Y,X)),28),K=b9(J,Z,Q);return K.scale.z=W,K}class SQ{constructor(J,Q,$=!1){let W=$,Z=this.root=J9(J),K=this.body=J9(Z),Y=Q===3?RO:G9([1593186,6694211,4207969][Q],0.2,0.35),X=wQ[Q],H=F8(X),U=G9(Q===3?15287832:X,0.12,0.43);U.emissive.setHex(X).multiplyScalar(0.23);let G=J9(K);WY(G,Y,[[0,-0.116],[0.215,-0.112],[0.197,-0.024],[0.162,0.125],[0.212,0.33],[0.185,0.395],[0.105,0.439],[0,0.44]],0.73),WY(G,H,[[0.217,-0.105],[0.215,-0.083]],0.736),WY(G,$Y,[[0.18,0.042],[0.174,0.104]],0.765);for(let V=0;V<3;V++)W9(G,e.rim,0,0.136+V*0.091,0.147,0.019);D0(G,e.brass,0,0.26,-0.146,0.115,0.05,"z"),D0(G,H,0,0.26,-0.179,0.092,0.032,"z"),D0(G,Y,0,0.26,-0.198,0.078,0.016,"z");for(let V=0;V<=Q%3;V++)u0(G,e.light,0.039*(V-Q%3/2),0.26,-0.209,0.017,0.089,0.009);let N=this.key=J9(K,0,0.075,-0.17);D0(N,e.gold,0,0,-0.057,0.022,0.16,"z");for(let V of[-0.059,0.059])T9(N,e.rim,V,0,-0.128,0.061,0.014);s9(N);let E=this.head=J9(K,0,0.51,0);W9(E,e.black,0,0.073,0.012,0.171,0.19,0.16);for(let V of[-1,1])W9(E,H,0.065*V,0.06,0.162,0.019,0.04,0.016),D0(E,e.brass,0.165*V,0.049,0,0.062,0.032,"x"),D0(E,e.rim,0.186*V,0.049,0,0.034,0.016,"x");let F=J9(E,0,0.153,0);F.rotation.z=-0.077,W9(F,Y,0,0.046,-0.024,0.215,0.106,0.213),W9(F,$Y,0,0,0.111,0.193,0.026,0.153),D0(F,H,0,0.02,0,0.19,0.034,"y",0.203),W9(F,e.gold,0,0.056,0.19,0.052,0.054,0.024),s9(E),T9(G,U,0,0.448,0,0.128,0.063,"y"),T9(G,U,0,0.395,0,0.146,0.041,"y");let q=this.tail=J9(K,0.124,0.43,-0.09);u0(q,U,0,-0.149,-0.04,0.098,0.37,0.036,0.012),u0(q,H,0,-0.3,-0.041,0.103,0.023,0.04),s9(G),this.legs=[],this.arms=[];for(let V of[-1,1]){let O=J9(K,0.1*V,0.015,0);D0(O,Y,0,-0.144,0,0.078,0.288,"y",0.099,16),W9(O,e.black,0,-0.277,0,0.075),s9(O);let R=J9(O,0,-0.284,0);D0(R,$Y,0,-0.132,0,0.063,0.253,"y",0.079,16),D0(R,e.brass,0,-0.061,0,0.082,0.026),u0(R,e.black,0,-0.279,0.044,0.154,0.117,0.259,0.048),this.legs.push({thigh:O,shin:R,k:V});let B=J9(K,V*0.197,0.319,0);W9(B,Y,0,0,0,0.088,0.084,0.093),D0(B,Y,0,-0.121,0,0.066,0.235,"y",0.084,16),W9(B,e.brass,0,-0.244,0,0.059),s9(B);let M=J9(B,0,-0.242,0);D0(M,Y,0,-0.095,0,0.061,0.195,"y",0.072,16),D0(M,H,0,-0.18,0,0.068,0.035),W9(M,e.cream,0,-0.253,0,0.066,0.09,0.067),W9(M,e.cream,-V*0.041,-0.245,0.04,0.037,0.06,0.031),this.arms.push({upper:B,fore:M,k:V})}if(W)Z.traverse((V)=>{if(V.isMesh)V.material=LO}),Z.scale.set(1,1,0.045);else if(this.pool=C8(Z,0,0.018,0,1.52,1.52,X,0.22),e7(Z,0,0.021,0,1.18,0.83),T9(Z,H,0,0.026,0,0.405,0.014,"y"),r9(K,0,0.22,-0.16,0.93,X,0.25),Q!==3){this.tag=J9(Z,0,1.66,0);let V=this.tag;for(let O=0;O<=Q;O++)u0(V,H,0.062*(O-Q/2),0,0,0.023,0.115,0.018);r9(V,0,0,0,0.61,X,0.43)}}pose(J,Q,$,W=!1){let{x:Z,z:K,yaw:Y,walk:X,stride:H}=J;this.root.position.set(Z,0,K),this.root.rotation.y=Y;let U=H*a0/0.62,G=$?Q-$.frame/U9:-1,N=z0(-0.04,0.18,G)*(1-z0(0.34,0.79,G)),E=0.043*X*Math.abs(w0(U));if(this.body.position.y=W?0.49:0.626+E,this.body.rotation.x=W?0.055:X*0.107+0.085*N,this.body.rotation.y=0.097*X*w0(U),this.key.rotation.z=H*1.52+0.16*Q,this.tail.rotation.set(0.47+0.89*X+0.13*w0(Q*5.2),0,0.22+0.27*w0(Q*4.9)),this.head.rotation.y=W?0.23*w0(Q*0.71):0.17*_9(Q*1.4),this.head.rotation.x=-0.11+w0(Q*3)*0.035-0.19*N,this.tag)this.tag.position.y=1.655+0.046*w0(Q*3);for(let{thigh:F,shin:q,k:V}of this.legs){let O=w0(U)*V,R=Math.max(0,_9(U)*V)*X;F.rotation.x=W?-1.57:-0.59*O*X-0.39*R,q.rotation.x=W?1.54:0.79*R}for(let{upper:F,fore:q,k:V}of this.arms)F.rotation.z=V*(0.105+0.064*X+0.231*N),F.rotation.x=W?-0.33:0.5*X*w0(U)*V-(V<0?1.91:0.46)*N,q.rotation.x=W?-1.12:-0.24-0.29*X-N*0.4}}var ZY=["Shadow","Light","Signal"],F5=[["Moon","Meeting","Choose a path"],["Spotlight","Meeting","Shadow’s path"],["Approach","Wait","Signal"]],R7={left:-v6,middle:0,right:v6},A6=(J)=>Math.max(1,Math.ceil(J)),O7=(J)=>"Remaining "+A6(J)+" s",N5={moon:"To the moon",beam:"To the light",tram:"To the bell",gate:"To the gate"},jQ=(J,Q)=>Math.min(1,J/Q);function q5(J){let Q=J.previous?.route==="tram",$=Q?"left":"right";if(!J.part)return["Select “To the moon” on the left, then “Raise the moon”. Wait for the cable to tighten.","Select “To the centre”. Stand still until Eira says “I see you.” That’s your shadow in the window.","Pick a window. Left for the tram, right to walk to the sea. Stay in the circle until the rewind."];if(!J.previous?.route)return["Your shadow has no recorded path.","Return to the first take to call Eira.","Or let the show go on with this mistake."];if(J.part===1)return["The turquoise figure replays take one. Go to the spotlight on the right and press again to turn it on.","Your steps move the beam. Stand in the centre to light up the shadow. Wait for it to move.","Follow your shadow to the "+$+" window. Leave the light there until the rewind. In take three it’ll tell you when to signal."];return[Q?"Go to the bell on the left. The shadow led Eira to the tram.":"Go to the key on the right. The shadow led Eira to the gate.","Stand still. Your past selves will raise the moon and guide the light.","When “Now!” appears, select “"+(Q?"Ring bell":"Open gate")+"”. Then you and Eira can watch from the audience."]}function VO(J){let Q=J.beats.at(-1);if(!Q.route)return 1/0;let $=L8(Q.route);for(let W=Q.met;W<=Q.invited;W++){let Z=J.frames[W].x*$;if(Z>0.36&&J.frames[W].walk>0.24&&Z>J.frames[W-1].x*$)return W}return Q.invited}function O5(J){if(!J.part)return"Raise the moon and stand by the middle window. I’ll wave. Wait for my nod.";if(J.part===1)return"Your past self walks on its own now. Switch on the light and walk the beam along with your shadow.";return(J.previous?.route==="tram"?"Stand by the bell. ":"Stand by the gate. ")+"Wait for me to say “I’ll go” and give the signal."}function TJ(J,Q=!1){if(!J.live)return{step:0,mode:"off",marks:[],zones:[],task:"",hint:"",time:""};let{beat:$,t:W,p:Z,part:K}=J,Y=J.current.cue,X=J.previous,H=X?.route,U=H==="tram",G=U?"left":"right",N=Q?"Tap ↻ to retry":"Press R to retry",E=(A)=>Math.abs(Z.x-R7[A])<=(A==="middle"?BY:1.04),F=(A,y,w,h,u,T={})=>({step:A,mode:y,task:w,hint:h,time:u,marks:[],zones:[],...T}),q=(A,y,w,h,u=0)=>F(A,"wait",y,w,h,{pct:u}),V=(A,y,w,h=K)=>F(A,"error",y,w,N,{fix:h,command:"retry",label:"Retry "+["shadow","light","signal"][h]}),O=J.dest?"No more buttons needed.":Q?"Stop here.":"Stop here.",R="Time starts with your first step",B="Rewind in "+A6(J.duration-W)+" s",M=Q?"Tap":"Press",D=(A,y,w,h=0,u="")=>{let T=J.near===A,m=J.dest?.id===A&&!T,s=T?A9[A].name:N5[A],b=T?"act":m?"walking":"move",Z0=m?"Walking to the mark. Wait for the label to change.":T?M+" “"+s+"”"+(Q?".":" or Space."):w;return F(h,b,T?A9[A].name:y,Z0,!J.running?R:u,{marks:[A],goal:A,command:m?null:A,label:s,walking:m})},P=(A,y,w,h,u)=>{let T=y==="middle"?"To the centre":y==="left"?"To the tram":"To the gate",m=J.dest?.zone===y;return F(A,m?"walking":"move",w,m?"Walking to the circle. You’ll stop automatically.":h,u,{zones:[y],goal:y,command:m?null:y,label:T,walking:m})};if(K===0){if(!$.met&&W>a9)return V(1,"You missed each other",Y?"Next time, stay in the centre until you hear “I see you.”":"Next time, raise the moon first.");if(!Y)return D("moon","Go to the wheel on the left",Q?"You’re in the orange scarf. Tap “To the moon”.":"You’re in the orange scarf. Select “To the moon” or press ←.",0,O7(a9-W));let A=W-Y.frame/U9;if(A<0.43)return q(0,"Stay by the wheel","Let the cable tighten. Then go to the centre.","The moon is rising",A/0.43);if(!$.met){if(!E("middle"))return P(1,"middle","Stand in the middle circle",M+" “To the centre”. The shadow in the window follows your steps.",O7(a9-W));return q(1,"Stay here",O+" Wait for “I see you.”",W<c8?"Eira will wave in "+A6(c8-W)+" s":"Eira is watching the shadow",jQ($.hold,45))}if(!$.route){if(W>S6)return V(2,"Eira missed your path","After you meet, walk to either side window.");let w=Z.x<0?"left":"right";if(E(w))return q(2,"Stop in the circle","Stay here so Eira remembers the way.",O7(S6-W),jQ($.edge,21));return F(2,"choose","Choose where to lead Eira",Q?"Tap a path. Left for the tram, right to walk to the sea.":"Click a mark or use the arrows. Left for the tram, right to walk to the sea.",O7(S6-W),{zones:["left","right"]})}let y=$.route==="tram"?"left":"right";if(!E(y)&&W<11.55)return P(2,y,"Return to your window","Leave your shadow here so you can light it up in the next take.",B);return F(2,"done",$.route==="tram"?"Tram selected":"Gate selected","Stay here. Your past self will retrace this path next time.",B)}if(!H)return V(0,"No path in take one","Replay Shadow and pick a side window after you meet.",0);if(K===1){if(!$.found&&W>a9)return V(1,"The shadow left in the dark","Switch on the spotlight, then stand by your past self in the centre.");if(!Y)return D("beam","Go to the spotlight on the right",M+" “To the light”. Your turquoise double knows the way.",0,O7(a9-W));if(!$.found){if(!E("middle"))return P(1,"middle","Light the middle window",M+" “To the centre”. The beam follows your steps.",O7(a9-W));return q(1,"Keep the beam in the centre","Wait for the shadow at the middle window. Stay put.",W<c8?"Meeting in "+A6(c8-W)+" s":"Shadow at the middle window",jQ($.center,28))}let A=VO(J.tapes[0]);if(J.frame<A){if(!E("middle"))return P(1,"middle","Bring the light back to the centre","The shadow hasn’t left yet. Wait for it here.",O7(A/U9-W));return q(1,"Stay where you are","The shadow will go "+(U?"left":"right")+". Wait for it to move.","Shadow moves in "+A6(A/U9-W)+" s")}if(!$.ready&&W>j6)return V(2,"The exit stayed dark","Follow the shadow to the side window and wait there.");if(!E(G)&&W<11.65)return P(2,G,"Follow the shadow "+(U?"left":"right"),M+" “"+(U?"To the tram":"To the gate")+"”. Walk so the beam can keep up.",O7(j6-W));if(!$.ready)return q(2,"Stay by the window","Keep the light on the shadow. The arch will turn turquoise.",O7(j6-W),jQ($.endHold,32));return F(2,"done","The path is lit","Stay until the rewind to leave time for the signal.",B)}if(!X.firstLight)return V(1,"No light in take two","Replay Light. Guide the beam to the same window as the shadow.",1);if(Y){if(!$.success)return V(2,mQ[$.reason][0],mQ[$.reason][1],$.reason==="gone"?1:2);return F(2,"done","She’s on her way!","Now you can watch your show from the audience.","Take your seats in "+A6(J.duration-W)+" s",J.canFinish?{label:"Take your seats",command:"finish"}:{})}if(W>=jJ)return V(2,"You missed the cue","When “Now!” appears, select the mark right away.");let k=J.near===H,L=(X.firstLight-J.frame)/U9,C=$.ready?O7(jJ-W):L>0?"Signal in "+A6(L)+" s":"Watch the light";if(!k){let A=U?"Go to the bell on the left":"Go to the key on the right",y=J.near?"Wrong exit. Go to the gold mark.":M+" “"+N5[H]+"” once. Save the signal for later.";return D(H,A,y,0,C)}if(!$.ready){if($.firstLight)return q(1,"The light moved on","Wait for the beam to return. If it doesn’t, replay Light.",C);return q(1,U?"Don’t ring yet":"Don’t open yet","Stay here. Wait for “I’ll go” and the “Now!” cue.",C,jQ(J.frame,X.firstLight))}return F(2,"now",U?"Now! Ring the bell":"Now! Open the gate",M+" “"+A9[H].name+"”"+(Q?".":" or Space."),C,{goal:H,marks:[H],command:H,label:A9[H].name})}function R5(J){let{t:Q,cues:$,part:W}=J,Z=Q-($.moon??1/0),K=Q-($.beam??1/0),Y=J.beat,X=Y.signal==="tram",H=Y.success?Q-J.departure:-1,U=W>0,G=Z>=0?Q:-1,N=(L,C,A,y,w)=>z0(L,C,w)*(1-z0(A,y,w)),E={x:0.015,y:0,z:-0.02,yaw:-0.15,lookX:0,lookY:0,mode:"talk",stride:0,reach:null},F=(L,C,A=2.4,y="warm",w=!1)=>C>=0&&C<A?{text:L,age:C,duration:A,expr:y,neighbor:w}:null,q=J.live&&!J.running?F(O5(J),0,4.2,"warm"):J.house?F("I’m closing the station today.",Q,3.5,"pondering"):null;function V(L,C,A,y,w=!1,h="r"){if(y>0.001)E.reach={target:N8(L,C,A),weight:y,palm:w,side:h,open:!0}}let O=N(U?-0.65:0.04,U?-0.13:0.56,1.42,2.4,Z);if(E.lookX=-0.9*O,E.lookY=-0.98*O,E.yaw=-0.1-0.41*O,V(-0.533,1.16+0.42*z0(0.17,1.52,Z),0.336,O*(U?1:0.56),!0),Z>=0&&Q<4.2&&U)q=F("Right on schedule today.",Z,2.12,"smile");let R=Q-Y.met/U9,B=Q-Y.ready/U9,M=J.all[0].at(J.frame),D=N(3.9,c8+0.1,Y.met?Y.met/U9+0.38:a9,Y.met?Y.met/U9+1.01:a9+0.87,Q),P=z0(2.84,4.06,Q);if(P>0){if(E.x=0.015+0.696*P,E.mode=Q<4.06?"walk":"talk",E.stride=0.84,E.yaw=CJ(E.yaw,1.31,N(2.82,3.21,3.7,4.1,Q)),Q>3.97)E.lookX=X8((M.x-E.x)*0.69,-1,1),E.lookY=0,E.yaw=-0.54*D+0.45*E.lookX*(1-D);V(0.157,1.37+0.19*D,0.137,D,!0)}if(Q>4.18&&!Y.met)q=F("Are you there?",Q-4.18,2.65,"curious");if(Y.met){if(q=F("I see you.",R,1.63,"warm"),Y.route&&Q>Y.invited/U9+0.18)q=F(Y.route==="gate"?"Walk to the sea?":"Is the tram still running?",Q-Y.invited/U9-0.18,2.02,"curious");if(Y.ready)q=F("I’ll go.",B,1.73,"warm");if(Y.route){let L=z0(0,1.11,Q-Y.invited/U9);E.x=0.711+L8(Y.route)*0.23*L,E.yaw=CJ(E.yaw,0.95*L8(Y.route),L)}}else if(Q>a9+0.28)q=F("I must have imagined it.",Q-a9-0.28,2.68,"pondering");if(Y.flash&&Q-Y.flash/U9<1.01){let L=N(-0.08,0.17,0.48,1,Q-Y.flash/U9);V(E.x-0.15,1.57,0.35,L),E.lookY=0.96,E.yaw=0.5,q=F("Ow, my eyes!",Q-Y.flash/U9,1.01,"startled")}let k=!Y.met?a9+0.61:!Y.route?10.95:jJ+0.18;if(!Y.success&&Q>k){let L=Q-k,C=0.711+L8(Y.route)*0.23;if(E.reach=null,E.x=C+(2.49-C)*z0(0.12,2.1,L),E.z=-0.02-0.714*z0(0.12,2.18,L),E.lookY=0.71,E.lookX=-0.34,E.yaw=1.87*N(0,0.35,1.79,2.36,L),L>0.17&&L<2.1)E.mode="walk",E.stride=1.14;if(L>2.12)E.mode="sit",E.yaw=-0.07;if(L>1.31)q=F("I’ll wait a little longer.",L-1.31,2.86,"pondering")}if(!Y.success&&Y.signal&&Q-J.departure<2.45){let L=Y.signal==="tram"?"Wait… I’m still here.":"The gate swung shut.";q=F(Y.reason==="opposite"?"But you called me the other way…":Y.reason==="late"?"It’s too late.":L,Q-J.departure,2.45,"startled")}if(H>=0)q=null;if(J.house&&H>=1.6&&H<3.51)q=F("You’re busy over there.",H-1.6,1.91,"smirk",!0);if(H>=0&&X){let L=N(0.05,0.54,1.12,1.65,H);if(E.z=-0.02+1.204*z0(0.06,1.33,H)-0.416*z0(2.49,3.04,H),E.y=0.243*z0(2.21,2.7,H),V(0.466*(1-z0(0,1.32,H))-0.146,1.321,E.z+0.184,L),H>1.3)E.yaw=-0.39-0.78*N(1.3,1.99,3.51,4.29,H);let C=N(2.42,3.06,3.93,4.43,H);V(-0.516-0.24*z0(3.13,3.9,H),1.09,0.395,C),q=F("It’s still running after all.",H-0.04,1.54,"relieved")||q;let A=z0(3.94,4.64,H);if(E.x=0.015+0.466*(1-z0(0,1.32,H))+0.038*A-7.86*z0(7.5,12,H),E.z-=0.321*A,H>0.08&&H<1.35)E.mode="walk",E.stride=1.05;if(H>2.19&&H<2.88)E.mode="walk",E.stride=0.74;if(E.yaw=CJ(E.yaw,0,A),H>=4.22)E.mode="sit",E.reach=null,E.lookX=-N(4.5,5.25,6.27,7.36,H)+0.68*z0(7.15,8.52,H),E.lookY=0.09,E.yaw=0.075*z0(6.7,7.7,H);q=F("We can go.",H-6.44,2.26,"warm")||q}else if(H>=0){let L=(y,w,h,u,T,m,s)=>{let b=X8((H-y)/(w-y),0,1),Z0=b<0.15?b*b/0.255:b>0.85?1-(1-b)*(1-b)/0.255:(b-0.075)/0.85;if(H<y)return;if(E.x=h+(T-h)*Z0,E.z=u+(m-u)*Z0,E.yaw=CJ(E.yaw,s,z0(y,y+0.31,H)),b<1)E.mode="walk",E.stride=Math.hypot(T-h,m-u)/(w-y)*Math.min(b/0.15,(1-b)/0.15,1)/0.85;else E.mode="talk"};if(E.x=0.941,E.yaw=0.79*z0(0.07,0.53,H),H>0.65)E.reach=null;L(1.32,2.83,0.941,-0.02,1.88,-0.14,1.52);let C=N(2.69,3.3,3.76,4.23,H);V(1.97,0.59,-0.674,C),E.lookY=C,E.yaw=CJ(E.yaw,2.81,C),L(3.93,5.53,1.88,-0.14,3.88,0.644,1.15),L(5.58,6.17,3.88,0.644,3.56,0.624,-1.84);let A=N(6.07,6.56,7.25,7.68,H);V(3.11,1.786,0.242,A,!1,"l"),E.lookY-=0.91*A,L(7.73,9.17,3.56,0.624,4.055,-0.886,2.82),L(9.17,11.39,4.055,-0.886,6.72,-1.059,1.65),q=F("If it comes, it’ll be light here.",H-3.85,2.61,"warm")||q}if(J.house&&H>=9.81)q=F(J.verdict.graceful?"I’m glad we got to see it.":"I lost you a couple of times. I’m glad you waited.",H-9.81,3.26,"smile",!0);if(J.phase==="review"||J.phase==="rewind"||J.phase==="curtain"||J.phase==="end")q=null;return{p:E,message:q,q:H,moon:Z,power:K,shadowTime:G}}function L5(J){let Q=J9(J),$={};for(let[G,N]of Object.entries(R7)){let E=J9(Q,N,0.038,3.29),F=F8(16764266),q=T9(E,F,0,0,0,0.79,0.016,"y"),V=C8(E,0,-0.013,0,2.1,2.1,16759626,0.19),O=T9(E,F,0,0.005,0,0.72,0.034,"y");O.geometry=O.geometry.clone(),$[G]={g:E,m:F,rim:q,halo:V,arc:O}}let W=[-1,0,1].map((G)=>{let N=J9(Q,G*2.84,3.21,-2.27),E=F8(16772533);T9(N,E,0,0,0,1.323,0.023,"z",a0);let F=r9(N,0,1.32,0.08,1.94,16764520,0.88);return{g:N,m:E,flare:F,k:G}}),Z=new N9,K=new Float32Array(630),Y=Array.from({length:210},()=>[B0(),B0(),B0()]),X=new S9(K,3);Z.setAttribute("position",X);let H=new G7(Z,new e8({color:16770723,size:0.043,blending:D8,transparent:!0,opacity:0.8,depthWrite:!1}));H.frustumCulled=!1,Q.add(H);let U=[0,1].map(()=>{let G=J9(Q),N=new B6;N.moveTo(-0.115,-0.09),N.lineTo(0,0.028),N.lineTo(0.115,-0.09),N.lineTo(0.115,-0.012),N.lineTo(0,0.117),N.lineTo(-0.115,-0.012),N.closePath();let E=new _6(N),F=Array.from({length:15},()=>{let q=new n9(E,new h9({color:16770722,transparent:!0,side:x9,depthWrite:!1}));return q.rotation.x=-a0/2,G.add(q),q});return{g:G,arrows:F}});return(G,N)=>{if(Q.visible=!!G,!G)return;let{beat:E,t:F}=G,q=N?.zones||[],V=N?.mode==="wait",O=!G.live?[]:[...q,...N?.marks||[]];U.forEach(({g:D,arrows:P},k)=>{let L=O[k];if(D.visible=!!L&&!V&&N?.mode!=="now"&&N?.mode!=="act",!D.visible)return;let C=A9[L]?.x??R7[L],A=A9[L]?.z??(G.part===0?2.99:4.62),y=C-G.p.x,w=A-G.p.z,h=Math.hypot(y,w);D.position.set(G.p.x,0.067,G.p.z),D.rotation.y=Math.atan2(-y,-w),P.forEach((u,T)=>{let m=0.54+T*0.38;u.visible=m<h-0.5,u.position.z=-m,u.material.color.setHex(N.mode==="choose"?9633769:16769690),u.material.opacity=0.61+0.34*Math.cos(T*0.93-performance.now()*0.006)})});for(let[D,{g:P,m:k,rim:L,halo:C,arc:A}]of Object.entries($)){let y=D==="middle";P.position.z=G.part===0?2.99:4.62;let w=V&&G.live&&G.part<2&&G.current.cue&&G.t-G.current.cue.frame/60>0.43&&(D==="middle"?G.part===0?!E.met:!E.route:G.part===0?!E.route&&E.met&&Math.sign(R7[D])===Math.sign(G.p.x):L8(E.route)===Math.sign(R7[D]));if(P.visible=(q.includes(D)||!!w)&&F<=(y?a9:G.part===0?S6:j6),w)P.position.z=G.p.z;let h=y?G.part===0?E.hold/45:E.center/28:G.part===0?E.edge/21:E.endHold/32;A.geometry.setDrawRange(0,Math.floor(A.geometry.index.count*Math.min(1,h)/3)*3),k.color.setHex(y&&F<c8?16760411:7995356),C.material.color.copy(k.color),C.material.opacity=0.2+h*0.21,L.scale.setScalar(1+0.045*Math.sin(F*5))}for(let{g:D,m:P,flare:k,k:L}of W){let C=L===0?E.met:E.ready,A=L===0?F>=c8&&F<=a9:L8(E.route)===L;D.visible=F>3.64&&(A||L===0&&E.met&&F<E.met/60+1)&&F<13.9,P.color.setHex(C?9502686:16762496),k.material.color.copy(P.color),k.material.opacity=0.65+0.22*Math.sin(6*F)}if(H.visible=E.ready>0&&(!E.signal||E.success)&&F<16,!H.visible)return;let R=F-E.ready/60,B=z0(0,0.82,R),M=_W(E);H.material.opacity=(M?0.93:0.48)*(1-z0(11.9,16,F)),H.material.color.setHex(M?16774053:16748896),Y.forEach(([D,P,k],L)=>{let C=(D+0.098*R)%1,A=L8(E.route)*3.09*C*B,y=2.24+1.55*Math.sin(C*a0)*B+(P-0.5)*(0.26+0.36*C)+0.088*Math.sin(F*4+k*7);X.setXYZ(L,A,y+(M?0:0.45*Math.sin(k*23+F*5)),-1.58+k*0.41)}),X.needsUpdate=!0}}class KY{ratio=1;angle=0;tilt=0;close=!1;beside=!1;visit=0;async init(J,Q){let $=this.renderer=new gK({canvas:J,antialias:!0,powerPreference:"high-performance"});$.shadowMap.enabled=!0,$.shadowMap.type=N6;let W=this.scene=new y$;W.background=new f0(591636),this.cam=new c9(44,1,0.065,60),this.resize();let Z=this.e=new FW,K=Z.load(Q);await Promise.all([document.fonts.load("36px Title"),document.fonts.load("italic 28px Title"),document.fonts.load("21px Body")]),W.environment=Z5(),W.environmentIntensity=0.25,this.set=G5(W),this.props=E5(W),this.signals=L5(W),this.shade=e7(W,0,0.026,0,1.28,1.04),this.cast=[0,1,2,3].map((H)=>new SQ(W,H)),this.trails=this.cast.map((H,U)=>{let G=new N9,N=new S9(new Float32Array(72),3);G.setAttribute("position",N);let E=new e8({color:wQ[U],size:0.054,opacity:0.74,transparent:!0,depthWrite:!1,blending:D8}),F=new G7(G,E);return F.frustumCulled=!1,W.add(F),F}),this.passer=new SQ(W,0,!0),this.seats=J9(W);for(let H=-6;H<=6;H++){if(H===0)continue;for(let U=0;U<2;U++)RW(this.seats,Math.sign(H)*(0.69+0.84*(Math.abs(H)-1)),0.13*U,8.81+1.05*U,a0,!0)}u0(this.seats,e.wine,0,-0.145,9.3,14,0.277,3.83),u0(this.seats,e.wine,0,-0.048,10.16,14,0.27,1.42);for(let H of[-1,1])u0(this.seats,e.gold,H*0.255,0.009,9.3,0.018,0.02,3.77);for(let H of[-1,1]){let U=H*6.6;u0(this.seats,e.wine,U,2.4,9.12,0.18,6.2,6.85);for(let G=0;G<13;G++){let N=6.01+0.5*G;if(D0(this.seats,e.wine,U-0.12*H,2.4,N,0.194,6.17),G%3===0)D0(this.seats,e.gold,U-0.33*H,2.4,N,0.038,6.17),W9(this.seats,e.light,U-0.59*H,1.51,N,0.13,0.31,0.13),r9(this.seats,U-0.68*H,1.51,N,2.76,16746039,0.69)}for(let G of[2.4,2.46,2.68])u0(this.seats,e.gold,U-0.28*H,G,9.12,0.71,0.041,6.84)}this.seats.position.y=0.34,s9(this.seats),this.us=new SQ(this.seats,3),this.us.root.children.forEach((H)=>{if(H.isMesh)H.visible=!1});let Y=new P6(16768444,1.17);Y.position.set(-3.2,7,4.14),Y.castShadow=!0,Y.shadow.mapSize.set(1536,1536),Object.assign(Y.shadow.camera,{left:-7,right:7,bottom:-6,top:7,near:0.1,far:22}),Y.shadow.normalBias=0.021,Y.shadow.bias=-0.0002,Y.shadow.radius=3,Y.shadow.camera.updateProjectionMatrix();let X=new P6(7653887,1.23);X.position.set(-2,4,-5),W.add(Y,X,new JW(9746175,13862790,0.89)),this.warm=IJ(W,0.13,2.4,1.39,16766373,3.8,4.35),IJ(W,-3.96,2.5,-1.16,16751180,5.6,4),IJ(W,3.63,2.52,-1.11,16751180,6.1,4.6),this.moonLight=IJ(W,-0.89,2.63,-1.31,16759408,6,5.4),this.backlight=IJ(W,0.65,2.27,7.39,16757600,0,3.97),this.feet=C8(W,0,0.012,0,3.34,2,16750921,0.27),await K,this.friend=new FW,await this.friend.load(Q,Z);for(let H of[Z,this.friend])W.add(H.root),H.root.scale.setScalar(0.893);this.friend.root.position.set(0.69,0.34,8.585),this.friend.root.rotation.y=a0,this.friend.play("Sitting_Idle"),this.friend.step(0.6,"sit",0,0),this.title(0.1,0.04)}resize(){let J=innerWidth,Q=innerHeight;this.cam.aspect=J/Q;let $=Math.min(devicePixelRatio,1.68,Math.sqrt(2190000/(J*Q)))*this.ratio;this.renderer.setSize(Math.round(J*$),Math.round(Q*$),!1)}aim(J,Q,$,W,Z,K,Y){let X=this.cam;X.fov=Y,X.updateProjectionMatrix(),X.position.set(J,Q,$),X.lookAt(W,Z,K),X.updateMatrixWorld()}title(J,Q){let{cam:$,e:W}=this,Z=$.aspect<0.86;if(this.cast.forEach((K)=>K.root.visible=!1),this.trails.forEach((K)=>K.visible=!1),this.seats.visible=this.friend.root.visible=this.passer.root.visible=!1,W.root.visible=this.shade.visible=this.feet.visible=!0,W.root.position.set(0.01,0,0.19),W.root.rotation.y=-0.31+0.085*w0(J*0.4),W.step(Q,"idle",-0.36+0.3*w0(J*0.79),0.05+0.19*_9(J*0.81)),this.set(J,4,!0),this.signals(null),this.props(J,{moon:-4},[],-1,W.root.position),this.warm.position.set(-0.42,1.93,1.43),this.moonLight.intensity=6,this.warm.intensity=3.8,this.feet.material.opacity=0.27,this.backlight.intensity=0,this.shade.position.set(0,0.019,0.19),this.feet.position.set(0,0.011,0.19),Z)this.aim(-0.37,1.26,3.14+0.056*_9(J*0.31),-0.19,0.9,0,53);else this.aim(-0.71+0.075*w0(J*0.28),1.44,2.52+0.046*w0(J*0.45),-0.54*Math.min(1.36,$.aspect/1.53),1.334,0,36.5);this.draw()}camera(J,Q){let $=this.cam.aspect,W=J.t;if(J.house){if(this.beside){let V=z0(0,0.92,this.visit);this.aim(-0.53,1.632,8.314,0.71*V-(1-V)*0.3,1.397+0.018*V,8.79*V+(1-V)*5.6,$>0.88?43:60);return}if(this.close){let V=z0(1.3,4.82,Q.q),O=X8(Q.p.x*V,-2.62,3.21);this.aim(this.angle*1.1,1.55+this.tilt,6.42,O*0.91,1.35,0,Math.max(33,2*Math.atan((2.77-0.91*V)/(6.45*$))*180/a0))}else{let V=this.angle*0.96;this.aim(3.83*w0(V),2.54+0.54*this.tilt,8.84+3.83*_9(V),0,1.63,0,Math.max(33.8,2*Math.atan(5.41/(10.96*$))*180/a0))}return}let Z=J.p,K=$<1.16,Y=X8(2*Math.atan(4.895/(7.43*$))*180/a0,39,68),X=K?Z.x*(J.part===2?0.15:0.31):Z.x*0.126,H=K?4.6:3.76,U=K?Math.max(11.04,4.32/(Math.tan(Y*a0/360)*$)+3.62):10.91,G=(V,O)=>V>=0&&V<1?w0(V*31)*Math.exp(-V*5)*O:0,N=G(Q.moon-1.6,0.096)+G(Q.power,0.066)+G(Q.q,0.083),E=J.phase==="rewind"?w0(a0*J.transition):0,F=this.close?0.73:0,q=this.angle*0.38;this.aim(X+(U-2)*w0(q),H+this.tilt+E*0.57+N,2+(U-2-F+E*0.68)*_9(q),X*0.82,K?1.41:1.32,1.56,Y)}update(J,Q,$,W){let{e:Z,friend:K,cast:Y}=this,X=this.direction=R5(J),{p:H,q:U,message:G,shadowTime:N}=X,E=J.t;if(this.serial!==J.serial)Z.reset(),this.serial=J.serial,this.message=null,this.angle=this.tilt=0,this.close=!1,this.beside=!1,this.visit=0;if(this.message!==G?.text){if(this.message=G?.text,G)(G.neighbor?K:Z).say(G.expr,G.duration)}let F=!J.running,q=F?$:E,V=J.cues;if(this.set(q,X.moon,!1,J.beat.yank),this.signals(J,W),this.moonLight.intensity=6*z0(0.28,1.72,X.moon),this.warm.intensity=J.beat.ready?4.7:J.part>0?1.06:3.8,this.feet.material.opacity=J.part>0?0.045:0.27,this.warm.position.set(H.x-0.18,H.y+2.16,H.z+1.44),this.feet.position.set(H.x,0.011,H.z),this.shade.position.set(H.x,0.019,H.z),this.seats.visible=K.root.visible=J.house,this.backlight.intensity=J.house?this.beside?3.47:4.6:0,J.house){this.us.pose({x:-0.69,z:8.81,stride:0,walk:0,yaw:a0},$,null,!0);let M=z0(1.23,1.73,U)*(1-z0(3.1,4.5,U)),D=this.visit;this.visit=this.beside?this.visit+Q:0;let P=z0(1.33,2.21,this.visit);if(D<2.14&&this.visit>=2.14)K.say(J.verdict.won?"warm":"pondering",4.5);if(this.visit>2.14&&this.visit<7.7)X.message={neighbor:!0,age:this.visit-2.14,duration:5.56,text:zY(J)};K.root.rotation.y=a0+0.52*M+0.87*P,K.root.position.set(0.69+0.285*w0(K.root.rotation.y),0.34,8.87+0.285*_9(K.root.rotation.y)),K.step(Q,"sit",0.89*M+0.96*P,0.6*(1-z0(0.2,1.55,E))-0.24*P),K.spine.rotateX(0.13*z0(0.28,0.99,this.visit)*(1-P)-0.079*P),K.head.rotateY(0.112*P)}Z.root.visible=this.shade.visible=this.feet.visible=Math.abs(H.x)<5.97,Z.root.position.set(H.x,H.y,H.z),Z.root.rotation.y=H.yaw,Z.stride=H.stride,Z.reach=H.reach;let O=J.live&&J.t<2.8&&!J.current.cue;if(Z.step(Q,F&&$%12>6.2?"watch":H.mode,F?0.67*w0($*0.89):O?X8(J.p.x*0.33,-1,1):H.lookX,F?0.27*_9($*0.74):H.lookY),J.beat.met){let M=E-J.beat.met/U9;if(M>=0&&M<0.67)Z.head.rotateX(0.21*w0(a0*M/0.67))}let R=Z.bones.hand_r.getWorldPosition(N8());this.props(E,V,W?.marks||J.targets,U,H,R,J.beat),Y.forEach((M)=>M.root.visible=!1),this.trails.forEach((M)=>M.visible=!1),J.all.forEach((M,D)=>{let P=Y[D===J.part?3:D],k=M.at(J.frame),L=this.trails[D===J.part?3:D],C=J.phase==="rewind";if(L.visible=(D!==J.part||C)&&J.frame>1&&(C||J.frame<M.frames.length+52),L.visible){let y=L.geometry.attributes.position,w=C?7:2,h=0,u=k;for(let T=1;T<=24;T++){let m=J.frame+(C?1:-1)*w*T;if(m<=0||m>M.frames.length-1)break;let s=M.at(m);if(Math.hypot(s.x-u.x,s.z-u.z)>0.048)y.setXYZ(h++,s.x,0.047+0.006*D,s.z),u=s}y.needsUpdate=!0,L.geometry.setDrawRange(0,h)}let A=J.all.slice(D+1).some((y)=>{let w=y.at(J.frame);return Math.hypot(w.x-k.x,w.z-k.z)<0.173});if(P.root.visible=!A,P.pose(k,q,M.cue),J.house){let y=(M.frames.length-1)/U9;P.root.visible=!A&&E<y+1.05,P.root.scale.setScalar(1-z0(y+0.15,y+1.05,E))}else P.root.scale.setScalar(1)});let B=this.passer;if(B.root.visible=N>0&&N<13.25,B.root.visible){let M=J.all[0],D=M.at(N*U9);B.pose({...D,x:D.x,z:-2.75},N,M.cue),B.root.rotation.y=0,B.body.rotation.y+=D.yaw,B.root.position.y=0.35+(4.2-D.z)*0.12;let P=(1.34+0.16*(D.z-3.15))*(1-z0(11.9,13.25,E));B.root.scale.set(P,P,0.045)}this.camera(J,X)}screen(J,Q,$){let W=N8(J,Q,$).project(this.cam);return{x:(1+W.x)*innerWidth/2,y:(1-W.y)*innerHeight/2}}ground(J,Q){let $=new ZW;return $.setFromCamera({x:J/innerWidth*2-1,y:1-Q/innerHeight*2},this.cam),$.ray.intersectPlane(new h8(N8(0,1,0),0),N8())}draw(){this.renderer.render(this.scene,this.cam)}}var T6=[];for(let J=0;J<8;J++){let Q=J*3,$=J%2===0;T6.push([Q,$?43:38,2.96,0.122]);for(let W of $?[59,62,66]:[57,61,66])T6.push([Q+1,W,1.98,0.064])}[78,81,79,78,73,71,73,74,69].forEach((J,Q)=>T6.push([13+Q,J,Q===8?3:1,0.109]));T6.sort((J,Q)=>J[0]-Q[0]);class YY{enabled=!0;unlock(){if(!window.AudioContext)return;if(!this.ctx){let J=this.ctx=new AudioContext,Q=this.master=J.createGain(),$=J.createDynamicsCompressor();$.threshold.value=-16,$.ratio.value=3,Q.connect($).connect(J.destination);let W=J.createBuffer(2,Math.floor(J.sampleRate*2.35),J.sampleRate);for(let X=0;X<2;X++){let H=W.getChannelData(X);for(let U=0;U<H.length;U++)H[U]=(Math.random()*2-1)*Math.pow(1-U/H.length,4)}let Z=this.space=J.createConvolver();Z.buffer=W;let K=J.createGain();K.gain.value=0.29,Z.connect(K).connect(Q),this.noise=J.createBuffer(1,J.sampleRate*3,J.sampleRate);let Y=this.noise.getChannelData(0);for(let X=0;X<Y.length;X++)Y[X]=Math.random()*2-1;this.fresh()}this.ctx.resume().catch(()=>{})}fresh(){let J=this.ctx;if(this.bus){let Q=this.bus;Q.gain.setTargetAtTime(0,J.currentTime,0.042),setTimeout(()=>Q.disconnect(),420)}this.bus=J.createGain(),this.bus.connect(this.master),this.bus.connect(this.space)}toggle(){if(this.enabled=!this.enabled,this.unlock(),this.ctx)this.master.gain.setTargetAtTime(this.enabled?1:0,this.ctx.currentTime,0.018)}strike(J,Q,$,W){let Z=this.ctx,K=440*2**((Q-69)/12);for(let[Y,X,H]of[[1,1,1],[1.0018,0.28,0.8],[2.0003,0.47,0.77],[3.002,0.225,0.5],[4.006,0.112,0.29],[5.01,0.066,0.19],[6.02,0.04,0.11]]){let U=Z.createOscillator(),G=Z.createGain(),N=X*W,E=J+$+0.41;U.frequency.value=K*Y,G.gain.setValueAtTime(0.000001,J),G.gain.exponentialRampToValueAtTime(N,J+0.009),G.gain.exponentialRampToValueAtTime(Math.max(0.000012,N*Math.exp(-$/(H*1.72))),J+$),G.gain.exponentialRampToValueAtTime(0.000001,E),U.connect(G).connect(this.bus),U.start(J),U.stop(E+0.03)}}noiseFX(J,Q,$,W,Z=0,K=0.011){let Y=this.ctx,X=Y.currentTime+Z,H=Y.createBufferSource(),U=Y.createBiquadFilter(),G=Y.createGain();H.buffer=this.noise,U.type="bandpass",U.frequency.value=J,U.frequency.exponentialRampToValueAtTime(Q,X+W),G.gain.value=0,G.gain.setValueAtTime(0,X),G.gain.linearRampToValueAtTime($,X+K),G.gain.exponentialRampToValueAtTime(0.0001,X+W),H.connect(U).connect(G).connect(this.bus),H.start(X,Math.random()*0.55),H.stop(X+W)}fx(J){if(!this.ctx||!this.enabled)return;if(J==="step")this.noiseFX(284,137,0.129,0.15);if(J==="beam")this.noiseFX(3700,1610,0.139,0.118),this.noiseFX(350,114,0.271,0.54,0.04);if(J==="moon"){for(let Q=0;Q<15;Q++)this.noiseFX(670+67*Q,259,0.141,0.132,0.095*Q);this.noiseFX(183,64,0.4,0.58,1.58)}if(J==="rewind")this.fresh(),this.noiseFX(118,3600,0.22,1.49,0,1.03);if(J==="curtain")this.noiseFX(2000,165,0.13,1.02,0,0.38);if(J==="gate")this.noiseFX(2400,561,0.18,0.18),this.noiseFX(726,306,0.073,1.3,0.17,0.21);if(J==="tram"){this.noiseFX(3813,1813,0.174,0.095);let Q=this.ctx;for(let $ of[817,1241,1943,2686]){let W=Q.createOscillator(),Z=Q.createGain();W.frequency.value=$,Z.gain.value=0.024,Z.gain.exponentialRampToValueAtTime(0.00001,Q.currentTime+1.55),W.connect(Z).connect(this.bus),W.start(),W.stop(Q.currentTime+1.58)}this.noiseFX(104,316,0.248,2.27,0.09,1.12)}}tick(J){if(!this.ctx)return;if(J.serial!==this.serial)this.fresh(),this.serial=J.serial,this.note=0;for(let $ of J.effects)this.fx($);if(J.effects.length=0,!J.running||!J.live&&!J.house)return;let Q=0.75;while(this.note<T6.length&&T6[this.note][0]*Q<=J.t+0.075){let[$,W,Z,K]=T6[this.note++];if(this.enabled&&$*Q>=J.t-0.13)this.strike(this.ctx.currentTime+Math.max(0,$*Q-J.t),W,Z*Q,K*(J.house?0.88:0.63))}}}var I0=(J)=>document.getElementById(J),wJ=I0("world"),LW=new Set,Q0=new kW,K9=new KY,P8=new YY,w7=!1,y8=!1,D5=!1,S7=matchMedia("(pointer:coarse)").matches,$7=!1,HY=!1,t9,z8,yQ=0,fQ=0,UY=0,DO=!1,w6=0,i9=(J,Q)=>{if(I0(J).textContent!==Q)I0(J).textContent=Q},GY=(J)=>'<svg><use href="#i-'+J+'"/></svg>',M5={};for(let[J,Q]of Object.entries(A9)){let $=M5[J]=document.createElement("button");$.innerHTML=GY(J)+Q.label,$.className="target",$.hidden=!0,$.addEventListener("click",()=>Q0.go(J)),I0("targets").append($)}var B5={};for(let J of Object.keys(R7)){let Q=B5[J]=document.createElement("button");Q.className="target zone",Q.hidden=!0,Q.addEventListener("click",()=>Q0.walkTo(J)),I0("targets").append(Q)}var vQ=(...J)=>Number(J.some((Q)=>LW.has(Q)));function xQ(){LW.clear(),t9=z8=null,I0("stick").hidden=!0}function _5(){if(!D5||w7)return;P8.unlock(),w7=!0,I0("home").hidden=!0,I0("hud").hidden=!1,fQ=performance.now(),w6=0.35}function J6(){if(!w7)return;y8=!y8,I0("hud").hidden=y8,I0("stopped").hidden=!y8,I0("previous").hidden=!Q0.part,i9("previous",Q0.house?"Rewrite ending":"Back one take");let J=I0("plan");if(J.hidden=!Q0.live,i9("pauseTitle",Q0.live?ZY[Q0.part]:"Backstage"),Q0.live){let Q=q5(Q0),$=TJ(Q0,S7).step;Array.from(J.children).forEach((W,Z)=>{W.textContent=Q[Z],W.classList.toggle("current",Z===$)})}if(i9("controls",S7?"Tap the marks or drag on the left to walk. Look on the right.":`Click the marks or move with WASD or arrows. Space or E to act.
R to retry, C for camera, M for sound, Esc to resume.`),xQ(),y8)P8.ctx?.suspend();else if(fQ=performance.now(),!$7)P8.unlock()}function hQ(J){if($7)P8.unlock();if($7=!1,xQ(),y8)J6();Q0.redo(J),w6=0.29,yQ=0}function bQ(){if(Q0.phase==="review"){hQ(Math.min(Q0.part,Q0.verdict.which));return}if(Q0.house)Q0.replay(),w6=0.3;else if(Q0.live)hQ(TJ(Q0,S7).fix??Q0.part)}function MO(){if(y8)J6();if($7=HY=!1,Q0.redo(0),xQ(),w7=!1,K9.e.reset(),K9.e.reach=null,K9.serial=-1,I0("veil").style.opacity=0,I0("home").hidden=!1,I0("hud").hidden=!0,P8.ctx)P8.fresh(),P8.ctx.suspend()}function C5(){if(Q0.phase==="review"){bQ();return}if(Q0.phase==="end")bQ();else if(Q0.live){let{command:J,fix:Q}=TJ(Q0,S7);if(J==="retry")hQ(Q);else if(J in R7)Q0.walkTo(J);else if(J in A9)Q0.go(J);else if(J==="finish"||Q0.part===2&&Q0.near)Q0.act()}}I0("help").onclick=J6;I0("start").onclick=_5;I0("pause").onclick=I0("resume").onclick=J6;I0("restart").onclick=I0("again").onclick=bQ;I0("previous").onclick=()=>hQ(Q0.part-1);function VW(J){K9.beside=J,K9.visit=0,w6=0.26,K9.angle=K9.tilt=0,K9.close=!1}I0("neighbor").onclick=()=>VW(!0);I0("back").onclick=()=>VW(!1);I0("camera").onclick=()=>{if(Q0.phase==="end"){VW(!K9.beside);return}K9.close=!K9.close,K9.angle=K9.tilt=0};I0("change").onclick=()=>hQ(Q0.verdict.won?Q0.verdict.graceful?2:CW(Q0.beat)?0:1:Q0.verdict.which);I0("retry").onclick=bQ;I0("keep").onclick=()=>Q0.finish();document.querySelectorAll(".fresh").forEach((J)=>J.onclick=MO);I0("action").onclick=C5;I0("sound").onclick=()=>{if(P8.toggle(),$7)P8.ctx?.suspend();I0("sound").innerHTML=GY(P8.enabled?"sound":"muted"),I0("sound").setAttribute("aria-pressed",String(P8.enabled))};addEventListener("keydown",(J)=>{if(J.ctrlKey||J.altKey||J.metaKey)return;let Q=J.code;if(["Enter","Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(Q))J.preventDefault();if(J.repeat)return;if(!w7){if(Q==="Space"||Q==="Enter")_5();return}if(Q==="KeyH"||Q==="F1"||Q==="Slash"){J.preventDefault(),J6();return}if(Q==="Escape"){if(K9.beside&&!y8)VW(!1);else J6();return}if(y8){if(Q==="Enter"||Q==="Space")J6();return}if(LW.add(Q),Q==="KeyR")bQ();if(Q==="KeyM")I0("sound").click();if(Q==="KeyC")I0("camera").click();if(Q==="Space"||Q==="Enter"||Q==="KeyE")C5()});addEventListener("keyup",(J)=>LW.delete(J.code));addEventListener("blur",xQ);document.addEventListener("visibilitychange",()=>{if(document.hidden&&w7&&!y8)J6()});wJ.addEventListener("pointerdown",(J)=>{if(!w7||y8)return;wJ.setPointerCapture(J.pointerId);let Q={id:J.pointerId,x:J.clientX,y:J.clientY,d:0};if(J.pointerType==="touch")S7=!0;if(S7&&Q0.live&&Q.x<innerWidth*0.48&&!t9){t9={...Q,h:0,v:0};let $=I0("stick");$.hidden=!1,$.style.left=Q.x-52+"px",$.style.top=Q.y-52+"px",$.firstElementChild.style.transform="none"}else if(!z8)z8=Q});wJ.addEventListener("pointermove",(J)=>{if(J.pointerId===z8?.id){let Q=J.clientX-z8.x,$=J.clientY-z8.y;z8.d+=Math.abs(Q)+Math.abs($),z8.x=J.clientX,z8.y=J.clientY,K9.angle=X8(K9.angle-Q/Math.max(180,innerWidth*0.39),-1,1),K9.tilt=X8(K9.tilt+$/Math.max(153,innerHeight*0.38),-1,1.7)}if(J.pointerId===t9?.id){let Q=J.clientX-t9.x,$=J.clientY-t9.y,W=Math.max(42,Math.hypot(Q,$));t9.h=Q/W,t9.v=$/W,t9.d=Math.max(t9.d,Math.abs(Q)+Math.abs($)),I0("stick").firstElementChild.style.transform="translate("+t9.h*39+"px,"+t9.v*39+"px)"}});for(let J of["pointerup","pointercancel","lostpointercapture"])wJ.addEventListener(J,(Q)=>{if(Q.pointerId!==t9?.id&&Q.pointerId!==z8?.id)return;let $=Q.pointerId===z8?.id?z8:t9;if(J==="pointerup"&&$.d<7&&Q0.live){let W=K9.ground(Q.clientX,Q.clientY),Z=Q0.targets.find((K)=>{let Y=A9[K],X=K9.screen(Y.x,0.69,Y.z);return Math.hypot(X.x-Q.clientX,(X.y-Q.clientY)*0.63)<46});if(Z)Q0.go(Z);else if(W)Q0.moveTo(X8(W.x,-4.04,4.04),X8(W.z,2,5.02))}if($===z8)z8=null;else t9=null,I0("stick").hidden=!0});wJ.oncontextmenu=(J)=>J.preventDefault();var BO=Array.from(I0("track").querySelectorAll("i"));function _O(J=TJ(Q0,S7)){let Q=Q0.house,$=Q0.phase==="end",W=Q0.phase==="rewind";I0("finish").hidden=!$||K9.beside,I0("back").hidden=!K9.beside;let Z=Q0.phase==="review";if(I0("status").hidden=$||Z,I0("review").hidden=!Z,Z||$){let G=Q0.verdict,N=["Replay Shadow","Replay Light","Replay Signal"][G.which];if(Z)i9("miss",G.title),i9("advice",G.hint),i9("retry",N);else i9("result",!G.won?"Curtain · Waiting":G.graceful?"Encore · In unison":"Curtain · In a hurry"),i9("ending",!G.won?"She stayed":Q0.cues.tram!==void 0?"All aboard":"On foot to the sea"),i9("postscript",!G.won?G.title+". "+G.hint:G.graceful?"You stayed together all the way.":Q0.beat.yank?"The moon slipped out of her hand. Let the cable tighten.":Q0.beat.glare?"The beam hit her eyes. Walk it across without running.":"You made it, but lost each other a few times."),i9("change",!G.won?N:G.graceful?"Replay Signal":CW(Q0.beat)?"Replay Shadow":"Replay Light")}let{message:K}=K9.direction;i9("line",K?.text||""),I0("line").dataset.who=K?.neighbor?"Eira is with you":"Eira",I0("line").style.opacity=K?Math.min(1,(K.duration-K.age)*5,!Q0.running?1:0.18+K.age*6):0,I0("hud").classList.toggle("live",Q0.live),I0("hud").classList.toggle("idle",Q0.live&&!Q0.running),I0("hud").dataset.mode=J.mode;let Y=Q?"From the audience":W?"Rewinding":Q0.phase==="curtain"?"Take your seats":"Take "+["I","II","III"][Q0.part]+"  ·  "+ZY[Q0.part];if(i9("eyebrow",Y),I0("help").hidden=!Q0.live,I0("steps").hidden=I0("instruction").hidden=I0("clock").hidden=!Q0.live,I0("playtitle").hidden=Q0.live,!Q0.live)i9("playtitle",Q?"The Last Tram to the Sea":W?"Take recorded":"Take your seats");if(Q0.live){for(let E=0;E<3;E++){let F=I0("steps").children[E],q=E<J.step||J.mode==="done",V=(q?"✓ ":"")+F5[Q0.part][E];if(F.textContent!==V)F.textContent=V;F.className=q?"passed":E===J.step?"active":""}i9("task",J.task),i9("guide",J.hint),i9("clock",$7?"Time waits for your next step":J.time);let G=I0("action"),N=I0("state");if(G.hidden=!J.command,!G.hidden)i9("action",J.label),G.dataset.key=S7?"":J.command==="retry"?"R":"E";if(N.hidden=!G.hidden||J.mode==="choose",!N.hidden){let E=J.mode==="wait"?"Wait":J.walking?"On the way":"Ready",F=N.lastElementChild;if(F.textContent!==E)F.textContent=E;N.style.setProperty("--arc",Math.round(360*(J.pct||0))+"deg")}}let X=I0("you");if(X.hidden=!Q0.live||Q0.running,!X.hidden){let G=K9.screen(Q0.p.x+0.53,1.16,Q0.p.z);X.style.left=G.x+"px",X.style.top=G.y+"px"}function H(G,N,E,F){let q=K9.screen(N,E,F),V=G.offsetWidth/2+9;G.style.left=X8(q.x,V,innerWidth-V)+"px",G.style.top=X8(q.y,113,innerHeight*0.733)+"px"}for(let[G,N]of Object.entries(B5)){if(N.hidden=!J.zones.includes(G),N.hidden)continue;let E=G==="middle"?"To the centre":G==="left"?"← To the tram":"To the gate →";if(N.textContent!==E)N.textContent=E;N.classList.toggle("moving",!!J.walking);let F=G==="middle";H(N,R7[G],F?0.12:1.55,F?2.16:3.29)}let U=Q0.duration;I0("fill").style.width=Math.min(100,Q0.t/U*100)+"%",BO.forEach((G,N)=>{let E=Q0.all[N]?.cue;if(G.hidden=!E,E)G.style.left=E.frame/U9/U*100+"%",G.style.background="#"+wQ[N].toString(16)});for(let[G,N]of Object.entries(M5)){if(N.hidden=!J.marks.includes(G),N.hidden)continue;if(N.classList.toggle("moving",!!J.walking),N.classList.toggle("timely",J.mode==="now"),N.classList.toggle("near",J.mode==="act"),N.textContent!==J.label)N.innerHTML=GY(G)+J.label;let E=A9[G];H(N,E.x,innerWidth<innerHeight&&Q0.part===2?2.4:1.51,E.z)}I0("restart").title=Q?"Watch again · R":"Redo take · R",I0("veil").style.opacity=Math.max(w6/0.35,Q0.phase==="curtain"?z0(0.07,0.87,Q0.transition):Q?1-z0(0,0.39,Q0.t):W?0.43*Math.pow(Q0.transition,7):0)}function CO(J,Q){if($7&&(Q.x||Q.z||Q0.dest||!Q0.live))$7=!1,P8.unlock();if(!$7)yQ+=J;while(yQ>=lQ-0.0000000001){let W=Q0.serial;if(Q0.tick(Q),yQ-=lQ,!HY&&Q0.live&&Q0.part===0&&Q0.beat.met&&!Q0.beat.route&&Q0.frame===Q0.beat.met+18){if(HY=!0,!Q.x&&!Q.z&&!Q0.dest){$7=!0,yQ=0,P8.ctx?.suspend();break}}if(Q0.serial!==W)xQ(),Q={}}P8.tick(Q0),w6=Math.max(0,w6-J);let $=TJ(Q0,S7);K9.update(Q0,$7?0:J,UY,$),_O($)}var XY=0,V5=0;function z5(J){if(DO)return;if(requestAnimationFrame(z5),y8)return;if(!w7&&J-fQ<40)return;let Q=X8((J-fQ)/1000,0,0.24);if(fQ=J,UY+=Q,!w7){K9.title(UY,Q);return}if(CO(Q,{x:vQ("KeyD","ArrowRight")-vQ("KeyA","ArrowLeft")+(t9?.h||0),z:vQ("KeyS","ArrowDown")-vQ("KeyW","ArrowUp")+(t9?.v||0),fast:vQ("ShiftLeft","ShiftRight")}),K9.draw(),++V5===50){if(XY&&J-XY>1700&&K9.ratio>0.65)K9.ratio*=0.84,K9.resize();XY=J,V5=0}}async function zO(){try{await K9.init(wJ,window.ASSETS),delete window.ASSETS,D5=!0,document.body.classList.add("ready"),I0("load").hidden=!0,I0("start").hidden=!1,addEventListener("resize",()=>{if(K9.resize(),y8)K9.draw()}),requestAnimationFrame(z5)}catch(J){console.error(J),i9("load","Couldn’t open the stage. This game needs WebGL 2.")}}zO();})();
