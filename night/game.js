(()=>{var SH="187";var jH=0,RW=1,vH=2;var m9=1,yH=2,SJ=3,N9=0,L8=1,h7=2,u9=0,_1=1,C1=2,MW=3,LW=4,fH=5;var jJ=100,hH=101,xH=102,bH=103,gH=104,pH=200,lH=201,mH=202,uH=203,dH=204,cH=205,nH=206,sH=207,iH=208,oH=209,aH=210,rH=211,tH=212,eH=213,J5=214,Q5=0,$5=1,W5=2,VW=3,Z5=4,K5=5,H5=6,Y5=7,X5=0,U5=1,G5=2,_6=0,DW=1,BW=2,_W=3,CW=4,kW=5,zW=6,AW=7;var k1=301,vJ=302,yJ=303,hQ=304,c6=1000,fJ=1001,xQ=1002,F6=1003,bQ=1004;var d9=1005;var V8=1006,hJ=1007;var O6=1008;var q6=1009,E5=1010,N5=1011,z1=1012,IW=1013,F9=1014,n6=1015,C6=1016,TW=1017,PW=1018,c9=1020,F5=35902,O5=35899,q5=1021,R5=1022,s6=1023,xJ=1026,O9=1027,M5=1028,wW=1029,n9=1030,SW=1031;var jW=1033,gQ=33776,pQ=33777,lQ=33778,mQ=33779,vW=35840,yW=35841,fW=35842,hW=35843,xW=36196,bW=37492,gW=37496,pW=37488,lW=37489,uQ=37490,mW=37491,uW=37808,dW=37809,cW=37810,nW=37811,sW=37812,iW=37813,oW=37814,aW=37815,rW=37816,tW=37817,eW=37818,JZ=37819,QZ=37820,$Z=37821,WZ=36492,ZZ=36494,KZ=36495,HZ=36283,YZ=36284,dQ=36285,XZ=36286;var UZ=2300,cQ=2301;var GZ=0,A1=1,bJ=2;var EZ=0,L5=1,s9="",D8="srgb",n8="srgb-linear",NZ="linear",z7="srgb";var V5=512,D5=513,B5=514,FZ=515,_5=516,C5=517,OZ=518,qZ=519;var RZ="300 es",MZ=2000;function lX(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function mX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function TJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function k5(){let J=TJ("canvas");return J.style.display="block",J}var pK={},PJ=null;function B1(...J){let Q="THREE."+J.shift();if(PJ)PJ("log",Q,...J);else console.log(Q,...J)}function z5(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function f0(...J){J=z5(J);let Q="THREE."+J.shift();if(PJ)PJ("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function c0(...J){J=z5(J);let Q="THREE."+J.shift();if(PJ)PJ("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function g9(...J){let Q=J.join(" ");if(Q in pK)return;pK[Q]=!0,f0(...J)}function A5(J,Q,$){return new Promise(function(W,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:W()}}setTimeout(K,$)})}var I5={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class k6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let Z=W.indexOf(Q);if(Z!==-1)W.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let Z=0,K=W.length;Z<K;Z++)W[Z].call(this,J);J.target=null}}}var R8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lK=1234567,M1=Math.PI/180,p9=180/Math.PI;function z6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(R8[J&255]+R8[J>>8&255]+R8[J>>16&255]+R8[J>>24&255]+"-"+R8[Q&255]+R8[Q>>8&255]+"-"+R8[Q>>16&15|64]+R8[Q>>24&255]+"-"+R8[$&63|128]+R8[$>>8&255]+"-"+R8[$>>16&255]+R8[$>>24&255]+R8[W&255]+R8[W>>8&255]+R8[W>>16&255]+R8[W>>24&255]).toLowerCase()}function W7(J,Q,$){return Math.max(Q,Math.min($,J))}function LZ(J,Q){return(J%Q+Q)%Q}function uX(J,Q,$,W,Z){return W+(J-Q)*(Z-W)/($-Q)}function dX(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function L1(J,Q,$){return(1-$)*J+$*Q}function cX(J,Q,$,W){return L1(J,Q,1-Math.exp(-$*W))}function nX(J,Q=1){return Q-Math.abs(LZ(J,Q*2)-Q)}function sX(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function iX(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function oX(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function aX(J,Q){return J+Math.random()*(Q-J)}function rX(J){return J*(0.5-Math.random())}function tX(J){if(J!==void 0)lK=J;let Q=lK+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function eX(J){return J*M1}function JU(J){return J*p9}function QU(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function $U(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function VZ(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function WU(J,Q,$,W,Z){let{cos:K,sin:H}=Math,Y=K($/2),X=H($/2),U=K((Q+W)/2),G=H((Q+W)/2),N=K((Q-W)/2),E=H((Q-W)/2),F=K((W-Q)/2),O=H((W-Q)/2);switch(Z){case"XYX":J.set(Y*G,X*N,X*E,Y*U);break;case"YZY":J.set(X*E,Y*G,X*N,Y*U);break;case"ZXZ":J.set(X*N,X*E,Y*G,Y*U);break;case"XZX":J.set(Y*G,X*O,X*F,Y*U);break;case"YXY":J.set(X*F,Y*G,X*O,Y*U);break;case"ZYZ":J.set(X*O,X*F,Y*G,Y*U);break;default:f0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function nQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function DZ(J,Q){if(Q.constructor===Float32Array)return J;let $=nQ(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function BZ(J,Q){if(Q.constructor===Float32Array)return J;let $=nQ(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var A6={DEG2RAD:M1,RAD2DEG:p9,generateUUID:z6,clamp:W7,euclideanModulo:LZ,mapLinear:uX,inverseLerp:dX,lerp:L1,damp:cX,pingpong:nX,smoothstep:sX,smootherstep:iX,randInt:oX,randFloat:aX,randFloatSpread:rX,seededRandom:tX,degToRad:eX,radToDeg:JU,isPowerOfTwo:QU,ceilPowerOfTwo:$U,floorPowerOfTwo:VZ,setQuaternionFromProperEuler:WU,normalize:BZ,denormalize:DZ};class C0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=W7(this.x,J.x,Q.x),this.y=W7(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=W7(this.x,J,Q),this.y=W7(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(W7($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(W7($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*$-K*W+J.x,this.y=Z*W+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class U7{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,Z,K,H){let Y=$[W+0],X=$[W+1],U=$[W+2],G=$[W+3],N=Z[K+0],E=Z[K+1],F=Z[K+2],O=Z[K+3];if(G!==O||Y!==N||X!==E||U!==F){let M=Y*N+X*E+U*F+G*O;if(M<0)N=-N,E=-E,F=-F,O=-O,M=-M;let q=1-H;if(M<0.9995){let R=Math.acos(M),V=Math.sin(R);q=Math.sin(q*R)/V,H=Math.sin(H*R)/V,Y=Y*q+N*H,X=X*q+E*H,U=U*q+F*H,G=G*q+O*H}else{Y=Y*q+N*H,X=X*q+E*H,U=U*q+F*H,G=G*q+O*H;let R=1/Math.sqrt(Y*Y+X*X+U*U+G*G);Y*=R,X*=R,U*=R,G*=R}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,W,Z,K){let H=$[W],Y=$[W+1],X=$[W+2],U=$[W+3],G=Z[K],N=Z[K+1],E=Z[K+2],F=Z[K+3];return J[Q]=H*F+U*G+Y*E-X*N,J[Q+1]=Y*F+U*N+X*G-H*E,J[Q+2]=X*F+U*E+H*N-Y*G,J[Q+3]=U*F-H*G-Y*N-X*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:Z,_order:K}=J,H=Math.cos,Y=Math.sin,X=H($/2),U=H(W/2),G=H(Z/2),N=Y($/2),E=Y(W/2),F=Y(Z/2);switch(K){case"XYZ":this._x=N*U*G+X*E*F,this._y=X*E*G-N*U*F,this._z=X*U*F+N*E*G,this._w=X*U*G-N*E*F;break;case"YXZ":this._x=N*U*G+X*E*F,this._y=X*E*G-N*U*F,this._z=X*U*F-N*E*G,this._w=X*U*G+N*E*F;break;case"ZXY":this._x=N*U*G-X*E*F,this._y=X*E*G+N*U*F,this._z=X*U*F+N*E*G,this._w=X*U*G-N*E*F;break;case"ZYX":this._x=N*U*G-X*E*F,this._y=X*E*G+N*U*F,this._z=X*U*F-N*E*G,this._w=X*U*G+N*E*F;break;case"YZX":this._x=N*U*G+X*E*F,this._y=X*E*G+N*U*F,this._z=X*U*F-N*E*G,this._w=X*U*G-N*E*F;break;case"XZY":this._x=N*U*G-X*E*F,this._y=X*E*G-N*U*F,this._z=X*U*F+N*E*G,this._w=X*U*G+N*E*F;break;default:f0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],Z=Q[8],K=Q[1],H=Q[5],Y=Q[9],X=Q[2],U=Q[6],G=Q[10],N=$+H+G;if(N>0){let E=0.5/Math.sqrt(N+1);this._w=0.25/E,this._x=(U-Y)*E,this._y=(Z-X)*E,this._z=(K-W)*E}else if($>H&&$>G){let E=2*Math.sqrt(1+$-H-G);this._w=(U-Y)/E,this._x=0.25*E,this._y=(W+K)/E,this._z=(Z+X)/E}else if(H>G){let E=2*Math.sqrt(1+H-$-G);this._w=(Z-X)/E,this._x=(W+K)/E,this._y=0.25*E,this._z=(Y+U)/E}else{let E=2*Math.sqrt(1+G-$-H);this._w=(K-W)/E,this._x=(Z+X)/E,this._y=(Y+U)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(W7(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=$*U+K*H+W*X-Z*Y,this._y=W*U+K*Y+Z*H-$*X,this._z=Z*U+K*X+$*Y-W*H,this._w=K*U-$*H-W*Y-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=this.dot(J);if(H<0)$=-$,W=-W,Z=-Z,K=-K,H=-H;let Y=1-Q;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(mK.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(mK.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*W,this.y=Z[1]*Q+Z[4]*$+Z[7]*W,this.z=Z[2]*Q+Z[5]*$+Z[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*W+Z[12])*K,this.y=(Z[1]*Q+Z[5]*$+Z[9]*W+Z[13])*K,this.z=(Z[2]*Q+Z[6]*$+Z[10]*W+Z[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,Z=J.x,K=J.y,H=J.z,Y=J.w,X=2*(K*W-H*$),U=2*(H*Q-Z*W),G=2*(Z*$-K*Q);return this.x=Q+Y*X+K*G-H*U,this.y=$+Y*U+H*X-Z*G,this.z=W+Y*G+Z*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W,this.y=Z[1]*Q+Z[5]*$+Z[9]*W,this.z=Z[2]*Q+Z[6]*$+Z[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=W7(this.x,J.x,Q.x),this.y=W7(this.y,J.y,Q.y),this.z=W7(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=W7(this.x,J,Q),this.y=W7(this.y,J,Q),this.z=W7(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(W7($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:Z}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=W*Y-Z*H,this.y=Z*K-$*Y,this.z=$*H-W*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return l$.copy(this).projectOnVector(J),this.sub(l$)}reflect(J){return this.sub(l$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(W7($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var l$=new P,mK=new U7;class o0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,W,Z,K,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X)}set(J,Q,$,W,Z,K,H,Y,X){let U=this.elements;return U[0]=J,U[1]=W,U[2]=H,U[3]=Q,U[4]=Z,U[5]=Y,U[6]=$,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[3],Y=$[6],X=$[1],U=$[4],G=$[7],N=$[2],E=$[5],F=$[8],O=W[0],M=W[3],q=W[6],R=W[1],V=W[4],k=W[7],D=W[2],z=W[5],A=W[8];return Z[0]=K*O+H*R+Y*D,Z[3]=K*M+H*V+Y*z,Z[6]=K*q+H*k+Y*A,Z[1]=X*O+U*R+G*D,Z[4]=X*M+U*V+G*z,Z[7]=X*q+U*k+G*A,Z[2]=N*O+E*R+F*D,Z[5]=N*M+E*V+F*z,Z[8]=N*q+E*k+F*A,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Q*K*U-Q*H*X-$*Z*U+$*H*Y+W*Z*X-W*K*Y}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=U*K-H*X,N=H*Y-U*Z,E=X*Z-K*Y,F=Q*G+$*N+W*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/F;return J[0]=G*O,J[1]=(W*X-U*$)*O,J[2]=(H*$-W*K)*O,J[3]=N*O,J[4]=(U*Q-W*Y)*O,J[5]=(W*Z-H*Q)*O,J[6]=E*O,J[7]=($*Y-X*Q)*O,J[8]=(K*Q-$*Z)*O,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,Z,K,H){let Y=Math.cos(Z),X=Math.sin(Z);return this.set($*Y,$*X,-$*(Y*K+X*H)+K+J,-W*X,W*Y,-W*(-X*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return g9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(m$.makeScale(J,Q)),this}rotate(J){return g9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(m$.makeRotation(-J)),this}translate(J,Q){return g9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(m$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var m$=new o0,uK=new o0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),dK=new o0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function ZU(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,H){if(this.enabled===!1||K===H||!K||!H)return Z;if(this.spaces[K].transfer==="srgb")Z.r=d6(Z.r),Z.g=d6(Z.g),Z.b=d6(Z.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=IJ(Z.r),Z.g=IJ(Z.g),Z.b=IJ(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:uK,fromXYZ:dK,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:uK,fromXYZ:dK,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var $7=ZU();function d6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function IJ(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var UJ;class _Z{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(UJ===void 0)UJ=TJ("canvas");UJ.width=J.width,UJ.height=J.height;let W=UJ.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=UJ}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=TJ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),Z=W.data;for(let K=0;K<Z.length;K++)Z[K]=d6(Z[K]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(d6(Q[$]/255)*255);else Q[$]=d6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return f0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var KU=0;class I1{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:KU++}),this.uuid=z6(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let Z;if(Array.isArray(W)){Z=[];for(let K=0,H=W.length;K<H;K++)if(W[K].isDataTexture)Z.push(u$(W[K].image));else Z.push(u$(W[K]))}else Z=u$(W);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function u$(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return _Z.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return f0("Texture: Unable to serialize Texture."),{}}var HU=0,d$=new P;class v7 extends k6{constructor(J=v7.DEFAULT_IMAGE,Q=v7.DEFAULT_MAPPING,$=1001,W=1001,Z=1006,K=1008,H=1023,Y=1009,X=v7.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:HU++}),this.uuid=z6(),this.name="",this.source=new I1(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=Z,this.minFilter=K,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new C0(0,0),this.repeat=new C0(1,1),this.center=new C0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new o0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(d$).x}get height(){return this.source.getSize(d$).y}get depth(){return this.source.getSize(d$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){f0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){f0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}v7.DEFAULT_IMAGE=null;v7.DEFAULT_MAPPING=300;v7.DEFAULT_ANISOTROPY=1;class B7{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,W=1){this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*W+K[12]*Z,this.y=K[1]*Q+K[5]*$+K[9]*W+K[13]*Z,this.z=K[2]*Q+K[6]*$+K[10]*W+K[14]*Z,this.w=K[3]*Q+K[7]*$+K[11]*W+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,Z,K=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],G=Y[8],N=Y[1],E=Y[5],F=Y[9],O=Y[2],M=Y[6],q=Y[10];if(Math.abs(U-N)<0.01&&Math.abs(G-O)<0.01&&Math.abs(F-M)<0.01){if(Math.abs(U+N)<0.1&&Math.abs(G+O)<0.1&&Math.abs(F+M)<0.1&&Math.abs(X+E+q-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let V=(X+1)/2,k=(E+1)/2,D=(q+1)/2,z=(U+N)/4,A=(G+O)/4,L=(F+M)/4;if(V>k&&V>D)if(V<0.01)$=0,W=0.707106781,Z=0.707106781;else $=Math.sqrt(V),W=z/$,Z=A/$;else if(k>D)if(k<0.01)$=0.707106781,W=0,Z=0.707106781;else W=Math.sqrt(k),$=z/W,Z=L/W;else if(D<0.01)$=0.707106781,W=0.707106781,Z=0;else Z=Math.sqrt(D),$=A/Z,W=L/Z;return this.set($,W,Z,Q),this}let R=Math.sqrt((M-F)*(M-F)+(G-O)*(G-O)+(N-U)*(N-U));if(Math.abs(R)<0.001)R=1;return this.x=(M-F)/R,this.y=(G-O)/R,this.z=(N-U)/R,this.w=Math.acos((X+E+q-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=W7(this.x,J.x,Q.x),this.y=W7(this.y,J.y,Q.y),this.z=W7(this.z,J.z,Q.z),this.w=W7(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=W7(this.x,J,Q),this.y=W7(this.y,J,Q),this.z=W7(this.z,J,Q),this.w=W7(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(W7($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class CZ extends k6{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new B7(0,0,J,Q),this.scissorTest=!1,this.viewport=new B7(0,0,J,Q),this.textures=[];let W=$.count;for(let Z=0;Z<W;Z++)this.textures[Z]=new v7({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,Z=this.textures.length;W<Z;W++)if(this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=$,this.textures[W].isData3DTexture!==!0)this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new I1(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class T8 extends CZ{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class sQ extends v7{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class kZ extends v7{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class s0{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,W,Z,K,H,Y,X,U,G,N,E,F,O,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X,U,G,N,E,F,O,M)}set(J,Q,$,W,Z,K,H,Y,X,U,G,N,E,F,O,M){let q=this.elements;return q[0]=J,q[4]=Q,q[8]=$,q[12]=W,q[1]=Z,q[5]=K,q[9]=H,q[13]=Y,q[2]=X,q[6]=U,q[10]=G,q[14]=N,q[3]=E,q[7]=F,q[11]=O,q[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,W=1/GJ.setFromMatrixColumn(J,0).length(),Z=1/GJ.setFromMatrixColumn(J,1).length(),K=1/GJ.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z,K=Math.cos($),H=Math.sin($),Y=Math.cos(W),X=Math.sin(W),U=Math.cos(Z),G=Math.sin(Z);if(J.order==="XYZ"){let N=K*U,E=K*G,F=H*U,O=H*G;Q[0]=Y*U,Q[4]=-Y*G,Q[8]=X,Q[1]=E+F*X,Q[5]=N-O*X,Q[9]=-H*Y,Q[2]=O-N*X,Q[6]=F+E*X,Q[10]=K*Y}else if(J.order==="YXZ"){let N=Y*U,E=Y*G,F=X*U,O=X*G;Q[0]=N+O*H,Q[4]=F*H-E,Q[8]=K*X,Q[1]=K*G,Q[5]=K*U,Q[9]=-H,Q[2]=E*H-F,Q[6]=O+N*H,Q[10]=K*Y}else if(J.order==="ZXY"){let N=Y*U,E=Y*G,F=X*U,O=X*G;Q[0]=N-O*H,Q[4]=-K*G,Q[8]=F+E*H,Q[1]=E+F*H,Q[5]=K*U,Q[9]=O-N*H,Q[2]=-K*X,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let N=K*U,E=K*G,F=H*U,O=H*G;Q[0]=Y*U,Q[4]=F*X-E,Q[8]=N*X+O,Q[1]=Y*G,Q[5]=O*X+N,Q[9]=E*X-F,Q[2]=-X,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let N=K*Y,E=K*X,F=H*Y,O=H*X;Q[0]=Y*U,Q[4]=O-N*G,Q[8]=F*G+E,Q[1]=G,Q[5]=K*U,Q[9]=-H*U,Q[2]=-X*U,Q[6]=E*G+F,Q[10]=N-O*G}else if(J.order==="XZY"){let N=K*Y,E=K*X,F=H*Y,O=H*X;Q[0]=Y*U,Q[4]=-G,Q[8]=X*U,Q[1]=N*G+O,Q[5]=K*U,Q[9]=E*G-F,Q[2]=F*G-E,Q[6]=H*U,Q[10]=O*G+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(YU,J,XU)}lookAt(J,Q,$){let W=this.elements;if(u8.subVectors(J,Q),u8.lengthSq()===0)u8.z=1;if(u8.normalize(),Z9.crossVectors($,u8),Z9.lengthSq()===0){if(Math.abs($.z)===1)u8.x+=0.0001;else u8.z+=0.0001;u8.normalize(),Z9.crossVectors($,u8)}return Z9.normalize(),HQ.crossVectors(u8,Z9),W[0]=Z9.x,W[4]=HQ.x,W[8]=u8.x,W[1]=Z9.y,W[5]=HQ.y,W[9]=u8.y,W[2]=Z9.z,W[6]=HQ.z,W[10]=u8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[4],Y=$[8],X=$[12],U=$[1],G=$[5],N=$[9],E=$[13],F=$[2],O=$[6],M=$[10],q=$[14],R=$[3],V=$[7],k=$[11],D=$[15],z=W[0],A=W[4],L=W[8],B=W[12],T=W[1],f=W[5],w=W[9],g=W[13],s=W[2],S=W[6],u=W[10],i=W[14],h=W[3],Z0=W[7],c=W[11],r=W[15];return Z[0]=K*z+H*T+Y*s+X*h,Z[4]=K*A+H*f+Y*S+X*Z0,Z[8]=K*L+H*w+Y*u+X*c,Z[12]=K*B+H*g+Y*i+X*r,Z[1]=U*z+G*T+N*s+E*h,Z[5]=U*A+G*f+N*S+E*Z0,Z[9]=U*L+G*w+N*u+E*c,Z[13]=U*B+G*g+N*i+E*r,Z[2]=F*z+O*T+M*s+q*h,Z[6]=F*A+O*f+M*S+q*Z0,Z[10]=F*L+O*w+M*u+q*c,Z[14]=F*B+O*g+M*i+q*r,Z[3]=R*z+V*T+k*s+D*h,Z[7]=R*A+V*f+k*S+D*Z0,Z[11]=R*L+V*w+k*u+D*c,Z[15]=R*B+V*g+k*i+D*r,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[12],K=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],G=J[6],N=J[10],E=J[14],F=J[3],O=J[7],M=J[11],q=J[15],R=Y*E-X*N,V=H*E-X*G,k=H*N-Y*G,D=K*E-X*U,z=K*N-Y*U,A=K*G-H*U;return Q*(O*R-M*V+q*k)-$*(F*R-M*D+q*z)+W*(F*V-O*D+q*A)-Z*(F*k-O*z+M*A)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[1],K=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Q*(K*U-H*X)-$*(Z*U-H*Y)+W*(Z*X-K*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=J[9],N=J[10],E=J[11],F=J[12],O=J[13],M=J[14],q=J[15],R=Q*H-$*K,V=Q*Y-W*K,k=Q*X-Z*K,D=$*Y-W*H,z=$*X-Z*H,A=W*X-Z*Y,L=U*O-G*F,B=U*M-N*F,T=U*q-E*F,f=G*M-N*O,w=G*q-E*O,g=N*q-E*M,s=R*g-V*w+k*f+D*T-z*B+A*L;if(s===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/s;return J[0]=(H*g-Y*w+X*f)*S,J[1]=(W*w-$*g-Z*f)*S,J[2]=(O*A-M*z+q*D)*S,J[3]=(N*z-G*A-E*D)*S,J[4]=(Y*T-K*g-X*B)*S,J[5]=(Q*g-W*T+Z*B)*S,J[6]=(M*k-F*A-q*V)*S,J[7]=(U*A-N*k+E*V)*S,J[8]=(K*w-H*T+X*L)*S,J[9]=($*T-Q*w-Z*L)*S,J[10]=(F*z-O*k+q*R)*S,J[11]=(G*k-U*z-E*R)*S,J[12]=(H*B-K*f-Y*L)*S,J[13]=(Q*f-$*B+W*L)*S,J[14]=(O*V-F*D-M*R)*S,J[15]=(U*D-G*V+N*R)*S,this}scale(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=Z,Q[1]*=$,Q[5]*=W,Q[9]*=Z,Q[2]*=$,Q[6]*=W,Q[10]*=Z,Q[3]*=$,Q[7]*=W,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=1-$,K=J.x,H=J.y,Y=J.z,X=Z*K,U=Z*H;return this.set(X*K+$,X*H-W*Y,X*Y+W*H,0,X*H+W*Y,U*H+$,U*Y-W*K,0,X*Y-W*H,U*Y+W*K,Z*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,Z,K){return this.set(1,$,Z,0,J,1,K,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,Z=Q._x,K=Q._y,H=Q._z,Y=Q._w,X=Z+Z,U=K+K,G=H+H,N=Z*X,E=Z*U,F=Z*G,O=K*U,M=K*G,q=H*G,R=Y*X,V=Y*U,k=Y*G,D=$.x,z=$.y,A=$.z;return W[0]=(1-(O+q))*D,W[1]=(E+k)*D,W[2]=(F-V)*D,W[3]=0,W[4]=(E-k)*z,W[5]=(1-(N+q))*z,W[6]=(M+R)*z,W[7]=0,W[8]=(F+V)*A,W[9]=(M-R)*A,W[10]=(1-(N+O))*A,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements;J.x=W[12],J.y=W[13],J.z=W[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let K=GJ.set(W[0],W[1],W[2]).length(),H=GJ.set(W[4],W[5],W[6]).length(),Y=GJ.set(W[8],W[9],W[10]).length();if(Z<0)K=-K;G6.copy(this);let X=1/K,U=1/H,G=1/Y;return G6.elements[0]*=X,G6.elements[1]*=X,G6.elements[2]*=X,G6.elements[4]*=U,G6.elements[5]*=U,G6.elements[6]*=U,G6.elements[8]*=G,G6.elements[9]*=G,G6.elements[10]*=G,Q.setFromRotationMatrix(G6),$.x=K,$.y=H,$.z=Y,this}makePerspective(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2*Z/(Q-J),G=2*Z/($-W),N=(Q+J)/(Q-J),E=($+W)/($-W),F,O;if(Y)F=Z/(K-Z),O=K*Z/(K-Z);else if(H===2000)F=-(K+Z)/(K-Z),O=-2*K*Z/(K-Z);else if(H===2001)F=-K/(K-Z),O=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=N,X[12]=0,X[1]=0,X[5]=G,X[9]=E,X[13]=0,X[2]=0,X[6]=0,X[10]=F,X[14]=O,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2/(Q-J),G=2/($-W),N=-(Q+J)/(Q-J),E=-($+W)/($-W),F,O;if(Y)F=1/(K-Z),O=K/(K-Z);else if(H===2000)F=-2/(K-Z),O=-(K+Z)/(K-Z);else if(H===2001)F=-1/(K-Z),O=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=N,X[1]=0,X[5]=G,X[9]=0,X[13]=E,X[2]=0,X[6]=0,X[10]=F,X[14]=O,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var GJ=new P,G6=new s0,YU=new P(0,0,0),XU=new P(1,1,1),Z9=new P,HQ=new P,u8=new P,cK=new s0,nK=new U7;class X8{constructor(J=0,Q=0,$=0,W=X8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,Z=W[0],K=W[4],H=W[8],Y=W[1],X=W[5],U=W[9],G=W[2],N=W[6],E=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(W7(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,E),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(N,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-W7(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,E),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-G,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(W7(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-G,E),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-W7(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(N,E),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(W7(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-G,Z);else this._x=0,this._y=Math.atan2(H,E);break;case"XZY":if(this._z=Math.asin(-W7(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(N,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-U,E),this._y=0;break;default:f0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return cK.makeRotationFromQuaternion(J),this.setFromRotationMatrix(cK,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return nK.setFromEuler(this),this.setFromQuaternion(nK,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}X8.DEFAULT_ORDER="XYZ";class iQ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var UU=0,sK=new P,EJ=new U7,b6=new s0,YQ=new P,K1=new P,GU=new P,EU=new U7,iK=new P(1,0,0),oK=new P(0,1,0),aK=new P(0,0,1),rK={type:"added"},NU={type:"removed"},NJ={type:"childadded",child:null},c$={type:"childremoved",child:null};class R7 extends k6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:UU++}),this.uuid=z6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=R7.DEFAULT_UP.clone();let J=new P,Q=new X8,$=new U7,W=new P(1,1,1);function Z(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new s0},normalMatrix:{value:new o0}}),this.matrix=new s0,this.matrixWorld=new s0,this.matrixAutoUpdate=R7.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=R7.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new iQ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return EJ.setFromAxisAngle(J,Q),this.quaternion.multiply(EJ),this}rotateOnWorldAxis(J,Q){return EJ.setFromAxisAngle(J,Q),this.quaternion.premultiply(EJ),this}rotateX(J){return this.rotateOnAxis(iK,J)}rotateY(J){return this.rotateOnAxis(oK,J)}rotateZ(J){return this.rotateOnAxis(aK,J)}translateOnAxis(J,Q){return sK.copy(J).applyQuaternion(this.quaternion),this.position.add(sK.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(iK,J)}translateY(J){return this.translateOnAxis(oK,J)}translateZ(J){return this.translateOnAxis(aK,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(b6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)YQ.copy(J);else YQ.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),K1.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)b6.lookAt(K1,YQ,this.up);else b6.lookAt(YQ,K1,this.up);if(this.quaternion.setFromRotationMatrix(b6),W)b6.extractRotation(W.matrixWorld),EJ.setFromRotationMatrix(b6),this.quaternion.premultiply(EJ.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return c0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(rK),NJ.child=J,this.dispatchEvent(NJ),NJ.child=null;else c0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(NU),c$.child=J,this.dispatchEvent(c$),c$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),b6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),b6.multiply(J.parent.matrixWorld);return J.applyMatrix4(b6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(rK),NJ.child=J,this.dispatchEvent(NJ),NJ.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let Z=0,K=W.length;Z<K;Z++)W[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(K1,J,GU),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(K1,EU,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:W}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*W,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*W,Z[14]+=W-Z[2]*Q-Z[6]*$-Z[10]*W}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let W=this.parent;if(J===!0&&W!==null)W.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let K=0,H=Z.length;K<H;K++)Z[K].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,W.name=this.name,W.castShadow=this.castShadow,W.receiveShadow=this.receiveShadow,W.visible=this.visible,W.frustumCulled=this.frustumCulled,W.renderOrder=this.renderOrder,W.static=this.static,W.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.pivot!==null)W.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)W.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)W.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((H)=>({...H})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function Z(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let G=Y[X];Z(J.shapes,G)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(Z(J.materials,this.material[Y]));W.material=H}else W.material=Z(J.materials,this.material);if(this.children.length>0){W.children=[];for(let H=0;H<this.children.length;H++)W.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];W.animations.push(Z(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),X=K(J.textures),U=K(J.images),G=K(J.shapes),N=K(J.skeletons),E=K(J.animations),F=K(J.nodes);if(H.length>0)$.geometries=H;if(Y.length>0)$.materials=Y;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(G.length>0)$.shapes=G;if(N.length>0)$.skeletons=N;if(E.length>0)$.animations=E;if(F.length>0)$.nodes=F}return $.object=W,$;function K(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}R7.DEFAULT_UP=new P(0,1,0);R7.DEFAULT_MATRIX_AUTO_UPDATE=!0;R7.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class I8 extends R7{constructor(){super();this.isGroup=!0,this.type="Group"}}var FU={type:"move"};class T1{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new I8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new I8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new I8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,Z=null,K=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let O of J.hand.values()){let M=Q.getJointPose(O,$),q=this._getHandJoint(X,O);if(M!==null)q.matrix.fromArray(M.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.matrixWorldNeedsUpdate=!0,q.jointRadius=M.radius;q.visible=M!==null}let U=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],N=U.position.distanceTo(G.position),E=0.02,F=0.005;if(X.inputState.pinching&&N>E+F)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&N<=E-F)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&Z!==null)W=Z;if(W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(FU)}}}if(H!==null)H.visible=W!==null;if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new I8;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var T5={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},K9={h:0,s:0,l:0},XQ={h:0,s:0,l:0};function n$(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class g0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,$7.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=$7.workingColorSpace){return this.r=J,this.g=Q,this.b=$,$7.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=$7.workingColorSpace){if(J=LZ(J,1),Q=W7(Q,0,1),$=W7($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-Z;this.r=n$(K,Z,J+0.3333333333333333),this.g=n$(K,Z,J),this.b=n$(K,Z,J-0.3333333333333333)}return $7.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)f0("Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=W[1],H=W[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:f0("Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=W[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else f0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=T5[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else f0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=d6(J.r),this.g=d6(J.g),this.b=d6(J.b),this}copyLinearToSRGB(J){return this.r=IJ(J.r),this.g=IJ(J.g),this.b=IJ(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return $7.workingToColorSpace(M8.copy(this),J),Math.round(W7(M8.r*255,0,255))*65536+Math.round(W7(M8.g*255,0,255))*256+Math.round(W7(M8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=$7.workingColorSpace){$7.workingToColorSpace(M8.copy(this),Q);let{r:$,g:W,b:Z}=M8,K=Math.max($,W,Z),H=Math.min($,W,Z),Y,X,U=(H+K)/2;if(H===K)Y=0,X=0;else{let G=K-H;switch(X=U<=0.5?G/(K+H):G/(2-K-H),K){case $:Y=(W-Z)/G+(W<Z?6:0);break;case W:Y=(Z-$)/G+2;break;case Z:Y=($-W)/G+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=$7.workingColorSpace){return $7.workingToColorSpace(M8.copy(this),Q),J.r=M8.r,J.g=M8.g,J.b=M8.b,J}getStyle(J="srgb"){$7.workingToColorSpace(M8.copy(this),J);let{r:Q,g:$,b:W}=M8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(K9),this.setHSL(K9.h+J,K9.s+Q,K9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(K9),J.getHSL(XQ);let $=L1(K9.h,XQ.h,Q),W=L1(K9.s,XQ.s,Q),Z=L1(K9.l,XQ.l,Q);return this.setHSL($,W,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*W,this.g=Z[1]*Q+Z[4]*$+Z[7]*W,this.b=Z[2]*Q+Z[5]*$+Z[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var M8=new g0;g0.NAMES=T5;class P1{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new g0(J),this.density=Q}clone(){return new P1(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class oQ extends R7{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new X8,this.environmentIntensity=1,this.environmentRotation=new X8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var E6=new P,g6=new P,s$=new P,p6=new P,FJ=new P,OJ=new P,tK=new P,i$=new P,o$=new P,a$=new P,r$=new B7,t$=new B7,e$=new B7;class c8{constructor(J=new P,Q=new P,$=new P){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),E6.subVectors(J,Q),W.cross(E6);let Z=W.lengthSq();if(Z>0)return W.multiplyScalar(1/Math.sqrt(Z));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,Z){E6.subVectors(W,Q),g6.subVectors($,Q),s$.subVectors(J,Q);let K=E6.dot(E6),H=E6.dot(g6),Y=E6.dot(s$),X=g6.dot(g6),U=g6.dot(s$),G=K*X-H*H;if(G===0)return Z.set(0,0,0),null;let N=1/G,E=(X*Y-H*U)*N,F=(K*U-H*Y)*N;return Z.set(1-E-F,F,E)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,p6)===null)return!1;return p6.x>=0&&p6.y>=0&&p6.x+p6.y<=1}static getInterpolation(J,Q,$,W,Z,K,H,Y){if(this.getBarycoord(J,Q,$,W,p6)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,p6.x),Y.addScaledVector(K,p6.y),Y.addScaledVector(H,p6.z),Y}static getInterpolatedAttribute(J,Q,$,W,Z,K){return r$.setScalar(0),t$.setScalar(0),e$.setScalar(0),r$.fromBufferAttribute(J,Q),t$.fromBufferAttribute(J,$),e$.fromBufferAttribute(J,W),K.setScalar(0),K.addScaledVector(r$,Z.x),K.addScaledVector(t$,Z.y),K.addScaledVector(e$,Z.z),K}static isFrontFacing(J,Q,$,W){return E6.subVectors($,Q),g6.subVectors(J,Q),E6.cross(g6).dot(W)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return E6.subVectors(this.c,this.b),g6.subVectors(this.a,this.b),E6.cross(g6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return c8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return c8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,Z){return c8.getInterpolation(J,this.a,this.b,this.c,Q,$,W,Z)}containsPoint(J){return c8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return c8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,Z=this.c,K,H;FJ.subVectors(W,$),OJ.subVectors(Z,$),i$.subVectors(J,$);let Y=FJ.dot(i$),X=OJ.dot(i$);if(Y<=0&&X<=0)return Q.copy($);o$.subVectors(J,W);let U=FJ.dot(o$),G=OJ.dot(o$);if(U>=0&&G<=U)return Q.copy(W);let N=Y*G-U*X;if(N<=0&&Y>=0&&U<=0&&Y-U>0)return K=Y/(Y-U),Q.copy($).addScaledVector(FJ,K);a$.subVectors(J,Z);let E=FJ.dot(a$),F=OJ.dot(a$);if(F>=0&&E<=F)return Q.copy(Z);let O=E*X-Y*F;if(O<=0&&X>=0&&F<=0)return H=X/(X-F),Q.copy($).addScaledVector(OJ,H);let M=U*F-E*G;if(M<=0&&G-U>=0&&E-F>=0)return tK.subVectors(Z,W),H=(G-U)/(G-U+(E-F)),Q.copy(W).addScaledVector(tK,H);let q=1/(M+O+N);return K=O*q,H=N*q,Q.copy($).addScaledVector(FJ,K).addScaledVector(OJ,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class h8{constructor(J=new P(1/0,1/0,1/0),Q=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(N6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(N6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=N6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=Z.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,N6);else N6.fromBufferAttribute(Z,K);N6.applyMatrix4(J.matrixWorld),this.expandByPoint(N6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();UQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();UQ.copy($.boundingBox)}UQ.applyMatrix4(J.matrixWorld),this.union(UQ)}}let W=J.children;for(let Z=0,K=W.length;Z<K;Z++)this.expandByObject(W[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,N6),N6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(H1),GQ.subVectors(this.max,H1),qJ.subVectors(J.a,H1),RJ.subVectors(J.b,H1),MJ.subVectors(J.c,H1),H9.subVectors(RJ,qJ),Y9.subVectors(MJ,RJ),f9.subVectors(qJ,MJ);let Q=[0,-H9.z,H9.y,0,-Y9.z,Y9.y,0,-f9.z,f9.y,H9.z,0,-H9.x,Y9.z,0,-Y9.x,f9.z,0,-f9.x,-H9.y,H9.x,0,-Y9.y,Y9.x,0,-f9.y,f9.x,0];if(!JW(Q,qJ,RJ,MJ,GQ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!JW(Q,qJ,RJ,MJ,GQ))return!1;return EQ.crossVectors(H9,Y9),Q=[EQ.x,EQ.y,EQ.z],JW(Q,qJ,RJ,MJ,GQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,N6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(N6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return l6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),l6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),l6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),l6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),l6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),l6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),l6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),l6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(l6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var l6=[new P,new P,new P,new P,new P,new P,new P,new P],N6=new P,UQ=new h8,qJ=new P,RJ=new P,MJ=new P,H9=new P,Y9=new P,f9=new P,H1=new P,GQ=new P,EQ=new P,h9=new P;function JW(J,Q,$,W,Z){for(let K=0,H=J.length-3;K<=H;K+=3){h9.fromArray(J,K);let Y=Z.x*Math.abs(h9.x)+Z.y*Math.abs(h9.y)+Z.z*Math.abs(h9.z),X=Q.dot(h9),U=$.dot(h9),G=W.dot(h9);if(Math.max(-Math.max(X,U,G),Math.min(X,U,G))>Y)return!1}return!0}var u7=new P,NQ=new C0,OU=0;class Y8 extends k6{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OU++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?nQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,Z=this.itemSize;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)NQ.fromBufferAttribute(this,Q),NQ.applyMatrix3(J),this.setXY(Q,NQ.x,NQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)u7.fromBufferAttribute(this,Q),u7.applyMatrix3(J),this.setXYZ(Q,u7.x,u7.y,u7.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)u7.fromBufferAttribute(this,Q),u7.applyMatrix4(J),this.setXYZ(Q,u7.x,u7.y,u7.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)u7.fromBufferAttribute(this,Q),u7.applyNormalMatrix(J),this.setXYZ(Q,u7.x,u7.y,u7.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)u7.fromBufferAttribute(this,Q),u7.transformDirection(J),this.setXYZ(Q,u7.x,u7.y,u7.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):DZ(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):BZ(J,this.array)}}class aQ extends Y8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class rQ extends Y8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class G7 extends Y8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var qU=new h8,Y1=new P,QW=new P;class s8{constructor(J=new P,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else qU.setFromPoints(J).getCenter($);let W=0;for(let Z=0,K=J.length;Z<K;Z++)W=Math.max(W,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;Y1.subVectors(J,this.center);let Q=Y1.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(Y1,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else QW.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(Y1.copy(J.center).add(QW)),this.expandByPoint(Y1.copy(J.center).sub(QW));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var RU=0,t8=new s0,$W=new R7,LJ=new P,d8=new h8,X1=new h8,$8=new P;class x7 extends k6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RU++}),this.uuid=z6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((lX(J))?rQ:aQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new o0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return t8.makeRotationFromQuaternion(J),this.applyMatrix4(t8),this}rotateX(J){return t8.makeRotationX(J),this.applyMatrix4(t8),this}rotateY(J){return t8.makeRotationY(J),this.applyMatrix4(t8),this}rotateZ(J){return t8.makeRotationZ(J),this.applyMatrix4(t8),this}translate(J,Q,$){return t8.makeTranslation(J,Q,$),this.applyMatrix4(t8),this}scale(J,Q,$){return t8.makeScale(J,Q,$),this.applyMatrix4(t8),this}lookAt(J){return $W.lookAt(J),$W.updateMatrix(),this.applyMatrix4($W.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(LJ).negate(),this.translate(LJ.x,LJ.y,LJ.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new G7($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let Z=J[W];Q.setXYZ(W,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)f0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new h8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){c0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(d8.setFromBufferAttribute(Z),this.morphTargetsRelative)$8.addVectors(this.boundingBox.min,d8.min),this.boundingBox.expandByPoint($8),$8.addVectors(this.boundingBox.max,d8.max),this.boundingBox.expandByPoint($8);else this.boundingBox.expandByPoint(d8.min),this.boundingBox.expandByPoint(d8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))c0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new s8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){c0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(J){let $=this.boundingSphere.center;if(d8.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z];if(X1.setFromBufferAttribute(H),this.morphTargetsRelative)$8.addVectors(d8.min,X1.min),d8.expandByPoint($8),$8.addVectors(d8.max,X1.max),d8.expandByPoint($8);else d8.expandByPoint(X1.min),d8.expandByPoint(X1.max)}d8.getCenter($);let W=0;for(let Z=0,K=J.count;Z<K;Z++)$8.fromBufferAttribute(J,Z),W=Math.max(W,$.distanceToSquared($8));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if($8.fromBufferAttribute(H,X),Y)LJ.fromBufferAttribute(J,X),$8.add(LJ);W=Math.max(W,$.distanceToSquared($8))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))c0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){c0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new Y8(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let H=[],Y=[],X=new Uint8Array($.count);for(let B=0;B<$.count;B++)H[B]=new P,Y[B]=new P;let U=new P,G=new P,N=new P,E=new C0,F=new C0,O=new C0,M=new P,q=new P;function R(B,T,f){X[B]=X[T]=X[f]=1,U.fromBufferAttribute($,B),G.fromBufferAttribute($,T),N.fromBufferAttribute($,f),E.fromBufferAttribute(Z,B),F.fromBufferAttribute(Z,T),O.fromBufferAttribute(Z,f),G.sub(U),N.sub(U),F.sub(E),O.sub(E);let w=1/(F.x*O.y-O.x*F.y);if(!isFinite(w))return;M.copy(G).multiplyScalar(O.y).addScaledVector(N,-F.y).multiplyScalar(w),q.copy(N).multiplyScalar(F.x).addScaledVector(G,-O.x).multiplyScalar(w),H[B].add(M),H[T].add(M),H[f].add(M),Y[B].add(q),Y[T].add(q),Y[f].add(q)}let V=this.groups;if(V.length===0)V=[{start:0,count:J.count}];for(let B=0,T=V.length;B<T;++B){let f=V[B],w=f.start,g=f.count;for(let s=w,S=w+g;s<S;s+=3)R(J.getX(s+0),J.getX(s+1),J.getX(s+2))}let k=new P,D=new P,z=new P,A=new P;function L(B){z.fromBufferAttribute(W,B),A.copy(z);let T=H[B];k.copy(T),k.sub(z.multiplyScalar(z.dot(T))).normalize(),D.crossVectors(A,T);let w=D.dot(Y[B])<0?-1:1;K.setXYZW(B,k.x,k.y,k.z,w)}for(let B=0,T=$.count;B<T;++B)if(X[B])L(B);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new Y8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,E=$.count;N<E;N++)$.setXYZ(N,0,0,0);let W=new P,Z=new P,K=new P,H=new P,Y=new P,X=new P,U=new P,G=new P;if(J)for(let N=0,E=J.count;N<E;N+=3){let F=J.getX(N+0),O=J.getX(N+1),M=J.getX(N+2);W.fromBufferAttribute(Q,F),Z.fromBufferAttribute(Q,O),K.fromBufferAttribute(Q,M),U.subVectors(K,Z),G.subVectors(W,Z),U.cross(G),H.fromBufferAttribute($,F),Y.fromBufferAttribute($,O),X.fromBufferAttribute($,M),H.add(U),Y.add(U),X.add(U),$.setXYZ(F,H.x,H.y,H.z),$.setXYZ(O,Y.x,Y.y,Y.z),$.setXYZ(M,X.x,X.y,X.z)}else for(let N=0,E=Q.count;N<E;N+=3)W.fromBufferAttribute(Q,N+0),Z.fromBufferAttribute(Q,N+1),K.fromBufferAttribute(Q,N+2),U.subVectors(K,Z),G.subVectors(W,Z),U.cross(G),$.setXYZ(N+0,U.x,U.y,U.z),$.setXYZ(N+1,U.x,U.y,U.z),$.setXYZ(N+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)$8.fromBufferAttribute(J,Q),$8.normalize(),J.setXYZ(Q,$8.x,$8.y,$8.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:G}=H,N=new X.constructor(Y.length*U),E=0,F=0;for(let O=0,M=Y.length;O<M;O++){if(H.isInterleavedBufferAttribute)E=Y[O]*H.data.stride+H.offset;else E=Y[O]*U;for(let q=0;q<U;q++)N[F++]=X[E++]}return new Y8(N,U,G)}if(this.index===null)return f0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new x7,$=this.index.array,W=this.attributes;for(let H in W){let Y=W[H],X=J(Y,$);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let Y=[],X=Z[H];for(let U=0,G=X.length;U<G;U++){let N=X[U],E=J(N,$);Y.push(E)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let X=K[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let X=$[Y];J.data.attributes[Y]=X.toJSON(J.data)}let W={},Z=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let G=0,N=X.length;G<N;G++){let E=X[G];U.push(E.toJSON(J.data))}if(U.length>0)W[Y]=U,Z=!0}if(Z)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let X in W){let U=W[X];this.setAttribute(X,U.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let U=[],G=Z[X];for(let N=0,E=G.length;N<E;N++)U.push(G[N].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let G=K[X];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gJ{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=z6()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let W=0,Z=this.stride;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=eK(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),W=new this.constructor($,this.stride);return W.setUsage(this.usage),W}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=eK(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function eK(J){if(J.buffer._uuid===void 0)J.buffer._uuid=z6();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var A8=new P;class G9{constructor(J,Q,$,W=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=W,this._normalizationScale=J!==void 0?nQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)A8.fromBufferAttribute(this,Q),A8.applyMatrix4(J),this.setXYZ(Q,A8.x,A8.y,A8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)A8.fromBufferAttribute(this,Q),A8.applyNormalMatrix(J),this.setXYZ(Q,A8.x,A8.y,A8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)A8.fromBufferAttribute(this,Q),A8.transformDirection(J),this.setXYZ(Q,A8.x,A8.y,A8.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){B1("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return new Y8(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new G9(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){B1("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):DZ(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):BZ(J,this.data.array)}}var WW=new P,MU=new P,LU=new o0;class f8{constructor(J=new P(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=WW.subVectors($,Q).cross(MU.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let W=J.delta(WW),Z=this.normal.dot(W);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(W,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||LU.getNormalMatrix(J),W=this.coplanarPoint(WW).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var VU=0;class x8 extends k6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:VU++}),this.uuid=z6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new g0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){f0(`Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){f0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector2&&($&&$.isVector2)||W&&W.isEuler&&($&&$.isEuler)||W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(Z){let K=[];for(let H in Z){let Y=Z[H];delete Y.metadata,K.push(Y)}return K}if(Q){let Z=W(J.textures),K=W(J.images);if(Z.length>0)$.textures=Z;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new g0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new f8().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new C0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new C0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class w1 extends x8{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new g0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var VJ,U1=new P,DJ=new P,BJ=new P,_J=new C0,G1=new C0,P5=new s0,FQ=new P,E1=new P,OQ=new P,JH=new C0,ZW=new C0,QH=new C0;class tQ extends R7{constructor(J=new w1){super();if(this.isSprite=!0,this.type="Sprite",VJ===void 0){VJ=new x7;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new gJ(Q,5);VJ.setIndex([0,1,2,0,2,3]),VJ.setAttribute("position",new G9($,3,0,!1)),VJ.setAttribute("uv",new G9($,2,3,!1))}this.geometry=VJ,this.material=J,this.center=new C0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)c0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(DJ.setFromMatrixScale(this.matrixWorld),P5.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),BJ.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)DJ.multiplyScalar(-BJ.z);let $=this.material.rotation,W,Z;if($!==0)Z=Math.cos($),W=Math.sin($);let K=this.center;qQ(FQ.set(-0.5,-0.5,0),BJ,K,DJ,W,Z),qQ(E1.set(0.5,-0.5,0),BJ,K,DJ,W,Z),qQ(OQ.set(0.5,0.5,0),BJ,K,DJ,W,Z),JH.set(0,0),ZW.set(1,0),QH.set(1,1);let H=J.ray.intersectTriangle(FQ,E1,OQ,!1,U1);if(H===null){if(qQ(E1.set(-0.5,0.5,0),BJ,K,DJ,W,Z),ZW.set(0,1),H=J.ray.intersectTriangle(FQ,OQ,E1,!1,U1),H===null)return}let Y=J.ray.origin.distanceTo(U1);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:U1.clone(),uv:c8.getInterpolation(U1,FQ,E1,OQ,JH,ZW,QH,new C0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function qQ(J,Q,$,W,Z,K){if(_J.subVectors(J,$).addScalar(0.5).multiply(W),Z!==void 0)G1.x=K*_J.x-Z*_J.y,G1.y=Z*_J.x+K*_J.y;else G1.copy(_J);J.copy(Q),J.x+=G1.x,J.y+=G1.y,J.applyMatrix4(P5)}var m6=new P,KW=new P,RQ=new P,MQ=new P;class pJ{constructor(J=new P,Q=new P(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,m6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=m6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return m6.copy(this.origin).addScaledVector(this.direction,Q),m6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){KW.copy(J).add(Q).multiplyScalar(0.5),RQ.copy(Q).sub(J).normalize(),MQ.copy(this.origin).sub(KW);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(RQ),H=MQ.dot(this.direction),Y=-MQ.dot(RQ),X=MQ.lengthSq(),U=Math.abs(1-K*K),G,N,E,F;if(U>0)if(G=K*Y-H,N=K*H-Y,F=Z*U,G>=0)if(N>=-F)if(N<=F){let O=1/U;G*=O,N*=O,E=G*(G+K*N+2*H)+N*(K*G+N+2*Y)+X}else N=Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;else N=-Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;else if(N<=-F)G=Math.max(0,-(-K*Z+H)),N=G>0?-Z:Math.min(Math.max(-Z,-Y),Z),E=-G*G+N*(N+2*Y)+X;else if(N<=F)G=0,N=Math.min(Math.max(-Z,-Y),Z),E=N*(N+2*Y)+X;else G=Math.max(0,-(K*Z+H)),N=G>0?Z:Math.min(Math.max(-Z,-Y),Z),E=-G*G+N*(N+2*Y)+X;else N=K>0?-Z:Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(W)W.copy(KW).addScaledVector(RQ,N);return E}intersectSphere(J,Q){if(J.radius<0)return null;m6.subVectors(J.center,this.origin);let $=m6.dot(this.direction),W=m6.dot(m6)-$*$,Z=J.radius*J.radius;if(W>Z)return null;let K=Math.sqrt(Z-W),H=$-K,Y=$+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,Z,K,H,Y,X=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,N=this.origin;if(X>=0)$=(J.min.x-N.x)*X,W=(J.max.x-N.x)*X;else $=(J.max.x-N.x)*X,W=(J.min.x-N.x)*X;if(U>=0)Z=(J.min.y-N.y)*U,K=(J.max.y-N.y)*U;else Z=(J.max.y-N.y)*U,K=(J.min.y-N.y)*U;if($>K||Z>W)return null;if(Z>$||isNaN($))$=Z;if(K<W||isNaN(W))W=K;if(G>=0)H=(J.min.z-N.z)*G,Y=(J.max.z-N.z)*G;else H=(J.max.z-N.z)*G,Y=(J.min.z-N.z)*G;if($>Y||H>W)return null;if(H>$||$!==$)$=H;if(Y<W||W!==W)W=Y;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,m6)!==null}intersectTriangle(J,Q,$,W,Z){let K=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,G=J.x-K.x,N=J.y-K.y,E=J.z-K.z,F=Q.x-K.x,O=Q.y-K.y,M=Q.z-K.z,q=$.x-K.x,R=$.y-K.y,V=$.z-K.z,k=Math.abs(Y),D=Math.abs(X),z=Math.abs(U),A,L,B,T,f,w,g,s,S,u,i,h;if(k>=D&&k>=z)if(B=Y,w=G,S=F,h=q,Y>=0)A=X,L=U,T=N,f=E,g=O,s=M,u=R,i=V;else A=U,L=X,T=E,f=N,g=M,s=O,u=V,i=R;else if(D>=z)if(B=X,w=N,S=O,h=R,X>=0)A=U,L=Y,T=E,f=G,g=M,s=F,u=V,i=q;else A=Y,L=U,T=G,f=E,g=F,s=M,u=q,i=V;else if(B=U,w=E,S=M,h=V,U>=0)A=Y,L=X,T=G,f=N,g=F,s=O,u=q,i=R;else A=X,L=Y,T=N,f=G,g=O,s=F,u=R,i=q;if(B===0)return null;let Z0=A/B,c=L/B,r=1/B,W0=T-Z0*w,T0=f-c*w,l=g-Z0*S,t=s-c*S,q0=u-Z0*h,A0=i-c*h,j0=q0*t-A0*l,k0=W0*A0-T0*q0,X7=l*T0-t*W0;if(W){if(j0<0||k0<0||X7<0)return null}else if((j0<0||k0<0||X7<0)&&(j0>0||k0>0||X7>0))return null;let e0=j0+k0+X7;if(e0===0)return null;let i0=r*(j0*w+k0*S+X7*h);if(e0>0?i0<0:i0>0)return null;return this.at(i0/e0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class P8 extends x8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new g0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var $H=new s0,x9=new pJ,LQ=new s8,WH=new P,VQ=new P,DQ=new P,BQ=new P,HW=new P,_Q=new P,ZH=new P,CQ=new P;class W8 extends R7{constructor(J=new x7,Q=new P8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,W=$.attributes.position,Z=$.morphAttributes.position,K=$.morphTargetsRelative;Q.fromBufferAttribute(W,J);let H=this.morphTargetInfluences;if(Z&&H){_Q.set(0,0,0);for(let Y=0,X=Z.length;Y<X;Y++){let U=H[Y],G=Z[Y];if(U===0)continue;if(HW.fromBufferAttribute(G,J),K)_Q.addScaledVector(HW,U);else _Q.addScaledVector(HW.sub(Q),U)}Q.add(_Q)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.material,Z=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(LQ.copy($.boundingSphere),LQ.applyMatrix4(Z),x9.copy(J.ray).recast(J.near),LQ.containsPoint(x9.origin)===!1){if(x9.intersectSphere(LQ,WH)===null)return;if(x9.origin.distanceToSquared(WH)>(J.far-J.near)**2)return}if($H.copy(Z).invert(),x9.copy(J.ray).applyMatrix4($H),$.boundingBox!==null){if(x9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,x9)}_computeIntersections(J,Q,$){let W,Z=this.geometry,K=this.material,H=Z.index,Y=Z.attributes.position,X=Z.attributes.uv,U=Z.attributes.uv1,G=Z.attributes.normal,N=Z.groups,E=Z.drawRange;if(H!==null)if(Array.isArray(K))for(let F=0,O=N.length;F<O;F++){let M=N[F],q=K[M.materialIndex],R=Math.max(M.start,E.start),V=Math.min(H.count,Math.min(M.start+M.count,E.start+E.count));for(let k=R,D=V;k<D;k+=3){let z=H.getX(k),A=H.getX(k+1),L=H.getX(k+2);if(W=kQ(this,q,J,$,X,U,G,z,A,L),W)W.faceIndex=Math.floor(k/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let F=Math.max(0,E.start),O=Math.min(H.count,E.start+E.count);for(let M=F,q=O;M<q;M+=3){let R=H.getX(M),V=H.getX(M+1),k=H.getX(M+2);if(W=kQ(this,K,J,$,X,U,G,R,V,k),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}else if(Y!==void 0)if(Array.isArray(K))for(let F=0,O=N.length;F<O;F++){let M=N[F],q=K[M.materialIndex],R=Math.max(M.start,E.start),V=Math.min(Y.count,Math.min(M.start+M.count,E.start+E.count));for(let k=R,D=V;k<D;k+=3){let z=k,A=k+1,L=k+2;if(W=kQ(this,q,J,$,X,U,G,z,A,L),W)W.faceIndex=Math.floor(k/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let F=Math.max(0,E.start),O=Math.min(Y.count,E.start+E.count);for(let M=F,q=O;M<q;M+=3){let R=M,V=M+1,k=M+2;if(W=kQ(this,K,J,$,X,U,G,R,V,k),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}}}function DU(J,Q,$,W,Z,K,H,Y){let X;if(Q.side===1)X=W.intersectTriangle(H,K,Z,!0,Y);else X=W.intersectTriangle(Z,K,H,Q.side===0,Y);if(X===null)return null;CQ.copy(Y),CQ.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(CQ);if(U<$.near||U>$.far)return null;return{distance:U,point:CQ.clone(),object:J}}function kQ(J,Q,$,W,Z,K,H,Y,X,U){J.getVertexPosition(Y,VQ),J.getVertexPosition(X,DQ),J.getVertexPosition(U,BQ);let G=DU(J,Q,$,W,VQ,DQ,BQ,ZH);if(G){let N=new P;if(c8.getBarycoord(ZH,VQ,DQ,BQ,N),Z)G.uv=c8.getInterpolatedAttribute(Z,Y,X,U,N,new C0);if(K)G.uv1=c8.getInterpolatedAttribute(K,Y,X,U,N,new C0);if(H){if(G.normal=c8.getInterpolatedAttribute(H,Y,X,U,N,new P),G.normal.dot(W.direction)>0)G.normal.multiplyScalar(-1)}let E={a:Y,b:X,c:U,normal:new P,materialIndex:0};c8.getNormal(VQ,DQ,BQ,E.normal),G.face=E,G.barycoord=N}return G}var N1=new B7,KH=new B7,HH=new B7,BU=new B7,YH=new s0,zQ=new P,YW=new s8,XH=new s0,XW=new pJ;class eQ extends W8{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new s0,this.bindMatrixInverse=new s0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new h8;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,zQ),this.boundingBox.expandByPoint(zQ)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new s8;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,zQ),this.boundingSphere.expandByPoint(zQ)}copy(J,Q){return super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}raycast(J,Q){let $=this.material,W=this.matrixWorld;if($===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(YW.copy(this.boundingSphere),YW.applyMatrix4(W),J.ray.intersectsSphere(YW)===!1)return;if(XH.copy(W).invert(),XW.copy(J.ray).applyMatrix4(XH),this.boundingBox!==null){if(XW.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,XW)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new B7,Q=this.geometry.attributes.skinWeight;for(let $=0,W=Q.count;$<W;$++){J.fromBufferAttribute(Q,$);let Z=1/J.manhattanLength();if(Z!==1/0)J.multiplyScalar(Z);else J.set(1,0,0,0);Q.setXYZW($,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else f0("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let $=this.skeleton,W=this.geometry;if(KH.fromBufferAttribute(W.attributes.skinIndex,J),HH.fromBufferAttribute(W.attributes.skinWeight,J),Q.isVector4)N1.copy(Q),Q.set(0,0,0,0);else N1.set(Q.x,Q.y,Q.z,1),Q.set(0,0,0);N1.applyMatrix4(this.bindMatrix);for(let Z=0;Z<4;Z++){let K=HH.getComponent(Z);if(K!==0){let H=KH.getComponent(Z);YH.multiplyMatrices($.bones[H].matrixWorld,$.boneInverses[H]),Q.addScaledVector(BU.copy(N1).applyMatrix4(YH),K)}}if(Q.isVector4)Q.w=N1.w;return Q.applyMatrix4(this.bindMatrixInverse)}}class S1 extends R7{constructor(){super();this.isBone=!0,this.type="Bone"}}class j1 extends v7{constructor(J=null,Q=1,$=1,W,Z,K,H,Y,X=1003,U=1003,G,N){super(null,K,H,Y,X,U,W,Z,G,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var UH=new s0,_U=new s0;class v1{constructor(J=[],Q=[]){this.uuid=z6(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){f0("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let $=0,W=this.bones.length;$<W;$++)this.boneInverses.push(new s0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let $=new s0;if(this.bones[J])$.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push($)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($)$.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($){if($.parent&&$.parent.isBone)$.matrix.copy($.parent.matrixWorld).invert(),$.matrix.multiply($.matrixWorld);else $.matrix.copy($.matrixWorld);$.matrix.decompose($.position,$.quaternion,$.scale)}}}update(){let J=this.bones,Q=this.boneInverses,$=this.boneMatrices,W=this.boneTexture;for(let Z=0,K=J.length;Z<K;Z++){let H=J[Z]?J[Z].matrixWorld:_U;UH.multiplyMatrices(H,Q[Z]),UH.toArray($,Z*16)}if(W!==null)W.needsUpdate=!0}clone(){return new v1(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let $=new j1(Q,J,J,1023,1015);return $.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=$,this}getBoneByName(J){for(let Q=0,$=this.bones.length;Q<$;Q++){let W=this.bones[Q];if(W.name===J)return W}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let $=0,W=J.bones.length;$<W;$++){let Z=J.bones[$],K=Q[Z];if(K===void 0)f0("Skeleton: No bone found with UUID:",Z),K=new S1;this.bones.push(K),this.boneInverses.push(new s0().fromArray(J.boneInverses[$]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,$=this.boneInverses;for(let W=0,Z=Q.length;W<Z;W++){let K=Q[W];J.bones.push(K.uuid);let H=$[W];J.boneInverses.push(H.toArray())}return J}}class E9 extends Y8{constructor(J,Q,$,W=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var CJ=new s0,GH=new s0,AQ=[],EH=new h8,CU=new s0,F1=new W8,O1=new s8;class q9 extends W8{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new E9(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<$;W++)this.setMatrixAt(W,CU)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new h8;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,CJ),EH.copy(J.boundingBox).applyMatrix4(CJ),this.boundingBox.union(EH)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new s8;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,CJ),O1.copy(J.boundingSphere).applyMatrix4(CJ),this.boundingSphere.union(O1)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,Z=$.length+1,K=J*Z+1;for(let H=0;H<$.length;H++)$[H]=W[K+H]}raycast(J,Q){let $=this.matrixWorld,W=this.count;if(F1.geometry=this.geometry,F1.material=this.material,F1.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(O1.copy(this.boundingSphere),O1.applyMatrix4($),J.ray.intersectsSphere(O1)===!1)return;for(let Z=0;Z<W;Z++){this.getMatrixAt(Z,CJ),GH.multiplyMatrices($,CJ),F1.matrixWorld=GH,F1.raycast(J,AQ);for(let K=0,H=AQ.length;K<H;K++){let Y=AQ[K];Y.instanceId=Z,Y.object=this,Q.push(Y)}AQ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new E9(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,W=$.length+1;if(this.morphTexture===null)this.morphTexture=new j1(new Float32Array(W*this.count),W,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let X=0;X<$.length;X++)K+=$[X];let H=this.geometry.morphTargetsRelative?1:1-K,Y=W*J;return Z[Y]=H,Z.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var b9=new s8,kU=new C0(0.5,0.5),IQ=new P;class l9{constructor(J=new f8,Q=new f8,$=new f8,W=new f8,Z=new f8,K=new f8){this.planes=[J,Q,$,W,Z,K]}set(J,Q,$,W,Z,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(W),H[4].copy(Z),H[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,Z=J.elements,K=Z[0],H=Z[1],Y=Z[2],X=Z[3],U=Z[4],G=Z[5],N=Z[6],E=Z[7],F=Z[8],O=Z[9],M=Z[10],q=Z[11],R=Z[12],V=Z[13],k=Z[14],D=Z[15];if(W[0].setComponents(X-K,E-U,q-F,D-R).normalize(),W[1].setComponents(X+K,E+U,q+F,D+R).normalize(),W[2].setComponents(X+H,E+G,q+O,D+V).normalize(),W[3].setComponents(X-H,E-G,q-O,D-V).normalize(),$)W[4].setComponents(Y,N,M,k).normalize(),W[5].setComponents(X-Y,E-N,q-M,D-k).normalize();else if(W[4].setComponents(X-Y,E-N,q-M,D-k).normalize(),Q===2000)W[5].setComponents(X+Y,E+N,q+M,D+k).normalize();else if(Q===2001)W[5].setComponents(Y,N,M,k).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();b9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();b9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(b9)}intersectsSprite(J){b9.center.set(0,0,0);let Q=kU.distanceTo(J.center);return b9.radius=0.7071067811865476+Q,b9.applyMatrix4(J.matrixWorld),this.intersectsSphere(b9)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(IQ.x=W.normal.x>0?J.max.x:J.min.x,IQ.y=W.normal.y>0?J.max.y:J.min.y,IQ.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(IQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var NH=new s0;class J${constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let W=0;W<Q.length;W++){let Z=Q[W];if(NH.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[W]===void 0)$[W]=new l9;$[W].setFromProjectionMatrix(NH,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let W=0;W<J._count;W++){if(Q[W]===void 0)Q[W]=new l9;Q[W].copy($[W])}return this._count=J._count,this}clone(){return new J$().copy(this)}}class y1 extends x8{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new g0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var yQ=new P,fQ=new P,FH=new s0,q1=new pJ,TQ=new s8,UW=new P,OH=new P;class lJ extends R7{constructor(J=new x7,Q=new y1){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let W=1,Z=Q.count;W<Z;W++)yQ.fromBufferAttribute(Q,W-1),fQ.fromBufferAttribute(Q,W),$[W]=$[W-1],$[W]+=yQ.distanceTo(fQ);J.setAttribute("lineDistance",new G7($,1))}else f0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Line.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(TQ.copy($.boundingSphere),TQ.applyMatrix4(W),TQ.radius+=Z,J.ray.intersectsSphere(TQ)===!1)return;FH.copy(W).invert(),q1.copy(J.ray).applyMatrix4(FH);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=this.isLineSegments?2:1,U=$.index,N=$.attributes.position;if(U!==null){let E=Math.max(0,K.start),F=Math.min(U.count,K.start+K.count);for(let O=E,M=F-1;O<M;O+=X){let q=U.getX(O),R=U.getX(O+1),V=PQ(this,J,q1,Y,q,R,O);if(V)Q.push(V)}if(this.isLineLoop){let O=U.getX(F-1),M=U.getX(E),q=PQ(this,J,q1,Y,O,M,F-1);if(q)Q.push(q)}}else{let E=Math.max(0,K.start),F=Math.min(N.count,K.start+K.count);for(let O=E,M=F-1;O<M;O+=X){let q=PQ(this,J,q1,Y,O,O+1,O);if(q)Q.push(q)}if(this.isLineLoop){let O=PQ(this,J,q1,Y,F-1,E,F-1);if(O)Q.push(O)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function PQ(J,Q,$,W,Z,K,H){let Y=J.geometry.attributes.position;if(yQ.fromBufferAttribute(Y,Z),fQ.fromBufferAttribute(Y,K),$.distanceSqToSegment(yQ,fQ,UW,OH)>W)return;UW.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(UW);if(U<Q.near||U>Q.far)return;return{distance:U,point:OH.clone().applyMatrix4(J.matrixWorld),index:H,face:null,faceIndex:null,barycoord:null,object:J}}var qH=new P,RH=new P;class Q$ extends lJ{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let W=0,Z=Q.count;W<Z;W+=2)qH.fromBufferAttribute(Q,W),RH.fromBufferAttribute(Q,W+1),$[W]=W===0?0:$[W-1],$[W+1]=$[W]+qH.distanceTo(RH);J.setAttribute("lineDistance",new G7($,1))}else f0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $$ extends lJ{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class f1 extends x8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new g0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var MH=new s0,qW=new pJ,wQ=new s8,SQ=new P;class W$ extends R7{constructor(J=new x7,Q=new f1){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Points.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(wQ.copy($.boundingSphere),wQ.applyMatrix4(W),wQ.radius+=Z,J.ray.intersectsSphere(wQ)===!1)return;MH.copy(W).invert(),qW.copy(J.ray).applyMatrix4(MH);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=$.index,G=$.attributes.position;if(X!==null){let N=Math.max(0,K.start),E=Math.min(X.count,K.start+K.count);for(let F=N,O=E;F<O;F++){let M=X.getX(F);SQ.fromBufferAttribute(G,M),LH(SQ,M,Y,W,J,Q,this)}}else{let N=Math.max(0,K.start),E=Math.min(G.count,K.start+K.count);for(let F=N,O=E;F<O;F++)SQ.fromBufferAttribute(G,F),LH(SQ,F,Y,W,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function LH(J,Q,$,W,Z,K,H){let Y=qW.distanceSqToPoint(J);if(Y<$){let X=new P;qW.closestPointToPoint(J,X),X.applyMatrix4(W);let U=Z.ray.origin.distanceTo(X);if(U<Z.near||U>Z.far)return;K.push({distance:U,distanceToRay:Math.sqrt(Y),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class Z$ extends v7{constructor(J=[],Q=301,$,W,Z,K,H,Y,X,U){super(J,Q,$,W,Z,K,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class mJ extends v7{constructor(J,Q,$,W,Z,K,H,Y,X){super(J,Q,$,W,Z,K,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class R9 extends v7{constructor(J,Q,$=1014,W,Z,K,H=1003,Y=1003,X,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:G};super(N,W,Z,K,H,Y,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new I1(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class K$ extends R9{constructor(J,Q=1014,$=301,W,Z,K=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Q,$,W,Z,K,H,Y,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class H$ extends v7{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class M9 extends x7{constructor(J=1,Q=1,$=1,W=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:Z,depthSegments:K};let H=this;W=Math.floor(W),Z=Math.floor(Z),K=Math.floor(K);let Y=[],X=[],U=[],G=[],N=0,E=0;F("z","y","x",-1,-1,$,Q,J,K,Z,0),F("z","y","x",1,-1,$,Q,-J,K,Z,1),F("x","z","y",1,1,J,$,Q,W,K,2),F("x","z","y",1,-1,J,$,-Q,W,K,3),F("x","y","z",1,-1,J,Q,$,W,Z,4),F("x","y","z",-1,-1,J,Q,-$,W,Z,5),this.setIndex(Y),this.setAttribute("position",new G7(X,3)),this.setAttribute("normal",new G7(U,3)),this.setAttribute("uv",new G7(G,2));function F(O,M,q,R,V,k,D,z,A,L,B){let T=k/A,f=D/L,w=k/2,g=D/2,s=z/2,S=A+1,u=L+1,i=0,h=0,Z0=new P;for(let c=0;c<u;c++){let r=c*f-g;for(let W0=0;W0<S;W0++){let T0=W0*T-w;Z0[O]=T0*R,Z0[M]=r*V,Z0[q]=s,X.push(Z0.x,Z0.y,Z0.z),Z0[O]=0,Z0[M]=0,Z0[q]=z>0?1:-1,U.push(Z0.x,Z0.y,Z0.z),G.push(W0/A),G.push(1-c/L),i+=1}}for(let c=0;c<L;c++)for(let r=0;r<A;r++){let W0=N+r+S*c,T0=N+r+S*(c+1),l=N+(r+1)+S*(c+1),t=N+(r+1)+S*c;Y.push(W0,T0,t),Y.push(T0,l,t),h+=6}H.addGroup(E,h,B),E+=h,N+=i}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class i9 extends x7{constructor(J=1,Q=32,$=0,W=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:W},Q=Math.max(3,Q);let Z=[],K=[],H=[],Y=[],X=new P,U=new C0;K.push(0,0,0),H.push(0,0,1),Y.push(0.5,0.5);for(let G=0,N=3;G<=Q;G++,N+=3){let E=$+G/Q*W;X.x=J*Math.cos(E),X.y=J*Math.sin(E),K.push(X.x,X.y,X.z),H.push(0,0,1),U.x=(K[N]/J+1)/2,U.y=(K[N+1]/J+1)/2,Y.push(U.x,U.y)}for(let G=1;G<=Q;G++)Z.push(G,G+1,0);this.setIndex(Z),this.setAttribute("position",new G7(K,3)),this.setAttribute("normal",new G7(H,3)),this.setAttribute("uv",new G7(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new i9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class h1 extends x7{constructor(J=1,Q=1,$=1,W=32,Z=1,K=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:W,heightSegments:Z,openEnded:K,thetaStart:H,thetaLength:Y};let X=this;W=Math.floor(W),Z=Math.floor(Z);let U=[],G=[],N=[],E=[],F=0,O=[],M=$/2,q=0;if(R(),K===!1){if(J>0)V(!0);if(Q>0)V(!1)}this.setIndex(U),this.setAttribute("position",new G7(G,3)),this.setAttribute("normal",new G7(N,3)),this.setAttribute("uv",new G7(E,2));function R(){let k=new P,D=new P,z=0,A=(Q-J)/$;for(let L=0;L<=Z;L++){let B=[],T=L/Z,f=T*(Q-J)+J;for(let w=0;w<=W;w++){let g=w/W,s=g*Y+H,S=Math.sin(s),u=Math.cos(s);D.x=f*S,D.y=-T*$+M,D.z=f*u,G.push(D.x,D.y,D.z),k.set(S,A,u).normalize(),N.push(k.x,k.y,k.z),E.push(g,1-T),B.push(F++)}O.push(B)}for(let L=0;L<W;L++)for(let B=0;B<Z;B++){let T=O[B][L],f=O[B+1][L],w=O[B+1][L+1],g=O[B][L+1];if(J>0||B!==0)U.push(T,f,g),z+=3;if(Q>0||B!==Z-1)U.push(f,w,g),z+=3}X.addGroup(q,z,0),q+=z}function V(k){let D=F,z=new C0,A=new P,L=0,B=k===!0?J:Q,T=k===!0?1:-1;for(let w=1;w<=W;w++)G.push(0,M*T,0),N.push(0,T,0),E.push(0.5,0.5),F++;let f=F;for(let w=0;w<=W;w++){let s=w/W*Y+H,S=Math.cos(s),u=Math.sin(s);A.x=B*u,A.y=M*T,A.z=B*S,G.push(A.x,A.y,A.z),N.push(0,T,0),z.x=S*0.5+0.5,z.y=u*0.5*T+0.5,E.push(z.x,z.y),F++}for(let w=0;w<W;w++){let g=D+w,s=f+w;if(k===!0)U.push(s,s+1,g);else U.push(s+1,s,g);L+=3}X.addGroup(q,L,k===!0?1:2),q+=L}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new h1(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class uJ extends x7{constructor(J=[],Q=[],$=1,W=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:W};let Z=[],K=[];if(H(W),X($),U(),this.setAttribute("position",new G7(Z,3)),this.setAttribute("normal",new G7(Z.slice(),3)),this.setAttribute("uv",new G7(K,2)),W===0)this.computeVertexNormals();else this.normalizeNormals();function H(R){let V=new P,k=new P,D=new P;for(let z=0;z<Q.length;z+=3)E(Q[z+0],V),E(Q[z+1],k),E(Q[z+2],D),Y(V,k,D,R)}function Y(R,V,k,D){let z=D+1,A=[];for(let L=0;L<=z;L++){A[L]=[];let B=R.clone().lerp(k,L/z),T=V.clone().lerp(k,L/z),f=z-L;for(let w=0;w<=f;w++)if(w===0&&L===z)A[L][w]=B;else A[L][w]=B.clone().lerp(T,w/f)}for(let L=0;L<z;L++)for(let B=0;B<2*(z-L)-1;B++){let T=Math.floor(B/2);if(B%2===0)N(A[L][T+1]),N(A[L+1][T]),N(A[L][T]);else N(A[L][T+1]),N(A[L+1][T+1]),N(A[L+1][T])}}function X(R){let V=new P;for(let k=0;k<Z.length;k+=3)V.x=Z[k+0],V.y=Z[k+1],V.z=Z[k+2],V.normalize().multiplyScalar(R),Z[k+0]=V.x,Z[k+1]=V.y,Z[k+2]=V.z}function U(){let R=new P;for(let V=0;V<Z.length;V+=3){R.x=Z[V+0],R.y=Z[V+1],R.z=Z[V+2];let k=M(R)/2/Math.PI+0.5,D=q(R)/Math.PI+0.5;K.push(k,1-D)}F(),G()}function G(){for(let R=0;R<K.length;R+=6){let V=K[R+0],k=K[R+2],D=K[R+4],z=Math.max(V,k,D),A=Math.min(V,k,D);if(z>0.9&&A<0.1){if(V<0.2)K[R+0]+=1;if(k<0.2)K[R+2]+=1;if(D<0.2)K[R+4]+=1}}}function N(R){Z.push(R.x,R.y,R.z)}function E(R,V){let k=R*3;V.x=J[k+0],V.y=J[k+1],V.z=J[k+2]}function F(){let R=new P,V=new P,k=new P,D=new P,z=new C0,A=new C0,L=new C0;for(let B=0,T=0;B<Z.length;B+=9,T+=6){R.set(Z[B+0],Z[B+1],Z[B+2]),V.set(Z[B+3],Z[B+4],Z[B+5]),k.set(Z[B+6],Z[B+7],Z[B+8]),z.set(K[T+0],K[T+1]),A.set(K[T+2],K[T+3]),L.set(K[T+4],K[T+5]),D.copy(R).add(V).add(k).divideScalar(3);let f=M(D);O(z,T+0,R,f),O(A,T+2,V,f),O(L,T+4,k,f)}}function O(R,V,k,D){if(D<0&&R.x===1)K[V]=R.x-1;if(k.x===0&&k.z===0)K[V]=D/2/Math.PI+0.5}function M(R){return Math.atan2(R.z,-R.x)}function q(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new uJ(J.vertices,J.indices,J.radius,J.detail)}}class x1 extends uJ{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,W=1/$,Z=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-W,-$,0,-W,$,0,W,-$,0,W,$,-W,-$,0,-W,$,0,W,-$,0,W,$,0,-$,0,-W,$,0,-W,-$,0,W,$,0,W],K=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(Z,K,J,Q);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new x1(J.radius,J.detail)}}class R6{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){f0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,W=this.getPoint(0),Z=0;Q.push(0);for(let K=1;K<=J;K++)$=this.getPoint(K/J),Z+=$.distanceTo(W),Q.push(Z),W=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),W=0,Z=$.length,K;if(Q)K=Q;else K=J*$[Z-1];let H=0,Y=Z-1,X;while(H<=Y)if(W=Math.floor(H+(Y-H)/2),X=$[W]-K,X<0)H=W+1;else if(X>0)Y=W-1;else{Y=W;break}if(W=Y,$[W]===K)return W/(Z-1);let U=$[W],N=$[W+1]-U,E=(K-U)/N;return(W+E)/(Z-1)}getTangent(J,Q){let W=J-0.0001,Z=J+0.0001;if(W<0)W=0;if(Z>1)Z=1;let K=this.getPoint(W),H=this.getPoint(Z),Y=Q||(K.isVector2?new C0:new P);return Y.copy(H).sub(K).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new P,W=[],Z=[],K=[],H=new P,Y=new s0;for(let E=0;E<=J;E++){let F=E/J;W[E]=this.getTangentAt(F,new P)}Z[0]=new P,K[0]=new P;let X=Number.MAX_VALUE,U=Math.abs(W[0].x),G=Math.abs(W[0].y),N=Math.abs(W[0].z);if(U<=X)X=U,$.set(1,0,0);if(G<=X)X=G,$.set(0,1,0);if(N<=X)$.set(0,0,1);H.crossVectors(W[0],$).normalize(),Z[0].crossVectors(W[0],H),K[0].crossVectors(W[0],Z[0]);for(let E=1;E<=J;E++){if(Z[E]=Z[E-1].clone(),K[E]=K[E-1].clone(),H.crossVectors(W[E-1],W[E]),H.length()>Number.EPSILON){H.normalize();let F=Math.acos(W7(W[E-1].dot(W[E]),-1,1));Z[E].applyMatrix4(Y.makeRotationAxis(H,F))}K[E].crossVectors(W[E],Z[E])}if(Q===!0){let E=Math.acos(W7(Z[0].dot(Z[J]),-1,1));if(E/=J,W[0].dot(H.crossVectors(Z[0],Z[J]))>0)E=-E;for(let F=1;F<=J;F++)Z[F].applyMatrix4(Y.makeRotationAxis(W[F],E*F)),K[F].crossVectors(W[F],Z[F])}return{tangents:W,normals:Z,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class Y$ extends R6{constructor(J=0,Q=0,$=1,W=1,Z=0,K=Math.PI*2,H=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=W,this.aStartAngle=Z,this.aEndAngle=K,this.aClockwise=H,this.aRotation=Y}getPoint(J,Q=new C0){let $=Q,W=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,K=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=W;while(Z>W)Z-=W;if(Z<Number.EPSILON)if(K)Z=0;else Z=W;if(this.aClockwise===!0&&!K)if(Z===W)Z=-W;else Z=Z-W;let H=this.aStartAngle+J*Z,Y=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),N=Y-this.aX,E=X-this.aY;Y=N*U-E*G+this.aX,X=N*G+E*U+this.aY}return $.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class zZ extends Y${constructor(J,Q,$,W,Z,K){super(J,Q,$,$,W,Z,K);this.isArcCurve=!0,this.type="ArcCurve"}}function AZ(){let J=0,Q=0,$=0,W=0;function Z(K,H,Y,X){J=K,Q=Y,$=-3*K+3*H-2*Y-X,W=2*K-2*H+Y+X}return{initCatmullRom:function(K,H,Y,X,U){Z(H,Y,U*(Y-K),U*(X-H))},initNonuniformCatmullRom:function(K,H,Y,X,U,G,N){let E=(H-K)/U-(Y-K)/(U+G)+(Y-H)/G,F=(Y-H)/G-(X-H)/(G+N)+(X-Y)/N;E*=G,F*=G,Z(H,Y,E,F)},calc:function(K){let H=K*K,Y=H*K;return J+Q*K+$*H+W*Y}}}var VH=new P,DH=new P,GW=new AZ,EW=new AZ,NW=new AZ;class b1 extends R6{constructor(J=[],Q=!1,$="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=W}getPoint(J,Q=new P){let $=Q,W=this.points,Z=W.length,K=(Z-(this.closed?0:1))*J,H=Math.floor(K),Y=K-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Z)+1)*Z;else if(Y===0&&H===Z-1)H=Z-2,Y=1;let X,U;if(this.closed||H>0)X=W[(H-1)%Z];else DH.subVectors(W[0],W[1]).add(W[0]),X=DH;let G=W[H%Z],N=W[(H+1)%Z];if(this.closed||H+2<Z)U=W[(H+2)%Z];else VH.subVectors(W[Z-1],W[Z-2]).add(W[Z-1]),U=VH;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,F=Math.pow(X.distanceToSquared(G),E),O=Math.pow(G.distanceToSquared(N),E),M=Math.pow(N.distanceToSquared(U),E);if(O<0.0001)O=1;if(F<0.0001)F=O;if(M<0.0001)M=O;GW.initNonuniformCatmullRom(X.x,G.x,N.x,U.x,F,O,M),EW.initNonuniformCatmullRom(X.y,G.y,N.y,U.y,F,O,M),NW.initNonuniformCatmullRom(X.z,G.z,N.z,U.z,F,O,M)}else if(this.curveType==="catmullrom")GW.initCatmullRom(X.x,G.x,N.x,U.x,this.tension),EW.initCatmullRom(X.y,G.y,N.y,U.y,this.tension),NW.initCatmullRom(X.z,G.z,N.z,U.z,this.tension);return $.set(GW.calc(Y),EW.calc(Y),NW.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new P().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function BH(J,Q,$,W,Z){let K=(W-Q)*0.5,H=(Z-$)*0.5,Y=J*J,X=J*Y;return(2*$-2*W+K+H)*X+(-3*$+3*W-2*K-H)*Y+K*J+$}function zU(J,Q){let $=1-J;return $*$*Q}function AU(J,Q){return 2*(1-J)*J*Q}function IU(J,Q){return J*J*Q}function V1(J,Q,$,W){return zU(J,Q)+AU(J,$)+IU(J,W)}function TU(J,Q){let $=1-J;return $*$*$*Q}function PU(J,Q){let $=1-J;return 3*$*$*J*Q}function wU(J,Q){return 3*(1-J)*J*J*Q}function SU(J,Q){return J*J*J*Q}function D1(J,Q,$,W,Z){return TU(J,Q)+PU(J,$)+wU(J,W)+SU(J,Z)}class IZ extends R6{constructor(J=new C0,Q=new C0,$=new C0,W=new C0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new C0){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(D1(J,W.x,Z.x,K.x,H.x),D1(J,W.y,Z.y,K.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class TZ extends R6{constructor(J=new P,Q=new P,$=new P,W=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new P){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(D1(J,W.x,Z.x,K.x,H.x),D1(J,W.y,Z.y,K.y,H.y),D1(J,W.z,Z.z,K.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class PZ extends R6{constructor(J=new C0,Q=new C0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new C0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new C0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class wZ extends R6{constructor(J=new P,Q=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new P){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new P){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class SZ extends R6{constructor(J=new C0,Q=new C0,$=new C0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new C0){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(V1(J,W.x,Z.x,K.x),V1(J,W.y,Z.y,K.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class X$ extends R6{constructor(J=new P,Q=new P,$=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new P){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(V1(J,W.x,Z.x,K.x),V1(J,W.y,Z.y,K.y),V1(J,W.z,Z.z,K.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class jZ extends R6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new C0){let $=Q,W=this.points,Z=(W.length-1)*J,K=Math.floor(Z),H=Z-K,Y=W[K===0?K:K-1],X=W[K],U=W[K>W.length-2?W.length-1:K+1],G=W[K>W.length-3?W.length-1:K+2];return $.set(BH(H,Y.x,X.x,U.x,G.x),BH(H,Y.y,X.y,U.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new C0().fromArray(W))}return this}}var jU=Object.freeze({__proto__:null,ArcCurve:zZ,CatmullRomCurve3:b1,CubicBezierCurve:IZ,CubicBezierCurve3:TZ,EllipseCurve:Y$,LineCurve:PZ,LineCurve3:wZ,QuadraticBezierCurve:SZ,QuadraticBezierCurve3:X$,SplineCurve:jZ});class g1 extends uJ{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,W=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],Z=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(W,Z,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new g1(J.radius,J.detail)}}class i6 extends uJ{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],W=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,W,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new i6(J.radius,J.detail)}}class b7 extends x7{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let Z=J/2,K=Q/2,H=Math.floor($),Y=Math.floor(W),X=H+1,U=Y+1,G=J/H,N=Q/Y,E=[],F=[],O=[],M=[];for(let q=0;q<U;q++){let R=q*N-K;for(let V=0;V<X;V++){let k=V*G-Z;F.push(k,-R,0),O.push(0,0,1),M.push(V/H),M.push(1-q/Y)}}for(let q=0;q<Y;q++)for(let R=0;R<H;R++){let V=R+X*q,k=R+X*(q+1),D=R+1+X*(q+1),z=R+1+X*q;E.push(V,k,z),E.push(k,D,z)}this.setIndex(E),this.setAttribute("position",new G7(F,3)),this.setAttribute("normal",new G7(O,3)),this.setAttribute("uv",new G7(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new b7(J.width,J.height,J.widthSegments,J.heightSegments)}}class M6 extends x7{constructor(J=1,Q=32,$=16,W=0,Z=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:Z,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(K+H,Math.PI),X=0,U=[],G=new P,N=new P,E=[],F=[],O=[],M=[];for(let q=0;q<=$;q++){let R=[],V=q/$,k=K+V*H,D=J*Math.cos(k),z=Math.sqrt(J*J-D*D),A=0;if(q===0&&K===0)A=0.5/Q;else if(q===$&&Y===Math.PI)A=-0.5/Q;for(let L=0;L<=Q;L++){let B=L/Q,T=W+B*Z;G.x=-z*Math.cos(T),G.y=D,G.z=z*Math.sin(T),F.push(G.x,G.y,G.z),N.copy(G).normalize(),O.push(N.x,N.y,N.z),M.push(B+A,1-V),R.push(X++)}U.push(R)}for(let q=0;q<$;q++)for(let R=0;R<Q;R++){let V=U[q][R+1],k=U[q][R],D=U[q+1][R],z=U[q+1][R+1];if(q!==0||K>0)E.push(V,k,z);if(q!==$-1||Y<Math.PI)E.push(k,D,z)}this.setIndex(E),this.setAttribute("position",new G7(F,3)),this.setAttribute("normal",new G7(O,3)),this.setAttribute("uv",new G7(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class p1 extends x7{constructor(J=1,Q=0.4,$=12,W=48,Z=Math.PI*2,K=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:W,arc:Z,thetaStart:K,thetaLength:H},$=Math.floor($),W=Math.floor(W);let Y=[],X=[],U=[],G=[],N=new P,E=new P,F=new P;for(let O=0;O<=$;O++){let M=K+O/$*H;for(let q=0;q<=W;q++){let R=q/W*Z;E.x=(J+Q*Math.cos(M))*Math.cos(R),E.y=(J+Q*Math.cos(M))*Math.sin(R),E.z=Q*Math.sin(M),X.push(E.x,E.y,E.z),N.x=J*Math.cos(R),N.y=J*Math.sin(R),F.subVectors(E,N).normalize(),U.push(F.x,F.y,F.z),G.push(q/W),G.push(O/$)}}for(let O=1;O<=$;O++)for(let M=1;M<=W;M++){let q=(W+1)*O+M-1,R=(W+1)*(O-1)+M-1,V=(W+1)*(O-1)+M,k=(W+1)*O+M;Y.push(q,R,k),Y.push(R,V,k)}this.setIndex(Y),this.setAttribute("position",new G7(X,3)),this.setAttribute("normal",new G7(U,3)),this.setAttribute("uv",new G7(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new p1(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class l1 extends x7{constructor(J=new X$(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),Q=64,$=1,W=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:W,closed:Z};let K=J.computeFrenetFrames(Q,Z);this.tangents=K.tangents,this.normals=K.normals,this.binormals=K.binormals;let H=new P,Y=new P,X=new C0,U=new P,G=[],N=[],E=[],F=[];O(),this.setIndex(F),this.setAttribute("position",new G7(G,3)),this.setAttribute("normal",new G7(N,3)),this.setAttribute("uv",new G7(E,2));function O(){for(let V=0;V<Q;V++)M(V);M(Z===!1?Q:0),R(),q()}function M(V){U=J.getPointAt(V/Q,U);let k=K.normals[V],D=K.binormals[V];for(let z=0;z<=W;z++){let A=z/W*Math.PI*2,L=Math.sin(A),B=-Math.cos(A);Y.x=B*k.x+L*D.x,Y.y=B*k.y+L*D.y,Y.z=B*k.z+L*D.z,Y.normalize(),N.push(Y.x,Y.y,Y.z),H.x=U.x+$*Y.x,H.y=U.y+$*Y.y,H.z=U.z+$*Y.z,G.push(H.x,H.y,H.z)}}function q(){for(let V=1;V<=Q;V++)for(let k=1;k<=W;k++){let D=(W+1)*(V-1)+(k-1),z=(W+1)*V+(k-1),A=(W+1)*V+k,L=(W+1)*(V-1)+k;F.push(D,z,L),F.push(z,A,L)}}function R(){for(let V=0;V<=Q;V++)for(let k=0;k<=W;k++)X.x=V/Q,X.y=k/W,E.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new l1(new jU[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function o9(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let Z=J[$][W];if(_H(Z))if(Z.isRenderTargetTexture)f0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=Z.clone();else if(Array.isArray(Z))if(_H(Z[0])){let K=[];for(let H=0,Y=Z.length;H<Y;H++)K[H]=Z[H].clone();Q[$][W]=K}else Q[$][W]=Z.slice();else Q[$][W]=Z}}return Q}function B8(J){let Q={};for(let $=0;$<J.length;$++){let W=o9(J[$]);for(let Z in W)Q[Z]=W[Z]}return Q}function _H(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function vU(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function vZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return $7.workingColorSpace}var w5={clone:o9,merge:B8},yU=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fU=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class c7 extends x8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yU,this.fragmentShader=fU,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=o9(J.uniforms),this.uniformsGroups=vU(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let K=this.uniforms[W].value;if(K&&K.isTexture)Q.uniforms[W]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[W]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[W]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[W]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[W]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[W]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[W]={type:"m4",value:K.toArray()};else Q.uniforms[W]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let W=J.uniforms[$];switch(this.uniforms[$]={},W.type){case"t":this.uniforms[$].value=Q[W.value]||null;break;case"c":this.uniforms[$].value=new g0().setHex(W.value);break;case"v2":this.uniforms[$].value=new C0().fromArray(W.value);break;case"v3":this.uniforms[$].value=new P().fromArray(W.value);break;case"v4":this.uniforms[$].value=new B7().fromArray(W.value);break;case"m3":this.uniforms[$].value=new o0().fromArray(W.value);break;case"m4":this.uniforms[$].value=new s0().fromArray(W.value);break;default:this.uniforms[$].value=W.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class yZ extends c7{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class I6 extends x8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new g0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new g0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new C0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class b8 extends I6{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new C0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return W7(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new g0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new g0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new g0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return g9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){g9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class fZ extends x8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class hZ extends x8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function U9(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function R1(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}function hU(J){function Q(Z,K){return J[Z]-J[K]}let $=J.length,W=Array($);for(let Z=0;Z!==$;++Z)W[Z]=Z;return W.sort(Q),W}function CH(J,Q,$){let W=J.length,Z=new J.constructor(W);for(let K=0,H=0;H!==W;++K){let Y=$[K]*Q;for(let X=0;X!==Q;++X)Z[H++]=J[Y+X]}return Z}function xU(J,Q,$,W){let Z=1,K=J[0];while(K!==void 0&&K[W]===void 0)K=J[Z++];if(K===void 0)return;let H=K[W];if(H===void 0)return;if(Array.isArray(H))do{if(H=K[W],H!==void 0)Q.push(K.time),$.push(...H);K=J[Z++]}while(K!==void 0);else if(H.toArray!==void 0)do{if(H=K[W],H!==void 0)Q.push(K.time),H.toArray($,$.length);K=J[Z++]}while(K!==void 0);else do{if(H=K[W],H!==void 0)Q.push(K.time),$.push(H);K=J[Z++]}while(K!==void 0)}class o6{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],Z=Q[$-1];J:{Q:{let K;$:{W:if(!(J<W)){for(let H=$+2;;){if(W===void 0){if(J<Z)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=W,W=Q[++$],J<W)break Q}K=Q.length;break $}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let Y=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(W=Z,Z=Q[--$-1],J>=Z)break Q}K=$,$=0;break $}break J}while($<K){let H=$+K>>>1;if(J<Q[H])K=H;else $=H+1}if(W=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,W)}return this.interpolate_($,Z,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W;for(let K=0;K!==W;++K)Q[K]=$[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class xZ extends o6{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,Z=J-2,K=J+1,H=W[Z],Y=W[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=W.length-2,H=Q+W[Z]-W[Z+1];break;default:Z=J,H=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*$-Q;break;case 2402:K=1,Y=$+W[1]-W[0];break;default:K=J-1,Y=Q}let X=($-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(Y-$),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,G=this._offsetNext,N=this._weightPrev,E=this._weightNext,F=($-Q)/(W-Q),O=F*F,M=O*F,q=-N*M+2*N*O-N*F,R=(1+N)*M+(-1.5-2*N)*O+(-0.5+N)*F+1,V=(-1-E)*M+(1.5+E)*O+0.5*F,k=E*M-E*O;for(let D=0;D!==H;++D)Z[D]=q*K[U+D]+R*K[X+D]+V*K[Y+D]+k*K[G+D];return Z}}class U$ extends o6{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=($-Q)/(W-Q),G=1-U;for(let N=0;N!==H;++N)Z[N]=K[X+N]*G+K[Y+N]*U;return Z}}class bZ extends o6{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class gZ extends o6{interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,G=this.outTangents;if(!U||!G){let F=($-Q)/(W-Q),O=1-F;for(let M=0;M!==H;++M)Z[M]=K[X+M]*O+K[Y+M]*F;return Z}let N=H*2,E=J-1;for(let F=0;F!==H;++F){let O=K[X+F],M=K[Y+F],q=E*N+F*2,R=G[q],V=G[q+1],k=J*N+F*2,D=U[k],z=U[k+1],A=gU($,Q,R,D,W);Z[F]=S5(A,O,V,z,M)}return Z}}function S5(J,Q,$,W,Z){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*W+J*J*J*Z}function bU(J,Q,$,W,Z){let K=1-J;return 3*K*K*($-Q)+6*K*J*(W-$)+3*J*J*(Z-W)}function gU(J,Q,$,W,Z){let K=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let Y=S5(K,Q,$,W,Z)-J;if(Math.abs(Y)<0.0000000001)break;let X=bU(K,Q,$,W,Z);if(Math.abs(X)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Y/X))}return K}class i8{constructor(J,Q,$,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=U9(Q,this.TimeBufferType),this.values=U9($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:U9(J.times,Array),values:U9(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W;if(R1(J.settings))$.settings={inTangents:U9(J.settings.inTangents,Array),outTangents:U9(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new bZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new U$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new xZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new gZ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return f0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J;if(R1(this.settings))kH(this.settings.inTangents,J),kH(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J;if(R1(this.settings))zH(this.settings.inTangents,J),zH(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,W=$.length,Z=0,K=W-1;while(Z!==W&&$[Z]<J)++Z;while(K!==-1&&$[K]>Q)--K;if(++K,Z!==0||K!==W){if(Z>=K)K=Math.max(K,1),Z=K-1;let H=this.getValueSize();this.times=$.slice(Z,K),this.values=this.values.slice(Z*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)c0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,Z=$.length;if(Z===0)c0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==Z;H++){let Y=$[H];if(typeof Y==="number"&&isNaN(Y)){c0("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){c0("KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if(W!==void 0){if(mX(W))for(let H=0,Y=W.length;H!==Y;++H){let X=W[H];if(isNaN(X)){c0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let H=1;H<Z;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!W){let G=H*$,N=G-$,E=G+$;for(let F=0;F!==$;++F){let O=Q[G+F];if(O!==Q[N+F]||O!==Q[E+F]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let G=H*$,N=K*$;for(let E=0;E!==$;++E)Q[N+E]=Q[G+E]}++K}}if(Z>0){J[K]=J[Z];for(let H=Z*$,Y=K*$,X=0;X!==$;++X)Q[Y+X]=Q[H+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);if(W.createInterpolant=this.createInterpolant,R1(this.settings))W.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return W}}function kH(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]+=Q}function zH(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]*=Q}i8.prototype.ValueTypeName="";i8.prototype.TimeBufferType=Float32Array;i8.prototype.ValueBufferType=Float32Array;i8.prototype.DefaultInterpolation=2301;class L9 extends i8{constructor(J,Q,$){super(J,Q,$)}}L9.prototype.ValueTypeName="bool";L9.prototype.ValueBufferType=Array;L9.prototype.DefaultInterpolation=2300;L9.prototype.InterpolantFactoryMethodLinear=void 0;L9.prototype.InterpolantFactoryMethodSmooth=void 0;class G$ extends i8{constructor(J,Q,$,W){super(J,Q,$,W)}}G$.prototype.ValueTypeName="color";class V9 extends i8{constructor(J,Q,$,W){super(J,Q,$,W)}}V9.prototype.ValueTypeName="number";class pZ extends o6{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=($-Q)/(W-Q),X=J*H;for(let U=X+H;X!==U;X+=4)U7.slerpFlat(Z,0,K,X-H,K,X,Y);return Z}}class D9 extends i8{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new pZ(this.times,this.values,this.getValueSize(),J)}}D9.prototype.ValueTypeName="quaternion";D9.prototype.InterpolantFactoryMethodSmooth=void 0;class B9 extends i8{constructor(J,Q,$){super(J,Q,$)}}B9.prototype.ValueTypeName="string";B9.prototype.ValueBufferType=Array;B9.prototype.DefaultInterpolation=2300;B9.prototype.InterpolantFactoryMethodLinear=void 0;B9.prototype.InterpolantFactoryMethodSmooth=void 0;class a9 extends i8{constructor(J,Q,$,W){super(J,Q,$,W)}}a9.prototype.ValueTypeName="vector";class wJ{constructor(J="",Q=-1,$=[],W=2500){if(this.name=J,this.tracks=$,this.duration=Q,this.blendMode=W,this.uuid=z6(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],$=J.tracks,W=1/(J.fps||1);for(let K=0,H=$.length;K!==H;++K)Q.push(lU($[K]).scale(W));let Z=new this(J.name,J.duration,Q,J.blendMode);return Z.uuid=J.uuid,Z.userData=JSON.parse(J.userData||"{}"),Z}static toJSON(J){let Q=[],$=J.tracks,W={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let Z=0,K=$.length;Z!==K;++Z)Q.push(i8.toJSON($[Z]));return W}static CreateFromMorphTargetSequence(J,Q,$,W){let Z=Q.length,K=[];for(let H=0;H<Z;H++){let Y=[],X=[];Y.push((H+Z-1)%Z,H,(H+1)%Z),X.push(0,1,0);let U=hU(Y);if(Y=CH(Y,1,U),X=CH(X,1,U),!W&&Y[0]===0)Y.push(Z),X.push(X[0]);K.push(new V9(".morphTargetInfluences["+Q[H].name+"]",Y,X).scale(1/$))}return new this(J,-1,K)}static findByName(J,Q){let $=J;if(!Array.isArray(J)){let W=J;$=W.geometry&&W.geometry.animations||W.animations}for(let W=0;W<$.length;W++)if($[W].name===Q)return $[W];return null}static CreateClipsFromMorphTargetSequences(J,Q,$){let W={},Z=/^([\w-]*?)([\d]+)$/;for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=X.name.match(Z);if(U&&U.length>1){let G=U[1],N=W[G];if(!N)W[G]=N=[];N.push(X)}}let K=[];for(let H in W)K.push(this.CreateFromMorphTargetSequence(H,W[H],Q,$));return K}resetDuration(){let J=this.tracks,Q=0;for(let $=0,W=J.length;$!==W;++$){let Z=this.tracks[$];Q=Math.max(Q,Z.times[Z.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let $=0;$<this.tracks.length;$++)J.push(this.tracks[$].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function pU(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return V9;case"vector":case"vector2":case"vector3":case"vector4":return a9;case"color":return G$;case"quaternion":return D9;case"bool":case"boolean":return L9;case"string":return B9}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function lU(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=pU(J.type);if(J.times===void 0){let W=[],Z=[];xU(J.keys,W,Z,"value"),J.times=W,J.values=Z}let $;if(Q.parse!==void 0)$=Q.parse(J);else $=new Q(J.name,J.times,J.values,J.interpolation);if(R1(J.settings))$.settings={inTangents:U9(J.settings.inTangents,Float32Array),outTangents:U9(J.settings.outTangents,Float32Array)};return $}var B6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(AH(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(AH(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function AH(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class lZ{constructor(J,Q,$){let W=this,Z=!1,K=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,Z===!1){if(W.onStart!==void 0)W.onStart(U,K,H)}Z=!0},this.itemEnd=function(U){if(K++,W.onProgress!==void 0)W.onProgress(U,K,H);if(K===H){if(Z=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,G){return X.push(U,G),this},this.removeHandler=function(U){let G=X.indexOf(U);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(U){for(let G=0,N=X.length;G<N;G+=2){let E=X[G],F=X[G+1];if(E.global)E.lastIndex=0;if(E.test(U))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var j5=new lZ;class a6{constructor(J){if(this.manager=J!==void 0?J:j5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,Z){$.load(J,W,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}a6.DEFAULT_MATERIAL_NAME="__DEFAULT";var u6={};class v5 extends Error{constructor(J,Q){super(J);this.response=Q}}class m1 extends a6{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=B6.get(`file:${J}`);if(Z!==void 0){this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0);return}if(u6[J]!==void 0){u6[J].push({onLoad:Q,onProgress:$,onError:W});return}u6[J]=[],u6[J].push({onLoad:Q,onProgress:$,onError:W});let K=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),H=this.mimeType,Y=this.responseType;fetch(K).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)f0("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||X.body===void 0||X.body.getReader===void 0)return X;let U=u6[J],G=X.body.getReader(),N=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),E=N?parseInt(N):0,F=E!==0,O=0,M=new ReadableStream({start(q){R();function R(){G.read().then(({done:V,value:k})=>{if(V)q.close();else{O+=k.byteLength;let D=new ProgressEvent("progress",{lengthComputable:F,loaded:O,total:E});for(let z=0,A=U.length;z<A;z++){let L=U[z];if(L.onProgress)L.onProgress(D)}q.enqueue(k),R()}},(V)=>{q.error(V)})}}});return new Response(M)}else throw new v5(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(Y){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((U)=>{return new DOMParser().parseFromString(U,H)});case"json":return X.json();default:if(H==="")return X.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(H),N=G&&G[1]?G[1].toLowerCase():void 0,E=new TextDecoder(N);return X.arrayBuffer().then((F)=>E.decode(F))}}}).then((X)=>{B6.add(`file:${J}`,X);let U=u6[J];delete u6[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onLoad)E.onLoad(X)}}).catch((X)=>{let U=u6[J];if(U===void 0)throw this.manager.itemError(J),X;delete u6[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onError)E.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var kJ=new WeakMap;class mZ extends a6{constructor(J){super(J)}load(J,Q,$,W){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=B6.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);else{let G=kJ.get(K);if(G===void 0)G=[],kJ.set(K,G);G.push({onLoad:Q,onError:W})}return K}let H=TJ("img");function Y(){if(U(),Q)Q(this);let G=kJ.get(this)||[];for(let N=0;N<G.length;N++){let E=G[N];if(E.onLoad)E.onLoad(this)}kJ.delete(this),Z.manager.itemEnd(J)}function X(G){if(U(),W)W(G);B6.remove(`image:${J}`);let N=kJ.get(this)||[];for(let E=0;E<N.length;E++){let F=N[E];if(F.onError)F.onError(G)}kJ.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){H.removeEventListener("load",Y,!1),H.removeEventListener("error",X,!1)}if(H.addEventListener("load",Y,!1),H.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return B6.add(`image:${J}`,H),Z.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class E$ extends a6{constructor(J){super(J)}load(J,Q,$,W){let Z=new v7,K=new mZ(this.manager);return K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(H){if(Z.image=H,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,W),Z}}class dJ extends R7{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new g0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class N$ extends dJ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(R7.DEFAULT_UP),this.updateMatrix(),this.groundColor=new g0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var FW=new s0,IH=new P,TH=new P;class u1{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new C0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new s0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new l9,this._frameExtents=new C0(1,1),this._viewportCount=1,this._viewports=[new B7(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;IH.setFromMatrixPosition(J.matrixWorld),Q.position.copy(IH),TH.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(TH),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,W){FW.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(FW,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=W?W.z/Z.x:1,H=W?W.w/Z.y:1,Y=W?W.x/Z.x:0,X=W?W.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(FW)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var jQ=new P,vQ=new U7,D6=new P;class F$ extends R7{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new s0,this.projectionMatrix=new s0,this.projectionMatrixInverse=new s0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(jQ,vQ,D6),D6.x===1&&D6.y===1&&D6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(jQ,vQ,D6.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(jQ,vQ,D6),D6.x===1&&D6.y===1&&D6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(jQ,vQ,D6.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var X9=new P,PH=new C0,wH=new C0;class d7 extends F${constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=p9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(M1*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return p9*2*Math.atan(Math.tan(M1*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){X9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(X9.x,X9.y).multiplyScalar(-J/X9.z),X9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(X9.x,X9.y).multiplyScalar(-J/X9.z)}getViewSize(J,Q){return this.getViewBounds(J,PH,wH),Q.subVectors(wH,PH)}setViewOffset(J,Q,$,W,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(M1*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,Z=-0.5*W,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=K;Z+=K.offsetX*W/Y,Q-=K.offsetY*$/X,W*=K.width/Y,$*=K.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class y5 extends u1{constructor(){super(new d7(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=p9*2*J.angle*this.focus,W=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if($!==Q.fov||W!==Q.aspect||Z!==Q.far)Q.fov=$,Q.aspect=W,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class O$ extends dJ{constructor(J,Q,$=0,W=Math.PI/3,Z=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(R7.DEFAULT_UP),this.updateMatrix(),this.target=new R7,this.distance=$,this.angle=W,this.penumbra=Z,this.decay=K,this.map=null,this.shadow=new y5}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class f5 extends u1{constructor(){super(new d7(90,1,0.5,500));this.isPointLightShadow=!0}}class cJ extends dJ{constructor(J,Q,$=0,W=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=W,this.shadow=new f5}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class nJ extends F${constructor(J=-1,Q=1,$=1,W=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,Z=$-J,K=$+J,H=W+Q,Y=W-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,K=Z+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class h5 extends u1{constructor(){super(new nJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class sJ extends dJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(R7.DEFAULT_UP),this.updateMatrix(),this.target=new R7,this.shadow=new h5}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class _9{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}var OW=new WeakMap;class q$ extends a6{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")f0("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")f0("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=B6.get(`image-bitmap:${J}`);if(K!==void 0){if(Z.manager.itemStart(J),K.then){K.then((X)=>{if(OW.has(K)===!0){if(W)W(OW.get(K));Z.manager.itemError(J),Z.manager.itemEnd(J)}else{if(Q)Q(X);Z.manager.itemEnd(J)}});return}setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);return}let H={};H.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",H.headers=this.requestHeader,H.priority=this.priority,H.cache=this.cache,H.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Y=fetch(J,H).then(function(X){return X.blob()}).then(function(X){return createImageBitmap(X,Object.assign({},Z.options,{colorSpaceConversion:"none"}))}).then(function(X){if(B6.add(`image-bitmap:${J}`,X),Q)Q(X);return Z.manager.itemEnd(J),X}).catch(function(X){if(W)W(X);OW.set(Y,X),B6.remove(`image-bitmap:${J}`),Z.manager.itemError(J),Z.manager.itemEnd(J)});B6.add(`image-bitmap:${J}`,Y),Z.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var zJ=-90,AJ=1;class d1 extends R7{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new d7(zJ,AJ,J,Q);W.layers=this.layers,this.add(W);let Z=new d7(zJ,AJ,J,Q);Z.layers=this.layers,this.add(Z);let K=new d7(zJ,AJ,J,Q);K.layers=this.layers,this.add(K);let H=new d7(zJ,AJ,J,Q);H.layers=this.layers,this.add(H);let Y=new d7(zJ,AJ,J,Q);Y.layers=this.layers,this.add(Y);let X=new d7(zJ,AJ,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,Z,K,H,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,H,Y,X,U]=this.children,G=J.getRenderTarget(),N=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let O=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=O,J.setRenderTarget($,5,W),M&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(G,N,E),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class uZ extends d7{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}class dZ{constructor(J,Q,$){this.binding=J,this.valueSize=$;let W,Z,K;switch(Q){case"quaternion":W=this._slerp,Z=this._slerpAdditive,K=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array($*6),this._workIndex=5;break;case"string":case"bool":W=this._select,Z=this._select,K=this._setAdditiveIdentityOther,this.buffer=Array($*5);break;default:W=this._lerp,Z=this._lerpAdditive,K=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array($*5)}this._mixBufferRegion=W,this._mixBufferRegionAdditive=Z,this._setIdentity=K,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(J,Q){let $=this.buffer,W=this.valueSize,Z=J*W+W,K=this.cumulativeWeight;if(K===0){for(let H=0;H!==W;++H)$[Z+H]=$[H];K=Q}else{K+=Q;let H=Q/K;this._mixBufferRegion($,Z,0,H,W)}this.cumulativeWeight=K}accumulateAdditive(J){let Q=this.buffer,$=this.valueSize,W=$*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(Q,W,0,J,$),this.cumulativeWeightAdditive+=J}apply(J){let Q=this.valueSize,$=this.buffer,W=J*Q+Q,Z=this.cumulativeWeight,K=this.cumulativeWeightAdditive,H=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,Z<1){let Y=Q*this._origIndex;this._mixBufferRegion($,W,Y,1-Z,Q)}if(K>0)this._mixBufferRegionAdditive($,W,this._addIndex*Q,1,Q);for(let Y=Q,X=Q+Q;Y!==X;++Y)if($[Y]!==$[Y+Q]){H.setValue($,W);break}}saveOriginalState(){let J=this.binding,Q=this.buffer,$=this.valueSize,W=$*this._origIndex;J.getValue(Q,W);for(let Z=$,K=W;Z!==K;++Z)Q[Z]=Q[W+Z%$];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let J=this.valueSize*3;this.binding.setValue(this.buffer,J)}_setAdditiveIdentityNumeric(){let J=this._addIndex*this.valueSize,Q=J+this.valueSize;for(let $=J;$<Q;$++)this.buffer[$]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let J=this._origIndex*this.valueSize,Q=this._addIndex*this.valueSize;for(let $=0;$<this.valueSize;$++)this.buffer[Q+$]=this.buffer[J+$]}_select(J,Q,$,W,Z){if(W>=0.5)for(let K=0;K!==Z;++K)J[Q+K]=J[$+K]}_slerp(J,Q,$,W){U7.slerpFlat(J,Q,J,Q,J,$,W)}_slerpAdditive(J,Q,$,W,Z){let K=this._workIndex*Z;U7.multiplyQuaternionsFlat(J,K,J,Q,J,$),U7.slerpFlat(J,Q,J,Q,J,K,W)}_lerp(J,Q,$,W,Z){let K=1-W;for(let H=0;H!==Z;++H){let Y=Q+H;J[Y]=J[Y]*K+J[$+H]*W}}_lerpAdditive(J,Q,$,W,Z){for(let K=0;K!==Z;++K){let H=Q+K;J[H]=J[H]+J[$+K]*W}}}var cZ="\\[\\]\\.:\\/",mU=new RegExp("["+cZ+"]","g"),nZ="[^"+cZ+"]",uU="[^"+cZ.replace("\\.","")+"]",dU=/((?:WC+[\/:])*)/.source.replace("WC",nZ),cU=/(WCOD+)?/.source.replace("WCOD",uU),nU=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nZ),sU=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nZ),iU=new RegExp("^"+dU+cU+nU+sU+"$"),oU=["material","materials","bones","map"];class x5{constructor(J,Q,$){let W=$||O7.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,Z=$.length;W!==Z;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class O7{constructor(J,Q,$){this.path=Q,this.parsedPath=$||O7.parseTrackName(Q),this.node=O7.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new O7(J,Q,$);else return new O7.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(mU,"")}static parseTrackName(J){let Q=iU.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let Z=$.nodeName.substring(W+1);if(oU.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let K=0;K<Z.length;K++){let H=Z[K];if(H.name===Q||H.uuid===Q)return H;let Y=$(H.children);if(Y)return Y}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,Z=Q.propertyIndex;if(!J)J=O7.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){f0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){c0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){c0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){c0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){c0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){c0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){c0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){c0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[W];if(K===void 0){let X=Q.nodeName;c0("PropertyBinding: Trying to update property for track: "+X+"."+W+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){c0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){c0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=W;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}O7.Composite=x5;O7.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};O7.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};O7.prototype.GetterByBindingType=[O7.prototype._getValue_direct,O7.prototype._getValue_array,O7.prototype._getValue_arrayElement,O7.prototype._getValue_toArray];O7.prototype.SetterByBindingTypeAndVersioning=[[O7.prototype._setValue_direct,O7.prototype._setValue_direct_setNeedsUpdate,O7.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[O7.prototype._setValue_array,O7.prototype._setValue_array_setNeedsUpdate,O7.prototype._setValue_array_setMatrixWorldNeedsUpdate],[O7.prototype._setValue_arrayElement,O7.prototype._setValue_arrayElement_setNeedsUpdate,O7.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[O7.prototype._setValue_fromArray,O7.prototype._setValue_fromArray_setNeedsUpdate,O7.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class sZ{constructor(J,Q,$=null,W=Q.blendMode){this._mixer=J,this._clip=Q,this._localRoot=$,this.blendMode=W;let Z=Q.tracks,K=Z.length,H=Array(K),Y={endingStart:2400,endingEnd:2400};for(let X=0;X!==K;++X){let U=Z[X].createInterpolant(null);H[X]=U,U.settings=Y}this._interpolantSettings=Y,this._interpolants=H,this._propertyBindings=Array(K),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(J){return this._startTime=J,this}setLoop(J,Q){return this.loop=J,this.repetitions=Q,this}setEffectiveWeight(J){return this.weight=J,this._effectiveWeight=this.enabled?J:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(J){return this._scheduleFading(J,0,1)}fadeOut(J){return this._scheduleFading(J,1,0)}crossFadeFrom(J,Q,$=!1){if(J.fadeOut(Q),this.fadeIn(Q),$===!0){let W=this._clip.duration,Z=J._clip.duration,K=Z/W,H=W/Z;J._restoreTimeScale=J.timeScale,this._restoreTimeScale=this.timeScale,J.warp(1,K,Q),this.warp(H,1,Q)}return this}crossFadeTo(J,Q,$=!1){return J.crossFadeFrom(this,Q,$)}stopFading(){let J=this._weightInterpolant;if(J!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}setEffectiveTimeScale(J){return this.timeScale=J,this._effectiveTimeScale=this.paused?0:J,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(J){return this.timeScale=this._clip.duration/J,this.stopWarping()}syncWith(J){return this.time=J.time,this.timeScale=J.timeScale,this.stopWarping()}halt(J){return this.warp(this._effectiveTimeScale,0,J)}warp(J,Q,$){let W=this._mixer,Z=W.time,K=this.timeScale,H=this._timeScaleInterpolant;if(H===null)H=W._lendControlInterpolant(),this._timeScaleInterpolant=H;let{parameterPositions:Y,sampleValues:X}=H;return Y[0]=Z,Y[1]=Z+$,X[0]=J/K,X[1]=Q/K,this}stopWarping(){let J=this._timeScaleInterpolant;if(J!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(J,Q,$,W){if(!this.enabled){this._updateWeight(J);return}let Z=this._startTime;if(Z!==null){let Y=(J-Z)*$;if(Y<0||$===0)Q=0;else this._startTime=null,Q=$*Y}Q*=this._updateTimeScale(J);let K=this._updateTime(Q),H=this._updateWeight(J);if(H>0){let Y=this._interpolants,X=this._propertyBindings;switch(this.blendMode){case 2501:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(K),X[U].accumulateAdditive(H);break;case 2500:default:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(K),X[U].accumulate(W,H)}}}_updateWeight(J){let Q=0;if(this.enabled){Q=this.weight;let $=this._weightInterpolant;if($!==null){let W=$.evaluate(J)[0];if(Q*=W,J>$.parameterPositions[1]){if(this.stopFading(),W===0)this.enabled=!1}}}return this._effectiveWeight=Q,Q}_updateTimeScale(J){let Q=0;if(!this.paused){Q=this.timeScale;let $=this._timeScaleInterpolant;if($!==null){let W=$.evaluate(J)[0];if(Q*=W,J>$.parameterPositions[1]){if(Q===0)this.paused=!0;else{if(this._restoreTimeScale!==null)Q=this._restoreTimeScale;this.timeScale=Q}this.stopWarping()}}}return this._effectiveTimeScale=Q,Q}_updateTime(J){let Q=this._clip.duration,$=this.loop,W=this.time+J,Z=this._loopCount,K=$===2202;if(J===0){if(Z===-1)return W;return K&&(Z&1)===1?Q-W:W}if($===2200){if(Z===-1)this._loopCount=0,this._setEndings(!0,!0,!1);J:{if(W>=Q)W=Q;else if(W<0)W=0;else{this.time=W;break J}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=W,this._mixer.dispatchEvent({type:"finished",action:this,direction:J<0?-1:1})}}else{if(Z===-1)if(J>=0)Z=0,this._setEndings(!0,this.repetitions===0,K);else this._setEndings(this.repetitions===0,!0,K);if(W>=Q||W<0){let H=Math.floor(W/Q);W-=Q*H,Z+=Math.abs(H);let Y=this.repetitions-Z;if(Y<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;W=J>0?Q:0,this.time=W,this._mixer.dispatchEvent({type:"finished",action:this,direction:J>0?1:-1})}else{if(Y===1){let X=J<0;this._setEndings(X,!X,K)}else this._setEndings(!1,!1,K);this._loopCount=Z,this.time=W,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:H})}}else this._loopCount=Z,this.time=W;if(K&&(Z&1)===1)return Q-W}return W}_setEndings(J,Q,$){let W=this._interpolantSettings;if($)W.endingStart=2401,W.endingEnd=2401;else{if(J)W.endingStart=this.zeroSlopeAtStart?2401:2400;else W.endingStart=2402;if(Q)W.endingEnd=this.zeroSlopeAtEnd?2401:2400;else W.endingEnd=2402}}_scheduleFading(J,Q,$){let W=this._mixer,Z=W.time,K=this._weightInterpolant;if(K===null)K=W._lendControlInterpolant(),this._weightInterpolant=K;let{parameterPositions:H,sampleValues:Y}=K;return H[0]=Z,Y[0]=Q,H[1]=Z+J,Y[1]=$,this}}var aU=new Float32Array(1);class R$ extends k6{constructor(J){super();if(this._root=J,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(J,Q){let $=J._localRoot||this._root,W=J._clip.tracks,Z=W.length,K=J._propertyBindings,H=J._interpolants,Y=$.uuid,X=this._bindingsByRootAndName,U=X[Y];if(U===void 0)U={},X[Y]=U;for(let G=0;G!==Z;++G){let N=W[G],E=N.name,F=U[E];if(F!==void 0)++F.referenceCount,K[G]=F;else{if(F=K[G],F!==void 0){if(F._cacheIndex===null)++F.referenceCount,this._addInactiveBinding(F,Y,E);continue}let O=Q&&Q._propertyBindings[G].binding.parsedPath;F=new dZ(O7.create($,E,O),N.ValueTypeName,N.getValueSize()),++F.referenceCount,this._addInactiveBinding(F,Y,E),K[G]=F}H[G].resultBuffer=F.buffer}}_activateAction(J){if(!this._isActiveAction(J)){if(J._cacheIndex===null){let $=(J._localRoot||this._root).uuid,W=J._clip.uuid,Z=this._actionsByClip[W];this._bindAction(J,Z&&Z.knownActions[0]),this._addInactiveAction(J,W,$)}let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(Z.useCount++===0)this._lendBinding(Z),Z.saveOriginalState()}this._lendAction(J)}}_deactivateAction(J){if(this._isActiveAction(J)){let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(--Z.useCount===0)Z.restoreOriginalState(),this._takeBackBinding(Z)}this._takeBackAction(J)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let J=this;this.stats={actions:{get total(){return J._actions.length},get inUse(){return J._nActiveActions}},bindings:{get total(){return J._bindings.length},get inUse(){return J._nActiveBindings}},controlInterpolants:{get total(){return J._controlInterpolants.length},get inUse(){return J._nActiveControlInterpolants}}}}_isActiveAction(J){let Q=J._cacheIndex;return Q!==null&&Q<this._nActiveActions}_addInactiveAction(J,Q,$){let W=this._actions,Z=this._actionsByClip,K=Z[Q];if(K===void 0)K={knownActions:[J],actionByRoot:{}},J._byClipCacheIndex=0,Z[Q]=K;else{let H=K.knownActions;J._byClipCacheIndex=H.length,H.push(J)}J._cacheIndex=W.length,W.push(J),K.actionByRoot[$]=J}_removeInactiveAction(J){let Q=this._actions,$=Q[Q.length-1],W=J._cacheIndex;$._cacheIndex=W,Q[W]=$,Q.pop(),J._cacheIndex=null;let Z=J._clip.uuid,K=this._actionsByClip,H=K[Z],Y=H.knownActions,X=Y[Y.length-1],U=J._byClipCacheIndex;X._byClipCacheIndex=U,Y[U]=X,Y.pop(),J._byClipCacheIndex=null;let G=H.actionByRoot,N=(J._localRoot||this._root).uuid;if(delete G[N],Y.length===0)delete K[Z];this._removeInactiveBindingsForAction(J)}_removeInactiveBindingsForAction(J){let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(--Z.referenceCount===0)this._removeInactiveBinding(Z)}}_lendAction(J){let Q=this._actions,$=J._cacheIndex,W=this._nActiveActions++,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_takeBackAction(J){let Q=this._actions,$=J._cacheIndex,W=--this._nActiveActions,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_addInactiveBinding(J,Q,$){let W=this._bindingsByRootAndName,Z=this._bindings,K=W[Q];if(K===void 0)K={},W[Q]=K;K[$]=J,J._cacheIndex=Z.length,Z.push(J)}_removeInactiveBinding(J){let Q=this._bindings,$=J.binding,W=$.rootNode.uuid,Z=$.path,K=this._bindingsByRootAndName,H=K[W],Y=Q[Q.length-1],X=J._cacheIndex;if(Y._cacheIndex=X,Q[X]=Y,Q.pop(),delete H[Z],Object.keys(H).length===0)delete K[W]}_lendBinding(J){let Q=this._bindings,$=J._cacheIndex,W=this._nActiveBindings++,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_takeBackBinding(J){let Q=this._bindings,$=J._cacheIndex,W=--this._nActiveBindings,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_lendControlInterpolant(){let J=this._controlInterpolants,Q=this._nActiveControlInterpolants++,$=J[Q];if($===void 0)$=new U$(new Float32Array(2),new Float32Array(2),1,aU),$.__cacheIndex=Q,J[Q]=$;return $}_takeBackControlInterpolant(J){let Q=this._controlInterpolants,$=J.__cacheIndex,W=--this._nActiveControlInterpolants,Z=Q[W];J.__cacheIndex=W,Q[W]=J,Z.__cacheIndex=$,Q[$]=Z}clipAction(J,Q,$){let W=Q||this._root,Z=W.uuid,K=typeof J==="string"?wJ.findByName(W,J):J,H=K!==null?K.uuid:J,Y=this._actionsByClip[H],X=null;if($===void 0)if(K!==null)$=K.blendMode;else $=2500;if(Y!==void 0){let G=Y.actionByRoot[Z];if(G!==void 0&&G.blendMode===$)return G;if(X=Y.knownActions[0],K===null)K=X._clip}if(K===null)return null;let U=new sZ(this,K,Q,$);return this._bindAction(U,X),this._addInactiveAction(U,H,Z),U}existingAction(J,Q){let $=Q||this._root,W=$.uuid,Z=typeof J==="string"?wJ.findByName($,J):J,K=Z?Z.uuid:J,H=this._actionsByClip[K];if(H!==void 0)return H.actionByRoot[W]||null;return null}stopAllAction(){let J=this._actions,Q=this._nActiveActions;for(let $=Q-1;$>=0;--$)J[$].stop();return this}update(J){J*=this.timeScale;let Q=this._actions,$=this._nActiveActions,W=this.time+=J,Z=Math.sign(J),K=this._accuIndex^=1;for(let X=0;X!==$;++X)Q[X]._update(W,J,Z,K);let H=this._bindings,Y=this._nActiveBindings;for(let X=0;X!==Y;++X)H[X].apply(K);return this}setTime(J){this.time=0;for(let Q=0;Q<this._actions.length;Q++)this._actions[Q].time=0;return this.update(J)}getRoot(){return this._root}uncacheClip(J){let Q=this._actions,$=J.uuid,W=this._actionsByClip,Z=W[$];if(Z!==void 0){let K=Z.knownActions;for(let H=0,Y=K.length;H!==Y;++H){let X=K[H];this._deactivateAction(X);let U=X._cacheIndex,G=Q[Q.length-1];X._cacheIndex=null,X._byClipCacheIndex=null,G._cacheIndex=U,Q[U]=G,Q.pop(),this._removeInactiveBindingsForAction(X)}delete W[$]}}uncacheRoot(J){let Q=J.uuid,$=this._actionsByClip;for(let K in $){let H=$[K].actionByRoot,Y=H[Q];if(Y!==void 0)this._deactivateAction(Y),this._removeInactiveAction(Y)}let W=this._bindingsByRootAndName,Z=W[Q];if(Z!==void 0)for(let K in Z){let H=Z[K];H.restoreOriginalState(),this._removeInactiveBinding(H)}}uncacheAction(J,Q){let $=this.existingAction(J,Q);if($!==null)this._deactivateAction($),this._removeInactiveAction($)}}class b5{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,W){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,W)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,W){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=W,this}}function iZ(J,Q,$,W){let Z=rU(W);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function rU(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)f0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function HY(){let J=null,Q=!1,$=null,W=null;function Z(K,H){W=J.requestAnimationFrame(Z),$(K,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;W=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(W);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function tU(J){let Q=new WeakMap;function $(Y,X){let{array:U,usage:G}=Y,N=U.byteLength,E=J.createBuffer();J.bindBuffer(X,E),J.bufferData(X,U,G),Y.onUploadCallback();let F;if(U instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)F=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(Y.isFloat16BufferAttribute)F=J.HALF_FLOAT;else F=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)F=J.SHORT;else if(U instanceof Uint32Array)F=J.UNSIGNED_INT;else if(U instanceof Int32Array)F=J.INT;else if(U instanceof Int8Array)F=J.BYTE;else if(U instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:E,type:F,bytesPerElement:U.BYTES_PER_ELEMENT,version:Y.version,size:N}}function W(Y,X,U){let{array:G,updateRanges:N}=X;if(J.bindBuffer(U,Y),N.length===0)J.bufferSubData(U,0,G);else{N.sort((F,O)=>F.start-O.start);let E=0;for(let F=1;F<N.length;F++){let O=N[E],M=N[F];if(M.start<=O.start+O.count+1)O.count=Math.max(O.count,M.start+M.count-O.start);else++E,N[E]=M}N.length=E+1;for(let F=0,O=N.length;F<O;F++){let M=N[F];J.bufferSubData(U,M.start*G.BYTES_PER_ELEMENT,G,M.start,M.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function H(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let G=Q.get(Y);if(!G||G.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let U=Q.get(Y);if(U===void 0)Q.set(Y,$(Y,X));else if(U.version<Y.version){if(U.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(U.buffer,Y,X),U.version=Y.version}}return{get:Z,remove:K,update:H}}var eU=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JG=`#ifdef USE_ALPHAHASH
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
#endif`,QG=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$G=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,WG=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZG=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,KG=`#ifdef USE_AOMAP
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
#endif`,HG=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YG=`#ifdef USE_BATCHING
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
#endif`,XG=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,UG=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,GG=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,EG=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NG=`#ifdef USE_IRIDESCENCE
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
#endif`,FG=`#ifdef USE_BUMPMAP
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
#endif`,OG=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,RG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,MG=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,LG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,VG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,DG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,BG=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_G=`#define PI 3.141592653589793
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
} // validated`,CG=`vec3 transformedNormal = objectNormal;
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
#endif`,kG=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zG=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,AG=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,IG=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TG="gl_FragColor = linearToOutputTexel( gl_FragColor );",PG=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wG=`#ifdef USE_ENVMAP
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
#endif`,SG=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jG=`#ifdef USE_ENVMAP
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
#endif`,vG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yG=`#ifdef USE_ENVMAP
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
#endif`,fG=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hG=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gG=`#ifdef USE_GRADIENTMAP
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
}`,pG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uG=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dG=`#ifdef USE_ENVMAP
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
#endif`,cG=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oG=`PhysicalMaterial material;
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
#endif`,aG=`uniform sampler2D dfgLUT;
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
}`,rG=`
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
#endif`,tG=`#if defined( RE_IndirectDiffuse )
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
#endif`,eG=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,QE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$E=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,HE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,XE=`#if defined( USE_POINTS_UV )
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
#endif`,UE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,GE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,EE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NE=`#if defined( USE_MORPHCOLORS )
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
#endif`,FE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OE=`#ifdef USE_MORPHTARGETS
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
#endif`,qE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ME=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,LE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,BE=`#ifdef USE_NORMALMAP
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
#endif`,_E=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,CE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,AE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,PE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xE=`float getShadowMask() {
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
}`,bE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gE=`#ifdef USE_SKINNING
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
#endif`,pE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lE=`#ifdef USE_SKINNING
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
#endif`,mE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nE=`#ifdef USE_TRANSMISSION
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
#endif`,sE=`#ifdef USE_TRANSMISSION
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
#endif`,iE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eE=`uniform sampler2D t2D;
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
}`,JN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QN=`uniform float backgroundBlurriness;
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
}`,$N=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZN=`#include <common>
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
}`,KN=`#if DEPTH_PACKING == 3200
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
}`,HN=`#define DISTANCE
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
}`,YN=`#define DISTANCE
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
}`,XN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GN=`uniform float scale;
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
}`,EN=`uniform vec3 diffuse;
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
}`,NN=`#include <common>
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
}`,FN=`uniform vec3 diffuse;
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
}`,ON=`#define LAMBERT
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
}`,qN=`#define LAMBERT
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
}`,RN=`#define MATCAP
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
}`,MN=`#define MATCAP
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
}`,LN=`#define NORMAL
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
}`,VN=`#define NORMAL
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
}`,DN=`#define PHONG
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
}`,BN=`#define PHONG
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
}`,_N=`#define STANDARD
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
}`,CN=`#define STANDARD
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
}`,kN=`#define TOON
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
}`,zN=`#define TOON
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
}`,AN=`uniform float size;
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
}`,IN=`uniform vec3 diffuse;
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
}`,PN=`uniform vec3 color;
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
}`,wN=`uniform float rotation;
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
}`,SN=`uniform vec3 diffuse;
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
}`,Q7={alphahash_fragment:eU,alphahash_pars_fragment:JG,alphamap_fragment:QG,alphamap_pars_fragment:$G,alphatest_fragment:WG,alphatest_pars_fragment:ZG,aomap_fragment:KG,aomap_pars_fragment:HG,batching_pars_vertex:YG,batching_vertex:XG,begin_vertex:UG,beginnormal_vertex:GG,bsdfs:EG,iridescence_fragment:NG,bumpmap_pars_fragment:FG,clipping_planes_fragment:OG,clipping_planes_pars_fragment:qG,clipping_planes_pars_vertex:RG,clipping_planes_vertex:MG,color_fragment:LG,color_pars_fragment:VG,color_pars_vertex:DG,color_vertex:BG,common:_G,defaultnormal_vertex:CG,displacementmap_pars_vertex:kG,displacementmap_vertex:zG,emissivemap_fragment:AG,emissivemap_pars_fragment:IG,colorspace_fragment:TG,colorspace_pars_fragment:PG,envmap_fragment:wG,envmap_common_pars_fragment:SG,envmap_pars_fragment:jG,envmap_pars_vertex:vG,envmap_physical_pars_fragment:dG,envmap_vertex:yG,fog_vertex:fG,fog_pars_vertex:hG,fog_fragment:xG,fog_pars_fragment:bG,gradientmap_pars_fragment:gG,lightmap_pars_fragment:pG,lights_lambert_fragment:lG,lights_lambert_pars_fragment:mG,lights_pars_begin:uG,lights_toon_fragment:cG,lights_toon_pars_fragment:nG,lights_phong_fragment:sG,lights_phong_pars_fragment:iG,lights_physical_fragment:oG,lights_physical_pars_fragment:aG,lights_fragment_begin:rG,lights_fragment_maps:tG,lights_fragment_end:eG,lightprobes_pars_fragment:JE,logdepthbuf_fragment:QE,logdepthbuf_pars_fragment:$E,logdepthbuf_pars_vertex:WE,logdepthbuf_vertex:ZE,map_fragment:KE,map_pars_fragment:HE,map_particle_fragment:YE,map_particle_pars_fragment:XE,metalnessmap_fragment:UE,metalnessmap_pars_fragment:GE,morphinstance_vertex:EE,morphcolor_vertex:NE,morphnormal_vertex:FE,morphtarget_pars_vertex:OE,morphtarget_vertex:qE,normal_fragment_begin:RE,normal_fragment_maps:ME,normal_pars_fragment:LE,normal_pars_vertex:VE,normal_vertex:DE,normalmap_pars_fragment:BE,clearcoat_normal_fragment_begin:_E,clearcoat_normal_fragment_maps:CE,clearcoat_pars_fragment:kE,iridescence_pars_fragment:zE,opaque_fragment:AE,packing:IE,premultiplied_alpha_fragment:TE,project_vertex:PE,dithering_fragment:wE,dithering_pars_fragment:SE,roughnessmap_fragment:jE,roughnessmap_pars_fragment:vE,shadowmap_pars_fragment:yE,shadowmap_pars_vertex:fE,shadowmap_vertex:hE,shadowmask_pars_fragment:xE,skinbase_vertex:bE,skinning_pars_vertex:gE,skinning_vertex:pE,skinnormal_vertex:lE,specularmap_fragment:mE,specularmap_pars_fragment:uE,tonemapping_fragment:dE,tonemapping_pars_fragment:cE,transmission_fragment:nE,transmission_pars_fragment:sE,uv_pars_fragment:iE,uv_pars_vertex:oE,uv_vertex:aE,worldpos_vertex:rE,background_vert:tE,background_frag:eE,backgroundCube_vert:JN,backgroundCube_frag:QN,cube_vert:$N,cube_frag:WN,depth_vert:ZN,depth_frag:KN,distance_vert:HN,distance_frag:YN,equirect_vert:XN,equirect_frag:UN,linedashed_vert:GN,linedashed_frag:EN,meshbasic_vert:NN,meshbasic_frag:FN,meshlambert_vert:ON,meshlambert_frag:qN,meshmatcap_vert:RN,meshmatcap_frag:MN,meshnormal_vert:LN,meshnormal_frag:VN,meshphong_vert:DN,meshphong_frag:BN,meshphysical_vert:_N,meshphysical_frag:CN,meshtoon_vert:kN,meshtoon_frag:zN,points_vert:AN,points_frag:IN,shadow_vert:TN,shadow_frag:PN,sprite_vert:wN,sprite_frag:SN},M0={common:{diffuse:{value:new g0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new o0}},envmap:{envMap:{value:null},envMapRotation:{value:new o0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new o0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new o0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new o0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new o0},normalScale:{value:new C0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new o0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new o0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new o0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new o0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new g0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new g0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0},uvTransform:{value:new o0}},sprite:{diffuse:{value:new g0(16777215)},opacity:{value:1},center:{value:new C0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}}},P6={basic:{uniforms:B8([M0.common,M0.specularmap,M0.envmap,M0.aomap,M0.lightmap,M0.fog]),vertexShader:Q7.meshbasic_vert,fragmentShader:Q7.meshbasic_frag},lambert:{uniforms:B8([M0.common,M0.specularmap,M0.envmap,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.fog,M0.lights,{emissive:{value:new g0(0)},envMapIntensity:{value:1}}]),vertexShader:Q7.meshlambert_vert,fragmentShader:Q7.meshlambert_frag},phong:{uniforms:B8([M0.common,M0.specularmap,M0.envmap,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.fog,M0.lights,{emissive:{value:new g0(0)},specular:{value:new g0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q7.meshphong_vert,fragmentShader:Q7.meshphong_frag},standard:{uniforms:B8([M0.common,M0.envmap,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.roughnessmap,M0.metalnessmap,M0.fog,M0.lights,{emissive:{value:new g0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q7.meshphysical_vert,fragmentShader:Q7.meshphysical_frag},toon:{uniforms:B8([M0.common,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.gradientmap,M0.fog,M0.lights,{emissive:{value:new g0(0)}}]),vertexShader:Q7.meshtoon_vert,fragmentShader:Q7.meshtoon_frag},matcap:{uniforms:B8([M0.common,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.fog,{matcap:{value:null}}]),vertexShader:Q7.meshmatcap_vert,fragmentShader:Q7.meshmatcap_frag},points:{uniforms:B8([M0.points,M0.fog]),vertexShader:Q7.points_vert,fragmentShader:Q7.points_frag},dashed:{uniforms:B8([M0.common,M0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q7.linedashed_vert,fragmentShader:Q7.linedashed_frag},depth:{uniforms:B8([M0.common,M0.displacementmap]),vertexShader:Q7.depth_vert,fragmentShader:Q7.depth_frag},normal:{uniforms:B8([M0.common,M0.bumpmap,M0.normalmap,M0.displacementmap,{opacity:{value:1}}]),vertexShader:Q7.meshnormal_vert,fragmentShader:Q7.meshnormal_frag},sprite:{uniforms:B8([M0.sprite,M0.fog]),vertexShader:Q7.sprite_vert,fragmentShader:Q7.sprite_frag},background:{uniforms:{uvTransform:{value:new o0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q7.background_vert,fragmentShader:Q7.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new o0}},vertexShader:Q7.backgroundCube_vert,fragmentShader:Q7.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q7.cube_vert,fragmentShader:Q7.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q7.equirect_vert,fragmentShader:Q7.equirect_frag},distance:{uniforms:B8([M0.common,M0.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Q7.distance_vert,fragmentShader:Q7.distance_frag},shadow:{uniforms:B8([M0.lights,M0.fog,{color:{value:new g0(0)},opacity:{value:1}}]),vertexShader:Q7.shadow_vert,fragmentShader:Q7.shadow_frag}};P6.physical={uniforms:B8([P6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new o0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new o0},clearcoatNormalScale:{value:new C0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new o0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new o0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new o0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new o0},sheen:{value:0},sheenColor:{value:new g0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new o0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new o0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new o0},transmissionSamplerSize:{value:new C0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new o0},attenuationDistance:{value:0},attenuationColor:{value:new g0(0)},specularColor:{value:new g0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new o0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new o0},anisotropyVector:{value:new C0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new o0}}]),vertexShader:Q7.meshphysical_vert,fragmentShader:Q7.meshphysical_frag};var M$={r:0,b:0,g:0},jN=new s0,YY=new o0;YY.set(-1,0,0,0,1,0,0,0,1);function vN(J,Q,$,W,Z,K){let H=new g0(0),Y=Z===!0?0:1,X,U,G=null,N=0,E=null;function F(V){let k=V.isScene===!0?V.background:null;if(k&&k.isTexture){let D=V.backgroundBlurriness>0;k=Q.get(k,D)}return k}function O(V){let k=!1,D=F(V);if(D===null)q(H,Y);else if(D&&D.isColor)q(D,1),k=!0;let z=J.xr.getEnvironmentBlendMode();if(z==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(z==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||k)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(V,k){let D=F(k);if(D&&D.isCubeTexture){if(U===void 0)U=new W8(new M9(1,1,1),new c7({name:"BackgroundCubeMaterial",uniforms:o9(P6.backgroundCube.uniforms),vertexShader:P6.backgroundCube.vertexShader,fragmentShader:P6.backgroundCube.fragmentShader,side:L8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(z,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(U);if(U.material.uniforms.envMap.value=D,U.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(jN.makeRotationFromEuler(k.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(YY);if(U.material.toneMapped=$7.getTransfer(D.colorSpace)!==z7,G!==D||N!==D.version||E!==J.toneMapping)U.material.needsUpdate=!0,G=D,N=D.version,E=J.toneMapping;U.layers.enableAll(),V.unshift(U,U.geometry,U.material,0,0,null)}else if(D&&D.isTexture){if(X===void 0)X=new W8(new b7(2,2),new c7({name:"BackgroundMaterial",uniforms:o9(P6.background.uniforms),vertexShader:P6.background.vertexShader,fragmentShader:P6.background.fragmentShader,side:N9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(X);if(X.material.uniforms.t2D.value=D,X.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,X.material.toneMapped=$7.getTransfer(D.colorSpace)!==z7,D.matrixAutoUpdate===!0)D.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(D.matrix),G!==D||N!==D.version||E!==J.toneMapping)X.material.needsUpdate=!0,G=D,N=D.version,E=J.toneMapping;X.layers.enableAll(),V.unshift(X,X.geometry,X.material,0,0,null)}}function q(V,k){V.getRGB(M$,vZ(J)),$.buffers.color.setClear(M$.r,M$.g,M$.b,k,K)}function R(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(V,k=1){H.set(V),Y=k,q(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(V){Y=V,q(H,Y)},render:O,addToRenderList:M,dispose:R}}function yN(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},Z=E(null),K=Z,H=!1;function Y(w,g,s,S,u){let i=!1,h=N(w,S,s,g);if(K!==h)K=h,U(K.object);if(i=F(w,S,s,u),i)O(w,S,s,u);if(u!==null)Q.update(u,J.ELEMENT_ARRAY_BUFFER);if(i||H){if(H=!1,D(w,g,s,S),u!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(u).buffer)}}function X(){return J.createVertexArray()}function U(w){return J.bindVertexArray(w)}function G(w){return J.deleteVertexArray(w)}function N(w,g,s,S){let u=S.wireframe===!0,i=W[g.id];if(i===void 0)i={},W[g.id]=i;let h=w.isInstancedMesh===!0?w.id:0,Z0=i[h];if(Z0===void 0)Z0={},i[h]=Z0;let c=Z0[s.id];if(c===void 0)c={},Z0[s.id]=c;let r=c[u];if(r===void 0)r=E(X()),c[u]=r;return r}function E(w){let g=[],s=[],S=[];for(let u=0;u<$;u++)g[u]=0,s[u]=0,S[u]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:s,attributeDivisors:S,object:w,attributes:{},index:null}}function F(w,g,s,S){let u=K.attributes,i=g.attributes,h=0,Z0=s.getAttributes();for(let c in Z0)if(Z0[c].location>=0){let W0=u[c],T0=i[c];if(T0===void 0){if(c==="instanceMatrix"&&w.instanceMatrix)T0=w.instanceMatrix;if(c==="instanceColor"&&w.instanceColor)T0=w.instanceColor}if(W0===void 0)return!0;if(W0.attribute!==T0)return!0;if(T0&&W0.data!==T0.data)return!0;h++}if(K.attributesNum!==h)return!0;if(K.index!==S)return!0;return!1}function O(w,g,s,S){let u={},i=g.attributes,h=0,Z0=s.getAttributes();for(let c in Z0)if(Z0[c].location>=0){let W0=i[c];if(W0===void 0){if(c==="instanceMatrix"&&w.instanceMatrix)W0=w.instanceMatrix;if(c==="instanceColor"&&w.instanceColor)W0=w.instanceColor}let T0={};if(T0.attribute=W0,W0&&W0.data)T0.data=W0.data;u[c]=T0,h++}K.attributes=u,K.attributesNum=h,K.index=S}function M(){let w=K.newAttributes;for(let g=0,s=w.length;g<s;g++)w[g]=0}function q(w){R(w,0)}function R(w,g){let{newAttributes:s,enabledAttributes:S,attributeDivisors:u}=K;if(s[w]=1,S[w]===0)J.enableVertexAttribArray(w),S[w]=1;if(u[w]!==g)J.vertexAttribDivisor(w,g),u[w]=g}function V(){let{newAttributes:w,enabledAttributes:g}=K;for(let s=0,S=g.length;s<S;s++)if(g[s]!==w[s])J.disableVertexAttribArray(s),g[s]=0}function k(w,g,s,S,u,i,h){if(h===!0)J.vertexAttribIPointer(w,g,s,u,i);else J.vertexAttribPointer(w,g,s,S,u,i)}function D(w,g,s,S){M();let u=S.attributes,i=s.getAttributes(),h=g.defaultAttributeValues;for(let Z0 in i){let c=i[Z0];if(c.location>=0){let r=u[Z0];if(r===void 0){if(Z0==="instanceMatrix"&&w.instanceMatrix)r=w.instanceMatrix;if(Z0==="instanceColor"&&w.instanceColor)r=w.instanceColor}if(r!==void 0){let{normalized:W0,itemSize:T0}=r,l=Q.get(r);if(l===void 0)continue;let{buffer:t,type:q0,bytesPerElement:A0}=l,j0=q0===J.INT||q0===J.UNSIGNED_INT||r.gpuType===IW;if(r.isInterleavedBufferAttribute){let k0=r.data,X7=k0.isInterleavedBuffer===!0?k0.stride:k0.itemSize,e0=r.offset;if(k0.isInstancedInterleavedBuffer||k0.isInstancedBufferAttribute){for(let i0=0;i0<c.locationSize;i0++)R(c.location+i0,k0.meshPerAttribute);if(w.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=k0.meshPerAttribute*k0.count}else for(let i0=0;i0<c.locationSize;i0++)q(c.location+i0);J.bindBuffer(J.ARRAY_BUFFER,t);for(let i0=0;i0<c.locationSize;i0++)k(c.location+i0,T0/c.locationSize,q0,W0,X7*A0,(e0+T0/c.locationSize*i0)*A0,j0)}else{if(r.isInstancedBufferAttribute){for(let k0=0;k0<c.locationSize;k0++)R(c.location+k0,r.meshPerAttribute);if(w.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=r.meshPerAttribute*r.count}else for(let k0=0;k0<c.locationSize;k0++)q(c.location+k0);J.bindBuffer(J.ARRAY_BUFFER,t);for(let k0=0;k0<c.locationSize;k0++)k(c.location+k0,T0/c.locationSize,q0,W0,T0*A0,T0/c.locationSize*k0*A0,j0)}}else if(h!==void 0){let W0=h[Z0];if(W0!==void 0)switch(W0.length){case 2:J.vertexAttrib2fv(c.location,W0);break;case 3:J.vertexAttrib3fv(c.location,W0);break;case 4:J.vertexAttrib4fv(c.location,W0);break;default:J.vertexAttrib1fv(c.location,W0)}}}}V()}function z(){T();for(let w in W){let g=W[w];for(let s in g){let S=g[s];for(let u in S){let i=S[u];for(let h in i)G(i[h].object),delete i[h];delete S[u]}}delete W[w]}}function A(w){if(W[w.id]===void 0)return;let g=W[w.id];for(let s in g){let S=g[s];for(let u in S){let i=S[u];for(let h in i)G(i[h].object),delete i[h];delete S[u]}}delete W[w.id]}function L(w){for(let g in W){let s=W[g];for(let S in s){let u=s[S];if(u[w.id]===void 0)continue;let i=u[w.id];for(let h in i)G(i[h].object),delete i[h];delete u[w.id]}}}function B(w){for(let g in W){let s=W[g],S=w.isInstancedMesh===!0?w.id:0,u=s[S];if(u===void 0)continue;for(let i in u){let h=u[i];for(let Z0 in h)G(h[Z0].object),delete h[Z0];delete u[i]}if(delete s[S],Object.keys(s).length===0)delete W[g]}}function T(){if(f(),H=!0,K===Z)return;K=Z,U(K.object)}function f(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:T,resetDefaultState:f,dispose:z,releaseStatesOfGeometry:A,releaseStatesOfObject:B,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:q,disableUnusedAttributes:V}}function fN(J,Q,$){let W;function Z(X){W=X}function K(X,U){J.drawArrays(W,X,U),$.update(U,W,1)}function H(X,U,G){if(G===0)return;J.drawArraysInstanced(W,X,U,G),$.update(U,W,G)}function Y(X,U,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,X,0,U,0,G);let E=0;for(let F=0;F<G;F++)E+=U[F];$.update(E,W,1)}this.setMode=Z,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y}function hN(J,Q,$,W){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let L=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(L){if(L!==s6&&W.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(L){let B=L===C6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(L!==q6&&L!==n6&&!B&&W.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(L){if(L==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",G=X(U);if(G!==U)f0("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),E=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)f0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)f0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),q=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),R=J.getParameter(J.MAX_VERTEX_ATTRIBS),V=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),k=J.getParameter(J.MAX_VARYING_VECTORS),D=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),z=J.getParameter(J.MAX_SAMPLES),A=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:E,reversedDepthBuffer:N,maxTextures:F,maxVertexTextures:O,maxTextureSize:M,maxCubemapSize:q,maxAttributes:R,maxVertexUniforms:V,maxVaryings:k,maxFragmentUniforms:D,maxSamples:z,samples:A}}function xN(J){let Q=this,$=null,W=0,Z=!1,K=!1,H=new f8,Y=new o0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(N,E){let F=N.length!==0||E||W!==0||Z;return Z=E,W=N.length,F},this.beginShadows=function(){K=!0,G(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(N,E){$=G(N,E,0)},this.setState=function(N,E,F){let{clippingPlanes:O,clipIntersection:M,clipShadows:q}=N,R=J.get(N);if(!Z||O===null||O.length===0||K&&!q)if(K)G(null);else U();else{let V=K?0:W,k=V*4,D=R.clippingState||null;X.value=D,D=G(O,E,k,F);for(let z=0;z!==k;++z)D[z]=$[z];R.clippingState=D,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=V}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function G(N,E,F,O){let M=N!==null?N.length:0,q=null;if(M!==0){if(q=X.value,O!==!0||q===null){let R=F+M*4,V=E.matrixWorldInverse;if(Y.getNormalMatrix(V),q===null||q.length<R)q=new Float32Array(R);for(let k=0,D=F;k!==M;++k,D+=4)H.copy(N[k]).applyMatrix4(V,Y),H.normal.toArray(q,D),q[D+3]=H.constant}X.value=q,X.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,q}}class D$ extends T8{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new Z$(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new M9(5,5,5),Z=new c7({name:"CubemapFromEquirect",uniforms:o9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:L8,blending:u9});Z.uniforms.tEquirect.value=Q;let K=new W8(W,Z),H=Q.minFilter;if(Q.minFilter===O6)Q.minFilter=V8;return new d1(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,W);J.setRenderTarget(Z)}}var g5=256,bN=3,gN=20,XY=256,UY=16,pN=3,lN=new P,mN=new g0;class V${constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new d1(1,10,null),this._boxMesh=new W8(new M9(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,W=100,Z={}){let{size:K=256,position:H=lN}=Z,Y=this._renderer;this._setSize(K);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:N,autoClearDepth:E,autoClearStencil:F}=Y,O=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,O===null)J.background=Y.getClearColor(mN);let M=new d1($,W,U);if(M.position.copy(H),M.update(Y,J),Y.autoClear=G,Y.autoClearColor=N,Y.autoClearDepth=E,Y.autoClearStencil=F,J.background=O,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=m5(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=l5(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(g5,VZ(J))}_fromTexture(J,Q){if(J.mapping===k1||J.mapping===vJ)this._setSize(J.image.length===0?g5:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=p5(J,!1,!1),$=Math.log2(J)-bN;for(let W=0;W<=$;W++)Q.texture.mipmaps.push({width:J>>W,height:J>>W});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=p5(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let W=this._boxMesh,Z=this._cubeCamera;W.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),Z.update(this._renderer,W),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===k1||J.mapping===vJ){if(this._cubemapMaterial===null)this._cubemapMaterial=m5();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=l5();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=uN(),this._integrationMaterial=dN();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,W=this._ggxMaterial.uniforms;W.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/UY);for(let K=0;K<=$;K++){let H=V$.lodToRoughness(K,$);if(K>$-pN)Z.roughness.value=H,this._renderCube(J,K,this._integrationMaterial);else{let Y=H>0?Math.log2(Q)+0.5*Math.log2(6/(XY*Math.pow(H,4)))+0.5:0;W.roughness.value=H,W.lodBias.value=Y,this._renderCube(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=cN();let $=this._blurMaterial,W=$.uniforms,Z=this._sourceTarget;W.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,W.envMap.value=Z.texture,this._renderCube(J,0,$),W.envMap.value=J.texture,this._renderCube(Z,0,$)}}function p5(J,Q,$){return new D$(J,{minFilter:O6,generateMipmaps:Q,type:C6,colorSpace:n8,depthBuffer:$})}function i1(J,Q,$){return new c7({name:J,uniforms:Q,vertexShader:Q7.cube_vert,fragmentShader:$,side:L8,blending:u9,depthTest:!1,depthWrite:!1})}function uN(){return i1("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${XY}u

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
	`)}function dN(){return i1("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:UY}},`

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
	`)}function cN(){return i1("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gN}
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
	`)}function l5(){return i1("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function m5(){return i1("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nN(J){let Q=new WeakMap,$=new WeakMap,W=null;function Z(E,F=!1){if(E===null||E===void 0)return null;if(F)return H(E);return K(E)}function K(E){if(E&&E.isTexture){let F=E.mapping;if(F===yJ||F===hQ)if(Q.has(E)){let O=Q.get(E).texture;return Y(O,E.mapping)}else{let O=E.image;if(O&&O.height>0){let M=new D$(O.height);return M.fromEquirectangularTexture(J,E),Q.set(E,M),E.addEventListener("dispose",U),Y(M.texture,E.mapping)}else return null}}return E}function H(E){if(E&&E.isTexture&&E.isPMREMTexture!==!0){let F=E.mapping,O=F===yJ||F===hQ,M=F===k1||F===vJ;if(O||M){let q=$.get(E),R=q!==void 0?q.texture.pmremVersion:0;if(E.isRenderTargetTexture&&E.pmremVersion!==R){if(W===null)W=new V$(J);return q=O?W.fromEquirectangular(E,q):W.fromCubemap(E,q),q.texture.pmremVersion=E.pmremVersion,$.set(E,q),q.texture}else if(q!==void 0)return q.texture;else{let V=E.image;if(O&&V&&V.height>0||M&&V&&X(V)){if(W===null)W=new V$(J);return q=O?W.fromEquirectangular(E):W.fromCubemap(E),q.texture.pmremVersion=E.pmremVersion,$.set(E,q),E.addEventListener("dispose",G),q.texture}else return null}}}return E}function Y(E,F){if(F===yJ)E.mapping=k1;else if(F===hQ)E.mapping=vJ;return E}function X(E){let F=0,O=6;for(let M=0;M<O;M++)if(E[M]!==void 0)F++;return F===O}function U(E){let F=E.target;F.removeEventListener("dispose",U);let O=Q.get(F);if(O!==void 0)Q.delete(F),O.dispose()}function G(E){let F=E.target;F.removeEventListener("dispose",G);let O=$.get(F);if(O!==void 0)$.delete(F),O.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,W!==null)W.dispose(),W=null}return{get:Z,dispose:N}}function sN(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let Z=J.getExtension(W);return Q[W]=Z,Z}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let Z=$(W);if(Z===null)g9("WebGLRenderer: "+W+" extension not supported.");return Z}}}function iN(J,Q,$,W){let Z={},K=new WeakMap,H=new FinalizationRegistry((O)=>delete Z[O]);function Y(O){X(O.target)}function X(O){if(O.index!==null)Q.remove(O.index);for(let q in O.attributes)Q.remove(O.attributes[q]);O.removeEventListener("dispose",Y),delete Z[O.id],H.unregister(O);let M=K.get(O);if(M)Q.remove(M),K.delete(O);if(W.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;$.memory.geometries--}function U(O,M){if(Z[M.id]!==void 0)return M;return M.addEventListener("dispose",Y),Z[M.id]=new WeakRef(M),H.register(M,M.id,M),$.memory.geometries++,M}function G(O){let M=O.attributes;for(let q in M)Q.update(M[q],J.ARRAY_BUFFER)}function N(O){let M=O.index,q=O.attributes.position,R=0;if(q===void 0)return;let V=M!==null?M.array.length:q.array.length/3-1,D=new(q.count>=65535?rQ:aQ)(Math.ceil(V/3)*6,1),z=D.array;if(M!==null){let L=M.array;R=M.version;for(let B=0,T=0;B<V;B+=3){let f=L[B+0],w=L[B+1],g=L[B+2];z[T++]=f,z[T++]=w,z[T++]=w,z[T++]=g,z[T++]=g,z[T++]=f}}else{R=q.version;for(let L=0,B=0;L<V;L+=3){let T=L+0,f=L+1,w=L+2;z[B++]=T,z[B++]=f,z[B++]=f,z[B++]=w,z[B++]=w,z[B++]=T}}D.version=R;let A=K.get(O);if(A)Q.remove(A);K.set(O,D)}function E(O){let M=K.get(O);if(M){let q=O.index;if(q!==null){if(M.version<q.version)N(O)}}else N(O);return K.get(O)}function F(){for(let O in Z){let M=Z[O].deref();if(M!==void 0)X(M)}}return{get:U,update:G,getWireframeAttribute:E,dispose:F}}function oN(J,Q,$){let W;function Z(N){W=N}let K,H;function Y(N){K=N.type,H=N.bytesPerElement}function X(N,E){J.drawElements(W,E,K,N*H),$.update(E,W,1)}function U(N,E,F){if(F===0)return;J.drawElementsInstanced(W,E,K,N*H,F),$.update(E,W,F)}function G(N,E,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,E,0,K,N,0,F);let M=0;for(let q=0;q<F;q++)M+=E[q];$.update(M,W,1)}this.setMode=Z,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=G}function aN(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(K,H,Y){switch($.calls++,H){case J.TRIANGLES:$.triangles+=Y*(K/3);break;case J.LINES:$.lines+=Y*(K/2);break;case J.LINE_STRIP:$.lines+=Y*(K-1);break;case J.LINE_LOOP:$.lines+=Y*K;break;case J.POINTS:$.points+=Y*K;break;default:c0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:W}}function rN(J,Q,$){let W=new WeakMap,Z=new B7;function K(H,Y,X){let U=H.morphTargetInfluences,G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,N=G!==void 0?G.length:0,E=W.get(Y);if(E===void 0||E.count!==N){let T=function(){L.dispose(),W.delete(Y),Y.removeEventListener("dispose",T)};if(E!==void 0)E.texture.dispose();let F=Y.morphAttributes.position!==void 0,O=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,q=Y.morphAttributes.position||[],R=Y.morphAttributes.normal||[],V=Y.morphAttributes.color||[],k=0;if(F===!0)k=1;if(O===!0)k=2;if(M===!0)k=3;let D=Y.attributes.position.count*k,z=1;if(D>Q.maxTextureSize)z=Math.ceil(D/Q.maxTextureSize),D=Q.maxTextureSize;let A=new Float32Array(D*z*4*N),L=new sQ(A,D,z,N);L.type=n6,L.needsUpdate=!0;let B=k*4;for(let f=0;f<N;f++){let w=q[f],g=R[f],s=V[f],S=D*z*4*f;for(let u=0;u<w.count;u++){let i=u*B;if(F===!0)Z.fromBufferAttribute(w,u),A[S+i+0]=Z.x,A[S+i+1]=Z.y,A[S+i+2]=Z.z,A[S+i+3]=0;if(O===!0)Z.fromBufferAttribute(g,u),A[S+i+4]=Z.x,A[S+i+5]=Z.y,A[S+i+6]=Z.z,A[S+i+7]=0;if(M===!0)Z.fromBufferAttribute(s,u),A[S+i+8]=Z.x,A[S+i+9]=Z.y,A[S+i+10]=Z.z,A[S+i+11]=s.itemSize===4?Z.w:1}}E={count:N,texture:L,size:new C0(D,z)},W.set(Y,E),Y.addEventListener("dispose",T)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let F=0;for(let M=0;M<U.length;M++)F+=U[M];let O=Y.morphTargetsRelative?1:1-F;X.getUniforms().setValue(J,"morphTargetBaseInfluence",O),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",E.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:K}}function tN(J,Q,$,W,Z){let K=new WeakMap;function H(U){let G=Z.render.frame,N=U.geometry,E=Q.get(U,N);if(K.get(E)!==G)Q.update(E),K.set(E,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(K.get(U)!==G){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,G)}}if(U.isSkinnedMesh){let F=U.skeleton;if(K.get(F)!==G)F.update(),K.set(F,G)}return E}function Y(){K=new WeakMap}function X(U){let G=U.target;if(G.removeEventListener("dispose",X),W.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:H,dispose:Y}}var eN={[DW]:"LINEAR_TONE_MAPPING",[BW]:"REINHARD_TONE_MAPPING",[_W]:"CINEON_TONE_MAPPING",[CW]:"ACES_FILMIC_TONE_MAPPING",[zW]:"AGX_TONE_MAPPING",[AW]:"NEUTRAL_TONE_MAPPING",[kW]:"CUSTOM_TONE_MAPPING"};function JF(J,Q,$,W,Z,K){let H=new T8(Q,$,{type:J,depthBuffer:Z,stencilBuffer:K,samples:W?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,G=new x7;G.setAttribute("position",new G7([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new G7([0,2,0,0,2,0],2));let N=new yZ({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),E=new W8(G,N),F=new nJ(-1,1,1,-1,0,1),O=null,M=null,q=!1,R,V=null,k=[],D=!1;this.setSize=function(z,A){if(H.setSize(z,A),Y!==null)Y.setSize(z,A);if(X!==null)X.setSize(z,A);for(let L=0;L<k.length;L++){let B=k[L];if(B.setSize)B.setSize(z,A)}},this.setEffects=function(z){k=z,D=k.length>0&&k[0].isRenderPass===!0;let{width:A,height:L}=H;if(k.length>0&&Y===null)Y=new T8(A,L,{type:C6,depthBuffer:!1,stencilBuffer:!1}),X=new T8(A,L,{type:C6,depthBuffer:!1,stencilBuffer:!1});let B=Z===!0&&k.some((T)=>T.needsDepthTexture===!0);if(B!==(H.depthTexture!==null)){if(B===!0&&U===null){if(U=new R9(A,L),K===!0)U.format=O9,U.type=c9}H.dispose(),H.depthTexture=B?U:null,H.resolveDepthBuffer=B,H.storeMultisampledDepthBuffer=B}for(let T=0;T<k.length;T++){let f=k[T];if(f.setSize)f.setSize(A,L);if(B&&f.needsDepthTexture===!0&&f.setDepthTexture)f.setDepthTexture(U)}},this.begin=function(z,A){if(q)return!1;if(z.toneMapping===_6&&k.length===0)return!1;if(V=A,A!==null){let{width:L,height:B}=A;if(H.width!==L||H.height!==B)this.setSize(L,B)}if(D===!1)z.setRenderTarget(H);return R=z.toneMapping,z.toneMapping=_6,!0},this.hasRenderPass=function(){return D},this.end=function(z,A){z.toneMapping=R,q=!0;let L=H,B=Y;for(let T=0;T<k.length;T++){let f=k[T];if(f.enabled===!1)continue;if(f.render(z,B,L,A),f.needsSwap!==!1)L=B,B=B===Y?X:Y}if(O!==z.outputColorSpace||M!==z.toneMapping){if(O=z.outputColorSpace,M=z.toneMapping,N.defines={},$7.getTransfer(O)===z7)N.defines.SRGB_TRANSFER="";let T=eN[M];if(T)N.defines[T]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=L.texture,z.setRenderTarget(V),z.render(E,F),V=null,q=!1},this.isCompositing=function(){return q},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();G.dispose(),N.dispose()}}var GY=new v7,EY=new R9(1,1),NY=new K$(1),FY=new sQ,OY=new kZ,qY=new Z$,u5=[],d5=[],c5=new Float32Array(16),n5=new Float32Array(9),s5=new Float32Array(4);function iJ(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let Z=Q*$,K=u5[Z];if(K===void 0)K=new Float32Array(Z),u5[Z]=K;if(Q!==0){W.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=$,J[H].toArray(K,Y)}return K}function i7(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function o7(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function B$(J,Q){let $=d5[Q];if($===void 0)$=new Int32Array(Q),d5[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function QF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function $F(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(i7($,Q))return;J.uniform2fv(this.addr,Q),o7($,Q)}}function WF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(i7($,Q))return;J.uniform3fv(this.addr,Q),o7($,Q)}}function ZF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(i7($,Q))return;J.uniform4fv(this.addr,Q),o7($,Q)}}function KF(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(i7($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),o7($,Q)}else{if(i7($,W))return;s5.set(W),J.uniformMatrix2fv(this.addr,!1,s5),o7($,W)}}function HF(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(i7($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),o7($,Q)}else{if(i7($,W))return;n5.set(W),J.uniformMatrix3fv(this.addr,!1,n5),o7($,W)}}function YF(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(i7($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),o7($,Q)}else{if(i7($,W))return;c5.set(W),J.uniformMatrix4fv(this.addr,!1,c5),o7($,W)}}function XF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function UF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(i7($,Q))return;J.uniform2iv(this.addr,Q),o7($,Q)}}function GF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(i7($,Q))return;J.uniform3iv(this.addr,Q),o7($,Q)}}function EF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(i7($,Q))return;J.uniform4iv(this.addr,Q),o7($,Q)}}function NF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function FF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(i7($,Q))return;J.uniform2uiv(this.addr,Q),o7($,Q)}}function OF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(i7($,Q))return;J.uniform3uiv(this.addr,Q),o7($,Q)}}function qF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(i7($,Q))return;J.uniform4uiv(this.addr,Q),o7($,Q)}}function _$(J){if(J.version===0)J.compareFunction=qZ,J.needsUpdate=!0;return J}function RF(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=_$(EY);else K=GY;$.setTexture2D(Q||K,Z)}function MF(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture3D(Q||OY,Z)}function LF(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=_$(NY);else K=qY;$.setTextureCube(Q||K,Z)}function VF(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture2DArray(Q||FY,Z)}function DF(J){switch(J){case 5126:return QF;case 35664:return $F;case 35665:return WF;case 35666:return ZF;case 35674:return KF;case 35675:return HF;case 35676:return YF;case 5124:case 35670:return XF;case 35667:case 35671:return UF;case 35668:case 35672:return GF;case 35669:case 35673:return EF;case 5125:return NF;case 36294:return FF;case 36295:return OF;case 36296:return qF;case 35678:case 36198:case 36298:case 36306:case 35682:return RF;case 35679:case 36299:case 36307:return MF;case 35680:case 36300:case 36308:case 36293:return LF;case 36289:case 36303:case 36311:case 36292:return VF}}function BF(J,Q){J.uniform1fv(this.addr,Q)}function _F(J,Q){let $=iJ(Q,this.size,2);J.uniform2fv(this.addr,$)}function CF(J,Q){let $=iJ(Q,this.size,3);J.uniform3fv(this.addr,$)}function kF(J,Q){let $=iJ(Q,this.size,4);J.uniform4fv(this.addr,$)}function zF(J,Q){let $=iJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function AF(J,Q){let $=iJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function IF(J,Q){let $=iJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function TF(J,Q){J.uniform1iv(this.addr,Q)}function PF(J,Q){J.uniform2iv(this.addr,Q)}function wF(J,Q){J.uniform3iv(this.addr,Q)}function SF(J,Q){J.uniform4iv(this.addr,Q)}function jF(J,Q){J.uniform1uiv(this.addr,Q)}function vF(J,Q){J.uniform2uiv(this.addr,Q)}function yF(J,Q){J.uniform3uiv(this.addr,Q)}function fF(J,Q){J.uniform4uiv(this.addr,Q)}function hF(J,Q,$){let W=this.cache,Z=Q.length,K=B$($,Z);if(!i7(W,K))J.uniform1iv(this.addr,K),o7(W,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=_$(EY);else H=GY;for(let Y=0;Y!==Z;++Y)$.setTexture2D(Q[Y]||H,K[Y])}function xF(J,Q,$){let W=this.cache,Z=Q.length,K=B$($,Z);if(!i7(W,K))J.uniform1iv(this.addr,K),o7(W,K);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||OY,K[H])}function bF(J,Q,$){let W=this.cache,Z=Q.length,K=B$($,Z);if(!i7(W,K))J.uniform1iv(this.addr,K),o7(W,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=_$(NY);else H=qY;for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||H,K[Y])}function gF(J,Q,$){let W=this.cache,Z=Q.length,K=B$($,Z);if(!i7(W,K))J.uniform1iv(this.addr,K),o7(W,K);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||FY,K[H])}function pF(J){switch(J){case 5126:return BF;case 35664:return _F;case 35665:return CF;case 35666:return kF;case 35674:return zF;case 35675:return AF;case 35676:return IF;case 5124:case 35670:return TF;case 35667:case 35671:return PF;case 35668:case 35672:return wF;case 35669:case 35673:return SF;case 5125:return jF;case 36294:return vF;case 36295:return yF;case 36296:return fF;case 35678:case 36198:case 36298:case 36306:case 35682:return hF;case 35679:case 36299:case 36307:return xF;case 35680:case 36300:case 36308:case 36293:return bF;case 36289:case 36303:case 36311:case 36292:return gF}}class RY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=DF(Q.type)}}class MY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=pF(Q.type)}}class LY{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let Z=0,K=W.length;Z!==K;++Z){let H=W[Z];H.setValue(J,Q[H.id],$)}}}var oZ=/(\w+)(\])?(\[|\.)?/g;function i5(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function lF(J,Q,$){let W=J.name,Z=W.length;oZ.lastIndex=0;while(!0){let K=oZ.exec(W),H=oZ.lastIndex,Y=K[1],X=K[2]==="]",U=K[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===Z){i5($,U===void 0?new RY(Y,J,Q):new MY(Y,J,Q));break}else{let N=$.map[Y];if(N===void 0)N=new LY(Y),i5($,N);$=N}}}class s1{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let H=J.getActiveUniform(Q,K),Y=J.getUniformLocation(Q,H.name);lF(H,Y,this)}let W=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)W.push(K);else Z.push(K);if(W.length>0)this.seq=W.concat(Z)}setValue(J,Q,$,W){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let Z=0,K=Q.length;Z!==K;++Z){let H=Q[Z],Y=$[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,Z=J.length;W!==Z;++W){let K=J[W];if(K.id in Q)$.push(K)}return $}}function o5(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var mF=37297,uF=0;function dF(J,Q){let $=J.split(`
`),W=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let H=Z;H<K;H++){let Y=H+1;W.push(`${Y===Q?">":" "} ${Y}: ${$[H]}`)}return W.join(`
`)}var a5=new o0;function cF(J){$7._getMatrix(a5,$7.workingColorSpace,J);let Q=`mat3( ${a5.elements.map(($)=>$.toFixed(4))} )`;switch($7.getTransfer(J)){case NZ:return[Q,"LinearTransferOETF"];case z7:return[Q,"sRGBTransferOETF"];default:return f0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function r5(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(W&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let Y=parseInt(H[1]);return $.toUpperCase()+`

`+K+`

`+dF(J.getShaderSource(Q),Y)}else return K}function nF(J,Q){let $=cF(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sF={[DW]:"Linear",[BW]:"Reinhard",[_W]:"Cineon",[CW]:"ACESFilmic",[zW]:"AgX",[AW]:"Neutral",[kW]:"Custom"};function iF(J,Q){let $=sF[Q];if($===void 0)return f0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var L$=new P;function oF(){$7.getLuminanceCoefficients(L$);let J=L$.x.toFixed(4),Q=L$.y.toFixed(4),$=L$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function aF(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(n1).join(`
`)}function rF(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function tF(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<W;Z++){let K=J.getActiveAttrib(Q,Z),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;$[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return $}function n1(J){return J!==""}function t5(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function e5(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var eF=/^[ \t]*#include +<([\w\d./]+)>/gm;function rZ(J){return J.replace(eF,JO)}function JO(J,Q){let $=Q7[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return rZ($)}var QO=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function JY(J){return J.replace(QO,$O)}function $O(J,Q,$,W){let Z="";for(let K=parseInt(Q);K<parseInt($);K++)Z+=W.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function QY(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var WO={[m9]:"SHADOWMAP_TYPE_PCF",[SJ]:"SHADOWMAP_TYPE_VSM"};function ZO(J){return WO[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var KO={[vJ]:"ENVMAP_MODE_REFRACTION"};function HO(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return KO[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var YO={[X5]:"ENVMAP_BLENDING_MULTIPLY",[U5]:"ENVMAP_BLENDING_MIX",[G5]:"ENVMAP_BLENDING_ADD"};function XO(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return YO[J.combine]||"ENVMAP_BLENDING_NONE"}function UO(J,Q,$,W){let Z=J.getContext(),K=$.defines,H=$.vertexShader,Y=$.fragmentShader,X=ZO($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=HO($),N=XO($),E=aF($),F=rF(K),O=Z.createProgram(),M,q,R=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(n1).join(`
`),M.length>0)M+=`
`;if(q=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(n1).join(`
`),q.length>0)q+=`
`}else M=[QY($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(n1).join(`
`),q=[QY($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+G:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==_6?"#define TONE_MAPPING":"",$.toneMapping!==_6?Q7.tonemapping_pars_fragment:"",$.toneMapping!==_6?iF("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",Q7.colorspace_pars_fragment,nF("linearToOutputTexel",$.outputColorSpace),oF(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(n1).join(`
`);if(H=rZ(H),H=t5(H,$),H=e5(H,$),Y=rZ(Y),Y=t5(Y,$),Y=e5(Y,$),H=JY(H),Y=JY(Y),$.isRawShaderMaterial!==!0)R=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,q=["#define varying in",$.glslVersion===RZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===RZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+q;let V=R+M+H,k=R+q+Y,D=o5(Z,Z.VERTEX_SHADER,V),z=o5(Z,Z.FRAGMENT_SHADER,k);if(Z.attachShader(O,D),Z.attachShader(O,z),$.index0AttributeName!==void 0)Z.bindAttribLocation(O,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(O,0,"position");Z.linkProgram(O);function A(f){if(J.debug.checkShaderErrors){let w=Z.getProgramInfoLog(O)||"",g=Z.getShaderInfoLog(D)||"",s=Z.getShaderInfoLog(z)||"",S=w.trim(),u=g.trim(),i=s.trim(),h=!0,Z0=!0;if(Z.getProgramParameter(O,Z.LINK_STATUS)===!1)if(h=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,O,D,z);else{let c=r5(Z,D,"vertex"),r=r5(Z,z,"fragment");c0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(O,Z.VALIDATE_STATUS)+`

Material Name: `+f.name+`
Material Type: `+f.type+`

Program Info Log: `+S+`
`+c+`
`+r)}else if(S!=="")f0("WebGLProgram: Program Info Log:",S);else if(u===""||i==="")Z0=!1;if(Z0)f.diagnostics={runnable:h,programLog:S,vertexShader:{log:u,prefix:M},fragmentShader:{log:i,prefix:q}}}Z.deleteShader(D),Z.deleteShader(z),L=new s1(Z,O),B=tF(Z,O)}let L;this.getUniforms=function(){if(L===void 0)A(this);return L};let B;this.getAttributes=function(){if(B===void 0)A(this);return B};let T=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=Z.getProgramParameter(O,mF);return T},this.destroy=function(){W.releaseStatesOfProgram(this),Z.deleteProgram(O),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=uF++,this.cacheKey=Q,this.usedTimes=1,this.program=O,this.vertexShader=D,this.fragmentShader=z,this}var GO=0;class VY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let W=this._getShaderCacheForMaterial(J);if(W.has(Q)===!1)W.add(Q),Q.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new DY(J),Q.set(J,$);return $}}class DY{constructor(J){this.id=GO++,this.code=J,this.usedTimes=0}}function EO(J){return J===n9||J===uQ||J===dQ}function NO(J,Q,$,W,Z,K){let H=new iQ,Y=new VY,X=new Set,U=[],G=new Map,N=W.logarithmicDepthBuffer,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(L){if(X.add(L),L===0)return"uv";return`uv${L}`}function O(L,B,T,f,w,g){let s=f.fog,S=w.geometry,u=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?f.environment:null,i=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,h=Q.get(L.envMap||u,i),Z0=E[L.type],c=W.precision;if(L.precision!==null){if(c=W.getMaxPrecision(L.precision),c!==L.precision)f0("WebGLProgram.getParameters:",L.precision,"not supported, using",c,"instead.")}let r=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,W0=r!==void 0?r.length:0,T0=0;if(S.morphAttributes.position!==void 0)T0=1;if(S.morphAttributes.normal!==void 0)T0=2;if(S.morphAttributes.color!==void 0)T0=3;let l,t,q0,A0;if(Z0){let D0=P6[Z0];l=D0.vertexShader,t=D0.fragmentShader}else{l=L.vertexShader,t=L.fragmentShader;let D0=Y.getVertexShaderStage(L),D7=Y.getFragmentShaderStage(L);Y.update(L,D0,D7),q0=D0.id,A0=D7.id}let j0=J.getRenderTarget(),k0=J.state.buffers.depth.getReversed(),X7=w.isInstancedMesh===!0,e0=w.isBatchedMesh===!0,i0=!!L.map,L7=!!L.matcap,t0=!!h,w7=t0&&h.isPMREMTexture===!0,S7=!!L.aoMap,K8=!!L.lightMap,m8=!!L.bumpMap&&L.wireframe===!1,l7=!!L.normalMap,N8=!!L.displacementMap,v8=!!L.emissiveMap,y8=!!L.metalnessMap,Y6=!!L.roughnessMap,y=L.anisotropy>0,X6=L.clearcoat>0,V7=L.diffuseRoughness>0,e7=L.dispersion>0,R0=L.retroreflectivity>0,I7=L.iridescence>0,u0=L.sheen>0,a0=L.transmission>0,F8=y&&!!L.anisotropyMap,I=X6&&!!L.clearcoatMap,_=X6&&!!L.clearcoatNormalMap,x=X6&&!!L.clearcoatRoughnessMap,$0=V7&&!!L.diffuseRoughnessMap,e=I7&&!!L.iridescenceMap,X0=I7&&!!L.iridescenceThicknessMap,N0=u0&&!!L.sheenColorMap,d=u0&&!!L.sheenRoughnessMap,a=!!L.specularMap,U0=!!L.specularColorMap,j=!!L.specularIntensityMap,o=a0&&!!L.transmissionMap,n=a0&&!!L.thicknessMap,K0=!!L.gradientMap,H0=!!L.alphaMap,O0=L.alphaTest>0,b0=!!L.alphaHash,h0=!!L.extensions,V0=_6;if(L.toneMapped){if(j0===null||j0.isXRRenderTarget===!0)V0=J.toneMapping}let l0=w7?h.isCompressedCubeTexture?h.image[0].mipmaps:h.mipmaps:null,J7={shaderID:Z0,shaderType:L.type,shaderName:L.name,vertexShader:l,fragmentShader:t,defines:L.defines,customVertexShaderID:q0,customFragmentShaderID:A0,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:c,batching:e0,batchingColor:e0&&w._colorsTexture!==null,instancing:X7,instancingColor:X7&&w.instanceColor!==null,instancingMorph:X7&&w.morphTexture!==null,outputColorSpace:j0===null?J.outputColorSpace:j0.isXRRenderTarget===!0?j0.texture.colorSpace:$7.workingColorSpace,alphaToCoverage:!!L.alphaToCoverage,map:i0,matcap:L7,envMap:t0,envMapMode:t0&&h.mapping,envMapPMREM:w7,envMapMaxLod:w7?l0.length-1:null,envMapSize:w7?l0[0].width:null,aoMap:S7,lightMap:K8,bumpMap:m8,normalMap:l7,displacementMap:N8,emissiveMap:v8,normalMapObjectSpace:l7&&L.normalMapType===L5,normalMapTangentSpace:l7&&L.normalMapType===EZ,packedNormalMap:l7&&L.normalMapType===EZ&&EO(L.normalMap.format),metalnessMap:y8,roughnessMap:Y6,anisotropy:y,anisotropyMap:F8,clearcoat:X6,clearcoatMap:I,clearcoatNormalMap:_,clearcoatRoughnessMap:x,diffuseRoughness:V7,diffuseRoughnessMap:$0,dispersion:e7,retroreflection:R0,iridescence:I7,iridescenceMap:e,iridescenceThicknessMap:X0,sheen:u0,sheenColorMap:N0,sheenRoughnessMap:d,specularMap:a,specularColorMap:U0,specularIntensityMap:j,transmission:a0,transmissionMap:o,thicknessMap:n,gradientMap:K0,opaque:L.transparent===!1&&L.blending===_1&&L.alphaToCoverage===!1,alphaMap:H0,alphaTest:O0,alphaHash:b0,combine:L.combine,mapUv:i0&&F(L.map.channel),aoMapUv:S7&&F(L.aoMap.channel),lightMapUv:K8&&F(L.lightMap.channel),bumpMapUv:m8&&F(L.bumpMap.channel),normalMapUv:l7&&F(L.normalMap.channel),displacementMapUv:N8&&F(L.displacementMap.channel),emissiveMapUv:v8&&F(L.emissiveMap.channel),metalnessMapUv:y8&&F(L.metalnessMap.channel),roughnessMapUv:Y6&&F(L.roughnessMap.channel),anisotropyMapUv:F8&&F(L.anisotropyMap.channel),clearcoatMapUv:I&&F(L.clearcoatMap.channel),clearcoatNormalMapUv:_&&F(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:x&&F(L.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$0&&F(L.diffuseRoughnessMap.channel),iridescenceMapUv:e&&F(L.iridescenceMap.channel),iridescenceThicknessMapUv:X0&&F(L.iridescenceThicknessMap.channel),sheenColorMapUv:N0&&F(L.sheenColorMap.channel),sheenRoughnessMapUv:d&&F(L.sheenRoughnessMap.channel),specularMapUv:a&&F(L.specularMap.channel),specularColorMapUv:U0&&F(L.specularColorMap.channel),specularIntensityMapUv:j&&F(L.specularIntensityMap.channel),transmissionMapUv:o&&F(L.transmissionMap.channel),thicknessMapUv:n&&F(L.thicknessMap.channel),alphaMapUv:H0&&F(L.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(l7||y),vertexNormals:!!S.attributes.normal,vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!S.attributes.uv&&(i0||H0),fog:!!s,useFog:L.fog===!0,fogExp2:!!s&&s.isFogExp2,flatShading:L.wireframe===!1&&(L.flatShading===!0||S.attributes.normal===void 0&&l7===!1&&(L.isMeshLambertMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isMeshPhysicalMaterial)),sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:k0,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:W0,morphTextureStride:T0,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbes:B.numLightProbes,numLightProbeGrids:g.filter((D0)=>D0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:L.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:V0,decodeVideoTexture:i0&&L.map.isVideoTexture===!0&&$7.getTransfer(L.map.colorSpace)===z7,decodeVideoTextureEmissive:v8&&L.emissiveMap.isVideoTexture===!0&&$7.getTransfer(L.emissiveMap.colorSpace)===z7,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===h7,flipSided:L.side===L8,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:h0&&L.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(h0&&L.extensions.multiDraw===!0||e0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return J7.vertexUv1s=X.has(1),J7.vertexUv2s=X.has(2),J7.vertexUv3s=X.has(3),X.clear(),J7}function M(L){let B=[];if(L.shaderID)B.push(L.shaderID);else B.push(L.customVertexShaderID),B.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let T in L.defines)B.push(T),B.push(L.defines[T]);if(L.isRawShaderMaterial===!1)q(B,L),R(B,L),B.push(J.outputColorSpace);return B.push(L.customProgramCacheKey),B.join()}function q(L,B){L.push(B.precision),L.push(B.outputColorSpace),L.push(B.envMapMode),L.push(B.envMapPMREM),L.push(B.envMapMaxLod),L.push(B.envMapSize),L.push(B.mapUv),L.push(B.alphaMapUv),L.push(B.lightMapUv),L.push(B.aoMapUv),L.push(B.bumpMapUv),L.push(B.normalMapUv),L.push(B.displacementMapUv),L.push(B.emissiveMapUv),L.push(B.metalnessMapUv),L.push(B.roughnessMapUv),L.push(B.anisotropyMapUv),L.push(B.clearcoatMapUv),L.push(B.clearcoatNormalMapUv),L.push(B.clearcoatRoughnessMapUv),L.push(B.diffuseRoughnessMapUv),L.push(B.iridescenceMapUv),L.push(B.iridescenceThicknessMapUv),L.push(B.sheenColorMapUv),L.push(B.sheenRoughnessMapUv),L.push(B.specularMapUv),L.push(B.specularColorMapUv),L.push(B.specularIntensityMapUv),L.push(B.transmissionMapUv),L.push(B.thicknessMapUv),L.push(B.combine),L.push(B.fogExp2),L.push(B.sizeAttenuation),L.push(B.morphTargetsCount),L.push(B.numSunLights),L.push(B.numDirLights),L.push(B.numPointLights),L.push(B.numSpotLights),L.push(B.numSpotLightMaps),L.push(B.numHemiLights),L.push(B.numRectAreaLights),L.push(B.numSunLightShadows),L.push(B.numDirLightShadows),L.push(B.numPointLightShadows),L.push(B.numSpotLightShadows),L.push(B.numSpotLightShadowsWithMaps),L.push(B.numLightProbes),L.push(B.numLightProbeGrids),L.push(B.shadowMapType),L.push(B.toneMapping),L.push(B.numClippingPlanes),L.push(B.numClipIntersection),L.push(B.depthPacking)}function R(L,B){if(H.disableAll(),B.instancing)H.enable(0);if(B.instancingColor)H.enable(1);if(B.instancingMorph)H.enable(2);if(B.matcap)H.enable(3);if(B.envMap)H.enable(4);if(B.normalMapObjectSpace)H.enable(5);if(B.normalMapTangentSpace)H.enable(6);if(B.clearcoat)H.enable(7);if(B.iridescence)H.enable(8);if(B.alphaTest)H.enable(9);if(B.vertexColors)H.enable(10);if(B.vertexAlphas)H.enable(11);if(B.vertexUv1s)H.enable(12);if(B.vertexUv2s)H.enable(13);if(B.vertexUv3s)H.enable(14);if(B.vertexTangents)H.enable(15);if(B.anisotropy)H.enable(16);if(B.alphaHash)H.enable(17);if(B.batching)H.enable(18);if(B.dispersion)H.enable(19);if(B.retroreflection)H.enable(24);if(B.diffuseRoughness)H.enable(25);if(B.batchingColor)H.enable(20);if(B.gradientMap)H.enable(21);if(B.packedNormalMap)H.enable(22);if(B.vertexNormals)H.enable(23);if(L.push(H.mask),H.disableAll(),B.fog)H.enable(0);if(B.useFog)H.enable(1);if(B.flatShading)H.enable(2);if(B.logarithmicDepthBuffer)H.enable(3);if(B.reversedDepthBuffer)H.enable(4);if(B.skinning)H.enable(5);if(B.morphTargets)H.enable(6);if(B.morphNormals)H.enable(7);if(B.morphColors)H.enable(8);if(B.premultipliedAlpha)H.enable(9);if(B.shadowMapEnabled)H.enable(10);if(B.doubleSided)H.enable(11);if(B.flipSided)H.enable(12);if(B.useDepthPacking)H.enable(13);if(B.dithering)H.enable(14);if(B.transmission)H.enable(15);if(B.sheen)H.enable(16);if(B.opaque)H.enable(17);if(B.pointsUvs)H.enable(18);if(B.decodeVideoTexture)H.enable(19);if(B.decodeVideoTextureEmissive)H.enable(20);if(B.alphaToCoverage)H.enable(21);if(B.numLightProbeGrids>0)H.enable(22);if(B.hasPositionAttribute)H.enable(23);L.push(H.mask)}function V(L){let B=E[L.type],T;if(B){let f=P6[B];T=w5.clone(f.uniforms)}else T=L.uniforms;return T}function k(L,B){let T=G.get(B);if(T!==void 0)++T.usedTimes;else T=new UO(J,B,L,Z),U.push(T),G.set(B,T);return T}function D(L){if(--L.usedTimes===0){let B=U.indexOf(L);U[B]=U[U.length-1],U.pop(),G.delete(L.cacheKey),L.destroy()}}function z(L){Y.remove(L)}function A(){Y.dispose()}return{getParameters:O,getProgramCacheKey:M,getUniforms:V,acquireProgram:k,releaseProgram:D,releaseShaderCache:z,programs:U,dispose:A}}function FO(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function W(H){J.delete(H)}function Z(H,Y,X){J.get(H)[Y]=X}function K(){J=new WeakMap}return{has:Q,get:$,remove:W,update:Z,dispose:K}}function OO(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function $Y(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function WY(){let J=[],Q=0,$=[],W=[],Z=[];function K(){Q=0,$.length=0,W.length=0,Z.length=0}function H(E){let F=0;if(E.isInstancedMesh)F+=2;if(E.isSkinnedMesh)F+=1;return F}function Y(E,F,O,M,q,R){let V=J[Q];if(V===void 0)V={id:E.id,object:E,geometry:F,material:O,materialVariant:H(E),groupOrder:M,renderOrder:E.renderOrder,z:q,group:R},J[Q]=V;else V.id=E.id,V.object=E,V.geometry=F,V.material=O,V.materialVariant=H(E),V.groupOrder=M,V.renderOrder=E.renderOrder,V.z=q,V.group=R;return Q++,V}function X(E,F,O,M,q,R,V){if(V.reversedDepth===!0)q=-q;let k=Y(E,F,O,M,q,R);if(O.transmission>0)W.push(k);else if(O.transparent===!0)Z.push(k);else $.push(k)}function U(E,F,O,M,q,R){let V=Y(E,F,O,M,q,R);if(O.transmission>0)W.unshift(V);else if(O.transparent===!0)Z.unshift(V);else $.unshift(V)}function G(E,F){if($.length>1)$.sort(E||OO);if(W.length>1)W.sort(F||$Y);if(Z.length>1)Z.sort(F||$Y)}function N(){for(let E=Q,F=J.length;E<F;E++){let O=J[E];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:$,transmissive:W,transparent:Z,init:K,push:X,unshift:U,finish:N,sort:G}}function qO(){let J=new WeakMap;function Q(W,Z){let K=J.get(W),H;if(K===void 0)H=new WY,J.set(W,[H]);else if(Z>=K.length)H=new WY,K.push(H);else H=K[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function RO(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new P,color:new g0};break;case"SpotLight":$={position:new P,direction:new P,color:new g0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new P,color:new g0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new P,skyColor:new g0,groundColor:new g0};break;case"RectAreaLight":$={color:new g0,position:new P,halfWidth:new P,halfHeight:new P};break}return J[Q.id]=$,$}}}function MO(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var LO=0;function VO(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function DO(J){let Q=new RO,$=MO(),W={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)W.probe.push(new P);let Z=new P,K=new s0,H=new s0;function Y(U){let G=0,N=0,E=0;for(let g=0;g<9;g++)W.probe[g].set(0,0,0);let F=0,O=0,M=0,q=0,R=0,V=0,k=0,D=0,z=0,A=0,L=0,B=0,T=0,f=0;U.sort(VO);for(let g=0,s=U.length;g<s;g++){let S=U[g],u=S.color,i=S.intensity,h=S.distance,Z0=null;if(S.shadow&&S.shadow.map)if(S.shadow.map.texture.format===n9)Z0=S.shadow.map.texture;else Z0=S.shadow.map.depthTexture||S.shadow.map.texture;if(S.isAmbientLight)G+=u.r*i,N+=u.g*i,E+=u.b*i;else if(S.isLightProbe){for(let c=0;c<9;c++)W.probe[c].addScaledVector(S.sh.coefficients[c],i);f++}else if(S.isSunLight){let c=Q.get(S);if(c.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let r=S.shadow,W0=$.get(S);W0.shadowIntensity=r.intensity,W0.shadowBias=r.bias,W0.shadowNormalBias=r.normalBias,W0.shadowRadius=r.radius,W0.shadowMapSize.copy(r.mapSize).multiply(r.getFrameExtents()),W.sunShadow[O]=W0,W.sunShadowMap[O]=Z0;let T0=r.getViewportCount();for(let l=0;l<T0;l++)W.sunShadowMatrix[M+l]=r.getMatrix(l),W.sunShadowCascade[M+l]=r._cascadeData[l];M+=T0,O++}W.sun[F]=c,F++}else if(S.isDirectionalLight){let c=Q.get(S);if(c.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let r=S.shadow,W0=$.get(S);W0.shadowIntensity=r.intensity,W0.shadowBias=r.bias,W0.shadowNormalBias=r.normalBias,W0.shadowRadius=r.radius,W0.shadowMapSize=r.mapSize,W.directionalShadow[q]=W0,W.directionalShadowMap[q]=Z0,W.directionalShadowMatrix[q]=S.shadow.matrix,z++}W.directional[q]=c,q++}else if(S.isSpotLight){let c=Q.get(S);c.position.setFromMatrixPosition(S.matrixWorld),c.color.copy(u).multiplyScalar(i),c.distance=h,c.coneCos=Math.cos(S.angle),c.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),c.decay=S.decay,W.spot[V]=c;let r=S.shadow;if(S.map){if(W.spotLightMap[B]=S.map,B++,r.updateMatrices(S),S.castShadow)T++}if(W.spotLightMatrix[V]=r.matrix,S.castShadow){let W0=$.get(S);W0.shadowIntensity=r.intensity,W0.shadowBias=r.bias,W0.shadowNormalBias=r.normalBias,W0.shadowRadius=r.radius,W0.shadowMapSize=r.mapSize,W.spotShadow[V]=W0,W.spotShadowMap[V]=Z0,L++}V++}else if(S.isRectAreaLight){let c=Q.get(S);c.color.copy(u).multiplyScalar(i),c.halfWidth.set(S.width*0.5,0,0),c.halfHeight.set(0,S.height*0.5,0),W.rectArea[k]=c,k++}else if(S.isPointLight){let c=Q.get(S);if(c.color.copy(S.color).multiplyScalar(S.intensity),c.distance=S.distance,c.decay=S.decay,S.castShadow){let r=S.shadow,W0=$.get(S);W0.shadowIntensity=r.intensity,W0.shadowBias=r.bias,W0.shadowNormalBias=r.normalBias,W0.shadowRadius=r.radius,W0.shadowMapSize=r.mapSize,W0.shadowCameraNear=r.camera.near,W0.shadowCameraFar=r.camera.far,W.pointShadow[R]=W0,W.pointShadowMap[R]=Z0,W.pointShadowMatrix[R]=S.shadow.matrix,A++}W.point[R]=c,R++}else if(S.isHemisphereLight){let c=Q.get(S);c.skyColor.copy(S.color).multiplyScalar(i),c.groundColor.copy(S.groundColor).multiplyScalar(i),W.hemi[D]=c,D++}}if(k>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=M0.LTC_FLOAT_1,W.rectAreaLTC2=M0.LTC_FLOAT_2;else W.rectAreaLTC1=M0.LTC_HALF_1,W.rectAreaLTC2=M0.LTC_HALF_2;W.ambient[0]=G,W.ambient[1]=N,W.ambient[2]=E;let w=W.hash;if(w.sunLength!==F||w.directionalLength!==q||w.pointLength!==R||w.spotLength!==V||w.rectAreaLength!==k||w.hemiLength!==D||w.numSunShadows!==O||w.numDirectionalShadows!==z||w.numPointShadows!==A||w.numSpotShadows!==L||w.numSpotMaps!==B||w.numLightProbes!==f)W.sun.length=F,W.directional.length=q,W.spot.length=V,W.rectArea.length=k,W.point.length=R,W.hemi.length=D,W.sunShadow.length=O,W.sunShadowMap.length=O,W.sunShadowMatrix.length=M,W.sunShadowCascade.length=M,W.directionalShadow.length=z,W.directionalShadowMap.length=z,W.directionalShadowMatrix.length=z,W.pointShadow.length=A,W.pointShadowMap.length=A,W.pointShadowMatrix.length=A,W.spotShadow.length=L,W.spotShadowMap.length=L,W.spotLightMatrix.length=L+B-T,W.spotLightMap.length=B,W.numSpotLightShadowsWithMaps=T,W.numLightProbes=f,w.sunLength=F,w.directionalLength=q,w.pointLength=R,w.spotLength=V,w.rectAreaLength=k,w.hemiLength=D,w.numSunShadows=O,w.numDirectionalShadows=z,w.numPointShadows=A,w.numSpotShadows=L,w.numSpotMaps=B,w.numLightProbes=f,W.version=LO++}function X(U,G){let N=0,E=0,F=0,O=0,M=0,q=0,R=G.matrixWorldInverse;for(let V=0,k=U.length;V<k;V++){let D=U[V];if(D.isSunLight){let z=W.sun[N];z.direction.setFromMatrixPosition(D.matrixWorld),z.direction.transformDirection(R),N++}else if(D.isDirectionalLight){let z=W.directional[E];z.direction.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition(D.target.matrixWorld),z.direction.sub(Z),z.direction.transformDirection(R),E++}else if(D.isSpotLight){let z=W.spot[O];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(R),z.direction.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition(D.target.matrixWorld),z.direction.sub(Z),z.direction.transformDirection(R),O++}else if(D.isRectAreaLight){let z=W.rectArea[M];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(R),H.identity(),K.copy(D.matrixWorld),K.premultiply(R),H.extractRotation(K),z.halfWidth.set(D.width*0.5,0,0),z.halfHeight.set(0,D.height*0.5,0),z.halfWidth.applyMatrix4(H),z.halfHeight.applyMatrix4(H),M++}else if(D.isPointLight){let z=W.point[F];z.position.setFromMatrixPosition(D.matrixWorld),z.position.applyMatrix4(R),F++}else if(D.isHemisphereLight){let z=W.hemi[q];z.direction.setFromMatrixPosition(D.matrixWorld),z.direction.transformDirection(R),q++}}}return{setup:Y,setupView:X,state:W}}function ZY(J){let Q=new DO(J),$=[],W=[],Z=[];function K(N){G.camera=N,$.length=0,W.length=0,Z.length=0}function H(N){if(N.isLightProbeGrid)Z.push(N);else $.push(N)}function Y(N){W.push(N)}function X(){Q.setup($),Z.sort((N,E)=>N.priority-E.priority||N.id-E.id)}function U(N){Q.setupView($,N)}let G={lightsArray:$,shadowsArray:W,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:G,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function BO(J){let Q=new WeakMap;function $(Z,K=0){let H=Q.get(Z),Y;if(H===void 0)Y=new ZY(J),Q.set(Z,[Y]);else if(K>=H.length)Y=new ZY(J),H.push(Y);else Y=H[K];return Y}function W(){Q=new WeakMap}return{get:$,dispose:W}}var _O=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CO=`uniform sampler2D shadow_pass;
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
}`,kO=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],zO=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],KY=new s0,c1=new P,aZ=new P;function AO(J,Q,$){let W=new l9,Z=new C0,K=new C0,H=new B7,Y=new fZ,X=new hZ,U={},G=$.maxTextureSize,N={[N9]:L8,[L8]:N9,[h7]:h7},E=new c7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new C0},radius:{value:4}},vertexShader:_O,fragmentShader:CO}),F=E.clone();F.defines.HORIZONTAL_PASS=1;let O=new x7;O.setAttribute("position",new Y8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new W8(O,E),q=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=m9;let R=this.type;this.render=function(A,L,B){if(q.enabled===!1)return;if(q.autoUpdate===!1&&q.needsUpdate===!1)return;if(A.length===0)return;if(this.type===yH)f0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=m9;let T=J.getRenderTarget(),f=J.getActiveCubeFace(),w=J.getActiveMipmapLevel(),g=J.state;if(g.setBlending(u9),g.buffers.depth.getReversed()===!0)g.buffers.color.setClear(0,0,0,0);else g.buffers.color.setClear(1,1,1,1);g.buffers.depth.setTest(!0),g.setScissorTest(!1);let s=R!==this.type;if(s)L.traverse(function(S){if(S.material)if(Array.isArray(S.material))S.material.forEach((u)=>u.needsUpdate=!0);else S.material.needsUpdate=!0});for(let S=0,u=A.length;S<u;S++){let i=A[S],h=i.shadow;if(h===void 0){f0("WebGLShadowMap:",i,"has no shadow.");continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;Z.copy(h.mapSize);let Z0=h.getFrameExtents();if(Z.multiply(Z0),K.copy(h.mapSize),Z.x>G||Z.y>G){if(Z.x>G)K.x=Math.floor(G/Z0.x),Z.x=K.x*Z0.x,h.mapSize.x=K.x;if(Z.y>G)K.y=Math.floor(G/Z0.y),Z.y=K.y*Z0.y,h.mapSize.y=K.y}let c=J.state.buffers.depth.getReversed();if(h.camera._reversedDepth=c,h.map===null||s===!0){if(h.map!==null){if(h.map.depthTexture!==null)h.map.depthTexture.dispose(),h.map.depthTexture=null;h.map.dispose()}if(this.type===SJ){if(i.isPointLight){f0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}h.map=new T8(Z.x,Z.y,{format:n9,type:C6,minFilter:V8,magFilter:V8,generateMipmaps:!1}),h.map.texture.name=i.name+".shadowMap",h.map.depthTexture=new R9(Z.x,Z.y,n6),h.map.depthTexture.name=i.name+".shadowMapDepth",h.map.depthTexture.format=xJ,h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=F6,h.map.depthTexture.magFilter=F6}else{if(i.isPointLight)h.map=new D$(Z.x),h.map.depthTexture=new K$(Z.x,F9);else h.map=new T8(Z.x,Z.y),h.map.depthTexture=new R9(Z.x,Z.y,F9);if(h.map.depthTexture.name=i.name+".shadowMap",h.map.depthTexture.format=xJ,this.type===m9)h.map.depthTexture.compareFunction=c?OZ:FZ,h.map.depthTexture.minFilter=V8,h.map.depthTexture.magFilter=V8;else h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=F6,h.map.depthTexture.magFilter=F6}h.camera.updateProjectionMatrix()}if(h.map.isWebGLCubeRenderTarget!==!0&&(h.map.width!==Z.x||h.map.height!==Z.y))h.map.setSize(Z.x,Z.y);let r=h.map.isWebGLCubeRenderTarget?6:h.getViewportCount();if(i.isPointLight!==!0)h.updateMatrices(i,B);let W0=(h.camera.layers.mask&4294967294)!==0?h.camera.layers:B.layers;for(let T0=0;T0<r;T0++){let l=h.getCamera(T0);if(i.isPointLight){let{camera:t,matrix:q0}=h,A0=i.distance||t.far;if(A0!==t.far)t.far=A0,t.updateProjectionMatrix();c1.setFromMatrixPosition(i.matrixWorld),t.position.copy(c1),aZ.copy(t.position),aZ.add(kO[T0]),t.up.copy(zO[T0]),t.lookAt(aZ),t.updateMatrixWorld(),q0.makeTranslation(-c1.x,-c1.y,-c1.z),KY.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),h._frustum.setFromProjectionMatrix(KY,t.coordinateSystem,t.reversedDepth)}if(h.map.isWebGLCubeRenderTarget)J.setRenderTarget(h.map,T0),J.clear();else{if(T0===0)J.setRenderTarget(h.map),J.clear();let t=h.getViewport(T0);H.set(K.x*t.x,K.y*t.y,K.x*t.z,K.y*t.w),g.viewport(H)}W=h.getFrustum(T0),D(L,B,l,i,W0,this.type)}if(h.isPointLightShadow!==!0&&this.type===SJ)V(h,B);h.needsUpdate=!1}R=this.type,q.needsUpdate=!1,J.setRenderTarget(T,f,w)};function V(A,L){let B=Q.update(M);if(E.defines.VSM_SAMPLES!==A.blurSamples)E.defines.VSM_SAMPLES=A.blurSamples,F.defines.VSM_SAMPLES=A.blurSamples,E.needsUpdate=!0,F.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new T8(Z.x,Z.y,{format:n9,type:C6});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);E.uniforms.shadow_pass.value=A.map.depthTexture,E.uniforms.resolution.value.set(A.map.width,A.map.height),E.uniforms.radius.value=A.radius,J.setRenderTarget(A.mapPass),J.clear(),J.renderBufferDirect(L,null,B,E,M,null),F.uniforms.shadow_pass.value=A.mapPass.texture,F.uniforms.resolution.value.set(A.map.width,A.map.height),F.uniforms.radius.value=A.radius,J.setRenderTarget(A.map),J.clear(),J.renderBufferDirect(L,null,B,F,M,null)}function k(A,L,B,T){let f=null,w=B.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)f=w;else if(f=B.isPointLight===!0?X:Y,J.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let g=f.uuid,s=L.uuid,S=U[g];if(S===void 0)S={},U[g]=S;let u=S[s];if(u===void 0)u=f.clone(),S[s]=u,L.addEventListener("dispose",z);f=u}if(f.visible=L.visible,f.wireframe=L.wireframe,T===SJ)f.side=L.shadowSide!==null?L.shadowSide:L.side;else f.side=L.shadowSide!==null?L.shadowSide:N[L.side];if(f.alphaMap=L.alphaMap,f.alphaTest=L.alphaToCoverage===!0?0.5:L.alphaTest,f.map=L.map,f.clipShadows=L.clipShadows,f.clippingPlanes=L.clippingPlanes,f.clipIntersection=L.clipIntersection,f.displacementMap=L.displacementMap,f.displacementScale=L.displacementScale,f.displacementBias=L.displacementBias,f.wireframeLinewidth=L.wireframeLinewidth,f.linewidth=L.linewidth,B.isPointLight===!0&&f.isMeshDistanceMaterial===!0){let g=J.properties.get(f);g.light=B}return f}function D(A,L,B,T,f,w){if(A.visible===!1)return;if(A.layers.test(f)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&w===SJ)&&(!A.frustumCulled||A.intersectsFrustum(W))){A.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,A.matrixWorld);let S=Q.update(A),u=A.material;if(Array.isArray(u)){let i=S.groups;for(let h=0,Z0=i.length;h<Z0;h++){let c=i[h],r=u[c.materialIndex];if(r&&r.visible){let W0=k(A,r,T,w);A.onBeforeShadow(J,A,L,B,S,W0,c),J.renderBufferDirect(B,null,S,W0,A,c),A.onAfterShadow(J,A,L,B,S,W0,c)}}}else if(u.visible){let i=k(A,u,T,w);A.onBeforeShadow(J,A,L,B,S,i,null),J.renderBufferDirect(B,null,S,i,A,null),A.onAfterShadow(J,A,L,B,S,i,null)}}}let s=A.children;for(let S=0,u=s.length;S<u;S++)D(s[S],L,B,T,f,w)}function z(A){A.target.removeEventListener("dispose",z);for(let B in U){let T=U[B],f=A.target.uuid;if(f in T)T[f].dispose(),delete T[f]}}}function IO(J,Q){function $(){let j=!1,o=new B7,n=null,K0=new B7(0,0,0,0);return{setMask:function(H0){if(n!==H0&&!j)J.colorMask(H0,H0,H0,H0),n=H0},setLocked:function(H0){j=H0},setClear:function(H0,O0,b0,h0,V0){if(V0===!0)H0*=h0,O0*=h0,b0*=h0;if(o.set(H0,O0,b0,h0),K0.equals(o)===!1)J.clearColor(H0,O0,b0,h0),K0.copy(o)},reset:function(){j=!1,n=null,K0.set(-1,0,0,0)}}}function W(){let j=!1,o=!1,n=null,K0=null,H0=null;return{setReversed:function(O0){if(o!==O0){let b0=Q.get("EXT_clip_control");if(O0)b0.clipControlEXT(b0.LOWER_LEFT_EXT,b0.ZERO_TO_ONE_EXT);else b0.clipControlEXT(b0.LOWER_LEFT_EXT,b0.NEGATIVE_ONE_TO_ONE_EXT);o=O0;let h0=H0;H0=null,this.setClear(h0)}},getReversed:function(){return o},setTest:function(O0){if(O0)k0(J.DEPTH_TEST);else X7(J.DEPTH_TEST)},setMask:function(O0){if(n!==O0&&!j)J.depthMask(O0),n=O0},setFunc:function(O0){if(o)O0=I5[O0];if(K0!==O0){switch(O0){case Q5:J.depthFunc(J.NEVER);break;case $5:J.depthFunc(J.ALWAYS);break;case W5:J.depthFunc(J.LESS);break;case VW:J.depthFunc(J.LEQUAL);break;case Z5:J.depthFunc(J.EQUAL);break;case K5:J.depthFunc(J.GEQUAL);break;case H5:J.depthFunc(J.GREATER);break;case Y5:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}K0=O0}},setLocked:function(O0){j=O0},setClear:function(O0){if(H0!==O0){if(H0=O0,o)O0=1-O0;J.clearDepth(O0)}},reset:function(){j=!1,n=null,K0=null,H0=null,o=!1}}}function Z(){let j=!1,o=null,n=null,K0=null,H0=null,O0=null,b0=null,h0=null,V0=null;return{setTest:function(l0){if(!j)if(l0)k0(J.STENCIL_TEST);else X7(J.STENCIL_TEST)},setMask:function(l0){if(o!==l0&&!j)J.stencilMask(l0),o=l0},setFunc:function(l0,J7,D0){if(n!==l0||K0!==J7||H0!==D0)J.stencilFunc(l0,J7,D0),n=l0,K0=J7,H0=D0},setOp:function(l0,J7,D0){if(O0!==l0||b0!==J7||h0!==D0)J.stencilOp(l0,J7,D0),O0=l0,b0=J7,h0=D0},setLocked:function(l0){j=l0},setClear:function(l0){if(V0!==l0)J.clearStencil(l0),V0=l0},reset:function(){j=!1,o=null,n=null,K0=null,H0=null,O0=null,b0=null,h0=null,V0=null}}}let K=new $,H=new W,Y=new Z,X={},U=new WeakMap,G={},N={},E={},F=new WeakMap,O=[],M=null,q=!1,R=null,V=null,k=null,D=null,z=null,A=null,L=null,B=new g0(0,0,0),T=0,f=!1,w=null,g=null,s=null,S=null,u=null,i=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),h=!1,Z0=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)Z0=parseFloat(/^WebGL (\d)/.exec(c)[1]),h=Z0>=1;else if(c.indexOf("OpenGL ES")!==-1)Z0=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),h=Z0>=2;let r=null,W0={},T0=J.getParameter(J.SCISSOR_BOX),l=J.getParameter(J.VIEWPORT),t=new B7().fromArray(T0),q0=new B7().fromArray(l);function A0(j,o,n,K0){let H0=new Uint8Array(4),O0=J.createTexture();J.bindTexture(j,O0),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let b0=0;b0<n;b0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(o,0,J.RGBA,1,1,K0,0,J.RGBA,J.UNSIGNED_BYTE,H0);else J.texImage2D(o+b0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,H0);return O0}let j0={};j0[J.TEXTURE_2D]=A0(J.TEXTURE_2D,J.TEXTURE_2D,1),j0[J.TEXTURE_CUBE_MAP]=A0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),j0[J.TEXTURE_2D_ARRAY]=A0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),j0[J.TEXTURE_3D]=A0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),k0(J.DEPTH_TEST),H.setFunc(VW),m8(!1),l7(RW),k0(J.CULL_FACE),S7(u9);function k0(j){if(G[j]!==!0)J.enable(j),G[j]=!0}function X7(j){if(G[j]!==!1)J.disable(j),G[j]=!1}function e0(j,o){if(E[j]!==o){if(J.bindFramebuffer(j,o),E[j]=o,j===J.DRAW_FRAMEBUFFER)E[J.FRAMEBUFFER]=o;if(j===J.FRAMEBUFFER)E[J.DRAW_FRAMEBUFFER]=o;return!0}return!1}function i0(j,o){let n=O,K0=!1;if(j){if(n=F.get(o),n===void 0)n=[],F.set(o,n);let H0=j.textures;if(n.length!==H0.length||n[0]!==J.COLOR_ATTACHMENT0){for(let O0=0,b0=H0.length;O0<b0;O0++)n[O0]=J.COLOR_ATTACHMENT0+O0;n.length=H0.length,K0=!0}}else if(n[0]!==J.BACK)n[0]=J.BACK,K0=!0;if(K0)J.drawBuffers(n)}function L7(j){if(M!==j)return J.useProgram(j),M=j,!0;return!1}let t0={[jJ]:J.FUNC_ADD,[hH]:J.FUNC_SUBTRACT,[xH]:J.FUNC_REVERSE_SUBTRACT};t0[bH]=J.MIN,t0[gH]=J.MAX;let w7={[pH]:J.ZERO,[lH]:J.ONE,[mH]:J.SRC_COLOR,[dH]:J.SRC_ALPHA,[aH]:J.SRC_ALPHA_SATURATE,[iH]:J.DST_COLOR,[nH]:J.DST_ALPHA,[uH]:J.ONE_MINUS_SRC_COLOR,[cH]:J.ONE_MINUS_SRC_ALPHA,[oH]:J.ONE_MINUS_DST_COLOR,[sH]:J.ONE_MINUS_DST_ALPHA,[rH]:J.CONSTANT_COLOR,[tH]:J.ONE_MINUS_CONSTANT_COLOR,[eH]:J.CONSTANT_ALPHA,[J5]:J.ONE_MINUS_CONSTANT_ALPHA};function S7(j,o,n,K0,H0,O0,b0,h0,V0,l0){if(j===u9){if(q===!0)X7(J.BLEND),q=!1;return}if(q===!1)k0(J.BLEND),q=!0;if(j!==fH){if(j!==R||l0!==f){if(V!==jJ||z!==jJ)J.blendEquation(J.FUNC_ADD),V=jJ,z=jJ;if(l0)switch(j){case _1:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case C1:J.blendFunc(J.ONE,J.ONE);break;case MW:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case LW:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:c0("WebGLState: Invalid blending: ",j);break}else switch(j){case _1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case C1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case MW:c0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case LW:c0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:c0("WebGLState: Invalid blending: ",j);break}k=null,D=null,A=null,L=null,B.set(0,0,0),T=0,R=j,f=l0}return}if(H0=H0||o,O0=O0||n,b0=b0||K0,o!==V||H0!==z)J.blendEquationSeparate(t0[o],t0[H0]),V=o,z=H0;if(n!==k||K0!==D||O0!==A||b0!==L)J.blendFuncSeparate(w7[n],w7[K0],w7[O0],w7[b0]),k=n,D=K0,A=O0,L=b0;if(h0.equals(B)===!1||V0!==T)J.blendColor(h0.r,h0.g,h0.b,V0),B.copy(h0),T=V0;R=j,f=!1}function K8(j,o){j.side===h7?X7(J.CULL_FACE):k0(J.CULL_FACE);let n=j.side===L8;if(o)n=!n;m8(n),j.blending===_1&&j.transparent===!1?S7(u9):S7(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),H.setFunc(j.depthFunc),H.setTest(j.depthTest),H.setMask(j.depthWrite),K.setMask(j.colorWrite);let K0=j.stencilWrite;if(Y.setTest(K0),K0)Y.setMask(j.stencilWriteMask),Y.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),Y.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);v8(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?k0(J.SAMPLE_ALPHA_TO_COVERAGE):X7(J.SAMPLE_ALPHA_TO_COVERAGE)}function m8(j){if(w!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);w=j}}function l7(j){if(j!==jH){if(k0(J.CULL_FACE),j!==g)if(j===RW)J.cullFace(J.BACK);else if(j===vH)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else X7(J.CULL_FACE);g=j}function N8(j){if(j!==s){if(h)J.lineWidth(j);s=j}}function v8(j,o,n){if(j){if(k0(J.POLYGON_OFFSET_FILL),S!==o||u!==n){if(S=o,u=n,H.getReversed())o=-o,n=-n;J.polygonOffset(o,n)}}else X7(J.POLYGON_OFFSET_FILL)}function y8(j){if(j)k0(J.SCISSOR_TEST);else X7(J.SCISSOR_TEST)}function Y6(j){if(j===void 0)j=J.TEXTURE0+i-1;if(r!==j)J.activeTexture(j),r=j}function y(j,o,n){if(n===void 0)if(r===null)n=J.TEXTURE0+i-1;else n=r;let K0=W0[n];if(K0===void 0)K0={type:void 0,texture:void 0},W0[n]=K0;if(K0.type!==j||K0.texture!==o){if(r!==n)J.activeTexture(n),r=n;J.bindTexture(j,o||j0[j]),K0.type=j,K0.texture=o}}function X6(){let j=W0[r];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function V7(){try{J.compressedTexImage2D(...arguments)}catch(j){c0("WebGLState:",j)}}function e7(){try{J.compressedTexImage3D(...arguments)}catch(j){c0("WebGLState:",j)}}function R0(){try{J.texSubImage2D(...arguments)}catch(j){c0("WebGLState:",j)}}function I7(){try{J.texSubImage3D(...arguments)}catch(j){c0("WebGLState:",j)}}function u0(){try{J.compressedTexSubImage2D(...arguments)}catch(j){c0("WebGLState:",j)}}function a0(){try{J.compressedTexSubImage3D(...arguments)}catch(j){c0("WebGLState:",j)}}function F8(){try{J.texStorage2D(...arguments)}catch(j){c0("WebGLState:",j)}}function I(){try{J.texStorage3D(...arguments)}catch(j){c0("WebGLState:",j)}}function _(){try{J.texImage2D(...arguments)}catch(j){c0("WebGLState:",j)}}function x(){try{J.texImage3D(...arguments)}catch(j){c0("WebGLState:",j)}}function $0(j){if(N[j]!==void 0)return N[j];else return J.getParameter(j)}function e(j,o){if(N[j]!==o)J.pixelStorei(j,o),N[j]=o}function X0(j){if(t.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),t.copy(j)}function N0(j){if(q0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),q0.copy(j)}function d(j,o){let n=U.get(o);if(n===void 0)n=new WeakMap,U.set(o,n);let K0=n.get(j);if(K0===void 0)K0=J.getUniformBlockIndex(o,j.name),J.uniformBlockBinding(o,K0,K0),n.set(j,K0)}function a(j,o,n){let H0=U.get(o).get(j);if(X[H0]!==n)J.bindBufferBase(J.UNIFORM_BUFFER,H0,n),X[H0]=n}function U0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},N={},r=null,W0={},E={},X={},F=new WeakMap,O=[],M=null,q=!1,R=null,V=null,k=null,D=null,z=null,A=null,L=null,B=new g0(0,0,0),T=0,f=!1,w=null,g=null,s=null,S=null,u=null,t.set(0,0,J.canvas.width,J.canvas.height),q0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:k0,disable:X7,bindFramebuffer:e0,drawBuffers:i0,useProgram:L7,setBlending:S7,setMaterial:K8,setFlipSided:m8,setCullFace:l7,setLineWidth:N8,setPolygonOffset:v8,setScissorTest:y8,activeTexture:Y6,bindTexture:y,unbindTexture:X6,compressedTexImage2D:V7,compressedTexImage3D:e7,texImage2D:_,texImage3D:x,pixelStorei:e,getParameter:$0,updateUBOMapping:d,uniformBlockBinding:a,texStorage2D:F8,texStorage3D:I,texSubImage2D:R0,texSubImage3D:I7,compressedTexSubImage2D:u0,compressedTexSubImage3D:a0,scissor:X0,viewport:N0,reset:U0}}function TO(J,Q,$,W,Z,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new C0,G=new WeakMap,N=new Set,E,F=new WeakMap,O=new Set,M=new FinalizationRegistry((I)=>O.delete(I)),q=!1;try{q=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function R(I,_){return q?new OffscreenCanvas(I,_):TJ("canvas")}function V(I,_,x){let $0=1,e=F8(I);if(e.width>x||e.height>x)$0=x/Math.max(e.width,e.height);if($0<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X0=Math.floor($0*e.width),N0=Math.floor($0*e.height);if(E===void 0)E=R(X0,N0);let d=_?R(X0,N0):E;return d.width=X0,d.height=N0,d.getContext("2d").drawImage(I,0,0,X0,N0),f0("WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+X0+"x"+N0+")."),d}else{if("data"in I)f0("WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+").");return I}return I}function k(I){return I.generateMipmaps}function D(I){J.generateMipmap(I)}function z(I){if(I.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function A(I,_,x,$0,e,X0=!1){if(I!==null){if(J[I]!==void 0)return J[I];f0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let N0;if($0){if(N0=Q.get("EXT_texture_norm16"),!N0)f0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let d=_;if(_===J.RED){if(x===J.FLOAT)d=J.R32F;if(x===J.HALF_FLOAT)d=J.R16F;if(x===J.UNSIGNED_BYTE)d=J.R8;if(x===J.UNSIGNED_SHORT&&N0)d=N0.R16_EXT;if(x===J.SHORT&&N0)d=N0.R16_SNORM_EXT}if(_===J.RED_INTEGER){if(x===J.UNSIGNED_BYTE)d=J.R8UI;if(x===J.UNSIGNED_SHORT)d=J.R16UI;if(x===J.UNSIGNED_INT)d=J.R32UI;if(x===J.BYTE)d=J.R8I;if(x===J.SHORT)d=J.R16I;if(x===J.INT)d=J.R32I}if(_===J.RG){if(x===J.FLOAT)d=J.RG32F;if(x===J.HALF_FLOAT)d=J.RG16F;if(x===J.UNSIGNED_BYTE)d=J.RG8;if(x===J.UNSIGNED_SHORT&&N0)d=N0.RG16_EXT;if(x===J.SHORT&&N0)d=N0.RG16_SNORM_EXT}if(_===J.RG_INTEGER){if(x===J.UNSIGNED_BYTE)d=J.RG8UI;if(x===J.UNSIGNED_SHORT)d=J.RG16UI;if(x===J.UNSIGNED_INT)d=J.RG32UI;if(x===J.BYTE)d=J.RG8I;if(x===J.SHORT)d=J.RG16I;if(x===J.INT)d=J.RG32I}if(_===J.RGB_INTEGER){if(x===J.UNSIGNED_BYTE)d=J.RGB8UI;if(x===J.UNSIGNED_SHORT)d=J.RGB16UI;if(x===J.UNSIGNED_INT)d=J.RGB32UI;if(x===J.BYTE)d=J.RGB8I;if(x===J.SHORT)d=J.RGB16I;if(x===J.INT)d=J.RGB32I}if(_===J.RGBA_INTEGER){if(x===J.UNSIGNED_BYTE)d=J.RGBA8UI;if(x===J.UNSIGNED_SHORT)d=J.RGBA16UI;if(x===J.UNSIGNED_INT)d=J.RGBA32UI;if(x===J.BYTE)d=J.RGBA8I;if(x===J.SHORT)d=J.RGBA16I;if(x===J.INT)d=J.RGBA32I}if(_===J.RGB){if(x===J.UNSIGNED_SHORT&&N0)d=N0.RGB16_EXT;if(x===J.SHORT&&N0)d=N0.RGB16_SNORM_EXT;if(x===J.UNSIGNED_INT_5_9_9_9_REV)d=J.RGB9_E5;if(x===J.UNSIGNED_INT_10F_11F_11F_REV)d=J.R11F_G11F_B10F}if(_===J.RGBA){let a=X0?NZ:$7.getTransfer(e);if(x===J.FLOAT)d=J.RGBA32F;if(x===J.HALF_FLOAT)d=J.RGBA16F;if(x===J.UNSIGNED_BYTE)d=a===z7?J.SRGB8_ALPHA8:J.RGBA8;if(x===J.UNSIGNED_SHORT&&N0)d=N0.RGBA16_EXT;if(x===J.SHORT&&N0)d=N0.RGBA16_SNORM_EXT;if(x===J.UNSIGNED_SHORT_4_4_4_4)d=J.RGBA4;if(x===J.UNSIGNED_SHORT_5_5_5_1)d=J.RGB5_A1}if(d===J.R16F||d===J.R32F||d===J.RG16F||d===J.RG32F||d===J.RGBA16F||d===J.RGBA32F)Q.get("EXT_color_buffer_float");return d}function L(I,_){let x;if(I){if(_===null||_===F9||_===c9)x=J.DEPTH24_STENCIL8;else if(_===n6)x=J.DEPTH32F_STENCIL8;else if(_===z1)x=J.DEPTH24_STENCIL8,f0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===F9||_===c9)x=J.DEPTH_COMPONENT24;else if(_===n6)x=J.DEPTH_COMPONENT32F;else if(_===z1)x=J.DEPTH_COMPONENT16;return x}function B(I,_){if(k(I)===!0||I.isFramebufferTexture&&I.minFilter!==F6&&I.minFilter!==V8)return Math.log2(Math.max(_.width,_.height))+1;else if(I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return _.mipmaps.length;else return 1}function T(I){let _=new WeakRef(I);W.get(I).__ref=_,O.add(_),M.register(I,_,_)}function f(I){let _=W.get(I).__ref;if(_===void 0)return;O.delete(_),M.unregister(_)}function w(I){s(I.target)}function g(I){S(I.target)}function s(I){if(I.removeEventListener("dispose",w),f(I),i(I),I.isVideoTexture)G.delete(I);if(I.isHTMLTexture)N.delete(I)}function S(I){I.removeEventListener("dispose",g),f(I),Z0(I)}function u(){for(let I of O){let _=I.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)S(_);else s(_)}O.clear(),N.clear()}function i(I){let _=W.get(I);if(_.__webglInit===void 0)return;let x=I.source,$0=F.get(x);if($0){let e=$0[_.__cacheKey];if(e.usedTimes--,e.usedTimes===0)h(I);if(Object.keys($0).length===0)F.delete(x)}W.remove(I)}function h(I){let _=W.get(I);J.deleteTexture(_.__webglTexture);let x=I.source,$0=F.get(x);delete $0[_.__cacheKey],H.memory.textures--}function Z0(I){let _=W.get(I);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let x=I.depthTexture;if(x&&x.renderTarget===I)s(x);if(I.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(_.__webglFramebuffer[e]))for(let X0=0;X0<_.__webglFramebuffer[e].length;X0++)J.deleteFramebuffer(_.__webglFramebuffer[e][X0]);else J.deleteFramebuffer(_.__webglFramebuffer[e]);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer[e])}else{if(Array.isArray(_.__webglFramebuffer))for(let e=0;e<_.__webglFramebuffer.length;e++)J.deleteFramebuffer(_.__webglFramebuffer[e]);else J.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)J.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let e=0;e<_.__webglColorRenderbuffer.length;e++)if(_.__webglColorRenderbuffer[e])J.deleteRenderbuffer(_.__webglColorRenderbuffer[e])}if(_.__webglDepthRenderbuffer)J.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let $0=I.textures;for(let e=0,X0=$0.length;e<X0;e++){let N0=W.get($0[e]);if(N0.__webglTexture)J.deleteTexture(N0.__webglTexture),H.memory.textures--;W.remove($0[e])}W.remove(I)}let c=0;function r(){c=0}function W0(){return c}function T0(I){c=I}function l(){let I=c;if(I>=Z.maxTextures)f0("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+Z.maxTextures);return c+=1,I}function t(I){let _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.mipmapsAutoUpdate),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function q0(I,_){let x=W.get(I);if(I.isVideoTexture)u0(I);if(I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&x.__version!==I.version){let $0=I.image;if($0===null)f0("WebGLRenderer: Texture marked for update but no image data found.");else if($0.complete===!1)f0("WebGLRenderer: Texture marked for update but image is incomplete");else{K8(x,I,_);return}}else if(I.isExternalTexture)x.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,x.__webglTexture,J.TEXTURE0+_)}function A0(I,_){let x=W.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&x.__version!==I.version){K8(x,I,_);return}else if(I.isExternalTexture)x.__webglTexture=I.sourceTexture?I.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,x.__webglTexture,J.TEXTURE0+_)}function j0(I,_){let x=W.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&x.__version!==I.version){K8(x,I,_);return}$.bindTexture(J.TEXTURE_3D,x.__webglTexture,J.TEXTURE0+_)}function k0(I,_){let x=W.get(I);if(I.version>0&&x.__version!==I.version){m8(x,I,_);return}$.bindTexture(J.TEXTURE_CUBE_MAP,x.__webglTexture,J.TEXTURE0+_)}let X7={[c6]:J.REPEAT,[fJ]:J.CLAMP_TO_EDGE,[xQ]:J.MIRRORED_REPEAT},e0={[F6]:J.NEAREST,[bQ]:J.NEAREST_MIPMAP_NEAREST,[d9]:J.NEAREST_MIPMAP_LINEAR,[V8]:J.LINEAR,[hJ]:J.LINEAR_MIPMAP_NEAREST,[O6]:J.LINEAR_MIPMAP_LINEAR},i0={[V5]:J.NEVER,[qZ]:J.ALWAYS,[D5]:J.LESS,[FZ]:J.LEQUAL,[B5]:J.EQUAL,[OZ]:J.GEQUAL,[_5]:J.GREATER,[C5]:J.NOTEQUAL};function L7(I,_){if(_.type===n6&&Q.has("OES_texture_float_linear")===!1&&(_.magFilter===V8||_.magFilter===hJ||_.magFilter===d9||_.magFilter===O6||_.minFilter===V8||_.minFilter===hJ||_.minFilter===d9||_.minFilter===O6))f0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(I,J.TEXTURE_WRAP_S,X7[_.wrapS]),J.texParameteri(I,J.TEXTURE_WRAP_T,X7[_.wrapT]),I===J.TEXTURE_3D||I===J.TEXTURE_2D_ARRAY)J.texParameteri(I,J.TEXTURE_WRAP_R,X7[_.wrapR]);if(J.texParameteri(I,J.TEXTURE_MAG_FILTER,e0[_.magFilter]),J.texParameteri(I,J.TEXTURE_MIN_FILTER,e0[_.minFilter]),_.compareFunction)J.texParameteri(I,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(I,J.TEXTURE_COMPARE_FUNC,i0[_.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===F6)return;if(_.minFilter!==d9&&_.minFilter!==O6)return;if(_.type===n6&&Q.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||W.get(_).__currentAnisotropy){let x=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(I,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,Z.getMaxAnisotropy())),W.get(_).__currentAnisotropy=_.anisotropy}}}function t0(I,_){let x=!1;if(I.__webglInit===void 0)I.__webglInit=!0,_.addEventListener("dispose",w),T(_);let $0=_.source,e=F.get($0);if(e===void 0)e={},F.set($0,e);let X0=t(_);if(X0!==I.__cacheKey){if(e[X0]===void 0)e[X0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,x=!0;e[X0].usedTimes++;let N0=e[I.__cacheKey];if(N0!==void 0){if(e[I.__cacheKey].usedTimes--,N0.usedTimes===0)h(_)}I.__cacheKey=X0,I.__webglTexture=e[X0].texture}return x}function w7(I,_,x){return Math.floor(Math.floor(I/x)/_)}function S7(I,_,x,$0){let X0=I.updateRanges;if(X0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,_.width,_.height,x,$0,_.data);else{X0.sort((j,o)=>j.start-o.start);let N0=0;for(let j=1;j<X0.length;j++){let o=X0[N0],n=X0[j],K0=o.start+o.count,H0=w7(n.start,_.width,4),O0=w7(o.start,_.width,4);if(n.start<=K0+1&&H0===O0&&w7(n.start+n.count-1,_.width,4)===H0)o.count=Math.max(o.count,n.start+n.count-o.start);else++N0,X0[N0]=n}X0.length=N0+1;let d=$.getParameter(J.UNPACK_ROW_LENGTH),a=$.getParameter(J.UNPACK_SKIP_PIXELS),U0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,_.width);for(let j=0,o=X0.length;j<o;j++){let n=X0[j],K0=Math.floor(n.start/4),H0=Math.ceil(n.count/4),O0=K0%_.width,b0=Math.floor(K0/_.width),h0=H0,V0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,O0),$.pixelStorei(J.UNPACK_SKIP_ROWS,b0),$.texSubImage2D(J.TEXTURE_2D,0,O0,b0,h0,1,x,$0,_.data)}I.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,d),$.pixelStorei(J.UNPACK_SKIP_PIXELS,a),$.pixelStorei(J.UNPACK_SKIP_ROWS,U0)}}function K8(I,_,x){let $0=J.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)$0=J.TEXTURE_2D_ARRAY;if(_.isData3DTexture)$0=J.TEXTURE_3D;let e=t0(I,_),X0=_.source;$.bindTexture($0,I.__webglTexture,J.TEXTURE0+x);let N0=W.get(X0);if(X0.version!==N0.__version||e===!0){if($.activeTexture(J.TEXTURE0+x),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let V0=$7.getPrimaries($7.workingColorSpace),l0=_.colorSpace===s9?null:$7.getPrimaries(_.colorSpace),J7=_.colorSpace===s9||V0===l0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J7)}$.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment);let a=V(_.image,!1,Z.maxTextureSize);a=a0(_,a);let U0=K.convert(_.format,_.colorSpace),j=K.convert(_.type),o=A(_.internalFormat,U0,j,_.normalized,_.colorSpace,_.isVideoTexture);L7($0,_);let n,K0=_.mipmaps,H0=_.isVideoTexture!==!0,O0=N0.__version===void 0||e===!0,b0=X0.dataReady,h0=B(_,a);if(_.isDepthTexture){if(o=L(_.format===O9,_.type),O0)if(H0)$.texStorage2D(J.TEXTURE_2D,1,o,a.width,a.height);else $.texImage2D(J.TEXTURE_2D,0,o,a.width,a.height,0,U0,j,null)}else if(_.isDataTexture)if(K0.length>0){if(H0&&O0)$.texStorage2D(J.TEXTURE_2D,h0,o,K0[0].width,K0[0].height);for(let V0=0,l0=K0.length;V0<l0;V0++)if(n=K0[V0],H0){if(b0)$.texSubImage2D(J.TEXTURE_2D,V0,0,0,n.width,n.height,U0,j,n.data)}else $.texImage2D(J.TEXTURE_2D,V0,o,n.width,n.height,0,U0,j,n.data);_.generateMipmaps=!1}else if(H0){if(O0)$.texStorage2D(J.TEXTURE_2D,h0,o,a.width,a.height);if(b0)S7(_,a,U0,j)}else $.texImage2D(J.TEXTURE_2D,0,o,a.width,a.height,0,U0,j,a.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(H0&&O0)$.texStorage3D(J.TEXTURE_2D_ARRAY,h0,o,K0[0].width,K0[0].height,a.depth);for(let V0=0,l0=K0.length;V0<l0;V0++)if(n=K0[V0],_.format!==s6)if(U0!==null)if(H0){if(b0)if(_.layerUpdates.size>0){let J7=iZ(n.width,n.height,_.format,_.type);for(let D0 of _.layerUpdates){let D7=n.data.subarray(D0*J7/n.data.BYTES_PER_ELEMENT,(D0+1)*J7/n.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,V0,0,0,D0,n.width,n.height,1,U0,D7)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,V0,0,0,0,n.width,n.height,a.depth,U0,n.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,V0,o,n.width,n.height,a.depth,0,n.data,0,0);else f0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(b0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,V0,0,0,0,n.width,n.height,a.depth,U0,j,n.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,V0,o,n.width,n.height,a.depth,0,U0,j,n.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(H0&&O0)$.texStorage2D(J.TEXTURE_2D,h0,o,K0[0].width,K0[0].height);for(let V0=0,l0=K0.length;V0<l0;V0++)if(n=K0[V0],_.format!==s6)if(U0!==null)if(H0){if(b0)$.compressedTexSubImage2D(J.TEXTURE_2D,V0,0,0,n.width,n.height,U0,n.data)}else $.compressedTexImage2D(J.TEXTURE_2D,V0,o,n.width,n.height,0,n.data);else f0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(H0){if(b0)$.texSubImage2D(J.TEXTURE_2D,V0,0,0,n.width,n.height,U0,j,n.data)}else $.texImage2D(J.TEXTURE_2D,V0,o,n.width,n.height,0,U0,j,n.data)}else if(_.isDataArrayTexture)if(H0){if(O0)$.texStorage3D(J.TEXTURE_2D_ARRAY,h0,o,a.width,a.height,a.depth);if(b0)if(_.layerUpdates.size>0){let V0=iZ(a.width,a.height,_.format,_.type);for(let l0 of _.layerUpdates){let J7=a.data.subarray(l0*V0/a.data.BYTES_PER_ELEMENT,(l0+1)*V0/a.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,l0,a.width,a.height,1,U0,j,J7)}_.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,a.width,a.height,a.depth,U0,j,a.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,o,a.width,a.height,a.depth,0,U0,j,a.data);else if(_.isData3DTexture)if(H0){if(O0)$.texStorage3D(J.TEXTURE_3D,h0,o,a.width,a.height,a.depth);if(b0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,a.width,a.height,a.depth,U0,j,a.data)}else $.texImage3D(J.TEXTURE_3D,0,o,a.width,a.height,a.depth,0,U0,j,a.data);else if(_.isFramebufferTexture){if(O0)if(H0)$.texStorage2D(J.TEXTURE_2D,h0,o,a.width,a.height);else{let{width:V0,height:l0}=a;for(let J7=0;J7<h0;J7++)$.texImage2D(J.TEXTURE_2D,J7,o,V0,l0,0,U0,j,null),V0>>=1,l0>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in J){let V0=J.canvas;if(!V0.hasAttribute("layoutsubtree"))V0.setAttribute("layoutsubtree","true");if(a.parentNode!==V0){V0.appendChild(a),N.add(_),V0.onpaint=(l0)=>{let J7=l0.changedElements;for(let D0 of N)if(J7.includes(D0.image))D0.needsUpdate=!0},V0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,a);else{let{RGBA:J7,RGBA:D0,UNSIGNED_BYTE:D7}=J;J.texElementImage2D(J.TEXTURE_2D,0,J7,D0,D7,a)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(K0.length>0){if(H0&&O0){let V0=F8(K0[0]);$.texStorage2D(J.TEXTURE_2D,h0,o,V0.width,V0.height)}for(let V0=0,l0=K0.length;V0<l0;V0++)if(n=K0[V0],H0){if(b0)$.texSubImage2D(J.TEXTURE_2D,V0,0,0,U0,j,n)}else $.texImage2D(J.TEXTURE_2D,V0,o,U0,j,n);_.generateMipmaps=!1}else if(H0){if(O0){let V0=F8(a);$.texStorage2D(J.TEXTURE_2D,h0,o,V0.width,V0.height)}if(b0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,U0,j,a)}else $.texImage2D(J.TEXTURE_2D,0,o,U0,j,a);if(k(_)&&_.mipmapsAutoUpdate===!0)D($0);if(N0.__version=X0.version,_.onUpdate)_.onUpdate(_)}I.__version=_.version}function m8(I,_,x){if(_.image.length!==6)return;let $0=t0(I,_),e=_.source;$.bindTexture(J.TEXTURE_CUBE_MAP,I.__webglTexture,J.TEXTURE0+x);let X0=W.get(e);if(e.version!==X0.__version||$0===!0){$.activeTexture(J.TEXTURE0+x);let N0=$7.getPrimaries($7.workingColorSpace),d=_.colorSpace===s9?null:$7.getPrimaries(_.colorSpace),a=_.colorSpace===s9||N0===d?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,a);let U0=_.isCompressedTexture||_.image[0].isCompressedTexture,j=_.image[0]&&_.image[0].isDataTexture,o=[];for(let D0=0;D0<6;D0++){if(!U0&&!j)o[D0]=V(_.image[D0],!0,Z.maxCubemapSize);else o[D0]=j?_.image[D0].image:_.image[D0];o[D0]=a0(_,o[D0])}let n=o[0],K0=K.convert(_.format,_.colorSpace),H0=K.convert(_.type),O0=A(_.internalFormat,K0,H0,_.normalized,_.colorSpace),b0=_.isVideoTexture!==!0,h0=X0.__version===void 0||$0===!0,V0=e.dataReady,l0=B(_,n);L7(J.TEXTURE_CUBE_MAP,_);let J7;if(_.isDepthTexture){if(O0=L(_.format===O9,_.type),h0)if(b0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,O0,n.width,n.height);else for(let D0=0;D0<6;D0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,O0,n.width,n.height,0,K0,H0,null)}else if(U0){if(b0&&h0)$.texStorage2D(J.TEXTURE_CUBE_MAP,l0,O0,n.width,n.height);for(let D0=0;D0<6;D0++){J7=o[D0].mipmaps;for(let D7=0;D7<J7.length;D7++){let J8=J7[D7];if(_.format!==s6)if(K0!==null)if(b0){if(V0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,D7,0,0,J8.width,J8.height,K0,J8.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,D7,O0,J8.width,J8.height,0,J8.data);else f0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(b0){if(V0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,D7,0,0,J8.width,J8.height,K0,H0,J8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,D7,O0,J8.width,J8.height,0,K0,H0,J8.data)}}}else{if(J7=_.mipmaps,b0&&h0){if(J7.length>0)l0++;let D0=F8(o[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,l0,O0,D0.width,D0.height)}for(let D0=0;D0<6;D0++)if(j){if(b0){if(V0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,0,0,o[D0].width,o[D0].height,K0,H0,o[D0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,O0,o[D0].width,o[D0].height,0,K0,H0,o[D0].data);for(let D7=0;D7<J7.length;D7++){let h6=J7[D7].image[D0].image;if(b0){if(V0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,D7+1,0,0,h6.width,h6.height,K0,H0,h6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,D7+1,O0,h6.width,h6.height,0,K0,H0,h6.data)}}else{if(b0){if(V0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,0,0,K0,H0,o[D0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,O0,K0,H0,o[D0]);for(let D7=0;D7<J7.length;D7++){let J8=J7[D7];if(b0){if(V0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,D7+1,0,0,K0,H0,J8.image[D0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,D7+1,O0,K0,H0,J8.image[D0])}}}if(k(_)&&_.mipmapsAutoUpdate===!0)D(J.TEXTURE_CUBE_MAP);if(X0.__version=e.version,_.onUpdate)_.onUpdate(_)}I.__version=_.version}function l7(I,_,x,$0,e,X0){let N0=K.convert(x.format,x.colorSpace),d=K.convert(x.type),a=A(x.internalFormat,N0,d,x.normalized,x.colorSpace),U0=W.get(_),j=W.get(x);if(j.__renderTarget=_,!U0.__hasExternalTextures){let o=Math.max(1,_.width>>X0),n=Math.max(1,_.height>>X0);if(e===J.TEXTURE_3D||e===J.TEXTURE_2D_ARRAY)$.texImage3D(e,X0,a,o,n,_.depth,0,N0,d,null);else $.texImage2D(e,X0,a,o,n,0,N0,d,null)}if($.bindFramebuffer(J.FRAMEBUFFER,I),I7(_))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,$0,e,j.__webglTexture,0,R0(_));else if(e===J.TEXTURE_2D||e>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,$0,e,j.__webglTexture,X0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function N8(I,_,x){if(J.bindRenderbuffer(J.RENDERBUFFER,I),_.depthBuffer){let $0=_.depthTexture,e=$0&&$0.isDepthTexture?$0.type:null,X0=L(_.stencilBuffer,e),N0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(I7(_))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0(_),X0,_.width,_.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0(_),X0,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,X0,_.width,_.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,N0,J.RENDERBUFFER,I)}else{let $0=_.textures;for(let e=0;e<$0.length;e++){let X0=$0[e],N0=K.convert(X0.format,X0.colorSpace),d=K.convert(X0.type),a=A(X0.internalFormat,N0,d,X0.normalized,X0.colorSpace);if(I7(_))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0(_),a,_.width,_.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0(_),a,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,a,_.width,_.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function v8(I,_,x){let $0=_.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let e=W.get(_.depthTexture);e.__renderTarget=_;let X0=$0?_.depthTexture.image[0]:_.depthTexture.image;if(!e.__webglTexture||X0.width!==_.width||X0.height!==_.height)X0.width=_.width,X0.height=_.height,_.depthTexture.needsUpdate=!0;if($0)k0(_.depthTexture,0);else q0(_.depthTexture,0);let N0=e.__webglTexture,d=R0(_),a=$0?J.TEXTURE_CUBE_MAP_POSITIVE_X+x:J.TEXTURE_2D,U0=_.depthTexture.format===O9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(_.depthTexture.format===xJ)if(I7(_))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,a,N0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,U0,a,N0,0);else if(_.depthTexture.format===O9)if(I7(_))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,U0,a,N0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,U0,a,N0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function y8(I){let _=W.get(I),x=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){let $0=I.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if($0){let e=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$0.removeEventListener("dispose",e)};$0.addEventListener("dispose",e),_.__depthDisposeCallback=e}_.__boundDepthTexture=$0}if(I.depthTexture&&!_.__autoAllocateDepthBuffer)if(x)for(let $0=0;$0<6;$0++)v8(_.__webglFramebuffer[$0],I,$0);else if(I.texture.mipmaps.length>0)v8(_.__webglFramebuffer[0],I,0);else v8(_.__webglFramebuffer,I,0);else if(x){_.__webglDepthbuffer=[];for(let $0=0;$0<6;$0++)if($.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[$0]),_.__webglDepthbuffer[$0]===void 0)_.__webglDepthbuffer[$0]=J.createRenderbuffer(),N8(_.__webglDepthbuffer[$0],I,!1);else{let e=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=_.__webglDepthbuffer[$0];J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,X0)}}else{if(I.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=J.createRenderbuffer(),N8(_.__webglDepthbuffer,I,!1);else{let e=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=_.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,X0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function Y6(I,_,x){let $0=W.get(I);if(_!==void 0)l7($0.__webglFramebuffer,I,I.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(x!==void 0)y8(I)}function y(I){let _=I.texture,x=W.get(I),$0=W.get(_);I.addEventListener("dispose",g),T(I);let e=I.textures,X0=I.isWebGLCubeRenderTarget===!0,N0=e.length>1;if(!N0){if($0.__webglTexture===void 0)$0.__webglTexture=J.createTexture();$0.__version=_.version,H.memory.textures++}if(X0){x.__webglFramebuffer=[];for(let d=0;d<6;d++)if(_.mipmaps.length>0){x.__webglFramebuffer[d]=[];for(let a=0;a<_.mipmaps.length;a++)x.__webglFramebuffer[d][a]=J.createFramebuffer()}else x.__webglFramebuffer[d]=J.createFramebuffer()}else{if(_.mipmaps.length>0){x.__webglFramebuffer=[];for(let d=0;d<_.mipmaps.length;d++)x.__webglFramebuffer[d]=J.createFramebuffer()}else x.__webglFramebuffer=J.createFramebuffer();if(N0)for(let d=0,a=e.length;d<a;d++){let U0=W.get(e[d]);if(U0.__webglTexture===void 0)U0.__webglTexture=J.createTexture(),H.memory.textures++}if(I.samples>0&&I7(I)===!1){x.__webglMultisampledFramebuffer=J.createFramebuffer(),x.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,x.__webglMultisampledFramebuffer);for(let d=0;d<e.length;d++){let a=e[d];x.__webglColorRenderbuffer[d]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,x.__webglColorRenderbuffer[d]);let U0=K.convert(a.format,a.colorSpace),j=K.convert(a.type),o=A(a.internalFormat,U0,j,a.normalized,a.colorSpace,I.isXRRenderTarget===!0),n=R0(I);J.renderbufferStorageMultisample(J.RENDERBUFFER,n,o,I.width,I.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+d,J.RENDERBUFFER,x.__webglColorRenderbuffer[d])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),I.depthBuffer)x.__webglDepthRenderbuffer=J.createRenderbuffer(),N8(x.__webglDepthRenderbuffer,I,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(X0){$.bindTexture(J.TEXTURE_CUBE_MAP,$0.__webglTexture),L7(J.TEXTURE_CUBE_MAP,_);for(let d=0;d<6;d++)if(_.mipmaps.length>0)for(let a=0;a<_.mipmaps.length;a++)l7(x.__webglFramebuffer[d][a],I,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,a);else l7(x.__webglFramebuffer[d],I,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,0);if(k(_))D(J.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);$.unbindTexture()}else if(N0){for(let d=0,a=e.length;d<a;d++){let U0=e[d],j=W.get(U0),o=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)o=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(o,j.__webglTexture),L7(o,U0),l7(x.__webglFramebuffer,I,U0,J.COLOR_ATTACHMENT0+d,o,0),k(U0))D(o)}$.unbindTexture()}else{let d=J.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)d=I.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(d,$0.__webglTexture),L7(d,_),_.mipmaps.length>0)for(let a=0;a<_.mipmaps.length;a++)l7(x.__webglFramebuffer[a],I,_,J.COLOR_ATTACHMENT0,d,a);else l7(x.__webglFramebuffer,I,_,J.COLOR_ATTACHMENT0,d,0);if(k(_))D(d);else if(_.mipmaps.length>0)J.texParameteri(d,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);$.unbindTexture()}if(I.depthBuffer)y8(I)}function X6(I){let _=I.textures;for(let x=0,$0=_.length;x<$0;x++){let e=_[x];if(k(e)&&e.mipmapsAutoUpdate===!0){let X0=z(I),N0=W.get(e).__webglTexture;$.bindTexture(X0,N0),D(X0),$.unbindTexture()}}}let V7=[];function e7(I){if(I.samples>0){if(I7(I)===!1){let{textures:_,width:x,height:$0}=I,e=J.COLOR_BUFFER_BIT,X0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,N0=W.get(I),d=_.length>1;if(d)for(let U0=0;U0<_.length;U0++)$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,N0.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer);for(let U0=0;U0<_.length;U0++){if(I.resolveDepthBuffer){if(I.depthBuffer)e|=J.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)e|=J.STENCIL_BUFFER_BIT}if(d){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[U0]);let j=W.get(_[U0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,j,0)}if(J.blitFramebuffer(0,0,x,$0,0,0,x,$0,e,J.NEAREST),X===!0){if(V7.length=0,V7.push(J.COLOR_ATTACHMENT0+U0),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1)V7.push(X0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,V7)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),d)for(let U0=0;U0<_.length;U0++){$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[U0]);let j=W.get(_[U0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+U0,J.TEXTURE_2D,j,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&X){let _=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[_])}}}function R0(I){return Math.min(Z.maxSamples,I.samples)}function I7(I){let _=W.get(I);return I.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function u0(I){let _=H.render.frame;if(G.get(I)!==_)G.set(I,_),I.update()}function a0(I,_){let{colorSpace:x,format:$0,type:e}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return _;if(x!==n8&&x!==s9)if($7.getTransfer(x)===z7){if($0!==s6||e!==q6)f0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else c0("WebGLTextures: Unsupported texture color space:",x);return _}function F8(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)U.width=I.naturalWidth||I.width,U.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)U.width=I.displayWidth,U.height=I.displayHeight;else U.width=I.width,U.height=I.height;return U}this.allocateTextureUnit=l,this.resetTextureUnits=r,this.getTextureUnits=W0,this.setTextureUnits=T0,this.setTexture2D=q0,this.setTexture2DArray=A0,this.setTexture3D=j0,this.setTextureCube=k0,this.rebindTextures=Y6,this.setupRenderTarget=y,this.updateRenderTargetMipmap=X6,this.updateMultisampleRenderTarget=e7,this.setupDepthRenderbuffer=y8,this.setupFrameBufferTexture=l7,this.useMultisampledRTT=I7,this.dispose=u}function PO(J,Q){function $(W,Z=s9){let K,H=$7.getTransfer(Z);if(W===q6)return J.UNSIGNED_BYTE;if(W===TW)return J.UNSIGNED_SHORT_4_4_4_4;if(W===PW)return J.UNSIGNED_SHORT_5_5_5_1;if(W===F5)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===O5)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===E5)return J.BYTE;if(W===N5)return J.SHORT;if(W===z1)return J.UNSIGNED_SHORT;if(W===IW)return J.INT;if(W===F9)return J.UNSIGNED_INT;if(W===n6)return J.FLOAT;if(W===C6)return J.HALF_FLOAT;if(W===q5)return J.ALPHA;if(W===R5)return J.RGB;if(W===s6)return J.RGBA;if(W===xJ)return J.DEPTH_COMPONENT;if(W===O9)return J.DEPTH_STENCIL;if(W===M5)return J.RED;if(W===wW)return J.RED_INTEGER;if(W===n9)return J.RG;if(W===SW)return J.RG_INTEGER;if(W===jW)return J.RGBA_INTEGER;if(W===gQ||W===pQ||W===lQ||W===mQ)if(H===z7)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(W===gQ)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===pQ)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===lQ)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===mQ)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(W===gQ)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===pQ)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===lQ)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===mQ)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===vW||W===yW||W===fW||W===hW)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(W===vW)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===yW)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===fW)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===hW)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===xW||W===bW||W===gW||W===pW||W===lW||W===uQ||W===mW)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(W===xW||W===bW)return H===z7?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(W===gW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(W===pW)return K.COMPRESSED_R11_EAC;if(W===lW)return K.COMPRESSED_SIGNED_R11_EAC;if(W===uQ)return K.COMPRESSED_RG11_EAC;if(W===mW)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(W===uW||W===dW||W===cW||W===nW||W===sW||W===iW||W===oW||W===aW||W===rW||W===tW||W===eW||W===JZ||W===QZ||W===$Z)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(W===uW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===dW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===cW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===nW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===sW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===iW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===oW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===aW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===rW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===tW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===eW)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===JZ)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===QZ)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===$Z)return H===z7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===WZ||W===ZZ||W===KZ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(W===WZ)return H===z7?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===ZZ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===KZ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===HZ||W===YZ||W===dQ||W===XZ)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(W===HZ)return K.COMPRESSED_RED_RGTC1_EXT;if(W===YZ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===dQ)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===XZ)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===c9)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var wO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SO=`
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

}`;class BY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new H$(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new c7({vertexShader:wO,fragmentShader:SO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new W8(new b7(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _Y extends k6{constructor(J,Q){super();let $=this,W=null,Z=1,K=null,H="local-floor",Y=1,X=null,U=null,G=null,N=null,E=null,F=null,O=typeof XRWebGLBinding<"u",M=new BY,q={},R=Q.getContextAttributes(),V=null,k=null,D=[],z=[],A=new C0,L=null,B=null,T=new d7;T.viewport=new B7;let f=new d7;f.viewport=new B7;let w=[T,f],g=new uZ,s=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(l){let t=D[l];if(t===void 0)t=new T1,D[l]=t;return t.getTargetRaySpace()},this.getControllerGrip=function(l){let t=D[l];if(t===void 0)t=new T1,D[l]=t;return t.getGripSpace()},this.getHand=function(l){let t=D[l];if(t===void 0)t=new T1,D[l]=t;return t.getHandSpace()};function u(l){let t=z.indexOf(l.inputSource);if(t===-1)return;let q0=D[t];if(q0!==void 0)q0.update(l.inputSource,l.frame,X||K),q0.dispatchEvent({type:l.type,data:l.inputSource})}function i(){W.removeEventListener("select",u),W.removeEventListener("selectstart",u),W.removeEventListener("selectend",u),W.removeEventListener("squeeze",u),W.removeEventListener("squeezestart",u),W.removeEventListener("squeezeend",u),W.removeEventListener("end",i),W.removeEventListener("inputsourceschange",h);for(let l=0;l<D.length;l++){let t=z[l];if(t===null)continue;z[l]=null,D[l].disconnect(t)}s=null,S=null,M.reset();for(let l in q)delete q[l];if(J.setRenderTarget(V),E=null,N=null,G=null,W=null,k=null,T0.stop(),$.isPresenting=!1,J.setPixelRatio(L),J.setSize(A.width,A.height,!1),B!==null){let l=B.camera;l.fov=B.fov,l.zoom=B.zoom,l.updateProjectionMatrix(),B=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(l){if(Z=l,$.isPresenting===!0)f0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(l){if(H=l,$.isPresenting===!0)f0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(l){X=l},this.getBaseLayer=function(){return N!==null?N:E},this.getBinding=function(){if(G===null&&O)G=new XRWebGLBinding(W,Q);return G},this.getFrame=function(){return F},this.getSession=function(){return W},this.setSession=async function(l){if(W=l,W!==null){if(V=J.getRenderTarget(),W.addEventListener("select",u),W.addEventListener("selectstart",u),W.addEventListener("selectend",u),W.addEventListener("squeeze",u),W.addEventListener("squeezestart",u),W.addEventListener("squeezeend",u),W.addEventListener("end",i),W.addEventListener("inputsourceschange",h),R.xrCompatible!==!0)await Q.makeXRCompatible();if(L=J.getPixelRatio(),J.getSize(A),!(O&&("createProjectionLayer"in XRWebGLBinding.prototype))){let q0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:Z};E=new XRWebGLLayer(W,Q,q0),W.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),k=new T8(E.framebufferWidth,E.framebufferHeight,{format:s6,type:q6,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}else{let q0=null,A0=null,j0=null;if(R.depth)j0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,q0=R.stencil?O9:xJ,A0=R.stencil?c9:F9;let k0={colorFormat:Q.RGBA8,depthFormat:j0,scaleFactor:Z};G=this.getBinding(),N=G.createProjectionLayer(k0),W.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),k=new T8(N.textureWidth,N.textureHeight,{format:s6,type:q6,depthTexture:new R9(N.textureWidth,N.textureHeight,A0,void 0,void 0,void 0,void 0,void 0,void 0,q0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(Y),X=null,K=await W.requestReferenceSpace(H),T0.setContext(W),T0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function h(l){for(let t=0;t<l.removed.length;t++){let q0=l.removed[t],A0=z.indexOf(q0);if(A0>=0)z[A0]=null,D[A0].disconnect(q0)}for(let t=0;t<l.added.length;t++){let q0=l.added[t],A0=z.indexOf(q0);if(A0===-1){for(let k0=0;k0<D.length;k0++)if(k0>=z.length){z.push(q0),A0=k0;break}else if(z[k0]===null){z[k0]=q0,A0=k0;break}if(A0===-1)break}let j0=D[A0];if(j0)j0.connect(q0)}}function Z0(l,t){if(t===null)l.matrixWorld.copy(l.matrix);else l.matrixWorld.multiplyMatrices(t.matrixWorld,l.matrix);l.matrixWorldInverse.copy(l.matrixWorld).invert()}this.updateCamera=function(l){if(W===null)return;let{near:t,far:q0}=l;if(M.texture!==null){if(M.depthNear>0)t=M.depthNear;if(M.depthFar>0)q0=M.depthFar}if(g.near=f.near=T.near=t,g.far=f.far=T.far=q0,s!==g.near||S!==g.far)W.updateRenderState({depthNear:g.near,depthFar:g.far}),s=g.near,S=g.far;g.layers.mask=l.layers.mask|6,T.layers.mask=g.layers.mask&-5,f.layers.mask=g.layers.mask&-3;let A0=l.parent,j0=g.cameras;Z0(g,A0);for(let k0=0;k0<j0.length;k0++)Z0(j0[k0],A0);if(g.projectionMatrix.copy(T.projectionMatrix),g.projectionMatrixInverse.copy(T.projectionMatrixInverse),B===null&&l.isPerspectiveCamera)B={camera:l,fov:l.fov,zoom:l.zoom};c(l,g,A0)};function c(l,t,q0){if(q0===null)l.matrix.copy(t.matrixWorld);else l.matrix.copy(q0.matrixWorld),l.matrix.invert(),l.matrix.multiply(t.matrixWorld);if(l.matrix.decompose(l.position,l.quaternion,l.scale),l.updateMatrixWorld(!0),l.projectionMatrix.copy(t.projectionMatrix),l.projectionMatrixInverse.copy(t.projectionMatrixInverse),l.isPerspectiveCamera)l.fov=p9*2*Math.atan(1/l.projectionMatrix.elements[5]),l.zoom=1}this.getCamera=function(){return g},this.getFoveation=function(){if(N===null&&E===null)return;return Y},this.setFoveation=function(l){if(Y=l,N!==null)N.fixedFoveation=l;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=l},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(g)},this.getCameraTexture=function(l){return q[l]};let r=null;function W0(l,t){if(U=t.getViewerPose(X||K),F=t,U!==null){let q0=U.views;if(E!==null)J.setRenderTargetFramebuffer(k,E.framebuffer),J.setRenderTarget(k);let A0=!1;if(q0.length!==g.cameras.length)g.cameras.length=0,A0=!0;for(let e0=0;e0<q0.length;e0++){let i0=q0[e0],L7=null;if(E!==null)L7=E.getViewport(i0);else{let w7=G.getViewSubImage(N,i0);if(L7=w7.viewport,e0===0)J.setRenderTargetTextures(k,w7.colorTexture,w7.depthStencilTexture),J.setRenderTarget(k)}let t0=w[e0];if(t0===void 0)t0=new d7,t0.layers.enable(e0),t0.viewport=new B7,w[e0]=t0;if(t0.matrix.fromArray(i0.transform.matrix),t0.matrix.decompose(t0.position,t0.quaternion,t0.scale),t0.projectionMatrix.fromArray(i0.projectionMatrix),t0.projectionMatrixInverse.copy(t0.projectionMatrix).invert(),t0.viewport.set(L7.x,L7.y,L7.width,L7.height),e0===0)g.matrix.copy(t0.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale);if(A0===!0)g.cameras.push(t0)}let j0=W.enabledFeatures;if(j0&&j0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&O){G=$.getBinding();let e0=G.getDepthInformation(q0[0]);if(e0&&e0.isValid&&e0.texture)M.init(e0,W.renderState)}if(j0&&j0.includes("camera-access")&&O){J.state.unbindTexture(),G=$.getBinding();for(let e0=0;e0<q0.length;e0++){let i0=q0[e0].camera;if(i0){let L7=q[i0];if(!L7)L7=new H$,q[i0]=L7;let t0=G.getCameraImage(i0);L7.sourceTexture=t0}}}}for(let q0=0;q0<D.length;q0++){let A0=z[q0],j0=D[q0];if(A0!==null&&j0!==void 0)j0.update(A0,t,X||K)}if(r)r(l,t);if(t.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:t});F=null}let T0=new HY;T0.setAnimationLoop(W0),this.setAnimationLoop=function(l){r=l},this.dispose=function(){}}}var jO=new s0,CY=new o0;CY.set(-1,0,0,0,1,0,0,0,1);function vO(J,Q){function $(q,R){if(q.matrixAutoUpdate===!0)q.updateMatrix();R.value.copy(q.matrix)}function W(q,R){if(R.color.getRGB(q.fogColor.value,vZ(J)),R.isFog)q.fogNear.value=R.near,q.fogFar.value=R.far;else if(R.isFogExp2)q.fogDensity.value=R.density}function Z(q,R,V,k,D){if(R.isNodeMaterial)R.uniformsNeedUpdate=!1;else if(R.isMeshBasicMaterial)K(q,R);else if(R.isMeshLambertMaterial){if(K(q,R),R.envMap)q.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshToonMaterial)K(q,R),N(q,R);else if(R.isMeshPhongMaterial){if(K(q,R),G(q,R),R.envMap)q.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshStandardMaterial){if(K(q,R),E(q,R),R.isMeshPhysicalMaterial)F(q,R,D)}else if(R.isMeshMatcapMaterial)K(q,R),O(q,R);else if(R.isMeshDepthMaterial)K(q,R);else if(R.isMeshDistanceMaterial)K(q,R),M(q,R);else if(R.isMeshNormalMaterial)K(q,R);else if(R.isLineBasicMaterial){if(H(q,R),R.isLineDashedMaterial)Y(q,R)}else if(R.isPointsMaterial)X(q,R,V,k);else if(R.isSpriteMaterial)U(q,R);else if(R.isShadowMaterial)q.color.value.copy(R.color),q.opacity.value=R.opacity;else if(R.isShaderMaterial)R.uniformsNeedUpdate=!1}function K(q,R){if(q.opacity.value=R.opacity,R.color)q.diffuse.value.copy(R.color);if(R.emissive)q.emissive.value.copy(R.emissive).multiplyScalar(R.emissiveIntensity);if(R.map)q.map.value=R.map,$(R.map,q.mapTransform);if(R.alphaMap)q.alphaMap.value=R.alphaMap,$(R.alphaMap,q.alphaMapTransform);if(R.bumpMap){if(q.bumpMap.value=R.bumpMap,$(R.bumpMap,q.bumpMapTransform),q.bumpScale.value=R.bumpScale,R.side===L8)q.bumpScale.value*=-1}if(R.normalMap){if(q.normalMap.value=R.normalMap,$(R.normalMap,q.normalMapTransform),q.normalScale.value.copy(R.normalScale),R.side===L8)q.normalScale.value.negate()}if(R.displacementMap)q.displacementMap.value=R.displacementMap,$(R.displacementMap,q.displacementMapTransform),q.displacementScale.value=R.displacementScale,q.displacementBias.value=R.displacementBias;if(R.emissiveMap)q.emissiveMap.value=R.emissiveMap,$(R.emissiveMap,q.emissiveMapTransform);if(R.specularMap)q.specularMap.value=R.specularMap,$(R.specularMap,q.specularMapTransform);if(R.alphaTest>0)q.alphaTest.value=R.alphaTest;let V=Q.get(R),k=V.envMap,D=V.envMapRotation;if(k){if(q.envMap.value=k,q.envMapRotation.value.setFromMatrix4(jO.makeRotationFromEuler(D)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1)q.envMapRotation.value.premultiply(CY);q.reflectivity.value=R.reflectivity,q.ior.value=R.ior,q.refractionRatio.value=R.refractionRatio}if(R.lightMap)q.lightMap.value=R.lightMap,q.lightMapIntensity.value=R.lightMapIntensity,$(R.lightMap,q.lightMapTransform);if(R.aoMap)q.aoMap.value=R.aoMap,q.aoMapIntensity.value=R.aoMapIntensity,$(R.aoMap,q.aoMapTransform)}function H(q,R){if(q.diffuse.value.copy(R.color),q.opacity.value=R.opacity,R.map)q.map.value=R.map,$(R.map,q.mapTransform)}function Y(q,R){q.dashSize.value=R.dashSize,q.totalSize.value=R.dashSize+R.gapSize,q.scale.value=R.scale}function X(q,R,V,k){if(q.diffuse.value.copy(R.color),q.opacity.value=R.opacity,q.size.value=R.size*V,q.scale.value=k*0.5,R.map)q.map.value=R.map,$(R.map,q.uvTransform);if(R.alphaMap)q.alphaMap.value=R.alphaMap,$(R.alphaMap,q.alphaMapTransform);if(R.alphaTest>0)q.alphaTest.value=R.alphaTest}function U(q,R){if(q.diffuse.value.copy(R.color),q.opacity.value=R.opacity,q.rotation.value=R.rotation,R.map)q.map.value=R.map,$(R.map,q.mapTransform);if(R.alphaMap)q.alphaMap.value=R.alphaMap,$(R.alphaMap,q.alphaMapTransform);if(R.alphaTest>0)q.alphaTest.value=R.alphaTest}function G(q,R){q.specular.value.copy(R.specular),q.shininess.value=Math.max(R.shininess,0.0001)}function N(q,R){if(R.gradientMap)q.gradientMap.value=R.gradientMap}function E(q,R){if(q.metalness.value=R.metalness,R.metalnessMap)q.metalnessMap.value=R.metalnessMap,$(R.metalnessMap,q.metalnessMapTransform);if(q.roughness.value=R.roughness,R.roughnessMap)q.roughnessMap.value=R.roughnessMap,$(R.roughnessMap,q.roughnessMapTransform);if(R.envMap)q.envMapIntensity.value=R.envMapIntensity}function F(q,R,V){if(q.ior.value=R.ior,R.diffuseRoughness>0){if(q.diffuseRoughness.value=R.diffuseRoughness,R.diffuseRoughnessMap)q.diffuseRoughnessMap.value=R.diffuseRoughnessMap,$(R.diffuseRoughnessMap,q.diffuseRoughnessMapTransform)}if(R.sheen>0){if(q.sheenColor.value.copy(R.sheenColor).multiplyScalar(R.sheen),q.sheenRoughness.value=R.sheenRoughness,R.sheenColorMap)q.sheenColorMap.value=R.sheenColorMap,$(R.sheenColorMap,q.sheenColorMapTransform);if(R.sheenRoughnessMap)q.sheenRoughnessMap.value=R.sheenRoughnessMap,$(R.sheenRoughnessMap,q.sheenRoughnessMapTransform)}if(R.clearcoat>0){if(q.clearcoat.value=R.clearcoat,q.clearcoatRoughness.value=R.clearcoatRoughness,R.clearcoatMap)q.clearcoatMap.value=R.clearcoatMap,$(R.clearcoatMap,q.clearcoatMapTransform);if(R.clearcoatRoughnessMap)q.clearcoatRoughnessMap.value=R.clearcoatRoughnessMap,$(R.clearcoatRoughnessMap,q.clearcoatRoughnessMapTransform);if(R.clearcoatNormalMap){if(q.clearcoatNormalMap.value=R.clearcoatNormalMap,$(R.clearcoatNormalMap,q.clearcoatNormalMapTransform),q.clearcoatNormalScale.value.copy(R.clearcoatNormalScale),R.side===L8)q.clearcoatNormalScale.value.negate()}}if(R.dispersion>0)q.dispersion.value=R.dispersion;if(R.retroreflectivity>0)q.retroreflectivity.value=R.retroreflectivity;if(R.iridescence>0){if(q.iridescence.value=R.iridescence,q.iridescenceIOR.value=R.iridescenceIOR,q.iridescenceThicknessMinimum.value=R.iridescenceThicknessMinimum,q.iridescenceThicknessMaximum.value=R.iridescenceThicknessMaximum,R.iridescenceMap)q.iridescenceMap.value=R.iridescenceMap,$(R.iridescenceMap,q.iridescenceMapTransform);if(R.iridescenceThicknessMap)q.iridescenceThicknessMap.value=R.iridescenceThicknessMap,$(R.iridescenceThicknessMap,q.iridescenceThicknessMapTransform)}if(R.transmission>0){if(q.transmission.value=R.transmission,q.transmissionSamplerMap.value=V.texture,q.transmissionSamplerSize.value.set(V.width,V.height),R.transmissionMap)q.transmissionMap.value=R.transmissionMap,$(R.transmissionMap,q.transmissionMapTransform);if(q.thickness.value=R.thickness,R.thicknessMap)q.thicknessMap.value=R.thicknessMap,$(R.thicknessMap,q.thicknessMapTransform);q.attenuationDistance.value=R.attenuationDistance,q.attenuationColor.value.copy(R.attenuationColor)}if(R.anisotropy>0){if(q.anisotropyVector.value.set(R.anisotropy*Math.cos(R.anisotropyRotation),R.anisotropy*Math.sin(R.anisotropyRotation)),R.anisotropyMap)q.anisotropyMap.value=R.anisotropyMap,$(R.anisotropyMap,q.anisotropyMapTransform)}if(q.specularIntensity.value=R.specularIntensity,q.specularColor.value.copy(R.specularColor),R.specularColorMap)q.specularColorMap.value=R.specularColorMap,$(R.specularColorMap,q.specularColorMapTransform);if(R.specularIntensityMap)q.specularIntensityMap.value=R.specularIntensityMap,$(R.specularIntensityMap,q.specularIntensityMapTransform)}function O(q,R){if(R.matcap)q.matcap.value=R.matcap}function M(q,R){let V=Q.get(R).light;q.referencePosition.value.setFromMatrixPosition(V.matrixWorld),q.nearDistance.value=V.shadow.camera.near,q.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:Z}}function yO(J,Q,$,W){let Z={},K={};function H(V,k){let D=k.program;W.uniformBlockBinding(V,D,Z[V.id])}function Y(V,k){let D=Z[V.id];if(D===void 0)O(V),D=X(V),Z[V.id]=D,V.addEventListener("dispose",q);let z=k.program;W.updateUBOMapping(V,z);let A=Q.render.frame;if(K[V.id]!==A)U(V),K[V.id]=A}function X(V){let k=J.createBuffer(),D=V.__size,z=V.usage;return J.bindBuffer(J.UNIFORM_BUFFER,k),J.bufferData(J.UNIFORM_BUFFER,D,z),J.bindBuffer(J.UNIFORM_BUFFER,null),k}function U(V){let k=Z[V.id],D=V.uniforms,z=V.__cache;J.bindBuffer(J.UNIFORM_BUFFER,k);for(let A=0,L=D.length;A<L;A++){let B=D[A];if(Array.isArray(B))for(let T=0,f=B.length;T<f;T++)G(B[T],A,T,z);else G(B,A,0,z)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(V,k,D,z){if(E(V,k,D,z)===!0){let{__offset:A,value:L}=V;if(Array.isArray(L)){let B=0;for(let T=0;T<L.length;T++){let f=L[T],w=M(f,!0);N(f,V.__data,B),B+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else N(L,V.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,A,V.__data)}}function N(V,k,D){if(typeof V==="number"||typeof V==="boolean")k[D]=V;else if(V.isMatrix3)k[D]=V.elements[0],k[D+1]=V.elements[1],k[D+2]=V.elements[2],k[D+3]=0,k[D+4]=V.elements[3],k[D+5]=V.elements[4],k[D+6]=V.elements[5],k[D+7]=0,k[D+8]=V.elements[6],k[D+9]=V.elements[7],k[D+10]=V.elements[8],k[D+11]=0;else if(ArrayBuffer.isView(V))k.set(V.subarray(0,k.length-D),D);else V.toArray(k,D)}function E(V,k,D,z){let A=V.value,L=k+"_"+D;if(Array.isArray(A)){if(z[L]===void 0)z[L]=[];let B=z[L],T=!1;for(let f=0;f<A.length;f++)if(F(A[f],B,f)===!0)T=!0;return T}return F(A,z,L)}function F(V,k,D){if(k[D]===void 0){if(typeof V==="number"||typeof V==="boolean")k[D]=V;else if(ArrayBuffer.isView(V))k[D]=V.slice();else k[D]=V.clone();return!0}else{let z=k[D];if(typeof V==="number"||typeof V==="boolean"){if(z!==V)return k[D]=V,!0}else if(ArrayBuffer.isView(V))return!0;else if(z.equals(V)===!1)return z.copy(V),!0}return!1}function O(V){let k=V.uniforms,D=0,z=16;for(let L=0,B=k.length;L<B;L++){let T=Array.isArray(k[L])?k[L]:[k[L]];for(let f=0,w=T.length;f<w;f++){let g=T[f],s=Array.isArray(g.value)?g.value:[g.value],S=Array.isArray(k[L])||Array.isArray(g.value),u=D;for(let h=0,Z0=s.length;h<Z0;h++){let c=s[h],r=M(c,S),W0=D%z,T0=W0%r.boundary,l=W0+T0;if(D+=T0,l!==0&&z-l<r.storage)D+=z-l;if(h===0)u=D;D+=r.storage}let i=g.type==="int"?Int32Array:g.type==="uint"?Uint32Array:Float32Array;g.__data=new i((D-u)/Float32Array.BYTES_PER_ELEMENT),g.__offset=u}}let A=D%z;if(A>0)D+=z-A;return V.__size=D,V.__cache={},this}function M(V,k){let D={boundary:0,storage:0};if(typeof V==="number"||typeof V==="boolean")D.boundary=4,D.storage=4;else if(V.isVector2)D.boundary=8,D.storage=8;else if(V.isVector3||V.isColor)D.boundary=16,D.storage=12;else if(V.isVector4)D.boundary=16,D.storage=16;else if(V.isMatrix3)D.boundary=16,D.storage=48;else if(V.isMatrix4)D.boundary=16,D.storage=64;else if(V.isTexture)f0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(V))D.boundary=16,D.storage=V.byteLength;else f0("WebGLRenderer: Unsupported uniform value type.",V);if(k===!0)D.boundary=16,D.storage=Math.ceil(D.storage/16)*16;return D}function q(V){let k=V.target;k.removeEventListener("dispose",q),J.deleteBuffer(Z[k.id]),delete Z[k.id],delete K[k.id]}function R(){for(let V in Z)J.deleteBuffer(Z[V]);Z={},K={}}return{bind:H,update:Y,dispose:R}}var fO=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),T6=null;function hO(){if(T6===null)T6=new j1(fO,16,16,n9,C6),T6.name="DFG_LUT",T6.minFilter=V8,T6.magFilter=V8,T6.wrapS=fJ,T6.wrapT=fJ,T6.generateMipmaps=!1,T6.needsUpdate=!0;return T6}class tZ{constructor(J={}){let{canvas:Q=k5(),context:$=null,depth:W=!0,stencil:Z=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:N=!1,outputBufferType:E=q6}=J;this.isWebGLRenderer=!0;let F;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=$.getContextAttributes().alpha}else F=K;let O=E,M=new Set([jW,SW,wW]),q=new Set([q6,F9,z1,c9,TW,PW]),R=new Uint32Array(4),V=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[]},D=null,z=null,A=[],L=[],B=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_6,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,f=!1,w=null,g=null,s=null,S=null;this._outputColorSpace=D8;let u=0,i=0,h=null,Z0=-1,c=null,r=new B7,W0=new B7,T0=null,l=new g0(0),t=0,q0=Q.width,A0=Q.height,j0=1,k0=null,X7=null,e0=new B7(0,0,q0,A0),i0=new B7(0,0,q0,A0),L7=!1,t0=new l9,w7=new J$,S7=!1,K8=!1,m8=new s0,l7=new P,N8=new B7,v8={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},y8=!1;function Y6(){return h===null?j0:1}let y=$;function X6(C,v){return Q.getContext(C,v)}let V7,e7,R0,I7,u0,a0,F8,I,_,x,$0,e,X0,N0,d,a,U0,j,o,n,K0,H0,O0;try{let C={alpha:!0,depth:W,stencil:Z,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${SH}`);if(Q.addEventListener("webglcontextlost",V0,!1),Q.addEventListener("webglcontextrestored",l0,!1),Q.addEventListener("webglcontextcreationerror",J7,!1),y===null){if(y=X6("webgl2",C),y===null)if(X6("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}b0()}catch(C){throw Q.removeEventListener("webglcontextlost",V0,!1),Q.removeEventListener("webglcontextrestored",l0,!1),Q.removeEventListener("webglcontextcreationerror",J7,!1),c0("WebGLRenderer: "+C.message),C}function b0(){if(V7=new sN(y),V7.init(),K0=new PO(y,V7),e7=new hN(y,V7,J,K0),R0=new IO(y,V7),e7.reversedDepthBuffer&&N)R0.buffers.depth.setReversed(!0);g=y.createFramebuffer(),s=y.createFramebuffer(),S=y.createFramebuffer(),I7=new aN(y),u0=new FO,a0=new TO(y,V7,R0,u0,e7,K0,I7),F8=new nN(T),I=new tU(y),H0=new yN(y,I),_=new iN(y,I,I7,H0),x=new tN(y,_,I,H0,I7),j=new rN(y,e7,a0),d=new xN(u0),$0=new NO(T,F8,V7,e7,H0,d),e=new vO(T,u0),X0=new qO,N0=new BO(V7),U0=new vN(T,F8,R0,x,F,Y),a=new AO(T,x,e7),O0=new yO(y,I7,e7,R0),o=new fN(y,V7,I7),n=new oN(y,V7,I7),I7.programs=$0.programs,T.capabilities=e7,T.extensions=V7,T.properties=u0,T.renderLists=X0,T.shadowMap=a,T.state=R0,T.info=I7}if(O!==q6)B=new JF(O,Q.width,Q.height,H,W,Z);let h0=new _Y(T,y);this.xr=h0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let C=V7.get("WEBGL_lose_context");if(C)C.loseContext()},this.forceContextRestore=function(){let C=V7.get("WEBGL_lose_context");if(C)C.restoreContext()},this.getPixelRatio=function(){return j0},this.setPixelRatio=function(C){if(C===void 0)return;j0=C,this.setSize(q0,A0,!1)},this.getSize=function(C){return C.set(q0,A0)},this.setSize=function(C,v,m=!0){if(h0.isPresenting){f0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(q0=C,A0=v,Q.width=Math.floor(C*j0),Q.height=Math.floor(v*j0),m===!0)Q.style.width=C+"px",Q.style.height=v+"px";if(B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,C,v)},this.getDrawingBufferSize=function(C){return C.set(q0*j0,A0*j0).floor()},this.setDrawingBufferSize=function(C,v,m){q0=C,A0=v,j0=m,Q.width=Math.floor(C*m),Q.height=Math.floor(v*m),this.setViewport(0,0,C,v)},this.setEffects=function(C){if(O===q6){c0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let v=0;v<C.length;v++)if(C[v].isOutputPass===!0){f0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(r)},this.getViewport=function(C){return C.copy(e0)},this.setViewport=function(C,v,m,b){if(C.isVector4)e0.set(C.x,C.y,C.z,C.w);else e0.set(C,v,m,b);R0.viewport(r.copy(e0).multiplyScalar(Y6()).round())},this.getScissor=function(C){return C.copy(i0)},this.setScissor=function(C,v,m,b){if(C.isVector4)i0.set(C.x,C.y,C.z,C.w);else i0.set(C,v,m,b);R0.scissor(W0.copy(i0).multiplyScalar(Y6()).round())},this.getScissorTest=function(){return L7},this.setScissorTest=function(C){R0.setScissorTest(L7=C)},this.setOpaqueSort=function(C){k0=C},this.setTransparentSort=function(C){X7=C},this.getClearColor=function(C){return C.copy(U0.getClearColor())},this.setClearColor=function(){U0.setClearColor(...arguments)},this.getClearAlpha=function(){return U0.getClearAlpha()},this.setClearAlpha=function(){U0.setClearAlpha(...arguments)},this.clear=function(C=!0,v=!0,m=!0){let b=0;if(C){let p=!1;if(h!==null){let F0=h.texture.format;p=M.has(F0)}if(p){let F0=h.texture.type,I0=q.has(F0),E0=U0.getClearColor(),_0=U0.getClearAlpha(),y0=E0.r,r0=E0.g,K7=E0.b;if(I0)R[0]=y0,R[1]=r0,R[2]=K7,R[3]=_0,y.clearBufferuiv(y.COLOR,0,R);else V[0]=y0,V[1]=r0,V[2]=K7,V[3]=_0,y.clearBufferiv(y.COLOR,0,V)}else b|=y.COLOR_BUFFER_BIT}if(v)b|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(m)b|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(b!==0)y.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),w=C},this.dispose=function(){Q.removeEventListener("webglcontextlost",V0,!1),Q.removeEventListener("webglcontextrestored",l0,!1),Q.removeEventListener("webglcontextcreationerror",J7,!1),U0.dispose(),X0.dispose(),N0.dispose(),a0.dispose(),u0.dispose(),F8.dispose(),x.dispose(),_.dispose(),H0.dispose(),O0.dispose(),$0.dispose(),h0.dispose(),h0.removeEventListener("sessionstart",wK),h0.removeEventListener("sessionend",SK),j9.stop()};function V0(C){C.preventDefault(),B1("WebGLRenderer: Context Lost."),f=!0}function l0(){B1("WebGLRenderer: Context Restored."),f=!1;let C=I7.autoReset,v=a.enabled,m=a.autoUpdate,b=a.needsUpdate,p=a.type;b0(),I7.autoReset=C,a.enabled=v,a.autoUpdate=m,a.needsUpdate=b,a.type=p}function J7(C){c0("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function D0(C){let v=C.target;v.removeEventListener("dispose",D0),D7(v)}function D7(C){J8(C),u0.remove(C)}function J8(C){let v=u0.get(C).programs;if(v!==void 0){if(v.forEach(function(m){$0.releaseProgram(m)}),C.isShaderMaterial)$0.releaseShaderCache(C)}}this.renderBufferDirect=function(C,v,m,b,p,F0){if(v===null)v=v8;let I0=p.isMesh&&p.matrixWorld.determinantAffine()<0,E0=bX(C,v,m,b,p);R0.setMaterial(b,I0);let _0=m.index,y0=1;if(b.wireframe===!0){if(_0=_.getWireframeAttribute(m),_0===void 0)return;y0=2}let r0=m.drawRange,K7=m.attributes.position,P0=r0.start*y0,H7=(r0.start+r0.count)*y0;if(F0!==null)P0=Math.max(P0,F0.start*y0),H7=Math.min(H7,(F0.start+F0.count)*y0);if(_0!==null)P0=Math.max(P0,0),H7=Math.min(H7,_0.count);else if(K7!==void 0&&K7!==null)P0=Math.max(P0,0),H7=Math.min(H7,K7.count);let m7=H7-P0;if(m7<0||m7===1/0)return;H0.setup(p,b,E0,m,_0);let T7,k7=o;if(_0!==null)T7=I.get(_0),k7=n,k7.setIndex(T7);if(p.isMesh)if(b.wireframe===!0)R0.setLineWidth(b.wireframeLinewidth*Y6()),k7.setMode(y.LINES);else k7.setMode(y.TRIANGLES);else if(p.isLine){let O8=b.linewidth;if(O8===void 0)O8=1;if(R0.setLineWidth(O8*Y6()),p.isLineSegments)k7.setMode(y.LINES);else if(p.isLineLoop)k7.setMode(y.LINE_LOOP);else k7.setMode(y.LINE_STRIP)}else if(p.isPoints)k7.setMode(y.POINTS);else if(p.isSprite)k7.setMode(y.TRIANGLES);if(p.isBatchedMesh)if(!V7.get("WEBGL_multi_draw")){let{_multiDrawStarts:O8,_multiDrawCounts:w0,_multiDrawCount:z8}=p,q7=_0?I.get(_0).bytesPerElement:1,v9=u0.get(b).currentProgram.getUniforms();for(let q8=0;q8<z8;q8++)v9.setValue(y,"_gl_DrawID",q8),k7.render(O8[q8]/q7,w0[q8])}else k7.renderMultiDraw(p._multiDrawStarts,p._multiDrawCounts,p._multiDrawCount);else if(p.isInstancedMesh)k7.renderInstances(P0,m7,p.count);else if(m.isInstancedBufferGeometry){let O8=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,w0=Math.min(m.instanceCount,O8);k7.renderInstances(P0,m7,w0)}else k7.render(P0,m7)};function h6(C,v,m,b){if(w!==null&&C.isNodeMaterial)w.setObject(b,C);if(S7===!0)d.setState(C,m,!1);if(C.transparent===!0&&C.side===h7&&C.forceSinglePass===!1)C.side=L8,C.needsUpdate=!0,Z1(C,v,b),C.side=N9,C.needsUpdate=!0,Z1(C,v,b),C.side=h7;else Z1(C,v,b)}this.compile=function(C,v,m=null){if(m===null)m=C;if(w!==null)w.renderStart(C,v,m);if(z=N0.get(m),z.init(v),L.push(z),m.traverseVisible(function(p){if(p.isLight&&p.layers.test(v.layers)){if(z.pushLight(p),p.castShadow)z.pushShadow(p)}}),C!==m)C.traverseVisible(function(p){if(p.isLight&&p.layers.test(v.layers)){if(z.pushLight(p),p.castShadow)z.pushShadow(p)}});if(z.setupLights(),w!==null)w.updateLights(z.state.lightsArray);if(K8=this.localClippingEnabled,S7=d.init(this.clippingPlanes,K8),S7===!0)d.setGlobalState(this.clippingPlanes,v);if(w!==null)a.render(z.state.shadowsArray,m,v);let b=new Set;if(C.traverse(function(p){if(!(p.isMesh||p.isPoints||p.isLine||p.isSprite))return;let F0=p.material;if(F0)if(Array.isArray(F0))for(let I0=0;I0<F0.length;I0++){let E0=F0[I0];h6(E0,m,v,p),b.add(E0)}else h6(F0,m,v,p),b.add(F0)}),z=L.pop(),w!==null)w.renderEnd();return b},this.compileAsync=function(C,v,m=null){let b=this.compile(C,v,m);return new Promise((p)=>{function F0(){if(b.forEach(function(I0){let _0=u0.get(I0).currentProgram;if(_0===void 0||_0.isReady())b.delete(I0)}),b.size===0){p(C);return}setTimeout(F0,10)}if(V7.get("KHR_parallel_shader_compile")!==null)F0();else setTimeout(F0,10)})};let g$=null;function hX(C){if(g$)g$(C)}function wK(){j9.stop()}function SK(){j9.start()}let j9=new HY;if(j9.setAnimationLoop(hX),typeof self<"u")j9.setContext(self);this.setAnimationLoop=function(C){g$=C,h0.setAnimationLoop(C),C===null?j9.stop():j9.start()},h0.addEventListener("sessionstart",wK),h0.addEventListener("sessionend",SK),this.render=function(C,v){if(v!==void 0&&v.isCamera!==!0){c0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;if(w!==null)w.renderStart(C,v);let m=h0.enabled===!0&&h0.isPresenting===!0,b=B!==null&&(h===null||m)&&B.begin(T,h);if(C.matrixWorldAutoUpdate===!0)C.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(h0.enabled===!0&&h0.isPresenting===!0&&(B===null||B.isCompositing()===!1)){if(h0.cameraAutoUpdate===!0)h0.updateCamera(v);v=h0.getCamera()}if(C.isScene===!0)C.onBeforeRender(T,C,v,h);if(z=N0.get(C,L.length),z.init(v),z.state.textureUnits=a0.getTextureUnits(),L.push(z),m8.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera)w7.setFromArrayCamera(v);else t0.setFromProjectionMatrix(m8,MZ,v.reversedDepth);if(K8=this.localClippingEnabled,S7=d.init(this.clippingPlanes,K8),D=X0.get(C,A.length),D.init(),A.push(D),this.info.render.frame++,h0.enabled===!0&&h0.isPresenting===!0){let I0=T.xr.getDepthSensingMesh();if(I0!==null)p$(I0,v,-1/0,T.sortObjects)}if(p$(C,v,0,T.sortObjects),D.finish(),w!==null)w.updateLights(z.state.lightsArray);if(T.sortObjects===!0)D.sort(k0,X7);if(y8=h0.enabled===!1||h0.isPresenting===!1||h0.hasDepthSensing()===!1,y8)U0.addToRenderList(D,C);if(this.info.autoReset===!0)this.info.reset();if(S7===!0)d.beginShadows();let p=z.state.shadowsArray;if(a.render(p,C,v),S7===!0)d.endShadows();if((b&&B.hasRenderPass())===!1){let{opaque:I0,transmissive:E0}=D;if(z.setupLights(),v.isArrayCamera){let _0=v.cameras;if(E0.length>0)for(let y0=0,r0=_0.length;y0<r0;y0++){let K7=_0[y0];vK(I0,E0,C,K7)}if(y8)U0.render(C);for(let y0=0,r0=_0.length;y0<r0;y0++){let K7=_0[y0];jK(D,C,K7,K7.viewport)}}else{if(E0.length>0)vK(I0,E0,C,v);if(y8)U0.render(C);jK(D,C,v)}}if(h!==null&&i===0)a0.updateMultisampleRenderTarget(h),a0.updateRenderTargetMipmap(h);if(b)B.end(T);if(C.isScene===!0)C.onAfterRender(T,C,v);if(H0.resetDefaultState(),Z0=-1,c=null,L.pop(),L.length>0){if(z=L[L.length-1],a0.setTextureUnits(z.state.textureUnits),S7===!0)d.setGlobalState(T.clippingPlanes,z.state.camera)}else z=null;if(A.pop(),A.length>0)D=A[A.length-1];else D=null;if(w!==null)w.renderEnd()};function p$(C,v,m,b){if(C.visible===!1)return;if(C.layers.test(v.layers)){if(C.isGroup)m=C.renderOrder;else if(C.isLOD){if(C.autoUpdate===!0)C.update(v)}else if(C.isLight){if(z.pushLight(C),C.castShadow)z.pushShadow(C)}else if(C.isSprite){let I0=v.isArrayCamera?w7:t0;if(!C.frustumCulled||C.intersectsFrustum(I0)){if(b)N8.setFromMatrixPosition(C.matrixWorld).applyMatrix4(m8);let E0=x.update(C),_0=C.material;if(_0.visible)D.push(C,E0,_0,m,N8.z,null,v)}}else if(C.isMesh||C.isLine||C.isPoints){let I0=v.isArrayCamera?w7:t0;if(!C.frustumCulled||C.intersectsFrustum(I0)){let E0=x.update(C),_0=C.material;if(b){if(C.boundingSphere!==void 0){if(C.boundingSphere===null)C.computeBoundingSphere();N8.copy(C.boundingSphere.center)}else{if(E0.boundingSphere===null)E0.computeBoundingSphere();N8.copy(E0.boundingSphere.center)}N8.applyMatrix4(C.matrixWorld).applyMatrix4(m8)}if(Array.isArray(_0)){let y0=E0.groups;for(let r0=0,K7=y0.length;r0<K7;r0++){let P0=y0[r0],H7=_0[P0.materialIndex];if(H7&&H7.visible)D.push(C,E0,H7,m,N8.z,P0,v)}}else if(_0.visible)D.push(C,E0,_0,m,N8.z,null,v)}}}let F0=C.children;for(let I0=0,E0=F0.length;I0<E0;I0++)p$(F0[I0],v,m,b)}function jK(C,v,m,b){let{opaque:p,transmissive:F0,transparent:I0}=C;if(z.setupLightsView(m),S7===!0)d.setGlobalState(T.clippingPlanes,m);if(b)R0.viewport(r.copy(b));if(p.length>0)ZQ(p,v,m);if(F0.length>0)ZQ(F0,v,m);if(I0.length>0)ZQ(I0,v,m);R0.buffers.depth.setTest(!0),R0.buffers.depth.setMask(!0),R0.buffers.color.setMask(!0),R0.setPolygonOffset(!1)}function vK(C,v,m,b){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;if(z.state.transmissionRenderTarget[b.id]===void 0){let P0=V7.has("EXT_color_buffer_half_float")||V7.has("EXT_color_buffer_float");z.state.transmissionRenderTarget[b.id]=new T8(1,1,{generateMipmaps:!0,type:P0?C6:q6,minFilter:O6,samples:Math.max(4,e7.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$7.workingColorSpace})}let F0=z.state.transmissionRenderTarget[b.id],I0=b.viewport||r;F0.setSize(I0.z*T.transmissionResolutionScale,I0.w*T.transmissionResolutionScale);let E0=T.getRenderTarget(),_0=T.getActiveCubeFace(),y0=T.getActiveMipmapLevel();if(T.setRenderTarget(F0),T.getClearColor(l),t=T.getClearAlpha(),t<1)T.setClearColor(16777215,0.5);if(T.clear(),y8)U0.render(m);let r0=T.toneMapping;T.toneMapping=_6;let K7=b.viewport;if(b.viewport!==void 0)b.viewport=void 0;if(z.setupLightsView(b),S7===!0)d.setGlobalState(T.clippingPlanes,b);if(ZQ(C,m,b),a0.updateMultisampleRenderTarget(F0),a0.updateRenderTargetMipmap(F0),V7.has("WEBGL_multisampled_render_to_texture")===!1){let P0=!1;for(let H7=0,m7=v.length;H7<m7;H7++){let T7=v[H7],{object:k7,geometry:O8,material:w0,group:z8}=T7;if(w0.side===h7&&k7.layers.test(b.layers)){let q7=w0.side;w0.side=L8,w0.needsUpdate=!0,yK(k7,m,b,O8,w0,z8),w0.side=q7,w0.needsUpdate=!0,P0=!0}}if(P0===!0)a0.updateMultisampleRenderTarget(F0),a0.updateRenderTargetMipmap(F0)}if(T.setRenderTarget(E0,_0,y0),T.setClearColor(l,t),K7!==void 0)b.viewport=K7;T.toneMapping=r0}function ZQ(C,v,m){let b=v.isScene===!0?v.overrideMaterial:null;for(let p=0,F0=C.length;p<F0;p++){let I0=C[p],{object:E0,geometry:_0,group:y0}=I0,r0=I0.material;if(r0.allowOverride===!0&&b!==null)r0=b;if(E0.layers.test(m.layers))yK(E0,v,m,_0,r0,y0)}}function yK(C,v,m,b,p,F0){if(w!==null&&p.isNodeMaterial)w.setObject(C,p);if(C.onBeforeRender(T,v,m,b,p,F0),C.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),p.onBeforeRender(T,v,m,b,C,F0),p.transparent===!0&&p.side===h7&&p.forceSinglePass===!1)p.side=L8,p.needsUpdate=!0,T.renderBufferDirect(m,v,b,p,C,F0),p.side=N9,p.needsUpdate=!0,T.renderBufferDirect(m,v,b,p,C,F0),p.side=h7;else T.renderBufferDirect(m,v,b,p,C,F0);C.onAfterRender(T,v,m,b,p,F0)}function fK(C){let v=0;for(let m of C)if(m.texture!==null)v++;return v}function Z1(C,v,m){if(v.isScene!==!0)v=v8;let b=u0.get(C),p=z.state.lights,F0=z.state.shadowsArray,I0=p.state.version,E0=$0.getParameters(C,p.state,F0,v,m,z.state.lightProbeGridArray),_0=$0.getProgramCacheKey(E0),y0=b.programs;b.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?v.environment:null,b.fog=v.fog;let r0=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;if(b.envMap=F8.get(C.envMap||b.environment,r0),b.envMapRotation=b.environment!==null&&C.envMap===null?v.environmentRotation:C.envMapRotation,y0===void 0)C.addEventListener("dispose",D0),y0=new Map,b.programs=y0,b.programVariants=new Map;let K7=y0.get(_0);if(K7!==void 0){if(b.currentProgram===K7&&b.lightsStateVersion===I0)return xK(C,E0),K7}else{if(E0.uniforms=$0.getUniforms(C),w!==null&&C.isNodeMaterial)w.build(C,m,E0);C.onBeforeCompile(E0,T),K7=$0.acquireProgram(E0,_0),y0.set(_0,K7),b.uniforms=E0.uniforms}let P0=b.uniforms;if(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)P0.clippingPlanes=d.uniform;if(xK(C,E0),b.needsLights=pX(C),b.lightsStateVersion=I0,b.needsLights)P0.ambientLightColor.value=p.state.ambient,P0.lightProbe.value=p.state.probe,P0.sunLights.value=p.state.sun,P0.sunLightShadows.value=p.state.sunShadow,P0.directionalLights.value=p.state.directional,P0.directionalLightShadows.value=p.state.directionalShadow,P0.spotLights.value=p.state.spot,P0.spotLightShadows.value=p.state.spotShadow,P0.rectAreaLights.value=p.state.rectArea,P0.ltc_1.value=p.state.rectAreaLTC1,P0.ltc_2.value=p.state.rectAreaLTC2,P0.pointLights.value=p.state.point,P0.pointLightShadows.value=p.state.pointShadow,P0.hemisphereLights.value=p.state.hemi,P0.sunShadowMatrix.value=p.state.sunShadowMatrix,P0.sunShadowCascade.value=p.state.sunShadowCascade,P0.directionalShadowMatrix.value=p.state.directionalShadowMatrix,P0.spotLightMatrix.value=p.state.spotLightMatrix,P0.spotLightMap.value=p.state.spotLightMap,P0.pointShadowMatrix.value=p.state.pointShadowMatrix;return b.numLightProbeGrids=fK(z.state.lightProbeGridArray),b.currentProgram=K7,b.uniformsList=null,K7}function xX(C,v,m,b,p){let F0=u0.get(C),I0=F0.currentProgram.id+","+b+","+p,E0=F0.programVariants.get(I0);if(E0===void 0)E0=Z1(C,v,m),F0.programVariants.set(I0,E0);else F0.currentProgram=E0,F0.uniformsList=null,F0.outputColorSpace=b,F0.toneMapping=p;return E0}function hK(C){if(C.uniformsList===null){let v=C.currentProgram.getUniforms();C.uniformsList=s1.seqWithValue(v.seq,C.uniforms)}return C.uniformsList}function xK(C,v){let m=u0.get(C);m.outputColorSpace=v.outputColorSpace,m.batching=v.batching,m.batchingColor=v.batchingColor,m.instancing=v.instancing,m.instancingColor=v.instancingColor,m.instancingMorph=v.instancingMorph,m.skinning=v.skinning,m.morphTargets=v.morphTargets,m.morphNormals=v.morphNormals,m.morphColors=v.morphColors,m.morphTargetsCount=v.morphTargetsCount,m.numClippingPlanes=v.numClippingPlanes,m.numIntersection=v.numClipIntersection,m.vertexAlphas=v.vertexAlphas,m.vertexTangents=v.vertexTangents,m.toneMapping=v.toneMapping}function bX(C,v,m,b,p){if(v.isScene!==!0)v=v8;a0.resetTextureUnits();let F0=v.fog,I0=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?v.environment:null,E0=h===null?T.outputColorSpace:h.isXRRenderTarget===!0?h.texture.colorSpace:$7.workingColorSpace,_0=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,y0=F8.get(b.envMap||I0,_0),r0=b.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,K7=!!m.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),P0=!!m.morphAttributes.position,H7=!!m.morphAttributes.normal,m7=!!m.morphAttributes.color,T7=_6;if(b.toneMapped){if(h===null||h.isXRRenderTarget===!0)T7=T.toneMapping}let k7=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,O8=k7!==void 0?k7.length:0,w0=u0.get(b),z8=z.state.lights;if(S7===!0){if(K8===!0||C!==c){let j7=C===c&&b.id===Z0;d.setState(b,C,j7)}}let q7=!1,v9=!1;if(b.version===w0.__version){if(w0.needsLights&&w0.lightsStateVersion!==z8.state.version)q7=!0;else if(p.isBatchedMesh&&w0.batching===!1)q7=!0;else if(!p.isBatchedMesh&&w0.batching===!0)q7=!0;else if(p.isBatchedMesh&&w0.batchingColor===!0&&p._colorsTexture===null)q7=!0;else if(p.isBatchedMesh&&w0.batchingColor===!1&&p._colorsTexture!==null)q7=!0;else if(p.isInstancedMesh&&w0.instancing===!1)q7=!0;else if(!p.isInstancedMesh&&w0.instancing===!0)q7=!0;else if(p.isSkinnedMesh&&w0.skinning===!1)q7=!0;else if(!p.isSkinnedMesh&&w0.skinning===!0)q7=!0;else if(p.isInstancedMesh&&w0.instancingColor===!0&&p.instanceColor===null)q7=!0;else if(p.isInstancedMesh&&w0.instancingColor===!1&&p.instanceColor!==null)q7=!0;else if(p.isInstancedMesh&&w0.instancingMorph===!0&&p.morphTexture===null)q7=!0;else if(p.isInstancedMesh&&w0.instancingMorph===!1&&p.morphTexture!==null)q7=!0;else if(w0.envMap!==y0)q7=!0;else if(b.fog===!0&&w0.fog!==F0)q7=!0;else if(w0.numClippingPlanes!==void 0&&(w0.numClippingPlanes!==d.numPlanes||w0.numIntersection!==d.numIntersection))q7=!0;else if(w0.vertexAlphas!==r0)q7=!0;else if(w0.vertexTangents!==K7)q7=!0;else if(w0.morphTargets!==P0)q7=!0;else if(w0.morphNormals!==H7)q7=!0;else if(w0.morphColors!==m7)q7=!0;else if(w0.morphTargetsCount!==O8)q7=!0;else if(w0.numLightProbeGrids!==fK(z.state.lightProbeGridArray))q7=!0;else if(w0.outputColorSpace!==E0||w0.toneMapping!==T7)v9=!0}else q7=!0,w0.__version=b.version;let q8=w0.currentProgram;if(q7===!0||v9===!0){if(q8=v9===!0?xX(b,v,p,E0,T7):Z1(b,v,p),w&&b.isNodeMaterial)w.onUpdateProgram(b,q8,w0)}let KQ=!1,W9=!1,y9=!1,F7=q8.getUniforms(),H8=w0.uniforms;if(R0.useProgram(q8.program))KQ=!0,W9=!0,y9=!0;if(b.id!==Z0)Z0=b.id,W9=!0;if(KQ||c!==C){if(R0.buffers.depth.getReversed()&&C.reversedDepth!==!0)C._reversedDepth=!0,C.updateProjectionMatrix();F7.setValue(y,"projectionMatrix",C.projectionMatrix),F7.setValue(y,"viewMatrix",C.matrixWorldInverse);let Q8=F7.map.cameraPosition;if(Q8!==void 0)Q8.setValue(y,l7.setFromMatrixPosition(C.matrixWorld));if(e7.logarithmicDepthBuffer)F7.setValue(y,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2));if(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)F7.setValue(y,"isOrthographic",C.isOrthographicCamera===!0);if(c!==C)c=C,W9=!0,y9=!0}if(w0.needsLights){if(z8.state.sunShadowMap.length>0)F7.setValue(y,"sunShadowMap",z8.state.sunShadowMap,a0);if(z8.state.directionalShadowMap.length>0)F7.setValue(y,"directionalShadowMap",z8.state.directionalShadowMap,a0);if(z8.state.spotShadowMap.length>0)F7.setValue(y,"spotShadowMap",z8.state.spotShadowMap,a0);if(z8.state.pointShadowMap.length>0)F7.setValue(y,"pointShadowMap",z8.state.pointShadowMap,a0)}if(p.isSkinnedMesh){F7.setOptional(y,p,"bindMatrix"),F7.setOptional(y,p,"bindMatrixInverse");let j7=p.skeleton;if(j7){if(j7.boneTexture===null)j7.computeBoneTexture();F7.setValue(y,"boneTexture",j7.boneTexture,a0)}}if(p.isBatchedMesh){if(F7.setOptional(y,p,"batchingTexture"),F7.setValue(y,"batchingTexture",p._matricesTexture,a0),F7.setOptional(y,p,"batchingIdTexture"),F7.setValue(y,"batchingIdTexture",p._indirectTexture,a0),F7.setOptional(y,p,"batchingColorTexture"),p._colorsTexture!==null)F7.setValue(y,"batchingColorTexture",p._colorsTexture,a0)}let U6=m.morphAttributes;if(U6.position!==void 0||U6.normal!==void 0||U6.color!==void 0)j.update(p,m,q8);if(W9||w0.receiveShadow!==p.receiveShadow)w0.receiveShadow=p.receiveShadow,F7.setValue(y,"receiveShadow",p.receiveShadow);if((b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&v.environment!==null)H8.envMapIntensity.value=v.environmentIntensity;if(H8.dfgLUT!==void 0)H8.dfgLUT.value=hO();if(W9){if(F7.setValue(y,"toneMappingExposure",T.toneMappingExposure),w0.needsLights)gX(H8,y9);if(F0&&b.fog===!0)e.refreshFogUniforms(H8,F0);if(e.refreshMaterialUniforms(H8,b,j0,A0,z.state.transmissionRenderTarget[C.id]),w0.needsLights&&w0.numLightProbeGrids>0){let j7=k,Q8=0;for(let x6 of z.state.lightProbeGridArray){if(x6.texture===null)continue;j7.textures[Q8]=x6.texture,j7.min[Q8]=x6.boundingBox.min,j7.max[Q8]=x6.boundingBox.max,j7.resolution[Q8]=x6.resolution,Q8++}for(let x6 in j7)j7[x6].length=Q8;H8.probesSH.value=j7.textures,H8.probesMin.value=j7.min,H8.probesMax.value=j7.max,H8.probesResolution.value=j7.resolution}s1.upload(y,hK(w0),H8,a0)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0)s1.upload(y,hK(w0),H8,a0),b.uniformsNeedUpdate=!1;if(b.isSpriteMaterial)F7.setValue(y,"center",p.center);if(F7.setValue(y,"modelViewMatrix",p.modelViewMatrix),F7.setValue(y,"normalMatrix",p.normalMatrix),F7.setValue(y,"modelMatrix",p.matrixWorld),b.uniformsGroups!==void 0){let j7=b.uniformsGroups;for(let Q8=0,x6=j7.length;Q8<x6;Q8++){let gK=j7[Q8];O0.update(gK,q8),O0.bind(gK,q8)}}return q8}function gX(C,v){C.ambientLightColor.needsUpdate=v,C.lightProbe.needsUpdate=v,C.sunLights.needsUpdate=v,C.sunLightShadows.needsUpdate=v,C.directionalLights.needsUpdate=v,C.directionalLightShadows.needsUpdate=v,C.pointLights.needsUpdate=v,C.pointLightShadows.needsUpdate=v,C.spotLights.needsUpdate=v,C.spotLightShadows.needsUpdate=v,C.rectAreaLights.needsUpdate=v,C.hemisphereLights.needsUpdate=v}function pX(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return u},this.getActiveMipmapLevel=function(){return i},this.getRenderTarget=function(){return h},this.setRenderTargetTextures=function(C,v,m){let b=u0.get(C);if(b.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1)b.__useRenderToTexture=!1;u0.get(C.texture).__webglTexture=v,u0.get(C.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:m,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,v){let m=u0.get(C);m.__webglFramebuffer=v,m.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(C,v=0,m=0){h=C,u=v,i=m;let b=null,p=!1,F0=!1;if(C){let E0=u0.get(C);if(E0.__useDefaultFramebuffer!==void 0){R0.bindFramebuffer(y.FRAMEBUFFER,E0.__webglFramebuffer),r.copy(C.viewport),W0.copy(C.scissor),T0=C.scissorTest,R0.viewport(r),R0.scissor(W0),R0.setScissorTest(T0),Z0=-1;return}else if(E0.__webglFramebuffer===void 0)a0.setupRenderTarget(C);else if(E0.__hasExternalTextures)a0.rebindTextures(C,u0.get(C.texture).__webglTexture,u0.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let r0=C.depthTexture;if(E0.__boundDepthTexture!==r0){if(r0!==null&&u0.has(r0)&&(C.width!==r0.image.width||C.height!==r0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");a0.setupDepthRenderbuffer(C)}}let _0=C.texture;if(_0.isData3DTexture||_0.isDataArrayTexture||_0.isCompressedArrayTexture)F0=!0;let y0=u0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget){if(Array.isArray(y0[v]))b=y0[v][m];else b=y0[v];p=!0}else if(C.samples>0&&a0.useMultisampledRTT(C)===!1)b=u0.get(C).__webglMultisampledFramebuffer;else if(Array.isArray(y0))b=y0[m];else b=y0;r.copy(C.viewport),W0.copy(C.scissor),T0=C.scissorTest}else r.copy(e0).multiplyScalar(j0).floor(),W0.copy(i0).multiplyScalar(j0).floor(),T0=L7;if(m!==0)b=g;if(R0.bindFramebuffer(y.FRAMEBUFFER,b))R0.drawBuffers(C,b);if(R0.viewport(r),R0.scissor(W0),R0.setScissorTest(T0),p){let E0=u0.get(C.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+v,E0.__webglTexture,m)}else if(F0){let E0=v;for(let _0=0;_0<C.textures.length;_0++){let y0=u0.get(C.textures[_0]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+_0,y0.__webglTexture,m,E0)}}else if(C!==null&&m!==0){let E0=u0.get(C.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,E0.__webglTexture,m)}Z0=-1};function bK(C){let v=u0.get(C);if(v.__readFormat!==C.format||v.__readType!==C.type)v.__readFormat=C.format,v.__readType=C.type,v.__formatReadable=e7.textureFormatReadable(C.format),v.__typeReadable=e7.textureTypeReadable(C.type);return v}if(this.readRenderTargetPixels=function(C,v,m,b,p,F0,I0,E0=0){if(!(C&&C.isWebGLRenderTarget)){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _0=u0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&I0!==void 0){if(_0=_0[I0],Array.isArray(_0))_0=_0[0]}if(_0){R0.bindFramebuffer(y.FRAMEBUFFER,_0);try{let y0=C.textures[E0],r0=y0.format,K7=y0.type;if(C.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+E0);let P0=bK(y0);if(P0.__formatReadable===!1){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(P0.__typeReadable===!1){c0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=C.width-b&&(m>=0&&m<=C.height-p))y.readPixels(v,m,b,p,K0.convert(r0),K0.convert(K7),F0)}finally{let y0=h!==null?u0.get(h).__webglFramebuffer:null;R0.bindFramebuffer(y.FRAMEBUFFER,y0)}}},this.readRenderTargetPixelsAsync=async function(C,v,m,b,p,F0,I0,E0=0){if(!(C&&C.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _0=u0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&I0!==void 0){if(_0=_0[I0],Array.isArray(_0))_0=_0[0]}if(_0)if(v>=0&&v<=C.width-b&&(m>=0&&m<=C.height-p)){R0.bindFramebuffer(y.FRAMEBUFFER,_0);let y0=C.textures[E0],r0=y0.format,K7=y0.type;if(C.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+E0);let P0=bK(y0);if(P0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(P0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let H7=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,H7),y.bufferData(y.PIXEL_PACK_BUFFER,F0.byteLength,y.STREAM_READ),y.readPixels(v,m,b,p,K0.convert(r0),K0.convert(K7),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null);let m7=h!==null?u0.get(h).__webglFramebuffer:null;R0.bindFramebuffer(y.FRAMEBUFFER,m7);let T7=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await A5(y,T7,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,H7),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,F0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(H7),y.deleteSync(T7),F0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,v=null,m=0){let b=Math.pow(2,-m),p=Math.floor(C.image.width*b),F0=Math.floor(C.image.height*b),I0=v!==null?v.x:0,E0=v!==null?v.y:0;a0.setTexture2D(C,0),y.copyTexSubImage2D(y.TEXTURE_2D,m,0,0,I0,E0,p,F0),R0.unbindTexture()},this.copyTextureToTexture=function(C,v,m=null,b=null,p=0,F0=0){let I0,E0,_0,y0,r0,K7,P0,H7,m7,T7=C.isCompressedTexture?C.mipmaps[F0]:C.image;if(m!==null)I0=m.max.x-m.min.x,E0=m.max.y-m.min.y,_0=m.isBox3?m.max.z-m.min.z:1,y0=m.min.x,r0=m.min.y,K7=m.isBox3?m.min.z:0;else{let F7=Math.pow(2,-p);if(I0=Math.floor(T7.width*F7),E0=Math.floor(T7.height*F7),C.isDataArrayTexture)_0=T7.depth;else if(C.isData3DTexture)_0=Math.floor(T7.depth*F7);else _0=1;y0=0,r0=0,K7=0}if(b!==null)P0=b.x,H7=b.y,m7=b.z;else P0=0,H7=0,m7=0;let k7=K0.convert(v.format),O8=K0.convert(v.type),w0;if(v.isData3DTexture)a0.setTexture3D(v,0),w0=y.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)a0.setTexture2DArray(v,0),w0=y.TEXTURE_2D_ARRAY;else a0.setTexture2D(v,0),w0=y.TEXTURE_2D;R0.activeTexture(y.TEXTURE0),R0.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,v.flipY),R0.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),R0.pixelStorei(y.UNPACK_ALIGNMENT,v.unpackAlignment);let z8=R0.getParameter(y.UNPACK_ROW_LENGTH),q7=R0.getParameter(y.UNPACK_IMAGE_HEIGHT),v9=R0.getParameter(y.UNPACK_SKIP_PIXELS),q8=R0.getParameter(y.UNPACK_SKIP_ROWS),KQ=R0.getParameter(y.UNPACK_SKIP_IMAGES);R0.pixelStorei(y.UNPACK_ROW_LENGTH,T7.width),R0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,T7.height),R0.pixelStorei(y.UNPACK_SKIP_PIXELS,y0),R0.pixelStorei(y.UNPACK_SKIP_ROWS,r0),R0.pixelStorei(y.UNPACK_SKIP_IMAGES,K7);let W9=C.isDataArrayTexture||C.isData3DTexture,y9=v.isDataArrayTexture||v.isData3DTexture;if(C.isDepthTexture){let F7=u0.get(C),H8=u0.get(v),U6=u0.get(F7.__renderTarget),j7=u0.get(H8.__renderTarget);R0.bindFramebuffer(y.READ_FRAMEBUFFER,U6.__webglFramebuffer),R0.bindFramebuffer(y.DRAW_FRAMEBUFFER,j7.__webglFramebuffer);for(let Q8=0;Q8<_0;Q8++){if(W9)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,u0.get(C).__webglTexture,p,K7+Q8),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,u0.get(v).__webglTexture,F0,m7+Q8);y.blitFramebuffer(y0,r0,y0+I0,r0+E0,P0,H7,P0+I0,H7+E0,y.DEPTH_BUFFER_BIT,y.NEAREST)}R0.bindFramebuffer(y.READ_FRAMEBUFFER,null),R0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(p!==0||C.isRenderTargetTexture||u0.has(C)){let F7=u0.get(C),H8=u0.get(v);R0.bindFramebuffer(y.READ_FRAMEBUFFER,s),R0.bindFramebuffer(y.DRAW_FRAMEBUFFER,S);for(let U6=0;U6<_0;U6++){if(W9)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,F7.__webglTexture,p,K7+U6);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,F7.__webglTexture,p);if(y9)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,H8.__webglTexture,F0,m7+U6);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,H8.__webglTexture,F0);if(p!==0)y.blitFramebuffer(y0,r0,y0+I0,r0+E0,P0,H7,P0+I0,H7+E0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(y9)y.copyTexSubImage3D(w0,F0,P0,H7,m7+U6,y0,r0,I0,E0);else y.copyTexSubImage2D(w0,F0,P0,H7,y0,r0,I0,E0)}R0.bindFramebuffer(y.READ_FRAMEBUFFER,null),R0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(y9)if(C.isDataTexture||C.isData3DTexture)y.texSubImage3D(w0,F0,P0,H7,m7,I0,E0,_0,k7,O8,T7.data);else if(v.isCompressedArrayTexture)y.compressedTexSubImage3D(w0,F0,P0,H7,m7,I0,E0,_0,k7,T7.data);else y.texSubImage3D(w0,F0,P0,H7,m7,I0,E0,_0,k7,O8,T7);else if(C.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,F0,P0,H7,I0,E0,k7,O8,T7.data);else if(C.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,F0,P0,H7,T7.width,T7.height,k7,T7.data);else y.texSubImage2D(y.TEXTURE_2D,F0,P0,H7,I0,E0,k7,O8,T7);if(R0.pixelStorei(y.UNPACK_ROW_LENGTH,z8),R0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,q7),R0.pixelStorei(y.UNPACK_SKIP_PIXELS,v9),R0.pixelStorei(y.UNPACK_SKIP_ROWS,q8),R0.pixelStorei(y.UNPACK_SKIP_IMAGES,KQ),F0===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0)y.generateMipmap(w0);R0.unbindTexture()},this.initRenderTarget=function(C){if(u0.get(C).__webglFramebuffer===void 0)a0.setupRenderTarget(C)},this.initTexture=function(C){if(C.isCubeTexture)a0.setTextureCube(C,0);else if(C.isData3DTexture)a0.setTexture3D(C,0);else if(C.isDataArrayTexture||C.isCompressedArrayTexture)a0.setTexture2DArray(C,0);else a0.setTexture2D(C,0);R0.unbindTexture()},this.resetState=function(){u=0,i=0,h=null,R0.reset(),H0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return MZ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=$7._getDrawingBufferColorSpace(J),Q.unpackColorSpace=$7._getUnpackColorSpace()}}var{sin:d0,cos:p0,PI:J0,abs:x0,hypot:g8,min:w8,max:n7,atan2:g7}=Math,{clamp:E7,lerp:J6}=A6,B0=(...J)=>new P(...J),C9=B0(0,1,0),o1=B0(0,0,1);function A7(J,Q,$){let W=E7(($-J)/(Q-J),0,1);return W*W*(3-2*W)}var aJ=(J,Q,$)=>J+g7(d0(Q-J),p0(Q-J))*$,Q6=(J,Q,$,W=5)=>J6(J,Q,1-Math.exp(-$*W)),e8=7.6,U8=[B0(0,1,Math.sqrt(2)),B0(-Math.sqrt(1.5),1,-Math.sqrt(0.5)),B0(Math.sqrt(1.5),1,-Math.sqrt(0.5))].map((J)=>J.normalize()),xO=(J,Q,$)=>J.clone().multiplyScalar(p0($*J0/2)).addScaledVector(Q,d0($*J0/2)).normalize();class a1{constructor(){this.n=U8[0].clone(),this.forward=U8[1].clone(),this.right=this.forward.clone().cross(this.n),this.trace=[this.n.clone()],this.order=[0],this.goal=1}distance(J){return Math.acos(E7(J.dot(this.n),-1,1))*e8}project(J,Q=0){let $=J.dot(this.right),W=-J.dot(this.forward),Z=g8($,W),K=e8*g7(Z,J.dot(this.n))/n7(0.00000001,Z);return B0($*K,Q,W*K)}move(J,Q){let $=this.right.clone().multiplyScalar(J).addScaledVector(this.forward,-Q),W=$.length()/e8;if(W<0.00000001)return;$.crossVectors(this.n,$).normalize();let Z=this.n.clone().applyAxisAngle($,W);if(U8.some((K)=>K.dot(Z)<-0.51&&K.dot(Z)<K.dot(this.n)))return;for(let K of[this.n,this.forward,this.right])K.applyAxisAngle($,W);if(this.trace.at(-1).distanceTo(this.n)>0.023)this.trace.push(this.n.clone());if(this.trace.length>1350)this.trace.splice(1,1)}}var G8=e8*J0/2,C8=1.58;function E8(J,Q,$=0){return xO(U8[J],U8[(J+1)%3],Q/G8).multiplyScalar(p0($/e8)).addScaledVector(U8[(J+2)%3],d0($/e8))}var bO=new U7().setFromAxisAngle(C9,J0);function kY(){let J={};function Q(K,H,Y,X,U,G,N,E,F=!1,O=0){let M={id:K,room:H,c:B0(Y,X,U),q:new U7,n:B0(),r:B0(),up:B0(),w:N,h:E,circle:F};return M.pose=(q,R,V=0)=>{return M.c.copy(q),M.yaw=R,M.q.setFromEuler(new X8(-V,R,0,"YXZ")),M.n.copy(o1).applyQuaternion(M.q),M.r.set(1,0,0).applyQuaternion(M.q),M.up.copy(C9).applyQuaternion(M.q),M},M.pose(M.c,G,O),M.depth=(q)=>q.dot(M.n)-M.c.dot(M.n),M.across=(q)=>q.dot(M.r)-M.c.dot(M.r),M.contains=(q,R=0.1)=>{let V=M.across(q),k=q.dot(M.up)-M.c.dot(M.up);return F?g8(V,k)<N*0.5-R:x0(V)<N*0.5-R&&x0(k)<E*0.5+0.03},M.rotation=()=>M.to.q.clone().multiply(bO).multiply(M.q.clone().invert()),M.transform=(q,R=!1)=>{if(!R)q.sub(M.c);return q.applyQuaternion(M.rotation()),R?q:q.add(M.to.c)},J[K]=M,M}function $(K,H,Y=!0){if(K.to=H,Y)H.to=K}let W=(K,H,Y,X,U=0,G=0,N=3.7,E=N)=>Q(K,H,Y,G+E/2,X,U,N,E,N===E),Z=(K,H,Y,X=0,U=0,G=3.7,N=G)=>W(K,H,X,Y,J0,U,G,N);$(W("start",0,0,-5.7,0,0,4.8),Z("home",1,3.04,0,0,4.8)),$(W("square",1,-3.04,0,J0/2),Z("court",5,9)),$(W("hall",5,0,-9),Z("phone",7,14)),$(W("near",7,-4,10,J0/2,0,2.28,3.32),W("far",7,-4,-10,J0/2,0,2.28,3.32)),$(W("rain",7,0,-14),Z("window",2,11)),$(Q("fall",2,0,7,-4,0,7.6,7.6,!0,-J0/2),Z("jet",13,10,0,4.9,7.6)),$(W("again",13,7,-8,-J0/2,0,3.15,3.8),W("landing",2,3.8,7,-J0/2,0,3.15,3.8)),$(W("vault",13,0,-13),Z("net",8,11)),$(Q("up",8,0,14.15,11,0,3.7,3.7,!0,-J0),Z("vaultBack",9,9));for(let K of[-1,1]){let H=K<0?"sky":"deep",Y=K<0?0:-5.5;$(W(H,9,2.3*K,-5,0,3.6,3.45,4.1),Z(H+"Back",10,8,2.3*K,Y,3.45,4.1)),$(W(H+"Out",10,0,-8,0,Y),Z(H+"In",12,32,2.7*K))}return $(W("orchard",12,0,-32),Z("pier",3,10)),$(W("roof",3,0,-10),Z("garden",4,8.5)),J}var zY=["The Observatory of Distances","I   ·   Meridian Court","IV   ·   Rising Rain","VIII   ·   Through the Glass","The Dome   ·   Before Dawn","II   ·   The Phone Booth by the Sea","II   ·   Between Two Rings","III   ·   The Far Wall","V   ·   Beneath the Chandelier","VI   ·   The Twin Staircases","VI   ·   Water Lilies","","VII   ·   The Narrow Horizon","IV   ·   Above Water"],r9=(J)=>E7((4-J)*0.4,0,3.6),eZ=(J)=>8.3*Math.atan(J/8.3),k9=(J)=>0.127*(J-4.9*Math.tanh(J/4.9));function rJ(J,Q,$,W){let Z=k9($-W);return B0(p0(Z)*J-d0(Z)*(Q-2.95),2.95+d0(Z)*J+p0(Z)*(Q-2.95),W+eZ($-W))}var oJ=(J)=>E7((J+8)*0.16,0,2.72),w6=38+J0*8,r1=(J)=>E7((J-19)/8,0,J0);function t9(J,Q,$=C8){let W=r1(J);return B0(Q,8-(8-$)*p0(W),-8-(8-$)*d0(W)+n7(0,19-J)+n7(0,J-19-8*J0))}function tJ(J=0,Q=2.1,$=C8){return{p:B0(J,$,-1.3),u:B0(0,0.35,-E7(Q,1.1,4.4)),crossed:!1,t:0,done:!1,h:$}}function eJ(J,Q,$,W=0,Z=!1){let{p:K,u:H,h:Y}=J;if(J.t+=Q,H.x+=(W*3.9-H.x*3.3)*Q,!J.crossed){if(H.y+=(1.36+13.8*A7(0,1.44,J.t))*Q,H.z+=(-1.55-H.z)*Q*0.48,K.addScaledVector(H,Q),K.x=E7(K.x,-2.14,2.14),$.depth(K)<=0)$.transform(K),$.transform(H,!0),J.crossed=!0,J.crossAt=J.t}else{if(H.y-=6.9*Q,K.addScaledVector(H,Q),K.x=E7(K.x,-5.9,5.9),!Z&&K.y<=Y+oJ(K.z))J.done=!0,K.y=Y+oJ(K.z);if(Z&&K.y<-0.5)J.done=!0}return J}var k$=(J)=>5.9-7.4*J,t1=(J,Q,$)=>Math.sqrt(n7(0,1-((J-Q)/$)**2)),AY=(J)=>A7(7,3.28,x0(J))*A7(0.58,2.39,x0(J)),z9=2.95,t6=17,$6=(J)=>Math.exp((14-J)/t6);function a7(J,Q,$,W=0,Z=B0()){let K=(Q-J.x)*$6(J.z)/t6,H=Math.exp(($-J.z)/t6),Y=1+(K*K+(H-1)**2)/(2*H),X=Y<=1.0000000001?t6:t6*Math.acosh(Y)/Math.sqrt((Y-1)*(Y+1));return Z.set(J.x+X*K/H,W,J.z+X*(K*K+H*H-1)/(2*H))}function e9(J,Q,$){let W=Math.hypot(Q,$)/t6;if(W<0.0000000001)return 0;let Z=Math.sinh(W)/W,K=Math.cosh(W)-$*Z/t6;return J.x+=Q*Z/($6(J.z)*K),J.z-=t6*Math.log(K),2*Math.atan2(Q*Z/t6,1+K)}var r7={x:-1.14,player:0.24,z:-7.85,depth:0.56,top:0.482,hip:-7.91,rigOffset:0.285,eye:1.17},_8=16,Z8=1.05,e6=_8-Z8,o8=22.5,e1=o8*p0(_8/o8),C$=(J)=>o8*p0(E7(J,-_8,_8)/o8)/e1,J1=(J)=>1+3.46*(1-Math.exp(-((_8-Math.min(_8,x0(J)))**2)/10)),z$=(J)=>J+Math.sign(J)*e6,IY=(J)=>J-Math.sign(J)*e6;function A$(J,Q,$){let W=g8(Q,$);if(W<0.0000000001)return 0;let Z=J.z/o8,K=d0(Z),H=p0(Z),Y=Q/W,X=$/W,U=W/o8,G=p0(U),N=d0(U),E=Math.asin(E7(K*G+H*X*N,-1,1)),F=g7(Y*N,H*G-K*X*N),O=J.x/C$(J.z)+e1*F;return J.z=E*o8,J.x=O*C$(J.z),g7(Y*H,X*H*G-K*N)-g7(Y,X)}function I$(J,Q){let $=J.z/o8,W=Q.z/o8,Z=(Q.x/C$(Q.z)-J.x/C$(J.z))/e1,K=p0(W)*d0(Z),H=d0(W-$)+d0($)*p0(W)*(1-p0(Z)),Y=p0(W-$)-p0($)*p0(W)*(1-p0(Z)),X=g8(K,H),U=X<0.0000000001?o8:o8*g7(X,Y)/X;return B0(K*U,Q.y-J.y,H*U)}function T$(J){let Q=[B0(-2.2,0,10),B0(2.2,0,10),B0(J.x,0,J.z)],$=Q.map((K,H)=>[1,2].map((Y)=>{let X=Q[(H+Y)%3];return a7(K,X.x,X.z).sub(K)})),W=$.map(([K,H])=>K.angleTo(H)*180/J0),Z=$.every(([K])=>K.length()>0.08);return{vertices:Q,legs:$,angles:W,sum:Z?W.reduce((K,H)=>K+H):null}}var TY=[0,1,5,7,2,13,8,9,10,12,3,4],JK=(J)=>J===6?5:J,QK=(J)=>{J=(J%(G8*3)+G8*3)%(G8*3);let Q=Math.floor(J/G8),$=J-Q*G8;return E8(Q,$,-0.72*A7(0,1.21,Math.min($,G8-$)))};class $K{constructor(){this.room=0,this.p=B0(-1.22,0.1,6.52),this.yaw=0.39,this.route=[]}tick(J,Q){let $=J.e,W=this.p,Z=this.room,K=JK(Z),H=JK(J.room);this.dt=Q,this.speed=0,this.look=null,this.mode="idle",this.reach=null,$.lean=$.tilt=$.twist=$.roll=0;let Y=TY.indexOf(H)-TY.indexOf(K);if(this.flight){let X=this.flight;if(eJ(X,Q*0.685,J.doors.fall),X.crossed&&this.room===2)this.room=13,this.route.push("fall");if(W.copy(X.p),W.y-=C8,this.mode="jump",this.yaw=J0,$.lean=X.crossed?-0.8:0.11*Math.sin(X.t*2),$.roll=0.21*Math.sin(X.t*4),X.done)this.flight=null,J.demoDone=!0,J.fx("wet")}else if(this.waitFor===H){if(Z===1)this.sphereWalk(QK(0.68),2.28);else if(Z===10)this.walk(-2.3,6.44,2.1);else if(Z===9)this.walk(-1.56,6.84,2.3);else if(Z===5)this.walk(-1.65,5.87,2.4);else if(Z===7)this.walk(-1.62,10,2.51);else if(Z===2)this.walk(1,7.26,2.55);else if(Z===8)this.walk(-1.1,2.63,2.62);else if(Z===12)this.walk(-1.95,25.44,3.54);else if(Z===3)this.walk(-0.91,2.12,3.46);else if(Z===4)this.walk(-1.18,5.67,2.55);if(!this.speed)this.yaw=aJ(this.yaw,0,Q*5)}else if(this.waitFor=null,Y!==0)if(Z===13&&H===2&&J.demoDone)this.walk(1.84,-6.27,2.33);else this.pursue(J,Y>0);else this.explore(J);this.present(J)}walk(J,Q,$=3.36){let W=this.p,Z=this.room,K=J-W.x,H=Q-W.z;if(Z===7){let U=a7(W,J,Q);K=U.x-W.x,H=U.z-W.z}if(Z===6){let U=I$(W,B0(J,0,Q));K=U.x,H=U.z}let Y=g8(K,H);if(Y<0.002)return W.x=J,W.z=Q,!0;let X=Math.min(1,this.dt*$/Y);if(this.speed=Y*X/this.dt,this.look=g7(K,Z===8?-H:H),Z===7)e9(W,K*X,H*X);else if(Z===6)A$(W,K*X,H*X);else W.x+=K*X,W.z+=H*X;return X===1}sphereWalk(J,Q){let $=this.n,W=$.angleTo(J);if(W<0.00001)return!0;let Z=Math.min(W,Q*this.dt/e8);return this.speed=Z*e8/this.dt,this.previous=$.clone(),$.applyAxisAngle($.clone().cross(J).normalize(),Z),Z===W}pass(J,Q,$=!1){let W=J.doors[Q].to;this.route.push(Q);let Z=this.room;this.waitFor=$?JK(Z):null,this.room=W.room,this.p.copy(W.c).setY(0);let K=this.offset||0;if(this.offset=0,this.p.x+=K,this.yaw+=W.yaw-J.doors[Q].yaw+J0,W.room===1)this.n=W.id==="home"?E8(0,-3.04,K):E8(2,G8+3.04,K),this.distance=0,this.onTrack=!1;if(W.room===5)this.p.set(K,0,W.id==="court"?9:-9),this.round=!1,this.arrived=!1,this.lampTime=0,this.boothStage=0;if(W.room===7)this.p.set(K/$6(W.id==="phone"?14:-14),0,W.id==="phone"?14:-14),this.short=W.id==="rain";if(W.room===8)this.p.z=W.id==="net"?0:w6,this.yaw=W.id==="net"?J0:0;if(W.room===9)this.p.y=r9(this.p.z);if(W.room===10)this.lower=W.id.startsWith("deep"),this.p.y=this.lower?-5.5:0;if(W.room===12)this.p.set(K+(W.id==="orchard"?0:W.id==="skyIn"?-2.7:2.7),0,W.id==="orchard"?-32:32);if(W.room===3)this.met=!1,this.p.set(K,0,W.id==="pier"?10:-10);if(W.id==="vaultBack")this.yaw=J0}through(J,Q,$=!1,W=4.48){let Z=J.doors[Q],K=Z.c.x,H=Z.c.z;if(this.room===8)H=Q==="net"?0:w6;if(this.room===12)K=Q==="orchard"?0:Q==="skyIn"?-2.7:2.7,H=Q==="orchard"?-32:32;if(this.room===7)K=0,H=Q==="rain"?-14:14;if(this.room===5)H=Q==="court"?9:-9;let Y=Q==="again"||Q==="landing"?0:Q==="rain"||Q==="window"?0.88:-0.87;if(K+=Y/(this.room===7?$6(H):1),this.walk(K,H,W))this.offset=Y,this.pass(J,Q,$)}pursue(J,Q){let $=this.p;switch(this.room){case 0:return this.through(J,"start");case 1:if(this.sphereWalk(Q?E8(2,G8+3.04):E8(0,-3.04),4.45))this.pass(J,Q?"square":"home");return;case 5:if(x0($.z)<2.06||$.z*(Q?1:-1)>2.05){let W=$.x>1?1.86:-1.86;if(x0($.x)<1.36&&x0($.z)>1.05)return this.walk(W,$.z,4.35);return this.walk(W,Q?-2.2:2.2,4.35)}return this.through(J,Q?"hall":"court");case 6:return this.leaveBooth(Q?-1:1,4.55);case 7:if(Q&&$.z>4&&this.walk(-4,10,4.34)){this.shortcut(J);return}if(Q&&$.z>4)return;return this.through(J,Q?"rain":"phone");case 2:if(!Q)return this.through(J,"window");if(this.walk(0.92,-1.3,4.7))this.lift(J);return;case 13:return this.through(J,Q?"vault":"again");case 8:return this.through(J,Q?"up":"net");case 9:return this.through(J,Q?"sky":"vaultBack");case 10:return this.through(J,(this.lower?"deep":"sky")+(Q?"Out":"Back"));case 12:return this.through(J,Q?"orchard":"skyIn",!1,5.1);case 3:return this.through(J,Q?"roof":"pier");case 4:return this.through(J,"garden")}}lift(J){this.flight=tJ(0.92,2.26),J.fx("toss")}leaveBooth(J,Q){if(this.walk(J>0?-0.51:-0.33,J*16,Q)){if(this.p.z=J*1.05,this.room=5,this.round=!0,this.route.push(J>0?"south":"north"),J>0)this.arrived=!0}}shortcut(J){this.p.set(-4,0,-10),this.yaw=J0/2,this.short=J.exited=!0,this.route.push("near"),J.fx("take")}explore(J){let{p:Q,room:$}=this,W=J.p;switch($){case 0:if(W.z<-1.73)return this.through(J,"start",!0,3.34);this.walk(-1.22,J.age<0.52?6.52:E7(W.z-2.56,-4.59,6.52),2.61);return;case 1:{let Z=E8(2,G8+3.04,-0.87);if(J.guiding&&J.stage>=4||J.sphere.distance(Z)<2.07){if(this.sphereWalk(Z,3.19))this.offset=-0.87,this.pass(J,"square",!0);return}if(!this.onTrack)this.distance=0.68,this.onTrack=this.sphereWalk(QK(0.68),2.43);else if(J.touched||J.sphere.distance(this.n)<3.18){if(!J.guiding&&!J.reverse&&J.sphere.distance(this.n)>4.12)return;let K=J.guiding?1.95:1.72;this.distance+=this.dt*K*(J.reverse?-1:1),this.sphereWalk(QK(this.distance),K*1.6)}return}case 5:if(J.room===5&&W.z<-4.7)return this.through(J,"hall",!0,3.44);if(this.arrived&&J.room===5&&W.z>1.05){J.line("howlong","Sorry I took so long. It looks more convenient from outside.",4),this.walk(-1.48,2.1,1.87);return}if(this.arrived&&J.room===6)this.arrived=!1,this.round=!1,this.boothStage=0;if(this.round){this.walk(-1.8,Q.z>0?2.16:-4.41);return}if(J.room===5&&J.lastGate!=="court"&&W.z<0){this.walk(-1.71,-4);return}if(this.boothStage===0&&this.walk(-1.79,2.46,3.38))this.boothStage=1;else if(this.boothStage===1&&this.walk(-1.79,-2.14,3.71))this.boothStage=2;else if(this.boothStage===2&&this.walk(-0.33,-2.14,3.2))this.boothStage=3;else if(this.boothStage===3&&this.walk(-0.33,-1.05,3.21))this.room=6,this.lampTime=0,Q.z=-16,this.route.push("green");return;case 6:if(J.room===5&&W.z<-1.05||J.room===6&&W.z<-2.63)return this.leaveBooth(-1,4.35);if(this.lampTime<1.38){if(this.walk(-1.09,0,3.54))this.lampTime+=this.dt,this.reach=B0(-1.56,1.03,0),this.look=-0.47;return}if(J.room===5&&W.z>1.05||Q.z>0.42)return this.leaveBooth(1,2.71);return;case 7:if(W.z<-8&&!J.found)J.found=J.time;if((W.z<-11.05||J.stage>=2&&J.guiding)&&this.short)return this.through(J,"rain",!0,3.97);if(!this.short)if(J.found&&J.time-J.found>1.3){if(this.walk(-4,10,2.61))this.shortcut(J)}else this.walk(-1.48,10,2.51);else this.walk(-1.71/$6(-10),-10,3.74);return;case 2:if(W.z<7.9||J.flight||J.demo>0)J.demo+=this.dt;if(this.walk(0.92,J.demo>0?-1.3:6.16,3.46)&&J.demo>0)this.lift(J);return;case 13:if(W.z<-6.75)return this.through(J,"vault",!0,4.35);return this.walk(1.84,-6.27,2.73);case 8:if(J.u>w6-4.1)return this.through(J,"up",!0,3.5);return this.walk(-1.14,E7(J.u+2.99,2.48,w6-1.11),3.29);case 9:if(W.z<0.39)return this.through(J,"sky",!0,3.53);return this.walk(-2.3,E7(W.z-3.8,-4.76,4.21),3.27);case 10:if(W.z<-3.1)return this.through(J,(this.lower?"deep":"sky")+"Out",!0,4.53);if(this.walk(-1.3,-0.51,2.82)&&J.low!==!!this.lower)this.mode="kneel";return;case 12:if(W.z<-15.7)return this.through(J,"orchard",!0,5.09);if(this.walk(-3.65,-21,4.55))this.mode="sit",this.look=J0/2;return;case 3:{if(!this.met){if(this.walk(-0.91,2.12,3.32))this.met=!0}else if(!J.leave){if(this.look=0,this.reach=B0(-1.174,1.28,2.64),J.inside&&J.w<0.21&&J.dist(0,0)<2.11)J.leave=0.01,J.line("meet","There you are. I watched you disappear a piece at a time.",3.96,"warm",!0)}else{J.leave+=this.dt;let Z=A7(2,5.3,J.leave);if(W.z<-1&&J.leave>5.3)if(Q.x>-3.85&&Q.z>0)this.walk(-4.22,2.92,4.8);else if(Q.z>-3.7)this.walk(-4.21,-4.19,4.84);else this.through(J,"roof",!0,4.84);else this.walk(-0.91-1.17*Z,2.12+2.42*Z);if(J.leave>5.29)J.line("see","Now I know why you were looking at me like that.",4,"curious")}return}case 4:if(J.rise<0.79){if(this.walk(-1.21,1.93,2.64))this.look=2.1,this.reach=B0(-0.86,1.23+0.46*Math.sin(J.rise*13),1.4)}else if(this.walk(r7.x,r7.hip-r7.rigOffset,2.46))this.mode="sit",this.look=J0}}present(J){let{p:Q,room:$}=this,W=J.e;if(W.room=$,W.scale=1,W.p.copy(Q),$===1){if(W.p.copy(J.sphere.project(this.n,0.057)),this.speed&&this.previous){let Z=W.p.clone().sub(J.sphere.project(this.previous));this.look=g7(Z.x,Z.z)}}if($===7)a7(J.hall,Q.x,Q.z,0,W.p);if($===6)W.p.y=0.023;if($===8)W.tilt=r1(Q.z),W.p.copy(t9(Q.z,Q.x,0));if($===12){let Z=J.front??32;W.p.copy(rJ(Q.x,0,Q.z,Z)),W.twist=k9(Q.z-Z)}if($===13&&!this.flight)W.p.y=oJ(W.p.z);if($===9)W.p.y=r9(W.p.z);if($===0)W.p.y=0.095;if(W.mode=this.speed>0.07?this.speed>2.66?"run":"walk":this.mode,W.stride=this.speed,W.reach=this.reach,this.look===null&&W.room===J.room&&!this.flight)this.look=g7(J.p.x-W.p.x,J.p.z-W.p.z);if(W.mode==="sit")this.yaw=this.look??this.yaw;if(this.look!==null)this.yaw=aJ(this.yaw,this.look,1-Math.exp(-this.dt*9.3));W.yaw=this.yaw}}var JJ=Math.sign,P$=["I love this part of the walk. We’re almost there.","Shall we go opposite ways? Meet you at the mug.","My first time, I tried to grab that beam.","Shift the garden just a little. The apple has two cores.","It’s nice here. Can we stay a little longer?","Walk around it. There’s another door on the other side.","I once took shelter here. Barely made it home for dinner.","I left my cup two steps away. Now it’s a minute’s walk.","At last we can see how dusty it is.","Different staircases? I’ll take the left one.","At least when you’re here, I know which way is up.","","I’m here. There’s just a little more evening between us.","Again? I’ll watch from here."];class WK{constructor(){this.time=this.age=this.bob=this.roll=this.stride=this.foot=this.rise=this.laps=this.jumps=this.roofTime=this.w=this.manualLook=this.lineEnd=this.phase=this.stage=0,this.pitch=0.021,this.yaw=0.02,this.p=B0(0.24,C8,9.82),this.vel=B0(),this.events=[],this.lines={},this.visited=new Set([0]),this.doors=kY(),this.e={room:0,p:B0(),yaw:0.39,mode:"idle",lean:0,roll:0,tilt:0},this.hall=B0(0,C8,14),this.updateHall(),this.companion=new $K,this.sphere=new a1,this.bearing(),this.enter(0)}fx(J){this.events.push({fx:J})}line(J,Q,$=3.8,W="warm",Z=!1){if(this.lines[J]||!Z&&this.lineEnd>this.time)return!1;return this.lines[J]=!0,this.lineEnd=this.time+$,this.events.push({text:Q,duration:$,face:W}),!0}dist(J,Q){return g8(this.p.x-J,this.p.z-Q)}enabled(J){return!!J.to}act(){if(!this.hint)return;if(this.room===4){if(!this.open)this.open=!0,this.fx("power"),this.fx("rise");else this.sit=!this.sit;return}if(this.room===1)this.reverse=!this.reverse;this.line("talk"+this.time,P$[this.room],3.64,"curious",!0)}setW(J){if(this.room!==3)return;this.slice=E7(J,0,1)}enter(J,Q=""){if(this.visited.add(J),this.room=J,this.age=this.stage=this.wait=this.phase=this.overhead=this.panorama=0,this.sit=!1,this.map=!1,this.hint=this.cue="",this.lineEnd=0,this.lastGate=Q,J===0||J===5){if(this.sphere=new a1,J===0)this.sphere.move(0,3.04);else this.sphere.move(-3.04,0);this.bearing()}if(J===1)this.progress=0,this.lastVertex=-1,this.revProgress=0,this.lapsOnEntry=this.laps,this.reverse=!1,this.touched=!1;if(J===2)this.demo=0,this.demoDone=!1;if(J===3)this.slice=null,this.w=0,this.leave=0,this.inside=!1;if(J===5&&(Q==="green"||Q==="red"||Q==="hall"))this.stage=1;if(J===6)this.dir=Q==="north"?-1:1;if(J===7)this.found=this.exited=!1,this.updateHall();if(J===5)this.hall.set(0,C8,14),this.updateHall();if(J===2)this.hall.set(0,C8,-14),this.updateHall();if(J===8)this.u=Q==="up"?w6-E7(11-this.p.z,0,0.12):E7(11-this.p.z,0,0.12),this.p.copy(t9(this.u,this.p.x));if(J===10)this.low=Q.startsWith("deep");if(J===12||J===3||J===10)this.front=J===12?this.p.z:J===10?31.84:-31.84,this.horizon()}bearing(){let J=this.sphere;for(let[Q,$,W]of[[this.doors.home,E8(0,-3.04),E8(0,-3.02)],[this.doors.square,E8(2,G8+3.04),E8(2,G8+3.02)]]){let Z=J.project($,Q.h/2),K=J.project(W).sub(Z);Q.pose(Z,g7(K.x,K.z))}}updateHall(){if(this.room===7)this.hall.copy(this.p);this.hallDoors(this.hall)}hallDoors(J){for(let[Q,$,W,Z]of[["phone",0,14,J0],["rain",0,-14,0],["near",-4,10,J0/2],["far",-4,-10,J0/2]]){let K=this.doors[Q],H=a7(J,$,W,K.h/2),Y=a7(J,$,W+0.01).sub(H);K.pose(H,Z+g7(Y.x,Y.z))}}horizon(){for(let[J,Q]of[["skyIn",32],["deepIn",32],["orchard",-32]]){let $=this.doors[J],W=J==="orchard"?0:J==="skyIn"?-2.7:2.7;$.pose(rJ(W,$.h/2,Q,this.front),$.yaw),$.q.premultiply($.q.clone().setFromAxisAngle(B0(0,0,1),k9(Q-this.front))),$.r.set(1,0,0).applyQuaternion($.q),$.up.set(0,1,0).applyQuaternion($.q)}}cross(J){let Q=J.to,$=Q.room,W=this.room,Z=J.across(this.p);if(this.fx("toss"),$===1){if(this.sphere=new a1,Q.id==="home")this.sphere.move(Z,3.029);else this.sphere.move(-3.029,Z);this.bearing(),this.p.set(0,C8,0)}else{if(J.transform(this.p),Q.depth(this.p)<0.003)this.p.addScaledVector(Q.n,0.003-Q.depth(this.p));if($===12)this.p.z=Q.id==="orchard"?-31.987:31.987,this.p.x=(Q.id==="orchard"?0:Q.id==="skyIn"?-2.7:2.7)-p0(Q.yaw)*Z,this.p.y=C8;if($===7&&W!==7){let K=Q.id==="rain"?-13.986:13.986;this.p.set(-Z*p0(Q.yaw)/$6(K),C8,K)}}if(W!==8&&$!==8||J.id!=="up"&&Q.id!=="up")this.yaw+=Q.yaw-J.yaw+J0,this.yaw=g7(d0(this.yaw),p0(this.yaw));if($===7&&W===7){this.yaw+=J0-(Q.yaw-J.yaw+J0),this.vel.x=-this.vel.x,this.vel.z=-this.vel.z;let K=(Q.id==="far"?-10:10)+Z;this.p.set(-4+0.025/$6(K),C8,K),this.updateHall();return}if(J.id!=="up"&&Q.id!=="up")J.transform(this.vel,!0);this.enter($,Q.id)}route(J){let Q=this.p,$=this.room,W=this.stage,Z=(X,U,G=-0.095,N=!1)=>({x:X,z:U,pitch:G,stop:N}),K=(X)=>{let U=this.doors[X];return Z(U.c.x-U.n.x*0.74,U.c.z-U.n.z*0.74,0)},H=(X,U,G=-0.15,N=0.24)=>{if(this.dist(X,U)<N)this.stage++;return Z(X,U,G)},Y=(X,U,G,N)=>{if(this.wait+=J,this.wait>=X)this.wait=0,this.stage++;return Z(U,G,N,!0)};switch($){case 0:return this.age<1.38?Z(-1.22,6.52,-0.082,!0):K("start");case 1:{let X=this.sphere;if(this.laps>this.lapsOnEntry&&W<3)return this.stage=3,Z(0,-1,-0.21,!0);if(W===0&&this.panorama<4.2){this.panorama+=J;let U=X.project(U8[0]);return Z(U.x,U.z,-0.18,this.panorama>0.47||U.length()<1.59)}if(W<=3){let U=X.project(U8[W%3]);if(U.length()<0.099)this.stage++;return Z(U.x,U.z,W===3?-0.32:-0.24)}if(W===4){let U=X.project(E8(0,-1.26,2.24));return Y(4.05,U.x,U.z,-0.56)}return K("square")}case 5:if(!W&&Q.z>1.35&&Q.z<4.64&&this.age<5.56)return Z(0,0,-0.045,!0);if(!W&&Q.z<1.06)if(x0(Q.x)<1.32&&Q.z<-1.05)this.stage=1;else return Z(2*JJ(Q.x||1),2);if(!W&&Q.z<2.2&&x0(Q.x)>0.57)return Z(0,3);if(W&&Q.z>-1.06)return Z(2.4*JJ(Q.x||1),-3.1);if(W&&Q.z>-2.25&&x0(Q.x)>0.67)return Z(0,-3.2);return W?K("hall"):Z(0,0.31,0);case 6:{let X=I$(Q,B0(0,C8,-16*this.dir));return Z(Q.x+X.x,Q.z+X.z-0.41*this.dir,-0.056)}case 7:if(!W){let X=a7(Q,0,-10.65);return H(X.x,X.z,0.013,0.29)}if(W===1){let X=a7(Q,-2.14,10),U=a7(Q,-4,-10),G=A7(1.05,2.4,this.wait);return Y(5.2,J6(X.x,U.x,G),J6(X.z,U.z,G),-0.04)}if(W===2)return Y(1.62,Q.x-2,Q.z+0.62,-0.146);return K("rain");case 2:if(!this.demoDone&&Q.z<4.9)return Z(0.55,-3,0.06+0.57*A7(3.21,4.26,this.demo),!0);return Z(0,-4,0.09+0.48*A7(5,-1,Q.z));case 13:return K("vault");case 8:return Z(0,-5,0.15+0.26*A7(9,17,this.u)+0.24*A7(39,44,this.u)-0.65*A7(53,61,this.u));case 9:return Z(Q.z<4&&Q.x<0?-2.3:2.3,-6,0.245);case 10:if(!W)return H(0.75,0.95,this.low?0.47:-0.68);if(W===1)return Y(2.9,-1,-1,this.low?1.09:-1.09);return K(this.low?"deepOut":"skyOut");case 12:return Z(0,-34,-0.085);case 3:if(!W)return H(0,0.35,-0.056);if(W===1)return Y(5.72,-1.78,4,0.015);return K("roof");case 4:if(!this.open)return Z(0.83,1.77,-0.21);if(this.rise<1)return Z(0,-8,0.14+0.39*d0(this.rise*J0),!0);if(!W)return H(1.64,-5.59,0.04);if(!this.sit&&this.dist(r7.player,r7.hip)<0.46)this.sit=!0;if(this.sit){let X=this.thanks?A7(0.14,1.89,this.time-this.thanks)*A7(5.52,3.98,this.time-this.thanks):0;return Z(Q.x-d0(X*1.52),Q.z-p0(X*1.52),0.027-0.169*X,!0)}return Z(r7.player,r7.hip,0.03)}}tick(J,Q={}){if(this.time+=J,this.age+=J,Q.yaw||Q.pitch)this.manualLook=this.time,this.yaw+=Q.yaw||0,this.pitch=E7(this.pitch+(Q.pitch||0),-1.54,1.54);if(this.open)this.roofTime+=J,this.rise=A7(0.08,7.5,this.roofTime);if(this.guiding=!!Q.guide,this.room===7)this.overhead=Q6(this.overhead,this.map&&!this.guiding?1:0,J,6.6);if(this.room===1){let $=this.guiding?this.stage===0&&this.panorama>0.72&&this.panorama<3.36:this.map;this.overhead=Q6(this.overhead,$?1:0,J,4.7)}if(this.room===3&&Q.guide)this.slice=null;if(this.flight)this.fly(J,Q);else this.walk(J,Q);this.companion.tick(this,J),this.story(J)}walk(J,Q){let $=Q.x||0,W=Q.z||0,Z=this.p,K=this.room,H=this.vel;if(($||W)&&this.sit)this.sit=!1;let Y=p0(this.yaw)*$-d0(this.yaw)*W,X=-d0(this.yaw)*$-p0(this.yaw)*W;if(K===7&&this.map&&!Q.guide)Y=$,X=-W;let U=Q.fast?4.7:2.62;if(Q.guide){let F=this.route(J);if(Y=F.x-Z.x,X=F.z-Z.z,K===8)X=-1;let O=g7(-Y,-X);this.yaw=aJ(this.yaw,O,1-Math.exp(-J*5.7)),this.pitch=Q6(this.pitch,F.pitch,J,4);let M=g8(Y,X);if(U=K===12?3.92:K===1?2.16:K===3?1.65:2.63,F.stop||p0(O-this.yaw)<0.79||M<0.05)U=0;else U=w8(U,M*6);if(M>0)Y/=M,X/=M}if(this.sit)U=0;let G=n7(1,g8(Y,X));H.x=Q6(H.x,Y/G*U,J,17),H.z=Q6(H.z,X/G*U,J,17);let N=Z.clone(),E=H.length()*J;if(K===1){let F=this.sphere,O=F.n.clone();F.move(H.x*J,H.z*J);for(let M of U8){let q=F.n.dot(M);if(q<-0.405){let R=F.project(M).normalize().multiplyScalar(e8*(Math.asin(-0.405)-Math.asin(q)));F.move(R.x,R.z)}}this.bearing(),E=O.distanceTo(F.n)*e8;for(let M of[this.doors.home,this.doors.square])if(M.depth(Z)<0.008&&M.contains(Z)&&M.n.dot(H)<0){this.cross(M);return}this.countTurns()}else if(K===8){this.u=E7(this.u-H.z*J,0,w6);let F=3.1+6*A7(18,10,w8(this.u,w6-this.u));Z.copy(t9(this.u,E7(Z.x+H.x*J,-F,F)));for(let[O,M]of[["net",this.u<0.006&&H.z>0],["up",this.u>w6-0.006&&H.z<0]])if(M&&this.doors[O].contains(Z)){this.cross(this.doors[O]);return}E=Z.distanceTo(N)}else{if(K===7){let F=e9(Z,H.x*J,H.z*J);this.yaw+=F,H.applyAxisAngle(B0(0,1,0),F),this.updateHall();for(let[O,M,q]of[["phone",0,14],["rain",0,-14],["near",-4,10],["far",-4,-10]]){let R=this.doors[O];if((M===0?Math.sign(q)*(Z.z-q)>=-0.005:Z.x<=-4+0.005/$6(Z.z))&&R.contains(Z,0.055)&&R.n.dot(H)<0){this.cross(R);return}}}else if(K===6){let F=A$(Z,H.x*J,H.z*J);this.yaw+=F,H.applyAxisAngle(B0(0,1,0),F)}else Z.addScaledVector(H,J);if(K===6&&x0(Z.z)>=_8){let F=JJ(Z.z);Z.x=E7(Z.x,-0.82,0.82),Z.z=IY(Z.z),this.enter(5,F>0?"red":"green");return}if(K===5){if(x0(Z.x)<1.17&&x0(Z.z)<Z8+0.16){if(x0(N.x)>=1.17)Z.x=JJ(N.x)*1.17;else if(x0(Z.x)>0.82)if(x0(N.x)<=0.82&&x0(N.z)<Z8+0.16)Z.x=JJ(Z.x)*0.82;else Z.z=JJ(N.z)*(Z8+0.16)}if(x0(Z.x)<=0.82&&x0(N.z)>=Z8&&x0(Z.z)<=Z8&&x0(Z.z)<x0(N.z)){Z.z=z$(Z.z),this.enter(6,Z.z>0?"south":"north");return}}if(K===12)this.front=Z.z,this.horizon();for(let F of Object.values(this.doors)){if(K===7||F.room!==K||F.id==="jet"||F.id==="fall")continue;if(F.depth(Z)<=0.005&&F.depth(N)>=-0.012&&F.n.dot(H)<0&&F.contains(Z,0.04)){this.cross(F);return}}if(this.bounds(J,Q),K!==7&&K!==6)E=Z.distanceTo(N)}if(this.roll=Q6(this.roll,0,J,4),this.bob=Q6(this.bob,w8(1,E/(J*2)),J,7),this.stride+=E,this.stride-this.foot>0.814)this.fx(K===2?"wet":"foot"),this.foot=this.stride}countTurns(){let J=this.sphere,Q=U8.findIndex(($)=>J.distance($)<1.48);if(Q===0&&!this.touched)this.touched=!0;if(Q<0||Q===this.lastVertex)return;if(this.lastVertex=Q,!this.touched)return;if(Q===0){if(this.progress===2||this.revProgress===2)this.laps++,this.reverse=!this.reverse,this.fx("take"),this.line("lap","We’re back. The needle… almost.",3.66,"curious",!0);this.progress=this.revProgress=0}if(Q===this.progress+1)this.progress++;if(Q>0&&Q===2-this.revProgress)this.revProgress++}bounds(J,Q){let $=this.p,W=this.room,Z=(H,Y,X)=>{$.x=E7($.x,-H,H),$.z=E7($.z,Y,X)},K=(H)=>{let Y=w8(1,H/n7(0.001,g8($.x,$.z)));$.x*=Y,$.z*=Y};switch($.y=C8,W){case 0:K(11.9),$.z=n7(-5.699,$.z);break;case 5:Z(6.88,-8.999,8.999);break;case 6:Z(0.808*J1($.z),-16,16);break;case 7:Z(3.9999,-13.999,13.999),this.updateHall();break;case 2:if(Z(3.799,-8.77,10.999),$.z<=-1.3&&x0($.x)<2.67)this.flight=tJ(E7($.x,-2.14,2.14),-this.vel.z),this.fx("leap"),this.fx("flip");break;case 13:Z(6.999,-12.999,5.3),$.y=C8+oJ($.z);break;case 9:if(Z(4.21,-4.999,8.999),$.z<4&&x0($.x)<0.39)$.x=0.39*JJ($.x||1);$.y+=r9($.z);break;case 10:if(Z(6.7,-7.999,7.999),this.low)$.y-=5.5;break;case 12:Z(4.4,-31.999,31.999),this.front=$.z,this.horizon();break;case 3:{if(Z(8.7,-9.999,9.999),Q.shift)this.setW((this.slice??this.w)+J*Q.shift*0.53);let H=g8($.x,$.z),Y=this.slice??AY(H)*(this.guiding?1:A7(2.5,1.3,x0($.x)));if(x0(H-z9)<0.203&&this.w>0.797)Y=n7(Y,0.85);if(this.w=Q6(this.w,Y,J,13),k$(this.w)>0&&x0(H-z9)<0.21){let X=z9+(this.inside?-0.21:0.21);$.x*=X/H,$.z*=X/H}this.inside=g8($.x,$.z)<z9;break}case 4:if(K(9.14),$.z=w8(8.499,$.z),this.sit)$.set(r7.player,r7.eye,r7.hip-0.095)}}fly(J,Q){let $=this.flight,W=$.crossed;if(eJ($,J*0.634,this.doors.fall,Q.x||0),this.time-this.manualLook>0.44||Q.guide)this.yaw=aJ(this.yaw,0,1-Math.exp(-J*3.86)),this.pitch=Q6(this.pitch,$.crossed?-0.38:J6(0.49,1.55,A7(0.06,1.12,$.t)),J,5.58);if(!W&&$.crossed)this.pitch=E7(this.pitch-J0/2,-1.52,1.52),this.room=13,this.age=0,this.visited.add(13),this.fx("flip");if(this.p.copy($.p),this.roll=0.174*d0($.t*2.9),$.done)this.flight=null,this.jumps++,this.vel.set(0,0,-3.88),this.fx("land"),this.line("land","Yes. It looked much calmer from outside.",3.77,"warm",!0)}story(J){let Q=this.p,$=this.e,W=this.room,Z=this.time,K=(Y,X,U)=>this.line(Y,X,U);if(this.cue=this.hint="",W===0){if(this.age>0.3)K("hello","I’d like to watch the sunrise with you. Shall we open the dome?");if(this.age>4.18)K("go","They used to measure the distance between people here.")}if(W===1){if(this.age>(this.guiding?3.5:0.36))K("arc","I’ll leave my mug under the lamp. Shall we follow the wall?");if(this.laps&&this.reverse)K("again","I’ll double back. Meet at the mug?");if(this.laps>this.lapsOnEntry)this.cue="Through the side arch to the phone booth"}if(W===5&&this.age>0.35&&this.lastGate==="court")K("bell","I’ll go in at the far end. Watch how long it takes me.");if(W===6&&this.age>2.44)K("cabin","Try walking around me. There’s plenty of room.");if(W===7){if(this.age>0.1)K("long","Follow the brass strips to the window. I’ll stay by the table.");if(Q.z<-7.86&&!this.found)this.cue="Look back at Eira";if(this.found){if(Z-this.found<3.12)this.cue="Look back at Eira";else if(Z-this.found<7.2)this.cue="Side door by the window",K("short","I found a shortcut. Shall we take the long way back?")}}if(W===2&&!this.flight){if(this.demo>0.01&&!this.demoDone)K("rain","I think we’re out of road.",2.94);this.cue=this.demoDone?"Walk into the rain":"Look up"}if(W===13&&!this.flight)this.cue="Ahead to the chandelier　·　Right to fly again";if(W===8){if(this.u>7)K("high","Watch the sea. We’re about to run out of floor.");if(this.u>43)K("dust",P$[8]);if(this.u>45&&this.u<56)this.cue="Look up at our table"}if(W===9&&this.age>0.14)K("pair",P$[9]);if(W===10&&this.age>1.3)K("pond"+this.low,this.low?"Wait there. I want to try your route myself.":"See the lilies? There’s another shore beneath us."),this.cue=this.low?"Look through the ceiling":"Look through the floor";if(W===12&&this.age>0.4)K("rail",P$[12]);if(W===3){if(this.age>0.21)K("glass","Stand still and slide the garden. Or follow the bright path.",4.2);if(this.slice!==null)this.cue=x0(g8(Q.x,Q.z)-z9)<0.25?"Walk past the edge of the glass":""}let H=$.room===W&&$.p.distanceTo(Q)<2.98;if(W===4){if(!this.open)if(this.dist(0,1.26)<1.78){if(K("wheel","Take the other side. Together!",2.56),this.hint="Open the dome",this.phase+=J,this.guiding&&this.phase>0.76||!this.guiding&&this.dist(0,1.26)<0.79)this.act()}else this.cue="Go to the wheel";else if(this.rise>0.93){if(K("cup","Well, the tea went cold on the first lap.",3.72),this.dist(-0.49,r7.hip)<2.47){if(this.hint=this.sit?"Stand up":"Sit together",this.roofTime>11.6&&K("dawn","Quite a walk. All the way to the next roof.",5))this.thanks=Z}else if(!this.done)this.cue="To the bench by the sea";if(this.thanks&&Z-this.thanks>5.6&&!this.done)this.done=!0,this.endAt=Z}}else if(!this.flight&&H&&Z>this.lineEnd&&!(W===3&&this.w>0.31))this.hint="Talk";if(this.guiding)this.cue=""}}class ZK{enabled=!0;unlock(){if(!this.enabled||!window.AudioContext)return;if(this.ctx){this.ctx.resume().catch(()=>{});return}let J=this.ctx=new AudioContext,Q=J.sampleRate;this.master=J.createGain(),this.master.gain.value=0.64,this.master.connect(J.destination),this.noise=J.createBuffer(1,Q*6,Q);let $=this.noise.getChannelData(0);for(let W=0;W<$.length;W++)$[W]=Math.random()*2-1;this.air=this.emit(428,1.26,0.072,0,0,!0),this.low=this.emit(92,0.69,0.156,0,0,!0),this.surf=this.emit(780,1.43,0.074,0,0,!0),this.engine=this.emit(94,8,0.001,0,0,!0)}switch(){if(this.enabled=!this.enabled,this.enabled)this.unlock();if(this.ctx)this.master.gain.setTargetAtTime(this.enabled?0.64:0,this.ctx.currentTime,0.052)}emit(J,Q,$,W,Z=0,K=!1){let H=this.ctx,Y=H.createBufferSource(),X=H.createBiquadFilter(),U=H.createGain(),G=H.currentTime+Z;if(Y.buffer=this.noise,Y.loop=K,X.type="bandpass",X.frequency.value=J,X.Q.value=Q,U.gain.value=$,Y.connect(X),X.connect(U),U.connect(this.master),Y.start(G,Math.random()*1.34),!K)U.gain.setValueAtTime(0.0001,G),U.gain.linearRampToValueAtTime($,G+Math.min(0.185,W*0.14)),U.gain.exponentialRampToValueAtTime(0.0001,G+W),Y.stop(G+W+0.02);return X.volume=U.gain,X}tick(J){if(!this.ctx||!this.enabled)return;let Q=this.ctx.currentTime,$=J.room===2,W=J.flight?Math.min(1,J.flight.u.length()/13):J.room===2?0.23:0;this.engine.volume.setTargetAtTime(0.0001+0.114*W,Q,0.281),this.engine.frequency.setTargetAtTime(82+W*27+Math.sin(J.time*8.766)*2,Q,0.109),this.surf.volume.setTargetAtTime((0.057+0.026*Math.sin(J.time*1.281)+0.126*W)*(J.room===3?0.047:J.room===2?1:0.53),Q,0.173),this.surf.frequency.setTargetAtTime(657+223*Math.sin(J.time*1.131)+W*346,Q,0.128),this.air.frequency.setTargetAtTime(380+143*Math.sin(0.694*J.time)+($?241:0)+W*387,this.ctx.currentTime,0.195),this.low.frequency.setTargetAtTime(81+($?89:0)+W*36,this.ctx.currentTime,0.23)}fx(J){if(!this.enabled||!this.ctx)return;let Q=(...$)=>this.emit(...$);switch(J){case"horn":Q(97,10,2.13,3.8),Q(362,3,0.57,2.56,0.31),Q(867,0.8,0.431,4,0.28);break;case"flip":Q(148,0.88,0.81,1.81),Q(902,0.79,0.331,2.18,0.297);break;case"gravel":Q(1566,0.82,0.162,0.26),Q(276,1.71,0.295,0.18);break;case"stone":Q(254,1.119,0.469,0.191),Q(881,2.77,0.093,0.173);break;case"rope":Q(347,3.8,0.273,1.48),Q(2124,2.26,0.084,0.53,0.67),Q(184,1.6,0.443,0.62,1.54);break;case"land":Q(137,1.71,0.79,1.29),Q(875,0.88,0.153,2.41,0.2);break;case"leap":for(let $=0;$<9;$++){let W=$*0.558+Math.random()*0.294;Q(1541+Math.random()*618,0.94,0.13,0.426,W),Q(881+Math.random()*243,1.675,0.168,0.34,W+0.09)}break;case"splash":Q(310,0.83,0.57,2.92,0.17),Q(2267,1.08,0.61,2.17,0.69),Q(795,1.52,0.49,3.68,0.76);break;case"rise":Q(97,0.66,0.784,3.69),Q(388,1.29,0.341,3.7,1.371);break;case"wet":Q(739,1.8,0.34,0.47),Q(1859,1.46,0.17,0.48,0.048),Q(232,1.7,0.43,0.33);break;case"foot":Q(149+Math.random()*34,1.49,0.545,0.23),Q(1212,1.72,0.071,0.18);break;case"toss":Q(561,0.97,0.416,0.568);break;case"power":Q(93,1.3,1.473,0.98),Q(1706,3,0.31,0.168),Q(678,6,0.35,0.486,0.157);break;case"drop":Q(97,0.882,1.3,0.579),Q(529,2,0.334,0.423,0.04);break;case"take":Q(2113,1.56,0.241,0.248),Q(571,8,0.761,0.238,0.077);break;default:Q(1264,3.19,0.176,0.107),Q(397,2.84,0.46,0.112,0.021)}}}function wY(J,Q=!1){let $=J[0].index!==null,W=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),K={},H={},Y=J[0].morphTargetsRelative,X=new x7;X.morphTargetsRelative=Y;let U=0;for(let G=0;G<J.length;++G){let N=J[G],E=0,F=0;if($!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let O in N.attributes){if(!W.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+O+'" attribute exists among all geometries, or in none of them.'),null;if(K[O]===void 0)K[O]=[];K[O].push(N.attributes[O]),E++}if(E!==W.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(Y!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let O in N.morphAttributes){if(!Z.has(O))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(N.morphAttributes[O].length!==J[0].morphAttributes[O].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+O+'" morph attribute.'),null;if(H[O]===void 0)H[O]=[];H[O].push(N.morphAttributes[O]),F++}if(F!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let O;if($)O=N.index.count;else if(N.attributes.position!==void 0)O=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;X.addGroup(U,O,G),U+=O}}if($){let G=0,N=[];for(let E=0;E<J.length;++E){let F=J[E].index;for(let O=0;O<F.count;++O)N.push(F.getX(O)+G);G+=J[E].attributes.position.count}X.setIndex(N)}for(let G in K){let N=PY(K[G]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;X.setAttribute(G,N)}for(let G in H){let N=H[G][0].length;if(N===0)continue;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[G]=[];for(let E=0;E<N;++E){let F=[];for(let M=0;M<H[G].length;++M)F.push(H[G][M][E]);let O=PY(F);if(!O)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;X.morphAttributes[G].push(O)}}return X}function PY(J){let Q,$,W,Z=-1,K=0;for(let U=0;U<J.length;++U){let G=J[U];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=G.itemSize;if($!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(W===void 0)W=G.normalized;if(W!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(Z===-1)Z=G.gpuType;if(Z!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;K+=G.count*$}let H=new Q(K),Y=new Y8(H,$,W),X=0;for(let U=0;U<J.length;++U){let G=J[U];if(G.isInterleavedBufferAttribute){let N=X/$;for(let E=0,F=G.count;E<F;E++)for(let O=0;O<$;O++){let M=G.getComponent(E,O);Y.setComponent(E+N,O,M)}}else H.set(G.array,X);X+=G.count*$}if(Z!==void 0)Y.gpuType=Z;return Y}function KK(J,Q){if(Q===GZ)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===bJ||Q===A1){let $=J.getIndex();if($===null){let K=[],H=J.getAttribute("position");if(H!==void 0){for(let Y=0;Y<H.count;Y++)K.push(Y);J.setIndex(K),$=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let W=$.count-2,Z=[];if(Q===bJ)for(let K=1;K<=W;K++)Z.push($.getX(0)),Z.push($.getX(K)),Z.push($.getX(K+1));else for(let K=0;K<W;K++)if(K%2===0)Z.push($.getX(K)),Z.push($.getX(K+1)),Z.push($.getX(K+2));else Z.push($.getX(K+2)),Z.push($.getX(K+1)),Z.push($.getX(K));if(Z.length/3!==W)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return J.setIndex(Z),J.clearGroups(),J}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}var Q1=Math.PI,jY=2*Q1,G0=(J,Q=0,$=0,W=0)=>{let Z=new I8;return Z.position.set(Q,$,W),J?.add(Z),Z};function A9(J,Q,$){let W=document.createElement("canvas");W.width=J,W.height=Q,$(W.getContext("2d"),J,Q);let Z=new mJ(W);return Z.colorSpace=D8,Z.anisotropy=4,Z}var SY=68573,z0=()=>(SY=SY*16807%2147483647)/2147483647;function HK(J=!1){return A9(1024,256,(Q,$,W)=>{Q.fillStyle=J?"#dd9856":"#905338",Q.fillRect(0,0,$,W);for(let Z=0;Z<2000;Z++){let K=z0()*$*1.6-0.6*$,H=z0()*W;Q.strokeStyle=z0()<0.44?"#ffe9b222":"#33140a2c",Q.lineWidth=0.25+z0()**5*6,Q.beginPath(),Q.moveTo(K,H),Q.bezierCurveTo(K+140,H+6,K+250,H-10,K+z0()*680,H+z0()*7),Q.stroke()}for(let Z=0;Z<30000;Z++)Q.fillStyle=z0()>0.5?"#ffcd812a":"#21091730",Q.fillRect(z0()*$,z0()*W,z0()*5,z0()*2);for(let Z=0;Z<3;Z++){Q.save(),Q.translate(z0()*$,z0()*W),Q.scale(4,1),Q.rotate(z0()*0.18);for(let K=1;K<=9;K++)Q.beginPath(),Q.ellipse(0,0,K*1.8,K,0,0,jY),Q.strokeStyle="#2c110935",Q.lineWidth=0.6,Q.stroke();Q.restore()}})}function vY(){let J=A9(512,256,(Q,$,W)=>{let Z=Q.createLinearGradient(0,0,0,W);for(let[K,H]of[[0,"#86b6ce"],[0.38,"#fee8c9"],[0.47,"#092836"],[0.58,"#6d5851"],[0.82,"#26171d"],[1,"#553c26"]])Z.addColorStop(K,H);Q.fillStyle=Z,Q.fillRect(0,0,$,W);for(let K=0;K<30;K++)Q.fillStyle=["#ffe9a4","#683c25","#0b1922","#9adcec","#fff"][K%5],Q.fillRect(z0()*$,50+z0()*55,2+z0()*26,10+z0()*65)});return J.mapping=yJ,J}var Y7=(J,Q=0,$=0.62,W=null)=>new I6({color:J,metalness:Q,roughness:$,map:W}),S8=(J)=>new P8({color:J}),S6={gold:Y7(16760661,0.72,0.24),brass:Y7(11954737,0.68,0.31),rim:Y7(16770723,0.67,0.23),iron:Y7(2503493,0.54,0.39),black:Y7(1054754,0.26,0.56),silver:Y7(10928325,0.74,0.29),teal:Y7(554870,0.38,0.28),jade:Y7(3253911,0.32,0.32),blue:Y7(1324104,0.37,0.31),tire:Y7(1907750,0.13,0.86),rust:Y7(13258800,0.26,0.35),cream:Y7(16768419,0.12,0.58),mint:S8(9306078),light:S8(16773047),plank:Y7(16777215,0.08,0.56,HK(!0)),dark:Y7(14336186,0.12,0.48,HK()),deck:Y7(10261667,0.2,0.39,HK()),rope:Y7(10054729),wine:Y7(5972017,0.16,0.76)},YK=new Map;function JQ(J,Q){if(!YK.has(J))YK.set(J,Q());return YK.get(J)}var _7=(J,Q,$,W=0,Z=0,K=0)=>{let H=new W8(Q,$);return J.add(H),H.position.set(W,Z,K),H.castShadow=!$.transparent,H.receiveShadow=!0,H};function Q0(J,Q,$,W,Z,K,H,Y,X=0){let U=JQ(["b",K,H,Y,X].join(),()=>{let G=X?4:1,N=new M9(K,H,Y,G,G,G);if(!X)return N;X=Math.min(K/2,H/2,Y/2,X);let E=N.attributes.position,F=N.attributes.normal,O=new P,M=new P(K/2-X,H/2-X,Y/2-X),q=M.clone().negate();for(let R=0;R<E.count;R++){O.fromBufferAttribute(E,R);let V=O.clone().clamp(q,M),k=O.sub(V).normalize();V.addScaledVector(k,X),E.setXYZ(R,V.x,V.y,V.z),F.setXYZ(R,k.x,k.y,k.z)}return N});return _7(J,U,Q,$,W,Z)}function L0(J,Q,$,W,Z,K,H,Y="y",X=K,U=24){let G=_7(J,JQ(["c",K,H,X,U].join(),()=>new h1(X,K,H,U)),Q,$,W,Z);if(Y==="z")G.rotation.x=Q1/2;if(Y==="x")G.rotation.z=-Q1/2;return G}function S0(J,Q,$,W,Z,K,H,Y="z",X=jY){let U=_7(J,JQ(["t",K,H,X].join(),()=>new p1(K,H,K>0.6?8:6,K>4?84:K>1?48:K>0.35?24:16,X)),Q,$,W,Z);if(Y==="x")U.rotation.y=Q1/2;if(Y==="y")U.rotation.x=Q1/2;return U}function C7(J,Q,$,W,Z,K,H=K,Y=K){let X=_7(J,JQ("s",()=>new M6(1,16,11)),Q,$,W,Z);return X.scale.set(K,H,Y),X}function j6(J,Q,$,W,Z,K=10){let H=new P(...$),Y=new P(...W),X=Y.distanceTo(H),U=H.clone().lerp(Y,0.5),G=L0(J,Q,U.x,U.y,U.z,Z,X,"y",Z,K);return G.quaternion.setFromUnitVectors(new P(0,1,0),Y.sub(H).normalize()),G}function M7(J){J.updateWorldMatrix(!0,!0);let Q=J.matrixWorld.clone().invert(),$=new Map,W=[];J.traverse((Z)=>{if(!Z.isMesh||Array.isArray(Z.material)||Z.material.transparent||Z.isSkinnedMesh)return;let K=$.get(Z.material)||[],H=Z.geometry.clone();if(!H.index)H.setIndex(Array.from({length:H.attributes.position.count},(Y,X)=>X));H.applyMatrix4(Q.clone().multiply(Z.matrixWorld)),K.push(H),$.set(Z.material,K),W.push(Z)});for(let Z of W)Z.removeFromParent();for(let[Z,K]of $){let H=wY(K);for(let X of K)X.dispose();let Y=_7(J,H,Z);Y.userData.baked=!0}return J}var yY=A9(128,128,(J)=>{let Q=J.createRadialGradient(64,64,0,64,64,64);for(let[$,W]of[[0,1],[0.12,0.66],[0.36,0.27],[0.65,0.075],[1,0]])Q.addColorStop($,"rgba(255,255,255,"+W+")");J.fillStyle=Q,J.fillRect(0,0,128,128)});function J9(J,Q,$,W,Z,K=16752951,H=0.55){let Y=new tQ(new w1({map:yY,color:K,transparent:!0,opacity:H,depthWrite:!1,blending:C1}));return Y.position.set(Q,$,W),Y.scale.setScalar(Z),Y.userData.solo=!0,J.add(Y),Y}var gO=new P8({map:yY,color:1444362,transparent:!0,opacity:0.83,depthWrite:!1});function fY(J,Q,$,W,Z,K){let H=_7(J,JQ("shade",()=>new b7(1,1)),gO,Q,$,W);return H.scale.set(Z,K,1),H.rotation.x=-Q1/2,H}var xY=`
const float radiusB=${o8.toFixed(7)};
const float belt=${e1.toFixed(9)};
const float bound=${_8.toFixed(6)};
float stretchAt(float z){return radiusB*cos(clamp(z,-bound,bound)/radiusB)/belt;}
`,w$=xY+`
// Inverse projection for the animated skin and solid details. Solve the
// street/arc boundary-value problem using continuity of the ray tangent.
vec3 sight(vec3 from, vec3 point){
   vec3 chord=point-from;
   float z0=clamp(from.z,-bound,bound),z1=clamp(point.z,-bound,bound);
   if((abs(z0)>=bound && abs(z0-z1)<.00001) || length(chord.xz)<.0000001)return chord;
   float a=z0/radiusB,b=z1/radiusB;
   float ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
   float longitude=point.x/stretchAt(point.z)-from.x/stretchAt(from.z);
   float enter=abs(from.z-z0),exitLength=abs(point.z-z1),runB=enter+exitLength;
   float d=abs(longitude)/belt;
   float arc=d;
   float east=0.,north=0.;
   if(runB>.00001){
     // The sum of the two straight runs is flat * tan(theta). At a
     // threshold the horizontal direction is measured in a unit frame.
     bool atStart=enter>.00001;
     float c=atStart?cb:ca;
     float k=atStart?sa*cb:sb*ca;
     float h=abs(sin(b-a));
     arc=d*h/(h+runB*c/belt);
     for(int it=0;it<4;it++){
        float si=sin(arc),co=cos(arc);
        float n=max(.000001,h-k*sign(atStart?a-b:b-a)*(1.-co));
        float e=c*si;
        float derivative=c*(h*co+k*sign(atStart?a-b:b-a)*(1.-co));
        arc=clamp(arc-((arc-d)*belt+runB*e/n)/(belt+runB*derivative/(n*n)),0.,d);
     }
   }
   float diff=1.-cos(arc);
   east=sign(longitude)*cb*sin(arc);
   north=sin(b-a)+sa*cb*diff;
   float norm=length(vec2(east,north));
   float len=radiusB*atan(norm,cos(b-a)-ca*cb*diff);
   if(runB>.00001){
      float slope=enter>.00001?east/max(.000001,abs(north)):ca*sin(arc)/max(.000001,abs(sin(a-b)+sb*ca*diff));
      len+=runB*sqrt(1.+slope*slope);
   }
   return vec3(east*len/max(norm,.000001),chord.y,north*len/max(norm,.000001));
}
`,XK=new WeakMap;function hY(J){if(XK.has(J))return XK.get(J);let Q=J.clone();return Q.onBeforeCompile=($)=>{if(J.onBeforeCompile.call(J,$),J.isSpriteMaterial){$.vertexShader=w$+$.vertexShader.replace("gl_Position = projectionMatrix * mvPosition;",`vec3 offsetB=mat3(viewMatrix)*sight(cameraPosition,modelMatrix[3].xyz);
         gl_Position=projectionMatrix*vec4(offsetB.xy+rotatedPosition,offsetB.z,1.);`);return}$.vertexShader=w$+$.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec3 qBooth=(modelMatrix*vec4(transformed,1.)).xyz;
      vec3 geodesic=sight(cameraPosition,qBooth);
      gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*geodesic,1.);`)},Q.customProgramCacheKey=()=>J.customProgramCacheKey()+"-gallery",XK.set(J,Q),Q}function S$(J,Q=!0){let $=[];return J.traverse((W)=>{if(!W.isMesh&&!W.isSprite||W.material.isShaderMaterial)return;let Z=W.material,K=Array.isArray(Z)?Z.map(hY):hY(Z);if(Q)W.material=K,W.frustumCulled=!1;else $.push([W,Z,K])}),(W)=>{for(let[Z,K,H]of $)Z.material=W?H:K}}var bY=`
varying vec3 worldDir;
void main(){
  vec3 dir=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.);
  worldDir=dir*mat3(viewMatrix);
  gl_Position=vec4(position.xy,0.,1.);
}`,gY=`
uniform mat4 projectionMatrix;
varying vec3 worldDir;
void writeDepth(float t){
  vec4 q=projectionMatrix*vec4(0.,0.,-t,1.);
  gl_FragDepth=clamp(.5+.5*q.z/q.w,0.,1.);
}
`,pO=xY+gY+`
uniform vec3 companion;
vec2 hit(vec3 eyeB,vec3 D,float t){
  float outside=max(0.,abs(eyeB.z)-bound);
  float nearT=outside/max(.0000001,abs(D.z));
  if(t<=nearT || (outside>0. && D.z*eyeB.z>=0.))discard;
  vec3 q=eyeB+D*nearT;
  float yaw=q.z/radiusB,c=cos(yaw),s=sin(yaw);
  float arc=(t-nearT)*length(D.xz)/radiusB;
  if(arc>3.14)discard;
  vec2 tang=D.xz/max(length(D.xz),.0000001);
  float ct=cos(arc),st=sin(arc);
  float latitude=asin(clamp(s*ct+c*tang.y*st,-1.,1.));
  float z=latitude*radiusB;
  float longitude=atan(tang.x*st,c*ct-s*tang.y*st);
  float u=q.x/stretchAt(q.z)+belt*longitude;
  if(abs(z)>bound || abs(u)>4.4)discard;
  return vec2(u*stretchAt(z),z);
}
float band(float x,float centre,float widthB){
  float w=clamp(fwidth(x),.0005,.13);
  return 1.-smoothstep(widthB-w,widthB+w,abs(x-centre));
}
void main(){
  vec3 dir=worldDir;
  if(abs(dir.y)<.000001)discard;
  bool floorHit=dir.y<0.;
  float t=((floorHit?.008:5.86)-cameraPosition.y)/dir.y;
  if(t<=0.)discard;
  vec2 p=hit(cameraPosition,dir,t);
  float wall=1.+3.46*(1.-exp(-pow(max(0.,16.-abs(p.y)),2.)/10.));
  float x=abs(p.x),z=p.y;
  if(x>wall+.04)discard;
  float a=abs(mod(z+1.195,2.39)-1.195);
  float grain=fract(52.982*fract(dot(p,vec2(335.216,87.721))));
  float w=wall*.545;
  float g=abs(mod(p.x+.41,.82)-.41);
  float joints=band(g,.41,.009)+band(a,0.,.013);
  vec3 wood=vec3(.143,.056,.031)*(.87+.16*sin(71.*p.x+sin(5.*p.y))+.11*grain);
  vec3 base=wood*(1.-.49*clamp(joints,0.,1.));
  vec3 gold=vec3(.84,.392,.097);
  float trim=band(x,.365,.019)+band(x,w-.079,.019)+band(x,w-.151,.009);
  if(floorHit){
     float carpet=1.-smoothstep(w-.012,w+.012,x);
     vec3 wine=vec3(.27,.018,.041)*(.85+.17*grain+.07*cos(13.*p.x)*cos(14.*z));
     base=mix(base,wine,carpet);
     base=mix(base,gold,clamp(trim+band(a+x, .172,.023)*step(x,.22),0.,1.));
     base+=vec3(.31,.17,.061)*exp(-a*a*1.6-x*x*.93);
     base+=vec3(.146,.051,.003)*exp(-abs(x-w+.04)*8.);
     base*=1.-.64*exp(-dot(p-companion.xz,p-companion.xz)*3.49);
     float foot=abs(mod(z,4.78)-2.39);
     base*=1.-.65*exp(-pow(abs(x-.76*wall),2.)*4.-foot*foot*4.);
  }else{
     base=vec3(.05,.037,.089);
     base+=vec3(.27,.137,.041)*band(x,wall*.86,.062);
     base+=vec3(.108,.047,.021)*pow(.5+.5*cos(p.x*3.1)*cos(z*2.628),9.);
  }
  base*=.67+.27*exp(-a*a*.94)+.16*exp(-a*a*4.);
  base=mix(base,vec3(.051,.052,.086),smoothstep(8.,46.,t)*.36);
  gl_FragColor=vec4(base,1.);
  writeDepth(t);
  #include <colorspace_fragment>
}
`;function pY(J){let Q={companion:{value:B0(20,0,20)}},$=new c7({vertexShader:bY,fragmentShader:pO,uniforms:Q}),W=_7(J,new b7(2,2),$);return W.frustumCulled=W.castShadow=!1,W.renderOrder=1,Q}function lY(J){let $=new c7({vertexShader:bY,uniforms:{rays:{value:null}},fragmentShader:gY+`
      uniform sampler2D rays;
      void main(){
        float z=sign(cameraPosition.z)*${Z8};
        if(worldDir.z*z>=0.||abs(cameraPosition.z)<abs(z))discard;
        float t=(z-cameraPosition.z)/worldDir.z;
        vec3 p=cameraPosition+t*worldDir;
        if(abs(p.x)>.869||p.y<0.||p.y>2.733)discard;
        vec2 uv;
        vec3 d=mat3(viewMatrix)*worldDir;
        uv=.5+.5*vec2(projectionMatrix[0][0],projectionMatrix[1][1])*d.xy;
        gl_FragColor=texture2D(rays,uv);
        writeDepth(max(.00251,t));
        #include <colorspace_fragment>
      }`}),W=_7(J,new b7(2,2),$);return W.frustumCulled=W.castShadow=!1,W.renderOrder=2,W}var{gold:m0,brass:Y0,rim:t7,plank:mY,deck:WJ,dark:W6,teal:EK,light:r8,rope:hL,black:xL,wine:lO,iron:s7,cream:bL}=S6,I9=Y7(11838348,0.16,0.29),v6=Y7(1135448,0.44,0.27),Z6=Y7(12478017,0.69,0.32),p7=S8(6619119),j$=S8(16759383),mO=S8(16773071),QQ=A9(768,768,(J,Q,$)=>{J.fillStyle="#192e43",J.fillRect(0,0,Q,$);for(let W=0;W<12000;W++)J.fillStyle=W%2?"#08123218":"#a9bcbd12",J.fillRect(z0()*Q,z0()*$,z0()**3*29+1,z0()*5);for(let W=0;W<8;W++)for(let Z=0;Z<8;Z++){let K=W*96,H=Z*96;J.fillStyle=(W+Z)%2?"#3e677839":"#13192757",J.fillRect(K,H,96,96),J.strokeStyle="#091625",J.lineWidth=2,J.strokeRect(K,H,96,96),J.strokeStyle="#76818565",J.lineWidth=1,J.strokeRect(K+2,H+2,91,91),J.save(),J.translate(K,H),J.rotate(J0/4),J.fillStyle="#ad9258",J.fillRect(-6,-6,12,12),J.restore()}});QQ.wrapS=QQ.wrapT=c6;QQ.repeat.set(3.2,3.2);var Q9=Y7(16777215,0.37,0.325,QQ);Q9.bumpMap=QQ;Q9.bumpScale=0.021;function P7(J,Q,$,W,Z,K,H){let Y=new cJ(Z,K,H,1.77);return Y.position.set(Q,$,W),J.add(Y),Y}function y7(J,Q,$,W,Z=1,K=r8){let H=G0(J,Q,$,W);H.scale.setScalar(Z),L0(H,Y0,0,0.099,0,0.211,0.19,"y",0.146,8),L0(H,s7,0,0.39,0,0.09,0.43,"y",0.054,8),L0(H,m0,0,0.64,0,0.109,0.123,"y",0.189,8),L0(H,K,0,0.968,0,0.195,0.49,"y",0.217,8);for(let Y=0;Y<8;Y++){let X=Y*J0/4;L0(H,Y0,0.211*d0(X),0.95,0.211*p0(X),0.016,0.587,"y",0.016,6)}return L0(H,Y0,0,1.26,0,0.283,0.138,"y",0.074,8),S0(H,t7,0,0.729,0,0.21,0.023,"y"),C7(H,m0,0,1.391,0,0.044,0.111,0.044),J9(H,0,1,0.08,2.38,K===p7?3336447:16751925,0.86),H}function uY(J,Q,$,W,Z=1){let K=G0(J,Q,$,W);K.scale.setScalar(Z),L0(K,s7,0,1.13,0,0.297,2.26,"y",0.218,12);for(let[H,Y,X]of[[0.08,0.427,Y0],[0.18,0.364,m0],[0.31,0.32,Z6],[1.87,0.266,Y0],[2,0.29,m0],[2.25,0.354,Y0]])L0(K,X,0,H,0,Y,0.088,"y",Y,12)}function UK(J,Q){let $=G0(J);S0($,Y0,0,0,0,Q,0.086),S0($,m0,0,0,0,Q-0.174,0.024);for(let W=0;W<72;W++){let Z=W*J0/36,K=G0($);K.rotation.z=Z,Q0(K,W%6?t7:r8,0,Q-0.087,0.014,W%6?0.025:0.063,W%6?0.138:0.26,0.034)}for(let W=0;W<4;W++){let Z=W*J0/2;C7($,W%2?EK:m0,d0(Z)*Q,p0(Z)*Q,0,0.184),S0($,Y0,d0(Z)*Q,p0(Z)*Q,0,0.248,0.041,"x")}return M7($)}function uO(J,Q,$,W,Z=1){let K=G0(J,Q,$,W);K.scale.setScalar(Z);let H=[UK(K,3.34),UK(K,2.83),UK(K,2.17)];return C7(K,r8,0,0,0,0.619),J9(K,0,0,0.26,7.23,16759626,0.76),S0(K,Z6,0,0,0,0.878,0.064,"y"),(Y)=>{H.forEach((X,U)=>X.rotation.set(0.85+d0(Y*0.19+U*3)*0.95,Y*0.13*(U%2?-1:1)+U*2,U*0.454+Y*0.084))}}function dO(J,Q){let $=G0(J);L0($,Q9,0,-0.214,0,13.49,0.42,"y",13.49,88);for(let K of[6.8,6.91,7.21,9.97,11.38,12.41,12.55,13.08])S0($,K===6.91?p7:Y0,0,0.009,0,K,0.031,"y");for(let K=0;K<96;K++){let H=K*J0/48,Y=G0($);if(Y.rotation.y=H,Q0(Y,K%4?Y0:t7,0,0.021,7.07,0.043,0.027,K%4?0.146:0.324),K%4===0)Q0(Y,Y0,0,0.008,10.17,0.029,0.018,5.63),Q0(Y,m0,0,0.028,8.71,0.161,0.018,0.161).rotation.y=J0/4}let W=7.65,Z=12.83;for(let K=0;K<16;K++){let H=(K+0.5)*J0/8,Y=G0($);Y.rotation.y=H;let X=G0(Y,0,0,Z);uY(X,0,0,0,1.11),L0(X,s7,0,4.91,0,0.231,5.21,"y",0.27,12);for(let N=0;N<6;N++){let E=N*J0/3;L0(X,Y0,0.224*d0(E),4.89,0.224*p0(E),0.025,5.19,"y",0.035,6)}for(let N of[2.77,6.16,6.43,6.61,7.48])L0(X,m0,0,N,0,0.336,0.084);y7(X,0,1.79,-0.56,0.84);for(let N=0;N<14;N++){let E=(F)=>[0,W+d0(F*J0/2)*7.28,-Z+Z*p0(F*J0/2)];j6(X,N%3?s7:Y0,E(N/15),E((N+1)/15),0.088,8)}let U=G0($);U.rotation.y=K*J0/8;let G=G0(U,0,0,12.59);for(let N=0;N<12;N++)if(L0(G,s7,N*0.4-2.17,0.48,0,0.034,0.97,"y",0.034,6),N%2===0)S0(G,Y0,N*0.4-1.97,0.46,0,0.28,0.021);Q0(G,Y0,0,1.01,0,4.91,0.083,0.12),Q0(G,s7,0,0.17,0,4.91,0.24,0.21),S0(G,Z6,0,4.96,0,2.38,0.118,"z",J0),S0(G,m0,0,4.96,0,2.18,0.041,"z",J0);for(let N of[-1,1])L0(G,Y0,N*2.18,2.84,0,0.032,4.34),j6(G,m0,[N*2.38,5.19,0.03],[N*0.48,7.49,0.03],0.032);if(K%2===1){let N=3+z0()*2.13;L0(G,Y0,0,7.69-N*0.5,-0.32,0.018,N),y7(G,0,7.47-N,-0.32,0.92)}}for(let[K,H,Y,X]of[[7.57,12.68,0.22,Z6],[7.97,12.74,0.061,m0],[10.77,11.54,0.086,Y0],[13.93,6.52,0.092,m0],[14.67,3.47,0.128,Z6]])S0($,X,0,K,0,H,Y,"y");for(let K=0;K<7;K++){let H=G0($);H.rotation.y=1.19+K*0.237;let Y=G0(H,0,0,10.81);Q0(Y,W6,0,0.53,0,2.47,1.03,0.86),Q0(Y,Y0,0,1.09,0,2.53,0.072,0.895);for(let X=0;X<3;X++){let U=X*0.74-0.72;Q0(Y,WJ,U,0.51,-0.467,0.69,0.77,0.081),C7(Y,m0,U,0.54,-0.54,0.052)}for(let X=0;X<10;X++){let U=z0()*2.13-1.12,G=0.12+z0()*0.45;L0(Y,X%2?EK:Y0,U,1.13+G/2,0.67*z0()-0.34,0.058,G,"y",0.048,8)}}return M7($),uO(J,0,7.19,-1.38,1.32)}function dY(J,Q){let $=G0(J),W=Q.h,Z=W/2;if(!Q.circle){for(let H of[-1,1])Q0($,W6,H*Q.w/2,W/2,0,0.37,W,0.29),L0($,Y0,H*Q.w/2,W/2,0.15,0.051,W),y7($,H*(Q.w/2+0.24),1.6,0.33,0.79);return Q0($,W6,0,W+0.187,0,Q.w+0.64,0.427,0.37),Q0($,m0,0,W+0.113,0.188,Q.w+0.71,0.077,0.058),S0($,m0,0,W+0.238,0.142,0.294,0.033),M7($)}let K=G0($,0,Z,0);for(let[H,Y,X,U]of[[0.261,0,0.21,s7],[0.42,0.09,0.122,Y0],[0.186,0.16,0.051,m0],[0.022,0.013,0.046,p7],[0.049,0.14,0.022,t7]])S0(K,U,0,0,Y,Z+H,X);for(let H=0;H<64;H++){let Y=H*J0/32,X=G0(K);if(X.rotation.z=Y,Q0(X,H%4?m0:r8,0,Z+0.259,0.203,H%4?0.023:0.069,H%4?0.143:0.287,0.045),H%8===0)C7(X,Z6,0,Z+0.42,0.212,0.077)}if(Q.id==="fall"||Q.id==="jet")return M7($);for(let H of[-1,1]){let Y=Z+0.12;uY($,Y*H,0,0,0.727),y7($,Y*H,1.54,0.29,0.88);for(let X of[1.32,1.91])L0($,m0,(Z-0.33)*H,X,0.261,0.046,0.53,"z");L0($,m0,(Z-0.33)*H,1.61,0.493,0.068,0.691)}return M7($)}var a8=S8(16764261),cY=S8(6744308),nY=Y7(16445645,0.01,0.23),NK=Y7(5267573,0.11,0.73);function v$(J,Q,$,W,Z,K,H,Y=0,X="#182735",U="#ffe6a1"){let G=A9(768,158,(E,F,O)=>{E.fillStyle=X,E.fillRect(0,0,F,O),E.strokeStyle=U,E.lineWidth=3,E.strokeRect(7,7,F-14,O-14),E.fillStyle=U,E.textAlign="center",E.font="54px Body,sans-serif",E.fillText(Z,384,99,696)}),N=_7(J,new b7(K,H),new P8({map:G}),Q,$,W);return N.rotation.y=Y,N}function ZJ(J,Q,$,W,Z,K){Q0(J,Q9,Q,$-0.208,W,Z,0.416,K);for(let H of[-1,1])Q0(J,Y0,Q+H*(Z/2-0.121),$+0.008,W,0.111,0.025,K),Q0(J,Y0,Q,$+0.008,W+H*(K/2-0.121),Z,0.025,0.111)}function GK(J,Q,$,W,Z,K=0){let H=G0(J,Q,$,W);H.rotation.y=K,Q0(H,Y0,0,0.96,0,Z,0.085,0.098),Q0(H,s7,0,0.192,0,Z,0.16,0.098);let Y=Math.ceil(Z/0.46);for(let X=0;X<=Y;X++){let U=Z*(X/Y-0.5);if(L0(H,s7,U,0.493,0,0.031,0.967,"y",0.032,8),X%2===0)C7(H,m0,U,1.005,0,0.061)}}function cO(J){let Q=G0(J);L0(Q,Q9,0,-0.268,0,11.02,0.531,"y",11.02,88);for(let H of[2.22,2.38,6.21,6.4,8.51,9.69,10.68])S0(Q,Y0,0,0.012,0,H,0.032,"y");let $=G0(J,0,1.14,1.26);S0($,W6,0,0,0,0.931,0.094),S0($,m0,0,0,0.078,0.933,0.028);for(let H=0;H<10;H++){let Y=G0($);Y.rotation.z=H*J0/5,L0(Y,Y0,0,0.53,0,0.043,1.08,"y",0.051),L0(Y,WJ,0,1.09,0,0.074,0.31),C7(Y,m0,0,1.23,0,0.077)}L0($,Y0,0,0,0,0.26,0.38,"z"),L0($,EK,0,0,0.213,0.194,0.044,"z"),C7($,m0,0,0,0.259,0.091),M7($),Q0(Q,s7,0,0.523,0.93,0.53,1.14,0.41),Q0(Q,Y0,0,0.161,0.93,0.84,0.13,0.72);for(let H of[-1,1]){for(let X=0;X<8;X++){let U=G0(Q);U.rotation.y=H*(0.672+X*0.291),L0(U,s7,0,1.83,-9.6,0.137,3.74),y7(U,0,1.44,-9.29,1.06),L0(U,Y0,0,0.45,-9.6,0.243,0.91)}let Y=G0(Q,H*3.19,0,-7.76);y7(Y,0,0,0,0.864)}let W=G0(Q,-0.54,0,r7.z);Q0(W,WJ,0,r7.top-0.054,0,3.71,0.108,r7.depth,0.041);for(let H of[-1.57,1.57])Q0(W,s7,H,0.207,0,0.122,0.43,0.42);FK(Q,-0.44,r7.top,r7.z+0.03),M7(Q);let Z=[];for(let H of[-1,1]){let Y=G0(J),X=H===1?-J0/2:J0/2,U=new M6(11.78,42,19,X,J0,0,J0/2),G=Y7(1519944,0.5,0.4);G.side=h7,_7(Y,U,G);for(let N=0;N<=12;N++){let E=X+J0*N/12,F=G0(Y);F.rotation.y=E,S0(F,N%3===0?Y0:s7,0,0,0,11.65,N%3===0?0.139:0.071,"z",J0/2).rotation.z=J0/2;for(let O=1;O<5;O++){let M=O*0.291;C7(F,m0,-11.57*p0(M),11.57*d0(M),0,0.064)}}for(let N=0;N<6;N++){let E=N*0.239,F=G0(Y,0,11.62*d0(E),0);F.rotation.y=-X+J0,S0(F,Y0,0,0,0,11.61*p0(E),0.047,"z",J0).rotation.x=J0/2}M7(Y),Z.push([Y,H])}let K=P7(J,3.41,2.26,-2.63,16757341,0,6.9);return P7(J,0,2.52,2.72,16759910,12,8),(H)=>{for(let[Y,X]of Z)Y.position.x=-X*H.rise*9.63,Y.rotation.z=X*H.rise*0.38;$.rotation.z=-H.rise*J0*2.35,K.intensity=16*A7(0.28,0.99,H.rise)}}function sY(J,Q){let $=J[0],W=dO($),Z=G0($);Q0(Z,WJ,0,-0.081,0.836,3.97,0.293,14.01);for(let N=0;N<47;N++){let E=7.65-0.29*N;Q0(Z,N%3?W6:WJ,0,0.064,E,3.94,0.062,0.28);for(let F of[-1,1])L0(Z,m0,F*1.82,0.095,E,0.029,0.012,"y",0.029,8)}for(let N of[-1,1]){Q0(Z,m0,N*1.74,0.116,0.84,0.034,0.023,13.55);for(let E=0;E<4;E++)y7(Z,N*2,0.031,6.37-E*3.68,0.879)}M7(Z),P7($,0,3.33,-5.17,16764008,14,9),P7($,-1.47,2.34,6.83,16761206,7,5);let K=cO(J[4]),H=Wq(J[7]),Y=[[nO(J[1]),[0,1,5]],[sO(J[2],J[13],Q.doors),[2,13,7,8]],[aO(J[12]),[12,10,3]],[eO(J[3]),[12,3,4]],[H,[1,5,6,7,2,13]],[iO(J[8]),[13,8,9]],[Jq(J[5],J[6],Q.doors),[0,1,5,6,7,2]]];oO(J[9],J[10]),rO(J[4]);let X=Object.values(Q.doors).map((N)=>{let E=dY(J[N.room],N),F={square:"TELEPHONE",home:"BACK",hall:"THE FAR WALL",again:"FLY AGAIN",far:"SHORTCUT",near:"SHORTCUT",roof:"ROOFTOP",vault:"CHANDELIER",orchard:"GARDEN",rain:"RAIN"}[N.id];if(F)v$(E,0,N.h+(N.circle?0.44:0.26),0.34,F,2.25,0.44);return{d:N,g:E}});function U(N){for(let{d:E,g:F}of X){if(N!==void 0&&N!==E.room)continue;F.quaternion.copy(E.q),F.position.copy(E.c).addScaledVector(E.up,-E.h/2)}}let G=(N)=>{U(),W((N.titleTime||N.time)*0.21);for(let[E,F]of Y)if(F.includes(N.room))E(N);K(N)};return G.chart=(N,E)=>{N.hallDoors(E),H({hall:E}),U(7)},G}var KJ=S8(16749948),T9=S8(10939391),iY=Y7(5841486,0.21,0.48),L6=Y7(11676199,0.4,0.32),N7=[-1,1];function FK(J,Q,$,W){let Z=G0(J,Q,$,W);L0(Z,Z6,0,0.112,0,0.102,0.219,"y",0.122),S0(Z,t7,0,0.223,0,0.12,0.011,"y"),S0(Z,Y0,0.135,0.107,0,0.066,0.02),L0(Z,Y7(5514774,0.24,0.14),0,0.211,0,0.109,0.006);for(let K of[0.035,0.06])S0(Z,m0,0,K,0,0.109,0.005,"y")}function y$(J,Q,$){let W=G0(J,Q,0,$);L0(W,W6,0,0.82,0,0.87,0.13),L0(W,Y0,0,0.4,0,0.23,0.8,"y",0.12),L0(W,s7,0,0.08,0,0.57,0.16,"y",0.26),S0(W,m0,0,0.874,0,0.83,0.021,"y");for(let Z of N7)L0(W,nY,0.47*Z,0.904,0,0.206,0.023),FK(W,0.47*Z,0.92,0);y7(W,0,0.89,0,0.52)}function nO(J){let Q=[],$=[];function W(E,F,O){let M=G0(J);return $.push([M,E8(E,F,O),E8(E,F+0.04,O)]),M}function Z(E,F,O,M,q,R){let V=new b7(1,1,F,O),k=V.attributes.position,D=V.attributes.uv,z=[];for(let B=0;B<k.count;B++){let T=D.getX(B),f=D.getY(B);if(z.push(q(T,f)),R)D.setXY(B,...R(T,f))}let A=E.clone();A.side=h7;let L=_7(J,V,A);L.castShadow=!1,L.frustumCulled=!1,Q.push({geom:V,p:k,pts:z,h:M})}for(let E=0;E<3;E++){let F=U8[E],O=U8[(E+1)%3],M=U8[(E+2)%3];Z(Q9,26,26,0,(R,V)=>F.clone().addScaledVector(O,R*1.72-0.72).addScaledVector(M,V*1.72-0.72).normalize(),(R,V)=>[R*0.66,V*0.66]);for(let[R,V,k,D]of[[0,1.15,v6,0.013],[-1.18,0.042,Y0,0.024],[1.18,0.042,Y0,0.024],[0,0.044,a8,0.03],[-1.06,0.018,m0,0.024],[1.06,0.018,m0,0.024]])Z(k,45,1,D+E*0.001,(z,A)=>E8(E,z*G8,R+V*(A*2-1)));for(let R=0;R<12;R++){let V=W(E,(R+0.5)*G8/12,-2.62);if(E===0&&R<3||E===2&&R>=9)continue;if(Q0(V,NK,0,0.1,0,0.47,0.69,1.13),Q0(V,Y0,0,0.48,0,0.56,0.052,1.16),R%3===0)C7(V,T9,0,0.61,0,0.096)}let q=W(E,0,0);L0(q,y6,0,0.031,0,1.2,0.018,"y",1.2,52),S0(q,t7,0,0.054,0,1.14,0.026,"y"),Q0(q,a8,0.53,0.06,-0.27,0.065,0.022,0.54),Q0(q,a8,0.27,0.06,-0.53,0.54,0.022,0.065);for(let R=0;R<36;R++){let V=G0(q);V.rotation.y=R*J0/18,Q0(V,R%9?m0:a8,0,0.058,1,0.031,0.013,R%9?0.09:0.21)}if(E>0){let R=W(E,-1.33,-1.3);L0(R,s7,0,1.19,0,0.133,2.42),S0(R,m0,0,2.66,0,0.57,0.051),S0(R,p7,0,2.66,0,0.45,0.019),C7(R,T9,0,2.66,0,0.17),J9(R,0,2.66,0,2.41,7196671),M7(R)}M7(q)}let K=W(0,-1.53,3.11),H=G0(K);H.rotation.y=-1.98;for(let E=-1;E<=1;E++)Q0(H,mY,0,0.52,0.201*E,1.97,0.106,0.183,0.022);for(let E of N7)Q0(H,Y0,E*0.74,0.26,0,0.072,0.51,0.51);FK(H,0.29,0.581,0),y7(H,-0.87,0.585,0,1.63),P7(K,0,1.92,0,16752448,9,5.6),M7(K);function Y(E,F,O,M){let q=G0(E,0,M,0);Q0(q,F,0,0,-O*0.24,0.078,0.031,O);for(let R of N7)j6(q,F,[0,0,-O*0.8],[R*0.17,0,-O*0.51],0.048);return M7(q)}let X=W(0,-0.91,1.67);L0(X,y6,0,0.052,0,0.81,0.044,"y",0.81,54),S0(X,m0,0,0.076,0,0.81,0.025,"y");for(let E=0;E<32;E++){let F=G0(X);F.rotation.y=E*J0/16,Q0(F,E%8?Y0:t7,0,0.089,0.73,0.021,0.015,E%8?0.06:0.138)}Y(X,a8,0.88,0.11);let U=Y(J,p7,0.73,0.166),G=G0(J,0,0.33,0);S0(G,p7,0,0,0,0.34,0.037,"y");for(let E of N7)j6(G,r8,[0,0,-0.741],[E*0.173,0,-0.448],0.048);J9(G,0,0,0,1.66,7077881,0.72),M7(G);let N=Array.from({length:70},()=>Q0(J,cY,0,0.067,0,0.079,0.014,0.134));return(E)=>{let F=E.sphere;for(let{geom:M,p:q,pts:R,h:V}of Q)R.forEach((k,D)=>{let z=F.project(k);q.setXYZ(D,z.x,V,z.z)}),q.needsUpdate=!0,M.computeVertexNormals();for(let[M,q,R]of $){M.position.copy(F.project(q));let V=F.project(R).sub(M.position);M.rotation.y=g7(-V.x,-V.z)}G.rotation.y=E.yaw,G.visible=E.overhead>0.42;let O=X.position;U.position.copy(O).multiplyScalar(w8(1,2.15/n7(0.01,O.length()))).setY(0.16);for(let M=0;M<N.length;M++){let q=F.trace.length-2-M*2,R=N[M];if(R.visible=q>0,q<=0)continue;let V=F.project(F.trace[q]),k=F.project(F.trace[q-1]).sub(V);R.position.copy(V).setY(0.068),R.rotation.y=g7(k.x,k.z),R.translateX(M%2?0.13:-0.13)}}}var y6=Y7(1386299,0.31,0.29);function sO(J,Q,$){let W=G0(J);ZJ(W,0,0,1,7.93,20.72);for(let N of N7)for(let E=0;E<6;E++){let F=G0(W,0,0,E*1.86+0.25);Q0(F,Y0,2.21*N,7.032,0,0.126,0.112,1.914),Q0(F,Y0,N*1.82,7.04,0,3.78,0.114,0.061),Q0(F,T9,N*1.81,6.967,0,0.074,0.042,0.903)}for(let N of N7){Q0(W,Y0,N*2.28,0.021,1,0.051,0.035,20.35);for(let E=-2;E<=3;E++){let F=3.54*E-0.35,O=3.86*N;if(E===2&&N>0)continue;L0(W,y6,O,3.58,F,0.29,7.2,"y",0.24,10);for(let M of[0.25,1.26,4.56,6.52])L0(W,Z6,O,M,F,0.314,0.144);if(N<0||E!==2)y7(W,O*0.89,1.65,F,0.7,p7);if(E<3){let M=G0(W,O,4.41,F+1.77);if(S0(M,Y0,0,0,0,1.77,0.091,"x",J0),Q0(M,s7,0,2.17,0,0.56,0.67,3.59),N<0||E!==2)Q0(M,NK,0,-4.21,0,0.41,0.69,3.66)}}if(Q0(W,Z6,N*3.47,6.56,3.92,0.17,0.22,7.8),L0(W,s7,N*2.25,4.31,-0.59,0.188,2.78),S0(W,t7,N*2.25,2.94,-0.59,0.21,0.041,"y"),S0(W,Y0,N*2.25,5.47,-0.59,0.21,0.041,"y"),N<0)for(let E=0;E<4;E++)S0(W,Y0,0,3.61,0.62+3.1*E,3.41,0.077,"z",J0)}for(let N of[2.78,2.93,3.87])S0(W,N===2.78?p7:m0,0,0.025,-4,N,0.024,"y"),S0(W,m0,0,7.12,-4,N+0.84,0.081,"y");Q0(W,y6,0,7.29,5.6,8.21,0.47,11.38),P7(J,0,3,-3.69,6618367,28,10),P7(J,-2,2.79,4.94,9555711,11,7),M7(W);let Z=G0(Q);ZJ(Z,0,0,-10.93,14.4,6.2);let K=G0(Z,0,1.19,-0.5);K.rotation.x=-Math.atan(0.16);let H=A9(192,192,(N,E,F)=>{N.clearRect(0,0,E,F);for(let O of N7)N.strokeStyle="#55302b",N.lineWidth=28,N.beginPath(),N.moveTo(0,O<0?F:0),N.lineTo(E,O<0?0:F),N.stroke(),N.strokeStyle="#ffd476",N.lineWidth=14,N.stroke()});H.wrapS=H.wrapT=c6,H.repeat.set(38,42);let Y=Y7(16764058,0.09,0.62,H);Y.alphaTest=0.26,Y.side=h7,_7(K,new b7(14.03,15.25),Y).rotation.x=-J0/2;for(let N of N7){Q0(K,WJ,N*6.86,0.017,0,0.64,0.26,15.52),Q0(K,m0,N*5.93,0.017,0,0.082,0.071,15.52),Q0(K,mY,N*2.39,0.017,0,0.11,0.041,15.52);for(let E=0;E<6;E++){let F=E*4-12;if(L0(Z,v6,7.97*N,2.99,F,0.31,8.53,"y",0.23),y7(Z,7.97*N,7.2,F,1.19),N<0)S0(Z,Y0,0,7.31,F,7.92,0.112,"z",J0)}}P7(Q,2,2.6,-7.12,16757333,19,9),M7(Z);let X=[];for(let N=0;N<15;N++){let E=(N%2?1:-1)*(1.36+z0()*0.84),F=tJ(E,1.65+z0()*1.39,0),O=[[],[]];for(let M=0;M<=26;M++){let q=M/26;O[0].push(B0(J6(Math.sign(E)*2.25,E,q**3),2.96*(1-q)**2+0.03,J6(-0.59,-1.3,q*q)))}while(!F.done&&F.t<4)O[+F.crossed].push(F.p.clone()),eJ(F,0.019,$.fall,0,!0);O.forEach((M,q)=>{let R=new b1(M);if(X.push([q,R]),N%3===0){let V=new P8({color:7269887,transparent:!0,opacity:0.43,depthWrite:!1}),k=_7(q?Q:J,new l1(R,64,0.041,6,!1),V);k.castShadow=!1}})}let U=[J,Q].map((N)=>{let E=new q9(new M6(1,6,5),T9,512);return E.frustumCulled=!1,N.add(E),E}),G=new R7;return(N)=>{for(let E=0;E<2;E++){let F=U[E];for(let O=0;O<512;O++){let M=X[O%15*2+E][1],q=(O*0.72981+N.time*0.505)%1;G.position.copy(M.getPoint(q)),G.position.x+=0.113*d0(O*155),G.quaternion.setFromUnitVectors(o1,M.getTangent(q)),G.scale.set(0.012,0.012,0.021+0.068*q),G.updateMatrix(),F.setMatrixAt(O,G.matrix)}F.instanceMatrix.needsUpdate=!0}}}function iO(J){let Q=G0(J);for(let W of N7){let Z=G0(Q,0,W<0?0:16,0);if(W>0)Z.rotation.z=J0;ZJ(Z,0,0,1.98,19.71,20.04);for(let K=0;K<6;K++){let H=G0(Z,9.52,0,-7.78+K*3.9);for(let Y of[H,G0(Z,-9.52,0,H.position.z)]){L0(Y,I9,0,4,0,0.31,8.07);for(let X of[0.37,1.19,6.49,7.81])L0(Y,Y0,0,X,0,0.43,0.128);y7(Y,0,1.43,0,1.3)}}for(let K of[2.38,2.51,4.6,6.88,7.13])S0(Z,K===4.6?j$:Y0,0,0.021,2.6,K,0.042,"y");for(let K of N7)Q0(Z,m0,K*2.55,0.024,1.67,0.054,0.03,19.33)}y$(Q,2.03,3.25),y$(Q,-3.32,6.48);for(let W=0;W<60;W++){let Z=J0*(W+0.5)/60,K=G0(Q,...t9(19+8*Z,0,0).toArray());K.rotation.x=Z,Q0(K,Q9,0,-0.197,0,7.1,0.401,0.447);for(let H of N7)if(Q0(K,m0,2.55*H,0.015,0,0.085,0.023,0.427),Q0(K,s7,3.5*H,0.29,0,0.21,0.72,0.44),Q0(K,Y0,H*3.5,0.72,0,0.28,0.16,0.44),W%5===0)y7(K,3.47*H,0.69,0,0.7,p7),Q0(K,r8,2.31*H,0.033,0,0.3,0.012,0.092)}for(let W of N7){S0(Q,Y0,6.4*W,8,-8,8.4,0.15,"x",J0).rotateZ(-J0/2),S0(Q,Y0,6.4*W,8,-8,8.76,0.06,"x",J0).rotateZ(-J0/2);for(let Z=0;Z<13;Z++){let K=Z*J0/12;L0(Q,Z6,W*6.42,8+8.41*p0(K),-8-8.41*d0(K),0.12,1.96,"x")}}let $=G0(Q,2.75,16,2.62);$.rotation.z=J0,L0($,Y0,0,3.67,0,0.115,7.42);for(let W=0;W<4;W++){let Z=[1.57,2.64,1.98,0.93][W],K=1.96+W*1.61;S0($,m0,0,K,0,Z,0.088,"y"),S0($,r8,0,K+0.11,0,Z,0.021,"y");for(let H=0;H<18;H++){let Y=G0($);Y.rotation.y=$J*H/18+0.22*W;let X=0.59+0.71*z0();j6(Y,Y0,[0,K-0.84,0],[Z,K,0],0.025),L0(Y,t7,Z,K+X/2,0,0.011,X);let U=_7(Y,new i6(0.131),H%3===0?j$:T9,Z,K+X,0);if(U.scale.y=2.28,H%3===0)J9(Y,Z,K+X,0,1.43,16749871,0.53)}}return P7(J,2.61,13,2.23,16753492,28,10),P7(J,0,8,-11,9231359,37,11),P7(J,1.64,2.6,4.17,16755797,17,8),M7(Q),()=>{}}var $J=J0*2;function oY(J,Q,$,W,Z,K=KJ){let H=G0(J,Q,$,W);H.scale.setScalar(Z);for(let Y=0;Y<10;Y++){let X=G0(H);X.rotation.y=$J*Y/10;let U=_7(X,new i6(1),Y%2?K:nY,0,Y%2?0.13:0.26,0.413);U.scale.set(0.21,0.105,0.52),U.rotation.x=Y%2?-0.21:-0.61}C7(H,a8,0,0.25,0,0.21)}function oO(J,Q){let $=G0(J);ZJ($,0,0,6.6,9.52,5.42);for(let K of N7){let H=K<0?KJ:cY;for(let Y=0;Y<24;Y++){let X=G0($,2.29*K,(Y+1)*0.15,4-0.375*(Y+0.5));Q0(X,K<0?iY:v6,0,-0.171,0,4,0.341,0.397),Q0(X,Y0,0,0.004,0.166,4,0.028,0.052);for(let U of N7)Q0(X,H,U*1.41,0.016,0,0.045,0.021,0.36);if(Y%3===0)L0(X,Y0,1.97*K,0.41,0,0.042,0.98),C7(X,H,1.97*K,1.04,0,0.079)}for(let Y of N7)j6($,m0,[2.3*K+Y*1.998,1.005,4],[2.3*K+Y*1.998,4.59,-5],0.062);for(let Y=0;Y<4;Y++)y7($,4.29*K,0.47+Y*0.968,3.47-Y*2.41,0.86,K>0?p7:r8);for(let Y of[1,-4]){if(L0($,Y0,5.24*K,1.26,Y,0.16,4.87),L0($,s7,4.89*K,1.26,Y,0.054,4.87),K<0)continue;S0($,Y0,0,3.67,Y,5.24,0.159,"z",J0),S0($,m0,0,3.67,Y,4.89,0.044,"z",J0)}}for(let K=0;K<9;K++){let H=r9(4-K)+0.39;L0($,Y0,0,H,4-K,0.055,0.83),C7($,a8,0,H+0.61,4-K,0.094)}P7(J,0,4,0,16757863,17,8),M7($);let W=G0(Q);ZJ(W,0,-5.5,0,14.17,16.58);let Z=new I6({color:5636069,metalness:0.48,roughness:0.18,transparent:!0,opacity:0.143,side:h7,depthWrite:!1});_7(W,new b7(14.03,16.52),Z,0,-0.056,0).rotation.x=-J0/2;for(let K of N7){for(let H of[0,-5.5]){Q0(W,m0,6.7*K,H,0,0.21,0.091,16.26),Q0(W,v6,0,H-0.134,K*7.31,13.69,0.28,2.12);for(let Y of[2.78,4.01,6.27])S0(W,H===0?t7:p7,0,H+0.013,0,Y,0.028,"y")}for(let H=0;H<5;H++){let Y=G0(W,6.72*K,-5.5,H*3.82-7.64);L0(Y,I9,0,5.63,0,0.205,11.31);for(let X of[0.23,1.34,5.37,5.68,9.27,10.22])L0(Y,Y0,0,X,0,0.33,0.138);if(y7(Y,0,6.48,0,1.13),K<0)S0(Y,m0,6.72,10.71,0,6.72,0.1,"z",J0)}}for(let K=0;K<28;K++){let H=K*2.4,Y=K<2?2.16:3.72+z0()*2.49,X=Y*p0(H),U=Y*d0(H),G=0.33+0.52*z0();if(x0(X)<1.02&&x0(U)>2.8)continue;j6(W,v6,[X+0.71,-5.58,U+0.4],[X,-0.12,U],0.039);let N=L0(W,v6,X,-0.036,U,G,0.071,"y",G,24);if(S0(W,Y0,X,0,U,G,0.014,"y"),K%3!==2)oY(W,X,0.042,U,G*0.82,K%2?KJ:p7);if(K%4===0)J9(W,X,0.24,U,2.25,16742745)}for(let K=0;K<55;K++){let H=$J*z0(),Y=1.27+z0()*5.13;C7(W,K%2?T9:m0,p0(H)*Y,-z0()*5.23,d0(H)*Y,0.031)}M7(W),P7(Q,1,-1.7,-0.82,3407850,25,11),P7(Q,-3.9,1.75,2.2,16746084,14,9)}function aO(J){let Q=[],$=(X,U)=>{Q.push({g:M7(X),z:U})},W=G0(J);for(let X=0;X<160;X++){let U=G0(W,0,0,31.8-X*0.4);Q0(U,X%2?v6:y6,0,-0.114,0,9.66,0.221,0.4);for(let G of N7)if(Q0(U,Y0,G*2,0.011,0,0.101,0.024,0.4),Q0(U,s7,G*4.74,0.33,0,0.29,0.66,0.4),Q0(U,m0,G*4.74,0.73,0,0.32,0.13,0.4),Q0(U,G>0?p7:KJ,G*4.55,0.61,0,0.031,0.064,0.4),G===1&&X%6===0)Q0(U,t7,0,0.011,0,9.31,0.016,0.026)}M7(W);let Z=W.children.filter((X)=>X.isMesh).map((X)=>{X.frustumCulled=!1;let U=X.geometry.attributes.position;return{a:U,original:U.clone(),geometry:X.geometry}});for(let X=0;X<7;X++){let U=G0(J);for(let G of N7){let N=G*4.44;L0(U,I9,N,2.24,0,0.243,4.49,"y",0.145,10);for(let E of[0.48,0.91,1.37,3.94,4.29])L0(U,Z6,N,E,0,0.314,0.144);y7(U,G*3.96,1.26,0,0.93,X%2?p7:r8)}S0(U,I9,0,4.5,0,4.44,0.32,"z",J0),S0(U,m0,0,4.5,0,4.05,0.082,"z",J0),S0(U,X%2?p7:a8,0,4.5,0,3.92,0.025,"z",J0),L0(U,Y0,0,7.47,0,0.021,2.81),S0(U,Y0,0,5.99,0,0.71,0.084),L0(U,y6,0,5.99,0,0.67,0.15,"z");for(let G of N7)v$(U,0,5.99,G*0.08,["I","II","III","IV","V","VI","VII"][X],0.96,0.55,G>0?0:J0);$(U,26-X*8.6)}let K=G0(J);Q0(K,WJ,-3.67,0.43,0,1.31,0.16,1.12),Q0(K,Y0,-3.67,0.23,0,0.49,0.43,0.75),$(K,-21);let H=P7(J,0,3,0,16755285,15,7),Y;return(X)=>{let U=X.front??31.9;if(Y===U)return;Y=U;for(let{g:G,z:N}of Q){let E=k9(N-U);G.position.copy(rJ(0,0,N,U)),G.rotation.z=E,G.scale.z=n7(0.082,1/(1+((N-U)/8.3)**2))}for(let{a:G,original:N,geometry:E}of Z){for(let F=0;F<G.count;F++){let O=N.getZ(F)-U,M=k9(O),q=N.getX(F),R=N.getY(F)-2.95;G.setXYZ(F,q*p0(M)-R*d0(M),2.95+R*p0(M)+q*d0(M),U+eZ(O))}G.needsUpdate=!0,E.computeVertexNormals()}H.position.z=U}}function rO(J){let Q=G0(J);for(let $=0;$<11;$++){let W=1+z0()*4,Z=($-5)*7.63,K=-24-12*z0();if(x0(Z)<4)continue;L0(Q,y6,Z,W/2-3.71,K,4.71,W+2,"y",4.24,24),L0(Q,Y0,Z,W-2.65,K,4.41,0.19);for(let H=0;H<14;H++){let Y=G0(Q,Z,W-3.41,K);Y.rotation.y=$J*H/14,Q0(Y,H%4?j$:p7,0,0,4.28,0.61,0.56,0.14)}if($===4){let H=G0(Q,Z,W-2.56,K);Q0(H,L6,0,1.62,0,1.95,3.24,2.1),Q0(H,r8,0,1.76,1.06,1.52,2.39,0.09);for(let Y=0;Y<5;Y++)Q0(H,L6,0,0.91+Y*0.45,1.13,1.59,0.069,0.08);C7(H,L6,0,3.16,0,1.14,0.45,1.2)}else{let H=C7(Q,$===6?S6.jade:Z6,Z,W-2.67,K,3.91,3.14,3.91);L0(Q,Y0,Z,W+0.95,K,0.071,1.54),C7(Q,r8,Z,W+1.71,K,0.14)}}M7(Q)}function tO(J,Q,$,W,Z){let K=G0(J,Q,$,W);K.scale.setScalar(Z);let H=Array.from({length:16},(X,U)=>{let G=Array.from({length:4},(N,E)=>U>>E&1?1:-1);for(let[N,E]of[[0,0.76],[1,0.59],[2,0.45]]){let F=G[N],O=G[3];G[N]=F*p0(E)-O*d0(E),G[3]=O*p0(E)+F*d0(E)}return{p:B0(...G),w:G[3]}}),Y=[];for(let X=1;X<16;X*=2)for(let U=X*2;U<16;U*=2)for(let G=0;G<16;G++){if(G&(X|U))continue;Y.push({cycle:[G,G+X,G+X+U,G+U],o:L0(K,T9,0,0,0,0.014,1,"y",0.014,6)})}return(X)=>{let U=X*3.47-1.74;for(let{cycle:G,o:N}of Y){let E=[];for(let O=0;O<4;O++){let M=H[G[O]],q=H[G[(O+1)%4]];if(M.w<U!==q.w<U)E.push(M.p.clone().lerp(q.p,(U-M.w)/(q.w-M.w)))}if(N.visible=E.length===2,!N.visible)continue;N.position.copy(E[0]).lerp(E[1],0.5);let F=E[0].sub(E[1]);N.scale.y=F.length(),N.quaternion.setFromUnitVectors(C9,F.normalize())}}}function eO(J){let Q=G0(J),$=z9;ZJ(Q,0,0,0,18.43,20.72);let Z=Y7(2315862,0.4,0.36);L0(Q,Z,0,0.012,0,7.23,0.024,"y",7.23,80);for(let D of[1.73,$-0.15,$,$+0.15,5.79,7.21,7.33,8.5])S0(Q,D===$?p7:Y0,0,0.038,0,D,0.023,"y");for(let D=0;D<100;D++){let z=G0(Q);z.rotation.y=$J*D/100,Q0(z,D%5?m0:r8,0,0.045,$+0.29,0.025,0.014,D%5?0.122:0.263)}for(let D of N7){for(let z=0;z<21;z++){let A=1.24+z*0.408;Q0(Q,z%4?t7:p7,D*0.63,0.049,A,0.041,0.016,0.341),Q0(Q,z%4?t7:p7,D*0.63,0.049,-A,0.041,0.016,0.341)}GK(Q,D*9.04,0,0,20,J0/2);for(let z=-1;z<=1;z++)y7(Q,D*8.39,0,z*7.52,1.14,p7)}let K=[],H=[];function Y(D,z,A){let L=G0(Q,D,0,z);L.scale.setScalar(A);let B=W6;function T(f,w,g,s){let S=f.clone().add(w);if(j6(L,B,f.toArray(),S.toArray(),g,8),s===0){let u=S.multiplyScalar(A).add(B0(D,0,z));for(let i=0;i<8;i++){let h=z0()*6.28,Z0=0.87*z0(),c=u.clone().addScaledVector(B0(p0(h)*Z0,0.73*z0()-0.19,d0(h)*Z0),A),r=z0();K.push({p:c,w:r,r:0.25+0.28*z0(),s:(0.21+0.53*z0())*A,c:new g0(r<0.44?z0()<0.4?15492740:16760787:r<0.62?16760406:z0()<0.5?6881231:3190449)})}if(z0()<0.52)H.push({p:u,w:z0()});return}for(let u=0;u<(s===3?4:3);u++){let i=$J*(u/3+0.21*z0()+f.z),h=0.55+z0()*0.63,Z0=B0(p0(i)*h,0.31+z0()*0.84,d0(i)*h).addScaledVector(w,0.23);T(S,Z0,g*0.61,s-1)}}T(B0(),B0(0.12,1.27,0),0.198,3);for(let f=0;f<8;f++){let w=f*J0/4;j6(L,B,[0.06,0.92,0],[0.82*p0(w),0,0.82*d0(w)],0.097)}}Y(1,-0.77,0.68),Y(-5.71,-4.78,1.24),Y(5.33,4.36,1.17),Y(5.88,-4.58,1.28),Y(-5.74,4.78,1.08);let X=new q9(new g1(1,1),Y7(16777215,0.16,0.47),K.length);X.frustumCulled=!1,X.castShadow=!0,J.add(X);let U=new q9(new i6(1),mO,H.length);U.frustumCulled=!1,J.add(U);for(let D=0;D<95;D++){let z=D*2.39,A=3.64+z0()*4.33;if(x0(p0(z))<0.32)continue;let L=A*p0(z),B=A*d0(z);for(let T=0;T<5;T++){let f=G0(Q,L,0.24,B);f.rotation.y=z0()*$J;let w=_7(f,new i6(1),T%3?v6:S6.jade,0,0,0.13);w.scale.set(0.113,0.031,0.24+z0()*0.39),w.rotation.x=0.39+z0()*0.85}if(D%3===0)oY(Q,L,0.396,B,0.24)}let G={value:0},N=new c7({transparent:!0,depthWrite:!1,side:h7,uniforms:{W:G},vertexShader:`
    varying vec3 ray,N;
    varying float h;
    void main(){
      vec4 p=modelMatrix*vec4(position,1.);
      ray=cameraPosition-p.xyz; N=normal;h=p.y;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,fragmentShader:`
    varying vec3 ray,N;
    varying float h;
    uniform float W;
    void main(){
      float cut=5.9-7.4*W-h;
      if(cut<0.) discard;
      vec3 n=normalize(N),d=normalize(ray);
      vec3 ref=reflect(-d,n);
      float rim=pow(1.-abs(dot(n,d)),2.6);
      float sun=pow(max(0.,dot(ref,normalize(vec3(.3,.4,-1.)))),48.);
      float stripe=pow(abs(cos(21.*h)),34.);
      float band=step(0.,.042-cut);
      float horizon=exp(-19.*abs(ref.y-.08));
      float a=.041+.73*rim+.59*sun+.13*horizon+.66*band+.045*stripe;
      vec3 color=mix(vec3(.064,.68,.82),vec3(.63,.99,1.),rim+sun)+band*vec3(1.,.51,.18)+horizon*.54;
      gl_FragColor=vec4(color,min(1.,a));
      #include <colorspace_fragment>
    }`}),E=_7(J,new M6($,96,64),N,0,1.28,0);E.castShadow=!1,E.renderOrder=3;let F=S0(J,a8,0,0,0,1,0.014,"y"),O=tO(J,-3.75,2.58,-0.38,0.88),M=[];for(let D of N7){let z=G0(Q,1.52*D,0,5.14);L0(z,Y0,0,0.55,0,0.17,1.1,"y",0.09),L0(z,I9,0,1.09,0,0.45,0.12),S0(z,t7,0,1.16,0,0.42,0.019,"y"),S0(z,m0,0,1.82,0,0.62,0.021);for(let A of N7)M.push({j:A,k:D,o:C7(J,D===1?L6:S6.jade,0,0,0,0.25)})}let q=Array.from({length:32},(D,z)=>{let A=_7(J,new x1(1),z%2?NK:I9,Math.sign(p0(z*2.31))*(3.46+z0()*4.21),0.06,z0()*13-6.5);return A.rotation.set(z0(),z0(),z0()),{o:A,c:z0(),r:0.26+z0()*0.39}}),R=P7(J,0.27,2.1,1.3,16748103,8.56,6.2);P7(J,-3.4,3.89,3.1,16736405,21,8.53),P7(J,4.61,3.41,-3.74,3407819,31,9.1);for(let D=0;D<270;D++){let z=z0()*6.28,A=1.38+z0()*5.82,L=G0(Q,A*p0(z),0.059,A*d0(z));L.rotation.y=z0()*6.28;let B=D%3?iY:KJ;_7(L,new i6(1),B).scale.set(0.026+z0()*0.044,0.008,0.023)}M7(Q);let V=new R7,k=-1;return(D)=>{let z=D.room===3?D.w:0;if(x0(k-z)<0.00025)return;k=G.value=z;let A=k$(z);F.visible=x0(A-1.28)<$&&A>0,F.position.y=A,F.scale.setScalar(Math.sqrt(n7(0,$*$-(A-1.28)**2))),O(z);for(let{j:B,k:T,o:f}of M){let w=T>0?z:1-z,g=0.27*t1(w,0.27,0.87);f.scale.set(g,g*1.12,g),f.position.set(1.52*T+B*(0.053+0.37*w),1.81+0.17*w,5.14)}for(let{o:B,c:T,r:f}of q)B.scale.setScalar(0.71*t1(z,T,f));R.color.setRGB(1-0.8*z,0.31+0.34*z,0.094+0.84*z);let L=0;for(let B of K){let T=B.s*t1(z,B.w,B.r);if(T<0.003)continue;V.position.copy(B.p),V.scale.set(T,0.59*T,0.83*T),V.updateMatrix(),X.setColorAt(L,B.c),X.setMatrixAt(L++,V.matrix)}X.count=L,X.instanceMatrix.needsUpdate=X.instanceColor.needsUpdate=!0,L=0;for(let B of H){let T=0.121*t1(z,B.w,0.17);if(T<0.004)continue;V.position.copy(B.p),V.position.y-=0.31,V.scale.set(T,T*1.85,T),V.updateMatrix(),U.setMatrixAt(L++,V.matrix)}U.count=L,U.instanceMatrix.needsUpdate=!0}}function QJ(J,Q,$,W,Z,K=1,H=1){let Y=new b7(1,1,$,W),X=Y.attributes.uv,U=Y.attributes.position,G=[];for(let O=0;O<U.count;O++){let M=X.getX(O),q=X.getY(O);G.push(Z(M,q)),X.setXY(O,M*K,q*H)}let N=Q.clone();N.side=h7;let E=_7(J,Y,N);E.frustumCulled=E.castShadow=!1;let F=B0();return(O)=>{for(let M=0;M<U.count;M++)O(G[M],F),U.setXYZ(M,F.x,F.y,F.z);U.needsUpdate=!0,Y.computeVertexNormals()}}function Jq(J,Q,$){for(let H of N7){let Y=G0(J);ZJ(Y,0,0,H*5.29,14.4,8.48);for(let E of N7){GK(Y,E*7,0,5.3*H,8.44,J0/2);for(let F=0;F<3;F++)y7(Y,6.78*E,0.6,(1.48+3.48*F)*H,0.95);Q0(Y,Y0,E*0.37,0.024,H*4.86,0.042,0.016,7.62)}for(let E of[2.4,2.54,4.87,5.05,6.18]){let F=Math.asin(1.05/E);S0(Y,E===2.54?KJ:Y0,0,0.017,0,E,0.028,"y",J0-2*F).rotateZ(H>0?F:F+J0)}let X=G0(Y,0,0,H*1.05);if(H<0)X.rotation.y=J0;for(let E of N7)Q0(X,L6,E*0.971,1.4,0,0.23,2.83,0.24,0.041),Q0(X,m0,E*0.861,1.36,0.06,0.042,2.72,0.048);v$(X,0,3.019,0.14,"T E L E P H O N E",2.08,0.41,0,"#ffe79a","#521421"),J9(X,0,3.02,0.16,3.28,16757566,0.43),Q0(X,L6,0,3,-0.08,2.42,0.58,0.41,0.075),Q0(X,Y0,0,3.36,-0.08,2.48,0.085,0.38),Q0(X,L6,0,3.49,-0.08,2.27,0.24,0.38,0.091),P7(Y,0.17,3.79,1.9*H,16756816,10.5,6.2),M7(Y);let U=Y.clone(!0);U.position.z=H*e6,Q.add(U);let G=H>0?$.court:$.hall,N=dY(Q,G);N.quaternion.copy(G.q),N.position.copy(G.c).addScaledVector(G.up,-G.h/2),N.position.z+=H*e6,v$(N,0,G.h+0.44,0.34,H>0?"BACK":"THE FAR WALL",2.25,0.44)}let W=G0(J);Q0(W,Q9,0,-0.191,0,14.4,0.38,2.1);for(let H of N7){GK(W,H*7,0,0,2.1,J0/2),Q0(W,L6,H*1.014,1.63,0,0.167,3.26,2.105,0.023);for(let Y=0;Y<5;Y++)for(let X=-1;X<2;X++)Q0(W,Y0,H*1.105,0.59+Y*0.453,X*0.59,0.033,0.401,0.536),Q0(W,y6,H*1.128,0.59+Y*0.453,X*0.59,0.027,0.36,0.484),Q0(W,Y===4?a8:v6,H*1.144,0.59+Y*0.453,X*0.59,0.018,0.31,0.44);for(let Y of[0.37,0.43])for(let X of N7)Q0(W,Y0,X*Y,0.022,2.31*H,0.033,0.021,2.49)}Q0(W,L6,0,3.14,0,2.37,0.78,1.77,0.091),Q0(W,Y0,0,3.34,0,2.47,0.07,2.28),S0(W,t7,0,3.86,0,0.26,0.048),C7(W,a8,0,3.86,0,0.106),C7(W,L6,0,3.54,0,1.13,0.25,1.13),M7(W);let Z=G0(Q);for(let H of N7){for(let[Y,X,U]of[[W6,0,0.64],[Y0,0.64,0.73],[v6,0.73,3.15],[Y0,3.15,3.22],[lO,3.22,5.92]])QJ(Q,Y,2,130,(N,E)=>{let F=16-E*32;return B0(H*J1(F),J6(X,U,N),F)},1,2.4)((N,E)=>E.copy(N));for(let Y of N7)Q0(Z,W6,Y*0.948,1.38,H*15.963,0.177,2.78,0.086),Q0(Z,t7,Y*0.86,1.39,H*15.963,0.026,2.79,0.084);Q0(Z,W6,0,4.311,H*15.958,2.03,3.187,0.112),Q0(Z,m0,0,2.76,H*15.896,1.88,0.079,0.084)}for(let H=-6;H<=6;H++){let Y=H*2.39,X=G0(Z,0,0,Y),U=J1(Y)-0.145,G=2.16+0.1*U;for(let E of N7){Q0(X,W6,E*U,2.94,0,0.209,5.88,0.213),Q0(X,L6,E*(U-0.094),1.43,0,0.091,2.86,0.19);for(let F of[0.21,0.72,G-0.13,G,3.24,5.41])Q0(X,Y0,E*U,F,0,0.328,0.074,0.29);if(H%2!==0)y7(X,E*(U-0.344),1.286,0,0.677),Q0(X,Y0,E*(U-0.182),1.26,0,0.411,0.08,0.36)}let N=G0(X,0,G,0);if(N.scale.set(U,Math.min(U,5.71-G),0.99),S0(N,Y0,0,0,0,1,0.038,"z",J0),S0(N,t7,0,0,0,0.922,0.012,"z",J0),S0(N,W6,0,0,0,0.971,0.037,"z",J0),H%2===0){let E=2.82+0.37*(U-1);if(y7(X,0,E,0,0.72),L0(X,Y0,0,(5.91+E)/2,0,0.026,5.91-E),S0(X,j$,0,E+0.62,0,0.291,0.018,"y"),x0(H)<6)P7(Q,0,E+0.33,Y,16753490,12.4,8.7)}else if(x0(H)<=3)for(let E of N7)y$(Z,E*0.76*J1(Y),Y)}y7(Z,-1.62,0,0,1.07),P7(Q,-1.38,1.48,0.21,16753229,2.83,3.71),M7(Z);let K=pY(Q);return Z.traverse((H)=>{if(H.isSprite)H.material.opacity*=0.54}),S$(Q),(H)=>{if(H.companion.room===6)K.companion.value.copy(H.e.p);else K.companion.value.set(20,0,20)}}function Qq(J){let Q=G0(J),$=[a8,KJ,p7],W=$.map((U)=>{let G=G0(Q);return L0(G,y6,0,0.066,0,0.47,0.057,"y",0.47,44),S0(G,U,0,0.091,0,0.425,0.046,"y"),L0(G,U,0,0.096,0,0.135,0.039),G}),Z=$.map((U)=>{let G=new b7(1,1,80,1),N=_7(Q,G,U.clone());return N.material.side=h7,N.frustumCulled=N.castShadow=!1,G}),K=S0(Q,r8,0,0.05,0,0.68,0.032,"y"),H,Y,X=B0();return(U)=>{if(Q.visible=!!(U.room===7&&U.map),!Q.visible)return;if(H===U.p.x&&Y===U.p.z)return;H=U.p.x,Y=U.p.z;let{vertices:G,legs:N}=T$(U.p),E=(F)=>a7(U.p,F.x,F.z);K.position.copy(a7(U.p,0,-10,0.055));for(let F=0;F<3;F++){let O=G[F],M=N[F][0];W[F].position.copy(E(O));let q=Z[F].attributes.position,R=E(O);for(let V=0;V<=80;V++){let k=O.clone();e9(k,M.x*V/80,M.z*V/80);let D=E(k),z=V?D.clone().sub(R):E($q(O,M)).sub(D),A=X.set(z.z,0,-z.x).normalize().multiplyScalar(0.049);q.setXYZ(V,D.x+A.x,0.069,D.z+A.z),q.setXYZ(V+81,D.x-A.x,0.069,D.z-A.z),R=D}q.needsUpdate=!0}}}function $q(J,Q){let $=J.clone();return e9($,Q.x/80,Q.z/80),$}function Wq(J){let Q=Qq(J),$=[],W=[],Z=(X,U,G,N,E)=>$.push(QJ(J,X,E,82,(F,O)=>B0(J6(U,G,F),N,14.15-28.3*O),0.53,1.56));Z(Q9,-4.18,4.18,0,54);for(let X of N7){for(let U of[0.16,0.215,2.82])Z(U===0.16?t7:Y0,X*(U-0.015),X*(U+0.015),0.012,1);$.push(QJ(J,y6,4,80,(U,G)=>B0(X*4.18,10*U,14.2-28.4*G)));for(let U of[0.29,0.42,3.23,6.8,7.1,8.31])$.push(QJ(J,Y0,1,80,(G,N)=>B0(X*4.15,U+G*0.051,14.2-28.4*N)))}let K=(X,U)=>{let G=G0(J);return W.push({g:G,x:X,z:U}),G};for(let X=-7;X<=7;X++){let U=X*2;$.push(QJ(J,X%2?Y0:m0,49,1,(N,E)=>B0(-4.16+8.32*N,0.008,U+0.034*E)));let G=K(0,U);if(Q0(G,t7,0,0.023,0,0.18,0.018,0.18).rotation.y=J0/4,X%2===0){let N=4.52+1.14*$6(U);$.push(QJ(J,I9,42,2,(E,F)=>B0(2.94*p0(E*J0),4.53+(N-4.53)*d0(E*J0)+F*0.33,U))),$.push(QJ(J,m0,42,2,(E,F)=>B0(2.94*p0(E*J0),4.53+(N-4.53)*d0(E*J0)+F*0.075,U+0.04))),L0(G,Y0,0,N-0.76,0,0.024,1.52),y7(G,0,N-2.95,0,1.09);for(let E of N7){let F=K(2.94*E,U);L0(F,I9,0,2.27,0,0.235,4.56,"y",0.166);for(let O of[0.16,0.33,1.11,4.32,4.58])L0(F,m0,0,O,0,0.294,0.072);if(E>0||x0(U)<9)y7(F,-E*0.36,1.33,0,0.76)}}if(X%2!==0&&x0(X)<7)for(let N of N7){if(N<0&&x0(U)===10)continue;let E=K(4.05*N,U);E.rotation.y=-N*J0/2,S0(E,m0,0,4.67,0,0.88,0.04);for(let F=0;F<12;F++){let O=G0(E,0,4.67,0);O.rotation.z=F*J0/6,Q0(O,F%3?Y0:a8,0,0.88,0.054,0.04,F%3?0.18:0.37,0.04)}C7(E,T9,0,4.67,0.063,0.133),Q0(E,Y0,0,2.31,0.03,0.021,2.91,0.038),Q0(E,Y0,0,0.94,0.04,0.18,0.18,0.081).rotation.z=J0/4}}y$(K(1.36,10),0,0),P7(K(0.5,10),0,3,0,16755014,19,8),P7(K(0,-10),0,3,0,7462399,17,9),P7(K(-3.59,-10),0,2.66,0,16750136,16,7);for(let X of W)if(X.yaw=X.g.rotation.y,X.g.children.some((U)=>U.isMesh||U.isGroup))M7(X.g);let H,Y;return(X)=>{let U=X.hall;if(Q(X),U.x===H&&U.z===Y)return;H=U.x,Y=U.z;let G=(N,E)=>a7(U,N.x,N.z,N.y,E);for(let N of $)N(G);for(let{g:N,x:E,z:F,yaw:O}of W){a7(U,E,F,0,N.position);let M=a7(U,E,F+0.01).sub(N.position);N.rotation.y=O+g7(M.x,M.z)}}}var Zq=()=>new P,OK=()=>new U7,$1=(J)=>J.getWorldPosition(Zq());function $Q(J,Q,$,W=1){let Z=$1(J),K=$1(Q).sub(Z).normalize(),H=$.clone().sub(Z).normalize(),Y=OK().setFromUnitVectors(K,H).multiply(J.getWorldQuaternion(OK())).premultiply(J.parent.getWorldQuaternion(OK()).invert());J.quaternion.slerp(Y,W),J.updateWorldMatrix(!1,!0)}function qK(J,Q,$,W,Z,K=1){let H=$1(J),Y=$1(Q),X=$1($),U=H.distanceTo(Y),G=Y.distanceTo(X),N=W.clone().sub(H),E=A6.clamp(N.length(),Math.abs(U-G)+0.0001,U+G-0.0001);N.normalize();let F=Z.clone().addScaledVector(N,-Z.dot(N)).normalize(),O=(U*U+E*E-G*G)/(2*E),M=Math.sqrt(Math.max(0,U*U-O*O)),q=H.clone().addScaledVector(N,O).addScaledVector(F,M);return $Q(J,Q,q,K),$Q(Q,$,W,K),$1($).distanceTo(W)}function aY(J){let Q=new Map,$=new Map,W=J.clone();return rY(J,W,function(Z,K){Q.set(K,Z),$.set(Z,K)}),W.traverse(function(Z){if(!Z.isSkinnedMesh)return;let K=Z,H=Q.get(Z),Y=H.skeleton.bones;K.skeleton=H.skeleton.clone(),K.bindMatrix.copy(H.bindMatrix),K.skeleton.bones=Y.map(function(X){return $.get(X)}),K.bind(K.skeleton,K.bindMatrix)}),W}function rY(J,Q,$){$(J,Q);for(let W=0;W<J.children.length;W++)rY(J.children[W],Q.children[W],$)}class _K extends a6{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new KX(Q)}),this.register(function(Q){return new HX(Q)}),this.register(function(Q){return new YX(Q)}),this.register(function(Q){return new RX(Q)}),this.register(function(Q){return new MX(Q)}),this.register(function(Q){return new LX(Q)}),this.register(function(Q){return new UX(Q)}),this.register(function(Q){return new GX(Q)}),this.register(function(Q){return new EX(Q)}),this.register(function(Q){return new NX(Q)}),this.register(function(Q){return new ZX(Q)}),this.register(function(Q){return new FX(Q)}),this.register(function(Q){return new XX(Q)}),this.register(function(Q){return new qX(Q)}),this.register(function(Q){return new OX(Q)}),this.register(function(Q){return new $X(Q)}),this.register(function(Q){return new VK(Q,Z7.EXT_MESHOPT_COMPRESSION)}),this.register(function(Q){return new VK(Q,Z7.KHR_MESHOPT_COMPRESSION)}),this.register(function(Q){return new VX(Q)})}load(J,Q,$,W){let Z=this,K;if(this.resourcePath!=="")K=this.resourcePath;else if(this.path!==""){let X=_9.extractUrlBase(J);K=_9.resolveURL(X,this.path)}else K=_9.extractUrlBase(J);this.manager.itemStart(J);let H=function(X){if(W)W(X);else console.error(X);Z.manager.itemError(J),Z.manager.itemEnd(J)},Y=new m1(this.manager);Y.setPriority(this.priority),Y.setCache(this.cache),Y.setPath(this.path),Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setWithCredentials(this.withCredentials),Y.load(J,function(X){try{Z.parse(X,K,function(U){Q(U),Z.manager.itemEnd(J)},H)}catch(U){H(U)}},$,H)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,$,W){let Z,K={},H={},Y=new TextDecoder;if(typeof J==="string")Z=JSON.parse(J);else if(J instanceof ArrayBuffer)if(Y.decode(new Uint8Array(J,0,4))===DX){try{K[Z7.KHR_BINARY_GLTF]=new BX(J)}catch(G){if(W)W(G);return}Z=JSON.parse(K[Z7.KHR_BINARY_GLTF].content)}else Z=JSON.parse(Y.decode(J));else Z=J;if(Z.asset===void 0||Z.asset.version[0]<2){if(W)W(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let X=new AX(Z,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});X.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let G=this.pluginCallbacks[U](X);if(!G.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");H[G.name]=G,K[G.name]=!0}if(Z.extensionsUsed)for(let U=0;U<Z.extensionsUsed.length;++U){let G=Z.extensionsUsed[U],N=Z.extensionsRequired||[];switch(G){case Z7.KHR_MATERIALS_UNLIT:K[G]=new WX;break;case Z7.KHR_DRACO_MESH_COMPRESSION:K[G]=new _X(Z,this.dracoLoader);break;case Z7.KHR_TEXTURE_TRANSFORM:K[G]=new CX;break;case Z7.KHR_MESH_QUANTIZATION:K[G]=new kX;break;default:if(N.indexOf(G)>=0&&H[G]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+G+'".')}}X.setExtensions(K),X.setPlugins(H),X.parse($,W)}parseAsync(J,Q){let $=this;return new Promise(function(W,Z){$.parse(J,Q,W,Z)})}}function Kq(){let J={};return{get:function(Q){return J[Q]},add:function(Q,$){J[Q]=$},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}function f7(J,Q,$){let W=J.json.materials[Q];if(W.extensions&&W.extensions[$])return W.extensions[$];return null}var Z7={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class $X{constructor(J){this.parser=J,this.name=Z7.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(Z.extensions&&Z.extensions[this.name]&&Z.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,Z.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,$="light:"+J,W=Q.cache.get($);if(W)return W;let Z=Q.json,Y=((Z.extensions&&Z.extensions[this.name]||{}).lights||[])[J],X,U=new g0(16777215);if(Y.color!==void 0)U.setRGB(Y.color[0],Y.color[1],Y.color[2],n8);let G=Y.range!==void 0?Y.range:0;switch(Y.type){case"directional":X=new sJ(U),X.target.position.set(0,0,-1),X.add(X.target);break;case"point":X=new cJ(U),X.distance=G;break;case"spot":X=new O$(U),X.distance=G,Y.spot=Y.spot||{},Y.spot.innerConeAngle=Y.spot.innerConeAngle!==void 0?Y.spot.innerConeAngle:0,Y.spot.outerConeAngle=Y.spot.outerConeAngle!==void 0?Y.spot.outerConeAngle:Math.PI/4,X.angle=Y.spot.outerConeAngle,X.penumbra=1-Y.spot.innerConeAngle/Y.spot.outerConeAngle,X.target.position.set(0,0,-1),X.add(X.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+Y.type)}if(X.position.set(0,0,0),f6(X,Y),Y.intensity!==void 0)X.intensity=Y.intensity;return X.name=Q.createUniqueName(Y.name||"light_"+J),W=Promise.resolve(X),Q.cache.add($,W),W}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,$=this.parser,Z=$.json.nodes[J],H=(Z.extensions&&Z.extensions[this.name]||{}).light;if(H===void 0)return null;return this._loadLight(H).then(function(Y){return $._getNodeRef(Q.cache,H,Y)})}}class WX{constructor(){this.name=Z7.KHR_MATERIALS_UNLIT}getMaterialType(){return P8}extendParams(J,Q,$){let W=[];J.color=new g0(1,1,1),J.opacity=1;let Z=Q.pbrMetallicRoughness;if(Z){if(Array.isArray(Z.baseColorFactor)){let K=Z.baseColorFactor;J.color.setRGB(K[0],K[1],K[2],n8),J.opacity=K[3]}if(Z.baseColorTexture!==void 0)W.push($.assignTexture(J,"map",Z.baseColorTexture,D8))}return Promise.all(W)}}class ZX{constructor(J){this.parser=J,this.name=Z7.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();if($.emissiveStrength!==void 0)Q.emissiveIntensity=$.emissiveStrength;return Promise.resolve()}}class KX{constructor(J){this.parser=J,this.name=Z7.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){return f7(this.parser,J,this.name)!==null?b8:null}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.clearcoatFactor!==void 0)Q.clearcoat=$.clearcoatFactor;if($.clearcoatTexture!==void 0)W.push(this.parser.assignTexture(Q,"clearcoatMap",$.clearcoatTexture));if($.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=$.clearcoatRoughnessFactor;if($.clearcoatRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"clearcoatRoughnessMap",$.clearcoatRoughnessTexture));if($.clearcoatNormalTexture!==void 0){if(W.push(this.parser.assignTexture(Q,"clearcoatNormalMap",$.clearcoatNormalTexture)),$.clearcoatNormalTexture.scale!==void 0){let Z=$.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new C0(Z,Z)}}return Promise.all(W)}}class HX{constructor(J){this.parser=J,this.name=Z7.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(J){return f7(this.parser,J,this.name)!==null?b8:null}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.diffuseRoughness=$.diffuseRoughnessFactor!==void 0?$.diffuseRoughnessFactor:0,$.diffuseRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"diffuseRoughnessMap",$.diffuseRoughnessTexture));return Promise.all(W)}}class YX{constructor(J){this.parser=J,this.name=Z7.KHR_MATERIALS_DISPERSION}getMaterialType(J){return f7(this.parser,J,this.name)!==null?b8:null}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();return Q.dispersion=$.dispersion!==void 0?$.dispersion:0,Promise.resolve()}}class XX{constructor(J){this.parser=J,this.name=Z7.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){return f7(this.parser,J,this.name)!==null?b8:null}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.iridescenceFactor!==void 0)Q.iridescence=$.iridescenceFactor;if($.iridescenceTexture!==void 0)W.push(this.parser.assignTexture(Q,"iridescenceMap",$.iridescenceTexture));if($.iridescenceIor!==void 0)Q.iridescenceIOR=$.iridescenceIor;if($.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessMinimum=$.iridescenceThicknessMinimum;if($.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessMaximum=$.iridescenceThicknessMaximum;if($.iridescenceThicknessTexture!==void 0)W.push(this.parser.assignTexture(Q,"iridescenceThicknessMap",$.iridescenceThicknessTexture));return Promise.all(W)}}class UX{constructor(J){this.parser=J,this.name=Z7.KHR_MATERIALS_SHEEN}getMaterialType(J){return f7(this.parser,J,this.name)!==null?b8:null}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.sheenColor=new g0(0,0,0),Q.sheenRoughness=0,Q.sheen=1,$.sheenColorFactor!==void 0){let Z=$.sheenColorFactor;Q.sheenColor.setRGB(Z[0],Z[1],Z[2],n8)}if($.sheenRoughnessFactor!==void 0)Q.sheenRoughness=$.sheenRoughnessFactor;if($.sheenColorTexture!==void 0)W.push(this.parser.assignTexture(Q,"sheenColorMap",$.sheenColorTexture,D8));if($.sheenRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"sheenRoughnessMap",$.sheenRoughnessTexture));return Promise.all(W)}}class GX{constructor(J){this.parser=J,this.name=Z7.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){return f7(this.parser,J,this.name)!==null?b8:null}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.transmissionFactor!==void 0)Q.transmission=$.transmissionFactor;if($.transmissionTexture!==void 0)W.push(this.parser.assignTexture(Q,"transmissionMap",$.transmissionTexture));return Promise.all(W)}}class EX{constructor(J){this.parser=J,this.name=Z7.KHR_MATERIALS_VOLUME}getMaterialType(J){return f7(this.parser,J,this.name)!==null?b8:null}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.thickness=$.thicknessFactor!==void 0?$.thicknessFactor:0,$.thicknessTexture!==void 0)W.push(this.parser.assignTexture(Q,"thicknessMap",$.thicknessTexture));Q.attenuationDistance=$.attenuationDistance||1/0;let Z=$.attenuationColor||[1,1,1];return Q.attenuationColor=new g0().setRGB(Z[0],Z[1],Z[2],n8),Promise.all(W)}}class NX{constructor(J){this.parser=J,this.name=Z7.KHR_MATERIALS_IOR}getMaterialType(J){return f7(this.parser,J,this.name)!==null?b8:null}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();if(Q.ior=$.ior!==void 0?$.ior:1.5,Q.ior===0)Q.ior=1000;return Promise.resolve()}}class FX{constructor(J){this.parser=J,this.name=Z7.KHR_MATERIALS_SPECULAR}getMaterialType(J){return f7(this.parser,J,this.name)!==null?b8:null}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.specularIntensity=$.specularFactor!==void 0?$.specularFactor:1,$.specularTexture!==void 0)W.push(this.parser.assignTexture(Q,"specularIntensityMap",$.specularTexture));let Z=$.specularColorFactor||[1,1,1];if(Q.specularColor=new g0().setRGB(Z[0],Z[1],Z[2],n8),$.specularColorTexture!==void 0)W.push(this.parser.assignTexture(Q,"specularColorMap",$.specularColorTexture,D8));return Promise.all(W)}}class OX{constructor(J){this.parser=J,this.name=Z7.EXT_MATERIALS_BUMP}getMaterialType(J){return f7(this.parser,J,this.name)!==null?b8:null}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.bumpScale=$.bumpFactor!==void 0?$.bumpFactor:1,$.bumpTexture!==void 0)W.push(this.parser.assignTexture(Q,"bumpMap",$.bumpTexture));return Promise.all(W)}}class qX{constructor(J){this.parser=J,this.name=Z7.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){return f7(this.parser,J,this.name)!==null?b8:null}extendMaterialParams(J,Q){let $=f7(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.anisotropyStrength!==void 0)Q.anisotropy=$.anisotropyStrength;if($.anisotropyRotation!==void 0)Q.anisotropyRotation=$.anisotropyRotation;if($.anisotropyTexture!==void 0)W.push(this.parser.assignTexture(Q,"anisotropyMap",$.anisotropyTexture));return Promise.all(W)}}class RX{constructor(J){this.parser=J,this.name=Z7.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,$=Q.json,W=$.textures[J];if(!W.extensions||!W.extensions[this.name])return null;let Z=W.extensions[this.name],K=Q.options.ktx2Loader;if(!K)if($.extensionsRequired&&$.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,Z.source,K)}}class MX{constructor(J){this.parser=J,this.name=Z7.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=W.images[K.source],Y=$.textureLoader;if(H.uri){let X=$.options.manager.getHandler(H.uri);if(X!==null)Y=X}return $.loadTextureImage(J,K.source,Y)}}class LX{constructor(J){this.parser=J,this.name=Z7.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=W.images[K.source],Y=$.textureLoader;if(H.uri){let X=$.options.manager.getHandler(H.uri);if(X!==null)Y=X}return $.loadTextureImage(J,K.source,Y)}}class VK{constructor(J,Q){this.name=Q,this.parser=J}loadBufferView(J){let Q=this.parser.json,$=Q.bufferViews[J];if($.extensions&&$.extensions[this.name]){let W=$.extensions[this.name],Z=this.parser.getDependency("buffer",W.buffer),K=this.parser.options.meshoptDecoder;if(!K||!K.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return Z.then(function(H){let Y=W.byteOffset||0,X=W.byteLength||0,U=W.count,G=W.byteStride,N=new Uint8Array(H,Y,X);if(K.decodeGltfBufferAsync)return K.decodeGltfBufferAsync(U,G,N,W.mode,W.filter).then(function(E){return E.buffer});else return K.ready.then(function(){let E=new ArrayBuffer(U*G);return K.decodeGltfBuffer(new Uint8Array(E),U,G,N,W.mode,W.filter),E})})}else return null}}class VX{constructor(J){this.name=Z7.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,$=Q.nodes[J];if(!$.extensions||!$.extensions[this.name]||$.mesh===void 0)return null;let W=Q.meshes[$.mesh];for(let X of W.primitives)if(X.mode!==K6.TRIANGLES&&X.mode!==K6.TRIANGLE_STRIP&&X.mode!==K6.TRIANGLE_FAN&&X.mode!==void 0)return null;let K=$.extensions[this.name].attributes,H=[],Y={};for(let X in K)H.push(this.parser.getDependency("accessor",K[X]).then((U)=>{return Y[X]=U,Y[X]}));if(H.length<1)return null;return H.push(this.parser.createNodeMesh(J)),Promise.all(H).then((X)=>{let U=X.pop(),G=U.isGroup?U.children:[U],N=X[0].count,E=[];for(let F of G){let O=new s0,M=new P,q=new U7,R=new P(1,1,1),V=new q9(F.geometry,F.material,N);for(let D=0;D<N;D++){if(Y.TRANSLATION)M.fromBufferAttribute(Y.TRANSLATION,D);if(Y.ROTATION)q.fromBufferAttribute(Y.ROTATION,D);if(Y.SCALE)R.fromBufferAttribute(Y.SCALE,D);V.setMatrixAt(D,O.compose(M,q,R))}let k=null;for(let D in Y)if(D==="_COLOR_0"){let z=Y[D];V.instanceColor=new E9(z.array,z.itemSize,z.normalized)}else if(D!=="TRANSLATION"&&D!=="ROTATION"&&D!=="SCALE"){if(k===null){let A=V.geometry;k=new x7,k.name=A.name;for(let L in A.attributes)k.setAttribute(L,A.attributes[L]);for(let L in A.morphAttributes)k.morphAttributes[L]=A.morphAttributes[L];if(A.index!==null)k.setIndex(A.index);k.morphTargetsRelative=A.morphTargetsRelative;for(let L of A.groups)k.addGroup(L.start,L.count,L.materialIndex);if(A.boundingBox!==null)k.boundingBox=A.boundingBox.clone();if(A.boundingSphere!==null)k.boundingSphere=A.boundingSphere.clone();k.drawRange.start=A.drawRange.start,k.drawRange.count=A.drawRange.count,k.userData=Object.assign({},A.userData),V.geometry=k}let z=Y[D];k.setAttribute(D,new E9(z.array,z.itemSize,z.normalized))}R7.prototype.copy.call(V,F),this.parser.assignFinalMaterial(V),E.push(V)}if(U.isGroup)return U.clear(),U.add(...E),U;return E[0]})}}var DX="glTF",WQ=12,tY={JSON:1313821514,BIN:5130562};class BX{constructor(J){this.name=Z7.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,WQ),$=new TextDecoder;if(this.header={magic:$.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==DX)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let W=this.header.length-WQ,Z=new DataView(J,WQ),K=0;while(K<W){let H=Z.getUint32(K,!0);K+=4;let Y=Z.getUint32(K,!0);if(K+=4,Y===tY.JSON){let X=new Uint8Array(J,WQ+K,H);this.content=$.decode(X)}else if(Y===tY.BIN){let X=WQ+K;this.body=J.slice(X,X+H)}K+=H}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class _X{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Z7.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let $=this.json,W=this.dracoLoader,Z=J.extensions[this.name].bufferView,K=J.extensions[this.name].attributes,H={},Y={},X={};for(let U in K){let G=DK[U]||U.toLowerCase();H[G]=K[U]}for(let U in J.attributes){let G=DK[U]||U.toLowerCase();if(K[U]!==void 0){let N=$.accessors[J.attributes[U]],E=W1[N.componentType];X[G]=E.name,Y[G]=N.normalized===!0}}return Q.getDependency("bufferView",Z).then(function(U){return new Promise(function(G,N){W.decodeDracoFile(U,function(E){for(let F in E.attributes){let O=E.attributes[F],M=Y[F];if(M!==void 0)O.normalized=M}G(E)},H,X,n8,N)})})}}class CX{constructor(){this.name=Z7.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);if(Q.rotation!==void 0){let $=Math.cos(J.rotation),W=Math.sin(J.rotation);J.matrix.set(J.repeat.x*$,J.repeat.y*W,J.offset.x,-J.repeat.x*W,J.repeat.y*$,J.offset.y,0,0,1),J.matrixAutoUpdate=!1}return J.needsUpdate=!0,J}}class kX{constructor(){this.name=Z7.KHR_MESH_QUANTIZATION}}class CK extends o6{constructor(J,Q,$,W){super(J,Q,$,W)}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W*3+W;for(let K=0;K!==W;K++)Q[K]=$[Z+K];return Q}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=H*2,X=H*3,U=W-Q,G=($-Q)/U,N=G*G,E=N*G,F=J*X,O=F-X,M=-2*E+3*N,q=E-N,R=1-M,V=q-N+G;for(let k=0;k!==H;k++){let D=K[O+k+H],z=K[O+k+Y]*U,A=K[F+k+H],L=K[F+k]*U;Z[k]=R*D+V*z+M*A+q*L}return Z}}var Hq=new U7;class zX extends CK{interpolate_(J,Q,$,W){let Z=super.interpolate_(J,Q,$,W);return Hq.fromArray(Z).normalize().toArray(Z),Z}}var K6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},W1={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},eY={9728:F6,9729:V8,9984:bQ,9985:hJ,9986:d9,9987:O6},JX={33071:fJ,33648:xQ,10497:c6},RK={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},DK={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},P9={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Yq={CUBICSPLINE:void 0,LINEAR:cQ,STEP:UZ},MK={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Xq(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new I6({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:N9});return J.DefaultMaterial}function HJ(J,Q,$){for(let W in $.extensions)if(J[W]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[W]=$.extensions[W]}function f6(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function Uq(J,Q,$){let W=!1,Z=!1,K=!1;for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if(N.POSITION!==void 0)W=!0;if(N.NORMAL!==void 0)Z=!0;if(N.COLOR_0!==void 0)K=!0;if(W&&Z&&K)break}if(!W&&!Z&&!K)return Promise.resolve(J);let H=[],Y=[],X=[];for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if(W){let E=N.POSITION!==void 0?$.getDependency("accessor",N.POSITION):J.attributes.position;H.push(E)}if(Z){let E=N.NORMAL!==void 0?$.getDependency("accessor",N.NORMAL):J.attributes.normal;Y.push(E)}if(K){let E=N.COLOR_0!==void 0?$.getDependency("accessor",N.COLOR_0):J.attributes.color;X.push(E)}}return Promise.all([Promise.all(H),Promise.all(Y),Promise.all(X)]).then(function(U){let G=U[0],N=U[1],E=U[2];if(W)J.morphAttributes.position=G;if(Z)J.morphAttributes.normal=N;if(K)J.morphAttributes.color=E;return J.morphTargetsRelative=!0,J})}function Gq(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let $=0,W=Q.weights.length;$<W;$++)J.morphTargetInfluences[$]=Q.weights[$];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let $=Q.extras.targetNames;if(J.morphTargetInfluences.length===$.length){J.morphTargetDictionary={};for(let W=0,Z=$.length;W<Z;W++)J.morphTargetDictionary[$[W]]=W}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Eq(J){let Q,$=J.extensions&&J.extensions[Z7.KHR_DRACO_MESH_COMPRESSION];if($)Q="draco:"+$.bufferView+":"+$.indices+":"+LK($.attributes);else Q=J.indices+":"+LK(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let W=0,Z=J.targets.length;W<Z;W++)Q+=":"+LK(J.targets[W]);return Q}function LK(J){let Q="",$=Object.keys(J).sort();for(let W=0,Z=$.length;W<Z;W++)Q+=$[W]+":"+J[$[W]]+";";return Q}function BK(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nq(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Fq=new s0;class AX{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new Kq,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let $=!1,W=-1,Z=!1,K=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let H=navigator.userAgent;$=/^((?!chrome|android).)*safari/i.test(H)===!0;let Y=H.match(/Version\/(\d+)/);W=$&&Y?parseInt(Y[1],10):-1,Z=H.indexOf("Firefox")>-1,K=Z?H.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||$&&W<17||Z&&K<98)this.textureLoader=new E$(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new q$(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new m1(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let $=this,W=this.json,Z=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(K){return K._markDefs&&K._markDefs()}),Promise.all(this._invokeAll(function(K){return K.beforeRoot&&K.beforeRoot()})).then(function(){return Promise.all([$.getDependencies("scene"),$.getDependencies("animation"),$.getDependencies("camera")])}).then(function(K){let H={scene:K[0][W.scene||0],scenes:K[0],animations:K[1],cameras:K[2],asset:W.asset,parser:$,userData:{}};return HJ(Z,H,W),f6(H,W),Promise.all($._invokeAll(function(Y){return Y.afterRoot&&Y.afterRoot(H)})).then(function(){for(let Y of H.scenes)Y.updateMatrixWorld();J(H)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],$=this.json.meshes||[];for(let W=0,Z=Q.length;W<Z;W++){let K=Q[W].joints;for(let H=0,Y=K.length;H<Y;H++)J[K[H]].isBone=!0}for(let W=0,Z=J.length;W<Z;W++){let K=J[W];if(K.mesh!==void 0){if(this._addNodeRef(this.meshCache,K.mesh),K.skin!==void 0)$[K.mesh].isSkinnedMesh=!0}if(K.camera!==void 0)this._addNodeRef(this.cameraCache,K.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,$){if(J.refs[Q]<=1)return $;let W=$.clone(),Z=(K,H)=>{let Y=this.associations.get(K);if(Y!=null)this.associations.set(H,Y);for(let[X,U]of K.children.entries())Z(U,H.children[X])};return Z($,W),W.name+="_instance_"+J.uses[Q]++,W}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let $=0;$<Q.length;$++){let W=J(Q[$]);if(W)return W}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let $=[];for(let W=0;W<Q.length;W++){let Z=J(Q[W]);if(Z)$.push(Z)}return $}getDependency(J,Q){let $=J+":"+Q,W=this.cache.get($);if(!W){switch(J){case"scene":W=this.loadScene(Q);break;case"node":W=this._invokeOne(function(Z){return Z.loadNode&&Z.loadNode(Q)});break;case"mesh":W=this._invokeOne(function(Z){return Z.loadMesh&&Z.loadMesh(Q)});break;case"accessor":W=this.loadAccessor(Q);break;case"bufferView":W=this._invokeOne(function(Z){return Z.loadBufferView&&Z.loadBufferView(Q)});break;case"buffer":W=this.loadBuffer(Q);break;case"material":W=this._invokeOne(function(Z){return Z.loadMaterial&&Z.loadMaterial(Q)});break;case"texture":W=this._invokeOne(function(Z){return Z.loadTexture&&Z.loadTexture(Q)});break;case"skin":W=this.loadSkin(Q);break;case"animation":W=this._invokeOne(function(Z){return Z.loadAnimation&&Z.loadAnimation(Q)});break;case"camera":W=this.loadCamera(Q);break;default:if(W=this._invokeOne(function(Z){return Z!=this&&Z.getDependency&&Z.getDependency(J,Q)}),!W)throw Error("Unknown type: "+J);break}this.cache.add($,W)}return W}getDependencies(J){let Q=this.cache.get(J);if(!Q){let $=this,W=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all(W.map(function(Z,K){return $.getDependency(J,K)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],$=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[Z7.KHR_BINARY_GLTF].body);let W=this.options;return new Promise(function(Z,K){$.load(_9.resolveURL(Q.uri,W.path),Z,void 0,function(){K(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function($){let W=Q.byteLength||0,Z=Q.byteOffset||0;return $.slice(Z,Z+W)})}loadAccessor(J){let Q=this,$=this.json,W=this.json.accessors[J];if(W.bufferView===void 0&&W.sparse===void 0){let K=RK[W.type],H=W1[W.componentType],Y=W.normalized===!0,X=new H(W.count*K);return Promise.resolve(new Y8(X,K,Y))}let Z=[];if(W.bufferView!==void 0)Z.push(this.getDependency("bufferView",W.bufferView));else Z.push(null);if(W.sparse!==void 0)Z.push(this.getDependency("bufferView",W.sparse.indices.bufferView)),Z.push(this.getDependency("bufferView",W.sparse.values.bufferView));return Promise.all(Z).then(function(K){let H=K[0],Y=RK[W.type],X=W1[W.componentType],U=X.BYTES_PER_ELEMENT,G=U*Y,N=W.byteOffset||0,E=W.bufferView!==void 0?$.bufferViews[W.bufferView].byteStride:void 0,F=W.normalized===!0,O,M;if(E&&E!==G){let q=Math.floor(N/E),R="InterleavedBuffer:"+W.bufferView+":"+W.componentType+":"+q+":"+W.count,V=Q.cache.get(R);if(!V)O=new X(H,q*E,W.count*E/U),V=new gJ(O,E/U),Q.cache.add(R,V);M=new G9(V,Y,N%E/U,F)}else{if(H===null)O=new X(W.count*Y);else O=new X(H,N,W.count*Y);M=new Y8(O,Y,F)}if(W.sparse!==void 0){let q=RK.SCALAR,R=W1[W.sparse.indices.componentType],V=W.sparse.indices.byteOffset||0,k=W.sparse.values.byteOffset||0,D=new R(K[1],V,W.sparse.count*q),z=new X(K[2],k,W.sparse.count*Y);if(H!==null)M=new Y8(M.array.slice(),M.itemSize,M.normalized);M.normalized=!1;for(let A=0,L=D.length;A<L;A++){let B=D[A];if(M.setX(B,z[A*Y]),Y>=2)M.setY(B,z[A*Y+1]);if(Y>=3)M.setZ(B,z[A*Y+2]);if(Y>=4)M.setW(B,z[A*Y+3]);if(Y>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=F}return M})}loadTexture(J){let Q=this.json,$=this.options,Z=Q.textures[J].source,K=Q.images[Z],H=this.textureLoader;if(K.uri){let Y=$.manager.getHandler(K.uri);if(Y!==null)H=Y}return this.loadTextureImage(J,Z,H)}loadTextureImage(J,Q,$){let W=this,Z=this.json,K=Z.textures[J],H=Z.images[Q],Y=(H.uri||H.bufferView)+":"+K.sampler;if(this.textureCache[Y])return this.textureCache[Y];let X=this.loadImageSource(Q,$).then(function(U){if(U.flipY=!1,U.name=K.name||H.name||"",U.name===""&&typeof H.uri==="string"&&H.uri.startsWith("data:image/")===!1)U.name=H.uri;let N=(Z.samplers||{})[K.sampler]||{};return U.magFilter=eY[N.magFilter]||V8,U.minFilter=eY[N.minFilter]||O6,U.wrapS=JX[N.wrapS]||c6,U.wrapT=JX[N.wrapT]||c6,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==F6&&U.minFilter!==V8,W.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[Y]=X,X}loadImageSource(J,Q){let $=this,W=this.json,Z=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((N)=>N.clone());let K=W.images[J],H=self.URL||self.webkitURL,Y=K.uri||"",X=!1,U;if(Q.isKTX2Loader===!0&&K.bufferView!==void 0)U=$.getDependency("bufferView",K.bufferView).then(function(N){return new Promise(function(E,F){Q.parse(N,E,F)})});else{if(K.bufferView!==void 0)Y=$.getDependency("bufferView",K.bufferView).then(function(N){X=!0;let E=new Blob([N],{type:K.mimeType});return Y=H.createObjectURL(E),Y});else if(K.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");U=Promise.resolve(Y).then(function(N){return new Promise(function(E,F){let O=E;if(Q.isImageBitmapLoader===!0)O=function(M){let q=new v7(M);q.needsUpdate=!0,E(q)};Q.load(_9.resolveURL(N,Z.path),O,void 0,F)})})}let G=U.then(function(N){if(X===!0)H.revokeObjectURL(Y);return f6(N,K),N.userData.mimeType=K.mimeType||Nq(K.uri),N}).catch(function(N){throw console.error("THREE.GLTFLoader: Couldn't load texture",Y),N});return this.sourceCache[J]=G,G}assignTexture(J,Q,$,W){let Z=this;return this.getDependency("texture",$.index).then(function(K){if(!K)return null;if($.texCoord!==void 0&&$.texCoord>0)K=K.clone(),K.channel=$.texCoord;if(Z.extensions[Z7.KHR_TEXTURE_TRANSFORM]){let H=$.extensions!==void 0?$.extensions[Z7.KHR_TEXTURE_TRANSFORM]:void 0;if(H){let Y=Z.associations.get(K);K=Z.extensions[Z7.KHR_TEXTURE_TRANSFORM].extendTexture(K,H),Z.associations.set(K,Y)}}if(W!==void 0)K.colorSpace=W;return J[Q]=K,K})}assignFinalMaterial(J){let{geometry:Q,material:$}=J,W=Q.attributes.tangent===void 0,Z=Q.attributes.color!==void 0,K=Q.attributes.normal===void 0;if(J.isPoints){let H="PointsMaterial:"+$.uuid,Y=this.cache.get(H);if(!Y)Y=new f1,x8.prototype.copy.call(Y,$),Y.color.copy($.color),Y.map=$.map,Y.sizeAttenuation=!1,this.cache.add(H,Y);$=Y}else if(J.isLine){let H="LineBasicMaterial:"+$.uuid,Y=this.cache.get(H);if(!Y)Y=new y1,x8.prototype.copy.call(Y,$),Y.color.copy($.color),Y.map=$.map,this.cache.add(H,Y);$=Y}if(W||Z||K){let H="ClonedMaterial:"+$.uuid+":";if(W)H+="derivative-tangents:";if(Z)H+="vertex-colors:";if(K)H+="flat-shading:";let Y=this.cache.get(H);if(!Y){if(Y=$.clone(),Z)Y.vertexColors=!0;if(K)Y.flatShading=!0;if(W){if(Y.normalScale)Y.normalScale.y*=-1;if(Y.clearcoatNormalScale)Y.clearcoatNormalScale.y*=-1}this.cache.add(H,Y),this.associations.set(Y,this.associations.get($))}$=Y}J.material=$}getMaterialType(){return I6}loadMaterial(J){let Q=this,$=this.json,W=this.extensions,Z=$.materials[J],K,H={},Y=Z.extensions||{},X=[];if(Y[Z7.KHR_MATERIALS_UNLIT]){let G=W[Z7.KHR_MATERIALS_UNLIT];K=G.getMaterialType(),X.push(G.extendParams(H,Z,Q))}else{let G=Z.pbrMetallicRoughness||{};if(H.color=new g0(1,1,1),H.opacity=1,Array.isArray(G.baseColorFactor)){let N=G.baseColorFactor;H.color.setRGB(N[0],N[1],N[2],n8),H.opacity=N[3]}if(G.baseColorTexture!==void 0)X.push(Q.assignTexture(H,"map",G.baseColorTexture,D8));if(H.metalness=G.metallicFactor!==void 0?G.metallicFactor:1,H.roughness=G.roughnessFactor!==void 0?G.roughnessFactor:1,G.metallicRoughnessTexture!==void 0)X.push(Q.assignTexture(H,"metalnessMap",G.metallicRoughnessTexture)),X.push(Q.assignTexture(H,"roughnessMap",G.metallicRoughnessTexture));K=this._invokeOne(function(N){return N.getMaterialType&&N.getMaterialType(J)}),X.push(Promise.all(this._invokeAll(function(N){return N.extendMaterialParams&&N.extendMaterialParams(J,H)})))}if(Z.doubleSided===!0)H.side=h7;let U=Z.alphaMode||MK.OPAQUE;if(U===MK.BLEND)H.transparent=!0,H.depthWrite=!1;else if(H.transparent=!1,U===MK.MASK)H.alphaTest=Z.alphaCutoff!==void 0?Z.alphaCutoff:0.5;if(Z.normalTexture!==void 0&&K!==P8){if(X.push(Q.assignTexture(H,"normalMap",Z.normalTexture)),H.normalScale=new C0(1,1),Z.normalTexture.scale!==void 0){let G=Z.normalTexture.scale;H.normalScale.set(G,G)}}if(Z.occlusionTexture!==void 0&&K!==P8){if(X.push(Q.assignTexture(H,"aoMap",Z.occlusionTexture)),Z.occlusionTexture.strength!==void 0)H.aoMapIntensity=Z.occlusionTexture.strength}if(Z.emissiveFactor!==void 0&&K!==P8){let G=Z.emissiveFactor;H.emissive=new g0().setRGB(G[0],G[1],G[2],n8)}if(Z.emissiveTexture!==void 0&&K!==P8)X.push(Q.assignTexture(H,"emissiveMap",Z.emissiveTexture,D8));return Promise.all(X).then(function(){let G=new K(H);if(Z.name)G.name=Z.name;if(f6(G,Z),Q.associations.set(G,{materials:J}),Z.extensions)HJ(W,G,Z);return G})}createUniqueName(J){let Q=O7.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,$=this.extensions,W=this.primitiveCache;function Z(H){return $[Z7.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(H,Q).then(function(Y){return QX(Y,H,Q)})}let K=[];for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=Eq(X),G=W[U];if(G)K.push(G.promise);else{let N;if(X.extensions&&X.extensions[Z7.KHR_DRACO_MESH_COMPRESSION])N=Z(X);else N=QX(new x7,X,Q);if(X.mode===K6.TRIANGLE_STRIP)N=N.then((E)=>KK(E,A1));else if(X.mode===K6.TRIANGLE_FAN)N=N.then((E)=>KK(E,bJ));W[U]={primitive:X,promise:N},K.push(N)}}return Promise.all(K)}loadMesh(J){let Q=this,$=this.json,W=this.extensions,Z=$.meshes[J],K=Z.primitives,H=[];for(let Y=0,X=K.length;Y<X;Y++){let U=K[Y].material===void 0?Xq(this.cache):this.getDependency("material",K[Y].material);H.push(U)}return H.push(Q.loadGeometries(K)),Promise.all(H).then(async function(Y){let X=Y.slice(0,Y.length-1),U=Y[Y.length-1],G=[];for(let E=0,F=U.length;E<F;E++){let O=U[E],M=K[E],q,R=X[E];if(M.mode===K6.TRIANGLES||M.mode===K6.TRIANGLE_STRIP||M.mode===K6.TRIANGLE_FAN||M.mode===void 0){let V=Z.isSkinnedMesh===!0,k=O.hasAttribute("skinIndex")&&O.hasAttribute("skinWeight");if(V&&k===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(q=V&&k?new eQ(O,R):new W8(O,R),q.isSkinnedMesh===!0)q.normalizeSkinWeights()}else if(M.mode===K6.LINES)q=new Q$(O,R);else if(M.mode===K6.LINE_STRIP)q=new lJ(O,R);else if(M.mode===K6.LINE_LOOP)q=new $$(O,R);else if(M.mode===K6.POINTS)q=new W$(O,R);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);if(Object.keys(q.geometry.morphAttributes).length>0)Gq(q,Z);if(q.name=Q.createUniqueName(Z.name||"mesh_"+J),f6(q,Z),M.extensions)HJ(W,q,M);Q.assignFinalMaterial(q),G.push(q)}for(let E=0,F=G.length;E<F;E++)Q.associations.set(G[E],{meshes:J,primitives:E});if(G.length===1){if(Z.extensions)HJ(W,G[0],Z);return G[0]}let N=new I8;if(Z.extensions)HJ(W,N,Z);Q.associations.set(N,{meshes:J});for(let E=0,F=G.length;E<F;E++)N.add(G[E]);return N})}loadCamera(J){let Q,$=this.json.cameras[J],W=$[$.type];if(!W){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if($.type==="perspective")Q=new d7(A6.radToDeg(W.yfov),W.aspectRatio||1,W.znear||1,W.zfar||2000000);else if($.type==="orthographic")Q=new nJ(-W.xmag,W.xmag,W.ymag,-W.ymag,W.znear,W.zfar);if($.name)Q.name=this.createUniqueName($.name);return f6(Q,$),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],$=[];for(let W=0,Z=Q.joints.length;W<Z;W++)$.push(this._loadNodeShallow(Q.joints[W]));if(Q.inverseBindMatrices!==void 0)$.push(this.getDependency("accessor",Q.inverseBindMatrices));else $.push(null);return Promise.all($).then(function(W){let Z=W.pop(),K=W,H=[],Y=[];for(let X=0,U=K.length;X<U;X++){let G=K[X];if(G){H.push(G);let N=new s0;if(Z!==null)N.fromArray(Z.array,X*16);Y.push(N)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[X])}return new v1(H,Y)})}loadAnimation(J){let Q=this.json,$=this,W=Q.animations[J],Z=W.name?W.name:"animation_"+J,K=[],H=[],Y=[],X=[],U=[];for(let G=0,N=W.channels.length;G<N;G++){let E=W.channels[G],F=W.samplers[E.sampler],O=E.target,M=O.node,q=W.parameters!==void 0?W.parameters[F.input]:F.input,R=W.parameters!==void 0?W.parameters[F.output]:F.output;if(O.node===void 0)continue;K.push(this.getDependency("node",M)),H.push(this.getDependency("accessor",q)),Y.push(this.getDependency("accessor",R)),X.push(F),U.push(O)}return Promise.all([Promise.all(K),Promise.all(H),Promise.all(Y),Promise.all(X),Promise.all(U)]).then(function(G){let N=G[0],E=G[1],F=G[2],O=G[3],M=G[4],q=[];for(let V=0,k=N.length;V<k;V++){let D=N[V],z=E[V],A=F[V],L=O[V],B=M[V];if(D===void 0)continue;if(D.updateMatrix)D.updateMatrix();let T=$._createAnimationTracks(D,z,A,L,B);if(T)for(let f=0;f<T.length;f++)q.push(T[f])}let R=new wJ(Z,void 0,q);return f6(R,W),R})}createNodeMesh(J){let Q=this.json,$=this,W=Q.nodes[J];if(W.mesh===void 0)return null;return $.getDependency("mesh",W.mesh).then(function(Z){let K=$._getNodeRef($.meshCache,W.mesh,Z);if(W.weights!==void 0)K.traverse(function(H){if(!H.isMesh)return;for(let Y=0,X=W.weights.length;Y<X;Y++)H.morphTargetInfluences[Y]=W.weights[Y]});return K})}loadNode(J){let Q=this.json,$=this,W=Q.nodes[J],Z=$._loadNodeShallow(J),K=[],H=W.children||[];for(let X=0,U=H.length;X<U;X++)K.push($.getDependency("node",H[X]));let Y=W.skin===void 0?Promise.resolve(null):$.getDependency("skin",W.skin);return Promise.all([Z,Promise.all(K),Y]).then(function(X){let U=X[0],G=X[1],N=X[2];if(N!==null)U.traverse(function(E){if(!E.isSkinnedMesh)return;E.bind(N,Fq)});for(let E=0,F=G.length;E<F;E++)U.add(G[E]);if(U.userData.pivot!==void 0&&G.length>0){let E=U.userData.pivot,F=G[0];U.pivot=new P().fromArray(E),U.position.x-=E[0],U.position.y-=E[1],U.position.z-=E[2],F.position.set(0,0,0),delete U.userData.pivot}return U})}_loadNodeShallow(J){let Q=this.json,$=this.extensions,W=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let Z=Q.nodes[J],K=Z.name?W.createUniqueName(Z.name):"",H=[],Y=W._invokeOne(function(X){return X.createNodeMesh&&X.createNodeMesh(J)});if(Y)H.push(Y);if(Z.camera!==void 0)H.push(W.getDependency("camera",Z.camera).then(function(X){return W._getNodeRef(W.cameraCache,Z.camera,X)}));return W._invokeAll(function(X){return X.createNodeAttachment&&X.createNodeAttachment(J)}).forEach(function(X){H.push(X)}),this.nodeCache[J]=Promise.all(H).then(function(X){let U;if(Z.isBone===!0)U=new S1;else if(X.length>1)U=new I8;else if(X.length===1)U=X[0];else U=new R7;if(U!==X[0])for(let G=0,N=X.length;G<N;G++)U.add(X[G]);if(Z.name)U.userData.name=Z.name,U.name=K;if(f6(U,Z),Z.extensions)HJ($,U,Z);if(Z.matrix!==void 0){let G=new s0;G.fromArray(Z.matrix),U.applyMatrix4(G)}else{if(Z.translation!==void 0)U.position.fromArray(Z.translation);if(Z.rotation!==void 0)U.quaternion.fromArray(Z.rotation);if(Z.scale!==void 0)U.scale.fromArray(Z.scale)}if(!W.associations.has(U))W.associations.set(U,{});else if(Z.mesh!==void 0&&W.meshCache.refs[Z.mesh]>1){let G=W.associations.get(U);W.associations.set(U,{...G})}return W.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,$=this.json.scenes[J],W=this,Z=new I8;if($.name)Z.name=W.createUniqueName($.name);if(f6(Z,$),$.extensions)HJ(Q,Z,$);let K=$.nodes||[],H=[];for(let Y=0,X=K.length;Y<X;Y++)H.push(W.getDependency("node",K[Y]));return Promise.all(H).then(function(Y){for(let U=0,G=Y.length;U<G;U++){let N=Y[U];if(N.parent!==null)Z.add(aY(N));else Z.add(N)}let X=(U)=>{let G=new Map;for(let[N,E]of W.associations)if(N instanceof x8||N instanceof v7)G.set(N,E);return U.traverse((N)=>{let E=W.associations.get(N);if(E!=null)G.set(N,E)}),G};return W.associations=X(Z),Z})}_createAnimationTracks(J,Q,$,W,Z){let K=[],H=J.name?J.name:J.uuid,Y=[];function X(E){if(E.morphTargetInfluences)Y.push(E.name?E.name:E.uuid)}if(P9[Z.path]===P9.weights){if(X(J),J.isGroup)J.children.forEach(X)}else Y.push(H);let U;switch(P9[Z.path]){case P9.weights:U=V9;break;case P9.rotation:U=D9;break;case P9.translation:case P9.scale:U=a9;break;default:switch($.itemSize){case 1:U=V9;break;case 2:case 3:default:U=a9;break}break}let G=W.interpolation!==void 0?Yq[W.interpolation]:cQ,N=this._getArrayFromAccessor($);for(let E=0,F=Y.length;E<F;E++){let O=new U(Y[E]+"."+P9[Z.path],Q.array,N,G);if(W.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(O);K.push(O)}return K}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let $=BK(Q.constructor),W=new Float32Array(Q.length);for(let Z=0,K=Q.length;Z<K;Z++)W[Z]=Q[Z]*$;Q=W}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function($){return new(this instanceof D9?zX:CK)(this.times,this.values,this.getValueSize()/3,$)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Oq(J,Q,$){let W=Q.attributes,Z=new h8;if(W.POSITION!==void 0){let Y=$.json.accessors[W.POSITION],X=Y.min,U=Y.max;if(X!==void 0&&U!==void 0){if(Z.set(new P(X[0],X[1],X[2]),new P(U[0],U[1],U[2])),Y.normalized){let G=BK(W1[Y.componentType]);Z.min.multiplyScalar(G),Z.max.multiplyScalar(G)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let K=Q.targets;if(K!==void 0){let Y=new P,X=new P;for(let U=0,G=K.length;U<G;U++){let N=K[U];if(N.POSITION!==void 0){let E=$.json.accessors[N.POSITION],F=E.min,O=E.max;if(F!==void 0&&O!==void 0){if(X.setX(Math.max(Math.abs(F[0]),Math.abs(O[0]))),X.setY(Math.max(Math.abs(F[1]),Math.abs(O[1]))),X.setZ(Math.max(Math.abs(F[2]),Math.abs(O[2]))),E.normalized){let M=BK(W1[E.componentType]);X.multiplyScalar(M)}Y.max(X)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}Z.expandByVector(Y)}J.boundingBox=Z;let H=new s8;Z.getCenter(H.center),H.radius=Z.min.distanceTo(Z.max)/2,J.boundingSphere=H}function QX(J,Q,$){let W=Q.attributes,Z=[];function K(H,Y){return $.getDependency("accessor",H).then(function(X){J.setAttribute(Y,X)})}for(let H in W){let Y=DK[H]||H.toLowerCase();if(Y in J.attributes)continue;Z.push(K(W[H],Y))}if(Q.indices!==void 0&&!J.index){let H=$.getDependency("accessor",Q.indices).then(function(Y){J.setIndex(Y)});Z.push(H)}if($7.workingColorSpace!==n8&&"COLOR_0"in W)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$7.workingColorSpace}" not supported.`);return f6(J,Q),Oq(J,Q,$),Promise.all(Z).then(function(){return Q.targets!==void 0?Uq(J,Q.targets,$):J})}class kK{constructor({assets:J={},width:Q=360,height:$=480}={}){if(this.canvas=document.createElement("canvas"),this.canvas.width=Q,this.canvas.height=$,this.gl=this.canvas.getContext("webgl",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),!this.gl)throw Error("WebGL unavailable for facial animation");this.assets=J,this.active=null,this.last=null,this.blinkAt=1.5,this.blinkStart=-100,this.values={brow:0,smile:0,mouth:0,tongue:0,grimace:0,gx:0,gy:0},this.ready=this.initialize()}async initialize(){let J=this.gl,Q="attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}",$=`precision highp float;varying vec2 uv;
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
    }`)),J.linkProgram(Z),!J.getProgramParameter(Z,J.LINK_STATUS))throw Error(J.getProgramInfoLog(Z));J.useProgram(Z),this.program=Z;let K=J.createBuffer();J.bindBuffer(J.ARRAY_BUFFER,K),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),J.STATIC_DRAW);let H=J.getAttribLocation(Z,"a");J.enableVertexAttribArray(H),J.vertexAttribPointer(H,2,J.FLOAT,!1,0,0),this.u={};for(let X of["gaze","blink","wink","lipbite","brow","smile","mouth","tongue","grimace"])this.u[X]=J.getUniformLocation(Z,X);return await Promise.all([["neutral","neutral"],["blink","closed"],["curious","curious"],["open","openMouth"],["tongue","tongueFace"],["sour","sourFace"]].map(async([X,U],G)=>{let N=new Image;N.src=this.assets[X]??`spatial/faces/${X}.png`,await N.decode();let E=J.createTexture();J.activeTexture(J.TEXTURE0+G),J.bindTexture(J.TEXTURE_2D,E),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MAG_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE),J.texImage2D(J.TEXTURE_2D,0,J.RGBA,J.RGBA,J.UNSIGNED_BYTE,N),J.uniform1i(J.getUniformLocation(Z,U),G)})),this.loaded=!0,this}express(J,Q,$=3){this.active={name:J,start:Q,duration:$}}step({time:J=0,emotion:Q=null,pointer:$=[0,0],paused:W=!1,reduced:Z=!1,force:K=null,sleeping:H=!1}={}){if(!this.loaded)return;if(Q!==this.lastEmotion)if(this.lastEmotion=Q,Q)this.express(Q,J,4);else this.active=null;let Y=K??this.active;if(Y&&J-Y.start>Y.duration){if(!K)this.active=null;Y=null}let X=this.last===null?0.03333333333333333:Math.max(0,Math.min(0.06,J-this.last));this.last=J;let U=Y?Math.max(0,J-Y.start):0,G=Y?.name??"rest",N=Y?.duration??1/0,E=(D)=>{return D=Math.max(0,Math.min(1,D)),D*D*(3-2*D)},F=Y?E(U/0.17)*E((N-U)/0.23):0,O={brow:0,smile:0,mouth:0,tongue:0,grimace:0};if(["curious","unsure","thinking","think","connecting"].includes(G))O.brow=G==="curious"?1:0.45;if(["amused","happy","acknowledging","smile"].includes(G))O.smile=1;if(["warm","welcome"].includes(G))O.smile=0.55,O.brow=0.08;if(G==="lipbite")O.mouth=0.035,O.grimace=0.06;if(G==="squint")O.brow=0.3;if(G==="smirk")O.smile=0.65,O.brow=0.8;if(G==="wink")O.smile=0.6,O.brow=0.3;if(G==="focused")O.brow=0.15;if(G==="pondering")O.brow=0.42,O.mouth=0.08;if(G==="relieved")O.smile=0.36,O.brow=0.1;if(G==="skeptical")O.brow=0.72,O.smile=0.08;if(G==="startled")O.brow=0.32,O.mouth=0.55;if(G==="yawn")O.mouth=0.75;if(G==="laugh")O.smile=0.85,O.mouth=0.25+0.18*Math.pow(Math.sin(U*7),2);if(["attention","listening","inviting"].includes(G))O.brow=0.15,O.smile=0.15;if(G==="parted")O.mouth=0.38;if(G==="open")O.mouth=1;if(["speech","conversation","talking"].includes(G)){let D=[0.08,0.38,0.8,0.17,0.6,0.12,0.28,0.9,0.3,0.06,0.64,0.2],z=U*6%D.length,A=Math.floor(z),L=E(z-A);O.mouth=D[A]*(1-L)+D[(A+1)%D.length]*L}if(G==="tonguetip")O.tongue=0.38;if(G==="tongue")O.tongue=1;if(["sour","annoyed"].includes(G))O.grimace=1;if(G==="disagree")O.brow=0.32,O.grimace=0.3;let M=W?0:1-Math.exp(-X*17);for(let D of["brow","smile","mouth","tongue","grimace"])this.values[D]+=(O[D]*F-this.values[D])*M;if(this.values.gx+=(Math.max(-1,Math.min(1,$[0]??0))*4.5-this.values.gx)*M,this.values.gy+=(Math.max(-1,Math.min(1,$[1]??0))*2.8-this.values.gy)*M,J>=this.blinkAt)this.blinkStart=J,this.blinkAt=J+3.1+Math.random()*4;let q=(J-this.blinkStart)/0.27,R=q<0||q>1?0:q<0.35?E(q/0.35):1-E((q-0.35)/0.65),V=this.gl;V.useProgram(this.program),V.viewport(0,0,this.canvas.width,this.canvas.height),V.uniform2f(this.u.gaze,this.values.gx,this.values.gy);let k=["relieved","softblink"].includes(G)?Math.sin(Math.min(1,U/1.1)*Math.PI)*0.8:G==="yawn"?F*0.65:G==="drowsy"?F*0.45:G==="squint"?F*0.35:0;if(V.uniform1f(this.u.blink,H?1:Z?0:Math.max(k,R)),this.u.wink!==void 0)V.uniform1f(this.u.wink,G==="wink"?Math.sin(Math.min(1,U/0.8)*Math.PI)*F:0);for(let D of["brow","smile","mouth","tongue","grimace"])V.uniform1f(this.u[D],this.values[D]);if(this.u.lipbite!==void 0)V.uniform1f(this.u.lipbite,G==="lipbite"?F:0);return V.drawArrays(V.TRIANGLE_STRIP,0,4),this.state={name:G,blink:R,...this.values},this.state}}async function IX(){this.faceTexture=new mJ(this.face.canvas),this.faceTexture.flipY=!1,this.faceTexture.colorSpace=D8;let J=new Image;J.src=this.face.assets.neutral,await J.decode(),this.referenceTexture=new v7(J),this.referenceTexture.flipY=!1,this.referenceTexture.colorSpace=D8,this.referenceTexture.needsUpdate=!0;let Q=0;if(this.model.traverse(($)=>{if($.isBone&&$.name==="head")this.head=$,this.restHeadWorld=$.getWorldQuaternion(new U7);if(!$.isMesh)return;if(!$.geometry.attributes._eira_face)return;Q++;let W=(Z)=>{let K=Z.clone();return K.metalness=0,K.roughness=Math.max(0.65,K.roughness),K.envMapIntensity=0.25,K.onBeforeCompile=(H)=>{H.uniforms.eiraFace={value:this.faceTexture},H.uniforms.eiraReference={value:this.referenceTexture},H.vertexShader=`attribute vec3 _eira_face;varying vec3 vEiraFace;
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
            #include <opaque_fragment>`)},K.customProgramCacheKey=()=>"eira-spatial-face-v1",K};$.material=Array.isArray($.material)?$.material.map(W):W($.material)}),!Q)throw Error("Model missing _EIRA_FACE projection")}var TX={pose:{upperarm_l:[0.2114255001850192,0.7620688384876992,-0.5226590052688141,-0.318398969607461],lowerarm_l:[-0.07539982183036434,-0.019623061846027967,0.09424476552146502,0.9924957066810628],hand_l:[-0.0006732841766279168,0.9728170470707495,-0.010576561357377404,0.23133238397968792],upperarm_r:[0.22137478477390127,-0.7706579523231671,0.5013108140330232,-0.3252183883558635],lowerarm_r:[-0.05945374829941896,0.013706001017095293,-0.08094615999760413,0.9948492947169485],hand_r:[0.016265353941873877,0.973730639400928,-0.00038624826761734956,-0.2271209509213189]},report:{l:{elbowOutBefore:0.031354182104147074,elbowOutAfter:0.008029615070803464,elbowDepthBefore:0.02802888508476637,elbowDepthAfter:-0.00746347327699522,wristError:0.000000006813236842161757},r:{elbowOutBefore:0.03748205479229702,elbowOutAfter:0.011569974060496716,elbowDepthBefore:0.02988936516898883,elbowDepthAfter:-0.004673079541604388,wristError:0.000000019069812531547328}}};var f$=A6.clamp;class zK{constructor(){this.root=new I8,this.rig=new I8,this.root.add(this.rig),this.clock=0,this.look=new C0}async load(J){let Q=Uint8Array.fromBase64?Uint8Array.fromBase64(J.glb):Uint8Array.from(atob(J.glb),(G)=>G.charCodeAt(0)),$=new Blob([Q]).stream().pipeThrough(new DecompressionStream("gzip")),W=new Response($).arrayBuffer().then((G)=>new _K().parseAsync(G,""));this.face=new kK({assets:J});let[Z]=await Promise.all([W,this.face.ready]);this.model=Z.scene,this.rig.add(this.model);let K={};this.model.traverse((G)=>{if(G.isBone)K[G.name]=G;if(G.isSkinnedMesh)G.frustumCulled=!1,G.skeleton.pose(),G.castShadow=!0,G.material.color.multiply(new g0(0.88,0.96,1.11))}),this.model.updateMatrixWorld(!0);let H=new h8().setFromObject(this.model),Y=H.getCenter(new P),X=2/(H.max.y-H.min.y);this.rig.scale.setScalar(X),this.rig.position.set(-Y.x*X,-H.min.y*X,-Y.z*X),this.model.updateWorldMatrix(!0,!0),this.mixer=new R$(this.model),this.clips=new Map(Z.animations.map((G)=>[G.name.replace(/^Desktop_/,""),G]));let U=this.clips.get("CalmIdle");for(let[G,N]of Object.entries(TX.pose)){let E=U.tracks.find((F)=>F.name===G+".quaternion");if(E)for(let F=0;F<E.values.length;F+=4)E.values.set(N,F)}await IX.call(this),this.fingers=Object.values(K).filter((G)=>/^(thumb|index|middle|ring|pinky)_/.test(G.name)).map((G)=>[G,G.quaternion.clone()]),this.bones=K,this.arms=["upperarm_l","upperarm_r","lowerarm_l","lowerarm_r"].map((G)=>({bone:K[G],base:K[G].quaternion.clone()})),this.neck=K.neck_01,this.spine=K.spine_03,this.headBase=this.head.quaternion.clone(),this.spineBase=this.spine.quaternion.clone(),this.ready=!0,this.play("CalmIdle")}play(J){if(!this.ready||this.active===J)return;let Q=this.mixer.clipAction(this.clips.get(J)).reset().setEffectiveWeight(1).play();if(this.action){let $=J==="Walking"||J==="Running"?0.133:0.234;this.action.fadeOut($),Q.fadeIn($)}this.action=Q,this.active=J}say(J="warm",Q=3,$=!0){if(!this.ready)return;this.talkUntil=$?this.clock+Math.min(Q*0.64,3.13):0,this.face.express(J,this.clock,Q),this.nod=this.clock}step(J,Q,$,W){if(!this.ready)return;this.clock+=J;let Z=this.clock,K=this.talkUntil>Z,H=Q==="run"?"Running":Q==="jump"?"Arm_Stretch":Q==="kneel"?"Floor_Kneel":Q==="sit"?K?"Sitting_Talking":"Sitting_Idle":Q==="walk"?"Walking":Q==="watch"?"Look_Around":Z-this.nod<1.6&&Q!=="talk"?"Agree_Gesture":Q==="talk"?"CalmIdle":"CalmIdle";this.play(H),this.arms.forEach((G)=>G.bone.quaternion.copy(G.base)),this.head.quaternion.copy(this.headBase),this.spine.quaternion.copy(this.spineBase);let Y=Q==="walk"?f$((this.stride||1.56)/1.56,0.075,1.8):Q==="run"?f$(this.stride/3.45,0.75,1.32):Q==="jump"?0.74:1;this.action.setEffectiveTimeScale(Y),this.mixer.update(J),this.arms.forEach((G)=>G.base.copy(G.bone.quaternion)),this.headBase.copy(this.head.quaternion),this.spineBase.copy(this.spine.quaternion);for(let[G,N]of this.fingers)G.quaternion.copy(N);this.look.lerp(new C0(f$($,-1,1),f$(W,-1,1)),1-Math.exp(-J*5));let{x:X,y:U}=this.look;if(this.head.quaternion.multiply(new U7().setFromEuler(new X8(U*0.14,X*0.25,Math.sin(Z*1.1)*0.025))),this.spine.quaternion.multiply(new U7().setFromEuler(new X8(0.012*Math.sin(1.7*Z),0,0))),this.reach){let{target:G,side:N,weight:E}=this.reach,F=this.bones;if(this.root.updateWorldMatrix(!0,!0),!this.reach.open){for(let[O]of this.fingers)if(/^(index|middle|ring|pinky)_0[123]_r$/.test(O.name))O.rotateX(O.name.includes("_02_")?0.99:0.604)}if(qK(F["upperarm_"+N],F["lowerarm_"+N],F["hand_"+N],G,this.reach.pole||new P(N==="r"?-0.3:0.3,-1,0),E),this.reach.open){let{hand_r:O,middle_01_r:M}=F,q=O.getWorldPosition(new P).add(new P(0.01,-0.012,0.131).applyQuaternion(this.root.getWorldQuaternion(new U7)));$Q(O,M,q,0.807*E)}}if(Q==="sit"){let G=this.bones;this.root.updateWorldMatrix(!0,!0);for(let N of["r","l"]){let E=N==="r"?-1:1,F=this.root.localToWorld(new P(E*0.146,0.642,0.247));qK(G["upperarm_"+N],G["lowerarm_"+N],G["hand_"+N],F,new P(E*0.43,-1,-0.28).applyQuaternion(this.root.getWorldQuaternion(new U7)),0.985);let O=this.root.localToWorld(new P(E*0.092,0.633,0.374));$Q(G["hand_"+N],G["middle_01_"+N],O,0.881)}}if(Z-(this.faceTime||-1)>0.041666666666666664)this.face.step({time:Z,pointer:[X,U],force:K?{name:"speech",start:this.nod,duration:this.talkUntil-this.nod}:null}),this.faceTexture.needsUpdate=!0,this.faceTime=Z}}var Rq=`
 float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 b=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(b),hash(b+vec2(1.,0.)),f.x),mix(hash(b+vec2(0.,1.)),hash(b+1.),f.x),f.y);}
 float fb(vec2 p){
  mat2 rot=mat2(1.64,1.31,-1.31,1.64);
  float q=.51*n(p);p=rot*p+3.;
  q+=.26*n(p);p=rot*p+3.;
  q+=.14*n(p);p=rot*p+3.;
  q+=.076*n(p);p=rot*p+3.;
  return q;
 }
`,PX=Rq+`
 uniform float time;
 uniform float dawn;
 uniform vec3 moon;
 vec3 horizon(vec3 d){
  float h=max(.0,d.y),s=max(.0,dot(moon,d));
  vec3 c=mix(vec3(.135,.076,.228),vec3(.0019,.005,.033),smoothstep(.0,.56,h));
  c+=mix(vec3(.013,.083,.15),vec3(.002,.003,.021),smoothstep(.02,.3,h));
  c+=vec3(.186,.369,.473)*pow(s,14.)+vec3(.182,.48,.54)*pow(s,94.);
  c+=vec3(.26,.168,.111)*dawn*(.36+1.6*pow(s,4.))*(1.-smoothstep(.0,.62,h));
  vec3 day=mix(vec3(.99,.52,.245),vec3(.129,.312,.613),smoothstep(.0,.67,h));
  day+=vec3(.79,.61,.189)*pow(s,27.);
  return mix(c,day,dawn);
 }
 vec3 air(vec3 d){
  vec3 c=horizon(d);
  float s=dot(d,moon),h=max(.0,d.y);
  vec2 q=vec2(atan(d.x,-d.z),asin(d.y));q.x=abs(q.x);
  float band=d.y+.27*d.x-.43;
  float dust=fb(q*9.+fb(q*14.)*2.);
  c+=vec3(.106,.06,.182)*smoothstep(.19,.81,dust)*exp(-9.*abs(band));
  vec2 st=q*325.;float dotLight=hash(floor(st));
  c+=vec3(1.,.959,.82)*step(.948,dotLight)*pow(1.-min(1.,length(fract(st)-.5)),14.)*(.44+2.6*hash(floor(st)+.3))*(.62+.38*sin(time*.95+710.*dotLight));
  vec2 xy=vec2(dot(d,normalize(cross(moon,vec3(0.,1.,0.)))),dot(d,normalize(cross(normalize(cross(moon,vec3(0.,1.,0.))),moon))))*7.7;
  float r=length(xy)*(1.+.77*dawn);
  if(s>.98){
    float rock=fb(6.*xy+.62*fb(14.*xy))+.184*fb(xy*49.);
    vec3 surface=vec3(1.,.924,.732)*(.95-.399*smoothstep(.57,.74,rock)-.072*rock)+vec3(.063,.132,.197);
    c=mix(c,surface,(1.-smoothstep(.986,1.,r)));
  }
  float f=fb(vec2(q.x*4.+time*.008,h*14.-time*.012)+dust*.52);
  float veil=smoothstep(.4,.79,f)*(1.-smoothstep(.04,.44,h));
  c=mix(c,(vec3(.036,.079,.153)+vec3(.223,.247,.309)*pow(max(0.,s),6.))*(.74+.8*f+.37*dawn),veil*.89);
  float m=fb(vec2(q.x*6.,1.))*.156-.019;
  c=mix(c,vec3(.014,.028,.068)+.043*dawn,1.-smoothstep(m-.003,m+.006,h));
  c+=vec3(.094,.16,.23)*exp(-46.*abs(d.y));
  c+=dawn*(vec3(.98,.49,.11)*pow(max(.0,s),42.)+vec3(.53,.235,.061)*smoothstep(.03,.25,h)*(1.-smoothstep(.24,.82,h)));
  return c;
 }
`;class AK{constructor(J,Q,$){let W=this.u={time:{value:0},dawn:{value:0},moon:{value:B0(0.33,0.31,-1).normalize()},aperture:{value:0},surge:{value:0},basin:{value:0}},Z=new W8(new M6(246,28,21),new c7({uniforms:W,side:L8,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){ dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:PX+`varying vec3 dir;void main(){gl_FragColor=vec4(air(normalize(dir)),1.);
     #include <colorspace_fragment>
    }`}));Z.frustumCulled=!1,Z.renderOrder=-5,J.add(Z);let K=(H,Y,X,U,G)=>{let N=U===1?new i9(Y,180):new b7(Y*2,Y*2,G,G);N.rotateX(-J0/2);let E=N.attributes.position,F=[];for(let q=0;q<E.count;q++){let R=E.getX(q),V=E.getZ(q);F.push(0)}N.setAttribute("level",new G7(F,1));let O=new c7({uniforms:{...W,kind:{value:U}},side:h7,vertexShader:`
       uniform float time,kind,aperture,surge;
       varying vec3 pos;
       attribute float level;
       void main(){
       vec3 p=position;
       if(kind==0.)p.xz*=.084+pow(abs(p.xz/179.),vec2(2.));
       float a=.031*sin(p.x*3.+p.z*1.72+time*2.7)+.035*sin(p.z*4.-time*2.12)+.016*sin(p.z*5.+p.x*6.+time*2.22);
       if(kind==0.)p.y+=.36*sin(.64*p.x+p.z*.23+time)+.21*cos(.73*p.z+time*1.55);
       if(kind==2.)p.y+=aperture*level*1.57+.087*sin(1.82*p.z+time*1.74)*aperture;
       if(kind==3.)p.y-=.53*sin(.68*p.x+.72*p.z+time*1.59);
       if(kind==4.)p.y+=.104*sin(.77*p.x+time*1.43);
       if(kind==2.||kind==4.)p.y+=surge*exp(-.51*(p.x+8.7)*(p.x+8.7))*(4.17+.77*sin(p.z*1.77+time*2.));
       p.y+=a;
       pos=(modelMatrix*vec4(p,1.)).xyz;
       gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:PX+`
        uniform float kind,aperture,surge;
        varying vec3 pos;
        void main(){
         vec3 ray=cameraPosition-pos;float dist=length(ray);ray/=dist;
         vec2 p=pos.xz;
         if(kind==2. && length(p)>6.78)discard;
         if(kind==3. && abs(p.y)>7.1)discard;
         float a=n(p*vec2(2.69,5.6)+vec2(time*.48,-time*1.16));
         float b=n(p*vec2(5.,14.)+vec2(-time*.62,time*1.21));
         float c=n(p*vec2(11.,23.)+vec2(time*1.53,time));
         vec3 normal=normalize(cross(dFdx(pos),dFdy(pos)));
         if(dot(normal,ray)<0.)normal*=-1.;
         normal=normalize(normal+vec3(a+b-1.,0.,b+c-1.)*(.131+.071*exp(-.31*dist)));
         vec3 refl=reflect(-ray,normal);
         refl.y=abs(refl.y);
         float fresnel=pow(1.-abs(dot(ray,normal)),2.);
         vec3 base=mix(vec3(.003,.015,.065),vec3(.009,.188,.207),(.23+.35*a+.32*b)*(.74+.26*sin(p.x+p.y+time)));
         if(kind==0.)base*=.32;
         vec3 color=mix(base,horizon(refl)*.87,.21+.52*fresnel);
         float spec=pow(clamp(dot(refl,moon),.0,1.),118.);
         color+=vec3(.75,.85,.85)*(1.36*spec+.41*pow(spec,.27));
         float rings=length(p);
         float sp=cos(atan(p.y,p.x)*12.);
         if(kind==2.||kind==3.){
          float rim=exp(-2.87*abs(rings-6.57));
          float lines=sin(7.*p.x+4.*p.y+3.*a+time*1.3)+cos(p.x*3.-8.*p.y+b*4.-time);
          color+=vec3(.009,.38,.433)*(.087+.21*pow(max(0.,1.-abs(lines)),6.)+rim+.17*aperture*max(0.,pos.y));
          color+=vec3(.95,.48,.12)*pow(max(.0,sp+b*.13),14.)*.61*pow(a,2.);
         }
         if(kind==4.)color+=vec3(.018,.32,.382)*smoothstep(1.,4.6,pos.y)*(.63+b*.61);
         color=mix(color,vec3(.096,.117,.208)+vec3(.18,.101,.148)*dawn,smoothstep(37.,142.,dist));
         gl_FragColor=vec4(color,1.);
         #include <colorspace_fragment>
        }`}),M=_7(H,N,O,0,X,0);return M.castShadow=!1,M.frustumCulled=!1,M};this.sea=K(J,179,-3.82,0,158),K(Q[0],6.81,-0.036,2,99),K(Q[13],33,-0.357,4,126),K(Q[1],36,-0.584,4,102)}show(J,Q){let $=this.u,W=J===4?Q.rise:0;$.time.value=Q.time*0.69,$.dawn.value=W,$.moon.value.set(0.31-0.13*W,0.31-0.121*W,-1).normalize(),this.sea.visible=J!==10&&J!==13}}var Mq;function Lq(){return Mq??=new c7({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
      float t=length(v-.5);
      gl_FragColor=vec4(mix(vec3(.24,.51,.61),vec3(.012,.036,.097),smoothstep(.02,.59,t)),1.);
      #include <colorspace_fragment>
    }`})}function wX(J,Q){let $=new c7({uniforms:{view:{value:null},texel:{value:new C0},soft:{value:0},roundGate:{value:Q.circle?1:0}},vertexShader:`
    varying vec4 screen;
    varying vec2 coord;
    void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);screen=gl_Position;}`,fragmentShader:`
    varying vec4 screen;
    varying vec2 coord;
    uniform sampler2D view;
    uniform float soft,roundGate;
    uniform vec2 texel;
    void main(){
      vec2 uv=screen.xy/screen.w*.5+.5;
      float edge=roundGate>.5?.5-length(coord-.5):min(min(coord.x,1.-coord.x),min(coord.y,1.-coord.y));
      float a=1.-smoothstep(.0,.075,edge);
      vec2 h=texel*soft*(.82+a*.84);
      vec3 color=texture2D(view,uv).rgb*.4;
      color+=.15*(texture2D(view,uv+h).rgb+texture2D(view,uv-h).rgb
                  +texture2D(view,uv+vec2(h.x,-h.y)).rgb+texture2D(view,uv+vec2(-h.x,h.y)).rgb);
      gl_FragColor=vec4(color+a*.075*vec3(.39,.8,.86),1.);
      #include <colorspace_fragment>
    }`});if(Q.room===6)$.vertexShader=w$+$.vertexShader.replace("modelViewMatrix*vec4(position,1.)","vec4(mat3(viewMatrix)*sight(cameraPosition,(modelMatrix*vec4(position,1.)).xyz),1.)");let W=Q.circle?new i9(Q.w/2,80):new b7(Q.w,Q.h),Z=_7(J,W,$,Q.c.x,Q.c.y,Q.c.z);Z.quaternion.copy(Q.q),Z.castShadow=!1,Z.receiveShadow=!1;let K=Lq();return{mesh:Z,material:$,other:K,d:Q}}function Vq(J){let Q=G0(J),$=Y7(12813154),W=Y7(15579538);L0(Q,S6.blue,0,0,0.36,0.076,0.596,"z",0.117),L0(Q,S6.dark,0,0,0.069,0.081,0.066,"z",0.079),S0(Q,S6.brass,0,0,0.056,0.079,0.006),C7(Q,$,0,0,-0.038,0.064,0.043,0.114);for(let Z=0;Z<4;Z++){let K=Z*0.03-0.047,H=0.131-0.012*x0(Z-1),Y=G0(Q,K,0.01,-0.092);Y.rotation.y=(1.34-Z)*0.062,C7(Y,$,0,0.006,-H/2,0.017,0.022,H*0.675),C7(Y,W,0,0.022,-H,0.01,0.004,0.018)}return C7(Q,$,-0.062,0.031,-0.059,0.028,0.026,0.076).rotation.y=0.36,M7(Q)}var GV=S8(15265023),EV=S8(16756540),NV=S8(4455167);class IK{async init(J,Q,$){let W=this.renderer=new tZ({canvas:Q,antialias:!0,powerPreference:"high-performance"}),Z=this.scene=new oQ;this.cam=new d7(67,1,0.0025,350),Z.add(this.cam),this.hand=Vq(this.cam),this.hand.traverse((U)=>U.castShadow=!1),this.e=new zK,this.e.root.scale.setScalar(0.893);let K=this.e.load($);await Promise.all([document.fonts.load("italic 72px Title"),document.fonts.load("48px Title")]);let H=this.roots=Array.from({length:14},()=>G0(Z)),Y=vY();Z.environment=Y,Z.environmentIntensity=0.43,this.hemi=new N$(12573180,9600151,1.31),this.sun=new sJ(12376831,1.91),Z.add(this.hemi,this.sun,this.sun.target),W.shadowMap.enabled=!0,W.shadowMap.type=m9,W.shadowMap.autoUpdate=!1;let X=this.sun.shadow;X.mapSize.set(1280,1280),Object.assign(X.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:90}),X.camera.updateProjectionMatrix(),X.normalBias=0.019,X.bias=-0.00015,X.radius=2,this.fogs=[1192013,1132145,3162980,4270945,6832486,1654881,5318969,2443105,3289942,3425658,1274499,1132145,1393766,2311777].map((U,G)=>new P1(U,G===7?0.012:G===0?0.034:G===10?0.033:0.023)),W.localClippingEnabled=!0,this.cut=new f8(B0(0,-1,0),100),this.ocean=new AK(Z,H,J),this.buildings=sY(H,J),this.portals=Object.values(J.doors).filter((U)=>U.to).map((U)=>wX(H[U.room],U)),this.entryRays=lY(H[5]);for(let U of[J.doors.court,J.doors.hall]){let G=B0(0,0,Math.sign(U.c.z)*e6),N={...U,room:6,c:U.c.clone().add(G),depth:(E)=>U.depth(E.clone().sub(G)),transform:(E,F=!1)=>U.transform(F?E:E.sub(G),F)};this.portals.push(wX(H[6],N))}this.targets=[],this.pool=new Map,this.shade=fY(H[0],0,0,0,1.56,1.23),this.warm=P7(Z,0,1,1,16767916,2.38,3.8),this.ratio=1,this.resize(),await K,this.e.root.traverse((U)=>{if(!U.isMesh)return;for(let G of Array.isArray(U.material)?U.material:[U.material])G.clippingPlanes=[this.cut],G.clipShadows=!0}),this.curveBody=S$(this.e.root,!1),this.update(J,0.016),this.draw(J)}resize(){let J=innerWidth,Q=innerHeight;this.cam.aspect=J/Q,this.cam.fov=J<Q?79.5:67,this.cam.updateProjectionMatrix();let $=w8(devicePixelRatio,1.47,Math.sqrt(1970000/(J*Q)))*this.ratio;this.renderer.setSize(Math.round(J*$),Math.round(Q*$),!1),this.bufferSize=[this.renderer.domElement.width,this.renderer.domElement.height];for(let W of this.targets)W.dispose();this.targets.length=0,this.pool.clear()}update(J,Q){let{time:$,e:W}=J,Z=this.cam,K=this.e,H=J.room,Y=Z.aspect<1?79.5:70,X=Q6(Z.fov,Y+(H===1?10:0)+(J.flight?10:0),Q,6);if(x0(Z.fov-X)>0.002)Z.fov=X,Z.updateProjectionMatrix();let U=H===8?r1(J.u):0;Z.position.copy(J.p);let G=0.023*J.bob*d0(7.5*J.stride);if(Z.position.addScaledVector(B0(0,p0(U),d0(U)),G),Z.rotation.set(J.pitch,J.yaw,J.roll+0.003*J.bob*d0(J.stride*3.68),"YXZ"),U)Z.quaternion.premultiply(new U7().setFromAxisAngle(B0(1,0,0),U));if(H===1&&J.overhead>0.001){let M=U8.map((z)=>J.sphere.project(z)),q=M[0].clone().add(M[1]).add(M[2]).multiplyScalar(0.3333333333333333),V=(Math.max(...M.map((z)=>z.distanceTo(q)))+3.99)/(Math.tan(Z.fov*J0/360)*Math.min(1,Z.aspect)),k=M[1].clone().sub(M[0]);Z.position.lerp(q.setY(V),J.overhead);let D=new U7().setFromEuler(new X8(-J0/2,g7(-k.x,-k.z)+J0/4,0,"YXZ"));Z.quaternion.slerp(D,J.overhead)}if(H===7&&J.overhead>0.001){let M=J.overhead,q=a7(J.p,0,0),R=14.9/Math.min(1,Z.aspect),V=q.setY((R+2.6)/Math.tan(Z.fov*J0/360));Z.position.lerp(V,M),Z.quaternion.slerp(new U7().setFromEuler(new X8(-J0/2,0,0)),M)}let N=J.leave?A7(1.33,2.77,J.leave)*A7(5.5,4.24,J.leave):0;this.cut.constant=H===3?2.36-N*2.83:100;let E=this.hand;if(E.visible=!!(J.flight||H===4&&J.open&&J.rise<0.86),J.flight)E.position.set(0.298,-0.367+0.039*p0($*3),-0.527),E.rotation.set(0.25,0.32,-0.31);else{let M=J.rise*9.41;E.position.set(0.174+0.091*p0(M),-0.315+0.139*d0(M),-0.549),E.rotation.set(0.55,0.53,-0.82),E.visible=E.visible&&J.dist(0,1.26)<2.57&&J.rise<0.33}if(Z.updateMatrixWorld(),K.root.parent!==this.roots[W.room])this.roots[W.room].add(K.root,this.shade);if(K.root.position.copy(W.p),K.root.scale.setScalar(0.893*(W.scale||1)),K.root.rotation.set(W.lean,W.yaw,W.roll,"YXZ"),W.tilt)K.root.quaternion.premultiply(new U7().setFromAxisAngle(B0(1,0,0),W.tilt));if(W.twist)K.root.quaternion.premultiply(new U7().setFromAxisAngle(o1,W.twist));K.root.visible=J.dist(W.p.x,W.p.z)>0.394||x0(W.p.y-J.p.y)>2.16,K.stride=W.stride,K.reach=W.reach?{side:"r",target:W.reach,weight:1,open:!0}:null;let F=J.p.clone().sub(W.p).applyAxisAngle(C9,-W.yaw),O=W.mode==="walk"||W.mode==="run";K.step(Q,W.mode,O?0:F.x/n7(0.53,F.z),O?0:E7(-0.26*(F.y-1.6),-0.55,0.55)),this.shade.position.copy(W.p),this.shade.position.y+=0.042*p0(W.tilt),this.shade.position.z+=0.042*d0(W.tilt),this.shade.rotation.set(W.tilt-J0/2,0,W.twist||0,"ZXY"),this.shade.visible=W.mode!=="jump"&&W.mode!=="sit"&&N<0.25,this.warm.intensity=W.mode==="jump"?6.92:2.38,this.warm.position.copy(W.p).add(B0(0.41,1.74,1.08).applyQuaternion(K.root.quaternion)),this.buildings(J)}show(J,Q){if(this.roots.forEach(($,W)=>$.visible=W===J),this.warm.visible=Q.e.room===J,this.ocean.show(J,Q),this.scene.fog=this.fogs[J],J===7)this.scene.fog.density=0.012-0.01*(Q.overhead||0);if(J===1)this.scene.fog.density=0.023-0.018*(Q.overhead||0);this.hemi.intensity=[0.94,1.22,1.23,1.06,0.83+Q.rise*0.78][J]??(J===6?0.92:1.26),this.sun.intensity=J===4?0.36+2.42*Q.rise:J===3?0.67:1.55,this.sun.color.setHex(J===4?16764040:12247039)}visible(J,Q,$){let W=J.d;if(W.depth(Q.position)<-0.001)return;let Z=1,K=-1,H=1,Y=-1,X=0;for(let G of[-0.5,0.5])for(let N of[-0.5,0.5]){let E=W.c.clone().addScaledVector(W.r,W.w*G).addScaledVector(W.up,W.h*N);if(E.applyMatrix4(Q.matrixWorldInverse),E.z>=-Q.near)continue;E.applyMatrix4(Q.projectionMatrix),X++,Z=w8(Z,E.x),K=n7(K,E.x),H=w8(H,E.y),Y=n7(Y,E.y)}if(!X&&W.depth(Q.position)>Q.near)return;if(X<4)return $;let U=[n7(Z,$[0]),w8(K,$[1]),n7(H,$[2]),w8(Y,$[3])];if(U[0]<U[1]&&U[2]<U[3])return U}draw(J){let{cam:Q,renderer:$,scene:W}=this,Z=J.room,K=this.hand.visible,H=J.time>0||!J.titleTime,Y=this.portals;for(let A of Y){let L=A.d;A.mesh.position.copy(L.c),A.mesh.quaternion.copy(L.q),A.mesh.updateMatrixWorld()}let X=this.e.root,U=J.e.room,G=this.roots[U],N=X.position.clone(),E=X.quaternion.clone(),F=this.cut.clone(),O=N.clone().add(B0(0,0.92,0).applyQuaternion(E)),M=Y.map((A)=>A.d).find((A)=>A.room===U&&A.to.room!==U&&A.id!=="jet"&&A.id!=="fall"&&x0(A.depth(O))<0.64&&A.contains(O,-0.21)),q=0,R=0,V=0,k=0,D=(A)=>{this.buildings.chart(J,A);for(let{d:L,mesh:B}of Y)if(L.room===7)B.position.copy(L.c),B.quaternion.copy(L.q),B.updateMatrixWorld()},z=(A,L,B,T,f,w,g,s=J.hall,S=2)=>{let u=null;if(A===5&&x0(L.position.z)>=Z8&&B<=S){let l=Math.sign(L.position.z),t={c:B0(0,1.365,l*Z8),w:1.75,h:2.74,r:B0(1,0,0),up:C9,depth:(A0)=>x0(A0.z)-Z8},q0=this.visible({d:t},L,f);if(q0){let A0=new d7().copy(L,!1);A0.position.z=z$(L.position.z),A0.updateMatrixWorld();let j0="booth"+B;if(u=this.pool.get(j0),!u)u=new T8(...this.bufferSize,{samples:2}),u.texture.colorSpace=D8,this.pool.set(j0,u),this.targets.push(u);let k0={c:B0(0,0,l*_8),n:B0(0,0,-l),depth:(X7)=>_8-X7.z*l};z(6,A0,B,k0,q0,u,!0,s,S)}}let i=new Map,h=A===7&&B===0&&J.overhead>0.68;if(B<S&&!h)for(let l of Y){let t=l.d;if(t.room!==A||t===T||q>=10)continue;if(A===6&&T&&t.c.z*T.c.z>0)continue;if(T&&T.depth(t.c)<-0.5*Math.max(t.w,t.h))continue;let q0=A===6&&this.visible(l,L,[-1,1,-1,1])?f:this.visible(l,L,f);if(!q0)continue;let A0=B===0&&t.depth(L.position)<2.5,j0=t.to,k0=new d7().copy(L,!1),X7=s,e0=A===7&&j0.room===7;if(e0){let w7=k0.position.sub(t.c).applyQuaternion(t.q.clone().invert()),S7=t.q.clone().invert();X7=B0(-4,1.58,(j0.id==="far"?-10:10)+E7(w7.x,-1.08,1.08)),D(X7);let K8=new U7().setFromAxisAngle(C9,J0);k0.position.applyQuaternion(K8).applyQuaternion(j0.q).add(j0.c),k0.quaternion.premultiply(j0.q.clone().multiply(K8).multiply(S7))}else t.transform(k0.position),k0.quaternion.premultiply(t.rotation());k0.updateMatrixWorld();let i0=B===0||g,L7=i0?"full"+R++:"small"+V++;q++,k=Math.max(k,B+1);let t0=this.pool.get(L7);if(!t0){let w7=i0?1:0.5;t0=new T8(...this.bufferSize.map((S7)=>Math.max(1,Math.round(S7*w7))),{samples:i0?2:0}),t0.texture.colorSpace=D8,this.pool.set(L7,t0),this.targets.push(t0)}if(z(j0.room,k0,B+1,j0,q0,t0,A0,X7,A0?3:S),e0)D(s);i.set(l,t0)}if(this.show(A,J),A===6){let l=A7(_8-5,_8,x0(L.position.z));this.hemi.intensity=J6(0.92,1.26,l),this.scene.fog.color.setHex(5318969).lerp(this.fogs[5].color,l)}if(this.entryRays.visible=!!u,u)this.entryRays.material.uniforms.rays.value=u.texture;this.curveBody(A===6);for(let l of Y){if(l.d.room!==A)continue;let t=i.get(l);if(l.mesh.visible=l.d!==T&&!h,l.mesh.material=t?l.material:l.other,!t)continue;let q0=l.material.uniforms;q0.view.value=t.texture,q0.texel.value.set(1/t.width,1/t.height),q0.soft.value=A7(0.04,2.4,l.d.depth(L.position))}let Z0=M&&M.to.room===A&&s===J.hall,c=A===U,r=A===6&&U===5&&x0(N.z)>=Z8,W0=A===5&&U===6&&x0(N.z)>_8-0.58;if(X.position.copy(N),X.quaternion.copy(E),this.cut.copy(F),r||W0){this.roots[A].add(X);let l=Math.sign(N.z);if(X.position.z+=l*(r?e6:-e6),W0)this.cut.set(B0(0,0,l),-Z8)}else if(Z0)this.roots[A].add(X),M.transform(X.position),X.quaternion.premultiply(M.rotation()),this.cut.setFromNormalAndCoplanarPoint(M.to.n,M.to.c);else if(c){if(A===5&&x0(N.z)>=Z8&&x0(N.z)<Z8+0.54&&x0(N.x)<0.835)this.cut.set(B0(0,0,Math.sign(N.z)),-Z8);else if(A===7&&s!==J.hall){let l=J.companion.p;a7(s,l.x,l.z,0,X.position)}else if(M)this.cut.setFromNormalAndCoplanarPoint(M.n,M.c)}if((A===5||A===6)&&(U===5||U===6))this.warm.visible=c||r||W0,this.warm.position.copy(X.position).add(B0(0.41,1.74,1.08).applyQuaternion(X.quaternion));if(X.visible=H&&!h&&(c||Z0||r||W0)&&(B>0||X.position.distanceTo(L.position)>0.35),B===0&&c&&J.dist(J.e.p.x,J.e.p.z)<0.275&&x0(J.e.p.y-J.p.y)<2.16&&!J.overhead)X.visible=!1;this.hand.visible=!B&&K;let T0=B===0||g;if(this.sun.castShadow=T0,this.sun.target.position.copy(L.position),this.sun.position.copy(L.position).add(A===4?B0(8,9,-25):B0(13,19,-22)),T0&&(s!==J.hall||this.previousChart!==s||J.time-(this.lastShadow||-2)>0.089||this.lastRoom!==A))this.lastShadow=J.time,this.lastRoom=A,this.previousChart=s,$.shadowMap.needsUpdate=!0;if(T){let l=new f8().setFromNormalAndCoplanarPoint(T.n,T.c);l.constant+=0.009,$.clippingPlanes=[l]}else $.clippingPlanes=h?[new f8(B0(0,-1,0),0.21)]:[];if(w){let{width:l,height:t}=w,q0=Math.max(0,Math.floor((f[0]+1)*l/2)-5),A0=Math.max(0,Math.floor((f[2]+1)*t/2)-5);w.scissor.set(q0,A0,Math.min(l,Math.ceil((f[1]+1)*l/2)+5)-q0,Math.min(t,Math.ceil((f[3]+1)*t/2)+5)-A0),w.scissorTest=!0}if($.setRenderTarget(w),$.render(W,L),Z0||r||W0)G.add(X)};z(Z,Q,0,null,[-1,1,-1,1],null,!1),X.position.copy(N),X.quaternion.copy(E),X.visible=!0,$.clippingPlanes=[],this.cut.copy(F),this.curveBody(!1),this.passCount=q,this.maxDepth=k}}var n0=(J)=>document.getElementById(J),Dq=window.ASSETS,v0=new WK,p8=new IK,YJ=new ZK,XJ=n0("world"),x$=new Set,$9=!1,V6=!1,H6=!1,jX=!1,j8,k8,S9=matchMedia("(pointer:coarse)").matches,l8={x:0,z:0,pitch:0,yaw:0},w9=(...J)=>Number(J.some((Q)=>x$.has(Q)));function vX(){if($9||!jX)return;$9=!0,v0.titleTime=0,YJ.unlock(),n0("home").style.opacity=0,n0("home").style.pointerEvents="none",setTimeout(()=>n0("home").hidden=!0,1050),n0("hud").hidden=!1,h$=performance.now(),requestAnimationFrame(PK)}function yX(){x$.clear(),H6=!1,j8=null,k8=null,n0("stick").hidden=!0,l8.pitch=l8.yaw=0}function b$(){if(!$9)return;if(V6=!V6,n0("hud").hidden=V6,n0("stopped").hidden=!V6,n0("controls").textContent=S9?`Drag on the left to walk. Look around on the right.
Tap “Follow Eira” for help finding your way.
Walk through the golden arches. In the garden, slide the control.`:`WASD or arrows to walk, Shift to run
Drag to look around
E or click to talk to Eira or sit beside her
Hold Space to follow Eira
F for an overhead view in the courtyard and the Far Wall
In the garden, use the wheel or Q and R to shift the slice`,yX(),V6)YJ.ctx?.suspend();else h$=performance.now(),YJ.unlock(),requestAnimationFrame(PK)}n0("survey").onclick=()=>{H6=!1,v0.map=!v0.map};n0("pause").onclick=b$;n0("resume").onclick=b$;n0("start").onclick=vX;document.querySelectorAll(".fresh").forEach((J)=>J.onclick=()=>location.reload());n0("follow").onclick=()=>H6=!H6;n0("action").onclick=()=>v0.act();function fX(){n0("sound").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z '+(YJ.enabled?"M16 8Q20 12 16 16M19 5Q26 12 19 19":"M16 9l6 6M22 9l-6 6")+'"/></svg>'}fX();n0("sound").onclick=()=>{YJ.switch(),fX()};window.addEventListener("keydown",(J)=>{if(J.metaKey||J.ctrlKey||J.altKey)return;let Q=J.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(Q))J.preventDefault();if(!$9){if(Q==="Enter"||Q==="Space")vX();return}if(!J.repeat&&Q==="Escape"){b$();return}if(V6)return;if(x$.add(Q),!J.repeat&&Q==="KeyF"&&(v0.room===1||v0.room===7))n0("survey").click();if(!J.repeat&&Q==="KeyE")v0.act();if(!J.repeat&&Q==="KeyM")n0("sound").click();if(Q!=="Space")H6=!1});window.addEventListener("keyup",(J)=>x$.delete(J.code));window.addEventListener("blur",yX);document.addEventListener("visibilitychange",()=>{if(document.hidden&&$9&&!V6)b$()});XJ.addEventListener("pointerdown",(J)=>{if(!$9||V6)return;XJ.setPointerCapture(J.pointerId);let Q={id:J.pointerId,x:J.clientX,y:J.clientY,d:0};if(J.pointerType==="touch")S9=!0;if(S9&&Q.x<innerWidth*0.45&&!k8){k8={...Q,h:0,v:0};let $=n0("stick");$.hidden=!1,$.style.left=Q.x-52+"px",$.style.top=Q.y-52+"px",$.firstElementChild.style.transform="none",H6=!1}else if(!j8)j8=Q});XJ.addEventListener("pointermove",(J)=>{if(j8&&J.pointerId===j8.id){let Q=3.35/Math.max(600,Math.min(innerWidth,innerHeight*1.52)),$=J.clientX-j8.x,W=J.clientY-j8.y;if(j8.x=J.clientX,j8.y=J.clientY,j8.d+=Math.abs($)+Math.abs(W),l8.yaw-=$*Q,l8.pitch-=W*Q,j8.d>4)H6=!1}if(k8&&J.pointerId===k8.id){let Q=J.clientX-k8.x,$=J.clientY-k8.y,W=Math.max(42,Math.hypot(Q,$));k8.h=Q/W,k8.v=-$/W,n0("stick").firstElementChild.style.transform="translate("+k8.h*39+"px,"+-k8.v*39+"px)"}});for(let J of["pointerup","pointercancel","lostpointercapture"])XJ.addEventListener(J,(Q)=>{if(j8&&Q.pointerId===j8.id){if(J==="pointerup"&&j8.d<7)v0.act();j8=null}if(k8&&Q.pointerId===k8.id)k8=null,n0("stick").hidden=!0});XJ.oncontextmenu=(J)=>J.preventDefault();n0("wpos").oninput=(J)=>{H6=!1,v0.setW(+J.target.value/1000)};n0("wauto").onclick=()=>v0.slice=null;XJ.addEventListener("wheel",(J)=>{if(V6||!$9||v0.room!==3)return;J.preventDefault(),H6=!1,v0.setW((v0.slice??v0.w)-E7(J.deltaY*(J.deltaMode?0.037:0.0017),-0.13,0.13))},{passive:!1});function Bq(){for(let J of v0.events)if(J.text)n0("line").textContent=J.text,p8.e.say(J.face,J.duration);else YJ.fx(J.fx);v0.events.length=0}function _q(){n0("line").style.opacity=String(E7((v0.lineEnd-v0.time)*2.22||0,0,1)),n0("flash").style.opacity=String((v0.flash||0)*0.32),n0("end").hidden=!v0.done||v0.time-v0.endAt>9||v0.room!==4,n0("way").textContent=v0.cue;let J=n0("chapter");if(J.textContent=v0.done&&v0.room===4?"On the roof  ·  Dawn":zY[v0.room],J.style.opacity=String(E7((4.7-v0.age)*1.25,0,1)),n0("survey").hidden=![1,7].includes(v0.room)||v0.guiding,n0("survey").textContent=(S9?"":"F  ·  ")+(v0.map?"Ground view":v0.room===7?"Triangle":"Overhead"),v0.map&&v0.room===7&&!v0.guiding){let{sum:Q,angles:$}=T$(v0.p);J.style.opacity="1",J.textContent="The Far Wall";let W=(Z)=>Z.toFixed(2).replace(".",",")+"°";n0("line").style.opacity="0",n0("way").textContent=Q===null?"Take another step":$.map(W).join(" + ")+" ≈ "+W(Q)}if(n0("slice").hidden=v0.room!==3,v0.room===3)n0("wpos").value=String(Math.round((v0.slice??v0.w)*1000)),n0("wauto").classList.toggle("on",v0.slice===null),n0("readW").textContent="W  "+v0.w.toFixed(2).replace(".",","),n0("whint").textContent=S9?"Shift the slice":"Wheel or Q / R";n0("action").hidden=!v0.hint||!!l8.guide||!!v0.map||!n0("end").hidden,n0("action").textContent=(S9?"":"E  ·  ")+v0.hint,n0("follow").classList.toggle("on",H6),n0("follow").textContent=H6?"Stop":"Follow Eira",n0("guide").textContent=v0.map&&v0.room===7&&!v0.guiding?"You’re the turquoise corner. Move and watch the angles add up.":v0.time<7&&!v0.guiding?S9?"Walk on the left, look on the right":"WASD　 Walk　　 Drag　 Look　　 Hold Space　 Follow Eira":!S9&&!l8.guide&&v0.age>28&&!v0.done?"Hold Space to follow Eira":""}var h$=0,SX=0,TK=0;function PK(J){if(V6)return;let Q=E7((J-h$)*0.001,0.001,0.1);h$=J,l8.x=w9("KeyD","ArrowRight")-w9("KeyA","ArrowLeft")+(k8?.h||0),l8.z=w9("KeyW","ArrowUp")-w9("KeyS","ArrowDown")+(k8?.v||0),l8.guide=H6||w9("Space"),l8.shift=w9("KeyR")-w9("KeyQ"),l8.fast=w9("ShiftLeft","ShiftRight");let $=Math.ceil(Q*60);for(let W=0;W<$;W++)v0.tick(Q/$,l8),l8.yaw=l8.pitch=0;if(Bq(),YJ.tick(v0),p8.update(v0,Q),p8.draw(v0),_q(),++SX===65){let W=65000/(J-TK);if(SX=0,TK&&W<29&&p8.ratio>0.58)p8.ratio*=0.84,p8.resize();TK=J}requestAnimationFrame(PK)}async function Cq(){try{let J=function(Q){if($9)return;if(J.last&&Q-J.last<40){requestAnimationFrame(J);return}J.last=Q,p8.cam.position.set(-2.2,2.01,8.96),p8.cam.rotation.set(0.303,0.145+0.028*Math.sin(Q*0.00017),0,"ZYX"),p8.cam.updateMatrixWorld(),v0.titleTime=Q*0.001,p8.buildings(v0),p8.draw(v0),requestAnimationFrame(J)};await p8.init(v0,XJ,Dq),window.addEventListener("resize",()=>{if(p8.resize(),!$9||V6)p8.draw(v0)}),requestAnimationFrame(J),jX=!0,document.body.classList.add("ready"),n0("load").hidden=!0,n0("start").hidden=!1}catch(J){console.error(J),n0("load").textContent="Couldn’t open the observatory. This game needs WebGL 2."}}Cq();})();
