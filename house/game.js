(()=>{var RK="187";var LK=0,i5=1,MK=2;var B9=1,DK=2,X1=3,s8=0,K7=1,f6=2,k9=0,WJ=1,_9=2,o5=3,a5=4,VK=5;var U1=100,BK=101,kK=102,_K=103,CK=104,PK=200,zK=201,wK=202,IK=203,AK=204,TK=205,SK=206,jK=207,vK=208,yK=209,fK=210,hK=211,bK=212,xK=213,gK=214,pK=0,lK=1,mK=2,r5=3,uK=4,dK=5,cK=6,nK=7,sK=0,iK=1,oK=2,$8=0,t5=1,e5=2,JW=3,QW=4,WW=5,$W=6,ZW=7;var $J=301,G1=302,E1=303,RQ=304,Z8=1000,N1=1001,LQ=1002,n7=1003,MQ=1004;var C9=1005;var H7=1006,q1=1007;var s7=1008;var i7=1009,aK=1010,rK=1011,ZJ=1012,KW=1013,i8=1014,A8=1015,K8=1016,HW=1017,YW=1018,P9=1020,tK=35902,eK=35899,JH=1021,QH=1022,T8=1023,F1=1026,o8=1027,WH=1028,XW=1029,z9=1030,UW=1031;var GW=1033,DQ=33776,VQ=33777,BQ=33778,kQ=33779,EW=35840,NW=35841,qW=35842,FW=35843,OW=36196,RW=37492,LW=37496,MW=37488,DW=37489,_Q=37490,VW=37491,BW=37808,kW=37809,_W=37810,CW=37811,PW=37812,zW=37813,wW=37814,IW=37815,AW=37816,TW=37817,SW=37818,jW=37819,vW=37820,yW=37821,fW=36492,hW=36494,bW=36495,xW=36283,gW=36284,CQ=36285,pW=36286;var lW=2300,PQ=2301;var mW=0,KJ=1,O1=2;var uW=0,$H=1,w9="",i6="srgb",z7="srgb-linear",dW="linear",L6="srgb";var ZH=512,KH=513,HH=514,cW=515,YH=516,XH=517,nW=518,sW=519;var iW="300 es",oW=2000;function zX(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function wX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function $1(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function UH(){let J=$1("canvas");return J.style.display="block",J}var BZ={},Z1=null;function t1(...J){let Q="THREE."+J.shift();if(Z1)Z1("log",Q,...J);else console.log(Q,...J)}function GH(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let W=J[1];if(W&&W.isStackTrace)J[0]+=" "+W.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function I0(...J){J=GH(J);let Q="THREE."+J.shift();if(Z1)Z1("warn",Q,...J);else{let W=J[0];if(W&&W.isStackTrace)console.warn(W.getError(Q));else console.warn(Q,...J)}}function x0(...J){J=GH(J);let Q="THREE."+J.shift();if(Z1)Z1("error",Q,...J);else{let W=J[0];if(W&&W.isStackTrace)console.error(W.getError(Q));else console.error(Q,...J)}}function M9(...J){let Q=J.join(" ");if(Q in BZ)return;BZ[Q]=!0,I0(...J)}function EH(J,Q,W){return new Promise(function($,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,W);break;default:$()}}setTimeout(K,W)})}var NH={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class H8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let W=this._listeners;if(W[J]===void 0)W[J]=[];if(W[J].indexOf(Q)===-1)W[J].push(Q)}hasEventListener(J,Q){let W=this._listeners;if(W===void 0)return!1;return W[J]!==void 0&&W[J].indexOf(Q)!==-1}removeEventListener(J,Q){let W=this._listeners;if(W===void 0)return;let $=W[J];if($!==void 0){let Z=$.indexOf(Q);if(Z!==-1)$.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let W=Q[J.type];if(W!==void 0){J.target=this;let $=W.slice(0);for(let Z=0,K=$.length;Z<K;Z++)$[Z].call(this,J);J.target=null}}}var $7=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kZ=1234567,i1=Math.PI/180,D9=180/Math.PI;function o7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,W=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return($7[J&255]+$7[J>>8&255]+$7[J>>16&255]+$7[J>>24&255]+"-"+$7[Q&255]+$7[Q>>8&255]+"-"+$7[Q>>16&15|64]+$7[Q>>24&255]+"-"+$7[W&63|128]+$7[W>>8&255]+"-"+$7[W>>16&255]+$7[W>>24&255]+$7[$&255]+$7[$>>8&255]+$7[$>>16&255]+$7[$>>24&255]).toLowerCase()}function s0(J,Q,W){return Math.max(Q,Math.min(W,J))}function aW(J,Q){return(J%Q+Q)%Q}function IX(J,Q,W,$,Z){return $+(J-Q)*(Z-$)/(W-Q)}function AX(J,Q,W){if(J!==Q)return(W-J)/(Q-J);else return 0}function o1(J,Q,W){return(1-W)*J+W*Q}function TX(J,Q,W,$){return o1(J,Q,1-Math.exp(-W*$))}function SX(J,Q=1){return Q-Math.abs(aW(J,Q*2)-Q)}function jX(J,Q,W){if(J<=Q)return 0;if(J>=W)return 1;return J=(J-Q)/(W-Q),J*J*(3-2*J)}function vX(J,Q,W){if(J<=Q)return 0;if(J>=W)return 1;return J=(J-Q)/(W-Q),J*J*J*(J*(J*6-15)+10)}function yX(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function fX(J,Q){return J+Math.random()*(Q-J)}function hX(J){return J*(0.5-Math.random())}function bX(J){if(J!==void 0)kZ=J;let Q=kZ+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function xX(J){return J*i1}function gX(J){return J*D9}function pX(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function lX(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function rW(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function mX(J,Q,W,$,Z){let{cos:K,sin:H}=Math,Y=K(W/2),X=H(W/2),U=K((Q+$)/2),G=H((Q+$)/2),N=K((Q-$)/2),E=H((Q-$)/2),q=K(($-Q)/2),O=H(($-Q)/2);switch(Z){case"XYX":J.set(Y*G,X*N,X*E,Y*U);break;case"YZY":J.set(X*E,Y*G,X*N,Y*U);break;case"ZXZ":J.set(X*N,X*E,Y*G,Y*U);break;case"XZX":J.set(Y*G,X*O,X*q,Y*U);break;case"YXY":J.set(X*q,Y*G,X*O,Y*U);break;case"ZYZ":J.set(X*O,X*q,Y*G,Y*U);break;default:I0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function zQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tW(J,Q){if(Q.constructor===Float32Array)return J;let W=zQ(Q);if(W===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/W,-1)}function eW(J,Q){if(Q.constructor===Float32Array)return J;let W=zQ(Q);if(W===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*W)}var Y8={DEG2RAD:i1,RAD2DEG:D9,generateUUID:o7,clamp:s0,euclideanModulo:aW,mapLinear:IX,inverseLerp:AX,lerp:o1,damp:TX,pingpong:SX,smoothstep:jX,smootherstep:vX,randInt:yX,randFloat:fX,randFloatSpread:hX,seededRandom:bX,degToRad:xX,radToDeg:gX,isPowerOfTwo:pX,ceilPowerOfTwo:lX,floorPowerOfTwo:rW,setQuaternionFromProperEuler:mX,normalize:eW,denormalize:tW};class U0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,W=this.y,$=J.elements;return this.x=$[0]*Q+$[3]*W+$[6],this.y=$[1]*Q+$[4]*W+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(s0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let W=this.dot(J)/Q;return Math.acos(s0(W,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,W=this.y-J.y;return Q*Q+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let W=Math.cos(Q),$=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*W-K*$+J.x,this.y=Z*$+K*W+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class q6{constructor(J=0,Q=0,W=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=W,this._w=$}static slerpFlat(J,Q,W,$,Z,K,H){let Y=W[$+0],X=W[$+1],U=W[$+2],G=W[$+3],N=Z[K+0],E=Z[K+1],q=Z[K+2],O=Z[K+3];if(G!==O||Y!==N||X!==E||U!==q){let M=Y*N+X*E+U*q+G*O;if(M<0)N=-N,E=-E,q=-q,O=-O,M=-M;let R=1-H;if(M<0.9995){let F=Math.acos(M),D=Math.sin(F);R=Math.sin(R*F)/D,H=Math.sin(H*F)/D,Y=Y*R+N*H,X=X*R+E*H,U=U*R+q*H,G=G*R+O*H}else{Y=Y*R+N*H,X=X*R+E*H,U=U*R+q*H,G=G*R+O*H;let F=1/Math.sqrt(Y*Y+X*X+U*U+G*G);Y*=F,X*=F,U*=F,G*=F}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,W,$,Z,K){let H=W[$],Y=W[$+1],X=W[$+2],U=W[$+3],G=Z[K],N=Z[K+1],E=Z[K+2],q=Z[K+3];return J[Q]=H*q+U*G+Y*E-X*N,J[Q+1]=Y*q+U*N+X*G-H*E,J[Q+2]=X*q+U*E+H*N-Y*G,J[Q+3]=U*q-H*G-Y*N-X*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,W,$){return this._x=J,this._y=Q,this._z=W,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:W,_y:$,_z:Z,_order:K}=J,H=Math.cos,Y=Math.sin,X=H(W/2),U=H($/2),G=H(Z/2),N=Y(W/2),E=Y($/2),q=Y(Z/2);switch(K){case"XYZ":this._x=N*U*G+X*E*q,this._y=X*E*G-N*U*q,this._z=X*U*q+N*E*G,this._w=X*U*G-N*E*q;break;case"YXZ":this._x=N*U*G+X*E*q,this._y=X*E*G-N*U*q,this._z=X*U*q-N*E*G,this._w=X*U*G+N*E*q;break;case"ZXY":this._x=N*U*G-X*E*q,this._y=X*E*G+N*U*q,this._z=X*U*q+N*E*G,this._w=X*U*G-N*E*q;break;case"ZYX":this._x=N*U*G-X*E*q,this._y=X*E*G+N*U*q,this._z=X*U*q-N*E*G,this._w=X*U*G+N*E*q;break;case"YZX":this._x=N*U*G+X*E*q,this._y=X*E*G+N*U*q,this._z=X*U*q-N*E*G,this._w=X*U*G-N*E*q;break;case"XZY":this._x=N*U*G-X*E*q,this._y=X*E*G-N*U*q,this._z=X*U*q+N*E*G,this._w=X*U*G+N*E*q;break;default:I0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let W=Q/2,$=Math.sin(W);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(W),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,W=Q[0],$=Q[4],Z=Q[8],K=Q[1],H=Q[5],Y=Q[9],X=Q[2],U=Q[6],G=Q[10],N=W+H+G;if(N>0){let E=0.5/Math.sqrt(N+1);this._w=0.25/E,this._x=(U-Y)*E,this._y=(Z-X)*E,this._z=(K-$)*E}else if(W>H&&W>G){let E=2*Math.sqrt(1+W-H-G);this._w=(U-Y)/E,this._x=0.25*E,this._y=($+K)/E,this._z=(Z+X)/E}else if(H>G){let E=2*Math.sqrt(1+H-W-G);this._w=(Z-X)/E,this._x=($+K)/E,this._y=0.25*E,this._z=(Y+U)/E}else{let E=2*Math.sqrt(1+G-W-H);this._w=(K-$)/E,this._x=(Z+X)/E,this._y=(Y+U)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let W=J.dot(Q)+1;if(W<0.00000001)if(W=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=W;else this._x=0,this._y=-J.z,this._z=J.y,this._w=W;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=W;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(s0(this.dot(J),-1,1)))}rotateTowards(J,Q){let W=this.angleTo(J);if(W===0)return this;let $=Math.min(1,Q/W);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:W,_y:$,_z:Z,_w:K}=J,H=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=W*U+K*H+$*X-Z*Y,this._y=$*U+K*Y+Z*H-W*X,this._z=Z*U+K*X+W*Y-$*H,this._w=K*U-W*H-$*Y-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:W,_y:$,_z:Z,_w:K}=J,H=this.dot(J);if(H<0)W=-W,$=-$,Z=-Z,K=-K,H=-H;let Y=1-Q;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*Y+W*Q,this._y=this._y*Y+$*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this._onChangeCallback()}else this._x=this._x*Y+W*Q,this._y=this._y*Y+$*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this.normalize();return this}slerpQuaternions(J,Q,W){return this.copy(J).slerp(Q,W)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),W=Math.random(),$=Math.sqrt(1-W),Z=Math.sqrt(W);return this.set($*Math.sin(J),$*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,W=0){this.x=J,this.y=Q,this.z=W}set(J,Q,W){if(W===void 0)W=this.z;return this.x=J,this.y=Q,this.z=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(_Z.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(_Z.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*W+Z[6]*$,this.y=Z[1]*Q+Z[4]*W+Z[7]*$,this.z=Z[2]*Q+Z[5]*W+Z[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*W+Z[11]*$+Z[15]);return this.x=(Z[0]*Q+Z[4]*W+Z[8]*$+Z[12])*K,this.y=(Z[1]*Q+Z[5]*W+Z[9]*$+Z[13])*K,this.z=(Z[2]*Q+Z[6]*W+Z[10]*$+Z[14])*K,this}applyQuaternion(J){let Q=this.x,W=this.y,$=this.z,Z=J.x,K=J.y,H=J.z,Y=J.w,X=2*(K*$-H*W),U=2*(H*Q-Z*$),G=2*(Z*W-K*Q);return this.x=Q+Y*X+K*G-H*U,this.y=W+Y*U+H*X-Z*G,this.z=$+Y*G+Z*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,W=this.y,$=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*W+Z[8]*$,this.y=Z[1]*Q+Z[5]*W+Z[9]*$,this.z=Z[2]*Q+Z[6]*W+Z[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this.z=s0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this.z=s0(this.z,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(s0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this.z=J.z+(Q.z-J.z)*W,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:W,y:$,z:Z}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=$*Y-Z*H,this.y=Z*K-W*Y,this.z=W*H-$*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let W=J.dot(this)/Q;return this.copy(J).multiplyScalar(W)}projectOnPlane(J){return L5.copy(this).projectOnVector(J),this.sub(L5)}reflect(J){return this.sub(L5.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let W=this.dot(J)/Q;return Math.acos(s0(W,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,W=this.y-J.y,$=this.z-J.z;return Q*Q+W*W+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,W){let $=Math.sin(Q)*J;return this.x=$*Math.sin(W),this.y=Math.cos(Q)*J,this.z=$*Math.cos(W),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,W){return this.x=J*Math.sin(Q),this.y=W,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),W=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=W,this.z=$,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,W=Math.sqrt(1-Q*Q);return this.x=W*Math.cos(J),this.y=Q,this.z=W*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var L5=new I,_Z=new q6;class p0{static{this.prototype.isMatrix3=!0}constructor(J,Q,W,$,Z,K,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,W,$,Z,K,H,Y,X)}set(J,Q,W,$,Z,K,H,Y,X){let U=this.elements;return U[0]=J,U[1]=$,U[2]=H,U[3]=Q,U[4]=Z,U[5]=Y,U[6]=W,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,W=J.elements;return Q[0]=W[0],Q[1]=W[1],Q[2]=W[2],Q[3]=W[3],Q[4]=W[4],Q[5]=W[5],Q[6]=W[6],Q[7]=W[7],Q[8]=W[8],this}extractBasis(J,Q,W){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),W.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let W=J.elements,$=Q.elements,Z=this.elements,K=W[0],H=W[3],Y=W[6],X=W[1],U=W[4],G=W[7],N=W[2],E=W[5],q=W[8],O=$[0],M=$[3],R=$[6],F=$[1],D=$[4],B=$[7],V=$[2],P=$[5],w=$[8];return Z[0]=K*O+H*F+Y*V,Z[3]=K*M+H*D+Y*P,Z[6]=K*R+H*B+Y*w,Z[1]=X*O+U*F+G*V,Z[4]=X*M+U*D+G*P,Z[7]=X*R+U*B+G*w,Z[2]=N*O+E*F+q*V,Z[5]=N*M+E*D+q*P,Z[8]=N*R+E*B+q*w,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Q*K*U-Q*H*X-W*Z*U+W*H*Y+$*Z*X-$*K*Y}invert(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=U*K-H*X,N=H*Y-U*Z,E=X*Z-K*Y,q=Q*G+W*N+$*E;if(q===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/q;return J[0]=G*O,J[1]=($*X-U*W)*O,J[2]=(H*W-$*K)*O,J[3]=N*O,J[4]=(U*Q-$*Y)*O,J[5]=($*Z-H*Q)*O,J[6]=E*O,J[7]=(W*Y-X*Q)*O,J[8]=(K*Q-W*Z)*O,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,W,$,Z,K,H){let Y=Math.cos(Z),X=Math.sin(Z);return this.set(W*Y,W*X,-W*(Y*K+X*H)+K+J,-$*X,$*Y,-$*(-X*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return M9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(M5.makeScale(J,Q)),this}rotate(J){return M9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(M5.makeRotation(-J)),this}translate(J,Q){return M9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(M5.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,-W,0,W,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,W=J.elements;for(let $=0;$<9;$++)if(Q[$]!==W[$])return!1;return!0}fromArray(J,Q=0){for(let W=0;W<9;W++)this.elements[W]=J[W+Q];return this}toArray(J=[],Q=0){let W=this.elements;return J[Q]=W[0],J[Q+1]=W[1],J[Q+2]=W[2],J[Q+3]=W[3],J[Q+4]=W[4],J[Q+5]=W[5],J[Q+6]=W[6],J[Q+7]=W[7],J[Q+8]=W[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var M5=new p0,CZ=new p0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),PZ=new p0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function uX(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,H){if(this.enabled===!1||K===H||!K||!H)return Z;if(this.spaces[K].transfer==="srgb")Z.r=w8(Z.r),Z.g=w8(Z.g),Z.b=w8(Z.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=Q1(Z.r),Z.g=Q1(Z.g),Z.b=Q1(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],W=[0.2126,0.7152,0.0722],$=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:$,transfer:"linear",toXYZ:CZ,fromXYZ:PZ,luminanceCoefficients:W,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:$,transfer:"srgb",toXYZ:CZ,fromXYZ:PZ,luminanceCoefficients:W,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var n0=uX();function w8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function Q1(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var b9;class J${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let W;if(J instanceof HTMLCanvasElement)W=J;else{if(b9===void 0)b9=$1("canvas");b9.width=J.width,b9.height=J.height;let $=b9.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);W=b9}return W.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=$1("canvas");Q.width=J.width,Q.height=J.height;let W=Q.getContext("2d");W.drawImage(J,0,0,J.width,J.height);let $=W.getImageData(0,0,J.width,J.height),Z=$.data;for(let K=0;K<Z.length;K++)Z[K]=w8(Z[K]/255)*255;return W.putImageData($,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let W=0;W<Q.length;W++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[W]=Math.floor(w8(Q[W]/255)*255);else Q[W]=w8(Q[W]);return{data:Q,width:J.width,height:J.height}}else return I0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var dX=0;class HJ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dX++}),this.uuid=o7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let W={uuid:this.uuid,url:""},$=this.data;if($!==null){let Z;if(Array.isArray($)){Z=[];for(let K=0,H=$.length;K<H;K++)if($[K].isDataTexture)Z.push(D5($[K].image));else Z.push(D5($[K]))}else Z=D5($);W.url=Z}if(!Q)J.images[this.uuid]=W;return W}}function D5(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return J$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return I0("Texture: Unable to serialize Texture."),{}}var cX=0,V5=new I;class w6 extends H8{constructor(J=w6.DEFAULT_IMAGE,Q=w6.DEFAULT_MAPPING,W=1001,$=1001,Z=1006,K=1008,H=1023,Y=1009,X=w6.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:cX++}),this.uuid=o7(),this.name="",this.source=new HJ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=W,this.wrapT=$,this.magFilter=Z,this.minFilter=K,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new U0(0,0),this.repeat=new U0(1,1),this.center=new U0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new p0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(V5).x}get height(){return this.source.getSize(V5).y}get depth(){return this.source.getSize(V5).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let W=J[Q];if(W===void 0){I0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){I0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if($&&W&&($.isVector2&&W.isVector2))$.copy(W);else if($&&W&&($.isVector3&&W.isVector3))$.copy(W);else if($&&W&&($.isMatrix3&&W.isMatrix3))$.copy(W);else this[Q]=W}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let W={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)W.userData=this.userData;if(!Q)J.textures[this.uuid]=W;return W}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}w6.DEFAULT_IMAGE=null;w6.DEFAULT_MAPPING=300;w6.DEFAULT_ANISOTROPY=1;class F6{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,W=0,$=1){this.x=J,this.y=Q,this.z=W,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,W,$){return this.x=J,this.y=Q,this.z=W,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,W=this.y,$=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*W+K[8]*$+K[12]*Z,this.y=K[1]*Q+K[5]*W+K[9]*$+K[13]*Z,this.z=K[2]*Q+K[6]*W+K[10]*$+K[14]*Z,this.w=K[3]*Q+K[7]*W+K[11]*$+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,W,$,Z,K=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],G=Y[8],N=Y[1],E=Y[5],q=Y[9],O=Y[2],M=Y[6],R=Y[10];if(Math.abs(U-N)<0.01&&Math.abs(G-O)<0.01&&Math.abs(q-M)<0.01){if(Math.abs(U+N)<0.1&&Math.abs(G+O)<0.1&&Math.abs(q+M)<0.1&&Math.abs(X+E+R-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let D=(X+1)/2,B=(E+1)/2,V=(R+1)/2,P=(U+N)/4,w=(G+O)/4,L=(q+M)/4;if(D>B&&D>V)if(D<0.01)W=0,$=0.707106781,Z=0.707106781;else W=Math.sqrt(D),$=P/W,Z=w/W;else if(B>V)if(B<0.01)W=0.707106781,$=0,Z=0.707106781;else $=Math.sqrt(B),W=P/$,Z=L/$;else if(V<0.01)W=0.707106781,$=0.707106781,Z=0;else Z=Math.sqrt(V),W=w/Z,$=L/Z;return this.set(W,$,Z,Q),this}let F=Math.sqrt((M-q)*(M-q)+(G-O)*(G-O)+(N-U)*(N-U));if(Math.abs(F)<0.001)F=1;return this.x=(M-q)/F,this.y=(G-O)/F,this.z=(N-U)/F,this.w=Math.acos((X+E+R-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=s0(this.x,J.x,Q.x),this.y=s0(this.y,J.y,Q.y),this.z=s0(this.z,J.z,Q.z),this.w=s0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=s0(this.x,J,Q),this.y=s0(this.y,J,Q),this.z=s0(this.z,J,Q),this.w=s0(this.w,J,Q),this}clampLength(J,Q){let W=this.length();return this.divideScalar(W||1).multiplyScalar(s0(W,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,W){return this.x=J.x+(Q.x-J.x)*W,this.y=J.y+(Q.y-J.y)*W,this.z=J.z+(Q.z-J.z)*W,this.w=J.w+(Q.w-J.w)*W,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Q$ extends H8{constructor(J=1,Q=1,W={}){super();W=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},W),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=W.depth,this.scissor=new F6(0,0,J,Q),this.scissorTest=!1,this.viewport=new F6(0,0,J,Q),this.textures=[];let $=W.count;for(let Z=0;Z<$;Z++)this.textures[Z]=new w6({width:J,height:Q,depth:W.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions(W),this.depthBuffer=W.depthBuffer,this.stencilBuffer=W.stencilBuffer,this.resolveColorBuffer=W.resolveColorBuffer,this.resolveDepthBuffer=W.resolveDepthBuffer,this.resolveStencilBuffer=W.resolveStencilBuffer,this.storeMultisampledColorBuffer=W.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=W.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=W.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=W.depthTexture,this.samples=W.samples,this.multiview=W.multiview,this.useArrayDepthTexture=W.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let W=0;W<this.textures.length;W++)this.textures[W].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,W=1){if(this.width!==J||this.height!==Q||this.depth!==W){this.width=J,this.height=Q,this.depth=W;for(let $=0,Z=this.textures.length;$<Z;$++)if(this.textures[$].image.width=J,this.textures[$].image.height=Q,this.textures[$].image.depth=W,this.textures[$].isData3DTexture!==!0)this.textures[$].isArrayTexture=this.textures[$].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,W=J.textures.length;Q<W;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let $=Object.assign({},J.textures[Q].image);this.textures[Q].source=new HJ($)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Y7 extends Q${constructor(J=1,Q=1,W={}){super(J,Q,W);this.isWebGLRenderTarget=!0}}class wQ extends w6{constructor(J=null,Q=1,W=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:W,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class W$ extends w6{constructor(J=null,Q=1,W=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:W,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class g0{static{this.prototype.isMatrix4=!0}constructor(J,Q,W,$,Z,K,H,Y,X,U,G,N,E,q,O,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,W,$,Z,K,H,Y,X,U,G,N,E,q,O,M)}set(J,Q,W,$,Z,K,H,Y,X,U,G,N,E,q,O,M){let R=this.elements;return R[0]=J,R[4]=Q,R[8]=W,R[12]=$,R[1]=Z,R[5]=K,R[9]=H,R[13]=Y,R[2]=X,R[6]=U,R[10]=G,R[14]=N,R[3]=E,R[7]=q,R[11]=O,R[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new g0().fromArray(this.elements)}copy(J){let Q=this.elements,W=J.elements;return Q[0]=W[0],Q[1]=W[1],Q[2]=W[2],Q[3]=W[3],Q[4]=W[4],Q[5]=W[5],Q[6]=W[6],Q[7]=W[7],Q[8]=W[8],Q[9]=W[9],Q[10]=W[10],Q[11]=W[11],Q[12]=W[12],Q[13]=W[13],Q[14]=W[14],Q[15]=W[15],this}copyPosition(J){let Q=this.elements,W=J.elements;return Q[12]=W[12],Q[13]=W[13],Q[14]=W[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,W){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),W.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),W.setFromMatrixColumn(this,2),this}makeBasis(J,Q,W){return this.set(J.x,Q.x,W.x,0,J.y,Q.y,W.y,0,J.z,Q.z,W.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,W=J.elements,$=1/x9.setFromMatrixColumn(J,0).length(),Z=1/x9.setFromMatrixColumn(J,1).length(),K=1/x9.setFromMatrixColumn(J,2).length();return Q[0]=W[0]*$,Q[1]=W[1]*$,Q[2]=W[2]*$,Q[3]=0,Q[4]=W[4]*Z,Q[5]=W[5]*Z,Q[6]=W[6]*Z,Q[7]=0,Q[8]=W[8]*K,Q[9]=W[9]*K,Q[10]=W[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,W=J.x,$=J.y,Z=J.z,K=Math.cos(W),H=Math.sin(W),Y=Math.cos($),X=Math.sin($),U=Math.cos(Z),G=Math.sin(Z);if(J.order==="XYZ"){let N=K*U,E=K*G,q=H*U,O=H*G;Q[0]=Y*U,Q[4]=-Y*G,Q[8]=X,Q[1]=E+q*X,Q[5]=N-O*X,Q[9]=-H*Y,Q[2]=O-N*X,Q[6]=q+E*X,Q[10]=K*Y}else if(J.order==="YXZ"){let N=Y*U,E=Y*G,q=X*U,O=X*G;Q[0]=N+O*H,Q[4]=q*H-E,Q[8]=K*X,Q[1]=K*G,Q[5]=K*U,Q[9]=-H,Q[2]=E*H-q,Q[6]=O+N*H,Q[10]=K*Y}else if(J.order==="ZXY"){let N=Y*U,E=Y*G,q=X*U,O=X*G;Q[0]=N-O*H,Q[4]=-K*G,Q[8]=q+E*H,Q[1]=E+q*H,Q[5]=K*U,Q[9]=O-N*H,Q[2]=-K*X,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let N=K*U,E=K*G,q=H*U,O=H*G;Q[0]=Y*U,Q[4]=q*X-E,Q[8]=N*X+O,Q[1]=Y*G,Q[5]=O*X+N,Q[9]=E*X-q,Q[2]=-X,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let N=K*Y,E=K*X,q=H*Y,O=H*X;Q[0]=Y*U,Q[4]=O-N*G,Q[8]=q*G+E,Q[1]=G,Q[5]=K*U,Q[9]=-H*U,Q[2]=-X*U,Q[6]=E*G+q,Q[10]=N-O*G}else if(J.order==="XZY"){let N=K*Y,E=K*X,q=H*Y,O=H*X;Q[0]=Y*U,Q[4]=-G,Q[8]=X*U,Q[1]=N*G+O,Q[5]=K*U,Q[9]=E*G-q,Q[2]=q*G-E,Q[6]=H*U,Q[10]=O*G+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(nX,J,sX)}lookAt(J,Q,W){let $=this.elements;if(_7.subVectors(J,Q),_7.lengthSq()===0)_7.z=1;if(_7.normalize(),g8.crossVectors(W,_7),g8.lengthSq()===0){if(Math.abs(W.z)===1)_7.x+=0.0001;else _7.z+=0.0001;_7.normalize(),g8.crossVectors(W,_7)}return g8.normalize(),xJ.crossVectors(_7,g8),$[0]=g8.x,$[4]=xJ.x,$[8]=_7.x,$[1]=g8.y,$[5]=xJ.y,$[9]=_7.y,$[2]=g8.z,$[6]=xJ.z,$[10]=_7.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let W=J.elements,$=Q.elements,Z=this.elements,K=W[0],H=W[4],Y=W[8],X=W[12],U=W[1],G=W[5],N=W[9],E=W[13],q=W[2],O=W[6],M=W[10],R=W[14],F=W[3],D=W[7],B=W[11],V=W[15],P=$[0],w=$[4],L=$[8],C=$[12],A=$[1],g=$[5],j=$[9],p=$[13],o=$[2],T=$[6],c=$[10],a=$[14],x=$[3],H0=$[7],d=$[11],t=$[15];return Z[0]=K*P+H*A+Y*o+X*x,Z[4]=K*w+H*g+Y*T+X*H0,Z[8]=K*L+H*j+Y*c+X*d,Z[12]=K*C+H*p+Y*a+X*t,Z[1]=U*P+G*A+N*o+E*x,Z[5]=U*w+G*g+N*T+E*H0,Z[9]=U*L+G*j+N*c+E*d,Z[13]=U*C+G*p+N*a+E*t,Z[2]=q*P+O*A+M*o+R*x,Z[6]=q*w+O*g+M*T+R*H0,Z[10]=q*L+O*j+M*c+R*d,Z[14]=q*C+O*p+M*a+R*t,Z[3]=F*P+D*A+B*o+V*x,Z[7]=F*w+D*g+B*T+V*H0,Z[11]=F*L+D*j+B*c+V*d,Z[15]=F*C+D*p+B*a+V*t,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],W=J[4],$=J[8],Z=J[12],K=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],G=J[6],N=J[10],E=J[14],q=J[3],O=J[7],M=J[11],R=J[15],F=Y*E-X*N,D=H*E-X*G,B=H*N-Y*G,V=K*E-X*U,P=K*N-Y*U,w=K*G-H*U;return Q*(O*F-M*D+R*B)-W*(q*F-M*V+R*P)+$*(q*D-O*V+R*w)-Z*(q*B-O*P+M*w)}determinantAffine(){let J=this.elements,Q=J[0],W=J[4],$=J[8],Z=J[1],K=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Q*(K*U-H*X)-W*(Z*U-H*Y)+$*(Z*X-K*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,W){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Q,$[14]=W;return this}invert(){let J=this.elements,Q=J[0],W=J[1],$=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=J[9],N=J[10],E=J[11],q=J[12],O=J[13],M=J[14],R=J[15],F=Q*H-W*K,D=Q*Y-$*K,B=Q*X-Z*K,V=W*Y-$*H,P=W*X-Z*H,w=$*X-Z*Y,L=U*O-G*q,C=U*M-N*q,A=U*R-E*q,g=G*M-N*O,j=G*R-E*O,p=N*R-E*M,o=F*p-D*j+B*g+V*A-P*C+w*L;if(o===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/o;return J[0]=(H*p-Y*j+X*g)*T,J[1]=($*j-W*p-Z*g)*T,J[2]=(O*w-M*P+R*V)*T,J[3]=(N*P-G*w-E*V)*T,J[4]=(Y*A-K*p-X*C)*T,J[5]=(Q*p-$*A+Z*C)*T,J[6]=(M*B-q*w-R*D)*T,J[7]=(U*w-N*B+E*D)*T,J[8]=(K*j-H*A+X*L)*T,J[9]=(W*A-Q*j-Z*L)*T,J[10]=(q*P-O*B+R*F)*T,J[11]=(G*B-U*P-E*F)*T,J[12]=(H*C-K*g-Y*L)*T,J[13]=(Q*g-W*C+$*L)*T,J[14]=(O*D-q*V-M*F)*T,J[15]=(U*V-G*D+N*F)*T,this}scale(J){let Q=this.elements,W=J.x,$=J.y,Z=J.z;return Q[0]*=W,Q[4]*=$,Q[8]*=Z,Q[1]*=W,Q[5]*=$,Q[9]*=Z,Q[2]*=W,Q[6]*=$,Q[10]*=Z,Q[3]*=W,Q[7]*=$,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],W=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,W,$))}makeTranslation(J,Q,W){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,W,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(1,0,0,0,0,Q,-W,0,0,W,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,0,W,0,0,1,0,0,-W,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),W=Math.sin(J);return this.set(Q,-W,0,0,W,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let W=Math.cos(Q),$=Math.sin(Q),Z=1-W,K=J.x,H=J.y,Y=J.z,X=Z*K,U=Z*H;return this.set(X*K+W,X*H-$*Y,X*Y+$*H,0,X*H+$*Y,U*H+W,U*Y-$*K,0,X*Y-$*H,U*Y+$*K,Z*Y*Y+W,0,0,0,0,1),this}makeScale(J,Q,W){return this.set(J,0,0,0,0,Q,0,0,0,0,W,0,0,0,0,1),this}makeShear(J,Q,W,$,Z,K){return this.set(1,W,Z,0,J,1,K,0,Q,$,1,0,0,0,0,1),this}compose(J,Q,W){let $=this.elements,Z=Q._x,K=Q._y,H=Q._z,Y=Q._w,X=Z+Z,U=K+K,G=H+H,N=Z*X,E=Z*U,q=Z*G,O=K*U,M=K*G,R=H*G,F=Y*X,D=Y*U,B=Y*G,V=W.x,P=W.y,w=W.z;return $[0]=(1-(O+R))*V,$[1]=(E+B)*V,$[2]=(q-D)*V,$[3]=0,$[4]=(E-B)*P,$[5]=(1-(N+R))*P,$[6]=(M+F)*P,$[7]=0,$[8]=(q+D)*w,$[9]=(M-F)*w,$[10]=(1-(N+O))*w,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Q,W){let $=this.elements;J.x=$[12],J.y=$[13],J.z=$[14];let Z=this.determinantAffine();if(Z===0)return W.set(1,1,1),Q.identity(),this;let K=x9.set($[0],$[1],$[2]).length(),H=x9.set($[4],$[5],$[6]).length(),Y=x9.set($[8],$[9],$[10]).length();if(Z<0)K=-K;u7.copy(this);let X=1/K,U=1/H,G=1/Y;return u7.elements[0]*=X,u7.elements[1]*=X,u7.elements[2]*=X,u7.elements[4]*=U,u7.elements[5]*=U,u7.elements[6]*=U,u7.elements[8]*=G,u7.elements[9]*=G,u7.elements[10]*=G,Q.setFromRotationMatrix(u7),W.x=K,W.y=H,W.z=Y,this}makePerspective(J,Q,W,$,Z,K,H=2000,Y=!1){let X=this.elements,U=2*Z/(Q-J),G=2*Z/(W-$),N=(Q+J)/(Q-J),E=(W+$)/(W-$),q,O;if(Y)q=Z/(K-Z),O=K*Z/(K-Z);else if(H===2000)q=-(K+Z)/(K-Z),O=-2*K*Z/(K-Z);else if(H===2001)q=-K/(K-Z),O=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=N,X[12]=0,X[1]=0,X[5]=G,X[9]=E,X[13]=0,X[2]=0,X[6]=0,X[10]=q,X[14]=O,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,W,$,Z,K,H=2000,Y=!1){let X=this.elements,U=2/(Q-J),G=2/(W-$),N=-(Q+J)/(Q-J),E=-(W+$)/(W-$),q,O;if(Y)q=1/(K-Z),O=K/(K-Z);else if(H===2000)q=-2/(K-Z),O=-(K+Z)/(K-Z);else if(H===2001)q=-1/(K-Z),O=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=N,X[1]=0,X[5]=G,X[9]=0,X[13]=E,X[2]=0,X[6]=0,X[10]=q,X[14]=O,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,W=J.elements;for(let $=0;$<16;$++)if(Q[$]!==W[$])return!1;return!0}fromArray(J,Q=0){for(let W=0;W<16;W++)this.elements[W]=J[W+Q];return this}toArray(J=[],Q=0){let W=this.elements;return J[Q]=W[0],J[Q+1]=W[1],J[Q+2]=W[2],J[Q+3]=W[3],J[Q+4]=W[4],J[Q+5]=W[5],J[Q+6]=W[6],J[Q+7]=W[7],J[Q+8]=W[8],J[Q+9]=W[9],J[Q+10]=W[10],J[Q+11]=W[11],J[Q+12]=W[12],J[Q+13]=W[13],J[Q+14]=W[14],J[Q+15]=W[15],J}}var x9=new I,u7=new g0,nX=new I(0,0,0),sX=new I(1,1,1),g8=new I,xJ=new I,_7=new I,zZ=new g0,wZ=new q6;class h7{constructor(J=0,Q=0,W=0,$=h7.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=W,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,W,$=this._order){return this._x=J,this._y=Q,this._z=W,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,W=!0){let $=J.elements,Z=$[0],K=$[4],H=$[8],Y=$[1],X=$[5],U=$[9],G=$[2],N=$[6],E=$[10];switch(Q){case"XYZ":if(this._y=Math.asin(s0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,E),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(N,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-s0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,E),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-G,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(s0(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-G,E),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-s0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(N,E),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(s0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-G,Z);else this._x=0,this._y=Math.atan2(H,E);break;case"XZY":if(this._z=Math.asin(-s0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(N,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-U,E),this._y=0;break;default:I0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,W===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,W){return zZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(zZ,Q,W)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return wZ.setFromEuler(this),this.setFromQuaternion(wZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}h7.DEFAULT_ORDER="XYZ";class IQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var iX=0,IZ=new I,g9=new q6,B8=new g0,gJ=new I,f1=new I,oX=new I,aX=new q6,AZ=new I(1,0,0),TZ=new I(0,1,0),SZ=new I(0,0,1),jZ={type:"added"},rX={type:"removed"},p9={type:"childadded",child:null},B5={type:"childremoved",child:null};class G6 extends H8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:iX++}),this.uuid=o7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=G6.DEFAULT_UP.clone();let J=new I,Q=new h7,W=new q6,$=new I(1,1,1);function Z(){W.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion(W,void 0,!1)}Q._onChange(Z),W._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:W},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new g0},normalMatrix:{value:new p0}}),this.matrix=new g0,this.matrixWorld=new g0,this.matrixAutoUpdate=G6.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=G6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new IQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return g9.setFromAxisAngle(J,Q),this.quaternion.multiply(g9),this}rotateOnWorldAxis(J,Q){return g9.setFromAxisAngle(J,Q),this.quaternion.premultiply(g9),this}rotateX(J){return this.rotateOnAxis(AZ,J)}rotateY(J){return this.rotateOnAxis(TZ,J)}rotateZ(J){return this.rotateOnAxis(SZ,J)}translateOnAxis(J,Q){return IZ.copy(J).applyQuaternion(this.quaternion),this.position.add(IZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(AZ,J)}translateY(J){return this.translateOnAxis(TZ,J)}translateZ(J){return this.translateOnAxis(SZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(B8.copy(this.matrixWorld).invert())}lookAt(J,Q,W){if(J.isVector3)gJ.copy(J);else gJ.set(J,Q,W);let $=this.parent;if(this.updateWorldMatrix(!0,!1),f1.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)B8.lookAt(f1,gJ,this.up);else B8.lookAt(gJ,f1,this.up);if(this.quaternion.setFromRotationMatrix(B8),$)B8.extractRotation($.matrixWorld),g9.setFromRotationMatrix(B8),this.quaternion.premultiply(g9.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return x0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(jZ),p9.child=J,this.dispatchEvent(p9),p9.child=null;else x0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let W=0;W<arguments.length;W++)this.remove(arguments[W]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(rX),B5.child=J,this.dispatchEvent(B5),B5.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),B8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),B8.multiply(J.parent.matrixWorld);return J.applyMatrix4(B8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(jZ),p9.child=J,this.dispatchEvent(p9),p9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let W=0,$=this.children.length;W<$;W++){let K=this.children[W].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,W=[]){if(this[J]===Q)W.push(this);let $=this.children;for(let Z=0,K=$.length;Z<K;Z++)$[Z].getObjectsByProperty(J,Q,W);return W}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(f1,J,oX),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(f1,aX,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:W,z:$}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*W-Z[8]*$,Z[13]+=W-Z[1]*Q-Z[5]*W-Z[9]*$,Z[14]+=$-Z[2]*Q-Z[6]*W-Z[10]*$}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let W=0,$=Q.length;W<$;W++)Q[W].updateMatrixWorld(J)}updateWorldMatrix(J,Q,W=!1){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||W){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,W=!0}if(Q===!0){let Z=this.children;for(let K=0,H=Z.length;K<H;K++)Z[K].updateWorldMatrix(!1,!0,W)}}toJSON(J){let Q=J===void 0||typeof J==="string",W={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},W.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,$.name=this.name,$.castShadow=this.castShadow,$.receiveShadow=this.receiveShadow,$.visible=this.visible,$.frustumCulled=this.frustumCulled,$.renderOrder=this.renderOrder,$.static=this.static,$.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.pivot!==null)$.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)$.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)$.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),$.instanceInfo=this._instanceInfo.map((H)=>({...H})),$.availableInstanceIds=this._availableInstanceIds.slice(),$.availableGeometryIds=this._availableGeometryIds.slice(),$.nextIndexStart=this._nextIndexStart,$.nextVertexStart=this._nextVertexStart,$.geometryCount=this._geometryCount,$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.matricesTexture=this._matricesTexture.toJSON(J),$.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)$.boundingBox=this.boundingBox.toJSON()}function Z(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let G=Y[X];Z(J.shapes,G)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(Z(J.materials,this.material[Y]));$.material=H}else $.material=Z(J.materials,this.material);if(this.children.length>0){$.children=[];for(let H=0;H<this.children.length;H++)$.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];$.animations.push(Z(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),X=K(J.textures),U=K(J.images),G=K(J.shapes),N=K(J.skeletons),E=K(J.animations),q=K(J.nodes);if(H.length>0)W.geometries=H;if(Y.length>0)W.materials=Y;if(X.length>0)W.textures=X;if(U.length>0)W.images=U;if(G.length>0)W.shapes=G;if(N.length>0)W.skeletons=N;if(E.length>0)W.animations=E;if(q.length>0)W.nodes=q}return W.object=$,W;function K(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let W=0;W<J.children.length;W++){let $=J.children[W];this.add($.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}G6.DEFAULT_UP=new I(0,1,0);G6.DEFAULT_MATRIX_AUTO_UPDATE=!0;G6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class q7 extends G6{constructor(){super();this.isGroup=!0,this.type="Group"}}var tX={type:"move"};class YJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new q7,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new q7,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new q7,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let W of J.hand.values())this._getHandJoint(Q,W)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,W){let $=null,Z=null,K=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let O of J.hand.values()){let M=Q.getJointPose(O,W),R=this._getHandJoint(X,O);if(M!==null)R.matrix.fromArray(M.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.matrixWorldNeedsUpdate=!0,R.jointRadius=M.radius;R.visible=M!==null}let U=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],N=U.position.distanceTo(G.position),E=0.02,q=0.005;if(X.inputState.pinching&&N>E+q)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&N<=E-q)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,W),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if($=Q.getPose(J.targetRaySpace,W),$===null&&Z!==null)$=Z;if($!==null){if(H.matrix.fromArray($.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,$.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy($.linearVelocity);else H.hasLinearVelocity=!1;if($.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy($.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(tX)}}}if(H!==null)H.visible=$!==null;if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let W=new q7;W.matrixAutoUpdate=!1,W.visible=!1,J.joints[Q.jointName]=W,J.add(W)}return J.joints[Q.jointName]}}var qH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},p8={h:0,s:0,l:0},pJ={h:0,s:0,l:0};function k5(J,Q,W){if(W<0)W+=1;if(W>1)W-=1;if(W<0.16666666666666666)return J+(Q-J)*6*W;if(W<0.5)return Q;if(W<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-W);return J}class j0{constructor(J,Q,W){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,W)}set(J,Q,W){if(Q===void 0&&W===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Q,W);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,n0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,W,$=n0.workingColorSpace){return this.r=J,this.g=Q,this.b=W,n0.colorSpaceToWorking(this,$),this}setHSL(J,Q,W,$=n0.workingColorSpace){if(J=aW(J,1),Q=s0(Q,0,1),W=s0(W,0,1),Q===0)this.r=this.g=this.b=W;else{let Z=W<=0.5?W*(1+Q):W+Q-W*Q,K=2*W-Z;this.r=k5(K,Z,J+0.3333333333333333),this.g=k5(K,Z,J),this.b=k5(K,Z,J-0.3333333333333333)}return n0.colorSpaceToWorking(this,$),this}setStyle(J,Q="srgb"){function W(Z){if(Z===void 0)return;if(parseFloat(Z)<1)I0("Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=$[1],H=$[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return W(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return W(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return W(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:I0("Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=$[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else I0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let W=qH[J.toLowerCase()];if(W!==void 0)this.setHex(W,Q);else I0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=w8(J.r),this.g=w8(J.g),this.b=w8(J.b),this}copyLinearToSRGB(J){return this.r=Q1(J.r),this.g=Q1(J.g),this.b=Q1(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return n0.workingToColorSpace(Z7.copy(this),J),Math.round(s0(Z7.r*255,0,255))*65536+Math.round(s0(Z7.g*255,0,255))*256+Math.round(s0(Z7.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=n0.workingColorSpace){n0.workingToColorSpace(Z7.copy(this),Q);let{r:W,g:$,b:Z}=Z7,K=Math.max(W,$,Z),H=Math.min(W,$,Z),Y,X,U=(H+K)/2;if(H===K)Y=0,X=0;else{let G=K-H;switch(X=U<=0.5?G/(K+H):G/(2-K-H),K){case W:Y=($-Z)/G+($<Z?6:0);break;case $:Y=(Z-W)/G+2;break;case Z:Y=(W-$)/G+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=n0.workingColorSpace){return n0.workingToColorSpace(Z7.copy(this),Q),J.r=Z7.r,J.g=Z7.g,J.b=Z7.b,J}getStyle(J="srgb"){n0.workingToColorSpace(Z7.copy(this),J);let{r:Q,g:W,b:$}=Z7;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${W.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(W*255)},${Math.round($*255)})`}offsetHSL(J,Q,W){return this.getHSL(p8),this.setHSL(p8.h+J,p8.s+Q,p8.l+W)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,W){return this.r=J.r+(Q.r-J.r)*W,this.g=J.g+(Q.g-J.g)*W,this.b=J.b+(Q.b-J.b)*W,this}lerpHSL(J,Q){this.getHSL(p8),J.getHSL(pJ);let W=o1(p8.h,pJ.h,Q),$=o1(p8.s,pJ.s,Q),Z=o1(p8.l,pJ.l,Q);return this.setHSL(W,$,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,W=this.g,$=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*W+Z[6]*$,this.g=Z[1]*Q+Z[4]*W+Z[7]*$,this.b=Z[2]*Q+Z[5]*W+Z[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Z7=new j0;j0.NAMES=qH;class X8{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new j0(J),this.density=Q}clone(){return new X8(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class AQ extends G6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new h7,this.environmentIntensity=1,this.environmentRotation=new h7,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var d7=new I,k8=new I,_5=new I,_8=new I,l9=new I,m9=new I,vZ=new I,C5=new I,P5=new I,z5=new I,w5=new F6,I5=new F6,A5=new F6;class P7{constructor(J=new I,Q=new I,W=new I){this.a=J,this.b=Q,this.c=W}static getNormal(J,Q,W,$){$.subVectors(W,Q),d7.subVectors(J,Q),$.cross(d7);let Z=$.lengthSq();if(Z>0)return $.multiplyScalar(1/Math.sqrt(Z));return $.set(0,0,0)}static getBarycoord(J,Q,W,$,Z){d7.subVectors($,Q),k8.subVectors(W,Q),_5.subVectors(J,Q);let K=d7.dot(d7),H=d7.dot(k8),Y=d7.dot(_5),X=k8.dot(k8),U=k8.dot(_5),G=K*X-H*H;if(G===0)return Z.set(0,0,0),null;let N=1/G,E=(X*Y-H*U)*N,q=(K*U-H*Y)*N;return Z.set(1-E-q,q,E)}static containsPoint(J,Q,W,$){if(this.getBarycoord(J,Q,W,$,_8)===null)return!1;return _8.x>=0&&_8.y>=0&&_8.x+_8.y<=1}static getInterpolation(J,Q,W,$,Z,K,H,Y){if(this.getBarycoord(J,Q,W,$,_8)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,_8.x),Y.addScaledVector(K,_8.y),Y.addScaledVector(H,_8.z),Y}static getInterpolatedAttribute(J,Q,W,$,Z,K){return w5.setScalar(0),I5.setScalar(0),A5.setScalar(0),w5.fromBufferAttribute(J,Q),I5.fromBufferAttribute(J,W),A5.fromBufferAttribute(J,$),K.setScalar(0),K.addScaledVector(w5,Z.x),K.addScaledVector(I5,Z.y),K.addScaledVector(A5,Z.z),K}static isFrontFacing(J,Q,W,$){return d7.subVectors(W,Q),k8.subVectors(J,Q),d7.cross(k8).dot($)<0}set(J,Q,W){return this.a.copy(J),this.b.copy(Q),this.c.copy(W),this}setFromPointsAndIndices(J,Q,W,$){return this.a.copy(J[Q]),this.b.copy(J[W]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Q,W,$){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,W),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return d7.subVectors(this.c,this.b),k8.subVectors(this.a,this.b),d7.cross(k8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return P7.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return P7.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,W,$,Z){return P7.getInterpolation(J,this.a,this.b,this.c,Q,W,$,Z)}containsPoint(J){return P7.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return P7.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let W=this.a,$=this.b,Z=this.c,K,H;l9.subVectors($,W),m9.subVectors(Z,W),C5.subVectors(J,W);let Y=l9.dot(C5),X=m9.dot(C5);if(Y<=0&&X<=0)return Q.copy(W);P5.subVectors(J,$);let U=l9.dot(P5),G=m9.dot(P5);if(U>=0&&G<=U)return Q.copy($);let N=Y*G-U*X;if(N<=0&&Y>=0&&U<=0&&Y-U>0)return K=Y/(Y-U),Q.copy(W).addScaledVector(l9,K);z5.subVectors(J,Z);let E=l9.dot(z5),q=m9.dot(z5);if(q>=0&&E<=q)return Q.copy(Z);let O=E*X-Y*q;if(O<=0&&X>=0&&q<=0)return H=X/(X-q),Q.copy(W).addScaledVector(m9,H);let M=U*q-E*G;if(M<=0&&G-U>=0&&E-q>=0)return vZ.subVectors(Z,$),H=(G-U)/(G-U+(E-q)),Q.copy($).addScaledVector(vZ,H);let R=1/(M+O+N);return K=O*R,H=N*R,Q.copy(W).addScaledVector(l9,K).addScaledVector(m9,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class D7{constructor(J=new I(1/0,1/0,1/0),Q=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,W=J.length;Q<W;Q+=3)this.expandByPoint(c7.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,W=J.count;Q<W;Q++)this.expandByPoint(c7.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,W=J.length;Q<W;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let W=c7.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(W),this.max.copy(J).add(W),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let W=J.geometry;if(W!==void 0){let Z=W.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=Z.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,c7);else c7.fromBufferAttribute(Z,K);c7.applyMatrix4(J.matrixWorld),this.expandByPoint(c7)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();lJ.copy(J.boundingBox)}else{if(W.boundingBox===null)W.computeBoundingBox();lJ.copy(W.boundingBox)}lJ.applyMatrix4(J.matrixWorld),this.union(lJ)}}let $=J.children;for(let Z=0,K=$.length;Z<K;Z++)this.expandByObject($[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,c7),c7.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,W;if(J.normal.x>0)Q=J.normal.x*this.min.x,W=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,W=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,W+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,W+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,W+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,W+=J.normal.z*this.min.z;return Q<=-J.constant&&W>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(h1),mJ.subVectors(this.max,h1),u9.subVectors(J.a,h1),d9.subVectors(J.b,h1),c9.subVectors(J.c,h1),l8.subVectors(d9,u9),m8.subVectors(c9,d9),F9.subVectors(u9,c9);let Q=[0,-l8.z,l8.y,0,-m8.z,m8.y,0,-F9.z,F9.y,l8.z,0,-l8.x,m8.z,0,-m8.x,F9.z,0,-F9.x,-l8.y,l8.x,0,-m8.y,m8.x,0,-F9.y,F9.x,0];if(!T5(Q,u9,d9,c9,mJ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!T5(Q,u9,d9,c9,mJ))return!1;return uJ.crossVectors(l8,m8),Q=[uJ.x,uJ.y,uJ.z],T5(Q,u9,d9,c9,mJ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,c7).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(c7).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return C8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),C8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),C8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),C8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),C8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),C8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),C8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),C8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(C8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var C8=[new I,new I,new I,new I,new I,new I,new I,new I],c7=new I,lJ=new D7,u9=new I,d9=new I,c9=new I,l8=new I,m8=new I,F9=new I,h1=new I,mJ=new I,uJ=new I,O9=new I;function T5(J,Q,W,$,Z){for(let K=0,H=J.length-3;K<=H;K+=3){O9.fromArray(J,K);let Y=Z.x*Math.abs(O9.x)+Z.y*Math.abs(O9.y)+Z.z*Math.abs(O9.z),X=Q.dot(O9),U=W.dot(O9),G=$.dot(O9);if(Math.max(-Math.max(X,U,G),Math.min(X,U,G))>Y)return!1}return!0}var y6=new I,dJ=new U0,eX=0;class s6 extends H8{constructor(J,Q,W=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eX++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=W,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?zQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,W){J*=this.itemSize,W*=Q.itemSize;for(let $=0,Z=this.itemSize;$<Z;$++)this.array[J+$]=Q.array[W+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,W=this.count;Q<W;Q++)dJ.fromBufferAttribute(this,Q),dJ.applyMatrix3(J),this.setXY(Q,dJ.x,dJ.y);else if(this.itemSize===3)for(let Q=0,W=this.count;Q<W;Q++)y6.fromBufferAttribute(this,Q),y6.applyMatrix3(J),this.setXYZ(Q,y6.x,y6.y,y6.z);return this}applyMatrix4(J){for(let Q=0,W=this.count;Q<W;Q++)y6.fromBufferAttribute(this,Q),y6.applyMatrix4(J),this.setXYZ(Q,y6.x,y6.y,y6.z);return this}applyNormalMatrix(J){for(let Q=0,W=this.count;Q<W;Q++)y6.fromBufferAttribute(this,Q),y6.applyNormalMatrix(J),this.setXYZ(Q,y6.x,y6.y,y6.z);return this}transformDirection(J){for(let Q=0,W=this.count;Q<W;Q++)y6.fromBufferAttribute(this,Q),y6.transformDirection(J),this.setXYZ(Q,y6.x,y6.y,y6.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let W=this.array[J*this.itemSize+Q];if(this.normalized)W=this._denormalize(W);return W}setComponent(J,Q,W){if(this.normalized)W=this._normalize(W);return this.array[J*this.itemSize+Q]=W,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=W,this}setXYZ(J,Q,W,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=W,this.array[J+2]=$,this}setXYZW(J,Q,W,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=W,this.array[J+2]=$,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):tW(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):eW(J,this.array)}}class TQ extends s6{constructor(J,Q,W){super(new Uint16Array(J),Q,W)}}class SQ extends s6{constructor(J,Q,W){super(new Uint32Array(J),Q,W)}}class Q6 extends s6{constructor(J,Q,W){super(new Float32Array(J),Q,W)}}var JU=new D7,b1=new I,S5=new I;class w7{constructor(J=new I,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let W=this.center;if(Q!==void 0)W.copy(Q);else JU.setFromPoints(J).getCenter(W);let $=0;for(let Z=0,K=J.length;Z<K;Z++)$=Math.max($,W.distanceToSquared(J[Z]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let W=this.center.distanceToSquared(J);if(Q.copy(J),W>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;b1.subVectors(J,this.center);let Q=b1.lengthSq();if(Q>this.radius*this.radius){let W=Math.sqrt(Q),$=(W-this.radius)*0.5;this.center.addScaledVector(b1,$/W),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else S5.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(b1.copy(J.center).add(S5)),this.expandByPoint(b1.copy(J.center).sub(S5));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var QU=0,y7=new g0,j5=new G6,n9=new I,C7=new D7,x1=new D7,u6=new I;class k6 extends H8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QU++}),this.uuid=o7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((zX(J))?SQ:TQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,W=0){this.groups.push({start:J,count:Q,materialIndex:W})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let W=this.attributes.normal;if(W!==void 0){let Z=new p0().getNormalMatrix(J);W.applyNormalMatrix(Z),W.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return y7.makeRotationFromQuaternion(J),this.applyMatrix4(y7),this}rotateX(J){return y7.makeRotationX(J),this.applyMatrix4(y7),this}rotateY(J){return y7.makeRotationY(J),this.applyMatrix4(y7),this}rotateZ(J){return y7.makeRotationZ(J),this.applyMatrix4(y7),this}translate(J,Q,W){return y7.makeTranslation(J,Q,W),this.applyMatrix4(y7),this}scale(J,Q,W){return y7.makeScale(J,Q,W),this.applyMatrix4(y7),this}lookAt(J){return j5.lookAt(J),j5.updateMatrix(),this.applyMatrix4(j5.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(n9).negate(),this.translate(n9.x,n9.y,n9.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let W=[];for(let $=0,Z=J.length;$<Z;$++){let K=J[$];W.push(K.x,K.y,K.z||0)}this.setAttribute("position",new Q6(W,3))}else{let W=Math.min(J.length,Q.count);for(let $=0;$<W;$++){let Z=J[$];Q.setXYZ($,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)I0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new D7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){x0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let W=0,$=Q.length;W<$;W++){let Z=Q[W];if(C7.setFromBufferAttribute(Z),this.morphTargetsRelative)u6.addVectors(this.boundingBox.min,C7.min),this.boundingBox.expandByPoint(u6),u6.addVectors(this.boundingBox.max,C7.max),this.boundingBox.expandByPoint(u6);else this.boundingBox.expandByPoint(C7.min),this.boundingBox.expandByPoint(C7.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))x0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new w7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){x0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(J){let W=this.boundingSphere.center;if(C7.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z];if(x1.setFromBufferAttribute(H),this.morphTargetsRelative)u6.addVectors(C7.min,x1.min),C7.expandByPoint(u6),u6.addVectors(C7.max,x1.max),C7.expandByPoint(u6);else C7.expandByPoint(x1.min),C7.expandByPoint(x1.max)}C7.getCenter(W);let $=0;for(let Z=0,K=J.count;Z<K;Z++)u6.fromBufferAttribute(J,Z),$=Math.max($,W.distanceToSquared(u6));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if(u6.fromBufferAttribute(H,X),Y)n9.fromBufferAttribute(J,X),u6.add(n9);$=Math.max($,W.distanceToSquared(u6))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))x0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){x0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:W,normal:$,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==W.count)K=new s6(new Float32Array(4*W.count),4),this.setAttribute("tangent",K);let H=[],Y=[],X=new Uint8Array(W.count);for(let C=0;C<W.count;C++)H[C]=new I,Y[C]=new I;let U=new I,G=new I,N=new I,E=new U0,q=new U0,O=new U0,M=new I,R=new I;function F(C,A,g){X[C]=X[A]=X[g]=1,U.fromBufferAttribute(W,C),G.fromBufferAttribute(W,A),N.fromBufferAttribute(W,g),E.fromBufferAttribute(Z,C),q.fromBufferAttribute(Z,A),O.fromBufferAttribute(Z,g),G.sub(U),N.sub(U),q.sub(E),O.sub(E);let j=1/(q.x*O.y-O.x*q.y);if(!isFinite(j))return;M.copy(G).multiplyScalar(O.y).addScaledVector(N,-q.y).multiplyScalar(j),R.copy(N).multiplyScalar(q.x).addScaledVector(G,-O.x).multiplyScalar(j),H[C].add(M),H[A].add(M),H[g].add(M),Y[C].add(R),Y[A].add(R),Y[g].add(R)}let D=this.groups;if(D.length===0)D=[{start:0,count:J.count}];for(let C=0,A=D.length;C<A;++C){let g=D[C],j=g.start,p=g.count;for(let o=j,T=j+p;o<T;o+=3)F(J.getX(o+0),J.getX(o+1),J.getX(o+2))}let B=new I,V=new I,P=new I,w=new I;function L(C){P.fromBufferAttribute($,C),w.copy(P);let A=H[C];B.copy(A),B.sub(P.multiplyScalar(P.dot(A))).normalize(),V.crossVectors(w,A);let j=V.dot(Y[C])<0?-1:1;K.setXYZW(C,B.x,B.y,B.z,j)}for(let C=0,A=W.count;C<A;++C)if(X[C])L(C);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let W=this.getAttribute("normal");if(W===void 0||W.count!==Q.count)W=new s6(new Float32Array(Q.count*3),3),this.setAttribute("normal",W);else for(let N=0,E=W.count;N<E;N++)W.setXYZ(N,0,0,0);let $=new I,Z=new I,K=new I,H=new I,Y=new I,X=new I,U=new I,G=new I;if(J)for(let N=0,E=J.count;N<E;N+=3){let q=J.getX(N+0),O=J.getX(N+1),M=J.getX(N+2);$.fromBufferAttribute(Q,q),Z.fromBufferAttribute(Q,O),K.fromBufferAttribute(Q,M),U.subVectors(K,Z),G.subVectors($,Z),U.cross(G),H.fromBufferAttribute(W,q),Y.fromBufferAttribute(W,O),X.fromBufferAttribute(W,M),H.add(U),Y.add(U),X.add(U),W.setXYZ(q,H.x,H.y,H.z),W.setXYZ(O,Y.x,Y.y,Y.z),W.setXYZ(M,X.x,X.y,X.z)}else for(let N=0,E=Q.count;N<E;N+=3)$.fromBufferAttribute(Q,N+0),Z.fromBufferAttribute(Q,N+1),K.fromBufferAttribute(Q,N+2),U.subVectors(K,Z),G.subVectors($,Z),U.cross(G),W.setXYZ(N+0,U.x,U.y,U.z),W.setXYZ(N+1,U.x,U.y,U.z),W.setXYZ(N+2,U.x,U.y,U.z);this.normalizeNormals(),W.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,W=J.count;Q<W;Q++)u6.fromBufferAttribute(J,Q),u6.normalize(),J.setXYZ(Q,u6.x,u6.y,u6.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:G}=H,N=new X.constructor(Y.length*U),E=0,q=0;for(let O=0,M=Y.length;O<M;O++){if(H.isInterleavedBufferAttribute)E=Y[O]*H.data.stride+H.offset;else E=Y[O]*U;for(let R=0;R<U;R++)N[q++]=X[E++]}return new s6(N,U,G)}if(this.index===null)return I0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new k6,W=this.index.array,$=this.attributes;for(let H in $){let Y=$[H],X=J(Y,W);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let Y=[],X=Z[H];for(let U=0,G=X.length;U<G;U++){let N=X[U],E=J(N,W);Y.push(E)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let X=K[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let W=this.attributes;for(let Y in W){let X=W[Y];J.data.attributes[Y]=X.toJSON(J.data)}let $={},Z=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let G=0,N=X.length;G<N;G++){let E=X[G];U.push(E.toJSON(J.data))}if(U.length>0)$[Y]=U,Z=!0}if(Z)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let W=J.index;if(W!==null)this.setIndex(W.clone());let $=J.attributes;for(let X in $){let U=$[X];this.setAttribute(X,U.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let U=[],G=Z[X];for(let N=0,E=G.length;N<E;N++)U.push(G[N].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let G=K[X];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class R1{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=o7()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,W){J*=this.stride,W*=Q.stride;for(let $=0,Z=this.stride;$<Z;$++)this.array[J+$]=Q.array[W+$];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=yZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let W=new this.array.constructor(J.arrayBuffers[Q]),$=new this.constructor(W,this.stride);return $.setUsage(this.usage),$}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=yZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let W={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return W.usage=this.usage,W}}function yZ(J){if(J.buffer._uuid===void 0)J.buffer._uuid=o7();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var N7=new I;class c8{constructor(J,Q,W,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=W,this.normalized=$,this._normalizationScale=J!==void 0?zQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,W=this.data.count;Q<W;Q++)N7.fromBufferAttribute(this,Q),N7.applyMatrix4(J),this.setXYZ(Q,N7.x,N7.y,N7.z);return this}applyNormalMatrix(J){for(let Q=0,W=this.count;Q<W;Q++)N7.fromBufferAttribute(this,Q),N7.applyNormalMatrix(J),this.setXYZ(Q,N7.x,N7.y,N7.z);return this}transformDirection(J){for(let Q=0,W=this.count;Q<W;Q++)N7.fromBufferAttribute(this,Q),N7.transformDirection(J),this.setXYZ(Q,N7.x,N7.y,N7.z);return this}getComponent(J,Q){let W=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)W=this._denormalize(W);return W}setComponent(J,Q,W){if(this.normalized)W=this._normalize(W);return this.data.array[J*this.data.stride+this.offset+Q]=W,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this}setXYZ(J,Q,W,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this.data.array[J+2]=$,this}setXYZW(J,Q,W,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),W=this._normalize(W),$=this._normalize($),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=W,this.data.array[J+2]=$,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){t1("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let W=0;W<this.count;W++){let $=W*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[$+Z])}return new s6(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new c8(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){t1("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let W=0;W<this.count;W++){let $=W*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[$+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):tW(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):eW(J,this.data.array)}}var v5=new I,WU=new I,$U=new p0;class f7{constructor(J=new I(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,W,$){return this.normal.set(J,Q,W),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,W){let $=v5.subVectors(W,Q).cross(WU.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,W=!0){let $=J.delta(v5),Z=this.normal.dot($);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if(W===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector($,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),W=this.distanceToPoint(J.end);return Q<0&&W>0||W<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let W=Q||$U.getNormalMatrix(J),$=this.coplanarPoint(v5).applyMatrix4(J),Z=this.normal.applyMatrix3(W).normalize();return this.constant=-$.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var ZU=0;class V7 extends H8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:ZU++}),this.uuid=o7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let W=J[Q];if(W===void 0){I0(`Material: parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){I0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(W);else if($&&$.isVector2&&(W&&W.isVector2)||$&&$.isEuler&&(W&&W.isEuler)||$&&$.isVector3&&(W&&W.isVector3))$.copy(W);else this[Q]=W}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let W={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(W.uuid=this.uuid,W.type=this.type,W.blending=this.blending,W.side=this.side,W.shadowSide=this.shadowSide,W.vertexColors=this.vertexColors,W.opacity=this.opacity,W.transparent=this.transparent,W.blendSrc=this.blendSrc,W.blendDst=this.blendDst,W.blendEquation=this.blendEquation,W.blendSrcAlpha=this.blendSrcAlpha,W.blendDstAlpha=this.blendDstAlpha,W.blendEquationAlpha=this.blendEquationAlpha,W.blendColor=this.blendColor.getHex(),W.blendAlpha=this.blendAlpha,W.depthFunc=this.depthFunc,W.depthTest=this.depthTest,W.depthWrite=this.depthWrite,W.colorWrite=this.colorWrite,W.clipIntersection=this.clipIntersection,W.clipShadows=this.clipShadows,W.stencilWriteMask=this.stencilWriteMask,W.stencilFunc=this.stencilFunc,W.stencilRef=this.stencilRef,W.stencilFuncMask=this.stencilFuncMask,W.stencilFail=this.stencilFail,W.stencilZFail=this.stencilZFail,W.stencilZPass=this.stencilZPass,W.stencilWrite=this.stencilWrite,W.polygonOffset=this.polygonOffset,W.polygonOffsetFactor=this.polygonOffsetFactor,W.polygonOffsetUnits=this.polygonOffsetUnits,W.dithering=this.dithering,W.alphaTest=this.alphaTest,W.alphaHash=this.alphaHash,W.alphaToCoverage=this.alphaToCoverage,W.premultipliedAlpha=this.premultipliedAlpha,W.forceSinglePass=this.forceSinglePass,W.allowOverride=this.allowOverride,W.visible=this.visible,W.toneMapped=this.toneMapped,W.name=this.name,this.color&&this.color.isColor)W.color=this.color.getHex();if(this.roughness!==void 0)W.roughness=this.roughness;if(this.metalness!==void 0)W.metalness=this.metalness;if(this.sheen!==void 0)W.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)W.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)W.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)W.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)W.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)W.specular=this.specular.getHex();if(this.specularIntensity!==void 0)W.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)W.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)W.shininess=this.shininess;if(this.clearcoat!==void 0)W.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)W.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)W.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)W.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)W.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)W.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)W.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,W.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)W.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)W.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)W.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)W.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)W.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)W.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)W.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)W.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)W.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)W.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)W.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)W.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)W.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)W.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)W.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)W.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)W.lightMap=this.lightMap.toJSON(J).uuid,W.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)W.aoMap=this.aoMap.toJSON(J).uuid,W.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)W.bumpMap=this.bumpMap.toJSON(J).uuid,W.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)W.normalMap=this.normalMap.toJSON(J).uuid,W.normalMapType=this.normalMapType,W.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)W.displacementMap=this.displacementMap.toJSON(J).uuid,W.displacementScale=this.displacementScale,W.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)W.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)W.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)W.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)W.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)W.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)W.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(W.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)W.combine=this.combine}if(this.envMapRotation!==void 0)W.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)W.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)W.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)W.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)W.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)W.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)W.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)W.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)W.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)W.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)W.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)W.size=this.size;if(this.sizeAttenuation!==void 0)W.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)W.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)W.rotation=this.rotation;if(this.depthPacking!==void 0)W.depthPacking=this.depthPacking;if(this.linewidth!==void 0)W.linewidth=this.linewidth;if(this.linecap!==void 0)W.linecap=this.linecap;if(this.linejoin!==void 0)W.linejoin=this.linejoin;if(this.dashSize!==void 0)W.dashSize=this.dashSize;if(this.gapSize!==void 0)W.gapSize=this.gapSize;if(this.scale!==void 0)W.scale=this.scale;if(this.wireframe!==void 0)W.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)W.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)W.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)W.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)W.flatShading=this.flatShading;if(this.fog!==void 0)W.fog=this.fog;if(Object.keys(this.userData).length>0)W.userData=this.userData;function $(Z){let K=[];for(let H in Z){let Y=Z[H];delete Y.metadata,K.push(Y)}return K}if(Q){let Z=$(J.textures),K=$(J.images);if(Z.length>0)W.textures=Z;if(K.length>0)W.images=K}return W}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new j0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((W)=>new f7().fromJSON(W));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let W=J.normalScale;if(Array.isArray(W)===!1)W=[W,W];this.normalScale=new U0().fromArray(W)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new U0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,W=null;if(Q!==null){let $=Q.length;W=Array($);for(let Z=0;Z!==$;++Z)W[Z]=Q[Z].clone()}return this.clippingPlanes=W,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class XJ extends V7{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new j0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var s9,g1=new I,i9=new I,o9=new I,a9=new U0,p1=new U0,FH=new g0,cJ=new I,l1=new I,nJ=new I,fZ=new U0,y5=new U0,hZ=new U0;class jQ extends G6{constructor(J=new XJ){super();if(this.isSprite=!0,this.type="Sprite",s9===void 0){s9=new k6;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),W=new R1(Q,5);s9.setIndex([0,1,2,0,2,3]),s9.setAttribute("position",new c8(W,3,0,!1)),s9.setAttribute("uv",new c8(W,2,3,!1))}this.geometry=s9,this.material=J,this.center=new U0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)x0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(i9.setFromMatrixScale(this.matrixWorld),FH.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),o9.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)i9.multiplyScalar(-o9.z);let W=this.material.rotation,$,Z;if(W!==0)Z=Math.cos(W),$=Math.sin(W);let K=this.center;sJ(cJ.set(-0.5,-0.5,0),o9,K,i9,$,Z),sJ(l1.set(0.5,-0.5,0),o9,K,i9,$,Z),sJ(nJ.set(0.5,0.5,0),o9,K,i9,$,Z),fZ.set(0,0),y5.set(1,0),hZ.set(1,1);let H=J.ray.intersectTriangle(cJ,l1,nJ,!1,g1);if(H===null){if(sJ(l1.set(-0.5,0.5,0),o9,K,i9,$,Z),y5.set(0,1),H=J.ray.intersectTriangle(cJ,nJ,l1,!1,g1),H===null)return}let Y=J.ray.origin.distanceTo(g1);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:g1.clone(),uv:P7.getInterpolation(g1,cJ,l1,nJ,fZ,y5,hZ,new U0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function sJ(J,Q,W,$,Z,K){if(a9.subVectors(J,W).addScalar(0.5).multiply($),Z!==void 0)p1.x=K*a9.x-Z*a9.y,p1.y=Z*a9.x+K*a9.y;else p1.copy(a9);J.copy(Q),J.x+=p1.x,J.y+=p1.y,J.applyMatrix4(FH)}var P8=new I,f5=new I,iJ=new I,oJ=new I;class L1{constructor(J=new I,Q=new I(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,P8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let W=Q.dot(this.direction);if(W<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,W)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=P8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return P8.copy(this.origin).addScaledVector(this.direction,Q),P8.distanceToSquared(J)}distanceSqToSegment(J,Q,W,$){f5.copy(J).add(Q).multiplyScalar(0.5),iJ.copy(Q).sub(J).normalize(),oJ.copy(this.origin).sub(f5);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(iJ),H=oJ.dot(this.direction),Y=-oJ.dot(iJ),X=oJ.lengthSq(),U=Math.abs(1-K*K),G,N,E,q;if(U>0)if(G=K*Y-H,N=K*H-Y,q=Z*U,G>=0)if(N>=-q)if(N<=q){let O=1/U;G*=O,N*=O,E=G*(G+K*N+2*H)+N*(K*G+N+2*Y)+X}else N=Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;else N=-Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;else if(N<=-q)G=Math.max(0,-(-K*Z+H)),N=G>0?-Z:Math.min(Math.max(-Z,-Y),Z),E=-G*G+N*(N+2*Y)+X;else if(N<=q)G=0,N=Math.min(Math.max(-Z,-Y),Z),E=N*(N+2*Y)+X;else G=Math.max(0,-(K*Z+H)),N=G>0?Z:Math.min(Math.max(-Z,-Y),Z),E=-G*G+N*(N+2*Y)+X;else N=K>0?-Z:Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;if(W)W.copy(this.origin).addScaledVector(this.direction,G);if($)$.copy(f5).addScaledVector(iJ,N);return E}intersectSphere(J,Q){if(J.radius<0)return null;P8.subVectors(J.center,this.origin);let W=P8.dot(this.direction),$=P8.dot(P8)-W*W,Z=J.radius*J.radius;if($>Z)return null;let K=Math.sqrt(Z-$),H=W-K,Y=W+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let W=-(this.origin.dot(J.normal)+J.constant)/Q;return W>=0?W:null}intersectPlane(J,Q){let W=this.distanceToPlane(J);if(W===null)return null;return this.at(W,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let W,$,Z,K,H,Y,X=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,N=this.origin;if(X>=0)W=(J.min.x-N.x)*X,$=(J.max.x-N.x)*X;else W=(J.max.x-N.x)*X,$=(J.min.x-N.x)*X;if(U>=0)Z=(J.min.y-N.y)*U,K=(J.max.y-N.y)*U;else Z=(J.max.y-N.y)*U,K=(J.min.y-N.y)*U;if(W>K||Z>$)return null;if(Z>W||isNaN(W))W=Z;if(K<$||isNaN($))$=K;if(G>=0)H=(J.min.z-N.z)*G,Y=(J.max.z-N.z)*G;else H=(J.max.z-N.z)*G,Y=(J.min.z-N.z)*G;if(W>Y||H>$)return null;if(H>W||W!==W)W=H;if(Y<$||$!==$)$=Y;if($<0)return null;return this.at(W>=0?W:$,Q)}intersectsBox(J){return this.intersectBox(J,P8)!==null}intersectTriangle(J,Q,W,$,Z){let K=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,G=J.x-K.x,N=J.y-K.y,E=J.z-K.z,q=Q.x-K.x,O=Q.y-K.y,M=Q.z-K.z,R=W.x-K.x,F=W.y-K.y,D=W.z-K.z,B=Math.abs(Y),V=Math.abs(X),P=Math.abs(U),w,L,C,A,g,j,p,o,T,c,a,x;if(B>=V&&B>=P)if(C=Y,j=G,T=q,x=R,Y>=0)w=X,L=U,A=N,g=E,p=O,o=M,c=F,a=D;else w=U,L=X,A=E,g=N,p=M,o=O,c=D,a=F;else if(V>=P)if(C=X,j=N,T=O,x=F,X>=0)w=U,L=Y,A=E,g=G,p=M,o=q,c=D,a=R;else w=Y,L=U,A=G,g=E,p=q,o=M,c=R,a=D;else if(C=U,j=E,T=M,x=D,U>=0)w=Y,L=X,A=G,g=N,p=q,o=O,c=R,a=F;else w=X,L=Y,A=N,g=G,p=O,o=q,c=F,a=R;if(C===0)return null;let H0=w/C,d=L/C,t=1/C,W0=A-H0*j,z0=g-d*j,i=p-H0*T,Q0=o-d*T,C0=c-H0*x,y0=a-d*x,f0=C0*Q0-y0*i,P0=W0*y0-z0*C0,U6=i*z0-Q0*W0;if($){if(f0<0||P0<0||U6<0)return null}else if((f0<0||P0<0||U6<0)&&(f0>0||P0>0||U6>0))return null;let a0=f0+P0+U6;if(a0===0)return null;let u0=t*(f0*j+P0*T+U6*x);if(a0>0?u0<0:u0>0)return null;return this.at(u0/a0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class d6 extends V7{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new j0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new h7,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var bZ=new g0,R9=new L1,aJ=new w7,xZ=new I,rJ=new I,tJ=new I,eJ=new I,h5=new I,JQ=new I,gZ=new I,QQ=new I;class h6 extends G6{constructor(J=new k6,Q=new d6){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=$.length;Z<K;Z++){let H=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let W=this.geometry,$=W.attributes.position,Z=W.morphAttributes.position,K=W.morphTargetsRelative;Q.fromBufferAttribute($,J);let H=this.morphTargetInfluences;if(Z&&H){JQ.set(0,0,0);for(let Y=0,X=Z.length;Y<X;Y++){let U=H[Y],G=Z[Y];if(U===0)continue;if(h5.fromBufferAttribute(G,J),K)JQ.addScaledVector(h5,U);else JQ.addScaledVector(h5.sub(Q),U)}Q.add(JQ)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.material,Z=this.matrixWorld;if($===void 0)return;if(W.boundingSphere===null)W.computeBoundingSphere();if(aJ.copy(W.boundingSphere),aJ.applyMatrix4(Z),R9.copy(J.ray).recast(J.near),aJ.containsPoint(R9.origin)===!1){if(R9.intersectSphere(aJ,xZ)===null)return;if(R9.origin.distanceToSquared(xZ)>(J.far-J.near)**2)return}if(bZ.copy(Z).invert(),R9.copy(J.ray).applyMatrix4(bZ),W.boundingBox!==null){if(R9.intersectsBox(W.boundingBox)===!1)return}this._computeIntersections(J,Q,R9)}_computeIntersections(J,Q,W){let $,Z=this.geometry,K=this.material,H=Z.index,Y=Z.attributes.position,X=Z.attributes.uv,U=Z.attributes.uv1,G=Z.attributes.normal,N=Z.groups,E=Z.drawRange;if(H!==null)if(Array.isArray(K))for(let q=0,O=N.length;q<O;q++){let M=N[q],R=K[M.materialIndex],F=Math.max(M.start,E.start),D=Math.min(H.count,Math.min(M.start+M.count,E.start+E.count));for(let B=F,V=D;B<V;B+=3){let P=H.getX(B),w=H.getX(B+1),L=H.getX(B+2);if($=WQ(this,R,J,W,X,U,G,P,w,L),$)$.faceIndex=Math.floor(B/3),$.face.materialIndex=M.materialIndex,Q.push($)}}else{let q=Math.max(0,E.start),O=Math.min(H.count,E.start+E.count);for(let M=q,R=O;M<R;M+=3){let F=H.getX(M),D=H.getX(M+1),B=H.getX(M+2);if($=WQ(this,K,J,W,X,U,G,F,D,B),$)$.faceIndex=Math.floor(M/3),Q.push($)}}else if(Y!==void 0)if(Array.isArray(K))for(let q=0,O=N.length;q<O;q++){let M=N[q],R=K[M.materialIndex],F=Math.max(M.start,E.start),D=Math.min(Y.count,Math.min(M.start+M.count,E.start+E.count));for(let B=F,V=D;B<V;B+=3){let P=B,w=B+1,L=B+2;if($=WQ(this,R,J,W,X,U,G,P,w,L),$)$.faceIndex=Math.floor(B/3),$.face.materialIndex=M.materialIndex,Q.push($)}}else{let q=Math.max(0,E.start),O=Math.min(Y.count,E.start+E.count);for(let M=q,R=O;M<R;M+=3){let F=M,D=M+1,B=M+2;if($=WQ(this,K,J,W,X,U,G,F,D,B),$)$.faceIndex=Math.floor(M/3),Q.push($)}}}}function KU(J,Q,W,$,Z,K,H,Y){let X;if(Q.side===1)X=$.intersectTriangle(H,K,Z,!0,Y);else X=$.intersectTriangle(Z,K,H,Q.side===0,Y);if(X===null)return null;QQ.copy(Y),QQ.applyMatrix4(J.matrixWorld);let U=W.ray.origin.distanceTo(QQ);if(U<W.near||U>W.far)return null;return{distance:U,point:QQ.clone(),object:J}}function WQ(J,Q,W,$,Z,K,H,Y,X,U){J.getVertexPosition(Y,rJ),J.getVertexPosition(X,tJ),J.getVertexPosition(U,eJ);let G=KU(J,Q,W,$,rJ,tJ,eJ,gZ);if(G){let N=new I;if(P7.getBarycoord(gZ,rJ,tJ,eJ,N),Z)G.uv=P7.getInterpolatedAttribute(Z,Y,X,U,N,new U0);if(K)G.uv1=P7.getInterpolatedAttribute(K,Y,X,U,N,new U0);if(H){if(G.normal=P7.getInterpolatedAttribute(H,Y,X,U,N,new I),G.normal.dot($.direction)>0)G.normal.multiplyScalar(-1)}let E={a:Y,b:X,c:U,normal:new I,materialIndex:0};P7.getNormal(rJ,tJ,eJ,E.normal),G.face=E,G.barycoord=N}return G}var m1=new F6,pZ=new F6,lZ=new F6,HU=new F6,mZ=new g0,$Q=new I,b5=new w7,uZ=new g0,x5=new L1;class vQ extends h6{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new g0,this.bindMatrixInverse=new g0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new D7;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let W=0;W<Q.count;W++)this.getVertexPosition(W,$Q),this.boundingBox.expandByPoint($Q)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new w7;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let W=0;W<Q.count;W++)this.getVertexPosition(W,$Q),this.boundingSphere.expandByPoint($Q)}copy(J,Q){return super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}raycast(J,Q){let W=this.material,$=this.matrixWorld;if(W===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(b5.copy(this.boundingSphere),b5.applyMatrix4($),J.ray.intersectsSphere(b5)===!1)return;if(uZ.copy($).invert(),x5.copy(J.ray).applyMatrix4(uZ),this.boundingBox!==null){if(x5.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,x5)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new F6,Q=this.geometry.attributes.skinWeight;for(let W=0,$=Q.count;W<$;W++){J.fromBufferAttribute(Q,W);let Z=1/J.manhattanLength();if(Z!==1/0)J.multiplyScalar(Z);else J.set(1,0,0,0);Q.setXYZW(W,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else I0("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let W=this.skeleton,$=this.geometry;if(pZ.fromBufferAttribute($.attributes.skinIndex,J),lZ.fromBufferAttribute($.attributes.skinWeight,J),Q.isVector4)m1.copy(Q),Q.set(0,0,0,0);else m1.set(Q.x,Q.y,Q.z,1),Q.set(0,0,0);m1.applyMatrix4(this.bindMatrix);for(let Z=0;Z<4;Z++){let K=lZ.getComponent(Z);if(K!==0){let H=pZ.getComponent(Z);mZ.multiplyMatrices(W.bones[H].matrixWorld,W.boneInverses[H]),Q.addScaledVector(HU.copy(m1).applyMatrix4(mZ),K)}}if(Q.isVector4)Q.w=m1.w;return Q.applyMatrix4(this.bindMatrixInverse)}}class UJ extends G6{constructor(){super();this.isBone=!0,this.type="Bone"}}class GJ extends w6{constructor(J=null,Q=1,W=1,$,Z,K,H,Y,X=1003,U=1003,G,N){super(null,K,H,Y,X,U,$,Z,G,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:W},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var dZ=new g0,YU=new g0;class EJ{constructor(J=[],Q=[]){this.uuid=o7(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){I0("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let W=0,$=this.bones.length;W<$;W++)this.boneInverses.push(new g0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let W=new g0;if(this.bones[J])W.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push(W)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let W=this.bones[J];if(W)W.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let W=this.bones[J];if(W){if(W.parent&&W.parent.isBone)W.matrix.copy(W.parent.matrixWorld).invert(),W.matrix.multiply(W.matrixWorld);else W.matrix.copy(W.matrixWorld);W.matrix.decompose(W.position,W.quaternion,W.scale)}}}update(){let J=this.bones,Q=this.boneInverses,W=this.boneMatrices,$=this.boneTexture;for(let Z=0,K=J.length;Z<K;Z++){let H=J[Z]?J[Z].matrixWorld:YU;dZ.multiplyMatrices(H,Q[Z]),dZ.toArray(W,Z*16)}if($!==null)$.needsUpdate=!0}clone(){return new EJ(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let W=new GJ(Q,J,J,1023,1015);return W.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=W,this}getBoneByName(J){for(let Q=0,W=this.bones.length;Q<W;Q++){let $=this.bones[Q];if($.name===J)return $}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let W=0,$=J.bones.length;W<$;W++){let Z=J.bones[W],K=Q[Z];if(K===void 0)I0("Skeleton: No bone found with UUID:",Z),K=new UJ;this.bones.push(K),this.boneInverses.push(new g0().fromArray(J.boneInverses[W]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,W=this.boneInverses;for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];J.bones.push(K.uuid);let H=W[$];J.boneInverses.push(H.toArray())}return J}}class n8 extends s6{constructor(J,Q,W,$=1){super(J,Q,W);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var r9=new g0,cZ=new g0,ZQ=[],nZ=new D7,XU=new g0,u1=new h6,d1=new w7;class M1 extends h6{constructor(J,Q,W){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new n8(new Float32Array(W*16),16),this.instanceColor=null,this.morphTexture=null,this.count=W,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<W;$++)this.setMatrixAt($,XU)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new D7;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let W=0;W<Q;W++)this.getMatrixAt(W,r9),nZ.copy(J.boundingBox).applyMatrix4(r9),this.boundingBox.union(nZ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new w7;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let W=0;W<Q;W++)this.getMatrixAt(W,r9),d1.copy(J.boundingSphere).applyMatrix4(r9),this.boundingSphere.union(d1)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let W=Q.morphTargetInfluences,$=this.morphTexture.source.data.data,Z=W.length+1,K=J*Z+1;for(let H=0;H<W.length;H++)W[H]=$[K+H]}raycast(J,Q){let W=this.matrixWorld,$=this.count;if(u1.geometry=this.geometry,u1.material=this.material,u1.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(d1.copy(this.boundingSphere),d1.applyMatrix4(W),J.ray.intersectsSphere(d1)===!1)return;for(let Z=0;Z<$;Z++){this.getMatrixAt(Z,r9),cZ.multiplyMatrices(W,r9),u1.matrixWorld=cZ,u1.raycast(J,ZQ);for(let K=0,H=ZQ.length;K<H;K++){let Y=ZQ[K];Y.instanceId=Z,Y.object=this,Q.push(Y)}ZQ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new n8(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let W=Q.morphTargetInfluences,$=W.length+1;if(this.morphTexture===null)this.morphTexture=new GJ(new Float32Array($*this.count),$,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let X=0;X<W.length;X++)K+=W[X];let H=this.geometry.morphTargetsRelative?1:1-K,Y=$*J;return Z[Y]=H,Z.set(W,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var L9=new w7,UU=new U0(0.5,0.5),KQ=new I;class I8{constructor(J=new f7,Q=new f7,W=new f7,$=new f7,Z=new f7,K=new f7){this.planes=[J,Q,W,$,Z,K]}set(J,Q,W,$,Z,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy(W),H[3].copy($),H[4].copy(Z),H[5].copy(K),this}copy(J){let Q=this.planes;for(let W=0;W<6;W++)Q[W].copy(J.planes[W]);return this}setFromProjectionMatrix(J,Q=2000,W=!1){let $=this.planes,Z=J.elements,K=Z[0],H=Z[1],Y=Z[2],X=Z[3],U=Z[4],G=Z[5],N=Z[6],E=Z[7],q=Z[8],O=Z[9],M=Z[10],R=Z[11],F=Z[12],D=Z[13],B=Z[14],V=Z[15];if($[0].setComponents(X-K,E-U,R-q,V-F).normalize(),$[1].setComponents(X+K,E+U,R+q,V+F).normalize(),$[2].setComponents(X+H,E+G,R+O,V+D).normalize(),$[3].setComponents(X-H,E-G,R-O,V-D).normalize(),W)$[4].setComponents(Y,N,M,B).normalize(),$[5].setComponents(X-Y,E-N,R-M,V-B).normalize();else if($[4].setComponents(X-Y,E-N,R-M,V-B).normalize(),Q===2000)$[5].setComponents(X+Y,E+N,R+M,V+B).normalize();else if(Q===2001)$[5].setComponents(Y,N,M,B).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();L9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();L9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(L9)}intersectsSprite(J){L9.center.set(0,0,0);let Q=UU.distanceTo(J.center);return L9.radius=0.7071067811865476+Q,L9.applyMatrix4(J.matrixWorld),this.intersectsSphere(L9)}intersectsSphere(J){let Q=this.planes,W=J.center,$=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(W)<$)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let W=0;W<6;W++){let $=Q[W];if(KQ.x=$.normal.x>0?J.max.x:J.min.x,KQ.y=$.normal.y>0?J.max.y:J.min.y,KQ.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(KQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let W=0;W<6;W++)if(Q[W].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var sZ=new g0;class yQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,W=this._frustums;for(let $=0;$<Q.length;$++){let Z=Q[$];if(sZ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W[$]===void 0)W[$]=new I8;W[$].setFromProjectionMatrix(sZ,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let W=0;W<this._count;W++)if(Q[W].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,W=J._frustums;for(let $=0;$<J._count;$++){if(Q[$]===void 0)Q[$]=new I8;Q[$].copy(W[$])}return this._count=J._count,this}clone(){return new yQ().copy(this)}}class NJ extends V7{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new j0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var FQ=new I,OQ=new I,iZ=new g0,c1=new L1,HQ=new w7,g5=new I,oZ=new I;class D1 extends G6{constructor(J=new k6,Q=new NJ){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,W=[0];for(let $=1,Z=Q.count;$<Z;$++)FQ.fromBufferAttribute(Q,$-1),OQ.fromBufferAttribute(Q,$),W[$]=W[$-1],W[$]+=FQ.distanceTo(OQ);J.setAttribute("lineDistance",new Q6(W,1))}else I0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.matrixWorld,Z=J.params.Line.threshold,K=W.drawRange;if(W.boundingSphere===null)W.computeBoundingSphere();if(HQ.copy(W.boundingSphere),HQ.applyMatrix4($),HQ.radius+=Z,J.ray.intersectsSphere(HQ)===!1)return;iZ.copy($).invert(),c1.copy(J.ray).applyMatrix4(iZ);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=this.isLineSegments?2:1,U=W.index,N=W.attributes.position;if(U!==null){let E=Math.max(0,K.start),q=Math.min(U.count,K.start+K.count);for(let O=E,M=q-1;O<M;O+=X){let R=U.getX(O),F=U.getX(O+1),D=YQ(this,J,c1,Y,R,F,O);if(D)Q.push(D)}if(this.isLineLoop){let O=U.getX(q-1),M=U.getX(E),R=YQ(this,J,c1,Y,O,M,q-1);if(R)Q.push(R)}}else{let E=Math.max(0,K.start),q=Math.min(N.count,K.start+K.count);for(let O=E,M=q-1;O<M;O+=X){let R=YQ(this,J,c1,Y,O,O+1,O);if(R)Q.push(R)}if(this.isLineLoop){let O=YQ(this,J,c1,Y,q-1,E,q-1);if(O)Q.push(O)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=$.length;Z<K;Z++){let H=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function YQ(J,Q,W,$,Z,K,H){let Y=J.geometry.attributes.position;if(FQ.fromBufferAttribute(Y,Z),OQ.fromBufferAttribute(Y,K),W.distanceSqToSegment(FQ,OQ,g5,oZ)>$)return;g5.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(g5);if(U<Q.near||U>Q.far)return;return{distance:U,point:oZ.clone().applyMatrix4(J.matrixWorld),index:H,face:null,faceIndex:null,barycoord:null,object:J}}var aZ=new I,rZ=new I;class fQ extends D1{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,W=[];for(let $=0,Z=Q.count;$<Z;$+=2)aZ.fromBufferAttribute(Q,$),rZ.fromBufferAttribute(Q,$+1),W[$]=$===0?0:W[$-1],W[$+1]=W[$]+aZ.distanceTo(rZ);J.setAttribute("lineDistance",new Q6(W,1))}else I0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hQ extends D1{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class I9 extends V7{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new j0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var tZ=new g0,c5=new L1,XQ=new w7,UQ=new I;class V1 extends G6{constructor(J=new k6,Q=new I9){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let W=this.geometry,$=this.matrixWorld,Z=J.params.Points.threshold,K=W.drawRange;if(W.boundingSphere===null)W.computeBoundingSphere();if(XQ.copy(W.boundingSphere),XQ.applyMatrix4($),XQ.radius+=Z,J.ray.intersectsSphere(XQ)===!1)return;tZ.copy($).invert(),c5.copy(J.ray).applyMatrix4(tZ);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=W.index,G=W.attributes.position;if(X!==null){let N=Math.max(0,K.start),E=Math.min(X.count,K.start+K.count);for(let q=N,O=E;q<O;q++){let M=X.getX(q);UQ.fromBufferAttribute(G,M),eZ(UQ,M,Y,$,J,Q,this)}}else{let N=Math.max(0,K.start),E=Math.min(G.count,K.start+K.count);for(let q=N,O=E;q<O;q++)UQ.fromBufferAttribute(G,q),eZ(UQ,q,Y,$,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,W=Object.keys(Q);if(W.length>0){let $=Q[W[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=$.length;Z<K;Z++){let H=$[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function eZ(J,Q,W,$,Z,K,H){let Y=c5.distanceSqToPoint(J);if(Y<W){let X=new I;c5.closestPointToPoint(J,X),X.applyMatrix4($);let U=Z.ray.origin.distanceTo(X);if(U<Z.near||U>Z.far)return;K.push({distance:U,distanceToRay:Math.sqrt(Y),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class bQ extends w6{constructor(J=[],Q=301,W,$,Z,K,H,Y,X,U){super(J,Q,W,$,Z,K,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class B1 extends w6{constructor(J,Q,W,$,Z,K,H,Y,X){super(J,Q,W,$,Z,K,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class a8 extends w6{constructor(J,Q,W=1014,$,Z,K,H=1003,Y=1003,X,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:G};super(N,$,Z,K,H,Y,U,W,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new HJ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class xQ extends a8{constructor(J,Q=1014,W=301,$,Z,K=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Q,W,$,Z,K,H,Y,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class gQ extends w6{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class r8 extends k6{constructor(J=1,Q=1,W=1,$=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:W,widthSegments:$,heightSegments:Z,depthSegments:K};let H=this;$=Math.floor($),Z=Math.floor(Z),K=Math.floor(K);let Y=[],X=[],U=[],G=[],N=0,E=0;q("z","y","x",-1,-1,W,Q,J,K,Z,0),q("z","y","x",1,-1,W,Q,-J,K,Z,1),q("x","z","y",1,1,J,W,Q,$,K,2),q("x","z","y",1,-1,J,W,-Q,$,K,3),q("x","y","z",1,-1,J,Q,W,$,Z,4),q("x","y","z",-1,-1,J,Q,-W,$,Z,5),this.setIndex(Y),this.setAttribute("position",new Q6(X,3)),this.setAttribute("normal",new Q6(U,3)),this.setAttribute("uv",new Q6(G,2));function q(O,M,R,F,D,B,V,P,w,L,C){let A=B/w,g=V/L,j=B/2,p=V/2,o=P/2,T=w+1,c=L+1,a=0,x=0,H0=new I;for(let d=0;d<c;d++){let t=d*g-p;for(let W0=0;W0<T;W0++){let z0=W0*A-j;H0[O]=z0*F,H0[M]=t*D,H0[R]=o,X.push(H0.x,H0.y,H0.z),H0[O]=0,H0[M]=0,H0[R]=P>0?1:-1,U.push(H0.x,H0.y,H0.z),G.push(W0/w),G.push(1-d/L),a+=1}}for(let d=0;d<L;d++)for(let t=0;t<w;t++){let W0=N+t+T*d,z0=N+t+T*(d+1),i=N+(t+1)+T*(d+1),Q0=N+(t+1)+T*d;Y.push(W0,z0,Q0),Y.push(z0,i,Q0),x+=6}H.addGroup(E,x,C),E+=x,N+=a}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class qJ extends k6{constructor(J=1,Q=32,W=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:W,thetaLength:$},Q=Math.max(3,Q);let Z=[],K=[],H=[],Y=[],X=new I,U=new U0;K.push(0,0,0),H.push(0,0,1),Y.push(0.5,0.5);for(let G=0,N=3;G<=Q;G++,N+=3){let E=W+G/Q*$;X.x=J*Math.cos(E),X.y=J*Math.sin(E),K.push(X.x,X.y,X.z),H.push(0,0,1),U.x=(K[N]/J+1)/2,U.y=(K[N+1]/J+1)/2,Y.push(U.x,U.y)}for(let G=1;G<=Q;G++)Z.push(G,G+1,0);this.setIndex(Z),this.setAttribute("position",new Q6(K,3)),this.setAttribute("normal",new Q6(H,3)),this.setAttribute("uv",new Q6(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new qJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class FJ extends k6{constructor(J=1,Q=1,W=1,$=32,Z=1,K=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:W,radialSegments:$,heightSegments:Z,openEnded:K,thetaStart:H,thetaLength:Y};let X=this;$=Math.floor($),Z=Math.floor(Z);let U=[],G=[],N=[],E=[],q=0,O=[],M=W/2,R=0;if(F(),K===!1){if(J>0)D(!0);if(Q>0)D(!1)}this.setIndex(U),this.setAttribute("position",new Q6(G,3)),this.setAttribute("normal",new Q6(N,3)),this.setAttribute("uv",new Q6(E,2));function F(){let B=new I,V=new I,P=0,w=(Q-J)/W;for(let L=0;L<=Z;L++){let C=[],A=L/Z,g=A*(Q-J)+J;for(let j=0;j<=$;j++){let p=j/$,o=p*Y+H,T=Math.sin(o),c=Math.cos(o);V.x=g*T,V.y=-A*W+M,V.z=g*c,G.push(V.x,V.y,V.z),B.set(T,w,c).normalize(),N.push(B.x,B.y,B.z),E.push(p,1-A),C.push(q++)}O.push(C)}for(let L=0;L<$;L++)for(let C=0;C<Z;C++){let A=O[C][L],g=O[C+1][L],j=O[C+1][L+1],p=O[C][L+1];if(J>0||C!==0)U.push(A,g,p),P+=3;if(Q>0||C!==Z-1)U.push(g,j,p),P+=3}X.addGroup(R,P,0),R+=P}function D(B){let V=q,P=new U0,w=new I,L=0,C=B===!0?J:Q,A=B===!0?1:-1;for(let j=1;j<=$;j++)G.push(0,M*A,0),N.push(0,A,0),E.push(0.5,0.5),q++;let g=q;for(let j=0;j<=$;j++){let o=j/$*Y+H,T=Math.cos(o),c=Math.sin(o);w.x=C*c,w.y=M*A,w.z=C*T,G.push(w.x,w.y,w.z),N.push(0,A,0),P.x=T*0.5+0.5,P.y=c*0.5*A+0.5,E.push(P.x,P.y),q++}for(let j=0;j<$;j++){let p=V+j,o=g+j;if(B===!0)U.push(o,o+1,p);else U.push(o+1,o,p);L+=3}X.addGroup(R,L,B===!0?1:2),R+=L}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new FJ(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class pQ extends k6{constructor(J=[],Q=[],W=1,$=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:W,detail:$};let Z=[],K=[];if(H($),X(W),U(),this.setAttribute("position",new Q6(Z,3)),this.setAttribute("normal",new Q6(Z.slice(),3)),this.setAttribute("uv",new Q6(K,2)),$===0)this.computeVertexNormals();else this.normalizeNormals();function H(F){let D=new I,B=new I,V=new I;for(let P=0;P<Q.length;P+=3)E(Q[P+0],D),E(Q[P+1],B),E(Q[P+2],V),Y(D,B,V,F)}function Y(F,D,B,V){let P=V+1,w=[];for(let L=0;L<=P;L++){w[L]=[];let C=F.clone().lerp(B,L/P),A=D.clone().lerp(B,L/P),g=P-L;for(let j=0;j<=g;j++)if(j===0&&L===P)w[L][j]=C;else w[L][j]=C.clone().lerp(A,j/g)}for(let L=0;L<P;L++)for(let C=0;C<2*(P-L)-1;C++){let A=Math.floor(C/2);if(C%2===0)N(w[L][A+1]),N(w[L+1][A]),N(w[L][A]);else N(w[L][A+1]),N(w[L+1][A+1]),N(w[L+1][A])}}function X(F){let D=new I;for(let B=0;B<Z.length;B+=3)D.x=Z[B+0],D.y=Z[B+1],D.z=Z[B+2],D.normalize().multiplyScalar(F),Z[B+0]=D.x,Z[B+1]=D.y,Z[B+2]=D.z}function U(){let F=new I;for(let D=0;D<Z.length;D+=3){F.x=Z[D+0],F.y=Z[D+1],F.z=Z[D+2];let B=M(F)/2/Math.PI+0.5,V=R(F)/Math.PI+0.5;K.push(B,1-V)}q(),G()}function G(){for(let F=0;F<K.length;F+=6){let D=K[F+0],B=K[F+2],V=K[F+4],P=Math.max(D,B,V),w=Math.min(D,B,V);if(P>0.9&&w<0.1){if(D<0.2)K[F+0]+=1;if(B<0.2)K[F+2]+=1;if(V<0.2)K[F+4]+=1}}}function N(F){Z.push(F.x,F.y,F.z)}function E(F,D){let B=F*3;D.x=J[B+0],D.y=J[B+1],D.z=J[B+2]}function q(){let F=new I,D=new I,B=new I,V=new I,P=new U0,w=new U0,L=new U0;for(let C=0,A=0;C<Z.length;C+=9,A+=6){F.set(Z[C+0],Z[C+1],Z[C+2]),D.set(Z[C+3],Z[C+4],Z[C+5]),B.set(Z[C+6],Z[C+7],Z[C+8]),P.set(K[A+0],K[A+1]),w.set(K[A+2],K[A+3]),L.set(K[A+4],K[A+5]),V.copy(F).add(D).add(B).divideScalar(3);let g=M(V);O(P,A+0,F,g),O(w,A+2,D,g),O(L,A+4,B,g)}}function O(F,D,B,V){if(V<0&&F.x===1)K[D]=F.x-1;if(B.x===0&&B.z===0)K[D]=V/2/Math.PI+0.5}function M(F){return Math.atan2(F.z,-F.x)}function R(F){return Math.atan2(-F.y,Math.sqrt(F.x*F.x+F.z*F.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new pQ(J.vertices,J.indices,J.radius,J.detail)}}class b7{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let W=this.getUtoTmapping(J);return this.getPoint(W,Q)}getPoints(J=5){let Q=[];for(let W=0;W<=J;W++)Q.push(this.getPoint(W/J));return Q}getSpacedPoints(J=5){let Q=[];for(let W=0;W<=J;W++)Q.push(this.getPointAt(W/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],W,$=this.getPoint(0),Z=0;Q.push(0);for(let K=1;K<=J;K++)W=this.getPoint(K/J),Z+=W.distanceTo($),Q.push(Z),$=W;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let W=this.getLengths(),$=0,Z=W.length,K;if(Q)K=Q;else K=J*W[Z-1];let H=0,Y=Z-1,X;while(H<=Y)if($=Math.floor(H+(Y-H)/2),X=W[$]-K,X<0)H=$+1;else if(X>0)Y=$-1;else{Y=$;break}if($=Y,W[$]===K)return $/(Z-1);let U=W[$],N=W[$+1]-U,E=(K-U)/N;return($+E)/(Z-1)}getTangent(J,Q){let $=J-0.0001,Z=J+0.0001;if($<0)$=0;if(Z>1)Z=1;let K=this.getPoint($),H=this.getPoint(Z),Y=Q||(K.isVector2?new U0:new I);return Y.copy(H).sub(K).normalize(),Y}getTangentAt(J,Q){let W=this.getUtoTmapping(J);return this.getTangent(W,Q)}computeFrenetFrames(J,Q=!1){let W=new I,$=[],Z=[],K=[],H=new I,Y=new g0;for(let E=0;E<=J;E++){let q=E/J;$[E]=this.getTangentAt(q,new I)}Z[0]=new I,K[0]=new I;let X=Number.MAX_VALUE,U=Math.abs($[0].x),G=Math.abs($[0].y),N=Math.abs($[0].z);if(U<=X)X=U,W.set(1,0,0);if(G<=X)X=G,W.set(0,1,0);if(N<=X)W.set(0,0,1);H.crossVectors($[0],W).normalize(),Z[0].crossVectors($[0],H),K[0].crossVectors($[0],Z[0]);for(let E=1;E<=J;E++){if(Z[E]=Z[E-1].clone(),K[E]=K[E-1].clone(),H.crossVectors($[E-1],$[E]),H.length()>Number.EPSILON){H.normalize();let q=Math.acos(s0($[E-1].dot($[E]),-1,1));Z[E].applyMatrix4(Y.makeRotationAxis(H,q))}K[E].crossVectors($[E],Z[E])}if(Q===!0){let E=Math.acos(s0(Z[0].dot(Z[J]),-1,1));if(E/=J,$[0].dot(H.crossVectors(Z[0],Z[J]))>0)E=-E;for(let q=1;q<=J;q++)Z[q].applyMatrix4(Y.makeRotationAxis($[q],E*q)),K[q].crossVectors($[q],Z[q])}return{tangents:$,normals:Z,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class OJ extends b7{constructor(J=0,Q=0,W=1,$=1,Z=0,K=Math.PI*2,H=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=W,this.yRadius=$,this.aStartAngle=Z,this.aEndAngle=K,this.aClockwise=H,this.aRotation=Y}getPoint(J,Q=new U0){let W=Q,$=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,K=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=$;while(Z>$)Z-=$;if(Z<Number.EPSILON)if(K)Z=0;else Z=$;if(this.aClockwise===!0&&!K)if(Z===$)Z=-$;else Z=Z-$;let H=this.aStartAngle+J*Z,Y=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),N=Y-this.aX,E=X-this.aY;Y=N*U-E*G+this.aX,X=N*G+E*U+this.aY}return W.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class $$ extends OJ{constructor(J,Q,W,$,Z,K){super(J,Q,W,W,$,Z,K);this.isArcCurve=!0,this.type="ArcCurve"}}function Z$(){let J=0,Q=0,W=0,$=0;function Z(K,H,Y,X){J=K,Q=Y,W=-3*K+3*H-2*Y-X,$=2*K-2*H+Y+X}return{initCatmullRom:function(K,H,Y,X,U){Z(H,Y,U*(Y-K),U*(X-H))},initNonuniformCatmullRom:function(K,H,Y,X,U,G,N){let E=(H-K)/U-(Y-K)/(U+G)+(Y-H)/G,q=(Y-H)/G-(X-H)/(G+N)+(X-Y)/N;E*=G,q*=G,Z(H,Y,E,q)},calc:function(K){let H=K*K,Y=H*K;return J+Q*K+W*H+$*Y}}}var JK=new I,QK=new I,p5=new Z$,l5=new Z$,m5=new Z$;class K$ extends b7{constructor(J=[],Q=!1,W="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=W,this.tension=$}getPoint(J,Q=new I){let W=Q,$=this.points,Z=$.length,K=(Z-(this.closed?0:1))*J,H=Math.floor(K),Y=K-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Z)+1)*Z;else if(Y===0&&H===Z-1)H=Z-2,Y=1;let X,U;if(this.closed||H>0)X=$[(H-1)%Z];else QK.subVectors($[0],$[1]).add($[0]),X=QK;let G=$[H%Z],N=$[(H+1)%Z];if(this.closed||H+2<Z)U=$[(H+2)%Z];else JK.subVectors($[Z-1],$[Z-2]).add($[Z-1]),U=JK;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,q=Math.pow(X.distanceToSquared(G),E),O=Math.pow(G.distanceToSquared(N),E),M=Math.pow(N.distanceToSquared(U),E);if(O<0.0001)O=1;if(q<0.0001)q=O;if(M<0.0001)M=O;p5.initNonuniformCatmullRom(X.x,G.x,N.x,U.x,q,O,M),l5.initNonuniformCatmullRom(X.y,G.y,N.y,U.y,q,O,M),m5.initNonuniformCatmullRom(X.z,G.z,N.z,U.z,q,O,M)}else if(this.curveType==="catmullrom")p5.initCatmullRom(X.x,G.x,N.x,U.x,this.tension),l5.initCatmullRom(X.y,G.y,N.y,U.y,this.tension),m5.initCatmullRom(X.z,G.z,N.z,U.z,this.tension);return W.set(p5.calc(Y),l5.calc(Y),m5.calc(Y)),W}copy(J){super.copy(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let $=J.points[Q];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,W=this.points.length;Q<W;Q++){let $=this.points[Q];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let $=J.points[Q];this.points.push(new I().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function WK(J,Q,W,$,Z){let K=($-Q)*0.5,H=(Z-W)*0.5,Y=J*J,X=J*Y;return(2*W-2*$+K+H)*X+(-3*W+3*$-2*K-H)*Y+K*J+W}function GU(J,Q){let W=1-J;return W*W*Q}function EU(J,Q){return 2*(1-J)*J*Q}function NU(J,Q){return J*J*Q}function a1(J,Q,W,$){return GU(J,Q)+EU(J,W)+NU(J,$)}function qU(J,Q){let W=1-J;return W*W*W*Q}function FU(J,Q){let W=1-J;return 3*W*W*J*Q}function OU(J,Q){return 3*(1-J)*J*J*Q}function RU(J,Q){return J*J*J*Q}function r1(J,Q,W,$,Z){return qU(J,Q)+FU(J,W)+OU(J,$)+RU(J,Z)}class lQ extends b7{constructor(J=new U0,Q=new U0,W=new U0,$=new U0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=W,this.v3=$}getPoint(J,Q=new U0){let W=Q,$=this.v0,Z=this.v1,K=this.v2,H=this.v3;return W.set(r1(J,$.x,Z.x,K.x,H.x),r1(J,$.y,Z.y,K.y,H.y)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class H$ extends b7{constructor(J=new I,Q=new I,W=new I,$=new I){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=W,this.v3=$}getPoint(J,Q=new I){let W=Q,$=this.v0,Z=this.v1,K=this.v2,H=this.v3;return W.set(r1(J,$.x,Z.x,K.x,H.x),r1(J,$.y,Z.y,K.y,H.y),r1(J,$.z,Z.z,K.z,H.z)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class mQ extends b7{constructor(J=new U0,Q=new U0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new U0){let W=Q;if(J===1)W.copy(this.v2);else W.copy(this.v2).sub(this.v1),W.multiplyScalar(J).add(this.v1);return W}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new U0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class Y$ extends b7{constructor(J=new I,Q=new I){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new I){let W=Q;if(J===1)W.copy(this.v2);else W.copy(this.v2).sub(this.v1),W.multiplyScalar(J).add(this.v1);return W}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new I){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class uQ extends b7{constructor(J=new U0,Q=new U0,W=new U0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=W}getPoint(J,Q=new U0){let W=Q,$=this.v0,Z=this.v1,K=this.v2;return W.set(a1(J,$.x,Z.x,K.x),a1(J,$.y,Z.y,K.y)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class X$ extends b7{constructor(J=new I,Q=new I,W=new I){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=W}getPoint(J,Q=new I){let W=Q,$=this.v0,Z=this.v1,K=this.v2;return W.set(a1(J,$.x,Z.x,K.x),a1(J,$.y,Z.y,K.y),a1(J,$.z,Z.z,K.z)),W}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class dQ extends b7{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new U0){let W=Q,$=this.points,Z=($.length-1)*J,K=Math.floor(Z),H=Z-K,Y=$[K===0?K:K-1],X=$[K],U=$[K>$.length-2?$.length-1:K+1],G=$[K>$.length-3?$.length-1:K+2];return W.set(WK(H,Y.x,X.x,U.x,G.x),WK(H,Y.y,X.y,U.y,G.y)),W}copy(J){super.copy(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let $=J.points[Q];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,W=this.points.length;Q<W;Q++){let $=this.points[Q];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,W=J.points.length;Q<W;Q++){let $=J.points[Q];this.points.push(new U0().fromArray($))}return this}}var $K=Object.freeze({__proto__:null,ArcCurve:$$,CatmullRomCurve3:K$,CubicBezierCurve:lQ,CubicBezierCurve3:H$,EllipseCurve:OJ,LineCurve:mQ,LineCurve3:Y$,QuadraticBezierCurve:uQ,QuadraticBezierCurve3:X$,SplineCurve:dQ});class U$ extends b7{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let W=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $K[W](Q,J))}return this}getPoint(J,Q){let W=J*this.getLength(),$=this.getCurveLengths(),Z=0;while(Z<$.length){if($[Z]>=W){let K=$[Z]-W,H=this.curves[Z],Y=H.getLength(),X=Y===0?0:1-K/Y;return H.getPointAt(X,Q)}Z++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let W=0,$=this.curves.length;W<$;W++)Q+=this.curves[W].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let W=0;W<=J;W++)Q.push(this.getPoint(W/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],W;for(let $=0,Z=this.curves;$<Z.length;$++){let K=Z[$],H=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,Y=K.getPoints(H);for(let X=0;X<Y.length;X++){let U=Y[X];if(W&&W.equals(U))continue;Q.push(U),W=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,W=J.curves.length;Q<W;Q++){let $=J.curves[Q];this.curves.push($.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,W=this.curves.length;Q<W;Q++){let $=this.curves[Q];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,W=J.curves.length;Q<W;Q++){let $=J.curves[Q];this.curves.push(new $K[$.type]().fromJSON($))}return this.cacheLengths=null,this}}class K1 extends U${constructor(J){super();if(this.type="Path",this.currentPoint=new U0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,W=J.length;Q<W;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let W=new mQ(this.currentPoint.clone(),new U0(J,Q));return this.curves.push(W),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,W,$){let Z=new uQ(this.currentPoint.clone(),new U0(J,Q),new U0(W,$));return this.curves.push(Z),this.currentPoint.set(W,$),this}bezierCurveTo(J,Q,W,$,Z,K){let H=new lQ(this.currentPoint.clone(),new U0(J,Q),new U0(W,$),new U0(Z,K));return this.curves.push(H),this.currentPoint.set(Z,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),W=new dQ(Q);return this.curves.push(W),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,W,$,Z,K){let H=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+H,Q+Y,W,$,Z,K),this}absarc(J,Q,W,$,Z,K){return this.absellipse(J,Q,W,W,$,Z,K),this}ellipse(J,Q,W,$,Z,K,H,Y){let X=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+X,Q+U,W,$,Z,K,H,Y),this}absellipse(J,Q,W,$,Z,K,H,Y){let X=new OJ(J,Q,W,$,Z,K,H,Y);if(this.curves.length>0){let G=X.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(X);let U=X.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class RJ extends K1{constructor(J){super(J);this.uuid=o7(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let W=0,$=this.holes.length;W<$;W++)Q[W]=this.holes[W].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,W=J.holes.length;Q<W;Q++){let $=J.holes[Q];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,W=this.holes.length;Q<W;Q++){let $=this.holes[Q];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,W=J.holes.length;Q<W;Q++){let $=J.holes[Q];this.holes.push(new K1().fromJSON($))}return this}}function LU(J,Q,W=2){let $=Q&&Q.length,Z=$?Q[0]*W:J.length,K=OH(J,0,Z,W,!0),H=[];if(!K||K.next===K.prev)return H;let Y,X,U;if($)K=kU(J,Q,K,W);if(J.length>80*W){Y=J[0],X=J[1];let G=Y,N=X;for(let E=W;E<Z;E+=W){let q=J[E],O=J[E+1];if(q<Y)Y=q;if(O<X)X=O;if(q>G)G=q;if(O>N)N=O}U=Math.max(G-Y,N-X),U=U!==0?32767/U:0}return e1(K,H,W,Y,X,U,0),H}function OH(J,Q,W,$,Z){let K;if(Z===vU(J,Q,W,$)>0)for(let H=Q;H<W;H+=$)K=ZK(H/$|0,J[H],J[H+1],K);else for(let H=W-$;H>=Q;H-=$)K=ZK(H/$|0,J[H],J[H+1],K);if(K&&H1(K,K.next))QJ(K),K=K.next;return K}function V9(J,Q){if(!J)return J;if(!Q)Q=J;let W=J,$;do if($=!1,!W.steiner&&(H1(W,W.next)||z6(W.prev,W,W.next)===0)){if(QJ(W),W=Q=W.prev,W===W.next)break;$=!0}else W=W.next;while($||W!==Q);return Q}function e1(J,Q,W,$,Z,K,H){if(!J)return;if(!H&&K)wU(J,$,Z,K);let Y=J;while(J.prev!==J.next){let{prev:X,next:U}=J;if(K?DU(J,$,Z,K):MU(J)){Q.push(X.i,J.i,U.i),QJ(J),J=U.next,Y=U.next;continue}if(J=U,J===Y){if(!H)e1(V9(J),Q,W,$,Z,K,1);else if(H===1)J=VU(V9(J),Q),e1(J,Q,W,$,Z,K,2);else if(H===2)BU(J,Q,W,$,Z,K);break}}}function MU(J){let Q=J.prev,W=J,$=J.next;if(z6(Q,W,$)>=0)return!1;let Z=Q.x,K=W.x,H=$.x,Y=Q.y,X=W.y,U=$.y,G=Math.min(Z,K,H),N=Math.min(Y,X,U),E=Math.max(Z,K,H),q=Math.max(Y,X,U),O=$.next;while(O!==Q){if(O.x>=G&&O.x<=E&&O.y>=N&&O.y<=q&&n1(Z,Y,K,X,H,U,O.x,O.y)&&z6(O.prev,O,O.next)>=0)return!1;O=O.next}return!0}function DU(J,Q,W,$){let Z=J.prev,K=J,H=J.next;if(z6(Z,K,H)>=0)return!1;let Y=Z.x,X=K.x,U=H.x,G=Z.y,N=K.y,E=H.y,q=Math.min(Y,X,U),O=Math.min(G,N,E),M=Math.max(Y,X,U),R=Math.max(G,N,E),F=n5(q,O,Q,W,$),D=n5(M,R,Q,W,$),B=J.prevZ,V=J.nextZ;while(B&&B.z>=F&&V&&V.z<=D){if(B.x>=q&&B.x<=M&&B.y>=O&&B.y<=R&&B!==Z&&B!==H&&n1(Y,G,X,N,U,E,B.x,B.y)&&z6(B.prev,B,B.next)>=0)return!1;if(B=B.prevZ,V.x>=q&&V.x<=M&&V.y>=O&&V.y<=R&&V!==Z&&V!==H&&n1(Y,G,X,N,U,E,V.x,V.y)&&z6(V.prev,V,V.next)>=0)return!1;V=V.nextZ}while(B&&B.z>=F){if(B.x>=q&&B.x<=M&&B.y>=O&&B.y<=R&&B!==Z&&B!==H&&n1(Y,G,X,N,U,E,B.x,B.y)&&z6(B.prev,B,B.next)>=0)return!1;B=B.prevZ}while(V&&V.z<=D){if(V.x>=q&&V.x<=M&&V.y>=O&&V.y<=R&&V!==Z&&V!==H&&n1(Y,G,X,N,U,E,V.x,V.y)&&z6(V.prev,V,V.next)>=0)return!1;V=V.nextZ}return!0}function VU(J,Q){let W=J;do{let $=W.prev,Z=W.next.next;if(!H1($,Z)&&LH($,W,W.next,Z)&&JJ($,Z)&&JJ(Z,$))Q.push($.i,W.i,Z.i),QJ(W),QJ(W.next),W=J=Z;W=W.next}while(W!==J);return V9(W)}function BU(J,Q,W,$,Z,K){let H=J;do{let Y=H.next.next;while(Y!==H.prev){if(H.i!==Y.i&&TU(H,Y)){let X=MH(H,Y);H=V9(H,H.next),X=V9(X,X.next),e1(H,Q,W,$,Z,K,0),e1(X,Q,W,$,Z,K,0);return}Y=Y.next}H=H.next}while(H!==J)}function kU(J,Q,W,$){let Z=[];for(let K=0,H=Q.length;K<H;K++){let Y=Q[K]*$,X=K<H-1?Q[K+1]*$:J.length,U=OH(J,Y,X,$,!1);if(U===U.next)U.steiner=!0;Z.push(AU(U))}Z.sort(_U);for(let K=0;K<Z.length;K++)W=CU(Z[K],W);return W}function _U(J,Q){let W=J.x-Q.x;if(W===0){if(W=J.y-Q.y,W===0){let $=(J.next.y-J.y)/(J.next.x-J.x),Z=(Q.next.y-Q.y)/(Q.next.x-Q.x);W=$-Z}}return W}function CU(J,Q){let W=PU(J,Q);if(!W)return Q;let $=MH(W,J);return V9($,$.next),V9(W,W.next)}function PU(J,Q){let W=Q,$=J.x,Z=J.y,K=-1/0,H;if(H1(J,W))return W;do{if(H1(J,W.next))return W.next;else if(Z<=W.y&&Z>=W.next.y&&W.next.y!==W.y){let N=W.x+(Z-W.y)*(W.next.x-W.x)/(W.next.y-W.y);if(N<=$&&N>K){if(K=N,H=W.x<W.next.x?W:W.next,N===$)return H}}W=W.next}while(W!==Q);if(!H)return null;let Y=H,X=H.x,U=H.y,G=1/0;W=H;do{if($>=W.x&&W.x>=X&&$!==W.x&&RH(Z<U?$:K,Z,X,U,Z<U?K:$,Z,W.x,W.y)){let N=Math.abs(Z-W.y)/($-W.x);if(JJ(W,J)&&(N<G||N===G&&(W.x>H.x||W.x===H.x&&zU(H,W))))H=W,G=N}W=W.next}while(W!==Y);return H}function zU(J,Q){return z6(J.prev,J,Q.prev)<0&&z6(Q.next,J,J.next)<0}function wU(J,Q,W,$){let Z=J;do{if(Z.z===0)Z.z=n5(Z.x,Z.y,Q,W,$);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==J);Z.prevZ.nextZ=null,Z.prevZ=null,IU(Z)}function IU(J){let Q,W=1;do{let $=J,Z;J=null;let K=null;Q=0;while($){Q++;let H=$,Y=0;for(let U=0;U<W;U++)if(Y++,H=H.nextZ,!H)break;let X=W;while(Y>0||X>0&&H){if(Y!==0&&(X===0||!H||$.z<=H.z))Z=$,$=$.nextZ,Y--;else Z=H,H=H.nextZ,X--;if(K)K.nextZ=Z;else J=Z;Z.prevZ=K,K=Z}$=H}K.nextZ=null,W*=2}while(Q>1);return J}function n5(J,Q,W,$,Z){return J=(J-W)*Z|0,Q=(Q-$)*Z|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function AU(J){let Q=J,W=J;do{if(Q.x<W.x||Q.x===W.x&&Q.y<W.y)W=Q;Q=Q.next}while(Q!==J);return W}function RH(J,Q,W,$,Z,K,H,Y){return(Z-H)*(Q-Y)>=(J-H)*(K-Y)&&(J-H)*($-Y)>=(W-H)*(Q-Y)&&(W-H)*(K-Y)>=(Z-H)*($-Y)}function n1(J,Q,W,$,Z,K,H,Y){return!(J===H&&Q===Y)&&RH(J,Q,W,$,Z,K,H,Y)}function TU(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!SU(J,Q)&&(JJ(J,Q)&&JJ(Q,J)&&jU(J,Q)&&(z6(J.prev,J,Q.prev)||z6(J,Q.prev,Q))||H1(J,Q)&&z6(J.prev,J,J.next)>0&&z6(Q.prev,Q,Q.next)>0)}function z6(J,Q,W){return(Q.y-J.y)*(W.x-Q.x)-(Q.x-J.x)*(W.y-Q.y)}function H1(J,Q){return J.x===Q.x&&J.y===Q.y}function LH(J,Q,W,$){let Z=EQ(z6(J,Q,W)),K=EQ(z6(J,Q,$)),H=EQ(z6(W,$,J)),Y=EQ(z6(W,$,Q));if(Z!==K&&H!==Y)return!0;if(Z===0&&GQ(J,W,Q))return!0;if(K===0&&GQ(J,$,Q))return!0;if(H===0&&GQ(W,J,$))return!0;if(Y===0&&GQ(W,Q,$))return!0;return!1}function GQ(J,Q,W){return Q.x<=Math.max(J.x,W.x)&&Q.x>=Math.min(J.x,W.x)&&Q.y<=Math.max(J.y,W.y)&&Q.y>=Math.min(J.y,W.y)}function EQ(J){return J>0?1:J<0?-1:0}function SU(J,Q){let W=J;do{if(W.i!==J.i&&W.next.i!==J.i&&W.i!==Q.i&&W.next.i!==Q.i&&LH(W,W.next,J,Q))return!0;W=W.next}while(W!==J);return!1}function JJ(J,Q){return z6(J.prev,J,J.next)<0?z6(J,Q,J.next)>=0&&z6(J,J.prev,Q)>=0:z6(J,Q,J.prev)<0||z6(J,J.next,Q)<0}function jU(J,Q){let W=J,$=!1,Z=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if(W.y>K!==W.next.y>K&&W.next.y!==W.y&&Z<(W.next.x-W.x)*(K-W.y)/(W.next.y-W.y)+W.x)$=!$;W=W.next}while(W!==J);return $}function MH(J,Q){let W=s5(J.i,J.x,J.y),$=s5(Q.i,Q.x,Q.y),Z=J.next,K=Q.prev;return J.next=Q,Q.prev=J,W.next=Z,Z.prev=W,$.next=W,W.prev=$,K.next=$,$.prev=K,$}function ZK(J,Q,W,$){let Z=s5(J,Q,W);if(!$)Z.prev=Z,Z.next=Z;else Z.next=$.next,Z.prev=$,$.next.prev=Z,$.next=Z;return Z}function QJ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function s5(J,Q,W){return{i:J,x:Q,y:W,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vU(J,Q,W,$){let Z=0;for(let K=Q,H=W-$;K<W;K+=$)Z+=(J[H]-J[K])*(J[K+1]+J[H+1]),H=K;return Z}class DH{static triangulate(J,Q,W=2){return LU(J,Q,W)}}class W1{static area(J){let Q=J.length,W=0;for(let $=Q-1,Z=0;Z<Q;$=Z++)W+=J[$].x*J[Z].y-J[Z].x*J[$].y;return W*0.5}static isClockWise(J){return W1.area(J)<0}static triangulateShape(J,Q){let W=[],$=[],Z=[];KK(J),HK(W,J);let K=J.length;Q.forEach(KK);for(let Y=0;Y<Q.length;Y++)$.push(K),K+=Q[Y].length,HK(W,Q[Y]);let H=DH.triangulate(W,$);for(let Y=0;Y<H.length;Y+=3)Z.push(H.slice(Y,Y+3));return Z}}function KK(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function HK(J,Q){for(let W=0;W<Q.length;W++)J.push(Q[W].x),J.push(Q[W].y)}class LJ extends pQ{constructor(J=1,Q=0){let W=(1+Math.sqrt(5))/2,$=[-1,W,0,1,W,0,-1,-W,0,1,-W,0,0,-1,W,0,1,W,0,-1,-W,0,1,-W,W,0,-1,W,0,1,-W,0,-1,-W,0,1],Z=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super($,Z,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new LJ(J.radius,J.detail)}}class o6 extends k6{constructor(J=1,Q=1,W=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:W,heightSegments:$};let Z=J/2,K=Q/2,H=Math.floor(W),Y=Math.floor($),X=H+1,U=Y+1,G=J/H,N=Q/Y,E=[],q=[],O=[],M=[];for(let R=0;R<U;R++){let F=R*N-K;for(let D=0;D<X;D++){let B=D*G-Z;q.push(B,-F,0),O.push(0,0,1),M.push(D/H),M.push(1-R/Y)}}for(let R=0;R<Y;R++)for(let F=0;F<H;F++){let D=F+X*R,B=F+X*(R+1),V=F+1+X*(R+1),P=F+1+X*R;E.push(D,B,P),E.push(B,V,P)}this.setIndex(E),this.setAttribute("position",new Q6(q,3)),this.setAttribute("normal",new Q6(O,3)),this.setAttribute("uv",new Q6(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new o6(J.width,J.height,J.widthSegments,J.heightSegments)}}class MJ extends k6{constructor(J=new RJ([new U0(0,0.5),new U0(-0.5,-0.5),new U0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let W=[],$=[],Z=[],K=[],H=0,Y=0;if(Array.isArray(J)===!1)X(J);else for(let U=0;U<J.length;U++)X(J[U]),this.addGroup(H,Y,U),H+=Y,Y=0;this.setIndex(W),this.setAttribute("position",new Q6($,3)),this.setAttribute("normal",new Q6(Z,3)),this.setAttribute("uv",new Q6(K,2));function X(U){let G=$.length/3,N=U.extractPoints(Q),E=N.shape,q=N.holes;if(W1.isClockWise(E)===!1)E=E.reverse();for(let M=0,R=q.length;M<R;M++){let F=q[M];if(W1.isClockWise(F)===!0)q[M]=F.reverse()}let O=W1.triangulateShape(E,q);for(let M=0,R=q.length;M<R;M++){let F=q[M];E=E.concat(F)}for(let M=0,R=E.length;M<R;M++){let F=E[M];$.push(F.x,F.y,0),Z.push(0,0,1),K.push(F.x,F.y)}for(let M=0,R=O.length;M<R;M++){let F=O[M],D=F[0]+G,B=F[1]+G,V=F[2]+G;W.push(D,B,V),Y+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return yU(Q,J)}static fromJSON(J,Q){let W=[];for(let $=0,Z=J.shapes.length;$<Z;$++){let K=Q[J.shapes[$]];W.push(K)}return new MJ(W,J.curveSegments)}}function yU(J,Q){if(Q.shapes=[],Array.isArray(J))for(let W=0,$=J.length;W<$;W++){let Z=J[W];Q.shapes.push(Z.uuid)}else Q.shapes.push(J.uuid);return Q}class a7 extends k6{constructor(J=1,Q=32,W=16,$=0,Z=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:W,phiStart:$,phiLength:Z,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),W=Math.max(2,Math.floor(W));let Y=Math.min(K+H,Math.PI),X=0,U=[],G=new I,N=new I,E=[],q=[],O=[],M=[];for(let R=0;R<=W;R++){let F=[],D=R/W,B=K+D*H,V=J*Math.cos(B),P=Math.sqrt(J*J-V*V),w=0;if(R===0&&K===0)w=0.5/Q;else if(R===W&&Y===Math.PI)w=-0.5/Q;for(let L=0;L<=Q;L++){let C=L/Q,A=$+C*Z;G.x=-P*Math.cos(A),G.y=V,G.z=P*Math.sin(A),q.push(G.x,G.y,G.z),N.copy(G).normalize(),O.push(N.x,N.y,N.z),M.push(C+w,1-D),F.push(X++)}U.push(F)}for(let R=0;R<W;R++)for(let F=0;F<Q;F++){let D=U[R][F+1],B=U[R][F],V=U[R+1][F],P=U[R+1][F+1];if(R!==0||K>0)E.push(D,B,P);if(R!==W-1||Y<Math.PI)E.push(B,V,P)}this.setIndex(E),this.setAttribute("position",new Q6(q,3)),this.setAttribute("normal",new Q6(O,3)),this.setAttribute("uv",new Q6(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class DJ extends k6{constructor(J=1,Q=0.4,W=12,$=48,Z=Math.PI*2,K=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:W,tubularSegments:$,arc:Z,thetaStart:K,thetaLength:H},W=Math.floor(W),$=Math.floor($);let Y=[],X=[],U=[],G=[],N=new I,E=new I,q=new I;for(let O=0;O<=W;O++){let M=K+O/W*H;for(let R=0;R<=$;R++){let F=R/$*Z;E.x=(J+Q*Math.cos(M))*Math.cos(F),E.y=(J+Q*Math.cos(M))*Math.sin(F),E.z=Q*Math.sin(M),X.push(E.x,E.y,E.z),N.x=J*Math.cos(F),N.y=J*Math.sin(F),q.subVectors(E,N).normalize(),U.push(q.x,q.y,q.z),G.push(R/$),G.push(O/W)}}for(let O=1;O<=W;O++)for(let M=1;M<=$;M++){let R=($+1)*O+M-1,F=($+1)*(O-1)+M-1,D=($+1)*(O-1)+M,B=($+1)*O+M;Y.push(R,F,B),Y.push(F,D,B)}this.setIndex(Y),this.setAttribute("position",new Q6(X,3)),this.setAttribute("normal",new Q6(U,3)),this.setAttribute("uv",new Q6(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new DJ(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function A9(J){let Q={};for(let W in J){Q[W]={};for(let $ in J[W]){let Z=J[W][$];if(YK(Z))if(Z.isRenderTargetTexture)I0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[W][$]=null;else Q[W][$]=Z.clone();else if(Array.isArray(Z))if(YK(Z[0])){let K=[];for(let H=0,Y=Z.length;H<Y;H++)K[H]=Z[H].clone();Q[W][$]=K}else Q[W][$]=Z.slice();else Q[W][$]=Z}}return Q}function X7(J){let Q={};for(let W=0;W<J.length;W++){let $=A9(J[W]);for(let Z in $)Q[Z]=$[Z]}return Q}function YK(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function fU(J){let Q=[];for(let W=0;W<J.length;W++)Q.push(J[W].clone());return Q}function G$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return n0.workingColorSpace}var VH={clone:A9,merge:X7},hU=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bU=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class U7 extends V7{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hU,this.fragmentShader=bU,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=A9(J.uniforms),this.uniformsGroups=fU(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let $ in this.uniforms){let K=this.uniforms[$].value;if(K&&K.isTexture)Q.uniforms[$]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[$]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[$]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[$]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[$]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[$]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[$]={type:"m4",value:K.toArray()};else Q.uniforms[$]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let W={};for(let $ in this.extensions)if(this.extensions[$]===!0)W[$]=!0;if(Object.keys(W).length>0)Q.extensions=W;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let W in J.uniforms){let $=J.uniforms[W];switch(this.uniforms[W]={},$.type){case"t":this.uniforms[W].value=Q[$.value]||null;break;case"c":this.uniforms[W].value=new j0().setHex($.value);break;case"v2":this.uniforms[W].value=new U0().fromArray($.value);break;case"v3":this.uniforms[W].value=new I().fromArray($.value);break;case"v4":this.uniforms[W].value=new F6().fromArray($.value);break;case"m3":this.uniforms[W].value=new p0().fromArray($.value);break;case"m4":this.uniforms[W].value=new g0().fromArray($.value);break;default:this.uniforms[W].value=$.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let W in J.extensions)this.extensions[W]=J.extensions[W];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class E$ extends U7{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class t8 extends V7{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new j0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new h7,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class B7 extends t8{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return s0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new j0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new j0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new j0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return M9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){M9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class N$ extends V7{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class q$ extends V7{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function d8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function s1(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}function xU(J){function Q(Z,K){return J[Z]-J[K]}let W=J.length,$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Z;return $.sort(Q),$}function XK(J,Q,W){let $=J.length,Z=new J.constructor($);for(let K=0,H=0;H!==$;++K){let Y=W[K]*Q;for(let X=0;X!==Q;++X)Z[H++]=J[Y+X]}return Z}function gU(J,Q,W,$){let Z=1,K=J[0];while(K!==void 0&&K[$]===void 0)K=J[Z++];if(K===void 0)return;let H=K[$];if(H===void 0)return;if(Array.isArray(H))do{if(H=K[$],H!==void 0)Q.push(K.time),W.push(...H);K=J[Z++]}while(K!==void 0);else if(H.toArray!==void 0)do{if(H=K[$],H!==void 0)Q.push(K.time),H.toArray(W,W.length);K=J[Z++]}while(K!==void 0);else do{if(H=K[$],H!==void 0)Q.push(K.time),W.push(H);K=J[Z++]}while(K!==void 0)}class S8{constructor(J,Q,W,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Q.constructor(W),this.sampleValues=Q,this.valueSize=W,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,W=this._cachedIndex,$=Q[W],Z=Q[W-1];J:{Q:{let K;W:{$:if(!(J<$)){for(let H=W+2;;){if($===void 0){if(J<Z)break $;return W=Q.length,this._cachedIndex=W,this.copySampleValue_(W-1)}if(W===H)break;if(Z=$,$=Q[++W],J<$)break Q}K=Q.length;break W}if(!(J>=Z)){let H=Q[1];if(J<H)W=2,Z=H;for(let Y=W-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===Y)break;if($=Z,Z=Q[--W-1],J>=Z)break Q}K=W,W=0;break W}break J}while(W<K){let H=W+K>>>1;if(J<Q[H])K=H;else W=H+1}if($=Q[W],Z=Q[W-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return W=Q.length,this._cachedIndex=W,this.copySampleValue_(W-1)}this._cachedIndex=W,this.intervalChanged_(W,Z,$)}return this.interpolate_(W,Z,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,W=this.sampleValues,$=this.valueSize,Z=J*$;for(let K=0;K!==$;++K)Q[K]=W[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class F$ extends S8{constructor(J,Q,W,$){super(J,Q,W,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,W){let $=this.parameterPositions,Z=J-2,K=J+1,H=$[Z],Y=$[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-W;break;case 2402:Z=$.length-2,H=Q+$[Z]-$[Z+1];break;default:Z=J,H=W}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*W-Q;break;case 2402:K=1,Y=W+$[1]-$[0];break;default:K=J-1,Y=Q}let X=(W-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(Y-W),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,G=this._offsetNext,N=this._weightPrev,E=this._weightNext,q=(W-Q)/($-Q),O=q*q,M=O*q,R=-N*M+2*N*O-N*q,F=(1+N)*M+(-1.5-2*N)*O+(-0.5+N)*q+1,D=(-1-E)*M+(1.5+E)*O+0.5*q,B=E*M-E*O;for(let V=0;V!==H;++V)Z[V]=R*K[U+V]+F*K[X+V]+D*K[Y+V]+B*K[G+V];return Z}}class cQ extends S8{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=(W-Q)/($-Q),G=1-U;for(let N=0;N!==H;++N)Z[N]=K[X+N]*G+K[Y+N]*U;return Z}}class O$ extends S8{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class R$ extends S8{interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,G=this.outTangents;if(!U||!G){let q=(W-Q)/($-Q),O=1-q;for(let M=0;M!==H;++M)Z[M]=K[X+M]*O+K[Y+M]*q;return Z}let N=H*2,E=J-1;for(let q=0;q!==H;++q){let O=K[X+q],M=K[Y+q],R=E*N+q*2,F=G[R],D=G[R+1],B=J*N+q*2,V=U[B],P=U[B+1],w=lU(W,Q,F,V,$);Z[q]=BH(w,O,D,P,M)}return Z}}function BH(J,Q,W,$,Z){let K=1-J;return K*K*K*Q+3*K*K*J*W+3*K*J*J*$+J*J*J*Z}function pU(J,Q,W,$,Z){let K=1-J;return 3*K*K*(W-Q)+6*K*J*($-W)+3*J*J*(Z-$)}function lU(J,Q,W,$,Z){let K=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let Y=BH(K,Q,W,$,Z)-J;if(Math.abs(Y)<0.0000000001)break;let X=pU(K,Q,W,$,Z);if(Math.abs(X)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Y/X))}return K}class I7{constructor(J,Q,W,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=d8(Q,this.TimeBufferType),this.values=d8(W,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,W;if(Q.toJSON!==this.toJSON)W=Q.toJSON(J);else{W={name:J.name,times:d8(J.times,Array),values:d8(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)W.interpolation=$;if(s1(J.settings))W.settings={inTangents:d8(J.settings.inTangents,Array),outTangents:d8(J.settings.outTangents,Array)}}return W.type=J.ValueTypeName,W}InterpolantFactoryMethodDiscrete(J){return new O$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new cQ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new F$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new R$(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let W="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(W);return I0("KeyframeTrack:",W),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let W=0,$=Q.length;W!==$;++W)Q[W]+=J;if(s1(this.settings))UK(this.settings.inTangents,J),UK(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let W=0,$=Q.length;W!==$;++W)Q[W]*=J;if(s1(this.settings))GK(this.settings.inTangents,J),GK(this.settings.outTangents,J)}return this}trim(J,Q){let W=this.times,$=W.length,Z=0,K=$-1;while(Z!==$&&W[Z]<J)++Z;while(K!==-1&&W[K]>Q)--K;if(++K,Z!==0||K!==$){if(Z>=K)K=Math.max(K,1),Z=K-1;let H=this.getValueSize();this.times=W.slice(Z,K),this.values=this.values.slice(Z*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)x0("KeyframeTrack: Invalid value size in track.",this),J=!1;let W=this.times,$=this.values,Z=W.length;if(Z===0)x0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==Z;H++){let Y=W[H];if(typeof Y==="number"&&isNaN(Y)){x0("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){x0("KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if($!==void 0){if(wX($))for(let H=0,Y=$.length;H!==Y;++H){let X=$[H];if(isNaN(X)){x0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),W=this.getValueSize(),$=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let H=1;H<Z;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!$){let G=H*W,N=G-W,E=G+W;for(let q=0;q!==W;++q){let O=Q[G+q];if(O!==Q[N+q]||O!==Q[E+q]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let G=H*W,N=K*W;for(let E=0;E!==W;++E)Q[N+E]=Q[G+E]}++K}}if(Z>0){J[K]=J[Z];for(let H=Z*W,Y=K*W,X=0;X!==W;++X)Q[Y+X]=Q[H+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*W);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),$=new this.constructor(this.name,J,Q);if($.createInterpolant=this.createInterpolant,s1(this.settings))$.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return $}}function UK(J,Q){for(let W=0,$=J.length;W!==$;W+=2)J[W]+=Q}function GK(J,Q){for(let W=0,$=J.length;W!==$;W+=2)J[W]*=Q}I7.prototype.ValueTypeName="";I7.prototype.TimeBufferType=Float32Array;I7.prototype.ValueBufferType=Float32Array;I7.prototype.DefaultInterpolation=2301;class e8 extends I7{constructor(J,Q,W){super(J,Q,W)}}e8.prototype.ValueTypeName="bool";e8.prototype.ValueBufferType=Array;e8.prototype.DefaultInterpolation=2300;e8.prototype.InterpolantFactoryMethodLinear=void 0;e8.prototype.InterpolantFactoryMethodSmooth=void 0;class nQ extends I7{constructor(J,Q,W,$){super(J,Q,W,$)}}nQ.prototype.ValueTypeName="color";class J9 extends I7{constructor(J,Q,W,$){super(J,Q,W,$)}}J9.prototype.ValueTypeName="number";class L$ extends S8{constructor(J,Q,W,$){super(J,Q,W,$)}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=(W-Q)/($-Q),X=J*H;for(let U=X+H;X!==U;X+=4)q6.slerpFlat(Z,0,K,X-H,K,X,Y);return Z}}class Q9 extends I7{constructor(J,Q,W,$){super(J,Q,W,$)}InterpolantFactoryMethodLinear(J){return new L$(this.times,this.values,this.getValueSize(),J)}}Q9.prototype.ValueTypeName="quaternion";Q9.prototype.InterpolantFactoryMethodSmooth=void 0;class W9 extends I7{constructor(J,Q,W){super(J,Q,W)}}W9.prototype.ValueTypeName="string";W9.prototype.ValueBufferType=Array;W9.prototype.DefaultInterpolation=2300;W9.prototype.InterpolantFactoryMethodLinear=void 0;W9.prototype.InterpolantFactoryMethodSmooth=void 0;class T9 extends I7{constructor(J,Q,W,$){super(J,Q,W,$)}}T9.prototype.ValueTypeName="vector";class Y1{constructor(J="",Q=-1,W=[],$=2500){if(this.name=J,this.tracks=W,this.duration=Q,this.blendMode=$,this.uuid=o7(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],W=J.tracks,$=1/(J.fps||1);for(let K=0,H=W.length;K!==H;++K)Q.push(uU(W[K]).scale($));let Z=new this(J.name,J.duration,Q,J.blendMode);return Z.uuid=J.uuid,Z.userData=JSON.parse(J.userData||"{}"),Z}static toJSON(J){let Q=[],W=J.tracks,$={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let Z=0,K=W.length;Z!==K;++Z)Q.push(I7.toJSON(W[Z]));return $}static CreateFromMorphTargetSequence(J,Q,W,$){let Z=Q.length,K=[];for(let H=0;H<Z;H++){let Y=[],X=[];Y.push((H+Z-1)%Z,H,(H+1)%Z),X.push(0,1,0);let U=xU(Y);if(Y=XK(Y,1,U),X=XK(X,1,U),!$&&Y[0]===0)Y.push(Z),X.push(X[0]);K.push(new J9(".morphTargetInfluences["+Q[H].name+"]",Y,X).scale(1/W))}return new this(J,-1,K)}static findByName(J,Q){let W=J;if(!Array.isArray(J)){let $=J;W=$.geometry&&$.geometry.animations||$.animations}for(let $=0;$<W.length;$++)if(W[$].name===Q)return W[$];return null}static CreateClipsFromMorphTargetSequences(J,Q,W){let $={},Z=/^([\w-]*?)([\d]+)$/;for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=X.name.match(Z);if(U&&U.length>1){let G=U[1],N=$[G];if(!N)$[G]=N=[];N.push(X)}}let K=[];for(let H in $)K.push(this.CreateFromMorphTargetSequence(H,$[H],Q,W));return K}resetDuration(){let J=this.tracks,Q=0;for(let W=0,$=J.length;W!==$;++W){let Z=this.tracks[W];Q=Math.max(Q,Z.times[Z.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let W=0;W<this.tracks.length;W++)J.push(this.tracks[W].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function mU(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return J9;case"vector":case"vector2":case"vector3":case"vector4":return T9;case"color":return nQ;case"quaternion":return Q9;case"bool":case"boolean":return e8;case"string":return W9}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function uU(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=mU(J.type);if(J.times===void 0){let $=[],Z=[];gU(J.keys,$,Z,"value"),J.times=$,J.values=Z}let W;if(Q.parse!==void 0)W=Q.parse(J);else W=new Q(J.name,J.times,J.values,J.interpolation);if(s1(J.settings))W.settings={inTangents:d8(J.settings.inTangents,Float32Array),outTangents:d8(J.settings.outTangents,Float32Array)};return W}var W8={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(EK(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(EK(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function EK(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class M${constructor(J,Q,W){let $=this,Z=!1,K=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=W,this._abortController=null,this.itemStart=function(U){if(H++,Z===!1){if($.onStart!==void 0)$.onStart(U,K,H)}Z=!0},this.itemEnd=function(U){if(K++,$.onProgress!==void 0)$.onProgress(U,K,H);if(K===H){if(Z=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(U){if($.onError!==void 0)$.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,G){return X.push(U,G),this},this.removeHandler=function(U){let G=X.indexOf(U);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(U){for(let G=0,N=X.length;G<N;G+=2){let E=X[G],q=X[G+1];if(E.global)E.lastIndex=0;if(E.test(U))return q}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var kH=new M$;class j8{constructor(J){if(this.manager=J!==void 0?J:kH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let W=this;return new Promise(function($,Z){W.load(J,$,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}j8.DEFAULT_MATERIAL_NAME="__DEFAULT";var z8={};class _H extends Error{constructor(J,Q){super(J);this.response=Q}}class VJ extends j8{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,W,$){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=W8.get(`file:${J}`);if(Z!==void 0){this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0);return}if(z8[J]!==void 0){z8[J].push({onLoad:Q,onProgress:W,onError:$});return}z8[J]=[],z8[J].push({onLoad:Q,onProgress:W,onError:$});let K=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),H=this.mimeType,Y=this.responseType;fetch(K).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)I0("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||X.body===void 0||X.body.getReader===void 0)return X;let U=z8[J],G=X.body.getReader(),N=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),E=N?parseInt(N):0,q=E!==0,O=0,M=new ReadableStream({start(R){F();function F(){G.read().then(({done:D,value:B})=>{if(D)R.close();else{O+=B.byteLength;let V=new ProgressEvent("progress",{lengthComputable:q,loaded:O,total:E});for(let P=0,w=U.length;P<w;P++){let L=U[P];if(L.onProgress)L.onProgress(V)}R.enqueue(B),F()}},(D)=>{R.error(D)})}}});return new Response(M)}else throw new _H(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(Y){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((U)=>{return new DOMParser().parseFromString(U,H)});case"json":return X.json();default:if(H==="")return X.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(H),N=G&&G[1]?G[1].toLowerCase():void 0,E=new TextDecoder(N);return X.arrayBuffer().then((q)=>E.decode(q))}}}).then((X)=>{W8.add(`file:${J}`,X);let U=z8[J];delete z8[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onLoad)E.onLoad(X)}}).catch((X)=>{let U=z8[J];if(U===void 0)throw this.manager.itemError(J),X;delete z8[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onError)E.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var t9=new WeakMap;class D$ extends j8{constructor(J){super(J)}load(J,Q,W,$){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=W8.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);else{let G=t9.get(K);if(G===void 0)G=[],t9.set(K,G);G.push({onLoad:Q,onError:$})}return K}let H=$1("img");function Y(){if(U(),Q)Q(this);let G=t9.get(this)||[];for(let N=0;N<G.length;N++){let E=G[N];if(E.onLoad)E.onLoad(this)}t9.delete(this),Z.manager.itemEnd(J)}function X(G){if(U(),$)$(G);W8.remove(`image:${J}`);let N=t9.get(this)||[];for(let E=0;E<N.length;E++){let q=N[E];if(q.onError)q.onError(G)}t9.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){H.removeEventListener("load",Y,!1),H.removeEventListener("error",X,!1)}if(H.addEventListener("load",Y,!1),H.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return W8.add(`image:${J}`,H),Z.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class $9 extends j8{constructor(J){super(J)}load(J,Q,W,$){let Z=new w6,K=new D$(this.manager);return K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(H){if(Z.image=H,Z.needsUpdate=!0,Q!==void 0)Q(Z)},W,$),Z}}class k1 extends G6{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new j0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class sQ extends k1{constructor(J,Q,W){super(J,W);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(G6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new j0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var u5=new g0,NK=new I,qK=new I;class BJ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new g0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new I8,this._frameExtents=new U0(1,1),this._viewportCount=1,this._viewports=[new F6(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;NK.setFromMatrixPosition(J.matrixWorld),Q.position.copy(NK),qK.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(qK),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,W,$){u5.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W.setFromProjectionMatrix(u5,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=$?$.z/Z.x:1,H=$?$.w/Z.y:1,Y=$?$.x/Z.x:0,X=$?$.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(u5)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var NQ=new I,qQ=new q6,Q8=new I;class iQ extends G6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new g0,this.projectionMatrix=new g0,this.projectionMatrixInverse=new g0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(NQ,qQ,Q8),Q8.x===1&&Q8.y===1&&Q8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(NQ,qQ,Q8.set(1,1,1)).invert()}updateWorldMatrix(J,Q,W=!1){if(super.updateWorldMatrix(J,Q,W),this.matrixWorld.decompose(NQ,qQ,Q8),Q8.x===1&&Q8.y===1&&Q8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(NQ,qQ,Q8.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var u8=new I,FK=new U0,OK=new U0;class T6 extends iQ{constructor(J=50,Q=1,W=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=W,this.far=$,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=D9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(i1*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return D9*2*Math.atan(Math.tan(i1*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,W){u8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(u8.x,u8.y).multiplyScalar(-J/u8.z),u8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),W.set(u8.x,u8.y).multiplyScalar(-J/u8.z)}getViewSize(J,Q){return this.getViewBounds(J,FK,OK),Q.subVectors(OK,FK)}setViewOffset(J,Q,W,$,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=W,this.view.offsetY=$,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(i1*0.5*this.fov)/this.zoom,W=2*Q,$=this.aspect*W,Z=-0.5*$,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=K;Z+=K.offsetX*$/Y,Q-=K.offsetY*W/X,$*=K.width/Y,W*=K.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+$,Q,Q-W,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class CH extends BJ{constructor(){super(new T6(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,W=D9*2*J.angle*this.focus,$=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if(W!==Q.fov||$!==Q.aspect||Z!==Q.far)Q.fov=W,Q.aspect=$,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class oQ extends k1{constructor(J,Q,W=0,$=Math.PI/3,Z=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(G6.DEFAULT_UP),this.updateMatrix(),this.target=new G6,this.distance=W,this.angle=$,this.penumbra=Z,this.decay=K,this.map=null,this.shadow=new CH}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class PH extends BJ{constructor(){super(new T6(90,1,0.5,500));this.isPointLightShadow=!0}}class Z9 extends k1{constructor(J,Q,W=0,$=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=W,this.decay=$,this.shadow=new PH}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class _1 extends iQ{constructor(J=-1,Q=1,W=1,$=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=W,this.bottom=$,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,W,$,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=W,this.view.offsetY=$,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),W=(this.right+this.left)/2,$=(this.top+this.bottom)/2,Z=W-J,K=W+J,H=$+Q,Y=$-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,K=Z+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class zH extends BJ{constructor(){super(new _1(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class C1 extends k1{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(G6.DEFAULT_UP),this.updateMatrix(),this.target=new G6,this.shadow=new zH}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class K9{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}var d5=new WeakMap;class aQ extends j8{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")I0("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")I0("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,W,$){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=W8.get(`image-bitmap:${J}`);if(K!==void 0){if(Z.manager.itemStart(J),K.then){K.then((X)=>{if(d5.has(K)===!0){if($)$(d5.get(K));Z.manager.itemError(J),Z.manager.itemEnd(J)}else{if(Q)Q(X);Z.manager.itemEnd(J)}});return}setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);return}let H={};H.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",H.headers=this.requestHeader,H.priority=this.priority,H.cache=this.cache,H.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Y=fetch(J,H).then(function(X){return X.blob()}).then(function(X){return createImageBitmap(X,Object.assign({},Z.options,{colorSpaceConversion:"none"}))}).then(function(X){if(W8.add(`image-bitmap:${J}`,X),Q)Q(X);return Z.manager.itemEnd(J),X}).catch(function(X){if($)$(X);d5.set(Y,X),W8.remove(`image-bitmap:${J}`),Z.manager.itemError(J),Z.manager.itemEnd(J)});W8.add(`image-bitmap:${J}`,Y),Z.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var e9=-90,J1=1;class kJ extends G6{constructor(J,Q,W){super();this.type="CubeCamera",this.renderTarget=W,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new T6(e9,J1,J,Q);$.layers=this.layers,this.add($);let Z=new T6(e9,J1,J,Q);Z.layers=this.layers,this.add(Z);let K=new T6(e9,J1,J,Q);K.layers=this.layers,this.add(K);let H=new T6(e9,J1,J,Q);H.layers=this.layers,this.add(H);let Y=new T6(e9,J1,J,Q);Y.layers=this.layers,this.add(Y);let X=new T6(e9,J1,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[W,$,Z,K,H,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)W.up.set(0,1,0),W.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)W.up.set(0,-1,0),W.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:W,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,H,Y,X,U]=this.children,G=J.getRenderTarget(),N=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),q=J.xr.enabled;J.xr.enabled=!1;let O=W.texture.mipmapsAutoUpdate;W.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget(W,0,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget(W,1,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget(W,2,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget(W,3,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget(W,4,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),W.texture.mipmapsAutoUpdate=O,J.setRenderTarget(W,5,$),M&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(G,N,E),J.xr.enabled=q,W.texture.needsPMREMUpdate=!0}}class V$ extends T6{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}class B${constructor(J,Q,W){this.binding=J,this.valueSize=W;let $,Z,K;switch(Q){case"quaternion":$=this._slerp,Z=this._slerpAdditive,K=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(W*6),this._workIndex=5;break;case"string":case"bool":$=this._select,Z=this._select,K=this._setAdditiveIdentityOther,this.buffer=Array(W*5);break;default:$=this._lerp,Z=this._lerpAdditive,K=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(W*5)}this._mixBufferRegion=$,this._mixBufferRegionAdditive=Z,this._setIdentity=K,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(J,Q){let W=this.buffer,$=this.valueSize,Z=J*$+$,K=this.cumulativeWeight;if(K===0){for(let H=0;H!==$;++H)W[Z+H]=W[H];K=Q}else{K+=Q;let H=Q/K;this._mixBufferRegion(W,Z,0,H,$)}this.cumulativeWeight=K}accumulateAdditive(J){let Q=this.buffer,W=this.valueSize,$=W*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(Q,$,0,J,W),this.cumulativeWeightAdditive+=J}apply(J){let Q=this.valueSize,W=this.buffer,$=J*Q+Q,Z=this.cumulativeWeight,K=this.cumulativeWeightAdditive,H=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,Z<1){let Y=Q*this._origIndex;this._mixBufferRegion(W,$,Y,1-Z,Q)}if(K>0)this._mixBufferRegionAdditive(W,$,this._addIndex*Q,1,Q);for(let Y=Q,X=Q+Q;Y!==X;++Y)if(W[Y]!==W[Y+Q]){H.setValue(W,$);break}}saveOriginalState(){let J=this.binding,Q=this.buffer,W=this.valueSize,$=W*this._origIndex;J.getValue(Q,$);for(let Z=W,K=$;Z!==K;++Z)Q[Z]=Q[$+Z%W];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let J=this.valueSize*3;this.binding.setValue(this.buffer,J)}_setAdditiveIdentityNumeric(){let J=this._addIndex*this.valueSize,Q=J+this.valueSize;for(let W=J;W<Q;W++)this.buffer[W]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let J=this._origIndex*this.valueSize,Q=this._addIndex*this.valueSize;for(let W=0;W<this.valueSize;W++)this.buffer[Q+W]=this.buffer[J+W]}_select(J,Q,W,$,Z){if($>=0.5)for(let K=0;K!==Z;++K)J[Q+K]=J[W+K]}_slerp(J,Q,W,$){q6.slerpFlat(J,Q,J,Q,J,W,$)}_slerpAdditive(J,Q,W,$,Z){let K=this._workIndex*Z;q6.multiplyQuaternionsFlat(J,K,J,Q,J,W),q6.slerpFlat(J,Q,J,Q,J,K,$)}_lerp(J,Q,W,$,Z){let K=1-$;for(let H=0;H!==Z;++H){let Y=Q+H;J[Y]=J[Y]*K+J[W+H]*$}}_lerpAdditive(J,Q,W,$,Z){for(let K=0;K!==Z;++K){let H=Q+K;J[H]=J[H]+J[W+K]*$}}}var k$="\\[\\]\\.:\\/",dU=new RegExp("["+k$+"]","g"),_$="[^"+k$+"]",cU="[^"+k$.replace("\\.","")+"]",nU=/((?:WC+[\/:])*)/.source.replace("WC",_$),sU=/(WCOD+)?/.source.replace("WCOD",cU),iU=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_$),oU=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_$),aU=new RegExp("^"+nU+sU+iU+oU+"$"),rU=["material","materials","bones","map"];class wH{constructor(J,Q,W){let $=W||Y6.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,$)}getValue(J,Q){this.bind();let W=this._targetGroup.nCachedObjects_,$=this._bindings[W];if($!==void 0)$.getValue(J,Q)}setValue(J,Q){let W=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Z=W.length;$!==Z;++$)W[$].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=J.length;Q!==W;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=J.length;Q!==W;++Q)J[Q].unbind()}}class Y6{constructor(J,Q,W){this.path=Q,this.parsedPath=W||Y6.parseTrackName(Q),this.node=Y6.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,W){if(!(J&&J.isAnimationObjectGroup))return new Y6(J,Q,W);else return new Y6.Composite(J,Q,W)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(dU,"")}static parseTrackName(J){let Q=aU.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let W={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},$=W.nodeName&&W.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let Z=W.nodeName.substring($+1);if(rU.indexOf(Z)!==-1)W.nodeName=W.nodeName.substring(0,$),W.objectName=Z}if(W.propertyName===null||W.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return W}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let W=J.skeleton.getBoneByName(Q);if(W!==void 0)return W}if(J.children){let W=function(Z){for(let K=0;K<Z.length;K++){let H=Z[K];if(H.name===Q||H.uuid===Q)return H;let Y=W(H.children);if(Y)return Y}return null},$=W(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)J[Q++]=W[$]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let W=this.resolvedProperty;for(let $=0,Z=W.length;$!==Z;++$)W[$]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,W=Q.objectName,$=Q.propertyName,Z=Q.propertyIndex;if(!J)J=Y6.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){I0("PropertyBinding: No target node found for track: "+this.path+".");return}if(W){let X=Q.objectIndex;switch(W){case"materials":if(!J.material){x0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){x0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){x0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){x0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){x0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[W]===void 0){x0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[W]}if(X!==void 0){if(J[X]===void 0){x0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[$];if(K===void 0){let X=Q.nodeName;x0("PropertyBinding: Trying to update property for track: "+X+"."+$+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){x0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){x0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=$;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Y6.Composite=wH;Y6.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Y6.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Y6.prototype.GetterByBindingType=[Y6.prototype._getValue_direct,Y6.prototype._getValue_array,Y6.prototype._getValue_arrayElement,Y6.prototype._getValue_toArray];Y6.prototype.SetterByBindingTypeAndVersioning=[[Y6.prototype._setValue_direct,Y6.prototype._setValue_direct_setNeedsUpdate,Y6.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Y6.prototype._setValue_array,Y6.prototype._setValue_array_setNeedsUpdate,Y6.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Y6.prototype._setValue_arrayElement,Y6.prototype._setValue_arrayElement_setNeedsUpdate,Y6.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Y6.prototype._setValue_fromArray,Y6.prototype._setValue_fromArray_setNeedsUpdate,Y6.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class C${constructor(J,Q,W=null,$=Q.blendMode){this._mixer=J,this._clip=Q,this._localRoot=W,this.blendMode=$;let Z=Q.tracks,K=Z.length,H=Array(K),Y={endingStart:2400,endingEnd:2400};for(let X=0;X!==K;++X){let U=Z[X].createInterpolant(null);H[X]=U,U.settings=Y}this._interpolantSettings=Y,this._interpolants=H,this._propertyBindings=Array(K),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(J){return this._startTime=J,this}setLoop(J,Q){return this.loop=J,this.repetitions=Q,this}setEffectiveWeight(J){return this.weight=J,this._effectiveWeight=this.enabled?J:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(J){return this._scheduleFading(J,0,1)}fadeOut(J){return this._scheduleFading(J,1,0)}crossFadeFrom(J,Q,W=!1){if(J.fadeOut(Q),this.fadeIn(Q),W===!0){let $=this._clip.duration,Z=J._clip.duration,K=Z/$,H=$/Z;J._restoreTimeScale=J.timeScale,this._restoreTimeScale=this.timeScale,J.warp(1,K,Q),this.warp(H,1,Q)}return this}crossFadeTo(J,Q,W=!1){return J.crossFadeFrom(this,Q,W)}stopFading(){let J=this._weightInterpolant;if(J!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}setEffectiveTimeScale(J){return this.timeScale=J,this._effectiveTimeScale=this.paused?0:J,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(J){return this.timeScale=this._clip.duration/J,this.stopWarping()}syncWith(J){return this.time=J.time,this.timeScale=J.timeScale,this.stopWarping()}halt(J){return this.warp(this._effectiveTimeScale,0,J)}warp(J,Q,W){let $=this._mixer,Z=$.time,K=this.timeScale,H=this._timeScaleInterpolant;if(H===null)H=$._lendControlInterpolant(),this._timeScaleInterpolant=H;let{parameterPositions:Y,sampleValues:X}=H;return Y[0]=Z,Y[1]=Z+W,X[0]=J/K,X[1]=Q/K,this}stopWarping(){let J=this._timeScaleInterpolant;if(J!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(J,Q,W,$){if(!this.enabled){this._updateWeight(J);return}let Z=this._startTime;if(Z!==null){let Y=(J-Z)*W;if(Y<0||W===0)Q=0;else this._startTime=null,Q=W*Y}Q*=this._updateTimeScale(J);let K=this._updateTime(Q),H=this._updateWeight(J);if(H>0){let Y=this._interpolants,X=this._propertyBindings;switch(this.blendMode){case 2501:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(K),X[U].accumulateAdditive(H);break;case 2500:default:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(K),X[U].accumulate($,H)}}}_updateWeight(J){let Q=0;if(this.enabled){Q=this.weight;let W=this._weightInterpolant;if(W!==null){let $=W.evaluate(J)[0];if(Q*=$,J>W.parameterPositions[1]){if(this.stopFading(),$===0)this.enabled=!1}}}return this._effectiveWeight=Q,Q}_updateTimeScale(J){let Q=0;if(!this.paused){Q=this.timeScale;let W=this._timeScaleInterpolant;if(W!==null){let $=W.evaluate(J)[0];if(Q*=$,J>W.parameterPositions[1]){if(Q===0)this.paused=!0;else{if(this._restoreTimeScale!==null)Q=this._restoreTimeScale;this.timeScale=Q}this.stopWarping()}}}return this._effectiveTimeScale=Q,Q}_updateTime(J){let Q=this._clip.duration,W=this.loop,$=this.time+J,Z=this._loopCount,K=W===2202;if(J===0){if(Z===-1)return $;return K&&(Z&1)===1?Q-$:$}if(W===2200){if(Z===-1)this._loopCount=0,this._setEndings(!0,!0,!1);J:{if($>=Q)$=Q;else if($<0)$=0;else{this.time=$;break J}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=$,this._mixer.dispatchEvent({type:"finished",action:this,direction:J<0?-1:1})}}else{if(Z===-1)if(J>=0)Z=0,this._setEndings(!0,this.repetitions===0,K);else this._setEndings(this.repetitions===0,!0,K);if($>=Q||$<0){let H=Math.floor($/Q);$-=Q*H,Z+=Math.abs(H);let Y=this.repetitions-Z;if(Y<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;$=J>0?Q:0,this.time=$,this._mixer.dispatchEvent({type:"finished",action:this,direction:J>0?1:-1})}else{if(Y===1){let X=J<0;this._setEndings(X,!X,K)}else this._setEndings(!1,!1,K);this._loopCount=Z,this.time=$,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:H})}}else this._loopCount=Z,this.time=$;if(K&&(Z&1)===1)return Q-$}return $}_setEndings(J,Q,W){let $=this._interpolantSettings;if(W)$.endingStart=2401,$.endingEnd=2401;else{if(J)$.endingStart=this.zeroSlopeAtStart?2401:2400;else $.endingStart=2402;if(Q)$.endingEnd=this.zeroSlopeAtEnd?2401:2400;else $.endingEnd=2402}}_scheduleFading(J,Q,W){let $=this._mixer,Z=$.time,K=this._weightInterpolant;if(K===null)K=$._lendControlInterpolant(),this._weightInterpolant=K;let{parameterPositions:H,sampleValues:Y}=K;return H[0]=Z,Y[0]=Q,H[1]=Z+J,Y[1]=W,this}}var tU=new Float32Array(1);class rQ extends H8{constructor(J){super();if(this._root=J,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(J,Q){let W=J._localRoot||this._root,$=J._clip.tracks,Z=$.length,K=J._propertyBindings,H=J._interpolants,Y=W.uuid,X=this._bindingsByRootAndName,U=X[Y];if(U===void 0)U={},X[Y]=U;for(let G=0;G!==Z;++G){let N=$[G],E=N.name,q=U[E];if(q!==void 0)++q.referenceCount,K[G]=q;else{if(q=K[G],q!==void 0){if(q._cacheIndex===null)++q.referenceCount,this._addInactiveBinding(q,Y,E);continue}let O=Q&&Q._propertyBindings[G].binding.parsedPath;q=new B$(Y6.create(W,E,O),N.ValueTypeName,N.getValueSize()),++q.referenceCount,this._addInactiveBinding(q,Y,E),K[G]=q}H[G].resultBuffer=q.buffer}}_activateAction(J){if(!this._isActiveAction(J)){if(J._cacheIndex===null){let W=(J._localRoot||this._root).uuid,$=J._clip.uuid,Z=this._actionsByClip[$];this._bindAction(J,Z&&Z.knownActions[0]),this._addInactiveAction(J,$,W)}let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(Z.useCount++===0)this._lendBinding(Z),Z.saveOriginalState()}this._lendAction(J)}}_deactivateAction(J){if(this._isActiveAction(J)){let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(--Z.useCount===0)Z.restoreOriginalState(),this._takeBackBinding(Z)}this._takeBackAction(J)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let J=this;this.stats={actions:{get total(){return J._actions.length},get inUse(){return J._nActiveActions}},bindings:{get total(){return J._bindings.length},get inUse(){return J._nActiveBindings}},controlInterpolants:{get total(){return J._controlInterpolants.length},get inUse(){return J._nActiveControlInterpolants}}}}_isActiveAction(J){let Q=J._cacheIndex;return Q!==null&&Q<this._nActiveActions}_addInactiveAction(J,Q,W){let $=this._actions,Z=this._actionsByClip,K=Z[Q];if(K===void 0)K={knownActions:[J],actionByRoot:{}},J._byClipCacheIndex=0,Z[Q]=K;else{let H=K.knownActions;J._byClipCacheIndex=H.length,H.push(J)}J._cacheIndex=$.length,$.push(J),K.actionByRoot[W]=J}_removeInactiveAction(J){let Q=this._actions,W=Q[Q.length-1],$=J._cacheIndex;W._cacheIndex=$,Q[$]=W,Q.pop(),J._cacheIndex=null;let Z=J._clip.uuid,K=this._actionsByClip,H=K[Z],Y=H.knownActions,X=Y[Y.length-1],U=J._byClipCacheIndex;X._byClipCacheIndex=U,Y[U]=X,Y.pop(),J._byClipCacheIndex=null;let G=H.actionByRoot,N=(J._localRoot||this._root).uuid;if(delete G[N],Y.length===0)delete K[Z];this._removeInactiveBindingsForAction(J)}_removeInactiveBindingsForAction(J){let Q=J._propertyBindings;for(let W=0,$=Q.length;W!==$;++W){let Z=Q[W];if(--Z.referenceCount===0)this._removeInactiveBinding(Z)}}_lendAction(J){let Q=this._actions,W=J._cacheIndex,$=this._nActiveActions++,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_takeBackAction(J){let Q=this._actions,W=J._cacheIndex,$=--this._nActiveActions,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_addInactiveBinding(J,Q,W){let $=this._bindingsByRootAndName,Z=this._bindings,K=$[Q];if(K===void 0)K={},$[Q]=K;K[W]=J,J._cacheIndex=Z.length,Z.push(J)}_removeInactiveBinding(J){let Q=this._bindings,W=J.binding,$=W.rootNode.uuid,Z=W.path,K=this._bindingsByRootAndName,H=K[$],Y=Q[Q.length-1],X=J._cacheIndex;if(Y._cacheIndex=X,Q[X]=Y,Q.pop(),delete H[Z],Object.keys(H).length===0)delete K[$]}_lendBinding(J){let Q=this._bindings,W=J._cacheIndex,$=this._nActiveBindings++,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_takeBackBinding(J){let Q=this._bindings,W=J._cacheIndex,$=--this._nActiveBindings,Z=Q[$];J._cacheIndex=$,Q[$]=J,Z._cacheIndex=W,Q[W]=Z}_lendControlInterpolant(){let J=this._controlInterpolants,Q=this._nActiveControlInterpolants++,W=J[Q];if(W===void 0)W=new cQ(new Float32Array(2),new Float32Array(2),1,tU),W.__cacheIndex=Q,J[Q]=W;return W}_takeBackControlInterpolant(J){let Q=this._controlInterpolants,W=J.__cacheIndex,$=--this._nActiveControlInterpolants,Z=Q[$];J.__cacheIndex=$,Q[$]=J,Z.__cacheIndex=W,Q[W]=Z}clipAction(J,Q,W){let $=Q||this._root,Z=$.uuid,K=typeof J==="string"?Y1.findByName($,J):J,H=K!==null?K.uuid:J,Y=this._actionsByClip[H],X=null;if(W===void 0)if(K!==null)W=K.blendMode;else W=2500;if(Y!==void 0){let G=Y.actionByRoot[Z];if(G!==void 0&&G.blendMode===W)return G;if(X=Y.knownActions[0],K===null)K=X._clip}if(K===null)return null;let U=new C$(this,K,Q,W);return this._bindAction(U,X),this._addInactiveAction(U,H,Z),U}existingAction(J,Q){let W=Q||this._root,$=W.uuid,Z=typeof J==="string"?Y1.findByName(W,J):J,K=Z?Z.uuid:J,H=this._actionsByClip[K];if(H!==void 0)return H.actionByRoot[$]||null;return null}stopAllAction(){let J=this._actions,Q=this._nActiveActions;for(let W=Q-1;W>=0;--W)J[W].stop();return this}update(J){J*=this.timeScale;let Q=this._actions,W=this._nActiveActions,$=this.time+=J,Z=Math.sign(J),K=this._accuIndex^=1;for(let X=0;X!==W;++X)Q[X]._update($,J,Z,K);let H=this._bindings,Y=this._nActiveBindings;for(let X=0;X!==Y;++X)H[X].apply(K);return this}setTime(J){this.time=0;for(let Q=0;Q<this._actions.length;Q++)this._actions[Q].time=0;return this.update(J)}getRoot(){return this._root}uncacheClip(J){let Q=this._actions,W=J.uuid,$=this._actionsByClip,Z=$[W];if(Z!==void 0){let K=Z.knownActions;for(let H=0,Y=K.length;H!==Y;++H){let X=K[H];this._deactivateAction(X);let U=X._cacheIndex,G=Q[Q.length-1];X._cacheIndex=null,X._byClipCacheIndex=null,G._cacheIndex=U,Q[U]=G,Q.pop(),this._removeInactiveBindingsForAction(X)}delete $[W]}}uncacheRoot(J){let Q=J.uuid,W=this._actionsByClip;for(let K in W){let H=W[K].actionByRoot,Y=H[Q];if(Y!==void 0)this._deactivateAction(Y),this._removeInactiveAction(Y)}let $=this._bindingsByRootAndName,Z=$[Q];if(Z!==void 0)for(let K in Z){let H=Z[K];H.restoreOriginalState(),this._removeInactiveBinding(H)}}uncacheAction(J,Q){let W=this.existingAction(J,Q);if(W!==null)this._deactivateAction(W),this._removeInactiveAction(W)}}class IH{static{this.prototype.isMatrix2=!0}constructor(J,Q,W,$){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,W,$)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let W=0;W<4;W++)this.elements[W]=J[W+Q];return this}set(J,Q,W,$){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=W,Z[3]=$,this}}function P$(J,Q,W,$){let Z=eU($);switch(W){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${W} format.`)}function eU(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)I0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function aH(){let J=null,Q=!1,W=null,$=null;function Z(K,H){$=J.requestAnimationFrame(Z),W(K,H)}return{start:function(){if(Q===!0)return;if(W===null)return;if(J===null)return;$=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame($);Q=!1},setAnimationLoop:function(K){W=K},setContext:function(K){J=K}}}function JG(J){let Q=new WeakMap;function W(Y,X){let{array:U,usage:G}=Y,N=U.byteLength,E=J.createBuffer();J.bindBuffer(X,E),J.bufferData(X,U,G),Y.onUploadCallback();let q;if(U instanceof Float32Array)q=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)q=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(Y.isFloat16BufferAttribute)q=J.HALF_FLOAT;else q=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)q=J.SHORT;else if(U instanceof Uint32Array)q=J.UNSIGNED_INT;else if(U instanceof Int32Array)q=J.INT;else if(U instanceof Int8Array)q=J.BYTE;else if(U instanceof Uint8Array)q=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)q=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:E,type:q,bytesPerElement:U.BYTES_PER_ELEMENT,version:Y.version,size:N}}function $(Y,X,U){let{array:G,updateRanges:N}=X;if(J.bindBuffer(U,Y),N.length===0)J.bufferSubData(U,0,G);else{N.sort((q,O)=>q.start-O.start);let E=0;for(let q=1;q<N.length;q++){let O=N[E],M=N[q];if(M.start<=O.start+O.count+1)O.count=Math.max(O.count,M.start+M.count-O.start);else++E,N[E]=M}N.length=E+1;for(let q=0,O=N.length;q<O;q++){let M=N[q];J.bufferSubData(U,M.start*G.BYTES_PER_ELEMENT,G,M.start,M.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function H(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let G=Q.get(Y);if(!G||G.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let U=Q.get(Y);if(U===void 0)Q.set(Y,W(Y,X));else if(U.version<Y.version){if(U.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(U.buffer,Y,X),U.version=Y.version}}return{get:Z,remove:K,update:H}}var QG=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WG=`#ifdef USE_ALPHAHASH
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
#endif`,$G=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZG=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KG=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HG=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YG=`#ifdef USE_AOMAP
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
#endif`,XG=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,UG=`#ifdef USE_BATCHING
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
#endif`,GG=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,EG=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,NG=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qG=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,FG=`#ifdef USE_IRIDESCENCE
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
#endif`,OG=`#ifdef USE_BUMPMAP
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
#endif`,RG=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,LG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,MG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,DG=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,BG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_G=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,CG=`#define PI 3.141592653589793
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
} // validated`,PG=`vec3 transformedNormal = objectNormal;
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
#endif`,zG=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wG=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,IG=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AG=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TG="gl_FragColor = linearToOutputTexel( gl_FragColor );",SG=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jG=`#ifdef USE_ENVMAP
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
#endif`,vG=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yG=`#ifdef USE_ENVMAP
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
#endif`,fG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hG=`#ifdef USE_ENVMAP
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
#endif`,bG=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xG=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lG=`#ifdef USE_GRADIENTMAP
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
}`,mG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cG=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nG=`#ifdef USE_ENVMAP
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
#endif`,sG=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rG=`PhysicalMaterial material;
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
#endif`,tG=`uniform sampler2D dfgLUT;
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
}`,eG=`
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
#endif`,JE=`#if defined( RE_IndirectDiffuse )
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
#endif`,QE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$E=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,YE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,UE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,GE=`#if defined( USE_POINTS_UV )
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
#endif`,EE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,FE=`#if defined( USE_MORPHCOLORS )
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
#endif`,OE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RE=`#ifdef USE_MORPHTARGETS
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
#endif`,LE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ME=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,DE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,VE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_E=`#ifdef USE_NORMALMAP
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
#endif`,CE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,PE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,IE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,TE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gE=`float getShadowMask() {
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
}`,pE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lE=`#ifdef USE_SKINNING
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
#endif`,mE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uE=`#ifdef USE_SKINNING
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
#endif`,dE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iE=`#ifdef USE_TRANSMISSION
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
#endif`,oE=`#ifdef USE_TRANSMISSION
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
#endif`,aE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,JN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QN=`uniform sampler2D t2D;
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
}`,WN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$N=`uniform float backgroundBlurriness;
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
}`,ZN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HN=`#include <common>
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
}`,YN=`#if DEPTH_PACKING == 3200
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
}`,XN=`#define DISTANCE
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
}`,UN=`#define DISTANCE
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
}`,GN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,EN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NN=`uniform float scale;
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
}`,qN=`uniform vec3 diffuse;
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
}`,FN=`#include <common>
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
}`,ON=`uniform vec3 diffuse;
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
}`,RN=`#define LAMBERT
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
}`,LN=`#define LAMBERT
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
}`,MN=`#define MATCAP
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
}`,DN=`#define MATCAP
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
}`,VN=`#define NORMAL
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
}`,BN=`#define NORMAL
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
}`,kN=`#define PHONG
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
}`,_N=`#define PHONG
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
}`,CN=`#define STANDARD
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
}`,PN=`#define STANDARD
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
}`,zN=`#define TOON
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
}`,wN=`#define TOON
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
}`,IN=`uniform float size;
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
}`,AN=`uniform vec3 diffuse;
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
}`,TN=`#include <common>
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
}`,SN=`uniform vec3 color;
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
}`,jN=`uniform float rotation;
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
}`,vN=`uniform vec3 diffuse;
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
}`,c0={alphahash_fragment:QG,alphahash_pars_fragment:WG,alphamap_fragment:$G,alphamap_pars_fragment:ZG,alphatest_fragment:KG,alphatest_pars_fragment:HG,aomap_fragment:YG,aomap_pars_fragment:XG,batching_pars_vertex:UG,batching_vertex:GG,begin_vertex:EG,beginnormal_vertex:NG,bsdfs:qG,iridescence_fragment:FG,bumpmap_pars_fragment:OG,clipping_planes_fragment:RG,clipping_planes_pars_fragment:LG,clipping_planes_pars_vertex:MG,clipping_planes_vertex:DG,color_fragment:VG,color_pars_fragment:BG,color_pars_vertex:kG,color_vertex:_G,common:CG,defaultnormal_vertex:PG,displacementmap_pars_vertex:zG,displacementmap_vertex:wG,emissivemap_fragment:IG,emissivemap_pars_fragment:AG,colorspace_fragment:TG,colorspace_pars_fragment:SG,envmap_fragment:jG,envmap_common_pars_fragment:vG,envmap_pars_fragment:yG,envmap_pars_vertex:fG,envmap_physical_pars_fragment:nG,envmap_vertex:hG,fog_vertex:bG,fog_pars_vertex:xG,fog_fragment:gG,fog_pars_fragment:pG,gradientmap_pars_fragment:lG,lightmap_pars_fragment:mG,lights_lambert_fragment:uG,lights_lambert_pars_fragment:dG,lights_pars_begin:cG,lights_toon_fragment:sG,lights_toon_pars_fragment:iG,lights_phong_fragment:oG,lights_phong_pars_fragment:aG,lights_physical_fragment:rG,lights_physical_pars_fragment:tG,lights_fragment_begin:eG,lights_fragment_maps:JE,lights_fragment_end:QE,lightprobes_pars_fragment:WE,logdepthbuf_fragment:$E,logdepthbuf_pars_fragment:ZE,logdepthbuf_pars_vertex:KE,logdepthbuf_vertex:HE,map_fragment:YE,map_pars_fragment:XE,map_particle_fragment:UE,map_particle_pars_fragment:GE,metalnessmap_fragment:EE,metalnessmap_pars_fragment:NE,morphinstance_vertex:qE,morphcolor_vertex:FE,morphnormal_vertex:OE,morphtarget_pars_vertex:RE,morphtarget_vertex:LE,normal_fragment_begin:ME,normal_fragment_maps:DE,normal_pars_fragment:VE,normal_pars_vertex:BE,normal_vertex:kE,normalmap_pars_fragment:_E,clearcoat_normal_fragment_begin:CE,clearcoat_normal_fragment_maps:PE,clearcoat_pars_fragment:zE,iridescence_pars_fragment:wE,opaque_fragment:IE,packing:AE,premultiplied_alpha_fragment:TE,project_vertex:SE,dithering_fragment:jE,dithering_pars_fragment:vE,roughnessmap_fragment:yE,roughnessmap_pars_fragment:fE,shadowmap_pars_fragment:hE,shadowmap_pars_vertex:bE,shadowmap_vertex:xE,shadowmask_pars_fragment:gE,skinbase_vertex:pE,skinning_pars_vertex:lE,skinning_vertex:mE,skinnormal_vertex:uE,specularmap_fragment:dE,specularmap_pars_fragment:cE,tonemapping_fragment:nE,tonemapping_pars_fragment:sE,transmission_fragment:iE,transmission_pars_fragment:oE,uv_pars_fragment:aE,uv_pars_vertex:rE,uv_vertex:tE,worldpos_vertex:eE,background_vert:JN,background_frag:QN,backgroundCube_vert:WN,backgroundCube_frag:$N,cube_vert:ZN,cube_frag:KN,depth_vert:HN,depth_frag:YN,distance_vert:XN,distance_frag:UN,equirect_vert:GN,equirect_frag:EN,linedashed_vert:NN,linedashed_frag:qN,meshbasic_vert:FN,meshbasic_frag:ON,meshlambert_vert:RN,meshlambert_frag:LN,meshmatcap_vert:MN,meshmatcap_frag:DN,meshnormal_vert:VN,meshnormal_frag:BN,meshphong_vert:kN,meshphong_frag:_N,meshphysical_vert:CN,meshphysical_frag:PN,meshtoon_vert:zN,meshtoon_frag:wN,points_vert:IN,points_frag:AN,shadow_vert:TN,shadow_frag:SN,sprite_vert:jN,sprite_frag:vN},O0={common:{diffuse:{value:new j0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new p0},alphaMap:{value:null},alphaMapTransform:{value:new p0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new p0}},envmap:{envMap:{value:null},envMapRotation:{value:new p0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new p0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new p0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new p0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new p0},normalScale:{value:new U0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new p0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new p0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new p0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new p0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new j0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new j0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new p0},alphaTest:{value:0},uvTransform:{value:new p0}},sprite:{diffuse:{value:new j0(16777215)},opacity:{value:1},center:{value:new U0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new p0},alphaMap:{value:null},alphaMapTransform:{value:new p0},alphaTest:{value:0}}},G8={basic:{uniforms:X7([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.fog]),vertexShader:c0.meshbasic_vert,fragmentShader:c0.meshbasic_frag},lambert:{uniforms:X7([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new j0(0)},envMapIntensity:{value:1}}]),vertexShader:c0.meshlambert_vert,fragmentShader:c0.meshlambert_frag},phong:{uniforms:X7([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new j0(0)},specular:{value:new j0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:c0.meshphong_vert,fragmentShader:c0.meshphong_frag},standard:{uniforms:X7([O0.common,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.roughnessmap,O0.metalnessmap,O0.fog,O0.lights,{emissive:{value:new j0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag},toon:{uniforms:X7([O0.common,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.gradientmap,O0.fog,O0.lights,{emissive:{value:new j0(0)}}]),vertexShader:c0.meshtoon_vert,fragmentShader:c0.meshtoon_frag},matcap:{uniforms:X7([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,{matcap:{value:null}}]),vertexShader:c0.meshmatcap_vert,fragmentShader:c0.meshmatcap_frag},points:{uniforms:X7([O0.points,O0.fog]),vertexShader:c0.points_vert,fragmentShader:c0.points_frag},dashed:{uniforms:X7([O0.common,O0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:c0.linedashed_vert,fragmentShader:c0.linedashed_frag},depth:{uniforms:X7([O0.common,O0.displacementmap]),vertexShader:c0.depth_vert,fragmentShader:c0.depth_frag},normal:{uniforms:X7([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,{opacity:{value:1}}]),vertexShader:c0.meshnormal_vert,fragmentShader:c0.meshnormal_frag},sprite:{uniforms:X7([O0.sprite,O0.fog]),vertexShader:c0.sprite_vert,fragmentShader:c0.sprite_frag},background:{uniforms:{uvTransform:{value:new p0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:c0.background_vert,fragmentShader:c0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new p0}},vertexShader:c0.backgroundCube_vert,fragmentShader:c0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:c0.cube_vert,fragmentShader:c0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:c0.equirect_vert,fragmentShader:c0.equirect_frag},distance:{uniforms:X7([O0.common,O0.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:c0.distance_vert,fragmentShader:c0.distance_frag},shadow:{uniforms:X7([O0.lights,O0.fog,{color:{value:new j0(0)},opacity:{value:1}}]),vertexShader:c0.shadow_vert,fragmentShader:c0.shadow_frag}};G8.physical={uniforms:X7([G8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new p0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new p0},clearcoatNormalScale:{value:new U0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new p0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new p0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new p0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new p0},sheen:{value:0},sheenColor:{value:new j0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new p0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new p0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new p0},transmissionSamplerSize:{value:new U0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new p0},attenuationDistance:{value:0},attenuationColor:{value:new j0(0)},specularColor:{value:new j0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new p0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new p0},anisotropyVector:{value:new U0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new p0}}]),vertexShader:c0.meshphysical_vert,fragmentShader:c0.meshphysical_frag};var tQ={r:0,b:0,g:0},yN=new g0,rH=new p0;rH.set(-1,0,0,0,1,0,0,0,1);function fN(J,Q,W,$,Z,K){let H=new j0(0),Y=Z===!0?0:1,X,U,G=null,N=0,E=null;function q(D){let B=D.isScene===!0?D.background:null;if(B&&B.isTexture){let V=D.backgroundBlurriness>0;B=Q.get(B,V)}return B}function O(D){let B=!1,V=q(D);if(V===null)R(H,Y);else if(V&&V.isColor)R(V,1),B=!0;let P=J.xr.getEnvironmentBlendMode();if(P==="additive")W.buffers.color.setClear(0,0,0,1,K);else if(P==="alpha-blend")W.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||B)W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(D,B){let V=q(B);if(V&&V.isCubeTexture){if(U===void 0)U=new h6(new r8(1,1,1),new U7({name:"BackgroundCubeMaterial",uniforms:A9(G8.backgroundCube.uniforms),vertexShader:G8.backgroundCube.vertexShader,fragmentShader:G8.backgroundCube.fragmentShader,side:K7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(P,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),$.update(U);if(U.material.uniforms.envMap.value=V,U.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(yN.makeRotationFromEuler(B.backgroundRotation)).transpose(),V.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(rH);if(U.material.toneMapped=n0.getTransfer(V.colorSpace)!==L6,G!==V||N!==V.version||E!==J.toneMapping)U.material.needsUpdate=!0,G=V,N=V.version,E=J.toneMapping;U.layers.enableAll(),D.unshift(U,U.geometry,U.material,0,0,null)}else if(V&&V.isTexture){if(X===void 0)X=new h6(new o6(2,2),new U7({name:"BackgroundMaterial",uniforms:A9(G8.background.uniforms),vertexShader:G8.background.vertexShader,fragmentShader:G8.background.fragmentShader,side:s8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),$.update(X);if(X.material.uniforms.t2D.value=V,X.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,X.material.toneMapped=n0.getTransfer(V.colorSpace)!==L6,V.matrixAutoUpdate===!0)V.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(V.matrix),G!==V||N!==V.version||E!==J.toneMapping)X.material.needsUpdate=!0,G=V,N=V.version,E=J.toneMapping;X.layers.enableAll(),D.unshift(X,X.geometry,X.material,0,0,null)}}function R(D,B){D.getRGB(tQ,G$(J)),W.buffers.color.setClear(tQ.r,tQ.g,tQ.b,B,K)}function F(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(D,B=1){H.set(D),Y=B,R(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(D){Y=D,R(H,Y)},render:O,addToRenderList:M,dispose:F}}function hN(J,Q){let W=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},Z=E(null),K=Z,H=!1;function Y(j,p,o,T,c){let a=!1,x=N(j,T,o,p);if(K!==x)K=x,U(K.object);if(a=q(j,T,o,c),a)O(j,T,o,c);if(c!==null)Q.update(c,J.ELEMENT_ARRAY_BUFFER);if(a||H){if(H=!1,V(j,p,o,T),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(c).buffer)}}function X(){return J.createVertexArray()}function U(j){return J.bindVertexArray(j)}function G(j){return J.deleteVertexArray(j)}function N(j,p,o,T){let c=T.wireframe===!0,a=$[p.id];if(a===void 0)a={},$[p.id]=a;let x=j.isInstancedMesh===!0?j.id:0,H0=a[x];if(H0===void 0)H0={},a[x]=H0;let d=H0[o.id];if(d===void 0)d={},H0[o.id]=d;let t=d[c];if(t===void 0)t=E(X()),d[c]=t;return t}function E(j){let p=[],o=[],T=[];for(let c=0;c<W;c++)p[c]=0,o[c]=0,T[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:p,enabledAttributes:o,attributeDivisors:T,object:j,attributes:{},index:null}}function q(j,p,o,T){let c=K.attributes,a=p.attributes,x=0,H0=o.getAttributes();for(let d in H0)if(H0[d].location>=0){let W0=c[d],z0=a[d];if(z0===void 0){if(d==="instanceMatrix"&&j.instanceMatrix)z0=j.instanceMatrix;if(d==="instanceColor"&&j.instanceColor)z0=j.instanceColor}if(W0===void 0)return!0;if(W0.attribute!==z0)return!0;if(z0&&W0.data!==z0.data)return!0;x++}if(K.attributesNum!==x)return!0;if(K.index!==T)return!0;return!1}function O(j,p,o,T){let c={},a=p.attributes,x=0,H0=o.getAttributes();for(let d in H0)if(H0[d].location>=0){let W0=a[d];if(W0===void 0){if(d==="instanceMatrix"&&j.instanceMatrix)W0=j.instanceMatrix;if(d==="instanceColor"&&j.instanceColor)W0=j.instanceColor}let z0={};if(z0.attribute=W0,W0&&W0.data)z0.data=W0.data;c[d]=z0,x++}K.attributes=c,K.attributesNum=x,K.index=T}function M(){let j=K.newAttributes;for(let p=0,o=j.length;p<o;p++)j[p]=0}function R(j){F(j,0)}function F(j,p){let{newAttributes:o,enabledAttributes:T,attributeDivisors:c}=K;if(o[j]=1,T[j]===0)J.enableVertexAttribArray(j),T[j]=1;if(c[j]!==p)J.vertexAttribDivisor(j,p),c[j]=p}function D(){let{newAttributes:j,enabledAttributes:p}=K;for(let o=0,T=p.length;o<T;o++)if(p[o]!==j[o])J.disableVertexAttribArray(o),p[o]=0}function B(j,p,o,T,c,a,x){if(x===!0)J.vertexAttribIPointer(j,p,o,c,a);else J.vertexAttribPointer(j,p,o,T,c,a)}function V(j,p,o,T){M();let c=T.attributes,a=o.getAttributes(),x=p.defaultAttributeValues;for(let H0 in a){let d=a[H0];if(d.location>=0){let t=c[H0];if(t===void 0){if(H0==="instanceMatrix"&&j.instanceMatrix)t=j.instanceMatrix;if(H0==="instanceColor"&&j.instanceColor)t=j.instanceColor}if(t!==void 0){let{normalized:W0,itemSize:z0}=t,i=Q.get(t);if(i===void 0)continue;let{buffer:Q0,type:C0,bytesPerElement:y0}=i,f0=C0===J.INT||C0===J.UNSIGNED_INT||t.gpuType===KW;if(t.isInterleavedBufferAttribute){let P0=t.data,U6=P0.isInterleavedBuffer===!0?P0.stride:P0.itemSize,a0=t.offset;if(P0.isInstancedInterleavedBuffer||P0.isInstancedBufferAttribute){for(let u0=0;u0<d.locationSize;u0++)F(d.location+u0,P0.meshPerAttribute);if(j.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=P0.meshPerAttribute*P0.count}else for(let u0=0;u0<d.locationSize;u0++)R(d.location+u0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let u0=0;u0<d.locationSize;u0++)B(d.location+u0,z0/d.locationSize,C0,W0,U6*y0,(a0+z0/d.locationSize*u0)*y0,f0)}else{if(t.isInstancedBufferAttribute){for(let P0=0;P0<d.locationSize;P0++)F(d.location+P0,t.meshPerAttribute);if(j.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=t.meshPerAttribute*t.count}else for(let P0=0;P0<d.locationSize;P0++)R(d.location+P0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let P0=0;P0<d.locationSize;P0++)B(d.location+P0,z0/d.locationSize,C0,W0,z0*y0,z0/d.locationSize*P0*y0,f0)}}else if(x!==void 0){let W0=x[H0];if(W0!==void 0)switch(W0.length){case 2:J.vertexAttrib2fv(d.location,W0);break;case 3:J.vertexAttrib3fv(d.location,W0);break;case 4:J.vertexAttrib4fv(d.location,W0);break;default:J.vertexAttrib1fv(d.location,W0)}}}}D()}function P(){A();for(let j in $){let p=$[j];for(let o in p){let T=p[o];for(let c in T){let a=T[c];for(let x in a)G(a[x].object),delete a[x];delete T[c]}}delete $[j]}}function w(j){if($[j.id]===void 0)return;let p=$[j.id];for(let o in p){let T=p[o];for(let c in T){let a=T[c];for(let x in a)G(a[x].object),delete a[x];delete T[c]}}delete $[j.id]}function L(j){for(let p in $){let o=$[p];for(let T in o){let c=o[T];if(c[j.id]===void 0)continue;let a=c[j.id];for(let x in a)G(a[x].object),delete a[x];delete c[j.id]}}}function C(j){for(let p in $){let o=$[p],T=j.isInstancedMesh===!0?j.id:0,c=o[T];if(c===void 0)continue;for(let a in c){let x=c[a];for(let H0 in x)G(x[H0].object),delete x[H0];delete c[a]}if(delete o[T],Object.keys(o).length===0)delete $[p]}}function A(){if(g(),H=!0,K===Z)return;K=Z,U(K.object)}function g(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:A,resetDefaultState:g,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:C,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:R,disableUnusedAttributes:D}}function bN(J,Q,W){let $;function Z(X){$=X}function K(X,U){J.drawArrays($,X,U),W.update(U,$,1)}function H(X,U,G){if(G===0)return;J.drawArraysInstanced($,X,U,G),W.update(U,$,G)}function Y(X,U,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,X,0,U,0,G);let E=0;for(let q=0;q<G;q++)E+=U[q];W.update(E,$,1)}this.setMode=Z,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y}function xN(J,Q,W,$){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let L=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(L){if(L!==T8&&$.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(L){let C=L===K8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(L!==i7&&L!==A8&&!C&&$.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(L){if(L==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=W.precision!==void 0?W.precision:"highp",G=X(U);if(G!==U)I0("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let N=W.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),E=W.logarithmicDepthBuffer===!0&&N===!1;if(W.reversedDepthBuffer===!0&&N===!1)I0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(W.logarithmicDepthBuffer===!0&&N===!0)I0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let q=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),R=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),D=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),V=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),w=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:E,reversedDepthBuffer:N,maxTextures:q,maxVertexTextures:O,maxTextureSize:M,maxCubemapSize:R,maxAttributes:F,maxVertexUniforms:D,maxVaryings:B,maxFragmentUniforms:V,maxSamples:P,samples:w}}function gN(J){let Q=this,W=null,$=0,Z=!1,K=!1,H=new f7,Y=new p0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(N,E){let q=N.length!==0||E||$!==0||Z;return Z=E,$=N.length,q},this.beginShadows=function(){K=!0,G(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(N,E){W=G(N,E,0)},this.setState=function(N,E,q){let{clippingPlanes:O,clipIntersection:M,clipShadows:R}=N,F=J.get(N);if(!Z||O===null||O.length===0||K&&!R)if(K)G(null);else U();else{let D=K?0:$,B=D*4,V=F.clippingState||null;X.value=V,V=G(O,E,B,q);for(let P=0;P!==B;++P)V[P]=W[P];F.clippingState=V,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=D}};function U(){if(X.value!==W)X.value=W,X.needsUpdate=$>0;Q.numPlanes=$,Q.numIntersection=0}function G(N,E,q,O){let M=N!==null?N.length:0,R=null;if(M!==0){if(R=X.value,O!==!0||R===null){let F=q+M*4,D=E.matrixWorldInverse;if(Y.getNormalMatrix(D),R===null||R.length<F)R=new Float32Array(F);for(let B=0,V=q;B!==M;++B,V+=4)H.copy(N[B]).applyMatrix4(D,Y),H.normal.toArray(R,V),R[V+3]=H.constant}X.value=R,X.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,R}}class Q5 extends Y7{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let W={width:J,height:J,depth:1},$=[W,W,W,W,W,W];this.texture=new bQ($),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let W={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new r8(5,5,5),Z=new U7({name:"CubemapFromEquirect",uniforms:A9(W.uniforms),vertexShader:W.vertexShader,fragmentShader:W.fragmentShader,side:K7,blending:k9});Z.uniforms.tEquirect.value=Q;let K=new h6($,Z),H=Q.minFilter;if(Q.minFilter===s7)Q.minFilter=H7;return new kJ(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,W=!0,$=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,W,$);J.setRenderTarget(Z)}}var AH=256,pN=3,lN=20,tH=256,eH=16,mN=3,uN=new I,dN=new j0;class J5{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kJ(1,10,null),this._boxMesh=new h6(new r8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,W=0.1,$=100,Z={}){let{size:K=256,position:H=uN}=Z,Y=this._renderer;this._setSize(K);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:N,autoClearDepth:E,autoClearStencil:q}=Y,O=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,O===null)J.background=Y.getClearColor(dN);let M=new kJ(W,$,U);if(M.position.copy(H),M.update(Y,J),Y.autoClear=G,Y.autoClearColor=N,Y.autoClearDepth=E,Y.autoClearStencil=q,J.background=O,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=jH(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=SH(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(AH,rW(J))}_fromTexture(J,Q){if(J.mapping===$J||J.mapping===G1)this._setSize(J.image.length===0?AH:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let W=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM(W),W}_allocateTarget(){let J=this._cubeSize,Q=TH(J,!1,!1),W=Math.log2(J)-pN;for(let $=0;$<=W;$++)Q.texture.mipmaps.push({width:J>>$,height:J>>$});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,W=this._sourceTarget;if(W===null||W.width!==Q||J&&W.depthBuffer===!1){if(W!==null)W.dispose();this._sourceTarget=TH(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,W){let $=this._boxMesh,Z=this._cubeCamera;$.material=W,Z.renderTarget=J,Z.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),Z.update(this._renderer,$),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===$J||J.mapping===G1){if(this._cubemapMaterial===null)this._cubemapMaterial=jH();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=SH();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=cN(),this._integrationMaterial=nN();let Q=this._cubeSize,W=J.texture.mipmaps.length-1,$=this._ggxMaterial.uniforms;$.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/eH);for(let K=0;K<=W;K++){let H=J5.lodToRoughness(K,W);if(K>W-mN)Z.roughness.value=H,this._renderCube(J,K,this._integrationMaterial);else{let Y=H>0?Math.log2(Q)+0.5*Math.log2(6/(tH*Math.pow(H,4)))+0.5:0;$.roughness.value=H,$.lodBias.value=Y,this._renderCube(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=sN();let W=this._blurMaterial,$=W.uniforms,Z=this._sourceTarget;$.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,$.envMap.value=Z.texture,this._renderCube(J,0,W),$.envMap.value=J.texture,this._renderCube(Z,0,W)}}function TH(J,Q,W){return new Q5(J,{minFilter:s7,generateMipmaps:Q,type:K8,colorSpace:z7,depthBuffer:W})}function zJ(J,Q,W){return new U7({name:J,uniforms:Q,vertexShader:c0.cube_vert,fragmentShader:W,side:K7,blending:k9,depthTest:!1,depthWrite:!1})}function cN(){return zJ("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tH}u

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
	`)}function nN(){return zJ("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eH}},`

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
	`)}function sN(){return zJ("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lN}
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
	`)}function SH(){return zJ("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jH(){return zJ("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iN(J){let Q=new WeakMap,W=new WeakMap,$=null;function Z(E,q=!1){if(E===null||E===void 0)return null;if(q)return H(E);return K(E)}function K(E){if(E&&E.isTexture){let q=E.mapping;if(q===E1||q===RQ)if(Q.has(E)){let O=Q.get(E).texture;return Y(O,E.mapping)}else{let O=E.image;if(O&&O.height>0){let M=new Q5(O.height);return M.fromEquirectangularTexture(J,E),Q.set(E,M),E.addEventListener("dispose",U),Y(M.texture,E.mapping)}else return null}}return E}function H(E){if(E&&E.isTexture&&E.isPMREMTexture!==!0){let q=E.mapping,O=q===E1||q===RQ,M=q===$J||q===G1;if(O||M){let R=W.get(E),F=R!==void 0?R.texture.pmremVersion:0;if(E.isRenderTargetTexture&&E.pmremVersion!==F){if($===null)$=new J5(J);return R=O?$.fromEquirectangular(E,R):$.fromCubemap(E,R),R.texture.pmremVersion=E.pmremVersion,W.set(E,R),R.texture}else if(R!==void 0)return R.texture;else{let D=E.image;if(O&&D&&D.height>0||M&&D&&X(D)){if($===null)$=new J5(J);return R=O?$.fromEquirectangular(E):$.fromCubemap(E),R.texture.pmremVersion=E.pmremVersion,W.set(E,R),E.addEventListener("dispose",G),R.texture}else return null}}}return E}function Y(E,q){if(q===E1)E.mapping=$J;else if(q===RQ)E.mapping=G1;return E}function X(E){let q=0,O=6;for(let M=0;M<O;M++)if(E[M]!==void 0)q++;return q===O}function U(E){let q=E.target;q.removeEventListener("dispose",U);let O=Q.get(q);if(O!==void 0)Q.delete(q),O.dispose()}function G(E){let q=E.target;q.removeEventListener("dispose",G);let O=W.get(q);if(O!==void 0)W.delete(q),O.dispose()}function N(){if(Q=new WeakMap,W=new WeakMap,$!==null)$.dispose(),$=null}return{get:Z,dispose:N}}function oN(J){let Q={};function W($){if(Q[$]!==void 0)return Q[$];let Z=J.getExtension($);return Q[$]=Z,Z}return{has:function($){return W($)!==null},init:function(){W("EXT_color_buffer_float"),W("WEBGL_clip_cull_distance"),W("OES_texture_float_linear"),W("EXT_color_buffer_half_float"),W("WEBGL_multisampled_render_to_texture"),W("WEBGL_render_shared_exponent")},get:function($){let Z=W($);if(Z===null)M9("WebGLRenderer: "+$+" extension not supported.");return Z}}}function aN(J,Q,W,$){let Z={},K=new WeakMap,H=new FinalizationRegistry((O)=>delete Z[O]);function Y(O){X(O.target)}function X(O){if(O.index!==null)Q.remove(O.index);for(let R in O.attributes)Q.remove(O.attributes[R]);O.removeEventListener("dispose",Y),delete Z[O.id],H.unregister(O);let M=K.get(O);if(M)Q.remove(M),K.delete(O);if($.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;W.memory.geometries--}function U(O,M){if(Z[M.id]!==void 0)return M;return M.addEventListener("dispose",Y),Z[M.id]=new WeakRef(M),H.register(M,M.id,M),W.memory.geometries++,M}function G(O){let M=O.attributes;for(let R in M)Q.update(M[R],J.ARRAY_BUFFER)}function N(O){let M=O.index,R=O.attributes.position,F=0;if(R===void 0)return;let D=M!==null?M.array.length:R.array.length/3-1,V=new(R.count>=65535?SQ:TQ)(Math.ceil(D/3)*6,1),P=V.array;if(M!==null){let L=M.array;F=M.version;for(let C=0,A=0;C<D;C+=3){let g=L[C+0],j=L[C+1],p=L[C+2];P[A++]=g,P[A++]=j,P[A++]=j,P[A++]=p,P[A++]=p,P[A++]=g}}else{F=R.version;for(let L=0,C=0;L<D;L+=3){let A=L+0,g=L+1,j=L+2;P[C++]=A,P[C++]=g,P[C++]=g,P[C++]=j,P[C++]=j,P[C++]=A}}V.version=F;let w=K.get(O);if(w)Q.remove(w);K.set(O,V)}function E(O){let M=K.get(O);if(M){let R=O.index;if(R!==null){if(M.version<R.version)N(O)}}else N(O);return K.get(O)}function q(){for(let O in Z){let M=Z[O].deref();if(M!==void 0)X(M)}}return{get:U,update:G,getWireframeAttribute:E,dispose:q}}function rN(J,Q,W){let $;function Z(N){$=N}let K,H;function Y(N){K=N.type,H=N.bytesPerElement}function X(N,E){J.drawElements($,E,K,N*H),W.update(E,$,1)}function U(N,E,q){if(q===0)return;J.drawElementsInstanced($,E,K,N*H,q),W.update(E,$,q)}function G(N,E,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,E,0,K,N,0,q);let M=0;for(let R=0;R<q;R++)M+=E[R];W.update(M,$,1)}this.setMode=Z,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=G}function tN(J){let Q={geometries:0,textures:0},W={frame:0,calls:0,triangles:0,points:0,lines:0};function $(K,H,Y){switch(W.calls++,H){case J.TRIANGLES:W.triangles+=Y*(K/3);break;case J.LINES:W.lines+=Y*(K/2);break;case J.LINE_STRIP:W.lines+=Y*(K-1);break;case J.LINE_LOOP:W.lines+=Y*K;break;case J.POINTS:W.points+=Y*K;break;default:x0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){W.calls=0,W.triangles=0,W.points=0,W.lines=0}return{memory:Q,render:W,programs:null,autoReset:!0,reset:Z,update:$}}function eN(J,Q,W){let $=new WeakMap,Z=new F6;function K(H,Y,X){let U=H.morphTargetInfluences,G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,N=G!==void 0?G.length:0,E=$.get(Y);if(E===void 0||E.count!==N){let A=function(){L.dispose(),$.delete(Y),Y.removeEventListener("dispose",A)};if(E!==void 0)E.texture.dispose();let q=Y.morphAttributes.position!==void 0,O=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,R=Y.morphAttributes.position||[],F=Y.morphAttributes.normal||[],D=Y.morphAttributes.color||[],B=0;if(q===!0)B=1;if(O===!0)B=2;if(M===!0)B=3;let V=Y.attributes.position.count*B,P=1;if(V>Q.maxTextureSize)P=Math.ceil(V/Q.maxTextureSize),V=Q.maxTextureSize;let w=new Float32Array(V*P*4*N),L=new wQ(w,V,P,N);L.type=A8,L.needsUpdate=!0;let C=B*4;for(let g=0;g<N;g++){let j=R[g],p=F[g],o=D[g],T=V*P*4*g;for(let c=0;c<j.count;c++){let a=c*C;if(q===!0)Z.fromBufferAttribute(j,c),w[T+a+0]=Z.x,w[T+a+1]=Z.y,w[T+a+2]=Z.z,w[T+a+3]=0;if(O===!0)Z.fromBufferAttribute(p,c),w[T+a+4]=Z.x,w[T+a+5]=Z.y,w[T+a+6]=Z.z,w[T+a+7]=0;if(M===!0)Z.fromBufferAttribute(o,c),w[T+a+8]=Z.x,w[T+a+9]=Z.y,w[T+a+10]=Z.z,w[T+a+11]=o.itemSize===4?Z.w:1}}E={count:N,texture:L,size:new U0(V,P)},$.set(Y,E),Y.addEventListener("dispose",A)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,W);else{let q=0;for(let M=0;M<U.length;M++)q+=U[M];let O=Y.morphTargetsRelative?1:1-q;X.getUniforms().setValue(J,"morphTargetBaseInfluence",O),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",E.texture,W),X.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:K}}function Jq(J,Q,W,$,Z){let K=new WeakMap;function H(U){let G=Z.render.frame,N=U.geometry,E=Q.get(U,N);if(K.get(E)!==G)Q.update(E),K.set(E,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(K.get(U)!==G){if(W.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)W.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,G)}}if(U.isSkinnedMesh){let q=U.skeleton;if(K.get(q)!==G)q.update(),K.set(q,G)}return E}function Y(){K=new WeakMap}function X(U){let G=U.target;if(G.removeEventListener("dispose",X),$.releaseStatesOfObject(G),W.remove(G.instanceMatrix),G.instanceColor!==null)W.remove(G.instanceColor)}return{update:H,dispose:Y}}var Qq={[t5]:"LINEAR_TONE_MAPPING",[e5]:"REINHARD_TONE_MAPPING",[JW]:"CINEON_TONE_MAPPING",[QW]:"ACES_FILMIC_TONE_MAPPING",[$W]:"AGX_TONE_MAPPING",[ZW]:"NEUTRAL_TONE_MAPPING",[WW]:"CUSTOM_TONE_MAPPING"};function Wq(J,Q,W,$,Z,K){let H=new Y7(Q,W,{type:J,depthBuffer:Z,stencilBuffer:K,samples:$?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,G=new k6;G.setAttribute("position",new Q6([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new Q6([0,2,0,0,2,0],2));let N=new E$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),E=new h6(G,N),q=new _1(-1,1,1,-1,0,1),O=null,M=null,R=!1,F,D=null,B=[],V=!1;this.setSize=function(P,w){if(H.setSize(P,w),Y!==null)Y.setSize(P,w);if(X!==null)X.setSize(P,w);for(let L=0;L<B.length;L++){let C=B[L];if(C.setSize)C.setSize(P,w)}},this.setEffects=function(P){B=P,V=B.length>0&&B[0].isRenderPass===!0;let{width:w,height:L}=H;if(B.length>0&&Y===null)Y=new Y7(w,L,{type:K8,depthBuffer:!1,stencilBuffer:!1}),X=new Y7(w,L,{type:K8,depthBuffer:!1,stencilBuffer:!1});let C=Z===!0&&B.some((A)=>A.needsDepthTexture===!0);if(C!==(H.depthTexture!==null)){if(C===!0&&U===null){if(U=new a8(w,L),K===!0)U.format=o8,U.type=P9}H.dispose(),H.depthTexture=C?U:null,H.resolveDepthBuffer=C,H.storeMultisampledDepthBuffer=C}for(let A=0;A<B.length;A++){let g=B[A];if(g.setSize)g.setSize(w,L);if(C&&g.needsDepthTexture===!0&&g.setDepthTexture)g.setDepthTexture(U)}},this.begin=function(P,w){if(R)return!1;if(P.toneMapping===$8&&B.length===0)return!1;if(D=w,w!==null){let{width:L,height:C}=w;if(H.width!==L||H.height!==C)this.setSize(L,C)}if(V===!1)P.setRenderTarget(H);return F=P.toneMapping,P.toneMapping=$8,!0},this.hasRenderPass=function(){return V},this.end=function(P,w){P.toneMapping=F,R=!0;let L=H,C=Y;for(let A=0;A<B.length;A++){let g=B[A];if(g.enabled===!1)continue;if(g.render(P,C,L,w),g.needsSwap!==!1)L=C,C=C===Y?X:Y}if(O!==P.outputColorSpace||M!==P.toneMapping){if(O=P.outputColorSpace,M=P.toneMapping,N.defines={},n0.getTransfer(O)===L6)N.defines.SRGB_TRANSFER="";let A=Qq[M];if(A)N.defines[A]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=L.texture,P.setRenderTarget(D),P.render(E,q),D=null,R=!1},this.isCompositing=function(){return R},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();G.dispose(),N.dispose()}}var JY=new w6,QY=new a8(1,1),WY=new xQ(1),$Y=new wQ,ZY=new W$,KY=new bQ,vH=[],yH=[],fH=new Float32Array(16),hH=new Float32Array(9),bH=new Float32Array(4);function P1(J,Q,W){let $=J[0];if($<=0||$>0)return J;let Z=Q*W,K=vH[Z];if(K===void 0)K=new Float32Array(Z),vH[Z]=K;if(Q!==0){$.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=W,J[H].toArray(K,Y)}return K}function b6(J,Q){if(J.length!==Q.length)return!1;for(let W=0,$=J.length;W<$;W++)if(J[W]!==Q[W])return!1;return!0}function x6(J,Q){for(let W=0,$=Q.length;W<$;W++)J[W]=Q[W]}function W5(J,Q){let W=yH[Q];if(W===void 0)W=new Int32Array(Q),yH[Q]=W;for(let $=0;$!==Q;++$)W[$]=J.allocateTextureUnit();return W}function $q(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1f(this.addr,Q),W[0]=Q}function Zq(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(b6(W,Q))return;J.uniform2fv(this.addr,Q),x6(W,Q)}}function Kq(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else if(Q.r!==void 0){if(W[0]!==Q.r||W[1]!==Q.g||W[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),W[0]=Q.r,W[1]=Q.g,W[2]=Q.b}else{if(b6(W,Q))return;J.uniform3fv(this.addr,Q),x6(W,Q)}}function Hq(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(b6(W,Q))return;J.uniform4fv(this.addr,Q),x6(W,Q)}}function Yq(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(b6(W,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),x6(W,Q)}else{if(b6(W,$))return;bH.set($),J.uniformMatrix2fv(this.addr,!1,bH),x6(W,$)}}function Xq(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(b6(W,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),x6(W,Q)}else{if(b6(W,$))return;hH.set($),J.uniformMatrix3fv(this.addr,!1,hH),x6(W,$)}}function Uq(J,Q){let W=this.cache,$=Q.elements;if($===void 0){if(b6(W,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),x6(W,Q)}else{if(b6(W,$))return;fH.set($),J.uniformMatrix4fv(this.addr,!1,fH),x6(W,$)}}function Gq(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1i(this.addr,Q),W[0]=Q}function Eq(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(b6(W,Q))return;J.uniform2iv(this.addr,Q),x6(W,Q)}}function Nq(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else{if(b6(W,Q))return;J.uniform3iv(this.addr,Q),x6(W,Q)}}function qq(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(b6(W,Q))return;J.uniform4iv(this.addr,Q),x6(W,Q)}}function Fq(J,Q){let W=this.cache;if(W[0]===Q)return;J.uniform1ui(this.addr,Q),W[0]=Q}function Oq(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),W[0]=Q.x,W[1]=Q.y}else{if(b6(W,Q))return;J.uniform2uiv(this.addr,Q),x6(W,Q)}}function Rq(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z}else{if(b6(W,Q))return;J.uniform3uiv(this.addr,Q),x6(W,Q)}}function Lq(J,Q){let W=this.cache;if(Q.x!==void 0){if(W[0]!==Q.x||W[1]!==Q.y||W[2]!==Q.z||W[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),W[0]=Q.x,W[1]=Q.y,W[2]=Q.z,W[3]=Q.w}else{if(b6(W,Q))return;J.uniform4uiv(this.addr,Q),x6(W,Q)}}function $5(J){if(J.version===0)J.compareFunction=sW,J.needsUpdate=!0;return J}function Mq(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=$5(QY);else K=JY;W.setTexture2D(Q||K,Z)}function Dq(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;W.setTexture3D(Q||ZY,Z)}function Vq(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=$5(WY);else K=KY;W.setTextureCube(Q||K,Z)}function Bq(J,Q,W){let $=this.cache,Z=W.allocateTextureUnit();if($[0]!==Z)J.uniform1i(this.addr,Z),$[0]=Z;W.setTexture2DArray(Q||$Y,Z)}function kq(J){switch(J){case 5126:return $q;case 35664:return Zq;case 35665:return Kq;case 35666:return Hq;case 35674:return Yq;case 35675:return Xq;case 35676:return Uq;case 5124:case 35670:return Gq;case 35667:case 35671:return Eq;case 35668:case 35672:return Nq;case 35669:case 35673:return qq;case 5125:return Fq;case 36294:return Oq;case 36295:return Rq;case 36296:return Lq;case 35678:case 36198:case 36298:case 36306:case 35682:return Mq;case 35679:case 36299:case 36307:return Dq;case 35680:case 36300:case 36308:case 36293:return Vq;case 36289:case 36303:case 36311:case 36292:return Bq}}function _q(J,Q){J.uniform1fv(this.addr,Q)}function Cq(J,Q){let W=P1(Q,this.size,2);J.uniform2fv(this.addr,W)}function Pq(J,Q){let W=P1(Q,this.size,3);J.uniform3fv(this.addr,W)}function zq(J,Q){let W=P1(Q,this.size,4);J.uniform4fv(this.addr,W)}function wq(J,Q){let W=P1(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,W)}function Iq(J,Q){let W=P1(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,W)}function Aq(J,Q){let W=P1(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,W)}function Tq(J,Q){J.uniform1iv(this.addr,Q)}function Sq(J,Q){J.uniform2iv(this.addr,Q)}function jq(J,Q){J.uniform3iv(this.addr,Q)}function vq(J,Q){J.uniform4iv(this.addr,Q)}function yq(J,Q){J.uniform1uiv(this.addr,Q)}function fq(J,Q){J.uniform2uiv(this.addr,Q)}function hq(J,Q){J.uniform3uiv(this.addr,Q)}function bq(J,Q){J.uniform4uiv(this.addr,Q)}function xq(J,Q,W){let $=this.cache,Z=Q.length,K=W5(W,Z);if(!b6($,K))J.uniform1iv(this.addr,K),x6($,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=$5(QY);else H=JY;for(let Y=0;Y!==Z;++Y)W.setTexture2D(Q[Y]||H,K[Y])}function gq(J,Q,W){let $=this.cache,Z=Q.length,K=W5(W,Z);if(!b6($,K))J.uniform1iv(this.addr,K),x6($,K);for(let H=0;H!==Z;++H)W.setTexture3D(Q[H]||ZY,K[H])}function pq(J,Q,W){let $=this.cache,Z=Q.length,K=W5(W,Z);if(!b6($,K))J.uniform1iv(this.addr,K),x6($,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=$5(WY);else H=KY;for(let Y=0;Y!==Z;++Y)W.setTextureCube(Q[Y]||H,K[Y])}function lq(J,Q,W){let $=this.cache,Z=Q.length,K=W5(W,Z);if(!b6($,K))J.uniform1iv(this.addr,K),x6($,K);for(let H=0;H!==Z;++H)W.setTexture2DArray(Q[H]||$Y,K[H])}function mq(J){switch(J){case 5126:return _q;case 35664:return Cq;case 35665:return Pq;case 35666:return zq;case 35674:return wq;case 35675:return Iq;case 35676:return Aq;case 5124:case 35670:return Tq;case 35667:case 35671:return Sq;case 35668:case 35672:return jq;case 35669:case 35673:return vq;case 5125:return yq;case 36294:return fq;case 36295:return hq;case 36296:return bq;case 35678:case 36198:case 36298:case 36306:case 35682:return xq;case 35679:case 36299:case 36307:return gq;case 35680:case 36300:case 36308:case 36293:return pq;case 36289:case 36303:case 36311:case 36292:return lq}}class HY{constructor(J,Q,W){this.id=J,this.addr=W,this.cache=[],this.type=Q.type,this.setValue=kq(Q.type)}}class YY{constructor(J,Q,W){this.id=J,this.addr=W,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=mq(Q.type)}}class XY{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,W){let $=this.seq;for(let Z=0,K=$.length;Z!==K;++Z){let H=$[Z];H.setValue(J,Q[H.id],W)}}}var z$=/(\w+)(\])?(\[|\.)?/g;function xH(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function uq(J,Q,W){let $=J.name,Z=$.length;z$.lastIndex=0;while(!0){let K=z$.exec($),H=z$.lastIndex,Y=K[1],X=K[2]==="]",U=K[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===Z){xH(W,U===void 0?new HY(Y,J,Q):new YY(Y,J,Q));break}else{let N=W.map[Y];if(N===void 0)N=new XY(Y),xH(W,N);W=N}}}class PJ{constructor(J,Q){this.seq=[],this.map={};let W=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<W;++K){let H=J.getActiveUniform(Q,K),Y=J.getUniformLocation(Q,H.name);uq(H,Y,this)}let $=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)$.push(K);else Z.push(K);if($.length>0)this.seq=$.concat(Z)}setValue(J,Q,W,$){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,W,$)}setOptional(J,Q,W){let $=Q[W];if($!==void 0)this.setValue(J,W,$)}static upload(J,Q,W,$){for(let Z=0,K=Q.length;Z!==K;++Z){let H=Q[Z],Y=W[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,$)}}static seqWithValue(J,Q){let W=[];for(let $=0,Z=J.length;$!==Z;++$){let K=J[$];if(K.id in Q)W.push(K)}return W}}function gH(J,Q,W){let $=J.createShader(Q);return J.shaderSource($,W),J.compileShader($),$}var dq=37297,cq=0;function nq(J,Q){let W=J.split(`
`),$=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,W.length);for(let H=Z;H<K;H++){let Y=H+1;$.push(`${Y===Q?">":" "} ${Y}: ${W[H]}`)}return $.join(`
`)}var pH=new p0;function sq(J){n0._getMatrix(pH,n0.workingColorSpace,J);let Q=`mat3( ${pH.elements.map((W)=>W.toFixed(4))} )`;switch(n0.getTransfer(J)){case dW:return[Q,"LinearTransferOETF"];case L6:return[Q,"sRGBTransferOETF"];default:return I0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function lH(J,Q,W){let $=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if($&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let Y=parseInt(H[1]);return W.toUpperCase()+`

`+K+`

`+nq(J.getShaderSource(Q),Y)}else return K}function iq(J,Q){let W=sq(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${W[1]}( vec4( ${W[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oq={[t5]:"Linear",[e5]:"Reinhard",[JW]:"Cineon",[QW]:"ACESFilmic",[$W]:"AgX",[ZW]:"Neutral",[WW]:"Custom"};function aq(J,Q){let W=oq[Q];if(W===void 0)return I0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+W+"ToneMapping( color ); }"}var eQ=new I;function rq(){n0.getLuminanceCoefficients(eQ);let J=eQ.x.toFixed(4),Q=eQ.y.toFixed(4),W=eQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${W} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function tq(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(CJ).join(`
`)}function eq(J){let Q=[];for(let W in J){let $=J[W];if($===!1)continue;Q.push("#define "+W+" "+$)}return Q.join(`
`)}function JF(J,Q){let W={},$=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<$;Z++){let K=J.getActiveAttrib(Q,Z),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;W[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return W}function CJ(J){return J!==""}function mH(J,Q){let W=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,W).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function uH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var QF=/^[ \t]*#include +<([\w\d./]+)>/gm;function I$(J){return J.replace(QF,WF)}function WF(J,Q){let W=c0[Q];if(W===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return I$(W)}var $F=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dH(J){return J.replace($F,ZF)}function ZF(J,Q,W,$){let Z="";for(let K=parseInt(Q);K<parseInt(W);K++)Z+=$.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function cH(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var KF={[B9]:"SHADOWMAP_TYPE_PCF",[X1]:"SHADOWMAP_TYPE_VSM"};function HF(J){return KF[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var YF={[G1]:"ENVMAP_MODE_REFRACTION"};function XF(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return YF[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var UF={[sK]:"ENVMAP_BLENDING_MULTIPLY",[iK]:"ENVMAP_BLENDING_MIX",[oK]:"ENVMAP_BLENDING_ADD"};function GF(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return UF[J.combine]||"ENVMAP_BLENDING_NONE"}function EF(J,Q,W,$){let Z=J.getContext(),K=W.defines,H=W.vertexShader,Y=W.fragmentShader,X=HF(W),U=W.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=XF(W),N=GF(W),E=tq(W),q=eq(K),O=Z.createProgram(),M,R,F=W.glslVersion?"#version "+W.glslVersion+`
`:"";if(W.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,q].filter(CJ).join(`
`),M.length>0)M+=`
`;if(R=["#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,q].filter(CJ).join(`
`),R.length>0)R+=`
`}else M=[cH(W),"#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,q,W.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",W.batching?"#define USE_BATCHING":"",W.batchingColor?"#define USE_BATCHING_COLOR":"",W.instancing?"#define USE_INSTANCING":"",W.instancingColor?"#define USE_INSTANCING_COLOR":"",W.instancingMorph?"#define USE_INSTANCING_MORPH":"",W.useFog&&W.fog?"#define USE_FOG":"",W.useFog&&W.fogExp2?"#define FOG_EXP2":"",W.map?"#define USE_MAP":"",W.envMap?"#define USE_ENVMAP":"",W.envMap?"#define "+G:"",W.lightMap?"#define USE_LIGHTMAP":"",W.aoMap?"#define USE_AOMAP":"",W.bumpMap?"#define USE_BUMPMAP":"",W.normalMap?"#define USE_NORMALMAP":"",W.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",W.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",W.displacementMap?"#define USE_DISPLACEMENTMAP":"",W.emissiveMap?"#define USE_EMISSIVEMAP":"",W.anisotropy?"#define USE_ANISOTROPY":"",W.anisotropyMap?"#define USE_ANISOTROPYMAP":"",W.clearcoatMap?"#define USE_CLEARCOATMAP":"",W.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",W.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",W.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",W.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",W.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",W.specularMap?"#define USE_SPECULARMAP":"",W.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",W.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",W.roughnessMap?"#define USE_ROUGHNESSMAP":"",W.metalnessMap?"#define USE_METALNESSMAP":"",W.alphaMap?"#define USE_ALPHAMAP":"",W.alphaHash?"#define USE_ALPHAHASH":"",W.transmission?"#define USE_TRANSMISSION":"",W.transmissionMap?"#define USE_TRANSMISSIONMAP":"",W.thicknessMap?"#define USE_THICKNESSMAP":"",W.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",W.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",W.mapUv?"#define MAP_UV "+W.mapUv:"",W.alphaMapUv?"#define ALPHAMAP_UV "+W.alphaMapUv:"",W.lightMapUv?"#define LIGHTMAP_UV "+W.lightMapUv:"",W.aoMapUv?"#define AOMAP_UV "+W.aoMapUv:"",W.emissiveMapUv?"#define EMISSIVEMAP_UV "+W.emissiveMapUv:"",W.bumpMapUv?"#define BUMPMAP_UV "+W.bumpMapUv:"",W.normalMapUv?"#define NORMALMAP_UV "+W.normalMapUv:"",W.displacementMapUv?"#define DISPLACEMENTMAP_UV "+W.displacementMapUv:"",W.metalnessMapUv?"#define METALNESSMAP_UV "+W.metalnessMapUv:"",W.roughnessMapUv?"#define ROUGHNESSMAP_UV "+W.roughnessMapUv:"",W.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+W.anisotropyMapUv:"",W.clearcoatMapUv?"#define CLEARCOATMAP_UV "+W.clearcoatMapUv:"",W.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+W.clearcoatNormalMapUv:"",W.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+W.clearcoatRoughnessMapUv:"",W.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+W.diffuseRoughnessMapUv:"",W.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+W.iridescenceMapUv:"",W.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+W.iridescenceThicknessMapUv:"",W.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+W.sheenColorMapUv:"",W.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+W.sheenRoughnessMapUv:"",W.specularMapUv?"#define SPECULARMAP_UV "+W.specularMapUv:"",W.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+W.specularColorMapUv:"",W.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+W.specularIntensityMapUv:"",W.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+W.transmissionMapUv:"",W.thicknessMapUv?"#define THICKNESSMAP_UV "+W.thicknessMapUv:"",W.vertexTangents&&W.flatShading===!1?"#define USE_TANGENT":"",W.vertexNormals?"#define HAS_NORMAL":"",W.vertexColors?"#define USE_COLOR":"",W.vertexAlphas?"#define USE_COLOR_ALPHA":"",W.vertexUv1s?"#define USE_UV1":"",W.vertexUv2s?"#define USE_UV2":"",W.vertexUv3s?"#define USE_UV3":"",W.pointsUvs?"#define USE_POINTS_UV":"",W.flatShading?"#define FLAT_SHADED":"",W.skinning?"#define USE_SKINNING":"",W.morphTargets?"#define USE_MORPHTARGETS":"",W.morphNormals&&W.flatShading===!1?"#define USE_MORPHNORMALS":"",W.morphColors?"#define USE_MORPHCOLORS":"",W.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+W.morphTextureStride:"",W.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+W.morphTargetsCount:"",W.doubleSided?"#define DOUBLE_SIDED":"",W.flipSided?"#define FLIP_SIDED":"",W.shadowMapEnabled?"#define USE_SHADOWMAP":"",W.shadowMapEnabled?"#define "+X:"",W.sizeAttenuation?"#define USE_SIZEATTENUATION":"",W.numLightProbes>0?"#define USE_LIGHT_PROBES":"",W.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",W.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(CJ).join(`
`),R=[cH(W),"#define SHADER_TYPE "+W.shaderType,"#define SHADER_NAME "+W.shaderName,q,W.useFog&&W.fog?"#define USE_FOG":"",W.useFog&&W.fogExp2?"#define FOG_EXP2":"",W.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",W.map?"#define USE_MAP":"",W.matcap?"#define USE_MATCAP":"",W.envMap?"#define USE_ENVMAP":"",W.envMap?"#define "+U:"",W.envMap?"#define "+G:"",W.envMap?"#define "+N:"",W.envMapPMREM?"#define ENVMAP_MAX_LOD "+W.envMapMaxLod+".0":"",W.envMapPMREM?"#define ENVMAP_SIZE "+W.envMapSize+".0":"",W.lightMap?"#define USE_LIGHTMAP":"",W.aoMap?"#define USE_AOMAP":"",W.bumpMap?"#define USE_BUMPMAP":"",W.normalMap?"#define USE_NORMALMAP":"",W.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",W.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",W.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",W.emissiveMap?"#define USE_EMISSIVEMAP":"",W.anisotropy?"#define USE_ANISOTROPY":"",W.anisotropyMap?"#define USE_ANISOTROPYMAP":"",W.clearcoat?"#define USE_CLEARCOAT":"",W.clearcoatMap?"#define USE_CLEARCOATMAP":"",W.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",W.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",W.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",W.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",W.dispersion?"#define USE_DISPERSION":"",W.retroreflection?"#define USE_RETROREFLECTION":"",W.iridescence?"#define USE_IRIDESCENCE":"",W.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",W.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",W.specularMap?"#define USE_SPECULARMAP":"",W.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",W.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",W.roughnessMap?"#define USE_ROUGHNESSMAP":"",W.metalnessMap?"#define USE_METALNESSMAP":"",W.alphaMap?"#define USE_ALPHAMAP":"",W.alphaTest?"#define USE_ALPHATEST":"",W.alphaHash?"#define USE_ALPHAHASH":"",W.sheen?"#define USE_SHEEN":"",W.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",W.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",W.transmission?"#define USE_TRANSMISSION":"",W.transmissionMap?"#define USE_TRANSMISSIONMAP":"",W.thicknessMap?"#define USE_THICKNESSMAP":"",W.vertexTangents&&W.flatShading===!1?"#define USE_TANGENT":"",W.vertexColors||W.instancingColor?"#define USE_COLOR":"",W.vertexAlphas||W.batchingColor?"#define USE_COLOR_ALPHA":"",W.vertexUv1s?"#define USE_UV1":"",W.vertexUv2s?"#define USE_UV2":"",W.vertexUv3s?"#define USE_UV3":"",W.pointsUvs?"#define USE_POINTS_UV":"",W.gradientMap?"#define USE_GRADIENTMAP":"",W.flatShading?"#define FLAT_SHADED":"",W.doubleSided?"#define DOUBLE_SIDED":"",W.flipSided?"#define FLIP_SIDED":"",W.shadowMapEnabled?"#define USE_SHADOWMAP":"",W.shadowMapEnabled?"#define "+X:"",W.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",W.numLightProbes>0?"#define USE_LIGHT_PROBES":"",W.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",W.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",W.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",W.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",W.toneMapping!==$8?"#define TONE_MAPPING":"",W.toneMapping!==$8?c0.tonemapping_pars_fragment:"",W.toneMapping!==$8?aq("toneMapping",W.toneMapping):"",W.dithering?"#define DITHERING":"",W.opaque?"#define OPAQUE":"",c0.colorspace_pars_fragment,iq("linearToOutputTexel",W.outputColorSpace),rq(),W.useDepthPacking?"#define DEPTH_PACKING "+W.depthPacking:"",`
`].filter(CJ).join(`
`);if(H=I$(H),H=mH(H,W),H=uH(H,W),Y=I$(Y),Y=mH(Y,W),Y=uH(Y,W),H=dH(H),Y=dH(Y),W.isRawShaderMaterial!==!0)F=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,R=["#define varying in",W.glslVersion===iW?"":"layout(location = 0) out highp vec4 pc_fragColor;",W.glslVersion===iW?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+R;let D=F+M+H,B=F+R+Y,V=gH(Z,Z.VERTEX_SHADER,D),P=gH(Z,Z.FRAGMENT_SHADER,B);if(Z.attachShader(O,V),Z.attachShader(O,P),W.index0AttributeName!==void 0)Z.bindAttribLocation(O,0,W.index0AttributeName);else if(W.hasPositionAttribute===!0)Z.bindAttribLocation(O,0,"position");Z.linkProgram(O);function w(g){if(J.debug.checkShaderErrors){let j=Z.getProgramInfoLog(O)||"",p=Z.getShaderInfoLog(V)||"",o=Z.getShaderInfoLog(P)||"",T=j.trim(),c=p.trim(),a=o.trim(),x=!0,H0=!0;if(Z.getProgramParameter(O,Z.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,O,V,P);else{let d=lH(Z,V,"vertex"),t=lH(Z,P,"fragment");x0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(O,Z.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+T+`
`+d+`
`+t)}else if(T!=="")I0("WebGLProgram: Program Info Log:",T);else if(c===""||a==="")H0=!1;if(H0)g.diagnostics={runnable:x,programLog:T,vertexShader:{log:c,prefix:M},fragmentShader:{log:a,prefix:R}}}Z.deleteShader(V),Z.deleteShader(P),L=new PJ(Z,O),C=JF(Z,O)}let L;this.getUniforms=function(){if(L===void 0)w(this);return L};let C;this.getAttributes=function(){if(C===void 0)w(this);return C};let A=W.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=Z.getProgramParameter(O,dq);return A},this.destroy=function(){$.releaseStatesOfProgram(this),Z.deleteProgram(O),this.program=void 0},this.type=W.shaderType,this.name=W.shaderName,this.id=cq++,this.cacheKey=Q,this.usedTimes=1,this.program=O,this.vertexShader=V,this.fragmentShader=P,this}var NF=0;class UY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,W){let $=this._getShaderCacheForMaterial(J);if($.has(Q)===!1)$.add(Q),Q.usedTimes++;if($.has(W)===!1)$.add(W),W.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let W of Q)if(W.usedTimes--,W.usedTimes===0)this.shaderCache.delete(W.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,W=Q.get(J);if(W===void 0)W=new Set,Q.set(J,W);return W}_getShaderStage(J){let Q=this.shaderCache,W=Q.get(J);if(W===void 0)W=new GY(J),Q.set(J,W);return W}}class GY{constructor(J){this.id=NF++,this.code=J,this.usedTimes=0}}function qF(J){return J===z9||J===_Q||J===CQ}function FF(J,Q,W,$,Z,K){let H=new IQ,Y=new UY,X=new Set,U=[],G=new Map,N=$.logarithmicDepthBuffer,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function q(L){if(X.add(L),L===0)return"uv";return`uv${L}`}function O(L,C,A,g,j,p){let o=g.fog,T=j.geometry,c=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?g.environment:null,a=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,x=Q.get(L.envMap||c,a),H0=E[L.type],d=$.precision;if(L.precision!==null){if(d=$.getMaxPrecision(L.precision),d!==L.precision)I0("WebGLProgram.getParameters:",L.precision,"not supported, using",d,"instead.")}let t=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,W0=t!==void 0?t.length:0,z0=0;if(T.morphAttributes.position!==void 0)z0=1;if(T.morphAttributes.normal!==void 0)z0=2;if(T.morphAttributes.color!==void 0)z0=3;let i,Q0,C0,y0;if(H0){let L0=G8[H0];i=L0.vertexShader,Q0=L0.fragmentShader}else{i=L.vertexShader,Q0=L.fragmentShader;let L0=Y.getVertexShaderStage(L),N6=Y.getFragmentShaderStage(L);Y.update(L,L0,N6),C0=L0.id,y0=N6.id}let f0=J.getRenderTarget(),P0=J.state.buffers.depth.getReversed(),U6=j.isInstancedMesh===!0,a0=j.isBatchedMesh===!0,u0=!!L.map,B6=!!L.matcap,$6=!!x,A6=$6&&x.isPMREMTexture===!0,S6=!!L.aoMap,R7=!!L.lightMap,k7=!!L.bumpMap&&L.wireframe===!1,j6=!!L.normalMap,e6=!!L.displacementMap,L7=!!L.emissiveMap,M7=!!L.metalnessMap,p7=!!L.roughnessMap,y=L.anisotropy>0,l7=L.clearcoat>0,E6=L.diffuseRoughness>0,p6=L.dispersion>0,F0=L.retroreflectivity>0,D6=L.iridescence>0,h0=L.sheen>0,l0=L.transmission>0,J7=y&&!!L.anisotropyMap,z=l7&&!!L.clearcoatMap,k=l7&&!!L.clearcoatNormalMap,f=l7&&!!L.clearcoatRoughnessMap,e=E6&&!!L.diffuseRoughnessMap,r=D6&&!!L.iridescenceMap,Z0=D6&&!!L.iridescenceThicknessMap,E0=h0&&!!L.sheenColorMap,m=h0&&!!L.sheenRoughnessMap,s=!!L.specularMap,Y0=!!L.specularColorMap,S=!!L.specularIntensityMap,n=l0&&!!L.transmissionMap,u=l0&&!!L.thicknessMap,J0=!!L.gradientMap,$0=!!L.alphaMap,q0=L.alphaTest>0,S0=!!L.alphaHash,A0=!!L.extensions,R0=$8;if(L.toneMapped){if(f0===null||f0.isXRRenderTarget===!0)R0=J.toneMapping}let v0=A6?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,d0={shaderID:H0,shaderType:L.type,shaderName:L.name,vertexShader:i,fragmentShader:Q0,defines:L.defines,customVertexShaderID:C0,customFragmentShaderID:y0,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:d,batching:a0,batchingColor:a0&&j._colorsTexture!==null,instancing:U6,instancingColor:U6&&j.instanceColor!==null,instancingMorph:U6&&j.morphTexture!==null,outputColorSpace:f0===null?J.outputColorSpace:f0.isXRRenderTarget===!0?f0.texture.colorSpace:n0.workingColorSpace,alphaToCoverage:!!L.alphaToCoverage,map:u0,matcap:B6,envMap:$6,envMapMode:$6&&x.mapping,envMapPMREM:A6,envMapMaxLod:A6?v0.length-1:null,envMapSize:A6?v0[0].width:null,aoMap:S6,lightMap:R7,bumpMap:k7,normalMap:j6,displacementMap:e6,emissiveMap:L7,normalMapObjectSpace:j6&&L.normalMapType===$H,normalMapTangentSpace:j6&&L.normalMapType===uW,packedNormalMap:j6&&L.normalMapType===uW&&qF(L.normalMap.format),metalnessMap:M7,roughnessMap:p7,anisotropy:y,anisotropyMap:J7,clearcoat:l7,clearcoatMap:z,clearcoatNormalMap:k,clearcoatRoughnessMap:f,diffuseRoughness:E6,diffuseRoughnessMap:e,dispersion:p6,retroreflection:F0,iridescence:D6,iridescenceMap:r,iridescenceThicknessMap:Z0,sheen:h0,sheenColorMap:E0,sheenRoughnessMap:m,specularMap:s,specularColorMap:Y0,specularIntensityMap:S,transmission:l0,transmissionMap:n,thicknessMap:u,gradientMap:J0,opaque:L.transparent===!1&&L.blending===WJ&&L.alphaToCoverage===!1,alphaMap:$0,alphaTest:q0,alphaHash:S0,combine:L.combine,mapUv:u0&&q(L.map.channel),aoMapUv:S6&&q(L.aoMap.channel),lightMapUv:R7&&q(L.lightMap.channel),bumpMapUv:k7&&q(L.bumpMap.channel),normalMapUv:j6&&q(L.normalMap.channel),displacementMapUv:e6&&q(L.displacementMap.channel),emissiveMapUv:L7&&q(L.emissiveMap.channel),metalnessMapUv:M7&&q(L.metalnessMap.channel),roughnessMapUv:p7&&q(L.roughnessMap.channel),anisotropyMapUv:J7&&q(L.anisotropyMap.channel),clearcoatMapUv:z&&q(L.clearcoatMap.channel),clearcoatNormalMapUv:k&&q(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:f&&q(L.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:e&&q(L.diffuseRoughnessMap.channel),iridescenceMapUv:r&&q(L.iridescenceMap.channel),iridescenceThicknessMapUv:Z0&&q(L.iridescenceThicknessMap.channel),sheenColorMapUv:E0&&q(L.sheenColorMap.channel),sheenRoughnessMapUv:m&&q(L.sheenRoughnessMap.channel),specularMapUv:s&&q(L.specularMap.channel),specularColorMapUv:Y0&&q(L.specularColorMap.channel),specularIntensityMapUv:S&&q(L.specularIntensityMap.channel),transmissionMapUv:n&&q(L.transmissionMap.channel),thicknessMapUv:u&&q(L.thicknessMap.channel),alphaMapUv:$0&&q(L.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(j6||y),vertexNormals:!!T.attributes.normal,vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!T.attributes.uv&&(u0||$0),fog:!!o,useFog:L.fog===!0,fogExp2:!!o&&o.isFogExp2,flatShading:L.wireframe===!1&&(L.flatShading===!0||T.attributes.normal===void 0&&j6===!1&&(L.isMeshLambertMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isMeshPhysicalMaterial)),sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:P0,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:W0,morphTextureStride:z0,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:p.filter((L0)=>L0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:L.dithering,shadowMapEnabled:J.shadowMap.enabled&&A.length>0,shadowMapType:J.shadowMap.type,toneMapping:R0,decodeVideoTexture:u0&&L.map.isVideoTexture===!0&&n0.getTransfer(L.map.colorSpace)===L6,decodeVideoTextureEmissive:L7&&L.emissiveMap.isVideoTexture===!0&&n0.getTransfer(L.emissiveMap.colorSpace)===L6,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===f6,flipSided:L.side===K7,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:A0&&L.extensions.clipCullDistance===!0&&W.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(A0&&L.extensions.multiDraw===!0||a0)&&W.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:W.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return d0.vertexUv1s=X.has(1),d0.vertexUv2s=X.has(2),d0.vertexUv3s=X.has(3),X.clear(),d0}function M(L){let C=[];if(L.shaderID)C.push(L.shaderID);else C.push(L.customVertexShaderID),C.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let A in L.defines)C.push(A),C.push(L.defines[A]);if(L.isRawShaderMaterial===!1)R(C,L),F(C,L),C.push(J.outputColorSpace);return C.push(L.customProgramCacheKey),C.join()}function R(L,C){L.push(C.precision),L.push(C.outputColorSpace),L.push(C.envMapMode),L.push(C.envMapPMREM),L.push(C.envMapMaxLod),L.push(C.envMapSize),L.push(C.mapUv),L.push(C.alphaMapUv),L.push(C.lightMapUv),L.push(C.aoMapUv),L.push(C.bumpMapUv),L.push(C.normalMapUv),L.push(C.displacementMapUv),L.push(C.emissiveMapUv),L.push(C.metalnessMapUv),L.push(C.roughnessMapUv),L.push(C.anisotropyMapUv),L.push(C.clearcoatMapUv),L.push(C.clearcoatNormalMapUv),L.push(C.clearcoatRoughnessMapUv),L.push(C.diffuseRoughnessMapUv),L.push(C.iridescenceMapUv),L.push(C.iridescenceThicknessMapUv),L.push(C.sheenColorMapUv),L.push(C.sheenRoughnessMapUv),L.push(C.specularMapUv),L.push(C.specularColorMapUv),L.push(C.specularIntensityMapUv),L.push(C.transmissionMapUv),L.push(C.thicknessMapUv),L.push(C.combine),L.push(C.fogExp2),L.push(C.sizeAttenuation),L.push(C.morphTargetsCount),L.push(C.numSunLights),L.push(C.numDirLights),L.push(C.numPointLights),L.push(C.numSpotLights),L.push(C.numSpotLightMaps),L.push(C.numHemiLights),L.push(C.numRectAreaLights),L.push(C.numSunLightShadows),L.push(C.numDirLightShadows),L.push(C.numPointLightShadows),L.push(C.numSpotLightShadows),L.push(C.numSpotLightShadowsWithMaps),L.push(C.numLightProbes),L.push(C.numLightProbeGrids),L.push(C.shadowMapType),L.push(C.toneMapping),L.push(C.numClippingPlanes),L.push(C.numClipIntersection),L.push(C.depthPacking)}function F(L,C){if(H.disableAll(),C.instancing)H.enable(0);if(C.instancingColor)H.enable(1);if(C.instancingMorph)H.enable(2);if(C.matcap)H.enable(3);if(C.envMap)H.enable(4);if(C.normalMapObjectSpace)H.enable(5);if(C.normalMapTangentSpace)H.enable(6);if(C.clearcoat)H.enable(7);if(C.iridescence)H.enable(8);if(C.alphaTest)H.enable(9);if(C.vertexColors)H.enable(10);if(C.vertexAlphas)H.enable(11);if(C.vertexUv1s)H.enable(12);if(C.vertexUv2s)H.enable(13);if(C.vertexUv3s)H.enable(14);if(C.vertexTangents)H.enable(15);if(C.anisotropy)H.enable(16);if(C.alphaHash)H.enable(17);if(C.batching)H.enable(18);if(C.dispersion)H.enable(19);if(C.retroreflection)H.enable(24);if(C.diffuseRoughness)H.enable(25);if(C.batchingColor)H.enable(20);if(C.gradientMap)H.enable(21);if(C.packedNormalMap)H.enable(22);if(C.vertexNormals)H.enable(23);if(L.push(H.mask),H.disableAll(),C.fog)H.enable(0);if(C.useFog)H.enable(1);if(C.flatShading)H.enable(2);if(C.logarithmicDepthBuffer)H.enable(3);if(C.reversedDepthBuffer)H.enable(4);if(C.skinning)H.enable(5);if(C.morphTargets)H.enable(6);if(C.morphNormals)H.enable(7);if(C.morphColors)H.enable(8);if(C.premultipliedAlpha)H.enable(9);if(C.shadowMapEnabled)H.enable(10);if(C.doubleSided)H.enable(11);if(C.flipSided)H.enable(12);if(C.useDepthPacking)H.enable(13);if(C.dithering)H.enable(14);if(C.transmission)H.enable(15);if(C.sheen)H.enable(16);if(C.opaque)H.enable(17);if(C.pointsUvs)H.enable(18);if(C.decodeVideoTexture)H.enable(19);if(C.decodeVideoTextureEmissive)H.enable(20);if(C.alphaToCoverage)H.enable(21);if(C.numLightProbeGrids>0)H.enable(22);if(C.hasPositionAttribute)H.enable(23);L.push(H.mask)}function D(L){let C=E[L.type],A;if(C){let g=G8[C];A=VH.clone(g.uniforms)}else A=L.uniforms;return A}function B(L,C){let A=G.get(C);if(A!==void 0)++A.usedTimes;else A=new EF(J,C,L,Z),U.push(A),G.set(C,A);return A}function V(L){if(--L.usedTimes===0){let C=U.indexOf(L);U[C]=U[U.length-1],U.pop(),G.delete(L.cacheKey),L.destroy()}}function P(L){Y.remove(L)}function w(){Y.dispose()}return{getParameters:O,getProgramCacheKey:M,getUniforms:D,acquireProgram:B,releaseProgram:V,releaseShaderCache:P,programs:U,dispose:w}}function OF(){let J=new WeakMap;function Q(H){return J.has(H)}function W(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function $(H){J.delete(H)}function Z(H,Y,X){J.get(H)[Y]=X}function K(){J=new WeakMap}return{has:Q,get:W,remove:$,update:Z,dispose:K}}function RF(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function nH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function sH(){let J=[],Q=0,W=[],$=[],Z=[];function K(){Q=0,W.length=0,$.length=0,Z.length=0}function H(E){let q=0;if(E.isInstancedMesh)q+=2;if(E.isSkinnedMesh)q+=1;return q}function Y(E,q,O,M,R,F){let D=J[Q];if(D===void 0)D={id:E.id,object:E,geometry:q,material:O,materialVariant:H(E),groupOrder:M,renderOrder:E.renderOrder,z:R,group:F},J[Q]=D;else D.id=E.id,D.object=E,D.geometry=q,D.material=O,D.materialVariant=H(E),D.groupOrder=M,D.renderOrder=E.renderOrder,D.z=R,D.group=F;return Q++,D}function X(E,q,O,M,R,F,D){if(D.reversedDepth===!0)R=-R;let B=Y(E,q,O,M,R,F);if(O.transmission>0)$.push(B);else if(O.transparent===!0)Z.push(B);else W.push(B)}function U(E,q,O,M,R,F){let D=Y(E,q,O,M,R,F);if(O.transmission>0)$.unshift(D);else if(O.transparent===!0)Z.unshift(D);else W.unshift(D)}function G(E,q){if(W.length>1)W.sort(E||RF);if($.length>1)$.sort(q||nH);if(Z.length>1)Z.sort(q||nH)}function N(){for(let E=Q,q=J.length;E<q;E++){let O=J[E];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:W,transmissive:$,transparent:Z,init:K,push:X,unshift:U,finish:N,sort:G}}function LF(){let J=new WeakMap;function Q($,Z){let K=J.get($),H;if(K===void 0)H=new sH,J.set($,[H]);else if(Z>=K.length)H=new sH,K.push(H);else H=K[Z];return H}function W(){J=new WeakMap}return{get:Q,dispose:W}}function MF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let W;switch(Q.type){case"SunLight":case"DirectionalLight":W={direction:new I,color:new j0};break;case"SpotLight":W={position:new I,direction:new I,color:new j0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":W={position:new I,color:new j0,distance:0,decay:0};break;case"HemisphereLight":W={direction:new I,skyColor:new j0,groundColor:new j0};break;case"RectAreaLight":W={color:new j0,position:new I,halfWidth:new I,halfHeight:new I};break}return J[Q.id]=W,W}}}function DF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let W;switch(Q.type){case"SunLight":case"DirectionalLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U0};break;case"SpotLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U0};break;case"PointLight":W={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=W,W}}}var VF=0;function BF(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function kF(J){let Q=new MF,W=DF(),$={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)$.probe.push(new I);let Z=new I,K=new g0,H=new g0;function Y(U){let G=0,N=0,E=0;for(let p=0;p<9;p++)$.probe[p].set(0,0,0);let q=0,O=0,M=0,R=0,F=0,D=0,B=0,V=0,P=0,w=0,L=0,C=0,A=0,g=0;U.sort(BF);for(let p=0,o=U.length;p<o;p++){let T=U[p],c=T.color,a=T.intensity,x=T.distance,H0=null;if(T.shadow&&T.shadow.map)if(T.shadow.map.texture.format===z9)H0=T.shadow.map.texture;else H0=T.shadow.map.depthTexture||T.shadow.map.texture;if(T.isAmbientLight)G+=c.r*a,N+=c.g*a,E+=c.b*a;else if(T.isLightProbe){for(let d=0;d<9;d++)$.probe[d].addScaledVector(T.sh.coefficients[d],a);g++}else if(T.isSunLight){let d=Q.get(T);if(d.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let t=T.shadow,W0=W.get(T);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize.copy(t.mapSize).multiply(t.getFrameExtents()),$.sunShadow[O]=W0,$.sunShadowMap[O]=H0;let z0=t.getViewportCount();for(let i=0;i<z0;i++)$.sunShadowMatrix[M+i]=t.getMatrix(i),$.sunShadowCascade[M+i]=t._cascadeData[i];M+=z0,O++}$.sun[q]=d,q++}else if(T.isDirectionalLight){let d=Q.get(T);if(d.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let t=T.shadow,W0=W.get(T);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize=t.mapSize,$.directionalShadow[R]=W0,$.directionalShadowMap[R]=H0,$.directionalShadowMatrix[R]=T.shadow.matrix,P++}$.directional[R]=d,R++}else if(T.isSpotLight){let d=Q.get(T);d.position.setFromMatrixPosition(T.matrixWorld),d.color.copy(c).multiplyScalar(a),d.distance=x,d.coneCos=Math.cos(T.angle),d.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),d.decay=T.decay,$.spot[D]=d;let t=T.shadow;if(T.map){if($.spotLightMap[C]=T.map,C++,t.updateMatrices(T),T.castShadow)A++}if($.spotLightMatrix[D]=t.matrix,T.castShadow){let W0=W.get(T);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize=t.mapSize,$.spotShadow[D]=W0,$.spotShadowMap[D]=H0,L++}D++}else if(T.isRectAreaLight){let d=Q.get(T);d.color.copy(c).multiplyScalar(a),d.halfWidth.set(T.width*0.5,0,0),d.halfHeight.set(0,T.height*0.5,0),$.rectArea[B]=d,B++}else if(T.isPointLight){let d=Q.get(T);if(d.color.copy(T.color).multiplyScalar(T.intensity),d.distance=T.distance,d.decay=T.decay,T.castShadow){let t=T.shadow,W0=W.get(T);W0.shadowIntensity=t.intensity,W0.shadowBias=t.bias,W0.shadowNormalBias=t.normalBias,W0.shadowRadius=t.radius,W0.shadowMapSize=t.mapSize,W0.shadowCameraNear=t.camera.near,W0.shadowCameraFar=t.camera.far,$.pointShadow[F]=W0,$.pointShadowMap[F]=H0,$.pointShadowMatrix[F]=T.shadow.matrix,w++}$.point[F]=d,F++}else if(T.isHemisphereLight){let d=Q.get(T);d.skyColor.copy(T.color).multiplyScalar(a),d.groundColor.copy(T.groundColor).multiplyScalar(a),$.hemi[V]=d,V++}}if(B>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=O0.LTC_FLOAT_1,$.rectAreaLTC2=O0.LTC_FLOAT_2;else $.rectAreaLTC1=O0.LTC_HALF_1,$.rectAreaLTC2=O0.LTC_HALF_2;$.ambient[0]=G,$.ambient[1]=N,$.ambient[2]=E;let j=$.hash;if(j.sunLength!==q||j.directionalLength!==R||j.pointLength!==F||j.spotLength!==D||j.rectAreaLength!==B||j.hemiLength!==V||j.numSunShadows!==O||j.numDirectionalShadows!==P||j.numPointShadows!==w||j.numSpotShadows!==L||j.numSpotMaps!==C||j.numLightProbes!==g)$.sun.length=q,$.directional.length=R,$.spot.length=D,$.rectArea.length=B,$.point.length=F,$.hemi.length=V,$.sunShadow.length=O,$.sunShadowMap.length=O,$.sunShadowMatrix.length=M,$.sunShadowCascade.length=M,$.directionalShadow.length=P,$.directionalShadowMap.length=P,$.directionalShadowMatrix.length=P,$.pointShadow.length=w,$.pointShadowMap.length=w,$.pointShadowMatrix.length=w,$.spotShadow.length=L,$.spotShadowMap.length=L,$.spotLightMatrix.length=L+C-A,$.spotLightMap.length=C,$.numSpotLightShadowsWithMaps=A,$.numLightProbes=g,j.sunLength=q,j.directionalLength=R,j.pointLength=F,j.spotLength=D,j.rectAreaLength=B,j.hemiLength=V,j.numSunShadows=O,j.numDirectionalShadows=P,j.numPointShadows=w,j.numSpotShadows=L,j.numSpotMaps=C,j.numLightProbes=g,$.version=VF++}function X(U,G){let N=0,E=0,q=0,O=0,M=0,R=0,F=G.matrixWorldInverse;for(let D=0,B=U.length;D<B;D++){let V=U[D];if(V.isSunLight){let P=$.sun[N];P.direction.setFromMatrixPosition(V.matrixWorld),P.direction.transformDirection(F),N++}else if(V.isDirectionalLight){let P=$.directional[E];P.direction.setFromMatrixPosition(V.matrixWorld),Z.setFromMatrixPosition(V.target.matrixWorld),P.direction.sub(Z),P.direction.transformDirection(F),E++}else if(V.isSpotLight){let P=$.spot[O];P.position.setFromMatrixPosition(V.matrixWorld),P.position.applyMatrix4(F),P.direction.setFromMatrixPosition(V.matrixWorld),Z.setFromMatrixPosition(V.target.matrixWorld),P.direction.sub(Z),P.direction.transformDirection(F),O++}else if(V.isRectAreaLight){let P=$.rectArea[M];P.position.setFromMatrixPosition(V.matrixWorld),P.position.applyMatrix4(F),H.identity(),K.copy(V.matrixWorld),K.premultiply(F),H.extractRotation(K),P.halfWidth.set(V.width*0.5,0,0),P.halfHeight.set(0,V.height*0.5,0),P.halfWidth.applyMatrix4(H),P.halfHeight.applyMatrix4(H),M++}else if(V.isPointLight){let P=$.point[q];P.position.setFromMatrixPosition(V.matrixWorld),P.position.applyMatrix4(F),q++}else if(V.isHemisphereLight){let P=$.hemi[R];P.direction.setFromMatrixPosition(V.matrixWorld),P.direction.transformDirection(F),R++}}}return{setup:Y,setupView:X,state:$}}function iH(J){let Q=new kF(J),W=[],$=[],Z=[];function K(N){G.camera=N,W.length=0,$.length=0,Z.length=0}function H(N){if(N.isLightProbeGrid)Z.push(N);else W.push(N)}function Y(N){$.push(N)}function X(){Q.setup(W),Z.sort((N,E)=>N.priority-E.priority||N.id-E.id)}function U(N){Q.setupView(W,N)}let G={lightsArray:W,shadowsArray:$,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:G,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function _F(J){let Q=new WeakMap;function W(Z,K=0){let H=Q.get(Z),Y;if(H===void 0)Y=new iH(J),Q.set(Z,[Y]);else if(K>=H.length)Y=new iH(J),H.push(Y);else Y=H[K];return Y}function $(){Q=new WeakMap}return{get:W,dispose:$}}var CF=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PF=`uniform sampler2D shadow_pass;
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
}`,zF=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],wF=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],oH=new g0,_J=new I,w$=new I;function IF(J,Q,W){let $=new I8,Z=new U0,K=new U0,H=new F6,Y=new N$,X=new q$,U={},G=W.maxTextureSize,N={[s8]:K7,[K7]:s8,[f6]:f6},E=new U7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U0},radius:{value:4}},vertexShader:CF,fragmentShader:PF}),q=E.clone();q.defines.HORIZONTAL_PASS=1;let O=new k6;O.setAttribute("position",new s6(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new h6(O,E),R=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=B9;let F=this.type;this.render=function(w,L,C){if(R.enabled===!1)return;if(R.autoUpdate===!1&&R.needsUpdate===!1)return;if(w.length===0)return;if(this.type===DK)I0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=B9;let A=J.getRenderTarget(),g=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),p=J.state;if(p.setBlending(k9),p.buffers.depth.getReversed()===!0)p.buffers.color.setClear(0,0,0,0);else p.buffers.color.setClear(1,1,1,1);p.buffers.depth.setTest(!0),p.setScissorTest(!1);let o=F!==this.type;if(o)L.traverse(function(T){if(T.material)if(Array.isArray(T.material))T.material.forEach((c)=>c.needsUpdate=!0);else T.material.needsUpdate=!0});for(let T=0,c=w.length;T<c;T++){let a=w[T],x=a.shadow;if(x===void 0){I0("WebGLShadowMap:",a,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;Z.copy(x.mapSize);let H0=x.getFrameExtents();if(Z.multiply(H0),K.copy(x.mapSize),Z.x>G||Z.y>G){if(Z.x>G)K.x=Math.floor(G/H0.x),Z.x=K.x*H0.x,x.mapSize.x=K.x;if(Z.y>G)K.y=Math.floor(G/H0.y),Z.y=K.y*H0.y,x.mapSize.y=K.y}let d=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=d,x.map===null||o===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===X1){if(a.isPointLight){I0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new Y7(Z.x,Z.y,{format:z9,type:K8,minFilter:H7,magFilter:H7,generateMipmaps:!1}),x.map.texture.name=a.name+".shadowMap",x.map.depthTexture=new a8(Z.x,Z.y,A8),x.map.depthTexture.name=a.name+".shadowMapDepth",x.map.depthTexture.format=F1,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=n7,x.map.depthTexture.magFilter=n7}else{if(a.isPointLight)x.map=new Q5(Z.x),x.map.depthTexture=new xQ(Z.x,i8);else x.map=new Y7(Z.x,Z.y),x.map.depthTexture=new a8(Z.x,Z.y,i8);if(x.map.depthTexture.name=a.name+".shadowMap",x.map.depthTexture.format=F1,this.type===B9)x.map.depthTexture.compareFunction=d?nW:cW,x.map.depthTexture.minFilter=H7,x.map.depthTexture.magFilter=H7;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=n7,x.map.depthTexture.magFilter=n7}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==Z.x||x.map.height!==Z.y))x.map.setSize(Z.x,Z.y);let t=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(a.isPointLight!==!0)x.updateMatrices(a,C);let W0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:C.layers;for(let z0=0;z0<t;z0++){let i=x.getCamera(z0);if(a.isPointLight){let{camera:Q0,matrix:C0}=x,y0=a.distance||Q0.far;if(y0!==Q0.far)Q0.far=y0,Q0.updateProjectionMatrix();_J.setFromMatrixPosition(a.matrixWorld),Q0.position.copy(_J),w$.copy(Q0.position),w$.add(zF[z0]),Q0.up.copy(wF[z0]),Q0.lookAt(w$),Q0.updateMatrixWorld(),C0.makeTranslation(-_J.x,-_J.y,-_J.z),oH.multiplyMatrices(Q0.projectionMatrix,Q0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(oH,Q0.coordinateSystem,Q0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,z0),J.clear();else{if(z0===0)J.setRenderTarget(x.map),J.clear();let Q0=x.getViewport(z0);H.set(K.x*Q0.x,K.y*Q0.y,K.x*Q0.z,K.y*Q0.w),p.viewport(H)}$=x.getFrustum(z0),V(L,C,i,a,W0,this.type)}if(x.isPointLightShadow!==!0&&this.type===X1)D(x,C);x.needsUpdate=!1}F=this.type,R.needsUpdate=!1,J.setRenderTarget(A,g,j)};function D(w,L){let C=Q.update(M);if(E.defines.VSM_SAMPLES!==w.blurSamples)E.defines.VSM_SAMPLES=w.blurSamples,q.defines.VSM_SAMPLES=w.blurSamples,E.needsUpdate=!0,q.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new Y7(Z.x,Z.y,{format:z9,type:K8});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);E.uniforms.shadow_pass.value=w.map.depthTexture,E.uniforms.resolution.value.set(w.map.width,w.map.height),E.uniforms.radius.value=w.radius,J.setRenderTarget(w.mapPass),J.clear(),J.renderBufferDirect(L,null,C,E,M,null),q.uniforms.shadow_pass.value=w.mapPass.texture,q.uniforms.resolution.value.set(w.map.width,w.map.height),q.uniforms.radius.value=w.radius,J.setRenderTarget(w.map),J.clear(),J.renderBufferDirect(L,null,C,q,M,null)}function B(w,L,C,A){let g=null,j=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(j!==void 0)g=j;else if(g=C.isPointLight===!0?X:Y,J.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let p=g.uuid,o=L.uuid,T=U[p];if(T===void 0)T={},U[p]=T;let c=T[o];if(c===void 0)c=g.clone(),T[o]=c,L.addEventListener("dispose",P);g=c}if(g.visible=L.visible,g.wireframe=L.wireframe,A===X1)g.side=L.shadowSide!==null?L.shadowSide:L.side;else g.side=L.shadowSide!==null?L.shadowSide:N[L.side];if(g.alphaMap=L.alphaMap,g.alphaTest=L.alphaToCoverage===!0?0.5:L.alphaTest,g.map=L.map,g.clipShadows=L.clipShadows,g.clippingPlanes=L.clippingPlanes,g.clipIntersection=L.clipIntersection,g.displacementMap=L.displacementMap,g.displacementScale=L.displacementScale,g.displacementBias=L.displacementBias,g.wireframeLinewidth=L.wireframeLinewidth,g.linewidth=L.linewidth,C.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let p=J.properties.get(g);p.light=C}return g}function V(w,L,C,A,g,j){if(w.visible===!1)return;if(w.layers.test(g)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&j===X1)&&(!w.frustumCulled||w.intersectsFrustum($))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let T=Q.update(w),c=w.material;if(Array.isArray(c)){let a=T.groups;for(let x=0,H0=a.length;x<H0;x++){let d=a[x],t=c[d.materialIndex];if(t&&t.visible){let W0=B(w,t,A,j);w.onBeforeShadow(J,w,L,C,T,W0,d),J.renderBufferDirect(C,null,T,W0,w,d),w.onAfterShadow(J,w,L,C,T,W0,d)}}}else if(c.visible){let a=B(w,c,A,j);w.onBeforeShadow(J,w,L,C,T,a,null),J.renderBufferDirect(C,null,T,a,w,null),w.onAfterShadow(J,w,L,C,T,a,null)}}}let o=w.children;for(let T=0,c=o.length;T<c;T++)V(o[T],L,C,A,g,j)}function P(w){w.target.removeEventListener("dispose",P);for(let C in U){let A=U[C],g=w.target.uuid;if(g in A)A[g].dispose(),delete A[g]}}}function AF(J,Q){function W(){let S=!1,n=new F6,u=null,J0=new F6(0,0,0,0);return{setMask:function($0){if(u!==$0&&!S)J.colorMask($0,$0,$0,$0),u=$0},setLocked:function($0){S=$0},setClear:function($0,q0,S0,A0,R0){if(R0===!0)$0*=A0,q0*=A0,S0*=A0;if(n.set($0,q0,S0,A0),J0.equals(n)===!1)J.clearColor($0,q0,S0,A0),J0.copy(n)},reset:function(){S=!1,u=null,J0.set(-1,0,0,0)}}}function $(){let S=!1,n=!1,u=null,J0=null,$0=null;return{setReversed:function(q0){if(n!==q0){let S0=Q.get("EXT_clip_control");if(q0)S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.ZERO_TO_ONE_EXT);else S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.NEGATIVE_ONE_TO_ONE_EXT);n=q0;let A0=$0;$0=null,this.setClear(A0)}},getReversed:function(){return n},setTest:function(q0){if(q0)P0(J.DEPTH_TEST);else U6(J.DEPTH_TEST)},setMask:function(q0){if(u!==q0&&!S)J.depthMask(q0),u=q0},setFunc:function(q0){if(n)q0=NH[q0];if(J0!==q0){switch(q0){case pK:J.depthFunc(J.NEVER);break;case lK:J.depthFunc(J.ALWAYS);break;case mK:J.depthFunc(J.LESS);break;case r5:J.depthFunc(J.LEQUAL);break;case uK:J.depthFunc(J.EQUAL);break;case dK:J.depthFunc(J.GEQUAL);break;case cK:J.depthFunc(J.GREATER);break;case nK:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}J0=q0}},setLocked:function(q0){S=q0},setClear:function(q0){if($0!==q0){if($0=q0,n)q0=1-q0;J.clearDepth(q0)}},reset:function(){S=!1,u=null,J0=null,$0=null,n=!1}}}function Z(){let S=!1,n=null,u=null,J0=null,$0=null,q0=null,S0=null,A0=null,R0=null;return{setTest:function(v0){if(!S)if(v0)P0(J.STENCIL_TEST);else U6(J.STENCIL_TEST)},setMask:function(v0){if(n!==v0&&!S)J.stencilMask(v0),n=v0},setFunc:function(v0,d0,L0){if(u!==v0||J0!==d0||$0!==L0)J.stencilFunc(v0,d0,L0),u=v0,J0=d0,$0=L0},setOp:function(v0,d0,L0){if(q0!==v0||S0!==d0||A0!==L0)J.stencilOp(v0,d0,L0),q0=v0,S0=d0,A0=L0},setLocked:function(v0){S=v0},setClear:function(v0){if(R0!==v0)J.clearStencil(v0),R0=v0},reset:function(){S=!1,n=null,u=null,J0=null,$0=null,q0=null,S0=null,A0=null,R0=null}}}let K=new W,H=new $,Y=new Z,X={},U=new WeakMap,G={},N={},E={},q=new WeakMap,O=[],M=null,R=!1,F=null,D=null,B=null,V=null,P=null,w=null,L=null,C=new j0(0,0,0),A=0,g=!1,j=null,p=null,o=null,T=null,c=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,H0=0,d=J.getParameter(J.VERSION);if(d.indexOf("WebGL")!==-1)H0=parseFloat(/^WebGL (\d)/.exec(d)[1]),x=H0>=1;else if(d.indexOf("OpenGL ES")!==-1)H0=parseFloat(/^OpenGL ES (\d)/.exec(d)[1]),x=H0>=2;let t=null,W0={},z0=J.getParameter(J.SCISSOR_BOX),i=J.getParameter(J.VIEWPORT),Q0=new F6().fromArray(z0),C0=new F6().fromArray(i);function y0(S,n,u,J0){let $0=new Uint8Array(4),q0=J.createTexture();J.bindTexture(S,q0),J.texParameteri(S,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(S,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let S0=0;S0<u;S0++)if(S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texImage3D(n,0,J.RGBA,1,1,J0,0,J.RGBA,J.UNSIGNED_BYTE,$0);else J.texImage2D(n+S0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,$0);return q0}let f0={};f0[J.TEXTURE_2D]=y0(J.TEXTURE_2D,J.TEXTURE_2D,1),f0[J.TEXTURE_CUBE_MAP]=y0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),f0[J.TEXTURE_2D_ARRAY]=y0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),f0[J.TEXTURE_3D]=y0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),P0(J.DEPTH_TEST),H.setFunc(r5),k7(!1),j6(i5),P0(J.CULL_FACE),S6(k9);function P0(S){if(G[S]!==!0)J.enable(S),G[S]=!0}function U6(S){if(G[S]!==!1)J.disable(S),G[S]=!1}function a0(S,n){if(E[S]!==n){if(J.bindFramebuffer(S,n),E[S]=n,S===J.DRAW_FRAMEBUFFER)E[J.FRAMEBUFFER]=n;if(S===J.FRAMEBUFFER)E[J.DRAW_FRAMEBUFFER]=n;return!0}return!1}function u0(S,n){let u=O,J0=!1;if(S){if(u=q.get(n),u===void 0)u=[],q.set(n,u);let $0=S.textures;if(u.length!==$0.length||u[0]!==J.COLOR_ATTACHMENT0){for(let q0=0,S0=$0.length;q0<S0;q0++)u[q0]=J.COLOR_ATTACHMENT0+q0;u.length=$0.length,J0=!0}}else if(u[0]!==J.BACK)u[0]=J.BACK,J0=!0;if(J0)J.drawBuffers(u)}function B6(S){if(M!==S)return J.useProgram(S),M=S,!0;return!1}let $6={[U1]:J.FUNC_ADD,[BK]:J.FUNC_SUBTRACT,[kK]:J.FUNC_REVERSE_SUBTRACT};$6[_K]=J.MIN,$6[CK]=J.MAX;let A6={[PK]:J.ZERO,[zK]:J.ONE,[wK]:J.SRC_COLOR,[AK]:J.SRC_ALPHA,[fK]:J.SRC_ALPHA_SATURATE,[vK]:J.DST_COLOR,[SK]:J.DST_ALPHA,[IK]:J.ONE_MINUS_SRC_COLOR,[TK]:J.ONE_MINUS_SRC_ALPHA,[yK]:J.ONE_MINUS_DST_COLOR,[jK]:J.ONE_MINUS_DST_ALPHA,[hK]:J.CONSTANT_COLOR,[bK]:J.ONE_MINUS_CONSTANT_COLOR,[xK]:J.CONSTANT_ALPHA,[gK]:J.ONE_MINUS_CONSTANT_ALPHA};function S6(S,n,u,J0,$0,q0,S0,A0,R0,v0){if(S===k9){if(R===!0)U6(J.BLEND),R=!1;return}if(R===!1)P0(J.BLEND),R=!0;if(S!==VK){if(S!==F||v0!==g){if(D!==U1||P!==U1)J.blendEquation(J.FUNC_ADD),D=U1,P=U1;if(v0)switch(S){case WJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case _9:J.blendFunc(J.ONE,J.ONE);break;case o5:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case a5:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:x0("WebGLState: Invalid blending: ",S);break}else switch(S){case WJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case _9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case o5:x0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a5:x0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:x0("WebGLState: Invalid blending: ",S);break}B=null,V=null,w=null,L=null,C.set(0,0,0),A=0,F=S,g=v0}return}if($0=$0||n,q0=q0||u,S0=S0||J0,n!==D||$0!==P)J.blendEquationSeparate($6[n],$6[$0]),D=n,P=$0;if(u!==B||J0!==V||q0!==w||S0!==L)J.blendFuncSeparate(A6[u],A6[J0],A6[q0],A6[S0]),B=u,V=J0,w=q0,L=S0;if(A0.equals(C)===!1||R0!==A)J.blendColor(A0.r,A0.g,A0.b,R0),C.copy(A0),A=R0;F=S,g=!1}function R7(S,n){S.side===f6?U6(J.CULL_FACE):P0(J.CULL_FACE);let u=S.side===K7;if(n)u=!u;k7(u),S.blending===WJ&&S.transparent===!1?S6(k9):S6(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),H.setFunc(S.depthFunc),H.setTest(S.depthTest),H.setMask(S.depthWrite),K.setMask(S.colorWrite);let J0=S.stencilWrite;if(Y.setTest(J0),J0)Y.setMask(S.stencilWriteMask),Y.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),Y.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass);L7(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?P0(J.SAMPLE_ALPHA_TO_COVERAGE):U6(J.SAMPLE_ALPHA_TO_COVERAGE)}function k7(S){if(j!==S){if(S)J.frontFace(J.CW);else J.frontFace(J.CCW);j=S}}function j6(S){if(S!==LK){if(P0(J.CULL_FACE),S!==p)if(S===i5)J.cullFace(J.BACK);else if(S===MK)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else U6(J.CULL_FACE);p=S}function e6(S){if(S!==o){if(x)J.lineWidth(S);o=S}}function L7(S,n,u){if(S){if(P0(J.POLYGON_OFFSET_FILL),T!==n||c!==u){if(T=n,c=u,H.getReversed())n=-n,u=-u;J.polygonOffset(n,u)}}else U6(J.POLYGON_OFFSET_FILL)}function M7(S){if(S)P0(J.SCISSOR_TEST);else U6(J.SCISSOR_TEST)}function p7(S){if(S===void 0)S=J.TEXTURE0+a-1;if(t!==S)J.activeTexture(S),t=S}function y(S,n,u){if(u===void 0)if(t===null)u=J.TEXTURE0+a-1;else u=t;let J0=W0[u];if(J0===void 0)J0={type:void 0,texture:void 0},W0[u]=J0;if(J0.type!==S||J0.texture!==n){if(t!==u)J.activeTexture(u),t=u;J.bindTexture(S,n||f0[S]),J0.type=S,J0.texture=n}}function l7(){let S=W0[t];if(S!==void 0&&S.type!==void 0)J.bindTexture(S.type,null),S.type=void 0,S.texture=void 0}function E6(){try{J.compressedTexImage2D(...arguments)}catch(S){x0("WebGLState:",S)}}function p6(){try{J.compressedTexImage3D(...arguments)}catch(S){x0("WebGLState:",S)}}function F0(){try{J.texSubImage2D(...arguments)}catch(S){x0("WebGLState:",S)}}function D6(){try{J.texSubImage3D(...arguments)}catch(S){x0("WebGLState:",S)}}function h0(){try{J.compressedTexSubImage2D(...arguments)}catch(S){x0("WebGLState:",S)}}function l0(){try{J.compressedTexSubImage3D(...arguments)}catch(S){x0("WebGLState:",S)}}function J7(){try{J.texStorage2D(...arguments)}catch(S){x0("WebGLState:",S)}}function z(){try{J.texStorage3D(...arguments)}catch(S){x0("WebGLState:",S)}}function k(){try{J.texImage2D(...arguments)}catch(S){x0("WebGLState:",S)}}function f(){try{J.texImage3D(...arguments)}catch(S){x0("WebGLState:",S)}}function e(S){if(N[S]!==void 0)return N[S];else return J.getParameter(S)}function r(S,n){if(N[S]!==n)J.pixelStorei(S,n),N[S]=n}function Z0(S){if(Q0.equals(S)===!1)J.scissor(S.x,S.y,S.z,S.w),Q0.copy(S)}function E0(S){if(C0.equals(S)===!1)J.viewport(S.x,S.y,S.z,S.w),C0.copy(S)}function m(S,n){let u=U.get(n);if(u===void 0)u=new WeakMap,U.set(n,u);let J0=u.get(S);if(J0===void 0)J0=J.getUniformBlockIndex(n,S.name),J.uniformBlockBinding(n,J0,J0),u.set(S,J0)}function s(S,n,u){let $0=U.get(n).get(S);if(X[$0]!==u)J.bindBufferBase(J.UNIFORM_BUFFER,$0,u),X[$0]=u}function Y0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},N={},t=null,W0={},E={},X={},q=new WeakMap,O=[],M=null,R=!1,F=null,D=null,B=null,V=null,P=null,w=null,L=null,C=new j0(0,0,0),A=0,g=!1,j=null,p=null,o=null,T=null,c=null,Q0.set(0,0,J.canvas.width,J.canvas.height),C0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:P0,disable:U6,bindFramebuffer:a0,drawBuffers:u0,useProgram:B6,setBlending:S6,setMaterial:R7,setFlipSided:k7,setCullFace:j6,setLineWidth:e6,setPolygonOffset:L7,setScissorTest:M7,activeTexture:p7,bindTexture:y,unbindTexture:l7,compressedTexImage2D:E6,compressedTexImage3D:p6,texImage2D:k,texImage3D:f,pixelStorei:r,getParameter:e,updateUBOMapping:m,uniformBlockBinding:s,texStorage2D:J7,texStorage3D:z,texSubImage2D:F0,texSubImage3D:D6,compressedTexSubImage2D:h0,compressedTexSubImage3D:l0,scissor:Z0,viewport:E0,reset:Y0}}function TF(J,Q,W,$,Z,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new U0,G=new WeakMap,N=new Set,E,q=new WeakMap,O=new Set,M=new FinalizationRegistry((z)=>O.delete(z)),R=!1;try{R=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(z){}function F(z,k){return R?new OffscreenCanvas(z,k):$1("canvas")}function D(z,k,f){let e=1,r=J7(z);if(r.width>f||r.height>f)e=f/Math.max(r.width,r.height);if(e<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Z0=Math.floor(e*r.width),E0=Math.floor(e*r.height);if(E===void 0)E=F(Z0,E0);let m=k?F(Z0,E0):E;return m.width=Z0,m.height=E0,m.getContext("2d").drawImage(z,0,0,Z0,E0),I0("WebGLRenderer: Texture has been resized from ("+r.width+"x"+r.height+") to ("+Z0+"x"+E0+")."),m}else{if("data"in z)I0("WebGLRenderer: Image in DataTexture is too big ("+r.width+"x"+r.height+").");return z}return z}function B(z){return z.generateMipmaps}function V(z){J.generateMipmap(z)}function P(z){if(z.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(z.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function w(z,k,f,e,r,Z0=!1){if(z!==null){if(J[z]!==void 0)return J[z];I0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let E0;if(e){if(E0=Q.get("EXT_texture_norm16"),!E0)I0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let m=k;if(k===J.RED){if(f===J.FLOAT)m=J.R32F;if(f===J.HALF_FLOAT)m=J.R16F;if(f===J.UNSIGNED_BYTE)m=J.R8;if(f===J.UNSIGNED_SHORT&&E0)m=E0.R16_EXT;if(f===J.SHORT&&E0)m=E0.R16_SNORM_EXT}if(k===J.RED_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.R8UI;if(f===J.UNSIGNED_SHORT)m=J.R16UI;if(f===J.UNSIGNED_INT)m=J.R32UI;if(f===J.BYTE)m=J.R8I;if(f===J.SHORT)m=J.R16I;if(f===J.INT)m=J.R32I}if(k===J.RG){if(f===J.FLOAT)m=J.RG32F;if(f===J.HALF_FLOAT)m=J.RG16F;if(f===J.UNSIGNED_BYTE)m=J.RG8;if(f===J.UNSIGNED_SHORT&&E0)m=E0.RG16_EXT;if(f===J.SHORT&&E0)m=E0.RG16_SNORM_EXT}if(k===J.RG_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.RG8UI;if(f===J.UNSIGNED_SHORT)m=J.RG16UI;if(f===J.UNSIGNED_INT)m=J.RG32UI;if(f===J.BYTE)m=J.RG8I;if(f===J.SHORT)m=J.RG16I;if(f===J.INT)m=J.RG32I}if(k===J.RGB_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.RGB8UI;if(f===J.UNSIGNED_SHORT)m=J.RGB16UI;if(f===J.UNSIGNED_INT)m=J.RGB32UI;if(f===J.BYTE)m=J.RGB8I;if(f===J.SHORT)m=J.RGB16I;if(f===J.INT)m=J.RGB32I}if(k===J.RGBA_INTEGER){if(f===J.UNSIGNED_BYTE)m=J.RGBA8UI;if(f===J.UNSIGNED_SHORT)m=J.RGBA16UI;if(f===J.UNSIGNED_INT)m=J.RGBA32UI;if(f===J.BYTE)m=J.RGBA8I;if(f===J.SHORT)m=J.RGBA16I;if(f===J.INT)m=J.RGBA32I}if(k===J.RGB){if(f===J.UNSIGNED_SHORT&&E0)m=E0.RGB16_EXT;if(f===J.SHORT&&E0)m=E0.RGB16_SNORM_EXT;if(f===J.UNSIGNED_INT_5_9_9_9_REV)m=J.RGB9_E5;if(f===J.UNSIGNED_INT_10F_11F_11F_REV)m=J.R11F_G11F_B10F}if(k===J.RGBA){let s=Z0?dW:n0.getTransfer(r);if(f===J.FLOAT)m=J.RGBA32F;if(f===J.HALF_FLOAT)m=J.RGBA16F;if(f===J.UNSIGNED_BYTE)m=s===L6?J.SRGB8_ALPHA8:J.RGBA8;if(f===J.UNSIGNED_SHORT&&E0)m=E0.RGBA16_EXT;if(f===J.SHORT&&E0)m=E0.RGBA16_SNORM_EXT;if(f===J.UNSIGNED_SHORT_4_4_4_4)m=J.RGBA4;if(f===J.UNSIGNED_SHORT_5_5_5_1)m=J.RGB5_A1}if(m===J.R16F||m===J.R32F||m===J.RG16F||m===J.RG32F||m===J.RGBA16F||m===J.RGBA32F)Q.get("EXT_color_buffer_float");return m}function L(z,k){let f;if(z){if(k===null||k===i8||k===P9)f=J.DEPTH24_STENCIL8;else if(k===A8)f=J.DEPTH32F_STENCIL8;else if(k===ZJ)f=J.DEPTH24_STENCIL8,I0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(k===null||k===i8||k===P9)f=J.DEPTH_COMPONENT24;else if(k===A8)f=J.DEPTH_COMPONENT32F;else if(k===ZJ)f=J.DEPTH_COMPONENT16;return f}function C(z,k){if(B(z)===!0||z.isFramebufferTexture&&z.minFilter!==n7&&z.minFilter!==H7)return Math.log2(Math.max(k.width,k.height))+1;else if(z.mipmaps.length>0)return z.mipmaps.length;else if(z.isCompressedTexture&&Array.isArray(z.image))return k.mipmaps.length;else return 1}function A(z){let k=new WeakRef(z);$.get(z).__ref=k,O.add(k),M.register(z,k,k)}function g(z){let k=$.get(z).__ref;if(k===void 0)return;O.delete(k),M.unregister(k)}function j(z){o(z.target)}function p(z){T(z.target)}function o(z){if(z.removeEventListener("dispose",j),g(z),a(z),z.isVideoTexture)G.delete(z);if(z.isHTMLTexture)N.delete(z)}function T(z){z.removeEventListener("dispose",p),g(z),H0(z)}function c(){for(let z of O){let k=z.deref();if(k===void 0)continue;if(k.isRenderTarget===!0)T(k);else o(k)}O.clear(),N.clear()}function a(z){let k=$.get(z);if(k.__webglInit===void 0)return;let f=z.source,e=q.get(f);if(e){let r=e[k.__cacheKey];if(r.usedTimes--,r.usedTimes===0)x(z);if(Object.keys(e).length===0)q.delete(f)}$.remove(z)}function x(z){let k=$.get(z);J.deleteTexture(k.__webglTexture);let f=z.source,e=q.get(f);delete e[k.__cacheKey],H.memory.textures--}function H0(z){let k=$.get(z);if(k.__depthDisposeCallback)k.__depthDisposeCallback();let f=z.depthTexture;if(f&&f.renderTarget===z)o(f);if(z.isWebGLCubeRenderTarget)for(let r=0;r<6;r++){if(Array.isArray(k.__webglFramebuffer[r]))for(let Z0=0;Z0<k.__webglFramebuffer[r].length;Z0++)J.deleteFramebuffer(k.__webglFramebuffer[r][Z0]);else J.deleteFramebuffer(k.__webglFramebuffer[r]);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer[r])}else{if(Array.isArray(k.__webglFramebuffer))for(let r=0;r<k.__webglFramebuffer.length;r++)J.deleteFramebuffer(k.__webglFramebuffer[r]);else J.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer)J.deleteRenderbuffer(k.__webglDepthbuffer);if(k.__webglMultisampledFramebuffer)J.deleteFramebuffer(k.__webglMultisampledFramebuffer);if(k.__webglColorRenderbuffer){for(let r=0;r<k.__webglColorRenderbuffer.length;r++)if(k.__webglColorRenderbuffer[r])J.deleteRenderbuffer(k.__webglColorRenderbuffer[r])}if(k.__webglDepthRenderbuffer)J.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let e=z.textures;for(let r=0,Z0=e.length;r<Z0;r++){let E0=$.get(e[r]);if(E0.__webglTexture)J.deleteTexture(E0.__webglTexture),H.memory.textures--;$.remove(e[r])}$.remove(z)}let d=0;function t(){d=0}function W0(){return d}function z0(z){d=z}function i(){let z=d;if(z>=Z.maxTextures)I0("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+Z.maxTextures);return d+=1,z}function Q0(z){let k=[];return k.push(z.wrapS),k.push(z.wrapT),k.push(z.wrapR||0),k.push(z.magFilter),k.push(z.minFilter),k.push(z.anisotropy),k.push(z.internalFormat),k.push(z.format),k.push(z.type),k.push(z.generateMipmaps),k.push(z.mipmapsAutoUpdate),k.push(z.premultiplyAlpha),k.push(z.flipY),k.push(z.unpackAlignment),k.push(z.colorSpace),k.join()}function C0(z,k){let f=$.get(z);if(z.isVideoTexture)h0(z);if(z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&f.__version!==z.version){let e=z.image;if(e===null)I0("WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)I0("WebGLRenderer: Texture marked for update but image is incomplete");else{R7(f,z,k);return}}else if(z.isExternalTexture)f.__webglTexture=z.sourceTexture?z.sourceTexture:null;W.bindTexture(J.TEXTURE_2D,f.__webglTexture,J.TEXTURE0+k)}function y0(z,k){let f=$.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&f.__version!==z.version){R7(f,z,k);return}else if(z.isExternalTexture)f.__webglTexture=z.sourceTexture?z.sourceTexture:null;W.bindTexture(J.TEXTURE_2D_ARRAY,f.__webglTexture,J.TEXTURE0+k)}function f0(z,k){let f=$.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&f.__version!==z.version){R7(f,z,k);return}W.bindTexture(J.TEXTURE_3D,f.__webglTexture,J.TEXTURE0+k)}function P0(z,k){let f=$.get(z);if(z.version>0&&f.__version!==z.version){k7(f,z,k);return}W.bindTexture(J.TEXTURE_CUBE_MAP,f.__webglTexture,J.TEXTURE0+k)}let U6={[Z8]:J.REPEAT,[N1]:J.CLAMP_TO_EDGE,[LQ]:J.MIRRORED_REPEAT},a0={[n7]:J.NEAREST,[MQ]:J.NEAREST_MIPMAP_NEAREST,[C9]:J.NEAREST_MIPMAP_LINEAR,[H7]:J.LINEAR,[q1]:J.LINEAR_MIPMAP_NEAREST,[s7]:J.LINEAR_MIPMAP_LINEAR},u0={[ZH]:J.NEVER,[sW]:J.ALWAYS,[KH]:J.LESS,[cW]:J.LEQUAL,[HH]:J.EQUAL,[nW]:J.GEQUAL,[YH]:J.GREATER,[XH]:J.NOTEQUAL};function B6(z,k){if(k.type===A8&&Q.has("OES_texture_float_linear")===!1&&(k.magFilter===H7||k.magFilter===q1||k.magFilter===C9||k.magFilter===s7||k.minFilter===H7||k.minFilter===q1||k.minFilter===C9||k.minFilter===s7))I0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(z,J.TEXTURE_WRAP_S,U6[k.wrapS]),J.texParameteri(z,J.TEXTURE_WRAP_T,U6[k.wrapT]),z===J.TEXTURE_3D||z===J.TEXTURE_2D_ARRAY)J.texParameteri(z,J.TEXTURE_WRAP_R,U6[k.wrapR]);if(J.texParameteri(z,J.TEXTURE_MAG_FILTER,a0[k.magFilter]),J.texParameteri(z,J.TEXTURE_MIN_FILTER,a0[k.minFilter]),k.compareFunction)J.texParameteri(z,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(z,J.TEXTURE_COMPARE_FUNC,u0[k.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===n7)return;if(k.minFilter!==C9&&k.minFilter!==s7)return;if(k.type===A8&&Q.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||$.get(k).__currentAnisotropy){let f=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(z,f.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,Z.getMaxAnisotropy())),$.get(k).__currentAnisotropy=k.anisotropy}}}function $6(z,k){let f=!1;if(z.__webglInit===void 0)z.__webglInit=!0,k.addEventListener("dispose",j),A(k);let e=k.source,r=q.get(e);if(r===void 0)r={},q.set(e,r);let Z0=Q0(k);if(Z0!==z.__cacheKey){if(r[Z0]===void 0)r[Z0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,f=!0;r[Z0].usedTimes++;let E0=r[z.__cacheKey];if(E0!==void 0){if(r[z.__cacheKey].usedTimes--,E0.usedTimes===0)x(k)}z.__cacheKey=Z0,z.__webglTexture=r[Z0].texture}return f}function A6(z,k,f){return Math.floor(Math.floor(z/f)/k)}function S6(z,k,f,e){let Z0=z.updateRanges;if(Z0.length===0)W.texSubImage2D(J.TEXTURE_2D,0,0,0,k.width,k.height,f,e,k.data);else{Z0.sort((S,n)=>S.start-n.start);let E0=0;for(let S=1;S<Z0.length;S++){let n=Z0[E0],u=Z0[S],J0=n.start+n.count,$0=A6(u.start,k.width,4),q0=A6(n.start,k.width,4);if(u.start<=J0+1&&$0===q0&&A6(u.start+u.count-1,k.width,4)===$0)n.count=Math.max(n.count,u.start+u.count-n.start);else++E0,Z0[E0]=u}Z0.length=E0+1;let m=W.getParameter(J.UNPACK_ROW_LENGTH),s=W.getParameter(J.UNPACK_SKIP_PIXELS),Y0=W.getParameter(J.UNPACK_SKIP_ROWS);W.pixelStorei(J.UNPACK_ROW_LENGTH,k.width);for(let S=0,n=Z0.length;S<n;S++){let u=Z0[S],J0=Math.floor(u.start/4),$0=Math.ceil(u.count/4),q0=J0%k.width,S0=Math.floor(J0/k.width),A0=$0,R0=1;W.pixelStorei(J.UNPACK_SKIP_PIXELS,q0),W.pixelStorei(J.UNPACK_SKIP_ROWS,S0),W.texSubImage2D(J.TEXTURE_2D,0,q0,S0,A0,1,f,e,k.data)}z.clearUpdateRanges(),W.pixelStorei(J.UNPACK_ROW_LENGTH,m),W.pixelStorei(J.UNPACK_SKIP_PIXELS,s),W.pixelStorei(J.UNPACK_SKIP_ROWS,Y0)}}function R7(z,k,f){let e=J.TEXTURE_2D;if(k.isDataArrayTexture||k.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(k.isData3DTexture)e=J.TEXTURE_3D;let r=$6(z,k),Z0=k.source;W.bindTexture(e,z.__webglTexture,J.TEXTURE0+f);let E0=$.get(Z0);if(Z0.version!==E0.__version||r===!0){if(W.activeTexture(J.TEXTURE0+f),(typeof ImageBitmap<"u"&&k.image instanceof ImageBitmap)===!1){let R0=n0.getPrimaries(n0.workingColorSpace),v0=k.colorSpace===w9?null:n0.getPrimaries(k.colorSpace),d0=k.colorSpace===w9||R0===v0?J.NONE:J.BROWSER_DEFAULT_WEBGL;W.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),W.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),W.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,d0)}W.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment);let s=D(k.image,!1,Z.maxTextureSize);s=l0(k,s);let Y0=K.convert(k.format,k.colorSpace),S=K.convert(k.type),n=w(k.internalFormat,Y0,S,k.normalized,k.colorSpace,k.isVideoTexture);B6(e,k);let u,J0=k.mipmaps,$0=k.isVideoTexture!==!0,q0=E0.__version===void 0||r===!0,S0=Z0.dataReady,A0=C(k,s);if(k.isDepthTexture){if(n=L(k.format===o8,k.type),q0)if($0)W.texStorage2D(J.TEXTURE_2D,1,n,s.width,s.height);else W.texImage2D(J.TEXTURE_2D,0,n,s.width,s.height,0,Y0,S,null)}else if(k.isDataTexture)if(J0.length>0){if($0&&q0)W.texStorage2D(J.TEXTURE_2D,A0,n,J0[0].width,J0[0].height);for(let R0=0,v0=J0.length;R0<v0;R0++)if(u=J0[R0],$0){if(S0)W.texSubImage2D(J.TEXTURE_2D,R0,0,0,u.width,u.height,Y0,S,u.data)}else W.texImage2D(J.TEXTURE_2D,R0,n,u.width,u.height,0,Y0,S,u.data);k.generateMipmaps=!1}else if($0){if(q0)W.texStorage2D(J.TEXTURE_2D,A0,n,s.width,s.height);if(S0)S6(k,s,Y0,S)}else W.texImage2D(J.TEXTURE_2D,0,n,s.width,s.height,0,Y0,S,s.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){if($0&&q0)W.texStorage3D(J.TEXTURE_2D_ARRAY,A0,n,J0[0].width,J0[0].height,s.depth);for(let R0=0,v0=J0.length;R0<v0;R0++)if(u=J0[R0],k.format!==T8)if(Y0!==null)if($0){if(S0)if(k.layerUpdates.size>0){let d0=P$(u.width,u.height,k.format,k.type);for(let L0 of k.layerUpdates){let N6=u.data.subarray(L0*d0/u.data.BYTES_PER_ELEMENT,(L0+1)*d0/u.data.BYTES_PER_ELEMENT);W.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,L0,u.width,u.height,1,Y0,N6)}}else W.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,0,u.width,u.height,s.depth,Y0,u.data)}else W.compressedTexImage3D(J.TEXTURE_2D_ARRAY,R0,n,u.width,u.height,s.depth,0,u.data,0,0);else I0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if($0){if(S0)W.texSubImage3D(J.TEXTURE_2D_ARRAY,R0,0,0,0,u.width,u.height,s.depth,Y0,S,u.data)}else W.texImage3D(J.TEXTURE_2D_ARRAY,R0,n,u.width,u.height,s.depth,0,Y0,S,u.data);if(k.layerUpdates.size>0)k.clearLayerUpdates()}else{if($0&&q0)W.texStorage2D(J.TEXTURE_2D,A0,n,J0[0].width,J0[0].height);for(let R0=0,v0=J0.length;R0<v0;R0++)if(u=J0[R0],k.format!==T8)if(Y0!==null)if($0){if(S0)W.compressedTexSubImage2D(J.TEXTURE_2D,R0,0,0,u.width,u.height,Y0,u.data)}else W.compressedTexImage2D(J.TEXTURE_2D,R0,n,u.width,u.height,0,u.data);else I0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if($0){if(S0)W.texSubImage2D(J.TEXTURE_2D,R0,0,0,u.width,u.height,Y0,S,u.data)}else W.texImage2D(J.TEXTURE_2D,R0,n,u.width,u.height,0,Y0,S,u.data)}else if(k.isDataArrayTexture)if($0){if(q0)W.texStorage3D(J.TEXTURE_2D_ARRAY,A0,n,s.width,s.height,s.depth);if(S0)if(k.layerUpdates.size>0){let R0=P$(s.width,s.height,k.format,k.type);for(let v0 of k.layerUpdates){let d0=s.data.subarray(v0*R0/s.data.BYTES_PER_ELEMENT,(v0+1)*R0/s.data.BYTES_PER_ELEMENT);W.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,v0,s.width,s.height,1,Y0,S,d0)}k.clearLayerUpdates()}else W.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,Y0,S,s.data)}else W.texImage3D(J.TEXTURE_2D_ARRAY,0,n,s.width,s.height,s.depth,0,Y0,S,s.data);else if(k.isData3DTexture)if($0){if(q0)W.texStorage3D(J.TEXTURE_3D,A0,n,s.width,s.height,s.depth);if(S0)W.texSubImage3D(J.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,Y0,S,s.data)}else W.texImage3D(J.TEXTURE_3D,0,n,s.width,s.height,s.depth,0,Y0,S,s.data);else if(k.isFramebufferTexture){if(q0)if($0)W.texStorage2D(J.TEXTURE_2D,A0,n,s.width,s.height);else{let{width:R0,height:v0}=s;for(let d0=0;d0<A0;d0++)W.texImage2D(J.TEXTURE_2D,d0,n,R0,v0,0,Y0,S,null),R0>>=1,v0>>=1}}else if(k.isHTMLTexture){if("texElementImage2D"in J){let R0=J.canvas;if(!R0.hasAttribute("layoutsubtree"))R0.setAttribute("layoutsubtree","true");if(s.parentNode!==R0){R0.appendChild(s),N.add(k),R0.onpaint=(v0)=>{let d0=v0.changedElements;for(let L0 of N)if(d0.includes(L0.image))L0.needsUpdate=!0},R0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,s);else{let{RGBA:d0,RGBA:L0,UNSIGNED_BYTE:N6}=J;J.texElementImage2D(J.TEXTURE_2D,0,d0,L0,N6,s)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(J0.length>0){if($0&&q0){let R0=J7(J0[0]);W.texStorage2D(J.TEXTURE_2D,A0,n,R0.width,R0.height)}for(let R0=0,v0=J0.length;R0<v0;R0++)if(u=J0[R0],$0){if(S0)W.texSubImage2D(J.TEXTURE_2D,R0,0,0,Y0,S,u)}else W.texImage2D(J.TEXTURE_2D,R0,n,Y0,S,u);k.generateMipmaps=!1}else if($0){if(q0){let R0=J7(s);W.texStorage2D(J.TEXTURE_2D,A0,n,R0.width,R0.height)}if(S0)W.texSubImage2D(J.TEXTURE_2D,0,0,0,Y0,S,s)}else W.texImage2D(J.TEXTURE_2D,0,n,Y0,S,s);if(B(k)&&k.mipmapsAutoUpdate===!0)V(e);if(E0.__version=Z0.version,k.onUpdate)k.onUpdate(k)}z.__version=k.version}function k7(z,k,f){if(k.image.length!==6)return;let e=$6(z,k),r=k.source;W.bindTexture(J.TEXTURE_CUBE_MAP,z.__webglTexture,J.TEXTURE0+f);let Z0=$.get(r);if(r.version!==Z0.__version||e===!0){W.activeTexture(J.TEXTURE0+f);let E0=n0.getPrimaries(n0.workingColorSpace),m=k.colorSpace===w9?null:n0.getPrimaries(k.colorSpace),s=k.colorSpace===w9||E0===m?J.NONE:J.BROWSER_DEFAULT_WEBGL;W.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,k.flipY),W.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),W.pixelStorei(J.UNPACK_ALIGNMENT,k.unpackAlignment),W.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let Y0=k.isCompressedTexture||k.image[0].isCompressedTexture,S=k.image[0]&&k.image[0].isDataTexture,n=[];for(let L0=0;L0<6;L0++){if(!Y0&&!S)n[L0]=D(k.image[L0],!0,Z.maxCubemapSize);else n[L0]=S?k.image[L0].image:k.image[L0];n[L0]=l0(k,n[L0])}let u=n[0],J0=K.convert(k.format,k.colorSpace),$0=K.convert(k.type),q0=w(k.internalFormat,J0,$0,k.normalized,k.colorSpace),S0=k.isVideoTexture!==!0,A0=Z0.__version===void 0||e===!0,R0=r.dataReady,v0=C(k,u);B6(J.TEXTURE_CUBE_MAP,k);let d0;if(k.isDepthTexture){if(q0=L(k.format===o8,k.type),A0)if(S0)W.texStorage2D(J.TEXTURE_CUBE_MAP,1,q0,u.width,u.height);else for(let L0=0;L0<6;L0++)W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,q0,u.width,u.height,0,J0,$0,null)}else if(Y0){if(S0&&A0)W.texStorage2D(J.TEXTURE_CUBE_MAP,v0,q0,u.width,u.height);for(let L0=0;L0<6;L0++){d0=n[L0].mipmaps;for(let N6=0;N6<d0.length;N6++){let l6=d0[N6];if(k.format!==T8)if(J0!==null)if(S0){if(R0)W.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,N6,0,0,l6.width,l6.height,J0,l6.data)}else W.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,N6,q0,l6.width,l6.height,0,l6.data);else I0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(S0){if(R0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,N6,0,0,l6.width,l6.height,J0,$0,l6.data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,N6,q0,l6.width,l6.height,0,J0,$0,l6.data)}}}else{if(d0=k.mipmaps,S0&&A0){if(d0.length>0)v0++;let L0=J7(n[0]);W.texStorage2D(J.TEXTURE_CUBE_MAP,v0,q0,L0.width,L0.height)}for(let L0=0;L0<6;L0++)if(S){if(S0){if(R0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,0,0,n[L0].width,n[L0].height,J0,$0,n[L0].data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,q0,n[L0].width,n[L0].height,0,J0,$0,n[L0].data);for(let N6=0;N6<d0.length;N6++){let D8=d0[N6].image[L0].image;if(S0){if(R0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,N6+1,0,0,D8.width,D8.height,J0,$0,D8.data)}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,N6+1,q0,D8.width,D8.height,0,J0,$0,D8.data)}}else{if(S0){if(R0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,0,0,J0,$0,n[L0])}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,q0,J0,$0,n[L0]);for(let N6=0;N6<d0.length;N6++){let l6=d0[N6];if(S0){if(R0)W.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,N6+1,0,0,J0,$0,l6.image[L0])}else W.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,N6+1,q0,J0,$0,l6.image[L0])}}}if(B(k)&&k.mipmapsAutoUpdate===!0)V(J.TEXTURE_CUBE_MAP);if(Z0.__version=r.version,k.onUpdate)k.onUpdate(k)}z.__version=k.version}function j6(z,k,f,e,r,Z0){let E0=K.convert(f.format,f.colorSpace),m=K.convert(f.type),s=w(f.internalFormat,E0,m,f.normalized,f.colorSpace),Y0=$.get(k),S=$.get(f);if(S.__renderTarget=k,!Y0.__hasExternalTextures){let n=Math.max(1,k.width>>Z0),u=Math.max(1,k.height>>Z0);if(r===J.TEXTURE_3D||r===J.TEXTURE_2D_ARRAY)W.texImage3D(r,Z0,s,n,u,k.depth,0,E0,m,null);else W.texImage2D(r,Z0,s,n,u,0,E0,m,null)}if(W.bindFramebuffer(J.FRAMEBUFFER,z),D6(k))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,r,S.__webglTexture,0,F0(k));else if(r===J.TEXTURE_2D||r>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&r<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,r,S.__webglTexture,Z0);W.bindFramebuffer(J.FRAMEBUFFER,null)}function e6(z,k,f){if(J.bindRenderbuffer(J.RENDERBUFFER,z),k.depthBuffer){let e=k.depthTexture,r=e&&e.isDepthTexture?e.type:null,Z0=L(k.stencilBuffer,r),E0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(D6(k))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,F0(k),Z0,k.width,k.height);else if(f)J.renderbufferStorageMultisample(J.RENDERBUFFER,F0(k),Z0,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,Z0,k.width,k.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,E0,J.RENDERBUFFER,z)}else{let e=k.textures;for(let r=0;r<e.length;r++){let Z0=e[r],E0=K.convert(Z0.format,Z0.colorSpace),m=K.convert(Z0.type),s=w(Z0.internalFormat,E0,m,Z0.normalized,Z0.colorSpace);if(D6(k))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,F0(k),s,k.width,k.height);else if(f)J.renderbufferStorageMultisample(J.RENDERBUFFER,F0(k),s,k.width,k.height);else J.renderbufferStorage(J.RENDERBUFFER,s,k.width,k.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function L7(z,k,f){let e=k.isWebGLCubeRenderTarget===!0;if(W.bindFramebuffer(J.FRAMEBUFFER,z),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let r=$.get(k.depthTexture);r.__renderTarget=k;let Z0=e?k.depthTexture.image[0]:k.depthTexture.image;if(!r.__webglTexture||Z0.width!==k.width||Z0.height!==k.height)Z0.width=k.width,Z0.height=k.height,k.depthTexture.needsUpdate=!0;if(e)P0(k.depthTexture,0);else C0(k.depthTexture,0);let E0=r.__webglTexture,m=F0(k),s=e?J.TEXTURE_CUBE_MAP_POSITIVE_X+f:J.TEXTURE_2D,Y0=k.depthTexture.format===o8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(k.depthTexture.format===F1)if(D6(k))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Y0,s,E0,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,Y0,s,E0,0);else if(k.depthTexture.format===o8)if(D6(k))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Y0,s,E0,0,m);else J.framebufferTexture2D(J.FRAMEBUFFER,Y0,s,E0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function M7(z){let k=$.get(z),f=z.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==z.depthTexture){let e=z.depthTexture;if(k.__depthDisposeCallback)k.__depthDisposeCallback();if(e){let r=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,e.removeEventListener("dispose",r)};e.addEventListener("dispose",r),k.__depthDisposeCallback=r}k.__boundDepthTexture=e}if(z.depthTexture&&!k.__autoAllocateDepthBuffer)if(f)for(let e=0;e<6;e++)L7(k.__webglFramebuffer[e],z,e);else if(z.texture.mipmaps.length>0)L7(k.__webglFramebuffer[0],z,0);else L7(k.__webglFramebuffer,z,0);else if(f){k.__webglDepthbuffer=[];for(let e=0;e<6;e++)if(W.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[e]),k.__webglDepthbuffer[e]===void 0)k.__webglDepthbuffer[e]=J.createRenderbuffer(),e6(k.__webglDepthbuffer[e],z,!1);else{let r=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=k.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,Z0)}}else{if(z.texture.mipmaps.length>0)W.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer[0]);else W.bindFramebuffer(J.FRAMEBUFFER,k.__webglFramebuffer);if(k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=J.createRenderbuffer(),e6(k.__webglDepthbuffer,z,!1);else{let r=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=k.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,Z0)}}W.bindFramebuffer(J.FRAMEBUFFER,null)}function p7(z,k,f){let e=$.get(z);if(k!==void 0)j6(e.__webglFramebuffer,z,z.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(f!==void 0)M7(z)}function y(z){let k=z.texture,f=$.get(z),e=$.get(k);z.addEventListener("dispose",p),A(z);let r=z.textures,Z0=z.isWebGLCubeRenderTarget===!0,E0=r.length>1;if(!E0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=k.version,H.memory.textures++}if(Z0){f.__webglFramebuffer=[];for(let m=0;m<6;m++)if(k.mipmaps.length>0){f.__webglFramebuffer[m]=[];for(let s=0;s<k.mipmaps.length;s++)f.__webglFramebuffer[m][s]=J.createFramebuffer()}else f.__webglFramebuffer[m]=J.createFramebuffer()}else{if(k.mipmaps.length>0){f.__webglFramebuffer=[];for(let m=0;m<k.mipmaps.length;m++)f.__webglFramebuffer[m]=J.createFramebuffer()}else f.__webglFramebuffer=J.createFramebuffer();if(E0)for(let m=0,s=r.length;m<s;m++){let Y0=$.get(r[m]);if(Y0.__webglTexture===void 0)Y0.__webglTexture=J.createTexture(),H.memory.textures++}if(z.samples>0&&D6(z)===!1){f.__webglMultisampledFramebuffer=J.createFramebuffer(),f.__webglColorRenderbuffer=[],W.bindFramebuffer(J.FRAMEBUFFER,f.__webglMultisampledFramebuffer);for(let m=0;m<r.length;m++){let s=r[m];f.__webglColorRenderbuffer[m]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,f.__webglColorRenderbuffer[m]);let Y0=K.convert(s.format,s.colorSpace),S=K.convert(s.type),n=w(s.internalFormat,Y0,S,s.normalized,s.colorSpace,z.isXRRenderTarget===!0),u=F0(z);J.renderbufferStorageMultisample(J.RENDERBUFFER,u,n,z.width,z.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+m,J.RENDERBUFFER,f.__webglColorRenderbuffer[m])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),z.depthBuffer)f.__webglDepthRenderbuffer=J.createRenderbuffer(),e6(f.__webglDepthRenderbuffer,z,!0);W.bindFramebuffer(J.FRAMEBUFFER,null)}}if(Z0){W.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),B6(J.TEXTURE_CUBE_MAP,k);for(let m=0;m<6;m++)if(k.mipmaps.length>0)for(let s=0;s<k.mipmaps.length;s++)j6(f.__webglFramebuffer[m][s],z,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+m,s);else j6(f.__webglFramebuffer[m],z,k,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+m,0);if(B(k))V(J.TEXTURE_CUBE_MAP);else if(k.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,k.mipmaps.length-1);W.unbindTexture()}else if(E0){for(let m=0,s=r.length;m<s;m++){let Y0=r[m],S=$.get(Y0),n=J.TEXTURE_2D;if(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)n=z.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(W.bindTexture(n,S.__webglTexture),B6(n,Y0),j6(f.__webglFramebuffer,z,Y0,J.COLOR_ATTACHMENT0+m,n,0),B(Y0))V(n)}W.unbindTexture()}else{let m=J.TEXTURE_2D;if(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)m=z.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(W.bindTexture(m,e.__webglTexture),B6(m,k),k.mipmaps.length>0)for(let s=0;s<k.mipmaps.length;s++)j6(f.__webglFramebuffer[s],z,k,J.COLOR_ATTACHMENT0,m,s);else j6(f.__webglFramebuffer,z,k,J.COLOR_ATTACHMENT0,m,0);if(B(k))V(m);else if(k.mipmaps.length>0)J.texParameteri(m,J.TEXTURE_MAX_LEVEL,k.mipmaps.length-1);W.unbindTexture()}if(z.depthBuffer)M7(z)}function l7(z){let k=z.textures;for(let f=0,e=k.length;f<e;f++){let r=k[f];if(B(r)&&r.mipmapsAutoUpdate===!0){let Z0=P(z),E0=$.get(r).__webglTexture;W.bindTexture(Z0,E0),V(Z0),W.unbindTexture()}}}let E6=[];function p6(z){if(z.samples>0){if(D6(z)===!1){let{textures:k,width:f,height:e}=z,r=J.COLOR_BUFFER_BIT,Z0=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,E0=$.get(z),m=k.length>1;if(m)for(let Y0=0;Y0<k.length;Y0++)W.bindFramebuffer(J.FRAMEBUFFER,E0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Y0,J.RENDERBUFFER,null),W.bindFramebuffer(J.FRAMEBUFFER,E0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+Y0,J.TEXTURE_2D,null,0);if(W.bindFramebuffer(J.READ_FRAMEBUFFER,E0.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0)W.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglFramebuffer[0]);else W.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglFramebuffer);for(let Y0=0;Y0<k.length;Y0++){if(z.resolveDepthBuffer){if(z.depthBuffer)r|=J.DEPTH_BUFFER_BIT;if(z.stencilBuffer&&z.resolveStencilBuffer)r|=J.STENCIL_BUFFER_BIT}if(m){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,E0.__webglColorRenderbuffer[Y0]);let S=$.get(k[Y0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,S,0)}if(J.blitFramebuffer(0,0,f,e,0,0,f,e,r,J.NEAREST),X===!0){if(E6.length=0,E6.push(J.COLOR_ATTACHMENT0+Y0),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1)E6.push(Z0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,E6)}}if(W.bindFramebuffer(J.READ_FRAMEBUFFER,null),W.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),m)for(let Y0=0;Y0<k.length;Y0++){W.bindFramebuffer(J.FRAMEBUFFER,E0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Y0,J.RENDERBUFFER,E0.__webglColorRenderbuffer[Y0]);let S=$.get(k[Y0]).__webglTexture;W.bindFramebuffer(J.FRAMEBUFFER,E0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+Y0,J.TEXTURE_2D,S,0)}W.bindFramebuffer(J.DRAW_FRAMEBUFFER,E0.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&X){let k=z.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[k])}}}function F0(z){return Math.min(Z.maxSamples,z.samples)}function D6(z){let k=$.get(z);return z.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function h0(z){let k=H.render.frame;if(G.get(z)!==k)G.set(z,k),z.update()}function l0(z,k){let{colorSpace:f,format:e,type:r}=z;if(z.isCompressedTexture===!0||z.isVideoTexture===!0)return k;if(f!==z7&&f!==w9)if(n0.getTransfer(f)===L6){if(e!==T8||r!==i7)I0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else x0("WebGLTextures: Unsupported texture color space:",f);return k}function J7(z){if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement)U.width=z.naturalWidth||z.width,U.height=z.naturalHeight||z.height;else if(typeof VideoFrame<"u"&&z instanceof VideoFrame)U.width=z.displayWidth,U.height=z.displayHeight;else U.width=z.width,U.height=z.height;return U}this.allocateTextureUnit=i,this.resetTextureUnits=t,this.getTextureUnits=W0,this.setTextureUnits=z0,this.setTexture2D=C0,this.setTexture2DArray=y0,this.setTexture3D=f0,this.setTextureCube=P0,this.rebindTextures=p7,this.setupRenderTarget=y,this.updateRenderTargetMipmap=l7,this.updateMultisampleRenderTarget=p6,this.setupDepthRenderbuffer=M7,this.setupFrameBufferTexture=j6,this.useMultisampledRTT=D6,this.dispose=c}function SF(J,Q){function W($,Z=w9){let K,H=n0.getTransfer(Z);if($===i7)return J.UNSIGNED_BYTE;if($===HW)return J.UNSIGNED_SHORT_4_4_4_4;if($===YW)return J.UNSIGNED_SHORT_5_5_5_1;if($===tK)return J.UNSIGNED_INT_5_9_9_9_REV;if($===eK)return J.UNSIGNED_INT_10F_11F_11F_REV;if($===aK)return J.BYTE;if($===rK)return J.SHORT;if($===ZJ)return J.UNSIGNED_SHORT;if($===KW)return J.INT;if($===i8)return J.UNSIGNED_INT;if($===A8)return J.FLOAT;if($===K8)return J.HALF_FLOAT;if($===JH)return J.ALPHA;if($===QH)return J.RGB;if($===T8)return J.RGBA;if($===F1)return J.DEPTH_COMPONENT;if($===o8)return J.DEPTH_STENCIL;if($===WH)return J.RED;if($===XW)return J.RED_INTEGER;if($===z9)return J.RG;if($===UW)return J.RG_INTEGER;if($===GW)return J.RGBA_INTEGER;if($===DQ||$===VQ||$===BQ||$===kQ)if(H===L6)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if($===DQ)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===VQ)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===BQ)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===kQ)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if($===DQ)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===VQ)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===BQ)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===kQ)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===EW||$===NW||$===qW||$===FW)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if($===EW)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===NW)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===qW)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===FW)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===OW||$===RW||$===LW||$===MW||$===DW||$===_Q||$===VW)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if($===OW||$===RW)return H===L6?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if($===LW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if($===MW)return K.COMPRESSED_R11_EAC;if($===DW)return K.COMPRESSED_SIGNED_R11_EAC;if($===_Q)return K.COMPRESSED_RG11_EAC;if($===VW)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if($===BW||$===kW||$===_W||$===CW||$===PW||$===zW||$===wW||$===IW||$===AW||$===TW||$===SW||$===jW||$===vW||$===yW)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if($===BW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===kW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===_W)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===CW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===PW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===zW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===wW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===IW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===AW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===TW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===SW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===jW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===vW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===yW)return H===L6?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===fW||$===hW||$===bW)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if($===fW)return H===L6?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===hW)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===bW)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===xW||$===gW||$===CQ||$===pW)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if($===xW)return K.COMPRESSED_RED_RGTC1_EXT;if($===gW)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===CQ)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===pW)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===P9)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:W}}var jF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vF=`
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

}`;class EY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let W=new gQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=W}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,W=new U7({vertexShader:jF,fragmentShader:vF,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new h6(new o6(20,20),W)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NY extends H8{constructor(J,Q){super();let W=this,$=null,Z=1,K=null,H="local-floor",Y=1,X=null,U=null,G=null,N=null,E=null,q=null,O=typeof XRWebGLBinding<"u",M=new EY,R={},F=Q.getContextAttributes(),D=null,B=null,V=[],P=[],w=new U0,L=null,C=null,A=new T6;A.viewport=new F6;let g=new T6;g.viewport=new F6;let j=[A,g],p=new V$,o=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(i){let Q0=V[i];if(Q0===void 0)Q0=new YJ,V[i]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(i){let Q0=V[i];if(Q0===void 0)Q0=new YJ,V[i]=Q0;return Q0.getGripSpace()},this.getHand=function(i){let Q0=V[i];if(Q0===void 0)Q0=new YJ,V[i]=Q0;return Q0.getHandSpace()};function c(i){let Q0=P.indexOf(i.inputSource);if(Q0===-1)return;let C0=V[Q0];if(C0!==void 0)C0.update(i.inputSource,i.frame,X||K),C0.dispatchEvent({type:i.type,data:i.inputSource})}function a(){$.removeEventListener("select",c),$.removeEventListener("selectstart",c),$.removeEventListener("selectend",c),$.removeEventListener("squeeze",c),$.removeEventListener("squeezestart",c),$.removeEventListener("squeezeend",c),$.removeEventListener("end",a),$.removeEventListener("inputsourceschange",x);for(let i=0;i<V.length;i++){let Q0=P[i];if(Q0===null)continue;P[i]=null,V[i].disconnect(Q0)}o=null,T=null,M.reset();for(let i in R)delete R[i];if(J.setRenderTarget(D),E=null,N=null,G=null,$=null,B=null,z0.stop(),W.isPresenting=!1,J.setPixelRatio(L),J.setSize(w.width,w.height,!1),C!==null){let i=C.camera;i.fov=C.fov,i.zoom=C.zoom,i.updateProjectionMatrix(),C=null}W.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(i){if(Z=i,W.isPresenting===!0)I0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(i){if(H=i,W.isPresenting===!0)I0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(i){X=i},this.getBaseLayer=function(){return N!==null?N:E},this.getBinding=function(){if(G===null&&O)G=new XRWebGLBinding($,Q);return G},this.getFrame=function(){return q},this.getSession=function(){return $},this.setSession=async function(i){if($=i,$!==null){if(D=J.getRenderTarget(),$.addEventListener("select",c),$.addEventListener("selectstart",c),$.addEventListener("selectend",c),$.addEventListener("squeeze",c),$.addEventListener("squeezestart",c),$.addEventListener("squeezeend",c),$.addEventListener("end",a),$.addEventListener("inputsourceschange",x),F.xrCompatible!==!0)await Q.makeXRCompatible();if(L=J.getPixelRatio(),J.getSize(w),!(O&&("createProjectionLayer"in XRWebGLBinding.prototype))){let C0={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:Z};E=new XRWebGLLayer($,Q,C0),$.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),B=new Y7(E.framebufferWidth,E.framebufferHeight,{format:T8,type:i7,colorSpace:J.outputColorSpace,stencilBuffer:F.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}else{let C0=null,y0=null,f0=null;if(F.depth)f0=F.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,C0=F.stencil?o8:F1,y0=F.stencil?P9:i8;let P0={colorFormat:Q.RGBA8,depthFormat:f0,scaleFactor:Z};G=this.getBinding(),N=G.createProjectionLayer(P0),$.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),B=new Y7(N.textureWidth,N.textureHeight,{format:T8,type:i7,depthTexture:new a8(N.textureWidth,N.textureHeight,y0,void 0,void 0,void 0,void 0,void 0,void 0,C0),stencilBuffer:F.stencil,colorSpace:J.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(Y),X=null,K=await $.requestReferenceSpace(H),z0.setContext($),z0.start(),W.isPresenting=!0,W.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function x(i){for(let Q0=0;Q0<i.removed.length;Q0++){let C0=i.removed[Q0],y0=P.indexOf(C0);if(y0>=0)P[y0]=null,V[y0].disconnect(C0)}for(let Q0=0;Q0<i.added.length;Q0++){let C0=i.added[Q0],y0=P.indexOf(C0);if(y0===-1){for(let P0=0;P0<V.length;P0++)if(P0>=P.length){P.push(C0),y0=P0;break}else if(P[P0]===null){P[P0]=C0,y0=P0;break}if(y0===-1)break}let f0=V[y0];if(f0)f0.connect(C0)}}function H0(i,Q0){if(Q0===null)i.matrixWorld.copy(i.matrix);else i.matrixWorld.multiplyMatrices(Q0.matrixWorld,i.matrix);i.matrixWorldInverse.copy(i.matrixWorld).invert()}this.updateCamera=function(i){if($===null)return;let{near:Q0,far:C0}=i;if(M.texture!==null){if(M.depthNear>0)Q0=M.depthNear;if(M.depthFar>0)C0=M.depthFar}if(p.near=g.near=A.near=Q0,p.far=g.far=A.far=C0,o!==p.near||T!==p.far)$.updateRenderState({depthNear:p.near,depthFar:p.far}),o=p.near,T=p.far;p.layers.mask=i.layers.mask|6,A.layers.mask=p.layers.mask&-5,g.layers.mask=p.layers.mask&-3;let y0=i.parent,f0=p.cameras;H0(p,y0);for(let P0=0;P0<f0.length;P0++)H0(f0[P0],y0);if(p.projectionMatrix.copy(A.projectionMatrix),p.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&i.isPerspectiveCamera)C={camera:i,fov:i.fov,zoom:i.zoom};d(i,p,y0)};function d(i,Q0,C0){if(C0===null)i.matrix.copy(Q0.matrixWorld);else i.matrix.copy(C0.matrixWorld),i.matrix.invert(),i.matrix.multiply(Q0.matrixWorld);if(i.matrix.decompose(i.position,i.quaternion,i.scale),i.updateMatrixWorld(!0),i.projectionMatrix.copy(Q0.projectionMatrix),i.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),i.isPerspectiveCamera)i.fov=D9*2*Math.atan(1/i.projectionMatrix.elements[5]),i.zoom=1}this.getCamera=function(){return p},this.getFoveation=function(){if(N===null&&E===null)return;return Y},this.setFoveation=function(i){if(Y=i,N!==null)N.fixedFoveation=i;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=i},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(p)},this.getCameraTexture=function(i){return R[i]};let t=null;function W0(i,Q0){if(U=Q0.getViewerPose(X||K),q=Q0,U!==null){let C0=U.views;if(E!==null)J.setRenderTargetFramebuffer(B,E.framebuffer),J.setRenderTarget(B);let y0=!1;if(C0.length!==p.cameras.length)p.cameras.length=0,y0=!0;for(let a0=0;a0<C0.length;a0++){let u0=C0[a0],B6=null;if(E!==null)B6=E.getViewport(u0);else{let A6=G.getViewSubImage(N,u0);if(B6=A6.viewport,a0===0)J.setRenderTargetTextures(B,A6.colorTexture,A6.depthStencilTexture),J.setRenderTarget(B)}let $6=j[a0];if($6===void 0)$6=new T6,$6.layers.enable(a0),$6.viewport=new F6,j[a0]=$6;if($6.matrix.fromArray(u0.transform.matrix),$6.matrix.decompose($6.position,$6.quaternion,$6.scale),$6.projectionMatrix.fromArray(u0.projectionMatrix),$6.projectionMatrixInverse.copy($6.projectionMatrix).invert(),$6.viewport.set(B6.x,B6.y,B6.width,B6.height),a0===0)p.matrix.copy($6.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale);if(y0===!0)p.cameras.push($6)}let f0=$.enabledFeatures;if(f0&&f0.includes("depth-sensing")&&$.depthUsage=="gpu-optimized"&&O){G=W.getBinding();let a0=G.getDepthInformation(C0[0]);if(a0&&a0.isValid&&a0.texture)M.init(a0,$.renderState)}if(f0&&f0.includes("camera-access")&&O){J.state.unbindTexture(),G=W.getBinding();for(let a0=0;a0<C0.length;a0++){let u0=C0[a0].camera;if(u0){let B6=R[u0];if(!B6)B6=new gQ,R[u0]=B6;let $6=G.getCameraImage(u0);B6.sourceTexture=$6}}}}for(let C0=0;C0<V.length;C0++){let y0=P[C0],f0=V[C0];if(y0!==null&&f0!==void 0)f0.update(y0,Q0,X||K)}if(t)t(i,Q0);if(Q0.detectedPlanes)W.dispatchEvent({type:"planesdetected",data:Q0});q=null}let z0=new aH;z0.setAnimationLoop(W0),this.setAnimationLoop=function(i){t=i},this.dispose=function(){}}}var yF=new g0,qY=new p0;qY.set(-1,0,0,0,1,0,0,0,1);function fF(J,Q){function W(R,F){if(R.matrixAutoUpdate===!0)R.updateMatrix();F.value.copy(R.matrix)}function $(R,F){if(F.color.getRGB(R.fogColor.value,G$(J)),F.isFog)R.fogNear.value=F.near,R.fogFar.value=F.far;else if(F.isFogExp2)R.fogDensity.value=F.density}function Z(R,F,D,B,V){if(F.isNodeMaterial)F.uniformsNeedUpdate=!1;else if(F.isMeshBasicMaterial)K(R,F);else if(F.isMeshLambertMaterial){if(K(R,F),F.envMap)R.envMapIntensity.value=F.envMapIntensity}else if(F.isMeshToonMaterial)K(R,F),N(R,F);else if(F.isMeshPhongMaterial){if(K(R,F),G(R,F),F.envMap)R.envMapIntensity.value=F.envMapIntensity}else if(F.isMeshStandardMaterial){if(K(R,F),E(R,F),F.isMeshPhysicalMaterial)q(R,F,V)}else if(F.isMeshMatcapMaterial)K(R,F),O(R,F);else if(F.isMeshDepthMaterial)K(R,F);else if(F.isMeshDistanceMaterial)K(R,F),M(R,F);else if(F.isMeshNormalMaterial)K(R,F);else if(F.isLineBasicMaterial){if(H(R,F),F.isLineDashedMaterial)Y(R,F)}else if(F.isPointsMaterial)X(R,F,D,B);else if(F.isSpriteMaterial)U(R,F);else if(F.isShadowMaterial)R.color.value.copy(F.color),R.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function K(R,F){if(R.opacity.value=F.opacity,F.color)R.diffuse.value.copy(F.color);if(F.emissive)R.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)R.map.value=F.map,W(F.map,R.mapTransform);if(F.alphaMap)R.alphaMap.value=F.alphaMap,W(F.alphaMap,R.alphaMapTransform);if(F.bumpMap){if(R.bumpMap.value=F.bumpMap,W(F.bumpMap,R.bumpMapTransform),R.bumpScale.value=F.bumpScale,F.side===K7)R.bumpScale.value*=-1}if(F.normalMap){if(R.normalMap.value=F.normalMap,W(F.normalMap,R.normalMapTransform),R.normalScale.value.copy(F.normalScale),F.side===K7)R.normalScale.value.negate()}if(F.displacementMap)R.displacementMap.value=F.displacementMap,W(F.displacementMap,R.displacementMapTransform),R.displacementScale.value=F.displacementScale,R.displacementBias.value=F.displacementBias;if(F.emissiveMap)R.emissiveMap.value=F.emissiveMap,W(F.emissiveMap,R.emissiveMapTransform);if(F.specularMap)R.specularMap.value=F.specularMap,W(F.specularMap,R.specularMapTransform);if(F.alphaTest>0)R.alphaTest.value=F.alphaTest;let D=Q.get(F),B=D.envMap,V=D.envMapRotation;if(B){if(R.envMap.value=B,R.envMapRotation.value.setFromMatrix4(yF.makeRotationFromEuler(V)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)R.envMapRotation.value.premultiply(qY);R.reflectivity.value=F.reflectivity,R.ior.value=F.ior,R.refractionRatio.value=F.refractionRatio}if(F.lightMap)R.lightMap.value=F.lightMap,R.lightMapIntensity.value=F.lightMapIntensity,W(F.lightMap,R.lightMapTransform);if(F.aoMap)R.aoMap.value=F.aoMap,R.aoMapIntensity.value=F.aoMapIntensity,W(F.aoMap,R.aoMapTransform)}function H(R,F){if(R.diffuse.value.copy(F.color),R.opacity.value=F.opacity,F.map)R.map.value=F.map,W(F.map,R.mapTransform)}function Y(R,F){R.dashSize.value=F.dashSize,R.totalSize.value=F.dashSize+F.gapSize,R.scale.value=F.scale}function X(R,F,D,B){if(R.diffuse.value.copy(F.color),R.opacity.value=F.opacity,R.size.value=F.size*D,R.scale.value=B*0.5,F.map)R.map.value=F.map,W(F.map,R.uvTransform);if(F.alphaMap)R.alphaMap.value=F.alphaMap,W(F.alphaMap,R.alphaMapTransform);if(F.alphaTest>0)R.alphaTest.value=F.alphaTest}function U(R,F){if(R.diffuse.value.copy(F.color),R.opacity.value=F.opacity,R.rotation.value=F.rotation,F.map)R.map.value=F.map,W(F.map,R.mapTransform);if(F.alphaMap)R.alphaMap.value=F.alphaMap,W(F.alphaMap,R.alphaMapTransform);if(F.alphaTest>0)R.alphaTest.value=F.alphaTest}function G(R,F){R.specular.value.copy(F.specular),R.shininess.value=Math.max(F.shininess,0.0001)}function N(R,F){if(F.gradientMap)R.gradientMap.value=F.gradientMap}function E(R,F){if(R.metalness.value=F.metalness,F.metalnessMap)R.metalnessMap.value=F.metalnessMap,W(F.metalnessMap,R.metalnessMapTransform);if(R.roughness.value=F.roughness,F.roughnessMap)R.roughnessMap.value=F.roughnessMap,W(F.roughnessMap,R.roughnessMapTransform);if(F.envMap)R.envMapIntensity.value=F.envMapIntensity}function q(R,F,D){if(R.ior.value=F.ior,F.diffuseRoughness>0){if(R.diffuseRoughness.value=F.diffuseRoughness,F.diffuseRoughnessMap)R.diffuseRoughnessMap.value=F.diffuseRoughnessMap,W(F.diffuseRoughnessMap,R.diffuseRoughnessMapTransform)}if(F.sheen>0){if(R.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),R.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)R.sheenColorMap.value=F.sheenColorMap,W(F.sheenColorMap,R.sheenColorMapTransform);if(F.sheenRoughnessMap)R.sheenRoughnessMap.value=F.sheenRoughnessMap,W(F.sheenRoughnessMap,R.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(R.clearcoat.value=F.clearcoat,R.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)R.clearcoatMap.value=F.clearcoatMap,W(F.clearcoatMap,R.clearcoatMapTransform);if(F.clearcoatRoughnessMap)R.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,W(F.clearcoatRoughnessMap,R.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(R.clearcoatNormalMap.value=F.clearcoatNormalMap,W(F.clearcoatNormalMap,R.clearcoatNormalMapTransform),R.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===K7)R.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)R.dispersion.value=F.dispersion;if(F.retroreflectivity>0)R.retroreflectivity.value=F.retroreflectivity;if(F.iridescence>0){if(R.iridescence.value=F.iridescence,R.iridescenceIOR.value=F.iridescenceIOR,R.iridescenceThicknessMinimum.value=F.iridescenceThicknessMinimum,R.iridescenceThicknessMaximum.value=F.iridescenceThicknessMaximum,F.iridescenceMap)R.iridescenceMap.value=F.iridescenceMap,W(F.iridescenceMap,R.iridescenceMapTransform);if(F.iridescenceThicknessMap)R.iridescenceThicknessMap.value=F.iridescenceThicknessMap,W(F.iridescenceThicknessMap,R.iridescenceThicknessMapTransform)}if(F.transmission>0){if(R.transmission.value=F.transmission,R.transmissionSamplerMap.value=D.texture,R.transmissionSamplerSize.value.set(D.width,D.height),F.transmissionMap)R.transmissionMap.value=F.transmissionMap,W(F.transmissionMap,R.transmissionMapTransform);if(R.thickness.value=F.thickness,F.thicknessMap)R.thicknessMap.value=F.thicknessMap,W(F.thicknessMap,R.thicknessMapTransform);R.attenuationDistance.value=F.attenuationDistance,R.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(R.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)R.anisotropyMap.value=F.anisotropyMap,W(F.anisotropyMap,R.anisotropyMapTransform)}if(R.specularIntensity.value=F.specularIntensity,R.specularColor.value.copy(F.specularColor),F.specularColorMap)R.specularColorMap.value=F.specularColorMap,W(F.specularColorMap,R.specularColorMapTransform);if(F.specularIntensityMap)R.specularIntensityMap.value=F.specularIntensityMap,W(F.specularIntensityMap,R.specularIntensityMapTransform)}function O(R,F){if(F.matcap)R.matcap.value=F.matcap}function M(R,F){let D=Q.get(F).light;R.referencePosition.value.setFromMatrixPosition(D.matrixWorld),R.nearDistance.value=D.shadow.camera.near,R.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:Z}}function hF(J,Q,W,$){let Z={},K={};function H(D,B){let V=B.program;$.uniformBlockBinding(D,V,Z[D.id])}function Y(D,B){let V=Z[D.id];if(V===void 0)O(D),V=X(D),Z[D.id]=V,D.addEventListener("dispose",R);let P=B.program;$.updateUBOMapping(D,P);let w=Q.render.frame;if(K[D.id]!==w)U(D),K[D.id]=w}function X(D){let B=J.createBuffer(),V=D.__size,P=D.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,V,P),J.bindBuffer(J.UNIFORM_BUFFER,null),B}function U(D){let B=Z[D.id],V=D.uniforms,P=D.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let w=0,L=V.length;w<L;w++){let C=V[w];if(Array.isArray(C))for(let A=0,g=C.length;A<g;A++)G(C[A],w,A,P);else G(C,w,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(D,B,V,P){if(E(D,B,V,P)===!0){let{__offset:w,value:L}=D;if(Array.isArray(L)){let C=0;for(let A=0;A<L.length;A++){let g=L[A],j=M(g,!0);N(g,D.__data,C),C+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else N(L,D.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,w,D.__data)}}function N(D,B,V){if(typeof D==="number"||typeof D==="boolean")B[V]=D;else if(D.isMatrix3)B[V]=D.elements[0],B[V+1]=D.elements[1],B[V+2]=D.elements[2],B[V+3]=0,B[V+4]=D.elements[3],B[V+5]=D.elements[4],B[V+6]=D.elements[5],B[V+7]=0,B[V+8]=D.elements[6],B[V+9]=D.elements[7],B[V+10]=D.elements[8],B[V+11]=0;else if(ArrayBuffer.isView(D))B.set(D.subarray(0,B.length-V),V);else D.toArray(B,V)}function E(D,B,V,P){let w=D.value,L=B+"_"+V;if(Array.isArray(w)){if(P[L]===void 0)P[L]=[];let C=P[L],A=!1;for(let g=0;g<w.length;g++)if(q(w[g],C,g)===!0)A=!0;return A}return q(w,P,L)}function q(D,B,V){if(B[V]===void 0){if(typeof D==="number"||typeof D==="boolean")B[V]=D;else if(ArrayBuffer.isView(D))B[V]=D.slice();else B[V]=D.clone();return!0}else{let P=B[V];if(typeof D==="number"||typeof D==="boolean"){if(P!==D)return B[V]=D,!0}else if(ArrayBuffer.isView(D))return!0;else if(P.equals(D)===!1)return P.copy(D),!0}return!1}function O(D){let B=D.uniforms,V=0,P=16;for(let L=0,C=B.length;L<C;L++){let A=Array.isArray(B[L])?B[L]:[B[L]];for(let g=0,j=A.length;g<j;g++){let p=A[g],o=Array.isArray(p.value)?p.value:[p.value],T=Array.isArray(B[L])||Array.isArray(p.value),c=V;for(let x=0,H0=o.length;x<H0;x++){let d=o[x],t=M(d,T),W0=V%P,z0=W0%t.boundary,i=W0+z0;if(V+=z0,i!==0&&P-i<t.storage)V+=P-i;if(x===0)c=V;V+=t.storage}let a=p.type==="int"?Int32Array:p.type==="uint"?Uint32Array:Float32Array;p.__data=new a((V-c)/Float32Array.BYTES_PER_ELEMENT),p.__offset=c}}let w=V%P;if(w>0)V+=P-w;return D.__size=V,D.__cache={},this}function M(D,B){let V={boundary:0,storage:0};if(typeof D==="number"||typeof D==="boolean")V.boundary=4,V.storage=4;else if(D.isVector2)V.boundary=8,V.storage=8;else if(D.isVector3||D.isColor)V.boundary=16,V.storage=12;else if(D.isVector4)V.boundary=16,V.storage=16;else if(D.isMatrix3)V.boundary=16,V.storage=48;else if(D.isMatrix4)V.boundary=16,V.storage=64;else if(D.isTexture)I0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(D))V.boundary=16,V.storage=D.byteLength;else I0("WebGLRenderer: Unsupported uniform value type.",D);if(B===!0)V.boundary=16,V.storage=Math.ceil(V.storage/16)*16;return V}function R(D){let B=D.target;B.removeEventListener("dispose",R),J.deleteBuffer(Z[B.id]),delete Z[B.id],delete K[B.id]}function F(){for(let D in Z)J.deleteBuffer(Z[D]);Z={},K={}}return{bind:H,update:Y,dispose:F}}var bF=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),U8=null;function xF(){if(U8===null)U8=new GJ(bF,16,16,z9,K8),U8.name="DFG_LUT",U8.minFilter=H7,U8.magFilter=H7,U8.wrapS=N1,U8.wrapT=N1,U8.generateMipmaps=!1,U8.needsUpdate=!0;return U8}class A${constructor(J={}){let{canvas:Q=UH(),context:W=null,depth:$=!0,stencil:Z=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:N=!1,outputBufferType:E=i7}=J;this.isWebGLRenderer=!0;let q;if(W!==null){if(typeof WebGLRenderingContext<"u"&&W instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");q=W.getContextAttributes().alpha}else q=K;let O=E,M=new Set([GW,UW,XW]),R=new Set([i7,i8,ZJ,P9,HW,YW]),F=new Uint32Array(4),D=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[]},V=null,P=null,w=[],L=[],C=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,g=!1,j=null,p=null,o=null,T=null;this._outputColorSpace=i6;let c=0,a=0,x=null,H0=-1,d=null,t=new F6,W0=new F6,z0=null,i=new j0(0),Q0=0,C0=Q.width,y0=Q.height,f0=1,P0=null,U6=null,a0=new F6(0,0,C0,y0),u0=new F6(0,0,C0,y0),B6=!1,$6=new I8,A6=new yQ,S6=!1,R7=!1,k7=new g0,j6=new I,e6=new F6,L7={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},M7=!1;function p7(){return x===null?f0:1}let y=W;function l7(_,v){return Q.getContext(_,v)}let E6,p6,F0,D6,h0,l0,J7,z,k,f,e,r,Z0,E0,m,s,Y0,S,n,u,J0,$0,q0;try{let _={alpha:!0,depth:$,stencil:Z,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${RK}`);if(Q.addEventListener("webglcontextlost",R0,!1),Q.addEventListener("webglcontextrestored",v0,!1),Q.addEventListener("webglcontextcreationerror",d0,!1),y===null){if(y=l7("webgl2",_),y===null)if(l7("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}S0()}catch(_){throw Q.removeEventListener("webglcontextlost",R0,!1),Q.removeEventListener("webglcontextrestored",v0,!1),Q.removeEventListener("webglcontextcreationerror",d0,!1),x0("WebGLRenderer: "+_.message),_}function S0(){if(E6=new oN(y),E6.init(),J0=new SF(y,E6),p6=new xN(y,E6,J,J0),F0=new AF(y,E6),p6.reversedDepthBuffer&&N)F0.buffers.depth.setReversed(!0);p=y.createFramebuffer(),o=y.createFramebuffer(),T=y.createFramebuffer(),D6=new tN(y),h0=new OF,l0=new TF(y,E6,F0,h0,p6,J0,D6),J7=new iN(A),z=new JG(y),$0=new hN(y,z),k=new aN(y,z,D6,$0),f=new Jq(y,k,z,$0,D6),S=new eN(y,p6,l0),m=new gN(h0),e=new FF(A,J7,E6,p6,$0,m),r=new fF(A,h0),Z0=new LF,E0=new _F(E6),Y0=new fN(A,J7,F0,f,q,Y),s=new IF(A,f,p6),q0=new hF(y,D6,p6,F0),n=new bN(y,E6,D6),u=new rN(y,E6,D6),D6.programs=e.programs,A.capabilities=p6,A.extensions=E6,A.properties=h0,A.renderLists=Z0,A.shadowMap=s,A.state=F0,A.info=D6}if(O!==i7)C=new Wq(O,Q.width,Q.height,H,$,Z);let A0=new NY(A,y);this.xr=A0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let _=E6.get("WEBGL_lose_context");if(_)_.loseContext()},this.forceContextRestore=function(){let _=E6.get("WEBGL_lose_context");if(_)_.restoreContext()},this.getPixelRatio=function(){return f0},this.setPixelRatio=function(_){if(_===void 0)return;f0=_,this.setSize(C0,y0,!1)},this.getSize=function(_){return _.set(C0,y0)},this.setSize=function(_,v,l=!0){if(A0.isPresenting){I0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(C0=_,y0=v,Q.width=Math.floor(_*f0),Q.height=Math.floor(v*f0),l===!0)Q.style.width=_+"px",Q.style.height=v+"px";if(C!==null)C.setSize(Q.width,Q.height);this.setViewport(0,0,_,v)},this.getDrawingBufferSize=function(_){return _.set(C0*f0,y0*f0).floor()},this.setDrawingBufferSize=function(_,v,l){C0=_,y0=v,f0=l,Q.width=Math.floor(_*l),Q.height=Math.floor(v*l),this.setViewport(0,0,_,v)},this.setEffects=function(_){if(O===i7){x0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let v=0;v<_.length;v++)if(_[v].isOutputPass===!0){I0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(t)},this.getViewport=function(_){return _.copy(a0)},this.setViewport=function(_,v,l,h){if(_.isVector4)a0.set(_.x,_.y,_.z,_.w);else a0.set(_,v,l,h);F0.viewport(t.copy(a0).multiplyScalar(p7()).round())},this.getScissor=function(_){return _.copy(u0)},this.setScissor=function(_,v,l,h){if(_.isVector4)u0.set(_.x,_.y,_.z,_.w);else u0.set(_,v,l,h);F0.scissor(W0.copy(u0).multiplyScalar(p7()).round())},this.getScissorTest=function(){return B6},this.setScissorTest=function(_){F0.setScissorTest(B6=_)},this.setOpaqueSort=function(_){P0=_},this.setTransparentSort=function(_){U6=_},this.getClearColor=function(_){return _.copy(Y0.getClearColor())},this.setClearColor=function(){Y0.setClearColor(...arguments)},this.getClearAlpha=function(){return Y0.getClearAlpha()},this.setClearAlpha=function(){Y0.setClearAlpha(...arguments)},this.clear=function(_=!0,v=!0,l=!0){let h=0;if(_){let b=!1;if(x!==null){let N0=x.texture.format;b=M.has(N0)}if(b){let N0=x.texture.type,D0=R.has(N0),X0=Y0.getClearColor(),M0=Y0.getClearAlpha(),w0=X0.r,m0=X0.g,e0=X0.b;if(D0)F[0]=w0,F[1]=m0,F[2]=e0,F[3]=M0,y.clearBufferuiv(y.COLOR,0,F);else D[0]=w0,D[1]=m0,D[2]=e0,D[3]=M0,y.clearBufferiv(y.COLOR,0,D)}else h|=y.COLOR_BUFFER_BIT}if(v)h|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(l)h|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(h!==0)y.clear(h)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),j=_},this.dispose=function(){Q.removeEventListener("webglcontextlost",R0,!1),Q.removeEventListener("webglcontextrestored",v0,!1),Q.removeEventListener("webglcontextcreationerror",d0,!1),Y0.dispose(),Z0.dispose(),E0.dispose(),l0.dispose(),h0.dispose(),J7.dispose(),f.dispose(),k.dispose(),$0.dispose(),q0.dispose(),e.dispose(),A0.dispose(),A0.removeEventListener("sessionstart",EZ),A0.removeEventListener("sessionend",NZ),E9.stop()};function R0(_){_.preventDefault(),t1("WebGLRenderer: Context Lost."),g=!0}function v0(){t1("WebGLRenderer: Context Restored."),g=!1;let _=D6.autoReset,v=s.enabled,l=s.autoUpdate,h=s.needsUpdate,b=s.type;S0(),D6.autoReset=_,s.enabled=v,s.autoUpdate=l,s.needsUpdate=h,s.type=b}function d0(_){x0("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function L0(_){let v=_.target;v.removeEventListener("dispose",L0),N6(v)}function N6(_){l6(_),h0.remove(_)}function l6(_){let v=h0.get(_).programs;if(v!==void 0){if(v.forEach(function(l){e.releaseProgram(l)}),_.isShaderMaterial)e.releaseShaderCache(_)}}this.renderBufferDirect=function(_,v,l,h,b,N0){if(v===null)v=L7;let D0=b.isMesh&&b.matrixWorld.determinantAffine()<0,X0=_X(_,v,l,h,b);F0.setMaterial(h,D0);let M0=l.index,w0=1;if(h.wireframe===!0){if(M0=k.getWireframeAttribute(l),M0===void 0)return;w0=2}let m0=l.drawRange,e0=l.attributes.position,V0=m0.start*w0,J6=(m0.start+m0.count)*w0;if(N0!==null)V0=Math.max(V0,N0.start*w0),J6=Math.min(J6,(N0.start+N0.count)*w0);if(M0!==null)V0=Math.max(V0,0),J6=Math.min(J6,M0.count);else if(e0!==void 0&&e0!==null)V0=Math.max(V0,0),J6=Math.min(J6,e0.count);let v6=J6-V0;if(v6<0||v6===1/0)return;$0.setup(b,h,X0,l,M0);let V6,R6=n;if(M0!==null)V6=z.get(M0),R6=u,R6.setIndex(V6);if(b.isMesh)if(h.wireframe===!0)F0.setLineWidth(h.wireframeLinewidth*p7()),R6.setMode(y.LINES);else R6.setMode(y.TRIANGLES);else if(b.isLine){let Q7=h.linewidth;if(Q7===void 0)Q7=1;if(F0.setLineWidth(Q7*p7()),b.isLineSegments)R6.setMode(y.LINES);else if(b.isLineLoop)R6.setMode(y.LINE_LOOP);else R6.setMode(y.LINE_STRIP)}else if(b.isPoints)R6.setMode(y.POINTS);else if(b.isSprite)R6.setMode(y.TRIANGLES);if(b.isBatchedMesh)if(!E6.get("WEBGL_multi_draw")){let{_multiDrawStarts:Q7,_multiDrawCounts:B0,_multiDrawCount:E7}=b,X6=M0?z.get(M0).bytesPerElement:1,N9=h0.get(h).currentProgram.getUniforms();for(let W7=0;W7<E7;W7++)N9.setValue(y,"_gl_DrawID",W7),R6.render(Q7[W7]/X6,B0[W7])}else R6.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else if(b.isInstancedMesh)R6.renderInstances(V0,v6,b.count);else if(l.isInstancedBufferGeometry){let Q7=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,B0=Math.min(l.instanceCount,Q7);R6.renderInstances(V0,v6,B0)}else R6.render(V0,v6)};function D8(_,v,l,h){if(j!==null&&_.isNodeMaterial)j.setObject(h,_);if(S6===!0)m.setState(_,l,!1);if(_.transparent===!0&&_.side===f6&&_.forceSinglePass===!1)_.side=K7,_.needsUpdate=!0,y1(_,v,h),_.side=s8,_.needsUpdate=!0,y1(_,v,h),_.side=f6;else y1(_,v,h)}this.compile=function(_,v,l=null){if(l===null)l=_;if(j!==null)j.renderStart(_,v,l);if(P=E0.get(l),P.init(v),L.push(P),l.traverseVisible(function(b){if(b.isLight&&b.layers.test(v.layers)){if(P.pushLight(b),b.castShadow)P.pushShadow(b)}}),_!==l)_.traverseVisible(function(b){if(b.isLight&&b.layers.test(v.layers)){if(P.pushLight(b),b.castShadow)P.pushShadow(b)}});if(P.setupLights(),j!==null)j.updateLights(P.state.lightsArray);if(R7=this.localClippingEnabled,S6=m.init(this.clippingPlanes,R7),S6===!0)m.setGlobalState(this.clippingPlanes,v);if(j!==null)s.render(P.state.shadowsArray,l,v);let h=new Set;if(_.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let N0=b.material;if(N0)if(Array.isArray(N0))for(let D0=0;D0<N0.length;D0++){let X0=N0[D0];D8(X0,l,v,b),h.add(X0)}else D8(N0,l,v,b),h.add(N0)}),P=L.pop(),j!==null)j.renderEnd();return h},this.compileAsync=function(_,v,l=null){let h=this.compile(_,v,l);return new Promise((b)=>{function N0(){if(h.forEach(function(D0){let M0=h0.get(D0).currentProgram;if(M0===void 0||M0.isReady())h.delete(D0)}),h.size===0){b(_);return}setTimeout(N0,10)}if(E6.get("KHR_parallel_shader_compile")!==null)N0();else setTimeout(N0,10)})};let O5=null;function BX(_){if(O5)O5(_)}function EZ(){E9.stop()}function NZ(){E9.start()}let E9=new aH;if(E9.setAnimationLoop(BX),typeof self<"u")E9.setContext(self);this.setAnimationLoop=function(_){O5=_,A0.setAnimationLoop(_),_===null?E9.stop():E9.start()},A0.addEventListener("sessionstart",EZ),A0.addEventListener("sessionend",NZ),this.render=function(_,v){if(v!==void 0&&v.isCamera!==!0){x0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;if(j!==null)j.renderStart(_,v);let l=A0.enabled===!0&&A0.isPresenting===!0,h=C!==null&&(x===null||l)&&C.begin(A,x);if(_.matrixWorldAutoUpdate===!0)_.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(A0.enabled===!0&&A0.isPresenting===!0&&(C===null||C.isCompositing()===!1)){if(A0.cameraAutoUpdate===!0)A0.updateCamera(v);v=A0.getCamera()}if(_.isScene===!0)_.onBeforeRender(A,_,v,x);if(P=E0.get(_,L.length),P.init(v),P.state.textureUnits=l0.getTextureUnits(),L.push(P),k7.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera)A6.setFromArrayCamera(v);else $6.setFromProjectionMatrix(k7,oW,v.reversedDepth);if(R7=this.localClippingEnabled,S6=m.init(this.clippingPlanes,R7),V=Z0.get(_,w.length),V.init(),w.push(V),this.info.render.frame++,A0.enabled===!0&&A0.isPresenting===!0){let D0=A.xr.getDepthSensingMesh();if(D0!==null)R5(D0,v,-1/0,A.sortObjects)}if(R5(_,v,0,A.sortObjects),V.finish(),j!==null)j.updateLights(P.state.lightsArray);if(A.sortObjects===!0)V.sort(P0,U6);if(M7=A0.enabled===!1||A0.isPresenting===!1||A0.hasDepthSensing()===!1,M7)Y0.addToRenderList(V,_);if(this.info.autoReset===!0)this.info.reset();if(S6===!0)m.beginShadows();let b=P.state.shadowsArray;if(s.render(b,_,v),S6===!0)m.endShadows();if((h&&C.hasRenderPass())===!1){let{opaque:D0,transmissive:X0}=V;if(P.setupLights(),v.isArrayCamera){let M0=v.cameras;if(X0.length>0)for(let w0=0,m0=M0.length;w0<m0;w0++){let e0=M0[w0];FZ(D0,X0,_,e0)}if(M7)Y0.render(_);for(let w0=0,m0=M0.length;w0<m0;w0++){let e0=M0[w0];qZ(V,_,e0,e0.viewport)}}else{if(X0.length>0)FZ(D0,X0,_,v);if(M7)Y0.render(_);qZ(V,_,v)}}if(x!==null&&a===0)l0.updateMultisampleRenderTarget(x),l0.updateRenderTargetMipmap(x);if(h)C.end(A);if(_.isScene===!0)_.onAfterRender(A,_,v);if($0.resetDefaultState(),H0=-1,d=null,L.pop(),L.length>0){if(P=L[L.length-1],l0.setTextureUnits(P.state.textureUnits),S6===!0)m.setGlobalState(A.clippingPlanes,P.state.camera)}else P=null;if(w.pop(),w.length>0)V=w[w.length-1];else V=null;if(j!==null)j.renderEnd()};function R5(_,v,l,h){if(_.visible===!1)return;if(_.layers.test(v.layers)){if(_.isGroup)l=_.renderOrder;else if(_.isLOD){if(_.autoUpdate===!0)_.update(v)}else if(_.isLight){if(P.pushLight(_),_.castShadow)P.pushShadow(_)}else if(_.isSprite){let D0=v.isArrayCamera?A6:$6;if(!_.frustumCulled||_.intersectsFrustum(D0)){if(h)e6.setFromMatrixPosition(_.matrixWorld).applyMatrix4(k7);let X0=f.update(_),M0=_.material;if(M0.visible)V.push(_,X0,M0,l,e6.z,null,v)}}else if(_.isMesh||_.isLine||_.isPoints){let D0=v.isArrayCamera?A6:$6;if(!_.frustumCulled||_.intersectsFrustum(D0)){let X0=f.update(_),M0=_.material;if(h){if(_.boundingSphere!==void 0){if(_.boundingSphere===null)_.computeBoundingSphere();e6.copy(_.boundingSphere.center)}else{if(X0.boundingSphere===null)X0.computeBoundingSphere();e6.copy(X0.boundingSphere.center)}e6.applyMatrix4(_.matrixWorld).applyMatrix4(k7)}if(Array.isArray(M0)){let w0=X0.groups;for(let m0=0,e0=w0.length;m0<e0;m0++){let V0=w0[m0],J6=M0[V0.materialIndex];if(J6&&J6.visible)V.push(_,X0,J6,l,e6.z,V0,v)}}else if(M0.visible)V.push(_,X0,M0,l,e6.z,null,v)}}}let N0=_.children;for(let D0=0,X0=N0.length;D0<X0;D0++)R5(N0[D0],v,l,h)}function qZ(_,v,l,h){let{opaque:b,transmissive:N0,transparent:D0}=_;if(P.setupLightsView(l),S6===!0)m.setGlobalState(A.clippingPlanes,l);if(h)F0.viewport(t.copy(h));if(b.length>0)hJ(b,v,l);if(N0.length>0)hJ(N0,v,l);if(D0.length>0)hJ(D0,v,l);F0.buffers.depth.setTest(!0),F0.buffers.depth.setMask(!0),F0.buffers.color.setMask(!0),F0.setPolygonOffset(!1)}function FZ(_,v,l,h){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[h.id]===void 0){let V0=E6.has("EXT_color_buffer_half_float")||E6.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[h.id]=new Y7(1,1,{generateMipmaps:!0,type:V0?K8:i7,minFilter:s7,samples:Math.max(4,p6.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:n0.workingColorSpace})}let N0=P.state.transmissionRenderTarget[h.id],D0=h.viewport||t;N0.setSize(D0.z*A.transmissionResolutionScale,D0.w*A.transmissionResolutionScale);let X0=A.getRenderTarget(),M0=A.getActiveCubeFace(),w0=A.getActiveMipmapLevel();if(A.setRenderTarget(N0),A.getClearColor(i),Q0=A.getClearAlpha(),Q0<1)A.setClearColor(16777215,0.5);if(A.clear(),M7)Y0.render(l);let m0=A.toneMapping;A.toneMapping=$8;let e0=h.viewport;if(h.viewport!==void 0)h.viewport=void 0;if(P.setupLightsView(h),S6===!0)m.setGlobalState(A.clippingPlanes,h);if(hJ(_,l,h),l0.updateMultisampleRenderTarget(N0),l0.updateRenderTargetMipmap(N0),E6.has("WEBGL_multisampled_render_to_texture")===!1){let V0=!1;for(let J6=0,v6=v.length;J6<v6;J6++){let V6=v[J6],{object:R6,geometry:Q7,material:B0,group:E7}=V6;if(B0.side===f6&&R6.layers.test(h.layers)){let X6=B0.side;B0.side=K7,B0.needsUpdate=!0,OZ(R6,l,h,Q7,B0,E7),B0.side=X6,B0.needsUpdate=!0,V0=!0}}if(V0===!0)l0.updateMultisampleRenderTarget(N0),l0.updateRenderTargetMipmap(N0)}if(A.setRenderTarget(X0,M0,w0),A.setClearColor(i,Q0),e0!==void 0)h.viewport=e0;A.toneMapping=m0}function hJ(_,v,l){let h=v.isScene===!0?v.overrideMaterial:null;for(let b=0,N0=_.length;b<N0;b++){let D0=_[b],{object:X0,geometry:M0,group:w0}=D0,m0=D0.material;if(m0.allowOverride===!0&&h!==null)m0=h;if(X0.layers.test(l.layers))OZ(X0,v,l,M0,m0,w0)}}function OZ(_,v,l,h,b,N0){if(j!==null&&b.isNodeMaterial)j.setObject(_,b);if(_.onBeforeRender(A,v,l,h,b,N0),_.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),b.onBeforeRender(A,v,l,h,_,N0),b.transparent===!0&&b.side===f6&&b.forceSinglePass===!1)b.side=K7,b.needsUpdate=!0,A.renderBufferDirect(l,v,h,b,_,N0),b.side=s8,b.needsUpdate=!0,A.renderBufferDirect(l,v,h,b,_,N0),b.side=f6;else A.renderBufferDirect(l,v,h,b,_,N0);_.onAfterRender(A,v,l,h,b,N0)}function RZ(_){let v=0;for(let l of _)if(l.texture!==null)v++;return v}function y1(_,v,l){if(v.isScene!==!0)v=L7;let h=h0.get(_),b=P.state.lights,N0=P.state.shadowsArray,D0=b.state.version,X0=e.getParameters(_,b.state,N0,v,l,P.state.lightProbeGridArray),M0=e.getProgramCacheKey(X0),w0=h.programs;h.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?v.environment:null,h.fog=v.fog;let m0=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;if(h.envMap=J7.get(_.envMap||h.environment,m0),h.envMapRotation=h.environment!==null&&_.envMap===null?v.environmentRotation:_.envMapRotation,w0===void 0)_.addEventListener("dispose",L0),w0=new Map,h.programs=w0,h.programVariants=new Map;let e0=w0.get(M0);if(e0!==void 0){if(h.currentProgram===e0&&h.lightsStateVersion===D0)return MZ(_,X0),e0}else{if(X0.uniforms=e.getUniforms(_),j!==null&&_.isNodeMaterial)j.build(_,l,X0);_.onBeforeCompile(X0,A),e0=e.acquireProgram(X0,M0),w0.set(M0,e0),h.uniforms=X0.uniforms}let V0=h.uniforms;if(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)V0.clippingPlanes=m.uniform;if(MZ(_,X0),h.needsLights=PX(_),h.lightsStateVersion=D0,h.needsLights)V0.ambientLightColor.value=b.state.ambient,V0.lightProbe.value=b.state.probe,V0.sunLights.value=b.state.sun,V0.sunLightShadows.value=b.state.sunShadow,V0.directionalLights.value=b.state.directional,V0.directionalLightShadows.value=b.state.directionalShadow,V0.spotLights.value=b.state.spot,V0.spotLightShadows.value=b.state.spotShadow,V0.rectAreaLights.value=b.state.rectArea,V0.ltc_1.value=b.state.rectAreaLTC1,V0.ltc_2.value=b.state.rectAreaLTC2,V0.pointLights.value=b.state.point,V0.pointLightShadows.value=b.state.pointShadow,V0.hemisphereLights.value=b.state.hemi,V0.sunShadowMatrix.value=b.state.sunShadowMatrix,V0.sunShadowCascade.value=b.state.sunShadowCascade,V0.directionalShadowMatrix.value=b.state.directionalShadowMatrix,V0.spotLightMatrix.value=b.state.spotLightMatrix,V0.spotLightMap.value=b.state.spotLightMap,V0.pointShadowMatrix.value=b.state.pointShadowMatrix;return h.numLightProbeGrids=RZ(P.state.lightProbeGridArray),h.currentProgram=e0,h.uniformsList=null,e0}function kX(_,v,l,h,b){let N0=h0.get(_),D0=N0.currentProgram.id+","+h+","+b,X0=N0.programVariants.get(D0);if(X0===void 0)X0=y1(_,v,l),N0.programVariants.set(D0,X0);else N0.currentProgram=X0,N0.uniformsList=null,N0.outputColorSpace=h,N0.toneMapping=b;return X0}function LZ(_){if(_.uniformsList===null){let v=_.currentProgram.getUniforms();_.uniformsList=PJ.seqWithValue(v.seq,_.uniforms)}return _.uniformsList}function MZ(_,v){let l=h0.get(_);l.outputColorSpace=v.outputColorSpace,l.batching=v.batching,l.batchingColor=v.batchingColor,l.instancing=v.instancing,l.instancingColor=v.instancingColor,l.instancingMorph=v.instancingMorph,l.skinning=v.skinning,l.morphTargets=v.morphTargets,l.morphNormals=v.morphNormals,l.morphColors=v.morphColors,l.morphTargetsCount=v.morphTargetsCount,l.numClippingPlanes=v.numClippingPlanes,l.numIntersection=v.numClipIntersection,l.vertexAlphas=v.vertexAlphas,l.vertexTangents=v.vertexTangents,l.toneMapping=v.toneMapping}function _X(_,v,l,h,b){if(v.isScene!==!0)v=L7;l0.resetTextureUnits();let N0=v.fog,D0=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?v.environment:null,X0=x===null?A.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:n0.workingColorSpace,M0=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,w0=J7.get(h.envMap||D0,M0),m0=h.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,e0=!!l.attributes.tangent&&(!!h.normalMap||h.anisotropy>0),V0=!!l.morphAttributes.position,J6=!!l.morphAttributes.normal,v6=!!l.morphAttributes.color,V6=$8;if(h.toneMapped){if(x===null||x.isXRRenderTarget===!0)V6=A.toneMapping}let R6=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,Q7=R6!==void 0?R6.length:0,B0=h0.get(h),E7=P.state.lights;if(S6===!0){if(R7===!0||_!==d){let P6=_===d&&h.id===H0;m.setState(h,_,P6)}}let X6=!1,N9=!1;if(h.version===B0.__version){if(B0.needsLights&&B0.lightsStateVersion!==E7.state.version)X6=!0;else if(b.isBatchedMesh&&B0.batching===!1)X6=!0;else if(!b.isBatchedMesh&&B0.batching===!0)X6=!0;else if(b.isBatchedMesh&&B0.batchingColor===!0&&b._colorsTexture===null)X6=!0;else if(b.isBatchedMesh&&B0.batchingColor===!1&&b._colorsTexture!==null)X6=!0;else if(b.isInstancedMesh&&B0.instancing===!1)X6=!0;else if(!b.isInstancedMesh&&B0.instancing===!0)X6=!0;else if(b.isSkinnedMesh&&B0.skinning===!1)X6=!0;else if(!b.isSkinnedMesh&&B0.skinning===!0)X6=!0;else if(b.isInstancedMesh&&B0.instancingColor===!0&&b.instanceColor===null)X6=!0;else if(b.isInstancedMesh&&B0.instancingColor===!1&&b.instanceColor!==null)X6=!0;else if(b.isInstancedMesh&&B0.instancingMorph===!0&&b.morphTexture===null)X6=!0;else if(b.isInstancedMesh&&B0.instancingMorph===!1&&b.morphTexture!==null)X6=!0;else if(B0.envMap!==w0)X6=!0;else if(h.fog===!0&&B0.fog!==N0)X6=!0;else if(B0.numClippingPlanes!==void 0&&(B0.numClippingPlanes!==m.numPlanes||B0.numIntersection!==m.numIntersection))X6=!0;else if(B0.vertexAlphas!==m0)X6=!0;else if(B0.vertexTangents!==e0)X6=!0;else if(B0.morphTargets!==V0)X6=!0;else if(B0.morphNormals!==J6)X6=!0;else if(B0.morphColors!==v6)X6=!0;else if(B0.morphTargetsCount!==Q7)X6=!0;else if(B0.numLightProbeGrids!==RZ(P.state.lightProbeGridArray))X6=!0;else if(B0.outputColorSpace!==X0||B0.toneMapping!==V6)N9=!0}else X6=!0,B0.__version=h.version;let W7=B0.currentProgram;if(X6===!0||N9===!0){if(W7=N9===!0?kX(h,v,b,X0,V6):y1(h,v,b),j&&h.isNodeMaterial)j.onUpdateProgram(h,W7,B0)}let bJ=!1,x8=!1,q9=!1,K6=W7.getUniforms(),n6=B0.uniforms;if(F0.useProgram(W7.program))bJ=!0,x8=!0,q9=!0;if(h.id!==H0)H0=h.id,x8=!0;if(bJ||d!==_){if(F0.buffers.depth.getReversed()&&_.reversedDepth!==!0)_._reversedDepth=!0,_.updateProjectionMatrix();K6.setValue(y,"projectionMatrix",_.projectionMatrix),K6.setValue(y,"viewMatrix",_.matrixWorldInverse);let m6=K6.map.cameraPosition;if(m6!==void 0)m6.setValue(y,j6.setFromMatrixPosition(_.matrixWorld));if(p6.logarithmicDepthBuffer)K6.setValue(y,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2));if(h.isMeshPhongMaterial||h.isMeshToonMaterial||h.isMeshLambertMaterial||h.isMeshBasicMaterial||h.isMeshStandardMaterial||h.isShaderMaterial)K6.setValue(y,"isOrthographic",_.isOrthographicCamera===!0);if(d!==_)d=_,x8=!0,q9=!0}if(B0.needsLights){if(E7.state.sunShadowMap.length>0)K6.setValue(y,"sunShadowMap",E7.state.sunShadowMap,l0);if(E7.state.directionalShadowMap.length>0)K6.setValue(y,"directionalShadowMap",E7.state.directionalShadowMap,l0);if(E7.state.spotShadowMap.length>0)K6.setValue(y,"spotShadowMap",E7.state.spotShadowMap,l0);if(E7.state.pointShadowMap.length>0)K6.setValue(y,"pointShadowMap",E7.state.pointShadowMap,l0)}if(b.isSkinnedMesh){K6.setOptional(y,b,"bindMatrix"),K6.setOptional(y,b,"bindMatrixInverse");let P6=b.skeleton;if(P6){if(P6.boneTexture===null)P6.computeBoneTexture();K6.setValue(y,"boneTexture",P6.boneTexture,l0)}}if(b.isBatchedMesh){if(K6.setOptional(y,b,"batchingTexture"),K6.setValue(y,"batchingTexture",b._matricesTexture,l0),K6.setOptional(y,b,"batchingIdTexture"),K6.setValue(y,"batchingIdTexture",b._indirectTexture,l0),K6.setOptional(y,b,"batchingColorTexture"),b._colorsTexture!==null)K6.setValue(y,"batchingColorTexture",b._colorsTexture,l0)}let m7=l.morphAttributes;if(m7.position!==void 0||m7.normal!==void 0||m7.color!==void 0)S.update(b,l,W7);if(x8||B0.receiveShadow!==b.receiveShadow)B0.receiveShadow=b.receiveShadow,K6.setValue(y,"receiveShadow",b.receiveShadow);if((h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial)&&h.envMap===null&&v.environment!==null)n6.envMapIntensity.value=v.environmentIntensity;if(n6.dfgLUT!==void 0)n6.dfgLUT.value=xF();if(x8){if(K6.setValue(y,"toneMappingExposure",A.toneMappingExposure),B0.needsLights)CX(n6,q9);if(N0&&h.fog===!0)r.refreshFogUniforms(n6,N0);if(r.refreshMaterialUniforms(n6,h,f0,y0,P.state.transmissionRenderTarget[_.id]),B0.needsLights&&B0.numLightProbeGrids>0){let P6=B,m6=0;for(let V8 of P.state.lightProbeGridArray){if(V8.texture===null)continue;P6.textures[m6]=V8.texture,P6.min[m6]=V8.boundingBox.min,P6.max[m6]=V8.boundingBox.max,P6.resolution[m6]=V8.resolution,m6++}for(let V8 in P6)P6[V8].length=m6;n6.probesSH.value=P6.textures,n6.probesMin.value=P6.min,n6.probesMax.value=P6.max,n6.probesResolution.value=P6.resolution}PJ.upload(y,LZ(B0),n6,l0)}if(h.isShaderMaterial&&h.uniformsNeedUpdate===!0)PJ.upload(y,LZ(B0),n6,l0),h.uniformsNeedUpdate=!1;if(h.isSpriteMaterial)K6.setValue(y,"center",b.center);if(K6.setValue(y,"modelViewMatrix",b.modelViewMatrix),K6.setValue(y,"normalMatrix",b.normalMatrix),K6.setValue(y,"modelMatrix",b.matrixWorld),h.uniformsGroups!==void 0){let P6=h.uniformsGroups;for(let m6=0,V8=P6.length;m6<V8;m6++){let VZ=P6[m6];q0.update(VZ,W7),q0.bind(VZ,W7)}}return W7}function CX(_,v){_.ambientLightColor.needsUpdate=v,_.lightProbe.needsUpdate=v,_.sunLights.needsUpdate=v,_.sunLightShadows.needsUpdate=v,_.directionalLights.needsUpdate=v,_.directionalLightShadows.needsUpdate=v,_.pointLights.needsUpdate=v,_.pointLightShadows.needsUpdate=v,_.spotLights.needsUpdate=v,_.spotLightShadows.needsUpdate=v,_.rectAreaLights.needsUpdate=v,_.hemisphereLights.needsUpdate=v}function PX(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return c},this.getActiveMipmapLevel=function(){return a},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(_,v,l){let h=h0.get(_);if(h.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,h.__autoAllocateDepthBuffer===!1)h.__useRenderToTexture=!1;h0.get(_.texture).__webglTexture=v,h0.get(_.depthTexture).__webglTexture=h.__autoAllocateDepthBuffer?void 0:l,h.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,v){let l=h0.get(_);l.__webglFramebuffer=v,l.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(_,v=0,l=0){x=_,c=v,a=l;let h=null,b=!1,N0=!1;if(_){let X0=h0.get(_);if(X0.__useDefaultFramebuffer!==void 0){F0.bindFramebuffer(y.FRAMEBUFFER,X0.__webglFramebuffer),t.copy(_.viewport),W0.copy(_.scissor),z0=_.scissorTest,F0.viewport(t),F0.scissor(W0),F0.setScissorTest(z0),H0=-1;return}else if(X0.__webglFramebuffer===void 0)l0.setupRenderTarget(_);else if(X0.__hasExternalTextures)l0.rebindTextures(_,h0.get(_.texture).__webglTexture,h0.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let m0=_.depthTexture;if(X0.__boundDepthTexture!==m0){if(m0!==null&&h0.has(m0)&&(_.width!==m0.image.width||_.height!==m0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");l0.setupDepthRenderbuffer(_)}}let M0=_.texture;if(M0.isData3DTexture||M0.isDataArrayTexture||M0.isCompressedArrayTexture)N0=!0;let w0=h0.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget){if(Array.isArray(w0[v]))h=w0[v][l];else h=w0[v];b=!0}else if(_.samples>0&&l0.useMultisampledRTT(_)===!1)h=h0.get(_).__webglMultisampledFramebuffer;else if(Array.isArray(w0))h=w0[l];else h=w0;t.copy(_.viewport),W0.copy(_.scissor),z0=_.scissorTest}else t.copy(a0).multiplyScalar(f0).floor(),W0.copy(u0).multiplyScalar(f0).floor(),z0=B6;if(l!==0)h=p;if(F0.bindFramebuffer(y.FRAMEBUFFER,h))F0.drawBuffers(_,h);if(F0.viewport(t),F0.scissor(W0),F0.setScissorTest(z0),b){let X0=h0.get(_.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+v,X0.__webglTexture,l)}else if(N0){let X0=v;for(let M0=0;M0<_.textures.length;M0++){let w0=h0.get(_.textures[M0]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+M0,w0.__webglTexture,l,X0)}}else if(_!==null&&l!==0){let X0=h0.get(_.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,X0.__webglTexture,l)}H0=-1};function DZ(_){let v=h0.get(_);if(v.__readFormat!==_.format||v.__readType!==_.type)v.__readFormat=_.format,v.__readType=_.type,v.__formatReadable=p6.textureFormatReadable(_.format),v.__typeReadable=p6.textureTypeReadable(_.type);return v}if(this.readRenderTargetPixels=function(_,v,l,h,b,N0,D0,X0=0){if(!(_&&_.isWebGLRenderTarget)){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let M0=h0.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&D0!==void 0){if(M0=M0[D0],Array.isArray(M0))M0=M0[0]}if(M0){F0.bindFramebuffer(y.FRAMEBUFFER,M0);try{let w0=_.textures[X0],m0=w0.format,e0=w0.type;if(_.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+X0);let V0=DZ(w0);if(V0.__formatReadable===!1){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(V0.__typeReadable===!1){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=_.width-h&&(l>=0&&l<=_.height-b))y.readPixels(v,l,h,b,J0.convert(m0),J0.convert(e0),N0)}finally{let w0=x!==null?h0.get(x).__webglFramebuffer:null;F0.bindFramebuffer(y.FRAMEBUFFER,w0)}}},this.readRenderTargetPixelsAsync=async function(_,v,l,h,b,N0,D0,X0=0){if(!(_&&_.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let M0=h0.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&D0!==void 0){if(M0=M0[D0],Array.isArray(M0))M0=M0[0]}if(M0)if(v>=0&&v<=_.width-h&&(l>=0&&l<=_.height-b)){F0.bindFramebuffer(y.FRAMEBUFFER,M0);let w0=_.textures[X0],m0=w0.format,e0=w0.type;if(_.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+X0);let V0=DZ(w0);if(V0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(V0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let J6=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,J6),y.bufferData(y.PIXEL_PACK_BUFFER,N0.byteLength,y.STREAM_READ),y.readPixels(v,l,h,b,J0.convert(m0),J0.convert(e0),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null);let v6=x!==null?h0.get(x).__webglFramebuffer:null;F0.bindFramebuffer(y.FRAMEBUFFER,v6);let V6=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await EH(y,V6,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,J6),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,N0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(J6),y.deleteSync(V6),N0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,v=null,l=0){let h=Math.pow(2,-l),b=Math.floor(_.image.width*h),N0=Math.floor(_.image.height*h),D0=v!==null?v.x:0,X0=v!==null?v.y:0;l0.setTexture2D(_,0),y.copyTexSubImage2D(y.TEXTURE_2D,l,0,0,D0,X0,b,N0),F0.unbindTexture()},this.copyTextureToTexture=function(_,v,l=null,h=null,b=0,N0=0){let D0,X0,M0,w0,m0,e0,V0,J6,v6,V6=_.isCompressedTexture?_.mipmaps[N0]:_.image;if(l!==null)D0=l.max.x-l.min.x,X0=l.max.y-l.min.y,M0=l.isBox3?l.max.z-l.min.z:1,w0=l.min.x,m0=l.min.y,e0=l.isBox3?l.min.z:0;else{let K6=Math.pow(2,-b);if(D0=Math.floor(V6.width*K6),X0=Math.floor(V6.height*K6),_.isDataArrayTexture)M0=V6.depth;else if(_.isData3DTexture)M0=Math.floor(V6.depth*K6);else M0=1;w0=0,m0=0,e0=0}if(h!==null)V0=h.x,J6=h.y,v6=h.z;else V0=0,J6=0,v6=0;let R6=J0.convert(v.format),Q7=J0.convert(v.type),B0;if(v.isData3DTexture)l0.setTexture3D(v,0),B0=y.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)l0.setTexture2DArray(v,0),B0=y.TEXTURE_2D_ARRAY;else l0.setTexture2D(v,0),B0=y.TEXTURE_2D;F0.activeTexture(y.TEXTURE0),F0.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,v.flipY),F0.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),F0.pixelStorei(y.UNPACK_ALIGNMENT,v.unpackAlignment);let E7=F0.getParameter(y.UNPACK_ROW_LENGTH),X6=F0.getParameter(y.UNPACK_IMAGE_HEIGHT),N9=F0.getParameter(y.UNPACK_SKIP_PIXELS),W7=F0.getParameter(y.UNPACK_SKIP_ROWS),bJ=F0.getParameter(y.UNPACK_SKIP_IMAGES);F0.pixelStorei(y.UNPACK_ROW_LENGTH,V6.width),F0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,V6.height),F0.pixelStorei(y.UNPACK_SKIP_PIXELS,w0),F0.pixelStorei(y.UNPACK_SKIP_ROWS,m0),F0.pixelStorei(y.UNPACK_SKIP_IMAGES,e0);let x8=_.isDataArrayTexture||_.isData3DTexture,q9=v.isDataArrayTexture||v.isData3DTexture;if(_.isDepthTexture){let K6=h0.get(_),n6=h0.get(v),m7=h0.get(K6.__renderTarget),P6=h0.get(n6.__renderTarget);F0.bindFramebuffer(y.READ_FRAMEBUFFER,m7.__webglFramebuffer),F0.bindFramebuffer(y.DRAW_FRAMEBUFFER,P6.__webglFramebuffer);for(let m6=0;m6<M0;m6++){if(x8)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,h0.get(_).__webglTexture,b,e0+m6),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,h0.get(v).__webglTexture,N0,v6+m6);y.blitFramebuffer(w0,m0,w0+D0,m0+X0,V0,J6,V0+D0,J6+X0,y.DEPTH_BUFFER_BIT,y.NEAREST)}F0.bindFramebuffer(y.READ_FRAMEBUFFER,null),F0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(b!==0||_.isRenderTargetTexture||h0.has(_)){let K6=h0.get(_),n6=h0.get(v);F0.bindFramebuffer(y.READ_FRAMEBUFFER,o),F0.bindFramebuffer(y.DRAW_FRAMEBUFFER,T);for(let m7=0;m7<M0;m7++){if(x8)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,K6.__webglTexture,b,e0+m7);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,K6.__webglTexture,b);if(q9)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,n6.__webglTexture,N0,v6+m7);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,n6.__webglTexture,N0);if(b!==0)y.blitFramebuffer(w0,m0,w0+D0,m0+X0,V0,J6,V0+D0,J6+X0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(q9)y.copyTexSubImage3D(B0,N0,V0,J6,v6+m7,w0,m0,D0,X0);else y.copyTexSubImage2D(B0,N0,V0,J6,w0,m0,D0,X0)}F0.bindFramebuffer(y.READ_FRAMEBUFFER,null),F0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(q9)if(_.isDataTexture||_.isData3DTexture)y.texSubImage3D(B0,N0,V0,J6,v6,D0,X0,M0,R6,Q7,V6.data);else if(v.isCompressedArrayTexture)y.compressedTexSubImage3D(B0,N0,V0,J6,v6,D0,X0,M0,R6,V6.data);else y.texSubImage3D(B0,N0,V0,J6,v6,D0,X0,M0,R6,Q7,V6);else if(_.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,N0,V0,J6,D0,X0,R6,Q7,V6.data);else if(_.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,N0,V0,J6,V6.width,V6.height,R6,V6.data);else y.texSubImage2D(y.TEXTURE_2D,N0,V0,J6,D0,X0,R6,Q7,V6);if(F0.pixelStorei(y.UNPACK_ROW_LENGTH,E7),F0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,X6),F0.pixelStorei(y.UNPACK_SKIP_PIXELS,N9),F0.pixelStorei(y.UNPACK_SKIP_ROWS,W7),F0.pixelStorei(y.UNPACK_SKIP_IMAGES,bJ),N0===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0)y.generateMipmap(B0);F0.unbindTexture()},this.initRenderTarget=function(_){if(h0.get(_).__webglFramebuffer===void 0)l0.setupRenderTarget(_)},this.initTexture=function(_){if(_.isCubeTexture)l0.setTextureCube(_,0);else if(_.isData3DTexture)l0.setTexture3D(_,0);else if(_.isDataArrayTexture||_.isCompressedArrayTexture)l0.setTexture2DArray(_,0);else l0.setTexture2D(_,0);F0.unbindTexture()},this.resetState=function(){c=0,a=0,x=null,F0.reset(),$0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=n0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=n0._getUnpackColorSpace()}}var{sin:_0,cos:r0,PI:k0,abs:a6,hypot:Z5,min:A7,max:r6,atan2:wJ}=Math,{clamp:_6,lerp:t6}=Y8,T0=(...J)=>new I(...J),N8=T0(0,1,0),v8=T0(0,0,1);function O6(J,Q,W){let $=_6((W-J)/(Q-J),0,1);return $*$*(3-2*$)}var T$=(J,Q,W)=>J+wJ(_0(Q-J),r0(Q-J))*W,T7=(J,Q,W,$=5)=>t6(J,Q,1-Math.exp(-W*$)),r7=(J)=>1.35*_0(0.392*(J-10)),t7=(J)=>0.21+4.15*_6((J+2)/11,0,1),q8=(J)=>-17-2.27*(J-2.5*(1-Math.exp(-0.4*J))),F8=(J)=>4*_0(0.104*J)*O6(0,9,J),S9=-86,K5=2.55;function FY(){let J=[];function Q(Z,K,H,Y,X,U,G,N=0,E=!1){let q={id:Z,room:K,c:T0(H,N,Y),yaw:X,w:U,h:G,circle:E,n:T0(_0(X),0,r0(X)),r:T0(r0(X),0,-_0(X))};return q.depth=(O)=>O.dot(q.n)-q.c.dot(q.n),q.across=(O)=>O.dot(q.r)-q.c.dot(q.r),q.contains=(O,M=0)=>a6(q.across(O))<q.w/2-M&&O.y>=N-0.16&&O.y<=N+G&&(!E||Z5(q.across(O),O.y-N-G/2)<G/2-M),q.transform=(O,M=!1)=>{if(!M)O.sub(q.c);if(O.applyAxisAngle(N8,q.delta),!M)O.add(q.to.c);return O},J.push(q),q}function W(Z,K,H=!0){if(Z.to=K,Z.delta=K.yaw-Z.yaw+k0,H)W(K,Z,!1)}W(Q("mirror",0,-3.45,1.45,k0/2,2.1,3.38),Q("glass",0,0.35,7.96,k0,2.1,3.38)),W(Q("sea",0,1.74,-7.95,0,3.44,4.14),Q("home",1,1.74,7.95,k0,3.44,4.14)),W(Q("pantry",1,5.96,0.21,-k0/2,2.38,3.45),Q("window",1,2.79,-7.95,0,2.38,3.45)),W(Q("stairs",1,-2.36,-7.95,0,3.64,4.31),Q("kitchen",2,0,7.95,k0,3.64,4.31)),W(Q("loop",2,-2.55,S9,0,4.7,5.1),Q("return",2,0,-0.8,k0,4.7,5.1),!1),W(Q("top",2,K5,S9,0,4.7,5.1),Q("loft",3,0,7.95,k0,4.7,5.1),!1),W(Q("eye",3,0,-7.95,0,4.54,4.54,0,!0),Q("isle",4,0,10,k0,4.54,4.54,4.36,!0),!1);let $=Q("street",5,0,0.5,-k0/2,2.4,3.74);return W(Q("quay",4,3.54,-6.68,0,2.4,3.74,0.21),$),W(Q("back",4,3.54,-6.68,k0,2.4,3.74,0.21),$,!1),J}var gF=[[[-4.9,-4.05,-5.9,-1.7],[3.91,4.94,1.74,5.76],[-4.8,-3.94,4,6]],[[-6,-4.9,-6.8,7.4],[4.62,6,2.7,7.5],[0.49,3.09,-3.1,-1.65]],[],[[-5,-4,-7,7],[4,5,-7,7],[-4.1,-0.77,-7.94,-6.55]],[]];function S$(J,Q,W,$,Z,K=!0){let H=J.room,Y=J.doors.filter((G)=>G.room===H&&G.to&&G.contains(Q,$*0.66));for(let G of Y)if(G.depth(W)>=0&&G.depth(Q)<0){if(K&&G.id==="eye"&&J.atlas<4.4){Q.z=-7.65;return}if(Z(G))return G}let X=Y.find((G)=>G.depth(Q)>=0&&G.depth(Q)<$+0.1),U=X?.id;if(H===5)Q.x=_6(Q.x,-5.75+$,X?0:-$),Q.z=_6(Q.z,-6.54+$,6.54-$);if(H<4){let G=[5,6,5.9,5][H];if(Q.x=_6(Q.x,-G+$,G-(U==="pantry"?0:$)),Q.z=_6(Q.z,H===2?S9:-8+(X?.n.z>0.99?0:$),8-(X?.n.z<-0.99?0:$)),H===2&&K)Q.x=_6(Q.x,-2.36,2.36);if(H===0){let N=J.doors[0],E=N.depth(Q);if(a6(N.across(Q))<N.w/2+0.18+$&&a6(E)<$+0.1&&(!X||U!=="mirror"))if(a6(N.depth(W))<$&&a6(N.across(W))<N.w/2-$*0.6)Q.z=W.z;else Q.x=N.c.x+(N.depth(W)<0?-1:1)*($+0.1)}if(K||Q.y<1.17){for(let[N,E,q,O]of gF[H])if(Q.x>N-$&&Q.x<E+$&&Q.z>q-$&&Q.z<O+$){let M=[Q.x-N+$,E+$-Q.x,Q.z-q+$,O+$-Q.z];switch(M.indexOf(A7(...M))){case 0:Q.x=N-$;break;case 1:Q.x=E+$;break;case 2:Q.z=q-$;break;default:Q.z=O+$}}}}}var z1=1.58;class j${constructor(){this.doors=FY(),this.room=0,this.p=T0(-0.54,z1,5.75),this.vel=T0(),this.yaw=0.12,this.pitch=-0.065,this.roll=0,this.time=0,this.here=0,this.visits={},this.events=[],this.objects=[],this.stride=0,this.tips=!0,this.e={room:0,p:T0(-1.83,0,2.38),yaw:0.34,roll:0,mode:"idle"},this.atlas=0,this.sail=0,this.loops=0,this.flying=!1,this.reach=0,this.bob=0,this.speed=0,this.skiff=this.spawn("boat",0,-2.43,0.78,1.66,0.102),this.skiff.rest=!0;for(let J=0;J<9;J++)this.spawn("fruit",1,-3+J*3.54%6.43,0.33,6.45-J*1.41,0.095);this.spawn("chair",1,-0.53,0.39,1.34,0.33),this.spawn("cup",1,1.04,0.49,3.8,0.118),this.spawn("cup",1,-3.93,0.44,-2,0.118);for(let J=0;J<13;J++)this.spawn("stone",4,J*3.13%9-4,0.22,-3.9-J*0.47,0.075);this.aim=T0(),this.water=0,this.held=null,this.hit=0,this.foot=0,this.help=0,this.steer=0}spawn(J,Q,W,$,Z,K){let H={kind:J,room:Q,p:T0(W,$,Z),u:T0(),r:K,rot:W+Z,age:0};return this.objects.push(H),H}fx(J){this.events.push({fx:J})}line(J,Q,W=4,$="warm",Z=!1){if(this.visits[J]!=null||!Z&&this.lineEnd>this.time)return!1;return this.visits[J]=this.time,this.lineEnd=this.time+W,this.events.push({text:Q,duration:W,face:$}),!0}dist(J){return Z5(this.p.x-J.x,this.p.z-J.z)}go(J){if(J.transform(this.p),J.transform(this.vel,!0),this.p.addScaledVector(J.to.n,0.025),this.yaw+=J.delta,this.fx("flip"),this.flash=0.43,J.room!==J.to.room)this.room=J.to.room,this.here=0,this.help=0;if(J.id==="stairs")this.speed=0;if(J.id==="eye")this.fx("splash"),this.shore=!0,this.arrival=this.time;if(this.room===5)this.line("town","There’s our street. Wait… You can see the sea from here.",4.5,"curious",!0);if(J.id==="mirror"||J.id==="glass")this.tried=!0,this.line("mirror","Aha. So it works on you, too.",3.1,"curious",!0);if(J.id==="pantry"||J.id==="window")this.line("pantry","Well, that’s one shortcut to the kettle.",3.4,"warm",!0);return!0}carry(J){if(this.held=J,J.hold=!1,J.free=!1,J.age=0,J.rest=!1,J===this.skiff)this.gift=!0,this.line("gift","From my atlas. Look, I drew the coast in pencil.",4,"warm",!0);this.fx("take"),this.reach=1}act(){if(this.held){let J=this.held;if(this.held=null,this.hit=0.34,this.fx("toss"),J.room=this.room,J.age=0,J.free=!1,J.thrown=!0,J.hold=!1,J.u.copy(this.aim).multiplyScalar(J.kind==="stone"?12:7.8),J.u.y+=1.36,this.flying)J.u.z-=this.speed*0.87;for(let Q of this.doors)if(Q.room===J.room&&Q.to&&Q.depth(this.p)>0&&Q.depth(J.p)<0&&Q.contains(J.p)){Q.transform(J.p),Q.transform(J.u,!0),J.room=Q.to.room,this.fx("flip");break}if(this.sail)J.u.z-=2.2;return}if(this.target){this.carry(this.target);return}if(this.e.room===this.room&&this.dist(this.e.p)<3.45){let J=[["I asked you along because I know the way a little too well.","The upstairs room with the round window. My atlas is in there."],["If you see my chair up there, tell it I understand.","I could’ve sworn there was a fourth floor here."],["Bet you won’t go around again.","Look where the drops are falling."],["I even remember breaking my pencil. Right here.","Crooked stairs. That’s the one."],["I never knew what colour the water was.","Looks like I’ll have to finish the drawing from life."]];this.line("speak"+this.time,J[this.room][this.spoke?1:0],4,"curious",!0),this.spoke=!this.spoke}else if(this.room===4){let J=this.spawn("stone",4,this.p.x,this.p.y-0.28,this.p.z,0.065);this.carry(J)}else this.hit=0.67,this.fx("toss")}guidance(){let J=this.p,Q=this.skiff;if(this.room===0){if(!this.gift&&!Q.free&&!Q.thrown&&J.z>-0.3){if(this.time<5.4)return[-1.17,4.14,-2.72,1.56,1.28];if(this.dist(Q.p)<1.86&&Q.room===0&&Q.hold&&this.time>7.5)this.carry(Q);else return[0.26,6.69,0.35,7.99,1.18]}if(this.tried&&J.x<-3.21&&J.z>0.36)return[-2.32,-0.41,1,-2,1.42];if(J.z>-0.7)return[1.32,-1.23,1.72,-7.95,1.31];return[1.74,-9,1.74,-9,1.4]}if(this.room===1){if(J.z>1.3)return[-1.74,0.14,-1.69,-4,0.79];if(J.x>0.05&&J.z>-3.48)return[-1.74,0.15,-2.3,-7.9,1.4];return[-2.36,-9.6,-2.36,-9.6,1.49]}if(this.room===2){if(!this.flying)return[0,-5,0,-13,4.34];return[this.loops?K5:-2.55,-88,J.x*1.04,J.z-17,J.y+1.13]}if(this.room===3){if(J.z>-3.7)return[-0.39,-4.58,-0.78,-7.22,1.65];if(this.atlas<4.4)return[0,-5.25,-1.61,-6.99,1.48];if(this.atlas<10.1)return[0,-6.82,0,-8.6,1.276];return[0,-10,0,-10,1.32]}if(this.room===5)return[1,0.5,2,0.5,1.58];if(this.sail){let W=F8(this.sail),$=q8(this.sail),Z=this.sail;if(Z<4.4)return[W+0.52,$+2.32,W-0.1,J.z-14,4.24];if(Z<10.4)return[W+0.59,$+2.27,W-1.42,$-0.86,1.84];if(Z>13.5&&Z<18.4)return[W+0.45,$+1.91,3.54,-6.68,2.52];return[W+0.36,$+1.38,W,J.z-23,Z<40?5.81:3.74]}if(J.z>-2.7)return[r7(J.z-1),J.z-1,r7(J.z-2.5),J.z-8,t7(J.z)-1.83];if(J.x>1.91&&J.z>=-6.69)return[1.19,-5.31,0,-13,1.29];return[0,-18,0,-19,1.16]}tick(J,Q={}){this.time+=J,this.here+=J,this.help+=J;let W=this.p,$=W.clone(),Z=this.room,K=this.time,H=Q.guide,Y=Q.x||0,X=Q.z||0;this.flash=r6(0,(this.flash||0)-J),this.hit=r6(0,this.hit-J),this.reach=T7(this.reach,this.held?1:0,J,8),this.yaw+=Q.yaw||0,this.pitch=_6(this.pitch+(Q.pitch||0),-1.42,1.42);let U=T0(-_0(this.yaw)*X+r0(this.yaw)*Y,0,-r0(this.yaw)*X-_0(this.yaw)*Y);if(H){if(Z===1&&this.here>1.82&&this.here<2.77&&this.held===this.skiff&&!this.released)this.act(),this.released=!0,this.skiff.u.multiplyScalar(0.47);let[G,N,E,q,O]=this.guidance();if(this.yaw=T$(this.yaw,wJ(W.x-E,W.z-q),1-Math.exp(-J*3.5)),this.pitch=T7(this.pitch,wJ(O-W.y,r6(1,Z5(W.x-E,W.z-q))),J,3),U.set(G-W.x,0,N-W.z),U.length()<0.09)U.setScalar(0);else U.multiplyScalar(1.44)}if(U.clampLength(0,1).multiplyScalar(H?Z===4?1.54:1.55:Q.fast?4.7:2.81),this.vel.lerp(U,1-Math.exp(-J*10)),Z===2&&this.flying)this.flight(J,H,Y,X);else{if(W.addScaledVector(this.vel,J),S$(this,W,$,0.285,(N)=>this.go(N)),Z===this.room){if(Z===4)this.beach(J,$);else if(Z===2&&W.z<0.18)this.flying=!0,this.fx("rise"),this.line("fall","Wait. I want to see where you…",3.3,"curious",!0),this.fallStart=K,this.speed=r6(1.38,this.vel.length()),this.steer=0,this.loopIntent=0;else if(Z===3){if(W.z<-3.48||this.atlas>0)this.atlas+=J;if(this.atlas>0&&this.atlas<4.4)W.z=r6(-6.19,W.z)}}let G=Z===this.room&&this.flash<0.39?$.distanceTo(W):0;if(this.stride+=A7(0.13,G),this.foot+=A7(0.12,G),this.foot>0.83&&!this.sail)this.foot=0,this.fx(Z===1?"wet":Z===4?"gravel":"foot");this.bob=T7(this.bob,A7(1,G/J),J,10),this.roll=T7(this.roll,Z===4&&this.sail?0.027*_0(this.sail*1.37):0,J,5)}this.aim.set(-_0(this.yaw)*r0(this.pitch),_0(this.pitch),-r0(this.yaw)*r0(this.pitch)).applyAxisAngle(v8,this.roll),this.direct(J),this.items(J),this.story()}flight(J,Q,W,$){let Z=this.p,K=_6((-Z.z+0.14)/86,0,1),H=O6(0.69,0.969,K);if(!Q&&a6(W)>0.07&&K>0.43&&K<0.936)this.loopIntent=Math.sign(W);if(Q)this.loopIntent=this.loops?1:-1;let Y=(this.loopIntent||(this.loops?1:-1))*K5;this.lane=T7(this.lane||0,Y,J,K>0.91?10:4.7);let X=!Q&&$<-0.44&&K>0.081&&K<0.795;if(this.wall=T7(this.wall||0,X?1:0,J,X?3.7:2.9),X&&this.wall>0.91&&!this.landed)this.fx("land"),this.landed=!0;if(!X)this.landed=!1;this.speed=T7(this.speed,X?0:Q?6.2:_6(6.88+$*4.8,1.94,12),J,X?4.7:0.91),Z.z-=J*this.speed,this.steer=_6(this.steer+J*(Q?-this.steer:W*3.58),-3.72,3.72);let U=k0*2*O6(0.058,0.864,K)*(this.loops%2?-1:1),G=t6(U,Math.round(U/(k0/2))*k0/2,this.wall);this.roll=G+0.072*this.steer*(1-H);let N=O6(0.01,0.13,K)*(1-O6(0.71,0.97,K)),q=5.9-(t6(z1,3.53+_0(K*k0*3)*0.64+A7(0.91,a6(this.steer)*0.39),N*(1-this.wall))+1.01*this.wall);if(this.wall>0.95&&a6(W)>0.3){if(this.foot+=J*a6(W)*3.58,this.foot>0.89)this.foot=0,this.fx("stone")}if(Z.x=t6(q*_0(G)+this.steer*r0(G),this.lane,H),Z.y=t6(5.9-q*r0(G)+this.steer*_0(G),z1,H),Z.z<S9)if(Z.x<0)Z.set(0.02,z1,-0.87),this.loops++,this.loopIntent=0,this.steer=0,this.fx("flip"),this.flash=0.43,this.line("loop","Oh! My staircase. Let’s try the bright door on the right.",4.5,"curious",!0);else this.go(this.doors.find((O)=>O.id==="top")),this.flying=!1,this.vel.set(0,0,-1.85),this.pitch=_6(this.pitch,-0.39,0.38),this.roll=0,this.speed=0,this.fx("land")}beach(J,Q){let W=this.p;if(!this.sail){W.z=_6(W.z,-11.7,10.48);let $=t6(7.86,1.48,O6(-3.44,-1.42,W.z));W.x=_6(W.x,r7(W.z)-$,r7(W.z)+$);let Z=a6(W.x)<1.44&&W.z<-8.7;if(Z&&W.z<-11.35)this.sail=0.01,this.fx("splash"),this.line("board","Give it a little push… There! We’re sailing.",3.87,"warm",!0),this.held=null;W.y=z1+t7(W.z)+(Z?O6(-8.72,-11.36,W.z)*0.29:0)}else{let $=this.sail;this.sail+=J;let Z=F8(this.sail),K=q8(this.sail);W.x+=Z-F8($),W.z+=K-q8($),W.z=_6(W.z,K-4.9,K+5.71);let H=2.06-0.202*a6(W.z-K);if(W.x=_6(W.x,Z-H,Z+H),W.y=z1+0.49+_0(this.sail*1.51)*0.066,this.sail>48)this.done=!0}}direct(J){let Q=this.e,W=this.time,$=this.p,Z=this.room,K=this.skiff,H=W-(this.fallStart||0);Q.reach=null,Q.roll=0,Q.mode="idle",Q.book=!1;let Y,X,U=1.69,G=Z;if(Z===0)if(W<2.25)Y=T0(-1.83,0,2.38),X=$;else if(!this.gift&&!K.free&&!K.thrown&&$.z>-0.78&&W<24){if(Y=T0(-3.137,0,1.67),X=T0(-5,1.24,1.67),W>3.32){let E=O6(3.35,5.62,W);if(!K.hold&&E>=0.57)this.fx("power");if(K.hold=E>=0.57,K.room=0,K.p.set(-2.51-E*1.08,0.91+0.38*_0(E*k0*0.72),1.46),K.hold)K.p.set(0.35,1.195,7.88-0.25*E);Q.reach=T0(t6(-2.51,-3.62,E),K.p.y-0.065,1.46)}}else{if(!this.gift&&!K.free&&!K.thrown)K.free=!0,K.hold=!1,K.rest=!1;if(Y=T0($.z>1?-1.49:0.22,0,r6(-7.06,A7(-1.58,$.z-3.1))),$.z<-5.1)Y.x=0.59,X=$}else if(Z===1){if(Y=T0(-3.61,0,r6(-7.1,A7(1.46,$.z-2.66))),$.z<-4)X=$;U=2.12}else if(Z===2)if(!this.flying||H<3.19)Y=T0(-1.36,0,1.21),X=$;else{let E=O6(3.22,7.52,H),q=this.roll*E,O=t6(-1.36,-1.37+0.39*_0(H),E),M=1.72*E;if(Y=T0(r0(q)*O-_0(q)*(M-5.9),5.9+r0(q)*(M-5.9)+_0(q)*O,t6(1.15,$.z-3.84-0.68*r0(H),E)),Q.roll=q,X=$,U=999,$.z<-80)Y.x=t6(Y.x,$.x-1.19,O6(-80,-86,$.z))}else if(Z===3&&this.atlas<4.88){if(Y=T0(-2.49,0,-6.12),U=2.53,X=this.atlas>2.2?T0(0,1.5,-8):T0(-1.73,1,-7.2),this.atlas>0){if(Q.reach=T0(-2.12,1.08,-6.64),this.atlas>3.65)Q.book=!0}if(this.atlas>3.77)Y=T0(-0.36,0,-8.1),Q.reach=null}else if(G=4,Q.book=!0,Z===5)Y=T0(2.45,0.21,-6.34),X=T0(3.54,1.34,-6.68),Q.reach=T0(2.24,1.29,-6.58);else if(Z===3){Y=T0(0.345,4.36,9.12),X=T0(0.345,5.97,13);let E=1-O6(8.01,9.42,this.atlas);if(E>0)Q.reach=T0(-0.014,5.479-0.43*(1-E),9.54)}else if(!this.sail){let E=r6(-6.34,$.z-3.52);if(Y=T0($.z<-4?2.45:r7(E)+0.74,t7(E),E),U=2.43,$.z<-4.4)X=$,Q.reach=T0(2.17,1.38,-6.61)}else{let E=this.sail;if(Y=T0(F8(E)-1.21,0.49+_0(E*1.51)*0.066,q8(E)+r6(-0.92,5.28-E*2.15)),X=E<10||E>31?$:T0(F8(E),1,q8(E)-22),U=999,Q.roll=0.028*_0(E*1.37),E>6&&E<12)Q.reach=T0(F8(E)-1.94,1.24,q8(E)-0.95)}if(Q.room!==G)Q.p.copy(G===1?T0(0.64,0,7.86):G===2?T0(-1.32,0,2.2):G===3?T0(-1.3,0,6.65):Y),Q.room=G,Q.yaw=G===4?0:k0;let N=Y.clone().sub(Q.p);if(N.length()>0.05&&U<990)Q.mode="walk",Q.stride=U,X=Y;else if(this.sail&&this.sail<2.9)Q.mode="walk";if(Q.p.add(N.clampLength(0,J*U)),X&&Q.p.distanceTo(X)>0.07){let E=X.clone().sub(Q.p).applyAxisAngle(v8,-Q.roll);Q.yaw=T$(Q.yaw,wJ(E.x,E.z),1-Math.exp(-J*5.8))}if(W<this.catchEnd)Q.reach=this.caught.p,Q.mode="idle"}items(J){let Q=this.p,W=this.time,$=this.e;this.target=null;let Z=1000;for(let K of this.objects){let H=K===this.skiff,Y=K.kind==="chair";if(H&&(this.atlas>1.92||this.room===4)){if(K.room=-1,K===this.held)this.held=null,this.fx("toss");continue}if(K===this.held){K.room=this.room,K.age+=J,K.p.copy(Q).addScaledVector(this.aim,0.647).add(T0(0.245,-0.205,0).applyAxisAngle(N8,this.yaw).applyAxisAngle(v8,this.roll)),K.rot=this.yaw+0.45;continue}if(K.room===-1)continue;if(K.age+=J,this.caught===K){if(K.p.copy($.p).add(T0(-0.23,1.14,0.47).applyAxisAngle(N8,$.yaw).applyAxisAngle(v8,$.roll)),W>=this.catchEnd)this.caught=null,K.u.copy(Q).sub(K.p).multiplyScalar(1.82),K.u.y+=2.05,K.age=0,this.fx("toss"),K.returned=!0}else if(!K.hold&&!K.rest){let X=K.p.clone(),U=K.room;if(H&&U<this.room&&this.room<=2&&K.age>3)K.free=!0,K.thrown=!1;if(H&&U===0&&K.free&&K.p.x<-3.27&&K.p.z>-0.2)K.p.z-=J*2.7;if(H&&!K.thrown&&K.free&&U===0&&K.p.z>-7.8)K.u.x=_6(2*(1.71-K.p.x),-2,2),K.u.z=-2.44;if(U===2){if(H&&this.flying&&!K.thrown&&K.p.z<-84)K.p.z=-0.42;if(K.u.z=T7(K.u.z,-5.7,J,1.63),K.u.y=T7(K.u.y,(H?2.12:4.7)-K.p.y+0.8*_0(W*2),J,2),K.u.x=T7(K.u.x,1.38*r0(W*0.84),J,2),K.p.z<S9+0.5)K.p.z=-0.42,K.p.x=0}else{K.u.y-=J*(H?4.7:8.64);let E=U===1||U===4&&K.p.z<-10,q=U===1?0.36+0.08*_0(W*2.1+K.p.z)+0.037*r0(K.p.x*3-W):0,O=U===4?E?0:t7(K.p.z):U===0&&K.free&&H?0.16:0,M=(E?q:O)+(Y?0.12:K.r*0.57);if(K.p.y<M){if(E&&K.u.y<-1.12&&U===this.room)this.fx("wet"),this.events.push({splash:K.p.clone(),room:U});if(E&&K.kind==="stone"&&K.age>0.39){if(K.age=0,K.u.y=a6(K.u.y)*0.65,K.skip=(K.skip||0)+1,K.skip>2){K.room=-1;continue}}else K.u.y=r6(0,-K.u.y*(E?0.095:0.29));if(K.p.y=M,E)K.u.x=T7(K.u.x,H||Y?_6(-2.35-K.p.x,-1,1):0.16*_0(W+K.rot),J,1.1),K.u.z=T7(K.u.z,H||Y?-1.7:-0.2,J,1.1);else if(!K.free)K.u.x*=Math.exp(-J*2.98),K.u.z*=Math.exp(-J*2.98);if(H&&U===0&&K.age>6)K.free=!0,K.thrown=!1}}K.p.addScaledVector(K.u,J);let G=K.p.clone();if(!S$({room:U,doors:this.doors,atlas:this.atlas},K.p,X,K.r,(E)=>{if(E.transform(K.p),E.transform(K.u,!0),K.room=E.to.room,K.rot+=E.delta,this.room===U&&K.u.length()>1)this.fx("wet");return!0},!1)){if(K.p.x!==G.x)K.u.x*=-0.51;if(K.p.z!==G.z)K.u.z*=-0.51}if(K.p.y>(U===2?10.4:5))K.p.y=U===2?10.4:5,K.u.y*=-0.52;if(K.p.z<-200||K.age>32&&K.kind==="stone"&&K.thrown)K.room=-1;if(K.rot+=0.19*J*K.u.length(),K.room===$.room&&K.thrown&&!K.returned&&!this.caught&&K.age>0.07&&K.u.length()>2.2&&K.p.distanceTo($.p.clone().add(T0(0,1,0)))<0.9&&!this.flying&&!this.sail)this.caught=K,this.catchEnd=W+1.49,this.fx("take"),this.line("catch","Caught it! Your turn.",2.69,"curious",!0);if(K.returned&&K.p.distanceTo(Q)<0.71&&!this.held)K.returned=!1,this.carry(K);if(K.returned&&K.age>1.21)K.returned=!1;if(Y&&K.room===this.room&&this.dist(K.p)<0.82)K.u.addScaledVector(K.p.clone().sub(Q).setY(0).normalize(),J*7)}if(K.room===this.room&&(!K.rest||K.hold)&&!this.held&&this.caught!==K){let X=K.p.clone().sub(Q),U=X.length(),G=1-X.normalize().dot(this.aim),N=U+G*4;if(U<2.91&&G<(H?0.42:0.21)&&N<Z)Z=N,this.target=K}}}story(){let J=this.time,Q=this.room,W=this.skiff,$=this.here,Z=this.p.z;if(Q===5){this.hint=this.held?"Throw":this.target?"Pick up":"",this.cue="Go back through the door to Eira";return}if(Q===0){if(J>0.39)this.line("start","I lived here. I’ve never seen this corridor before.",4.38);if(this.gift||J>13.4)this.line("why","I want my atlas back before the house goes out to sea. Upstairs, by the round window.",5.3)}else if(Q===1){if($>0.35)this.line("sea","This used to be the kitchen. Careful…",3.56);if($>4)this.line("water","Did you see that? The wave caught on the ceiling!",3.4,"curious")}else if(Q===2){if(!this.flying)this.line("stair","The stairs. I think they’ve fallen on their side.",3.43);else if(J-this.fallStart>3.41)this.line("leap","All right. Catch me!",2.87,"curious")}else if(Q===3){if(Z>-3)this.line("found","My atlas! Right where I left it.",3.11);if(this.atlas>0.22)this.line("sketch","Those stairs… Even the third step is crooked.",3.83,"curious",!0);if(this.atlas>4.49)this.line("real","This place didn’t exist. I made it up.",4.12,"curious",!0);if(this.atlas>9.11)this.line("come","Climb out here with me.",2.52)}else{if($>1.1&&!this.sail)this.line("scale","Look at our little boat…",3.33,"curious");if(Z<-3&&!this.sail)this.line("beach","I’ll hold the door. Take a look around if you like.",3.72);if(this.sail>5.7)this.line("route","I meant to draw a road here. This is better.",5.44,"warm",!0);if(this.sail>13.2)this.line("door","Look back. There’s our street.",3.74);if(this.sail>32)this.line("end","Looks like I’ll have to finish the drawing from life.",5.4)}this.hint=this.held?"Throw":this.target?{boat:"Take the boat",stone:"Pick up pebble",chair:"Take the chair",cup:"Take the cup",fruit:"Take the orange"}[this.target.kind]:this.e.room===Q&&this.dist(this.e.p)<2.78?"Talk to Eira":Q===4?"Take the pebble":"",this.cue=Q===0?W.hold&&!this.gift?"Turn around to face the mirror":this.gift||J>23?"Through the door to the water":"":Q===1?"Follow the wave to the stairs on the left":Q===2?this.flying?this.landed?"Release S to keep flying":this.loops||Z<-39?"← Another loop　 · 　The atlas →":"You can land on the wall":"Step off the edge":Q===3?this.atlas>=4.5?"Through the round window":"Find the atlas on the sill":this.sail?"":"Climb aboard at the stern"}}class v${enabled=!0;unlock(){if(!this.enabled||!window.AudioContext)return;if(this.ctx){this.ctx.resume().catch(()=>{});return}let J=this.ctx=new AudioContext,Q=J.sampleRate;this.master=J.createGain(),this.master.gain.value=0.64,this.master.connect(J.destination),this.noise=J.createBuffer(1,Q*6,Q);let W=this.noise.getChannelData(0);for(let $=0;$<W.length;$++)W[$]=Math.random()*2-1;this.air=this.emit(428,1.26,0.072,0,0,!0),this.low=this.emit(92,0.69,0.156,0,0,!0),this.surf=this.emit(780,1.43,0.074,0,0,!0),this.engine=this.emit(94,8,0.001,0,0,!0)}switch(){if(this.enabled=!this.enabled,this.enabled)this.unlock();if(this.ctx)this.master.gain.setTargetAtTime(this.enabled?0.64:0,this.ctx.currentTime,0.052)}emit(J,Q,W,$,Z=0,K=!1){let H=this.ctx,Y=H.createBufferSource(),X=H.createBiquadFilter(),U=H.createGain(),G=H.currentTime+Z;if(Y.buffer=this.noise,Y.loop=K,X.type="bandpass",X.frequency.value=J,X.Q.value=Q,U.gain.value=W,Y.connect(X),X.connect(U),U.connect(this.master),Y.start(G,Math.random()*1.34),!K)U.gain.setValueAtTime(0.0001,G),U.gain.linearRampToValueAtTime(W,G+Math.min(0.185,$*0.14)),U.gain.exponentialRampToValueAtTime(0.0001,G+$),Y.stop(G+$+0.02);return X.volume=U.gain,X}tick(J){if(!this.ctx||!this.enabled)return;let Q=this.ctx.currentTime,W=J.room===1,$=J.flying?Math.min(1,J.speed/8):Math.min(1,J.sail/4);this.engine.volume.setTargetAtTime(0.0001+0.318*$,Q,0.281),this.engine.frequency.setTargetAtTime(82+$*27+Math.sin(J.time*8.766)*2,Q,0.109),this.surf.volume.setTargetAtTime((0.057+0.026*Math.sin(J.time*1.281)+0.126*$)*(J.room===0||J.room===3?0.34:1),Q,0.173),this.surf.frequency.setTargetAtTime(657+223*Math.sin(J.time*1.131)+$*346,Q,0.128),this.air.frequency.setTargetAtTime(380+143*Math.sin(0.694*J.time)+(W?241:0)+$*387,this.ctx.currentTime,0.195),this.low.frequency.setTargetAtTime(81+(W?89:0)+$*36,this.ctx.currentTime,0.23)}fx(J){if(!this.enabled||!this.ctx)return;let Q=(...W)=>this.emit(...W);switch(J){case"horn":Q(97,10,2.13,3.8),Q(362,3,0.57,2.56,0.31),Q(867,0.8,0.431,4,0.28);break;case"flip":Q(148,0.88,0.81,1.81),Q(902,0.79,0.331,2.18,0.297);break;case"gravel":Q(1566,0.82,0.162,0.26),Q(276,1.71,0.295,0.18);break;case"stone":Q(254,1.119,0.469,0.191),Q(881,2.77,0.093,0.173);break;case"rope":Q(347,3.8,0.273,1.48),Q(2124,2.26,0.084,0.53,0.67),Q(184,1.6,0.443,0.62,1.54);break;case"land":Q(137,1.71,0.79,1.29),Q(875,0.88,0.153,2.41,0.2);break;case"leap":for(let W=0;W<9;W++){let $=W*0.558+Math.random()*0.294;Q(1541+Math.random()*618,0.94,0.13,0.426,$),Q(881+Math.random()*243,1.675,0.168,0.34,$+0.09)}break;case"splash":Q(310,0.83,0.57,2.92,0.17),Q(2267,1.08,0.61,2.17,0.69),Q(795,1.52,0.49,3.68,0.76);break;case"rise":Q(97,0.66,0.784,3.69),Q(388,1.29,0.341,3.7,1.371);break;case"wet":Q(739,1.8,0.34,0.47),Q(1859,1.46,0.17,0.48,0.048),Q(232,1.7,0.43,0.33);break;case"foot":Q(149+Math.random()*34,1.49,0.545,0.23),Q(1212,1.72,0.071,0.18);break;case"toss":Q(561,0.97,0.416,0.568);break;case"power":Q(93,1.3,1.473,0.98),Q(1706,3,0.31,0.168),Q(678,6,0.35,0.486,0.157);break;case"drop":Q(97,0.882,1.3,0.579),Q(529,2,0.334,0.423,0.04);break;case"take":Q(2113,1.56,0.241,0.248),Q(571,8,0.761,0.238,0.077);break;default:Q(1264,3.19,0.176,0.107),Q(397,2.84,0.46,0.112,0.021)}}}function RY(J,Q=!1){let W=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),K={},H={},Y=J[0].morphTargetsRelative,X=new k6;X.morphTargetsRelative=Y;let U=0;for(let G=0;G<J.length;++G){let N=J[G],E=0,q=0;if(W!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let O in N.attributes){if(!$.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+O+'" attribute exists among all geometries, or in none of them.'),null;if(K[O]===void 0)K[O]=[];K[O].push(N.attributes[O]),E++}if(E!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(Y!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let O in N.morphAttributes){if(!Z.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(N.morphAttributes[O].length!==J[0].morphAttributes[O].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+O+'" morph attribute.'),null;if(H[O]===void 0)H[O]=[];H[O].push(N.morphAttributes[O]),q++}if(q!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let O;if(W)O=N.index.count;else if(N.attributes.position!==void 0)O=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;X.addGroup(U,O,G),U+=O}}if(W){let G=0,N=[];for(let E=0;E<J.length;++E){let q=J[E].index;for(let O=0;O<q.count;++O)N.push(q.getX(O)+G);G+=J[E].attributes.position.count}X.setIndex(N)}for(let G in K){let N=OY(K[G]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;X.setAttribute(G,N)}for(let G in H){let N=H[G][0].length;if(N===0)continue;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[G]=[];for(let E=0;E<N;++E){let q=[];for(let M=0;M<H[G].length;++M)q.push(H[G][M][E]);let O=OY(q);if(!O)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;X.morphAttributes[G].push(O)}}return X}function OY(J){let Q,W,$,Z=-1,K=0;for(let U=0;U<J.length;++U){let G=J[U];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(W===void 0)W=G.itemSize;if(W!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=G.normalized;if($!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(Z===-1)Z=G.gpuType;if(Z!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;K+=G.count*W}let H=new Q(K),Y=new s6(H,W,$),X=0;for(let U=0;U<J.length;++U){let G=J[U];if(G.isInterleavedBufferAttribute){let N=X/W;for(let E=0,q=G.count;E<q;E++)for(let O=0;O<W;O++){let M=G.getComponent(E,O);Y.setComponent(E+N,O,M)}}else H.set(G.array,X);X+=G.count*W}if(Z!==void 0)Y.gpuType=Z;return Y}function y$(J,Q){if(Q===mW)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===O1||Q===KJ){let W=J.getIndex();if(W===null){let K=[],H=J.getAttribute("position");if(H!==void 0){for(let Y=0;Y<H.count;Y++)K.push(Y);J.setIndex(K),W=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let $=W.count-2,Z=[];if(Q===O1)for(let K=1;K<=$;K++)Z.push(W.getX(0)),Z.push(W.getX(K)),Z.push(W.getX(K+1));else for(let K=0;K<$;K++)if(K%2===0)Z.push(W.getX(K)),Z.push(W.getX(K+1)),Z.push(W.getX(K+2));else Z.push(W.getX(K+2)),Z.push(W.getX(K+1)),Z.push(W.getX(K));if(Z.length/3!==$)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return J.setIndex(Z),J.clearGroups(),J}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}var w1=Math.PI,MY=2*w1,t0=(J,Q=0,W=0,$=0)=>{let Z=new q7;return Z.position.set(Q,W,$),J?.add(Z),Z};function e7(J,Q,W){let $=document.createElement("canvas");$.width=J,$.height=Q,W($.getContext("2d"),J,Q);let Z=new B1($);return Z.colorSpace=i6,Z.anisotropy=4,Z}var LY=68573,K0=()=>(LY=LY*16807%2147483647)/2147483647;function H5(J=!1){return e7(1024,256,(Q,W,$)=>{Q.fillStyle=J?"#dd9856":"#905338",Q.fillRect(0,0,W,$);for(let Z=0;Z<2000;Z++){let K=K0()*W*1.6-0.6*W,H=K0()*$;Q.strokeStyle=K0()<0.44?"#ffe9b222":"#33140a2c",Q.lineWidth=0.25+K0()**5*6,Q.beginPath(),Q.moveTo(K,H),Q.bezierCurveTo(K+140,H+6,K+250,H-10,K+K0()*680,H+K0()*7),Q.stroke()}for(let Z=0;Z<30000;Z++)Q.fillStyle=K0()>0.5?"#ffcd812a":"#21091730",Q.fillRect(K0()*W,K0()*$,K0()*5,K0()*2);for(let Z=0;Z<3;Z++){Q.save(),Q.translate(K0()*W,K0()*$),Q.scale(4,1),Q.rotate(K0()*0.18);for(let K=1;K<=9;K++)Q.beginPath(),Q.ellipse(0,0,K*1.8,K,0,0,MY),Q.strokeStyle="#2c110935",Q.lineWidth=0.6,Q.stroke();Q.restore()}})}function DY(){let J=e7(512,256,(Q,W,$)=>{let Z=Q.createLinearGradient(0,0,0,$);for(let[K,H]of[[0,"#86b6ce"],[0.38,"#fee8c9"],[0.47,"#092836"],[0.58,"#6d5851"],[0.82,"#26171d"],[1,"#553c26"]])Z.addColorStop(K,H);Q.fillStyle=Z,Q.fillRect(0,0,W,$);for(let K=0;K<30;K++)Q.fillStyle=["#ffe9a4","#683c25","#0b1922","#9adcec","#fff"][K%5],Q.fillRect(K0()*W,50+K0()*55,2+K0()*26,10+K0()*65)});return J.mapping=E1,J}var b0=(J,Q=0,W=0.62,$=null)=>new t8({color:J,metalness:Q,roughness:W,map:$}),y8=(J)=>new d6({color:J}),C6={gold:b0(16760661,0.72,0.24),brass:b0(11954737,0.68,0.31),rim:b0(16770723,0.67,0.23),iron:b0(2503493,0.54,0.39),black:b0(1054754,0.26,0.56),silver:b0(10928325,0.74,0.29),teal:b0(554870,0.38,0.28),jade:b0(3253911,0.32,0.32),blue:b0(1324104,0.37,0.31),tire:b0(1907750,0.13,0.86),rust:b0(13258800,0.26,0.35),cream:b0(16768419,0.12,0.58),mint:y8(9306078),light:y8(16773047),plank:b0(16777215,0.08,0.56,H5(!0)),dark:b0(14336186,0.12,0.48,H5()),deck:b0(10261667,0.2,0.39,H5()),rope:b0(10054729),wine:b0(5972017,0.16,0.76)},f$=new Map;function IJ(J,Q){if(!f$.has(J))f$.set(J,Q());return f$.get(J)}var c6=(J,Q,W,$=0,Z=0,K=0)=>{let H=new h6(Q,W);return J.add(H),H.position.set($,Z,K),H.castShadow=!W.transparent,H.receiveShadow=!0,H};function G0(J,Q,W,$,Z,K,H,Y,X=0){let U=IJ(["b",K,H,Y,X].join(),()=>{let G=X?4:1,N=new r8(K,H,Y,G,G,G);if(!X)return N;X=Math.min(K/2,H/2,Y/2,X);let E=N.attributes.position,q=N.attributes.normal,O=new I,M=new I(K/2-X,H/2-X,Y/2-X),R=M.clone().negate();for(let F=0;F<E.count;F++){O.fromBufferAttribute(E,F);let D=O.clone().clamp(R,M),B=O.sub(D).normalize();D.addScaledVector(B,X),E.setXYZ(F,D.x,D.y,D.z),q.setXYZ(F,B.x,B.y,B.z)}return N});return c6(J,U,Q,W,$,Z)}function H6(J,Q,W,$,Z,K,H,Y="y",X=K,U=24){let G=c6(J,IJ(["c",K,H,X,U].join(),()=>new FJ(X,K,H,U)),Q,W,$,Z);if(Y==="z")G.rotation.x=w1/2;if(Y==="x")G.rotation.z=-w1/2;return G}function F7(J,Q,W,$,Z,K,H,Y="z",X=MY){let U=c6(J,IJ(["t",K,H,X].join(),()=>new DJ(K,H,10,40,X)),Q,W,$,Z);if(Y==="x")U.rotation.y=w1/2;if(Y==="y")U.rotation.x=w1/2;return U}function g6(J,Q,W,$,Z,K,H=K,Y=K){let X=c6(J,IJ("s",()=>new a7(1,20,14)),Q,W,$,Z);return X.scale.set(K,H,Y),X}function S7(J,Q,W,$,Z,K=10){let H=new I(...W),Y=new I(...$),X=Y.distanceTo(H),U=H.clone().lerp(Y,0.5),G=H6(J,Q,U.x,U.y,U.z,Z,X,"y",Z,K);return G.quaternion.setFromUnitVectors(new I(0,1,0),Y.sub(H).normalize()),G}function x7(J){J.updateWorldMatrix(!0,!0);let Q=J.matrixWorld.clone().invert(),W=new Map,$=[];J.traverse((Z)=>{if(!Z.isMesh||Array.isArray(Z.material)||Z.material.transparent||Z.isSkinnedMesh)return;let K=W.get(Z.material)||[],H=Z.geometry.clone();H.applyMatrix4(Q.clone().multiply(Z.matrixWorld)),K.push(H),W.set(Z.material,K),$.push(Z)});for(let Z of $)Z.removeFromParent();for(let[Z,K]of W){let H=RY(K);for(let X of K)X.dispose();let Y=c6(J,H,Z);Y.userData.baked=!0}return J}var VY=e7(128,128,(J)=>{let Q=J.createRadialGradient(64,64,0,64,64,64);for(let[W,$]of[[0,1],[0.12,0.66],[0.36,0.27],[0.65,0.075],[1,0]])Q.addColorStop(W,"rgba(255,255,255,"+$+")");J.fillStyle=Q,J.fillRect(0,0,128,128)});function f8(J,Q,W,$,Z,K=16752951,H=0.55){let Y=new jQ(new XJ({map:VY,color:K,transparent:!0,opacity:H,depthWrite:!1,blending:_9}));return Y.position.set(Q,W,$),Y.scale.setScalar(Z),Y.userData.solo=!0,J.add(Y),Y}var pF=new d6({map:VY,color:1444362,transparent:!0,opacity:0.83,depthWrite:!1});function AJ(J,Q,W,$,Z,K){let H=c6(J,IJ("shade",()=>new o6(1,1)),pF,Q,W,$);return H.scale.set(Z,K,1),H.rotation.x=-w1/2,H}var{gold:j7,brass:M6,rim:g$,plank:BY,deck:O8,dark:i0,teal:jJ,light:SJ,rope:BM,black:kM,wine:kY,iron:Y5,cream:lF}=C6,X9=b0(14992792,0.02,0.57),X5=b0(16773317,0.08,0.23),h$=b0(2316122,0.04,0.57),_Y=b0(7373139),p$=b0(1987400),_M=b0(12469538),CM=y8(16764011);function mF(J){let Q=e7(512,512,(W,$,Z)=>{W.fillStyle=J===2?"#e7d4a9":J===1?"#862428":"#134457",W.fillRect(0,0,$,Z),W.lineJoin="round";function K(H,Y,X,U=2){let G=new Path2D(H);if(Y)W.fillStyle=Y,W.fill(G);if(X)W.lineWidth=U,W.strokeStyle=X,W.stroke(G)}if(J===2)for(let H=0;H<4;H++)for(let Y=0;Y<4;Y++){W.save(),W.translate(H*128,Y*128),W.strokeStyle="#4b4d45",W.lineWidth=4,W.strokeRect(0,0,128,128),W.fillStyle=(H+Y)%2?"#228083":"#1a4554",W.translate(64,64);for(let X=0;X<4;X++)W.rotate(k0/2),K("M0 4 Q-34 40 0 56 Q34 40 0 4",W.fillStyle),K("M60 60 L60 28 Q34 34 28 60 Z",W.fillStyle);W.restore()}else{for(let H=0;H<4;H++)for(let Y=-1;Y<3;Y++){W.save(),W.translate(H*128+64,Y*256+H%2*128);for(let X of[-1,1]){W.save(),W.scale(X,1);let U=J?"#da9a59":"#779580";K("M0 239 C77 157 28 118 0 86 C0 119 23 140 22 161 C7 133 5 163 18 179 C32 192 11 222 0 239",J?"#2d4d56":"#326370",U,2),K("M6 130 Q4 101 27 82 C81 31 16 21 21 45 C23 60 41 45 32 40",null,U,2.4),K("M0 108 C-1 67 34 65 0 20",U),K("M0 240 Q56 197 56 119 Q12 140 55 158",null,U,2),W.restore()}W.restore()}if(J===1){for(let H of[12,22,49,61,451,463,490,500])W.fillStyle="#ffcb87",W.fillRect(H-2,0,4,Z);for(let H of[36,476])for(let Y=0;Y<16;Y++)W.save(),W.translate(H,32*Y+16),W.rotate(k0/4),W.fillStyle="#28515a",W.fillRect(-8,-8,16,16),W.restore()}}for(let H=0;H<46000;H++)W.fillStyle=H%2?"#100e141c":"#fee2a41f",W.fillRect(K0()*512,K0()*512,K0()*4,K0()*3)});return Q.wrapS=Q.wrapT=Z8,Q}var uF=[0,1,2].map(mF),b$=new Map;function m$(J,Q,W,$=1.96){let Z=[J,Q,W,$].join();if(b$.has(Z))return b$.get(Z);let K=uF[J].clone();K.repeat.set(Q/$,W/$),K.needsUpdate=!0;let H=b0(16777215,0.07,J===2?0.33:0.79,K);return H.bumpMap=K,H.bumpScale=0.021,b$.set(Z,H),H}var TJ=(J,Q,W,$,Z,K)=>{let H=G0(J,m$(1,Z,K,Z),Q,W,$,Z,K,0.031);return H.rotation.x=-k0/2,H},l$=(J,Q,W,$,Z,K,H)=>{return c6(J,new o6(Z,K),H,Q,W,$)};function u$(J,Q,W,$,Z,K,H){let Y=new Z9(Z,K,H,1.82);return Y.position.set(Q,W,$),J.add(Y),Y}function I1(J,Q,W,$,Z=1){let K=t0(J,Q,W,$);K.scale.setScalar(Z),H6(K,M6,0,0.51,0,0.022,1.04),H6(K,M6,0,0.321,0,0.102,0.136,"y",0.061,8),H6(K,SJ,0,0,0,0.241,0.391,"y",0.189,10),H6(K,j7,0,-0.214,0,0.093,0.069,"y",0.241,10);for(let H=0;H<10;H++){let Y=k0*0.2*H;S7(K,M6,[_0(Y)*0.24,-0.19,r0(Y)*0.24],[_0(Y)*0.188,0.207,r0(Y)*0.188],0.013,5)}F7(K,M6,0,0.211,0,0.2,0.031,"y"),g6(K,g$,0,-0.286,0,0.057,0.086,0.057),f8(K,0,0,0.194,2.84,16753730,0.55)}function U5(J,Q,W,$,Z,K,H=!1){for(let Y of[-1,1]){let X=Q+Z/2*Y;G0(J,i0,X,W,$,0.155,K+0.15,0.23),G0(J,j7,X-Y*0.095,W,$+0.118,0.029,K,0.066),G0(J,X9,Q,W+Y*K/2,$,Z+0.33,0.12,0.35)}if(G0(J,i0,Q,W,$,0.086,K,0.15),G0(J,i0,Q,W+0.177*K,$,Z,0.071,0.129),G0(J,M6,Q,W-0.22*K,$,Z,0.044,0.109),H){let Y=W-K/2;G0(J,i0,Q,Y,$+0.32,Z+0.48,0.13,0.98),G0(J,M6,Q,Y+0.87,$+0.747,Z+0.32,0.093,0.13);for(let X=-5;X<=5;X++){let U=Q+Z*X/10;if(H6(J,Y5,U,Y+0.44,$+0.74,0.024,0.91,"y",0.031,6),X%2===0)F7(J,j7,U,Y+0.49,$+0.74,0.166,0.024)}}}function vJ(J,Q){let W=t0(J,Q.c.x,Q.c.y,Q.c.z);W.rotation.y=Q.yaw;let{w:$,h:Z}=Q;if(Q.circle){for(let[H,Y,X,U]of[[0.263,0,0.215,i0],[0.37,0.19,0.048,M6],[0.146,0.21,0.122,j7],[0.015,0.15,0.043,SJ]])F7(W,U,0,Z/2,Y,Z/2+H,X);for(let H=0;H<48;H++){let Y=H*k0/24;g6(W,H%4?M6:SJ,(Z/2+0.24)*r0(Y),Z/2+(Z/2+0.24)*_0(Y),0.31,H%4?0.032:0.055)}return}let K=["top","sea","stairs"].includes(Q.id)?SJ:Q.id==="loop"||Q.id==="window"||Q.id==="pantry"?C6.mint:g$;for(let H of[-1,1]){let Y=H*($/2+0.134);G0(W,i0,Y,Z/2,0,0.269,Z,0.267),G0(W,M6,Y,Z/2,0.132,0.197,Z,0.04),G0(W,i0,Y,Z/2,0.156,0.127,Z,0.037),G0(W,K,Y-H*0.117,Z/2,0.11,0.033,Z,0.062),H6(W,j7,Y+H*0.137,Z/2,0.12,0.039,Z);for(let X of[0.11,Z-0.13]){G0(W,i0,Y,X,0.048,0.415,0.239,0.382);for(let U of[-1,1])G0(W,M6,Y,X+U*0.076,0.067,0.407,0.031,0.41)}for(let X=1;X<=5;X++)G0(W,j7,Y,X*Z/6,0.184,0.073,0.073,0.034).rotation.z=k0/4}for(let[H,Y,X,U]of[[0.13,i0,0.272,0.55],[0.29,M6,0.085,0.73],[0.376,i0,0.106,0.8],[0.024,K,0.049,0.52]])G0(W,Y,0,Z+H,0.008,U+$,X,0.36);for(let H=-1;H<=1;H++)F7(W,M6,0.28*H,Z+0.282,0.23,H?0.158:0.24,0.022);G0(W,j7,0,Z+0.282,0.24,0.21,0.21,0.051).rotation.z=k0/4,G0(W,K,0,Z+0.282,0.28,0.126,0.126,0.023).rotation.z=k0/4;for(let H of[-1,1])if(K!==g$)f8(W,$/2*H,Z-0.38,0.27,2.47,K===SJ?16760422:7995391,0.45)}function Y9(J,Q,W,$,Z){let K=t0(J,Q,W,$);K.scale.setScalar(Z),H6(K,jJ,0,0.24,0,0.23,0.5,"y",0.32),F7(K,M6,0,0.467,0,0.32,0.024,"y"),H6(K,i0,0,0.49,0,0.279,0.049);for(let H=0;H<23;H++){let Y=H*2.39,X=0.35+K0()*0.87,U=K0()*0.49,G=t0(K,0,0.46,0);if(G.rotation.y=Y,G.rotation.z=U+0.13,S7(G,p$,[0,0,0],[0,X,0],0.012,4),g6(G,H%3?_Y:p$,-0.19,X-0.14,0,0.103,0.37,0.036).rotation.z=0.76,H%4===0)g6(G,X9,-0.1,X+0.058,0,0.06,0.114,0.065)}}function j9(J,Q,W,$,Z=!1){let K=Z?3.63:1.04;G0(J,O8,Q,K/2,W,$,K,0.71);for(let H of[-1,1])G0(J,i0,Q+$*0.474*H,K*0.5,W+0.361,0.112,K,0.117),G0(J,M6,Q+$*0.474*H,K*0.5,W+0.43,0.024,K,0.036);for(let H=0;H<=(Z?7:3);H++){let Y=H*K/(Z?7:3);if(G0(J,i0,Q,Y,W+0.05,$+0.12,0.089,0.852),Y<K)if(!Z){G0(J,i0,Q,Y+0.167,W+0.398,$-0.331,0.237,0.065);for(let X of[-0.25,0.25])g6(J,M6,Q+X*$,Y+0.168,W+0.47,0.051)}else for(let X=0;X<dF($);X++){let U=0.224+K0()*0.181,G=Q-$/2+0.24+X*0.118;G0(J,[kY,jJ,X9,O8,p$,i0][Math.floor(K0()*6)],G,Y+0.059+U/2,W+0.215,0.099,U,0.324),G0(J,M6,G,Y+0.126,W+0.379,0.107,0.026,0.014)}}}function dF(J){return Math.floor((J-0.343)/0.118)}function CY(J,Q,W,$=5.56,Z=!1){G0(J,m$(Z?2:0,W,$),Q,$/2,0,W,$,0.136);for(let[H,Y,X,U]of[[0.61,1.22,O8,0.19],[0.11,0.22,i0,0.29],[1.24,0.099,i0,0.288],[1.3,0.019,j7,0.271],[$-0.198,0.232,i0,0.32],[$-0.334,0.056,M6,0.27]])G0(J,X,Q,H,0,W,Y,U);let K=Math.ceil(W/0.86);for(let H=0;H<=K;H++)G0(J,i0,Q-W/2+H*W/K,0.68,0.108,0.069,1.07,0.049)}function H9(J,Q,W,$,Z,K=[],H=!1){let Y=t0(J,Q,0,W);Y.rotation.y=$;let X=-Z/2;for(let[U,G,N,E,q]of[...K,[Z/2,0,0,0]]){let O=U-G/2;if(O-X>0.012)CY(Y,(O+X)/2,O-X,5.56,H);if(G){if(N)G0(Y,O8,U,N/2,0,G,N,0.17);if(E<5.55)G0(Y,O8,U,E+(5.56-E)*0.5,0,G,5.56-E,0.18);if(q||N>0)U5(Y,U,(E+N)/2,0.05,G,E-N)}X=U+G/2}return Y}function x$(J,Q){let W=Q===1?12:10;G0(J,O8,0,5.59,0,W,0.19,16);for(let $=-7;$<9;$+=3)G0(J,i0,0,5.38,$,W,0.21,0.32),G0(J,M6,0,5.26,$,W,0.026,0.145);if(Q===1)l$(J,0,-0.01,0,12,16,m$(2,12,16)).rotation.x=-k0/2,H9(J,0,8.12,k0,12,[[-1.74,3.54,0,4.26]],!0),H9(J,0,-8.12,0,12,[[-2.36,3.7,0,4.35],[2.79,2.41,0,3.54]],!0),H9(J,-6.11,0,k0/2,16,[[-4.8,3.6,1.18,4.62],[0,3.6,1.18,4.62],[4.8,3.6,1.18,4.62]],!0),H9(J,6.11,0,-k0/2,16,[[-4.5,3.48,0.93,4.92],[0.21,2.44,0,3.52],[4.9,3.2,1.19,4.96]],!0);else{for(let $=0;$<40;$++)for(let Z=0;Z<4;Z++){let K=$*0.4-7.8,H=Z*2.5-3.75;G0(J,[O8,i0,i0,i0,i0][Math.floor(K0()*5)],H,-0.053,K,2.495,0.102,0.394)}H9(J,0,-8.12,0,10,Q===0?[[1.74,3.48,0,4.18]]:[[0,4.61,0,4.63]]),H9(J,0,8.12,k0,10,Q===0?[[-0.35,2.15,0,3.46]]:[]),H9(J,-5.11,0,k0/2,16,Q===0?[[-1.46,2.96,1.4,4.77]]:[[-4.6,2.91,1.53,4.99],[3.57,2.93,1.6,5]]),H9(J,5.11,0,-k0/2,16,[[-4.87,2.76,0.86,4.86],[-1.47,2.76,0.86,4.86],[5.86,1.76,1.19,4.76]])}}function PY(J,Q,W){let $=J.map((F)=>t0(F)),[Z,K,H,Y,X,U]=$;cF(U);for(let F of Q)if(!["return","loft","isle","quay","back"].includes(F.id))vJ($[F.room],F);x$(Z,0),x$(K,1),x$(Y,3),TJ(Z,0.42,0.019,0.16,2.44,14.61),TJ(Z,0.34,0.018,-5.24,2.45,3.8).rotation.z=k0/2;let G=e7(128,256,(F)=>{F.fillStyle="#547774",F.beginPath(),F.ellipse(64,68,51,60,0.041,0,2*k0),F.fill(),F.beginPath(),F.ellipse(65,174,37,44,0.12,0,2*k0),F.fill(),F.globalCompositeOperation="destination-out";for(let D=0;D<1300;D++)F.fillRect(K0()*128,K0()*256,1+K0()*3,K0()*3)}),N=new d6({map:G,transparent:!0,opacity:0.46,depthWrite:!1});for(let F=0;F<20;F++){let D=5.56-0.577*F,B=l$(Z,0.38+_0(F*3.06)*0.58,0.043,D,0.166,0.338,N);B.rotation.x=-k0/2,B.rotation.order="YXZ",B.rotation.y=_0(F*3.05)*0.541}H6(Z,i0,-2.61,0.39,1.52,0.118,0.77,"y",0.086);for(let F of[0.04,0.77])H6(Z,i0,-2.61,F,1.52,F>0.5?0.431:0.276,0.054);F7(Z,M6,-2.61,0.78,1.52,0.431,0.024,"y");for(let[F,D,B,V]of[[-4.62,-3.72,4.14,k0/2],[4.56,3.48,3.56,-k0/2],[-4.5,5,1.87,k0/2]]){let P=t0(Z,F,0,D);if(P.rotation.y=V,j9(P,0,0,B,F<0),F>0)Y9(P,0.788,1.095,0.079,0.76)}Y9(Z,4.06,0,-6.84,1.45),Y9(Z,-3.82,0,-6.7,1.59);for(let F=0;F<3;F++){let D=1.65-F*0.47,B=-6+F*5.49;I1(Z,D,4.39,B),I1(K,D,4.24,B),I1(Y,-D,4.36,B)}for(let F of[-1,1]){let D=1.74+F*1.976;I1(Z,D,2.42,-7.41,0.655),f8(Z,D,2.45,-7.34,2.4,16750136,0.41)}let E=t0(K,-5.58,0,0.26);E.rotation.y=k0/2;for(let F=0;F<4;F++)j9(E,-5.06+F*3.4,0,3.4);for(let F=0;F<21;F++){let D=-6+K0()*12;H6(E,F%2?X5:jJ,D,1.246,K0()*0.32,0.113,0.291,"y",0.083)}j9(K,1.76,-2.41,2.61),G0(K,X9,1.76,1.106,-2.346,2.73,0.11,1.55);for(let F=0;F<6;F++)H6(K,X5,2.34,1.18+F*0.033,-2.47,0.24,0.051,"y",0.28);Y9(K,1.05,1.154,-2.5,0.58);let q=t0(K,5.48,0,4.96);q.rotation.y=-k0/2,j9(q,0,0,4);for(let F=0;F<9;F++){let D=4.31+F%2*0.49,B=2.79+F*0.518;S7(K,M6,[D,5.44,B],[D,3.72,B],0.017),H6(K,M6,D,3.55,B,0.214,0.34,"y",0.219),F7(K,j7,D,3.43,B,0.222,0.014,"y"),H6(K,i0,D-0.19,3.55,B,0.027,0.58,"x")}G0(H,i0,0,-0.116,4.04,11.91,0.222,8.13),G0(H,i0,0,-0.115,-82.56,11.91,0.221,7.23),TJ(H,0,0.018,4.1,2.38,7.97);for(let F=0;F<4;F++)G0(H,M6,0,0.016,0.06+F*0.19,4.74,0.049,0.043);for(let F of[-1,1]){let D=F*2.52;G0(H,i0,D,1.1,3.87,0.14,0.12,7.68);for(let B=0;B<13;B++)if(H6(H,M6,D,0.56,0.27+B*0.61,0.041,1.136),B===0)g6(H,j7,D,1.23,0.27,0.112)}for(let F=0;F<4;F++){let D=t0(H,0,5.9,0);D.rotation.z=k0/2*F;for(let B=0;B<12;B++){let V=4.61-B*7.796,P=t0(D,0,-5.91,V);P.rotation.x=-k0/2;for(let w of[-1,1])G0(P,h$,w*4.06,0,0,3.84,7.78,0.261),G0(P,O8,w*4.32,0,0.15,3.18,7.78,0.198),G0(P,M6,w*2.71,0,0.26,0.061,7.78,0.053);if(G0(P,h$,0,-2.84,0,4.34,2.16,0.19),G0(P,h$,0,2.84,0,4.34,2.16,0.19),U5(P,0,0,0.18,4.32,3.67,B>1&&B<10),G0(P,i0,0,3.63,0.19,11.84,0.46,0.54),G0(P,M6,0,3.64,0.49,11.84,0.091,0.14),(F+B)%2===0&&(F!==0||B>1&&B<10)){let w=t0(P,0,0,0.41);for(let L=0;L<12;L++){let C=-5.48+L*0.951,A=3.414-L*0.623;G0(w,i0,C,A,0.311,0.961,0.19,1.26),G0(w,kY,C,A+0.103,0.25,0.949,0.039,0.81),H6(w,M6,C,A+0.456,0.87,0.027,0.84,"y",0.027,6)}S7(w,j7,[-5.48,4.34,0.87],[4.98,-2.54,0.87],0.063)}if(F===B%4||F===(B+2)%4)I1(P,3.31,0.14,0.57,1.27)}}G0(H,O8,0,8.53,-86.34,12,6.91,0.47);for(let F of[-5.64,0,5.64])G0(H,i0,F,2.62,-86.27,F?0.97:0.41,5.24,0.39);for(let F of[-2.55,2.55])TJ(H,F,0.01,-82.41,2.75,7.23);for(let F=0;F<4;F++){let D=3.48-F*2.77,B=t0(Y,4.61,0,D);if(B.rotation.y=-k0/2,j9(B,0,0,2.738,!0),F<3){let V=t0(Y,-4.58,0,D);V.rotation.y=k0/2,j9(V,0,0,2.73,!0)}}j9(Y,-2.43,-7.31,3.19),G0(Y,BY,-2.43,1.089,-7.263,3.19,0.102,1.43),Y9(Y,-3.38,1.16,-7.31,0.542);for(let F=0;F<14;F++){let D=G0(Y,F%2?lF:X9,-3.44,1.151+0.009*F,-6.92,0.61,0.006,0.42);D.rotation.y=K0()-0.5}TJ(Y,0,0.032,0,2.9,12.58);for(let F of[-1,1])for(let D=0;D<5;D++){let B=-6.66+D*3.14;S7(Y,i0,[0,5.53,B],[F*4.98,3.16,B],0.139,8)}let O=new RJ;O.moveTo(-2.39,-2.39),O.lineTo(2.39,-2.39),O.lineTo(2.39,2.39),O.lineTo(-2.39,2.39),O.closePath();let M=new K1;M.absarc(0,0,2.27,0,2*k0,!0),O.holes.push(M),c6(Y,new MJ(O,64),i0,0,2.27,-8);for(let F=0;F<4;F++)x7($[F]);x7(U);for(let[F,D,B,V,P,w,L]of[[Z,1.42,3.11,-6.65,16756310,27,9],[Z,-1.7,2.9,1.82,16758633,19,7],[Z,0.61,2.15,6.2,16093764,10,5.9],[Z,1.83,0.81,-7.61,4980720,9,5],[K,2.42,3.17,4.35,16761973,22,10],[K,-2.8,2.36,-6.49,9297919,17,8],[K,1.33,2.99,-2.1,16759648,16,6.9],[Y,-2.76,2.44,-5.33,16757838,18,8],[Y,1.46,3.7,2.1,16759906,23,9],[H,1.47,2.87,-82.6,16759383,51,13]])u$(F,D,B,V,P,w,L);let R=t0(J[3],-1.94,1.44,-6.959);return R.rotation.x=-0.986,G0(R,jJ,0,0,-0.046,1.44,0.934,0.063),G0(R,X9,0,0,-0.014,1.392,0.871,0.035),l$(R,0,0,0.012,1.379,0.864,new d6({map:W})),R}function zY(J,Q){let W=t0(Q);if(J.kind==="chair"){G0(W,i0,0,0.154,0,0.68,0.103,0.63);for(let $ of[-1,1])for(let Z of[-1,1])H6(W,i0,$*0.26,Z===1?0.26:-0.103,Z*0.24,0.039,Z===1?1.32:0.55);G0(W,BY,0,0.762,0.24,0.641,0.22,0.077)}else if(J.kind==="fruit")g6(W,b0(16743438),0,0,0,0.118,0.107,0.116),g6(W,_Y,0.036,0.105,0,0.071,0.016,0.031).rotation.z=0.34;else if(J.kind==="cup")H6(W,X5,0,0,0,0.071,0.173,"y",0.099),F7(W,j7,0,0.087,0,0.099,0.009,"y"),H6(W,i0,0,0.0869,0,0.089,0.009),F7(W,X5,0.093,0,0,0.061,0.014);else g6(W,O8,0,0,0,0.087,0.059,0.067);return x7(W)}function cF(J){let Q=b0(14989454),W=b0(11569523);for(let Z=0;Z<16;Z++)for(let K=0;K<15;K++)G0(J,[X9,W,Q][Math.floor(K0()*3)],-0.22-0.405*Z,-0.081,-7+K+Z%2*0.49,0.403,0.16,0.993);for(let Z of[-1,1]){let K=t0(J,0,0,Z*6.99);K.rotation.y=Z>0?k0:0,CY(K,3.2*Z,6.6,6.2);for(let H=0;H<4;H++){let Y=Z*(H*1.59+0.69);G0(K,jJ,Y,1.8,0.22,1.24,2.52,0.071),U5(K,Y,1.8,0.24,1.23,2.54),G0(K,H%2?C6.rust:X9,Y,3.64,0.73,1.55,0.12,1.94).rotation.x=0.34}Y9(K,Z*4.89,0,1.14,1.21)}let $=t0(J,0.16,0,0);$.rotation.y=-k0/2;for(let Z of[-1,1]){let K=0.5+Z*4.42;G0($,Q,K,3.9,0,6.43,8,0.166);for(let H=0;H<3;H++){let Y=K+Z*(H-1)*1.97;for(let X=0;X<2;X++)G0($,C6.blue,Y,2+X*3.89,0.081,1.29,2.42,0.06),U5($,Y,2+X*3.89,0.106,1.28,2.41,X===1)}Y9($,0.5+Z*2.03,0,0.52,1.12)}G0($,Q,0.5,5.88,0,2.44,4.21,0.166);for(let Z=0;Z<31;Z++){let K=-6.66+Z*0.449;if(H6(J,Y5,-5.88,0.512,K,0.019,1,"y",0.028,8),Z%3===0)g6(J,j7,-5.88,1.032,K,0.057);if(Z%7===1)H6(J,Y5,-5.618,1.41,K,0.054,2.82,"y",0.046,8),H6(J,Y5,-5.618,0.23,K,0.158,0.48,"y",0.13,8),I1(J,-5.618,3.12,K,1.21)}G0(J,i0,-5.88,1.01,0,0.085,0.089,13.93),G0(J,M6,-5.88,0.16,0,0.053,0.054,13.93);for(let Z=0;Z<12;Z++){let K=t0(J,-5.36,0.1,-5.7+Z);if(Z===2||Z===8)Y9(K,0,0,0,0.82)}}var nF=(...J)=>new I(...J),wY=`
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
`,sF=`
 float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
 }
 float n(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }`,iF=`
 uniform float clock;
 uniform float tide;
 uniform float lineY;
 uniform float aboard;
 uniform float splash;
 uniform vec2 boat;
 float square(float v){return v*v;}
 float gaussian(float v){return exp(-v*v);}
 float swell(vec2 p){
  float t=clock;
  float a=.083*sin(p.x*1.13+p.y*.554+t*1.927)+.049*sin(-p.x*1.737+p.y*2.013+t*2.26)+.023*sin(p.y*4.92-t*2.91+p.x*.537);
  float h=(a+.098*sin(.489*p.x+.635*p.y-t*1.47))*.63;float stern=p.y-boat.y;
  h+=.21*aboard*sin((abs(p.x-boat.x)-.27*stern)*5.)*gaussian((abs(p.x-boat.x)-.27*stern-2.1)*.52)*smoothstep(-12.,5.,stern)*gaussian(stern/30.);
  return h;
 }
`;class d${constructor(J,Q){let W=new $9().load(Q);W.colorSpace=i6;let $=this.uniforms={panoramic:{value:W},clock:{value:0},tide:{value:0},lineY:{value:0},aboard:{value:0},splash:{value:0},boat:{value:new U0},day:{value:0},mirror:{value:null},reflected:{value:0}},Z=new h6(new a7(401,48,32),new U7({uniforms:$,side:K7,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:wY+`
    varying vec3 dir;
    void main(){gl_FragColor=vec4(air(normalize(dir)),1.);
    #include <colorspace_fragment>
    }`}));Z.renderOrder=-2,Z.frustumCulled=!1,J.add(Z);let K=new o6(2,2,246,232),H=new U7({uniforms:$,side:f6,vertexShader:iF+`
      varying vec3 world;
      varying vec4 screen;
      void main(){
       vec2 grid=position.xy;
       vec2 origin=floor(cameraPosition.xz*4.)*.25;
       vec2 p=origin+grid*(vec2(13.,17.)+grid*grid*24.+pow(abs(grid),vec2(12.))*310.);
       world=vec3(p.x,swell(p)+lineY,p.y);
       gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
       screen=gl_Position;
      }`,fragmentShader:wY+sF+`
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
       float wake=abs(abs(p.x-boat.x)-2.24-max(0.,p.y-boat.y)*.27);
       foam+=(1.-smoothstep(.08,1.82,wake))*smoothstep(-11.,1.,p.y-boat.y)*(1.-smoothstep(4.,42.,p.y-boat.y))*aboard*.596;
       water=mix(water,vec3(.72,.974,.88),clamp(foam*(c+b),0.,.892));
       water=mix(water,air(-view),smoothstep(66.,237.,dist));
       gl_FragColor=vec4(water,1.);
       #include <colorspace_fragment>
     }`}),Y=this.sheet=new h6(K,H);Y.frustumCulled=!1,J.add(Y),this.cam=new T6,this.rt=new Y7(720,440),$.mirror.value=this.rt.texture,this.last=-2}reflect(J,Q,W,$){if(this.uniforms.reflected.value<=0.001||$-this.last<0.064)return;let Z=this.cam;Z.copy(W),Z.position.y=-W.position.y;let K=W.getWorldDirection(nF());K.y*=-1,Z.up.set(0,1,0),Z.lookAt(Z.position.clone().add(K)),this.sheet.visible=!1,J.setRenderTarget(this.rt),J.render(Q,Z),J.setRenderTarget(null),this.sheet.visible=!0,this.last=$}}var{abs:c$,floor:TM,min:SM,max:oF,sqrt:jM,pow:AY}=Math,TY=k0*2,{gold:vM,brass:IY,dark:E5,teal:yM,iron:fM,rim:hM,black:bM,rope:xM}=C6,SY=b0(14994603),aF=b0(16442558),rF=b0(11026985,0.25,0.516),gM=b0(3429718,0.448,0.46),pM=y8(16767893);var J8=(J)=>J[Math.floor(K0()*J.length)],n$=[6910272,5463858,3427377,8624194].map((J)=>b0(J,0.02,0.88)),s$=[2574394,3233344,2048566,4876589,7700787].map((J)=>b0(J,0,0.91)),A1=[5529192,10062452,7959412,5527907,11573115].map((J)=>b0(J,0,0.926)),v9=e7(512,512,(J,Q,W)=>{J.fillStyle="#eee6dc",J.fillRect(0,0,Q,W);for(let $=0;$<17600;$++){let Z=K0()**7*25+0.6;J.fillStyle=K0()<0.52?"#59423313":"#ffffed18",J.fillRect(K0()*Q,K0()*W,Z,K0()*4)}for(let $=0;$<59;$++){let Z=K0()*Q,K=K0()*W,H=K0()*63+21,Y=J.createRadialGradient(Z,K,0,Z,K,H);Y.addColorStop(0,"#3f453a28"),Y.addColorStop(1,"#3f453a00"),J.fillStyle=Y,J.fillRect(Z-H,K-H,2*H,2*H)}});v9.wrapT=v9.wrapS=Z8;v9.repeat.set(2.23,1.35);for(let J of[...A1,SY,aF,rF,...s$,...n$])J.map=v9,J.bumpMap=v9,J.bumpScale=0.039;var tF=Array.from({length:9},(J,Q)=>{let W=new LJ(1,Q>5?2:1),$=W.attributes.position;for(let K=0;K<$.count;K++){let H=$.getX(K),Y=$.getY(K),X=$.getZ(K),U=0.93+0.137*_0(6.34*H+4.49*X-7.27*Y+Q);$.setXYZ(K,H*U+0.131*Y,_6(Y*U,-0.732,0.721),X*U)}W.computeVertexNormals();let Z=[];for(let K=0;K<$.count;K++)Z.push(K);return W.setIndex(Z),W}),eF=Array.from({length:6},(J,Q)=>{let W=new a7(1,23,17),$=W.attributes.position,Z=(K)=>Math.sign(K)*AY(c$(K),0.77);for(let K=0;K<$.count;K++){let H=$.getX(K),Y=$.getY(K),X=$.getZ(K),U=1+0.096*_0(6*H+8*Y-5*X+Q)+0.061*_0(15*X-17*Y+7*H+Q*4.74)+0.031*_0(36*Y+19*X+6*H);$.setXYZ(K,Z(H)*U+Y*0.168,Z(Y)*U*0.901,Z(X)*U)}return W.computeVertexNormals(),W});function U9(J,Q,W,$,Z,K,H,Y){let X=c6(J,K>1.82?J8(eF):J8(tF),Q,W,$,Z);return X.scale.set(K,H,Y),X.rotation.set((K0()-0.5)*0.29,K0()*TY,(K0()-0.5)*0.28),X}function JO(J,Q,W,$,Z){let K=t0(J,Q,W,$);K.scale.setScalar(Z),K.rotation.z=(K0()-0.5)*0.185,H6(K,E5,0,1.52,0,0.087,3.04,"y",0.028,7);for(let H=0;H<8;H++){let Y=0.51-H*0.048;U9(K,J8(s$.slice(0,4)),(K0()-0.5)*Y,1+H*0.36,(K0()-0.5)*Y,Y,0.84,Y)}}function G5(J,Q,W,$,Z){let K=t0(J,Q,W,$);K.rotation.y=K0()*TY,K.scale.setScalar(Z);let H=K0()-0.5;S7(K,E5,[0,0,0],[H,2.77,0.09],0.127,9);for(let Y=0;Y<6;Y++){let X=Y*2.399,U=Y/6,G=1.34*(1-U)+0.131,N=[H+r0(X)*G,2.237+U*1.684,_0(X)*G];S7(K,E5,[H*0.71,1.29+U*1.35,0.04],N,0.061,7);let E=t0(K,...N);for(let q=0;q<6;q++){let O=2.4*q;U9(E,J8(s$),r0(O)*0.491,K0()*0.433,_0(O)*0.526,0.794,0.419,0.826)}}}function jY(J){let Q=t0(J),W=b0(16239505,0.04,0.89,v9),$=b0(12158550,0,0.8,v9),Z=b0(14631459),K=b0(10264907),H=new o6(43,27,90,90);H.rotateX(-k0/2),H.translate(0,0,1.73);let Y=H.attributes.position;for(let X=0;X<Y.count;X++){let U=Y.getX(X),G=Y.getZ(X),N=c$(U-r7(G));Y.setY(X,t7(G)-0.087-0.046*r0(3*U+G)+0.048*_0(1.7*G+U)+(K0()-0.5)*0.064-0.46*O6(-9,-12,G+0.47*_0(U))-0.32*O6(10,18,N)+1.4*O6(7,15,N)*O6(-11,1,G))}H.computeVertexNormals(),c6(Q,H,W);for(let X=0;X<31;X++){let U=10.6-X*0.424,G=t7(U),N=r7(U),E=t0(Q,N,G,U);E.rotation.y=(X===4?-0.24:0.13)*r0(0.392*(U-10)),G0(E,X%3?$:C6.plank,0,0,0,3.54,0.15,0.489),G0(E,E5,0,-0.153,0,3.27,0.28,0.14);for(let q of[-1,1])if(H6(E,IY,q*1.48,0.078,0,0.027,0.014),X%3===0){let O=q*1.66;if(H6(E,$,O,0.451,0,0.085,1.23,"y",0.07,8),H6(E,IY,O,0.961,0,0.082,0.061),X!==30)for(let M of[0.53,0.938]){let R=N+O,F=r7(U-1.272)+O;for(let D=0;D<5;D++){let B=(V)=>[t6(R,F,V),t6(G,t7(U-1.272),V)+M-0.092*_0(k0*V),U-V*1.272];S7(Q,C6.rope,B(D/5),B((D+1)/5),0.034,6)}}}}for(let X of[-1,1]){for(let U=0;U<47;U++){let G=K0()*24-9,N=X*(6.75+K0()*9+oF(0,-G*0.72)),E=t7(G),q=K0()*1.97+0.39;if(U9(Q,J8(A1),N,E-0.13,G,q,q*(K0()+0.32),q),U%5===0)G5(Q,N,E+0.19,G,0.67+K0()*1.15);else if(U%7===0)JO(Q,N,E+0.43,G,1.16)}for(let U=0;U<78;U++){let G=K0()*16-4,N=r7(G)+X*(2.11+K0()*5.28),E=t7(G)-0.11,q=0.05+K0()**3*0.62;if(U9(Q,J8(A1),N,E,G,q,q*0.78,q),U%6===0&&c$(N)>3.72)G5(Q,N,E,G,0.56+K0());for(let O=0;O<10;O++){let M=K0()-0.5,R=K0()-0.5,F=0.2+K0()*0.57;if(S7(Q,J8([K,...n$]),[N+M*0.6,E,G+R*0.6],[N+M,E+F,G+R],0.017,4),O===0||O===4)g6(Q,O?Z:SY,N+M,E+F,G+R,0.083,0.061,0.084)}}}for(let X=0;X<66;X++){let U=(K0()-0.5)*19,G=K0()*5.1-9.62;U9(Q,J8(A1),U,0.119,G,0.043+K0()*0.21,0.086,0.137)}for(let[X,U,G,N]of[[4,-54,16.3,9.3],[-3.4,-99,19.5,10.6]])for(let E=0;E<=36;E++){let q=E*k0/36,O=_0(q)*G,M=2.28+0.89*K0()+2.29*AY(r0(q),4),R=N*r0(q)+2.4*_0(q),F=r0(q)*3;if(U9(Q,J8(A1.slice(0,4)),X+R,O,U+F,M*0.78,2.1+K0()*1.16,M*0.91),E%3===0&&E>8&&E<28)U9(Q,J8(n$),X+R,O+2,U+F,2.62,0.92,2.28);if(E%6===0&&E>7&&E<24)G5(Q,X+R,O+2.03,U+F,0.82)}for(let X=0;X<62;X++){let U=-X*2.7-15,G=(X%2?-1:1)*(18+K0()*21),N=K0()**2*8.15;if(U9(Q,J8(A1),G,-1,U,6,N+1.86,7.45),X%3===0)G5(Q,G,N*0.76,U,1.08+K0())}return x7(Q),Q}function i$(J,Q,W=!1){let $=t0(J),Z=W?Q:e7(1536,768,(U,G,N)=>{U.fillStyle="#ffecc5",U.fillRect(0,0,G,N),U.globalAlpha=0.31,U.drawImage(Q.image,0,0,G,N),U.globalAlpha=1,U.strokeStyle="#504539a6",U.lineWidth=2;for(let E=0;E<4;E++){U.beginPath(),U.moveTo(44,196+E*95);for(let q=0;q<165;q++){let O=45+q*9.24,M=213+91*E+18*_0(q*0.071)-0.061*O;U.quadraticCurveTo(O+K0()*19,M-31*K0()**3,O+4,M-8*K0())}U.stroke()}U.strokeStyle="#a8522f",U.lineWidth=5,U.setLineDash([14,11]),U.beginPath(),U.moveTo(39,669),U.bezierCurveTo(368,575,1048,686,1497,452),U.stroke()}),K=b0(16772545,0,0.76,Z);K.side=f6;let H=b0(14994857);H.side=f6;let Y=b0(15522490);Y.side=f6;function X(U,G,N,E,q){let O=new k6,M=[U,G,N,...q?[q]:[]];O.setAttribute("position",new Q6(M.flat(),3)),O.setAttribute("uv",new Q6([0,0.12,1,0.08,0.91,0.94,0.06,0.94].slice(0,M.length*2),2)),O.setIndex(q?[0,1,2,2,3,0]:[0,1,2]),O.computeVertexNormals(),c6($,O,E)}for(let U of[-1,1]){let G=[U*1.91,0.067,0],N=[U*2.52,W?1.55:1.28,0];for(let E of[-1,1]){let q=[0,W?2.73:E===1?0.43:1.92,E*7.52],O=[U*0.66,0.109,E*5.76];X(G,O,q,K,N),S7($,Y,q,N,0.041),X(G,O,[0,0.36,E*5.8],H);let M=[0,0.449,0],R=[0,0.443,E*7.49];if(X([U*2.218,0.459,0],M,R,Y,[U*0.665,0.44,E*5.79]),X(O,q,R,H),X([U*2.218,0.459,0],[U*0.665,0.44,E*5.79],q,K,N),!W&&E===-1)X([0,0.42,-5.56],q,[U*0.75,0.448,-5.7],Y)}}if(W){for(let U of[-1,1])X([U*1.88,0.75,0],[0,0.49,4.59],[0,4.69,0.06],Y),X([U*1.88,0.75,0],[0,0.49,-4.59],[0,4.69,0.06],H);$.scale.setScalar(0.0248)}else{G0($,H,0,0.39,0,1.17,0.089,11.88);for(let U of[-1,1]){let G=[U*1.92,1.58,-0.61];X([U*2.16,0.45,-0.04],[U*1.03,0.451,-3.43],G,H),X([U*2.16,0.45,-0.04],[U*1.73,0.46,1.61],G,Y)}}return x7($)}function yY(J){let Q=t0(J,0,0.21,13.43);for(let K=0;K<6;K++){let H=t0(Q,0,K*4.29,0);G0(H,K%2?C6.teal:C6.deck,0,1.97,1,13.44,4.3,4.98),G0(H,C6.dark,0,4,1,13.98,0.37,5.51);for(let Y=-2;Y<=2;Y++){if(Y===0&&K===1)continue;let X=Y*2.48;G0(H,C6.brass,X,2.1,-1.546,1.54,2.54,0.18),G0(H,C6.light,X,2.1,-1.69,1.4,2.34,0.039),G0(H,C6.deck,X,2.1,-1.73,0.056,2.34,0.068),G0(H,C6.deck,X,2.58,-1.73,1.44,0.093,0.069)}x7(H)}let W=t0(J);vJ(W,{c:T0(0,4.36,10.06),yaw:k0,w:4.54,h:4.54,circle:!0});let $=t0(J,3.54,0.18,-6.68);vJ($,{c:T0(0,0,0),yaw:k0,w:2.4,h:3.74}),vJ($,{c:T0(0,0,0),yaw:0,w:2.4,h:3.74}),x7($);let Z=[];for(let K=0;K<57;K++){let H=G0(J,C6.cream,0,0,0,0.76,0.011,0.58);Z.push(H)}return(K)=>{let H=K.shore?O6(1.37,16,K.time-K.arrival):0;Q.children.forEach((Y,X)=>{let U=O6(X*0.058,0.62+X*0.07,H);Y.rotation.set(U*0.87,U*k0*0.54,U*0.2),Y.position.y=X*4.29+13*U,Y.scale.set(1-U,1-U**0.65,1-U),Y.visible=U<0.999}),W.visible=H<0.36,W.scale.setScalar(1-O6(0,0.36,H));for(let Y=0;Y<Z.length;Y++){let X=Z[Y],U=O6(Y/121,0.56+Y/130,H);if(X.visible=U>0&&U<1,X.visible)X.position.set(r0(Y*2.39+U*5)*(4+U*11),2+Y%6*3.76+U*15,12-U*20+_0(Y+U*3)*6),X.rotation.set(Y+5*U,8*U+Y,Y*3+U*8)}}}function vY(J,Q){let W=new o6(Q?3.4:12,Q?6.6:16.42,76,103);W.rotateX(-k0/2);let $=new U7({transparent:!0,depthWrite:!1,side:f6,uniforms:{time:{value:0},hall:{value:Q?1:0}},vertexShader:`
   varying vec3 pos;
   uniform float time,hall;
   void main(){
    vec3 a=position;
    float wave=.044*sin(a.x*4.+time*2.7+a.z*2.)+.07*sin(a.z*2.4-time*2.)+.033*sin(a.x*3.-a.z*4.-time*2.);
    float height=.36+wave+.124*cos(a.x*1.52+time*2.);
    if(hall>0.){
     float dip=a.z+3.3;
     height=(height+.39*exp(-pow(abs(dip-1.42-.56*sin(time*1.3)),2.))*sin(time+a.x*2.))*pow(max(0.,1.-dip/6.62),2.);
     height=max(.043,height);
    }else height+=1.13*exp(-pow(abs(a.z-5.22-.61*sin(.86*time)),2.)*.88)*(.77+.21*cos(a.x*2.+time*1.37));
    a.y=height;
    pos=(modelMatrix*vec4(a,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,fragmentShader:`
   varying vec3 pos;
   uniform float time,hall;
   void main(){
    vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
    n=normalize(n+vec3(.039*sin(24.*pos.x+5.*sin(pos.z*4.-time)-time*1.83),0.,.079*cos(17.*pos.z+sin(pos.x*12.)+time)));
    vec3 view=normalize(cameraPosition-pos);
    vec3 r=reflect(-view,n);
    float ca=.5+.5*sin(r.x*16.+3.*r.y+pos.z*2.4+sin(pos.x*8.+time*2.)*1.32);
    float c=pow(ca,3.)*pow(.5+.5*sin(6.*pos.x+time*2.7+r.z*13.),2.);
    float f=pow(1.-abs(dot(n,view)),2.);
    vec3 color=mix(vec3(.002,.128,.21),vec3(.034,.65,.64),.33+.18*sin(pos.x*1.7+time)+.21*pos.y+ca*.19);
    color+=.209*vec3(.08,.51,.5)*pow(max(0.,sin(pos.x*11.+pos.z*7.+sin(pos.z*4.+time*1.76)*3.+time)),6.);
    color+=c*vec3(.341,.472,.384)+vec3(.75,.59,.32)*smoothstep(.72,.99,r.x+ca*.196)*.86;
    color+=vec3(.21,.31,.34)*f;
    color+=smoothstep(.83,1.58,pos.y)*vec3(.39,.64,.59)*ca;
    gl_FragColor=vec4(color,(.743+f*.23)*mix(1.,1.-smoothstep(-6.5,-1.5,pos.z),hall));
    #include <colorspace_fragment>
   }`});return c6(J,W,$,Q?1.74:0,0,Q?-4.72:0),$.uniforms.time}function fY(J){let Q=[vY(J[0],!0),vY(J[1],!1)],W=new a7(1,10,7),$=new G6,Z=[];for(let Y=0;Y<4;Y++){let X=Y===2?377:Y===3?39:170,U=b0(7462618,0.38,0.11);U.emissive=new j0(1131591);let G=new M1(W,U,X);G.frustumCulled=!1,J[Y].add(G),Z.push(G)}let K=e7(64,64,(Y)=>{let X=Y.createRadialGradient(32,32,1,32,32,32);X.addColorStop(0,"#fff"),X.addColorStop(0.26,"#ffffffe6"),X.addColorStop(1,"#ffffff00"),Y.fillStyle=X,Y.fillRect(0,0,64,64)}),H=J.map((Y,X)=>{let U=X===2?3600:540,G=new k6,N=[];for(let q=0;q<U;q++)N.push((K0()-0.5)*12,K0()*(X===2?11.8:5.6),8-K0()*(X===2?98:17));G.setAttribute("position",new Q6(N,3));let E=new V1(G,new I9({map:K,color:16770213,size:0.037,transparent:!0,opacity:0.58,depthWrite:!1,blending:_9}));return Y.add(E),E});return(Y)=>{Q.forEach((X)=>X.value=Y.time);for(let X=0;X<4;X++){let U=Z[X],G=Y.time;H[X].position.set(0.25*_0(G*0.4),0.23*r0(G*0.6),0.21*_0(G*0.7));for(let N=0;N<U.count;N++){let E=0.012+0.058*(0.5+0.5*_0(7.23*N))**3,q=(N*0.6180339+G*(0.098+E))%1;if(X===2)$.position.set(4.44*_0(N*4.69+0.561*G),5.9+4.16*r0(N*1.425+0.68*G),-87*q);else if(X===3)$.position.set(2.25*r0(q*k0*2),2.27+2.25*_0(q*k0*2),-7.63+0.148*_0(N+G));else $.position.set(X===1?4.6*_0(N*32.832+G*0.14):1.74+1.54*_0(N*1.894+G*0.22),0.29+q*5.14,X===1?5.55+1.6*r0(N+G*0.45):-7.77+q*3.92+0.19*r0(N));$.scale.set(E,E*(X<2?1.46:1),E),$.updateMatrix(),U.setMatrixAt(N,$.matrix)}U.instanceMatrix.needsUpdate=!0}}}var QO=()=>new I,o$=()=>new q6,T1=(J)=>J.getWorldPosition(QO());function yJ(J,Q,W,$=1){let Z=T1(J),K=T1(Q).sub(Z).normalize(),H=W.clone().sub(Z).normalize(),Y=o$().setFromUnitVectors(K,H).multiply(J.getWorldQuaternion(o$())).premultiply(J.parent.getWorldQuaternion(o$()).invert());J.quaternion.slerp(Y,$),J.updateWorldMatrix(!1,!0)}function a$(J,Q,W,$,Z,K=1){let H=T1(J),Y=T1(Q),X=T1(W),U=H.distanceTo(Y),G=Y.distanceTo(X),N=$.clone().sub(H),E=Y8.clamp(N.length(),Math.abs(U-G)+0.0001,U+G-0.0001);N.normalize();let q=Z.clone().addScaledVector(N,-Z.dot(N)).normalize(),O=(U*U+E*E-G*G)/(2*E),M=Math.sqrt(Math.max(0,U*U-O*O)),R=H.clone().addScaledVector(N,O).addScaledVector(q,M);return yJ(J,Q,R,K),yJ(Q,W,$,K),T1(W).distanceTo($)}function hY(J){let Q=new Map,W=new Map,$=J.clone();return bY(J,$,function(Z,K){Q.set(K,Z),W.set(Z,K)}),$.traverse(function(Z){if(!Z.isSkinnedMesh)return;let K=Z,H=Q.get(Z),Y=H.skeleton.bones;K.skeleton=H.skeleton.clone(),K.bindMatrix.copy(H.bindMatrix),K.skeleton.bones=Y.map(function(X){return W.get(X)}),K.bind(K.skeleton,K.bindMatrix)}),$}function bY(J,Q,W){W(J,Q);for(let $=0;$<J.children.length;$++)bY(J.children[$],Q.children[$],W)}class $Z extends j8{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new cY(Q)}),this.register(function(Q){return new nY(Q)}),this.register(function(Q){return new sY(Q)}),this.register(function(Q){return new WX(Q)}),this.register(function(Q){return new $X(Q)}),this.register(function(Q){return new ZX(Q)}),this.register(function(Q){return new oY(Q)}),this.register(function(Q){return new aY(Q)}),this.register(function(Q){return new rY(Q)}),this.register(function(Q){return new tY(Q)}),this.register(function(Q){return new dY(Q)}),this.register(function(Q){return new eY(Q)}),this.register(function(Q){return new iY(Q)}),this.register(function(Q){return new QX(Q)}),this.register(function(Q){return new JX(Q)}),this.register(function(Q){return new mY(Q)}),this.register(function(Q){return new JZ(Q,o0.EXT_MESHOPT_COMPRESSION)}),this.register(function(Q){return new JZ(Q,o0.KHR_MESHOPT_COMPRESSION)}),this.register(function(Q){return new KX(Q)})}load(J,Q,W,$){let Z=this,K;if(this.resourcePath!=="")K=this.resourcePath;else if(this.path!==""){let X=K9.extractUrlBase(J);K=K9.resolveURL(X,this.path)}else K=K9.extractUrlBase(J);this.manager.itemStart(J);let H=function(X){if($)$(X);else console.error(X);Z.manager.itemError(J),Z.manager.itemEnd(J)},Y=new VJ(this.manager);Y.setPriority(this.priority),Y.setCache(this.cache),Y.setPath(this.path),Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setWithCredentials(this.withCredentials),Y.load(J,function(X){try{Z.parse(X,K,function(U){Q(U),Z.manager.itemEnd(J)},H)}catch(U){H(U)}},W,H)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,W,$){let Z,K={},H={},Y=new TextDecoder;if(typeof J==="string")Z=JSON.parse(J);else if(J instanceof ArrayBuffer)if(Y.decode(new Uint8Array(J,0,4))===HX){try{K[o0.KHR_BINARY_GLTF]=new YX(J)}catch(G){if($)$(G);return}Z=JSON.parse(K[o0.KHR_BINARY_GLTF].content)}else Z=JSON.parse(Y.decode(J));else Z=J;if(Z.asset===void 0||Z.asset.version[0]<2){if($)$(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let X=new NX(Z,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});X.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let G=this.pluginCallbacks[U](X);if(!G.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");H[G.name]=G,K[G.name]=!0}if(Z.extensionsUsed)for(let U=0;U<Z.extensionsUsed.length;++U){let G=Z.extensionsUsed[U],N=Z.extensionsRequired||[];switch(G){case o0.KHR_MATERIALS_UNLIT:K[G]=new uY;break;case o0.KHR_DRACO_MESH_COMPRESSION:K[G]=new XX(Z,this.dracoLoader);break;case o0.KHR_TEXTURE_TRANSFORM:K[G]=new UX;break;case o0.KHR_MESH_QUANTIZATION:K[G]=new GX;break;default:if(N.indexOf(G)>=0&&H[G]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+G+'".')}}X.setExtensions(K),X.setPlugins(H),X.parse(W,$)}parseAsync(J,Q){let W=this;return new Promise(function($,Z){W.parse(J,Q,$,Z)})}}function WO(){let J={};return{get:function(Q){return J[Q]},add:function(Q,W){J[Q]=W},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}function I6(J,Q,W){let $=J.json.materials[Q];if($.extensions&&$.extensions[W])return $.extensions[W];return null}var o0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class mY{constructor(J){this.parser=J,this.name=o0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let W=0,$=Q.length;W<$;W++){let Z=Q[W];if(Z.extensions&&Z.extensions[this.name]&&Z.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,Z.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,W="light:"+J,$=Q.cache.get(W);if($)return $;let Z=Q.json,Y=((Z.extensions&&Z.extensions[this.name]||{}).lights||[])[J],X,U=new j0(16777215);if(Y.color!==void 0)U.setRGB(Y.color[0],Y.color[1],Y.color[2],z7);let G=Y.range!==void 0?Y.range:0;switch(Y.type){case"directional":X=new C1(U),X.target.position.set(0,0,-1),X.add(X.target);break;case"point":X=new Z9(U),X.distance=G;break;case"spot":X=new oQ(U),X.distance=G,Y.spot=Y.spot||{},Y.spot.innerConeAngle=Y.spot.innerConeAngle!==void 0?Y.spot.innerConeAngle:0,Y.spot.outerConeAngle=Y.spot.outerConeAngle!==void 0?Y.spot.outerConeAngle:Math.PI/4,X.angle=Y.spot.outerConeAngle,X.penumbra=1-Y.spot.innerConeAngle/Y.spot.outerConeAngle,X.target.position.set(0,0,-1),X.add(X.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+Y.type)}if(X.position.set(0,0,0),R8(X,Y),Y.intensity!==void 0)X.intensity=Y.intensity;return X.name=Q.createUniqueName(Y.name||"light_"+J),$=Promise.resolve(X),Q.cache.add(W,$),$}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,W=this.parser,Z=W.json.nodes[J],H=(Z.extensions&&Z.extensions[this.name]||{}).light;if(H===void 0)return null;return this._loadLight(H).then(function(Y){return W._getNodeRef(Q.cache,H,Y)})}}class uY{constructor(){this.name=o0.KHR_MATERIALS_UNLIT}getMaterialType(){return d6}extendParams(J,Q,W){let $=[];J.color=new j0(1,1,1),J.opacity=1;let Z=Q.pbrMetallicRoughness;if(Z){if(Array.isArray(Z.baseColorFactor)){let K=Z.baseColorFactor;J.color.setRGB(K[0],K[1],K[2],z7),J.opacity=K[3]}if(Z.baseColorTexture!==void 0)$.push(W.assignTexture(J,"map",Z.baseColorTexture,i6))}return Promise.all($)}}class dY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();if(W.emissiveStrength!==void 0)Q.emissiveIntensity=W.emissiveStrength;return Promise.resolve()}}class cY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){return I6(this.parser,J,this.name)!==null?B7:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.clearcoatFactor!==void 0)Q.clearcoat=W.clearcoatFactor;if(W.clearcoatTexture!==void 0)$.push(this.parser.assignTexture(Q,"clearcoatMap",W.clearcoatTexture));if(W.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=W.clearcoatRoughnessFactor;if(W.clearcoatRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"clearcoatRoughnessMap",W.clearcoatRoughnessTexture));if(W.clearcoatNormalTexture!==void 0){if($.push(this.parser.assignTexture(Q,"clearcoatNormalMap",W.clearcoatNormalTexture)),W.clearcoatNormalTexture.scale!==void 0){let Z=W.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new U0(Z,Z)}}return Promise.all($)}}class nY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(J){return I6(this.parser,J,this.name)!==null?B7:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.diffuseRoughness=W.diffuseRoughnessFactor!==void 0?W.diffuseRoughnessFactor:0,W.diffuseRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"diffuseRoughnessMap",W.diffuseRoughnessTexture));return Promise.all($)}}class sY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_DISPERSION}getMaterialType(J){return I6(this.parser,J,this.name)!==null?B7:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();return Q.dispersion=W.dispersion!==void 0?W.dispersion:0,Promise.resolve()}}class iY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){return I6(this.parser,J,this.name)!==null?B7:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.iridescenceFactor!==void 0)Q.iridescence=W.iridescenceFactor;if(W.iridescenceTexture!==void 0)$.push(this.parser.assignTexture(Q,"iridescenceMap",W.iridescenceTexture));if(W.iridescenceIor!==void 0)Q.iridescenceIOR=W.iridescenceIor;if(W.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessMinimum=W.iridescenceThicknessMinimum;if(W.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessMaximum=W.iridescenceThicknessMaximum;if(W.iridescenceThicknessTexture!==void 0)$.push(this.parser.assignTexture(Q,"iridescenceThicknessMap",W.iridescenceThicknessTexture));return Promise.all($)}}class oY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_SHEEN}getMaterialType(J){return I6(this.parser,J,this.name)!==null?B7:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.sheenColor=new j0(0,0,0),Q.sheenRoughness=0,Q.sheen=1,W.sheenColorFactor!==void 0){let Z=W.sheenColorFactor;Q.sheenColor.setRGB(Z[0],Z[1],Z[2],z7)}if(W.sheenRoughnessFactor!==void 0)Q.sheenRoughness=W.sheenRoughnessFactor;if(W.sheenColorTexture!==void 0)$.push(this.parser.assignTexture(Q,"sheenColorMap",W.sheenColorTexture,i6));if(W.sheenRoughnessTexture!==void 0)$.push(this.parser.assignTexture(Q,"sheenRoughnessMap",W.sheenRoughnessTexture));return Promise.all($)}}class aY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){return I6(this.parser,J,this.name)!==null?B7:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.transmissionFactor!==void 0)Q.transmission=W.transmissionFactor;if(W.transmissionTexture!==void 0)$.push(this.parser.assignTexture(Q,"transmissionMap",W.transmissionTexture));return Promise.all($)}}class rY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_VOLUME}getMaterialType(J){return I6(this.parser,J,this.name)!==null?B7:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.thickness=W.thicknessFactor!==void 0?W.thicknessFactor:0,W.thicknessTexture!==void 0)$.push(this.parser.assignTexture(Q,"thicknessMap",W.thicknessTexture));Q.attenuationDistance=W.attenuationDistance||1/0;let Z=W.attenuationColor||[1,1,1];return Q.attenuationColor=new j0().setRGB(Z[0],Z[1],Z[2],z7),Promise.all($)}}class tY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_IOR}getMaterialType(J){return I6(this.parser,J,this.name)!==null?B7:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();if(Q.ior=W.ior!==void 0?W.ior:1.5,Q.ior===0)Q.ior=1000;return Promise.resolve()}}class eY{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_SPECULAR}getMaterialType(J){return I6(this.parser,J,this.name)!==null?B7:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.specularIntensity=W.specularFactor!==void 0?W.specularFactor:1,W.specularTexture!==void 0)$.push(this.parser.assignTexture(Q,"specularIntensityMap",W.specularTexture));let Z=W.specularColorFactor||[1,1,1];if(Q.specularColor=new j0().setRGB(Z[0],Z[1],Z[2],z7),W.specularColorTexture!==void 0)$.push(this.parser.assignTexture(Q,"specularColorMap",W.specularColorTexture,i6));return Promise.all($)}}class JX{constructor(J){this.parser=J,this.name=o0.EXT_MATERIALS_BUMP}getMaterialType(J){return I6(this.parser,J,this.name)!==null?B7:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(Q.bumpScale=W.bumpFactor!==void 0?W.bumpFactor:1,W.bumpTexture!==void 0)$.push(this.parser.assignTexture(Q,"bumpMap",W.bumpTexture));return Promise.all($)}}class QX{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){return I6(this.parser,J,this.name)!==null?B7:null}extendMaterialParams(J,Q){let W=I6(this.parser,J,this.name);if(W===null)return Promise.resolve();let $=[];if(W.anisotropyStrength!==void 0)Q.anisotropy=W.anisotropyStrength;if(W.anisotropyRotation!==void 0)Q.anisotropyRotation=W.anisotropyRotation;if(W.anisotropyTexture!==void 0)$.push(this.parser.assignTexture(Q,"anisotropyMap",W.anisotropyTexture));return Promise.all($)}}class WX{constructor(J){this.parser=J,this.name=o0.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,W=Q.json,$=W.textures[J];if(!$.extensions||!$.extensions[this.name])return null;let Z=$.extensions[this.name],K=Q.options.ktx2Loader;if(!K)if(W.extensionsRequired&&W.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,Z.source,K)}}class $X{constructor(J){this.parser=J,this.name=o0.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,W=this.parser,$=W.json,Z=$.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=$.images[K.source],Y=W.textureLoader;if(H.uri){let X=W.options.manager.getHandler(H.uri);if(X!==null)Y=X}return W.loadTextureImage(J,K.source,Y)}}class ZX{constructor(J){this.parser=J,this.name=o0.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,W=this.parser,$=W.json,Z=$.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=$.images[K.source],Y=W.textureLoader;if(H.uri){let X=W.options.manager.getHandler(H.uri);if(X!==null)Y=X}return W.loadTextureImage(J,K.source,Y)}}class JZ{constructor(J,Q){this.name=Q,this.parser=J}loadBufferView(J){let Q=this.parser.json,W=Q.bufferViews[J];if(W.extensions&&W.extensions[this.name]){let $=W.extensions[this.name],Z=this.parser.getDependency("buffer",$.buffer),K=this.parser.options.meshoptDecoder;if(!K||!K.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return Z.then(function(H){let Y=$.byteOffset||0,X=$.byteLength||0,U=$.count,G=$.byteStride,N=new Uint8Array(H,Y,X);if(K.decodeGltfBufferAsync)return K.decodeGltfBufferAsync(U,G,N,$.mode,$.filter).then(function(E){return E.buffer});else return K.ready.then(function(){let E=new ArrayBuffer(U*G);return K.decodeGltfBuffer(new Uint8Array(E),U,G,N,$.mode,$.filter),E})})}else return null}}class KX{constructor(J){this.name=o0.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,W=Q.nodes[J];if(!W.extensions||!W.extensions[this.name]||W.mesh===void 0)return null;let $=Q.meshes[W.mesh];for(let X of $.primitives)if(X.mode!==g7.TRIANGLES&&X.mode!==g7.TRIANGLE_STRIP&&X.mode!==g7.TRIANGLE_FAN&&X.mode!==void 0)return null;let K=W.extensions[this.name].attributes,H=[],Y={};for(let X in K)H.push(this.parser.getDependency("accessor",K[X]).then((U)=>{return Y[X]=U,Y[X]}));if(H.length<1)return null;return H.push(this.parser.createNodeMesh(J)),Promise.all(H).then((X)=>{let U=X.pop(),G=U.isGroup?U.children:[U],N=X[0].count,E=[];for(let q of G){let O=new g0,M=new I,R=new q6,F=new I(1,1,1),D=new M1(q.geometry,q.material,N);for(let V=0;V<N;V++){if(Y.TRANSLATION)M.fromBufferAttribute(Y.TRANSLATION,V);if(Y.ROTATION)R.fromBufferAttribute(Y.ROTATION,V);if(Y.SCALE)F.fromBufferAttribute(Y.SCALE,V);D.setMatrixAt(V,O.compose(M,R,F))}let B=null;for(let V in Y)if(V==="_COLOR_0"){let P=Y[V];D.instanceColor=new n8(P.array,P.itemSize,P.normalized)}else if(V!=="TRANSLATION"&&V!=="ROTATION"&&V!=="SCALE"){if(B===null){let w=D.geometry;B=new k6,B.name=w.name;for(let L in w.attributes)B.setAttribute(L,w.attributes[L]);for(let L in w.morphAttributes)B.morphAttributes[L]=w.morphAttributes[L];if(w.index!==null)B.setIndex(w.index);B.morphTargetsRelative=w.morphTargetsRelative;for(let L of w.groups)B.addGroup(L.start,L.count,L.materialIndex);if(w.boundingBox!==null)B.boundingBox=w.boundingBox.clone();if(w.boundingSphere!==null)B.boundingSphere=w.boundingSphere.clone();B.drawRange.start=w.drawRange.start,B.drawRange.count=w.drawRange.count,B.userData=Object.assign({},w.userData),D.geometry=B}let P=Y[V];B.setAttribute(V,new n8(P.array,P.itemSize,P.normalized))}G6.prototype.copy.call(D,q),this.parser.assignFinalMaterial(D),E.push(D)}if(U.isGroup)return U.clear(),U.add(...E),U;return E[0]})}}var HX="glTF",fJ=12,xY={JSON:1313821514,BIN:5130562};class YX{constructor(J){this.name=o0.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,fJ),W=new TextDecoder;if(this.header={magic:W.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==HX)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let $=this.header.length-fJ,Z=new DataView(J,fJ),K=0;while(K<$){let H=Z.getUint32(K,!0);K+=4;let Y=Z.getUint32(K,!0);if(K+=4,Y===xY.JSON){let X=new Uint8Array(J,fJ+K,H);this.content=W.decode(X)}else if(Y===xY.BIN){let X=fJ+K;this.body=J.slice(X,X+H)}K+=H}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class XX{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=o0.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let W=this.json,$=this.dracoLoader,Z=J.extensions[this.name].bufferView,K=J.extensions[this.name].attributes,H={},Y={},X={};for(let U in K){let G=QZ[U]||U.toLowerCase();H[G]=K[U]}for(let U in J.attributes){let G=QZ[U]||U.toLowerCase();if(K[U]!==void 0){let N=W.accessors[J.attributes[U]],E=S1[N.componentType];X[G]=E.name,Y[G]=N.normalized===!0}}return Q.getDependency("bufferView",Z).then(function(U){return new Promise(function(G,N){$.decodeDracoFile(U,function(E){for(let q in E.attributes){let O=E.attributes[q],M=Y[q];if(M!==void 0)O.normalized=M}G(E)},H,X,z7,N)})})}}class UX{constructor(){this.name=o0.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);if(Q.rotation!==void 0){let W=Math.cos(J.rotation),$=Math.sin(J.rotation);J.matrix.set(J.repeat.x*W,J.repeat.y*$,J.offset.x,-J.repeat.x*$,J.repeat.y*W,J.offset.y,0,0,1),J.matrixAutoUpdate=!1}return J.needsUpdate=!0,J}}class GX{constructor(){this.name=o0.KHR_MESH_QUANTIZATION}}class ZZ extends S8{constructor(J,Q,W,$){super(J,Q,W,$)}copySampleValue_(J){let Q=this.resultBuffer,W=this.sampleValues,$=this.valueSize,Z=J*$*3+$;for(let K=0;K!==$;K++)Q[K]=W[Z+K];return Q}interpolate_(J,Q,W,$){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=H*2,X=H*3,U=$-Q,G=(W-Q)/U,N=G*G,E=N*G,q=J*X,O=q-X,M=-2*E+3*N,R=E-N,F=1-M,D=R-N+G;for(let B=0;B!==H;B++){let V=K[O+B+H],P=K[O+B+Y]*U,w=K[q+B+H],L=K[q+B]*U;Z[B]=F*V+D*P+M*w+R*L}return Z}}var $O=new q6;class EX extends ZZ{interpolate_(J,Q,W,$){let Z=super.interpolate_(J,Q,W,$);return $O.fromArray(Z).normalize().toArray(Z),Z}}var g7={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},S1={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gY={9728:n7,9729:H7,9984:MQ,9985:q1,9986:C9,9987:s7},pY={33071:N1,33648:LQ,10497:Z8},r$={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},QZ={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},G9={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ZO={CUBICSPLINE:void 0,LINEAR:PQ,STEP:lW},t$={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function KO(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new t8({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:s8});return J.DefaultMaterial}function y9(J,Q,W){for(let $ in W.extensions)if(J[$]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[$]=W.extensions[$]}function R8(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function HO(J,Q,W){let $=!1,Z=!1,K=!1;for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if(N.POSITION!==void 0)$=!0;if(N.NORMAL!==void 0)Z=!0;if(N.COLOR_0!==void 0)K=!0;if($&&Z&&K)break}if(!$&&!Z&&!K)return Promise.resolve(J);let H=[],Y=[],X=[];for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if($){let E=N.POSITION!==void 0?W.getDependency("accessor",N.POSITION):J.attributes.position;H.push(E)}if(Z){let E=N.NORMAL!==void 0?W.getDependency("accessor",N.NORMAL):J.attributes.normal;Y.push(E)}if(K){let E=N.COLOR_0!==void 0?W.getDependency("accessor",N.COLOR_0):J.attributes.color;X.push(E)}}return Promise.all([Promise.all(H),Promise.all(Y),Promise.all(X)]).then(function(U){let G=U[0],N=U[1],E=U[2];if($)J.morphAttributes.position=G;if(Z)J.morphAttributes.normal=N;if(K)J.morphAttributes.color=E;return J.morphTargetsRelative=!0,J})}function YO(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let W=0,$=Q.weights.length;W<$;W++)J.morphTargetInfluences[W]=Q.weights[W];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let W=Q.extras.targetNames;if(J.morphTargetInfluences.length===W.length){J.morphTargetDictionary={};for(let $=0,Z=W.length;$<Z;$++)J.morphTargetDictionary[W[$]]=$}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function XO(J){let Q,W=J.extensions&&J.extensions[o0.KHR_DRACO_MESH_COMPRESSION];if(W)Q="draco:"+W.bufferView+":"+W.indices+":"+e$(W.attributes);else Q=J.indices+":"+e$(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let $=0,Z=J.targets.length;$<Z;$++)Q+=":"+e$(J.targets[$]);return Q}function e$(J){let Q="",W=Object.keys(J).sort();for(let $=0,Z=W.length;$<Z;$++)Q+=W[$]+":"+J[W[$]]+";";return Q}function WZ(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function UO(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var GO=new g0;class NX{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new WO,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let W=!1,$=-1,Z=!1,K=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let H=navigator.userAgent;W=/^((?!chrome|android).)*safari/i.test(H)===!0;let Y=H.match(/Version\/(\d+)/);$=W&&Y?parseInt(Y[1],10):-1,Z=H.indexOf("Firefox")>-1,K=Z?H.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||W&&$<17||Z&&K<98)this.textureLoader=new $9(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new aQ(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new VJ(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let W=this,$=this.json,Z=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(K){return K._markDefs&&K._markDefs()}),Promise.all(this._invokeAll(function(K){return K.beforeRoot&&K.beforeRoot()})).then(function(){return Promise.all([W.getDependencies("scene"),W.getDependencies("animation"),W.getDependencies("camera")])}).then(function(K){let H={scene:K[0][$.scene||0],scenes:K[0],animations:K[1],cameras:K[2],asset:$.asset,parser:W,userData:{}};return y9(Z,H,$),R8(H,$),Promise.all(W._invokeAll(function(Y){return Y.afterRoot&&Y.afterRoot(H)})).then(function(){for(let Y of H.scenes)Y.updateMatrixWorld();J(H)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],W=this.json.meshes||[];for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$].joints;for(let H=0,Y=K.length;H<Y;H++)J[K[H]].isBone=!0}for(let $=0,Z=J.length;$<Z;$++){let K=J[$];if(K.mesh!==void 0){if(this._addNodeRef(this.meshCache,K.mesh),K.skin!==void 0)W[K.mesh].isSkinnedMesh=!0}if(K.camera!==void 0)this._addNodeRef(this.cameraCache,K.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,W){if(J.refs[Q]<=1)return W;let $=W.clone(),Z=(K,H)=>{let Y=this.associations.get(K);if(Y!=null)this.associations.set(H,Y);for(let[X,U]of K.children.entries())Z(U,H.children[X])};return Z(W,$),$.name+="_instance_"+J.uses[Q]++,$}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let W=0;W<Q.length;W++){let $=J(Q[W]);if($)return $}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let W=[];for(let $=0;$<Q.length;$++){let Z=J(Q[$]);if(Z)W.push(Z)}return W}getDependency(J,Q){let W=J+":"+Q,$=this.cache.get(W);if(!$){switch(J){case"scene":$=this.loadScene(Q);break;case"node":$=this._invokeOne(function(Z){return Z.loadNode&&Z.loadNode(Q)});break;case"mesh":$=this._invokeOne(function(Z){return Z.loadMesh&&Z.loadMesh(Q)});break;case"accessor":$=this.loadAccessor(Q);break;case"bufferView":$=this._invokeOne(function(Z){return Z.loadBufferView&&Z.loadBufferView(Q)});break;case"buffer":$=this.loadBuffer(Q);break;case"material":$=this._invokeOne(function(Z){return Z.loadMaterial&&Z.loadMaterial(Q)});break;case"texture":$=this._invokeOne(function(Z){return Z.loadTexture&&Z.loadTexture(Q)});break;case"skin":$=this.loadSkin(Q);break;case"animation":$=this._invokeOne(function(Z){return Z.loadAnimation&&Z.loadAnimation(Q)});break;case"camera":$=this.loadCamera(Q);break;default:if($=this._invokeOne(function(Z){return Z!=this&&Z.getDependency&&Z.getDependency(J,Q)}),!$)throw Error("Unknown type: "+J);break}this.cache.add(W,$)}return $}getDependencies(J){let Q=this.cache.get(J);if(!Q){let W=this,$=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all($.map(function(Z,K){return W.getDependency(J,K)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],W=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[o0.KHR_BINARY_GLTF].body);let $=this.options;return new Promise(function(Z,K){W.load(K9.resolveURL(Q.uri,$.path),Z,void 0,function(){K(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function(W){let $=Q.byteLength||0,Z=Q.byteOffset||0;return W.slice(Z,Z+$)})}loadAccessor(J){let Q=this,W=this.json,$=this.json.accessors[J];if($.bufferView===void 0&&$.sparse===void 0){let K=r$[$.type],H=S1[$.componentType],Y=$.normalized===!0,X=new H($.count*K);return Promise.resolve(new s6(X,K,Y))}let Z=[];if($.bufferView!==void 0)Z.push(this.getDependency("bufferView",$.bufferView));else Z.push(null);if($.sparse!==void 0)Z.push(this.getDependency("bufferView",$.sparse.indices.bufferView)),Z.push(this.getDependency("bufferView",$.sparse.values.bufferView));return Promise.all(Z).then(function(K){let H=K[0],Y=r$[$.type],X=S1[$.componentType],U=X.BYTES_PER_ELEMENT,G=U*Y,N=$.byteOffset||0,E=$.bufferView!==void 0?W.bufferViews[$.bufferView].byteStride:void 0,q=$.normalized===!0,O,M;if(E&&E!==G){let R=Math.floor(N/E),F="InterleavedBuffer:"+$.bufferView+":"+$.componentType+":"+R+":"+$.count,D=Q.cache.get(F);if(!D)O=new X(H,R*E,$.count*E/U),D=new R1(O,E/U),Q.cache.add(F,D);M=new c8(D,Y,N%E/U,q)}else{if(H===null)O=new X($.count*Y);else O=new X(H,N,$.count*Y);M=new s6(O,Y,q)}if($.sparse!==void 0){let R=r$.SCALAR,F=S1[$.sparse.indices.componentType],D=$.sparse.indices.byteOffset||0,B=$.sparse.values.byteOffset||0,V=new F(K[1],D,$.sparse.count*R),P=new X(K[2],B,$.sparse.count*Y);if(H!==null)M=new s6(M.array.slice(),M.itemSize,M.normalized);M.normalized=!1;for(let w=0,L=V.length;w<L;w++){let C=V[w];if(M.setX(C,P[w*Y]),Y>=2)M.setY(C,P[w*Y+1]);if(Y>=3)M.setZ(C,P[w*Y+2]);if(Y>=4)M.setW(C,P[w*Y+3]);if(Y>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=q}return M})}loadTexture(J){let Q=this.json,W=this.options,Z=Q.textures[J].source,K=Q.images[Z],H=this.textureLoader;if(K.uri){let Y=W.manager.getHandler(K.uri);if(Y!==null)H=Y}return this.loadTextureImage(J,Z,H)}loadTextureImage(J,Q,W){let $=this,Z=this.json,K=Z.textures[J],H=Z.images[Q],Y=(H.uri||H.bufferView)+":"+K.sampler;if(this.textureCache[Y])return this.textureCache[Y];let X=this.loadImageSource(Q,W).then(function(U){if(U.flipY=!1,U.name=K.name||H.name||"",U.name===""&&typeof H.uri==="string"&&H.uri.startsWith("data:image/")===!1)U.name=H.uri;let N=(Z.samplers||{})[K.sampler]||{};return U.magFilter=gY[N.magFilter]||H7,U.minFilter=gY[N.minFilter]||s7,U.wrapS=pY[N.wrapS]||Z8,U.wrapT=pY[N.wrapT]||Z8,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==n7&&U.minFilter!==H7,$.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[Y]=X,X}loadImageSource(J,Q){let W=this,$=this.json,Z=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((N)=>N.clone());let K=$.images[J],H=self.URL||self.webkitURL,Y=K.uri||"",X=!1,U;if(Q.isKTX2Loader===!0&&K.bufferView!==void 0)U=W.getDependency("bufferView",K.bufferView).then(function(N){return new Promise(function(E,q){Q.parse(N,E,q)})});else{if(K.bufferView!==void 0)Y=W.getDependency("bufferView",K.bufferView).then(function(N){X=!0;let E=new Blob([N],{type:K.mimeType});return Y=H.createObjectURL(E),Y});else if(K.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");U=Promise.resolve(Y).then(function(N){return new Promise(function(E,q){let O=E;if(Q.isImageBitmapLoader===!0)O=function(M){let R=new w6(M);R.needsUpdate=!0,E(R)};Q.load(K9.resolveURL(N,Z.path),O,void 0,q)})})}let G=U.then(function(N){if(X===!0)H.revokeObjectURL(Y);return R8(N,K),N.userData.mimeType=K.mimeType||UO(K.uri),N}).catch(function(N){throw console.error("THREE.GLTFLoader: Couldn't load texture",Y),N});return this.sourceCache[J]=G,G}assignTexture(J,Q,W,$){let Z=this;return this.getDependency("texture",W.index).then(function(K){if(!K)return null;if(W.texCoord!==void 0&&W.texCoord>0)K=K.clone(),K.channel=W.texCoord;if(Z.extensions[o0.KHR_TEXTURE_TRANSFORM]){let H=W.extensions!==void 0?W.extensions[o0.KHR_TEXTURE_TRANSFORM]:void 0;if(H){let Y=Z.associations.get(K);K=Z.extensions[o0.KHR_TEXTURE_TRANSFORM].extendTexture(K,H),Z.associations.set(K,Y)}}if($!==void 0)K.colorSpace=$;return J[Q]=K,K})}assignFinalMaterial(J){let{geometry:Q,material:W}=J,$=Q.attributes.tangent===void 0,Z=Q.attributes.color!==void 0,K=Q.attributes.normal===void 0;if(J.isPoints){let H="PointsMaterial:"+W.uuid,Y=this.cache.get(H);if(!Y)Y=new I9,V7.prototype.copy.call(Y,W),Y.color.copy(W.color),Y.map=W.map,Y.sizeAttenuation=!1,this.cache.add(H,Y);W=Y}else if(J.isLine){let H="LineBasicMaterial:"+W.uuid,Y=this.cache.get(H);if(!Y)Y=new NJ,V7.prototype.copy.call(Y,W),Y.color.copy(W.color),Y.map=W.map,this.cache.add(H,Y);W=Y}if($||Z||K){let H="ClonedMaterial:"+W.uuid+":";if($)H+="derivative-tangents:";if(Z)H+="vertex-colors:";if(K)H+="flat-shading:";let Y=this.cache.get(H);if(!Y){if(Y=W.clone(),Z)Y.vertexColors=!0;if(K)Y.flatShading=!0;if($){if(Y.normalScale)Y.normalScale.y*=-1;if(Y.clearcoatNormalScale)Y.clearcoatNormalScale.y*=-1}this.cache.add(H,Y),this.associations.set(Y,this.associations.get(W))}W=Y}J.material=W}getMaterialType(){return t8}loadMaterial(J){let Q=this,W=this.json,$=this.extensions,Z=W.materials[J],K,H={},Y=Z.extensions||{},X=[];if(Y[o0.KHR_MATERIALS_UNLIT]){let G=$[o0.KHR_MATERIALS_UNLIT];K=G.getMaterialType(),X.push(G.extendParams(H,Z,Q))}else{let G=Z.pbrMetallicRoughness||{};if(H.color=new j0(1,1,1),H.opacity=1,Array.isArray(G.baseColorFactor)){let N=G.baseColorFactor;H.color.setRGB(N[0],N[1],N[2],z7),H.opacity=N[3]}if(G.baseColorTexture!==void 0)X.push(Q.assignTexture(H,"map",G.baseColorTexture,i6));if(H.metalness=G.metallicFactor!==void 0?G.metallicFactor:1,H.roughness=G.roughnessFactor!==void 0?G.roughnessFactor:1,G.metallicRoughnessTexture!==void 0)X.push(Q.assignTexture(H,"metalnessMap",G.metallicRoughnessTexture)),X.push(Q.assignTexture(H,"roughnessMap",G.metallicRoughnessTexture));K=this._invokeOne(function(N){return N.getMaterialType&&N.getMaterialType(J)}),X.push(Promise.all(this._invokeAll(function(N){return N.extendMaterialParams&&N.extendMaterialParams(J,H)})))}if(Z.doubleSided===!0)H.side=f6;let U=Z.alphaMode||t$.OPAQUE;if(U===t$.BLEND)H.transparent=!0,H.depthWrite=!1;else if(H.transparent=!1,U===t$.MASK)H.alphaTest=Z.alphaCutoff!==void 0?Z.alphaCutoff:0.5;if(Z.normalTexture!==void 0&&K!==d6){if(X.push(Q.assignTexture(H,"normalMap",Z.normalTexture)),H.normalScale=new U0(1,1),Z.normalTexture.scale!==void 0){let G=Z.normalTexture.scale;H.normalScale.set(G,G)}}if(Z.occlusionTexture!==void 0&&K!==d6){if(X.push(Q.assignTexture(H,"aoMap",Z.occlusionTexture)),Z.occlusionTexture.strength!==void 0)H.aoMapIntensity=Z.occlusionTexture.strength}if(Z.emissiveFactor!==void 0&&K!==d6){let G=Z.emissiveFactor;H.emissive=new j0().setRGB(G[0],G[1],G[2],z7)}if(Z.emissiveTexture!==void 0&&K!==d6)X.push(Q.assignTexture(H,"emissiveMap",Z.emissiveTexture,i6));return Promise.all(X).then(function(){let G=new K(H);if(Z.name)G.name=Z.name;if(R8(G,Z),Q.associations.set(G,{materials:J}),Z.extensions)y9($,G,Z);return G})}createUniqueName(J){let Q=Y6.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,W=this.extensions,$=this.primitiveCache;function Z(H){return W[o0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(H,Q).then(function(Y){return lY(Y,H,Q)})}let K=[];for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=XO(X),G=$[U];if(G)K.push(G.promise);else{let N;if(X.extensions&&X.extensions[o0.KHR_DRACO_MESH_COMPRESSION])N=Z(X);else N=lY(new k6,X,Q);if(X.mode===g7.TRIANGLE_STRIP)N=N.then((E)=>y$(E,KJ));else if(X.mode===g7.TRIANGLE_FAN)N=N.then((E)=>y$(E,O1));$[U]={primitive:X,promise:N},K.push(N)}}return Promise.all(K)}loadMesh(J){let Q=this,W=this.json,$=this.extensions,Z=W.meshes[J],K=Z.primitives,H=[];for(let Y=0,X=K.length;Y<X;Y++){let U=K[Y].material===void 0?KO(this.cache):this.getDependency("material",K[Y].material);H.push(U)}return H.push(Q.loadGeometries(K)),Promise.all(H).then(async function(Y){let X=Y.slice(0,Y.length-1),U=Y[Y.length-1],G=[];for(let E=0,q=U.length;E<q;E++){let O=U[E],M=K[E],R,F=X[E];if(M.mode===g7.TRIANGLES||M.mode===g7.TRIANGLE_STRIP||M.mode===g7.TRIANGLE_FAN||M.mode===void 0){let D=Z.isSkinnedMesh===!0,B=O.hasAttribute("skinIndex")&&O.hasAttribute("skinWeight");if(D&&B===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(R=D&&B?new vQ(O,F):new h6(O,F),R.isSkinnedMesh===!0)R.normalizeSkinWeights()}else if(M.mode===g7.LINES)R=new fQ(O,F);else if(M.mode===g7.LINE_STRIP)R=new D1(O,F);else if(M.mode===g7.LINE_LOOP)R=new hQ(O,F);else if(M.mode===g7.POINTS)R=new V1(O,F);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);if(Object.keys(R.geometry.morphAttributes).length>0)YO(R,Z);if(R.name=Q.createUniqueName(Z.name||"mesh_"+J),R8(R,Z),M.extensions)y9($,R,M);Q.assignFinalMaterial(R),G.push(R)}for(let E=0,q=G.length;E<q;E++)Q.associations.set(G[E],{meshes:J,primitives:E});if(G.length===1){if(Z.extensions)y9($,G[0],Z);return G[0]}let N=new q7;if(Z.extensions)y9($,N,Z);Q.associations.set(N,{meshes:J});for(let E=0,q=G.length;E<q;E++)N.add(G[E]);return N})}loadCamera(J){let Q,W=this.json.cameras[J],$=W[W.type];if(!$){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(W.type==="perspective")Q=new T6(Y8.radToDeg($.yfov),$.aspectRatio||1,$.znear||1,$.zfar||2000000);else if(W.type==="orthographic")Q=new _1(-$.xmag,$.xmag,$.ymag,-$.ymag,$.znear,$.zfar);if(W.name)Q.name=this.createUniqueName(W.name);return R8(Q,W),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],W=[];for(let $=0,Z=Q.joints.length;$<Z;$++)W.push(this._loadNodeShallow(Q.joints[$]));if(Q.inverseBindMatrices!==void 0)W.push(this.getDependency("accessor",Q.inverseBindMatrices));else W.push(null);return Promise.all(W).then(function($){let Z=$.pop(),K=$,H=[],Y=[];for(let X=0,U=K.length;X<U;X++){let G=K[X];if(G){H.push(G);let N=new g0;if(Z!==null)N.fromArray(Z.array,X*16);Y.push(N)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[X])}return new EJ(H,Y)})}loadAnimation(J){let Q=this.json,W=this,$=Q.animations[J],Z=$.name?$.name:"animation_"+J,K=[],H=[],Y=[],X=[],U=[];for(let G=0,N=$.channels.length;G<N;G++){let E=$.channels[G],q=$.samplers[E.sampler],O=E.target,M=O.node,R=$.parameters!==void 0?$.parameters[q.input]:q.input,F=$.parameters!==void 0?$.parameters[q.output]:q.output;if(O.node===void 0)continue;K.push(this.getDependency("node",M)),H.push(this.getDependency("accessor",R)),Y.push(this.getDependency("accessor",F)),X.push(q),U.push(O)}return Promise.all([Promise.all(K),Promise.all(H),Promise.all(Y),Promise.all(X),Promise.all(U)]).then(function(G){let N=G[0],E=G[1],q=G[2],O=G[3],M=G[4],R=[];for(let D=0,B=N.length;D<B;D++){let V=N[D],P=E[D],w=q[D],L=O[D],C=M[D];if(V===void 0)continue;if(V.updateMatrix)V.updateMatrix();let A=W._createAnimationTracks(V,P,w,L,C);if(A)for(let g=0;g<A.length;g++)R.push(A[g])}let F=new Y1(Z,void 0,R);return R8(F,$),F})}createNodeMesh(J){let Q=this.json,W=this,$=Q.nodes[J];if($.mesh===void 0)return null;return W.getDependency("mesh",$.mesh).then(function(Z){let K=W._getNodeRef(W.meshCache,$.mesh,Z);if($.weights!==void 0)K.traverse(function(H){if(!H.isMesh)return;for(let Y=0,X=$.weights.length;Y<X;Y++)H.morphTargetInfluences[Y]=$.weights[Y]});return K})}loadNode(J){let Q=this.json,W=this,$=Q.nodes[J],Z=W._loadNodeShallow(J),K=[],H=$.children||[];for(let X=0,U=H.length;X<U;X++)K.push(W.getDependency("node",H[X]));let Y=$.skin===void 0?Promise.resolve(null):W.getDependency("skin",$.skin);return Promise.all([Z,Promise.all(K),Y]).then(function(X){let U=X[0],G=X[1],N=X[2];if(N!==null)U.traverse(function(E){if(!E.isSkinnedMesh)return;E.bind(N,GO)});for(let E=0,q=G.length;E<q;E++)U.add(G[E]);if(U.userData.pivot!==void 0&&G.length>0){let E=U.userData.pivot,q=G[0];U.pivot=new I().fromArray(E),U.position.x-=E[0],U.position.y-=E[1],U.position.z-=E[2],q.position.set(0,0,0),delete U.userData.pivot}return U})}_loadNodeShallow(J){let Q=this.json,W=this.extensions,$=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let Z=Q.nodes[J],K=Z.name?$.createUniqueName(Z.name):"",H=[],Y=$._invokeOne(function(X){return X.createNodeMesh&&X.createNodeMesh(J)});if(Y)H.push(Y);if(Z.camera!==void 0)H.push($.getDependency("camera",Z.camera).then(function(X){return $._getNodeRef($.cameraCache,Z.camera,X)}));return $._invokeAll(function(X){return X.createNodeAttachment&&X.createNodeAttachment(J)}).forEach(function(X){H.push(X)}),this.nodeCache[J]=Promise.all(H).then(function(X){let U;if(Z.isBone===!0)U=new UJ;else if(X.length>1)U=new q7;else if(X.length===1)U=X[0];else U=new G6;if(U!==X[0])for(let G=0,N=X.length;G<N;G++)U.add(X[G]);if(Z.name)U.userData.name=Z.name,U.name=K;if(R8(U,Z),Z.extensions)y9(W,U,Z);if(Z.matrix!==void 0){let G=new g0;G.fromArray(Z.matrix),U.applyMatrix4(G)}else{if(Z.translation!==void 0)U.position.fromArray(Z.translation);if(Z.rotation!==void 0)U.quaternion.fromArray(Z.rotation);if(Z.scale!==void 0)U.scale.fromArray(Z.scale)}if(!$.associations.has(U))$.associations.set(U,{});else if(Z.mesh!==void 0&&$.meshCache.refs[Z.mesh]>1){let G=$.associations.get(U);$.associations.set(U,{...G})}return $.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,W=this.json.scenes[J],$=this,Z=new q7;if(W.name)Z.name=$.createUniqueName(W.name);if(R8(Z,W),W.extensions)y9(Q,Z,W);let K=W.nodes||[],H=[];for(let Y=0,X=K.length;Y<X;Y++)H.push($.getDependency("node",K[Y]));return Promise.all(H).then(function(Y){for(let U=0,G=Y.length;U<G;U++){let N=Y[U];if(N.parent!==null)Z.add(hY(N));else Z.add(N)}let X=(U)=>{let G=new Map;for(let[N,E]of $.associations)if(N instanceof V7||N instanceof w6)G.set(N,E);return U.traverse((N)=>{let E=$.associations.get(N);if(E!=null)G.set(N,E)}),G};return $.associations=X(Z),Z})}_createAnimationTracks(J,Q,W,$,Z){let K=[],H=J.name?J.name:J.uuid,Y=[];function X(E){if(E.morphTargetInfluences)Y.push(E.name?E.name:E.uuid)}if(G9[Z.path]===G9.weights){if(X(J),J.isGroup)J.children.forEach(X)}else Y.push(H);let U;switch(G9[Z.path]){case G9.weights:U=J9;break;case G9.rotation:U=Q9;break;case G9.translation:case G9.scale:U=T9;break;default:switch(W.itemSize){case 1:U=J9;break;case 2:case 3:default:U=T9;break}break}let G=$.interpolation!==void 0?ZO[$.interpolation]:PQ,N=this._getArrayFromAccessor(W);for(let E=0,q=Y.length;E<q;E++){let O=new U(Y[E]+"."+G9[Z.path],Q.array,N,G);if($.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(O);K.push(O)}return K}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let W=WZ(Q.constructor),$=new Float32Array(Q.length);for(let Z=0,K=Q.length;Z<K;Z++)$[Z]=Q[Z]*W;Q=$}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function(W){return new(this instanceof Q9?EX:ZZ)(this.times,this.values,this.getValueSize()/3,W)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function EO(J,Q,W){let $=Q.attributes,Z=new D7;if($.POSITION!==void 0){let Y=W.json.accessors[$.POSITION],X=Y.min,U=Y.max;if(X!==void 0&&U!==void 0){if(Z.set(new I(X[0],X[1],X[2]),new I(U[0],U[1],U[2])),Y.normalized){let G=WZ(S1[Y.componentType]);Z.min.multiplyScalar(G),Z.max.multiplyScalar(G)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let K=Q.targets;if(K!==void 0){let Y=new I,X=new I;for(let U=0,G=K.length;U<G;U++){let N=K[U];if(N.POSITION!==void 0){let E=W.json.accessors[N.POSITION],q=E.min,O=E.max;if(q!==void 0&&O!==void 0){if(X.setX(Math.max(Math.abs(q[0]),Math.abs(O[0]))),X.setY(Math.max(Math.abs(q[1]),Math.abs(O[1]))),X.setZ(Math.max(Math.abs(q[2]),Math.abs(O[2]))),E.normalized){let M=WZ(S1[E.componentType]);X.multiplyScalar(M)}Y.max(X)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}Z.expandByVector(Y)}J.boundingBox=Z;let H=new w7;Z.getCenter(H.center),H.radius=Z.min.distanceTo(Z.max)/2,J.boundingSphere=H}function lY(J,Q,W){let $=Q.attributes,Z=[];function K(H,Y){return W.getDependency("accessor",H).then(function(X){J.setAttribute(Y,X)})}for(let H in $){let Y=QZ[H]||H.toLowerCase();if(Y in J.attributes)continue;Z.push(K($[H],Y))}if(Q.indices!==void 0&&!J.index){let H=W.getDependency("accessor",Q.indices).then(function(Y){J.setIndex(Y)});Z.push(H)}if(n0.workingColorSpace!==z7&&"COLOR_0"in $)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${n0.workingColorSpace}" not supported.`);return R8(J,Q),EO(J,Q,W),Promise.all(Z).then(function(){return Q.targets!==void 0?HO(J,Q.targets,W):J})}class KZ{constructor({assets:J={},width:Q=360,height:W=480}={}){if(this.canvas=document.createElement("canvas"),this.canvas.width=Q,this.canvas.height=W,this.gl=this.canvas.getContext("webgl",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),!this.gl)throw Error("WebGL unavailable for facial animation");this.assets=J,this.active=null,this.last=null,this.blinkAt=1.5,this.blinkStart=-100,this.values={brow:0,smile:0,mouth:0,tongue:0,grimace:0,gx:0,gy:0},this.ready=this.initialize()}async initialize(){let J=this.gl,Q="attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}",W=`precision highp float;varying vec2 uv;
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
    }`)),J.linkProgram(Z),!J.getProgramParameter(Z,J.LINK_STATUS))throw Error(J.getProgramInfoLog(Z));J.useProgram(Z),this.program=Z;let K=J.createBuffer();J.bindBuffer(J.ARRAY_BUFFER,K),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),J.STATIC_DRAW);let H=J.getAttribLocation(Z,"a");J.enableVertexAttribArray(H),J.vertexAttribPointer(H,2,J.FLOAT,!1,0,0),this.u={};for(let X of["gaze","blink","wink","lipbite","brow","smile","mouth","tongue","grimace"])this.u[X]=J.getUniformLocation(Z,X);return await Promise.all([["neutral","neutral"],["blink","closed"],["curious","curious"],["open","openMouth"],["tongue","tongueFace"],["sour","sourFace"]].map(async([X,U],G)=>{let N=new Image;N.src=this.assets[X]??`spatial/faces/${X}.png`,await N.decode();let E=J.createTexture();J.activeTexture(J.TEXTURE0+G),J.bindTexture(J.TEXTURE_2D,E),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MAG_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE),J.texImage2D(J.TEXTURE_2D,0,J.RGBA,J.RGBA,J.UNSIGNED_BYTE,N),J.uniform1i(J.getUniformLocation(Z,U),G)})),this.loaded=!0,this}express(J,Q,W=3){this.active={name:J,start:Q,duration:W}}step({time:J=0,emotion:Q=null,pointer:W=[0,0],paused:$=!1,reduced:Z=!1,force:K=null,sleeping:H=!1}={}){if(!this.loaded)return;if(Q!==this.lastEmotion)if(this.lastEmotion=Q,Q)this.express(Q,J,4);else this.active=null;let Y=K??this.active;if(Y&&J-Y.start>Y.duration){if(!K)this.active=null;Y=null}let X=this.last===null?0.03333333333333333:Math.max(0,Math.min(0.06,J-this.last));this.last=J;let U=Y?Math.max(0,J-Y.start):0,G=Y?.name??"rest",N=Y?.duration??1/0,E=(V)=>{return V=Math.max(0,Math.min(1,V)),V*V*(3-2*V)},q=Y?E(U/0.17)*E((N-U)/0.23):0,O={brow:0,smile:0,mouth:0,tongue:0,grimace:0};if(["curious","unsure","thinking","think","connecting"].includes(G))O.brow=G==="curious"?1:0.45;if(["amused","happy","acknowledging","smile"].includes(G))O.smile=1;if(["warm","welcome"].includes(G))O.smile=0.55,O.brow=0.08;if(G==="lipbite")O.mouth=0.035,O.grimace=0.06;if(G==="squint")O.brow=0.3;if(G==="smirk")O.smile=0.65,O.brow=0.8;if(G==="wink")O.smile=0.6,O.brow=0.3;if(G==="focused")O.brow=0.15;if(G==="pondering")O.brow=0.42,O.mouth=0.08;if(G==="relieved")O.smile=0.36,O.brow=0.1;if(G==="skeptical")O.brow=0.72,O.smile=0.08;if(G==="startled")O.brow=0.32,O.mouth=0.55;if(G==="yawn")O.mouth=0.75;if(G==="laugh")O.smile=0.85,O.mouth=0.25+0.18*Math.pow(Math.sin(U*7),2);if(["attention","listening","inviting"].includes(G))O.brow=0.15,O.smile=0.15;if(G==="parted")O.mouth=0.38;if(G==="open")O.mouth=1;if(["speech","conversation","talking"].includes(G)){let V=[0.08,0.38,0.8,0.17,0.6,0.12,0.28,0.9,0.3,0.06,0.64,0.2],P=U*6%V.length,w=Math.floor(P),L=E(P-w);O.mouth=V[w]*(1-L)+V[(w+1)%V.length]*L}if(G==="tonguetip")O.tongue=0.38;if(G==="tongue")O.tongue=1;if(["sour","annoyed"].includes(G))O.grimace=1;if(G==="disagree")O.brow=0.32,O.grimace=0.3;let M=$?0:1-Math.exp(-X*17);for(let V of["brow","smile","mouth","tongue","grimace"])this.values[V]+=(O[V]*q-this.values[V])*M;if(this.values.gx+=(Math.max(-1,Math.min(1,W[0]??0))*4.5-this.values.gx)*M,this.values.gy+=(Math.max(-1,Math.min(1,W[1]??0))*2.8-this.values.gy)*M,J>=this.blinkAt)this.blinkStart=J,this.blinkAt=J+3.1+Math.random()*4;let R=(J-this.blinkStart)/0.27,F=R<0||R>1?0:R<0.35?E(R/0.35):1-E((R-0.35)/0.65),D=this.gl;D.useProgram(this.program),D.viewport(0,0,this.canvas.width,this.canvas.height),D.uniform2f(this.u.gaze,this.values.gx,this.values.gy);let B=["relieved","softblink"].includes(G)?Math.sin(Math.min(1,U/1.1)*Math.PI)*0.8:G==="yawn"?q*0.65:G==="drowsy"?q*0.45:G==="squint"?q*0.35:0;if(D.uniform1f(this.u.blink,H?1:Z?0:Math.max(B,F)),this.u.wink!==void 0)D.uniform1f(this.u.wink,G==="wink"?Math.sin(Math.min(1,U/0.8)*Math.PI)*q:0);for(let V of["brow","smile","mouth","tongue","grimace"])D.uniform1f(this.u[V],this.values[V]);if(this.u.lipbite!==void 0)D.uniform1f(this.u.lipbite,G==="lipbite"?q:0);return D.drawArrays(D.TRIANGLE_STRIP,0,4),this.state={name:G,blink:F,...this.values},this.state}}async function qX(){this.faceTexture=new B1(this.face.canvas),this.faceTexture.flipY=!1,this.faceTexture.colorSpace=i6;let J=new Image;J.src=this.face.assets.neutral,await J.decode(),this.referenceTexture=new w6(J),this.referenceTexture.flipY=!1,this.referenceTexture.colorSpace=i6,this.referenceTexture.needsUpdate=!0;let Q=0;if(this.model.traverse((W)=>{if(W.isBone&&W.name==="head")this.head=W,this.restHeadWorld=W.getWorldQuaternion(new q6);if(!W.isMesh)return;if(!W.geometry.attributes._eira_face)return;Q++;let $=(Z)=>{let K=Z.clone();return K.metalness=0,K.roughness=Math.max(0.65,K.roughness),K.envMapIntensity=0.25,K.onBeforeCompile=(H)=>{H.uniforms.eiraFace={value:this.faceTexture},H.uniforms.eiraReference={value:this.referenceTexture},H.vertexShader=`attribute vec3 _eira_face;varying vec3 vEiraFace;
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
            #include <opaque_fragment>`)},K.customProgramCacheKey=()=>"eira-spatial-face-v1",K};W.material=Array.isArray(W.material)?W.material.map($):$(W.material)}),!Q)throw Error("Model missing _EIRA_FACE projection")}var FX={pose:{upperarm_l:[0.2114255001850192,0.7620688384876992,-0.5226590052688141,-0.318398969607461],lowerarm_l:[-0.07539982183036434,-0.019623061846027967,0.09424476552146502,0.9924957066810628],hand_l:[-0.0006732841766279168,0.9728170470707495,-0.010576561357377404,0.23133238397968792],upperarm_r:[0.22137478477390127,-0.7706579523231671,0.5013108140330232,-0.3252183883558635],lowerarm_r:[-0.05945374829941896,0.013706001017095293,-0.08094615999760413,0.9948492947169485],hand_r:[0.016265353941873877,0.973730639400928,-0.00038624826761734956,-0.2271209509213189]},report:{l:{elbowOutBefore:0.031354182104147074,elbowOutAfter:0.008029615070803464,elbowDepthBefore:0.02802888508476637,elbowDepthAfter:-0.00746347327699522,wristError:0.000000006813236842161757},r:{elbowOutBefore:0.03748205479229702,elbowOutAfter:0.011569974060496716,elbowDepthBefore:0.02988936516898883,elbowDepthAfter:-0.004673079541604388,wristError:0.000000019069812531547328}}};var HZ=Y8.clamp;class YZ{constructor(){this.root=new q7,this.rig=new q7,this.root.add(this.rig),this.clock=0,this.look=new U0}async load(J){let Q=Uint8Array.fromBase64?Uint8Array.fromBase64(J.glb):Uint8Array.from(atob(J.glb),(G)=>G.charCodeAt(0)),W=new Blob([Q]).stream().pipeThrough(new DecompressionStream("gzip")),$=new Response(W).arrayBuffer().then((G)=>new $Z().parseAsync(G,""));this.face=new KZ({assets:J});let[Z]=await Promise.all([$,this.face.ready]);this.model=Z.scene,this.rig.add(this.model);let K={};this.model.traverse((G)=>{if(G.isBone)K[G.name]=G;if(G.isSkinnedMesh)G.frustumCulled=!1,G.skeleton.pose(),G.castShadow=!0,G.material.color.multiply(new j0(0.88,0.96,1.11))}),this.model.updateMatrixWorld(!0);let H=new D7().setFromObject(this.model),Y=H.getCenter(new I),X=2/(H.max.y-H.min.y);this.rig.scale.setScalar(X),this.rig.position.set(-Y.x*X,-H.min.y*X,-Y.z*X),this.model.updateWorldMatrix(!0,!0),this.mixer=new rQ(this.model),this.clips=new Map(Z.animations.map((G)=>[G.name.replace(/^Desktop_/,""),G]));let U=this.clips.get("CalmIdle");for(let[G,N]of Object.entries(FX.pose)){let E=U.tracks.find((q)=>q.name===G+".quaternion");if(E)for(let q=0;q<E.values.length;q+=4)E.values.set(N,q)}await qX.call(this),this.fingers=Object.values(K).filter((G)=>/^(thumb|index|middle|ring|pinky)_/.test(G.name)).map((G)=>[G,G.quaternion.clone()]),this.bones=K,this.arms=["upperarm_l","upperarm_r","lowerarm_l","lowerarm_r"].map((G)=>({bone:K[G],base:K[G].quaternion.clone()})),this.neck=K.neck_01,this.spine=K.spine_03,this.headBase=this.head.quaternion.clone(),this.spineBase=this.spine.quaternion.clone(),this.ready=!0,this.play("CalmIdle")}play(J){if(!this.ready||this.active===J)return;let Q=this.mixer.clipAction(this.clips.get(J)).reset().setEffectiveWeight(1).play();if(this.action)this.action.fadeOut(0.32),Q.fadeIn(0.32);this.action=Q,this.active=J}say(J="warm",Q=3,W=!0){if(!this.ready)return;this.talkUntil=W?this.clock+Math.min(Q*0.64,3.13):0,this.face.express(J,this.clock,Q),this.nod=this.clock}step(J,Q,W,$){if(!this.ready)return;this.clock+=J;let Z=this.clock,K=this.talkUntil>Z,H=Q==="sit"?K?"Sitting_Talking":"Sitting_Idle":Q==="walk"?"Walking":Q==="watch"?"Look_Around":Z-this.nod<1.6&&Q!=="talk"?"Agree_Gesture":Q==="talk"?"CalmIdle":"CalmIdle";this.play(H),this.arms.forEach((U)=>U.bone.quaternion.copy(U.base)),this.head.quaternion.copy(this.headBase),this.spine.quaternion.copy(this.spineBase),this.mixer.update(J*(Q==="walk"?HZ((this.stride||1.56)/1.56,0.74,1.58):1)),this.arms.forEach((U)=>U.base.copy(U.bone.quaternion)),this.headBase.copy(this.head.quaternion),this.spineBase.copy(this.spine.quaternion);for(let[U,G]of this.fingers)U.quaternion.copy(G);this.look.lerp(new U0(HZ(W,-1,1),HZ($,-1,1)),1-Math.exp(-J*5));let{x:Y,y:X}=this.look;if(this.head.quaternion.multiply(new q6().setFromEuler(new h7(X*0.14,Y*0.25,Math.sin(Z*1.1)*0.025))),this.spine.quaternion.multiply(new q6().setFromEuler(new h7(0.012*Math.sin(1.7*Z),0,0))),this.reach){let{target:U,side:G,weight:N}=this.reach,E=this.bones;if(this.root.updateWorldMatrix(!0,!0),!this.reach.open){for(let[q]of this.fingers)if(/^(index|middle|ring|pinky)_0[123]_r$/.test(q.name))q.rotateX(q.name.includes("_02_")?0.99:0.604)}if(a$(E["upperarm_"+G],E["lowerarm_"+G],E["hand_"+G],U,this.reach.pole||new I(G==="r"?-0.3:0.3,-1,0),N),this.reach.open){let{hand_r:q,middle_01_r:O}=E,M=q.getWorldPosition(new I).add(new I(0.01,-0.012,0.131).applyQuaternion(this.root.getWorldQuaternion(new q6)));yJ(q,O,M,0.807*N)}}if(Q==="sit"){let U=this.bones;this.root.updateWorldMatrix(!0,!0);for(let G of["r","l"]){let N=G==="r"?-1:1,E=this.root.localToWorld(new I(N*0.146,0.642,0.247));a$(U["upperarm_"+G],U["lowerarm_"+G],U["hand_"+G],E,new I(N*0.43,-1,-0.28).applyQuaternion(this.root.getWorldQuaternion(new q6)),0.985);let q=this.root.localToWorld(new I(N*0.092,0.633,0.374));yJ(U["hand_"+G],U["middle_01_"+G],q,0.881)}}if(Z-(this.faceTime||-1)>0.041666666666666664)this.face.step({time:Z,pointer:[Y,X],force:K?{name:"speech",start:this.nod,duration:this.talkUntil-this.nod}:null}),this.faceTexture.needsUpdate=!0,this.faceTime=Z}}function qO(J,Q){let W=new Y7(696,442,{depthBuffer:!0}),$=new U7({uniforms:{view:{value:W.texture},light:{value:0},t:{value:0}},vertexShader:`
    varying vec4 screen;
    varying vec2 coord;
    void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);screen=gl_Position;}`,fragmentShader:`
    varying vec4 screen;
    varying vec2 coord;
    uniform sampler2D view;
    uniform float t,light;
    void main(){
      vec2 uv=screen.xy/screen.w*.5+.5;
      float edge=min(min(coord.x,1.-coord.x),min(coord.y,1.-coord.y));
      float a=1.-smoothstep(.0,.062,edge);
      vec3 color=texture2D(view,uv+vec2(.0024*sin(uv.y*34.+t*2.7)*a,0.)).rgb;
      gl_FragColor=vec4(color+a*.104*vec3(.39,.8,.86)+light*vec3(.3,.19,.09),1.);
      #include <colorspace_fragment>
    }`}),Z=Q.circle?new qJ(Q.w/2,80):new o6(Q.w,Q.h),K=c6(J,Z,$,Q.c.x,Q.c.y+Q.h/2,Q.c.z);K.rotation.y=Q.yaw,K.castShadow=!1,K.receiveShadow=!1;let H=new d6({color:Q.id==="top"?16768674:8177350});return{mesh:K,material:$,view:W,other:H,d:Q}}function FO(J){let Q=t0(J),W=b0(12813154),$=b0(15579538);H6(Q,C6.blue,0,0,0.36,0.076,0.596,"z",0.117),H6(Q,C6.dark,0,0,0.069,0.081,0.066,"z",0.079),F7(Q,C6.brass,0,0,0.056,0.079,0.006),g6(Q,W,0,0,-0.038,0.064,0.043,0.114);for(let Z=0;Z<4;Z++){let K=Z*0.03-0.047,H=0.131-0.012*a6(Z-1),Y=t0(Q,K,0.01,-0.092);Y.rotation.y=(1.34-Z)*0.062,g6(Y,W,0,0.006,-H/2,0.017,0.022,H*0.675),g6(Y,$,0,0.022,-H,0.01,0.004,0.018)}return g6(Q,W,-0.062,0.031,-0.059,0.028,0.026,0.076).rotation.y=0.36,x7(Q)}class XZ{async init(J,Q,W){let $=this.renderer=new A$({canvas:Q,antialias:!0,powerPreference:"high-performance",alpha:!1}),Z=this.scene=new AQ;this.cam=new T6(67,1,0.022,520),this.aux=new T6,Z.add(this.cam),this.hand=FO(this.cam),this.hand.traverse((G)=>G.castShadow=!1),this.otherHand=this.hand.clone(),Z.add(this.otherHand),this.e=new YZ,this.e.root.scale.setScalar(0.893);let K=new $9,H=this.e.load(W),Y=this.map=await K.loadAsync(W.atlas);Y.colorSpace=i6,Y.anisotropy=8;let X=this.roots=Array.from({length:6},()=>t0(Z));Z.environment=DY(),this.fog=[new X8(8543304,0.033),new X8(12444372,0.038),new X8(9159886,0.026),new X8(14988417,0.034),new X8(12968407,0.011),new X8(16434067,0.027)],this.hemi=new sQ(16773081,12617325,1.18),this.sun=new C1(16770234,1.82),this.sun.position.set(22,9,-7),$.shadowMap.enabled=!0,$.shadowMap.type=B9,$.shadowMap.autoUpdate=!1;let U=this.sun.shadow;U.mapSize.set(1536,1536),Object.assign(U.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:92}),U.camera.updateProjectionMatrix(),U.normalBias=0.019,U.bias=-0.00014,U.radius=2,this.lastShadow=-2,Z.add(this.sun,this.hemi,this.sun.target),this.sky=new d$(Z,W.port),X[4].add(this.sky.sheet),X[5].add(this.sky.sheet.clone()),this.book=PY(X,J.doors,Y),this.bookArm=t0(this.e.root,0.351,0.94,0.037),this.bookArm.rotation.z=0.085,G0(this.bookArm,C6.teal,0,0,0,0.082,0.426,0.329),G0(this.bookArm,C6.cream,0,0,0,0.064,0.393,0.338);for(let G of[-0.171,0.171])G0(this.bookArm,C6.brass,0,G,0,0.092,0.017,0.35);jY(X[4]),this.fold=yY(X[4]),this.hull=i$(X[4],Y),this.fx=fY(X),this.portals=J.doors.filter((G)=>G.to).map((G)=>qO(X[G.room],G)),this.shadow=AJ(X[0],0,0,0,1.53,0.879),this.personLight=new Z9(16771784,1.57,2.74,1.8),Z.add(this.personLight),this.flyLamp=u$(X[2],0,3,-2,16763766,36,14),this.indicator=f8(Z,0,0,0,0.69,16766610,0.48),this.splashes=[],this.ratio=1,this.resize(),await H,this.update(J,0.016),this.draw(J)}resize(){let J=innerWidth,Q=innerHeight;this.cam.aspect=J/Q,this.cam.fov=J<Q?80:68,this.cam.updateProjectionMatrix();let W=A7(devicePixelRatio,1.55,Math.sqrt(2350000/(J*Q)))*this.ratio;this.renderer.setSize(Math.round(J*W),Math.round(Q*W),!1);for(let $ of this.portals){let Z=A7(0.93,980/r6(J,Q))*this.ratio;$.view.setSize(Math.round(J*Z),Math.round(Q*Z))}}splash(J,Q){let W=F7(this.roots[J],new d6({color:12779506,transparent:!0,opacity:0.75,depthWrite:!1}),Q.x,J===1?0.49:0.126,Q.z,1,0.041,"y");this.splashes.push({o:W,age:0})}update(J,Q){let{time:W,e:$}=J,Z=this.cam,K=this.e;Z.position.copy(J.p),Z.position.y+=0.031*J.bob*_0(7.5*J.stride),Z.rotation.set(J.pitch,J.yaw,J.roll+0.004*J.bob*_0(J.stride*3.75),"ZYX");let H=this.hand,Y=J.doors.find((E)=>E.to&&E.room===J.room&&E.depth(J.p)>0&&E.depth(J.p)<1.07&&E.contains(J.p,0.13)&&J.aim.dot(E.n)<-0.56),X=Y&&!J.held?O6(1.04,0.55,Y.depth(J.p)):0;if(H.visible=J.reach>0.018||J.hit>0||X>0.05,H.position.set(0.245,-0.297-0.27*(1-J.reach)+0.28*_0(J.hit*5),-0.514+0.12*(1-J.reach)-0.29*_0(J.hit*4.68)),H.rotation.set(-0.234+0.1*_0(W*1.3),0.08,-0.13),X>0)H.position.set(0.192,-0.498+0.331*X,-0.261-0.387*X),H.rotation.set(-0.101,0.105,-0.717);Z.updateMatrixWorld();let U=this.otherHand;if(U.visible=!!(Y&&H.visible&&Y.to.room===J.room),U.visible)U.position.copy(H.getWorldPosition(T0())),Y.transform(U.position),U.quaternion.copy(H.getWorldQuaternion(new q6)).premultiply(new q6().setFromAxisAngle(N8,Y.delta));if(K.root.parent!==this.roots[$.room])this.roots[$.room].add(K.root,this.shadow);K.root.visible=$.room!==J.room||J.dist($.p)>0.4,K.root.position.copy($.p),K.root.rotation.set(0,$.yaw,$.roll,"ZYX"),K.stride=$.stride,K.reach=$.reach?{side:"r",target:$.reach,weight:1,open:!0}:null,this.bookArm.visible=!!$.book;let G=J.p.clone().sub($.p).applyAxisAngle(v8,-$.roll).applyAxisAngle(N8,-$.yaw);if(K.step(Q,$.mode,G.x/r6(0.42,G.z),-0.24*(G.y-1.6)),$.book){let E=K.bones.hand_l.getWorldPosition(T0()).sub($.p).applyAxisAngle(v8,-$.roll).applyAxisAngle(N8,-$.yaw).multiplyScalar(1.1198208286674132);this.bookArm.position.copy(E),this.bookArm.position.x+=0.037,this.bookArm.position.y+=0.078}this.shadow.position.copy($.p),this.shadow.position.y+=J.room===4?0.125:0.052,this.shadow.visible=!J.flying,this.personLight.position.copy($.p).add(T0(0.51,1.69,0.99).applyAxisAngle(N8,$.yaw).applyAxisAngle(v8,$.roll)),this.flyLamp.position.copy(J.p).add(T0(0,1.9,-4));for(let E of J.objects){if(E.room<0){if(E.obj)E.obj.visible=!1;continue}let q=this.roots[E.room];if(!E.obj)E.obj=E.kind==="boat"?i$(q,this.map,!0):zY(E,q);let O=E.obj;if(O.parent!==q)q.add(O);if(O.visible=!0,O.position.copy(E.p),O.rotation.set(0.07*_0(W*2+E.rot),E.rot,0.081*r0(W+E.rot)),E.kind==="boat")O.rotation.y=E.hold?1.36:E.rot+1.13;if(E===J.held){if(O.quaternion.copy(Z.quaternion),O.rotateY(E.kind==="boat"?1.23:0.44),O.position.copy(T0(0.237,-0.258+0.012*r0(W*2.1),-0.694).applyMatrix4(Z.matrixWorld)),E.kind==="chair")O.position.copy(T0(0.43,-0.376,-1.24).applyMatrix4(Z.matrixWorld))}}if(this.indicator.visible=!!J.target||J.skiff.hold,this.indicator.visible)this.indicator.position.copy((J.target||J.skiff).p);this.indicator.material.opacity=0.4+0.14*_0(W*3);for(let E of this.splashes)if(E.age+=Q,E.o.scale.setScalar(E.age*1.53),E.o.material.opacity=r6(0,1-E.age),E.age>1)E.o.removeFromParent(),E.o.material.dispose();this.splashes=this.splashes.filter((E)=>E.age<=1),this.book.visible=J.atlas<3.86,this.book.position.y=1.397+O6(0.31,3.8,J.atlas)*0.177,this.book.rotation.x=-0.986+O6(0.41,2.2,J.atlas)*0.878,this.book.rotation.y=0.621,this.fold(J),this.fx(J),this.hull.position.set(F8(J.sail),0.039+_0(J.sail?J.sail*1.51:W*1.51)*0.066,q8(J.sail)),this.hull.rotation.z=0.023*_0(W*1.36);let N=this.sky.uniforms;N.clock.value=W,N.day.value=0.65,N.aboard.value=O6(0,2,J.sail),N.boat.value.set(this.hull.position.x,this.hull.position.z)}show(J){if(this.roots.forEach((Q,W)=>Q.visible=W===J),this.scene.fog=this.fog[J],this.sky.uniforms.lineY.value=J===5?-1.27:0,J===5)this.sky.uniforms.reflected.value=0;this.scene.environmentIntensity=[0.39,0.51,0.45,0.45,0.61,0.62][J],this.hemi.intensity=[0.62,1.09,1.31,0.82,1.37,1.19][J],this.sun.intensity=[0.63,1.05,1.28,0.97,2.24,1.47][J]}draw(J){let{cam:Q,renderer:W,scene:$,aux:Z}=this,K=new I8().setFromProjectionMatrix(new g0().multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse)),H=this.hand.visible;this.hand.visible=!1,this.sun.castShadow=!1,this.sun.target.position.set(0,0,0),this.sun.position.set(24,12,-9);for(let Y of this.portals)Y.mesh.visible=!0,Y.mesh.material=Y.other;for(let{mesh:Y,view:X,material:U,d:G}of this.portals){if(G.room!==J.room||G.depth(Q.position)<-0.002||!K.intersectsObject(Y))continue;let N=G.to;if(G.room===4&&J.sail>22)continue;this.show(N.room),Z.copy(Q,!1),G.transform(Z.position),Z.quaternion.premultiply(new q6().setFromAxisAngle(N8,G.delta)),Z.updateMatrixWorld();let E=G.id==="glass"&&J.skiff.hold?0.53:0.012,q=new f7().setFromNormalAndCoplanarPoint(N.n,N.c);q.constant+=E,W.clippingPlanes=[q];let O=this.portals.find((M)=>M.d===N);if(O)O.mesh.visible=!1;if(W.setRenderTarget(X),W.render($,Z),O)O.mesh.visible=!0;W.setRenderTarget(null),W.clippingPlanes=[],U.uniforms.t.value=J.time}for(let Y of this.portals)Y.mesh.material=Y.material;if(this.hand.visible=H,this.show(J.room),J.room===4)this.sky.uniforms.reflected.value=0.56,this.sky.reflect(W,$,Q,J.time);if(this.sun.castShadow=!0,this.sun.intensity=[2.92,2.16,2.22,2.98,2.21,2.06][J.room],this.sun.target.position.copy(Q.position),this.sun.position.copy(Q.position).add(J.room===4?T0(15,21,-24):T0(28,11,-11)),J.time-this.lastShadow>0.052||J.room!==this.lastRoom)this.lastShadow=J.time,this.lastRoom=J.room,W.shadowMap.needsUpdate=!0;W.render($,Q)}}var Z6=(J)=>document.getElementById(J),RX=window.ASSETS;Z6("home").style.backgroundImage='url("'+RX.cover+'")';var W6=new j$,L8=new XZ,f9=new v$,v1=Z6("world"),q5=new Set,h9=!1,M8=!1,b8=!1,LX=!1,O7,G7,h8=matchMedia("(pointer:coarse)").matches,v7={x:0,z:0,pitch:0,yaw:0},j1=(...J)=>Number(J.some((Q)=>q5.has(Q)));function MX(){if(h9||!LX)return;h9=!0,f9.unlock(),Z6("home").style.opacity=0,Z6("home").style.pointerEvents="none",setTimeout(()=>Z6("home").hidden=!0,1050),Z6("hud").hidden=!1,N5=performance.now(),requestAnimationFrame(GZ)}function DX(){q5.clear(),b8=!1,O7=null,G7=null,Z6("stick").hidden=!0,v7.pitch=v7.yaw=0}function F5(){if(!h9)return;if(M8=!M8,Z6("hud").hidden=M8,Z6("stopped").hidden=!M8,Z6("controls").textContent=h8?`Drag on the left to walk. Look around on the right.
Tap “Follow Eira” to explore the house with her.
Tap a nearby object to pick it up or throw it.`:`WASD or arrows to walk
Drag to look around
E or click to pick up, throw or talk
Hold Space to follow Eira
In flight, steer with A and D. Hold S to descend.`,DX(),M8)f9.ctx?.suspend();else N5=performance.now(),f9.unlock(),requestAnimationFrame(GZ)}Z6("pause").onclick=F5;Z6("resume").onclick=F5;Z6("start").onclick=MX;document.querySelectorAll(".fresh").forEach((J)=>J.onclick=()=>location.reload());Z6("follow").onclick=()=>b8=!b8;Z6("action").onclick=()=>W6.act();function VX(){Z6("sound").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z '+(f9.enabled?"M16 8Q20 12 16 16M19 5Q26 12 19 19":"M16 9l6 6M22 9l-6 6")+'"/></svg>'}VX();Z6("sound").onclick=()=>{f9.switch(),VX()};window.addEventListener("keydown",(J)=>{if(J.metaKey||J.ctrlKey||J.altKey)return;let Q=J.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(Q))J.preventDefault();if(!h9){if(Q==="Enter"||Q==="Space")MX();return}if(!J.repeat&&Q==="Escape"){F5();return}if(M8)return;if(q5.add(Q),!J.repeat&&Q==="KeyE")W6.act();if(!J.repeat&&Q==="KeyM")Z6("sound").click();if(Q!=="Space")b8=!1});window.addEventListener("keyup",(J)=>q5.delete(J.code));window.addEventListener("blur",DX);document.addEventListener("visibilitychange",()=>{if(document.hidden&&h9&&!M8)F5()});v1.addEventListener("pointerdown",(J)=>{if(!h9||M8)return;v1.setPointerCapture(J.pointerId);let Q={id:J.pointerId,x:J.clientX,y:J.clientY,d:0};if(J.pointerType==="touch")h8=!0;if(h8&&Q.x<innerWidth*0.45&&!G7){G7={...Q,h:0,v:0};let W=Z6("stick");W.hidden=!1,W.style.left=Q.x-52+"px",W.style.top=Q.y-52+"px",W.firstElementChild.style.transform="none",b8=!1}else if(!O7)O7=Q});v1.addEventListener("pointermove",(J)=>{if(O7&&J.pointerId===O7.id){let Q=3.35/Math.max(600,Math.min(innerWidth,innerHeight*1.52)),W=J.clientX-O7.x,$=J.clientY-O7.y;if(O7.x=J.clientX,O7.y=J.clientY,O7.d+=Math.abs(W)+Math.abs($),v7.yaw-=W*Q,v7.pitch-=$*Q,O7.d>4)b8=!1}if(G7&&J.pointerId===G7.id){let Q=J.clientX-G7.x,W=J.clientY-G7.y,$=Math.max(42,Math.hypot(Q,W));G7.h=Q/$,G7.v=-W/$,Z6("stick").firstElementChild.style.transform="translate("+G7.h*39+"px,"+-G7.v*39+"px)"}});for(let J of["pointerup","pointercancel","lostpointercapture"])v1.addEventListener(J,(Q)=>{if(O7&&Q.pointerId===O7.id){if(J==="pointerup"&&O7.d<7)W6.act();O7=null}if(G7&&Q.pointerId===G7.id)G7=null,Z6("stick").hidden=!0});v1.oncontextmenu=(J)=>J.preventDefault();function OO(){for(let J of W6.events)if(J.text)Z6("line").textContent=J.text,L8.e.say(J.face,J.duration);else if(J.splash)L8.splash(J.room,J.splash);else f9.fx(J.fx);W6.events.length=0}function RO(){Z6("line").style.opacity=String(_6((W6.lineEnd-W6.time)*2.22||0,0,1)),Z6("flash").style.opacity=String((W6.flash||0)*0.62),Z6("end").hidden=!W6.done||W6.sail>62,Z6("way").textContent=W6.done?"":W6.landed&&h8?"Lift your finger to keep flying":W6.cue,Z6("action").hidden=!W6.hint||W6.done||!h8&&(v7.guide&&W6.time>9||W6.held&&(W6.held.age>3||W6.flying)||W6.room===4&&!W6.target&&!W6.held&&W6.sail>2&&W6.hint==="Take the pebble"),Z6("action").textContent=(h8?"":"E  ·  ")+W6.hint,Z6("follow").classList.toggle("on",b8),Z6("follow").textContent=b8?"Stop":"Follow Eira";let J=h8?"Walk on the left, look on the right":"WASD　 Walk　　 Drag　 Look　　 Hold Space　 Follow Eira";if(W6.flying)J=h8?"Steer toward a door":"A  D　 Steer　　 W　 Speed up　　 S　 Land on the wall";else if(W6.time>15)J=!h8&&!v7.guide&&W6.help>19&&!W6.sail?"Hold Space to follow Eira":"";Z6("guide").textContent=J}var N5=0,OX=0,UZ=0;function GZ(J){if(M8)return;let Q=_6((J-N5)*0.001,0.001,0.1);N5=J,v7.x=j1("KeyD","ArrowRight")-j1("KeyA","ArrowLeft")+(G7?.h||0),v7.z=j1("KeyW","ArrowUp")-j1("KeyS","ArrowDown")+(G7?.v||0),v7.guide=b8||j1("Space"),v7.fast=j1("ShiftLeft","ShiftRight");let W=Math.ceil(Q*60);for(let $=0;$<W;$++)W6.tick(Q/W,v7),v7.yaw=v7.pitch=0;if(OO(),f9.tick(W6),L8.update(W6,Q),L8.draw(W6),RO(),++OX===65){let $=65000/(J-UZ);if(OX=0,UZ&&$<29&&L8.ratio>0.58)L8.ratio*=0.84,L8.resize();UZ=J}requestAnimationFrame(GZ)}async function LO(){try{await L8.init(W6,v1,RX),window.addEventListener("resize",()=>{if(L8.resize(),!h9||M8)L8.draw(W6)}),LX=!0,document.body.classList.add("ready"),Z6("load").hidden=!0,Z6("start").hidden=!1}catch(J){console.error(J),Z6("load").textContent="Couldn’t open the house. This game needs WebGL 2."}}LO();})();
