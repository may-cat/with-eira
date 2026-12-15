(()=>{var uZ="187";var cZ=0,LQ=1,nZ=2;var Z8=1,sZ=2,u8=3,v9=0,J6=1,h1=2,H8=0,b7=1,x7=2,kQ=3,VQ=4,iZ=5;var c8=100,oZ=101,aZ=102,rZ=103,tZ=104,eZ=200,JH=201,QH=202,WH=203,$H=204,ZH=205,HH=206,KH=207,YH=208,XH=209,UH=210,GH=211,EH=212,NH=213,qH=214,FH=0,RH=1,OH=2,DQ=3,MH=4,LH=5,kH=6,VH=7,DH=0,BH=1,zH=2,r6=0,BQ=1,zQ=2,_Q=3,CQ=4,wQ=5,PQ=6,IQ=7;var g7=301,n8=302,s8=303,s5=304,i8=1000,o8=1001,i5=1002,d6=1003,o5=1004;var K8=1005;var Q6=1006,a8=1007;var u6=1008;var c6=1009,_H=1010,CH=1011,p7=1012,AQ=1013,f9=1014,L9=1015,t6=1016,TQ=1017,SQ=1018,Y8=1020,wH=35902,PH=35899,IH=1021,AH=1022,k9=1023,r8=1026,y9=1027,TH=1028,jQ=1029,X8=1030,hQ=1031;var vQ=1033,a5=33776,r5=33777,t5=33778,e5=33779,fQ=35840,yQ=35841,bQ=35842,xQ=35843,gQ=36196,pQ=37492,lQ=37496,mQ=37488,dQ=37489,JJ=37490,uQ=37491,cQ=37808,nQ=37809,sQ=37810,iQ=37811,oQ=37812,aQ=37813,rQ=37814,tQ=37815,eQ=37816,JW=37817,QW=37818,WW=37819,$W=37820,ZW=37821,HW=36492,KW=36494,YW=36495,XW=36283,UW=36284,QJ=36285,GW=36286;var EW=2300,WJ=2301;var NW=0,l7=1,t8=2;var qW=0,SH=1,U8="",Y6="srgb",D6="srgb-linear",FW="linear",N1="srgb";var jH=512,hH=513,vH=514,RW=515,fH=516,yH=517,OW=518,MW=519;var LW="300 es",kW=2000;function iY(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function oY(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function l8(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function bH(){let J=l8("canvas");return J.style.display="block",J}var r$={},m8=null;function y7(...J){let Q="THREE."+J.shift();if(m8)m8("log",Q,...J);else console.log(Q,...J)}function xH(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let W=J[1];if(W&&W.isStackTrace)J[0]+=" "+W.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function w0(...J){J=xH(J);let Q="THREE."+J.shift();if(m8)m8("warn",Q,...J);else{let W=J[0];if(W&&W.isStackTrace)console.warn(W.getError(Q));else console.warn(Q,...J)}}function y0(...J){J=xH(J);let Q="THREE."+J.shift();if(m8)m8("error",Q,...J);else{let W=J[0];if(W&&W.isStackTrace)console.error(W.getError(Q));else console.error(Q,...J)}}function Q8(...J){let Q=J.join(" ");if(Q in r$)return;r$[Q]=!0,w0(...J)}function gH(J,Q,W){return new Promise(function($,Z){function H(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(H,W);break;default:$()}}setTimeout(H,W)})}var pH={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class e6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let W=this._listeners;if(W[J]===void 0)W[J]=[];if(W[J].indexOf(Q)===-1)W[J].push(Q)}hasEventListener(J,Q){let W=this._listeners;if(W===void 0)return!1;return W[J]!==void 0&&W[J].indexOf(Q)!==-1}removeEventListener(J,Q){let W=this._listeners;if(W===void 0)return;let $=W[J];if($!==void 0){let Z=$.indexOf(Q);if(Z!==-1)$.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let W=Q[J.type];if(W!==void 0){J.target=this;let $=W.slice(0);for(let Z=0,H=$.length;Z<H;Z++)$[Z].call(this,J);J.target=null}}}var t1=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],t$=1234567,j7=Math.PI/180,W8=180/Math.PI;function J9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,W=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(t1[J&255]+t1[J>>8&255]+t1[J>>16&255]+t1[J>>24&255]+"-"+t1[Q&255]+t1[Q>>8&255]+"-"+t1[Q>>16&15|64]+t1[Q>>24&255]+"-"+t1[W&63|128]+t1[W>>8&255]+"-"+t1[W>>16&255]+t1[W>>24&255]+t1[$&255]+t1[$>>8&255]+t1[$>>16&255]+t1[$>>24&255]).toLowerCase()}function i0(J,Q,W){return Math.max(Q,Math.min(W,J))}function VW(J,Q){return(J%Q+Q)%Q}function aY(J,Q,W,$,Z){return $+(J-Q)*(Z-$)/(W-Q)}function rY(J,Q,W){if(J!==Q)return(W-J)/(Q-J);else return 0}function h7(J,Q,W){return(1-W)*J+W*Q}function tY(J,Q,W,$){return h7(J,Q,1-Math.exp(-W*$))}function eY(J,Q=1){return Q-Math.abs(VW(J,Q*2)-Q)}function JX(J,Q,W){if(J<=Q)return 0;if(J>=W)return 1;return J=(J-Q)/(W-Q),J*J*(3-2*J)}function QX(J,Q,W){if(J<=Q)return 0;if(J>=W)return 1;return J=(J-Q)/(W-Q),J*J*J*(J*(J*6-15)+10)}function WX(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function $X(J,Q){return J+Math.random()*(Q-J)}function ZX(J){return J*(0.5-Math.random())}function HX(J){if(J!==void 0)t$=J;let Q=t$+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function KX(J){return J*j7}function YX(J){return J*W8}function XX(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function UX(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function DW(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function GX(J,Q,W,$,Z){let{cos:H,sin:K}=Math,Y=H(W/2),X=K(W/2),U=H((Q+$)/2),G=K((Q+$)/2),N=H((Q-$)/2),E=K((Q-$)/2),q=H(($-Q)/2),R=K(($-Q)/2);switch(Z){case"XYX":J.set(Y*G,X*N,X*E,Y*U);break;case"YZY":J.set(X*E,Y*G,X*N,Y*U);break;case"ZXZ":J.set(X*N,X*E,Y*G,Y*U);break;case"XZX":J.set(Y*G,X*R,X*q,Y*U);break;case"YXY":J.set(X*q,Y*G,X*R,Y*U);break;case"ZYZ":J.set(X*R,X*q,Y*G,Y*U);break;default:w0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function $J(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function BW(J,Q){if(Q.constructor===Float32Array)return J;let W=$J(Q);if(W===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/W,-1)}function zW(J,Q){if(Q.constructor===Float32Array)return J;let W=$J(Q);if(W===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*W)}var X6={DEG2RAD:j7,RAD2DEG:W8,generateUUID:J9,clamp:i0,euclideanModulo:VW,mapLinear:aY,inverseLerp:rY,lerp:h7,damp:tY,pingpong:eY,smoothstep:JX,smootherstep:QX,randInt:WX,randFloat:$X,randFloatSpread:ZX,seededRandom:HX,degToRad:KX,radToDeg:YX,isPowerOfTwo:XX,ceilPowerOfTwo:UX,floorPowerOfTwo:DW,setQuaternionFromProperEuler:GX,normalize:zW,denormalize:BW};class L0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,W=this.y,$=J.elements;return this.x=$[0]*Q+$[3]*W+$[6],this.y=$[1]*Q+$[4]*W+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=i0(this.x,J.x,Q.x),this.y=i0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=i0(this.x,J,Q),this.y=i0(this.y,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(i0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let W=this.dot(J)/Q;return Math.acos(i0(W,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,W=this.y-J.y;return Q*Q+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let W=Math.cos(Q),$=Math.sin(Q),Z=this.x-J.x,H=this.y-J.y;return this.x=Z*W-H*$+J.x,this.y=Z*$+H*W+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class M1{constructor(J=0,Q=0,W=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=W,this._w=$}static slerpFlat(J,Q,W,$,Z,H,K){let Y=W[$+0],X=W[$+1],U=W[$+2],G=W[$+3],N=Z[H+0],E=Z[H+1],q=Z[H+2],R=Z[H+3];if(G!==R||Y!==N||X!==E||U!==q){let M=Y*N+X*E+U*q+G*R;if(M<0)N=-N,E=-E,q=-q,R=-R,M=-M;let F=1-K;if(M<0.9995){let O=Math.acos(M),k=Math.sin(O);F=Math.sin(F*O)/k,K=Math.sin(K*O)/k,Y=Y*F+N*K,X=X*F+E*K,U=U*F+q*K,G=G*F+R*K}else{Y=Y*F+N*K,X=X*F+E*K,U=U*F+q*K,G=G*F+R*K;let O=1/Math.sqrt(Y*Y+X*X+U*U+G*G);Y*=O,X*=O,U*=O,G*=O}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,W,$,Z,H){let K=W[$],Y=W[$+1],X=W[$+2],U=W[$+3],G=Z[H],N=Z[H+1],E=Z[H+2],q=Z[H+3];return J[Q]=K*q+U*G+Y*E-X*N,J[Q+1]=Y*q+U*N+X*G-K*E,J[Q+2]=X*q+U*E+K*N-Y*G,J[Q+3]=U*q-K*G-Y*N-X*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,W,$){return this._x=J,this._y=Q,this._z=W,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:W,_y:$,_z:Z,_order:H}=J,K=Math.cos,Y=Math.sin,X=K(W/2),U=K($/2),G=K(Z/2),N=Y(W/2),E=Y($/2),q=Y(Z/2);switch(H){case"XYZ":this._x=N*U*G+X*E*q,this._y=X*E*G-N*U*q,this._z=X*U*q+N*E*G,this._w=X*U*G-N*E*q;break;case"YXZ":this._x=N*U*G+X*E*q,this._y=X*E*G-N*U*q,this._z=X*U*q-N*E*G,this._w=X*U*G+N*E*q;break;case"ZXY":this._x=N*U*G-X*E*q,this._y=X*E*G+N*U*q,this._z=X*U*q+N*E*G,this._w=X*U*G-N*E*q;break;case"ZYX":this._x=N*U*G-X*E*q,this._y=X*E*G+N*U*q,this._z=X*U*q-N*E*G,this._w=X*U*G+N*E*q;break;case"YZX":this._x=N*U*G+X*E*q,this._y=X*E*G+N*U*q,this._z=X*U*q-N*E*G,this._w=X*U*G-N*E*q;break;case"XZY":this._x=N*U*G-X*E*q,this._y=X*E*G-N*U*q,this._z=X*U*q+N*E*G,this._w=X*U*G+N*E*q;break;default:w0("Quaternion: .setFromEuler() encountered an unknown order: "+H)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let W=Q/2,$=Math.sin(W);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(W),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,W=Q[0],$=Q[4],Z=Q[8],H=Q[1],K=Q[5],Y=Q[9],X=Q[2],U=Q[6],G=Q[10],N=W+K+G;if(N>0){let E=0.5/Math.sqrt(N+1);this._w=0.25/E,this._x=(U-Y)*E,this._y=(Z-X)*E,this._z=(H-$)*E}else if(W>K&&W>G){let E=2*Math.sqrt(1+W-K-G);this._w=(U-Y)/E,this._x=0.25*E,this._y=($+H)/E,this._z=(Z+X)/E}else if(K>G){let E=2*Math.sqrt(1+K-W-G);this._w=(Z-X)/E,this._x=($+H)/E,this._y=0.25*E,this._z=(Y+U)/E}else{let E=2*Math.sqrt(1+G-W-K);this._w=(H-$)/E,this._x=(Z+X)/E,this._y=(Y+U)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let W=J.dot(Q)+1;if(W<0.00000001)if(W=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=W;else this._x=0,this._y=-J.z,this._z=J.y,this._w=W;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=W;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(i0(this.dot(J),-1,1)))}rotateTowards(J,Q){let W=this.angleTo(J);if(W===0)return this;let $=Math.min(1,Q/W);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:W,_y:$,_z:Z,_w:H}=J,K=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=W*U+H*K+$*X-Z*Y,this._y=$*U+H*Y+Z*K-W*X,this._z=Z*U+H*X+W*Y-$*K,this._w=H*U-W*K-$*Y-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:W,_y:$,_z:Z,_w:H}=J,K=this.dot(J);if(K<0)W=-W,$=-$,Z=-Z,H=-H,K=-K;let Y=1-Q;if(K<0.9995){let X=Math.acos(K),U=Math.sin(X);Y=Math.sin(Y*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*Y+W*Q,this._y=this._y*Y+$*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+H*Q,this._onChangeCallback()}else this._x=this._x*Y+W*Q,this._y=this._y*Y+$*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+H*Q,this.normalize();return this}slerpQuaternions(J,Q,W){return this.copy(J).slerp(Q,W)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),W=Math.random(),$=Math.sqrt(1-W),Z=Math.sqrt(W);return this.set($*Math.sin(J),$*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,W=0){this.x=J,this.y=Q,this.z=W}set(J,Q,W){if(W===void 0)W=this.z;return this.x=J,this.y=Q,this.z=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(e$.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(e$.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*W+Z[6]*$,this.y=Z[1]*Q+Z[4]*W+Z[7]*$,this.z=Z[2]*Q+Z[5]*W+Z[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements,H=1/(Z[3]*Q+Z[7]*W+Z[11]*$+Z[15]);return this.x=(Z[0]*Q+Z[4]*W+Z[8]*$+Z[12])*H,this.y=(Z[1]*Q+Z[5]*W+Z[9]*$+Z[13])*H,this.z=(Z[2]*Q+Z[6]*W+Z[10]*$+Z[14])*H,this}applyQuaternion(J){let Q=this.x,W=this.y,$=this.z,Z=J.x,H=J.y,K=J.z,Y=J.w,X=2*(H*$-K*W),U=2*(K*Q-Z*$),G=2*(Z*W-H*Q);return this.x=Q+Y*X+H*G-K*U,this.y=W+Y*U+K*X-Z*G,this.z=$+Y*G+Z*U-H*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*W+Z[8]*$,this.y=Z[1]*Q+Z[5]*W+Z[9]*$,this.z=Z[2]*Q+Z[6]*W+Z[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=i0(this.x,J.x,Q.x),this.y=i0(this.y,J.y,Q.y),this.z=i0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=i0(this.x,J,Q),this.y=i0(this.y,J,Q),this.z=i0(this.z,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(i0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this.z=J.z+(Q.z-J.z)*W,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:W,y:$,z:Z}=J,H=Q.x,K=Q.y,Y=Q.z;return this.x=$*Y-Z*K,this.y=Z*H-W*Y,this.z=W*K-$*H,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let W=J.dot(this)/Q;return this.copy(J).multiplyScalar(W)}projectOnPlane(J){return mJ.copy(this).projectOnVector(J),this.sub(mJ)}reflect(J){return this.sub(mJ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let W=this.dot(J)/Q;return Math.acos(i0(W,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,W=this.y-J.y,$=this.z-J.z;return Q*Q+W*W+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,W){let $=Math.sin(Q)*J;return this.x=$*Math.sin(W),this.y=Math.cos(Q)*J,this.z=$*Math.cos(W),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,W){return this.x=J*Math.sin(Q),this.y=W,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),W=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=W,this.z=$,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,W=Math.sqrt(1-Q*Q);return this.x=W*Math.cos(J),this.y=Q,this.z=W*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var mJ=new A,e$=new M1;class p0{static{this.prototype.isMatrix3=!0}constructor(J,Q,W,$,Z,H,K,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,W,$,Z,H,K,Y,X)}set(J,Q,W,$,Z,H,K,Y,X){let U=this.elements;return U[0]=J,U[1]=$,U[2]=K,U[3]=Q,U[4]=Z,U[5]=Y,U[6]=W,U[7]=H,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,W=J.elements;return Q[0]=W[0],Q[1]=W[1],Q[2]=W[2],Q[3]=W[3],Q[4]=W[4],Q[5]=W[5],Q[6]=W[6],Q[7]=W[7],Q[8]=W[8],this}extractBasis(J,Q,W){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),W.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let W=J.elements,$=Q.elements,Z=this.elements,H=W[0],K=W[3],Y=W[6],X=W[1],U=W[4],G=W[7],N=W[2],E=W[5],q=W[8],R=$[0],M=$[3],F=$[6],O=$[1],k=$[4],_=$[7],B=$[2],C=$[5],P=$[8];return Z[0]=H*R+K*O+Y*B,Z[3]=H*M+K*k+Y*C,Z[6]=H*F+K*_+Y*P,Z[1]=X*R+U*O+G*B,Z[4]=X*M+U*k+G*C,Z[7]=X*F+U*_+G*P,Z[2]=N*R+E*O+q*B,Z[5]=N*M+E*k+q*C,Z[8]=N*F+E*_+q*P,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],H=J[4],K=J[5],Y=J[6],X=J[7],U=J[8];return Q*H*U-Q*K*X-W*Z*U+W*K*Y+$*Z*X-$*H*Y}invert(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],H=J[4],K=J[5],Y=J[6],X=J[7],U=J[8],G=U*H-K*X,N=K*Y-U*Z,E=X*Z-H*Y,q=Q*G+W*N+$*E;if(q===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/q;return J[0]=G*R,J[1]=($*X-U*W)*R,J[2]=(K*W-$*H)*R,J[3]=N*R,J[4]=(U*Q-$*Y)*R,J[5]=($*Z-K*Q)*R,J[6]=E*R,J[7]=(W*Y-X*Q)*R,J[8]=(H*Q-W*Z)*R,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,W,$,Z,H,K){let Y=Math.cos(Z),X=Math.sin(Z);return this.set(W*Y,W*X,-W*(Y*H+X*K)+H+J,-$*X,$*Y,-$*(-X*H+Y*K)+K+Q,0,0,1),this}scale(J,Q){return Q8("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dJ.makeScale(J,Q)),this}rotate(J){return Q8("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dJ.makeRotation(-J)),this}translate(J,Q){return Q8("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dJ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,-W,0,W,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,W=J.elements;for(let $=0;$<9;$++)if(Q[$]!==W[$])return!1;return!0}fromArray(J,Q=0){for(let W=0;W<9;W++)this.elements[W]=J[W+Q];return this}toArray(J=[],Q=0){let W=this.elements;return J[Q]=W[0],J[Q+1]=W[1],J[Q+2]=W[2],J[Q+3]=W[3],J[Q+4]=W[4],J[Q+5]=W[5],J[Q+6]=W[6],J[Q+7]=W[7],J[Q+8]=W[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var dJ=new p0,JZ=new p0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),QZ=new p0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function EX(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,H,K){if(this.enabled===!1||H===K||!H||!K)return Z;if(this.spaces[H].transfer==="srgb")Z.r=M9(Z.r),Z.g=M9(Z.g),Z.b=M9(Z.b);if(this.spaces[H].primaries!==this.spaces[K].primaries)Z.applyMatrix3(this.spaces[H].toXYZ),Z.applyMatrix3(this.spaces[K].fromXYZ);if(this.spaces[K].transfer==="srgb")Z.r=p8(Z.r),Z.g=p8(Z.g),Z.b=p8(Z.b);return Z},workingToColorSpace:function(Z,H){return this.convert(Z,this.workingColorSpace,H)},colorSpaceToWorking:function(Z,H){return this.convert(Z,H,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,H=this.workingColorSpace){return Z.fromArray(this.spaces[H].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,H,K){return Z.copy(this.spaces[K].fromXYZ).multiply(this.spaces[H].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],W=[0.2126,0.7152,0.0722],$=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:$,transfer:"linear",toXYZ:JZ,fromXYZ:QZ,luminanceCoefficients:W,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:$,transfer:"srgb",toXYZ:JZ,fromXYZ:QZ,luminanceCoefficients:W,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var s0=EX();function M9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function p8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var B8;class _W{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let W;if(J instanceof HTMLCanvasElement)W=J;else{if(B8===void 0)B8=l8("canvas");B8.width=J.width,B8.height=J.height;let $=B8.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);W=B8}return W.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=l8("canvas");Q.width=J.width,Q.height=J.height;let W=Q.getContext("2d");W.drawImage(J,0,0,J.width,J.height);let $=W.getImageData(0,0,J.width,J.height),Z=$.data;for(let H=0;H<Z.length;H++)Z[H]=M9(Z[H]/255)*255;return W.putImageData($,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let W=0;W<Q.length;W++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[W]=Math.floor(M9(Q[W]/255)*255);else Q[W]=M9(Q[W]);return{data:Q,width:J.width,height:J.height}}else return w0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var NX=0;class m7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:NX++}),this.uuid=J9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let W={uuid:this.uuid,url:""},$=this.data;if($!==null){let Z;if(Array.isArray($)){Z=[];for(let H=0,K=$.length;H<K;H++)if($[H].isDataTexture)Z.push(uJ($[H].image));else Z.push(uJ($[H]))}else Z=uJ($);W.url=Z}if(!Q)J.images[this.uuid]=W;return W}}function uJ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return _W.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return w0("Texture: Unable to serialize Texture."),{}}var qX=0,cJ=new A;class D1 extends e6{constructor(J=D1.DEFAULT_IMAGE,Q=D1.DEFAULT_MAPPING,W=1001,$=1001,Z=1006,H=1008,K=1023,Y=1009,X=D1.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:qX++}),this.uuid=J9(),this.name="",this.source=new m7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=W,this.wrapT=$,this.magFilter=Z,this.minFilter=H,this.anisotropy=X,this.format=K,this.internalFormat=null,this.type=Y,this.offset=new L0(0,0),this.repeat=new L0(1,1),this.center=new L0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new p0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cJ).x}get height(){return this.source.getSize(cJ).y}get depth(){return this.source.getSize(cJ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let W=J[Q];if(W===void 0){w0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){w0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if($&&W&&($.isVector2&&W.isVector2))$.copy(W);else if($&&W&&($.isVector3&&W.isVector3))$.copy(W);else if($&&W&&($.isMatrix3&&W.isMatrix3))$.copy(W);else this[Q]=W}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let W={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)W.userData=this.userData;if(!Q)J.textures[this.uuid]=W;return W}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}D1.DEFAULT_IMAGE=null;D1.DEFAULT_MAPPING=300;D1.DEFAULT_ANISOTROPY=1;class X1{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,W=0,$=1){this.x=J,this.y=Q,this.z=W,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,W,$){return this.x=J,this.y=Q,this.z=W,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,W=this.y,$=this.z,Z=this.w,H=J.elements;return this.x=H[0]*Q+H[4]*W+H[8]*$+H[12]*Z,this.y=H[1]*Q+H[5]*W+H[9]*$+H[13]*Z,this.z=H[2]*Q+H[6]*W+H[10]*$+H[14]*Z,this.w=H[3]*Q+H[7]*W+H[11]*$+H[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,W,$,Z,H=0.01,K=0.1,Y=J.elements,X=Y[0],U=Y[4],G=Y[8],N=Y[1],E=Y[5],q=Y[9],R=Y[2],M=Y[6],F=Y[10];if(Math.abs(U-N)<0.01&&Math.abs(G-R)<0.01&&Math.abs(q-M)<0.01){if(Math.abs(U+N)<0.1&&Math.abs(G+R)<0.1&&Math.abs(q+M)<0.1&&Math.abs(X+E+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let k=(X+1)/2,_=(E+1)/2,B=(F+1)/2,C=(U+N)/4,P=(G+R)/4,L=(q+M)/4;if(k>_&&k>B)if(k<0.01)W=0,$=0.707106781,Z=0.707106781;else W=Math.sqrt(k),$=C/W,Z=P/W;else if(_>B)if(_<0.01)W=0.707106781,$=0,Z=0.707106781;else $=Math.sqrt(_),W=C/$,Z=L/$;else if(B<0.01)W=0.707106781,$=0.707106781,Z=0;else Z=Math.sqrt(B),W=P/Z,$=L/Z;return this.set(W,$,Z,Q),this}let O=Math.sqrt((M-q)*(M-q)+(G-R)*(G-R)+(N-U)*(N-U));if(Math.abs(O)<0.001)O=1;return this.x=(M-q)/O,this.y=(G-R)/O,this.z=(N-U)/O,this.w=Math.acos((X+E+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=i0(this.x,J.x,Q.x),this.y=i0(this.y,J.y,Q.y),this.z=i0(this.z,J.z,Q.z),this.w=i0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=i0(this.x,J,Q),this.y=i0(this.y,J,Q),this.z=i0(this.z,J,Q),this.w=i0(this.w,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(i0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this.z=J.z+(Q.z-J.z)*W,this.w=J.w+(Q.w-J.w)*W,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class CW extends e6{constructor(J=1,Q=1,W={}){super();W=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},W),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=W.depth,this.scissor=new X1(0,0,J,Q),this.scissorTest=!1,this.viewport=new X1(0,0,J,Q),this.textures=[];let $=W.count;for(let Z=0;Z<$;Z++)this.textures[Z]=new D1({width:J,height:Q,depth:W.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions(W),this.depthBuffer=W.depthBuffer,this.stencilBuffer=W.stencilBuffer,this.resolveColorBuffer=W.resolveColorBuffer,this.resolveDepthBuffer=W.resolveDepthBuffer,this.resolveStencilBuffer=W.resolveStencilBuffer,this.storeMultisampledColorBuffer=W.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=W.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=W.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=W.depthTexture,this.samples=W.samples,this.multiview=W.multiview,this.useArrayDepthTexture=W.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let W=0;W<this.textures.length;W++)this.textures[W].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,W=1){if(this.width!==J||this.height!==Q||this.depth!==W){this.width=J,this.height=Q,this.depth=W;for(let $=0,Z=this.textures.length;$<Z;$++)if(this.textures[$].image.width=J,this.textures[$].image.height=Q,this.textures[$].image.depth=W,this.textures[$].isData3DTexture!==!0)this.textures[$].isArrayTexture=this.textures[$].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,W=J.textures.length;Q<W;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let $=Object.assign({},J.textures[Q].image);this.textures[Q].source=new m7($)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class T6 extends CW{constructor(J=1,Q=1,W={}){super(J,Q,W);this.isWebGLRenderTarget=!0}}class ZJ extends D1{constructor(J=null,Q=1,W=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:W,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class wW extends D1{constructor(J=null,Q=1,W=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:W,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class g0{static{this.prototype.isMatrix4=!0}constructor(J,Q,W,$,Z,H,K,Y,X,U,G,N,E,q,R,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,W,$,Z,H,K,Y,X,U,G,N,E,q,R,M)}set(J,Q,W,$,Z,H,K,Y,X,U,G,N,E,q,R,M){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=W,F[12]=$,F[1]=Z,F[5]=H,F[9]=K,F[13]=Y,F[2]=X,F[6]=U,F[10]=G,F[14]=N,F[3]=E,F[7]=q,F[11]=R,F[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new g0().fromArray(this.elements)}copy(J){let Q=this.elements,W=J.elements;return Q[0]=W[0],Q[1]=W[1],Q[2]=W[2],Q[3]=W[3],Q[4]=W[4],Q[5]=W[5],Q[6]=W[6],Q[7]=W[7],Q[8]=W[8],Q[9]=W[9],Q[10]=W[10],Q[11]=W[11],Q[12]=W[12],Q[13]=W[13],Q[14]=W[14],Q[15]=W[15],this}copyPosition(J){let Q=this.elements,W=J.elements;return Q[12]=W[12],Q[13]=W[13],Q[14]=W[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,W){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),W.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),W.setFromMatrixColumn(this,2),this}makeBasis(J,Q,W){return this.set(J.x,Q.x,W.x,0,J.y,Q.y,W.y,0,J.z,Q.z,W.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,W=J.elements,$=1/z8.setFromMatrixColumn(J,0).length(),Z=1/z8.setFromMatrixColumn(J,1).length(),H=1/z8.setFromMatrixColumn(J,2).length();return Q[0]=W[0]*$,Q[1]=W[1]*$,Q[2]=W[2]*$,Q[3]=0,Q[4]=W[4]*Z,Q[5]=W[5]*Z,Q[6]=W[6]*Z,Q[7]=0,Q[8]=W[8]*H,Q[9]=W[9]*H,Q[10]=W[10]*H,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,W=J.x,$=J.y,Z=J.z,H=Math.cos(W),K=Math.sin(W),Y=Math.cos($),X=Math.sin($),U=Math.cos(Z),G=Math.sin(Z);if(J.order==="XYZ"){let N=H*U,E=H*G,q=K*U,R=K*G;Q[0]=Y*U,Q[4]=-Y*G,Q[8]=X,Q[1]=E+q*X,Q[5]=N-R*X,Q[9]=-K*Y,Q[2]=R-N*X,Q[6]=q+E*X,Q[10]=H*Y}else if(J.order==="YXZ"){let N=Y*U,E=Y*G,q=X*U,R=X*G;Q[0]=N+R*K,Q[4]=q*K-E,Q[8]=H*X,Q[1]=H*G,Q[5]=H*U,Q[9]=-K,Q[2]=E*K-q,Q[6]=R+N*K,Q[10]=H*Y}else if(J.order==="ZXY"){let N=Y*U,E=Y*G,q=X*U,R=X*G;Q[0]=N-R*K,Q[4]=-H*G,Q[8]=q+E*K,Q[1]=E+q*K,Q[5]=H*U,Q[9]=R-N*K,Q[2]=-H*X,Q[6]=K,Q[10]=H*Y}else if(J.order==="ZYX"){let N=H*U,E=H*G,q=K*U,R=K*G;Q[0]=Y*U,Q[4]=q*X-E,Q[8]=N*X+R,Q[1]=Y*G,Q[5]=R*X+N,Q[9]=E*X-q,Q[2]=-X,Q[6]=K*Y,Q[10]=H*Y}else if(J.order==="YZX"){let N=H*Y,E=H*X,q=K*Y,R=K*X;Q[0]=Y*U,Q[4]=R-N*G,Q[8]=q*G+E,Q[1]=G,Q[5]=H*U,Q[9]=-K*U,Q[2]=-X*U,Q[6]=E*G+q,Q[10]=N-R*G}else if(J.order==="XZY"){let N=H*Y,E=H*X,q=K*Y,R=K*X;Q[0]=Y*U,Q[4]=-G,Q[8]=X*U,Q[1]=N*G+R,Q[5]=H*U,Q[9]=E*G-q,Q[2]=q*G-E,Q[6]=K*U,Q[10]=R*G+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(FX,J,RX)}lookAt(J,Q,W){let $=this.elements;if(L6.subVectors(J,Q),L6.lengthSq()===0)L6.z=1;if(L6.normalize(),w9.crossVectors(W,L6),w9.lengthSq()===0){if(Math.abs(W.z)===1)L6.x+=0.0001;else L6.z+=0.0001;L6.normalize(),w9.crossVectors(W,L6)}return w9.normalize(),M5.crossVectors(L6,w9),$[0]=w9.x,$[4]=M5.x,$[8]=L6.x,$[1]=w9.y,$[5]=M5.y,$[9]=L6.y,$[2]=w9.z,$[6]=M5.z,$[10]=L6.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let W=J.elements,$=Q.elements,Z=this.elements,H=W[0],K=W[4],Y=W[8],X=W[12],U=W[1],G=W[5],N=W[9],E=W[13],q=W[2],R=W[6],M=W[10],F=W[14],O=W[3],k=W[7],_=W[11],B=W[15],C=$[0],P=$[4],L=$[8],z=$[12],h=$[1],p=$[5],j=$[9],g=$[13],r=$[2],I=$[6],c=$[10],t=$[14],x=$[3],Y0=$[7],u=$[11],J0=$[15];return Z[0]=H*C+K*h+Y*r+X*x,Z[4]=H*P+K*p+Y*I+X*Y0,Z[8]=H*L+K*j+Y*c+X*u,Z[12]=H*z+K*g+Y*t+X*J0,Z[1]=U*C+G*h+N*r+E*x,Z[5]=U*P+G*p+N*I+E*Y0,Z[9]=U*L+G*j+N*c+E*u,Z[13]=U*z+G*g+N*t+E*J0,Z[2]=q*C+R*h+M*r+F*x,Z[6]=q*P+R*p+M*I+F*Y0,Z[10]=q*L+R*j+M*c+F*u,Z[14]=q*z+R*g+M*t+F*J0,Z[3]=O*C+k*h+_*r+B*x,Z[7]=O*P+k*p+_*I+B*Y0,Z[11]=O*L+k*j+_*c+B*u,Z[15]=O*z+k*g+_*t+B*J0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],W=J[4],$=J[8],Z=J[12],H=J[1],K=J[5],Y=J[9],X=J[13],U=J[2],G=J[6],N=J[10],E=J[14],q=J[3],R=J[7],M=J[11],F=J[15],O=Y*E-X*N,k=K*E-X*G,_=K*N-Y*G,B=H*E-X*U,C=H*N-Y*U,P=H*G-K*U;return Q*(R*O-M*k+F*_)-W*(q*O-M*B+F*C)+$*(q*k-R*B+F*P)-Z*(q*_-R*C+M*P)}determinantAffine(){let J=this.elements,Q=J[0],W=J[4],$=J[8],Z=J[1],H=J[5],K=J[9],Y=J[2],X=J[6],U=J[10];return Q*(H*U-K*X)-W*(Z*U-K*Y)+$*(Z*X-H*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,W){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Q,$[14]=W;return this}invert(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],H=J[4],K=J[5],Y=J[6],X=J[7],U=J[8],G=J[9],N=J[10],E=J[11],q=J[12],R=J[13],M=J[14],F=J[15],O=Q*K-W*H,k=Q*Y-$*H,_=Q*X-Z*H,B=W*Y-$*K,C=W*X-Z*K,P=$*X-Z*Y,L=U*R-G*q,z=U*M-N*q,h=U*F-E*q,p=G*M-N*R,j=G*F-E*R,g=N*F-E*M,r=O*g-k*j+_*p+B*h-C*z+P*L;if(r===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/r;return J[0]=(K*g-Y*j+X*p)*I,J[1]=($*j-W*g-Z*p)*I,J[2]=(R*P-M*C+F*B)*I,J[3]=(N*C-G*P-E*B)*I,J[4]=(Y*h-H*g-X*z)*I,J[5]=(Q*g-$*h+Z*z)*I,J[6]=(M*_-q*P-F*k)*I,J[7]=(U*P-N*_+E*k)*I,J[8]=(H*j-K*h+X*L)*I,J[9]=(W*h-Q*j-Z*L)*I,J[10]=(q*C-R*_+F*O)*I,J[11]=(G*_-U*C-E*O)*I,J[12]=(K*z-H*p-Y*L)*I,J[13]=(Q*p-W*z+$*L)*I,J[14]=(R*k-q*B-M*O)*I,J[15]=(U*B-G*k+N*O)*I,this}scale(J){let Q=this.elements,W=J.x,$=J.y,Z=J.z;return Q[0]*=W,Q[4]*=$,Q[8]*=Z,Q[1]*=W,Q[5]*=$,Q[9]*=Z,Q[2]*=W,Q[6]*=$,Q[10]*=Z,Q[3]*=W,Q[7]*=$,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],W=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,W,$))}makeTranslation(J,Q,W){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,W,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(1,0,0,0,0,Q,-W,0,0,W,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,0,W,0,0,1,0,0,-W,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,-W,0,0,W,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let W=Math.cos(Q),$=Math.sin(Q),Z=1-W,H=J.x,K=J.y,Y=J.z,X=Z*H,U=Z*K;return this.set(X*H+W,X*K-$*Y,X*Y+$*K,0,X*K+$*Y,U*K+W,U*Y-$*H,0,X*Y-$*K,U*Y+$*H,Z*Y*Y+W,0,0,0,0,1),this}makeScale(J,Q,W){return this.set(J,0,0,0,0,Q,0,0,0,0,W,0,0,0,0,1),this}makeShear(J,Q,W,$,Z,H){return this.set(1,W,Z,0,J,1,H,0,Q,$,1,0,0,0,0,1),this}compose(J,Q,W){let $=this.elements,Z=Q._x,H=Q._y,K=Q._z,Y=Q._w,X=Z+Z,U=H+H,G=K+K,N=Z*X,E=Z*U,q=Z*G,R=H*U,M=H*G,F=K*G,O=Y*X,k=Y*U,_=Y*G,B=W.x,C=W.y,P=W.z;return $[0]=(1-(R+F))*B,$[1]=(E+_)*B,$[2]=(q-k)*B,$[3]=0,$[4]=(E-_)*C,$[5]=(1-(N+F))*C,$[6]=(M+O)*C,$[7]=0,$[8]=(q+k)*P,$[9]=(M-O)*P,$[10]=(1-(N+R))*P,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Q,W){let $=this.elements;J.x=$[12],J.y=$[13],J.z=$[14];let Z=this.determinantAffine();if(Z===0)return W.set(1,1,1),Q.identity(),this;let H=z8.set($[0],$[1],$[2]).length(),K=z8.set($[4],$[5],$[6]).length(),Y=z8.set($[8],$[9],$[10]).length();if(Z<0)H=-H;p6.copy(this);let X=1/H,U=1/K,G=1/Y;return p6.elements[0]*=X,p6.elements[1]*=X,p6.elements[2]*=X,p6.elements[4]*=U,p6.elements[5]*=U,p6.elements[6]*=U,p6.elements[8]*=G,p6.elements[9]*=G,p6.elements[10]*=G,Q.setFromRotationMatrix(p6),W.x=H,W.y=K,W.z=Y,this}makePerspective(J,Q,W,$,Z,H,K=2000,Y=!1){let X=this.elements,U=2*Z/(Q-J),G=2*Z/(W-$),N=(Q+J)/(Q-J),E=(W+$)/(W-$),q,R;if(Y)q=Z/(H-Z),R=H*Z/(H-Z);else if(K===2000)q=-(H+Z)/(H-Z),R=-2*H*Z/(H-Z);else if(K===2001)q=-H/(H-Z),R=-H*Z/(H-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+K);return X[0]=U,X[4]=0,X[8]=N,X[12]=0,X[1]=0,X[5]=G,X[9]=E,X[13]=0,X[2]=0,X[6]=0,X[10]=q,X[14]=R,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,W,$,Z,H,K=2000,Y=!1){let X=this.elements,U=2/(Q-J),G=2/(W-$),N=-(Q+J)/(Q-J),E=-(W+$)/(W-$),q,R;if(Y)q=1/(H-Z),R=H/(H-Z);else if(K===2000)q=-2/(H-Z),R=-(H+Z)/(H-Z);else if(K===2001)q=-1/(H-Z),R=-Z/(H-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+K);return X[0]=U,X[4]=0,X[8]=0,X[12]=N,X[1]=0,X[5]=G,X[9]=0,X[13]=E,X[2]=0,X[6]=0,X[10]=q,X[14]=R,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,W=J.elements;for(let $=0;$<16;$++)if(Q[$]!==W[$])return!1;return!0}fromArray(J,Q=0){for(let W=0;W<16;W++)this.elements[W]=J[W+Q];return this}toArray(J=[],Q=0){let W=this.elements;return J[Q]=W[0],J[Q+1]=W[1],J[Q+2]=W[2],J[Q+3]=W[3],J[Q+4]=W[4],J[Q+5]=W[5],J[Q+6]=W[6],J[Q+7]=W[7],J[Q+8]=W[8],J[Q+9]=W[9],J[Q+10]=W[10],J[Q+11]=W[11],J[Q+12]=W[12],J[Q+13]=W[13],J[Q+14]=W[14],J[Q+15]=W[15],J}}var z8=new A,p6=new g0,FX=new A(0,0,0),RX=new A(1,1,1),w9=new A,M5=new A,L6=new A,WZ=new g0,$Z=new M1;class K6{constructor(J=0,Q=0,W=0,$=K6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=W,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,W,$=this._order){return this._x=J,this._y=Q,this._z=W,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,W=!0){let $=J.elements,Z=$[0],H=$[4],K=$[8],Y=$[1],X=$[5],U=$[9],G=$[2],N=$[6],E=$[10];switch(Q){case"XYZ":if(this._y=Math.asin(i0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-U,E),this._z=Math.atan2(-H,Z);else this._x=Math.atan2(N,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-i0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(K,E),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-G,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(i0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-G,E),this._z=Math.atan2(-H,X);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-i0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(N,E),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-H,X);break;case"YZX":if(this._z=Math.asin(i0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-G,Z);else this._x=0,this._y=Math.atan2(K,E);break;case"XZY":if(this._z=Math.asin(-i0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(N,X),this._y=Math.atan2(K,Z);else this._x=Math.atan2(-U,E),this._y=0;break;default:w0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,W===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,W){return WZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(WZ,Q,W)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return $Z.setFromEuler(this),this.setFromQuaternion($Z,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}K6.DEFAULT_ORDER="XYZ";class d7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var OX=0,ZZ=new A,_8=new M1,E9=new g0,L5=new A,V7=new A,MX=new A,LX=new M1,HZ=new A(1,0,0),KZ=new A(0,1,0),YZ=new A(0,0,1),XZ={type:"added"},kX={type:"removed"},C8={type:"childadded",child:null},nJ={type:"childremoved",child:null};class E1 extends e6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:OX++}),this.uuid=J9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=E1.DEFAULT_UP.clone();let J=new A,Q=new K6,W=new M1,$=new A(1,1,1);function Z(){W.setFromEuler(Q,!1)}function H(){Q.setFromQuaternion(W,void 0,!1)}Q._onChange(Z),W._onChange(H),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:W},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new g0},normalMatrix:{value:new p0}}),this.matrix=new g0,this.matrixWorld=new g0,this.matrixAutoUpdate=E1.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=E1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new d7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return _8.setFromAxisAngle(J,Q),this.quaternion.multiply(_8),this}rotateOnWorldAxis(J,Q){return _8.setFromAxisAngle(J,Q),this.quaternion.premultiply(_8),this}rotateX(J){return this.rotateOnAxis(HZ,J)}rotateY(J){return this.rotateOnAxis(KZ,J)}rotateZ(J){return this.rotateOnAxis(YZ,J)}translateOnAxis(J,Q){return ZZ.copy(J).applyQuaternion(this.quaternion),this.position.add(ZZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(HZ,J)}translateY(J){return this.translateOnAxis(KZ,J)}translateZ(J){return this.translateOnAxis(YZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(E9.copy(this.matrixWorld).invert())}lookAt(J,Q,W){if(J.isVector3)L5.copy(J);else L5.set(J,Q,W);let $=this.parent;if(this.updateWorldMatrix(!0,!1),V7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)E9.lookAt(V7,L5,this.up);else E9.lookAt(L5,V7,this.up);if(this.quaternion.setFromRotationMatrix(E9),$)E9.extractRotation($.matrixWorld),_8.setFromRotationMatrix(E9),this.quaternion.premultiply(_8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return y0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(XZ),C8.child=J,this.dispatchEvent(C8),C8.child=null;else y0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let W=0;W<arguments.length;W++)this.remove(arguments[W]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(kX),nJ.child=J,this.dispatchEvent(nJ),nJ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),E9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),E9.multiply(J.parent.matrixWorld);return J.applyMatrix4(E9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(XZ),C8.child=J,this.dispatchEvent(C8),C8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let W=0,$=this.children.length;W<$;W++){let H=this.children[W].getObjectByProperty(J,Q);if(H!==void 0)return H}return}getObjectsByProperty(J,Q,W=[]){if(this[J]===Q)W.push(this);let $=this.children;for(let Z=0,H=$.length;Z<H;Z++)$[Z].getObjectsByProperty(J,Q,W);return W}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(V7,J,MX),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(V7,LX,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:W,z:$}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*W-Z[8]*$,Z[13]+=W-Z[1]*Q-Z[5]*W-Z[9]*$,Z[14]+=$-Z[2]*Q-Z[6]*W-Z[10]*$}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].updateMatrixWorld(J)}updateWorldMatrix(J,Q,W=!1){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||W){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,W=!0}if(Q===!0){let Z=this.children;for(let H=0,K=Z.length;H<K;H++)Z[H].updateWorldMatrix(!1,!0,W)}}toJSON(J){let Q=J===void 0||typeof J==="string",W={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},W.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,$.name=this.name,$.castShadow=this.castShadow,$.receiveShadow=this.receiveShadow,$.visible=this.visible,$.frustumCulled=this.frustumCulled,$.renderOrder=this.renderOrder,$.static=this.static,$.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.pivot!==null)$.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)$.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)$.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.geometryInfo=this._geometryInfo.map((K)=>({...K,boundingBox:K.boundingBox?K.boundingBox.toJSON():void 0,boundingSphere:K.boundingSphere?K.boundingSphere.toJSON():void 0})),$.instanceInfo=this._instanceInfo.map((K)=>({...K})),$.availableInstanceIds=this._availableInstanceIds.slice(),$.availableGeometryIds=this._availableGeometryIds.slice(),$.nextIndexStart=this._nextIndexStart,$.nextVertexStart=this._nextVertexStart,$.geometryCount=this._geometryCount,$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.matricesTexture=this._matricesTexture.toJSON(J),$.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)$.boundingBox=this.boundingBox.toJSON()}function Z(K,Y){if(K[Y.uuid]===void 0)K[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=Z(J.geometries,this.geometry);let K=this.geometry.parameters;if(K!==void 0&&K.shapes!==void 0){let Y=K.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let G=Y[X];Z(J.shapes,G)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let K=[];for(let Y=0,X=this.material.length;Y<X;Y++)K.push(Z(J.materials,this.material[Y]));$.material=K}else $.material=Z(J.materials,this.material);if(this.children.length>0){$.children=[];for(let K=0;K<this.children.length;K++)$.children.push(this.children[K].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let K=0;K<this.animations.length;K++){let Y=this.animations[K];$.animations.push(Z(J.animations,Y))}}if(Q){let K=H(J.geometries),Y=H(J.materials),X=H(J.textures),U=H(J.images),G=H(J.shapes),N=H(J.skeletons),E=H(J.animations),q=H(J.nodes);if(K.length>0)W.geometries=K;if(Y.length>0)W.materials=Y;if(X.length>0)W.textures=X;if(U.length>0)W.images=U;if(G.length>0)W.shapes=G;if(N.length>0)W.skeletons=N;if(E.length>0)W.animations=E;if(q.length>0)W.nodes=q}return W.object=$,W;function H(K){let Y=[];for(let X in K){let U=K[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let W=0;W<J.children.length;W++){let $=J.children[W];this.add($.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}E1.DEFAULT_UP=new A(0,1,0);E1.DEFAULT_MATRIX_AUTO_UPDATE=!0;E1.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class H6 extends E1{constructor(){super();this.isGroup=!0,this.type="Group"}}var VX={type:"move"};class u7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new H6,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new H6,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new H6,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let W of J.hand.values())this._getHandJoint(Q,W)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,W){let $=null,Z=null,H=null,K=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){H=!0;for(let R of J.hand.values()){let M=Q.getJointPose(R,W),F=this._getHandJoint(X,R);if(M!==null)F.matrix.fromArray(M.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=M.radius;F.visible=M!==null}let U=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],N=U.position.distanceTo(G.position),E=0.02,q=0.005;if(X.inputState.pinching&&N>E+q)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&N<=E-q)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,W),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(K!==null){if($=Q.getPose(J.targetRaySpace,W),$===null&&Z!==null)$=Z;if($!==null){if(K.matrix.fromArray($.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.matrixWorldNeedsUpdate=!0,$.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy($.linearVelocity);else K.hasLinearVelocity=!1;if($.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy($.angularVelocity);else K.hasAngularVelocity=!1;this.dispatchEvent(VX)}}}if(K!==null)K.visible=$!==null;if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=H!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let W=new H6;W.matrixAutoUpdate=!1,W.visible=!1,J.joints[Q.jointName]=W,J.add(W)}return J.joints[Q.jointName]}}var lH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},P9={h:0,s:0,l:0},k5={h:0,s:0,l:0};function sJ(J,Q,W){if(W<0)W+=1;if(W>1)W-=1;if(W<0.16666666666666666)return J+(Q-J)*6*W;if(W<0.5)return Q;if(W<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-W);return J}class S0{constructor(J,Q,W){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,W)}set(J,Q,W){if(Q===void 0&&W===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Q,W);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,s0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,W,$=s0.workingColorSpace){return this.r=J,this.g=Q,this.b=W,s0.colorSpaceToWorking(this,$),this}setHSL(J,Q,W,$=s0.workingColorSpace){if(J=VW(J,1),Q=i0(Q,0,1),W=i0(W,0,1),Q===0)this.r=this.g=this.b=W;else{let Z=W<=0.5?W*(1+Q):W+Q-W*Q,H=2*W-Z;this.r=sJ(H,Z,J+0.3333333333333333),this.g=sJ(H,Z,J),this.b=sJ(H,Z,J-0.3333333333333333)}return s0.colorSpaceToWorking(this,$),this}setStyle(J,Q="srgb"){function W(Z){if(Z===void 0)return;if(parseFloat(Z)<1)w0("Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,H=$[1],K=$[2];switch(H){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(K))return W(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(K))return W(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(K))return W(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:w0("Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=$[1],H=Z.length;if(H===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(H===6)return this.setHex(parseInt(Z,16),Q);else w0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let W=lH[J.toLowerCase()];if(W!==void 0)this.setHex(W,Q);else w0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=M9(J.r),this.g=M9(J.g),this.b=M9(J.b),this}copyLinearToSRGB(J){return this.r=p8(J.r),this.g=p8(J.g),this.b=p8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return s0.workingToColorSpace(e1.copy(this),J),Math.round(i0(e1.r*255,0,255))*65536+Math.round(i0(e1.g*255,0,255))*256+Math.round(i0(e1.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=s0.workingColorSpace){s0.workingToColorSpace(e1.copy(this),Q);let{r:W,g:$,b:Z}=e1,H=Math.max(W,$,Z),K=Math.min(W,$,Z),Y,X,U=(K+H)/2;if(K===H)Y=0,X=0;else{let G=H-K;switch(X=U<=0.5?G/(H+K):G/(2-H-K),H){case W:Y=($-Z)/G+($<Z?6:0);break;case $:Y=(Z-W)/G+2;break;case Z:Y=(W-$)/G+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=s0.workingColorSpace){return s0.workingToColorSpace(e1.copy(this),Q),J.r=e1.r,J.g=e1.g,J.b=e1.b,J}getStyle(J="srgb"){s0.workingToColorSpace(e1.copy(this),J);let{r:Q,g:W,b:$}=e1;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${W.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(W*255)},${Math.round($*255)})`}offsetHSL(J,Q,W){return this.getHSL(P9),this.setHSL(P9.h+J,P9.s+Q,P9.l+W)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,W){return this.r=J.r+(Q.r-J.r)*W,this.g=J.g+(Q.g-J.g)*W,this.b=J.b+(Q.b-J.b)*W,this}lerpHSL(J,Q){this.getHSL(P9),J.getHSL(k5);let W=h7(P9.h,k5.h,Q),$=h7(P9.s,k5.s,Q),Z=h7(P9.l,k5.l,Q);return this.setHSL(W,$,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,W=this.g,$=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*W+Z[6]*$,this.g=Z[1]*Q+Z[4]*W+Z[7]*$,this.b=Z[2]*Q+Z[5]*W+Z[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var e1=new S0;S0.NAMES=lH;class c7{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new S0(J),this.density=Q}clone(){return new c7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class HJ extends E1{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new K6,this.environmentIntensity=1,this.environmentRotation=new K6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var l6=new A,N9=new A,iJ=new A,q9=new A,w8=new A,P8=new A,UZ=new A,oJ=new A,aJ=new A,rJ=new A,tJ=new X1,eJ=new X1,JQ=new X1;class V6{constructor(J=new A,Q=new A,W=new A){this.a=J,this.b=Q,this.c=W}static getNormal(J,Q,W,$){$.subVectors(W,Q),l6.subVectors(J,Q),$.cross(l6);let Z=$.lengthSq();if(Z>0)return $.multiplyScalar(1/Math.sqrt(Z));return $.set(0,0,0)}static getBarycoord(J,Q,W,$,Z){l6.subVectors($,Q),N9.subVectors(W,Q),iJ.subVectors(J,Q);let H=l6.dot(l6),K=l6.dot(N9),Y=l6.dot(iJ),X=N9.dot(N9),U=N9.dot(iJ),G=H*X-K*K;if(G===0)return Z.set(0,0,0),null;let N=1/G,E=(X*Y-K*U)*N,q=(H*U-K*Y)*N;return Z.set(1-E-q,q,E)}static containsPoint(J,Q,W,$){if(this.getBarycoord(J,Q,W,$,q9)===null)return!1;return q9.x>=0&&q9.y>=0&&q9.x+q9.y<=1}static getInterpolation(J,Q,W,$,Z,H,K,Y){if(this.getBarycoord(J,Q,W,$,q9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,q9.x),Y.addScaledVector(H,q9.y),Y.addScaledVector(K,q9.z),Y}static getInterpolatedAttribute(J,Q,W,$,Z,H){return tJ.setScalar(0),eJ.setScalar(0),JQ.setScalar(0),tJ.fromBufferAttribute(J,Q),eJ.fromBufferAttribute(J,W),JQ.fromBufferAttribute(J,$),H.setScalar(0),H.addScaledVector(tJ,Z.x),H.addScaledVector(eJ,Z.y),H.addScaledVector(JQ,Z.z),H}static isFrontFacing(J,Q,W,$){return l6.subVectors(W,Q),N9.subVectors(J,Q),l6.cross(N9).dot($)<0}set(J,Q,W){return this.a.copy(J),this.b.copy(Q),this.c.copy(W),this}setFromPointsAndIndices(J,Q,W,$){return this.a.copy(J[Q]),this.b.copy(J[W]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Q,W,$){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,W),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return l6.subVectors(this.c,this.b),N9.subVectors(this.a,this.b),l6.cross(N9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return V6.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return V6.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,W,$,Z){return V6.getInterpolation(J,this.a,this.b,this.c,Q,W,$,Z)}containsPoint(J){return V6.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return V6.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let W=this.a,$=this.b,Z=this.c,H,K;w8.subVectors($,W),P8.subVectors(Z,W),oJ.subVectors(J,W);let Y=w8.dot(oJ),X=P8.dot(oJ);if(Y<=0&&X<=0)return Q.copy(W);aJ.subVectors(J,$);let U=w8.dot(aJ),G=P8.dot(aJ);if(U>=0&&G<=U)return Q.copy($);let N=Y*G-U*X;if(N<=0&&Y>=0&&U<=0&&Y-U>0)return H=Y/(Y-U),Q.copy(W).addScaledVector(w8,H);rJ.subVectors(J,Z);let E=w8.dot(rJ),q=P8.dot(rJ);if(q>=0&&E<=q)return Q.copy(Z);let R=E*X-Y*q;if(R<=0&&X>=0&&q<=0)return K=X/(X-q),Q.copy(W).addScaledVector(P8,K);let M=U*q-E*G;if(M<=0&&G-U>=0&&E-q>=0)return UZ.subVectors(Z,$),K=(G-U)/(G-U+(E-q)),Q.copy($).addScaledVector(UZ,K);let F=1/(M+R+N);return H=R*F,K=N*F,Q.copy(W).addScaledVector(w8,H).addScaledVector(P8,K)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class q6{constructor(J=new A(1/0,1/0,1/0),Q=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,W=J.length;Q<W;Q+=3)this.expandByPoint(m6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,W=J.count;Q<W;Q++)this.expandByPoint(m6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,W=J.length;Q<W;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let W=m6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(W),this.max.copy(J).add(W),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let W=J.geometry;if(W!==void 0){let Z=W.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let H=0,K=Z.count;H<K;H++){if(J.isMesh===!0)J.getVertexPosition(H,m6);else m6.fromBufferAttribute(Z,H);m6.applyMatrix4(J.matrixWorld),this.expandByPoint(m6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();V5.copy(J.boundingBox)}else{if(W.boundingBox===null)W.computeBoundingBox();V5.copy(W.boundingBox)}V5.applyMatrix4(J.matrixWorld),this.union(V5)}}let $=J.children;for(let Z=0,H=$.length;Z<H;Z++)this.expandByObject($[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,m6),m6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,W;if(J.normal.x>0)Q=J.normal.x*this.min.x,W=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,W=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,W+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,W+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,W+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,W+=J.normal.z*this.min.z;return Q<=-J.constant&&W>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(D7),D5.subVectors(this.max,D7),I8.subVectors(J.a,D7),A8.subVectors(J.b,D7),T8.subVectors(J.c,D7),I9.subVectors(A8,I8),A9.subVectors(T8,A8),r9.subVectors(I8,T8);let Q=[0,-I9.z,I9.y,0,-A9.z,A9.y,0,-r9.z,r9.y,I9.z,0,-I9.x,A9.z,0,-A9.x,r9.z,0,-r9.x,-I9.y,I9.x,0,-A9.y,A9.x,0,-r9.y,r9.x,0];if(!QQ(Q,I8,A8,T8,D5))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!QQ(Q,I8,A8,T8,D5))return!1;return B5.crossVectors(I9,A9),Q=[B5.x,B5.y,B5.z],QQ(Q,I8,A8,T8,D5)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,m6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(m6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return F9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),F9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),F9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),F9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),F9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),F9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),F9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),F9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(F9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var F9=[new A,new A,new A,new A,new A,new A,new A,new A],m6=new A,V5=new q6,I8=new A,A8=new A,T8=new A,I9=new A,A9=new A,r9=new A,D7=new A,D5=new A,B5=new A,t9=new A;function QQ(J,Q,W,$,Z){for(let H=0,K=J.length-3;H<=K;H+=3){t9.fromArray(J,H);let Y=Z.x*Math.abs(t9.x)+Z.y*Math.abs(t9.y)+Z.z*Math.abs(t9.z),X=Q.dot(t9),U=W.dot(t9),G=$.dot(t9);if(Math.max(-Math.max(X,U,G),Math.min(X,U,G))>Y)return!1}return!0}var T1=new A,z5=new L0,DX=0;class d1 extends e6{constructor(J,Q,W=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:DX++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=W,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?$J(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,W){J*=this.itemSize,W*=Q.itemSize;for(let $=0,Z=this.itemSize;$<Z;$++)this.array[J+$]=Q.array[W+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,W=this.count;Q<W;Q++)z5.fromBufferAttribute(this,Q),z5.applyMatrix3(J),this.setXY(Q,z5.x,z5.y);else if(this.itemSize===3)for(let Q=0,W=this.count;Q<W;Q++)T1.fromBufferAttribute(this,Q),T1.applyMatrix3(J),this.setXYZ(Q,T1.x,T1.y,T1.z);return this}applyMatrix4(J){for(let Q=0,W=this.count;Q<W;Q++)T1.fromBufferAttribute(this,Q),T1.applyMatrix4(J),this.setXYZ(Q,T1.x,T1.y,T1.z);return this}applyNormalMatrix(J){for(let Q=0,W=this.count;Q<W;Q++)T1.fromBufferAttribute(this,Q),T1.applyNormalMatrix(J),this.setXYZ(Q,T1.x,T1.y,T1.z);return this}transformDirection(J){for(let Q=0,W=this.count;Q<W;Q++)T1.fromBufferAttribute(this,Q),T1.transformDirection(J),this.setXYZ(Q,T1.x,T1.y,T1.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let W=this.array[J*this.itemSize+Q];if(this.normalized)W=this._denormalize(W);return W}setComponent(J,Q,W){if(this.normalized)W=this._normalize(W);return this.array[J*this.itemSize+Q]=W,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=W,this}setXYZ(J,Q,W,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=W,this.array[J+2]=$,this}setXYZW(J,Q,W,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=W,this.array[J+2]=$,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):BW(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):zW(J,this.array)}}class KJ extends d1{constructor(J,Q,W){super(new Uint16Array(J),Q,W)}}class YJ extends d1{constructor(J,Q,W){super(new Uint32Array(J),Q,W)}}class $1 extends d1{constructor(J,Q,W){super(new Float32Array(J),Q,W)}}var BX=new q6,B7=new A,WQ=new A;class B6{constructor(J=new A,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let W=this.center;if(Q!==void 0)W.copy(Q);else BX.setFromPoints(J).getCenter(W);let $=0;for(let Z=0,H=J.length;Z<H;Z++)$=Math.max($,W.distanceToSquared(J[Z]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let W=this.center.distanceToSquared(J);if(Q.copy(J),W>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;B7.subVectors(J,this.center);let Q=B7.lengthSq();if(Q>this.radius*this.radius){let W=Math.sqrt(Q),$=(W-this.radius)*0.5;this.center.addScaledVector(B7,$/W),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else WQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(B7.copy(J.center).add(WQ)),this.expandByPoint(B7.copy(J.center).sub(WQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var zX=0,I6=new g0,$Q=new E1,S8=new A,k6=new q6,z7=new q6,p1=new A;class L1 extends e6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zX++}),this.uuid=J9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((iY(J))?YJ:KJ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,W=0){this.groups.push({start:J,count:Q,materialIndex:W})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let W=this.attributes.normal;if(W!==void 0){let Z=new p0().getNormalMatrix(J);W.applyNormalMatrix(Z),W.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return I6.makeRotationFromQuaternion(J),this.applyMatrix4(I6),this}rotateX(J){return I6.makeRotationX(J),this.applyMatrix4(I6),this}rotateY(J){return I6.makeRotationY(J),this.applyMatrix4(I6),this}rotateZ(J){return I6.makeRotationZ(J),this.applyMatrix4(I6),this}translate(J,Q,W){return I6.makeTranslation(J,Q,W),this.applyMatrix4(I6),this}scale(J,Q,W){return I6.makeScale(J,Q,W),this.applyMatrix4(I6),this}lookAt(J){return $Q.lookAt(J),$Q.updateMatrix(),this.applyMatrix4($Q.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(S8).negate(),this.translate(S8.x,S8.y,S8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let W=[];for(let $=0,Z=J.length;$<Z;$++){let H=J[$];W.push(H.x,H.y,H.z||0)}this.setAttribute("position",new $1(W,3))}else{let W=Math.min(J.length,Q.count);for(let $=0;$<W;$++){let Z=J[$];Q.setXYZ($,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)w0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new q6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){y0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let W=0,$=Q.length;W<$;W++){let Z=Q[W];if(k6.setFromBufferAttribute(Z),this.morphTargetsRelative)p1.addVectors(this.boundingBox.min,k6.min),this.boundingBox.expandByPoint(p1),p1.addVectors(this.boundingBox.max,k6.max),this.boundingBox.expandByPoint(p1);else this.boundingBox.expandByPoint(k6.min),this.boundingBox.expandByPoint(k6.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))y0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new B6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){y0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(J){let W=this.boundingSphere.center;if(k6.setFromBufferAttribute(J),Q)for(let Z=0,H=Q.length;Z<H;Z++){let K=Q[Z];if(z7.setFromBufferAttribute(K),this.morphTargetsRelative)p1.addVectors(k6.min,z7.min),k6.expandByPoint(p1),p1.addVectors(k6.max,z7.max),k6.expandByPoint(p1);else k6.expandByPoint(z7.min),k6.expandByPoint(z7.max)}k6.getCenter(W);let $=0;for(let Z=0,H=J.count;Z<H;Z++)p1.fromBufferAttribute(J,Z),$=Math.max($,W.distanceToSquared(p1));if(Q)for(let Z=0,H=Q.length;Z<H;Z++){let K=Q[Z],Y=this.morphTargetsRelative;for(let X=0,U=K.count;X<U;X++){if(p1.fromBufferAttribute(K,X),Y)S8.fromBufferAttribute(J,X),p1.add(S8);$=Math.max($,W.distanceToSquared(p1))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))y0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){y0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:W,normal:$,uv:Z}=Q,H=this.getAttribute("tangent");if(H===void 0||H.count!==W.count)H=new d1(new Float32Array(4*W.count),4),this.setAttribute("tangent",H);let K=[],Y=[],X=new Uint8Array(W.count);for(let z=0;z<W.count;z++)K[z]=new A,Y[z]=new A;let U=new A,G=new A,N=new A,E=new L0,q=new L0,R=new L0,M=new A,F=new A;function O(z,h,p){X[z]=X[h]=X[p]=1,U.fromBufferAttribute(W,z),G.fromBufferAttribute(W,h),N.fromBufferAttribute(W,p),E.fromBufferAttribute(Z,z),q.fromBufferAttribute(Z,h),R.fromBufferAttribute(Z,p),G.sub(U),N.sub(U),q.sub(E),R.sub(E);let j=1/(q.x*R.y-R.x*q.y);if(!isFinite(j))return;M.copy(G).multiplyScalar(R.y).addScaledVector(N,-q.y).multiplyScalar(j),F.copy(N).multiplyScalar(q.x).addScaledVector(G,-R.x).multiplyScalar(j),K[z].add(M),K[h].add(M),K[p].add(M),Y[z].add(F),Y[h].add(F),Y[p].add(F)}let k=this.groups;if(k.length===0)k=[{start:0,count:J.count}];for(let z=0,h=k.length;z<h;++z){let p=k[z],j=p.start,g=p.count;for(let r=j,I=j+g;r<I;r+=3)O(J.getX(r+0),J.getX(r+1),J.getX(r+2))}let _=new A,B=new A,C=new A,P=new A;function L(z){C.fromBufferAttribute($,z),P.copy(C);let h=K[z];_.copy(h),_.sub(C.multiplyScalar(C.dot(h))).normalize(),B.crossVectors(P,h);let j=B.dot(Y[z])<0?-1:1;H.setXYZW(z,_.x,_.y,_.z,j)}for(let z=0,h=W.count;z<h;++z)if(X[z])L(z);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let W=this.getAttribute("normal");if(W===void 0||W.count!==Q.count)W=new d1(new Float32Array(Q.count*3),3),this.setAttribute("normal",W);else for(let N=0,E=W.count;N<E;N++)W.setXYZ(N,0,0,0);let $=new A,Z=new A,H=new A,K=new A,Y=new A,X=new A,U=new A,G=new A;if(J)for(let N=0,E=J.count;N<E;N+=3){let q=J.getX(N+0),R=J.getX(N+1),M=J.getX(N+2);$.fromBufferAttribute(Q,q),Z.fromBufferAttribute(Q,R),H.fromBufferAttribute(Q,M),U.subVectors(H,Z),G.subVectors($,Z),U.cross(G),K.fromBufferAttribute(W,q),Y.fromBufferAttribute(W,R),X.fromBufferAttribute(W,M),K.add(U),Y.add(U),X.add(U),W.setXYZ(q,K.x,K.y,K.z),W.setXYZ(R,Y.x,Y.y,Y.z),W.setXYZ(M,X.x,X.y,X.z)}else for(let N=0,E=Q.count;N<E;N+=3)$.fromBufferAttribute(Q,N+0),Z.fromBufferAttribute(Q,N+1),H.fromBufferAttribute(Q,N+2),U.subVectors(H,Z),G.subVectors($,Z),U.cross(G),W.setXYZ(N+0,U.x,U.y,U.z),W.setXYZ(N+1,U.x,U.y,U.z),W.setXYZ(N+2,U.x,U.y,U.z);this.normalizeNormals(),W.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,W=J.count;Q<W;Q++)p1.fromBufferAttribute(J,Q),p1.normalize(),J.setXYZ(Q,p1.x,p1.y,p1.z)}toNonIndexed(){function J(K,Y){let{array:X,itemSize:U,normalized:G}=K,N=new X.constructor(Y.length*U),E=0,q=0;for(let R=0,M=Y.length;R<M;R++){if(K.isInterleavedBufferAttribute)E=Y[R]*K.data.stride+K.offset;else E=Y[R]*U;for(let F=0;F<U;F++)N[q++]=X[E++]}return new d1(N,U,G)}if(this.index===null)return w0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new L1,W=this.index.array,$=this.attributes;for(let K in $){let Y=$[K],X=J(Y,W);Q.setAttribute(K,X)}let Z=this.morphAttributes;for(let K in Z){let Y=[],X=Z[K];for(let U=0,G=X.length;U<G;U++){let N=X[U],E=J(N,W);Y.push(E)}Q.morphAttributes[K]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;for(let K=0,Y=H.length;K<Y;K++){let X=H[K];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let W=this.attributes;for(let Y in W){let X=W[Y];J.data.attributes[Y]=X.toJSON(J.data)}let $={},Z=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let G=0,N=X.length;G<N;G++){let E=X[G];U.push(E.toJSON(J.data))}if(U.length>0)$[Y]=U,Z=!0}if(Z)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;if(H.length>0)J.data.groups=JSON.parse(JSON.stringify(H));let K=this.boundingSphere;if(K!==null)J.data.boundingSphere=K.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let W=J.index;if(W!==null)this.setIndex(W.clone());let $=J.attributes;for(let X in $){let U=$[X];this.setAttribute(X,U.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let U=[],G=Z[X];for(let N=0,E=G.length;N<E;N++)U.push(G[N].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let H=J.groups;for(let X=0,U=H.length;X<U;X++){let G=H[X];this.addGroup(G.start,G.count,G.materialIndex)}let K=J.boundingBox;if(K!==null)this.boundingBox=K.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class e8{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=J9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,W){J*=this.stride,W*=Q.stride;for(let $=0,Z=this.stride;$<Z;$++)this.array[J+$]=Q.array[W+$];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=GZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let W=new this.array.constructor(J.arrayBuffers[Q]),$=new this.constructor(W,this.stride);return $.setUsage(this.usage),$}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=GZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let W={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return W.usage=this.usage,W}}function GZ(J){if(J.buffer._uuid===void 0)J.buffer._uuid=J9();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var Z6=new A;class j9{constructor(J,Q,W,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=W,this.normalized=$,this._normalizationScale=J!==void 0?$J(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,W=this.data.count;Q<W;Q++)Z6.fromBufferAttribute(this,Q),Z6.applyMatrix4(J),this.setXYZ(Q,Z6.x,Z6.y,Z6.z);return this}applyNormalMatrix(J){for(let Q=0,W=this.count;Q<W;Q++)Z6.fromBufferAttribute(this,Q),Z6.applyNormalMatrix(J),this.setXYZ(Q,Z6.x,Z6.y,Z6.z);return this}transformDirection(J){for(let Q=0,W=this.count;Q<W;Q++)Z6.fromBufferAttribute(this,Q),Z6.transformDirection(J),this.setXYZ(Q,Z6.x,Z6.y,Z6.z);return this}getComponent(J,Q){let W=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)W=this._denormalize(W);return W}setComponent(J,Q,W){if(this.normalized)W=this._normalize(W);return this.data.array[J*this.data.stride+this.offset+Q]=W,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this}setXYZ(J,Q,W,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this.data.array[J+2]=$,this}setXYZW(J,Q,W,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this.data.array[J+2]=$,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){y7("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let W=0;W<this.count;W++){let $=W*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[$+Z])}return new d1(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new j9(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){y7("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let W=0;W<this.count;W++){let $=W*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[$+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):BW(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):zW(J,this.data.array)}}var ZQ=new A,_X=new A,CX=new p0;class A6{constructor(J=new A(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,W,$){return this.normal.set(J,Q,W),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,W){let $=ZQ.subVectors(W,Q).cross(_X.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,W=!0){let $=J.delta(ZQ),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let H=-(J.start.dot(this.normal)+this.constant)/Z;if(W===!0&&(H<0||H>1))return null;return Q.copy(J.start).addScaledVector($,H)}intersectsLine(J){let Q=this.distanceToPoint(J.start),W=this.distanceToPoint(J.end);return Q<0&&W>0||W<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let W=Q||CX.getNormalMatrix(J),$=this.coplanarPoint(ZQ).applyMatrix4(J),Z=this.normal.applyMatrix3(W).normalize();return this.constant=-$.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var wX=0;class F6 extends e6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:wX++}),this.uuid=J9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new S0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let W=J[Q];if(W===void 0){w0(`Material: parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){w0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(W);else if($&&$.isVector2&&(W&&W.isVector2)||$&&$.isEuler&&(W&&W.isEuler)||$&&$.isVector3&&(W&&W.isVector3))$.copy(W);else this[Q]=W}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let W={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(W.uuid=this.uuid,W.type=this.type,W.blending=this.blending,W.side=this.side,W.shadowSide=this.shadowSide,W.vertexColors=this.vertexColors,W.opacity=this.opacity,W.transparent=this.transparent,W.blendSrc=this.blendSrc,W.blendDst=this.blendDst,W.blendEquation=this.blendEquation,W.blendSrcAlpha=this.blendSrcAlpha,W.blendDstAlpha=this.blendDstAlpha,W.blendEquationAlpha=this.blendEquationAlpha,W.blendColor=this.blendColor.getHex(),W.blendAlpha=this.blendAlpha,W.depthFunc=this.depthFunc,W.depthTest=this.depthTest,W.depthWrite=this.depthWrite,W.colorWrite=this.colorWrite,W.clipIntersection=this.clipIntersection,W.clipShadows=this.clipShadows,W.stencilWriteMask=this.stencilWriteMask,W.stencilFunc=this.stencilFunc,W.stencilRef=this.stencilRef,W.stencilFuncMask=this.stencilFuncMask,W.stencilFail=this.stencilFail,W.stencilZFail=this.stencilZFail,W.stencilZPass=this.stencilZPass,W.stencilWrite=this.stencilWrite,W.polygonOffset=this.polygonOffset,W.polygonOffsetFactor=this.polygonOffsetFactor,W.polygonOffsetUnits=this.polygonOffsetUnits,W.dithering=this.dithering,W.alphaTest=this.alphaTest,W.alphaHash=this.alphaHash,W.alphaToCoverage=this.alphaToCoverage,W.premultipliedAlpha=this.premultipliedAlpha,W.forceSinglePass=this.forceSinglePass,W.allowOverride=this.allowOverride,W.visible=this.visible,W.toneMapped=this.toneMapped,W.name=this.name,this.color&&this.color.isColor)W.color=this.color.getHex();if(this.roughness!==void 0)W.roughness=this.roughness;if(this.metalness!==void 0)W.metalness=this.metalness;if(this.sheen!==void 0)W.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)W.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)W.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)W.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)W.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)W.specular=this.specular.getHex();if(this.specularIntensity!==void 0)W.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)W.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)W.shininess=this.shininess;if(this.clearcoat!==void 0)W.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)W.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)W.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)W.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)W.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)W.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)W.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,W.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)W.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)W.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)W.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)W.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)W.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)W.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)W.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)W.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)W.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)W.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)W.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)W.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)W.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)W.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)W.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)W.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)W.lightMap=this.lightMap.toJSON(J).uuid,W.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)W.aoMap=this.aoMap.toJSON(J).uuid,W.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)W.bumpMap=this.bumpMap.toJSON(J).uuid,W.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)W.normalMap=this.normalMap.toJSON(J).uuid,W.normalMapType=this.normalMapType,W.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)W.displacementMap=this.displacementMap.toJSON(J).uuid,W.displacementScale=this.displacementScale,W.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)W.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)W.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)W.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)W.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)W.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)W.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(W.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)W.combine=this.combine}if(this.envMapRotation!==void 0)W.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)W.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)W.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)W.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)W.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)W.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)W.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)W.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)W.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)W.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)W.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)W.size=this.size;if(this.sizeAttenuation!==void 0)W.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)W.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)W.rotation=this.rotation;if(this.depthPacking!==void 0)W.depthPacking=this.depthPacking;if(this.linewidth!==void 0)W.linewidth=this.linewidth;if(this.linecap!==void 0)W.linecap=this.linecap;if(this.linejoin!==void 0)W.linejoin=this.linejoin;if(this.dashSize!==void 0)W.dashSize=this.dashSize;if(this.gapSize!==void 0)W.gapSize=this.gapSize;if(this.scale!==void 0)W.scale=this.scale;if(this.wireframe!==void 0)W.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)W.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)W.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)W.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)W.flatShading=this.flatShading;if(this.fog!==void 0)W.fog=this.fog;if(Object.keys(this.userData).length>0)W.userData=this.userData;function $(Z){let H=[];for(let K in Z){let Y=Z[K];delete Y.metadata,H.push(Y)}return H}if(Q){let Z=$(J.textures),H=$(J.images);if(Z.length>0)W.textures=Z;if(H.length>0)W.images=H}return W}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new S0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((W)=>new A6().fromJSON(W));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let W=J.normalScale;if(Array.isArray(W)===!1)W=[W,W];this.normalScale=new L0().fromArray(W)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new L0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,W=null;if(Q!==null){let $=Q.length;W=Array($);for(let Z=0;Z!==$;++Z)W[Z]=Q[Z].clone()}return this.clippingPlanes=W,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class n7 extends F6{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new S0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var j8,_7=new A,h8=new A,v8=new A,f8=new L0,C7=new L0,mH=new g0,_5=new A,w7=new A,C5=new A,EZ=new L0,HQ=new L0,NZ=new L0;class XJ extends E1{constructor(J=new n7){super();if(this.isSprite=!0,this.type="Sprite",j8===void 0){j8=new L1;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),W=new e8(Q,5);j8.setIndex([0,1,2,0,2,3]),j8.setAttribute("position",new j9(W,3,0,!1)),j8.setAttribute("uv",new j9(W,2,3,!1))}this.geometry=j8,this.material=J,this.center=new L0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)y0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(h8.setFromMatrixScale(this.matrixWorld),mH.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),v8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)h8.multiplyScalar(-v8.z);let W=this.material.rotation,$,Z;if(W!==0)Z=Math.cos(W),$=Math.sin(W);let H=this.center;w5(_5.set(-0.5,-0.5,0),v8,H,h8,$,Z),w5(w7.set(0.5,-0.5,0),v8,H,h8,$,Z),w5(C5.set(0.5,0.5,0),v8,H,h8,$,Z),EZ.set(0,0),HQ.set(1,0),NZ.set(1,1);let K=J.ray.intersectTriangle(_5,w7,C5,!1,_7);if(K===null){if(w5(w7.set(-0.5,0.5,0),v8,H,h8,$,Z),HQ.set(0,1),K=J.ray.intersectTriangle(_5,C5,w7,!1,_7),K===null)return}let Y=J.ray.origin.distanceTo(_7);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:_7.clone(),uv:V6.getInterpolation(_7,_5,w7,C5,EZ,HQ,NZ,new L0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function w5(J,Q,W,$,Z,H){if(f8.subVectors(J,W).addScalar(0.5).multiply($),Z!==void 0)C7.x=H*f8.x-Z*f8.y,C7.y=Z*f8.x+H*f8.y;else C7.copy(f8);J.copy(Q),J.x+=C7.x,J.y+=C7.y,J.applyMatrix4(mH)}var R9=new A,KQ=new A,P5=new A,I5=new A;class G8{constructor(J=new A,Q=new A(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,R9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let W=Q.dot(this.direction);if(W<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,W)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=R9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return R9.copy(this.origin).addScaledVector(this.direction,Q),R9.distanceToSquared(J)}distanceSqToSegment(J,Q,W,$){KQ.copy(J).add(Q).multiplyScalar(0.5),P5.copy(Q).sub(J).normalize(),I5.copy(this.origin).sub(KQ);let Z=J.distanceTo(Q)*0.5,H=-this.direction.dot(P5),K=I5.dot(this.direction),Y=-I5.dot(P5),X=I5.lengthSq(),U=Math.abs(1-H*H),G,N,E,q;if(U>0)if(G=H*Y-K,N=H*K-Y,q=Z*U,G>=0)if(N>=-q)if(N<=q){let R=1/U;G*=R,N*=R,E=G*(G+H*N+2*K)+N*(H*G+N+2*Y)+X}else N=Z,G=Math.max(0,-(H*N+K)),E=-G*G+N*(N+2*Y)+X;else N=-Z,G=Math.max(0,-(H*N+K)),E=-G*G+N*(N+2*Y)+X;else if(N<=-q)G=Math.max(0,-(-H*Z+K)),N=G>0?-Z:Math.min(Math.max(-Z,-Y),Z),E=-G*G+N*(N+2*Y)+X;else if(N<=q)G=0,N=Math.min(Math.max(-Z,-Y),Z),E=N*(N+2*Y)+X;else G=Math.max(0,-(H*Z+K)),N=G>0?Z:Math.min(Math.max(-Z,-Y),Z),E=-G*G+N*(N+2*Y)+X;else N=H>0?-Z:Z,G=Math.max(0,-(H*N+K)),E=-G*G+N*(N+2*Y)+X;if(W)W.copy(this.origin).addScaledVector(this.direction,G);if($)$.copy(KQ).addScaledVector(P5,N);return E}intersectSphere(J,Q){if(J.radius<0)return null;R9.subVectors(J.center,this.origin);let W=R9.dot(this.direction),$=R9.dot(R9)-W*W,Z=J.radius*J.radius;if($>Z)return null;let H=Math.sqrt(Z-$),K=W-H,Y=W+H;if(Y<0)return null;if(K<0)return this.at(Y,Q);return this.at(K,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let W=-(this.origin.dot(J.normal)+J.constant)/Q;return W>=0?W:null}intersectPlane(J,Q){let W=this.distanceToPlane(J);if(W===null)return null;return this.at(W,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let W,$,Z,H,K,Y,X=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,N=this.origin;if(X>=0)W=(J.min.x-N.x)*X,$=(J.max.x-N.x)*X;else W=(J.max.x-N.x)*X,$=(J.min.x-N.x)*X;if(U>=0)Z=(J.min.y-N.y)*U,H=(J.max.y-N.y)*U;else Z=(J.max.y-N.y)*U,H=(J.min.y-N.y)*U;if(W>H||Z>$)return null;if(Z>W||isNaN(W))W=Z;if(H<$||isNaN($))$=H;if(G>=0)K=(J.min.z-N.z)*G,Y=(J.max.z-N.z)*G;else K=(J.max.z-N.z)*G,Y=(J.min.z-N.z)*G;if(W>Y||K>$)return null;if(K>W||W!==W)W=K;if(Y<$||$!==$)$=Y;if($<0)return null;return this.at(W>=0?W:$,Q)}intersectsBox(J){return this.intersectBox(J,R9)!==null}intersectTriangle(J,Q,W,$,Z){let H=this.origin,K=this.direction,Y=K.x,X=K.y,U=K.z,G=J.x-H.x,N=J.y-H.y,E=J.z-H.z,q=Q.x-H.x,R=Q.y-H.y,M=Q.z-H.z,F=W.x-H.x,O=W.y-H.y,k=W.z-H.z,_=Math.abs(Y),B=Math.abs(X),C=Math.abs(U),P,L,z,h,p,j,g,r,I,c,t,x;if(_>=B&&_>=C)if(z=Y,j=G,I=q,x=F,Y>=0)P=X,L=U,h=N,p=E,g=R,r=M,c=O,t=k;else P=U,L=X,h=E,p=N,g=M,r=R,c=k,t=O;else if(B>=C)if(z=X,j=N,I=R,x=O,X>=0)P=U,L=Y,h=E,p=G,g=M,r=q,c=k,t=F;else P=Y,L=U,h=G,p=E,g=q,r=M,c=F,t=k;else if(z=U,j=E,I=M,x=k,U>=0)P=Y,L=X,h=G,p=N,g=q,r=R,c=F,t=O;else P=X,L=Y,h=N,p=G,g=R,r=q,c=O,t=F;if(z===0)return null;let Y0=P/z,u=L/z,J0=1/z,Z0=h-Y0*j,_0=p-u*j,o=g-Y0*I,$0=r-u*I,B0=c-Y0*x,j0=t-u*x,v0=B0*$0-j0*o,z0=Z0*j0-_0*B0,Z1=o*_0-$0*Z0;if($){if(v0<0||z0<0||Z1<0)return null}else if((v0<0||z0<0||Z1<0)&&(v0>0||z0>0||Z1>0))return null;let a0=v0+z0+Z1;if(a0===0)return null;let d0=J0*(v0*j+z0*I+Z1*x);if(a0>0?d0<0:d0>0)return null;return this.at(d0/a0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class R6 extends F6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new S0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new K6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var qZ=new g0,e9=new G8,A5=new B6,FZ=new A,T5=new A,S5=new A,j5=new A,YQ=new A,h5=new A,RZ=new A,v5=new A;class w1 extends E1{constructor(J=new L1,Q=new R6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,H=$.length;Z<H;Z++){let K=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=Z}}}}getVertexPosition(J,Q){let W=this.geometry,$=W.attributes.position,Z=W.morphAttributes.position,H=W.morphTargetsRelative;Q.fromBufferAttribute($,J);let K=this.morphTargetInfluences;if(Z&&K){h5.set(0,0,0);for(let Y=0,X=Z.length;Y<X;Y++){let U=K[Y],G=Z[Y];if(U===0)continue;if(YQ.fromBufferAttribute(G,J),H)h5.addScaledVector(YQ,U);else h5.addScaledVector(YQ.sub(Q),U)}Q.add(h5)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.material,Z=this.matrixWorld;if($===void 0)return;if(W.boundingSphere===null)W.computeBoundingSphere();if(A5.copy(W.boundingSphere),A5.applyMatrix4(Z),e9.copy(J.ray).recast(J.near),A5.containsPoint(e9.origin)===!1){if(e9.intersectSphere(A5,FZ)===null)return;if(e9.origin.distanceToSquared(FZ)>(J.far-J.near)**2)return}if(qZ.copy(Z).invert(),e9.copy(J.ray).applyMatrix4(qZ),W.boundingBox!==null){if(e9.intersectsBox(W.boundingBox)===!1)return}this._computeIntersections(J,Q,e9)}_computeIntersections(J,Q,W){let $,Z=this.geometry,H=this.material,K=Z.index,Y=Z.attributes.position,X=Z.attributes.uv,U=Z.attributes.uv1,G=Z.attributes.normal,N=Z.groups,E=Z.drawRange;if(K!==null)if(Array.isArray(H))for(let q=0,R=N.length;q<R;q++){let M=N[q],F=H[M.materialIndex],O=Math.max(M.start,E.start),k=Math.min(K.count,Math.min(M.start+M.count,E.start+E.count));for(let _=O,B=k;_<B;_+=3){let C=K.getX(_),P=K.getX(_+1),L=K.getX(_+2);if($=f5(this,F,J,W,X,U,G,C,P,L),$)$.faceIndex=Math.floor(_/3),$.face.materialIndex=M.materialIndex,Q.push($)}}else{let q=Math.max(0,E.start),R=Math.min(K.count,E.start+E.count);for(let M=q,F=R;M<F;M+=3){let O=K.getX(M),k=K.getX(M+1),_=K.getX(M+2);if($=f5(this,H,J,W,X,U,G,O,k,_),$)$.faceIndex=Math.floor(M/3),Q.push($)}}else if(Y!==void 0)if(Array.isArray(H))for(let q=0,R=N.length;q<R;q++){let M=N[q],F=H[M.materialIndex],O=Math.max(M.start,E.start),k=Math.min(Y.count,Math.min(M.start+M.count,E.start+E.count));for(let _=O,B=k;_<B;_+=3){let C=_,P=_+1,L=_+2;if($=f5(this,F,J,W,X,U,G,C,P,L),$)$.faceIndex=Math.floor(_/3),$.face.materialIndex=M.materialIndex,Q.push($)}}else{let q=Math.max(0,E.start),R=Math.min(Y.count,E.start+E.count);for(let M=q,F=R;M<F;M+=3){let O=M,k=M+1,_=M+2;if($=f5(this,H,J,W,X,U,G,O,k,_),$)$.faceIndex=Math.floor(M/3),Q.push($)}}}}function PX(J,Q,W,$,Z,H,K,Y){let X;if(Q.side===1)X=$.intersectTriangle(K,H,Z,!0,Y);else X=$.intersectTriangle(Z,H,K,Q.side===0,Y);if(X===null)return null;v5.copy(Y),v5.applyMatrix4(J.matrixWorld);let U=W.ray.origin.distanceTo(v5);if(U<W.near||U>W.far)return null;return{distance:U,point:v5.clone(),object:J}}function f5(J,Q,W,$,Z,H,K,Y,X,U){J.getVertexPosition(Y,T5),J.getVertexPosition(X,S5),J.getVertexPosition(U,j5);let G=PX(J,Q,W,$,T5,S5,j5,RZ);if(G){let N=new A;if(V6.getBarycoord(RZ,T5,S5,j5,N),Z)G.uv=V6.getInterpolatedAttribute(Z,Y,X,U,N,new L0);if(H)G.uv1=V6.getInterpolatedAttribute(H,Y,X,U,N,new L0);if(K){if(G.normal=V6.getInterpolatedAttribute(K,Y,X,U,N,new A),G.normal.dot($.direction)>0)G.normal.multiplyScalar(-1)}let E={a:Y,b:X,c:U,normal:new A,materialIndex:0};V6.getNormal(T5,S5,j5,E.normal),G.face=E,G.barycoord=N}return G}var P7=new X1,OZ=new X1,MZ=new X1,IX=new X1,LZ=new g0,y5=new A,XQ=new B6,kZ=new g0,UQ=new G8;class UJ extends w1{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new g0,this.bindMatrixInverse=new g0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new q6;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let W=0;W<Q.count;W++)this.getVertexPosition(W,y5),this.boundingBox.expandByPoint(y5)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new B6;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let W=0;W<Q.count;W++)this.getVertexPosition(W,y5),this.boundingSphere.expandByPoint(y5)}copy(J,Q){return super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}raycast(J,Q){let W=this.material,$=this.matrixWorld;if(W===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(XQ.copy(this.boundingSphere),XQ.applyMatrix4($),J.ray.intersectsSphere(XQ)===!1)return;if(kZ.copy($).invert(),UQ.copy(J.ray).applyMatrix4(kZ),this.boundingBox!==null){if(UQ.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,UQ)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new X1,Q=this.geometry.attributes.skinWeight;for(let W=0,$=Q.count;W<$;W++){J.fromBufferAttribute(Q,W);let Z=1/J.manhattanLength();if(Z!==1/0)J.multiplyScalar(Z);else J.set(1,0,0,0);Q.setXYZW(W,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else w0("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let W=this.skeleton,$=this.geometry;if(OZ.fromBufferAttribute($.attributes.skinIndex,J),MZ.fromBufferAttribute($.attributes.skinWeight,J),Q.isVector4)P7.copy(Q),Q.set(0,0,0,0);else P7.set(Q.x,Q.y,Q.z,1),Q.set(0,0,0);P7.applyMatrix4(this.bindMatrix);for(let Z=0;Z<4;Z++){let H=MZ.getComponent(Z);if(H!==0){let K=OZ.getComponent(Z);LZ.multiplyMatrices(W.bones[K].matrixWorld,W.boneInverses[K]),Q.addScaledVector(IX.copy(P7).applyMatrix4(LZ),H)}}if(Q.isVector4)Q.w=P7.w;return Q.applyMatrix4(this.bindMatrixInverse)}}class s7 extends E1{constructor(){super();this.isBone=!0,this.type="Bone"}}class i7 extends D1{constructor(J=null,Q=1,W=1,$,Z,H,K,Y,X=1003,U=1003,G,N){super(null,H,K,Y,X,U,$,Z,G,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:W},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var VZ=new g0,AX=new g0;class o7{constructor(J=[],Q=[]){this.uuid=J9(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){w0("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let W=0,$=this.bones.length;W<$;W++)this.boneInverses.push(new g0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let W=new g0;if(this.bones[J])W.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push(W)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let W=this.bones[J];if(W)W.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let W=this.bones[J];if(W){if(W.parent&&W.parent.isBone)W.matrix.copy(W.parent.matrixWorld).invert(),W.matrix.multiply(W.matrixWorld);else W.matrix.copy(W.matrixWorld);W.matrix.decompose(W.position,W.quaternion,W.scale)}}}update(){let J=this.bones,Q=this.boneInverses,W=this.boneMatrices,$=this.boneTexture;for(let Z=0,H=J.length;Z<H;Z++){let K=J[Z]?J[Z].matrixWorld:AX;VZ.multiplyMatrices(K,Q[Z]),VZ.toArray(W,Z*16)}if($!==null)$.needsUpdate=!0}clone(){return new o7(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let W=new i7(Q,J,J,1023,1015);return W.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=W,this}getBoneByName(J){for(let Q=0,W=this.bones.length;Q<W;Q++){let $=this.bones[Q];if($.name===J)return $}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let W=0,$=J.bones.length;W<$;W++){let Z=J.bones[W],H=Q[Z];if(H===void 0)w0("Skeleton: No bone found with UUID:",Z),H=new s7;this.bones.push(H),this.boneInverses.push(new g0().fromArray(J.boneInverses[W]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,W=this.boneInverses;for(let $=0,Z=Q.length;$<Z;$++){let H=Q[$];J.bones.push(H.uuid);let K=W[$];J.boneInverses.push(K.toArray())}return J}}class h9 extends d1{constructor(J,Q,W,$=1){super(J,Q,W);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var y8=new g0,DZ=new g0,b5=[],BZ=new q6,TX=new g0,I7=new w1,A7=new B6;class GJ extends w1{constructor(J,Q,W){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new h9(new Float32Array(W*16),16),this.instanceColor=null,this.morphTexture=null,this.count=W,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<W;$++)this.setMatrixAt($,TX)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new q6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let W=0;W<Q;W++)this.getMatrixAt(W,y8),BZ.copy(J.boundingBox).applyMatrix4(y8),this.boundingBox.union(BZ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new B6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let W=0;W<Q;W++)this.getMatrixAt(W,y8),A7.copy(J.boundingSphere).applyMatrix4(y8),this.boundingSphere.union(A7)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let W=Q.morphTargetInfluences,$=this.morphTexture.source.data.data,Z=W.length+1,H=J*Z+1;for(let K=0;K<W.length;K++)W[K]=$[H+K]}raycast(J,Q){let W=this.matrixWorld,$=this.count;if(I7.geometry=this.geometry,I7.material=this.material,I7.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(A7.copy(this.boundingSphere),A7.applyMatrix4(W),J.ray.intersectsSphere(A7)===!1)return;for(let Z=0;Z<$;Z++){this.getMatrixAt(Z,y8),DZ.multiplyMatrices(W,y8),I7.matrixWorld=DZ,I7.raycast(J,b5);for(let H=0,K=b5.length;H<K;H++){let Y=b5[H];Y.instanceId=Z,Y.object=this,Q.push(Y)}b5.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new h9(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let W=Q.morphTargetInfluences,$=W.length+1;if(this.morphTexture===null)this.morphTexture=new i7(new Float32Array($*this.count),$,this.count,1028,1015);let Z=this.morphTexture.source.data.data,H=0;for(let X=0;X<W.length;X++)H+=W[X];let K=this.geometry.morphTargetsRelative?1:1-H,Y=$*J;return Z[Y]=K,Z.set(W,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var J8=new B6,SX=new L0(0.5,0.5),x5=new A;class $8{constructor(J=new A6,Q=new A6,W=new A6,$=new A6,Z=new A6,H=new A6){this.planes=[J,Q,W,$,Z,H]}set(J,Q,W,$,Z,H){let K=this.planes;return K[0].copy(J),K[1].copy(Q),K[2].copy(W),K[3].copy($),K[4].copy(Z),K[5].copy(H),this}copy(J){let Q=this.planes;for(let W=0;W<6;W++)Q[W].copy(J.planes[W]);return this}setFromProjectionMatrix(J,Q=2000,W=!1){let $=this.planes,Z=J.elements,H=Z[0],K=Z[1],Y=Z[2],X=Z[3],U=Z[4],G=Z[5],N=Z[6],E=Z[7],q=Z[8],R=Z[9],M=Z[10],F=Z[11],O=Z[12],k=Z[13],_=Z[14],B=Z[15];if($[0].setComponents(X-H,E-U,F-q,B-O).normalize(),$[1].setComponents(X+H,E+U,F+q,B+O).normalize(),$[2].setComponents(X+K,E+G,F+R,B+k).normalize(),$[3].setComponents(X-K,E-G,F-R,B-k).normalize(),W)$[4].setComponents(Y,N,M,_).normalize(),$[5].setComponents(X-Y,E-N,F-M,B-_).normalize();else if($[4].setComponents(X-Y,E-N,F-M,B-_).normalize(),Q===2000)$[5].setComponents(X+Y,E+N,F+M,B+_).normalize();else if(Q===2001)$[5].setComponents(Y,N,M,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();J8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();J8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(J8)}intersectsSprite(J){J8.center.set(0,0,0);let Q=SX.distanceTo(J.center);return J8.radius=0.7071067811865476+Q,J8.applyMatrix4(J.matrixWorld),this.intersectsSphere(J8)}intersectsSphere(J){let Q=this.planes,W=J.center,$=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(W)<$)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let W=0;W<6;W++){let $=Q[W];if(x5.x=$.normal.x>0?J.max.x:J.min.x,x5.y=$.normal.y>0?J.max.y:J.min.y,x5.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(x5)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let W=0;W<6;W++)if(Q[W].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var zZ=new g0;class EJ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,W=this._frustums;for(let $=0;$<Q.length;$++){let Z=Q[$];if(zZ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W[$]===void 0)W[$]=new $8;W[$].setFromProjectionMatrix(zZ,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,W=J._frustums;for(let $=0;$<J._count;$++){if(Q[$]===void 0)Q[$]=new $8;Q[$].copy(W[$])}return this._count=J._count,this}clone(){return new EJ().copy(this)}}class E8 extends F6{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new S0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var c5=new A,n5=new A,_Z=new g0,T7=new G8,g5=new B6,GQ=new A,CZ=new A;class J7 extends E1{constructor(J=new L1,Q=new E8){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,W=[0];for(let $=1,Z=Q.count;$<Z;$++)c5.fromBufferAttribute(Q,$-1),n5.fromBufferAttribute(Q,$),W[$]=W[$-1],W[$]+=c5.distanceTo(n5);J.setAttribute("lineDistance",new $1(W,1))}else w0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.matrixWorld,Z=J.params.Line.threshold,H=W.drawRange;if(W.boundingSphere===null)W.computeBoundingSphere();if(g5.copy(W.boundingSphere),g5.applyMatrix4($),g5.radius+=Z,J.ray.intersectsSphere(g5)===!1)return;_Z.copy($).invert(),T7.copy(J.ray).applyMatrix4(_Z);let K=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=K*K,X=this.isLineSegments?2:1,U=W.index,N=W.attributes.position;if(U!==null){let E=Math.max(0,H.start),q=Math.min(U.count,H.start+H.count);for(let R=E,M=q-1;R<M;R+=X){let F=U.getX(R),O=U.getX(R+1),k=p5(this,J,T7,Y,F,O,R);if(k)Q.push(k)}if(this.isLineLoop){let R=U.getX(q-1),M=U.getX(E),F=p5(this,J,T7,Y,R,M,q-1);if(F)Q.push(F)}}else{let E=Math.max(0,H.start),q=Math.min(N.count,H.start+H.count);for(let R=E,M=q-1;R<M;R+=X){let F=p5(this,J,T7,Y,R,R+1,R);if(F)Q.push(F)}if(this.isLineLoop){let R=p5(this,J,T7,Y,q-1,E,q-1);if(R)Q.push(R)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,H=$.length;Z<H;Z++){let K=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=Z}}}}}function p5(J,Q,W,$,Z,H,K){let Y=J.geometry.attributes.position;if(c5.fromBufferAttribute(Y,Z),n5.fromBufferAttribute(Y,H),W.distanceSqToSegment(c5,n5,GQ,CZ)>$)return;GQ.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(GQ);if(U<Q.near||U>Q.far)return;return{distance:U,point:CZ.clone().applyMatrix4(J.matrixWorld),index:K,face:null,faceIndex:null,barycoord:null,object:J}}var wZ=new A,PZ=new A;class Q7 extends J7{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,W=[];for(let $=0,Z=Q.count;$<Z;$+=2)wZ.fromBufferAttribute(Q,$),PZ.fromBufferAttribute(Q,$+1),W[$]=$===0?0:W[$-1],W[$+1]=W[$]+wZ.distanceTo(PZ);J.setAttribute("lineDistance",new $1(W,1))}else w0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class NJ extends J7{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class a7 extends F6{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new S0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var IZ=new g0,OQ=new G8,l5=new B6,m5=new A;class qJ extends E1{constructor(J=new L1,Q=new a7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.matrixWorld,Z=J.params.Points.threshold,H=W.drawRange;if(W.boundingSphere===null)W.computeBoundingSphere();if(l5.copy(W.boundingSphere),l5.applyMatrix4($),l5.radius+=Z,J.ray.intersectsSphere(l5)===!1)return;IZ.copy($).invert(),OQ.copy(J.ray).applyMatrix4(IZ);let K=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=K*K,X=W.index,G=W.attributes.position;if(X!==null){let N=Math.max(0,H.start),E=Math.min(X.count,H.start+H.count);for(let q=N,R=E;q<R;q++){let M=X.getX(q);m5.fromBufferAttribute(G,M),AZ(m5,M,Y,$,J,Q,this)}}else{let N=Math.max(0,H.start),E=Math.min(G.count,H.start+H.count);for(let q=N,R=E;q<R;q++)m5.fromBufferAttribute(G,q),AZ(m5,q,Y,$,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,H=$.length;Z<H;Z++){let K=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=Z}}}}}function AZ(J,Q,W,$,Z,H,K){let Y=OQ.distanceSqToPoint(J);if(Y<W){let X=new A;OQ.closestPointToPoint(J,X),X.applyMatrix4($);let U=Z.ray.origin.distanceTo(X);if(U<Z.near||U>Z.far)return;H.push({distance:U,distanceToRay:Math.sqrt(Y),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:K})}}class FJ extends D1{constructor(J=[],Q=301,W,$,Z,H,K,Y,X,U){super(J,Q,W,$,Z,H,K,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class W7 extends D1{constructor(J,Q,W,$,Z,H,K,Y,X){super(J,Q,W,$,Z,H,K,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class b9 extends D1{constructor(J,Q,W=1014,$,Z,H,K=1003,Y=1003,X,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:G};super(N,$,Z,H,K,Y,U,W,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new m7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class RJ extends b9{constructor(J,Q=1014,W=301,$,Z,H=1003,K=1003,Y,X=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Q,W,$,Z,H,K,Y,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class OJ extends D1{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class S6 extends L1{constructor(J=1,Q=1,W=1,$=1,Z=1,H=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:W,widthSegments:$,heightSegments:Z,depthSegments:H};let K=this;$=Math.floor($),Z=Math.floor(Z),H=Math.floor(H);let Y=[],X=[],U=[],G=[],N=0,E=0;q("z","y","x",-1,-1,W,Q,J,H,Z,0),q("z","y","x",1,-1,W,Q,-J,H,Z,1),q("x","z","y",1,1,J,W,Q,$,H,2),q("x","z","y",1,-1,J,W,-Q,$,H,3),q("x","y","z",1,-1,J,Q,W,$,Z,4),q("x","y","z",-1,-1,J,Q,-W,$,Z,5),this.setIndex(Y),this.setAttribute("position",new $1(X,3)),this.setAttribute("normal",new $1(U,3)),this.setAttribute("uv",new $1(G,2));function q(R,M,F,O,k,_,B,C,P,L,z){let h=_/P,p=B/L,j=_/2,g=B/2,r=C/2,I=P+1,c=L+1,t=0,x=0,Y0=new A;for(let u=0;u<c;u++){let J0=u*p-g;for(let Z0=0;Z0<I;Z0++){let _0=Z0*h-j;Y0[R]=_0*O,Y0[M]=J0*k,Y0[F]=r,X.push(Y0.x,Y0.y,Y0.z),Y0[R]=0,Y0[M]=0,Y0[F]=C>0?1:-1,U.push(Y0.x,Y0.y,Y0.z),G.push(Z0/P),G.push(1-u/L),t+=1}}for(let u=0;u<L;u++)for(let J0=0;J0<P;J0++){let Z0=N+J0+I*u,_0=N+J0+I*(u+1),o=N+(J0+1)+I*(u+1),$0=N+(J0+1)+I*u;Y.push(Z0,_0,$0),Y.push(_0,o,$0),x+=6}K.addGroup(E,x,z),E+=x,N+=t}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new S6(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class r7 extends L1{constructor(J=1,Q=1,W=1,$=32,Z=1,H=!1,K=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:W,radialSegments:$,heightSegments:Z,openEnded:H,thetaStart:K,thetaLength:Y};let X=this;$=Math.floor($),Z=Math.floor(Z);let U=[],G=[],N=[],E=[],q=0,R=[],M=W/2,F=0;if(O(),H===!1){if(J>0)k(!0);if(Q>0)k(!1)}this.setIndex(U),this.setAttribute("position",new $1(G,3)),this.setAttribute("normal",new $1(N,3)),this.setAttribute("uv",new $1(E,2));function O(){let _=new A,B=new A,C=0,P=(Q-J)/W;for(let L=0;L<=Z;L++){let z=[],h=L/Z,p=h*(Q-J)+J;for(let j=0;j<=$;j++){let g=j/$,r=g*Y+K,I=Math.sin(r),c=Math.cos(r);B.x=p*I,B.y=-h*W+M,B.z=p*c,G.push(B.x,B.y,B.z),_.set(I,P,c).normalize(),N.push(_.x,_.y,_.z),E.push(g,1-h),z.push(q++)}R.push(z)}for(let L=0;L<$;L++)for(let z=0;z<Z;z++){let h=R[z][L],p=R[z+1][L],j=R[z+1][L+1],g=R[z][L+1];if(J>0||z!==0)U.push(h,p,g),C+=3;if(Q>0||z!==Z-1)U.push(p,j,g),C+=3}X.addGroup(F,C,0),F+=C}function k(_){let B=q,C=new L0,P=new A,L=0,z=_===!0?J:Q,h=_===!0?1:-1;for(let j=1;j<=$;j++)G.push(0,M*h,0),N.push(0,h,0),E.push(0.5,0.5),q++;let p=q;for(let j=0;j<=$;j++){let r=j/$*Y+K,I=Math.cos(r),c=Math.sin(r);P.x=z*c,P.y=M*h,P.z=z*I,G.push(P.x,P.y,P.z),N.push(0,h,0),C.x=I*0.5+0.5,C.y=c*0.5*h+0.5,E.push(C.x,C.y),q++}for(let j=0;j<$;j++){let g=B+j,r=p+j;if(_===!0)U.push(r,r+1,g);else U.push(r+1,r,g);L+=3}X.addGroup(F,L,_===!0?1:2),F+=L}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r7(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class n6{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){w0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let W=this.getUtoTmapping(J);return this.getPoint(W,Q)}getPoints(J=5){let Q=[];for(let W=0;W<=J;W++)Q.push(this.getPoint(W/J));return Q}getSpacedPoints(J=5){let Q=[];for(let W=0;W<=J;W++)Q.push(this.getPointAt(W/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],W,$=this.getPoint(0),Z=0;Q.push(0);for(let H=1;H<=J;H++)W=this.getPoint(H/J),Z+=W.distanceTo($),Q.push(Z),$=W;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let W=this.getLengths(),$=0,Z=W.length,H;if(Q)H=Q;else H=J*W[Z-1];let K=0,Y=Z-1,X;while(K<=Y)if($=Math.floor(K+(Y-K)/2),X=W[$]-H,X<0)K=$+1;else if(X>0)Y=$-1;else{Y=$;break}if($=Y,W[$]===H)return $/(Z-1);let U=W[$],N=W[$+1]-U,E=(H-U)/N;return($+E)/(Z-1)}getTangent(J,Q){let $=J-0.0001,Z=J+0.0001;if($<0)$=0;if(Z>1)Z=1;let H=this.getPoint($),K=this.getPoint(Z),Y=Q||(H.isVector2?new L0:new A);return Y.copy(K).sub(H).normalize(),Y}getTangentAt(J,Q){let W=this.getUtoTmapping(J);return this.getTangent(W,Q)}computeFrenetFrames(J,Q=!1){let W=new A,$=[],Z=[],H=[],K=new A,Y=new g0;for(let E=0;E<=J;E++){let q=E/J;$[E]=this.getTangentAt(q,new A)}Z[0]=new A,H[0]=new A;let X=Number.MAX_VALUE,U=Math.abs($[0].x),G=Math.abs($[0].y),N=Math.abs($[0].z);if(U<=X)X=U,W.set(1,0,0);if(G<=X)X=G,W.set(0,1,0);if(N<=X)W.set(0,0,1);K.crossVectors($[0],W).normalize(),Z[0].crossVectors($[0],K),H[0].crossVectors($[0],Z[0]);for(let E=1;E<=J;E++){if(Z[E]=Z[E-1].clone(),H[E]=H[E-1].clone(),K.crossVectors($[E-1],$[E]),K.length()>Number.EPSILON){K.normalize();let q=Math.acos(i0($[E-1].dot($[E]),-1,1));Z[E].applyMatrix4(Y.makeRotationAxis(K,q))}H[E].crossVectors($[E],Z[E])}if(Q===!0){let E=Math.acos(i0(Z[0].dot(Z[J]),-1,1));if(E/=J,$[0].dot(K.crossVectors(Z[0],Z[J]))>0)E=-E;for(let q=1;q<=J;q++)Z[q].applyMatrix4(Y.makeRotationAxis($[q],E*q)),H[q].crossVectors($[q],Z[q])}return{tangents:$,normals:Z,binormals:H}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class MJ extends n6{constructor(J=0,Q=0,W=1,$=1,Z=0,H=Math.PI*2,K=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=W,this.yRadius=$,this.aStartAngle=Z,this.aEndAngle=H,this.aClockwise=K,this.aRotation=Y}getPoint(J,Q=new L0){let W=Q,$=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,H=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=$;while(Z>$)Z-=$;if(Z<Number.EPSILON)if(H)Z=0;else Z=$;if(this.aClockwise===!0&&!H)if(Z===$)Z=-$;else Z=Z-$;let K=this.aStartAngle+J*Z,Y=this.aX+this.xRadius*Math.cos(K),X=this.aY+this.yRadius*Math.sin(K);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),N=Y-this.aX,E=X-this.aY;Y=N*U-E*G+this.aX,X=N*G+E*U+this.aY}return W.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class PW extends MJ{constructor(J,Q,W,$,Z,H){super(J,Q,W,W,$,Z,H);this.isArcCurve=!0,this.type="ArcCurve"}}function IW(){let J=0,Q=0,W=0,$=0;function Z(H,K,Y,X){J=H,Q=Y,W=-3*H+3*K-2*Y-X,$=2*H-2*K+Y+X}return{initCatmullRom:function(H,K,Y,X,U){Z(K,Y,U*(Y-H),U*(X-K))},initNonuniformCatmullRom:function(H,K,Y,X,U,G,N){let E=(K-H)/U-(Y-H)/(U+G)+(Y-K)/G,q=(Y-K)/G-(X-K)/(G+N)+(X-Y)/N;E*=G,q*=G,Z(K,Y,E,q)},calc:function(H){let K=H*H,Y=K*H;return J+Q*H+W*K+$*Y}}}var TZ=new A,SZ=new A,EQ=new IW,NQ=new IW,qQ=new IW;class $7 extends n6{constructor(J=[],Q=!1,W="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=W,this.tension=$}getPoint(J,Q=new A){let W=Q,$=this.points,Z=$.length,H=(Z-(this.closed?0:1))*J,K=Math.floor(H),Y=H-K;if(this.closed)K+=K>0?0:(Math.floor(Math.abs(K)/Z)+1)*Z;else if(Y===0&&K===Z-1)K=Z-2,Y=1;let X,U;if(this.closed||K>0)X=$[(K-1)%Z];else SZ.subVectors($[0],$[1]).add($[0]),X=SZ;let G=$[K%Z],N=$[(K+1)%Z];if(this.closed||K+2<Z)U=$[(K+2)%Z];else TZ.subVectors($[Z-1],$[Z-2]).add($[Z-1]),U=TZ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,q=Math.pow(X.distanceToSquared(G),E),R=Math.pow(G.distanceToSquared(N),E),M=Math.pow(N.distanceToSquared(U),E);if(R<0.0001)R=1;if(q<0.0001)q=R;if(M<0.0001)M=R;EQ.initNonuniformCatmullRom(X.x,G.x,N.x,U.x,q,R,M),NQ.initNonuniformCatmullRom(X.y,G.y,N.y,U.y,q,R,M),qQ.initNonuniformCatmullRom(X.z,G.z,N.z,U.z,q,R,M)}else if(this.curveType==="catmullrom")EQ.initCatmullRom(X.x,G.x,N.x,U.x,this.tension),NQ.initCatmullRom(X.y,G.y,N.y,U.y,this.tension),qQ.initCatmullRom(X.z,G.z,N.z,U.z,this.tension);return W.set(EQ.calc(Y),NQ.calc(Y),qQ.calc(Y)),W}copy(J){super.copy(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let $=J.points[Q];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,W=this.points.length;Q<W;Q++){let $=this.points[Q];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let $=J.points[Q];this.points.push(new A().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function jZ(J,Q,W,$,Z){let H=($-Q)*0.5,K=(Z-W)*0.5,Y=J*J,X=J*Y;return(2*W-2*$+H+K)*X+(-3*W+3*$-2*H-K)*Y+H*J+W}function jX(J,Q){let W=1-J;return W*W*Q}function hX(J,Q){return 2*(1-J)*J*Q}function vX(J,Q){return J*J*Q}function v7(J,Q,W,$){return jX(J,Q)+hX(J,W)+vX(J,$)}function fX(J,Q){let W=1-J;return W*W*W*Q}function yX(J,Q){let W=1-J;return 3*W*W*J*Q}function bX(J,Q){return 3*(1-J)*J*J*Q}function xX(J,Q){return J*J*J*Q}function f7(J,Q,W,$,Z){return fX(J,Q)+yX(J,W)+bX(J,$)+xX(J,Z)}class AW extends n6{constructor(J=new L0,Q=new L0,W=new L0,$=new L0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=W,this.v3=$}getPoint(J,Q=new L0){let W=Q,$=this.v0,Z=this.v1,H=this.v2,K=this.v3;return W.set(f7(J,$.x,Z.x,H.x,K.x),f7(J,$.y,Z.y,H.y,K.y)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class TW extends n6{constructor(J=new A,Q=new A,W=new A,$=new A){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=W,this.v3=$}getPoint(J,Q=new A){let W=Q,$=this.v0,Z=this.v1,H=this.v2,K=this.v3;return W.set(f7(J,$.x,Z.x,H.x,K.x),f7(J,$.y,Z.y,H.y,K.y),f7(J,$.z,Z.z,H.z,K.z)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class SW extends n6{constructor(J=new L0,Q=new L0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new L0){let W=Q;if(J===1)W.copy(this.v2);else W.copy(this.v2).sub(this.v1),W.multiplyScalar(J).add(this.v1);return W}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new L0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class jW extends n6{constructor(J=new A,Q=new A){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new A){let W=Q;if(J===1)W.copy(this.v2);else W.copy(this.v2).sub(this.v1),W.multiplyScalar(J).add(this.v1);return W}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class hW extends n6{constructor(J=new L0,Q=new L0,W=new L0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=W}getPoint(J,Q=new L0){let W=Q,$=this.v0,Z=this.v1,H=this.v2;return W.set(v7(J,$.x,Z.x,H.x),v7(J,$.y,Z.y,H.y)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class LJ extends n6{constructor(J=new A,Q=new A,W=new A){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=W}getPoint(J,Q=new A){let W=Q,$=this.v0,Z=this.v1,H=this.v2;return W.set(v7(J,$.x,Z.x,H.x),v7(J,$.y,Z.y,H.y),v7(J,$.z,Z.z,H.z)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class vW extends n6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new L0){let W=Q,$=this.points,Z=($.length-1)*J,H=Math.floor(Z),K=Z-H,Y=$[H===0?H:H-1],X=$[H],U=$[H>$.length-2?$.length-1:H+1],G=$[H>$.length-3?$.length-1:H+2];return W.set(jZ(K,Y.x,X.x,U.x,G.x),jZ(K,Y.y,X.y,U.y,G.y)),W}copy(J){super.copy(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let $=J.points[Q];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,W=this.points.length;Q<W;Q++){let $=this.points[Q];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let $=J.points[Q];this.points.push(new L0().fromArray($))}return this}}var gX=Object.freeze({__proto__:null,ArcCurve:PW,CatmullRomCurve3:$7,CubicBezierCurve:AW,CubicBezierCurve3:TW,EllipseCurve:MJ,LineCurve:SW,LineCurve3:jW,QuadraticBezierCurve:hW,QuadraticBezierCurve3:LJ,SplineCurve:vW});class j6 extends L1{constructor(J=1,Q=1,W=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:W,heightSegments:$};let Z=J/2,H=Q/2,K=Math.floor(W),Y=Math.floor($),X=K+1,U=Y+1,G=J/K,N=Q/Y,E=[],q=[],R=[],M=[];for(let F=0;F<U;F++){let O=F*N-H;for(let k=0;k<X;k++){let _=k*G-Z;q.push(_,-O,0),R.push(0,0,1),M.push(k/K),M.push(1-F/Y)}}for(let F=0;F<Y;F++)for(let O=0;O<K;O++){let k=O+X*F,_=O+X*(F+1),B=O+1+X*(F+1),C=O+1+X*F;E.push(k,_,C),E.push(_,B,C)}this.setIndex(E),this.setAttribute("position",new $1(q,3)),this.setAttribute("normal",new $1(R,3)),this.setAttribute("uv",new $1(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new j6(J.width,J.height,J.widthSegments,J.heightSegments)}}class N8 extends L1{constructor(J=1,Q=32,W=16,$=0,Z=Math.PI*2,H=0,K=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:W,phiStart:$,phiLength:Z,thetaStart:H,thetaLength:K},Q=Math.max(3,Math.floor(Q)),W=Math.max(2,Math.floor(W));let Y=Math.min(H+K,Math.PI),X=0,U=[],G=new A,N=new A,E=[],q=[],R=[],M=[];for(let F=0;F<=W;F++){let O=[],k=F/W,_=H+k*K,B=J*Math.cos(_),C=Math.sqrt(J*J-B*B),P=0;if(F===0&&H===0)P=0.5/Q;else if(F===W&&Y===Math.PI)P=-0.5/Q;for(let L=0;L<=Q;L++){let z=L/Q,h=$+z*Z;G.x=-C*Math.cos(h),G.y=B,G.z=C*Math.sin(h),q.push(G.x,G.y,G.z),N.copy(G).normalize(),R.push(N.x,N.y,N.z),M.push(z+P,1-k),O.push(X++)}U.push(O)}for(let F=0;F<W;F++)for(let O=0;O<Q;O++){let k=U[F][O+1],_=U[F][O],B=U[F+1][O],C=U[F+1][O+1];if(F!==0||H>0)E.push(k,_,C);if(F!==W-1||Y<Math.PI)E.push(_,B,C)}this.setIndex(E),this.setAttribute("position",new $1(q,3)),this.setAttribute("normal",new $1(R,3)),this.setAttribute("uv",new $1(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N8(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class t7 extends L1{constructor(J=1,Q=0.4,W=12,$=48,Z=Math.PI*2,H=0,K=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:W,tubularSegments:$,arc:Z,thetaStart:H,thetaLength:K},W=Math.floor(W),$=Math.floor($);let Y=[],X=[],U=[],G=[],N=new A,E=new A,q=new A;for(let R=0;R<=W;R++){let M=H+R/W*K;for(let F=0;F<=$;F++){let O=F/$*Z;E.x=(J+Q*Math.cos(M))*Math.cos(O),E.y=(J+Q*Math.cos(M))*Math.sin(O),E.z=Q*Math.sin(M),X.push(E.x,E.y,E.z),N.x=J*Math.cos(O),N.y=J*Math.sin(O),q.subVectors(E,N).normalize(),U.push(q.x,q.y,q.z),G.push(F/$),G.push(R/W)}}for(let R=1;R<=W;R++)for(let M=1;M<=$;M++){let F=($+1)*R+M-1,O=($+1)*(R-1)+M-1,k=($+1)*(R-1)+M,_=($+1)*R+M;Y.push(F,O,_),Y.push(O,k,_)}this.setIndex(Y),this.setAttribute("position",new $1(X,3)),this.setAttribute("normal",new $1(U,3)),this.setAttribute("uv",new $1(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new t7(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class Z7 extends L1{constructor(J=new LJ(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),Q=64,W=1,$=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:W,radialSegments:$,closed:Z};let H=J.computeFrenetFrames(Q,Z);this.tangents=H.tangents,this.normals=H.normals,this.binormals=H.binormals;let K=new A,Y=new A,X=new L0,U=new A,G=[],N=[],E=[],q=[];R(),this.setIndex(q),this.setAttribute("position",new $1(G,3)),this.setAttribute("normal",new $1(N,3)),this.setAttribute("uv",new $1(E,2));function R(){for(let k=0;k<Q;k++)M(k);M(Z===!1?Q:0),O(),F()}function M(k){U=J.getPointAt(k/Q,U);let _=H.normals[k],B=H.binormals[k];for(let C=0;C<=$;C++){let P=C/$*Math.PI*2,L=Math.sin(P),z=-Math.cos(P);Y.x=z*_.x+L*B.x,Y.y=z*_.y+L*B.y,Y.z=z*_.z+L*B.z,Y.normalize(),N.push(Y.x,Y.y,Y.z),K.x=U.x+W*Y.x,K.y=U.y+W*Y.y,K.z=U.z+W*Y.z,G.push(K.x,K.y,K.z)}}function F(){for(let k=1;k<=Q;k++)for(let _=1;_<=$;_++){let B=($+1)*(k-1)+(_-1),C=($+1)*k+(_-1),P=($+1)*k+_,L=($+1)*(k-1)+_;q.push(B,C,L),q.push(C,P,L)}}function O(){for(let k=0;k<=Q;k++)for(let _=0;_<=$;_++)X.x=k/Q,X.y=_/$,E.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new Z7(new gX[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function q8(J){let Q={};for(let W in J){Q[W]={};for(let $ in J[W]){let Z=J[W][$];if(hZ(Z))if(Z.isRenderTargetTexture)w0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[W][$]=null;else Q[W][$]=Z.clone();else if(Array.isArray(Z))if(hZ(Z[0])){let H=[];for(let K=0,Y=Z.length;K<Y;K++)H[K]=Z[K].clone();Q[W][$]=H}else Q[W][$]=Z.slice();else Q[W][$]=Z}}return Q}function W6(J){let Q={};for(let W=0;W<J.length;W++){let $=q8(J[W]);for(let Z in $)Q[Z]=$[Z]}return Q}function hZ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function pX(J){let Q=[];for(let W=0;W<J.length;W++)Q.push(J[W].clone());return Q}function fW(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return s0.workingColorSpace}var dH={clone:q8,merge:W6},lX=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mX=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class z6 extends F6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lX,this.fragmentShader=mX,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=q8(J.uniforms),this.uniformsGroups=pX(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let $ in this.uniforms){let H=this.uniforms[$].value;if(H&&H.isTexture)Q.uniforms[$]={type:"t",value:H.toJSON(J).uuid};else if(H&&H.isColor)Q.uniforms[$]={type:"c",value:H.getHex()};else if(H&&H.isVector2)Q.uniforms[$]={type:"v2",value:H.toArray()};else if(H&&H.isVector3)Q.uniforms[$]={type:"v3",value:H.toArray()};else if(H&&H.isVector4)Q.uniforms[$]={type:"v4",value:H.toArray()};else if(H&&H.isMatrix3)Q.uniforms[$]={type:"m3",value:H.toArray()};else if(H&&H.isMatrix4)Q.uniforms[$]={type:"m4",value:H.toArray()};else Q.uniforms[$]={value:H}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let W={};for(let $ in this.extensions)if(this.extensions[$]===!0)W[$]=!0;if(Object.keys(W).length>0)Q.extensions=W;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let W in J.uniforms){let $=J.uniforms[W];switch(this.uniforms[W]={},$.type){case"t":this.uniforms[W].value=Q[$.value]||null;break;case"c":this.uniforms[W].value=new S0().setHex($.value);break;case"v2":this.uniforms[W].value=new L0().fromArray($.value);break;case"v3":this.uniforms[W].value=new A().fromArray($.value);break;case"v4":this.uniforms[W].value=new X1().fromArray($.value);break;case"m3":this.uniforms[W].value=new p0().fromArray($.value);break;case"m4":this.uniforms[W].value=new g0().fromArray($.value);break;default:this.uniforms[W].value=$.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let W in J.extensions)this.extensions[W]=J.extensions[W];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class yW extends z6{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class x9 extends F6{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new S0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new S0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new K6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class O6 extends x9{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new L0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return i0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new S0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new S0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new S0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return Q8('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){Q8('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class bW extends F6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class xW extends F6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function S9(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function S7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}function dX(J){function Q(Z,H){return J[Z]-J[H]}let W=J.length,$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Z;return $.sort(Q),$}function vZ(J,Q,W){let $=J.length,Z=new J.constructor($);for(let H=0,K=0;K!==$;++H){let Y=W[H]*Q;for(let X=0;X!==Q;++X)Z[K++]=J[Y+X]}return Z}function uX(J,Q,W,$){let Z=1,H=J[0];while(H!==void 0&&H[$]===void 0)H=J[Z++];if(H===void 0)return;let K=H[$];if(K===void 0)return;if(Array.isArray(K))do{if(K=H[$],K!==void 0)Q.push(H.time),W.push(...K);H=J[Z++]}while(H!==void 0);else if(K.toArray!==void 0)do{if(K=H[$],K!==void 0)Q.push(H.time),K.toArray(W,W.length);H=J[Z++]}while(H!==void 0);else do{if(K=H[$],K!==void 0)Q.push(H.time),W.push(K);H=J[Z++]}while(H!==void 0)}class V9{constructor(J,Q,W,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Q.constructor(W),this.sampleValues=Q,this.valueSize=W,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,W=this._cachedIndex,$=Q[W],Z=Q[W-1];J:{Q:{let H;W:{$:if(!(J<$)){for(let K=W+2;;){if($===void 0){if(J<Z)break $;return W=Q.length,this._cachedIndex=W,this.copySampleValue_(W-1)}if(W===K)break;if(Z=$,$=Q[++W],J<$)break Q}H=Q.length;break W}if(!(J>=Z)){let K=Q[1];if(J<K)W=2,Z=K;for(let Y=W-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===Y)break;if($=Z,Z=Q[--W-1],J>=Z)break Q}H=W,W=0;break W}break J}while(W<H){let K=W+H>>>1;if(J<Q[K])H=K;else W=K+1}if($=Q[W],Z=Q[W-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return W=Q.length,this._cachedIndex=W,this.copySampleValue_(W-1)}this._cachedIndex=W,this.intervalChanged_(W,Z,$)}return this.interpolate_(W,Z,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,W=this.sampleValues,$=this.valueSize,Z=J*$;for(let H=0;H!==$;++H)Q[H]=W[Z+H];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class gW extends V9{constructor(J,Q,W,$){super(J,Q,W,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,W){let $=this.parameterPositions,Z=J-2,H=J+1,K=$[Z],Y=$[H];if(K===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,K=2*Q-W;break;case 2402:Z=$.length-2,K=Q+$[Z]-$[Z+1];break;default:Z=J,K=W}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:H=J,Y=2*W-Q;break;case 2402:H=1,Y=W+$[1]-$[0];break;default:H=J-1,Y=Q}let X=(W-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-K),this._weightNext=X/(Y-W),this._offsetPrev=Z*U,this._offsetNext=H*U}interpolate_(J,Q,W,$){let Z=this.resultBuffer,H=this.sampleValues,K=this.valueSize,Y=J*K,X=Y-K,U=this._offsetPrev,G=this._offsetNext,N=this._weightPrev,E=this._weightNext,q=(W-Q)/($-Q),R=q*q,M=R*q,F=-N*M+2*N*R-N*q,O=(1+N)*M+(-1.5-2*N)*R+(-0.5+N)*q+1,k=(-1-E)*M+(1.5+E)*R+0.5*q,_=E*M-E*R;for(let B=0;B!==K;++B)Z[B]=F*H[U+B]+O*H[X+B]+k*H[Y+B]+_*H[G+B];return Z}}class kJ extends V9{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J,Q,W,$){let Z=this.resultBuffer,H=this.sampleValues,K=this.valueSize,Y=J*K,X=Y-K,U=(W-Q)/($-Q),G=1-U;for(let N=0;N!==K;++N)Z[N]=H[X+N]*G+H[Y+N]*U;return Z}}class pW extends V9{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class lW extends V9{interpolate_(J,Q,W,$){let Z=this.resultBuffer,H=this.sampleValues,K=this.valueSize,Y=J*K,X=Y-K,U=this.inTangents,G=this.outTangents;if(!U||!G){let q=(W-Q)/($-Q),R=1-q;for(let M=0;M!==K;++M)Z[M]=H[X+M]*R+H[Y+M]*q;return Z}let N=K*2,E=J-1;for(let q=0;q!==K;++q){let R=H[X+q],M=H[Y+q],F=E*N+q*2,O=G[F],k=G[F+1],_=J*N+q*2,B=U[_],C=U[_+1],P=nX(W,Q,O,B,$);Z[q]=uH(P,R,k,C,M)}return Z}}function uH(J,Q,W,$,Z){let H=1-J;return H*H*H*Q+3*H*H*J*W+3*H*J*J*$+J*J*J*Z}function cX(J,Q,W,$,Z){let H=1-J;return 3*H*H*(W-Q)+6*H*J*($-W)+3*J*J*(Z-$)}function nX(J,Q,W,$,Z){let H=(J-Q)/(Z-Q);for(let K=0;K<8;K++){let Y=uH(H,Q,W,$,Z)-J;if(Math.abs(Y)<0.0000000001)break;let X=cX(H,Q,W,$,Z);if(Math.abs(X)<0.0000000001)break;H=Math.max(0,Math.min(1,H-Y/X))}return H}class _6{constructor(J,Q,W,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=S9(Q,this.TimeBufferType),this.values=S9(W,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,W;if(Q.toJSON!==this.toJSON)W=Q.toJSON(J);else{W={name:J.name,times:S9(J.times,Array),values:S9(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)W.interpolation=$;if(S7(J.settings))W.settings={inTangents:S9(J.settings.inTangents,Array),outTangents:S9(J.settings.outTangents,Array)}}return W.type=J.ValueTypeName,W}InterpolantFactoryMethodDiscrete(J){return new pW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new kJ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new gW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new lW(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let W="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(W);return w0("KeyframeTrack:",W),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let W=0,$=Q.length;W!==$;++W)Q[W]+=J;if(S7(this.settings))fZ(this.settings.inTangents,J),fZ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let W=0,$=Q.length;W!==$;++W)Q[W]*=J;if(S7(this.settings))yZ(this.settings.inTangents,J),yZ(this.settings.outTangents,J)}return this}trim(J,Q){let W=this.times,$=W.length,Z=0,H=$-1;while(Z!==$&&W[Z]<J)++Z;while(H!==-1&&W[H]>Q)--H;if(++H,Z!==0||H!==$){if(Z>=H)H=Math.max(H,1),Z=H-1;let K=this.getValueSize();this.times=W.slice(Z,H),this.values=this.values.slice(Z*K,H*K)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)y0("KeyframeTrack: Invalid value size in track.",this),J=!1;let W=this.times,$=this.values,Z=W.length;if(Z===0)y0("KeyframeTrack: Track is empty.",this),J=!1;let H=null;for(let K=0;K!==Z;K++){let Y=W[K];if(typeof Y==="number"&&isNaN(Y)){y0("KeyframeTrack: Time is not a valid number.",this,K,Y),J=!1;break}if(H!==null&&H>Y){y0("KeyframeTrack: Out of order keys.",this,K,Y,H),J=!1;break}H=Y}if($!==void 0){if(oY($))for(let K=0,Y=$.length;K!==Y;++K){let X=$[K];if(isNaN(X)){y0("KeyframeTrack: Value is not a valid number.",this,K,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),W=this.getValueSize(),$=this.getInterpolation()===2302,Z=J.length-1,H=1;for(let K=1;K<Z;++K){let Y=!1,X=J[K],U=J[K+1];if(X!==U&&(K!==1||X!==J[0]))if(!$){let G=K*W,N=G-W,E=G+W;for(let q=0;q!==W;++q){let R=Q[G+q];if(R!==Q[N+q]||R!==Q[E+q]){Y=!0;break}}}else Y=!0;if(Y){if(K!==H){J[H]=J[K];let G=K*W,N=H*W;for(let E=0;E!==W;++E)Q[N+E]=Q[G+E]}++H}}if(Z>0){J[H]=J[Z];for(let K=Z*W,Y=H*W,X=0;X!==W;++X)Q[Y+X]=Q[K+X];++H}if(H!==J.length)this.times=J.slice(0,H),this.values=Q.slice(0,H*W);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),$=new this.constructor(this.name,J,Q);if($.createInterpolant=this.createInterpolant,S7(this.settings))$.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return $}}function fZ(J,Q){for(let W=0,$=J.length;W!==$;W+=2)J[W]+=Q}function yZ(J,Q){for(let W=0,$=J.length;W!==$;W+=2)J[W]*=Q}_6.prototype.ValueTypeName="";_6.prototype.TimeBufferType=Float32Array;_6.prototype.ValueBufferType=Float32Array;_6.prototype.DefaultInterpolation=2301;class g9 extends _6{constructor(J,Q,W){super(J,Q,W)}}g9.prototype.ValueTypeName="bool";g9.prototype.ValueBufferType=Array;g9.prototype.DefaultInterpolation=2300;g9.prototype.InterpolantFactoryMethodLinear=void 0;g9.prototype.InterpolantFactoryMethodSmooth=void 0;class VJ extends _6{constructor(J,Q,W,$){super(J,Q,W,$)}}VJ.prototype.ValueTypeName="color";class p9 extends _6{constructor(J,Q,W,$){super(J,Q,W,$)}}p9.prototype.ValueTypeName="number";class mW extends V9{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J,Q,W,$){let Z=this.resultBuffer,H=this.sampleValues,K=this.valueSize,Y=(W-Q)/($-Q),X=J*K;for(let U=X+K;X!==U;X+=4)M1.slerpFlat(Z,0,H,X-K,H,X,Y);return Z}}class l9 extends _6{constructor(J,Q,W,$){super(J,Q,W,$)}InterpolantFactoryMethodLinear(J){return new mW(this.times,this.values,this.getValueSize(),J)}}l9.prototype.ValueTypeName="quaternion";l9.prototype.InterpolantFactoryMethodSmooth=void 0;class m9 extends _6{constructor(J,Q,W){super(J,Q,W)}}m9.prototype.ValueTypeName="string";m9.prototype.ValueBufferType=Array;m9.prototype.DefaultInterpolation=2300;m9.prototype.InterpolantFactoryMethodLinear=void 0;m9.prototype.InterpolantFactoryMethodSmooth=void 0;class F8 extends _6{constructor(J,Q,W,$){super(J,Q,W,$)}}F8.prototype.ValueTypeName="vector";class d8{constructor(J="",Q=-1,W=[],$=2500){if(this.name=J,this.tracks=W,this.duration=Q,this.blendMode=$,this.uuid=J9(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],W=J.tracks,$=1/(J.fps||1);for(let H=0,K=W.length;H!==K;++H)Q.push(iX(W[H]).scale($));let Z=new this(J.name,J.duration,Q,J.blendMode);return Z.uuid=J.uuid,Z.userData=JSON.parse(J.userData||"{}"),Z}static toJSON(J){let Q=[],W=J.tracks,$={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let Z=0,H=W.length;Z!==H;++Z)Q.push(_6.toJSON(W[Z]));return $}static CreateFromMorphTargetSequence(J,Q,W,$){let Z=Q.length,H=[];for(let K=0;K<Z;K++){let Y=[],X=[];Y.push((K+Z-1)%Z,K,(K+1)%Z),X.push(0,1,0);let U=dX(Y);if(Y=vZ(Y,1,U),X=vZ(X,1,U),!$&&Y[0]===0)Y.push(Z),X.push(X[0]);H.push(new p9(".morphTargetInfluences["+Q[K].name+"]",Y,X).scale(1/W))}return new this(J,-1,H)}static findByName(J,Q){let W=J;if(!Array.isArray(J)){let $=J;W=$.geometry&&$.geometry.animations||$.animations}for(let $=0;$<W.length;$++)if(W[$].name===Q)return W[$];return null}static CreateClipsFromMorphTargetSequences(J,Q,W){let $={},Z=/^([\w-]*?)([\d]+)$/;for(let K=0,Y=J.length;K<Y;K++){let X=J[K],U=X.name.match(Z);if(U&&U.length>1){let G=U[1],N=$[G];if(!N)$[G]=N=[];N.push(X)}}let H=[];for(let K in $)H.push(this.CreateFromMorphTargetSequence(K,$[K],Q,W));return H}resetDuration(){let J=this.tracks,Q=0;for(let W=0,$=J.length;W!==$;++W){let Z=this.tracks[W];Q=Math.max(Q,Z.times[Z.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let W=0;W<this.tracks.length;W++)J.push(this.tracks[W].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function sX(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return p9;case"vector":case"vector2":case"vector3":case"vector4":return F8;case"color":return VJ;case"quaternion":return l9;case"bool":case"boolean":return g9;case"string":return m9}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function iX(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=sX(J.type);if(J.times===void 0){let $=[],Z=[];uX(J.keys,$,Z,"value"),J.times=$,J.values=Z}let W;if(Q.parse!==void 0)W=Q.parse(J);else W=new Q(J.name,J.times,J.values,J.interpolation);if(S7(J.settings))W.settings={inTangents:S9(J.settings.inTangents,Float32Array),outTangents:S9(J.settings.outTangents,Float32Array)};return W}var a6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(bZ(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(bZ(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function bZ(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class dW{constructor(J,Q,W){let $=this,Z=!1,H=0,K=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=W,this._abortController=null,this.itemStart=function(U){if(K++,Z===!1){if($.onStart!==void 0)$.onStart(U,H,K)}Z=!0},this.itemEnd=function(U){if(H++,$.onProgress!==void 0)$.onProgress(U,H,K);if(H===K){if(Z=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(U){if($.onError!==void 0)$.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,G){return X.push(U,G),this},this.removeHandler=function(U){let G=X.indexOf(U);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(U){for(let G=0,N=X.length;G<N;G+=2){let E=X[G],q=X[G+1];if(E.global)E.lastIndex=0;if(E.test(U))return q}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var cH=new dW;class D9{constructor(J){if(this.manager=J!==void 0?J:cH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let W=this;return new Promise(function($,Z){W.load(J,$,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}D9.DEFAULT_MATERIAL_NAME="__DEFAULT";var O9={};class nH extends Error{constructor(J,Q){super(J);this.response=Q}}class e7 extends D9{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,W,$){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=a6.get(`file:${J}`);if(Z!==void 0){this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0);return}if(O9[J]!==void 0){O9[J].push({onLoad:Q,onProgress:W,onError:$});return}O9[J]=[],O9[J].push({onLoad:Q,onProgress:W,onError:$});let H=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),K=this.mimeType,Y=this.responseType;fetch(H).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)w0("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||X.body===void 0||X.body.getReader===void 0)return X;let U=O9[J],G=X.body.getReader(),N=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),E=N?parseInt(N):0,q=E!==0,R=0,M=new ReadableStream({start(F){O();function O(){G.read().then(({done:k,value:_})=>{if(k)F.close();else{R+=_.byteLength;let B=new ProgressEvent("progress",{lengthComputable:q,loaded:R,total:E});for(let C=0,P=U.length;C<P;C++){let L=U[C];if(L.onProgress)L.onProgress(B)}F.enqueue(_),O()}},(k)=>{F.error(k)})}}});return new Response(M)}else throw new nH(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(Y){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((U)=>{return new DOMParser().parseFromString(U,K)});case"json":return X.json();default:if(K==="")return X.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(K),N=G&&G[1]?G[1].toLowerCase():void 0,E=new TextDecoder(N);return X.arrayBuffer().then((q)=>E.decode(q))}}}).then((X)=>{a6.add(`file:${J}`,X);let U=O9[J];delete O9[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onLoad)E.onLoad(X)}}).catch((X)=>{let U=O9[J];if(U===void 0)throw this.manager.itemError(J),X;delete O9[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onError)E.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var b8=new WeakMap;class uW extends D9{constructor(J){super(J)}load(J,Q,W,$){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,H=a6.get(`image:${J}`);if(H!==void 0){if(H.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(H);Z.manager.itemEnd(J)},0);else{let G=b8.get(H);if(G===void 0)G=[],b8.set(H,G);G.push({onLoad:Q,onError:$})}return H}let K=l8("img");function Y(){if(U(),Q)Q(this);let G=b8.get(this)||[];for(let N=0;N<G.length;N++){let E=G[N];if(E.onLoad)E.onLoad(this)}b8.delete(this),Z.manager.itemEnd(J)}function X(G){if(U(),$)$(G);a6.remove(`image:${J}`);let N=b8.get(this)||[];for(let E=0;E<N.length;E++){let q=N[E];if(q.onError)q.onError(G)}b8.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){K.removeEventListener("load",Y,!1),K.removeEventListener("error",X,!1)}if(K.addEventListener("load",Y,!1),K.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)K.crossOrigin=this.crossOrigin}return a6.add(`image:${J}`,K),Z.manager.itemStart(J),K.fetchPriority=this.priority,K.src=J,K}}class H7 extends D9{constructor(J){super(J)}load(J,Q,W,$){let Z=new D1,H=new uW(this.manager);return H.setPriority(this.priority),H.setCache(this.cache),H.setCrossOrigin(this.crossOrigin),H.setPath(this.path),H.load(J,function(K){if(Z.image=K,Z.needsUpdate=!0,Q!==void 0)Q(Z)},W,$),Z}}class K7 extends E1{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new S0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class DJ extends K7{constructor(J,Q,W){super(J,W);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(E1.DEFAULT_UP),this.updateMatrix(),this.groundColor=new S0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var FQ=new g0,xZ=new A,gZ=new A;class J5{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new g0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $8,this._frameExtents=new L0(1,1),this._viewportCount=1,this._viewports=[new X1(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;xZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(xZ),gZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(gZ),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,W,$){FQ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W.setFromProjectionMatrix(FQ,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,H=$?$.z/Z.x:1,K=$?$.w/Z.y:1,Y=$?$.x/Z.x:0,X=$?$.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*H,0,0,0.5*H+Y,0,0.5*K,0,0.5*K+X,0,0,1,0,0,0,0,1);else Q.set(0.5*H,0,0,0.5*H+Y,0,0.5*K,0,0.5*K+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(FQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var d5=new A,u5=new M1,o6=new A;class BJ extends E1{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new g0,this.projectionMatrix=new g0,this.projectionMatrixInverse=new g0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(d5,u5,o6),o6.x===1&&o6.y===1&&o6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(d5,u5,o6.set(1,1,1)).invert()}updateWorldMatrix(J,Q,W=!1){if(super.updateWorldMatrix(J,Q,W),this.matrixWorld.decompose(d5,u5,o6),o6.x===1&&o6.y===1&&o6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(d5,u5,o6.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var T9=new A,pZ=new L0,lZ=new L0;class l1 extends BJ{constructor(J=50,Q=1,W=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=W,this.far=$,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=W8*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(j7*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return W8*2*Math.atan(Math.tan(j7*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,W){T9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(T9.x,T9.y).multiplyScalar(-J/T9.z),T9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),W.set(T9.x,T9.y).multiplyScalar(-J/T9.z)}getViewSize(J,Q){return this.getViewBounds(J,pZ,lZ),Q.subVectors(lZ,pZ)}setViewOffset(J,Q,W,$,Z,H){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=W,this.view.offsetY=$,this.view.width=Z,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(j7*0.5*this.fov)/this.zoom,W=2*Q,$=this.aspect*W,Z=-0.5*$,H=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=H;Z+=H.offsetX*$/Y,Q-=H.offsetY*W/X,$*=H.width/Y,W*=H.height/X}let K=this.filmOffset;if(K!==0)Z+=J*K/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+$,Q,Q-W,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class sH extends J5{constructor(){super(new l1(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,W=W8*2*J.angle*this.focus,$=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if(W!==Q.fov||$!==Q.aspect||Z!==Q.far)Q.fov=W,Q.aspect=$,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class Y7 extends K7{constructor(J,Q,W=0,$=Math.PI/3,Z=0,H=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(E1.DEFAULT_UP),this.updateMatrix(),this.target=new E1,this.distance=W,this.angle=$,this.penumbra=Z,this.decay=H,this.map=null,this.shadow=new sH}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class iH extends J5{constructor(){super(new l1(90,1,0.5,500));this.isPointLightShadow=!0}}class Q9 extends K7{constructor(J,Q,W=0,$=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=W,this.decay=$,this.shadow=new iH}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class X7 extends BJ{constructor(J=-1,Q=1,W=1,$=-1,Z=0.1,H=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=W,this.bottom=$,this.near=Z,this.far=H,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,W,$,Z,H){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=W,this.view.offsetY=$,this.view.width=Z,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),W=(this.right+this.left)/2,$=(this.top+this.bottom)/2,Z=W-J,H=W+J,K=$+Q,Y=$-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,H=Z+X*this.view.width,K-=U*this.view.offsetY,Y=K-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,H,K,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class oH extends J5{constructor(){super(new X7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class U7 extends K7{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(E1.DEFAULT_UP),this.updateMatrix(),this.target=new E1,this.shadow=new oH}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class d9{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}var RQ=new WeakMap;class zJ extends D9{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")w0("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")w0("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,W,$){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,H=a6.get(`image-bitmap:${J}`);if(H!==void 0){if(Z.manager.itemStart(J),H.then){H.then((X)=>{if(RQ.has(H)===!0){if($)$(RQ.get(H));Z.manager.itemError(J),Z.manager.itemEnd(J)}else{if(Q)Q(X);Z.manager.itemEnd(J)}});return}setTimeout(function(){if(Q)Q(H);Z.manager.itemEnd(J)},0);return}let K={};K.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",K.headers=this.requestHeader,K.priority=this.priority,K.cache=this.cache,K.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Y=fetch(J,K).then(function(X){return X.blob()}).then(function(X){return createImageBitmap(X,Object.assign({},Z.options,{colorSpaceConversion:"none"}))}).then(function(X){if(a6.add(`image-bitmap:${J}`,X),Q)Q(X);return Z.manager.itemEnd(J),X}).catch(function(X){if($)$(X);RQ.set(Y,X),a6.remove(`image-bitmap:${J}`),Z.manager.itemError(J),Z.manager.itemEnd(J)});a6.add(`image-bitmap:${J}`,Y),Z.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var x8=-90,g8=1;class Q5 extends E1{constructor(J,Q,W){super();this.type="CubeCamera",this.renderTarget=W,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new l1(x8,g8,J,Q);$.layers=this.layers,this.add($);let Z=new l1(x8,g8,J,Q);Z.layers=this.layers,this.add(Z);let H=new l1(x8,g8,J,Q);H.layers=this.layers,this.add(H);let K=new l1(x8,g8,J,Q);K.layers=this.layers,this.add(K);let Y=new l1(x8,g8,J,Q);Y.layers=this.layers,this.add(Y);let X=new l1(x8,g8,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[W,$,Z,H,K,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)W.up.set(0,1,0),W.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),H.up.set(0,0,1),H.lookAt(0,-1,0),K.up.set(0,1,0),K.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)W.up.set(0,-1,0),W.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),H.up.set(0,0,-1),H.lookAt(0,-1,0),K.up.set(0,-1,0),K.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:W,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,H,K,Y,X,U]=this.children,G=J.getRenderTarget(),N=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),q=J.xr.enabled;J.xr.enabled=!1;let R=W.texture.mipmapsAutoUpdate;W.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget(W,0,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget(W,1,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget(W,2,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget(W,3,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget(W,4,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),W.texture.mipmapsAutoUpdate=R,J.setRenderTarget(W,5,$),M&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(G,N,E),J.xr.enabled=q,W.texture.needsPMREMUpdate=!0}}class cW extends l1{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}class nW{constructor(J,Q,W){this.binding=J,this.valueSize=W;let $,Z,H;switch(Q){case"quaternion":$=this._slerp,Z=this._slerpAdditive,H=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(W*6),this._workIndex=5;break;case"string":case"bool":$=this._select,Z=this._select,H=this._setAdditiveIdentityOther,this.buffer=Array(W*5);break;default:$=this._lerp,Z=this._lerpAdditive,H=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(W*5)}this._mixBufferRegion=$,this._mixBufferRegionAdditive=Z,this._setIdentity=H,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(J,Q){let W=this.buffer,$=this.valueSize,Z=J*$+$,H=this.cumulativeWeight;if(H===0){for(let K=0;K!==$;++K)W[Z+K]=W[K];H=Q}else{H+=Q;let K=Q/H;this._mixBufferRegion(W,Z,0,K,$)}this.cumulativeWeight=H}accumulateAdditive(J){let Q=this.buffer,W=this.valueSize,$=W*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(Q,$,0,J,W),this.cumulativeWeightAdditive+=J}apply(J){let Q=this.valueSize,W=this.buffer,$=J*Q+Q,Z=this.cumulativeWeight,H=this.cumulativeWeightAdditive,K=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,Z<1){let Y=Q*this._origIndex;this._mixBufferRegion(W,$,Y,1-Z,Q)}if(H>0)this._mixBufferRegionAdditive(W,$,this._addIndex*Q,1,Q);for(let Y=Q,X=Q+Q;Y!==X;++Y)if(W[Y]!==W[Y+Q]){K.setValue(W,$);break}}saveOriginalState(){let J=this.binding,Q=this.buffer,W=this.valueSize,$=W*this._origIndex;J.getValue(Q,$);for(let Z=W,H=$;Z!==H;++Z)Q[Z]=Q[$+Z%W];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let J=this.valueSize*3;this.binding.setValue(this.buffer,J)}_setAdditiveIdentityNumeric(){let J=this._addIndex*this.valueSize,Q=J+this.valueSize;for(let W=J;W<Q;W++)this.buffer[W]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let J=this._origIndex*this.valueSize,Q=this._addIndex*this.valueSize;for(let W=0;W<this.valueSize;W++)this.buffer[Q+W]=this.buffer[J+W]}_select(J,Q,W,$,Z){if($>=0.5)for(let H=0;H!==Z;++H)J[Q+H]=J[W+H]}_slerp(J,Q,W,$){M1.slerpFlat(J,Q,J,Q,J,W,$)}_slerpAdditive(J,Q,W,$,Z){let H=this._workIndex*Z;M1.multiplyQuaternionsFlat(J,H,J,Q,J,W),M1.slerpFlat(J,Q,J,Q,J,H,$)}_lerp(J,Q,W,$,Z){let H=1-$;for(let K=0;K!==Z;++K){let Y=Q+K;J[Y]=J[Y]*H+J[W+K]*$}}_lerpAdditive(J,Q,W,$,Z){for(let H=0;H!==Z;++H){let K=Q+H;J[K]=J[K]+J[W+H]*$}}}var sW="\\[\\]\\.:\\/",oX=new RegExp("["+sW+"]","g"),iW="[^"+sW+"]",aX="[^"+sW.replace("\\.","")+"]",rX=/((?:WC+[\/:])*)/.source.replace("WC",iW),tX=/(WCOD+)?/.source.replace("WCOD",aX),eX=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iW),JU=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iW),QU=new RegExp("^"+rX+tX+eX+JU+"$"),WU=["material","materials","bones","map"];class aH{constructor(J,Q,W){let $=W||Q1.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,$)}getValue(J,Q){this.bind();let W=this._targetGroup.nCachedObjects_,$=this._bindings[W];if($!==void 0)$.getValue(J,Q)}setValue(J,Q){let W=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Z=W.length;$!==Z;++$)W[$].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=J.length;Q!==W;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=J.length;Q!==W;++Q)J[Q].unbind()}}class Q1{constructor(J,Q,W){this.path=Q,this.parsedPath=W||Q1.parseTrackName(Q),this.node=Q1.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,W){if(!(J&&J.isAnimationObjectGroup))return new Q1(J,Q,W);else return new Q1.Composite(J,Q,W)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(oX,"")}static parseTrackName(J){let Q=QU.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let W={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},$=W.nodeName&&W.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let Z=W.nodeName.substring($+1);if(WU.indexOf(Z)!==-1)W.nodeName=W.nodeName.substring(0,$),W.objectName=Z}if(W.propertyName===null||W.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return W}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let W=J.skeleton.getBoneByName(Q);if(W!==void 0)return W}if(J.children){let W=function(Z){for(let H=0;H<Z.length;H++){let K=Z[H];if(K.name===Q||K.uuid===Q)return K;let Y=W(K.children);if(Y)return Y}return null},$=W(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)J[Q++]=W[$]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,W=Q.objectName,$=Q.propertyName,Z=Q.propertyIndex;if(!J)J=Q1.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){w0("PropertyBinding: No target node found for track: "+this.path+".");return}if(W){let X=Q.objectIndex;switch(W){case"materials":if(!J.material){y0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){y0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){y0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){y0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){y0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[W]===void 0){y0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[W]}if(X!==void 0){if(J[X]===void 0){y0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let H=J[$];if(H===void 0){let X=Q.nodeName;y0("PropertyBinding: Trying to update property for track: "+X+"."+$+" but it wasn't found.",J);return}let K=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)K=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)K=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){y0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){y0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}Y=this.BindingType.ArrayElement,this.resolvedProperty=H,this.propertyIndex=Z}else if(H.fromArray!==void 0&&H.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=H;else if(Array.isArray(H))Y=this.BindingType.EntireArray,this.resolvedProperty=H;else this.propertyName=$;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][K]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Q1.Composite=aH;Q1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Q1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Q1.prototype.GetterByBindingType=[Q1.prototype._getValue_direct,Q1.prototype._getValue_array,Q1.prototype._getValue_arrayElement,Q1.prototype._getValue_toArray];Q1.prototype.SetterByBindingTypeAndVersioning=[[Q1.prototype._setValue_direct,Q1.prototype._setValue_direct_setNeedsUpdate,Q1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Q1.prototype._setValue_array,Q1.prototype._setValue_array_setNeedsUpdate,Q1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Q1.prototype._setValue_arrayElement,Q1.prototype._setValue_arrayElement_setNeedsUpdate,Q1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Q1.prototype._setValue_fromArray,Q1.prototype._setValue_fromArray_setNeedsUpdate,Q1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class oW{constructor(J,Q,W=null,$=Q.blendMode){this._mixer=J,this._clip=Q,this._localRoot=W,this.blendMode=$;let Z=Q.tracks,H=Z.length,K=Array(H),Y={endingStart:2400,endingEnd:2400};for(let X=0;X!==H;++X){let U=Z[X].createInterpolant(null);K[X]=U,U.settings=Y}this._interpolantSettings=Y,this._interpolants=K,this._propertyBindings=Array(H),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(J){return this._startTime=J,this}setLoop(J,Q){return this.loop=J,this.repetitions=Q,this}setEffectiveWeight(J){return this.weight=J,this._effectiveWeight=this.enabled?J:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(J){return this._scheduleFading(J,0,1)}fadeOut(J){return this._scheduleFading(J,1,0)}crossFadeFrom(J,Q,W=!1){if(J.fadeOut(Q),this.fadeIn(Q),W===!0){let $=this._clip.duration,Z=J._clip.duration,H=Z/$,K=$/Z;J._restoreTimeScale=J.timeScale,this._restoreTimeScale=this.timeScale,J.warp(1,H,Q),this.warp(K,1,Q)}return this}crossFadeTo(J,Q,W=!1){return J.crossFadeFrom(this,Q,W)}stopFading(){let J=this._weightInterpolant;if(J!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}setEffectiveTimeScale(J){return this.timeScale=J,this._effectiveTimeScale=this.paused?0:J,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(J){return this.timeScale=this._clip.duration/J,this.stopWarping()}syncWith(J){return this.time=J.time,this.timeScale=J.timeScale,this.stopWarping()}halt(J){return this.warp(this._effectiveTimeScale,0,J)}warp(J,Q,W){let $=this._mixer,Z=$.time,H=this.timeScale,K=this._timeScaleInterpolant;if(K===null)K=$._lendControlInterpolant(),this._timeScaleInterpolant=K;let{parameterPositions:Y,sampleValues:X}=K;return Y[0]=Z,Y[1]=Z+W,X[0]=J/H,X[1]=Q/H,this}stopWarping(){let J=this._timeScaleInterpolant;if(J!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(J,Q,W,$){if(!this.enabled){this._updateWeight(J);return}let Z=this._startTime;if(Z!==null){let Y=(J-Z)*W;if(Y<0||W===0)Q=0;else this._startTime=null,Q=W*Y}Q*=this._updateTimeScale(J);let H=this._updateTime(Q),K=this._updateWeight(J);if(K>0){let Y=this._interpolants,X=this._propertyBindings;switch(this.blendMode){case 2501:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(H),X[U].accumulateAdditive(K);break;case 2500:default:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(H),X[U].accumulate($,K)}}}_updateWeight(J){let Q=0;if(this.enabled){Q=this.weight;let W=this._weightInterpolant;if(W!==null){let $=W.evaluate(J)[0];if(Q*=$,J>W.parameterPositions[1]){if(this.stopFading(),$===0)this.enabled=!1}}}return this._effectiveWeight=Q,Q}_updateTimeScale(J){let Q=0;if(!this.paused){Q=this.timeScale;let W=this._timeScaleInterpolant;if(W!==null){let $=W.evaluate(J)[0];if(Q*=$,J>W.parameterPositions[1]){if(Q===0)this.paused=!0;else{if(this._restoreTimeScale!==null)Q=this._restoreTimeScale;this.timeScale=Q}this.stopWarping()}}}return this._effectiveTimeScale=Q,Q}_updateTime(J){let Q=this._clip.duration,W=this.loop,$=this.time+J,Z=this._loopCount,H=W===2202;if(J===0){if(Z===-1)return $;return H&&(Z&1)===1?Q-$:$}if(W===2200){if(Z===-1)this._loopCount=0,this._setEndings(!0,!0,!1);J:{if($>=Q)$=Q;else if($<0)$=0;else{this.time=$;break J}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=$,this._mixer.dispatchEvent({type:"finished",action:this,direction:J<0?-1:1})}}else{if(Z===-1)if(J>=0)Z=0,this._setEndings(!0,this.repetitions===0,H);else this._setEndings(this.repetitions===0,!0,H);if($>=Q||$<0){let K=Math.floor($/Q);$-=Q*K,Z+=Math.abs(K);let Y=this.repetitions-Z;if(Y<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;$=J>0?Q:0,this.time=$,this._mixer.dispatchEvent({type:"finished",action:this,direction:J>0?1:-1})}else{if(Y===1){let X=J<0;this._setEndings(X,!X,H)}else this._setEndings(!1,!1,H);this._loopCount=Z,this.time=$,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:K})}}else this._loopCount=Z,this.time=$;if(H&&(Z&1)===1)return Q-$}return $}_setEndings(J,Q,W){let $=this._interpolantSettings;if(W)$.endingStart=2401,$.endingEnd=2401;else{if(J)$.endingStart=this.zeroSlopeAtStart?2401:2400;else $.endingStart=2402;if(Q)$.endingEnd=this.zeroSlopeAtEnd?2401:2400;else $.endingEnd=2402}}_scheduleFading(J,Q,W){let $=this._mixer,Z=$.time,H=this._weightInterpolant;if(H===null)H=$._lendControlInterpolant(),this._weightInterpolant=H;let{parameterPositions:K,sampleValues:Y}=H;return K[0]=Z,Y[0]=Q,K[1]=Z+J,Y[1]=W,this}}var $U=new Float32Array(1);class _J extends e6{constructor(J){super();if(this._root=J,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(J,Q){let W=J._localRoot||this._root,$=J._clip.tracks,Z=$.length,H=J._propertyBindings,K=J._interpolants,Y=W.uuid,X=this._bindingsByRootAndName,U=X[Y];if(U===void 0)U={},X[Y]=U;for(let G=0;G!==Z;++G){let N=$[G],E=N.name,q=U[E];if(q!==void 0)++q.referenceCount,H[G]=q;else{if(q=H[G],q!==void 0){if(q._cacheIndex===null)++q.referenceCount,this._addInactiveBinding(q,Y,E);continue}let R=Q&&Q._propertyBindings[G].binding.parsedPath;q=new nW(Q1.create(W,E,R),N.ValueTypeName,N.getValueSize()),++q.referenceCount,this._addInactiveBinding(q,Y,E),H[G]=q}K[G].resultBuffer=q.buffer}}_activateAction(J){if(!this._isActiveAction(J)){if(J._cacheIndex===null){let W=(J._localRoot||this._root).uuid,$=J._clip.uuid,Z=this._actionsByClip[$];this._bindAction(J,Z&&Z.knownActions[0]),this._addInactiveAction(J,$,W)}let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(Z.useCount++===0)this._lendBinding(Z),Z.saveOriginalState()}this._lendAction(J)}}_deactivateAction(J){if(this._isActiveAction(J)){let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(--Z.useCount===0)Z.restoreOriginalState(),this._takeBackBinding(Z)}this._takeBackAction(J)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let J=this;this.stats={actions:{get total(){return J._actions.length},get inUse(){return J._nActiveActions}},bindings:{get total(){return J._bindings.length},get inUse(){return J._nActiveBindings}},controlInterpolants:{get total(){return J._controlInterpolants.length},get inUse(){return J._nActiveControlInterpolants}}}}_isActiveAction(J){let Q=J._cacheIndex;return Q!==null&&Q<this._nActiveActions}_addInactiveAction(J,Q,W){let $=this._actions,Z=this._actionsByClip,H=Z[Q];if(H===void 0)H={knownActions:[J],actionByRoot:{}},J._byClipCacheIndex=0,Z[Q]=H;else{let K=H.knownActions;J._byClipCacheIndex=K.length,K.push(J)}J._cacheIndex=$.length,$.push(J),H.actionByRoot[W]=J}_removeInactiveAction(J){let Q=this._actions,W=Q[Q.length-1],$=J._cacheIndex;W._cacheIndex=$,Q[$]=W,Q.pop(),J._cacheIndex=null;let Z=J._clip.uuid,H=this._actionsByClip,K=H[Z],Y=K.knownActions,X=Y[Y.length-1],U=J._byClipCacheIndex;X._byClipCacheIndex=U,Y[U]=X,Y.pop(),J._byClipCacheIndex=null;let G=K.actionByRoot,N=(J._localRoot||this._root).uuid;if(delete G[N],Y.length===0)delete H[Z];this._removeInactiveBindingsForAction(J)}_removeInactiveBindingsForAction(J){let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(--Z.referenceCount===0)this._removeInactiveBinding(Z)}}_lendAction(J){let Q=this._actions,W=J._cacheIndex,$=this._nActiveActions++,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_takeBackAction(J){let Q=this._actions,W=J._cacheIndex,$=--this._nActiveActions,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_addInactiveBinding(J,Q,W){let $=this._bindingsByRootAndName,Z=this._bindings,H=$[Q];if(H===void 0)H={},$[Q]=H;H[W]=J,J._cacheIndex=Z.length,Z.push(J)}_removeInactiveBinding(J){let Q=this._bindings,W=J.binding,$=W.rootNode.uuid,Z=W.path,H=this._bindingsByRootAndName,K=H[$],Y=Q[Q.length-1],X=J._cacheIndex;if(Y._cacheIndex=X,Q[X]=Y,Q.pop(),delete K[Z],Object.keys(K).length===0)delete H[$]}_lendBinding(J){let Q=this._bindings,W=J._cacheIndex,$=this._nActiveBindings++,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_takeBackBinding(J){let Q=this._bindings,W=J._cacheIndex,$=--this._nActiveBindings,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_lendControlInterpolant(){let J=this._controlInterpolants,Q=this._nActiveControlInterpolants++,W=J[Q];if(W===void 0)W=new kJ(new Float32Array(2),new Float32Array(2),1,$U),W.__cacheIndex=Q,J[Q]=W;return W}_takeBackControlInterpolant(J){let Q=this._controlInterpolants,W=J.__cacheIndex,$=--this._nActiveControlInterpolants,Z=Q[$];J.__cacheIndex=$,Q[$]=J,Z.__cacheIndex=W,Q[W]=Z}clipAction(J,Q,W){let $=Q||this._root,Z=$.uuid,H=typeof J==="string"?d8.findByName($,J):J,K=H!==null?H.uuid:J,Y=this._actionsByClip[K],X=null;if(W===void 0)if(H!==null)W=H.blendMode;else W=2500;if(Y!==void 0){let G=Y.actionByRoot[Z];if(G!==void 0&&G.blendMode===W)return G;if(X=Y.knownActions[0],H===null)H=X._clip}if(H===null)return null;let U=new oW(this,H,Q,W);return this._bindAction(U,X),this._addInactiveAction(U,K,Z),U}existingAction(J,Q){let W=Q||this._root,$=W.uuid,Z=typeof J==="string"?d8.findByName(W,J):J,H=Z?Z.uuid:J,K=this._actionsByClip[H];if(K!==void 0)return K.actionByRoot[$]||null;return null}stopAllAction(){let J=this._actions,Q=this._nActiveActions;for(let W=Q-1;W>=0;--W)J[W].stop();return this}update(J){J*=this.timeScale;let Q=this._actions,W=this._nActiveActions,$=this.time+=J,Z=Math.sign(J),H=this._accuIndex^=1;for(let X=0;X!==W;++X)Q[X]._update($,J,Z,H);let K=this._bindings,Y=this._nActiveBindings;for(let X=0;X!==Y;++X)K[X].apply(H);return this}setTime(J){this.time=0;for(let Q=0;Q<this._actions.length;Q++)this._actions[Q].time=0;return this.update(J)}getRoot(){return this._root}uncacheClip(J){let Q=this._actions,W=J.uuid,$=this._actionsByClip,Z=$[W];if(Z!==void 0){let H=Z.knownActions;for(let K=0,Y=H.length;K!==Y;++K){let X=H[K];this._deactivateAction(X);let U=X._cacheIndex,G=Q[Q.length-1];X._cacheIndex=null,X._byClipCacheIndex=null,G._cacheIndex=U,Q[U]=G,Q.pop(),this._removeInactiveBindingsForAction(X)}delete $[W]}}uncacheRoot(J){let Q=J.uuid,W=this._actionsByClip;for(let H in W){let K=W[H].actionByRoot,Y=K[Q];if(Y!==void 0)this._deactivateAction(Y),this._removeInactiveAction(Y)}let $=this._bindingsByRootAndName,Z=$[Q];if(Z!==void 0)for(let H in Z){let K=Z[H];K.restoreOriginalState(),this._removeInactiveBinding(K)}}uncacheAction(J,Q){let W=this.existingAction(J,Q);if(W!==null)this._deactivateAction(W),this._removeInactiveAction(W)}}var mZ=new g0;class CJ{constructor(J,Q,W=0,$=1/0){this.ray=new G8(J,Q),this.near=W,this.far=$,this.camera=null,this.layers=new d7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else y0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return mZ.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mZ),this}intersectObject(J,Q=!0,W=[]){return MQ(J,this,W,Q),W.sort(dZ),W}intersectObjects(J,Q=!0,W=[]){for(let $=0,Z=J.length;$<Z;$++)MQ(J[$],this,W,Q);return W.sort(dZ),W}}function dZ(J,Q){return J.distance-Q.distance}function MQ(J,Q,W,$){let Z=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,W)===!1)Z=!1}if(Z===!0&&$===!0){let H=J.children;for(let K=0,Y=H.length;K<Y;K++)MQ(H[K],Q,W,!0)}}class rH{static{this.prototype.isMatrix2=!0}constructor(J,Q,W,$){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,W,$)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let W=0;W<4;W++)this.elements[W]=J[W+Q];return this}set(J,Q,W,$){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=W,Z[3]=$,this}}function aW(J,Q,W,$){let Z=ZU($);switch(W){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${W} format.`)}function ZU(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)w0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function kK(){let J=null,Q=!1,W=null,$=null;function Z(H,K){$=J.requestAnimationFrame(Z),W(H,K)}return{start:function(){if(Q===!0)return;if(W===null)return;if(J===null)return;$=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame($);Q=!1},setAnimationLoop:function(H){W=H},setContext:function(H){J=H}}}function HU(J){let Q=new WeakMap;function W(Y,X){let{array:U,usage:G}=Y,N=U.byteLength,E=J.createBuffer();J.bindBuffer(X,E),J.bufferData(X,U,G),Y.onUploadCallback();let q;if(U instanceof Float32Array)q=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)q=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(Y.isFloat16BufferAttribute)q=J.HALF_FLOAT;else q=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)q=J.SHORT;else if(U instanceof Uint32Array)q=J.UNSIGNED_INT;else if(U instanceof Int32Array)q=J.INT;else if(U instanceof Int8Array)q=J.BYTE;else if(U instanceof Uint8Array)q=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)q=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:E,type:q,bytesPerElement:U.BYTES_PER_ELEMENT,version:Y.version,size:N}}function $(Y,X,U){let{array:G,updateRanges:N}=X;if(J.bindBuffer(U,Y),N.length===0)J.bufferSubData(U,0,G);else{N.sort((q,R)=>q.start-R.start);let E=0;for(let q=1;q<N.length;q++){let R=N[E],M=N[q];if(M.start<=R.start+R.count+1)R.count=Math.max(R.count,M.start+M.count-R.start);else++E,N[E]=M}N.length=E+1;for(let q=0,R=N.length;q<R;q++){let M=N[q];J.bufferSubData(U,M.start*G.BYTES_PER_ELEMENT,G,M.start,M.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function H(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function K(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let G=Q.get(Y);if(!G||G.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let U=Q.get(Y);if(U===void 0)Q.set(Y,W(Y,X));else if(U.version<Y.version){if(U.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(U.buffer,Y,X),U.version=Y.version}}return{get:Z,remove:H,update:K}}var KU=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,YU=`#ifdef USE_ALPHAHASH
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
#endif`,XU=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,UU=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GU=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,EU=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,NU=`#ifdef USE_AOMAP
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
#endif`,qU=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FU=`#ifdef USE_BATCHING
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
#endif`,RU=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,OU=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MU=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,LU=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kU=`#ifdef USE_IRIDESCENCE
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
#endif`,VU=`#ifdef USE_BUMPMAP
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
#endif`,DU=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,BU=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zU=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_U=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,PU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,IU=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,AU=`#define PI 3.141592653589793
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
} // validated`,TU=`vec3 transformedNormal = objectNormal;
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
#endif`,SU=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jU=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hU=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vU=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fU="gl_FragColor = linearToOutputTexel( gl_FragColor );",yU=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bU=`#ifdef USE_ENVMAP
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
#endif`,xU=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gU=`#ifdef USE_ENVMAP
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
#endif`,pU=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lU=`#ifdef USE_ENVMAP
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
#endif`,mU=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dU=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uU=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cU=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nU=`#ifdef USE_GRADIENTMAP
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
}`,sU=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iU=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aU=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rU=`#ifdef USE_ENVMAP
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
#endif`,tU=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eU=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WG=`PhysicalMaterial material;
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
#endif`,$G=`uniform sampler2D dfgLUT;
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
}`,ZG=`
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
#endif`,HG=`#if defined( RE_IndirectDiffuse )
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
#endif`,KG=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YG=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,XG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NG=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qG=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FG=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,RG=`#if defined( USE_POINTS_UV )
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
#endif`,OG=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MG=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,LG=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kG=`#if defined( USE_MORPHCOLORS )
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
#endif`,VG=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DG=`#ifdef USE_MORPHTARGETS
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
#endif`,BG=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zG=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_G=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,CG=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wG=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PG=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,IG=`#ifdef USE_NORMALMAP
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
#endif`,AG=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TG=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SG=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jG=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hG=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vG=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fG=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yG=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bG=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xG=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gG=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pG=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lG=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mG=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dG=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uG=`float getShadowMask() {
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
}`,cG=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nG=`#ifdef USE_SKINNING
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
#endif`,sG=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iG=`#ifdef USE_SKINNING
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
#endif`,oG=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aG=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rG=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tG=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eG=`#ifdef USE_TRANSMISSION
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
#endif`,JE=`#ifdef USE_TRANSMISSION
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
#endif`,QE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$E=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,HE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KE=`uniform sampler2D t2D;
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
}`,YE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XE=`uniform float backgroundBlurriness;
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
}`,UE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EE=`#include <common>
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
}`,NE=`#if DEPTH_PACKING == 3200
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
}`,qE=`#define DISTANCE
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
}`,FE=`#define DISTANCE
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
}`,RE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ME=`uniform float scale;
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
}`,LE=`uniform vec3 diffuse;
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
}`,kE=`#include <common>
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
}`,VE=`uniform vec3 diffuse;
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
}`,DE=`#define LAMBERT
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
}`,BE=`#define LAMBERT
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
}`,zE=`#define MATCAP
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
}`,_E=`#define MATCAP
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
}`,CE=`#define NORMAL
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
}`,wE=`#define NORMAL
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
}`,PE=`#define PHONG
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
}`,IE=`#define PHONG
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
}`,AE=`#define STANDARD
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
}`,TE=`#define STANDARD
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
}`,SE=`#define TOON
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
}`,jE=`#define TOON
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
}`,hE=`uniform float size;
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
}`,vE=`uniform vec3 diffuse;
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
}`,fE=`#include <common>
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
}`,yE=`uniform vec3 color;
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
}`,bE=`uniform float rotation;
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
}`,xE=`uniform vec3 diffuse;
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
}`,n0={alphahash_fragment:KU,alphahash_pars_fragment:YU,alphamap_fragment:XU,alphamap_pars_fragment:UU,alphatest_fragment:GU,alphatest_pars_fragment:EU,aomap_fragment:NU,aomap_pars_fragment:qU,batching_pars_vertex:FU,batching_vertex:RU,begin_vertex:OU,beginnormal_vertex:MU,bsdfs:LU,iridescence_fragment:kU,bumpmap_pars_fragment:VU,clipping_planes_fragment:DU,clipping_planes_pars_fragment:BU,clipping_planes_pars_vertex:zU,clipping_planes_vertex:_U,color_fragment:CU,color_pars_fragment:wU,color_pars_vertex:PU,color_vertex:IU,common:AU,defaultnormal_vertex:TU,displacementmap_pars_vertex:SU,displacementmap_vertex:jU,emissivemap_fragment:hU,emissivemap_pars_fragment:vU,colorspace_fragment:fU,colorspace_pars_fragment:yU,envmap_fragment:bU,envmap_common_pars_fragment:xU,envmap_pars_fragment:gU,envmap_pars_vertex:pU,envmap_physical_pars_fragment:rU,envmap_vertex:lU,fog_vertex:mU,fog_pars_vertex:dU,fog_fragment:uU,fog_pars_fragment:cU,gradientmap_pars_fragment:nU,lightmap_pars_fragment:sU,lights_lambert_fragment:iU,lights_lambert_pars_fragment:oU,lights_pars_begin:aU,lights_toon_fragment:tU,lights_toon_pars_fragment:eU,lights_phong_fragment:JG,lights_phong_pars_fragment:QG,lights_physical_fragment:WG,lights_physical_pars_fragment:$G,lights_fragment_begin:ZG,lights_fragment_maps:HG,lights_fragment_end:KG,lightprobes_pars_fragment:YG,logdepthbuf_fragment:XG,logdepthbuf_pars_fragment:UG,logdepthbuf_pars_vertex:GG,logdepthbuf_vertex:EG,map_fragment:NG,map_pars_fragment:qG,map_particle_fragment:FG,map_particle_pars_fragment:RG,metalnessmap_fragment:OG,metalnessmap_pars_fragment:MG,morphinstance_vertex:LG,morphcolor_vertex:kG,morphnormal_vertex:VG,morphtarget_pars_vertex:DG,morphtarget_vertex:BG,normal_fragment_begin:zG,normal_fragment_maps:_G,normal_pars_fragment:CG,normal_pars_vertex:wG,normal_vertex:PG,normalmap_pars_fragment:IG,clearcoat_normal_fragment_begin:AG,clearcoat_normal_fragment_maps:TG,clearcoat_pars_fragment:SG,iridescence_pars_fragment:jG,opaque_fragment:hG,packing:vG,premultiplied_alpha_fragment:fG,project_vertex:yG,dithering_fragment:bG,dithering_pars_fragment:xG,roughnessmap_fragment:gG,roughnessmap_pars_fragment:pG,shadowmap_pars_fragment:lG,shadowmap_pars_vertex:mG,shadowmap_vertex:dG,shadowmask_pars_fragment:uG,skinbase_vertex:cG,skinning_pars_vertex:nG,skinning_vertex:sG,skinnormal_vertex:iG,specularmap_fragment:oG,specularmap_pars_fragment:aG,tonemapping_fragment:rG,tonemapping_pars_fragment:tG,transmission_fragment:eG,transmission_pars_fragment:JE,uv_pars_fragment:QE,uv_pars_vertex:WE,uv_vertex:$E,worldpos_vertex:ZE,background_vert:HE,background_frag:KE,backgroundCube_vert:YE,backgroundCube_frag:XE,cube_vert:UE,cube_frag:GE,depth_vert:EE,depth_frag:NE,distance_vert:qE,distance_frag:FE,equirect_vert:RE,equirect_frag:OE,linedashed_vert:ME,linedashed_frag:LE,meshbasic_vert:kE,meshbasic_frag:VE,meshlambert_vert:DE,meshlambert_frag:BE,meshmatcap_vert:zE,meshmatcap_frag:_E,meshnormal_vert:CE,meshnormal_frag:wE,meshphong_vert:PE,meshphong_frag:IE,meshphysical_vert:AE,meshphysical_frag:TE,meshtoon_vert:SE,meshtoon_frag:jE,points_vert:hE,points_frag:vE,shadow_vert:fE,shadow_frag:yE,sprite_vert:bE,sprite_frag:xE},F0={common:{diffuse:{value:new S0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new p0},alphaMap:{value:null},alphaMapTransform:{value:new p0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new p0}},envmap:{envMap:{value:null},envMapRotation:{value:new p0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new p0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new p0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new p0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new p0},normalScale:{value:new L0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new p0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new p0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new p0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new p0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new S0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new S0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new p0},alphaTest:{value:0},uvTransform:{value:new p0}},sprite:{diffuse:{value:new S0(16777215)},opacity:{value:1},center:{value:new L0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new p0},alphaMap:{value:null},alphaMapTransform:{value:new p0},alphaTest:{value:0}}},$9={basic:{uniforms:W6([F0.common,F0.specularmap,F0.envmap,F0.aomap,F0.lightmap,F0.fog]),vertexShader:n0.meshbasic_vert,fragmentShader:n0.meshbasic_frag},lambert:{uniforms:W6([F0.common,F0.specularmap,F0.envmap,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.fog,F0.lights,{emissive:{value:new S0(0)},envMapIntensity:{value:1}}]),vertexShader:n0.meshlambert_vert,fragmentShader:n0.meshlambert_frag},phong:{uniforms:W6([F0.common,F0.specularmap,F0.envmap,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.fog,F0.lights,{emissive:{value:new S0(0)},specular:{value:new S0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:n0.meshphong_vert,fragmentShader:n0.meshphong_frag},standard:{uniforms:W6([F0.common,F0.envmap,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.roughnessmap,F0.metalnessmap,F0.fog,F0.lights,{emissive:{value:new S0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:n0.meshphysical_vert,fragmentShader:n0.meshphysical_frag},toon:{uniforms:W6([F0.common,F0.aomap,F0.lightmap,F0.emissivemap,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.gradientmap,F0.fog,F0.lights,{emissive:{value:new S0(0)}}]),vertexShader:n0.meshtoon_vert,fragmentShader:n0.meshtoon_frag},matcap:{uniforms:W6([F0.common,F0.bumpmap,F0.normalmap,F0.displacementmap,F0.fog,{matcap:{value:null}}]),vertexShader:n0.meshmatcap_vert,fragmentShader:n0.meshmatcap_frag},points:{uniforms:W6([F0.points,F0.fog]),vertexShader:n0.points_vert,fragmentShader:n0.points_frag},dashed:{uniforms:W6([F0.common,F0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:n0.linedashed_vert,fragmentShader:n0.linedashed_frag},depth:{uniforms:W6([F0.common,F0.displacementmap]),vertexShader:n0.depth_vert,fragmentShader:n0.depth_frag},normal:{uniforms:W6([F0.common,F0.bumpmap,F0.normalmap,F0.displacementmap,{opacity:{value:1}}]),vertexShader:n0.meshnormal_vert,fragmentShader:n0.meshnormal_frag},sprite:{uniforms:W6([F0.sprite,F0.fog]),vertexShader:n0.sprite_vert,fragmentShader:n0.sprite_frag},background:{uniforms:{uvTransform:{value:new p0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:n0.background_vert,fragmentShader:n0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new p0}},vertexShader:n0.backgroundCube_vert,fragmentShader:n0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:n0.cube_vert,fragmentShader:n0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:n0.equirect_vert,fragmentShader:n0.equirect_frag},distance:{uniforms:W6([F0.common,F0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:n0.distance_vert,fragmentShader:n0.distance_frag},shadow:{uniforms:W6([F0.lights,F0.fog,{color:{value:new S0(0)},opacity:{value:1}}]),vertexShader:n0.shadow_vert,fragmentShader:n0.shadow_frag}};$9.physical={uniforms:W6([$9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new p0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new p0},clearcoatNormalScale:{value:new L0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new p0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new p0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new p0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new p0},sheen:{value:0},sheenColor:{value:new S0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new p0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new p0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new p0},transmissionSamplerSize:{value:new L0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new p0},attenuationDistance:{value:0},attenuationColor:{value:new S0(0)},specularColor:{value:new S0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new p0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new p0},anisotropyVector:{value:new L0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new p0}}]),vertexShader:n0.meshphysical_vert,fragmentShader:n0.meshphysical_frag};var wJ={r:0,b:0,g:0},gE=new g0,VK=new p0;VK.set(-1,0,0,0,1,0,0,0,1);function pE(J,Q,W,$,Z,H){let K=new S0(0),Y=Z===!0?0:1,X,U,G=null,N=0,E=null;function q(k){let _=k.isScene===!0?k.background:null;if(_&&_.isTexture){let B=k.backgroundBlurriness>0;_=Q.get(_,B)}return _}function R(k){let _=!1,B=q(k);if(B===null)F(K,Y);else if(B&&B.isColor)F(B,1),_=!0;let C=J.xr.getEnvironmentBlendMode();if(C==="additive")W.buffers.color.setClear(0,0,0,1,H);else if(C==="alpha-blend")W.buffers.color.setClear(0,0,0,0,H);if(J.autoClear||_)W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(k,_){let B=q(_);if(B&&B.isCubeTexture){if(U===void 0)U=new w1(new S6(1,1,1),new z6({name:"BackgroundCubeMaterial",uniforms:q8($9.backgroundCube.uniforms),vertexShader:$9.backgroundCube.vertexShader,fragmentShader:$9.backgroundCube.fragmentShader,side:J6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(C,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),$.update(U);if(U.material.uniforms.envMap.value=B,U.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(gE.makeRotationFromEuler(_.backgroundRotation)).transpose(),B.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(VK);if(U.material.toneMapped=s0.getTransfer(B.colorSpace)!==N1,G!==B||N!==B.version||E!==J.toneMapping)U.material.needsUpdate=!0,G=B,N=B.version,E=J.toneMapping;U.layers.enableAll(),k.unshift(U,U.geometry,U.material,0,0,null)}else if(B&&B.isTexture){if(X===void 0)X=new w1(new j6(2,2),new z6({name:"BackgroundMaterial",uniforms:q8($9.background.uniforms),vertexShader:$9.background.vertexShader,fragmentShader:$9.background.fragmentShader,side:v9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),$.update(X);if(X.material.uniforms.t2D.value=B,X.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,X.material.toneMapped=s0.getTransfer(B.colorSpace)!==N1,B.matrixAutoUpdate===!0)B.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(B.matrix),G!==B||N!==B.version||E!==J.toneMapping)X.material.needsUpdate=!0,G=B,N=B.version,E=J.toneMapping;X.layers.enableAll(),k.unshift(X,X.geometry,X.material,0,0,null)}}function F(k,_){k.getRGB(wJ,fW(J)),W.buffers.color.setClear(wJ.r,wJ.g,wJ.b,_,H)}function O(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return K},setClearColor:function(k,_=1){K.set(k),Y=_,F(K,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(k){Y=k,F(K,Y)},render:R,addToRenderList:M,dispose:O}}function lE(J,Q){let W=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},Z=E(null),H=Z,K=!1;function Y(j,g,r,I,c){let t=!1,x=N(j,I,r,g);if(H!==x)H=x,U(H.object);if(t=q(j,I,r,c),t)R(j,I,r,c);if(c!==null)Q.update(c,J.ELEMENT_ARRAY_BUFFER);if(t||K){if(K=!1,B(j,g,r,I),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(c).buffer)}}function X(){return J.createVertexArray()}function U(j){return J.bindVertexArray(j)}function G(j){return J.deleteVertexArray(j)}function N(j,g,r,I){let c=I.wireframe===!0,t=$[g.id];if(t===void 0)t={},$[g.id]=t;let x=j.isInstancedMesh===!0?j.id:0,Y0=t[x];if(Y0===void 0)Y0={},t[x]=Y0;let u=Y0[r.id];if(u===void 0)u={},Y0[r.id]=u;let J0=u[c];if(J0===void 0)J0=E(X()),u[c]=J0;return J0}function E(j){let g=[],r=[],I=[];for(let c=0;c<W;c++)g[c]=0,r[c]=0,I[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:r,attributeDivisors:I,object:j,attributes:{},index:null}}function q(j,g,r,I){let c=H.attributes,t=g.attributes,x=0,Y0=r.getAttributes();for(let u in Y0)if(Y0[u].location>=0){let Z0=c[u],_0=t[u];if(_0===void 0){if(u==="instanceMatrix"&&j.instanceMatrix)_0=j.instanceMatrix;if(u==="instanceColor"&&j.instanceColor)_0=j.instanceColor}if(Z0===void 0)return!0;if(Z0.attribute!==_0)return!0;if(_0&&Z0.data!==_0.data)return!0;x++}if(H.attributesNum!==x)return!0;if(H.index!==I)return!0;return!1}function R(j,g,r,I){let c={},t=g.attributes,x=0,Y0=r.getAttributes();for(let u in Y0)if(Y0[u].location>=0){let Z0=t[u];if(Z0===void 0){if(u==="instanceMatrix"&&j.instanceMatrix)Z0=j.instanceMatrix;if(u==="instanceColor"&&j.instanceColor)Z0=j.instanceColor}let _0={};if(_0.attribute=Z0,Z0&&Z0.data)_0.data=Z0.data;c[u]=_0,x++}H.attributes=c,H.attributesNum=x,H.index=I}function M(){let j=H.newAttributes;for(let g=0,r=j.length;g<r;g++)j[g]=0}function F(j){O(j,0)}function O(j,g){let{newAttributes:r,enabledAttributes:I,attributeDivisors:c}=H;if(r[j]=1,I[j]===0)J.enableVertexAttribArray(j),I[j]=1;if(c[j]!==g)J.vertexAttribDivisor(j,g),c[j]=g}function k(){let{newAttributes:j,enabledAttributes:g}=H;for(let r=0,I=g.length;r<I;r++)if(g[r]!==j[r])J.disableVertexAttribArray(r),g[r]=0}function _(j,g,r,I,c,t,x){if(x===!0)J.vertexAttribIPointer(j,g,r,c,t);else J.vertexAttribPointer(j,g,r,I,c,t)}function B(j,g,r,I){M();let c=I.attributes,t=r.getAttributes(),x=g.defaultAttributeValues;for(let Y0 in t){let u=t[Y0];if(u.location>=0){let J0=c[Y0];if(J0===void 0){if(Y0==="instanceMatrix"&&j.instanceMatrix)J0=j.instanceMatrix;if(Y0==="instanceColor"&&j.instanceColor)J0=j.instanceColor}if(J0!==void 0){let{normalized:Z0,itemSize:_0}=J0,o=Q.get(J0);if(o===void 0)continue;let{buffer:$0,type:B0,bytesPerElement:j0}=o,v0=B0===J.INT||B0===J.UNSIGNED_INT||J0.gpuType===AQ;if(J0.isInterleavedBufferAttribute){let z0=J0.data,Z1=z0.isInterleavedBuffer===!0?z0.stride:z0.itemSize,a0=J0.offset;if(z0.isInstancedInterleavedBuffer||z0.isInstancedBufferAttribute){for(let d0=0;d0<u.locationSize;d0++)O(u.location+d0,z0.meshPerAttribute);if(j.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=z0.meshPerAttribute*z0.count}else for(let d0=0;d0<u.locationSize;d0++)F(u.location+d0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let d0=0;d0<u.locationSize;d0++)_(u.location+d0,_0/u.locationSize,B0,Z0,Z1*j0,(a0+_0/u.locationSize*d0)*j0,v0)}else{if(J0.isInstancedBufferAttribute){for(let z0=0;z0<u.locationSize;z0++)O(u.location+z0,J0.meshPerAttribute);if(j.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=J0.meshPerAttribute*J0.count}else for(let z0=0;z0<u.locationSize;z0++)F(u.location+z0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let z0=0;z0<u.locationSize;z0++)_(u.location+z0,_0/u.locationSize,B0,Z0,_0*j0,_0/u.locationSize*z0*j0,v0)}}else if(x!==void 0){let Z0=x[Y0];if(Z0!==void 0)switch(Z0.length){case 2:J.vertexAttrib2fv(u.location,Z0);break;case 3:J.vertexAttrib3fv(u.location,Z0);break;case 4:J.vertexAttrib4fv(u.location,Z0);break;default:J.vertexAttrib1fv(u.location,Z0)}}}}k()}function C(){h();for(let j in $){let g=$[j];for(let r in g){let I=g[r];for(let c in I){let t=I[c];for(let x in t)G(t[x].object),delete t[x];delete I[c]}}delete $[j]}}function P(j){if($[j.id]===void 0)return;let g=$[j.id];for(let r in g){let I=g[r];for(let c in I){let t=I[c];for(let x in t)G(t[x].object),delete t[x];delete I[c]}}delete $[j.id]}function L(j){for(let g in $){let r=$[g];for(let I in r){let c=r[I];if(c[j.id]===void 0)continue;let t=c[j.id];for(let x in t)G(t[x].object),delete t[x];delete c[j.id]}}}function z(j){for(let g in $){let r=$[g],I=j.isInstancedMesh===!0?j.id:0,c=r[I];if(c===void 0)continue;for(let t in c){let x=c[t];for(let Y0 in x)G(x[Y0].object),delete x[Y0];delete c[t]}if(delete r[I],Object.keys(r).length===0)delete $[g]}}function h(){if(p(),K=!0,H===Z)return;H=Z,U(H.object)}function p(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:h,resetDefaultState:p,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfObject:z,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:F,disableUnusedAttributes:k}}function mE(J,Q,W){let $;function Z(X){$=X}function H(X,U){J.drawArrays($,X,U),W.update(U,$,1)}function K(X,U,G){if(G===0)return;J.drawArraysInstanced($,X,U,G),W.update(U,$,G)}function Y(X,U,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,X,0,U,0,G);let E=0;for(let q=0;q<G;q++)E+=U[q];W.update(E,$,1)}this.setMode=Z,this.render=H,this.renderInstances=K,this.renderMultiDraw=Y}function dE(J,Q,W,$){let Z;function H(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let L=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function K(L){if(L!==k9&&$.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(L){let z=L===t6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(L!==c6&&L!==L9&&!z&&$.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(L){if(L==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=W.precision!==void 0?W.precision:"highp",G=X(U);if(G!==U)w0("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let N=W.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),E=W.logarithmicDepthBuffer===!0&&N===!1;if(W.reversedDepthBuffer===!0&&N===!1)w0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(W.logarithmicDepthBuffer===!0&&N===!0)w0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let q=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),k=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),_=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),C=J.getParameter(J.MAX_SAMPLES),P=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:H,getMaxPrecision:X,textureFormatReadable:K,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:E,reversedDepthBuffer:N,maxTextures:q,maxVertexTextures:R,maxTextureSize:M,maxCubemapSize:F,maxAttributes:O,maxVertexUniforms:k,maxVaryings:_,maxFragmentUniforms:B,maxSamples:C,samples:P}}function uE(J){let Q=this,W=null,$=0,Z=!1,H=!1,K=new A6,Y=new p0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(N,E){let q=N.length!==0||E||$!==0||Z;return Z=E,$=N.length,q},this.beginShadows=function(){H=!0,G(null)},this.endShadows=function(){H=!1},this.setGlobalState=function(N,E){W=G(N,E,0)},this.setState=function(N,E,q){let{clippingPlanes:R,clipIntersection:M,clipShadows:F}=N,O=J.get(N);if(!Z||R===null||R.length===0||H&&!F)if(H)G(null);else U();else{let k=H?0:$,_=k*4,B=O.clippingState||null;X.value=B,B=G(R,E,_,q);for(let C=0;C!==_;++C)B[C]=W[C];O.clippingState=B,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=k}};function U(){if(X.value!==W)X.value=W,X.needsUpdate=$>0;Q.numPlanes=$,Q.numIntersection=0}function G(N,E,q,R){let M=N!==null?N.length:0,F=null;if(M!==0){if(F=X.value,R!==!0||F===null){let O=q+M*4,k=E.matrixWorldInverse;if(Y.getNormalMatrix(k),F===null||F.length<O)F=new Float32Array(O);for(let _=0,B=q;_!==M;++_,B+=4)K.copy(N[_]).applyMatrix4(k,Y),K.normal.toArray(F,B),F[B+3]=K.constant}X.value=F,X.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,F}}class AJ extends T6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let W={width:J,height:J,depth:1},$=[W,W,W,W,W,W];this.texture=new FJ($),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let W={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new S6(5,5,5),Z=new z6({name:"CubemapFromEquirect",uniforms:q8(W.uniforms),vertexShader:W.vertexShader,fragmentShader:W.fragmentShader,side:J6,blending:H8});Z.uniforms.tEquirect.value=Q;let H=new w1($,Z),K=Q.minFilter;if(Q.minFilter===u6)Q.minFilter=Q6;return new Q5(1,10,this).update(J,H),Q.minFilter=K,H.geometry.dispose(),H.material.dispose(),this}clear(J,Q=!0,W=!0,$=!0){let Z=J.getRenderTarget();for(let H=0;H<6;H++)J.setRenderTarget(this,H),J.clear(Q,W,$);J.setRenderTarget(Z)}}var tH=256,cE=3,nE=20,DK=256,BK=16,sE=3,iE=new A,oE=new S0;class IJ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Q5(1,10,null),this._boxMesh=new w1(new S6(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,W=0.1,$=100,Z={}){let{size:H=256,position:K=iE}=Z,Y=this._renderer;this._setSize(H);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:N,autoClearDepth:E,autoClearStencil:q}=Y,R=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,R===null)J.background=Y.getClearColor(oE);let M=new Q5(W,$,U);if(M.position.copy(K),M.update(Y,J),Y.autoClear=G,Y.autoClearColor=N,Y.autoClearDepth=E,Y.autoClearStencil=q,J.background=R,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=QK(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=JK(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(tH,DW(J))}_fromTexture(J,Q){if(J.mapping===g7||J.mapping===n8)this._setSize(J.image.length===0?tH:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let W=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM(W),W}_allocateTarget(){let J=this._cubeSize,Q=eH(J,!1,!1),W=Math.log2(J)-cE;for(let $=0;$<=W;$++)Q.texture.mipmaps.push({width:J>>$,height:J>>$});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,W=this._sourceTarget;if(W===null||W.width!==Q||J&&W.depthBuffer===!1){if(W!==null)W.dispose();this._sourceTarget=eH(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,W){let $=this._boxMesh,Z=this._cubeCamera;$.material=W,Z.renderTarget=J,Z.activeMipmapLevel=Q;let H=J.width>>Q;J.viewport.set(0,0,H,H),Z.update(this._renderer,$),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===g7||J.mapping===n8){if(this._cubemapMaterial===null)this._cubemapMaterial=QK();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=JK();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=aE(),this._integrationMaterial=rE();let Q=this._cubeSize,W=J.texture.mipmaps.length-1,$=this._ggxMaterial.uniforms;$.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/BK);for(let H=0;H<=W;H++){let K=IJ.lodToRoughness(H,W);if(H>W-sE)Z.roughness.value=K,this._renderCube(J,H,this._integrationMaterial);else{let Y=K>0?Math.log2(Q)+0.5*Math.log2(6/(DK*Math.pow(K,4)))+0.5:0;$.roughness.value=K,$.lodBias.value=Y,this._renderCube(J,H,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=tE();let W=this._blurMaterial,$=W.uniforms,Z=this._sourceTarget;$.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,$.envMap.value=Z.texture,this._renderCube(J,0,W),$.envMap.value=J.texture,this._renderCube(Z,0,W)}}function eH(J,Q,W){return new AJ(J,{minFilter:u6,generateMipmaps:Q,type:t6,colorSpace:D6,depthBuffer:W})}function H5(J,Q,W){return new z6({name:J,uniforms:Q,vertexShader:n0.cube_vert,fragmentShader:W,side:J6,blending:H8,depthTest:!1,depthWrite:!1})}function aE(){return H5("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${DK}u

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
	`)}function rE(){return H5("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:BK}},`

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
	`)}function tE(){return H5("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nE}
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
	`)}function JK(){return H5("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function QK(){return H5("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eE(J){let Q=new WeakMap,W=new WeakMap,$=null;function Z(E,q=!1){if(E===null||E===void 0)return null;if(q)return K(E);return H(E)}function H(E){if(E&&E.isTexture){let q=E.mapping;if(q===s8||q===s5)if(Q.has(E)){let R=Q.get(E).texture;return Y(R,E.mapping)}else{let R=E.image;if(R&&R.height>0){let M=new AJ(R.height);return M.fromEquirectangularTexture(J,E),Q.set(E,M),E.addEventListener("dispose",U),Y(M.texture,E.mapping)}else return null}}return E}function K(E){if(E&&E.isTexture&&E.isPMREMTexture!==!0){let q=E.mapping,R=q===s8||q===s5,M=q===g7||q===n8;if(R||M){let F=W.get(E),O=F!==void 0?F.texture.pmremVersion:0;if(E.isRenderTargetTexture&&E.pmremVersion!==O){if($===null)$=new IJ(J);return F=R?$.fromEquirectangular(E,F):$.fromCubemap(E,F),F.texture.pmremVersion=E.pmremVersion,W.set(E,F),F.texture}else if(F!==void 0)return F.texture;else{let k=E.image;if(R&&k&&k.height>0||M&&k&&X(k)){if($===null)$=new IJ(J);return F=R?$.fromEquirectangular(E):$.fromCubemap(E),F.texture.pmremVersion=E.pmremVersion,W.set(E,F),E.addEventListener("dispose",G),F.texture}else return null}}}return E}function Y(E,q){if(q===s8)E.mapping=g7;else if(q===s5)E.mapping=n8;return E}function X(E){let q=0,R=6;for(let M=0;M<R;M++)if(E[M]!==void 0)q++;return q===R}function U(E){let q=E.target;q.removeEventListener("dispose",U);let R=Q.get(q);if(R!==void 0)Q.delete(q),R.dispose()}function G(E){let q=E.target;q.removeEventListener("dispose",G);let R=W.get(q);if(R!==void 0)W.delete(q),R.dispose()}function N(){if(Q=new WeakMap,W=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:N}}function JN(J){let Q={};function W($){if(Q[$]!==void 0)return Q[$];let Z=J.getExtension($);return Q[$]=Z,Z}return{has:function($){return W($)!==null},init:function(){W("EXT_color_buffer_float"),W("WEBGL_clip_cull_distance"),W("OES_texture_float_linear"),W("EXT_color_buffer_half_float"),W("WEBGL_multisampled_render_to_texture"),W("WEBGL_render_shared_exponent")},get:function($){let Z=W($);if(Z===null)Q8("WebGLRenderer: "+$+" extension not supported.");return Z}}}function QN(J,Q,W,$){let Z={},H=new WeakMap,K=new FinalizationRegistry((R)=>delete Z[R]);function Y(R){X(R.target)}function X(R){if(R.index!==null)Q.remove(R.index);for(let F in R.attributes)Q.remove(R.attributes[F]);R.removeEventListener("dispose",Y),delete Z[R.id],K.unregister(R);let M=H.get(R);if(M)Q.remove(M),H.delete(R);if($.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0)delete R._maxInstanceCount;W.memory.geometries--}function U(R,M){if(Z[M.id]!==void 0)return M;return M.addEventListener("dispose",Y),Z[M.id]=new WeakRef(M),K.register(M,M.id,M),W.memory.geometries++,M}function G(R){let M=R.attributes;for(let F in M)Q.update(M[F],J.ARRAY_BUFFER)}function N(R){let M=R.index,F=R.attributes.position,O=0;if(F===void 0)return;let k=M!==null?M.array.length:F.array.length/3-1,B=new(F.count>=65535?YJ:KJ)(Math.ceil(k/3)*6,1),C=B.array;if(M!==null){let L=M.array;O=M.version;for(let z=0,h=0;z<k;z+=3){let p=L[z+0],j=L[z+1],g=L[z+2];C[h++]=p,C[h++]=j,C[h++]=j,C[h++]=g,C[h++]=g,C[h++]=p}}else{O=F.version;for(let L=0,z=0;L<k;L+=3){let h=L+0,p=L+1,j=L+2;C[z++]=h,C[z++]=p,C[z++]=p,C[z++]=j,C[z++]=j,C[z++]=h}}B.version=O;let P=H.get(R);if(P)Q.remove(P);H.set(R,B)}function E(R){let M=H.get(R);if(M){let F=R.index;if(F!==null){if(M.version<F.version)N(R)}}else N(R);return H.get(R)}function q(){for(let R in Z){let M=Z[R].deref();if(M!==void 0)X(M)}}return{get:U,update:G,getWireframeAttribute:E,dispose:q}}function WN(J,Q,W){let $;function Z(N){$=N}let H,K;function Y(N){H=N.type,K=N.bytesPerElement}function X(N,E){J.drawElements($,E,H,N*K),W.update(E,$,1)}function U(N,E,q){if(q===0)return;J.drawElementsInstanced($,E,H,N*K,q),W.update(E,$,q)}function G(N,E,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,E,0,H,N,0,q);let M=0;for(let F=0;F<q;F++)M+=E[F];W.update(M,$,1)}this.setMode=Z,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=G}function $N(J){let Q={geometries:0,textures:0},W={frame:0,calls:0,triangles:0,points:0,lines:0};function $(H,K,Y){switch(W.calls++,K){case J.TRIANGLES:W.triangles+=Y*(H/3);break;case J.LINES:W.lines+=Y*(H/2);break;case J.LINE_STRIP:W.lines+=Y*(H-1);break;case J.LINE_LOOP:W.lines+=Y*H;break;case J.POINTS:W.points+=Y*H;break;default:y0("WebGLInfo: Unknown draw mode:",K);break}}function Z(){W.calls=0,W.triangles=0,W.points=0,W.lines=0}return{memory:Q,render:W,programs:null,autoReset:!0,reset:Z,update:$}}function ZN(J,Q,W){let $=new WeakMap,Z=new X1;function H(K,Y,X){let U=K.morphTargetInfluences,G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,N=G!==void 0?G.length:0,E=$.get(Y);if(E===void 0||E.count!==N){let h=function(){L.dispose(),$.delete(Y),Y.removeEventListener("dispose",h)};if(E!==void 0)E.texture.dispose();let q=Y.morphAttributes.position!==void 0,R=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,F=Y.morphAttributes.position||[],O=Y.morphAttributes.normal||[],k=Y.morphAttributes.color||[],_=0;if(q===!0)_=1;if(R===!0)_=2;if(M===!0)_=3;let B=Y.attributes.position.count*_,C=1;if(B>Q.maxTextureSize)C=Math.ceil(B/Q.maxTextureSize),B=Q.maxTextureSize;let P=new Float32Array(B*C*4*N),L=new ZJ(P,B,C,N);L.type=L9,L.needsUpdate=!0;let z=_*4;for(let p=0;p<N;p++){let j=F[p],g=O[p],r=k[p],I=B*C*4*p;for(let c=0;c<j.count;c++){let t=c*z;if(q===!0)Z.fromBufferAttribute(j,c),P[I+t+0]=Z.x,P[I+t+1]=Z.y,P[I+t+2]=Z.z,P[I+t+3]=0;if(R===!0)Z.fromBufferAttribute(g,c),P[I+t+4]=Z.x,P[I+t+5]=Z.y,P[I+t+6]=Z.z,P[I+t+7]=0;if(M===!0)Z.fromBufferAttribute(r,c),P[I+t+8]=Z.x,P[I+t+9]=Z.y,P[I+t+10]=Z.z,P[I+t+11]=r.itemSize===4?Z.w:1}}E={count:N,texture:L,size:new L0(B,C)},$.set(Y,E),Y.addEventListener("dispose",h)}if(K.isInstancedMesh===!0&&K.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",K.morphTexture,W);else{let q=0;for(let M=0;M<U.length;M++)q+=U[M];let R=Y.morphTargetsRelative?1:1-q;X.getUniforms().setValue(J,"morphTargetBaseInfluence",R),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",E.texture,W),X.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:H}}function HN(J,Q,W,$,Z){let H=new WeakMap;function K(U){let G=Z.render.frame,N=U.geometry,E=Q.get(U,N);if(H.get(E)!==G)Q.update(E),H.set(E,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(H.get(U)!==G){if(W.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)W.update(U.instanceColor,J.ARRAY_BUFFER);H.set(U,G)}}if(U.isSkinnedMesh){let q=U.skeleton;if(H.get(q)!==G)q.update(),H.set(q,G)}return E}function Y(){H=new WeakMap}function X(U){let G=U.target;if(G.removeEventListener("dispose",X),$.releaseStatesOfObject(G),W.remove(G.instanceMatrix),G.instanceColor!==null)W.remove(G.instanceColor)}return{update:K,dispose:Y}}var KN={[BQ]:"LINEAR_TONE_MAPPING",[zQ]:"REINHARD_TONE_MAPPING",[_Q]:"CINEON_TONE_MAPPING",[CQ]:"ACES_FILMIC_TONE_MAPPING",[PQ]:"AGX_TONE_MAPPING",[IQ]:"NEUTRAL_TONE_MAPPING",[wQ]:"CUSTOM_TONE_MAPPING"};function YN(J,Q,W,$,Z,H){let K=new T6(Q,W,{type:J,depthBuffer:Z,stencilBuffer:H,samples:$?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,G=new L1;G.setAttribute("position",new $1([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new $1([0,2,0,0,2,0],2));let N=new yW({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),E=new w1(G,N),q=new X7(-1,1,1,-1,0,1),R=null,M=null,F=!1,O,k=null,_=[],B=!1;this.setSize=function(C,P){if(K.setSize(C,P),Y!==null)Y.setSize(C,P);if(X!==null)X.setSize(C,P);for(let L=0;L<_.length;L++){let z=_[L];if(z.setSize)z.setSize(C,P)}},this.setEffects=function(C){_=C,B=_.length>0&&_[0].isRenderPass===!0;let{width:P,height:L}=K;if(_.length>0&&Y===null)Y=new T6(P,L,{type:t6,depthBuffer:!1,stencilBuffer:!1}),X=new T6(P,L,{type:t6,depthBuffer:!1,stencilBuffer:!1});let z=Z===!0&&_.some((h)=>h.needsDepthTexture===!0);if(z!==(K.depthTexture!==null)){if(z===!0&&U===null){if(U=new b9(P,L),H===!0)U.format=y9,U.type=Y8}K.dispose(),K.depthTexture=z?U:null,K.resolveDepthBuffer=z,K.storeMultisampledDepthBuffer=z}for(let h=0;h<_.length;h++){let p=_[h];if(p.setSize)p.setSize(P,L);if(z&&p.needsDepthTexture===!0&&p.setDepthTexture)p.setDepthTexture(U)}},this.begin=function(C,P){if(F)return!1;if(C.toneMapping===r6&&_.length===0)return!1;if(k=P,P!==null){let{width:L,height:z}=P;if(K.width!==L||K.height!==z)this.setSize(L,z)}if(B===!1)C.setRenderTarget(K);return O=C.toneMapping,C.toneMapping=r6,!0},this.hasRenderPass=function(){return B},this.end=function(C,P){C.toneMapping=O,F=!0;let L=K,z=Y;for(let h=0;h<_.length;h++){let p=_[h];if(p.enabled===!1)continue;if(p.render(C,z,L,P),p.needsSwap!==!1)L=z,z=z===Y?X:Y}if(R!==C.outputColorSpace||M!==C.toneMapping){if(R=C.outputColorSpace,M=C.toneMapping,N.defines={},s0.getTransfer(R)===N1)N.defines.SRGB_TRANSFER="";let h=KN[M];if(h)N.defines[h]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=L.texture,C.setRenderTarget(k),C.render(E,q),k=null,F=!1},this.isCompositing=function(){return F},this.dispose=function(){if(K.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();G.dispose(),N.dispose()}}var zK=new D1,_K=new b9(1,1),CK=new RJ(1),wK=new ZJ,PK=new wW,IK=new FJ,WK=[],$K=[],ZK=new Float32Array(16),HK=new Float32Array(9),KK=new Float32Array(4);function G7(J,Q,W){let $=J[0];if($<=0||$>0)return J;let Z=Q*W,H=WK[Z];if(H===void 0)H=new Float32Array(Z),WK[Z]=H;if(Q!==0){$.toArray(H,0);for(let K=1,Y=0;K!==Q;++K)Y+=W,J[K].toArray(H,Y)}return H}function v1(J,Q){if(J.length!==Q.length)return!1;for(let W=0,$=J.length;W<$;W++)if(J[W]!==Q[W])return!1;return!0}function f1(J,Q){for(let W=0,$=Q.length;W<$;W++)J[W]=Q[W]}function TJ(J,Q){let W=$K[Q];if(W===void 0)W=new Int32Array(Q),$K[Q]=W;for(let $=0;$!==Q;++$)W[$]=J.allocateTextureUnit();return W}function XN(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1f(this.addr,Q),W[0]=Q}function UN(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(v1(W,Q))return;J.uniform2fv(this.addr,Q),f1(W,Q)}}function GN(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else if(Q.r!==void 0){if(W[0]!==Q.r||W[1]!==Q.g||W[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),W[0]=Q.r,W[1]=Q.g,W[2]=Q.b}else{if(v1(W,Q))return;J.uniform3fv(this.addr,Q),f1(W,Q)}}function EN(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(v1(W,Q))return;J.uniform4fv(this.addr,Q),f1(W,Q)}}function NN(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(v1(W,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),f1(W,Q)}else{if(v1(W,$))return;KK.set($),J.uniformMatrix2fv(this.addr,!1,KK),f1(W,$)}}function qN(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(v1(W,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),f1(W,Q)}else{if(v1(W,$))return;HK.set($),J.uniformMatrix3fv(this.addr,!1,HK),f1(W,$)}}function FN(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(v1(W,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),f1(W,Q)}else{if(v1(W,$))return;ZK.set($),J.uniformMatrix4fv(this.addr,!1,ZK),f1(W,$)}}function RN(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1i(this.addr,Q),W[0]=Q}function ON(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(v1(W,Q))return;J.uniform2iv(this.addr,Q),f1(W,Q)}}function MN(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else{if(v1(W,Q))return;J.uniform3iv(this.addr,Q),f1(W,Q)}}function LN(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(v1(W,Q))return;J.uniform4iv(this.addr,Q),f1(W,Q)}}function kN(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1ui(this.addr,Q),W[0]=Q}function VN(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(v1(W,Q))return;J.uniform2uiv(this.addr,Q),f1(W,Q)}}function DN(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else{if(v1(W,Q))return;J.uniform3uiv(this.addr,Q),f1(W,Q)}}function BN(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(v1(W,Q))return;J.uniform4uiv(this.addr,Q),f1(W,Q)}}function SJ(J){if(J.version===0)J.compareFunction=MW,J.needsUpdate=!0;return J}function zN(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;let H;if(this.type===J.SAMPLER_2D_SHADOW)H=SJ(_K);else H=zK;W.setTexture2D(Q||H,Z)}function _N(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;W.setTexture3D(Q||PK,Z)}function CN(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=SJ(CK);else H=IK;W.setTextureCube(Q||H,Z)}function wN(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;W.setTexture2DArray(Q||wK,Z)}function PN(J){switch(J){case 5126:return XN;case 35664:return UN;case 35665:return GN;case 35666:return EN;case 35674:return NN;case 35675:return qN;case 35676:return FN;case 5124:case 35670:return RN;case 35667:case 35671:return ON;case 35668:case 35672:return MN;case 35669:case 35673:return LN;case 5125:return kN;case 36294:return VN;case 36295:return DN;case 36296:return BN;case 35678:case 36198:case 36298:case 36306:case 35682:return zN;case 35679:case 36299:case 36307:return _N;case 35680:case 36300:case 36308:case 36293:return CN;case 36289:case 36303:case 36311:case 36292:return wN}}function IN(J,Q){J.uniform1fv(this.addr,Q)}function AN(J,Q){let W=G7(Q,this.size,2);J.uniform2fv(this.addr,W)}function TN(J,Q){let W=G7(Q,this.size,3);J.uniform3fv(this.addr,W)}function SN(J,Q){let W=G7(Q,this.size,4);J.uniform4fv(this.addr,W)}function jN(J,Q){let W=G7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,W)}function hN(J,Q){let W=G7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,W)}function vN(J,Q){let W=G7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,W)}function fN(J,Q){J.uniform1iv(this.addr,Q)}function yN(J,Q){J.uniform2iv(this.addr,Q)}function bN(J,Q){J.uniform3iv(this.addr,Q)}function xN(J,Q){J.uniform4iv(this.addr,Q)}function gN(J,Q){J.uniform1uiv(this.addr,Q)}function pN(J,Q){J.uniform2uiv(this.addr,Q)}function lN(J,Q){J.uniform3uiv(this.addr,Q)}function mN(J,Q){J.uniform4uiv(this.addr,Q)}function dN(J,Q,W){let $=this.cache,Z=Q.length,H=TJ(W,Z);if(!v1($,H))J.uniform1iv(this.addr,H),f1($,H);let K;if(this.type===J.SAMPLER_2D_SHADOW)K=SJ(_K);else K=zK;for(let Y=0;Y!==Z;++Y)W.setTexture2D(Q[Y]||K,H[Y])}function uN(J,Q,W){let $=this.cache,Z=Q.length,H=TJ(W,Z);if(!v1($,H))J.uniform1iv(this.addr,H),f1($,H);for(let K=0;K!==Z;++K)W.setTexture3D(Q[K]||PK,H[K])}function cN(J,Q,W){let $=this.cache,Z=Q.length,H=TJ(W,Z);if(!v1($,H))J.uniform1iv(this.addr,H),f1($,H);let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=SJ(CK);else K=IK;for(let Y=0;Y!==Z;++Y)W.setTextureCube(Q[Y]||K,H[Y])}function nN(J,Q,W){let $=this.cache,Z=Q.length,H=TJ(W,Z);if(!v1($,H))J.uniform1iv(this.addr,H),f1($,H);for(let K=0;K!==Z;++K)W.setTexture2DArray(Q[K]||wK,H[K])}function sN(J){switch(J){case 5126:return IN;case 35664:return AN;case 35665:return TN;case 35666:return SN;case 35674:return jN;case 35675:return hN;case 35676:return vN;case 5124:case 35670:return fN;case 35667:case 35671:return yN;case 35668:case 35672:return bN;case 35669:case 35673:return xN;case 5125:return gN;case 36294:return pN;case 36295:return lN;case 36296:return mN;case 35678:case 36198:case 36298:case 36306:case 35682:return dN;case 35679:case 36299:case 36307:return uN;case 35680:case 36300:case 36308:case 36293:return cN;case 36289:case 36303:case 36311:case 36292:return nN}}class AK{constructor(J,Q,W){this.id=J,this.addr=W,this.cache=[],this.type=Q.type,this.setValue=PN(Q.type)}}class TK{constructor(J,Q,W){this.id=J,this.addr=W,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=sN(Q.type)}}class SK{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,W){let $=this.seq;for(let Z=0,H=$.length;Z!==H;++Z){let K=$[Z];K.setValue(J,Q[K.id],W)}}}var rW=/(\w+)(\])?(\[|\.)?/g;function YK(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function iN(J,Q,W){let $=J.name,Z=$.length;rW.lastIndex=0;while(!0){let H=rW.exec($),K=rW.lastIndex,Y=H[1],X=H[2]==="]",U=H[3];if(X)Y=Y|0;if(U===void 0||U==="["&&K+2===Z){YK(W,U===void 0?new AK(Y,J,Q):new TK(Y,J,Q));break}else{let N=W.map[Y];if(N===void 0)N=new SK(Y),YK(W,N);W=N}}}class Z5{constructor(J,Q){this.seq=[],this.map={};let W=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let H=0;H<W;++H){let K=J.getActiveUniform(Q,H),Y=J.getUniformLocation(Q,K.name);iN(K,Y,this)}let $=[],Z=[];for(let H of this.seq)if(H.type===J.SAMPLER_2D_SHADOW||H.type===J.SAMPLER_CUBE_SHADOW||H.type===J.SAMPLER_2D_ARRAY_SHADOW)$.push(H);else Z.push(H);if($.length>0)this.seq=$.concat(Z)}setValue(J,Q,W,$){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,W,$)}setOptional(J,Q,W){let $=Q[W];if($!==void 0)this.setValue(J,W,$)}static upload(J,Q,W,$){for(let Z=0,H=Q.length;Z!==H;++Z){let K=Q[Z],Y=W[K.id];if(Y.needsUpdate!==!1)K.setValue(J,Y.value,$)}}static seqWithValue(J,Q){let W=[];for(let $=0,Z=J.length;$!==Z;++$){let H=J[$];if(H.id in Q)W.push(H)}return W}}function XK(J,Q,W){let $=J.createShader(Q);return J.shaderSource($,W),J.compileShader($),$}var oN=37297,aN=0;function rN(J,Q){let W=J.split(`
`),$=[],Z=Math.max(Q-6,0),H=Math.min(Q+6,W.length);for(let K=Z;K<H;K++){let Y=K+1;$.push(`${Y===Q?">":" "} ${Y}: ${W[K]}`)}return $.join(`
`)}var UK=new p0;function tN(J){s0._getMatrix(UK,s0.workingColorSpace,J);let Q=`mat3( ${UK.elements.map((W)=>W.toFixed(4))} )`;switch(s0.getTransfer(J)){case FW:return[Q,"LinearTransferOETF"];case N1:return[Q,"sRGBTransferOETF"];default:return w0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function GK(J,Q,W){let $=J.getShaderParameter(Q,J.COMPILE_STATUS),H=(J.getShaderInfoLog(Q)||"").trim();if($&&H==="")return"";let K=/ERROR: 0:(\d+)/.exec(H);if(K){let Y=parseInt(K[1]);return W.toUpperCase()+`

`+H+`

`+rN(J.getShaderSource(Q),Y)}else return H}function eN(J,Q){let W=tN(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${W[1]}( vec4( ${W[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jq={[BQ]:"Linear",[zQ]:"Reinhard",[_Q]:"Cineon",[CQ]:"ACESFilmic",[PQ]:"AgX",[IQ]:"Neutral",[wQ]:"Custom"};function Qq(J,Q){let W=Jq[Q];if(W===void 0)return w0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+W+"ToneMapping( color ); }"}var PJ=new A;function Wq(){s0.getLuminanceCoefficients(PJ);let J=PJ.x.toFixed(4),Q=PJ.y.toFixed(4),W=PJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${W} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function $q(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($5).join(`
`)}function Zq(J){let Q=[];for(let W in J){let $=J[W];if($===!1)continue;Q.push("#define "+W+" "+$)}return Q.join(`
`)}function Hq(J,Q){let W={},$=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<$;Z++){let H=J.getActiveAttrib(Q,Z),K=H.name,Y=1;if(H.type===J.FLOAT_MAT2)Y=2;if(H.type===J.FLOAT_MAT3)Y=3;if(H.type===J.FLOAT_MAT4)Y=4;W[K]={type:H.type,location:J.getAttribLocation(Q,K),locationSize:Y}}return W}function $5(J){return J!==""}function EK(J,Q){let W=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,W).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function NK(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var Kq=/^[ \t]*#include +<([\w\d./]+)>/gm;function eW(J){return J.replace(Kq,Yq)}function Yq(J,Q){let W=n0[Q];if(W===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return eW(W)}var Xq=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qK(J){return J.replace(Xq,Uq)}function Uq(J,Q,W,$){let Z="";for(let H=parseInt(Q);H<parseInt(W);H++)Z+=$.replace(/\[\s*i\s*\]/g,"[ "+H+" ]").replace(/UNROLLED_LOOP_INDEX/g,H);return Z}function FK(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var Gq={[Z8]:"SHADOWMAP_TYPE_PCF",[u8]:"SHADOWMAP_TYPE_VSM"};function Eq(J){return Gq[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nq={[n8]:"ENVMAP_MODE_REFRACTION"};function qq(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Nq[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fq={[DH]:"ENVMAP_BLENDING_MULTIPLY",[BH]:"ENVMAP_BLENDING_MIX",[zH]:"ENVMAP_BLENDING_ADD"};function Rq(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return Fq[J.combine]||"ENVMAP_BLENDING_NONE"}function Oq(J,Q,W,$){let Z=J.getContext(),H=W.defines,K=W.vertexShader,Y=W.fragmentShader,X=Eq(W),U=W.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=qq(W),N=Rq(W),E=$q(W),q=Zq(H),R=Z.createProgram(),M,F,O=W.glslVersion?"#version "+W.glslVersion+`
`:"";if(W.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,q].filter($5).join(`
`),M.length>0)M+=`
`;if(F=["#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,q].filter($5).join(`
`),F.length>0)F+=`
`}else M=[FK(W),"#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,q,W.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",W.batching?"#define USE_BATCHING":"",W.batchingColor?"#define USE_BATCHING_COLOR":"",W.instancing?"#define USE_INSTANCING":"",W.instancingColor?"#define USE_INSTANCING_COLOR":"",W.instancingMorph?"#define USE_INSTANCING_MORPH":"",W.useFog&&W.fog?"#define USE_FOG":"",W.useFog&&W.fogExp2?"#define FOG_EXP2":"",W.map?"#define USE_MAP":"",W.envMap?"#define USE_ENVMAP":"",W.envMap?"#define "+G:"",W.lightMap?"#define USE_LIGHTMAP":"",W.aoMap?"#define USE_AOMAP":"",W.bumpMap?"#define USE_BUMPMAP":"",W.normalMap?"#define USE_NORMALMAP":"",W.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",W.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",W.displacementMap?"#define USE_DISPLACEMENTMAP":"",W.emissiveMap?"#define USE_EMISSIVEMAP":"",W.anisotropy?"#define USE_ANISOTROPY":"",W.anisotropyMap?"#define USE_ANISOTROPYMAP":"",W.clearcoatMap?"#define USE_CLEARCOATMAP":"",W.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",W.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",W.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",W.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",W.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",W.specularMap?"#define USE_SPECULARMAP":"",W.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",W.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",W.roughnessMap?"#define USE_ROUGHNESSMAP":"",W.metalnessMap?"#define USE_METALNESSMAP":"",W.alphaMap?"#define USE_ALPHAMAP":"",W.alphaHash?"#define USE_ALPHAHASH":"",W.transmission?"#define USE_TRANSMISSION":"",W.transmissionMap?"#define USE_TRANSMISSIONMAP":"",W.thicknessMap?"#define USE_THICKNESSMAP":"",W.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",W.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",W.mapUv?"#define MAP_UV "+W.mapUv:"",W.alphaMapUv?"#define ALPHAMAP_UV "+W.alphaMapUv:"",W.lightMapUv?"#define LIGHTMAP_UV "+W.lightMapUv:"",W.aoMapUv?"#define AOMAP_UV "+W.aoMapUv:"",W.emissiveMapUv?"#define EMISSIVEMAP_UV "+W.emissiveMapUv:"",W.bumpMapUv?"#define BUMPMAP_UV "+W.bumpMapUv:"",W.normalMapUv?"#define NORMALMAP_UV "+W.normalMapUv:"",W.displacementMapUv?"#define DISPLACEMENTMAP_UV "+W.displacementMapUv:"",W.metalnessMapUv?"#define METALNESSMAP_UV "+W.metalnessMapUv:"",W.roughnessMapUv?"#define ROUGHNESSMAP_UV "+W.roughnessMapUv:"",W.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+W.anisotropyMapUv:"",W.clearcoatMapUv?"#define CLEARCOATMAP_UV "+W.clearcoatMapUv:"",W.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+W.clearcoatNormalMapUv:"",W.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+W.clearcoatRoughnessMapUv:"",W.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+W.diffuseRoughnessMapUv:"",W.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+W.iridescenceMapUv:"",W.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+W.iridescenceThicknessMapUv:"",W.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+W.sheenColorMapUv:"",W.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+W.sheenRoughnessMapUv:"",W.specularMapUv?"#define SPECULARMAP_UV "+W.specularMapUv:"",W.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+W.specularColorMapUv:"",W.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+W.specularIntensityMapUv:"",W.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+W.transmissionMapUv:"",W.thicknessMapUv?"#define THICKNESSMAP_UV "+W.thicknessMapUv:"",W.vertexTangents&&W.flatShading===!1?"#define USE_TANGENT":"",W.vertexNormals?"#define HAS_NORMAL":"",W.vertexColors?"#define USE_COLOR":"",W.vertexAlphas?"#define USE_COLOR_ALPHA":"",W.vertexUv1s?"#define USE_UV1":"",W.vertexUv2s?"#define USE_UV2":"",W.vertexUv3s?"#define USE_UV3":"",W.pointsUvs?"#define USE_POINTS_UV":"",W.flatShading?"#define FLAT_SHADED":"",W.skinning?"#define USE_SKINNING":"",W.morphTargets?"#define USE_MORPHTARGETS":"",W.morphNormals&&W.flatShading===!1?"#define USE_MORPHNORMALS":"",W.morphColors?"#define USE_MORPHCOLORS":"",W.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+W.morphTextureStride:"",W.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+W.morphTargetsCount:"",W.doubleSided?"#define DOUBLE_SIDED":"",W.flipSided?"#define FLIP_SIDED":"",W.shadowMapEnabled?"#define USE_SHADOWMAP":"",W.shadowMapEnabled?"#define "+X:"",W.sizeAttenuation?"#define USE_SIZEATTENUATION":"",W.numLightProbes>0?"#define USE_LIGHT_PROBES":"",W.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",W.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter($5).join(`
`),F=[FK(W),"#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,q,W.useFog&&W.fog?"#define USE_FOG":"",W.useFog&&W.fogExp2?"#define FOG_EXP2":"",W.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",W.map?"#define USE_MAP":"",W.matcap?"#define USE_MATCAP":"",W.envMap?"#define USE_ENVMAP":"",W.envMap?"#define "+U:"",W.envMap?"#define "+G:"",W.envMap?"#define "+N:"",W.envMapPMREM?"#define ENVMAP_MAX_LOD "+W.envMapMaxLod+".0":"",W.envMapPMREM?"#define ENVMAP_SIZE "+W.envMapSize+".0":"",W.lightMap?"#define USE_LIGHTMAP":"",W.aoMap?"#define USE_AOMAP":"",W.bumpMap?"#define USE_BUMPMAP":"",W.normalMap?"#define USE_NORMALMAP":"",W.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",W.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",W.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",W.emissiveMap?"#define USE_EMISSIVEMAP":"",W.anisotropy?"#define USE_ANISOTROPY":"",W.anisotropyMap?"#define USE_ANISOTROPYMAP":"",W.clearcoat?"#define USE_CLEARCOAT":"",W.clearcoatMap?"#define USE_CLEARCOATMAP":"",W.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",W.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",W.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",W.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",W.dispersion?"#define USE_DISPERSION":"",W.retroreflection?"#define USE_RETROREFLECTION":"",W.iridescence?"#define USE_IRIDESCENCE":"",W.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",W.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",W.specularMap?"#define USE_SPECULARMAP":"",W.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",W.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",W.roughnessMap?"#define USE_ROUGHNESSMAP":"",W.metalnessMap?"#define USE_METALNESSMAP":"",W.alphaMap?"#define USE_ALPHAMAP":"",W.alphaTest?"#define USE_ALPHATEST":"",W.alphaHash?"#define USE_ALPHAHASH":"",W.sheen?"#define USE_SHEEN":"",W.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",W.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",W.transmission?"#define USE_TRANSMISSION":"",W.transmissionMap?"#define USE_TRANSMISSIONMAP":"",W.thicknessMap?"#define USE_THICKNESSMAP":"",W.vertexTangents&&W.flatShading===!1?"#define USE_TANGENT":"",W.vertexColors||W.instancingColor?"#define USE_COLOR":"",W.vertexAlphas||W.batchingColor?"#define USE_COLOR_ALPHA":"",W.vertexUv1s?"#define USE_UV1":"",W.vertexUv2s?"#define USE_UV2":"",W.vertexUv3s?"#define USE_UV3":"",W.pointsUvs?"#define USE_POINTS_UV":"",W.gradientMap?"#define USE_GRADIENTMAP":"",W.flatShading?"#define FLAT_SHADED":"",W.doubleSided?"#define DOUBLE_SIDED":"",W.flipSided?"#define FLIP_SIDED":"",W.shadowMapEnabled?"#define USE_SHADOWMAP":"",W.shadowMapEnabled?"#define "+X:"",W.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",W.numLightProbes>0?"#define USE_LIGHT_PROBES":"",W.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",W.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",W.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",W.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",W.toneMapping!==r6?"#define TONE_MAPPING":"",W.toneMapping!==r6?n0.tonemapping_pars_fragment:"",W.toneMapping!==r6?Qq("toneMapping",W.toneMapping):"",W.dithering?"#define DITHERING":"",W.opaque?"#define OPAQUE":"",n0.colorspace_pars_fragment,eN("linearToOutputTexel",W.outputColorSpace),Wq(),W.useDepthPacking?"#define DEPTH_PACKING "+W.depthPacking:"",`
`].filter($5).join(`
`);if(K=eW(K),K=EK(K,W),K=NK(K,W),Y=eW(Y),Y=EK(Y,W),Y=NK(Y,W),K=qK(K),Y=qK(Y),W.isRawShaderMaterial!==!0)O=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,F=["#define varying in",W.glslVersion===LW?"":"layout(location = 0) out highp vec4 pc_fragColor;",W.glslVersion===LW?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let k=O+M+K,_=O+F+Y,B=XK(Z,Z.VERTEX_SHADER,k),C=XK(Z,Z.FRAGMENT_SHADER,_);if(Z.attachShader(R,B),Z.attachShader(R,C),W.index0AttributeName!==void 0)Z.bindAttribLocation(R,0,W.index0AttributeName);else if(W.hasPositionAttribute===!0)Z.bindAttribLocation(R,0,"position");Z.linkProgram(R);function P(p){if(J.debug.checkShaderErrors){let j=Z.getProgramInfoLog(R)||"",g=Z.getShaderInfoLog(B)||"",r=Z.getShaderInfoLog(C)||"",I=j.trim(),c=g.trim(),t=r.trim(),x=!0,Y0=!0;if(Z.getProgramParameter(R,Z.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,R,B,C);else{let u=GK(Z,B,"vertex"),J0=GK(Z,C,"fragment");y0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(R,Z.VALIDATE_STATUS)+`

Material Name: `+p.name+`
Material Type: `+p.type+`

Program Info Log: `+I+`
`+u+`
`+J0)}else if(I!=="")w0("WebGLProgram: Program Info Log:",I);else if(c===""||t==="")Y0=!1;if(Y0)p.diagnostics={runnable:x,programLog:I,vertexShader:{log:c,prefix:M},fragmentShader:{log:t,prefix:F}}}Z.deleteShader(B),Z.deleteShader(C),L=new Z5(Z,R),z=Hq(Z,R)}let L;this.getUniforms=function(){if(L===void 0)P(this);return L};let z;this.getAttributes=function(){if(z===void 0)P(this);return z};let h=W.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(h===!1)h=Z.getProgramParameter(R,oN);return h},this.destroy=function(){$.releaseStatesOfProgram(this),Z.deleteProgram(R),this.program=void 0},this.type=W.shaderType,this.name=W.shaderName,this.id=aN++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=B,this.fragmentShader=C,this}var Mq=0;class jK{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,W){let $=this._getShaderCacheForMaterial(J);if($.has(Q)===!1)$.add(Q),Q.usedTimes++;if($.has(W)===!1)$.add(W),W.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let W of Q)if(W.usedTimes--,W.usedTimes===0)this.shaderCache.delete(W.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,W=Q.get(J);if(W===void 0)W=new Set,Q.set(J,W);return W}_getShaderStage(J){let Q=this.shaderCache,W=Q.get(J);if(W===void 0)W=new hK(J),Q.set(J,W);return W}}class hK{constructor(J){this.id=Mq++,this.code=J,this.usedTimes=0}}function Lq(J){return J===X8||J===JJ||J===QJ}function kq(J,Q,W,$,Z,H){let K=new d7,Y=new jK,X=new Set,U=[],G=new Map,N=$.logarithmicDepthBuffer,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function q(L){if(X.add(L),L===0)return"uv";return`uv${L}`}function R(L,z,h,p,j,g){let r=p.fog,I=j.geometry,c=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?p.environment:null,t=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,x=Q.get(L.envMap||c,t),Y0=E[L.type],u=$.precision;if(L.precision!==null){if(u=$.getMaxPrecision(L.precision),u!==L.precision)w0("WebGLProgram.getParameters:",L.precision,"not supported, using",u,"instead.")}let J0=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Z0=J0!==void 0?J0.length:0,_0=0;if(I.morphAttributes.position!==void 0)_0=1;if(I.morphAttributes.normal!==void 0)_0=2;if(I.morphAttributes.color!==void 0)_0=3;let o,$0,B0,j0;if(Y0){let O0=$9[Y0];o=O0.vertexShader,$0=O0.fragmentShader}else{o=L.vertexShader,$0=L.fragmentShader;let O0=Y.getVertexShaderStage(L),Y1=Y.getFragmentShaderStage(L);Y.update(L,O0,Y1),B0=O0.id,j0=Y1.id}let v0=J.getRenderTarget(),z0=J.state.buffers.depth.getReversed(),Z1=j.isInstancedMesh===!0,a0=j.isBatchedMesh===!0,d0=!!L.map,R1=!!L.matcap,e0=!!x,C1=e0&&x.isPMREMTexture===!0,P1=!!L.aoMap,G6=!!L.lightMap,M6=!!L.bumpMap&&L.wireframe===!1,I1=!!L.normalMap,i1=!!L.displacementMap,E6=!!L.emissiveMap,N6=!!L.metalnessMap,b6=!!L.roughnessMap,v=L.anisotropy>0,x6=L.clearcoat>0,K1=L.diffuseRoughness>0,b1=L.dispersion>0,q0=L.retroreflectivity>0,q1=L.iridescence>0,f0=L.sheen>0,l0=L.transmission>0,o1=v&&!!L.anisotropyMap,w=x6&&!!L.clearcoatMap,V=x6&&!!L.clearcoatNormalMap,f=x6&&!!L.clearcoatRoughnessMap,Q0=K1&&!!L.diffuseRoughnessMap,e=q1&&!!L.iridescenceMap,K0=q1&&!!L.iridescenceThicknessMap,G0=f0&&!!L.sheenColorMap,m=f0&&!!L.sheenRoughnessMap,s=!!L.specularMap,X0=!!L.specularColorMap,T=!!L.specularIntensityMap,n=l0&&!!L.transmissionMap,d=l0&&!!L.thicknessMap,W0=!!L.gradientMap,H0=!!L.alphaMap,N0=L.alphaTest>0,I0=!!L.alphaHash,P0=!!L.extensions,R0=r6;if(L.toneMapped){if(v0===null||v0.isXRRenderTarget===!0)R0=J.toneMapping}let T0=C1?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,u0={shaderID:Y0,shaderType:L.type,shaderName:L.name,vertexShader:o,fragmentShader:$0,defines:L.defines,customVertexShaderID:B0,customFragmentShaderID:j0,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:u,batching:a0,batchingColor:a0&&j._colorsTexture!==null,instancing:Z1,instancingColor:Z1&&j.instanceColor!==null,instancingMorph:Z1&&j.morphTexture!==null,outputColorSpace:v0===null?J.outputColorSpace:v0.isXRRenderTarget===!0?v0.texture.colorSpace:s0.workingColorSpace,alphaToCoverage:!!L.alphaToCoverage,map:d0,matcap:R1,envMap:e0,envMapMode:e0&&x.mapping,envMapPMREM:C1,envMapMaxLod:C1?T0.length-1:null,envMapSize:C1?T0[0].width:null,aoMap:P1,lightMap:G6,bumpMap:M6,normalMap:I1,displacementMap:i1,emissiveMap:E6,normalMapObjectSpace:I1&&L.normalMapType===SH,normalMapTangentSpace:I1&&L.normalMapType===qW,packedNormalMap:I1&&L.normalMapType===qW&&Lq(L.normalMap.format),metalnessMap:N6,roughnessMap:b6,anisotropy:v,anisotropyMap:o1,clearcoat:x6,clearcoatMap:w,clearcoatNormalMap:V,clearcoatRoughnessMap:f,diffuseRoughness:K1,diffuseRoughnessMap:Q0,dispersion:b1,retroreflection:q0,iridescence:q1,iridescenceMap:e,iridescenceThicknessMap:K0,sheen:f0,sheenColorMap:G0,sheenRoughnessMap:m,specularMap:s,specularColorMap:X0,specularIntensityMap:T,transmission:l0,transmissionMap:n,thicknessMap:d,gradientMap:W0,opaque:L.transparent===!1&&L.blending===b7&&L.alphaToCoverage===!1,alphaMap:H0,alphaTest:N0,alphaHash:I0,combine:L.combine,mapUv:d0&&q(L.map.channel),aoMapUv:P1&&q(L.aoMap.channel),lightMapUv:G6&&q(L.lightMap.channel),bumpMapUv:M6&&q(L.bumpMap.channel),normalMapUv:I1&&q(L.normalMap.channel),displacementMapUv:i1&&q(L.displacementMap.channel),emissiveMapUv:E6&&q(L.emissiveMap.channel),metalnessMapUv:N6&&q(L.metalnessMap.channel),roughnessMapUv:b6&&q(L.roughnessMap.channel),anisotropyMapUv:o1&&q(L.anisotropyMap.channel),clearcoatMapUv:w&&q(L.clearcoatMap.channel),clearcoatNormalMapUv:V&&q(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:f&&q(L.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q0&&q(L.diffuseRoughnessMap.channel),iridescenceMapUv:e&&q(L.iridescenceMap.channel),iridescenceThicknessMapUv:K0&&q(L.iridescenceThicknessMap.channel),sheenColorMapUv:G0&&q(L.sheenColorMap.channel),sheenRoughnessMapUv:m&&q(L.sheenRoughnessMap.channel),specularMapUv:s&&q(L.specularMap.channel),specularColorMapUv:X0&&q(L.specularColorMap.channel),specularIntensityMapUv:T&&q(L.specularIntensityMap.channel),transmissionMapUv:n&&q(L.transmissionMap.channel),thicknessMapUv:d&&q(L.thicknessMap.channel),alphaMapUv:H0&&q(L.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(I1||v),vertexNormals:!!I.attributes.normal,vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!I.attributes.uv&&(d0||H0),fog:!!r,useFog:L.fog===!0,fogExp2:!!r&&r.isFogExp2,flatShading:L.wireframe===!1&&(L.flatShading===!0||I.attributes.normal===void 0&&I1===!1&&(L.isMeshLambertMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isMeshPhysicalMaterial)),sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:z0,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Z0,morphTextureStride:_0,numSunLights:z.sun.length,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numSunLightShadows:z.sunShadowMap.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numLightProbeGrids:g.filter((O0)=>O0.texture!==null).length,numClippingPlanes:H.numPlanes,numClipIntersection:H.numIntersection,dithering:L.dithering,shadowMapEnabled:J.shadowMap.enabled&&h.length>0,shadowMapType:J.shadowMap.type,toneMapping:R0,decodeVideoTexture:d0&&L.map.isVideoTexture===!0&&s0.getTransfer(L.map.colorSpace)===N1,decodeVideoTextureEmissive:E6&&L.emissiveMap.isVideoTexture===!0&&s0.getTransfer(L.emissiveMap.colorSpace)===N1,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===h1,flipSided:L.side===J6,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:P0&&L.extensions.clipCullDistance===!0&&W.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(P0&&L.extensions.multiDraw===!0||a0)&&W.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:W.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return u0.vertexUv1s=X.has(1),u0.vertexUv2s=X.has(2),u0.vertexUv3s=X.has(3),X.clear(),u0}function M(L){let z=[];if(L.shaderID)z.push(L.shaderID);else z.push(L.customVertexShaderID),z.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let h in L.defines)z.push(h),z.push(L.defines[h]);if(L.isRawShaderMaterial===!1)F(z,L),O(z,L),z.push(J.outputColorSpace);return z.push(L.customProgramCacheKey),z.join()}function F(L,z){L.push(z.precision),L.push(z.outputColorSpace),L.push(z.envMapMode),L.push(z.envMapPMREM),L.push(z.envMapMaxLod),L.push(z.envMapSize),L.push(z.mapUv),L.push(z.alphaMapUv),L.push(z.lightMapUv),L.push(z.aoMapUv),L.push(z.bumpMapUv),L.push(z.normalMapUv),L.push(z.displacementMapUv),L.push(z.emissiveMapUv),L.push(z.metalnessMapUv),L.push(z.roughnessMapUv),L.push(z.anisotropyMapUv),L.push(z.clearcoatMapUv),L.push(z.clearcoatNormalMapUv),L.push(z.clearcoatRoughnessMapUv),L.push(z.diffuseRoughnessMapUv),L.push(z.iridescenceMapUv),L.push(z.iridescenceThicknessMapUv),L.push(z.sheenColorMapUv),L.push(z.sheenRoughnessMapUv),L.push(z.specularMapUv),L.push(z.specularColorMapUv),L.push(z.specularIntensityMapUv),L.push(z.transmissionMapUv),L.push(z.thicknessMapUv),L.push(z.combine),L.push(z.fogExp2),L.push(z.sizeAttenuation),L.push(z.morphTargetsCount),L.push(z.numSunLights),L.push(z.numDirLights),L.push(z.numPointLights),L.push(z.numSpotLights),L.push(z.numSpotLightMaps),L.push(z.numHemiLights),L.push(z.numRectAreaLights),L.push(z.numSunLightShadows),L.push(z.numDirLightShadows),L.push(z.numPointLightShadows),L.push(z.numSpotLightShadows),L.push(z.numSpotLightShadowsWithMaps),L.push(z.numLightProbes),L.push(z.numLightProbeGrids),L.push(z.shadowMapType),L.push(z.toneMapping),L.push(z.numClippingPlanes),L.push(z.numClipIntersection),L.push(z.depthPacking)}function O(L,z){if(K.disableAll(),z.instancing)K.enable(0);if(z.instancingColor)K.enable(1);if(z.instancingMorph)K.enable(2);if(z.matcap)K.enable(3);if(z.envMap)K.enable(4);if(z.normalMapObjectSpace)K.enable(5);if(z.normalMapTangentSpace)K.enable(6);if(z.clearcoat)K.enable(7);if(z.iridescence)K.enable(8);if(z.alphaTest)K.enable(9);if(z.vertexColors)K.enable(10);if(z.vertexAlphas)K.enable(11);if(z.vertexUv1s)K.enable(12);if(z.vertexUv2s)K.enable(13);if(z.vertexUv3s)K.enable(14);if(z.vertexTangents)K.enable(15);if(z.anisotropy)K.enable(16);if(z.alphaHash)K.enable(17);if(z.batching)K.enable(18);if(z.dispersion)K.enable(19);if(z.retroreflection)K.enable(24);if(z.diffuseRoughness)K.enable(25);if(z.batchingColor)K.enable(20);if(z.gradientMap)K.enable(21);if(z.packedNormalMap)K.enable(22);if(z.vertexNormals)K.enable(23);if(L.push(K.mask),K.disableAll(),z.fog)K.enable(0);if(z.useFog)K.enable(1);if(z.flatShading)K.enable(2);if(z.logarithmicDepthBuffer)K.enable(3);if(z.reversedDepthBuffer)K.enable(4);if(z.skinning)K.enable(5);if(z.morphTargets)K.enable(6);if(z.morphNormals)K.enable(7);if(z.morphColors)K.enable(8);if(z.premultipliedAlpha)K.enable(9);if(z.shadowMapEnabled)K.enable(10);if(z.doubleSided)K.enable(11);if(z.flipSided)K.enable(12);if(z.useDepthPacking)K.enable(13);if(z.dithering)K.enable(14);if(z.transmission)K.enable(15);if(z.sheen)K.enable(16);if(z.opaque)K.enable(17);if(z.pointsUvs)K.enable(18);if(z.decodeVideoTexture)K.enable(19);if(z.decodeVideoTextureEmissive)K.enable(20);if(z.alphaToCoverage)K.enable(21);if(z.numLightProbeGrids>0)K.enable(22);if(z.hasPositionAttribute)K.enable(23);L.push(K.mask)}function k(L){let z=E[L.type],h;if(z){let p=$9[z];h=dH.clone(p.uniforms)}else h=L.uniforms;return h}function _(L,z){let h=G.get(z);if(h!==void 0)++h.usedTimes;else h=new Oq(J,z,L,Z),U.push(h),G.set(z,h);return h}function B(L){if(--L.usedTimes===0){let z=U.indexOf(L);U[z]=U[U.length-1],U.pop(),G.delete(L.cacheKey),L.destroy()}}function C(L){Y.remove(L)}function P(){Y.dispose()}return{getParameters:R,getProgramCacheKey:M,getUniforms:k,acquireProgram:_,releaseProgram:B,releaseShaderCache:C,programs:U,dispose:P}}function Vq(){let J=new WeakMap;function Q(K){return J.has(K)}function W(K){let Y=J.get(K);if(Y===void 0)Y={},J.set(K,Y);return Y}function $(K){J.delete(K)}function Z(K,Y,X){J.get(K)[Y]=X}function H(){J=new WeakMap}return{has:Q,get:W,remove:$,update:Z,dispose:H}}function Dq(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function RK(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function OK(){let J=[],Q=0,W=[],$=[],Z=[];function H(){Q=0,W.length=0,$.length=0,Z.length=0}function K(E){let q=0;if(E.isInstancedMesh)q+=2;if(E.isSkinnedMesh)q+=1;return q}function Y(E,q,R,M,F,O){let k=J[Q];if(k===void 0)k={id:E.id,object:E,geometry:q,material:R,materialVariant:K(E),groupOrder:M,renderOrder:E.renderOrder,z:F,group:O},J[Q]=k;else k.id=E.id,k.object=E,k.geometry=q,k.material=R,k.materialVariant=K(E),k.groupOrder=M,k.renderOrder=E.renderOrder,k.z=F,k.group=O;return Q++,k}function X(E,q,R,M,F,O,k){if(k.reversedDepth===!0)F=-F;let _=Y(E,q,R,M,F,O);if(R.transmission>0)$.push(_);else if(R.transparent===!0)Z.push(_);else W.push(_)}function U(E,q,R,M,F,O){let k=Y(E,q,R,M,F,O);if(R.transmission>0)$.unshift(k);else if(R.transparent===!0)Z.unshift(k);else W.unshift(k)}function G(E,q){if(W.length>1)W.sort(E||Dq);if($.length>1)$.sort(q||RK);if(Z.length>1)Z.sort(q||RK)}function N(){for(let E=Q,q=J.length;E<q;E++){let R=J[E];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:W,transmissive:$,transparent:Z,init:H,push:X,unshift:U,finish:N,sort:G}}function Bq(){let J=new WeakMap;function Q($,Z){let H=J.get($),K;if(H===void 0)K=new OK,J.set($,[K]);else if(Z>=H.length)K=new OK,H.push(K);else K=H[Z];return K}function W(){J=new WeakMap}return{get:Q,dispose:W}}function zq(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let W;switch(Q.type){case"SunLight":case"DirectionalLight":W={direction:new A,color:new S0};break;case"SpotLight":W={position:new A,direction:new A,color:new S0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":W={position:new A,color:new S0,distance:0,decay:0};break;case"HemisphereLight":W={direction:new A,skyColor:new S0,groundColor:new S0};break;case"RectAreaLight":W={color:new S0,position:new A,halfWidth:new A,halfHeight:new A};break}return J[Q.id]=W,W}}}function _q(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let W;switch(Q.type){case"SunLight":case"DirectionalLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L0};break;case"SpotLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L0};break;case"PointLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=W,W}}}var Cq=0;function wq(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function Pq(J){let Q=new zq,W=_q(),$={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)$.probe.push(new A);let Z=new A,H=new g0,K=new g0;function Y(U){let G=0,N=0,E=0;for(let g=0;g<9;g++)$.probe[g].set(0,0,0);let q=0,R=0,M=0,F=0,O=0,k=0,_=0,B=0,C=0,P=0,L=0,z=0,h=0,p=0;U.sort(wq);for(let g=0,r=U.length;g<r;g++){let I=U[g],c=I.color,t=I.intensity,x=I.distance,Y0=null;if(I.shadow&&I.shadow.map)if(I.shadow.map.texture.format===X8)Y0=I.shadow.map.texture;else Y0=I.shadow.map.depthTexture||I.shadow.map.texture;if(I.isAmbientLight)G+=c.r*t,N+=c.g*t,E+=c.b*t;else if(I.isLightProbe){for(let u=0;u<9;u++)$.probe[u].addScaledVector(I.sh.coefficients[u],t);p++}else if(I.isSunLight){let u=Q.get(I);if(u.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J0=I.shadow,Z0=W.get(I);Z0.shadowIntensity=J0.intensity,Z0.shadowBias=J0.bias,Z0.shadowNormalBias=J0.normalBias,Z0.shadowRadius=J0.radius,Z0.shadowMapSize.copy(J0.mapSize).multiply(J0.getFrameExtents()),$.sunShadow[R]=Z0,$.sunShadowMap[R]=Y0;let _0=J0.getViewportCount();for(let o=0;o<_0;o++)$.sunShadowMatrix[M+o]=J0.getMatrix(o),$.sunShadowCascade[M+o]=J0._cascadeData[o];M+=_0,R++}$.sun[q]=u,q++}else if(I.isDirectionalLight){let u=Q.get(I);if(u.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J0=I.shadow,Z0=W.get(I);Z0.shadowIntensity=J0.intensity,Z0.shadowBias=J0.bias,Z0.shadowNormalBias=J0.normalBias,Z0.shadowRadius=J0.radius,Z0.shadowMapSize=J0.mapSize,$.directionalShadow[F]=Z0,$.directionalShadowMap[F]=Y0,$.directionalShadowMatrix[F]=I.shadow.matrix,C++}$.directional[F]=u,F++}else if(I.isSpotLight){let u=Q.get(I);u.position.setFromMatrixPosition(I.matrixWorld),u.color.copy(c).multiplyScalar(t),u.distance=x,u.coneCos=Math.cos(I.angle),u.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),u.decay=I.decay,$.spot[k]=u;let J0=I.shadow;if(I.map){if($.spotLightMap[z]=I.map,z++,J0.updateMatrices(I),I.castShadow)h++}if($.spotLightMatrix[k]=J0.matrix,I.castShadow){let Z0=W.get(I);Z0.shadowIntensity=J0.intensity,Z0.shadowBias=J0.bias,Z0.shadowNormalBias=J0.normalBias,Z0.shadowRadius=J0.radius,Z0.shadowMapSize=J0.mapSize,$.spotShadow[k]=Z0,$.spotShadowMap[k]=Y0,L++}k++}else if(I.isRectAreaLight){let u=Q.get(I);u.color.copy(c).multiplyScalar(t),u.halfWidth.set(I.width*0.5,0,0),u.halfHeight.set(0,I.height*0.5,0),$.rectArea[_]=u,_++}else if(I.isPointLight){let u=Q.get(I);if(u.color.copy(I.color).multiplyScalar(I.intensity),u.distance=I.distance,u.decay=I.decay,I.castShadow){let J0=I.shadow,Z0=W.get(I);Z0.shadowIntensity=J0.intensity,Z0.shadowBias=J0.bias,Z0.shadowNormalBias=J0.normalBias,Z0.shadowRadius=J0.radius,Z0.shadowMapSize=J0.mapSize,Z0.shadowCameraNear=J0.camera.near,Z0.shadowCameraFar=J0.camera.far,$.pointShadow[O]=Z0,$.pointShadowMap[O]=Y0,$.pointShadowMatrix[O]=I.shadow.matrix,P++}$.point[O]=u,O++}else if(I.isHemisphereLight){let u=Q.get(I);u.skyColor.copy(I.color).multiplyScalar(t),u.groundColor.copy(I.groundColor).multiplyScalar(t),$.hemi[B]=u,B++}}if(_>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=F0.LTC_FLOAT_1,$.rectAreaLTC2=F0.LTC_FLOAT_2;else $.rectAreaLTC1=F0.LTC_HALF_1,$.rectAreaLTC2=F0.LTC_HALF_2;$.ambient[0]=G,$.ambient[1]=N,$.ambient[2]=E;let j=$.hash;if(j.sunLength!==q||j.directionalLength!==F||j.pointLength!==O||j.spotLength!==k||j.rectAreaLength!==_||j.hemiLength!==B||j.numSunShadows!==R||j.numDirectionalShadows!==C||j.numPointShadows!==P||j.numSpotShadows!==L||j.numSpotMaps!==z||j.numLightProbes!==p)$.sun.length=q,$.directional.length=F,$.spot.length=k,$.rectArea.length=_,$.point.length=O,$.hemi.length=B,$.sunShadow.length=R,$.sunShadowMap.length=R,$.sunShadowMatrix.length=M,$.sunShadowCascade.length=M,$.directionalShadow.length=C,$.directionalShadowMap.length=C,$.directionalShadowMatrix.length=C,$.pointShadow.length=P,$.pointShadowMap.length=P,$.pointShadowMatrix.length=P,$.spotShadow.length=L,$.spotShadowMap.length=L,$.spotLightMatrix.length=L+z-h,$.spotLightMap.length=z,$.numSpotLightShadowsWithMaps=h,$.numLightProbes=p,j.sunLength=q,j.directionalLength=F,j.pointLength=O,j.spotLength=k,j.rectAreaLength=_,j.hemiLength=B,j.numSunShadows=R,j.numDirectionalShadows=C,j.numPointShadows=P,j.numSpotShadows=L,j.numSpotMaps=z,j.numLightProbes=p,$.version=Cq++}function X(U,G){let N=0,E=0,q=0,R=0,M=0,F=0,O=G.matrixWorldInverse;for(let k=0,_=U.length;k<_;k++){let B=U[k];if(B.isSunLight){let C=$.sun[N];C.direction.setFromMatrixPosition(B.matrixWorld),C.direction.transformDirection(O),N++}else if(B.isDirectionalLight){let C=$.directional[E];C.direction.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(B.target.matrixWorld),C.direction.sub(Z),C.direction.transformDirection(O),E++}else if(B.isSpotLight){let C=$.spot[R];C.position.setFromMatrixPosition(B.matrixWorld),C.position.applyMatrix4(O),C.direction.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(B.target.matrixWorld),C.direction.sub(Z),C.direction.transformDirection(O),R++}else if(B.isRectAreaLight){let C=$.rectArea[M];C.position.setFromMatrixPosition(B.matrixWorld),C.position.applyMatrix4(O),K.identity(),H.copy(B.matrixWorld),H.premultiply(O),K.extractRotation(H),C.halfWidth.set(B.width*0.5,0,0),C.halfHeight.set(0,B.height*0.5,0),C.halfWidth.applyMatrix4(K),C.halfHeight.applyMatrix4(K),M++}else if(B.isPointLight){let C=$.point[q];C.position.setFromMatrixPosition(B.matrixWorld),C.position.applyMatrix4(O),q++}else if(B.isHemisphereLight){let C=$.hemi[F];C.direction.setFromMatrixPosition(B.matrixWorld),C.direction.transformDirection(O),F++}}}return{setup:Y,setupView:X,state:$}}function MK(J){let Q=new Pq(J),W=[],$=[],Z=[];function H(N){G.camera=N,W.length=0,$.length=0,Z.length=0}function K(N){if(N.isLightProbeGrid)Z.push(N);else W.push(N)}function Y(N){$.push(N)}function X(){Q.setup(W),Z.sort((N,E)=>N.priority-E.priority||N.id-E.id)}function U(N){Q.setupView(W,N)}let G={lightsArray:W,shadowsArray:$,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:H,state:G,setupLights:X,setupLightsView:U,pushLight:K,pushShadow:Y}}function Iq(J){let Q=new WeakMap;function W(Z,H=0){let K=Q.get(Z),Y;if(K===void 0)Y=new MK(J),Q.set(Z,[Y]);else if(H>=K.length)Y=new MK(J),K.push(Y);else Y=K[H];return Y}function $(){Q=new WeakMap}return{get:W,dispose:$}}var Aq=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tq=`uniform sampler2D shadow_pass;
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
}`,Sq=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],jq=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],LK=new g0,W5=new A,tW=new A;function hq(J,Q,W){let $=new $8,Z=new L0,H=new L0,K=new X1,Y=new bW,X=new xW,U={},G=W.maxTextureSize,N={[v9]:J6,[J6]:v9,[h1]:h1},E=new z6({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L0},radius:{value:4}},vertexShader:Aq,fragmentShader:Tq}),q=E.clone();q.defines.HORIZONTAL_PASS=1;let R=new L1;R.setAttribute("position",new d1(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new w1(R,E),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Z8;let O=this.type;this.render=function(P,L,z){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(P.length===0)return;if(this.type===sZ)w0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Z8;let h=J.getRenderTarget(),p=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),g=J.state;if(g.setBlending(H8),g.buffers.depth.getReversed()===!0)g.buffers.color.setClear(0,0,0,0);else g.buffers.color.setClear(1,1,1,1);g.buffers.depth.setTest(!0),g.setScissorTest(!1);let r=O!==this.type;if(r)L.traverse(function(I){if(I.material)if(Array.isArray(I.material))I.material.forEach((c)=>c.needsUpdate=!0);else I.material.needsUpdate=!0});for(let I=0,c=P.length;I<c;I++){let t=P[I],x=t.shadow;if(x===void 0){w0("WebGLShadowMap:",t,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;Z.copy(x.mapSize);let Y0=x.getFrameExtents();if(Z.multiply(Y0),H.copy(x.mapSize),Z.x>G||Z.y>G){if(Z.x>G)H.x=Math.floor(G/Y0.x),Z.x=H.x*Y0.x,x.mapSize.x=H.x;if(Z.y>G)H.y=Math.floor(G/Y0.y),Z.y=H.y*Y0.y,x.mapSize.y=H.y}let u=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=u,x.map===null||r===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===u8){if(t.isPointLight){w0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new T6(Z.x,Z.y,{format:X8,type:t6,minFilter:Q6,magFilter:Q6,generateMipmaps:!1}),x.map.texture.name=t.name+".shadowMap",x.map.depthTexture=new b9(Z.x,Z.y,L9),x.map.depthTexture.name=t.name+".shadowMapDepth",x.map.depthTexture.format=r8,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=d6,x.map.depthTexture.magFilter=d6}else{if(t.isPointLight)x.map=new AJ(Z.x),x.map.depthTexture=new RJ(Z.x,f9);else x.map=new T6(Z.x,Z.y),x.map.depthTexture=new b9(Z.x,Z.y,f9);if(x.map.depthTexture.name=t.name+".shadowMap",x.map.depthTexture.format=r8,this.type===Z8)x.map.depthTexture.compareFunction=u?OW:RW,x.map.depthTexture.minFilter=Q6,x.map.depthTexture.magFilter=Q6;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=d6,x.map.depthTexture.magFilter=d6}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==Z.x||x.map.height!==Z.y))x.map.setSize(Z.x,Z.y);let J0=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(t.isPointLight!==!0)x.updateMatrices(t,z);let Z0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:z.layers;for(let _0=0;_0<J0;_0++){let o=x.getCamera(_0);if(t.isPointLight){let{camera:$0,matrix:B0}=x,j0=t.distance||$0.far;if(j0!==$0.far)$0.far=j0,$0.updateProjectionMatrix();W5.setFromMatrixPosition(t.matrixWorld),$0.position.copy(W5),tW.copy($0.position),tW.add(Sq[_0]),$0.up.copy(jq[_0]),$0.lookAt(tW),$0.updateMatrixWorld(),B0.makeTranslation(-W5.x,-W5.y,-W5.z),LK.multiplyMatrices($0.projectionMatrix,$0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(LK,$0.coordinateSystem,$0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,_0),J.clear();else{if(_0===0)J.setRenderTarget(x.map),J.clear();let $0=x.getViewport(_0);K.set(H.x*$0.x,H.y*$0.y,H.x*$0.z,H.y*$0.w),g.viewport(K)}$=x.getFrustum(_0),B(L,z,o,t,Z0,this.type)}if(x.isPointLightShadow!==!0&&this.type===u8)k(x,z);x.needsUpdate=!1}O=this.type,F.needsUpdate=!1,J.setRenderTarget(h,p,j)};function k(P,L){let z=Q.update(M);if(E.defines.VSM_SAMPLES!==P.blurSamples)E.defines.VSM_SAMPLES=P.blurSamples,q.defines.VSM_SAMPLES=P.blurSamples,E.needsUpdate=!0,q.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new T6(Z.x,Z.y,{format:X8,type:t6});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);E.uniforms.shadow_pass.value=P.map.depthTexture,E.uniforms.resolution.value.set(P.map.width,P.map.height),E.uniforms.radius.value=P.radius,J.setRenderTarget(P.mapPass),J.clear(),J.renderBufferDirect(L,null,z,E,M,null),q.uniforms.shadow_pass.value=P.mapPass.texture,q.uniforms.resolution.value.set(P.map.width,P.map.height),q.uniforms.radius.value=P.radius,J.setRenderTarget(P.map),J.clear(),J.renderBufferDirect(L,null,z,q,M,null)}function _(P,L,z,h){let p=null,j=z.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(j!==void 0)p=j;else if(p=z.isPointLight===!0?X:Y,J.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let g=p.uuid,r=L.uuid,I=U[g];if(I===void 0)I={},U[g]=I;let c=I[r];if(c===void 0)c=p.clone(),I[r]=c,L.addEventListener("dispose",C);p=c}if(p.visible=L.visible,p.wireframe=L.wireframe,h===u8)p.side=L.shadowSide!==null?L.shadowSide:L.side;else p.side=L.shadowSide!==null?L.shadowSide:N[L.side];if(p.alphaMap=L.alphaMap,p.alphaTest=L.alphaToCoverage===!0?0.5:L.alphaTest,p.map=L.map,p.clipShadows=L.clipShadows,p.clippingPlanes=L.clippingPlanes,p.clipIntersection=L.clipIntersection,p.displacementMap=L.displacementMap,p.displacementScale=L.displacementScale,p.displacementBias=L.displacementBias,p.wireframeLinewidth=L.wireframeLinewidth,p.linewidth=L.linewidth,z.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let g=J.properties.get(p);g.light=z}return p}function B(P,L,z,h,p,j){if(P.visible===!1)return;if(P.layers.test(p)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&j===u8)&&(!P.frustumCulled||P.intersectsFrustum($))){P.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,P.matrixWorld);let I=Q.update(P),c=P.material;if(Array.isArray(c)){let t=I.groups;for(let x=0,Y0=t.length;x<Y0;x++){let u=t[x],J0=c[u.materialIndex];if(J0&&J0.visible){let Z0=_(P,J0,h,j);P.onBeforeShadow(J,P,L,z,I,Z0,u),J.renderBufferDirect(z,null,I,Z0,P,u),P.onAfterShadow(J,P,L,z,I,Z0,u)}}}else if(c.visible){let t=_(P,c,h,j);P.onBeforeShadow(J,P,L,z,I,t,null),J.renderBufferDirect(z,null,I,t,P,null),P.onAfterShadow(J,P,L,z,I,t,null)}}}let r=P.children;for(let I=0,c=r.length;I<c;I++)B(r[I],L,z,h,p,j)}function C(P){P.target.removeEventListener("dispose",C);for(let z in U){let h=U[z],p=P.target.uuid;if(p in h)h[p].dispose(),delete h[p]}}}function vq(J,Q){function W(){let T=!1,n=new X1,d=null,W0=new X1(0,0,0,0);return{setMask:function(H0){if(d!==H0&&!T)J.colorMask(H0,H0,H0,H0),d=H0},setLocked:function(H0){T=H0},setClear:function(H0,N0,I0,P0,R0){if(R0===!0)H0*=P0,N0*=P0,I0*=P0;if(n.set(H0,N0,I0,P0),W0.equals(n)===!1)J.clearColor(H0,N0,I0,P0),W0.copy(n)},reset:function(){T=!1,d=null,W0.set(-1,0,0,0)}}}function $(){let T=!1,n=!1,d=null,W0=null,H0=null;return{setReversed:function(N0){if(n!==N0){let I0=Q.get("EXT_clip_control");if(N0)I0.clipControlEXT(I0.LOWER_LEFT_EXT,I0.ZERO_TO_ONE_EXT);else I0.clipControlEXT(I0.LOWER_LEFT_EXT,I0.NEGATIVE_ONE_TO_ONE_EXT);n=N0;let P0=H0;H0=null,this.setClear(P0)}},getReversed:function(){return n},setTest:function(N0){if(N0)z0(J.DEPTH_TEST);else Z1(J.DEPTH_TEST)},setMask:function(N0){if(d!==N0&&!T)J.depthMask(N0),d=N0},setFunc:function(N0){if(n)N0=pH[N0];if(W0!==N0){switch(N0){case FH:J.depthFunc(J.NEVER);break;case RH:J.depthFunc(J.ALWAYS);break;case OH:J.depthFunc(J.LESS);break;case DQ:J.depthFunc(J.LEQUAL);break;case MH:J.depthFunc(J.EQUAL);break;case LH:J.depthFunc(J.GEQUAL);break;case kH:J.depthFunc(J.GREATER);break;case VH:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}W0=N0}},setLocked:function(N0){T=N0},setClear:function(N0){if(H0!==N0){if(H0=N0,n)N0=1-N0;J.clearDepth(N0)}},reset:function(){T=!1,d=null,W0=null,H0=null,n=!1}}}function Z(){let T=!1,n=null,d=null,W0=null,H0=null,N0=null,I0=null,P0=null,R0=null;return{setTest:function(T0){if(!T)if(T0)z0(J.STENCIL_TEST);else Z1(J.STENCIL_TEST)},setMask:function(T0){if(n!==T0&&!T)J.stencilMask(T0),n=T0},setFunc:function(T0,u0,O0){if(d!==T0||W0!==u0||H0!==O0)J.stencilFunc(T0,u0,O0),d=T0,W0=u0,H0=O0},setOp:function(T0,u0,O0){if(N0!==T0||I0!==u0||P0!==O0)J.stencilOp(T0,u0,O0),N0=T0,I0=u0,P0=O0},setLocked:function(T0){T=T0},setClear:function(T0){if(R0!==T0)J.clearStencil(T0),R0=T0},reset:function(){T=!1,n=null,d=null,W0=null,H0=null,N0=null,I0=null,P0=null,R0=null}}}let H=new W,K=new $,Y=new Z,X={},U=new WeakMap,G={},N={},E={},q=new WeakMap,R=[],M=null,F=!1,O=null,k=null,_=null,B=null,C=null,P=null,L=null,z=new S0(0,0,0),h=0,p=!1,j=null,g=null,r=null,I=null,c=null,t=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,Y0=0,u=J.getParameter(J.VERSION);if(u.indexOf("WebGL")!==-1)Y0=parseFloat(/^WebGL (\d)/.exec(u)[1]),x=Y0>=1;else if(u.indexOf("OpenGL ES")!==-1)Y0=parseFloat(/^OpenGL ES (\d)/.exec(u)[1]),x=Y0>=2;let J0=null,Z0={},_0=J.getParameter(J.SCISSOR_BOX),o=J.getParameter(J.VIEWPORT),$0=new X1().fromArray(_0),B0=new X1().fromArray(o);function j0(T,n,d,W0){let H0=new Uint8Array(4),N0=J.createTexture();J.bindTexture(T,N0),J.texParameteri(T,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(T,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let I0=0;I0<d;I0++)if(T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texImage3D(n,0,J.RGBA,1,1,W0,0,J.RGBA,J.UNSIGNED_BYTE,H0);else J.texImage2D(n+I0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,H0);return N0}let v0={};v0[J.TEXTURE_2D]=j0(J.TEXTURE_2D,J.TEXTURE_2D,1),v0[J.TEXTURE_CUBE_MAP]=j0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),v0[J.TEXTURE_2D_ARRAY]=j0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),v0[J.TEXTURE_3D]=j0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),H.setClear(0,0,0,1),K.setClear(1),Y.setClear(0),z0(J.DEPTH_TEST),K.setFunc(DQ),M6(!1),I1(LQ),z0(J.CULL_FACE),P1(H8);function z0(T){if(G[T]!==!0)J.enable(T),G[T]=!0}function Z1(T){if(G[T]!==!1)J.disable(T),G[T]=!1}function a0(T,n){if(E[T]!==n){if(J.bindFramebuffer(T,n),E[T]=n,T===J.DRAW_FRAMEBUFFER)E[J.FRAMEBUFFER]=n;if(T===J.FRAMEBUFFER)E[J.DRAW_FRAMEBUFFER]=n;return!0}return!1}function d0(T,n){let d=R,W0=!1;if(T){if(d=q.get(n),d===void 0)d=[],q.set(n,d);let H0=T.textures;if(d.length!==H0.length||d[0]!==J.COLOR_ATTACHMENT0){for(let N0=0,I0=H0.length;N0<I0;N0++)d[N0]=J.COLOR_ATTACHMENT0+N0;d.length=H0.length,W0=!0}}else if(d[0]!==J.BACK)d[0]=J.BACK,W0=!0;if(W0)J.drawBuffers(d)}function R1(T){if(M!==T)return J.useProgram(T),M=T,!0;return!1}let e0={[c8]:J.FUNC_ADD,[oZ]:J.FUNC_SUBTRACT,[aZ]:J.FUNC_REVERSE_SUBTRACT};e0[rZ]=J.MIN,e0[tZ]=J.MAX;let C1={[eZ]:J.ZERO,[JH]:J.ONE,[QH]:J.SRC_COLOR,[$H]:J.SRC_ALPHA,[UH]:J.SRC_ALPHA_SATURATE,[YH]:J.DST_COLOR,[HH]:J.DST_ALPHA,[WH]:J.ONE_MINUS_SRC_COLOR,[ZH]:J.ONE_MINUS_SRC_ALPHA,[XH]:J.ONE_MINUS_DST_COLOR,[KH]:J.ONE_MINUS_DST_ALPHA,[GH]:J.CONSTANT_COLOR,[EH]:J.ONE_MINUS_CONSTANT_COLOR,[NH]:J.CONSTANT_ALPHA,[qH]:J.ONE_MINUS_CONSTANT_ALPHA};function P1(T,n,d,W0,H0,N0,I0,P0,R0,T0){if(T===H8){if(F===!0)Z1(J.BLEND),F=!1;return}if(F===!1)z0(J.BLEND),F=!0;if(T!==iZ){if(T!==O||T0!==p){if(k!==c8||C!==c8)J.blendEquation(J.FUNC_ADD),k=c8,C=c8;if(T0)switch(T){case b7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case x7:J.blendFunc(J.ONE,J.ONE);break;case kQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case VQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:y0("WebGLState: Invalid blending: ",T);break}else switch(T){case b7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case x7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case kQ:y0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case VQ:y0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:y0("WebGLState: Invalid blending: ",T);break}_=null,B=null,P=null,L=null,z.set(0,0,0),h=0,O=T,p=T0}return}if(H0=H0||n,N0=N0||d,I0=I0||W0,n!==k||H0!==C)J.blendEquationSeparate(e0[n],e0[H0]),k=n,C=H0;if(d!==_||W0!==B||N0!==P||I0!==L)J.blendFuncSeparate(C1[d],C1[W0],C1[N0],C1[I0]),_=d,B=W0,P=N0,L=I0;if(P0.equals(z)===!1||R0!==h)J.blendColor(P0.r,P0.g,P0.b,R0),z.copy(P0),h=R0;O=T,p=!1}function G6(T,n){T.side===h1?Z1(J.CULL_FACE):z0(J.CULL_FACE);let d=T.side===J6;if(n)d=!d;M6(d),T.blending===b7&&T.transparent===!1?P1(H8):P1(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),K.setFunc(T.depthFunc),K.setTest(T.depthTest),K.setMask(T.depthWrite),H.setMask(T.colorWrite);let W0=T.stencilWrite;if(Y.setTest(W0),W0)Y.setMask(T.stencilWriteMask),Y.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),Y.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass);E6(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?z0(J.SAMPLE_ALPHA_TO_COVERAGE):Z1(J.SAMPLE_ALPHA_TO_COVERAGE)}function M6(T){if(j!==T){if(T)J.frontFace(J.CW);else J.frontFace(J.CCW);j=T}}function I1(T){if(T!==cZ){if(z0(J.CULL_FACE),T!==g)if(T===LQ)J.cullFace(J.BACK);else if(T===nZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else Z1(J.CULL_FACE);g=T}function i1(T){if(T!==r){if(x)J.lineWidth(T);r=T}}function E6(T,n,d){if(T){if(z0(J.POLYGON_OFFSET_FILL),I!==n||c!==d){if(I=n,c=d,K.getReversed())n=-n,d=-d;J.polygonOffset(n,d)}}else Z1(J.POLYGON_OFFSET_FILL)}function N6(T){if(T)z0(J.SCISSOR_TEST);else Z1(J.SCISSOR_TEST)}function b6(T){if(T===void 0)T=J.TEXTURE0+t-1;if(J0!==T)J.activeTexture(T),J0=T}function v(T,n,d){if(d===void 0)if(J0===null)d=J.TEXTURE0+t-1;else d=J0;let W0=Z0[d];if(W0===void 0)W0={type:void 0,texture:void 0},Z0[d]=W0;if(W0.type!==T||W0.texture!==n){if(J0!==d)J.activeTexture(d),J0=d;J.bindTexture(T,n||v0[T]),W0.type=T,W0.texture=n}}function x6(){let T=Z0[J0];if(T!==void 0&&T.type!==void 0)J.bindTexture(T.type,null),T.type=void 0,T.texture=void 0}function K1(){try{J.compressedTexImage2D(...arguments)}catch(T){y0("WebGLState:",T)}}function b1(){try{J.compressedTexImage3D(...arguments)}catch(T){y0("WebGLState:",T)}}function q0(){try{J.texSubImage2D(...arguments)}catch(T){y0("WebGLState:",T)}}function q1(){try{J.texSubImage3D(...arguments)}catch(T){y0("WebGLState:",T)}}function f0(){try{J.compressedTexSubImage2D(...arguments)}catch(T){y0("WebGLState:",T)}}function l0(){try{J.compressedTexSubImage3D(...arguments)}catch(T){y0("WebGLState:",T)}}function o1(){try{J.texStorage2D(...arguments)}catch(T){y0("WebGLState:",T)}}function w(){try{J.texStorage3D(...arguments)}catch(T){y0("WebGLState:",T)}}function V(){try{J.texImage2D(...arguments)}catch(T){y0("WebGLState:",T)}}function f(){try{J.texImage3D(...arguments)}catch(T){y0("WebGLState:",T)}}function Q0(T){if(N[T]!==void 0)return N[T];else return J.getParameter(T)}function e(T,n){if(N[T]!==n)J.pixelStorei(T,n),N[T]=n}function K0(T){if($0.equals(T)===!1)J.scissor(T.x,T.y,T.z,T.w),$0.copy(T)}function G0(T){if(B0.equals(T)===!1)J.viewport(T.x,T.y,T.z,T.w),B0.copy(T)}function m(T,n){let d=U.get(n);if(d===void 0)d=new WeakMap,U.set(n,d);let W0=d.get(T);if(W0===void 0)W0=J.getUniformBlockIndex(n,T.name),J.uniformBlockBinding(n,W0,W0),d.set(T,W0)}function s(T,n,d){let H0=U.get(n).get(T);if(X[H0]!==d)J.bindBufferBase(J.UNIFORM_BUFFER,H0,d),X[H0]=d}function X0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),K.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},N={},J0=null,Z0={},E={},X={},q=new WeakMap,R=[],M=null,F=!1,O=null,k=null,_=null,B=null,C=null,P=null,L=null,z=new S0(0,0,0),h=0,p=!1,j=null,g=null,r=null,I=null,c=null,$0.set(0,0,J.canvas.width,J.canvas.height),B0.set(0,0,J.canvas.width,J.canvas.height),H.reset(),K.reset(),Y.reset()}return{buffers:{color:H,depth:K,stencil:Y},enable:z0,disable:Z1,bindFramebuffer:a0,drawBuffers:d0,useProgram:R1,setBlending:P1,setMaterial:G6,setFlipSided:M6,setCullFace:I1,setLineWidth:i1,setPolygonOffset:E6,setScissorTest:N6,activeTexture:b6,bindTexture:v,unbindTexture:x6,compressedTexImage2D:K1,compressedTexImage3D:b1,texImage2D:V,texImage3D:f,pixelStorei:e,getParameter:Q0,updateUBOMapping:m,uniformBlockBinding:s,texStorage2D:o1,texStorage3D:w,texSubImage2D:q0,texSubImage3D:q1,compressedTexSubImage2D:f0,compressedTexSubImage3D:l0,scissor:K0,viewport:G0,reset:X0}}function fq(J,Q,W,$,Z,H,K){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new L0,G=new WeakMap,N=new Set,E,q=new WeakMap,R=new Set,M=new FinalizationRegistry((w)=>R.delete(w)),F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function O(w,V){return F?new OffscreenCanvas(w,V):l8("canvas")}function k(w,V,f){let Q0=1,e=o1(w);if(e.width>f||e.height>f)Q0=f/Math.max(e.width,e.height);if(Q0<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let K0=Math.floor(Q0*e.width),G0=Math.floor(Q0*e.height);if(E===void 0)E=O(K0,G0);let m=V?O(K0,G0):E;return m.width=K0,m.height=G0,m.getContext("2d").drawImage(w,0,0,K0,G0),w0("WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+K0+"x"+G0+")."),m}else{if("data"in w)w0("WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+").");return w}return w}function _(w){return w.generateMipmaps}function B(w){J.generateMipmap(w)}function C(w){if(w.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function P(w,V,f,Q0,e,K0=!1){if(w!==null){if(J[w]!==void 0)return J[w];w0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let G0;if(Q0){if(G0=Q.get("EXT_texture_norm16"),!G0)w0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let m=V;if(V===J.RED){if(f===J.FLOAT)m=J.R32F;if(f===J.HALF_FLOAT)m=J.R16F;if(f===J.UNSIGNED_BYTE)m=J.R8;if(f===J.UNSIGNED_SHORT&&G0)m=G0.R16_EXT;if(f===J.SHORT&&G0)m=G0.R16_SNORM_EXT}if(V===J.RED_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.R8UI;if(f===J.UNSIGNED_SHORT)m=J.R16UI;if(f===J.UNSIGNED_INT)m=J.R32UI;if(f===J.BYTE)m=J.R8I;if(f===J.SHORT)m=J.R16I;if(f===J.INT)m=J.R32I}if(V===J.RG){if(f===J.FLOAT)m=J.RG32F;if(f===J.HALF_FLOAT)m=J.RG16F;if(f===J.UNSIGNED_BYTE)m=J.RG8;if(f===J.UNSIGNED_SHORT&&G0)m=G0.RG16_EXT;if(f===J.SHORT&&G0)m=G0.RG16_SNORM_EXT}if(V===J.RG_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.RG8UI;if(f===J.UNSIGNED_SHORT)m=J.RG16UI;if(f===J.UNSIGNED_INT)m=J.RG32UI;if(f===J.BYTE)m=J.RG8I;if(f===J.SHORT)m=J.RG16I;if(f===J.INT)m=J.RG32I}if(V===J.RGB_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.RGB8UI;if(f===J.UNSIGNED_SHORT)m=J.RGB16UI;if(f===J.UNSIGNED_INT)m=J.RGB32UI;if(f===J.BYTE)m=J.RGB8I;if(f===J.SHORT)m=J.RGB16I;if(f===J.INT)m=J.RGB32I}if(V===J.RGBA_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.RGBA8UI;if(f===J.UNSIGNED_SHORT)m=J.RGBA16UI;if(f===J.UNSIGNED_INT)m=J.RGBA32UI;if(f===J.BYTE)m=J.RGBA8I;if(f===J.SHORT)m=J.RGBA16I;if(f===J.INT)m=J.RGBA32I}if(V===J.RGB){if(f===J.UNSIGNED_SHORT&&G0)m=G0.RGB16_EXT;if(f===J.SHORT&&G0)m=G0.RGB16_SNORM_EXT;if(f===J.UNSIGNED_INT_5_9_9_9_REV)m=J.RGB9_E5;if(f===J.UNSIGNED_INT_10F_11F_11F_REV)m=J.R11F_G11F_B10F}if(V===J.RGBA){let s=K0?FW:s0.getTransfer(e);if(f===J.FLOAT)m=J.RGBA32F;if(f===J.HALF_FLOAT)m=J.RGBA16F;if(f===J.UNSIGNED_BYTE)m=s===N1?J.SRGB8_ALPHA8:J.RGBA8;if(f===J.UNSIGNED_SHORT&&G0)m=G0.RGBA16_EXT;if(f===J.SHORT&&G0)m=G0.RGBA16_SNORM_EXT;if(f===J.UNSIGNED_SHORT_4_4_4_4)m=J.RGBA4;if(f===J.UNSIGNED_SHORT_5_5_5_1)m=J.RGB5_A1}if(m===J.R16F||m===J.R32F||m===J.RG16F||m===J.RG32F||m===J.RGBA16F||m===J.RGBA32F)Q.get("EXT_color_buffer_float");return m}function L(w,V){let f;if(w){if(V===null||V===f9||V===Y8)f=J.DEPTH24_STENCIL8;else if(V===L9)f=J.DEPTH32F_STENCIL8;else if(V===p7)f=J.DEPTH24_STENCIL8,w0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(V===null||V===f9||V===Y8)f=J.DEPTH_COMPONENT24;else if(V===L9)f=J.DEPTH_COMPONENT32F;else if(V===p7)f=J.DEPTH_COMPONENT16;return f}function z(w,V){if(_(w)===!0||w.isFramebufferTexture&&w.minFilter!==d6&&w.minFilter!==Q6)return Math.log2(Math.max(V.width,V.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return V.mipmaps.length;else return 1}function h(w){let V=new WeakRef(w);$.get(w).__ref=V,R.add(V),M.register(w,V,V)}function p(w){let V=$.get(w).__ref;if(V===void 0)return;R.delete(V),M.unregister(V)}function j(w){r(w.target)}function g(w){I(w.target)}function r(w){if(w.removeEventListener("dispose",j),p(w),t(w),w.isVideoTexture)G.delete(w);if(w.isHTMLTexture)N.delete(w)}function I(w){w.removeEventListener("dispose",g),p(w),Y0(w)}function c(){for(let w of R){let V=w.deref();if(V===void 0)continue;if(V.isRenderTarget===!0)I(V);else r(V)}R.clear(),N.clear()}function t(w){let V=$.get(w);if(V.__webglInit===void 0)return;let f=w.source,Q0=q.get(f);if(Q0){let e=Q0[V.__cacheKey];if(e.usedTimes--,e.usedTimes===0)x(w);if(Object.keys(Q0).length===0)q.delete(f)}$.remove(w)}function x(w){let V=$.get(w);J.deleteTexture(V.__webglTexture);let f=w.source,Q0=q.get(f);delete Q0[V.__cacheKey],K.memory.textures--}function Y0(w){let V=$.get(w);if(V.__depthDisposeCallback)V.__depthDisposeCallback();let f=w.depthTexture;if(f&&f.renderTarget===w)r(f);if(w.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(V.__webglFramebuffer[e]))for(let K0=0;K0<V.__webglFramebuffer[e].length;K0++)J.deleteFramebuffer(V.__webglFramebuffer[e][K0]);else J.deleteFramebuffer(V.__webglFramebuffer[e]);if(V.__webglDepthbuffer)J.deleteRenderbuffer(V.__webglDepthbuffer[e])}else{if(Array.isArray(V.__webglFramebuffer))for(let e=0;e<V.__webglFramebuffer.length;e++)J.deleteFramebuffer(V.__webglFramebuffer[e]);else J.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer)J.deleteRenderbuffer(V.__webglDepthbuffer);if(V.__webglMultisampledFramebuffer)J.deleteFramebuffer(V.__webglMultisampledFramebuffer);if(V.__webglColorRenderbuffer){for(let e=0;e<V.__webglColorRenderbuffer.length;e++)if(V.__webglColorRenderbuffer[e])J.deleteRenderbuffer(V.__webglColorRenderbuffer[e])}if(V.__webglDepthRenderbuffer)J.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let Q0=w.textures;for(let e=0,K0=Q0.length;e<K0;e++){let G0=$.get(Q0[e]);if(G0.__webglTexture)J.deleteTexture(G0.__webglTexture),K.memory.textures--;$.remove(Q0[e])}$.remove(w)}let u=0;function J0(){u=0}function Z0(){return u}function _0(w){u=w}function o(){let w=u;if(w>=Z.maxTextures)w0("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+Z.maxTextures);return u+=1,w}function $0(w){let V=[];return V.push(w.wrapS),V.push(w.wrapT),V.push(w.wrapR||0),V.push(w.magFilter),V.push(w.minFilter),V.push(w.anisotropy),V.push(w.internalFormat),V.push(w.format),V.push(w.type),V.push(w.generateMipmaps),V.push(w.mipmapsAutoUpdate),V.push(w.premultiplyAlpha),V.push(w.flipY),V.push(w.unpackAlignment),V.push(w.colorSpace),V.join()}function B0(w,V){let f=$.get(w);if(w.isVideoTexture)f0(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&f.__version!==w.version){let Q0=w.image;if(Q0===null)w0("WebGLRenderer: Texture marked for update but no image data found.");else if(Q0.complete===!1)w0("WebGLRenderer: Texture marked for update but image is incomplete");else{G6(f,w,V);return}}else if(w.isExternalTexture)f.__webglTexture=w.sourceTexture?w.sourceTexture:null;W.bindTexture(J.TEXTURE_2D,f.__webglTexture,J.TEXTURE0+V)}function j0(w,V){let f=$.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&f.__version!==w.version){G6(f,w,V);return}else if(w.isExternalTexture)f.__webglTexture=w.sourceTexture?w.sourceTexture:null;W.bindTexture(J.TEXTURE_2D_ARRAY,f.__webglTexture,J.TEXTURE0+V)}function v0(w,V){let f=$.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&f.__version!==w.version){G6(f,w,V);return}W.bindTexture(J.TEXTURE_3D,f.__webglTexture,J.TEXTURE0+V)}function z0(w,V){let f=$.get(w);if(w.version>0&&f.__version!==w.version){M6(f,w,V);return}W.bindTexture(J.TEXTURE_CUBE_MAP,f.__webglTexture,J.TEXTURE0+V)}let Z1={[i8]:J.REPEAT,[o8]:J.CLAMP_TO_EDGE,[i5]:J.MIRRORED_REPEAT},a0={[d6]:J.NEAREST,[o5]:J.NEAREST_MIPMAP_NEAREST,[K8]:J.NEAREST_MIPMAP_LINEAR,[Q6]:J.LINEAR,[a8]:J.LINEAR_MIPMAP_NEAREST,[u6]:J.LINEAR_MIPMAP_LINEAR},d0={[jH]:J.NEVER,[MW]:J.ALWAYS,[hH]:J.LESS,[RW]:J.LEQUAL,[vH]:J.EQUAL,[OW]:J.GEQUAL,[fH]:J.GREATER,[yH]:J.NOTEQUAL};function R1(w,V){if(V.type===L9&&Q.has("OES_texture_float_linear")===!1&&(V.magFilter===Q6||V.magFilter===a8||V.magFilter===K8||V.magFilter===u6||V.minFilter===Q6||V.minFilter===a8||V.minFilter===K8||V.minFilter===u6))w0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(w,J.TEXTURE_WRAP_S,Z1[V.wrapS]),J.texParameteri(w,J.TEXTURE_WRAP_T,Z1[V.wrapT]),w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texParameteri(w,J.TEXTURE_WRAP_R,Z1[V.wrapR]);if(J.texParameteri(w,J.TEXTURE_MAG_FILTER,a0[V.magFilter]),J.texParameteri(w,J.TEXTURE_MIN_FILTER,a0[V.minFilter]),V.compareFunction)J.texParameteri(w,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(w,J.TEXTURE_COMPARE_FUNC,d0[V.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(V.magFilter===d6)return;if(V.minFilter!==K8&&V.minFilter!==u6)return;if(V.type===L9&&Q.has("OES_texture_float_linear")===!1)return;if(V.anisotropy>1||$.get(V).__currentAnisotropy){let f=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(w,f.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(V.anisotropy,Z.getMaxAnisotropy())),$.get(V).__currentAnisotropy=V.anisotropy}}}function e0(w,V){let f=!1;if(w.__webglInit===void 0)w.__webglInit=!0,V.addEventListener("dispose",j),h(V);let Q0=V.source,e=q.get(Q0);if(e===void 0)e={},q.set(Q0,e);let K0=$0(V);if(K0!==w.__cacheKey){if(e[K0]===void 0)e[K0]={texture:J.createTexture(),usedTimes:0},K.memory.textures++,f=!0;e[K0].usedTimes++;let G0=e[w.__cacheKey];if(G0!==void 0){if(e[w.__cacheKey].usedTimes--,G0.usedTimes===0)x(V)}w.__cacheKey=K0,w.__webglTexture=e[K0].texture}return f}function C1(w,V,f){return Math.floor(Math.floor(w/f)/V)}function P1(w,V,f,Q0){let K0=w.updateRanges;if(K0.length===0)W.texSubImage2D(J.TEXTURE_2D,0,0,0,V.width,V.height,f,Q0,V.data);else{K0.sort((T,n)=>T.start-n.start);let G0=0;for(let T=1;T<K0.length;T++){let n=K0[G0],d=K0[T],W0=n.start+n.count,H0=C1(d.start,V.width,4),N0=C1(n.start,V.width,4);if(d.start<=W0+1&&H0===N0&&C1(d.start+d.count-1,V.width,4)===H0)n.count=Math.max(n.count,d.start+d.count-n.start);else++G0,K0[G0]=d}K0.length=G0+1;let m=W.getParameter(J.UNPACK_ROW_LENGTH),s=W.getParameter(J.UNPACK_SKIP_PIXELS),X0=W.getParameter(J.UNPACK_SKIP_ROWS);W.pixelStorei(J.UNPACK_ROW_LENGTH,V.width);for(let T=0,n=K0.length;T<n;T++){let d=K0[T],W0=Math.floor(d.start/4),H0=Math.ceil(d.count/4),N0=W0%V.width,I0=Math.floor(W0/V.width),P0=H0,R0=1;W.pixelStorei(J.UNPACK_SKIP_PIXELS,N0),W.pixelStorei(J.UNPACK_SKIP_ROWS,I0),W.texSubImage2D(J.TEXTURE_2D,0,N0,I0,P0,1,f,Q0,V.data)}w.clearUpdateRanges(),W.pixelStorei(J.UNPACK_ROW_LENGTH,m),W.pixelStorei(J.UNPACK_SKIP_PIXELS,s),W.pixelStorei(J.UNPACK_SKIP_ROWS,X0)}}function G6(w,V,f){let Q0=J.TEXTURE_2D;if(V.isDataArrayTexture||V.isCompressedArrayTexture)Q0=J.TEXTURE_2D_ARRAY;if(V.isData3DTexture)Q0=J.TEXTURE_3D;let e=e0(w,V),K0=V.source;W.bindTexture(Q0,w.__webglTexture,J.TEXTURE0+f);let G0=$.get(K0);if(K0.version!==G0.__version||e===!0){if(W.activeTexture(J.TEXTURE0+f),(typeof ImageBitmap<"u"&&V.image instanceof ImageBitmap)===!1){let R0=s0.getPrimaries(s0.workingColorSpace),T0=V.colorSpace===U8?null:s0.getPrimaries(V.colorSpace),u0=V.colorSpace===U8||R0===T0?J.NONE:J.BROWSER_DEFAULT_WEBGL;W.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,V.flipY),W.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),W.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,u0)}W.pixelStorei(J.UNPACK_ALIGNMENT,V.unpackAlignment);let s=k(V.image,!1,Z.maxTextureSize);s=l0(V,s);let X0=H.convert(V.format,V.colorSpace),T=H.convert(V.type),n=P(V.internalFormat,X0,T,V.normalized,V.colorSpace,V.isVideoTexture);R1(Q0,V);let d,W0=V.mipmaps,H0=V.isVideoTexture!==!0,N0=G0.__version===void 0||e===!0,I0=K0.dataReady,P0=z(V,s);if(V.isDepthTexture){if(n=L(V.format===y9,V.type),N0)if(H0)W.texStorage2D(J.TEXTURE_2D,1,n,s.width,s.height);else W.texImage2D(J.TEXTURE_2D,0,n,s.width,s.height,0,X0,T,null)}else if(V.isDataTexture)if(W0.length>0){if(H0&&N0)W.texStorage2D(J.TEXTURE_2D,P0,n,W0[0].width,W0[0].height);for(let R0=0,T0=W0.length;R0<T0;R0++)if(d=W0[R0],H0){if(I0)W.texSubImage2D(J.TEXTURE_2D,R0,0,0,d.width,d.height,X0,T,d.data)}else W.texImage2D(J.TEXTURE_2D,R0,n,d.width,d.height,0,X0,T,d.data);V.generateMipmaps=!1}else if(H0){if(N0)W.texStorage2D(J.TEXTURE_2D,P0,n,s.width,s.height);if(I0)P1(V,s,X0,T)}else W.texImage2D(J.TEXTURE_2D,0,n,s.width,s.height,0,X0,T,s.data);else if(V.isCompressedTexture)if(V.isCompressedArrayTexture){if(H0&&N0)W.texStorage3D(J.TEXTURE_2D_ARRAY,P0,n,W0[0].width,W0[0].height,s.depth);for(let R0=0,T0=W0.length;R0<T0;R0++)if(d=W0[R0],V.format!==k9)if(X0!==null)if(H0){if(I0)if(V.layerUpdates.size>0){let u0=aW(d.width,d.height,V.format,V.type);for(let O0 of V.layerUpdates){let Y1=d.data.subarray(O0*u0/d.data.BYTES_PER_ELEMENT,(O0+1)*u0/d.data.BYTES_PER_ELEMENT);W.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,O0,d.width,d.height,1,X0,Y1)}}else W.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,0,d.width,d.height,s.depth,X0,d.data)}else W.compressedTexImage3D(J.TEXTURE_2D_ARRAY,R0,n,d.width,d.height,s.depth,0,d.data,0,0);else w0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(I0)W.texSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,0,d.width,d.height,s.depth,X0,T,d.data)}else W.texImage3D(J.TEXTURE_2D_ARRAY,R0,n,d.width,d.height,s.depth,0,X0,T,d.data);if(V.layerUpdates.size>0)V.clearLayerUpdates()}else{if(H0&&N0)W.texStorage2D(J.TEXTURE_2D,P0,n,W0[0].width,W0[0].height);for(let R0=0,T0=W0.length;R0<T0;R0++)if(d=W0[R0],V.format!==k9)if(X0!==null)if(H0){if(I0)W.compressedTexSubImage2D(J.TEXTURE_2D,R0,0,0,d.width,d.height,X0,d.data)}else W.compressedTexImage2D(J.TEXTURE_2D,R0,n,d.width,d.height,0,d.data);else w0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(I0)W.texSubImage2D(J.TEXTURE_2D,R0,0,0,d.width,d.height,X0,T,d.data)}else W.texImage2D(J.TEXTURE_2D,R0,n,d.width,d.height,0,X0,T,d.data)}else if(V.isDataArrayTexture)if(H0){if(N0)W.texStorage3D(J.TEXTURE_2D_ARRAY,P0,n,s.width,s.height,s.depth);if(I0)if(V.layerUpdates.size>0){let R0=aW(s.width,s.height,V.format,V.type);for(let T0 of V.layerUpdates){let u0=s.data.subarray(T0*R0/s.data.BYTES_PER_ELEMENT,(T0+1)*R0/s.data.BYTES_PER_ELEMENT);W.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,T0,s.width,s.height,1,X0,T,u0)}V.clearLayerUpdates()}else W.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,X0,T,s.data)}else W.texImage3D(J.TEXTURE_2D_ARRAY,0,n,s.width,s.height,s.depth,0,X0,T,s.data);else if(V.isData3DTexture)if(H0){if(N0)W.texStorage3D(J.TEXTURE_3D,P0,n,s.width,s.height,s.depth);if(I0)W.texSubImage3D(J.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,X0,T,s.data)}else W.texImage3D(J.TEXTURE_3D,0,n,s.width,s.height,s.depth,0,X0,T,s.data);else if(V.isFramebufferTexture){if(N0)if(H0)W.texStorage2D(J.TEXTURE_2D,P0,n,s.width,s.height);else{let{width:R0,height:T0}=s;for(let u0=0;u0<P0;u0++)W.texImage2D(J.TEXTURE_2D,u0,n,R0,T0,0,X0,T,null),R0>>=1,T0>>=1}}else if(V.isHTMLTexture){if("texElementImage2D"in J){let R0=J.canvas;if(!R0.hasAttribute("layoutsubtree"))R0.setAttribute("layoutsubtree","true");if(s.parentNode!==R0){R0.appendChild(s),N.add(V),R0.onpaint=(T0)=>{let u0=T0.changedElements;for(let O0 of N)if(u0.includes(O0.image))O0.needsUpdate=!0},R0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,s);else{let{RGBA:u0,RGBA:O0,UNSIGNED_BYTE:Y1}=J;J.texElementImage2D(J.TEXTURE_2D,0,u0,O0,Y1,s)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(W0.length>0){if(H0&&N0){let R0=o1(W0[0]);W.texStorage2D(J.TEXTURE_2D,P0,n,R0.width,R0.height)}for(let R0=0,T0=W0.length;R0<T0;R0++)if(d=W0[R0],H0){if(I0)W.texSubImage2D(J.TEXTURE_2D,R0,0,0,X0,T,d)}else W.texImage2D(J.TEXTURE_2D,R0,n,X0,T,d);V.generateMipmaps=!1}else if(H0){if(N0){let R0=o1(s);W.texStorage2D(J.TEXTURE_2D,P0,n,R0.width,R0.height)}if(I0)W.texSubImage2D(J.TEXTURE_2D,0,0,0,X0,T,s)}else W.texImage2D(J.TEXTURE_2D,0,n,X0,T,s);if(_(V)&&V.mipmapsAutoUpdate===!0)B(Q0);if(G0.__version=K0.version,V.onUpdate)V.onUpdate(V)}w.__version=V.version}function M6(w,V,f){if(V.image.length!==6)return;let Q0=e0(w,V),e=V.source;W.bindTexture(J.TEXTURE_CUBE_MAP,w.__webglTexture,J.TEXTURE0+f);let K0=$.get(e);if(e.version!==K0.__version||Q0===!0){W.activeTexture(J.TEXTURE0+f);let G0=s0.getPrimaries(s0.workingColorSpace),m=V.colorSpace===U8?null:s0.getPrimaries(V.colorSpace),s=V.colorSpace===U8||G0===m?J.NONE:J.BROWSER_DEFAULT_WEBGL;W.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,V.flipY),W.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),W.pixelStorei(J.UNPACK_ALIGNMENT,V.unpackAlignment),W.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let X0=V.isCompressedTexture||V.image[0].isCompressedTexture,T=V.image[0]&&V.image[0].isDataTexture,n=[];for(let O0=0;O0<6;O0++){if(!X0&&!T)n[O0]=k(V.image[O0],!0,Z.maxCubemapSize);else n[O0]=T?V.image[O0].image:V.image[O0];n[O0]=l0(V,n[O0])}let d=n[0],W0=H.convert(V.format,V.colorSpace),H0=H.convert(V.type),N0=P(V.internalFormat,W0,H0,V.normalized,V.colorSpace),I0=V.isVideoTexture!==!0,P0=K0.__version===void 0||Q0===!0,R0=e.dataReady,T0=z(V,d);R1(J.TEXTURE_CUBE_MAP,V);let u0;if(V.isDepthTexture){if(N0=L(V.format===y9,V.type),P0)if(I0)W.texStorage2D(J.TEXTURE_CUBE_MAP,1,N0,d.width,d.height);else for(let O0=0;O0<6;O0++)W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,N0,d.width,d.height,0,W0,H0,null)}else if(X0){if(I0&&P0)W.texStorage2D(J.TEXTURE_CUBE_MAP,T0,N0,d.width,d.height);for(let O0=0;O0<6;O0++){u0=n[O0].mipmaps;for(let Y1=0;Y1<u0.length;Y1++){let x1=u0[Y1];if(V.format!==k9)if(W0!==null)if(I0){if(R0)W.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,Y1,0,0,x1.width,x1.height,W0,x1.data)}else W.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,Y1,N0,x1.width,x1.height,0,x1.data);else w0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(I0){if(R0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,Y1,0,0,x1.width,x1.height,W0,H0,x1.data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,Y1,N0,x1.width,x1.height,0,W0,H0,x1.data)}}}else{if(u0=V.mipmaps,I0&&P0){if(u0.length>0)T0++;let O0=o1(n[0]);W.texStorage2D(J.TEXTURE_CUBE_MAP,T0,N0,O0.width,O0.height)}for(let O0=0;O0<6;O0++)if(T){if(I0){if(R0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,0,0,n[O0].width,n[O0].height,W0,H0,n[O0].data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,N0,n[O0].width,n[O0].height,0,W0,H0,n[O0].data);for(let Y1=0;Y1<u0.length;Y1++){let U9=u0[Y1].image[O0].image;if(I0){if(R0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,Y1+1,0,0,U9.width,U9.height,W0,H0,U9.data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,Y1+1,N0,U9.width,U9.height,0,W0,H0,U9.data)}}else{if(I0){if(R0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,0,0,W0,H0,n[O0])}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0,N0,W0,H0,n[O0]);for(let Y1=0;Y1<u0.length;Y1++){let x1=u0[Y1];if(I0){if(R0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,Y1+1,0,0,W0,H0,x1.image[O0])}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,Y1+1,N0,W0,H0,x1.image[O0])}}}if(_(V)&&V.mipmapsAutoUpdate===!0)B(J.TEXTURE_CUBE_MAP);if(K0.__version=e.version,V.onUpdate)V.onUpdate(V)}w.__version=V.version}function I1(w,V,f,Q0,e,K0){let G0=H.convert(f.format,f.colorSpace),m=H.convert(f.type),s=P(f.internalFormat,G0,m,f.normalized,f.colorSpace),X0=$.get(V),T=$.get(f);if(T.__renderTarget=V,!X0.__hasExternalTextures){let n=Math.max(1,V.width>>K0),d=Math.max(1,V.height>>K0);if(e===J.TEXTURE_3D||e===J.TEXTURE_2D_ARRAY)W.texImage3D(e,K0,s,n,d,V.depth,0,G0,m,null);else W.texImage2D(e,K0,s,n,d,0,G0,m,null)}if(W.bindFramebuffer(J.FRAMEBUFFER,w),q1(V))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Q0,e,T.__webglTexture,0,q0(V));else if(e===J.TEXTURE_2D||e>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Q0,e,T.__webglTexture,K0);W.bindFramebuffer(J.FRAMEBUFFER,null)}function i1(w,V,f){if(J.bindRenderbuffer(J.RENDERBUFFER,w),V.depthBuffer){let Q0=V.depthTexture,e=Q0&&Q0.isDepthTexture?Q0.type:null,K0=L(V.stencilBuffer,e),G0=V.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(q1(V))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,q0(V),K0,V.width,V.height);else if(f)J.renderbufferStorageMultisample(J.RENDERBUFFER,q0(V),K0,V.width,V.height);else J.renderbufferStorage(J.RENDERBUFFER,K0,V.width,V.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,G0,J.RENDERBUFFER,w)}else{let Q0=V.textures;for(let e=0;e<Q0.length;e++){let K0=Q0[e],G0=H.convert(K0.format,K0.colorSpace),m=H.convert(K0.type),s=P(K0.internalFormat,G0,m,K0.normalized,K0.colorSpace);if(q1(V))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,q0(V),s,V.width,V.height);else if(f)J.renderbufferStorageMultisample(J.RENDERBUFFER,q0(V),s,V.width,V.height);else J.renderbufferStorage(J.RENDERBUFFER,s,V.width,V.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function E6(w,V,f){let Q0=V.isWebGLCubeRenderTarget===!0;if(W.bindFramebuffer(J.FRAMEBUFFER,w),!(V.depthTexture&&V.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let e=$.get(V.depthTexture);e.__renderTarget=V;let K0=Q0?V.depthTexture.image[0]:V.depthTexture.image;if(!e.__webglTexture||K0.width!==V.width||K0.height!==V.height)K0.width=V.width,K0.height=V.height,V.depthTexture.needsUpdate=!0;if(Q0)z0(V.depthTexture,0);else B0(V.depthTexture,0);let G0=e.__webglTexture,m=q0(V),s=Q0?J.TEXTURE_CUBE_MAP_POSITIVE_X+f:J.TEXTURE_2D,X0=V.depthTexture.format===y9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(V.depthTexture.format===r8)if(q1(V))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,s,G0,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,X0,s,G0,0);else if(V.depthTexture.format===y9)if(q1(V))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,s,G0,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,X0,s,G0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function N6(w){let V=$.get(w),f=w.isWebGLCubeRenderTarget===!0;if(V.__boundDepthTexture!==w.depthTexture){let Q0=w.depthTexture;if(V.__depthDisposeCallback)V.__depthDisposeCallback();if(Q0){let e=()=>{delete V.__boundDepthTexture,delete V.__depthDisposeCallback,Q0.removeEventListener("dispose",e)};Q0.addEventListener("dispose",e),V.__depthDisposeCallback=e}V.__boundDepthTexture=Q0}if(w.depthTexture&&!V.__autoAllocateDepthBuffer)if(f)for(let Q0=0;Q0<6;Q0++)E6(V.__webglFramebuffer[Q0],w,Q0);else if(w.texture.mipmaps.length>0)E6(V.__webglFramebuffer[0],w,0);else E6(V.__webglFramebuffer,w,0);else if(f){V.__webglDepthbuffer=[];for(let Q0=0;Q0<6;Q0++)if(W.bindFramebuffer(J.FRAMEBUFFER,V.__webglFramebuffer[Q0]),V.__webglDepthbuffer[Q0]===void 0)V.__webglDepthbuffer[Q0]=J.createRenderbuffer(),i1(V.__webglDepthbuffer[Q0],w,!1);else{let e=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,K0=V.__webglDepthbuffer[Q0];J.bindRenderbuffer(J.RENDERBUFFER,K0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,K0)}}else{if(w.texture.mipmaps.length>0)W.bindFramebuffer(J.FRAMEBUFFER,V.__webglFramebuffer[0]);else W.bindFramebuffer(J.FRAMEBUFFER,V.__webglFramebuffer);if(V.__webglDepthbuffer===void 0)V.__webglDepthbuffer=J.createRenderbuffer(),i1(V.__webglDepthbuffer,w,!1);else{let e=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,K0=V.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,K0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,K0)}}W.bindFramebuffer(J.FRAMEBUFFER,null)}function b6(w,V,f){let Q0=$.get(w);if(V!==void 0)I1(Q0.__webglFramebuffer,w,w.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(f!==void 0)N6(w)}function v(w){let V=w.texture,f=$.get(w),Q0=$.get(V);w.addEventListener("dispose",g),h(w);let e=w.textures,K0=w.isWebGLCubeRenderTarget===!0,G0=e.length>1;if(!G0){if(Q0.__webglTexture===void 0)Q0.__webglTexture=J.createTexture();Q0.__version=V.version,K.memory.textures++}if(K0){f.__webglFramebuffer=[];for(let m=0;m<6;m++)if(V.mipmaps.length>0){f.__webglFramebuffer[m]=[];for(let s=0;s<V.mipmaps.length;s++)f.__webglFramebuffer[m][s]=J.createFramebuffer()}else f.__webglFramebuffer[m]=J.createFramebuffer()}else{if(V.mipmaps.length>0){f.__webglFramebuffer=[];for(let m=0;m<V.mipmaps.length;m++)f.__webglFramebuffer[m]=J.createFramebuffer()}else f.__webglFramebuffer=J.createFramebuffer();if(G0)for(let m=0,s=e.length;m<s;m++){let X0=$.get(e[m]);if(X0.__webglTexture===void 0)X0.__webglTexture=J.createTexture(),K.memory.textures++}if(w.samples>0&&q1(w)===!1){f.__webglMultisampledFramebuffer=J.createFramebuffer(),f.__webglColorRenderbuffer=[],W.bindFramebuffer(J.FRAMEBUFFER,f.__webglMultisampledFramebuffer);for(let m=0;m<e.length;m++){let s=e[m];f.__webglColorRenderbuffer[m]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,f.__webglColorRenderbuffer[m]);let X0=H.convert(s.format,s.colorSpace),T=H.convert(s.type),n=P(s.internalFormat,X0,T,s.normalized,s.colorSpace,w.isXRRenderTarget===!0),d=q0(w);J.renderbufferStorageMultisample(J.RENDERBUFFER,d,n,w.width,w.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+m,J.RENDERBUFFER,f.__webglColorRenderbuffer[m])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),w.depthBuffer)f.__webglDepthRenderbuffer=J.createRenderbuffer(),i1(f.__webglDepthRenderbuffer,w,!0);W.bindFramebuffer(J.FRAMEBUFFER,null)}}if(K0){W.bindTexture(J.TEXTURE_CUBE_MAP,Q0.__webglTexture),R1(J.TEXTURE_CUBE_MAP,V);for(let m=0;m<6;m++)if(V.mipmaps.length>0)for(let s=0;s<V.mipmaps.length;s++)I1(f.__webglFramebuffer[m][s],w,V,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+m,s);else I1(f.__webglFramebuffer[m],w,V,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+m,0);if(_(V))B(J.TEXTURE_CUBE_MAP);else if(V.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,V.mipmaps.length-1);W.unbindTexture()}else if(G0){for(let m=0,s=e.length;m<s;m++){let X0=e[m],T=$.get(X0),n=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)n=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(W.bindTexture(n,T.__webglTexture),R1(n,X0),I1(f.__webglFramebuffer,w,X0,J.COLOR_ATTACHMENT0+m,n,0),_(X0))B(n)}W.unbindTexture()}else{let m=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)m=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(W.bindTexture(m,Q0.__webglTexture),R1(m,V),V.mipmaps.length>0)for(let s=0;s<V.mipmaps.length;s++)I1(f.__webglFramebuffer[s],w,V,J.COLOR_ATTACHMENT0,m,s);else I1(f.__webglFramebuffer,w,V,J.COLOR_ATTACHMENT0,m,0);if(_(V))B(m);else if(V.mipmaps.length>0)J.texParameteri(m,J.TEXTURE_MAX_LEVEL,V.mipmaps.length-1);W.unbindTexture()}if(w.depthBuffer)N6(w)}function x6(w){let V=w.textures;for(let f=0,Q0=V.length;f<Q0;f++){let e=V[f];if(_(e)&&e.mipmapsAutoUpdate===!0){let K0=C(w),G0=$.get(e).__webglTexture;W.bindTexture(K0,G0),B(K0),W.unbindTexture()}}}let K1=[];function b1(w){if(w.samples>0){if(q1(w)===!1){let{textures:V,width:f,height:Q0}=w,e=J.COLOR_BUFFER_BIT,K0=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,G0=$.get(w),m=V.length>1;if(m)for(let X0=0;X0<V.length;X0++)W.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.RENDERBUFFER,null),W.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.TEXTURE_2D,null,0);if(W.bindFramebuffer(J.READ_FRAMEBUFFER,G0.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)W.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer[0]);else W.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglFramebuffer);for(let X0=0;X0<V.length;X0++){if(w.resolveDepthBuffer){if(w.depthBuffer)e|=J.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)e|=J.STENCIL_BUFFER_BIT}if(m){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[X0]);let T=$.get(V[X0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,T,0)}if(J.blitFramebuffer(0,0,f,Q0,0,0,f,Q0,e,J.NEAREST),X===!0){if(K1.length=0,K1.push(J.COLOR_ATTACHMENT0+X0),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)K1.push(K0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,K1)}}if(W.bindFramebuffer(J.READ_FRAMEBUFFER,null),W.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),m)for(let X0=0;X0<V.length;X0++){W.bindFramebuffer(J.FRAMEBUFFER,G0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.RENDERBUFFER,G0.__webglColorRenderbuffer[X0]);let T=$.get(V[X0]).__webglTexture;W.bindFramebuffer(J.FRAMEBUFFER,G0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.TEXTURE_2D,T,0)}W.bindFramebuffer(J.DRAW_FRAMEBUFFER,G0.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&X){let V=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[V])}}}function q0(w){return Math.min(Z.maxSamples,w.samples)}function q1(w){let V=$.get(w);return w.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&V.__useRenderToTexture!==!1}function f0(w){let V=K.render.frame;if(G.get(w)!==V)G.set(w,V),w.update()}function l0(w,V){let{colorSpace:f,format:Q0,type:e}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return V;if(f!==D6&&f!==U8)if(s0.getTransfer(f)===N1){if(Q0!==k9||e!==c6)w0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else y0("WebGLTextures: Unsupported texture color space:",f);return V}function o1(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)U.width=w.naturalWidth||w.width,U.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)U.width=w.displayWidth,U.height=w.displayHeight;else U.width=w.width,U.height=w.height;return U}this.allocateTextureUnit=o,this.resetTextureUnits=J0,this.getTextureUnits=Z0,this.setTextureUnits=_0,this.setTexture2D=B0,this.setTexture2DArray=j0,this.setTexture3D=v0,this.setTextureCube=z0,this.rebindTextures=b6,this.setupRenderTarget=v,this.updateRenderTargetMipmap=x6,this.updateMultisampleRenderTarget=b1,this.setupDepthRenderbuffer=N6,this.setupFrameBufferTexture=I1,this.useMultisampledRTT=q1,this.dispose=c}function yq(J,Q){function W($,Z=U8){let H,K=s0.getTransfer(Z);if($===c6)return J.UNSIGNED_BYTE;if($===TQ)return J.UNSIGNED_SHORT_4_4_4_4;if($===SQ)return J.UNSIGNED_SHORT_5_5_5_1;if($===wH)return J.UNSIGNED_INT_5_9_9_9_REV;if($===PH)return J.UNSIGNED_INT_10F_11F_11F_REV;if($===_H)return J.BYTE;if($===CH)return J.SHORT;if($===p7)return J.UNSIGNED_SHORT;if($===AQ)return J.INT;if($===f9)return J.UNSIGNED_INT;if($===L9)return J.FLOAT;if($===t6)return J.HALF_FLOAT;if($===IH)return J.ALPHA;if($===AH)return J.RGB;if($===k9)return J.RGBA;if($===r8)return J.DEPTH_COMPONENT;if($===y9)return J.DEPTH_STENCIL;if($===TH)return J.RED;if($===jQ)return J.RED_INTEGER;if($===X8)return J.RG;if($===hQ)return J.RG_INTEGER;if($===vQ)return J.RGBA_INTEGER;if($===a5||$===r5||$===t5||$===e5)if(K===N1)if(H=Q.get("WEBGL_compressed_texture_s3tc_srgb"),H!==null){if($===a5)return H.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===r5)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===t5)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===e5)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(H=Q.get("WEBGL_compressed_texture_s3tc"),H!==null){if($===a5)return H.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===r5)return H.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===t5)return H.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===e5)return H.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===fQ||$===yQ||$===bQ||$===xQ)if(H=Q.get("WEBGL_compressed_texture_pvrtc"),H!==null){if($===fQ)return H.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===yQ)return H.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===bQ)return H.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===xQ)return H.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===gQ||$===pQ||$===lQ||$===mQ||$===dQ||$===JJ||$===uQ)if(H=Q.get("WEBGL_compressed_texture_etc"),H!==null){if($===gQ||$===pQ)return K===N1?H.COMPRESSED_SRGB8_ETC2:H.COMPRESSED_RGB8_ETC2;if($===lQ)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:H.COMPRESSED_RGBA8_ETC2_EAC;if($===mQ)return H.COMPRESSED_R11_EAC;if($===dQ)return H.COMPRESSED_SIGNED_R11_EAC;if($===JJ)return H.COMPRESSED_RG11_EAC;if($===uQ)return H.COMPRESSED_SIGNED_RG11_EAC}else return null;if($===cQ||$===nQ||$===sQ||$===iQ||$===oQ||$===aQ||$===rQ||$===tQ||$===eQ||$===JW||$===QW||$===WW||$===$W||$===ZW)if(H=Q.get("WEBGL_compressed_texture_astc"),H!==null){if($===cQ)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:H.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===nQ)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:H.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===sQ)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:H.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===iQ)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:H.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===oQ)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:H.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===aQ)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:H.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===rQ)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:H.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===tQ)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:H.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===eQ)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:H.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===JW)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:H.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===QW)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:H.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===WW)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:H.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===$W)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:H.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===ZW)return K===N1?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:H.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===HW||$===KW||$===YW)if(H=Q.get("EXT_texture_compression_bptc"),H!==null){if($===HW)return K===N1?H.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:H.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===KW)return H.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===YW)return H.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===XW||$===UW||$===QJ||$===GW)if(H=Q.get("EXT_texture_compression_rgtc"),H!==null){if($===XW)return H.COMPRESSED_RED_RGTC1_EXT;if($===UW)return H.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===QJ)return H.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===GW)return H.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===Y8)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:W}}var bq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xq=`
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

}`;class vK{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let W=new OJ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=W}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,W=new z6({vertexShader:bq,fragmentShader:xq,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new w1(new j6(20,20),W)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fK extends e6{constructor(J,Q){super();let W=this,$=null,Z=1,H=null,K="local-floor",Y=1,X=null,U=null,G=null,N=null,E=null,q=null,R=typeof XRWebGLBinding<"u",M=new vK,F={},O=Q.getContextAttributes(),k=null,_=null,B=[],C=[],P=new L0,L=null,z=null,h=new l1;h.viewport=new X1;let p=new l1;p.viewport=new X1;let j=[h,p],g=new cW,r=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(o){let $0=B[o];if($0===void 0)$0=new u7,B[o]=$0;return $0.getTargetRaySpace()},this.getControllerGrip=function(o){let $0=B[o];if($0===void 0)$0=new u7,B[o]=$0;return $0.getGripSpace()},this.getHand=function(o){let $0=B[o];if($0===void 0)$0=new u7,B[o]=$0;return $0.getHandSpace()};function c(o){let $0=C.indexOf(o.inputSource);if($0===-1)return;let B0=B[$0];if(B0!==void 0)B0.update(o.inputSource,o.frame,X||H),B0.dispatchEvent({type:o.type,data:o.inputSource})}function t(){$.removeEventListener("select",c),$.removeEventListener("selectstart",c),$.removeEventListener("selectend",c),$.removeEventListener("squeeze",c),$.removeEventListener("squeezestart",c),$.removeEventListener("squeezeend",c),$.removeEventListener("end",t),$.removeEventListener("inputsourceschange",x);for(let o=0;o<B.length;o++){let $0=C[o];if($0===null)continue;C[o]=null,B[o].disconnect($0)}r=null,I=null,M.reset();for(let o in F)delete F[o];if(J.setRenderTarget(k),E=null,N=null,G=null,$=null,_=null,_0.stop(),W.isPresenting=!1,J.setPixelRatio(L),J.setSize(P.width,P.height,!1),z!==null){let o=z.camera;o.fov=z.fov,o.zoom=z.zoom,o.updateProjectionMatrix(),z=null}W.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(o){if(Z=o,W.isPresenting===!0)w0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(o){if(K=o,W.isPresenting===!0)w0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||H},this.setReferenceSpace=function(o){X=o},this.getBaseLayer=function(){return N!==null?N:E},this.getBinding=function(){if(G===null&&R)G=new XRWebGLBinding($,Q);return G},this.getFrame=function(){return q},this.getSession=function(){return $},this.setSession=async function(o){if($=o,$!==null){if(k=J.getRenderTarget(),$.addEventListener("select",c),$.addEventListener("selectstart",c),$.addEventListener("selectend",c),$.addEventListener("squeeze",c),$.addEventListener("squeezestart",c),$.addEventListener("squeezeend",c),$.addEventListener("end",t),$.addEventListener("inputsourceschange",x),O.xrCompatible!==!0)await Q.makeXRCompatible();if(L=J.getPixelRatio(),J.getSize(P),!(R&&("createProjectionLayer"in XRWebGLBinding.prototype))){let B0={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:Z};E=new XRWebGLLayer($,Q,B0),$.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),_=new T6(E.framebufferWidth,E.framebufferHeight,{format:k9,type:c6,colorSpace:J.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}else{let B0=null,j0=null,v0=null;if(O.depth)v0=O.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,B0=O.stencil?y9:r8,j0=O.stencil?Y8:f9;let z0={colorFormat:Q.RGBA8,depthFormat:v0,scaleFactor:Z};G=this.getBinding(),N=G.createProjectionLayer(z0),$.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),_=new T6(N.textureWidth,N.textureHeight,{format:k9,type:c6,depthTexture:new b9(N.textureWidth,N.textureHeight,j0,void 0,void 0,void 0,void 0,void 0,void 0,B0),stencilBuffer:O.stencil,colorSpace:J.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(Y),X=null,H=await $.requestReferenceSpace(K),_0.setContext($),_0.start(),W.isPresenting=!0,W.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function x(o){for(let $0=0;$0<o.removed.length;$0++){let B0=o.removed[$0],j0=C.indexOf(B0);if(j0>=0)C[j0]=null,B[j0].disconnect(B0)}for(let $0=0;$0<o.added.length;$0++){let B0=o.added[$0],j0=C.indexOf(B0);if(j0===-1){for(let z0=0;z0<B.length;z0++)if(z0>=C.length){C.push(B0),j0=z0;break}else if(C[z0]===null){C[z0]=B0,j0=z0;break}if(j0===-1)break}let v0=B[j0];if(v0)v0.connect(B0)}}function Y0(o,$0){if($0===null)o.matrixWorld.copy(o.matrix);else o.matrixWorld.multiplyMatrices($0.matrixWorld,o.matrix);o.matrixWorldInverse.copy(o.matrixWorld).invert()}this.updateCamera=function(o){if($===null)return;let{near:$0,far:B0}=o;if(M.texture!==null){if(M.depthNear>0)$0=M.depthNear;if(M.depthFar>0)B0=M.depthFar}if(g.near=p.near=h.near=$0,g.far=p.far=h.far=B0,r!==g.near||I!==g.far)$.updateRenderState({depthNear:g.near,depthFar:g.far}),r=g.near,I=g.far;g.layers.mask=o.layers.mask|6,h.layers.mask=g.layers.mask&-5,p.layers.mask=g.layers.mask&-3;let j0=o.parent,v0=g.cameras;Y0(g,j0);for(let z0=0;z0<v0.length;z0++)Y0(v0[z0],j0);if(g.projectionMatrix.copy(h.projectionMatrix),g.projectionMatrixInverse.copy(h.projectionMatrixInverse),z===null&&o.isPerspectiveCamera)z={camera:o,fov:o.fov,zoom:o.zoom};u(o,g,j0)};function u(o,$0,B0){if(B0===null)o.matrix.copy($0.matrixWorld);else o.matrix.copy(B0.matrixWorld),o.matrix.invert(),o.matrix.multiply($0.matrixWorld);if(o.matrix.decompose(o.position,o.quaternion,o.scale),o.updateMatrixWorld(!0),o.projectionMatrix.copy($0.projectionMatrix),o.projectionMatrixInverse.copy($0.projectionMatrixInverse),o.isPerspectiveCamera)o.fov=W8*2*Math.atan(1/o.projectionMatrix.elements[5]),o.zoom=1}this.getCamera=function(){return g},this.getFoveation=function(){if(N===null&&E===null)return;return Y},this.setFoveation=function(o){if(Y=o,N!==null)N.fixedFoveation=o;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=o},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(g)},this.getCameraTexture=function(o){return F[o]};let J0=null;function Z0(o,$0){if(U=$0.getViewerPose(X||H),q=$0,U!==null){let B0=U.views;if(E!==null)J.setRenderTargetFramebuffer(_,E.framebuffer),J.setRenderTarget(_);let j0=!1;if(B0.length!==g.cameras.length)g.cameras.length=0,j0=!0;for(let a0=0;a0<B0.length;a0++){let d0=B0[a0],R1=null;if(E!==null)R1=E.getViewport(d0);else{let C1=G.getViewSubImage(N,d0);if(R1=C1.viewport,a0===0)J.setRenderTargetTextures(_,C1.colorTexture,C1.depthStencilTexture),J.setRenderTarget(_)}let e0=j[a0];if(e0===void 0)e0=new l1,e0.layers.enable(a0),e0.viewport=new X1,j[a0]=e0;if(e0.matrix.fromArray(d0.transform.matrix),e0.matrix.decompose(e0.position,e0.quaternion,e0.scale),e0.projectionMatrix.fromArray(d0.projectionMatrix),e0.projectionMatrixInverse.copy(e0.projectionMatrix).invert(),e0.viewport.set(R1.x,R1.y,R1.width,R1.height),a0===0)g.matrix.copy(e0.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale);if(j0===!0)g.cameras.push(e0)}let v0=$.enabledFeatures;if(v0&&v0.includes("depth-sensing")&&$.depthUsage=="gpu-optimized"&&R){G=W.getBinding();let a0=G.getDepthInformation(B0[0]);if(a0&&a0.isValid&&a0.texture)M.init(a0,$.renderState)}if(v0&&v0.includes("camera-access")&&R){J.state.unbindTexture(),G=W.getBinding();for(let a0=0;a0<B0.length;a0++){let d0=B0[a0].camera;if(d0){let R1=F[d0];if(!R1)R1=new OJ,F[d0]=R1;let e0=G.getCameraImage(d0);R1.sourceTexture=e0}}}}for(let B0=0;B0<B.length;B0++){let j0=C[B0],v0=B[B0];if(j0!==null&&v0!==void 0)v0.update(j0,$0,X||H)}if(J0)J0(o,$0);if($0.detectedPlanes)W.dispatchEvent({type:"planesdetected",data:$0});q=null}let _0=new kK;_0.setAnimationLoop(Z0),this.setAnimationLoop=function(o){J0=o},this.dispose=function(){}}}var gq=new g0,yK=new p0;yK.set(-1,0,0,0,1,0,0,0,1);function pq(J,Q){function W(F,O){if(F.matrixAutoUpdate===!0)F.updateMatrix();O.value.copy(F.matrix)}function $(F,O){if(O.color.getRGB(F.fogColor.value,fW(J)),O.isFog)F.fogNear.value=O.near,F.fogFar.value=O.far;else if(O.isFogExp2)F.fogDensity.value=O.density}function Z(F,O,k,_,B){if(O.isNodeMaterial)O.uniformsNeedUpdate=!1;else if(O.isMeshBasicMaterial)H(F,O);else if(O.isMeshLambertMaterial){if(H(F,O),O.envMap)F.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshToonMaterial)H(F,O),N(F,O);else if(O.isMeshPhongMaterial){if(H(F,O),G(F,O),O.envMap)F.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshStandardMaterial){if(H(F,O),E(F,O),O.isMeshPhysicalMaterial)q(F,O,B)}else if(O.isMeshMatcapMaterial)H(F,O),R(F,O);else if(O.isMeshDepthMaterial)H(F,O);else if(O.isMeshDistanceMaterial)H(F,O),M(F,O);else if(O.isMeshNormalMaterial)H(F,O);else if(O.isLineBasicMaterial){if(K(F,O),O.isLineDashedMaterial)Y(F,O)}else if(O.isPointsMaterial)X(F,O,k,_);else if(O.isSpriteMaterial)U(F,O);else if(O.isShadowMaterial)F.color.value.copy(O.color),F.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function H(F,O){if(F.opacity.value=O.opacity,O.color)F.diffuse.value.copy(O.color);if(O.emissive)F.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)F.map.value=O.map,W(O.map,F.mapTransform);if(O.alphaMap)F.alphaMap.value=O.alphaMap,W(O.alphaMap,F.alphaMapTransform);if(O.bumpMap){if(F.bumpMap.value=O.bumpMap,W(O.bumpMap,F.bumpMapTransform),F.bumpScale.value=O.bumpScale,O.side===J6)F.bumpScale.value*=-1}if(O.normalMap){if(F.normalMap.value=O.normalMap,W(O.normalMap,F.normalMapTransform),F.normalScale.value.copy(O.normalScale),O.side===J6)F.normalScale.value.negate()}if(O.displacementMap)F.displacementMap.value=O.displacementMap,W(O.displacementMap,F.displacementMapTransform),F.displacementScale.value=O.displacementScale,F.displacementBias.value=O.displacementBias;if(O.emissiveMap)F.emissiveMap.value=O.emissiveMap,W(O.emissiveMap,F.emissiveMapTransform);if(O.specularMap)F.specularMap.value=O.specularMap,W(O.specularMap,F.specularMapTransform);if(O.alphaTest>0)F.alphaTest.value=O.alphaTest;let k=Q.get(O),_=k.envMap,B=k.envMapRotation;if(_){if(F.envMap.value=_,F.envMapRotation.value.setFromMatrix4(gq.makeRotationFromEuler(B)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(yK);F.reflectivity.value=O.reflectivity,F.ior.value=O.ior,F.refractionRatio.value=O.refractionRatio}if(O.lightMap)F.lightMap.value=O.lightMap,F.lightMapIntensity.value=O.lightMapIntensity,W(O.lightMap,F.lightMapTransform);if(O.aoMap)F.aoMap.value=O.aoMap,F.aoMapIntensity.value=O.aoMapIntensity,W(O.aoMap,F.aoMapTransform)}function K(F,O){if(F.diffuse.value.copy(O.color),F.opacity.value=O.opacity,O.map)F.map.value=O.map,W(O.map,F.mapTransform)}function Y(F,O){F.dashSize.value=O.dashSize,F.totalSize.value=O.dashSize+O.gapSize,F.scale.value=O.scale}function X(F,O,k,_){if(F.diffuse.value.copy(O.color),F.opacity.value=O.opacity,F.size.value=O.size*k,F.scale.value=_*0.5,O.map)F.map.value=O.map,W(O.map,F.uvTransform);if(O.alphaMap)F.alphaMap.value=O.alphaMap,W(O.alphaMap,F.alphaMapTransform);if(O.alphaTest>0)F.alphaTest.value=O.alphaTest}function U(F,O){if(F.diffuse.value.copy(O.color),F.opacity.value=O.opacity,F.rotation.value=O.rotation,O.map)F.map.value=O.map,W(O.map,F.mapTransform);if(O.alphaMap)F.alphaMap.value=O.alphaMap,W(O.alphaMap,F.alphaMapTransform);if(O.alphaTest>0)F.alphaTest.value=O.alphaTest}function G(F,O){F.specular.value.copy(O.specular),F.shininess.value=Math.max(O.shininess,0.0001)}function N(F,O){if(O.gradientMap)F.gradientMap.value=O.gradientMap}function E(F,O){if(F.metalness.value=O.metalness,O.metalnessMap)F.metalnessMap.value=O.metalnessMap,W(O.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=O.roughness,O.roughnessMap)F.roughnessMap.value=O.roughnessMap,W(O.roughnessMap,F.roughnessMapTransform);if(O.envMap)F.envMapIntensity.value=O.envMapIntensity}function q(F,O,k){if(F.ior.value=O.ior,O.diffuseRoughness>0){if(F.diffuseRoughness.value=O.diffuseRoughness,O.diffuseRoughnessMap)F.diffuseRoughnessMap.value=O.diffuseRoughnessMap,W(O.diffuseRoughnessMap,F.diffuseRoughnessMapTransform)}if(O.sheen>0){if(F.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),F.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)F.sheenColorMap.value=O.sheenColorMap,W(O.sheenColorMap,F.sheenColorMapTransform);if(O.sheenRoughnessMap)F.sheenRoughnessMap.value=O.sheenRoughnessMap,W(O.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(F.clearcoat.value=O.clearcoat,F.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)F.clearcoatMap.value=O.clearcoatMap,W(O.clearcoatMap,F.clearcoatMapTransform);if(O.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,W(O.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(F.clearcoatNormalMap.value=O.clearcoatNormalMap,W(O.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===J6)F.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)F.dispersion.value=O.dispersion;if(O.retroreflectivity>0)F.retroreflectivity.value=O.retroreflectivity;if(O.iridescence>0){if(F.iridescence.value=O.iridescence,F.iridescenceIOR.value=O.iridescenceIOR,F.iridescenceThicknessMinimum.value=O.iridescenceThicknessMinimum,F.iridescenceThicknessMaximum.value=O.iridescenceThicknessMaximum,O.iridescenceMap)F.iridescenceMap.value=O.iridescenceMap,W(O.iridescenceMap,F.iridescenceMapTransform);if(O.iridescenceThicknessMap)F.iridescenceThicknessMap.value=O.iridescenceThicknessMap,W(O.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(O.transmission>0){if(F.transmission.value=O.transmission,F.transmissionSamplerMap.value=k.texture,F.transmissionSamplerSize.value.set(k.width,k.height),O.transmissionMap)F.transmissionMap.value=O.transmissionMap,W(O.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=O.thickness,O.thicknessMap)F.thicknessMap.value=O.thicknessMap,W(O.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=O.attenuationDistance,F.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(F.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)F.anisotropyMap.value=O.anisotropyMap,W(O.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=O.specularIntensity,F.specularColor.value.copy(O.specularColor),O.specularColorMap)F.specularColorMap.value=O.specularColorMap,W(O.specularColorMap,F.specularColorMapTransform);if(O.specularIntensityMap)F.specularIntensityMap.value=O.specularIntensityMap,W(O.specularIntensityMap,F.specularIntensityMapTransform)}function R(F,O){if(O.matcap)F.matcap.value=O.matcap}function M(F,O){let k=Q.get(O).light;F.referencePosition.value.setFromMatrixPosition(k.matrixWorld),F.nearDistance.value=k.shadow.camera.near,F.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:Z}}function lq(J,Q,W,$){let Z={},H={};function K(k,_){let B=_.program;$.uniformBlockBinding(k,B,Z[k.id])}function Y(k,_){let B=Z[k.id];if(B===void 0)R(k),B=X(k),Z[k.id]=B,k.addEventListener("dispose",F);let C=_.program;$.updateUBOMapping(k,C);let P=Q.render.frame;if(H[k.id]!==P)U(k),H[k.id]=P}function X(k){let _=J.createBuffer(),B=k.__size,C=k.usage;return J.bindBuffer(J.UNIFORM_BUFFER,_),J.bufferData(J.UNIFORM_BUFFER,B,C),J.bindBuffer(J.UNIFORM_BUFFER,null),_}function U(k){let _=Z[k.id],B=k.uniforms,C=k.__cache;J.bindBuffer(J.UNIFORM_BUFFER,_);for(let P=0,L=B.length;P<L;P++){let z=B[P];if(Array.isArray(z))for(let h=0,p=z.length;h<p;h++)G(z[h],P,h,C);else G(z,P,0,C)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(k,_,B,C){if(E(k,_,B,C)===!0){let{__offset:P,value:L}=k;if(Array.isArray(L)){let z=0;for(let h=0;h<L.length;h++){let p=L[h],j=M(p,!0);N(p,k.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else N(L,k.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,P,k.__data)}}function N(k,_,B){if(typeof k==="number"||typeof k==="boolean")_[B]=k;else if(k.isMatrix3)_[B]=k.elements[0],_[B+1]=k.elements[1],_[B+2]=k.elements[2],_[B+3]=0,_[B+4]=k.elements[3],_[B+5]=k.elements[4],_[B+6]=k.elements[5],_[B+7]=0,_[B+8]=k.elements[6],_[B+9]=k.elements[7],_[B+10]=k.elements[8],_[B+11]=0;else if(ArrayBuffer.isView(k))_.set(k.subarray(0,_.length-B),B);else k.toArray(_,B)}function E(k,_,B,C){let P=k.value,L=_+"_"+B;if(Array.isArray(P)){if(C[L]===void 0)C[L]=[];let z=C[L],h=!1;for(let p=0;p<P.length;p++)if(q(P[p],z,p)===!0)h=!0;return h}return q(P,C,L)}function q(k,_,B){if(_[B]===void 0){if(typeof k==="number"||typeof k==="boolean")_[B]=k;else if(ArrayBuffer.isView(k))_[B]=k.slice();else _[B]=k.clone();return!0}else{let C=_[B];if(typeof k==="number"||typeof k==="boolean"){if(C!==k)return _[B]=k,!0}else if(ArrayBuffer.isView(k))return!0;else if(C.equals(k)===!1)return C.copy(k),!0}return!1}function R(k){let _=k.uniforms,B=0,C=16;for(let L=0,z=_.length;L<z;L++){let h=Array.isArray(_[L])?_[L]:[_[L]];for(let p=0,j=h.length;p<j;p++){let g=h[p],r=Array.isArray(g.value)?g.value:[g.value],I=Array.isArray(_[L])||Array.isArray(g.value),c=B;for(let x=0,Y0=r.length;x<Y0;x++){let u=r[x],J0=M(u,I),Z0=B%C,_0=Z0%J0.boundary,o=Z0+_0;if(B+=_0,o!==0&&C-o<J0.storage)B+=C-o;if(x===0)c=B;B+=J0.storage}let t=g.type==="int"?Int32Array:g.type==="uint"?Uint32Array:Float32Array;g.__data=new t((B-c)/Float32Array.BYTES_PER_ELEMENT),g.__offset=c}}let P=B%C;if(P>0)B+=C-P;return k.__size=B,k.__cache={},this}function M(k,_){let B={boundary:0,storage:0};if(typeof k==="number"||typeof k==="boolean")B.boundary=4,B.storage=4;else if(k.isVector2)B.boundary=8,B.storage=8;else if(k.isVector3||k.isColor)B.boundary=16,B.storage=12;else if(k.isVector4)B.boundary=16,B.storage=16;else if(k.isMatrix3)B.boundary=16,B.storage=48;else if(k.isMatrix4)B.boundary=16,B.storage=64;else if(k.isTexture)w0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(k))B.boundary=16,B.storage=k.byteLength;else w0("WebGLRenderer: Unsupported uniform value type.",k);if(_===!0)B.boundary=16,B.storage=Math.ceil(B.storage/16)*16;return B}function F(k){let _=k.target;_.removeEventListener("dispose",F),J.deleteBuffer(Z[_.id]),delete Z[_.id],delete H[_.id]}function O(){for(let k in Z)J.deleteBuffer(Z[k]);Z={},H={}}return{bind:K,update:Y,dispose:O}}var mq=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),W9=null;function dq(){if(W9===null)W9=new i7(mq,16,16,X8,t6),W9.name="DFG_LUT",W9.minFilter=Q6,W9.magFilter=Q6,W9.wrapS=o8,W9.wrapT=o8,W9.generateMipmaps=!1,W9.needsUpdate=!0;return W9}class J${constructor(J={}){let{canvas:Q=bH(),context:W=null,depth:$=!0,stencil:Z=!1,alpha:H=!1,antialias:K=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:N=!1,outputBufferType:E=c6}=J;this.isWebGLRenderer=!0;let q;if(W!==null){if(typeof WebGLRenderingContext<"u"&&W instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");q=W.getContextAttributes().alpha}else q=H;let R=E,M=new Set([vQ,hQ,jQ]),F=new Set([c6,f9,p7,Y8,TQ,SQ]),O=new Uint32Array(4),k=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},B=null,C=null,P=[],L=[],z=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=r6,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let h=this,p=!1,j=null,g=null,r=null,I=null;this._outputColorSpace=Y6;let c=0,t=0,x=null,Y0=-1,u=null,J0=new X1,Z0=new X1,_0=null,o=new S0(0),$0=0,B0=Q.width,j0=Q.height,v0=1,z0=null,Z1=null,a0=new X1(0,0,B0,j0),d0=new X1(0,0,B0,j0),R1=!1,e0=new $8,C1=new EJ,P1=!1,G6=!1,M6=new g0,I1=new A,i1=new X1,E6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N6=!1;function b6(){return x===null?v0:1}let v=W;function x6(D,S){return Q.getContext(D,S)}let K1,b1,q0,q1,f0,l0,o1,w,V,f,Q0,e,K0,G0,m,s,X0,T,n,d,W0,H0,N0;try{let D={alpha:!0,depth:$,stencil:Z,antialias:K,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${uZ}`);if(Q.addEventListener("webglcontextlost",R0,!1),Q.addEventListener("webglcontextrestored",T0,!1),Q.addEventListener("webglcontextcreationerror",u0,!1),v===null){if(v=x6("webgl2",D),v===null)if(x6("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}I0()}catch(D){throw Q.removeEventListener("webglcontextlost",R0,!1),Q.removeEventListener("webglcontextrestored",T0,!1),Q.removeEventListener("webglcontextcreationerror",u0,!1),y0("WebGLRenderer: "+D.message),D}function I0(){if(K1=new JN(v),K1.init(),W0=new yq(v,K1),b1=new dE(v,K1,J,W0),q0=new vq(v,K1),b1.reversedDepthBuffer&&N)q0.buffers.depth.setReversed(!0);g=v.createFramebuffer(),r=v.createFramebuffer(),I=v.createFramebuffer(),q1=new $N(v),f0=new Vq,l0=new fq(v,K1,q0,f0,b1,W0,q1),o1=new eE(h),w=new HU(v),H0=new lE(v,w),V=new QN(v,w,q1,H0),f=new HN(v,V,w,H0,q1),T=new ZN(v,b1,l0),m=new uE(f0),Q0=new kq(h,o1,K1,b1,H0,m),e=new pq(h,f0),K0=new Bq,G0=new Iq(K1),X0=new pE(h,o1,q0,f,q,Y),s=new hq(h,f,b1),N0=new lq(v,q1,b1,q0),n=new mE(v,K1,q1),d=new WN(v,K1,q1),q1.programs=Q0.programs,h.capabilities=b1,h.extensions=K1,h.properties=f0,h.renderLists=K0,h.shadowMap=s,h.state=q0,h.info=q1}if(R!==c6)z=new YN(R,Q.width,Q.height,K,$,Z);let P0=new fK(h,v);this.xr=P0,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let D=K1.get("WEBGL_lose_context");if(D)D.loseContext()},this.forceContextRestore=function(){let D=K1.get("WEBGL_lose_context");if(D)D.restoreContext()},this.getPixelRatio=function(){return v0},this.setPixelRatio=function(D){if(D===void 0)return;v0=D,this.setSize(B0,j0,!1)},this.getSize=function(D){return D.set(B0,j0)},this.setSize=function(D,S,l=!0){if(P0.isPresenting){w0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(B0=D,j0=S,Q.width=Math.floor(D*v0),Q.height=Math.floor(S*v0),l===!0)Q.style.width=D+"px",Q.style.height=S+"px";if(z!==null)z.setSize(Q.width,Q.height);this.setViewport(0,0,D,S)},this.getDrawingBufferSize=function(D){return D.set(B0*v0,j0*v0).floor()},this.setDrawingBufferSize=function(D,S,l){B0=D,j0=S,v0=l,Q.width=Math.floor(D*l),Q.height=Math.floor(S*l),this.setViewport(0,0,D,S)},this.setEffects=function(D){if(R===c6){y0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let S=0;S<D.length;S++)if(D[S].isOutputPass===!0){w0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(J0)},this.getViewport=function(D){return D.copy(a0)},this.setViewport=function(D,S,l,y){if(D.isVector4)a0.set(D.x,D.y,D.z,D.w);else a0.set(D,S,l,y);q0.viewport(J0.copy(a0).multiplyScalar(b6()).round())},this.getScissor=function(D){return D.copy(d0)},this.setScissor=function(D,S,l,y){if(D.isVector4)d0.set(D.x,D.y,D.z,D.w);else d0.set(D,S,l,y);q0.scissor(Z0.copy(d0).multiplyScalar(b6()).round())},this.getScissorTest=function(){return R1},this.setScissorTest=function(D){q0.setScissorTest(R1=D)},this.setOpaqueSort=function(D){z0=D},this.setTransparentSort=function(D){Z1=D},this.getClearColor=function(D){return D.copy(X0.getClearColor())},this.setClearColor=function(){X0.setClearColor(...arguments)},this.getClearAlpha=function(){return X0.getClearAlpha()},this.setClearAlpha=function(){X0.setClearAlpha(...arguments)},this.clear=function(D=!0,S=!0,l=!0){let y=0;if(D){let b=!1;if(x!==null){let E0=x.texture.format;b=M.has(E0)}if(b){let E0=x.texture.type,k0=F.has(E0),U0=X0.getClearColor(),M0=X0.getClearAlpha(),C0=U0.r,m0=U0.g,r0=U0.b;if(k0)O[0]=C0,O[1]=m0,O[2]=r0,O[3]=M0,v.clearBufferuiv(v.COLOR,0,O);else k[0]=C0,k[1]=m0,k[2]=r0,k[3]=M0,v.clearBufferiv(v.COLOR,0,k)}else y|=v.COLOR_BUFFER_BIT}if(S)y|=v.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(l)y|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(y!==0)v.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),j=D},this.dispose=function(){Q.removeEventListener("webglcontextlost",R0,!1),Q.removeEventListener("webglcontextrestored",T0,!1),Q.removeEventListener("webglcontextcreationerror",u0,!1),X0.dispose(),K0.dispose(),G0.dispose(),l0.dispose(),f0.dispose(),o1.dispose(),f.dispose(),V.dispose(),H0.dispose(),N0.dispose(),Q0.dispose(),P0.dispose(),P0.removeEventListener("sessionstart",l$),P0.removeEventListener("sessionend",m$),i9.stop()};function R0(D){D.preventDefault(),y7("WebGLRenderer: Context Lost."),p=!0}function T0(){y7("WebGLRenderer: Context Restored."),p=!1;let D=q1.autoReset,S=s.enabled,l=s.autoUpdate,y=s.needsUpdate,b=s.type;I0(),q1.autoReset=D,s.enabled=S,s.autoUpdate=l,s.needsUpdate=y,s.type=b}function u0(D){y0("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function O0(D){let S=D.target;S.removeEventListener("dispose",O0),Y1(S)}function Y1(D){x1(D),f0.remove(D)}function x1(D){let S=f0.get(D).programs;if(S!==void 0){if(S.forEach(function(l){Q0.releaseProgram(l)}),D.isShaderMaterial)Q0.releaseShaderCache(D)}}this.renderBufferDirect=function(D,S,l,y,b,E0){if(S===null)S=E6;let k0=b.isMesh&&b.matrixWorld.determinantAffine()<0,U0=cY(D,S,l,y,b);q0.setMaterial(y,k0);let M0=l.index,C0=1;if(y.wireframe===!0){if(M0=V.getWireframeAttribute(l),M0===void 0)return;C0=2}let m0=l.drawRange,r0=l.attributes.position,V0=m0.start*C0,t0=(m0.start+m0.count)*C0;if(E0!==null)V0=Math.max(V0,E0.start*C0),t0=Math.min(t0,(E0.start+E0.count)*C0);if(M0!==null)V0=Math.max(V0,0),t0=Math.min(t0,M0.count);else if(r0!==void 0&&r0!==null)V0=Math.max(V0,0),t0=Math.min(t0,r0.count);let A1=t0-V0;if(A1<0||A1===1/0)return;H0.setup(b,y,U0,l,M0);let F1,G1=n;if(M0!==null)F1=w.get(M0),G1=d,G1.setIndex(F1);if(b.isMesh)if(y.wireframe===!0)q0.setLineWidth(y.wireframeLinewidth*b6()),G1.setMode(v.LINES);else G1.setMode(v.TRIANGLES);else if(b.isLine){let a1=y.linewidth;if(a1===void 0)a1=1;if(q0.setLineWidth(a1*b6()),b.isLineSegments)G1.setMode(v.LINES);else if(b.isLineLoop)G1.setMode(v.LINE_LOOP);else G1.setMode(v.LINE_STRIP)}else if(b.isPoints)G1.setMode(v.POINTS);else if(b.isSprite)G1.setMode(v.TRIANGLES);if(b.isBatchedMesh)if(!K1.get("WEBGL_multi_draw")){let{_multiDrawStarts:a1,_multiDrawCounts:D0,_multiDrawCount:$6}=b,W1=M0?w.get(M0).bytesPerElement:1,o9=f0.get(y).currentProgram.getUniforms();for(let r1=0;r1<$6;r1++)o9.setValue(v,"_gl_DrawID",r1),G1.render(a1[r1]/W1,D0[r1])}else G1.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else if(b.isInstancedMesh)G1.renderInstances(V0,A1,b.count);else if(l.isInstancedBufferGeometry){let a1=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,D0=Math.min(l.instanceCount,a1);G1.renderInstances(V0,A1,D0)}else G1.render(V0,A1)};function U9(D,S,l,y){if(j!==null&&D.isNodeMaterial)j.setObject(y,D);if(P1===!0)m.setState(D,l,!1);if(D.transparent===!0&&D.side===h1&&D.forceSinglePass===!1)D.side=J6,D.needsUpdate=!0,k7(D,S,y),D.side=v9,D.needsUpdate=!0,k7(D,S,y),D.side=h1;else k7(D,S,y)}this.compile=function(D,S,l=null){if(l===null)l=D;if(j!==null)j.renderStart(D,S,l);if(C=G0.get(l),C.init(S),L.push(C),l.traverseVisible(function(b){if(b.isLight&&b.layers.test(S.layers)){if(C.pushLight(b),b.castShadow)C.pushShadow(b)}}),D!==l)D.traverseVisible(function(b){if(b.isLight&&b.layers.test(S.layers)){if(C.pushLight(b),b.castShadow)C.pushShadow(b)}});if(C.setupLights(),j!==null)j.updateLights(C.state.lightsArray);if(G6=this.localClippingEnabled,P1=m.init(this.clippingPlanes,G6),P1===!0)m.setGlobalState(this.clippingPlanes,S);if(j!==null)s.render(C.state.shadowsArray,l,S);let y=new Set;if(D.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let E0=b.material;if(E0)if(Array.isArray(E0))for(let k0=0;k0<E0.length;k0++){let U0=E0[k0];U9(U0,l,S,b),y.add(U0)}else U9(E0,l,S,b),y.add(E0)}),C=L.pop(),j!==null)j.renderEnd();return y},this.compileAsync=function(D,S,l=null){let y=this.compile(D,S,l);return new Promise((b)=>{function E0(){if(y.forEach(function(k0){let M0=f0.get(k0).currentProgram;if(M0===void 0||M0.isReady())y.delete(k0)}),y.size===0){b(D);return}setTimeout(E0,10)}if(K1.get("KHR_parallel_shader_compile")!==null)E0();else setTimeout(E0,10)})};let pJ=null;function dY(D){if(pJ)pJ(D)}function l$(){i9.stop()}function m$(){i9.start()}let i9=new kK;if(i9.setAnimationLoop(dY),typeof self<"u")i9.setContext(self);this.setAnimationLoop=function(D){pJ=D,P0.setAnimationLoop(D),D===null?i9.stop():i9.start()},P0.addEventListener("sessionstart",l$),P0.addEventListener("sessionend",m$),this.render=function(D,S){if(S!==void 0&&S.isCamera!==!0){y0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(p===!0)return;if(j!==null)j.renderStart(D,S);let l=P0.enabled===!0&&P0.isPresenting===!0,y=z!==null&&(x===null||l)&&z.begin(h,x);if(D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(S.parent===null&&S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(P0.enabled===!0&&P0.isPresenting===!0&&(z===null||z.isCompositing()===!1)){if(P0.cameraAutoUpdate===!0)P0.updateCamera(S);S=P0.getCamera()}if(D.isScene===!0)D.onBeforeRender(h,D,S,x);if(C=G0.get(D,L.length),C.init(S),C.state.textureUnits=l0.getTextureUnits(),L.push(C),M6.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),S.isArrayCamera)C1.setFromArrayCamera(S);else e0.setFromProjectionMatrix(M6,kW,S.reversedDepth);if(G6=this.localClippingEnabled,P1=m.init(this.clippingPlanes,G6),B=K0.get(D,P.length),B.init(),P.push(B),this.info.render.frame++,P0.enabled===!0&&P0.isPresenting===!0){let k0=h.xr.getDepthSensingMesh();if(k0!==null)lJ(k0,S,-1/0,h.sortObjects)}if(lJ(D,S,0,h.sortObjects),B.finish(),j!==null)j.updateLights(C.state.lightsArray);if(h.sortObjects===!0)B.sort(z0,Z1);if(N6=P0.enabled===!1||P0.isPresenting===!1||P0.hasDepthSensing()===!1,N6)X0.addToRenderList(B,D);if(this.info.autoReset===!0)this.info.reset();if(P1===!0)m.beginShadows();let b=C.state.shadowsArray;if(s.render(b,D,S),P1===!0)m.endShadows();if((y&&z.hasRenderPass())===!1){let{opaque:k0,transmissive:U0}=B;if(C.setupLights(),S.isArrayCamera){let M0=S.cameras;if(U0.length>0)for(let C0=0,m0=M0.length;C0<m0;C0++){let r0=M0[C0];u$(k0,U0,D,r0)}if(N6)X0.render(D);for(let C0=0,m0=M0.length;C0<m0;C0++){let r0=M0[C0];d$(B,D,r0,r0.viewport)}}else{if(U0.length>0)u$(k0,U0,D,S);if(N6)X0.render(D);d$(B,D,S)}}if(x!==null&&t===0)l0.updateMultisampleRenderTarget(x),l0.updateRenderTargetMipmap(x);if(y)z.end(h);if(D.isScene===!0)D.onAfterRender(h,D,S);if(H0.resetDefaultState(),Y0=-1,u=null,L.pop(),L.length>0){if(C=L[L.length-1],l0.setTextureUnits(C.state.textureUnits),P1===!0)m.setGlobalState(h.clippingPlanes,C.state.camera)}else C=null;if(P.pop(),P.length>0)B=P[P.length-1];else B=null;if(j!==null)j.renderEnd()};function lJ(D,S,l,y){if(D.visible===!1)return;if(D.layers.test(S.layers)){if(D.isGroup)l=D.renderOrder;else if(D.isLOD){if(D.autoUpdate===!0)D.update(S)}else if(D.isLight){if(C.pushLight(D),D.castShadow)C.pushShadow(D)}else if(D.isSprite){let k0=S.isArrayCamera?C1:e0;if(!D.frustumCulled||D.intersectsFrustum(k0)){if(y)i1.setFromMatrixPosition(D.matrixWorld).applyMatrix4(M6);let U0=f.update(D),M0=D.material;if(M0.visible)B.push(D,U0,M0,l,i1.z,null,S)}}else if(D.isMesh||D.isLine||D.isPoints){let k0=S.isArrayCamera?C1:e0;if(!D.frustumCulled||D.intersectsFrustum(k0)){let U0=f.update(D),M0=D.material;if(y){if(D.boundingSphere!==void 0){if(D.boundingSphere===null)D.computeBoundingSphere();i1.copy(D.boundingSphere.center)}else{if(U0.boundingSphere===null)U0.computeBoundingSphere();i1.copy(U0.boundingSphere.center)}i1.applyMatrix4(D.matrixWorld).applyMatrix4(M6)}if(Array.isArray(M0)){let C0=U0.groups;for(let m0=0,r0=C0.length;m0<r0;m0++){let V0=C0[m0],t0=M0[V0.materialIndex];if(t0&&t0.visible)B.push(D,U0,t0,l,i1.z,V0,S)}}else if(M0.visible)B.push(D,U0,M0,l,i1.z,null,S)}}}let E0=D.children;for(let k0=0,U0=E0.length;k0<U0;k0++)lJ(E0[k0],S,l,y)}function d$(D,S,l,y){let{opaque:b,transmissive:E0,transparent:k0}=D;if(C.setupLightsView(l),P1===!0)m.setGlobalState(h.clippingPlanes,l);if(y)q0.viewport(J0.copy(y));if(b.length>0)R5(b,S,l);if(E0.length>0)R5(E0,S,l);if(k0.length>0)R5(k0,S,l);q0.buffers.depth.setTest(!0),q0.buffers.depth.setMask(!0),q0.buffers.color.setMask(!0),q0.setPolygonOffset(!1)}function u$(D,S,l,y){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[y.id]===void 0){let V0=K1.has("EXT_color_buffer_half_float")||K1.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[y.id]=new T6(1,1,{generateMipmaps:!0,type:V0?t6:c6,minFilter:u6,samples:Math.max(4,b1.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:s0.workingColorSpace})}let E0=C.state.transmissionRenderTarget[y.id],k0=y.viewport||J0;E0.setSize(k0.z*h.transmissionResolutionScale,k0.w*h.transmissionResolutionScale);let U0=h.getRenderTarget(),M0=h.getActiveCubeFace(),C0=h.getActiveMipmapLevel();if(h.setRenderTarget(E0),h.getClearColor(o),$0=h.getClearAlpha(),$0<1)h.setClearColor(16777215,0.5);if(h.clear(),N6)X0.render(l);let m0=h.toneMapping;h.toneMapping=r6;let r0=y.viewport;if(y.viewport!==void 0)y.viewport=void 0;if(C.setupLightsView(y),P1===!0)m.setGlobalState(h.clippingPlanes,y);if(R5(D,l,y),l0.updateMultisampleRenderTarget(E0),l0.updateRenderTargetMipmap(E0),K1.has("WEBGL_multisampled_render_to_texture")===!1){let V0=!1;for(let t0=0,A1=S.length;t0<A1;t0++){let F1=S[t0],{object:G1,geometry:a1,material:D0,group:$6}=F1;if(D0.side===h1&&G1.layers.test(y.layers)){let W1=D0.side;D0.side=J6,D0.needsUpdate=!0,c$(G1,l,y,a1,D0,$6),D0.side=W1,D0.needsUpdate=!0,V0=!0}}if(V0===!0)l0.updateMultisampleRenderTarget(E0),l0.updateRenderTargetMipmap(E0)}if(h.setRenderTarget(U0,M0,C0),h.setClearColor(o,$0),r0!==void 0)y.viewport=r0;h.toneMapping=m0}function R5(D,S,l){let y=S.isScene===!0?S.overrideMaterial:null;for(let b=0,E0=D.length;b<E0;b++){let k0=D[b],{object:U0,geometry:M0,group:C0}=k0,m0=k0.material;if(m0.allowOverride===!0&&y!==null)m0=y;if(U0.layers.test(l.layers))c$(U0,S,l,M0,m0,C0)}}function c$(D,S,l,y,b,E0){if(j!==null&&b.isNodeMaterial)j.setObject(D,b);if(D.onBeforeRender(h,S,l,y,b,E0),D.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),b.onBeforeRender(h,S,l,y,D,E0),b.transparent===!0&&b.side===h1&&b.forceSinglePass===!1)b.side=J6,b.needsUpdate=!0,h.renderBufferDirect(l,S,y,b,D,E0),b.side=v9,b.needsUpdate=!0,h.renderBufferDirect(l,S,y,b,D,E0),b.side=h1;else h.renderBufferDirect(l,S,y,b,D,E0);D.onAfterRender(h,S,l,y,b,E0)}function n$(D){let S=0;for(let l of D)if(l.texture!==null)S++;return S}function k7(D,S,l){if(S.isScene!==!0)S=E6;let y=f0.get(D),b=C.state.lights,E0=C.state.shadowsArray,k0=b.state.version,U0=Q0.getParameters(D,b.state,E0,S,l,C.state.lightProbeGridArray),M0=Q0.getProgramCacheKey(U0),C0=y.programs;y.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?S.environment:null,y.fog=S.fog;let m0=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;if(y.envMap=o1.get(D.envMap||y.environment,m0),y.envMapRotation=y.environment!==null&&D.envMap===null?S.environmentRotation:D.envMapRotation,C0===void 0)D.addEventListener("dispose",O0),C0=new Map,y.programs=C0,y.programVariants=new Map;let r0=C0.get(M0);if(r0!==void 0){if(y.currentProgram===r0&&y.lightsStateVersion===k0)return i$(D,U0),r0}else{if(U0.uniforms=Q0.getUniforms(D),j!==null&&D.isNodeMaterial)j.build(D,l,U0);D.onBeforeCompile(U0,h),r0=Q0.acquireProgram(U0,M0),C0.set(M0,r0),y.uniforms=U0.uniforms}let V0=y.uniforms;if(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)V0.clippingPlanes=m.uniform;if(i$(D,U0),y.needsLights=sY(D),y.lightsStateVersion=k0,y.needsLights)V0.ambientLightColor.value=b.state.ambient,V0.lightProbe.value=b.state.probe,V0.sunLights.value=b.state.sun,V0.sunLightShadows.value=b.state.sunShadow,V0.directionalLights.value=b.state.directional,V0.directionalLightShadows.value=b.state.directionalShadow,V0.spotLights.value=b.state.spot,V0.spotLightShadows.value=b.state.spotShadow,V0.rectAreaLights.value=b.state.rectArea,V0.ltc_1.value=b.state.rectAreaLTC1,V0.ltc_2.value=b.state.rectAreaLTC2,V0.pointLights.value=b.state.point,V0.pointLightShadows.value=b.state.pointShadow,V0.hemisphereLights.value=b.state.hemi,V0.sunShadowMatrix.value=b.state.sunShadowMatrix,V0.sunShadowCascade.value=b.state.sunShadowCascade,V0.directionalShadowMatrix.value=b.state.directionalShadowMatrix,V0.spotLightMatrix.value=b.state.spotLightMatrix,V0.spotLightMap.value=b.state.spotLightMap,V0.pointShadowMatrix.value=b.state.pointShadowMatrix;return y.numLightProbeGrids=n$(C.state.lightProbeGridArray),y.currentProgram=r0,y.uniformsList=null,r0}function uY(D,S,l,y,b){let E0=f0.get(D),k0=E0.currentProgram.id+","+y+","+b,U0=E0.programVariants.get(k0);if(U0===void 0)U0=k7(D,S,l),E0.programVariants.set(k0,U0);else E0.currentProgram=U0,E0.uniformsList=null,E0.outputColorSpace=y,E0.toneMapping=b;return U0}function s$(D){if(D.uniformsList===null){let S=D.currentProgram.getUniforms();D.uniformsList=Z5.seqWithValue(S.seq,D.uniforms)}return D.uniformsList}function i$(D,S){let l=f0.get(D);l.outputColorSpace=S.outputColorSpace,l.batching=S.batching,l.batchingColor=S.batchingColor,l.instancing=S.instancing,l.instancingColor=S.instancingColor,l.instancingMorph=S.instancingMorph,l.skinning=S.skinning,l.morphTargets=S.morphTargets,l.morphNormals=S.morphNormals,l.morphColors=S.morphColors,l.morphTargetsCount=S.morphTargetsCount,l.numClippingPlanes=S.numClippingPlanes,l.numIntersection=S.numClipIntersection,l.vertexAlphas=S.vertexAlphas,l.vertexTangents=S.vertexTangents,l.toneMapping=S.toneMapping}function cY(D,S,l,y,b){if(S.isScene!==!0)S=E6;l0.resetTextureUnits();let E0=S.fog,k0=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?S.environment:null,U0=x===null?h.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:s0.workingColorSpace,M0=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,C0=o1.get(y.envMap||k0,M0),m0=y.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,r0=!!l.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),V0=!!l.morphAttributes.position,t0=!!l.morphAttributes.normal,A1=!!l.morphAttributes.color,F1=r6;if(y.toneMapped){if(x===null||x.isXRRenderTarget===!0)F1=h.toneMapping}let G1=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,a1=G1!==void 0?G1.length:0,D0=f0.get(y),$6=C.state.lights;if(P1===!0){if(G6===!0||D!==u){let V1=D===u&&y.id===Y0;m.setState(y,D,V1)}}let W1=!1,o9=!1;if(y.version===D0.__version){if(D0.needsLights&&D0.lightsStateVersion!==$6.state.version)W1=!0;else if(b.isBatchedMesh&&D0.batching===!1)W1=!0;else if(!b.isBatchedMesh&&D0.batching===!0)W1=!0;else if(b.isBatchedMesh&&D0.batchingColor===!0&&b._colorsTexture===null)W1=!0;else if(b.isBatchedMesh&&D0.batchingColor===!1&&b._colorsTexture!==null)W1=!0;else if(b.isInstancedMesh&&D0.instancing===!1)W1=!0;else if(!b.isInstancedMesh&&D0.instancing===!0)W1=!0;else if(b.isSkinnedMesh&&D0.skinning===!1)W1=!0;else if(!b.isSkinnedMesh&&D0.skinning===!0)W1=!0;else if(b.isInstancedMesh&&D0.instancingColor===!0&&b.instanceColor===null)W1=!0;else if(b.isInstancedMesh&&D0.instancingColor===!1&&b.instanceColor!==null)W1=!0;else if(b.isInstancedMesh&&D0.instancingMorph===!0&&b.morphTexture===null)W1=!0;else if(b.isInstancedMesh&&D0.instancingMorph===!1&&b.morphTexture!==null)W1=!0;else if(D0.envMap!==C0)W1=!0;else if(y.fog===!0&&D0.fog!==E0)W1=!0;else if(D0.numClippingPlanes!==void 0&&(D0.numClippingPlanes!==m.numPlanes||D0.numIntersection!==m.numIntersection))W1=!0;else if(D0.vertexAlphas!==m0)W1=!0;else if(D0.vertexTangents!==r0)W1=!0;else if(D0.morphTargets!==V0)W1=!0;else if(D0.morphNormals!==t0)W1=!0;else if(D0.morphColors!==A1)W1=!0;else if(D0.morphTargetsCount!==a1)W1=!0;else if(D0.numLightProbeGrids!==n$(C.state.lightProbeGridArray))W1=!0;else if(D0.outputColorSpace!==U0||D0.toneMapping!==F1)o9=!0}else W1=!0,D0.__version=y.version;let r1=D0.currentProgram;if(W1===!0||o9===!0){if(r1=o9===!0?uY(y,S,b,U0,F1):k7(y,S,b),j&&y.isNodeMaterial)j.onUpdateProgram(y,r1,D0)}let O5=!1,C9=!1,a9=!1,J1=r1.getUniforms(),m1=D0.uniforms;if(q0.useProgram(r1.program))O5=!0,C9=!0,a9=!0;if(y.id!==Y0)Y0=y.id,C9=!0;if(O5||u!==D){if(q0.buffers.depth.getReversed()&&D.reversedDepth!==!0)D._reversedDepth=!0,D.updateProjectionMatrix();J1.setValue(v,"projectionMatrix",D.projectionMatrix),J1.setValue(v,"viewMatrix",D.matrixWorldInverse);let g1=J1.map.cameraPosition;if(g1!==void 0)g1.setValue(v,I1.setFromMatrixPosition(D.matrixWorld));if(b1.logarithmicDepthBuffer)J1.setValue(v,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2));if(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)J1.setValue(v,"isOrthographic",D.isOrthographicCamera===!0);if(u!==D)u=D,C9=!0,a9=!0}if(D0.needsLights){if($6.state.sunShadowMap.length>0)J1.setValue(v,"sunShadowMap",$6.state.sunShadowMap,l0);if($6.state.directionalShadowMap.length>0)J1.setValue(v,"directionalShadowMap",$6.state.directionalShadowMap,l0);if($6.state.spotShadowMap.length>0)J1.setValue(v,"spotShadowMap",$6.state.spotShadowMap,l0);if($6.state.pointShadowMap.length>0)J1.setValue(v,"pointShadowMap",$6.state.pointShadowMap,l0)}if(b.isSkinnedMesh){J1.setOptional(v,b,"bindMatrix"),J1.setOptional(v,b,"bindMatrixInverse");let V1=b.skeleton;if(V1){if(V1.boneTexture===null)V1.computeBoneTexture();J1.setValue(v,"boneTexture",V1.boneTexture,l0)}}if(b.isBatchedMesh){if(J1.setOptional(v,b,"batchingTexture"),J1.setValue(v,"batchingTexture",b._matricesTexture,l0),J1.setOptional(v,b,"batchingIdTexture"),J1.setValue(v,"batchingIdTexture",b._indirectTexture,l0),J1.setOptional(v,b,"batchingColorTexture"),b._colorsTexture!==null)J1.setValue(v,"batchingColorTexture",b._colorsTexture,l0)}let g6=l.morphAttributes;if(g6.position!==void 0||g6.normal!==void 0||g6.color!==void 0)T.update(b,l,r1);if(C9||D0.receiveShadow!==b.receiveShadow)D0.receiveShadow=b.receiveShadow,J1.setValue(v,"receiveShadow",b.receiveShadow);if((y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial)&&y.envMap===null&&S.environment!==null)m1.envMapIntensity.value=S.environmentIntensity;if(m1.dfgLUT!==void 0)m1.dfgLUT.value=dq();if(C9){if(J1.setValue(v,"toneMappingExposure",h.toneMappingExposure),D0.needsLights)nY(m1,a9);if(E0&&y.fog===!0)e.refreshFogUniforms(m1,E0);if(e.refreshMaterialUniforms(m1,y,v0,j0,C.state.transmissionRenderTarget[D.id]),D0.needsLights&&D0.numLightProbeGrids>0){let V1=_,g1=0;for(let G9 of C.state.lightProbeGridArray){if(G9.texture===null)continue;V1.textures[g1]=G9.texture,V1.min[g1]=G9.boundingBox.min,V1.max[g1]=G9.boundingBox.max,V1.resolution[g1]=G9.resolution,g1++}for(let G9 in V1)V1[G9].length=g1;m1.probesSH.value=V1.textures,m1.probesMin.value=V1.min,m1.probesMax.value=V1.max,m1.probesResolution.value=V1.resolution}Z5.upload(v,s$(D0),m1,l0)}if(y.isShaderMaterial&&y.uniformsNeedUpdate===!0)Z5.upload(v,s$(D0),m1,l0),y.uniformsNeedUpdate=!1;if(y.isSpriteMaterial)J1.setValue(v,"center",b.center);if(J1.setValue(v,"modelViewMatrix",b.modelViewMatrix),J1.setValue(v,"normalMatrix",b.normalMatrix),J1.setValue(v,"modelMatrix",b.matrixWorld),y.uniformsGroups!==void 0){let V1=y.uniformsGroups;for(let g1=0,G9=V1.length;g1<G9;g1++){let a$=V1[g1];N0.update(a$,r1),N0.bind(a$,r1)}}return r1}function nY(D,S){D.ambientLightColor.needsUpdate=S,D.lightProbe.needsUpdate=S,D.sunLights.needsUpdate=S,D.sunLightShadows.needsUpdate=S,D.directionalLights.needsUpdate=S,D.directionalLightShadows.needsUpdate=S,D.pointLights.needsUpdate=S,D.pointLightShadows.needsUpdate=S,D.spotLights.needsUpdate=S,D.spotLightShadows.needsUpdate=S,D.rectAreaLights.needsUpdate=S,D.hemisphereLights.needsUpdate=S}function sY(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return c},this.getActiveMipmapLevel=function(){return t},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(D,S,l){let y=f0.get(D);if(y.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,y.__autoAllocateDepthBuffer===!1)y.__useRenderToTexture=!1;f0.get(D.texture).__webglTexture=S,f0.get(D.depthTexture).__webglTexture=y.__autoAllocateDepthBuffer?void 0:l,y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,S){let l=f0.get(D);l.__webglFramebuffer=S,l.__useDefaultFramebuffer=S===void 0},this.setRenderTarget=function(D,S=0,l=0){x=D,c=S,t=l;let y=null,b=!1,E0=!1;if(D){let U0=f0.get(D);if(U0.__useDefaultFramebuffer!==void 0){q0.bindFramebuffer(v.FRAMEBUFFER,U0.__webglFramebuffer),J0.copy(D.viewport),Z0.copy(D.scissor),_0=D.scissorTest,q0.viewport(J0),q0.scissor(Z0),q0.setScissorTest(_0),Y0=-1;return}else if(U0.__webglFramebuffer===void 0)l0.setupRenderTarget(D);else if(U0.__hasExternalTextures)l0.rebindTextures(D,f0.get(D.texture).__webglTexture,f0.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let m0=D.depthTexture;if(U0.__boundDepthTexture!==m0){if(m0!==null&&f0.has(m0)&&(D.width!==m0.image.width||D.height!==m0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");l0.setupDepthRenderbuffer(D)}}let M0=D.texture;if(M0.isData3DTexture||M0.isDataArrayTexture||M0.isCompressedArrayTexture)E0=!0;let C0=f0.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget){if(Array.isArray(C0[S]))y=C0[S][l];else y=C0[S];b=!0}else if(D.samples>0&&l0.useMultisampledRTT(D)===!1)y=f0.get(D).__webglMultisampledFramebuffer;else if(Array.isArray(C0))y=C0[l];else y=C0;J0.copy(D.viewport),Z0.copy(D.scissor),_0=D.scissorTest}else J0.copy(a0).multiplyScalar(v0).floor(),Z0.copy(d0).multiplyScalar(v0).floor(),_0=R1;if(l!==0)y=g;if(q0.bindFramebuffer(v.FRAMEBUFFER,y))q0.drawBuffers(D,y);if(q0.viewport(J0),q0.scissor(Z0),q0.setScissorTest(_0),b){let U0=f0.get(D.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+S,U0.__webglTexture,l)}else if(E0){let U0=S;for(let M0=0;M0<D.textures.length;M0++){let C0=f0.get(D.textures[M0]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+M0,C0.__webglTexture,l,U0)}}else if(D!==null&&l!==0){let U0=f0.get(D.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,U0.__webglTexture,l)}Y0=-1};function o$(D){let S=f0.get(D);if(S.__readFormat!==D.format||S.__readType!==D.type)S.__readFormat=D.format,S.__readType=D.type,S.__formatReadable=b1.textureFormatReadable(D.format),S.__typeReadable=b1.textureTypeReadable(D.type);return S}if(this.readRenderTargetPixels=function(D,S,l,y,b,E0,k0,U0=0){if(!(D&&D.isWebGLRenderTarget)){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let M0=f0.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&k0!==void 0){if(M0=M0[k0],Array.isArray(M0))M0=M0[0]}if(M0){q0.bindFramebuffer(v.FRAMEBUFFER,M0);try{let C0=D.textures[U0],m0=C0.format,r0=C0.type;if(D.textures.length>1)v.readBuffer(v.COLOR_ATTACHMENT0+U0);let V0=o$(C0);if(V0.__formatReadable===!1){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(V0.__typeReadable===!1){y0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(S>=0&&S<=D.width-y&&(l>=0&&l<=D.height-b))v.readPixels(S,l,y,b,W0.convert(m0),W0.convert(r0),E0)}finally{let C0=x!==null?f0.get(x).__webglFramebuffer:null;q0.bindFramebuffer(v.FRAMEBUFFER,C0)}}},this.readRenderTargetPixelsAsync=async function(D,S,l,y,b,E0,k0,U0=0){if(!(D&&D.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let M0=f0.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&k0!==void 0){if(M0=M0[k0],Array.isArray(M0))M0=M0[0]}if(M0)if(S>=0&&S<=D.width-y&&(l>=0&&l<=D.height-b)){q0.bindFramebuffer(v.FRAMEBUFFER,M0);let C0=D.textures[U0],m0=C0.format,r0=C0.type;if(D.textures.length>1)v.readBuffer(v.COLOR_ATTACHMENT0+U0);let V0=o$(C0);if(V0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(V0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let t0=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,t0),v.bufferData(v.PIXEL_PACK_BUFFER,E0.byteLength,v.STREAM_READ),v.readPixels(S,l,y,b,W0.convert(m0),W0.convert(r0),0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null);let A1=x!==null?f0.get(x).__webglFramebuffer:null;q0.bindFramebuffer(v.FRAMEBUFFER,A1);let F1=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await gH(v,F1,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,t0),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,E0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),v.deleteBuffer(t0),v.deleteSync(F1),E0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,S=null,l=0){let y=Math.pow(2,-l),b=Math.floor(D.image.width*y),E0=Math.floor(D.image.height*y),k0=S!==null?S.x:0,U0=S!==null?S.y:0;l0.setTexture2D(D,0),v.copyTexSubImage2D(v.TEXTURE_2D,l,0,0,k0,U0,b,E0),q0.unbindTexture()},this.copyTextureToTexture=function(D,S,l=null,y=null,b=0,E0=0){let k0,U0,M0,C0,m0,r0,V0,t0,A1,F1=D.isCompressedTexture?D.mipmaps[E0]:D.image;if(l!==null)k0=l.max.x-l.min.x,U0=l.max.y-l.min.y,M0=l.isBox3?l.max.z-l.min.z:1,C0=l.min.x,m0=l.min.y,r0=l.isBox3?l.min.z:0;else{let J1=Math.pow(2,-b);if(k0=Math.floor(F1.width*J1),U0=Math.floor(F1.height*J1),D.isDataArrayTexture)M0=F1.depth;else if(D.isData3DTexture)M0=Math.floor(F1.depth*J1);else M0=1;C0=0,m0=0,r0=0}if(y!==null)V0=y.x,t0=y.y,A1=y.z;else V0=0,t0=0,A1=0;let G1=W0.convert(S.format),a1=W0.convert(S.type),D0;if(S.isData3DTexture)l0.setTexture3D(S,0),D0=v.TEXTURE_3D;else if(S.isDataArrayTexture||S.isCompressedArrayTexture)l0.setTexture2DArray(S,0),D0=v.TEXTURE_2D_ARRAY;else l0.setTexture2D(S,0),D0=v.TEXTURE_2D;q0.activeTexture(v.TEXTURE0),q0.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,S.flipY),q0.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),q0.pixelStorei(v.UNPACK_ALIGNMENT,S.unpackAlignment);let $6=q0.getParameter(v.UNPACK_ROW_LENGTH),W1=q0.getParameter(v.UNPACK_IMAGE_HEIGHT),o9=q0.getParameter(v.UNPACK_SKIP_PIXELS),r1=q0.getParameter(v.UNPACK_SKIP_ROWS),O5=q0.getParameter(v.UNPACK_SKIP_IMAGES);q0.pixelStorei(v.UNPACK_ROW_LENGTH,F1.width),q0.pixelStorei(v.UNPACK_IMAGE_HEIGHT,F1.height),q0.pixelStorei(v.UNPACK_SKIP_PIXELS,C0),q0.pixelStorei(v.UNPACK_SKIP_ROWS,m0),q0.pixelStorei(v.UNPACK_SKIP_IMAGES,r0);let C9=D.isDataArrayTexture||D.isData3DTexture,a9=S.isDataArrayTexture||S.isData3DTexture;if(D.isDepthTexture){let J1=f0.get(D),m1=f0.get(S),g6=f0.get(J1.__renderTarget),V1=f0.get(m1.__renderTarget);q0.bindFramebuffer(v.READ_FRAMEBUFFER,g6.__webglFramebuffer),q0.bindFramebuffer(v.DRAW_FRAMEBUFFER,V1.__webglFramebuffer);for(let g1=0;g1<M0;g1++){if(C9)v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,f0.get(D).__webglTexture,b,r0+g1),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,f0.get(S).__webglTexture,E0,A1+g1);v.blitFramebuffer(C0,m0,C0+k0,m0+U0,V0,t0,V0+k0,t0+U0,v.DEPTH_BUFFER_BIT,v.NEAREST)}q0.bindFramebuffer(v.READ_FRAMEBUFFER,null),q0.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(b!==0||D.isRenderTargetTexture||f0.has(D)){let J1=f0.get(D),m1=f0.get(S);q0.bindFramebuffer(v.READ_FRAMEBUFFER,r),q0.bindFramebuffer(v.DRAW_FRAMEBUFFER,I);for(let g6=0;g6<M0;g6++){if(C9)v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,J1.__webglTexture,b,r0+g6);else v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,J1.__webglTexture,b);if(a9)v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,m1.__webglTexture,E0,A1+g6);else v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,m1.__webglTexture,E0);if(b!==0)v.blitFramebuffer(C0,m0,C0+k0,m0+U0,V0,t0,V0+k0,t0+U0,v.COLOR_BUFFER_BIT,v.NEAREST);else if(a9)v.copyTexSubImage3D(D0,E0,V0,t0,A1+g6,C0,m0,k0,U0);else v.copyTexSubImage2D(D0,E0,V0,t0,C0,m0,k0,U0)}q0.bindFramebuffer(v.READ_FRAMEBUFFER,null),q0.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(a9)if(D.isDataTexture||D.isData3DTexture)v.texSubImage3D(D0,E0,V0,t0,A1,k0,U0,M0,G1,a1,F1.data);else if(S.isCompressedArrayTexture)v.compressedTexSubImage3D(D0,E0,V0,t0,A1,k0,U0,M0,G1,F1.data);else v.texSubImage3D(D0,E0,V0,t0,A1,k0,U0,M0,G1,a1,F1);else if(D.isDataTexture)v.texSubImage2D(v.TEXTURE_2D,E0,V0,t0,k0,U0,G1,a1,F1.data);else if(D.isCompressedTexture)v.compressedTexSubImage2D(v.TEXTURE_2D,E0,V0,t0,F1.width,F1.height,G1,F1.data);else v.texSubImage2D(v.TEXTURE_2D,E0,V0,t0,k0,U0,G1,a1,F1);if(q0.pixelStorei(v.UNPACK_ROW_LENGTH,$6),q0.pixelStorei(v.UNPACK_IMAGE_HEIGHT,W1),q0.pixelStorei(v.UNPACK_SKIP_PIXELS,o9),q0.pixelStorei(v.UNPACK_SKIP_ROWS,r1),q0.pixelStorei(v.UNPACK_SKIP_IMAGES,O5),E0===0&&S.generateMipmaps===!0&&S.mipmapsAutoUpdate===!0)v.generateMipmap(D0);q0.unbindTexture()},this.initRenderTarget=function(D){if(f0.get(D).__webglFramebuffer===void 0)l0.setupRenderTarget(D)},this.initTexture=function(D){if(D.isCubeTexture)l0.setTextureCube(D,0);else if(D.isData3DTexture)l0.setTexture3D(D,0);else if(D.isDataArrayTexture||D.isCompressedArrayTexture)l0.setTexture2DArray(D,0);else l0.setTexture2D(D,0);q0.unbindTexture()},this.resetState=function(){c=0,t=0,x=null,q0.reset(),H0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=s0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=s0._getUnpackColorSpace()}}var uq=()=>new A,Q$=()=>new M1,E7=(J)=>J.getWorldPosition(uq());function bK(J,Q,W,$=1){let Z=E7(J),H=E7(Q).sub(Z).normalize(),K=W.clone().sub(Z).normalize(),Y=Q$().setFromUnitVectors(H,K).multiply(J.getWorldQuaternion(Q$())).premultiply(J.parent.getWorldQuaternion(Q$()).invert());J.quaternion.slerp(Y,$),J.updateWorldMatrix(!1,!0)}function xK(J,Q,W,$,Z,H=1){let K=E7(J),Y=E7(Q),X=E7(W),U=K.distanceTo(Y),G=Y.distanceTo(X),N=$.clone().sub(K),E=X6.clamp(N.length(),Math.abs(U-G)+0.0001,U+G-0.0001);N.normalize();let q=Z.clone().addScaledVector(N,-Z.dot(N)).normalize(),R=(U*U+E*E-G*G)/(2*E),M=Math.sqrt(Math.max(0,U*U-R*R)),F=K.clone().addScaledVector(N,R).addScaledVector(q,M);return bK(J,Q,F,H),bK(Q,W,$,H),E7(W).distanceTo($)}function pK(J,Q=!1){let W=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),H={},K={},Y=J[0].morphTargetsRelative,X=new L1;X.morphTargetsRelative=Y;let U=0;for(let G=0;G<J.length;++G){let N=J[G],E=0,q=0;if(W!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let R in N.attributes){if(!$.has(R))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+R+'" attribute exists among all geometries, or in none of them.'),null;if(H[R]===void 0)H[R]=[];H[R].push(N.attributes[R]),E++}if(E!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(Y!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let R in N.morphAttributes){if(!Z.has(R))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(N.morphAttributes[R].length!==J[0].morphAttributes[R].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+R+'" morph attribute.'),null;if(K[R]===void 0)K[R]=[];K[R].push(N.morphAttributes[R]),q++}if(q!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let R;if(W)R=N.index.count;else if(N.attributes.position!==void 0)R=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;X.addGroup(U,R,G),U+=R}}if(W){let G=0,N=[];for(let E=0;E<J.length;++E){let q=J[E].index;for(let R=0;R<q.count;++R)N.push(q.getX(R)+G);G+=J[E].attributes.position.count}X.setIndex(N)}for(let G in H){let N=gK(H[G]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;X.setAttribute(G,N)}for(let G in K){let N=K[G][0].length;if(N===0)continue;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[G]=[];for(let E=0;E<N;++E){let q=[];for(let M=0;M<K[G].length;++M)q.push(K[G][M][E]);let R=gK(q);if(!R)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;X.morphAttributes[G].push(R)}}return X}function gK(J){let Q,W,$,Z=-1,H=0;for(let U=0;U<J.length;++U){let G=J[U];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(W===void 0)W=G.itemSize;if(W!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=G.normalized;if($!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(Z===-1)Z=G.gpuType;if(Z!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;H+=G.count*W}let K=new Q(H),Y=new d1(K,W,$),X=0;for(let U=0;U<J.length;++U){let G=J[U];if(G.isInterleavedBufferAttribute){let N=X/W;for(let E=0,q=G.count;E<q;E++)for(let R=0;R<W;R++){let M=G.getComponent(E,R);Y.setComponent(E+N,R,M)}}else K.set(G.array,X);X+=G.count*W}if(Z!==void 0)Y.gpuType=Z;return Y}function W$(J,Q){if(Q===NW)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===t8||Q===l7){let W=J.getIndex();if(W===null){let H=[],K=J.getAttribute("position");if(K!==void 0){for(let Y=0;Y<K.count;Y++)H.push(Y);J.setIndex(H),W=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let $=W.count-2,Z=[];if(Q===t8)for(let H=1;H<=$;H++)Z.push(W.getX(0)),Z.push(W.getX(H)),Z.push(W.getX(H+1));else for(let H=0;H<$;H++)if(H%2===0)Z.push(W.getX(H)),Z.push(W.getX(H+1)),Z.push(W.getX(H+2));else Z.push(W.getX(H+2)),Z.push(W.getX(H+1)),Z.push(W.getX(H));if(Z.length/3!==$)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return J.setIndex(Z),J.clearGroups(),J}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}function lK(J){let Q=new Map,W=new Map,$=J.clone();return mK(J,$,function(Z,H){Q.set(H,Z),W.set(Z,H)}),$.traverse(function(Z){if(!Z.isSkinnedMesh)return;let H=Z,K=Q.get(Z),Y=K.skeleton.bones;H.skeleton=K.skeleton.clone(),H.bindMatrix.copy(K.bindMatrix),H.skeleton.bones=Y.map(function(X){return W.get(X)}),H.bind(H.skeleton,H.bindMatrix)}),$}function mK(J,Q,W){W(J,Q);for(let $=0;$<J.children.length;$++)mK(J.children[$],Q.children[$],W)}class U$ extends D9{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new aK(Q)}),this.register(function(Q){return new rK(Q)}),this.register(function(Q){return new tK(Q)}),this.register(function(Q){return new YY(Q)}),this.register(function(Q){return new XY(Q)}),this.register(function(Q){return new UY(Q)}),this.register(function(Q){return new JY(Q)}),this.register(function(Q){return new QY(Q)}),this.register(function(Q){return new WY(Q)}),this.register(function(Q){return new $Y(Q)}),this.register(function(Q){return new oK(Q)}),this.register(function(Q){return new ZY(Q)}),this.register(function(Q){return new eK(Q)}),this.register(function(Q){return new KY(Q)}),this.register(function(Q){return new HY(Q)}),this.register(function(Q){return new sK(Q)}),this.register(function(Q){return new K$(Q,o0.EXT_MESHOPT_COMPRESSION)}),this.register(function(Q){return new K$(Q,o0.KHR_MESHOPT_COMPRESSION)}),this.register(function(Q){return new GY(Q)})}load(J,Q,W,$){let Z=this,H;if(this.resourcePath!=="")H=this.resourcePath;else if(this.path!==""){let X=d9.extractUrlBase(J);H=d9.resolveURL(X,this.path)}else H=d9.extractUrlBase(J);this.manager.itemStart(J);let K=function(X){if($)$(X);else console.error(X);Z.manager.itemError(J),Z.manager.itemEnd(J)},Y=new e7(this.manager);Y.setPriority(this.priority),Y.setCache(this.cache),Y.setPath(this.path),Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setWithCredentials(this.withCredentials),Y.load(J,function(X){try{Z.parse(X,H,function(U){Q(U),Z.manager.itemEnd(J)},K)}catch(U){K(U)}},W,K)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,W,$){let Z,H={},K={},Y=new TextDecoder;if(typeof J==="string")Z=JSON.parse(J);else if(J instanceof ArrayBuffer)if(Y.decode(new Uint8Array(J,0,4))===EY){try{H[o0.KHR_BINARY_GLTF]=new NY(J)}catch(G){if($)$(G);return}Z=JSON.parse(H[o0.KHR_BINARY_GLTF].content)}else Z=JSON.parse(Y.decode(J));else Z=J;if(Z.asset===void 0||Z.asset.version[0]<2){if($)$(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let X=new MY(Z,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});X.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let G=this.pluginCallbacks[U](X);if(!G.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");K[G.name]=G,H[G.name]=!0}if(Z.extensionsUsed)for(let U=0;U<Z.extensionsUsed.length;++U){let G=Z.extensionsUsed[U],N=Z.extensionsRequired||[];switch(G){case o0.KHR_MATERIALS_UNLIT:H[G]=new iK;break;case o0.KHR_DRACO_MESH_COMPRESSION:H[G]=new qY(Z,this.dracoLoader);break;case o0.KHR_TEXTURE_TRANSFORM:H[G]=new FY;break;case o0.KHR_MESH_QUANTIZATION:H[G]=new RY;break;default:if(N.indexOf(G)>=0&&K[G]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+G+'".')}}X.setExtensions(H),X.setPlugins(K),X.parse(W,$)}parseAsync(J,Q){let W=this;return new Promise(function($,Z){W.parse(J,Q,$,Z)})}}function cq(){let J={};return{get:function(Q){return J[Q]},add:function(Q,W){J[Q]=W},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}function B1(J,Q,W){let $=J.json.materials[Q];if($.extensions&&$.extensions[W])return $.extensions[W];return null}var o0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class sK{constructor(J){this.parser=J,this.name=o0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let W=0,$=Q.length;W<$;W++){let Z=Q[W];if(Z.extensions&&Z.extensions[this.name]&&Z.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,Z.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,W="light:"+J,$=Q.cache.get(W);if($)return $;let Z=Q.json,Y=((Z.extensions&&Z.extensions[this.name]||{}).lights||[])[J],X,U=new S0(16777215);if(Y.color!==void 0)U.setRGB(Y.color[0],Y.color[1],Y.color[2],D6);let G=Y.range!==void 0?Y.range:0;switch(Y.type){case"directional":X=new U7(U),X.target.position.set(0,0,-1),X.add(X.target);break;case"point":X=new Q9(U),X.distance=G;break;case"spot":X=new Y7(U),X.distance=G,Y.spot=Y.spot||{},Y.spot.innerConeAngle=Y.spot.innerConeAngle!==void 0?Y.spot.innerConeAngle:0,Y.spot.outerConeAngle=Y.spot.outerConeAngle!==void 0?Y.spot.outerConeAngle:Math.PI/4,X.angle=Y.spot.outerConeAngle,X.penumbra=1-Y.spot.innerConeAngle/Y.spot.outerConeAngle,X.target.position.set(0,0,-1),X.add(X.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+Y.type)}if(X.position.set(0,0,0),Z9(X,Y),Y.intensity!==void 0)X.intensity=Y.intensity;return X.name=Q.createUniqueName(Y.name||"light_"+J),$=Promise.resolve(X),Q.cache.add(W,$),$}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,W=this.parser,Z=W.json.nodes[J],K=(Z.extensions&&Z.extensions[this.name]||{}).light;if(K===void 0)return null;return this._loadLight(K).then(function(Y){return W._getNodeRef(Q.cache,K,Y)})}}class iK{constructor(){this.name=o0.KHR_MATERIALS_UNLIT}getMaterialType(){return R6}extendParams(J,Q,W){let $=[];J.color=new S0(1,1,1),J.opacity=1;let Z=Q.pbrMetallicRoughness;if(Z){if(Array.isArray(Z.baseColorFactor)){let H=Z.baseColorFactor;J.color.setRGB(H[0],H[1],H[2],D6),J.opacity=H[3]}if(Z.baseColorTexture!==void 0)$.push(W.assignTexture(J,"map",Z.baseColorTexture,Y6))}return Promise.all($)}}class oK{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();if(W.emissiveStrength!==void 0)Q.emissiveIntensity=W.emissiveStrength;return Promise.resolve()}}class aK{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){return B1(this.parser,J,this.name)!==null?O6:null}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.clearcoatFactor!==void 0)Q.clearcoat=W.clearcoatFactor;if(W.clearcoatTexture!==void 0)$.push(this.parser.assignTexture(Q,"clearcoatMap",W.clearcoatTexture));if(W.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=W.clearcoatRoughnessFactor;if(W.clearcoatRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"clearcoatRoughnessMap",W.clearcoatRoughnessTexture));if(W.clearcoatNormalTexture!==void 0){if($.push(this.parser.assignTexture(Q,"clearcoatNormalMap",W.clearcoatNormalTexture)),W.clearcoatNormalTexture.scale!==void 0){let Z=W.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new L0(Z,Z)}}return Promise.all($)}}class rK{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(J){return B1(this.parser,J,this.name)!==null?O6:null}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.diffuseRoughness=W.diffuseRoughnessFactor!==void 0?W.diffuseRoughnessFactor:0,W.diffuseRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"diffuseRoughnessMap",W.diffuseRoughnessTexture));return Promise.all($)}}class tK{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_DISPERSION}getMaterialType(J){return B1(this.parser,J,this.name)!==null?O6:null}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();return Q.dispersion=W.dispersion!==void 0?W.dispersion:0,Promise.resolve()}}class eK{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){return B1(this.parser,J,this.name)!==null?O6:null}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.iridescenceFactor!==void 0)Q.iridescence=W.iridescenceFactor;if(W.iridescenceTexture!==void 0)$.push(this.parser.assignTexture(Q,"iridescenceMap",W.iridescenceTexture));if(W.iridescenceIor!==void 0)Q.iridescenceIOR=W.iridescenceIor;if(W.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessMinimum=W.iridescenceThicknessMinimum;if(W.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessMaximum=W.iridescenceThicknessMaximum;if(W.iridescenceThicknessTexture!==void 0)$.push(this.parser.assignTexture(Q,"iridescenceThicknessMap",W.iridescenceThicknessTexture));return Promise.all($)}}class JY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_SHEEN}getMaterialType(J){return B1(this.parser,J,this.name)!==null?O6:null}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.sheenColor=new S0(0,0,0),Q.sheenRoughness=0,Q.sheen=1,W.sheenColorFactor!==void 0){let Z=W.sheenColorFactor;Q.sheenColor.setRGB(Z[0],Z[1],Z[2],D6)}if(W.sheenRoughnessFactor!==void 0)Q.sheenRoughness=W.sheenRoughnessFactor;if(W.sheenColorTexture!==void 0)$.push(this.parser.assignTexture(Q,"sheenColorMap",W.sheenColorTexture,Y6));if(W.sheenRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"sheenRoughnessMap",W.sheenRoughnessTexture));return Promise.all($)}}class QY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){return B1(this.parser,J,this.name)!==null?O6:null}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.transmissionFactor!==void 0)Q.transmission=W.transmissionFactor;if(W.transmissionTexture!==void 0)$.push(this.parser.assignTexture(Q,"transmissionMap",W.transmissionTexture));return Promise.all($)}}class WY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_VOLUME}getMaterialType(J){return B1(this.parser,J,this.name)!==null?O6:null}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.thickness=W.thicknessFactor!==void 0?W.thicknessFactor:0,W.thicknessTexture!==void 0)$.push(this.parser.assignTexture(Q,"thicknessMap",W.thicknessTexture));Q.attenuationDistance=W.attenuationDistance||1/0;let Z=W.attenuationColor||[1,1,1];return Q.attenuationColor=new S0().setRGB(Z[0],Z[1],Z[2],D6),Promise.all($)}}class $Y{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_IOR}getMaterialType(J){return B1(this.parser,J,this.name)!==null?O6:null}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();if(Q.ior=W.ior!==void 0?W.ior:1.5,Q.ior===0)Q.ior=1000;return Promise.resolve()}}class ZY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_SPECULAR}getMaterialType(J){return B1(this.parser,J,this.name)!==null?O6:null}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.specularIntensity=W.specularFactor!==void 0?W.specularFactor:1,W.specularTexture!==void 0)$.push(this.parser.assignTexture(Q,"specularIntensityMap",W.specularTexture));let Z=W.specularColorFactor||[1,1,1];if(Q.specularColor=new S0().setRGB(Z[0],Z[1],Z[2],D6),W.specularColorTexture!==void 0)$.push(this.parser.assignTexture(Q,"specularColorMap",W.specularColorTexture,Y6));return Promise.all($)}}class HY{constructor(J){this.parser=J,this.name=o0.EXT_MATERIALS_BUMP}getMaterialType(J){return B1(this.parser,J,this.name)!==null?O6:null}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.bumpScale=W.bumpFactor!==void 0?W.bumpFactor:1,W.bumpTexture!==void 0)$.push(this.parser.assignTexture(Q,"bumpMap",W.bumpTexture));return Promise.all($)}}class KY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){return B1(this.parser,J,this.name)!==null?O6:null}extendMaterialParams(J,Q){let W=B1(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.anisotropyStrength!==void 0)Q.anisotropy=W.anisotropyStrength;if(W.anisotropyRotation!==void 0)Q.anisotropyRotation=W.anisotropyRotation;if(W.anisotropyTexture!==void 0)$.push(this.parser.assignTexture(Q,"anisotropyMap",W.anisotropyTexture));return Promise.all($)}}class YY{constructor(J){this.parser=J,this.name=o0.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,W=Q.json,$=W.textures[J];if(!$.extensions||!$.extensions[this.name])return null;let Z=$.extensions[this.name],H=Q.options.ktx2Loader;if(!H)if(W.extensionsRequired&&W.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,Z.source,H)}}class XY{constructor(J){this.parser=J,this.name=o0.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,W=this.parser,$=W.json,Z=$.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let H=Z.extensions[Q],K=$.images[H.source],Y=W.textureLoader;if(K.uri){let X=W.options.manager.getHandler(K.uri);if(X!==null)Y=X}return W.loadTextureImage(J,H.source,Y)}}class UY{constructor(J){this.parser=J,this.name=o0.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,W=this.parser,$=W.json,Z=$.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let H=Z.extensions[Q],K=$.images[H.source],Y=W.textureLoader;if(K.uri){let X=W.options.manager.getHandler(K.uri);if(X!==null)Y=X}return W.loadTextureImage(J,H.source,Y)}}class K${constructor(J,Q){this.name=Q,this.parser=J}loadBufferView(J){let Q=this.parser.json,W=Q.bufferViews[J];if(W.extensions&&W.extensions[this.name]){let $=W.extensions[this.name],Z=this.parser.getDependency("buffer",$.buffer),H=this.parser.options.meshoptDecoder;if(!H||!H.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return Z.then(function(K){let Y=$.byteOffset||0,X=$.byteLength||0,U=$.count,G=$.byteStride,N=new Uint8Array(K,Y,X);if(H.decodeGltfBufferAsync)return H.decodeGltfBufferAsync(U,G,N,$.mode,$.filter).then(function(E){return E.buffer});else return H.ready.then(function(){let E=new ArrayBuffer(U*G);return H.decodeGltfBuffer(new Uint8Array(E),U,G,N,$.mode,$.filter),E})})}else return null}}class GY{constructor(J){this.name=o0.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,W=Q.nodes[J];if(!W.extensions||!W.extensions[this.name]||W.mesh===void 0)return null;let $=Q.meshes[W.mesh];for(let X of $.primitives)if(X.mode!==h6.TRIANGLES&&X.mode!==h6.TRIANGLE_STRIP&&X.mode!==h6.TRIANGLE_FAN&&X.mode!==void 0)return null;let H=W.extensions[this.name].attributes,K=[],Y={};for(let X in H)K.push(this.parser.getDependency("accessor",H[X]).then((U)=>{return Y[X]=U,Y[X]}));if(K.length<1)return null;return K.push(this.parser.createNodeMesh(J)),Promise.all(K).then((X)=>{let U=X.pop(),G=U.isGroup?U.children:[U],N=X[0].count,E=[];for(let q of G){let R=new g0,M=new A,F=new M1,O=new A(1,1,1),k=new GJ(q.geometry,q.material,N);for(let B=0;B<N;B++){if(Y.TRANSLATION)M.fromBufferAttribute(Y.TRANSLATION,B);if(Y.ROTATION)F.fromBufferAttribute(Y.ROTATION,B);if(Y.SCALE)O.fromBufferAttribute(Y.SCALE,B);k.setMatrixAt(B,R.compose(M,F,O))}let _=null;for(let B in Y)if(B==="_COLOR_0"){let C=Y[B];k.instanceColor=new h9(C.array,C.itemSize,C.normalized)}else if(B!=="TRANSLATION"&&B!=="ROTATION"&&B!=="SCALE"){if(_===null){let P=k.geometry;_=new L1,_.name=P.name;for(let L in P.attributes)_.setAttribute(L,P.attributes[L]);for(let L in P.morphAttributes)_.morphAttributes[L]=P.morphAttributes[L];if(P.index!==null)_.setIndex(P.index);_.morphTargetsRelative=P.morphTargetsRelative;for(let L of P.groups)_.addGroup(L.start,L.count,L.materialIndex);if(P.boundingBox!==null)_.boundingBox=P.boundingBox.clone();if(P.boundingSphere!==null)_.boundingSphere=P.boundingSphere.clone();_.drawRange.start=P.drawRange.start,_.drawRange.count=P.drawRange.count,_.userData=Object.assign({},P.userData),k.geometry=_}let C=Y[B];_.setAttribute(B,new h9(C.array,C.itemSize,C.normalized))}E1.prototype.copy.call(k,q),this.parser.assignFinalMaterial(k),E.push(k)}if(U.isGroup)return U.clear(),U.add(...E),U;return E[0]})}}var EY="glTF",K5=12,dK={JSON:1313821514,BIN:5130562};class NY{constructor(J){this.name=o0.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,K5),W=new TextDecoder;if(this.header={magic:W.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==EY)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let $=this.header.length-K5,Z=new DataView(J,K5),H=0;while(H<$){let K=Z.getUint32(H,!0);H+=4;let Y=Z.getUint32(H,!0);if(H+=4,Y===dK.JSON){let X=new Uint8Array(J,K5+H,K);this.content=W.decode(X)}else if(Y===dK.BIN){let X=K5+H;this.body=J.slice(X,X+K)}H+=K}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class qY{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=o0.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let W=this.json,$=this.dracoLoader,Z=J.extensions[this.name].bufferView,H=J.extensions[this.name].attributes,K={},Y={},X={};for(let U in H){let G=Y$[U]||U.toLowerCase();K[G]=H[U]}for(let U in J.attributes){let G=Y$[U]||U.toLowerCase();if(H[U]!==void 0){let N=W.accessors[J.attributes[U]],E=N7[N.componentType];X[G]=E.name,Y[G]=N.normalized===!0}}return Q.getDependency("bufferView",Z).then(function(U){return new Promise(function(G,N){$.decodeDracoFile(U,function(E){for(let q in E.attributes){let R=E.attributes[q],M=Y[q];if(M!==void 0)R.normalized=M}G(E)},K,X,D6,N)})})}}class FY{constructor(){this.name=o0.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);if(Q.rotation!==void 0){let W=Math.cos(J.rotation),$=Math.sin(J.rotation);J.matrix.set(J.repeat.x*W,J.repeat.y*$,J.offset.x,-J.repeat.x*$,J.repeat.y*W,J.offset.y,0,0,1),J.matrixAutoUpdate=!1}return J.needsUpdate=!0,J}}class RY{constructor(){this.name=o0.KHR_MESH_QUANTIZATION}}class G$ extends V9{constructor(J,Q,W,$){super(J,Q,W,$)}copySampleValue_(J){let Q=this.resultBuffer,W=this.sampleValues,$=this.valueSize,Z=J*$*3+$;for(let H=0;H!==$;H++)Q[H]=W[Z+H];return Q}interpolate_(J,Q,W,$){let Z=this.resultBuffer,H=this.sampleValues,K=this.valueSize,Y=K*2,X=K*3,U=$-Q,G=(W-Q)/U,N=G*G,E=N*G,q=J*X,R=q-X,M=-2*E+3*N,F=E-N,O=1-M,k=F-N+G;for(let _=0;_!==K;_++){let B=H[R+_+K],C=H[R+_+Y]*U,P=H[q+_+K],L=H[q+_]*U;Z[_]=O*B+k*C+M*P+F*L}return Z}}var nq=new M1;class OY extends G${interpolate_(J,Q,W,$){let Z=super.interpolate_(J,Q,W,$);return nq.fromArray(Z).normalize().toArray(Z),Z}}var h6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},N7={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},uK={9728:d6,9729:Q6,9984:o5,9985:a8,9986:K8,9987:u6},cK={33071:o8,33648:i5,10497:i8},$$={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Y$={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},c9={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sq={CUBICSPLINE:void 0,LINEAR:WJ,STEP:EW},Z$={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iq(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new x9({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:v9});return J.DefaultMaterial}function R8(J,Q,W){for(let $ in W.extensions)if(J[$]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[$]=W.extensions[$]}function Z9(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function oq(J,Q,W){let $=!1,Z=!1,H=!1;for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if(N.POSITION!==void 0)$=!0;if(N.NORMAL!==void 0)Z=!0;if(N.COLOR_0!==void 0)H=!0;if($&&Z&&H)break}if(!$&&!Z&&!H)return Promise.resolve(J);let K=[],Y=[],X=[];for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if($){let E=N.POSITION!==void 0?W.getDependency("accessor",N.POSITION):J.attributes.position;K.push(E)}if(Z){let E=N.NORMAL!==void 0?W.getDependency("accessor",N.NORMAL):J.attributes.normal;Y.push(E)}if(H){let E=N.COLOR_0!==void 0?W.getDependency("accessor",N.COLOR_0):J.attributes.color;X.push(E)}}return Promise.all([Promise.all(K),Promise.all(Y),Promise.all(X)]).then(function(U){let G=U[0],N=U[1],E=U[2];if($)J.morphAttributes.position=G;if(Z)J.morphAttributes.normal=N;if(H)J.morphAttributes.color=E;return J.morphTargetsRelative=!0,J})}function aq(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let W=0,$=Q.weights.length;W<$;W++)J.morphTargetInfluences[W]=Q.weights[W];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let W=Q.extras.targetNames;if(J.morphTargetInfluences.length===W.length){J.morphTargetDictionary={};for(let $=0,Z=W.length;$<Z;$++)J.morphTargetDictionary[W[$]]=$}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function rq(J){let Q,W=J.extensions&&J.extensions[o0.KHR_DRACO_MESH_COMPRESSION];if(W)Q="draco:"+W.bufferView+":"+W.indices+":"+H$(W.attributes);else Q=J.indices+":"+H$(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let $=0,Z=J.targets.length;$<Z;$++)Q+=":"+H$(J.targets[$]);return Q}function H$(J){let Q="",W=Object.keys(J).sort();for(let $=0,Z=W.length;$<Z;$++)Q+=W[$]+":"+J[W[$]]+";";return Q}function X$(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tq(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var eq=new g0;class MY{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new cq,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let W=!1,$=-1,Z=!1,H=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let K=navigator.userAgent;W=/^((?!chrome|android).)*safari/i.test(K)===!0;let Y=K.match(/Version\/(\d+)/);$=W&&Y?parseInt(Y[1],10):-1,Z=K.indexOf("Firefox")>-1,H=Z?K.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||W&&$<17||Z&&H<98)this.textureLoader=new H7(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new zJ(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new e7(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let W=this,$=this.json,Z=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(H){return H._markDefs&&H._markDefs()}),Promise.all(this._invokeAll(function(H){return H.beforeRoot&&H.beforeRoot()})).then(function(){return Promise.all([W.getDependencies("scene"),W.getDependencies("animation"),W.getDependencies("camera")])}).then(function(H){let K={scene:H[0][$.scene||0],scenes:H[0],animations:H[1],cameras:H[2],asset:$.asset,parser:W,userData:{}};return R8(Z,K,$),Z9(K,$),Promise.all(W._invokeAll(function(Y){return Y.afterRoot&&Y.afterRoot(K)})).then(function(){for(let Y of K.scenes)Y.updateMatrixWorld();J(K)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],W=this.json.meshes||[];for(let $=0,Z=Q.length;$<Z;$++){let H=Q[$].joints;for(let K=0,Y=H.length;K<Y;K++)J[H[K]].isBone=!0}for(let $=0,Z=J.length;$<Z;$++){let H=J[$];if(H.mesh!==void 0){if(this._addNodeRef(this.meshCache,H.mesh),H.skin!==void 0)W[H.mesh].isSkinnedMesh=!0}if(H.camera!==void 0)this._addNodeRef(this.cameraCache,H.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,W){if(J.refs[Q]<=1)return W;let $=W.clone(),Z=(H,K)=>{let Y=this.associations.get(H);if(Y!=null)this.associations.set(K,Y);for(let[X,U]of H.children.entries())Z(U,K.children[X])};return Z(W,$),$.name+="_instance_"+J.uses[Q]++,$}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let W=0;W<Q.length;W++){let $=J(Q[W]);if($)return $}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let W=[];for(let $=0;$<Q.length;$++){let Z=J(Q[$]);if(Z)W.push(Z)}return W}getDependency(J,Q){let W=J+":"+Q,$=this.cache.get(W);if(!$){switch(J){case"scene":$=this.loadScene(Q);break;case"node":$=this._invokeOne(function(Z){return Z.loadNode&&Z.loadNode(Q)});break;case"mesh":$=this._invokeOne(function(Z){return Z.loadMesh&&Z.loadMesh(Q)});break;case"accessor":$=this.loadAccessor(Q);break;case"bufferView":$=this._invokeOne(function(Z){return Z.loadBufferView&&Z.loadBufferView(Q)});break;case"buffer":$=this.loadBuffer(Q);break;case"material":$=this._invokeOne(function(Z){return Z.loadMaterial&&Z.loadMaterial(Q)});break;case"texture":$=this._invokeOne(function(Z){return Z.loadTexture&&Z.loadTexture(Q)});break;case"skin":$=this.loadSkin(Q);break;case"animation":$=this._invokeOne(function(Z){return Z.loadAnimation&&Z.loadAnimation(Q)});break;case"camera":$=this.loadCamera(Q);break;default:if($=this._invokeOne(function(Z){return Z!=this&&Z.getDependency&&Z.getDependency(J,Q)}),!$)throw Error("Unknown type: "+J);break}this.cache.add(W,$)}return $}getDependencies(J){let Q=this.cache.get(J);if(!Q){let W=this,$=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all($.map(function(Z,H){return W.getDependency(J,H)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],W=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[o0.KHR_BINARY_GLTF].body);let $=this.options;return new Promise(function(Z,H){W.load(d9.resolveURL(Q.uri,$.path),Z,void 0,function(){H(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function(W){let $=Q.byteLength||0,Z=Q.byteOffset||0;return W.slice(Z,Z+$)})}loadAccessor(J){let Q=this,W=this.json,$=this.json.accessors[J];if($.bufferView===void 0&&$.sparse===void 0){let H=$$[$.type],K=N7[$.componentType],Y=$.normalized===!0,X=new K($.count*H);return Promise.resolve(new d1(X,H,Y))}let Z=[];if($.bufferView!==void 0)Z.push(this.getDependency("bufferView",$.bufferView));else Z.push(null);if($.sparse!==void 0)Z.push(this.getDependency("bufferView",$.sparse.indices.bufferView)),Z.push(this.getDependency("bufferView",$.sparse.values.bufferView));return Promise.all(Z).then(function(H){let K=H[0],Y=$$[$.type],X=N7[$.componentType],U=X.BYTES_PER_ELEMENT,G=U*Y,N=$.byteOffset||0,E=$.bufferView!==void 0?W.bufferViews[$.bufferView].byteStride:void 0,q=$.normalized===!0,R,M;if(E&&E!==G){let F=Math.floor(N/E),O="InterleavedBuffer:"+$.bufferView+":"+$.componentType+":"+F+":"+$.count,k=Q.cache.get(O);if(!k)R=new X(K,F*E,$.count*E/U),k=new e8(R,E/U),Q.cache.add(O,k);M=new j9(k,Y,N%E/U,q)}else{if(K===null)R=new X($.count*Y);else R=new X(K,N,$.count*Y);M=new d1(R,Y,q)}if($.sparse!==void 0){let F=$$.SCALAR,O=N7[$.sparse.indices.componentType],k=$.sparse.indices.byteOffset||0,_=$.sparse.values.byteOffset||0,B=new O(H[1],k,$.sparse.count*F),C=new X(H[2],_,$.sparse.count*Y);if(K!==null)M=new d1(M.array.slice(),M.itemSize,M.normalized);M.normalized=!1;for(let P=0,L=B.length;P<L;P++){let z=B[P];if(M.setX(z,C[P*Y]),Y>=2)M.setY(z,C[P*Y+1]);if(Y>=3)M.setZ(z,C[P*Y+2]);if(Y>=4)M.setW(z,C[P*Y+3]);if(Y>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=q}return M})}loadTexture(J){let Q=this.json,W=this.options,Z=Q.textures[J].source,H=Q.images[Z],K=this.textureLoader;if(H.uri){let Y=W.manager.getHandler(H.uri);if(Y!==null)K=Y}return this.loadTextureImage(J,Z,K)}loadTextureImage(J,Q,W){let $=this,Z=this.json,H=Z.textures[J],K=Z.images[Q],Y=(K.uri||K.bufferView)+":"+H.sampler;if(this.textureCache[Y])return this.textureCache[Y];let X=this.loadImageSource(Q,W).then(function(U){if(U.flipY=!1,U.name=H.name||K.name||"",U.name===""&&typeof K.uri==="string"&&K.uri.startsWith("data:image/")===!1)U.name=K.uri;let N=(Z.samplers||{})[H.sampler]||{};return U.magFilter=uK[N.magFilter]||Q6,U.minFilter=uK[N.minFilter]||u6,U.wrapS=cK[N.wrapS]||i8,U.wrapT=cK[N.wrapT]||i8,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==d6&&U.minFilter!==Q6,$.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[Y]=X,X}loadImageSource(J,Q){let W=this,$=this.json,Z=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((N)=>N.clone());let H=$.images[J],K=self.URL||self.webkitURL,Y=H.uri||"",X=!1,U;if(Q.isKTX2Loader===!0&&H.bufferView!==void 0)U=W.getDependency("bufferView",H.bufferView).then(function(N){return new Promise(function(E,q){Q.parse(N,E,q)})});else{if(H.bufferView!==void 0)Y=W.getDependency("bufferView",H.bufferView).then(function(N){X=!0;let E=new Blob([N],{type:H.mimeType});return Y=K.createObjectURL(E),Y});else if(H.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");U=Promise.resolve(Y).then(function(N){return new Promise(function(E,q){let R=E;if(Q.isImageBitmapLoader===!0)R=function(M){let F=new D1(M);F.needsUpdate=!0,E(F)};Q.load(d9.resolveURL(N,Z.path),R,void 0,q)})})}let G=U.then(function(N){if(X===!0)K.revokeObjectURL(Y);return Z9(N,H),N.userData.mimeType=H.mimeType||tq(H.uri),N}).catch(function(N){throw console.error("THREE.GLTFLoader: Couldn't load texture",Y),N});return this.sourceCache[J]=G,G}assignTexture(J,Q,W,$){let Z=this;return this.getDependency("texture",W.index).then(function(H){if(!H)return null;if(W.texCoord!==void 0&&W.texCoord>0)H=H.clone(),H.channel=W.texCoord;if(Z.extensions[o0.KHR_TEXTURE_TRANSFORM]){let K=W.extensions!==void 0?W.extensions[o0.KHR_TEXTURE_TRANSFORM]:void 0;if(K){let Y=Z.associations.get(H);H=Z.extensions[o0.KHR_TEXTURE_TRANSFORM].extendTexture(H,K),Z.associations.set(H,Y)}}if($!==void 0)H.colorSpace=$;return J[Q]=H,H})}assignFinalMaterial(J){let{geometry:Q,material:W}=J,$=Q.attributes.tangent===void 0,Z=Q.attributes.color!==void 0,H=Q.attributes.normal===void 0;if(J.isPoints){let K="PointsMaterial:"+W.uuid,Y=this.cache.get(K);if(!Y)Y=new a7,F6.prototype.copy.call(Y,W),Y.color.copy(W.color),Y.map=W.map,Y.sizeAttenuation=!1,this.cache.add(K,Y);W=Y}else if(J.isLine){let K="LineBasicMaterial:"+W.uuid,Y=this.cache.get(K);if(!Y)Y=new E8,F6.prototype.copy.call(Y,W),Y.color.copy(W.color),Y.map=W.map,this.cache.add(K,Y);W=Y}if($||Z||H){let K="ClonedMaterial:"+W.uuid+":";if($)K+="derivative-tangents:";if(Z)K+="vertex-colors:";if(H)K+="flat-shading:";let Y=this.cache.get(K);if(!Y){if(Y=W.clone(),Z)Y.vertexColors=!0;if(H)Y.flatShading=!0;if($){if(Y.normalScale)Y.normalScale.y*=-1;if(Y.clearcoatNormalScale)Y.clearcoatNormalScale.y*=-1}this.cache.add(K,Y),this.associations.set(Y,this.associations.get(W))}W=Y}J.material=W}getMaterialType(){return x9}loadMaterial(J){let Q=this,W=this.json,$=this.extensions,Z=W.materials[J],H,K={},Y=Z.extensions||{},X=[];if(Y[o0.KHR_MATERIALS_UNLIT]){let G=$[o0.KHR_MATERIALS_UNLIT];H=G.getMaterialType(),X.push(G.extendParams(K,Z,Q))}else{let G=Z.pbrMetallicRoughness||{};if(K.color=new S0(1,1,1),K.opacity=1,Array.isArray(G.baseColorFactor)){let N=G.baseColorFactor;K.color.setRGB(N[0],N[1],N[2],D6),K.opacity=N[3]}if(G.baseColorTexture!==void 0)X.push(Q.assignTexture(K,"map",G.baseColorTexture,Y6));if(K.metalness=G.metallicFactor!==void 0?G.metallicFactor:1,K.roughness=G.roughnessFactor!==void 0?G.roughnessFactor:1,G.metallicRoughnessTexture!==void 0)X.push(Q.assignTexture(K,"metalnessMap",G.metallicRoughnessTexture)),X.push(Q.assignTexture(K,"roughnessMap",G.metallicRoughnessTexture));H=this._invokeOne(function(N){return N.getMaterialType&&N.getMaterialType(J)}),X.push(Promise.all(this._invokeAll(function(N){return N.extendMaterialParams&&N.extendMaterialParams(J,K)})))}if(Z.doubleSided===!0)K.side=h1;let U=Z.alphaMode||Z$.OPAQUE;if(U===Z$.BLEND)K.transparent=!0,K.depthWrite=!1;else if(K.transparent=!1,U===Z$.MASK)K.alphaTest=Z.alphaCutoff!==void 0?Z.alphaCutoff:0.5;if(Z.normalTexture!==void 0&&H!==R6){if(X.push(Q.assignTexture(K,"normalMap",Z.normalTexture)),K.normalScale=new L0(1,1),Z.normalTexture.scale!==void 0){let G=Z.normalTexture.scale;K.normalScale.set(G,G)}}if(Z.occlusionTexture!==void 0&&H!==R6){if(X.push(Q.assignTexture(K,"aoMap",Z.occlusionTexture)),Z.occlusionTexture.strength!==void 0)K.aoMapIntensity=Z.occlusionTexture.strength}if(Z.emissiveFactor!==void 0&&H!==R6){let G=Z.emissiveFactor;K.emissive=new S0().setRGB(G[0],G[1],G[2],D6)}if(Z.emissiveTexture!==void 0&&H!==R6)X.push(Q.assignTexture(K,"emissiveMap",Z.emissiveTexture,Y6));return Promise.all(X).then(function(){let G=new H(K);if(Z.name)G.name=Z.name;if(Z9(G,Z),Q.associations.set(G,{materials:J}),Z.extensions)R8($,G,Z);return G})}createUniqueName(J){let Q=Q1.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,W=this.extensions,$=this.primitiveCache;function Z(K){return W[o0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(K,Q).then(function(Y){return nK(Y,K,Q)})}let H=[];for(let K=0,Y=J.length;K<Y;K++){let X=J[K],U=rq(X),G=$[U];if(G)H.push(G.promise);else{let N;if(X.extensions&&X.extensions[o0.KHR_DRACO_MESH_COMPRESSION])N=Z(X);else N=nK(new L1,X,Q);if(X.mode===h6.TRIANGLE_STRIP)N=N.then((E)=>W$(E,l7));else if(X.mode===h6.TRIANGLE_FAN)N=N.then((E)=>W$(E,t8));$[U]={primitive:X,promise:N},H.push(N)}}return Promise.all(H)}loadMesh(J){let Q=this,W=this.json,$=this.extensions,Z=W.meshes[J],H=Z.primitives,K=[];for(let Y=0,X=H.length;Y<X;Y++){let U=H[Y].material===void 0?iq(this.cache):this.getDependency("material",H[Y].material);K.push(U)}return K.push(Q.loadGeometries(H)),Promise.all(K).then(async function(Y){let X=Y.slice(0,Y.length-1),U=Y[Y.length-1],G=[];for(let E=0,q=U.length;E<q;E++){let R=U[E],M=H[E],F,O=X[E];if(M.mode===h6.TRIANGLES||M.mode===h6.TRIANGLE_STRIP||M.mode===h6.TRIANGLE_FAN||M.mode===void 0){let k=Z.isSkinnedMesh===!0,_=R.hasAttribute("skinIndex")&&R.hasAttribute("skinWeight");if(k&&_===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(F=k&&_?new UJ(R,O):new w1(R,O),F.isSkinnedMesh===!0)F.normalizeSkinWeights()}else if(M.mode===h6.LINES)F=new Q7(R,O);else if(M.mode===h6.LINE_STRIP)F=new J7(R,O);else if(M.mode===h6.LINE_LOOP)F=new NJ(R,O);else if(M.mode===h6.POINTS)F=new qJ(R,O);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);if(Object.keys(F.geometry.morphAttributes).length>0)aq(F,Z);if(F.name=Q.createUniqueName(Z.name||"mesh_"+J),Z9(F,Z),M.extensions)R8($,F,M);Q.assignFinalMaterial(F),G.push(F)}for(let E=0,q=G.length;E<q;E++)Q.associations.set(G[E],{meshes:J,primitives:E});if(G.length===1){if(Z.extensions)R8($,G[0],Z);return G[0]}let N=new H6;if(Z.extensions)R8($,N,Z);Q.associations.set(N,{meshes:J});for(let E=0,q=G.length;E<q;E++)N.add(G[E]);return N})}loadCamera(J){let Q,W=this.json.cameras[J],$=W[W.type];if(!$){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(W.type==="perspective")Q=new l1(X6.radToDeg($.yfov),$.aspectRatio||1,$.znear||1,$.zfar||2000000);else if(W.type==="orthographic")Q=new X7(-$.xmag,$.xmag,$.ymag,-$.ymag,$.znear,$.zfar);if(W.name)Q.name=this.createUniqueName(W.name);return Z9(Q,W),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],W=[];for(let $=0,Z=Q.joints.length;$<Z;$++)W.push(this._loadNodeShallow(Q.joints[$]));if(Q.inverseBindMatrices!==void 0)W.push(this.getDependency("accessor",Q.inverseBindMatrices));else W.push(null);return Promise.all(W).then(function($){let Z=$.pop(),H=$,K=[],Y=[];for(let X=0,U=H.length;X<U;X++){let G=H[X];if(G){K.push(G);let N=new g0;if(Z!==null)N.fromArray(Z.array,X*16);Y.push(N)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[X])}return new o7(K,Y)})}loadAnimation(J){let Q=this.json,W=this,$=Q.animations[J],Z=$.name?$.name:"animation_"+J,H=[],K=[],Y=[],X=[],U=[];for(let G=0,N=$.channels.length;G<N;G++){let E=$.channels[G],q=$.samplers[E.sampler],R=E.target,M=R.node,F=$.parameters!==void 0?$.parameters[q.input]:q.input,O=$.parameters!==void 0?$.parameters[q.output]:q.output;if(R.node===void 0)continue;H.push(this.getDependency("node",M)),K.push(this.getDependency("accessor",F)),Y.push(this.getDependency("accessor",O)),X.push(q),U.push(R)}return Promise.all([Promise.all(H),Promise.all(K),Promise.all(Y),Promise.all(X),Promise.all(U)]).then(function(G){let N=G[0],E=G[1],q=G[2],R=G[3],M=G[4],F=[];for(let k=0,_=N.length;k<_;k++){let B=N[k],C=E[k],P=q[k],L=R[k],z=M[k];if(B===void 0)continue;if(B.updateMatrix)B.updateMatrix();let h=W._createAnimationTracks(B,C,P,L,z);if(h)for(let p=0;p<h.length;p++)F.push(h[p])}let O=new d8(Z,void 0,F);return Z9(O,$),O})}createNodeMesh(J){let Q=this.json,W=this,$=Q.nodes[J];if($.mesh===void 0)return null;return W.getDependency("mesh",$.mesh).then(function(Z){let H=W._getNodeRef(W.meshCache,$.mesh,Z);if($.weights!==void 0)H.traverse(function(K){if(!K.isMesh)return;for(let Y=0,X=$.weights.length;Y<X;Y++)K.morphTargetInfluences[Y]=$.weights[Y]});return H})}loadNode(J){let Q=this.json,W=this,$=Q.nodes[J],Z=W._loadNodeShallow(J),H=[],K=$.children||[];for(let X=0,U=K.length;X<U;X++)H.push(W.getDependency("node",K[X]));let Y=$.skin===void 0?Promise.resolve(null):W.getDependency("skin",$.skin);return Promise.all([Z,Promise.all(H),Y]).then(function(X){let U=X[0],G=X[1],N=X[2];if(N!==null)U.traverse(function(E){if(!E.isSkinnedMesh)return;E.bind(N,eq)});for(let E=0,q=G.length;E<q;E++)U.add(G[E]);if(U.userData.pivot!==void 0&&G.length>0){let E=U.userData.pivot,q=G[0];U.pivot=new A().fromArray(E),U.position.x-=E[0],U.position.y-=E[1],U.position.z-=E[2],q.position.set(0,0,0),delete U.userData.pivot}return U})}_loadNodeShallow(J){let Q=this.json,W=this.extensions,$=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let Z=Q.nodes[J],H=Z.name?$.createUniqueName(Z.name):"",K=[],Y=$._invokeOne(function(X){return X.createNodeMesh&&X.createNodeMesh(J)});if(Y)K.push(Y);if(Z.camera!==void 0)K.push($.getDependency("camera",Z.camera).then(function(X){return $._getNodeRef($.cameraCache,Z.camera,X)}));return $._invokeAll(function(X){return X.createNodeAttachment&&X.createNodeAttachment(J)}).forEach(function(X){K.push(X)}),this.nodeCache[J]=Promise.all(K).then(function(X){let U;if(Z.isBone===!0)U=new s7;else if(X.length>1)U=new H6;else if(X.length===1)U=X[0];else U=new E1;if(U!==X[0])for(let G=0,N=X.length;G<N;G++)U.add(X[G]);if(Z.name)U.userData.name=Z.name,U.name=H;if(Z9(U,Z),Z.extensions)R8(W,U,Z);if(Z.matrix!==void 0){let G=new g0;G.fromArray(Z.matrix),U.applyMatrix4(G)}else{if(Z.translation!==void 0)U.position.fromArray(Z.translation);if(Z.rotation!==void 0)U.quaternion.fromArray(Z.rotation);if(Z.scale!==void 0)U.scale.fromArray(Z.scale)}if(!$.associations.has(U))$.associations.set(U,{});else if(Z.mesh!==void 0&&$.meshCache.refs[Z.mesh]>1){let G=$.associations.get(U);$.associations.set(U,{...G})}return $.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,W=this.json.scenes[J],$=this,Z=new H6;if(W.name)Z.name=$.createUniqueName(W.name);if(Z9(Z,W),W.extensions)R8(Q,Z,W);let H=W.nodes||[],K=[];for(let Y=0,X=H.length;Y<X;Y++)K.push($.getDependency("node",H[Y]));return Promise.all(K).then(function(Y){for(let U=0,G=Y.length;U<G;U++){let N=Y[U];if(N.parent!==null)Z.add(lK(N));else Z.add(N)}let X=(U)=>{let G=new Map;for(let[N,E]of $.associations)if(N instanceof F6||N instanceof D1)G.set(N,E);return U.traverse((N)=>{let E=$.associations.get(N);if(E!=null)G.set(N,E)}),G};return $.associations=X(Z),Z})}_createAnimationTracks(J,Q,W,$,Z){let H=[],K=J.name?J.name:J.uuid,Y=[];function X(E){if(E.morphTargetInfluences)Y.push(E.name?E.name:E.uuid)}if(c9[Z.path]===c9.weights){if(X(J),J.isGroup)J.children.forEach(X)}else Y.push(K);let U;switch(c9[Z.path]){case c9.weights:U=p9;break;case c9.rotation:U=l9;break;case c9.translation:case c9.scale:U=F8;break;default:switch(W.itemSize){case 1:U=p9;break;case 2:case 3:default:U=F8;break}break}let G=$.interpolation!==void 0?sq[$.interpolation]:WJ,N=this._getArrayFromAccessor(W);for(let E=0,q=Y.length;E<q;E++){let R=new U(Y[E]+"."+c9[Z.path],Q.array,N,G);if($.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(R);H.push(R)}return H}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let W=X$(Q.constructor),$=new Float32Array(Q.length);for(let Z=0,H=Q.length;Z<H;Z++)$[Z]=Q[Z]*W;Q=$}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function(W){return new(this instanceof l9?OY:G$)(this.times,this.values,this.getValueSize()/3,W)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function J3(J,Q,W){let $=Q.attributes,Z=new q6;if($.POSITION!==void 0){let Y=W.json.accessors[$.POSITION],X=Y.min,U=Y.max;if(X!==void 0&&U!==void 0){if(Z.set(new A(X[0],X[1],X[2]),new A(U[0],U[1],U[2])),Y.normalized){let G=X$(N7[Y.componentType]);Z.min.multiplyScalar(G),Z.max.multiplyScalar(G)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let H=Q.targets;if(H!==void 0){let Y=new A,X=new A;for(let U=0,G=H.length;U<G;U++){let N=H[U];if(N.POSITION!==void 0){let E=W.json.accessors[N.POSITION],q=E.min,R=E.max;if(q!==void 0&&R!==void 0){if(X.setX(Math.max(Math.abs(q[0]),Math.abs(R[0]))),X.setY(Math.max(Math.abs(q[1]),Math.abs(R[1]))),X.setZ(Math.max(Math.abs(q[2]),Math.abs(R[2]))),E.normalized){let M=X$(N7[E.componentType]);X.multiplyScalar(M)}Y.max(X)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}Z.expandByVector(Y)}J.boundingBox=Z;let K=new B6;Z.getCenter(K.center),K.radius=Z.min.distanceTo(Z.max)/2,J.boundingSphere=K}function nK(J,Q,W){let $=Q.attributes,Z=[];function H(K,Y){return W.getDependency("accessor",K).then(function(X){J.setAttribute(Y,X)})}for(let K in $){let Y=Y$[K]||K.toLowerCase();if(Y in J.attributes)continue;Z.push(H($[K],Y))}if(Q.indices!==void 0&&!J.index){let K=W.getDependency("accessor",Q.indices).then(function(Y){J.setIndex(Y)});Z.push(K)}if(s0.workingColorSpace!==D6&&"COLOR_0"in $)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${s0.workingColorSpace}" not supported.`);return Z9(J,Q),J3(J,Q,W),Promise.all(Z).then(function(){return Q.targets!==void 0?oq(J,Q.targets,W):J})}class E${constructor({assets:J={},width:Q=360,height:W=480}={}){if(this.canvas=document.createElement("canvas"),this.canvas.width=Q,this.canvas.height=W,this.gl=this.canvas.getContext("webgl",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),!this.gl)throw Error("WebGL unavailable for facial animation");this.assets=J,this.active=null,this.last=null,this.blinkAt=1.5,this.blinkStart=-100,this.values={brow:0,smile:0,mouth:0,tongue:0,grimace:0,gx:0,gy:0},this.ready=this.initialize()}async initialize(){let J=this.gl,Q="attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}",W=`precision highp float;varying vec2 uv;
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
    }`,$=(X,U)=>{let G=J.createShader(X);if(J.shaderSource(G,U),J.compileShader(G),!J.getShaderParameter(G,J.COMPILE_STATUS))throw Error(J.getShaderInfoLog(G));return G},Z=J.createProgram();if(J.attachShader(Z,$(J.VERTEX_SHADER,"attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}")),J.attachShader(Z,$(J.FRAGMENT_SHADER,`precision highp float;varying vec2 uv;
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
    }`)),J.linkProgram(Z),!J.getProgramParameter(Z,J.LINK_STATUS))throw Error(J.getProgramInfoLog(Z));J.useProgram(Z),this.program=Z;let H=J.createBuffer();J.bindBuffer(J.ARRAY_BUFFER,H),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),J.STATIC_DRAW);let K=J.getAttribLocation(Z,"a");J.enableVertexAttribArray(K),J.vertexAttribPointer(K,2,J.FLOAT,!1,0,0),this.u={};for(let X of["gaze","blink","wink","lipbite","brow","smile","mouth","tongue","grimace"])this.u[X]=J.getUniformLocation(Z,X);return await Promise.all([["neutral","neutral"],["blink","closed"],["curious","curious"],["open","openMouth"],["tongue","tongueFace"],["sour","sourFace"]].map(async([X,U],G)=>{let N=new Image;N.src=this.assets[X]??`spatial/faces/${X}.png`,await N.decode();let E=J.createTexture();J.activeTexture(J.TEXTURE0+G),J.bindTexture(J.TEXTURE_2D,E),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MAG_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE),J.texImage2D(J.TEXTURE_2D,0,J.RGBA,J.RGBA,J.UNSIGNED_BYTE,N),J.uniform1i(J.getUniformLocation(Z,U),G)})),this.loaded=!0,this}express(J,Q,W=3){this.active={name:J,start:Q,duration:W}}step({time:J=0,emotion:Q=null,pointer:W=[0,0],paused:$=!1,reduced:Z=!1,force:H=null,sleeping:K=!1}={}){if(!this.loaded)return;if(Q!==this.lastEmotion)if(this.lastEmotion=Q,Q)this.express(Q,J,4);else this.active=null;let Y=H??this.active;if(Y&&J-Y.start>Y.duration){if(!H)this.active=null;Y=null}let X=this.last===null?0.03333333333333333:Math.max(0,Math.min(0.06,J-this.last));this.last=J;let U=Y?Math.max(0,J-Y.start):0,G=Y?.name??"rest",N=Y?.duration??1/0,E=(B)=>{return B=Math.max(0,Math.min(1,B)),B*B*(3-2*B)},q=Y?E(U/0.17)*E((N-U)/0.23):0,R={brow:0,smile:0,mouth:0,tongue:0,grimace:0};if(["curious","unsure","thinking","think","connecting"].includes(G))R.brow=G==="curious"?1:0.45;if(["amused","happy","acknowledging","smile"].includes(G))R.smile=1;if(["warm","welcome"].includes(G))R.smile=0.55,R.brow=0.08;if(G==="lipbite")R.mouth=0.035,R.grimace=0.06;if(G==="squint")R.brow=0.3;if(G==="smirk")R.smile=0.65,R.brow=0.8;if(G==="wink")R.smile=0.6,R.brow=0.3;if(G==="focused")R.brow=0.15;if(G==="pondering")R.brow=0.42,R.mouth=0.08;if(G==="relieved")R.smile=0.36,R.brow=0.1;if(G==="skeptical")R.brow=0.72,R.smile=0.08;if(G==="startled")R.brow=0.32,R.mouth=0.55;if(G==="yawn")R.mouth=0.75;if(G==="laugh")R.smile=0.85,R.mouth=0.25+0.18*Math.pow(Math.sin(U*7),2);if(["attention","listening","inviting"].includes(G))R.brow=0.15,R.smile=0.15;if(G==="parted")R.mouth=0.38;if(G==="open")R.mouth=1;if(["speech","conversation","talking"].includes(G)){let B=[0.08,0.38,0.8,0.17,0.6,0.12,0.28,0.9,0.3,0.06,0.64,0.2],C=U*6%B.length,P=Math.floor(C),L=E(C-P);R.mouth=B[P]*(1-L)+B[(P+1)%B.length]*L}if(G==="tonguetip")R.tongue=0.38;if(G==="tongue")R.tongue=1;if(["sour","annoyed"].includes(G))R.grimace=1;if(G==="disagree")R.brow=0.32,R.grimace=0.3;let M=$?0:1-Math.exp(-X*17);for(let B of["brow","smile","mouth","tongue","grimace"])this.values[B]+=(R[B]*q-this.values[B])*M;if(this.values.gx+=(Math.max(-1,Math.min(1,W[0]??0))*4.5-this.values.gx)*M,this.values.gy+=(Math.max(-1,Math.min(1,W[1]??0))*2.8-this.values.gy)*M,J>=this.blinkAt)this.blinkStart=J,this.blinkAt=J+3.1+Math.random()*4;let F=(J-this.blinkStart)/0.27,O=F<0||F>1?0:F<0.35?E(F/0.35):1-E((F-0.35)/0.65),k=this.gl;k.useProgram(this.program),k.viewport(0,0,this.canvas.width,this.canvas.height),k.uniform2f(this.u.gaze,this.values.gx,this.values.gy);let _=["relieved","softblink"].includes(G)?Math.sin(Math.min(1,U/1.1)*Math.PI)*0.8:G==="yawn"?q*0.65:G==="drowsy"?q*0.45:G==="squint"?q*0.35:0;if(k.uniform1f(this.u.blink,K?1:Z?0:Math.max(_,O)),this.u.wink!==void 0)k.uniform1f(this.u.wink,G==="wink"?Math.sin(Math.min(1,U/0.8)*Math.PI)*q:0);for(let B of["brow","smile","mouth","tongue","grimace"])k.uniform1f(this.u[B],this.values[B]);if(this.u.lipbite!==void 0)k.uniform1f(this.u.lipbite,G==="lipbite"?q:0);return k.drawArrays(k.TRIANGLE_STRIP,0,4),this.state={name:G,blink:O,...this.values},this.state}}async function LY(){this.faceTexture=new W7(this.face.canvas),this.faceTexture.flipY=!1,this.faceTexture.colorSpace=Y6;let J=new Image;J.src=this.face.assets.neutral,await J.decode(),this.referenceTexture=new D1(J),this.referenceTexture.flipY=!1,this.referenceTexture.colorSpace=Y6,this.referenceTexture.needsUpdate=!0;let Q=0;if(this.model.traverse((W)=>{if(W.isBone&&W.name==="head")this.head=W,this.restHeadWorld=W.getWorldQuaternion(new M1);if(!W.isMesh)return;if(!W.geometry.attributes._eira_face)return;Q++;let $=(Z)=>{let H=Z.clone();return H.metalness=0,H.roughness=Math.max(0.65,H.roughness),H.envMapIntensity=0.25,H.onBeforeCompile=(K)=>{K.uniforms.eiraFace={value:this.faceTexture},K.uniforms.eiraReference={value:this.referenceTexture},K.vertexShader=`attribute vec3 _eira_face;varying vec3 vEiraFace;
`+K.vertexShader,K.vertexShader=K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEiraFace=_eira_face;`),K.fragmentShader=`uniform sampler2D eiraFace;uniform sampler2D eiraReference;varying vec3 vEiraFace;
`+K.fragmentShader,K.fragmentShader=K.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            vec3 eiraBefore=texture2D(eiraReference,vEiraFace.xy).rgb;
            vec3 eiraAfter=texture2D(eiraFace,vEiraFace.xy).rgb;
            // Add a lighting-corrected colour difference. A capped ratio cannot
            // erase a nearly black original lip/iris when that pixel becomes skin.
            float eiraBrightness=max(eiraBefore.r,max(eiraBefore.g,eiraBefore.b));
            vec3 eiraGain=mix(vec3(1.),clamp(diffuseColor.rgb/max(eiraBefore,vec3(.025)),vec3(.45),vec3(2.5)),smoothstep(.025,.10,eiraBrightness));
            vec3 eiraChanged=clamp(diffuseColor.rgb+(eiraAfter-eiraBefore)*eiraGain,0.,1.);
            float eiraMask=clamp(vEiraFace.z,0.,1.);
            eiraMask*=step(0.,vEiraFace.x)*step(vEiraFace.x,1.)*step(0.,vEiraFace.y)*step(vEiraFace.y,1.);
            diffuseColor.rgb=mix(diffuseColor.rgb,eiraChanged,eiraMask);`),K.fragmentShader=K.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 eiraPixel=vEiraFace.xy*vec2(720.,960.);
            float eiraFaceMask=smoothstep(230.,246.,eiraPixel.x)*(1.-smoothstep(435.,454.,eiraPixel.x));
            eiraFaceMask*=smoothstep(266.,290.,eiraPixel.y)*(1.-smoothstep(503.,526.,eiraPixel.y));
            eiraFaceMask*=clamp(vEiraFace.z,0.,1.);
            vec3 eiraLit=texture2D(eiraFace,vEiraFace.xy).rgb*clamp(outgoingLight/max(eiraChanged,vec3(.06)),vec3(.32),vec3(1.48));
           outgoingLight=mix(outgoingLight,eiraLit,eiraFaceMask*.85);
            #include <opaque_fragment>`)},H.customProgramCacheKey=()=>"eira-spatial-face-v1",H};W.material=Array.isArray(W.material)?W.material.map($):$(W.material)}),!Q)throw Error("Model missing _EIRA_FACE projection")}var kY={pose:{upperarm_l:[0.2114255001850192,0.7620688384876992,-0.5226590052688141,-0.318398969607461],lowerarm_l:[-0.07539982183036434,-0.019623061846027967,0.09424476552146502,0.9924957066810628],hand_l:[-0.0006732841766279168,0.9728170470707495,-0.010576561357377404,0.23133238397968792],upperarm_r:[0.22137478477390127,-0.7706579523231671,0.5013108140330232,-0.3252183883558635],lowerarm_r:[-0.05945374829941896,0.013706001017095293,-0.08094615999760413,0.9948492947169485],hand_r:[0.016265353941873877,0.973730639400928,-0.00038624826761734956,-0.2271209509213189]},report:{l:{elbowOutBefore:0.031354182104147074,elbowOutAfter:0.008029615070803464,elbowDepthBefore:0.02802888508476637,elbowDepthAfter:-0.00746347327699522,wristError:0.000000006813236842161757},r:{elbowOutBefore:0.03748205479229702,elbowOutAfter:0.011569974060496716,elbowDepthBefore:0.02988936516898883,elbowDepthAfter:-0.004673079541604388,wristError:0.000000019069812531547328}}};var VY=X6.clamp;class N${constructor(){this.root=new H6,this.rig=new H6,this.root.add(this.rig),this.clock=0,this.look=new L0}async load(J){let Q=Uint8Array.fromBase64?Uint8Array.fromBase64(J.glb):Uint8Array.from(atob(J.glb),(G)=>G.charCodeAt(0)),W=new Blob([Q]).stream().pipeThrough(new DecompressionStream("gzip")),$=new Response(W).arrayBuffer().then((G)=>new U$().parseAsync(G,""));this.face=new E$({assets:J});let[Z]=await Promise.all([$,this.face.ready]);this.model=Z.scene,this.rig.add(this.model);let H={};this.model.traverse((G)=>{if(G.isBone)H[G.name]=G;if(G.isSkinnedMesh)G.frustumCulled=!1,G.skeleton.pose(),G.castShadow=!0,G.material.color.multiply(new S0(0.88,0.96,1.11))}),this.model.updateMatrixWorld(!0);let K=new q6().setFromObject(this.model),Y=K.getCenter(new A),X=2/(K.max.y-K.min.y);this.rig.scale.setScalar(X),this.rig.position.set(-Y.x*X,-K.min.y*X,-Y.z*X),this.model.updateWorldMatrix(!0,!0),this.mixer=new _J(this.model),this.clips=new Map(Z.animations.map((G)=>[G.name.replace(/^Desktop_/,""),G]));let U=this.clips.get("CalmIdle");for(let[G,N]of Object.entries(kY.pose)){let E=U.tracks.find((q)=>q.name===G+".quaternion");if(E)for(let q=0;q<E.values.length;q+=4)E.values.set(N,q)}await LY.call(this),this.fingers=Object.values(H).filter((G)=>/^(thumb|index|middle|ring|pinky)_/.test(G.name)).map((G)=>[G,G.quaternion.clone()]),this.bones=H,this.arms=["upperarm_l","upperarm_r","lowerarm_l","lowerarm_r"].map((G)=>({bone:H[G],base:H[G].quaternion.clone()})),this.neck=H.neck_01,this.spine=H.spine_03,this.headBase=this.head.quaternion.clone(),this.spineBase=this.spine.quaternion.clone(),this.ready=!0,this.play("CalmIdle")}play(J){if(!this.ready||this.active===J)return;let Q=this.mixer.clipAction(this.clips.get(J)).reset().setEffectiveWeight(1).play();if(this.action)this.action.fadeOut(0.32),Q.fadeIn(0.32);this.action=Q,this.active=J}say(J="warm",Q=3,W=!0){if(!this.ready)return;this.talkUntil=W?this.clock+Math.min(Q*0.64,3.13):0,this.face.express(J,this.clock,Q),this.nod=this.clock}step(J,Q,W,$){if(!this.ready)return;this.clock+=J;let Z=this.clock,H=this.talkUntil>Z,K=Q==="sit"?H?"Sitting_Talking":"Sitting_Idle":Q==="walk"?"Walking":Q==="watch"?"Look_Around":Z-this.nod<1.6&&Q!=="talk"?"Agree_Gesture":Q==="talk"?"Idle Listening":"CalmIdle";this.play(K),this.arms.forEach((U)=>U.bone.quaternion.copy(U.base)),this.head.quaternion.copy(this.headBase),this.spine.quaternion.copy(this.spineBase),this.mixer.update(J),this.arms.forEach((U)=>U.base.copy(U.bone.quaternion)),this.headBase.copy(this.head.quaternion),this.spineBase.copy(this.spine.quaternion);for(let[U,G]of this.fingers)U.quaternion.copy(G);this.look.lerp(new L0(VY(W,-1,1),VY($,-1,1)),1-Math.exp(-J*5));let{x:Y,y:X}=this.look;if(this.head.quaternion.multiply(new M1().setFromEuler(new K6(X*0.14,Y*0.25,Math.sin(Z*1.1)*0.025))),this.spine.quaternion.multiply(new M1().setFromEuler(new K6(0.012*Math.sin(1.7*Z),0,0))),this.reach){let{target:U,side:G,weight:N}=this.reach,E=this.bones;this.root.updateWorldMatrix(!0,!0),xK(E["upperarm_"+G],E["lowerarm_"+G],E["hand_"+G],U,new A(G==="r"?-0.3:0.3,-1,0),N)}if(Z-(this.faceTime||-1)>0.041666666666666664)this.face.step({time:Z,pointer:[Y,X],force:H?{name:"speech",start:this.nod,duration:this.talkUntil-this.nod}:null}),this.faceTexture.needsUpdate=!0,this.faceTime=Z}}var q7=Math.PI,BY=2*q7,x0=(J,Q=0,W=0,$=0)=>{let Z=new H6;return Z.position.set(Q,W,$),J?.add(Z),Z};function v6(J,Q,W){let $=document.createElement("canvas");$.width=J,$.height=Q,W($.getContext("2d"),J,Q);let Z=new W7($);return Z.colorSpace=Y6,Z.anisotropy=4,Z}var DY=68573,b0=()=>(DY=DY*16807%2147483647)/2147483647;function jJ(J=!1){return v6(1024,256,(Q,W,$)=>{Q.fillStyle=J?"#dd9856":"#905338",Q.fillRect(0,0,W,$);for(let Z=0;Z<2000;Z++){let H=b0()*W*1.6-0.6*W,K=b0()*$;Q.strokeStyle=b0()<0.44?"#ffe9b222":"#33140a2c",Q.lineWidth=0.25+b0()**5*6,Q.beginPath(),Q.moveTo(H,K),Q.bezierCurveTo(H+140,K+6,H+250,K-10,H+b0()*680,K+b0()*7),Q.stroke()}for(let Z=0;Z<30000;Z++)Q.fillStyle=b0()>0.5?"#ffcd812a":"#21091730",Q.fillRect(b0()*W,b0()*$,b0()*5,b0()*2);for(let Z=0;Z<3;Z++){Q.save(),Q.translate(b0()*W,b0()*$),Q.scale(4,1),Q.rotate(b0()*0.18);for(let H=1;H<=9;H++)Q.beginPath(),Q.ellipse(0,0,H*1.8,H,0,0,BY),Q.strokeStyle="#2c110935",Q.lineWidth=0.6,Q.stroke();Q.restore()}})}function zY(){let J=v6(512,256,(Q,W,$)=>{let Z=Q.createLinearGradient(0,0,0,$);for(let[H,K]of[[0,"#86b6ce"],[0.38,"#fee8c9"],[0.47,"#092836"],[0.58,"#6d5851"],[0.82,"#26171d"],[1,"#553c26"]])Z.addColorStop(H,K);Q.fillStyle=Z,Q.fillRect(0,0,W,$);for(let H=0;H<30;H++)Q.fillStyle=["#ffe9a4","#683c25","#0b1922","#9adcec","#fff"][H%5],Q.fillRect(b0()*W,50+b0()*55,2+b0()*26,10+b0()*65)});return J.mapping=s8,J}var c0=(J,Q=0,W=0.62,$=null)=>new x9({color:J,metalness:Q,roughness:W,map:$}),B9=(J)=>new R6({color:J}),z9={gold:c0(16760661,0.72,0.24),brass:c0(11954737,0.68,0.31),rim:c0(16770723,0.67,0.23),iron:c0(2503493,0.54,0.39),black:c0(1054754,0.26,0.56),silver:c0(10928325,0.74,0.29),teal:c0(554870,0.38,0.28),jade:c0(3253911,0.32,0.32),blue:c0(1324104,0.37,0.31),tire:c0(1907750,0.13,0.86),rust:c0(13258800,0.26,0.35),cream:c0(16768419,0.12,0.58),mint:B9(9306078),light:B9(16773047),plank:c0(16777215,0.08,0.56,jJ(!0)),dark:c0(14336186,0.12,0.48,jJ()),deck:c0(10261667,0.2,0.39,jJ()),rope:c0(10054729),wine:c0(5972017,0.16,0.76)},q$=new Map;function Y5(J,Q){if(!q$.has(J))q$.set(J,Q());return q$.get(J)}var U6=(J,Q,W,$=0,Z=0,H=0)=>{let K=new w1(Q,W);return J.add(K),K.position.set($,Z,H),K.castShadow=!W.transparent,K.receiveShadow=!0,K};function a(J,Q,W,$,Z,H,K,Y,X=0){let U=Y5(["b",H,K,Y,X].join(),()=>{let G=X?4:1,N=new S6(H,K,Y,G,G,G);if(!X)return N;X=Math.min(H/2,K/2,Y/2,X);let E=N.attributes.position,q=N.attributes.normal,R=new A,M=new A(H/2-X,K/2-X,Y/2-X),F=M.clone().negate();for(let O=0;O<E.count;O++){R.fromBufferAttribute(E,O);let k=R.clone().clamp(F,M),_=R.sub(k).normalize();k.addScaledVector(_,X),E.setXYZ(O,k.x,k.y,k.z),q.setXYZ(O,_.x,_.y,_.z)}return N});return U6(J,U,Q,W,$,Z)}function A0(J,Q,W,$,Z,H,K,Y="y",X=H,U=24){let G=U6(J,Y5(["c",H,K,X,U].join(),()=>new r7(X,H,K,U)),Q,W,$,Z);if(Y==="z")G.rotation.x=q7/2;if(Y==="x")G.rotation.z=-q7/2;return G}function f6(J,Q,W,$,Z,H,K,Y="z",X=BY){let U=U6(J,Y5(["t",H,K,X].join(),()=>new t7(H,K,10,40,X)),Q,W,$,Z);if(Y==="x")U.rotation.y=q7/2;if(Y==="y")U.rotation.x=q7/2;return U}function S1(J,Q,W,$,Z,H,K=H,Y=H){let X=U6(J,Y5("s",()=>new N8(1,20,14)),Q,W,$,Z);return X.scale.set(H,K,Y),X}function H9(J,Q,W,$,Z,H=10){let K=new A(...W),Y=new A(...$),X=Y.distanceTo(K),U=K.clone().lerp(Y,0.5),G=A0(J,Q,U.x,U.y,U.z,Z,X,"y",Z,H);return G.quaternion.setFromUnitVectors(new A(0,1,0),Y.sub(K).normalize()),G}function K9(J){J.updateWorldMatrix(!0,!0);let Q=J.matrixWorld.clone().invert(),W=new Map,$=[];J.traverse((Z)=>{if(!Z.isMesh||Z.material.transparent||Z.isSkinnedMesh)return;let H=W.get(Z.material)||[],K=Z.geometry.clone();K.applyMatrix4(Q.clone().multiply(Z.matrixWorld)),H.push(K),W.set(Z.material,H),$.push(Z)});for(let Z of $)Z.removeFromParent();for(let[Z,H]of W){let K=pK(H);for(let X of H)X.dispose();let Y=U6(J,K,Z);Y.userData.baked=!0}return J}var _Y=v6(128,128,(J)=>{let Q=J.createRadialGradient(64,64,0,64,64,64);for(let[W,$]of[[0,1],[0.12,0.66],[0.36,0.27],[0.65,0.075],[1,0]])Q.addColorStop(W,"rgba(255,255,255,"+$+")");J.fillStyle=Q,J.fillRect(0,0,128,128)});function C6(J,Q,W,$,Z,H=16752951,K=0.55){let Y=new XJ(new n7({map:_Y,color:H,transparent:!0,opacity:K,depthWrite:!1,blending:x7}));return Y.position.set(Q,W,$),Y.scale.setScalar(Z),Y.userData.solo=!0,J.add(Y),Y}var W3=new R6({map:_Y,color:1444362,transparent:!0,opacity:0.83,depthWrite:!1});function Y9(J,Q,W,$,Z,H){let K=U6(J,Y5("shade",()=>new j6(1,1)),W3,Q,W,$);return K.scale.set(Z,H,1),K.rotation.x=-q7/2,K}var{sin:X9,cos:TY,PI:U1}=Math,M8=2*U1,j1=(...J)=>new A(...J),n1=X6.clamp,O7=(J,Q,W)=>X6.smoothstep(J,Q,W),{gold:F7,brass:c1,rim:G5,black:E5,iron:vJ,teal:$3,cream:M$,dark:u1,plank:s4,light:CY}=z9,Z3=B9(16770735),_9=c0(2315606,0.32,0.41),z1=c0(9006698,0.11,0.44,u1.map),L$=c0(10366999,0.35,0.21),w6=c0(11042893,0.66,0.28),SY=c0(14995371,0.08,0.28),k$=(J,Q=20)=>c0(16777215,0,0.91,v6(512,512,(W)=>{W.fillStyle=J,W.fillRect(0,0,512,512);for(let $=0;$<33000;$++){let Z=b0()>0.5?255:0;W.fillStyle="rgba("+Z+","+Z+","+Z+","+b0()*0.082+")",W.fillRect(b0()*512,b0()*512,b0()*Q,b0()*5)}})),wY=k$("#376066"),F$=k$("#2a353d"),R$=k$("#974730"),H3=c0(16777215,0.01,0.9,v6(768,512,(J,Q,W)=>{J.fillStyle="#552725",J.fillRect(0,0,Q,W);for(let $=0;$<8;$++)J.lineWidth=$%3+1,J.strokeStyle=$%2?"#be9964":"#193538",J.strokeRect($*6,$*6,Q-$*12,W-$*12);for(let $=0;$<=10;$++)for(let Z=0;Z<=6;Z++){J.save(),J.translate(64+$*64,64+Z*64),J.scale(1,0.79),J.rotate(U1/4);for(let H of[42,32,21,10])J.strokeStyle=H===32?"#b57e4f":"#9f653a",J.lineWidth=H===32?3:1,J.strokeRect(-H/2,-H/2,H,H);J.fillStyle="#164746",J.fillRect(-6,-6,12,12),J.restore()}for(let $=0;$<20000;$++)J.fillStyle="#160b095d",J.fillRect(b0()*Q,b0()*W,4,1)})),PY=[2311731,4218418,5870155,7967830].map((J)=>c0(J));function R7(J,Q,W,$,Z=1){let H=x0(J,Q,W,$);H.scale.setScalar(Z),A0(H,L$,0,0.117,0,0.114,0.234,"y",0.154),A0(H,c1,0,0.222,0,0.165,0.045),A0(H,E5,0,0.248,0,0.148,0.01);for(let K=0;K<18;K++){let Y=K*2.39,X=0.33+b0()*0.28,U=0.1+b0()*0.17,G=[U*TY(Y),X,U*X9(Y)];H9(H,PY[0],[0,0.21,0],G,0.005);let N=S1(H,PY[K%4],...G,0.068,0.142,0.017);N.rotation.order="YXZ",N.rotation.y=U1/2-Y,N.rotation.x=0.71+b0()*0.95}Y9(H,0,0.004,0,0.67,0.67)}function IY(J,Q,W,$,Z=SY){A0(J,Z,Q,W+0.069,$,0.049,0.138,"y",0.069),f6(J,G5,Q,W+0.139,$,0.069,0.004,"y"),A0(J,z1,Q,W+0.138,$,0.065,0.003),f6(J,Z,Q+0.071,W+0.073,$,0.039,0.011),Y9(J,Q,W+0.002,$,0.33,0.32)}function fJ(J,Q,W,$,Z,H=24,K=!1){let Y=x0(J,Q,W,$);f6(Y,w6,0,0,0,Z*0.81,Z*0.102),A0(Y,c1,0,0,0,Z*0.216,Z*0.34,"z"),f6(Y,G5,0,0,Z*0.164,Z*0.169,Z*0.035),A0(Y,E5,0,0,0,Z*0.122,Z*0.356,"z");for(let X=0;X<H;X++){let U=x0(Y);if(U.rotation.z=X/H*M8,a(U,K&&X===0?z9.silver:F7,0,0.916*Z,0,Z*3.47/H,X===0&&K?Z*0.294:Z*0.214,Z*0.156,0.004),X%(H/6)===0)a(U,c1,0,Z*0.48,0,Z*0.112,Z*0.645,Z*0.129),A0(U,G5,0,Z*0.8,Z*0.105,Z*0.037,Z*0.032,"z")}return K9(Y)}function hJ(J,Q,W,$,Z=1){let H=x0(J,Q,W,$);H.scale.setScalar(Z),A0(H,E5,0,0.61,0,0.009,1.3),A0(H,w6,0,0.068,0,0.053,0.18),A0(H,_9,0,-0.045,0,0.252,0.146,"y",0.087,36),A0(H,c1,0,-0.13,0,0.269,0.032),S1(H,Z3,0,-0.156,0,0.097,0.083,0.097),C6(H,0,-0.193,0,1.48,16753208,0.69),C6(H,0,-0.189,0,0.523,16762722,0.75)}var K3=[7881010,2177859,7889982,5587002,4612956,5845287,2439498].map((J)=>c0(J,0.08,0.77));function O$(J,Q,W,$,Z,H=!1){let K=x0(J,Q,W,$),Y=0.224+b0()*0.116;if(H)K.rotation.z=U1*0.5,K.position.y+=0.032,K.position.x+=Y*0.5;a(K,K3[Z%7],0,Y*0.5,0,0.063,Y,0.216,0.005),a(K,M$,0.001,Y*0.5,-0.012,0.05,Y-0.019,0.203);for(let X of[0.1,0.69,0.76,0.93])a(K,w6,0,Y*X,0.109,0.059,0.006,0.003)}function X5(J,Q,W,$=0){let Z=x0(J,Q,0,W);Z.rotation.y=$,a(Z,z1,0,1.19,-0.164,1.43,2.38,0.07);for(let H of[-1,1])a(Z,u1,H*0.719,1.19,0,0.067,2.39,0.45);for(let H=0;H<6;H++){let K=0.18+0.442*H;if(a(Z,z1,0,K,0,1.52,0.066,0.46),a(Z,c1,0,K+0.021,0.23,1.49,0.008,0.009),H===5){R7(Z,-0.39,K+0.038,0.04,0.86);continue}if(H===0||H===3)for(let Y of[-1,1])a(Z,H===0?_9:u1,0.341*Y,K+0.19,0.025,0.62,0.307,0.301,0.014),a(Z,c1,0.341*Y,K+0.196,0.185,0.125,0.061,0.014,0.006),a(Z,M$,0.341*Y,K+0.196,0.195,0.099,0.042,0.006);else{let Y=6+Math.floor(b0()*10);for(let X=0;X<Y;X++)O$(Z,-0.614+X*0.069,K+0.035,0.046+b0()*0.032,Math.floor(b0()*7));if(Y<13)for(let X=0;X<4;X++)O$(Z,0.413,K+0.035+X*0.067,0.054,X+1,!0)}}}function Y3(J,Q,W,$){let Z=x0(J,Q,W,$);A0(Z,z1,0,0,0,0.325,0.11,"z",0.325,48),f6(Z,c1,0,0,0.057,0.295,0.021);let H=c0(16777215,0.05,0.79,v6(512,512,(Y)=>{Y.fillStyle="#e2c89b",Y.fillRect(0,0,512,512),Y.translate(256,256),Y.fillStyle="#392819",Y.textAlign="center",Y.textBaseline="middle";for(let X=1;X<=60;X++)Y.rotate(U1/30),Y.fillRect(-2,-241,4,X%5?10:21);Y.font="47px Georgia";for(let X=1;X<=12;X++)Y.fillText(String(X),190*X9(X*U1/6),-190*TY(X*U1/6))}));A0(Z,H,0,0,0.06,0.287,0.01,"z",0.287,64),A0(Z,c1,0,0,0.081,0.028,0.034,"z");let K=[x0(Z,0,0,0.075),x0(Z,0,0,0.081),x0(Z,0,0,0.086)];return K.forEach((Y,X)=>a(Y,X===2?L$:E5,0,[0.064,0.098,0.091][X],0,[0.018,0.012,0.005][X],[0.161,0.243,0.29][X],0.006)),K}function X3(J,Q,W,$,Z){let H=new j6(1,1,44,20),K=H.attributes.position;for(let Y=0;Y<K.count;Y++){let X=K.getX(Y)+0.5,U=0.5-K.getY(Y);K.setXYZ(Y,$*X*(0.48-0.289*Math.exp(-((U-0.59)**2)/0.024)),Z*(1-U)+0.025*X9(23*X),0.106*X9(X*23)+0.049*X9(X*45)+0.05*X9(U*4))}H.computeVertexNormals(),R$.side=h1,U6(J,H,R$,Q,0.789,W),a(J,c1,Q+$*0.113,0.79+Z*0.4,W,0.26,0.043,0.333,0.021)}function U5(J,Q,W,$,Z){let H=x0(J,Q,W,$);H.rotation.z=0.034,H.scale.setScalar(Z);let K=c0(16777215,0,0.83,v6(384,480,(Y,X,U)=>{Y.fillStyle="#d5bc8b",Y.fillRect(0,0,X,U),Y.strokeStyle="#65472c",Y.lineWidth=2,Y.strokeRect(13,13,X-26,U-26),Y.translate(X*0.5,U*0.44);for(let G=0;G<6;G++)Y.beginPath(),Y.arc(0,0,125-G*19,0,M8),Y.stroke();for(let G=0;G<36;G++)Y.rotate(U1/18),Y.beginPath(),Y.moveTo(0,-38),Y.lineTo(0,-151),Y.stroke();Y.fillStyle="#66513b";for(let G=0;G<7;G++)Y.fillRect(-118,168+9*G,b0()*60+167,2)}));a(H,z1,0,0,0,0.63,0.784,0.031),a(H,w6,0,0,0.02,0.59,0.746,0.011),a(H,K,0,0,0.027,0.558,0.705,0.009)}function O8(J,Q,W,$,Z,H,K=16750916){let Y=new Q9(K,Z,H,1.74);return Y.position.set(Q,W,$),J.add(Y),Y}function AY(J,Q,W,$,Z){let H=x0(J,Q,W,$);a(H,E5,0,0.976,0,Z,0.082,0.079,0.014),a(H,w6,0,1.013,0,Z,0.022,0.09),a(H,vJ,0,0.133,0,Z,0.066,0.05);for(let K=0;K<=Z;K+=0.17){let Y=K-Z/2;a(H,vJ,Y,0.55,0,0.022,0.85,0.022),a(H,w6,Y,0.721,0,0.048,0.045,0.045),f6(H,vJ,Y-0.082,0.49,0,0.076,0.01)}}class V${constructor(J,Q){this.scene=J,this.register=Q;let W=this.static=x0(J);for(let Y=0;Y<26;Y++)for(let X=0;X<3;X++)a(W,[u1,z1,u1][(Y+X)%3],(X-1)*3+(Y%2?0.54:0),-0.051,-3.22+Y*0.262,2.994,0.1,0.258);a(W,H3,0,0.007,0.28,4.87,0.012,3.55),a(W,F$,0,3.643,0,7.77,0.16,6.6);for(let Y=0;Y<5;Y++)a(W,z1,(Y-2)*1.78,3.447,0,0.168,0.226,6.6);let $=[[[0,4.28,0.91,3.23]],[[0.48,2.06,0.9,2.96]],[[-0.68,1.57,0,2.76],[1.37,1.8,0.93,2.89]],[[0,2.38,0,2.79]]];this.faces=[];for(let Y=0;Y<4;Y++){let X=[0,U1/2,-U1/2,U1][Y],U=x0(W,[0,-3.8,3.8,0][Y],0,[-3.25,0,0,3.25][Y]);U.rotation.y=X,this.faces.push(U);let G=Y===1||Y===2?6.5:7.6,N=-G/2,E=(q,R,M,F)=>{if(R-q<=0.01||F-M<=0.01)return;if(a(U,wY,(q+R)/2,(M+F)/2,-0.088,R-q,F-M,0.174),M===0){a(U,z1,(q+R)/2,0.386,0.011,R-q,0.772,0.049),a(U,c1,(q+R)/2,0.766,0.056,R-q,0.021,0.05),a(U,u1,(q+R)/2,0.066,0.031,R-q,0.132,0.093);for(let O=q+0.06;O<R;O+=0.367)a(U,u1,O,0.41,0.054,0.03,0.69,0.031)}};for(let[q,R,M,F]of $[Y]){let O=q-R/2,k=q+R/2;E(N,O,0,3.64),E(O,k,0,M),E(O,k,F,3.64),N=k;for(let _ of[O,k])a(U,z1,_,(M+F)/2,0,0.146,F-M+0.22,0.227),a(U,c1,_,(M+F)/2,0.117,0.013,F-M,0.012);if(a(U,u1,q,F,0,R+0.28,0.166,0.291),M){if(a(U,u1,q,M,0.067,R+0.37,0.117,0.49,0.022),a(U,w6,q,M,0.305,R+0.36,0.015,0.025),Y!==2)for(let _ of[-1,1])X3(U,q+_*R/2,0.302,-_,F-M+0.274)}}E(N,G/2,0,3.64),a(U,z1,0,3.387,0.04,G,0.16,0.13),a(U,w6,0,3.29,0.043,G,0.023,0.163)}this.windows=[],this.casement(0,0,4.28,0.91,3.23,"tracks"),this.casement(1,0.48,2.06,0.9,2.96,"rain"),this.casement(2,1.37,1.8,0.93,2.89,"wind"),this.door=this.doorframe(3,0,2.38,2.79,!1),this.balcony=this.doorframe(2,-0.68,1.57,2.76,!0);let Z=this.faces[0];X5(W,-2.945,-2.937),X5(W,2.94,-2.937),X5(W,-3.5,-2.334,U1/2),X5(W,-3.5,2.491,U1/2),X5(W,2.829,2.963,U1),U5(Z,-2.905,2.941,0.062,0.885),U5(Z,2.935,2.974,0.062,0.83),U5(this.faces[3],-1.824,1.74,0.048,0.89),U5(this.faces[3],2.866,1.88,0.048,1.1),this.clock=Y3(x0(J),-1.98,1.966,3.12),this.clock[0].parent.rotation.y=U1,this.staticClock=this.clock[0].parent,R7(Z,-1.707,0.978,0.147,1.02),R7(Z,1.74,0.978,0.14,0.947),R7(this.faces[1],1.16,0.96,0.134,0.95),R7(this.faces[2],1.93,0.995,0.154,1.14);let H=this.faces[1];A0(H,SY,0.146,0.988,0.134,0.134,0.046,"y",0.154),f6(H,G5,0.146,1.012,0.134,0.15,0.008,"y");let K=this.gear=fJ(J,-3.662,1.028,-0.146,0.1,24,!0);K.rotation.x=-U1/2,this.register("gear",K,[0,0,0],[0.41,0.4,0.165]),hJ(W,-2.59,2.61,-0.94,0.96),hJ(W,2.61,2.52,1.91,0.837),O8(J,-2.59,2.32,-0.94,3.92,5.6),O8(J,2.61,2.28,1.91,3.6,5.8),this.trainLight=O8(J,-2,2.84,-2.33,0,7,16757333),this.carLight=O8(J,-3.45,1.7,-1,0,5,16764041),this.staircase(),this.terrace(),this.desk(),K9(W)}frame(J){let Q=this.faces[J],W=x0(this.scene);return W.rotation.copy(Q.rotation),W.position.copy(Q.position),W}glass(J,Q,W,$,Z){let H=new j6($,Z),K=new z6({transparent:!0,side:h1,depthWrite:!1,uniforms:{time:{value:0},dims:{value:new L0($,Z)}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform vec2 dims;uniform float time;
  float hash(vec2 p){return fract(sin(dot(mod(p,127.),vec2(23.537,48.73)))*3829.529);}
  void main(){
   vec2 p=v*dims;float rim=1.-smoothstep(.0,.13,min(min(v.x,1.-v.x),min(v.y,1.-v.y)));
   float d=0.;float hi=0.;
   for(int i=0;i<2;i++){
    vec2 uv=p*vec2(30.,15.)*(i==0?1.:2.3);float j=hash(vec2(floor(uv.x),22.));
    uv.y+=j*53.+time*(.05+j*j*j*1.6);float r=hash(floor(uv));vec2 u=fract(uv)-vec2(.18+.64*r,.49);
    float a=length(u*vec2(1.,1.43));float mark=1.-smoothstep(.052,.098,a);
    d+=mark*step(.49,r);hi+=mark*step(.49,r)*smoothstep(-.018,.022,u.y-u.x*.45);
    d+=.095*(1.-smoothstep(.0,.044,abs(u.x)))*step(.72,r)*step(.0,u.y);
   }
   gl_FragColor=vec4(mix(vec3(.18,.32,.45),vec3(.69,.86,1.),hi),.105+.14*rim+.31*d+.31*hi);
  }`});this.glasses??=[],this.glasses.push(K);let Y=U6(J,H,K,Q,W,-0.014);return Y.castShadow=!1,Y}casement(J,Q,W,$,Z,H){let K=this.frame(J),Y=Z-$,X=(N,E,q)=>{for(let R of[E,q])a(N,u1,R,Y/2,0,0.054,Y,0.071);for(let R of[0,Y*0.735,Y])a(N,z1,(E+q)/2,R,0,q-E,0.064,0.08);a(N,z1,(E+q)/2,Y*0.871,0,0.031,Y*0.243,0.06),this.glass(N,(E+q)/2,Y/2,q-E,Y)},U=J===0?0.735:W*0.444;if(J===0){let N=x0(K,Q,$,0);X(N,-W/2,-U),X(N,U,W/2);for(let E of[-1,1])a(N,z1,E*1.44,Y/2,0,0.029,Y,0.066)}let G=x0(K,Q-U,$,0);if(X(G,0,2*U),a(G,w6,2*U-0.042,0.63,0.064,0.058,0.256,0.028,0.012),A0(G,F7,2*U-0.042,0.619,0.109,0.026,0.153,"z"),A0(G,c1,2*U-0.042,0.541,0.171,0.025,0.207),S1(G,G5,2*U-0.042,0.43,0.171,0.032),this.register(H,G,[U,Y*0.49,0],[2*U,Y,0.18]),J===0)for(let N of[-1,1])this.register(H,K,[N*1.431,$+Y/2,0],[1.34,Y,0.09]);this.windows.push({pivot:G,id:H})}doorframe(J,Q,W,$,Z){let H=this.frame(J),K=Z?-1:1,Y=W-0.164,X=x0(H,Q-K*Y/2,0,0),U=Y*K/2;for(let G of[0,2*U])a(X,u1,G,$/2,0,0.106,$,0.127);if(Z){this.glass(X,U,$*0.63,Y-0.081,$*0.68),a(X,u1,U,$*0.635,0,0.047,$*0.66,0.077);for(let G of[0.29,0.768,0.967])a(X,z1,U,$*G,0,Y,0.074,0.098);a(X,_9,U,0.407,0,Y,0.792,0.094)}else{a(X,_9,U,$*0.49,0,Y,0.967*$,0.097);for(let G of[-1,1])for(let N of[0.258,0.717]){let E=Y*(0.5+0.23*G);a(X,z1,E,$*N,0.044,Y*0.42,$*0.421,0.062),a(X,w6,E,$*N,0.079,Y*0.356,$*0.362,0.015),a(X,_9,E,$*N,0.088,Y*0.339,$*0.348,0.016)}}for(let G of[-1,1]){let N=(Y-0.116)*K;a(X,c1,N,1.062,0.087*G,0.091,0.284,0.036,0.012),A0(X,w6,N,1.086,0.146*G,0.021,0.147,"z"),S1(X,F7,N,1.086,0.217*G,0.057)}return this.register(Z?"balcony":"door",X,[U,$*0.5,0],[Y,$,0.15]),X}staircase(){let J=this.faces[3];a(J,z1,0,-0.06,-0.706,3.4,0.11,1.488),a(J,wY,0.801,1.23,-3.1,1.62,6,0.22),a(J,F$,-0.791,1.23,-3.47,1.63,6,0.22);for(let Q of[-1,1])a(J,F$,Q*1.54,1.3,-1.52,0.123,6,3.2);for(let Q=0;Q<10;Q++)a(J,u1,-0.657,-0.094+Q*0.174,-1.48-Q*0.16,1.32,0.18,0.21),a(J,c1,-0.657,-0.019+Q*0.174,-1.371-Q*0.16,1.314,0.018,0.02),A0(J,z1,-0.037,0.394+Q*0.174,-1.48-Q*0.16,0.023,0.898);H9(J,u1,[-0.037,0.834,-1.48],[-0.037,2.406,-2.932],0.039),hJ(J,0.68,2.16,-1.756),O8(this.scene,-0.68,1.835,5.006,2.85,4.56),U5(J,0.584,1.645,-2.931,1.07)}terrace(){let J=this.faces[2];for(let Q=0;Q<12;Q++)a(J,z1,-0.59,-0.083,-Q*0.18,4.28,0.162,0.178);AY(J,-0.58,0,-1.957,4.26);for(let Q of[-2.67,1.5]){let W=x0(J,Q,0,-1);W.rotation.y=U1/2,AY(W,0,0,0,2),A0(J,vJ,Q,1.521,-1.948,0.046,3.04);for(let $ of[0.119,1.02,2.86])A0(J,w6,Q,$,-1.948,0.068,0.102)}a(J,z1,-0.58,3.07,-1.037,4.42,0.14,2.26),hJ(J,1.119,2.323,-0.416,0.76),O8(this.scene,4.216,2.097,1.119,2.67,4.25),R7(J,-2.315,0,-1.614,1.7)}desk(){let J=x0(this.static,0,0,-1.556);for(let H=0;H<4;H++)a(J,u1,0,0.79,(H-1.5)*0.291,2.534,0.108,0.29,0.012);for(let H of[-1.104,1.104])for(let K of[-0.459,0.459]){a(J,z1,H,0.373,K,0.119,0.755,0.119,0.016);for(let Y of[0.08,0.66])a(J,w6,H,Y,K,0.129,0.054,0.129,0.01)}a(J,_9,0,0.678,0,2.387,0.183,1.03);for(let H=0;H<3;H++)a(J,z1,(H-1)*0.763,0.684,0.527,0.743,0.151,0.031,0.011),S1(J,c1,(H-1)*0.763,0.684,0.565,0.043,0.027,0.025);Y9(J,0,0.019,0.106,4.87,2.8);let Q=a(J,_9,0,0.849,0.025,1.794,0.008,0.945,0.009);Y9(J,0,0.861,0.019,2.15,1.59),IY(J,-0.894,0.85,0.317),IY(J,1.078,0.85,-0.014,$3);for(let H=0;H<3;H++)O$(J,1.047,0.847+H*0.068,0.361,H+2,!0);for(let H=0;H<3;H++){let K=x0(J,-0.989,0.85,-0.188);K.rotation.y=H*0.11,a(K,M$,0,0.004*H,0,0.395,0.005,0.35)}A0(J,L$,-1.016,0.873,-0.163,0.009,0.38,"x",0.009,8).rotation.x=0.296,this.register("cup",this.scene,[-0.894,0.935,-1.239],[0.24,0.19,0.228]);let W=x0(J,-0.873,0,1.364);W.rotation.y=-0.184;for(let H of[-0.19,0.19])for(let K of[-0.19,0.19])a(W,z1,H,0.235,K,0.055,0.47,0.055,0.012);a(W,u1,0,0.451,0,0.562,0.084,0.524,0.033),a(W,R$,0,0.506,0,0.493,0.063,0.48,0.03);for(let H of[-0.213,0.213])a(W,z1,H,0.779,0.224,0.057,0.698,0.064,0.01);for(let H of[0.816,1.017])a(W,u1,0,H,0.225,0.477,0.132,0.051,0.021);Y9(W,0,0.019,0,1.37,1.21),this.register("seat",this.scene,[-0.873,0.686,-0.192],[0.578,0.924,0.537]);let $=this.lamp=x0(this.scene,0.978,0.861,-1.883);A0($,_9,0,0.039,0,0.17,0.078,"y",0.153),A0($,F7,0,0.08,0,0.113,0.028),H9($,c1,[0,0.08,0],[0.111,0.52,0],0.022),H9($,c1,[0.111,0.52,0],[-0.123,0.69,0.109],0.023);for(let H of[[0,0.09,0],[0.111,0.52,0],[-0.123,0.69,0.109]])S1($,F7,...H,0.045);let Z=x0($,-0.123,0.69,0.109);Z.rotation.z=-0.505,Z.rotation.x=-0.228,A0(Z,_9,0,-0.069,0,0.188,0.161,"y",0.074,40),A0(Z,F7,0,-0.15,0,0.192,0.014),A0(Z,CY,0,-0.157,0,0.176,0.009),S1(Z,CY,0,-0.169,0,0.068),C6(Z,0,-0.234,0,1.18,16758608,0.68),this.deskLight=O8(this.scene,0.66,1.314,-1.63,1.48,3.176,16758117),this.register("lamp",$,[-0.097,0.495,0],[0.42,0.531,0.39])}update(J,Q){this.windows.forEach(({pivot:$,id:Z})=>$.rotation.y=1.27*Q[Z]),this.door.rotation.y=Q.door*1.46,this.balcony.rotation.y=Q.balcony*1.486;let W=85020+Q.t;this.clock.forEach(($,Z)=>$.rotation.z=-M8*W/[43200,3600,60][Z]),this.glasses.forEach(($)=>$.uniforms.time.value=J),this.lamp.rotation.y+=(-0.92*Q.lamp-this.lamp.rotation.y)*0.048,this.deskLight.position.x=0.66-0.272*Q.lamp,this.deskLight.position.z=-1.57+0.207*Q.lamp,this.trainLight.position.x=X9(Q.rel*0.437)*2.77,this.trainLight.intensity=Q.train*(2.45+1.34*X9(Q.rel*8.15)),this.carLight.position.z=X9(Q.car*3.2-U1/2)*2,this.carLight.intensity=X9(U1*Q.car)*4.8}}class D${constructor(J){this.scene=J,this.material=new z6({side:J6,depthWrite:!1,uniforms:{sea:{value:null},court:{value:null},time:{value:0}},vertexShader:"varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}",fragmentShader:`varying vec3 world;uniform sampler2D sea,court;uniform float time;
  void main(){
   vec3 ray=normalize(world-cameraPosition);
   float a=atan(ray.x,-ray.z);
   float y=asin(ray.y);
   vec2 st=vec2(.284+a*.304,.602+y*.825);
   vec2 ct=vec2(.535+(a+1.57)*.428,.353+y*.886);
   st.y=.602+.426*tanh(y*2.15);
   st.x=st.x<.88?st.x:.88+.116*tanh((st.x-.88)*6.75);
   vec3 s=texture2D(sea,clamp(st,.002,.998)).rgb;
   ct.x=.535+.46*tanh((ct.x-.535)*2.34);
   ct.y=.354+(y>=0.? .645*tanh(y*1.425):.351*tanh(y*2.76));
   vec3 c=texture2D(court,clamp(ct,.002,.998)).rgb;
   float halo=pow(max(0.,cos(time*.57)),36.)*.21*exp(-length((st-vec2(.86,.69))*vec2(56.,25.)));
   s+=vec3(.64,.72,1.)*halo;
   vec3 col=mix(c,s,smoothstep(-.76,-.55,a));
   col=mix(col,vec3(.009,.023,.064),smoothstep(.41,.9,y));col*=.99-smoothstep(.35,1.18,-y)*.95;
   gl_FragColor=vec4(col*1.14,1.);
   #include <colorspace_fragment>
  }`});let Q=new w1(new N8(66,48,36),this.material);Q.renderOrder=-5,J.add(Q);let W=new w1(new j6(61,56),this.material.clone());W.material.uniforms=this.material.uniforms,W.material.side=h1,W.material.depthWrite=!0,W.rotation.y=Math.PI/2,W.position.set(-5.4,0,-1.8),W.renderOrder=-3,J.add(W),J.fog=new c7(3499674,0.027);let $=new H7;this.ready=Promise.all(["sea","court"].map(async(F)=>{let O=await $.loadAsync(ASSETS[F]);O.colorSpace=Y6,this.material.uniforms[F].value=O}));let Z=x0(J),H=x0(Z,0,0.265,-10.65),K=c0(2372161),Y=c0(924197),X=B9(16760934);a(H,K,0,-0.321,0,52,0.64,1.752),a(H,z9.iron,0,-0.067,0.871,52,0.125,0.11);for(let F=-13;F<=13;F++)if(a(H,Y,2*F,-1.827,0,0.33,3.8,1.475),a(H,Y,2*F,0.21,0.78,0.024,0.588,0.024),F%3===0)A0(H,Y,2*F,0.82,-0.663,0.024,1.98),S1(H,X,2*F,1.748,-0.663,0.058),C6(H,2*F,1.75,-0.656,0.829,16750135,0.86);for(let F of[0.22,0.49])a(H,z9.iron,0,F,0.78,52,0.025,0.026);[-1,1].forEach((F)=>{for(let O=0;O<6;O++){let k=x0(Z,F*(3.25+O*1.944),-1.05-b0()*0.79,-6.2-b0()*2.13);a(k,K,0,-2.14,0,2.95,4,3.4);for(let _ of[-1,1])a(k,Y,0,0.21,_*0.91,3.01,0.108,2.18).rotation.x=0.479*_;a(k,K,0.55,0.69,0,0.343,1.31,0.285),a(k,Y,0.55,1.341,0,0.413,0.111,0.35);for(let _ of[-0.947,0,0.947])a(k,b0()>0.42?X:Y,_,-1.179,1.72,0.397,0.718,0.017),a(k,K,_,-1.179,1.74,0.026,0.72,0.023)}});for(let F of[-1,1]){let O=x0(Z,F*25.55,-4.06,-9.54);a(O,K,0,-6.217,0,5.117,22.236,5.521),a(O,Y,0,4.78,0,5.31,0.203,5.667),a(O,K,0,4.953,0,5.16,0.19,5.61);for(let B of[-1,1])a(O,Y,0,5.539,B*1.47,5.349,0.17,3.281).rotation.x=0.373*B;for(let B of[-1.57,1.58])a(O,K,B,6.136,-0.116,0.41,1.26,0.532),a(O,Y,B,6.716,-0.116,0.577,0.155,0.683);let k=new S6(5.15,1.14,5.51),_=k.attributes.position;for(let B=0;B<_.count;B++)if(_.getY(B)>0)_.setZ(B,0);k.computeVertexNormals(),U6(O,k,K,0,5.493,0);for(let B of[-2.66,2.66])for(let C of[-2.53,2.53])a(O,Y,C,1.565,B,0.159,6.45,0.207);for(let B=0;B<5;B++){let C=3.661-B*1.68;a(O,Y,0,C-0.795,0,5.22,0.095,5.63);for(let P=0;P<5;P++){let L=-2.066+P*1.01,z=b0()>0.576?X:Y;if(a(O,z,L,C,2.781,0.432,0.826,0.047),z===X)C6(O,L,C,2.921,2.56,16750650,0.27);if(a(O,K,L,C,2.826,0.042,0.856,0.06),a(O,K,L,C+0.088,2.826,0.44,0.038,0.06),a(O,K,L,C-0.49,2.842,0.617,0.131,0.163),a(O,z,-2.581*F,C,L,0.047,0.822,0.449),z===X)C6(O,-2.735*F,C,L,2.37,16757840,0.34);a(O,K,-2.616*F,C,L,0.046,0.832,0.042),a(O,K,-2.616*F,C+0.149,L,0.046,0.042,0.46),a(O,K,-2.654*F,C-0.49,L,0.161,0.119,0.614)}}}K9(Z),this.train=x0(J);let U=c0(2377039,0.41,0.42),G=c0(725534),N=[16765829,16757592,12416313,6833206].map(B9);for(let F=0;F<8;F++){let O=x0(this.train,-3.499*F,0.4,0);a(O,U,0,0,0,3.38,0.995,0.86,0.06),a(O,G,0,0.517,0,3.42,0.15,0.897,0.05);for(let k of[-0.247,0.306])a(O,z9.brass,0,k,0.442,3.331,0.026,0.018);for(let k=0;k<8;k++){let _=-1.426+k*0.411;if(a(O,N[Math.floor(b0()*3.4)],_,0.078,0.441,0.31,0.361,0.017),b0()>0.36)S1(O,G,_,0.036,0.461,0.062,0.071,0.028),S1(O,G,_,-0.087,0.461,0.099,0.106,0.039)}for(let k of[-1.12,-0.91,0.91,1.12])A0(O,G,k,-0.487,0.228,0.11,0.14,"z");a(O,G,-1.739,-0.057,0,0.161,0.62,0.635)}S1(this.train,X,1.72,0.336,0.349,0.089),C6(this.train,1.83,0.354,0.48,2.74,16764803,0.95),C6(this.train,-26.23,0.171,0.46,1.31,16729896,0.89),K9(this.train);let E=3450,q=new L1,R=[];for(let F=0;F<E;F++){let O=b0()*23-10.5,k=b0()*9-3,_=b0()*17-12;if(O>-4.05&&O<4.016&&_>-3.537||O>3.78&&O<5.96&&_>-2.73&&_<1.6)continue;R.push(O,k,_,O+0.018,k+0.093+b0()*0.16,_)}q.setAttribute("position",new $1(R,3)),this.rain=new Q7(q,new E8({transparent:!0,opacity:0.175,depthWrite:!1,color:12115711})),J.add(this.rain),this.drips=x0(J);for(let F=0;F<64;F++){let O=S1(this.drips,B9(7905980),6.02,b0()*3,-2.76+b0()*4.23,0.0028,0.038,0.0028);O.userData.phase=b0()}let M=this.car=x0(J);a(M,Y,0,0,0,0.91,0.38,1.82,0.08),a(M,U,0,0.329,0.09,0.83,0.33,0.943,0.086);for(let F of[-1,1])S1(M,X,F*0.338,0.108,-0.911,0.068),C6(M,F*0.41,0.11,-0.94,0.832,16763011,0.92)}update(J,Q){this.material.uniforms.time.value=J;let W=this.rain.geometry.attributes.position;for(let $=0;$<W.count;$+=2){let Z=W.getY($+1)-W.getY($),H=(W.getY($)-Q.dt*(3.17+$%8*0.31)+12)%9-3;W.setY($,H),W.setY($+1,H+Z)}W.needsUpdate=!0,this.drips.children.forEach(($)=>$.position.y=3.111-((J*0.89+$.userData.phase)%1)**1.926*4.11),this.train.visible=Q.rel>=0&&Q.rel<22,this.train.position.set(-14+2.527*Q.rel,0.381,-10.6),this.car.visible=Q.car>0.246&&Q.car<1,this.car.position.set(-5.01,0.026,4.06-Q.car*6.86)}}var{gold:N5,brass:s6,rim:L8,black:_$,iron:U3,teal:jY,cream:JR,dark:G3,plank:QR,light:E3}=z9,B$=c0(4280659,0.67,0.25),N3=c0(799800,0.28,0.37),z$=c0(11676951,0.26,0.23);function q3(J){let Q=x0(J),W=x0(Q),$=[[0.024,0],[0.03,0.095],[0.039,0.168],[0.061,0.239],[0.091,0.295],[0.14,0.351],[0.201,0.401],[0.291,0.442],[0.349,0.456]],Z=[],H=[],K=[];for(let G=0;G<$.length;G++)for(let N=0;N<=96;N++){let E=N/96*M8,[q,R]=$[G],M=q*(1+0.029*Math.cos(12*E)*G/8);Z.push(M*Math.cos(E),R,M*Math.sin(E)),K.push(N/96,G/8);let F=G*97+N;if(N<96&&G>0)H.push(F-97,F,F+1,F-97,F+1,F-96)}let Y=new L1;Y.setAttribute("position",new $1(Z,3)),Y.setAttribute("uv",new $1(K,2)),Y.setIndex(H),Y.computeVertexNormals();let X=c0(16777215,0.64,0.32,v6(512,512,(G)=>{let N=G.createLinearGradient(0,0,0,512);["#f7c665","#be7333","#efaa47","#b47032","#a45a1e","#74411a","#20130d"].forEach((E,q)=>N.addColorStop(q/6,E)),G.fillStyle=N,G.fillRect(0,0,512,512);for(let E=0;E<512;E++)G.fillStyle="rgba(255,235,170,"+(0.065+0.059*Math.cos(E/512*M8*12))+")",G.fillRect(E,0,1,512)}));X.side=h1,U6(W,Y,X);let U=[];for(let G=0;G<=96;G++)U.push(j1(...Z.slice((776+G)*3,(776+G)*3+3)));U6(W,new Z7(new $7(U),96,0.009,8,!1),L8);for(let G=0;G<12;G++){let N=$.map(([E,q],R)=>j1(E*(1+0.029*R/8)*Math.cos(G*U1/6),q,E*(1+0.029*R/8)*Math.sin(G*U1/6)));U6(W,new Z7(new $7(N),9,0.0038,6,!1),N5)}for(let G of[0.04,0.064,0.125])f6(W,L8,0,G,0,0.03+G*0.051,0.006,"y");return A0(W,_$,0,0.009,0,0.026,0.008),K9(W),Q}class C${constructor(J,Q){let W=this.root=x0(J,0,0.859,-1.509),$=x0(W);a($,G3,0,0.092,0,1.44,0.165,0.756,0.025);for(let M of[0.031,0.161,0.223])a($,s6,0,M,0,1.451,0.021,0.765,0.01);a($,N3,0,0.193,0,1.411,0.063,0.732,0.012);for(let M of[-1,1])for(let F of[-1,1])A0($,s6,M*0.631,0.021,F*0.31,0.058,0.043),A0($,L8,M*0.647,0.236,F*0.319,0.015,0.013,"y",0.015,6);let Z=c0(16777215,0.4,0.46,v6(720,100,(M,F,O)=>{M.fillStyle="#182829",M.fillRect(0,0,F,O),M.lineWidth=4,M.strokeStyle="#e2b764",M.strokeRect(4,4,F-8,O-8),M.font="47px Georgia",M.fillStyle="#f8d593",M.textAlign="center",M.fillText("H A R B O U R    •    N O  0 7",360,66)}));a($,Z,-0.003,0.097,0.385,0.562,0.082,0.009);let H=this.horn=x0(W,-0.389,0.567,-0.131);A0($,B$,-0.389,0.401,-0.131,0.061,0.34);for(let M of[0.255,0.494,0.559])A0($,N5,-0.389,M,-0.131,0.079,0.023);S1(H,s6,0,0.015,0,0.076);let K=q3(H);K.rotation.x=-1.05,Q("horn",H,[0,0.149,-0.209],[0.664,0.674,0.556]);let Y=this.dial=x0(W,-0.49,0.288,0.293);A0($,B$,-0.49,0.291,0.221,0.173,0.108,"z"),A0(Y,s6,0,0,0.035,0.163,0.079,"z"),A0(Y,_$,0,0,0.078,0.147,0.009,"z"),f6(Y,L8,0,0,0.087,0.152,0.009);for(let M=0;M<46;M++){let F=x0(Y,0,0,0.089);F.rotation.z=(M-22.5)*0.11,a(F,L8,0,0.123,0,M%5?0.002:0.005,M%5?0.014:0.028,0.004)}a(Y,N5,0,0.094,0.097,0.008,0.088,0.012),A0(Y,jY,0,0,0.11,0.08,0.063,"z"),A0(Y,s6,0,0,0.149,0.062,0.025,"z",0.064,12),f6(Y,L8,0,0,0.168,0.044,0.005),S1(Y,z$,0,0.126,0.101,0.012),K9(Y),Q("wheel",Y,[0,0,0.086],[0.34,0.34,0.178]);let X=this.roller=x0(W,0.052,0.388,-0.027);this.paper=v6(1024,1024,(M,F,O)=>{M.fillStyle="#f9dfad",M.fillRect(0,0,F,O),M.lineWidth=1,M.strokeStyle="#a6704943";for(let k=0;k<=1024;k+=16)M.beginPath(),M.moveTo(k,0),M.lineTo(k,1024),M.moveTo(0,k),M.lineTo(1024,k),M.stroke();M.fillStyle="#94472b",M.fillRect(130,0,5,O),M.fillRect(900,0,5,O)});let U=c0(16777215,0,0.78,this.paper),N=A0(X,U,0,0,0,0.137,0.472,"x",0.137,64).geometry.attributes.uv;for(let M=0;M<N.count;M++)N.setXY(M,N.getY(M),N.getX(M));for(let M of[-1,1]){let F=0.052+M*0.269;A0(X,s6,M*0.243,0,0,0.148,0.019,"x"),a($,B$,F,0.32,-0.027,0.049,0.22,0.151,0.018),A0($,s6,F,0.394,-0.027,0.083,0.073,"x"),A0($,_$,F,0.394,-0.027,0.052,0.083,"x")}let E=this.needle=x0(W,0.05,0.534,-0.254);H9(E,N5,[0,0,0],[0,0.053,0.272],0.011),H9(E,U3,[0,0.053,0.273],[0,-0.013,0.284],0.006),A0($,s6,0.05,0.534,-0.254,0.026,0.616,"x"),A0($,s6,0.337,0.383,-0.254,0.023,0.312);let q=this.lever=x0(W,0.545,0.268,0.122);A0(q,s6,0,0,0,0.051,0.14,"x"),H9(q,N5,[0,0,0],[0,0.209,0],0.017),S1(q,z$,0,0.22,0,0.057),A0(q,L8,0,0.173,0,0.028,0.022),Q("lever",W,[0.545,0.418,0.213],[0.21,0.416,0.388]);let R=this.play=x0(W,0.36,0.176,0.385);A0(R,s6,0,0,0,0.067,0.041,"z"),A0(R,jY,0,0,0.027,0.052,0.028,"z"),A0(R,E3,0,0,0.043,0.027,0.008,"z",0.027,3).rotation.y=U1/2,Q("play",R,[0,0,0.016],[0.16,0.16,0.108]),this.led=S1($,z$,0.555,0.102,0.382,0.018),this.lamp=C6(W,0.555,0.104,0.412,0.267,16725531,0.94),this.gears=[fJ(W,0.479,0.238,-0.16,0.102),fJ(W,0.579,0.241,-0.269,0.058,18)],this.gears.forEach((M)=>M.rotation.x=-U1/2),Q("drum",W,[0.058,0.375,0],[0.604,0.287,0.355]),Y9(W,0.015,0.003,0.022,2.4,1.47),K9($),this.ink=0,this.speed=0}step(J,Q){this.root.position.y=0.859+Math.sin(J.t*56)*J.train*0.002,this.horn.rotation.y=-J.horn,this.dial.rotation.z=(0.5-J.wheel)*4.85,this.lever.rotation.x=1.73*J.lever-0.41,this.needle.rotation.x=0.446*(J.lever-1),this.lamp.visible=J.rec;let W=J.rec||J.playing;if(this.speed+=((W?1:0)-this.speed)*0.12,this.roller.rotation.x+=J.dt*this.speed*0.938,this.gears[0].rotation.z+=J.dt*this.speed*0.7,this.gears[1].rotation.z-=J.dt*this.speed*1.1,this.play.position.z=J.playing?0.373:0.385,J.rec){let $=this.paper.image.getContext("2d"),Z=Math.floor(this.ink),H=J.dt*158;this.ink+=H;let K=512+Math.min(325,Q*3060)*(Math.random()*2-1);if(this.ink>=1024)this.ink-=1024;$.fillStyle="#f9dfad",$.fillRect(149,Z,729,Math.ceil(H)+1),$.strokeStyle="#563829",$.lineWidth=4.3,$.beginPath(),$.moveTo(this.prev||512,Z),$.lineTo(K,Z+H),$.stroke(),this.prev=K,this.paper.needsUpdate=!0}}}var hY=(J,Q)=>Math.hypot(J.x-Q.x,J.z-Q.z),w$=(J)=>Math.atan2(Math.sin(J),Math.cos(J)),F3=j1(-3.662,1.028,-0.146);class P${constructor(J){let Q=this.gl=new J$({canvas:J,antialias:!0,powerPreference:"high-performance"});Q.shadowMap.enabled=!0,Q.shadowMap.type=Z8;let W=this.scene=new HJ;this.cam=new l1(54,1,0.022,90),this.cam.rotation.order="YXZ",this.resize(),W.environment=zY(),W.environmentIntensity=0.277,W.add(new DJ(12177390,14259572,0.524));let $=new Y7(16762243,10,7,1.13,0.728,1.66);$.position.set(0.079,3.271,0.084),$.target.position.set(0.16,0.06,-1.269),$.castShadow=!0,$.shadow.mapSize.set(1536,1536),$.shadow.bias=-0.00038,$.shadow.normalBias=0.009,W.add($,$.target);let Z=new U7(8568319,1.255);Z.position.set(1.3,1.42,-3.45),W.add(Z),this.entry=new Q9(16768692,1.52,3.34),this.entry.position.set(-0.31,1.91,3.838),W.add(this.entry);let H=new Q9(7385343,2.06,5.6);H.position.set(1.33,2.235,-2.49),W.add(H),this.eira=new N$,W.add(this.eira.root),this.eira.root.scale.setScalar(0.853),this.eira.root.position.set(0.629,0,2.733),this.eira.root.rotation.y=-0.31;let K=new Q9(16761994,1.29,3.2);K.position.set(4.44,2.14,-0.38),W.add(K),this.contact=Y9(W,0,0.022,0,1.25,1.032),this.coast=new D$(W),this.targets=[],this.rc=new CJ;let Y=(X,U,G,N)=>{let E=new w1(new S6(...N),new R6({transparent:!0,visible:!1}));E.position.set(...G),U.add(E),E.name=X,this.targets.push(E)};Y("eira",this.eira.root,[0,1.077,0],[0.733,1.89,0.525]),this.room=new V$(W,Y),this.device=new C$(W,Y),this.pos=j1(0,1.513,4.163),this.yaw=0,this.pitch=-0.068,this.go=null,this.path=[],this.facing=-0.31,this.walk=0,this.lift=0,this.hand=0,this.yawGear=0}async load(){await Promise.all([this.eira.load(ASSETS),this.coast.ready]),delete window.ASSETS}resize(){this.w=innerWidth,this.h=innerHeight,this.portrait=innerHeight>innerWidth,this.gl.setPixelRatio(Math.min(1.8,devicePixelRatio,Math.sqrt(2950000/(innerWidth*innerHeight)))),this.gl.setSize(innerWidth,innerHeight,!1),this.cam.aspect=innerWidth/innerHeight,this.cam.fov=this.portrait?72:56,this.cam.updateProjectionMatrix()}hit(J,Q){return this.rc.setFromCamera(new L0(J/this.w*2-1,1-Q/this.h*2),this.cam),this.rc.intersectObjects(this.targets,!1).find(($)=>!($.object.name==="eira"&&$.distance<0.21))?.object.name}ground(J,Q){return this.rc.setFromCamera(new L0(J/this.w*2-1,1-Q/this.h*2),this.cam),this.rc.ray.intersectPlane(new A6(j1(0,1,0),0),j1())}project(J){let Q=J.clone().project(this.cam);if(Q.z>1||Q.z<0)return null;return[(Q.x*0.5+0.5)*this.w,(0.5-Q.y*0.5)*this.h]}travel(J,Q,W=1.27,$=null){let Z=j1(...J),H=Q?j1(...Q).sub(Z):null;this.go={from:this.pos.clone(),end:Z,yaw:this.yaw,pitch:this.pitch,rot:H?w$(Math.atan2(-H.x,-H.z)-this.yaw):0,tilt:H?Math.atan2(H.y,Math.hypot(H.x,H.z)):this.pitch,time:0,duration:W,after:$}}look(J,Q){this.go=null,this.yaw-=J*2.08/this.w,this.pitch=n1(this.pitch-Q*1.72/this.h,-1.37,1.1)}move(J,Q,W){this.go=null;let $=this.pos,Z=J*Math.cos(this.yaw)+Q*Math.sin(this.yaw),H=Q*Math.cos(this.yaw)-J*Math.sin(this.yaw),K=(Y,X)=>{if(Y<-3.395||X<-2.731||X>2.914)return!1;if(Y>3.46&&!(W.balcony>0.63&&X>-1.199&&X<-0.145&&Y<5.4||$.x>3.84&&Y<5.424&&X>-2.302&&X<1.104&&Y>4.08))return!1;if(Y>3.46&&Y<4.2&&$.x>4.21&&X>-0.147)return!1;if(Math.abs(Y)<1.428&&X<-0.81&&X>-2.35)return!1;if(Math.abs(Y)>0.946&&X>2.487)return!1;if(Y<-2.984&&Math.abs(X)>1.55)return!1;if(Math.abs(Y)>2.02&&X<-2.258)return!1;if(Math.hypot(Y-this.eira.root.position.x,X-this.eira.root.position.z)<0.531)return!1;return!0};if(K($.x+Z,$.z))$.x+=Z;if(K($.x,$.z+H))$.z+=H;$.y+=(1.559-$.y)*0.17}route(...J){this.path=J.map(([Q,W])=>j1(Q,0,W))}actor(J,Q){let W=this.eira,$=W.root.position,Z=Q.dt,H=Q.phase==="intro",K=!1,Y="idle",X=this.facing,U=null;if(H)$.x=this.portrait?0.268:0.639,W.root.rotation.y=this.portrait?-0.236:-0.35,X=W.root.rotation.y,Y="idle",U={target:j1(1.067,1.215,3.124),side:"l",weight:0.95};else if(this.path.length){let R=this.path[0],M=hY($,R),F=1.128*Z;if(M<=F)$.copy(R),this.path.shift();else X=Math.atan2(R.x-$.x,R.z-$.z),$.lerp(R,F/M),K=!0,Y="walk"}else{let R=this.pos,M=Q.attention>J,F=Q.rel>13&&Q.rel<46,O=M?R:$.x>4?j1(7,1,-0.28):F?j1(-0.16,1.6,-4):j1(-0.107,1,-1.31);if(X=Math.atan2(O.x-$.x,O.z-$.z),M)Y="talk";else if($.x<4&&!F&&J%36>30)Y="watch";if(Q.assist&&Q.assist.end>J){let k=Q.assist;X=Math.atan2(k.point.x-$.x,k.point.z-$.z);let _=O7(J-k.start,0,0.48)*(1-O7(J-k.end,-0.575,0));U={target:k.point,side:k.side,weight:_},Y="idle"}}if(Q.gear&&Q.phase==="inside"&&Q.attention>J)Y="talk";if(Q.rel>28&&Q.rel<46&&!K)Y="idle";if(Q.phase==="leaving")X=Math.atan2(this.pos.x-$.x,this.pos.z-$.z),Y="talk";this.facing=X,W.root.rotation.y+=w$(X-W.root.rotation.y)*(1-Math.exp(-Z*(K?9:4))),this.contact.position.x=$.x,this.contact.position.z=$.z;let G=Q.attention>J||H,N=hY($,this.pos),E=G?w$(Math.atan2(this.pos.x-$.x,this.pos.z-$.z)-W.root.rotation.y)*1.62:0.267*Math.sin(J*0.917),q=G?(1.51-this.pos.y)/Math.max(0.373,N):Q.rel>14?-0.26:0.56;W.reach=U,W.step(Z,Y,E,q),this.entry.intensity=H?2.16:Math.max(0.3,1.65*n1(($.z-1)/2,0,1))}step(J,Q,W){let $=this.cam,Z=Q.dt;if(Q.phase==="intro")this.pos.set(0,1.53,this.portrait?4.446:4.163),this.pitch=this.portrait?-0.226:-0.083;else if(this.go){let X=this.go;X.time+=Z;let U=O7(X.time,0,X.duration);if(this.pos.lerpVectors(X.from,X.end,U),this.yaw=X.yaw+X.rot*U,this.pitch=X6.lerp(X.pitch,X.tilt,U),X.time>=X.duration)this.go=null,X.after?.()}$.rotation.set(this.pitch+0.00091*Math.sin(J*1.08),this.yaw,0,"YXZ"),$.position.copy(this.pos),$.position.y+=0.003*Math.sin(J*1.47)+0.013*Math.sin(this.walk*7.7)*Q.walking+Q.train*0.002*Math.sin(J*37),$.updateMatrixWorld(),this.actor(J,Q),this.room.update(J,Q),this.coast.update(J,Q),this.device.step(Q,W);let H=this.room.gear;this.lift+=((Q.gear?1:0)-this.lift)*(1-Math.exp(-Z*7));let K=Q.presented;this.hand+=((K?1:0)-this.hand)*(1-Math.exp(-Z*5.65));let Y=j1((this.portrait?0.028:0.103)-this.hand*(this.portrait?0.067:0.259),-0.057-this.hand*0.084,-0.426-this.hand*0.175).applyMatrix4($.matrixWorld);H.position.lerpVectors(F3,Y,this.lift),H.quaternion.setFromEuler(new K6(-U1/2,0,0)),H.quaternion.slerp($.quaternion.clone().multiply(new M1().setFromEuler(new K6(-0.18,0.4+0.14*Math.sin(J),Q.spin))),this.lift),this.gl.render(this.scene,$)}}var q5=(J,Q,W)=>Math.max(Q,Math.min(J,W)),y1=(J,Q)=>J+(Q-J)*Math.random();function i6(J,Q,W,$=0.065){J.setTargetAtTime(Q,W,$)}function R3(J,Q,W){let $=J.sampleRate,Z=Math.floor($*7.63),H=J.createBuffer(1,Z,$),K=H.getChannelData(0),Y=0,X=0;for(let U=0;U<Z;U++){let G=y1(-1,1);Y=0.872*Y+0.128*G,X=0.986*X+0.014*G,K[U]=Y*0.66+X*0.83+G*0.025}for(let U=0;U<W;U++){let G=Math.floor(Math.random()*Z),N=Math.random()**4,E=Q*y1(0.66,1.63)/(1+N*1.7),q=Math.floor($*(0.009+0.046*N)),R=y1(0.036,0.265)+0.451*N,M=0,F=0;for(let O=0;O<q;O++){let k=O/q;M+=6.2831853*E/$*(1+k*0.59),F=F*0.55+y1(-0.45,0.45),K[(G+O)%Z]+=R*(1-k)**4*(F+Math.sin(M)*0.343+Math.sin(M*1.872)*0.146)}}return H}class vY{constructor(J){this.ctx=J,this.rate=J.sampleRate/2,this.limit=Math.ceil(this.rate*90),this.l=new Float32Array(this.limit),this.r=new Float32Array(this.limit),this.i=0,this.length=0,this.armed=!1}write(J,Q){if(!this.armed)return;for(let W=0;W<J.length;W+=2)this.l[this.i]=(J[W]+J[W+1])*0.5,this.r[this.i]=(Q[W]+Q[W+1])*0.5,this.i=(this.i+1)%this.limit;this.length=Math.min(this.limit,this.length+J.length/2)}buffer(){let J=this.ctx.createBuffer(2,this.length,this.rate);return[this.l,this.r].forEach((Q,W)=>{let $=J.getChannelData(W),Z=this.length===this.limit?this.i:0;if($.set(Q.subarray(Z,this.length)),Z)$.set(Q.subarray(0,Z),this.length-Z);for(let H=0;H<Math.min(411,this.length);H++)$[H]*=H/411,$[this.length-1-H]*=H/411}),J}save(){if(!this.length)return;let J=this.buffer(),Q=new ArrayBuffer(this.length*4+44),W=new DataView(Q);function $(X,U){for(let G=0;G<U.length;G++)W.setUint8(X+G,U.charCodeAt(G))}function Z(X,U){W.setUint32(X,U,!0)}$(0,"RIFF"),Z(4,Q.byteLength-8),$(8,"WAVEfmt "),Z(16,16),Z(20,131073),Z(24,this.rate),Z(28,this.rate*4),Z(32,1048580),$(36,"data"),Z(40,Q.byteLength-44);let H=J.getChannelData(0),K=J.getChannelData(1);for(let X=0;X<this.length;X++)W.setInt16(44+X*4,q5(H[X]*32767,-32768,32767),!0),W.setInt16(46+X*4,q5(K[X]*32767,-32768,32767),!0);let Y=document.createElement("a");Y.download="Within Earshot of the Sea - My recording.wav",Y.href=URL.createObjectURL(new Blob([Q],{type:"audio/wav"})),Y.click(),setTimeout(()=>URL.revokeObjectURL(Y.href),8000)}}class I${constructor(){this.px=0,this.pz=2,this.yaw=0,this.level=0,this.muted=!1,this.channels=[]}start(){if(this.ctx){this.ctx.resume();return}let J=this.ctx=new AudioContext,Q=J.sampleRate;this.main=J.createGain(),this.main.gain.value=0,this.main.connect(J.destination),this.bus=J.createGain(),this.bus.channelCount=2,this.bus.channelCountMode="explicit";let W=J.createDynamicsCompressor();W.threshold.value=-16,W.knee.value=9,W.ratio.value=5,W.attack.value=0.013,W.release.value=0.28,this.bus.connect(W),W.connect(this.main),this.analyser=J.createAnalyser(),this.analyser.fftSize=1024,W.connect(this.analyser),this.samples=new Float32Array(1024);let $=J.createBuffer(2,Math.floor(Q*1.41),Q);for(let X=0;X<2;X++){let U=$.getChannelData(X);for(let G=0;G<U.length;G++)U[G]=y1(-1,1)*((U.length-G)/U.length)**5}let Z=this.reverb=J.createConvolver();Z.buffer=$;let H=J.createGain();H.gain.value=0.224,Z.connect(H),H.connect(this.bus),this.tape=new vY(J),this.capture(W),this.noise=J.createBuffer(1,Q*5,Q);let K=this.noise.getChannelData(0);for(let X=0;X<K.length;X++)K[X]=y1(-1,1);let Y=(X,U,G,N,E=1,q="bandpass")=>{let R=this.channel(U,G),M=J.createBufferSource(),F=J.createBiquadFilter();M.buffer=this.noise,M.loop=!0,M.playbackRate.value=y1(0.82,1.18),F.type=q,F.frequency.value=N,F.Q.value=E,M.connect(F),F.connect(R.gain),M.start(0,y1(0.01,4.92)),R.src=M,R.filter=F,this[X]=R};Y("rain",-4,-0.54,2270,0.71),Y("roof",0.1,-3.56,4280,0.51),Y("spray",4.26,1.36,5700,0.57),Y("wind",5.38,0.55,379,1.96),Y("sea",9.046,-1.34,191,0.58,"lowpass"),Y("hall",0,4.274,182,1.058),Y("rush",-9,-6.184,834,0.682),Y("train",-12,-6.33,128,0.71,"lowpass"),Y("rail",-12,-6.15,1124,10.96),Y("motor",0.054,-1.454,171,3.83),Y("mic",-0.374,-1.6,1500,0.91),[this.rain,this.roof,this.spray].forEach((X,U)=>{X.src.stop();let G=J.createBufferSource();G.buffer=R3(J,[2874,1821,4102][U],[3020,5360,4246][U]),G.loop=!0,G.connect(X.gain),G.start()}),this.mic.src.stop(),this.sends=[];for(let[X,U]of[["rain",-1.42],["wind",1.31],["sea",1.54],["roof",0],["rail",0],["train",0],["rush",0]]){let G=this[X],N=J.createGain();N.gain.value=0,G.low.connect(N),N.connect(this.mic.filter),this.sends.push({ch:G,bearing:U,send:N})}this.lastStep=0,this.lastClack=0,this.drops=0,this.lastTick=0,this.player=null,J.resume(),i6(this.main.gain,this.muted?0:0.93,J.currentTime,0.31)}async capture(J){let Q=this.ctx;if(Q.audioWorklet){let Z="data:text/javascript;charset=utf-8,"+encodeURIComponent(`class TapeCapture extends AudioWorkletProcessor{
    constructor(){super();this.armed=false;this.port.onmessage=e=>{this.armed=e.data;this.n=0};this.a=new Float32Array(2048);this.b=new Float32Array(2048);this.n=0}
    process(inputs){const [l,r]=inputs[0];if(this.armed&&l){
     this.a.set(l,this.n);this.b.set(r||l,this.n);this.n+=l.length
     if(this.n>=2048){this.port.postMessage([this.a,this.b]);this.n=0}
    }return true}
   }registerProcessor('tape-capture',TapeCapture)`);try{await Q.audioWorklet.addModule(Z);let H=this.tap=new AudioWorkletNode(Q,"tape-capture",{channelCount:2});H.port.onmessage=(K)=>this.tape.write(...K.data),H.port.postMessage(this.tape.armed),J.connect(H),H.connect(Q.destination);return}catch(H){console.info("Local audio buffer",H.message)}}let W=this.tap=Q.createScriptProcessor(4096,2,2);W.onaudioprocess=($)=>this.tape.write($.inputBuffer.getChannelData(0),$.inputBuffer.getChannelData(1)),J.connect(W),W.connect(Q.destination)}arm(J){if(!this.tape)return;this.tape.armed=J,this.tap?.port?.postMessage(J)}toggle(){if(this.muted=!this.muted,this.ctx)i6(this.main.gain,this.muted?0:0.93,this.ctx.currentTime,0.02)}channel(J,Q){let W=this.ctx,$=W.createGain(),Z=W.createStereoPanner(),H=W.createBiquadFilter();$.gain.value=0,H.type="lowpass",H.frequency.value=15000,$.connect(H),H.connect(Z),Z.connect(this.bus),Z.connect(this.reverb);let K={x:J,z:Q,gain:$,pan:Z,low:H};return this.channels.push(K),K}place(J,Q,W=1,$=0.27){let{x:Z,z:H,pan:K,low:Y,gain:X}=J,U=this.ctx,G=U.currentTime,N=Z-this.px,E=H-this.pz,q=Math.hypot(N,E)||0.01,R=(N*Math.cos(this.yaw)-E*Math.sin(this.yaw))/q,M=q5((-N*Math.sin(this.yaw)-E*Math.cos(this.yaw))/q,0,1);i6(K.pan,R*0.872,G),i6(Y.frequency,480+(2100+10200*W)*(0.67+M*0.33),G),i6(X.gain,Q*(0.76+M*0.24)*(0.38+0.62*W)/(1+$*q),G)}release(J){J.pan.disconnect(),J.gain.disconnect(),J.low.disconnect();let Q=this.channels.indexOf(J);if(Q!==-1)this.channels.splice(Q,1)}burst(J,Q,W,$,Z,H=0,K=0.81,Y=1,X=0.64){if(!this.ctx)return;let U=this.ctx,G=U.currentTime+H,N=this.channel(J,Q);this.place(N,$,Y,0.153);let E=U.createBufferSource(),q=U.createBiquadFilter(),R=U.createGain();q.type="bandpass",q.frequency.setValueAtTime(W,G),q.frequency.exponentialRampToValueAtTime(Math.max(28,W*X),G+Z),q.Q.value=K,R.gain.setValueAtTime(0.0001,G),R.gain.linearRampToValueAtTime(1,G+Math.min(0.024,Z*0.18)),R.gain.exponentialRampToValueAtTime(0.0001,G+Z),E.buffer=this.noise,E.connect(q),q.connect(R),R.connect(N.gain),E.start(G,y1(0,1.1)),E.stop(G+Z+0.083),E.onended=()=>this.release(N)}foley(J,Q=this.px,W=this.pz){if(!this.ctx)return;let $=(...Z)=>this.burst(Q,W,...Z);if(J==="step"){$(184,0.488,0.313),$(1803,0.092,0.218,0.048);return}if(J==="chair"||J==="wood"){$(349,0.315,0.674,0,6,0.45),$(143,0.65,0.29,0.145);return}if(J==="shutter"){$(956,0.638,0.831,0,1.7,0.34,0.43+this.lastOpen),$(207,0.733,0.817,0.021,1.2,0.43+this.lastOpen);return}if(J==="gutter"){for(let Z=0;Z<12;Z++)$(y1(540,3720),0.36,0.46,Z*0.062,y1(0.5,4),0.62,1.51);return}if(J==="gear"||J==="cup"){$(2715,0.174,0.37,0,12,1,1),$(1807,0.152,0.338,0.076,8,1,1.04);return}if(J==="crank"){$(1701,0.148,0.11,0,1.5);return}$(1389,0.21,0.188),$(344,0.31,0.206,0.068)}thump(J,Q,W,$,Z){let H=this.ctx,K=this.channel(J,Q),Y=H.currentTime+W+0.023;this.place(K,0.514*$,Z,0.085);let X=H.createOscillator(),U=H.createGain();X.frequency.setValueAtTime(y1(123,146),Y),X.frequency.exponentialRampToValueAtTime(38,Y+0.148),U.gain.setValueAtTime(0.001,Y),U.gain.linearRampToValueAtTime(1,Y+0.005),U.gain.exponentialRampToValueAtTime(0.001,Y+0.162),X.connect(U),U.connect(K.gain),X.start(Y),X.stop(Y+0.189),X.onended=()=>this.release(K)}horn(){let J=this.ctx;if(!J)return;for(let Q of[!1,!0]){let W=this.channel(Q?-4.6:9.51,Q?-4:0.77);W.foghorn=!0,W.amp=Q?0.078:0.212;let $=J.currentTime+(Q?0.908:0),Z=J.createGain(),H=J.createBiquadFilter();H.type="lowpass",H.frequency.value=Q?374:751,H.connect(Z),Z.connect(W.gain);let K=Q?132.3:132.52;for(let[Y,X]of[[1,0.7],[1.008,0.237],[2.013,0.29],[3,0.19],[4.07,0.06],[6.02,0.04]]){let U=J.createOscillator(),G=J.createGain();if(G.gain.value=X,U.frequency.setValueAtTime(K*0.91*Y,$),U.frequency.exponentialRampToValueAtTime(K*Y,$+0.267),U.frequency.linearRampToValueAtTime(K*Y*0.993,$+2.464),U.frequency.exponentialRampToValueAtTime(K*Y*0.93,$+3.031),U.connect(G),G.connect(H),U.start($),U.stop($+4.38),Y===1)U.onended=()=>this.release(W)}Z.gain.setValueAtTime(0.001,$),Z.gain.linearRampToValueAtTime(1,$+0.48),Z.gain.linearRampToValueAtTime(0.88,$+2.354),Z.gain.exponentialRampToValueAtTime(0.001,$+(Q?4.264:3.21))}}play(J){if(!this.tape.length||this.player)return;let Q=this.ctx,W=Q.createBufferSource();W.buffer=this.tape.buffer(),this.player=W,W.connect(this.main),i6(this.bus.gain,0.23,Q.currentTime,0.1),W.onended=()=>{this.player=null,i6(this.bus.gain,1,Q.currentTime,0.08),J()},W.start()}stop(){if(this.player)this.player.stop(),this.player=null}update(J,Q){if(!this.ctx)return;let W=this.ctx,$=J.t;if(this.px=Q.pos.x,this.pz=Q.pos.z,this.yaw=Q.yaw,this.lastUpdate&&W.currentTime-this.lastUpdate<0.034)return;this.lastUpdate=W.currentTime,this.analyser.getFloatTimeDomainData(this.samples),this.level=Math.sqrt(this.samples.reduce((q,R)=>q+R*R,0)/this.samples.length);let Z=this.px>3.74,H=J.horn,K=J.wheel,Y=(q)=>0.15+Math.pow(Math.max(0,Math.cos(H-q)),6)*1.12,X=Z?1:Math.max(J.wind,J.balcony*0.87),U=Z?0.97:Math.max(J.tracks,J.balcony*0.47),G=J.train,N=(0.26+0.66*K)*(J.rec?1:0.27);this.lastOpen=Z?0:J.rain*0.55,this.place(this.rain,0.116*(1+Math.sin($*0.92)*0.135),Z?0.08:J.rain),this.place(this.roof,0.102*(1+Math.sin($*0.78)*0.28),Z?0.29:J.tracks),this.place(this.spray,Z?0.155:0.063,X),this.place(this.wind,0.129*(0.9+0.38*Math.sin($*0.668)+0.105*Math.sin($*1.36)),X,0.081),i6(this.wind.filter.frequency,293+76*Math.sin($*0.543),W.currentTime),this.place(this.sea,0.366*(1+0.353*Math.sin($*0.507)),X,0.066),this.place(this.hall,0.096,J.door),this.place(this.motor,J.rec?0.097:0);for(let q of this.sends){let R=q.bearing||Math.atan2(q.ch.x,-q.ch.z);i6(q.send.gain,Y(R),W.currentTime)}this.place(this.mic,(0.93+N*1.35)*(J.rec?1:0.41),1),i6(this.mic.filter.frequency,104*Math.pow(38,K),W.currentTime);for(let q of[this.train,this.rail,this.rush])q.x=q5((J.rel-10)*1.73,-14,14);let E=1+0.168*Math.sin(10.21*$)+0.06*Math.sin(35.71*$);if(this.place(this.train,G*1.37*E,U,0.071),this.place(this.rush,G*0.206*E,U,0.071),this.place(this.rail,G*0.205,U,0.072),i6(this.rail.filter.frequency,875+388*(1-q5(J.rel/22,0,1))+37*Math.sin($*0.81),W.currentTime),G>0.14&&$>this.lastClack){this.lastClack=$+y1(0.688,0.724);for(let q of[0,0.124,0.456,0.588])this.burst(this.train.x*0.48,-3.9,q===0?227:326,2.218*G,0.413,q,1.093,U),this.burst(this.train.x*0.51,-4.03,1577,0.873*G,0.162,q+0.016,0.797,U),this.thump(this.train.x*0.55,-4.03,q,G,U)}for(let q of this.channels)if(q.foghorn)this.place(q,q.amp,X,0.028);if($>this.drops){this.drops=$+y1(0.109,0.421);let q=Math.random()>0.45;this.burst(q?-3.83:4.091,y1(-1.263,1.25),y1(891,3907),y1(0.062,0.164),y1(0.074,0.236),0,y1(2,6),q?J.rain:X,1.53)}if(Math.floor($)>this.lastTick)this.lastTick=Math.floor($),this.burst(-2.01,3.03,this.lastTick%2?1083:1496,0.091,0.102);if(J.walking&&$>this.lastStep)this.lastStep=$+0.482,this.foley("step")}}var yJ=(...J)=>new A(...J),{clamp:fY,smoothstep:A$}=X6;function yY(){return{phase:"intro",t:0,dt:0,rel:-600,train:0,tracks:0.23,wind:0.088,rain:0.035,door:0.98,balcony:0,car:0,horn:0.32,wheel:0.5,lever:0,lamp:0,walking:0,gear:!1,spin:0,attention:0,rec:!1,played:!1,playing:!1,asked:!1,seat:!1,paused:!1,pending:!1,finish:!1,manual:!1,opened:!1}}var O3={welcome:"Come in. Hold the door. It has a long-standing feud with the wind.",invitation:"The last train’s due soon. I want to listen for something here. Will you stay?",horn:"Turn it a little toward the arch. Sound curls around the stone there.",wheel:"Hold it there. Hear how close the water is now?",record:"Go ahead. I’ll lower the needle. You choose what we keep.",sit:"It’s lovely here with you. The chair does wobble a bit.",replay:"I missed that creak the first time.",hold:"I’ll hold it. Now you’ve got both hands free.",gear:"My first repair. That tooth is ugly, but it’s mine.",shutter:"Hear that? The bakery shutters. They’ll rattle again in a second.",first:"It’s been ages since I heard it from here.",invitation2:"Let’s go out on the balcony. We should hear it better out there.",here:"I’ll be just outside the door. I can hear it fine from here.",balcony:"Yes. Right here.",quiet:"I’ll stay a little longer.",together:"In a moment you’ll hear the wheels going over the rail joints.",cup:"Yours is on the left. I put it well away from the papers.",wait:"Listen. Beyond the houses.",gear2:"Want me to show you the new tooth?"};class T${constructor(J,Q,W,$){this.s=J,this.v=Q,this.a=W,this.screen=$,this.spoken=new Set,this.jobs=[],this.slides={},this.time=0,this.nextStep=0}later(J,Q){this.jobs.push({at:this.s.t+J,call:Q})}say(J,Q=!1,W=!0){let $=this.s;if(W&&this.spoken.has(J)||$.phase!=="inside"||!Q&&(this.until>$.t||$.dragging||$.playing))return!1;this.spoken.add(J);let Z=O3[J],H=fY(2+Z.length*0.056,3.8,6.65);return this.until=$.t+H,$.attention=$.t+H-0.47,this.v.eira.say(["gear","sit","balcony","first","quiet","welcome"].includes(J)?"warm":"curious",H),this.screen.speech(Z),!0}slide(J,Q,W=0.86){this.slides[J]={start:this.s[J],to:Q,duration:W,at:this.s.t}}begin(J){let Q=this.s,W=this.v;if(Q.phase="inside",Q.t=0,Q.duration=J?87:600,Q.rel=-Q.duration,this.a.start(),this.say("welcome",!0),W.route([1.37,2.18],[1.727,1.083],[1.717,-0.47]),W.travel([0,1.543,1.79],[0,1.219,-1.62],3.8),this.later(4.7,()=>{if(!Q.doorSet)this.slide("door",0.143,1.73)}),this.later(6.5,()=>this.say("invitation")),this.later(8,()=>this.screen.tip("WASD to walk · Drag to look · Tap an object",7,!0)),this.later(18,()=>this.steps()),this.later(30,()=>this.bakery()),this.later(46,()=>this.listenToCar()),this.later(56,()=>this.drain()),!J)for(let $=1;$<=6;$++)this.later(90*$+4,()=>this.steps()),this.later(90*$+34,()=>this.drain()),this.later(90*$+52,()=>this.listenToCar())}steps(){if(this.s.rel>-18&&this.s.rel<83)return;for(let J=0;J<10;J++)this.later(J*0.516,()=>this.a.burst(0.806,6.42-J*0.256,204+22*J,0.271+J*0.034,0.463,0,0.91,0.39+this.s.door*0.55));this.later(6.72,()=>this.a.burst(-1.28,1.91,443,0.312,0.828,0,9,0.9,0.647))}bakery(){if(this.s.rel>-20&&this.s.rel<82)return;this.a.foley("shutter",-4.1,-0.28),this.later(0.59,()=>this.say("shutter")),this.later(4.07,()=>this.a.foley("shutter",-4.2,-0.44))}drain(){if(this.s.rel>-16&&this.s.rel<80)return;this.a.foley("gutter",-3.98,-0.161),this.later(0.413,()=>this.a.foley("gutter",-3.98,-0.174))}listenToCar(){if(this.s.rel>-16&&this.s.rel<80)return;this.carAt=this.s.t,this.later(1.02,()=>this.a.burst(-4.071,1.451,597,0.59,2.52,0,0.591,0.275+this.s.rain*0.7,0.35))}advance(){if(!this.s.seat||this.s.rel>=-8)return;this.s.duration=this.s.t+7.5,this.v.travel([-0.934,1.399,-0.107],[-1.445,1.53,-3.489],2.42),this.screen.tip("Time passes. The table starts to tremble.",3),this.screen.tools()}record(J,Q=!0){let W=this.s;if(W.pending=!1,Q)W.manual=!0;if(J===W.rec){this.slide("lever",J?1:0,0.14);return}if(W.playing)this.playback();W.rec=J,this.a.arm(J),this.slide("lever",J?1:0,0.247),this.a.foley("switch",0.57,-1.433),this.screen.tools()}playback(){let J=this.s;if(J.playing){this.a.stop(),J.playing=!1,this.screen.tools();return}if(J.rec)this.record(!1);if(!this.a.tape?.length){this.screen.tip("The paper’s still blank. Lower the red lever.",3.5);return}J.playing=!0,this.a.play(()=>{J.playing=!1,this.screen.tools()}),this.screen.tools(),this.later(1.07,()=>{if(J.playing)this.say("replay",!0)})}helpRecord(J=!0){let Q=this.s,W=this.v;if(Q.pending||Q.rec||Q.rel>22)return;if(J)this.say("record",!0,!1);Q.pending=!0;let $=[];if(W.eira.root.position.x<-0.5)$.push([-1.69,0.422],[0.628,0.493]);$.push([1.21,0.021],[0.898,-0.684]),W.route(...$),Q.assist=null,this.onArrival=()=>{if(!Q.pending||Q.rel>23)return;if(!Q.manual&&!J&&!Q.touchedHorn)this.slide("horn",0.041,1.44);this.slide("lamp",1,1.132),Q.assist={point:yJ(0.607,1.327,-1.133),side:"r",start:Q.t,end:Q.t+2.25},this.later(0.974,()=>{if(Q.pending&&Q.rel<23)this.record(!0,!1)}),this.later(2.41,()=>{if(Q.rel<34)W.route([1.686,-0.923],[1.668,-1.502])})}}meet(J){let Q=this.s,W=this.v;if(Q.pending||Q.rel>-21||Q.t<4.2||Q.seat)return;let $=W.eira.root.position.x<0?-1:1,Z=(K)=>$*K<0?[[$*1.72,0.412],[Math.sign(K)*1.71,0.412]]:[],H={rain:[...Z(-1),[-2.385,0.066],[-3.083,-1.033]],tracks:[...Z(1),[1.751,-1.645],[1.632,-2.564],[0.967,-2.654]],wind:[...Z(1),[2.058,0.813],[3.13,0.561]],lamp:[...Z(1),[1.6,-0.749],[1.546,-1.624]]};W.route(...H[J]),Q.assist=null,this.onArrival=()=>{if(Q.rel>-21||Q.pending)return;let K=J==="lamp"?yJ(1.023,1.36,-1.786):this.v.room.windows.find((Y)=>Y.id===J).pivot.localToWorld(yJ(0.069,0.563,0.06));if(Q.assist={point:K,side:J==="tracks"?"r":"l",start:Q.t,end:Q.t+(J==="lamp"?2.97:7.6)},J==="lamp")this.slide("lamp",1,1.31);else if(Q[J]>0.35)this.say("hold");this.later(J==="lamp"?3.2:7.74,()=>{if(Q.rel<-21&&!Q.pending&&W.path.length===0)if(J==="tracks")W.route([1.714,-2.583],[1.69,-1.353]);else W.route([J==="rain"?-1.697:1.757,-0.92])})}}talk(){let J=this.s;if(J.gear){this.say("gear",!0,!1);return}if(J.rel>=46){this.say(J.rel<63?"invitation2":J.opened?"quiet":"here",!0,!1);return}if(J.rel>23){this.say("wait",!0,!1);return}if(!J.pending&&!J.rec)this.helpRecord();else this.say(J.rel>-10?"together":"horn",!0,!1)}step(J){let Q=this.s,W=this.v,$=this.a,Z=Q.rel;Q.t+=J,Q.rel=Q.t-Q.duration;let H=(Y)=>Z<Y&&Q.rel>=Y;if(this.until&&Q.t>=this.until)this.screen.speech(""),this.until=0;if(Q.train=A$(Q.rel,-8,3)*(1-A$(Q.rel,16,24)),Q.car=this.carAt?fY((Q.t-this.carAt)/4.21,0,1):0,!W.path.length&&this.onArrival){let Y=this.onArrival;this.onArrival=null,Y()}if(W.path.length&&Q.t>this.nextStep)this.nextStep=Q.t+0.498,$.foley("step",W.eira.root.position.x,W.eira.root.position.z);if(H(-19)&&Q.seat&&!Q.manual&&!Q.rec)this.helpRecord(!1);if(H(-6.9)){if(Q.seat&&!Q.rec&&!Q.manual&&!Q.pending)this.helpRecord(!1);if(Q.t>12&&!Q.dragging)this.say("together")}if(H(26.4))$.horn(),W.eira.say("attention",2,!1);if(H(32.4)){if(Q.pending=!1,Q.rec)this.record(!1,!1);this.say("first",!0)}if(H(37.39))$.horn(),W.eira.say("amused",3.65,!1);if(H(44.6)){if(Q.rec)this.record(!1,!1);Q.assist=null,this.onArrival=null,this.say("invitation2",!0);let Y=W.eira.root.position;if(Y.x<-1)W.route([Y.x,0.263],[0.582,0.369],[2.256,0.308],[3.24,-0.617]);else if(Y.z<-2.18)W.route([1.639,-2.618],[1.72,-0.814],[3.24,-0.617]);else W.route([2.331,-0.531],[3.24,-0.617]);this.onArrival=()=>{Q.assist={point:yJ(3.683,1.074,-1.147),side:"l",start:Q.t,end:Q.t+1.605},this.later(0.575,()=>{this.slide("balcony",1,1.356),$.foley("wood",3.735,-0.654)}),this.later(1.71,()=>{W.route([4.32,-0.729],[4.691,-1.345],[5.246,-1.507]),Q.invited=!0,this.screen.tools()})}}if(H(55.8)&&!Q.opened)this.say("here");if(H(64.39))$.horn(),W.eira.say("warm",3.68,!1);if(H(69.7))this.say("balcony",!0);if(H(77.39))this.say("quiet",!0),Q.finish=!0,this.later(6.65,()=>{this.screen.tools(),this.screen.tip("Stay a while or take the stairs",5)});if(Q.rel>99&&Q.rel>(this.nextHorn||109))$.horn(),this.nextHorn=Q.rel+62.07;if(Q.opened&&Q.rel>69.7&&!Q.lateHorn&&!this.heardHere)if(Q.rel<71)this.heardHere=!0;else Q.lateHorn=!0,this.later(2.071,()=>{$.horn(),this.later(4.413,()=>this.say("balcony",!0,!1))});for(let[Y,X]of Object.entries(this.slides)){let U=A$(Q.t-X.at,0,X.duration);if(Q[Y]=X.start*(1-U)+X.to*U,U>=1)delete this.slides[Y]}let K=this.jobs.filter((Y)=>Q.t>=Y.at);if(this.jobs=this.jobs.filter((Y)=>Q.t<Y.at),K.forEach((Y)=>Y.call()),H(-8)||H(23))this.screen.tools()}}var _1=(J)=>document.getElementById(J),O1=(J,Q=!0)=>_1(J).hidden=!Q,V8=_1("canvas"),i=yY(),k1=new I$,v$=matchMedia("(pointer:coarse)").matches,M3={enter:'<path d="M3 12h17m-7-7 7 7-7 7"/>',phones:'<path d="M3 16v-4a9 9 0 0 1 18 0v4M3 14c0-1 .9-2 2-2h1c1 0 2 1 2 2v5a2 2 0 0 1-2 2H5c-1 0-2-1-2-2zM21 14c0-1-.9-2-2-2h-1c-1 0-2 1-2 2v5a2 2 0 0 0 2 2h1c1 0 2-1 2-2z"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="2.6"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>',large:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>'};function gY(J,Q){J.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+M3[Q]+"</svg>"}document.querySelectorAll("[data-icon]").forEach((J)=>gY(J,J.dataset.icon));var bJ={tracks:"Shutter above the tracks",rain:"Courtyard window",wind:"Bay window",horn:"Turn the horn",wheel:"Adjust the wheel",lever:"Lower the needle",gear:"Pick up the gear",eira:"Ask Eira to record",play:"Play recording",seat:"Sit together",lamp:"Turn the lamp",door:"Stairwell door",balcony:"Balcony door",cup:"Cup of tea",drum:"Inspect phonograph"},L3=["horn","wheel","lever"],gJ=["tracks","rain","wind","door","balcony"],S$=[...L3,...gJ],h0,H1,y6=null,D8=null,M7=0,bY=0,pY=0,xJ=0,s9=[0,0],L7=new Set,j$=(J,Q,W)=>{J.style.left=Math.round(Q)+"px",J.style.top=Math.round(W)+"px"},P6=()=>i.phase==="inside"&&!i.paused;function f$(J,Q){let W=_1(J);W.replaceChildren();for(let[$,Z,H]of Q){let K=document.createElement("button");if(K.textContent=$,K.onclick=Z,H)K.id=H;W.append(K)}}var s1={speech(J){if(_1("speech").textContent=J,_1("beside").textContent=J,O1("speech",!!J),!J)O1("beside",!1),O1("name",!1)},tip(J,Q=3,W=!1){if(W&&v$)J="Drag the background to look around. Tap the floor to walk or an object to pick it up.";_1("tip").textContent=J,O1("tip"),pY=M7+Q},tools(){let J=[];if(i.gear)J.push(["Show Eira",()=>{i.presented=!0,k3(),H1.talk()},"present"],["Put it back",()=>k8("gear"),"returnGear"]);else if(P6()){if(i.seat){if(i.rel<-8)J.push(["Wait for the train",()=>H1.advance(),"waitTrain"]);J.push(["Stand up",x$,"stand"])}if(i.playing)J.push(["Stop",()=>H1.playback(),"stop"]);if(i.invited&&!i.opened)J.push(["Join Eira on the balcony",g$,"join"]);if(i.finish&&i.rel>=83){if(!i.seat&&!i.playing&&k1.tape?.length)J.push(["Play it back",()=>H1.playback(),"listen"]);J.push(["To the stairs",b$,"leave"])}else if(i.opened&&h0.pos.x>3.64)J.push(["To the workshop",p$,"return"])}f$("tools",J)}};function k3(){let J=h0.eira.root.position;h0.travel(h0.pos.toArray(),[J.x,1.365,J.z],0.723)}function V3(){if(document.body.classList.toggle("away",P6()&&performance.now()-xJ>3680),!P6()||y6){O1("hover",!1);return}let[J,Q]=D8&&performance.now()-xJ<2600?D8:[innerWidth*0.5,innerHeight*0.5],W=y$(J,Q);if(i.gear)W=null;if(V8.style.cursor=W?S$.includes(W)?"grab":"pointer":"default",!W||v$||!D8||performance.now()-xJ>2490||i.t<4){O1("hover",!1);return}let $={lever:i.rec?"Lift the needle":"Lower the needle",eira:i.rec||i.pending||i.rel>22?"Eira":bJ.eira,seat:i.seat?"Stand up":"Sit together",play:i.playing?"Stop recording":bJ.play,drum:bJ.drum,door:i.finish?"Take the stairs":"Stairwell door"}[W]||bJ[W],Z=_1("hover"),H=$+(S$.includes(W)?"  ↔":"");if(Z.textContent!==H)Z.textContent=H;O1("hover"),j$(Z,Math.min(innerWidth-Z.offsetWidth-13,J+17),Math.min(innerHeight-91,Q+21))}function y$(J,Q){if(i.phase!=="inside"||i.t<1.556)return null;let W=h0.hit(J,Q);if(W==="gear"&&i.gear)return"gear";if(W==="seat"&&i.seat)return null;return W}function D3(){if(_1("speech").hidden)return;let Q=h0.eira.root.position,W=h0.project(j1(Q.x,1.641,Q.z)),$=_1("beside"),Z=_1("name"),H=W&&W[0]>25&&W[0]<innerWidth-25&&W[1]>-20&&W[1]<innerHeight*0.59&&!i.gear&&innerWidth>826;if(O1("beside",H),O1("name",H),!H)return;let K=W[0],Y=W[1],X=n1(258/Math.max(0.5,h0.pos.distanceTo(j1(Q.x,1.37,Q.z))),65,166),U=K<innerWidth*0.48?K+X:K-X-$.offsetWidth;U=n1(U,24,innerWidth-$.offsetWidth-24);let G=n1(Y+19,84,innerHeight-$.offsetHeight-156);j$($,U,G),j$(Z,U+8,G-23)}function xY(J){if(i.phase!=="intro"||!document.body.classList.contains("ready"))return;H1.begin(J),_1("intro").style.opacity=0,_1("intro").style.pointerEvents="none",setTimeout(()=>O1("intro",!1),1200),O1("nav"),O1("play"),O1("aim",!v$)}function F5(J){if(i.phase!=="inside")return;if(i.paused=J,L7.clear(),y6=null,i.dragging=!1,s9=[0,0],O1("pause",J),O1("nav",!J),O1("play",!J),!J){k1.ctx?.resume(),s1.tools();return}k1.ctx?.suspend();let Q=[];if(k1.tape?.length)Q.push(["Save WAV",()=>k1.tape.save(),"download"]);Q.push(["Take the stairs",()=>{F5(!1),b$()}]),f$("links",Q)}function b$(){if(!P6())return;if(i.rec)H1.record(!1);if(i.playing)H1.playback();i.gear=!1,i.phase="leaving",i.seat=!1,h0.eira.say("warm",5),i.attention=i.t+5,L7.clear(),O1("nav",!1),_1("tools").replaceChildren(),O1("hover",!1),O1("aim",!1),O1("tip",!1),s1.speech("Good night. There’s water on the bottom step."),h0.room.door.rotation.y=1.47,i.door=1;let J=()=>{h0.travel([0,1.52,3.911],[0.42,1.34,6.17],2.42,()=>{i.phase="end",O1("play",!1),O1("exit"),k1.main.gain.setTargetAtTime(0,k1.ctx.currentTime,0.577);let Q=[];if(k1.tape.length)Q.push(["Save WAV",()=>k1.tape.save()]);Q.push(["Another evening",()=>location.reload(),"repeat"]),f$("again",Q)})};if(h0.pos.x>3.73)h0.travel([2.62,1.521,-0.466],[0,1.45,3.2],1.3,()=>h0.travel([0,1.52,1.55],[0,1.4,4],1.76,J));else h0.travel([0,1.532,1.65],[0.059,1.27,5.854],1.93,J)}function x$(){i.seat=!1,h0.travel([-0.543,1.558,0.482],[-0.32,1.186,-1.685],0.818),k1.foley("chair"),s1.tools()}function lY(){if(i.seat){x$();return}i.seat=!0,k1.foley("chair",-0.4,-0.54),h0.travel([-0.873,1.357,-0.09],[-0.802,1.421,-2.841],1.304,()=>{H1.say("sit",!0),s1.tools()}),s1.tools()}function g$(){if(!P6())return;if(i.seat=!1,i.balcony<0.68)H1.slide("balcony",1,1.05);let J=()=>h0.travel([4.224,1.502,-0.637],[8.49,1.446,-1.474],1.96,()=>{i.opened=!0,s1.tools()});if(h0.pos.x>3.46)J();else{let Q=()=>h0.travel([3.062,1.544,-0.706],[7.82,1.408,-0.509],1.28,J);if(h0.pos.x<1.6)h0.travel([1.745,1.524,0.316],[3.833,1.371,-0.645],1.35,Q);else Q()}s1.tools()}function p$(){i.seat=!1,H1.slide("balcony",1,0.87),h0.travel([4.281,1.51,-0.738],[0,1.432,-1.353],0.816,()=>h0.travel([2.415,1.512,-0.295],[0,1.369,-1.348],1.366,()=>s1.tools()))}function h$(J){if(i.seat&&J==="drum")i.seat=!1;let W={drum:[[0.088,1.582,-0.046],[0,1.284,-1.479]],tracks:[[1.493,1.523,-2.36],[0.18,1.578,-4.58]],rain:[[-2.639,1.493,-0.111],[-3.933,1.386,-0.441]],wind:[[2.636,1.517,1.237],[4.713,1.532,1.394]],door:[[0.18,1.514,1.53],[0.043,1.257,3.837]]}[J];if(!W)return;i.seat=!1,s1.tools();let $=()=>h0.travel(...W,1.158);if(J==="tracks")h0.travel([1.681,1.521,-0.388],[0.571,1.672,-3.608],0.96,$);else $()}function k8(J){if(!J||!P6())return;if(i.gear&&J!=="gear"&&J!=="eira")return;if(J==="eira"){if(i.gear)i.presented=!0;if(H1.talk(),!i.gear&&!i.rec&&i.rel<23&&!i.seat&&h0.pos.z>0.81)h0.travel([0,1.526,1.627],[0.419,1.341,-1.559],0.718)}else if(J==="seat")lY();else if(J==="gear"){if(k1.foley("gear"),i.gear=!i.gear,i.presented=!1,i.gear)i.spin=0.324,O1("hover",!1),s1.tip("Drag the gear to turn it",3.3);s1.tools()}else if(J==="cup")k1.foley("cup",-0.91,-1.236),H1.say("cup",!0);else if(J==="play")H1.playback();else if(J==="lever")H1.record(!i.rec);else if(J==="drum")h$("drum");else if(J==="lamp")k1.foley("switch",0.96,-1.73),H1.slide("lamp",1-i.lamp,0.47);else if(J==="horn")H1.slide("horn",i.horn>0.6?-1.27:i.horn+0.76,0.615),i.touchedHorn=!0,H1.say("horn"),k1.foley("crank",-0.33,-1.54);else if(J==="wheel")H1.slide("wheel",i.wheel>0.8?0.097:i.wheel+0.156,0.31),H1.say("wheel"),k1.foley("crank",-0.5,-1.21);else if(J==="door"&&i.finish)b$();else if(J==="balcony"&&i.balcony>0.576)if(h0.pos.x<3.76)g$();else p$();else if(gJ.includes(J)){if(J==="door")i.doorSet=!0;if(H1.slide(J,i[J]>0.5?0.02:0.984,1.067),k1.foley("wood"),["rain","tracks","wind"].includes(J)){if(i[J]<0.5&&h0.pos.x<3.46)h$(J),H1.meet(J)}if(J==="balcony"&&i.balcony<0.5)s1.tip("Tap the threshold or walk onto the balcony",4)}}function B3(J){if(!P6())return;if(D8=[J.clientX,J.clientY],xJ=performance.now(),!y6||y6.pointer!==J.pointerId)return;let Q=y6,W=J.clientX-Q.x,$=J.clientY-Q.y;if(!Q.moved&&Math.hypot(W,$)>4){if(Q.moved=!0,i.dragging=!0,O1("hover",!1),Q.action)delete H1.slides[Q.id]}if(!Q.moved)return;if(i.gear){i.spin=Q.spin+W*0.016+$*0.013;return}if(Q.action){let Z=Q.id,H=Z==="lever"?$+W*0.37:W-$*0.54;if(Z==="horn")i.horn=n1(Q.base+H*0.011,-1.632,1.632);else if(gJ.includes(Z)){let K=Z==="balcony"?1:-1,Y=$*0.43+K*W;i[Z]=n1(Q.base+Y*0.006,0,1)}else i[Z]=n1(Q.base+H*(Z==="lever"?0.011:0.0039),0,1);if(!Q.click||M7-Q.click>0.109)k1.foley(gJ.includes(Z)?"wood":"crank"),Q.click=M7}else h0.look(J.clientX-Q.lastX,J.clientY-Q.lastY);Q.lastX=J.clientX,Q.lastY=J.clientY}function z3(J){if(!P6()||J.button>0)return;V8.setPointerCapture(J.pointerId);let Q=y$(J.clientX,J.clientY);y6={id:Q,pointer:J.pointerId,x:J.clientX,y:J.clientY,lastX:J.clientX,lastY:J.clientY,action:S$.includes(Q),base:i[Q],spin:i.spin}}function _3(J){if(!y6||y6.pointer!==J.pointerId)return;let Q=y6,W=Q.id;if(y6=null,i.dragging=!1,!P6())return;if(!Q.moved){if(W)k8(W);else if(!i.gear&&J.clientY>innerHeight*0.545){let $=h0.ground(J.clientX,J.clientY);if(!$)return;if($.x>3.359&&$.z>-2.631&&$.z<1.5&&i.balcony>0.5){g$();return}if(h0.pos.x>3.76&&$.x<3.76){p$();return}if(i.seat)x$();let Z=n1($.x,-3.11,3.183),H=n1($.z,-2.472,2.658);if(H<-0.731&&Math.abs(Z)<1.552){h$("drum");return}if(H>2.42&&Math.abs(Z)>1.277)return;h0.travel([Z,1.54,H],null,n1(h0.pos.distanceTo($)*0.372,0.529,2.34))}}else if(!i.gear){if(W==="lever")H1.record(i.lever>0.5);if(W==="horn")i.touchedHorn=!0,H1.say("horn");if(W==="wheel")H1.say("wheel");if(W==="door")i.doorSet=!0;if(["rain","tracks","wind"].includes(W))H1.meet(W)}D8=null}function C3(){_1("long").onclick=()=>xY(!1),_1("short").onclick=()=>xY(!0),_1("sound").onclick=()=>{k1.toggle(),gY(_1("sound"),k1.muted?"mute":"sound")},_1("help").onclick=()=>F5(!0),_1("resume").onclick=()=>F5(!1),_1("large").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{s1.tip("Full screen unavailable")}},addEventListener("resize",()=>h0.resize()),addEventListener("blur",()=>{L7.clear(),y6=null,i.dragging=!1,s9=[0,0]}),document.addEventListener("visibilitychange",()=>{if(document.hidden&&P6())F5(!0)}),addEventListener("keydown",(W)=>{if(W.code==="Escape"){if(i.gear)k8("gear");else F5(!i.paused);return}if(!P6()||W.repeat)return;if(L7.add(W.code),W.code==="Space"){if(W.preventDefault(),i.seat)H1.advance()}if(W.code==="KeyE")k8(y$(innerWidth*0.5,innerHeight*0.5));if(i.gear&&W.code!=="KeyQ")return;if(W.code==="KeyF")k8("drum");if(W.code==="KeyQ")k8("eira");if(W.code==="KeyR")k8("lever");if(W.code==="KeyC")lY()}),addEventListener("keyup",(W)=>L7.delete(W.code)),V8.onpointermove=B3,V8.onpointerdown=z3,V8.onpointerup=_3,V8.onpointercancel=()=>{y6=null,i.dragging=!1};let J=_1("stick");function Q(W){if(!J.hasPointerCapture(W.pointerId))return;let $=J.getBoundingClientRect();s9=[n1((W.clientX-$.x-$.width/2)/32,-1,1),n1((W.clientY-$.y-$.height/2)/32,-1,1)],J.children[0].style.transform="translate("+s9[0]*28+"px,"+s9[1]*28+"px)"}J.onpointerdown=(W)=>{J.setPointerCapture(W.pointerId),Q(W)},J.onpointermove=Q,J.onlostpointercapture=()=>{s9=[0,0],J.children[0].style.transform=""}}var n9=(J)=>+L7.has(J);function w3(J){let Q=n9("ArrowRight")-n9("ArrowLeft"),W=n9("ArrowDown")-n9("ArrowUp");if(Q||W)h0.look(Q*J*innerWidth*0.671,W*J*innerHeight*0.583),D8=null;let $=n9("KeyD")-n9("KeyA")+s9[0],Z=n9("KeyS")-n9("KeyW")+s9[1];if(i.walking=0,!i.gear&&i.t>1.977&&($||Z)){if(i.seat)i.seat=!1,s1.tools();let H=1.94*J/Math.max(1,Math.hypot($,Z));h0.move($*H,Z*H,i),D8=null,h0.walk+=J*1.52,i.walking=1}else if(h0.go&&h0.go.from.distanceTo(h0.go.end)>0.978)h0.walk+=J*1.39,i.walking=1;if(h0.pos.x>3.914&&!i.opened)i.opened=!0,s1.tools();if(h0.pos.x<3.43&&i.opened)i.opened=!1,s1.tools();H1.step(J),k1.update(i,h0)}function mY(J){let Q=n1((J-bY)/1000,0,0.108);if(bY=J,!document.hidden&&!i.paused&&i.phase!=="end"){if(M7+=Q,i.dt=Q,P6())w3(Q);else if(i.phase==="leaving")k1.update(i,h0);if(h0.step(M7,i,k1.level),P6()){if(D3(),J-(i.hotAt||0)>79)V3(),i.hotAt=J}if(M7>pY)O1("tip",!1)}requestAnimationFrame(mY)}async function P3(){h0=new P$(V8),H1=new T$(i,h0,k1,s1),await h0.load(),C3(),h0.step(0,i,0),document.body.classList.add("ready"),requestAnimationFrame(mY)}P3().catch((J)=>{console.error(J),_1("loading").textContent="This game needs a modern browser with WebGL 2. "+J.message});})();
