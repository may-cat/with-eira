(()=>{var vH="187";var yH=0,wW=1,fH=2;var iJ=1,hH=2,WJ=3,i6=0,H9=1,S8=2,D7=0,oJ=1,B7=2,SW=3,jW=4,bH=5;var ZJ=100,xH=101,gH=102,pH=103,lH=104,uH=200,dH=201,mH=202,cH=203,nH=204,sH=205,iH=206,oH=207,aH=208,rH=209,tH=210,eH=211,JY=212,QY=213,$Y=214,WY=0,ZY=1,KY=2,vW=3,HY=4,YY=5,XY=6,UY=7,GY=0,EY=1,NY=2,K6=0,yW=1,fW=2,hW=3,bW=4,xW=5,gW=6,pW=7;var aJ=301,KJ=302,rJ=303,Z$=304,x9=1000,HJ=1001,K$=1002,o9=1003,H$=1004;var _7=1005;var Y9=1006,YJ=1007;var a9=1008;var r9=1009,FY=1010,qY=1011,tJ=1012,lW=1013,o6=1014,k6=1015,H6=1016,uW=1017,dW=1018,C7=1020,OY=35902,RY=35899,LY=1021,MY=1022,A6=1023,XJ=1026,a6=1027,VY=1028,mW=1029,I7=1030,cW=1031;var nW=1033,Y$=33776,X$=33777,U$=33778,G$=33779,sW=35840,iW=35841,oW=35842,aW=35843,rW=36196,tW=37492,eW=37496,JZ=37488,QZ=37489,E$=37490,$Z=37491,WZ=37808,ZZ=37809,KZ=37810,HZ=37811,YZ=37812,XZ=37813,UZ=37814,GZ=37815,EZ=37816,NZ=37817,FZ=37818,qZ=37819,OZ=37820,RZ=37821,LZ=36492,MZ=36494,VZ=36495,DZ=36283,BZ=36284,N$=36285,_Z=36286;var CZ=2300,F$=2301;var IZ=0,eJ=1,UJ=2;var PZ=0,DY=1,T6="",q9="srgb",T9="srgb-linear",zZ="linear",B8="srgb";var BY=512,_Y=513,CY=514,kZ=515,IY=516,PY=517,AZ=518,TZ=519;var wZ="300 es",SZ=2000;function d5(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function m5(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function JJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function zY(){let J=JJ("canvas");return J.style.display="block",J}var cK={},QJ=null;function sJ(...J){let Q="THREE."+J.shift();if(QJ)QJ("log",Q,...J);else console.log(Q,...J)}function kY(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function y0(...J){J=kY(J);let Q="THREE."+J.shift();if(QJ)QJ("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function l0(...J){J=kY(J);let Q="THREE."+J.shift();if(QJ)QJ("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function L7(...J){let Q=J.join(" ");if(Q in cK)return;cK[Q]=!0,y0(...J)}function AY(J,Q,$){return new Promise(function(W,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:W()}}setTimeout(K,$)})}var TY={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Y6{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let Z=W.indexOf(Q);if(Z!==-1)W.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let Z=0,K=W.length;Z<K;Z++)W[Z].call(this,J);J.target=null}}}var W9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nK=1234567,cJ=Math.PI/180,M7=180/Math.PI;function X6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(W9[J&255]+W9[J>>8&255]+W9[J>>16&255]+W9[J>>24&255]+"-"+W9[Q&255]+W9[Q>>8&255]+"-"+W9[Q>>16&15|64]+W9[Q>>24&255]+"-"+W9[$&63|128]+W9[$>>8&255]+"-"+W9[$>>16&255]+W9[$>>24&255]+W9[W&255]+W9[W>>8&255]+W9[W>>16&255]+W9[W>>24&255]).toLowerCase()}function Q8(J,Q,$){return Math.max(Q,Math.min($,J))}function jZ(J,Q){return(J%Q+Q)%Q}function c5(J,Q,$,W,Z){return W+(J-Q)*(Z-W)/($-Q)}function n5(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function nJ(J,Q,$){return(1-$)*J+$*Q}function s5(J,Q,$,W){return nJ(J,Q,1-Math.exp(-$*W))}function i5(J,Q=1){return Q-Math.abs(jZ(J,Q*2)-Q)}function o5(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function a5(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function r5(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function t5(J,Q){return J+Math.random()*(Q-J)}function e5(J){return J*(0.5-Math.random())}function JU(J){if(J!==void 0)nK=J;let Q=nK+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function QU(J){return J*cJ}function $U(J){return J*M7}function WU(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function ZU(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function vZ(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function KU(J,Q,$,W,Z){let{cos:K,sin:H}=Math,Y=K($/2),X=H($/2),U=K((Q+W)/2),G=H((Q+W)/2),N=K((Q-W)/2),E=H((Q-W)/2),F=K((W-Q)/2),q=H((W-Q)/2);switch(Z){case"XYX":J.set(Y*G,X*N,X*E,Y*U);break;case"YZY":J.set(X*E,Y*G,X*N,Y*U);break;case"ZXZ":J.set(X*N,X*E,Y*G,Y*U);break;case"XZX":J.set(Y*G,X*q,X*F,Y*U);break;case"YXY":J.set(X*F,Y*G,X*q,Y*U);break;case"ZYZ":J.set(X*q,X*F,Y*G,Y*U);break;default:y0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function q$(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yZ(J,Q){if(Q.constructor===Float32Array)return J;let $=q$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function fZ(J,Q){if(Q.constructor===Float32Array)return J;let $=q$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var U6={DEG2RAD:cJ,RAD2DEG:M7,generateUUID:X6,clamp:Q8,euclideanModulo:jZ,mapLinear:c5,inverseLerp:n5,lerp:nJ,damp:s5,pingpong:i5,smoothstep:o5,smootherstep:a5,randInt:r5,randFloat:t5,randFloatSpread:e5,seededRandom:JU,degToRad:QU,radToDeg:$U,isPowerOfTwo:WU,ceilPowerOfTwo:ZU,floorPowerOfTwo:vZ,setQuaternionFromProperEuler:KU,normalize:fZ,denormalize:yZ};class h0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=Q8(this.x,J.x,Q.x),this.y=Q8(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=Q8(this.x,J,Q),this.y=Q8(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(Q8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(Q8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*$-K*W+J.x,this.y=Z*W+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class I8{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,Z,K,H){let Y=$[W+0],X=$[W+1],U=$[W+2],G=$[W+3],N=Z[K+0],E=Z[K+1],F=Z[K+2],q=Z[K+3];if(G!==q||Y!==N||X!==E||U!==F){let M=Y*N+X*E+U*F+G*q;if(M<0)N=-N,E=-E,F=-F,q=-q,M=-M;let O=1-H;if(M<0.9995){let R=Math.acos(M),V=Math.sin(R);O=Math.sin(O*R)/V,H=Math.sin(H*R)/V,Y=Y*O+N*H,X=X*O+E*H,U=U*O+F*H,G=G*O+q*H}else{Y=Y*O+N*H,X=X*O+E*H,U=U*O+F*H,G=G*O+q*H;let R=1/Math.sqrt(Y*Y+X*X+U*U+G*G);Y*=R,X*=R,U*=R,G*=R}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,W,Z,K){let H=$[W],Y=$[W+1],X=$[W+2],U=$[W+3],G=Z[K],N=Z[K+1],E=Z[K+2],F=Z[K+3];return J[Q]=H*F+U*G+Y*E-X*N,J[Q+1]=Y*F+U*N+X*G-H*E,J[Q+2]=X*F+U*E+H*N-Y*G,J[Q+3]=U*F-H*G-Y*N-X*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:Z,_order:K}=J,H=Math.cos,Y=Math.sin,X=H($/2),U=H(W/2),G=H(Z/2),N=Y($/2),E=Y(W/2),F=Y(Z/2);switch(K){case"XYZ":this._x=N*U*G+X*E*F,this._y=X*E*G-N*U*F,this._z=X*U*F+N*E*G,this._w=X*U*G-N*E*F;break;case"YXZ":this._x=N*U*G+X*E*F,this._y=X*E*G-N*U*F,this._z=X*U*F-N*E*G,this._w=X*U*G+N*E*F;break;case"ZXY":this._x=N*U*G-X*E*F,this._y=X*E*G+N*U*F,this._z=X*U*F+N*E*G,this._w=X*U*G-N*E*F;break;case"ZYX":this._x=N*U*G-X*E*F,this._y=X*E*G+N*U*F,this._z=X*U*F-N*E*G,this._w=X*U*G+N*E*F;break;case"YZX":this._x=N*U*G+X*E*F,this._y=X*E*G+N*U*F,this._z=X*U*F-N*E*G,this._w=X*U*G-N*E*F;break;case"XZY":this._x=N*U*G-X*E*F,this._y=X*E*G-N*U*F,this._z=X*U*F+N*E*G,this._w=X*U*G+N*E*F;break;default:y0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],Z=Q[8],K=Q[1],H=Q[5],Y=Q[9],X=Q[2],U=Q[6],G=Q[10],N=$+H+G;if(N>0){let E=0.5/Math.sqrt(N+1);this._w=0.25/E,this._x=(U-Y)*E,this._y=(Z-X)*E,this._z=(K-W)*E}else if($>H&&$>G){let E=2*Math.sqrt(1+$-H-G);this._w=(U-Y)/E,this._x=0.25*E,this._y=(W+K)/E,this._z=(Z+X)/E}else if(H>G){let E=2*Math.sqrt(1+H-$-G);this._w=(Z-X)/E,this._x=(W+K)/E,this._y=0.25*E,this._z=(Y+U)/E}else{let E=2*Math.sqrt(1+G-$-H);this._w=(K-W)/E,this._x=(Z+X)/E,this._y=(Y+U)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(Q8(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=$*U+K*H+W*X-Z*Y,this._y=W*U+K*Y+Z*H-$*X,this._z=Z*U+K*X+$*Y-W*H,this._w=K*U-$*H-W*Y-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=this.dot(J);if(H<0)$=-$,W=-W,Z=-Z,K=-K,H=-H;let Y=1-Q;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(sK.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(sK.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*W,this.y=Z[1]*Q+Z[4]*$+Z[7]*W,this.z=Z[2]*Q+Z[5]*$+Z[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*W+Z[12])*K,this.y=(Z[1]*Q+Z[5]*$+Z[9]*W+Z[13])*K,this.z=(Z[2]*Q+Z[6]*$+Z[10]*W+Z[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,Z=J.x,K=J.y,H=J.z,Y=J.w,X=2*(K*W-H*$),U=2*(H*Q-Z*W),G=2*(Z*$-K*Q);return this.x=Q+Y*X+K*G-H*U,this.y=$+Y*U+H*X-Z*G,this.z=W+Y*G+Z*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W,this.y=Z[1]*Q+Z[5]*$+Z[9]*W,this.z=Z[2]*Q+Z[6]*$+Z[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=Q8(this.x,J.x,Q.x),this.y=Q8(this.y,J.y,Q.y),this.z=Q8(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=Q8(this.x,J,Q),this.y=Q8(this.y,J,Q),this.z=Q8(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(Q8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:Z}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=W*Y-Z*H,this.y=Z*K-$*Y,this.z=$*H-W*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return ZW.copy(this).projectOnVector(J),this.sub(ZW)}reflect(J){return this.sub(ZW.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(Q8($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ZW=new j,sK=new I8;class c0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,W,Z,K,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X)}set(J,Q,$,W,Z,K,H,Y,X){let U=this.elements;return U[0]=J,U[1]=W,U[2]=H,U[3]=Q,U[4]=Z,U[5]=Y,U[6]=$,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[3],Y=$[6],X=$[1],U=$[4],G=$[7],N=$[2],E=$[5],F=$[8],q=W[0],M=W[3],O=W[6],R=W[1],V=W[4],I=W[7],B=W[2],P=W[5],z=W[8];return Z[0]=K*q+H*R+Y*B,Z[3]=K*M+H*V+Y*P,Z[6]=K*O+H*I+Y*z,Z[1]=X*q+U*R+G*B,Z[4]=X*M+U*V+G*P,Z[7]=X*O+U*I+G*z,Z[2]=N*q+E*R+F*B,Z[5]=N*M+E*V+F*P,Z[8]=N*O+E*I+F*z,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Q*K*U-Q*H*X-$*Z*U+$*H*Y+W*Z*X-W*K*Y}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=U*K-H*X,N=H*Y-U*Z,E=X*Z-K*Y,F=Q*G+$*N+W*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let q=1/F;return J[0]=G*q,J[1]=(W*X-U*$)*q,J[2]=(H*$-W*K)*q,J[3]=N*q,J[4]=(U*Q-W*Y)*q,J[5]=(W*Z-H*Q)*q,J[6]=E*q,J[7]=($*Y-X*Q)*q,J[8]=(K*Q-$*Z)*q,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,Z,K,H){let Y=Math.cos(Z),X=Math.sin(Z);return this.set($*Y,$*X,-$*(Y*K+X*H)+K+J,-W*X,W*Y,-W*(-X*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return L7("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(KW.makeScale(J,Q)),this}rotate(J){return L7("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(KW.makeRotation(-J)),this}translate(J,Q){return L7("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(KW.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var KW=new c0,iK=new c0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),oK=new c0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function HU(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,H){if(this.enabled===!1||K===H||!K||!H)return Z;if(this.spaces[K].transfer==="srgb")Z.r=z6(Z.r),Z.g=z6(Z.g),Z.b=z6(Z.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=e7(Z.r),Z.g=e7(Z.g),Z.b=e7(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:iK,fromXYZ:oK,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:iK,fromXYZ:oK,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var t0=HU();function z6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function e7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var f7;class hZ{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(f7===void 0)f7=JJ("canvas");f7.width=J.width,f7.height=J.height;let W=f7.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=f7}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=JJ("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),Z=W.data;for(let K=0;K<Z.length;K++)Z[K]=z6(Z[K]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(z6(Q[$]/255)*255);else Q[$]=z6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return y0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var YU=0;class JQ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:YU++}),this.uuid=X6(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let Z;if(Array.isArray(W)){Z=[];for(let K=0,H=W.length;K<H;K++)if(W[K].isDataTexture)Z.push(HW(W[K].image));else Z.push(HW(W[K]))}else Z=HW(W);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function HW(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return hZ.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return y0("Texture: Unable to serialize Texture."),{}}var XU=0,YW=new j;class T8 extends Y6{constructor(J=T8.DEFAULT_IMAGE,Q=T8.DEFAULT_MAPPING,$=1001,W=1001,Z=1006,K=1008,H=1023,Y=1009,X=T8.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:XU++}),this.uuid=X6(),this.name="",this.source=new JQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=Z,this.minFilter=K,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new h0(0,0),this.repeat=new h0(1,1),this.center=new h0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new c0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(YW).x}get height(){return this.source.getSize(YW).y}get depth(){return this.source.getSize(YW).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){y0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){y0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}T8.DEFAULT_IMAGE=null;T8.DEFAULT_MAPPING=300;T8.DEFAULT_ANISOTROPY=1;class q8{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,W=1){this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*W+K[12]*Z,this.y=K[1]*Q+K[5]*$+K[9]*W+K[13]*Z,this.z=K[2]*Q+K[6]*$+K[10]*W+K[14]*Z,this.w=K[3]*Q+K[7]*$+K[11]*W+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,Z,K=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],G=Y[8],N=Y[1],E=Y[5],F=Y[9],q=Y[2],M=Y[6],O=Y[10];if(Math.abs(U-N)<0.01&&Math.abs(G-q)<0.01&&Math.abs(F-M)<0.01){if(Math.abs(U+N)<0.1&&Math.abs(G+q)<0.1&&Math.abs(F+M)<0.1&&Math.abs(X+E+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let V=(X+1)/2,I=(E+1)/2,B=(O+1)/2,P=(U+N)/4,z=(G+q)/4,L=(F+M)/4;if(V>I&&V>B)if(V<0.01)$=0,W=0.707106781,Z=0.707106781;else $=Math.sqrt(V),W=P/$,Z=z/$;else if(I>B)if(I<0.01)$=0.707106781,W=0,Z=0.707106781;else W=Math.sqrt(I),$=P/W,Z=L/W;else if(B<0.01)$=0.707106781,W=0.707106781,Z=0;else Z=Math.sqrt(B),$=z/Z,W=L/Z;return this.set($,W,Z,Q),this}let R=Math.sqrt((M-F)*(M-F)+(G-q)*(G-q)+(N-U)*(N-U));if(Math.abs(R)<0.001)R=1;return this.x=(M-F)/R,this.y=(G-q)/R,this.z=(N-U)/R,this.w=Math.acos((X+E+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=Q8(this.x,J.x,Q.x),this.y=Q8(this.y,J.y,Q.y),this.z=Q8(this.z,J.z,Q.z),this.w=Q8(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=Q8(this.x,J,Q),this.y=Q8(this.y,J,Q),this.z=Q8(this.z,J,Q),this.w=Q8(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(Q8($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bZ extends Y6{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new q8(0,0,J,Q),this.scissorTest=!1,this.viewport=new q8(0,0,J,Q),this.textures=[];let W=$.count;for(let Z=0;Z<W;Z++)this.textures[Z]=new T8({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,Z=this.textures.length;W<Z;W++)if(this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=$,this.textures[W].isData3DTexture!==!0)this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new JQ(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class D9 extends bZ{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class O$ extends T8{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class xZ extends T8{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class u0{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,W,Z,K,H,Y,X,U,G,N,E,F,q,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X,U,G,N,E,F,q,M)}set(J,Q,$,W,Z,K,H,Y,X,U,G,N,E,F,q,M){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=W,O[1]=Z,O[5]=K,O[9]=H,O[13]=Y,O[2]=X,O[6]=U,O[10]=G,O[14]=N,O[3]=E,O[7]=F,O[11]=q,O[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new u0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,W=1/h7.setFromMatrixColumn(J,0).length(),Z=1/h7.setFromMatrixColumn(J,1).length(),K=1/h7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z,K=Math.cos($),H=Math.sin($),Y=Math.cos(W),X=Math.sin(W),U=Math.cos(Z),G=Math.sin(Z);if(J.order==="XYZ"){let N=K*U,E=K*G,F=H*U,q=H*G;Q[0]=Y*U,Q[4]=-Y*G,Q[8]=X,Q[1]=E+F*X,Q[5]=N-q*X,Q[9]=-H*Y,Q[2]=q-N*X,Q[6]=F+E*X,Q[10]=K*Y}else if(J.order==="YXZ"){let N=Y*U,E=Y*G,F=X*U,q=X*G;Q[0]=N+q*H,Q[4]=F*H-E,Q[8]=K*X,Q[1]=K*G,Q[5]=K*U,Q[9]=-H,Q[2]=E*H-F,Q[6]=q+N*H,Q[10]=K*Y}else if(J.order==="ZXY"){let N=Y*U,E=Y*G,F=X*U,q=X*G;Q[0]=N-q*H,Q[4]=-K*G,Q[8]=F+E*H,Q[1]=E+F*H,Q[5]=K*U,Q[9]=q-N*H,Q[2]=-K*X,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let N=K*U,E=K*G,F=H*U,q=H*G;Q[0]=Y*U,Q[4]=F*X-E,Q[8]=N*X+q,Q[1]=Y*G,Q[5]=q*X+N,Q[9]=E*X-F,Q[2]=-X,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let N=K*Y,E=K*X,F=H*Y,q=H*X;Q[0]=Y*U,Q[4]=q-N*G,Q[8]=F*G+E,Q[1]=G,Q[5]=K*U,Q[9]=-H*U,Q[2]=-X*U,Q[6]=E*G+F,Q[10]=N-q*G}else if(J.order==="XZY"){let N=K*Y,E=K*X,F=H*Y,q=H*X;Q[0]=Y*U,Q[4]=-G,Q[8]=X*U,Q[1]=N*G+q,Q[5]=K*U,Q[9]=E*G-F,Q[2]=F*G-E,Q[6]=H*U,Q[10]=q*G+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(UU,J,GU)}lookAt(J,Q,$){let W=this.elements;if(z9.subVectors(J,Q),z9.lengthSq()===0)z9.z=1;if(z9.normalize(),p6.crossVectors($,z9),p6.lengthSq()===0){if(Math.abs($.z)===1)z9.x+=0.0001;else z9.z+=0.0001;z9.normalize(),p6.crossVectors($,z9)}return p6.normalize(),AQ.crossVectors(z9,p6),W[0]=p6.x,W[4]=AQ.x,W[8]=z9.x,W[1]=p6.y,W[5]=AQ.y,W[9]=z9.y,W[2]=p6.z,W[6]=AQ.z,W[10]=z9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[4],Y=$[8],X=$[12],U=$[1],G=$[5],N=$[9],E=$[13],F=$[2],q=$[6],M=$[10],O=$[14],R=$[3],V=$[7],I=$[11],B=$[15],P=W[0],z=W[4],L=W[8],D=W[12],A=W[1],f=W[5],T=W[9],h=W[13],o=W[2],w=W[6],d=W[10],r=W[14],g=W[3],U0=W[7],c=W[11],e=W[15];return Z[0]=K*P+H*A+Y*o+X*g,Z[4]=K*z+H*f+Y*w+X*U0,Z[8]=K*L+H*T+Y*d+X*c,Z[12]=K*D+H*h+Y*r+X*e,Z[1]=U*P+G*A+N*o+E*g,Z[5]=U*z+G*f+N*w+E*U0,Z[9]=U*L+G*T+N*d+E*c,Z[13]=U*D+G*h+N*r+E*e,Z[2]=F*P+q*A+M*o+O*g,Z[6]=F*z+q*f+M*w+O*U0,Z[10]=F*L+q*T+M*d+O*c,Z[14]=F*D+q*h+M*r+O*e,Z[3]=R*P+V*A+I*o+B*g,Z[7]=R*z+V*f+I*w+B*U0,Z[11]=R*L+V*T+I*d+B*c,Z[15]=R*D+V*h+I*r+B*e,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[12],K=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],G=J[6],N=J[10],E=J[14],F=J[3],q=J[7],M=J[11],O=J[15],R=Y*E-X*N,V=H*E-X*G,I=H*N-Y*G,B=K*E-X*U,P=K*N-Y*U,z=K*G-H*U;return Q*(q*R-M*V+O*I)-$*(F*R-M*B+O*P)+W*(F*V-q*B+O*z)-Z*(F*I-q*P+M*z)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[1],K=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Q*(K*U-H*X)-$*(Z*U-H*Y)+W*(Z*X-K*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],G=J[9],N=J[10],E=J[11],F=J[12],q=J[13],M=J[14],O=J[15],R=Q*H-$*K,V=Q*Y-W*K,I=Q*X-Z*K,B=$*Y-W*H,P=$*X-Z*H,z=W*X-Z*Y,L=U*q-G*F,D=U*M-N*F,A=U*O-E*F,f=G*M-N*q,T=G*O-E*q,h=N*O-E*M,o=R*h-V*T+I*f+B*A-P*D+z*L;if(o===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/o;return J[0]=(H*h-Y*T+X*f)*w,J[1]=(W*T-$*h-Z*f)*w,J[2]=(q*z-M*P+O*B)*w,J[3]=(N*P-G*z-E*B)*w,J[4]=(Y*A-K*h-X*D)*w,J[5]=(Q*h-W*A+Z*D)*w,J[6]=(M*I-F*z-O*V)*w,J[7]=(U*z-N*I+E*V)*w,J[8]=(K*T-H*A+X*L)*w,J[9]=($*A-Q*T-Z*L)*w,J[10]=(F*P-q*I+O*R)*w,J[11]=(G*I-U*P-E*R)*w,J[12]=(H*D-K*f-Y*L)*w,J[13]=(Q*f-$*D+W*L)*w,J[14]=(q*V-F*B-M*R)*w,J[15]=(U*B-G*V+N*R)*w,this}scale(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=Z,Q[1]*=$,Q[5]*=W,Q[9]*=Z,Q[2]*=$,Q[6]*=W,Q[10]*=Z,Q[3]*=$,Q[7]*=W,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=1-$,K=J.x,H=J.y,Y=J.z,X=Z*K,U=Z*H;return this.set(X*K+$,X*H-W*Y,X*Y+W*H,0,X*H+W*Y,U*H+$,U*Y-W*K,0,X*Y-W*H,U*Y+W*K,Z*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,Z,K){return this.set(1,$,Z,0,J,1,K,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,Z=Q._x,K=Q._y,H=Q._z,Y=Q._w,X=Z+Z,U=K+K,G=H+H,N=Z*X,E=Z*U,F=Z*G,q=K*U,M=K*G,O=H*G,R=Y*X,V=Y*U,I=Y*G,B=$.x,P=$.y,z=$.z;return W[0]=(1-(q+O))*B,W[1]=(E+I)*B,W[2]=(F-V)*B,W[3]=0,W[4]=(E-I)*P,W[5]=(1-(N+O))*P,W[6]=(M+R)*P,W[7]=0,W[8]=(F+V)*z,W[9]=(M-R)*z,W[10]=(1-(N+q))*z,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements;J.x=W[12],J.y=W[13],J.z=W[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let K=h7.set(W[0],W[1],W[2]).length(),H=h7.set(W[4],W[5],W[6]).length(),Y=h7.set(W[8],W[9],W[10]).length();if(Z<0)K=-K;n9.copy(this);let X=1/K,U=1/H,G=1/Y;return n9.elements[0]*=X,n9.elements[1]*=X,n9.elements[2]*=X,n9.elements[4]*=U,n9.elements[5]*=U,n9.elements[6]*=U,n9.elements[8]*=G,n9.elements[9]*=G,n9.elements[10]*=G,Q.setFromRotationMatrix(n9),$.x=K,$.y=H,$.z=Y,this}makePerspective(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2*Z/(Q-J),G=2*Z/($-W),N=(Q+J)/(Q-J),E=($+W)/($-W),F,q;if(Y)F=Z/(K-Z),q=K*Z/(K-Z);else if(H===2000)F=-(K+Z)/(K-Z),q=-2*K*Z/(K-Z);else if(H===2001)F=-K/(K-Z),q=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=N,X[12]=0,X[1]=0,X[5]=G,X[9]=E,X[13]=0,X[2]=0,X[6]=0,X[10]=F,X[14]=q,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2/(Q-J),G=2/($-W),N=-(Q+J)/(Q-J),E=-($+W)/($-W),F,q;if(Y)F=1/(K-Z),q=K/(K-Z);else if(H===2000)F=-2/(K-Z),q=-(K+Z)/(K-Z);else if(H===2001)F=-1/(K-Z),q=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=N,X[1]=0,X[5]=G,X[9]=0,X[13]=E,X[2]=0,X[6]=0,X[10]=F,X[14]=q,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var h7=new j,n9=new u0,UU=new j(0,0,0),GU=new j(1,1,1),p6=new j,AQ=new j,z9=new j,aK=new u0,rK=new I8;class K9{constructor(J=0,Q=0,$=0,W=K9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,Z=W[0],K=W[4],H=W[8],Y=W[1],X=W[5],U=W[9],G=W[2],N=W[6],E=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(Q8(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,E),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(N,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Q8(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,E),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-G,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(Q8(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-G,E),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-Q8(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(N,E),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(Q8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-G,Z);else this._x=0,this._y=Math.atan2(H,E);break;case"XZY":if(this._z=Math.asin(-Q8(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(N,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-U,E),this._y=0;break;default:y0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return aK.makeRotationFromQuaternion(J),this.setFromRotationMatrix(aK,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return rK.setFromEuler(this),this.setFromQuaternion(rK,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}K9.DEFAULT_ORDER="XYZ";class R${constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var EU=0,tK=new j,b7=new I8,D6=new u0,TQ=new j,vJ=new j,NU=new j,FU=new I8,eK=new j(1,0,0),JH=new j(0,1,0),QH=new j(0,0,1),$H={type:"added"},qU={type:"removed"},x7={type:"childadded",child:null},XW={type:"childremoved",child:null};class N8 extends Y6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:EU++}),this.uuid=X6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=N8.DEFAULT_UP.clone();let J=new j,Q=new K9,$=new I8,W=new j(1,1,1);function Z(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new u0},normalMatrix:{value:new c0}}),this.matrix=new u0,this.matrixWorld=new u0,this.matrixAutoUpdate=N8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=N8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new R$,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return b7.setFromAxisAngle(J,Q),this.quaternion.multiply(b7),this}rotateOnWorldAxis(J,Q){return b7.setFromAxisAngle(J,Q),this.quaternion.premultiply(b7),this}rotateX(J){return this.rotateOnAxis(eK,J)}rotateY(J){return this.rotateOnAxis(JH,J)}rotateZ(J){return this.rotateOnAxis(QH,J)}translateOnAxis(J,Q){return tK.copy(J).applyQuaternion(this.quaternion),this.position.add(tK.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(eK,J)}translateY(J){return this.translateOnAxis(JH,J)}translateZ(J){return this.translateOnAxis(QH,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(D6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)TQ.copy(J);else TQ.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),vJ.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)D6.lookAt(vJ,TQ,this.up);else D6.lookAt(TQ,vJ,this.up);if(this.quaternion.setFromRotationMatrix(D6),W)D6.extractRotation(W.matrixWorld),b7.setFromRotationMatrix(D6),this.quaternion.premultiply(b7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return l0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent($H),x7.child=J,this.dispatchEvent(x7),x7.child=null;else l0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(qU),XW.child=J,this.dispatchEvent(XW),XW.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),D6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),D6.multiply(J.parent.matrixWorld);return J.applyMatrix4(D6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent($H),x7.child=J,this.dispatchEvent(x7),x7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let Z=0,K=W.length;Z<K;Z++)W[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vJ,J,NU),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vJ,FU,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:W}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*W,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*W,Z[14]+=W-Z[2]*Q-Z[6]*$-Z[10]*W}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let W=this.parent;if(J===!0&&W!==null)W.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let K=0,H=Z.length;K<H;K++)Z[K].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,W.name=this.name,W.castShadow=this.castShadow,W.receiveShadow=this.receiveShadow,W.visible=this.visible,W.frustumCulled=this.frustumCulled,W.renderOrder=this.renderOrder,W.static=this.static,W.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.pivot!==null)W.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)W.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)W.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((H)=>({...H})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function Z(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let G=Y[X];Z(J.shapes,G)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(Z(J.materials,this.material[Y]));W.material=H}else W.material=Z(J.materials,this.material);if(this.children.length>0){W.children=[];for(let H=0;H<this.children.length;H++)W.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];W.animations.push(Z(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),X=K(J.textures),U=K(J.images),G=K(J.shapes),N=K(J.skeletons),E=K(J.animations),F=K(J.nodes);if(H.length>0)$.geometries=H;if(Y.length>0)$.materials=Y;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(G.length>0)$.shapes=G;if(N.length>0)$.skeletons=N;if(E.length>0)$.animations=E;if(F.length>0)$.nodes=F}return $.object=W,$;function K(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}N8.DEFAULT_UP=new j(0,1,0);N8.DEFAULT_MATRIX_AUTO_UPDATE=!0;N8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class F9 extends N8{constructor(){super();this.isGroup=!0,this.type="Group"}}var OU={type:"move"};class QQ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new F9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new F9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new F9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,Z=null,K=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let q of J.hand.values()){let M=Q.getJointPose(q,$),O=this._getHandJoint(X,q);if(M!==null)O.matrix.fromArray(M.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=M.radius;O.visible=M!==null}let U=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],N=U.position.distanceTo(G.position),E=0.02,F=0.005;if(X.inputState.pinching&&N>E+F)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&N<=E-F)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&Z!==null)W=Z;if(W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(OU)}}}if(H!==null)H.visible=W!==null;if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new F9;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var wY={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},l6={h:0,s:0,l:0},wQ={h:0,s:0,l:0};function UW(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class I0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,t0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=t0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,t0.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=t0.workingColorSpace){if(J=jZ(J,1),Q=Q8(Q,0,1),$=Q8($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-Z;this.r=UW(K,Z,J+0.3333333333333333),this.g=UW(K,Z,J),this.b=UW(K,Z,J-0.3333333333333333)}return t0.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)y0("Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=W[1],H=W[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:y0("Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=W[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else y0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=wY[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else y0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=z6(J.r),this.g=z6(J.g),this.b=z6(J.b),this}copyLinearToSRGB(J){return this.r=e7(J.r),this.g=e7(J.g),this.b=e7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return t0.workingToColorSpace(Z9.copy(this),J),Math.round(Q8(Z9.r*255,0,255))*65536+Math.round(Q8(Z9.g*255,0,255))*256+Math.round(Q8(Z9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=t0.workingColorSpace){t0.workingToColorSpace(Z9.copy(this),Q);let{r:$,g:W,b:Z}=Z9,K=Math.max($,W,Z),H=Math.min($,W,Z),Y,X,U=(H+K)/2;if(H===K)Y=0,X=0;else{let G=K-H;switch(X=U<=0.5?G/(K+H):G/(2-K-H),K){case $:Y=(W-Z)/G+(W<Z?6:0);break;case W:Y=(Z-$)/G+2;break;case Z:Y=($-W)/G+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=t0.workingColorSpace){return t0.workingToColorSpace(Z9.copy(this),Q),J.r=Z9.r,J.g=Z9.g,J.b=Z9.b,J}getStyle(J="srgb"){t0.workingToColorSpace(Z9.copy(this),J);let{r:Q,g:$,b:W}=Z9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(l6),this.setHSL(l6.h+J,l6.s+Q,l6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(l6),J.getHSL(wQ);let $=nJ(l6.h,wQ.h,Q),W=nJ(l6.s,wQ.s,Q),Z=nJ(l6.l,wQ.l,Q);return this.setHSL($,W,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*W,this.g=Z[1]*Q+Z[4]*$+Z[7]*W,this.b=Z[2]*Q+Z[5]*$+Z[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Z9=new I0;I0.NAMES=wY;class $Q{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new I0(J),this.density=Q}clone(){return new $Q(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class L$ extends N8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new K9,this.environmentIntensity=1,this.environmentRotation=new K9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var s9=new j,B6=new j,GW=new j,_6=new j,g7=new j,p7=new j,WH=new j,EW=new j,NW=new j,FW=new j,qW=new q8,OW=new q8,RW=new q8;class A9{constructor(J=new j,Q=new j,$=new j){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),s9.subVectors(J,Q),W.cross(s9);let Z=W.lengthSq();if(Z>0)return W.multiplyScalar(1/Math.sqrt(Z));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,Z){s9.subVectors(W,Q),B6.subVectors($,Q),GW.subVectors(J,Q);let K=s9.dot(s9),H=s9.dot(B6),Y=s9.dot(GW),X=B6.dot(B6),U=B6.dot(GW),G=K*X-H*H;if(G===0)return Z.set(0,0,0),null;let N=1/G,E=(X*Y-H*U)*N,F=(K*U-H*Y)*N;return Z.set(1-E-F,F,E)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,_6)===null)return!1;return _6.x>=0&&_6.y>=0&&_6.x+_6.y<=1}static getInterpolation(J,Q,$,W,Z,K,H,Y){if(this.getBarycoord(J,Q,$,W,_6)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,_6.x),Y.addScaledVector(K,_6.y),Y.addScaledVector(H,_6.z),Y}static getInterpolatedAttribute(J,Q,$,W,Z,K){return qW.setScalar(0),OW.setScalar(0),RW.setScalar(0),qW.fromBufferAttribute(J,Q),OW.fromBufferAttribute(J,$),RW.fromBufferAttribute(J,W),K.setScalar(0),K.addScaledVector(qW,Z.x),K.addScaledVector(OW,Z.y),K.addScaledVector(RW,Z.z),K}static isFrontFacing(J,Q,$,W){return s9.subVectors($,Q),B6.subVectors(J,Q),s9.cross(B6).dot(W)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return s9.subVectors(this.c,this.b),B6.subVectors(this.a,this.b),s9.cross(B6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return A9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return A9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,Z){return A9.getInterpolation(J,this.a,this.b,this.c,Q,$,W,Z)}containsPoint(J){return A9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return A9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,Z=this.c,K,H;g7.subVectors(W,$),p7.subVectors(Z,$),EW.subVectors(J,$);let Y=g7.dot(EW),X=p7.dot(EW);if(Y<=0&&X<=0)return Q.copy($);NW.subVectors(J,W);let U=g7.dot(NW),G=p7.dot(NW);if(U>=0&&G<=U)return Q.copy(W);let N=Y*G-U*X;if(N<=0&&Y>=0&&U<=0&&Y-U>0)return K=Y/(Y-U),Q.copy($).addScaledVector(g7,K);FW.subVectors(J,Z);let E=g7.dot(FW),F=p7.dot(FW);if(F>=0&&E<=F)return Q.copy(Z);let q=E*X-Y*F;if(q<=0&&X>=0&&F<=0)return H=X/(X-F),Q.copy($).addScaledVector(p7,H);let M=U*F-E*G;if(M<=0&&G-U>=0&&E-F>=0)return WH.subVectors(Z,W),H=(G-U)/(G-U+(E-F)),Q.copy(W).addScaledVector(WH,H);let O=1/(M+q+N);return K=q*O,H=N*O,Q.copy($).addScaledVector(g7,K).addScaledVector(p7,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class B9{constructor(J=new j(1/0,1/0,1/0),Q=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(i9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(i9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=i9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=Z.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,i9);else i9.fromBufferAttribute(Z,K);i9.applyMatrix4(J.matrixWorld),this.expandByPoint(i9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();SQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();SQ.copy($.boundingBox)}SQ.applyMatrix4(J.matrixWorld),this.union(SQ)}}let W=J.children;for(let Z=0,K=W.length;Z<K;Z++)this.expandByObject(W[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,i9),i9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(yJ),jQ.subVectors(this.max,yJ),l7.subVectors(J.a,yJ),u7.subVectors(J.b,yJ),d7.subVectors(J.c,yJ),u6.subVectors(u7,l7),d6.subVectors(d7,u7),F7.subVectors(l7,d7);let Q=[0,-u6.z,u6.y,0,-d6.z,d6.y,0,-F7.z,F7.y,u6.z,0,-u6.x,d6.z,0,-d6.x,F7.z,0,-F7.x,-u6.y,u6.x,0,-d6.y,d6.x,0,-F7.y,F7.x,0];if(!LW(Q,l7,u7,d7,jQ))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!LW(Q,l7,u7,d7,jQ))return!1;return vQ.crossVectors(u6,d6),Q=[vQ.x,vQ.y,vQ.z],LW(Q,l7,u7,d7,jQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,i9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(i9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return C6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),C6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),C6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),C6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),C6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),C6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),C6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),C6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(C6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var C6=[new j,new j,new j,new j,new j,new j,new j,new j],i9=new j,SQ=new B9,l7=new j,u7=new j,d7=new j,u6=new j,d6=new j,F7=new j,yJ=new j,jQ=new j,vQ=new j,q7=new j;function LW(J,Q,$,W,Z){for(let K=0,H=J.length-3;K<=H;K+=3){q7.fromArray(J,K);let Y=Z.x*Math.abs(q7.x)+Z.y*Math.abs(q7.y)+Z.z*Math.abs(q7.z),X=Q.dot(q7),U=$.dot(q7),G=W.dot(q7);if(Math.max(-Math.max(X,U,G),Math.min(X,U,G))>Y)return!1}return!0}var b8=new j,yQ=new h0,RU=0;class i8 extends Y6{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:RU++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?q$(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,Z=this.itemSize;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)yQ.fromBufferAttribute(this,Q),yQ.applyMatrix3(J),this.setXY(Q,yQ.x,yQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.applyMatrix3(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.applyMatrix4(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.applyNormalMatrix(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)b8.fromBufferAttribute(this,Q),b8.transformDirection(J),this.setXYZ(Q,b8.x,b8.y,b8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):yZ(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):fZ(J,this.array)}}class M$ extends i8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class V$ extends i8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class Z8 extends i8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var LU=new B9,fJ=new j,MW=new j;class w9{constructor(J=new j,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else LU.setFromPoints(J).getCenter($);let W=0;for(let Z=0,K=J.length;Z<K;Z++)W=Math.max(W,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;fJ.subVectors(J,this.center);let Q=fJ.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(fJ,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else MW.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(fJ.copy(J.center).add(MW)),this.expandByPoint(fJ.copy(J.center).sub(MW));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var MU=0,b9=new u0,VW=new N8,m7=new j,k9=new B9,hJ=new B9,c8=new j;class V8 extends Y6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MU++}),this.uuid=X6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((d5(J))?V$:M$)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new c0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return b9.makeRotationFromQuaternion(J),this.applyMatrix4(b9),this}rotateX(J){return b9.makeRotationX(J),this.applyMatrix4(b9),this}rotateY(J){return b9.makeRotationY(J),this.applyMatrix4(b9),this}rotateZ(J){return b9.makeRotationZ(J),this.applyMatrix4(b9),this}translate(J,Q,$){return b9.makeTranslation(J,Q,$),this.applyMatrix4(b9),this}scale(J,Q,$){return b9.makeScale(J,Q,$),this.applyMatrix4(b9),this}lookAt(J){return VW.lookAt(J),VW.updateMatrix(),this.applyMatrix4(VW.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(m7).negate(),this.translate(m7.x,m7.y,m7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new Z8($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let Z=J[W];Q.setXYZ(W,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)y0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new B9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){l0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(k9.setFromBufferAttribute(Z),this.morphTargetsRelative)c8.addVectors(this.boundingBox.min,k9.min),this.boundingBox.expandByPoint(c8),c8.addVectors(this.boundingBox.max,k9.max),this.boundingBox.expandByPoint(c8);else this.boundingBox.expandByPoint(k9.min),this.boundingBox.expandByPoint(k9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))l0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new w9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){l0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(J){let $=this.boundingSphere.center;if(k9.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z];if(hJ.setFromBufferAttribute(H),this.morphTargetsRelative)c8.addVectors(k9.min,hJ.min),k9.expandByPoint(c8),c8.addVectors(k9.max,hJ.max),k9.expandByPoint(c8);else k9.expandByPoint(hJ.min),k9.expandByPoint(hJ.max)}k9.getCenter($);let W=0;for(let Z=0,K=J.count;Z<K;Z++)c8.fromBufferAttribute(J,Z),W=Math.max(W,$.distanceToSquared(c8));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if(c8.fromBufferAttribute(H,X),Y)m7.fromBufferAttribute(J,X),c8.add(m7);W=Math.max(W,$.distanceToSquared(c8))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))l0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){l0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new i8(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let H=[],Y=[],X=new Uint8Array($.count);for(let D=0;D<$.count;D++)H[D]=new j,Y[D]=new j;let U=new j,G=new j,N=new j,E=new h0,F=new h0,q=new h0,M=new j,O=new j;function R(D,A,f){X[D]=X[A]=X[f]=1,U.fromBufferAttribute($,D),G.fromBufferAttribute($,A),N.fromBufferAttribute($,f),E.fromBufferAttribute(Z,D),F.fromBufferAttribute(Z,A),q.fromBufferAttribute(Z,f),G.sub(U),N.sub(U),F.sub(E),q.sub(E);let T=1/(F.x*q.y-q.x*F.y);if(!isFinite(T))return;M.copy(G).multiplyScalar(q.y).addScaledVector(N,-F.y).multiplyScalar(T),O.copy(N).multiplyScalar(F.x).addScaledVector(G,-q.x).multiplyScalar(T),H[D].add(M),H[A].add(M),H[f].add(M),Y[D].add(O),Y[A].add(O),Y[f].add(O)}let V=this.groups;if(V.length===0)V=[{start:0,count:J.count}];for(let D=0,A=V.length;D<A;++D){let f=V[D],T=f.start,h=f.count;for(let o=T,w=T+h;o<w;o+=3)R(J.getX(o+0),J.getX(o+1),J.getX(o+2))}let I=new j,B=new j,P=new j,z=new j;function L(D){P.fromBufferAttribute(W,D),z.copy(P);let A=H[D];I.copy(A),I.sub(P.multiplyScalar(P.dot(A))).normalize(),B.crossVectors(z,A);let T=B.dot(Y[D])<0?-1:1;K.setXYZW(D,I.x,I.y,I.z,T)}for(let D=0,A=$.count;D<A;++D)if(X[D])L(D);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new i8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let N=0,E=$.count;N<E;N++)$.setXYZ(N,0,0,0);let W=new j,Z=new j,K=new j,H=new j,Y=new j,X=new j,U=new j,G=new j;if(J)for(let N=0,E=J.count;N<E;N+=3){let F=J.getX(N+0),q=J.getX(N+1),M=J.getX(N+2);W.fromBufferAttribute(Q,F),Z.fromBufferAttribute(Q,q),K.fromBufferAttribute(Q,M),U.subVectors(K,Z),G.subVectors(W,Z),U.cross(G),H.fromBufferAttribute($,F),Y.fromBufferAttribute($,q),X.fromBufferAttribute($,M),H.add(U),Y.add(U),X.add(U),$.setXYZ(F,H.x,H.y,H.z),$.setXYZ(q,Y.x,Y.y,Y.z),$.setXYZ(M,X.x,X.y,X.z)}else for(let N=0,E=Q.count;N<E;N+=3)W.fromBufferAttribute(Q,N+0),Z.fromBufferAttribute(Q,N+1),K.fromBufferAttribute(Q,N+2),U.subVectors(K,Z),G.subVectors(W,Z),U.cross(G),$.setXYZ(N+0,U.x,U.y,U.z),$.setXYZ(N+1,U.x,U.y,U.z),$.setXYZ(N+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)c8.fromBufferAttribute(J,Q),c8.normalize(),J.setXYZ(Q,c8.x,c8.y,c8.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:G}=H,N=new X.constructor(Y.length*U),E=0,F=0;for(let q=0,M=Y.length;q<M;q++){if(H.isInterleavedBufferAttribute)E=Y[q]*H.data.stride+H.offset;else E=Y[q]*U;for(let O=0;O<U;O++)N[F++]=X[E++]}return new i8(N,U,G)}if(this.index===null)return y0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new V8,$=this.index.array,W=this.attributes;for(let H in W){let Y=W[H],X=J(Y,$);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let Y=[],X=Z[H];for(let U=0,G=X.length;U<G;U++){let N=X[U],E=J(N,$);Y.push(E)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let X=K[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let X=$[Y];J.data.attributes[Y]=X.toJSON(J.data)}let W={},Z=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let G=0,N=X.length;G<N;G++){let E=X[G];U.push(E.toJSON(J.data))}if(U.length>0)W[Y]=U,Z=!0}if(Z)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let X in W){let U=W[X];this.setAttribute(X,U.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let U=[],G=Z[X];for(let N=0,E=G.length;N<E;N++)U.push(G[N].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let G=K[X];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class GJ{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=X6()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let W=0,Z=this.stride;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=ZH(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),W=new this.constructor($,this.stride);return W.setUsage(this.usage),W}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=ZH(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function ZH(J){if(J.buffer._uuid===void 0)J.buffer._uuid=X6();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var N9=new j;class n6{constructor(J,Q,$,W=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=W,this._normalizationScale=J!==void 0?q$(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)N9.fromBufferAttribute(this,Q),N9.applyMatrix4(J),this.setXYZ(Q,N9.x,N9.y,N9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)N9.fromBufferAttribute(this,Q),N9.applyNormalMatrix(J),this.setXYZ(Q,N9.x,N9.y,N9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)N9.fromBufferAttribute(this,Q),N9.transformDirection(J),this.setXYZ(Q,N9.x,N9.y,N9.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){sJ("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return new i8(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new n6(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){sJ("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):yZ(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):fZ(J,this.data.array)}}var DW=new j,VU=new j,DU=new c0;class W6{constructor(J=new j(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=DW.subVectors($,Q).cross(VU.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let W=J.delta(DW),Z=this.normal.dot(W);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(W,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||DU.getNormalMatrix(J),W=this.coplanarPoint(DW).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var BU=0;class O9 extends Y6{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:BU++}),this.uuid=X6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new I0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){y0(`Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){y0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector2&&($&&$.isVector2)||W&&W.isEuler&&($&&$.isEuler)||W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(Z){let K=[];for(let H in Z){let Y=Z[H];delete Y.metadata,K.push(Y)}return K}if(Q){let Z=W(J.textures),K=W(J.images);if(Z.length>0)$.textures=Z;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new I0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new W6().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new h0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new h0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class WQ extends O9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new I0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var c7,bJ=new j,n7=new j,s7=new j,i7=new h0,xJ=new h0,SY=new u0,fQ=new j,gJ=new j,hQ=new j,KH=new h0,BW=new h0,HH=new h0;class D$ extends N8{constructor(J=new WQ){super();if(this.isSprite=!0,this.type="Sprite",c7===void 0){c7=new V8;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new GJ(Q,5);c7.setIndex([0,1,2,0,2,3]),c7.setAttribute("position",new n6($,3,0,!1)),c7.setAttribute("uv",new n6($,2,3,!1))}this.geometry=c7,this.material=J,this.center=new h0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)l0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(n7.setFromMatrixScale(this.matrixWorld),SY.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),s7.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)n7.multiplyScalar(-s7.z);let $=this.material.rotation,W,Z;if($!==0)Z=Math.cos($),W=Math.sin($);let K=this.center;bQ(fQ.set(-0.5,-0.5,0),s7,K,n7,W,Z),bQ(gJ.set(0.5,-0.5,0),s7,K,n7,W,Z),bQ(hQ.set(0.5,0.5,0),s7,K,n7,W,Z),KH.set(0,0),BW.set(1,0),HH.set(1,1);let H=J.ray.intersectTriangle(fQ,gJ,hQ,!1,bJ);if(H===null){if(bQ(gJ.set(-0.5,0.5,0),s7,K,n7,W,Z),BW.set(0,1),H=J.ray.intersectTriangle(fQ,hQ,gJ,!1,bJ),H===null)return}let Y=J.ray.origin.distanceTo(bJ);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:bJ.clone(),uv:A9.getInterpolation(bJ,fQ,gJ,hQ,KH,BW,HH,new h0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function bQ(J,Q,$,W,Z,K){if(i7.subVectors(J,$).addScalar(0.5).multiply(W),Z!==void 0)xJ.x=K*i7.x-Z*i7.y,xJ.y=Z*i7.x+K*i7.y;else xJ.copy(i7);J.copy(Q),J.x+=xJ.x,J.y+=xJ.y,J.applyMatrix4(SY)}var I6=new j,_W=new j,xQ=new j,gQ=new j;class EJ{constructor(J=new j,Q=new j(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,I6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=I6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return I6.copy(this.origin).addScaledVector(this.direction,Q),I6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){_W.copy(J).add(Q).multiplyScalar(0.5),xQ.copy(Q).sub(J).normalize(),gQ.copy(this.origin).sub(_W);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(xQ),H=gQ.dot(this.direction),Y=-gQ.dot(xQ),X=gQ.lengthSq(),U=Math.abs(1-K*K),G,N,E,F;if(U>0)if(G=K*Y-H,N=K*H-Y,F=Z*U,G>=0)if(N>=-F)if(N<=F){let q=1/U;G*=q,N*=q,E=G*(G+K*N+2*H)+N*(K*G+N+2*Y)+X}else N=Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;else N=-Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;else if(N<=-F)G=Math.max(0,-(-K*Z+H)),N=G>0?-Z:Math.min(Math.max(-Z,-Y),Z),E=-G*G+N*(N+2*Y)+X;else if(N<=F)G=0,N=Math.min(Math.max(-Z,-Y),Z),E=N*(N+2*Y)+X;else G=Math.max(0,-(K*Z+H)),N=G>0?Z:Math.min(Math.max(-Z,-Y),Z),E=-G*G+N*(N+2*Y)+X;else N=K>0?-Z:Z,G=Math.max(0,-(K*N+H)),E=-G*G+N*(N+2*Y)+X;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(W)W.copy(_W).addScaledVector(xQ,N);return E}intersectSphere(J,Q){if(J.radius<0)return null;I6.subVectors(J.center,this.origin);let $=I6.dot(this.direction),W=I6.dot(I6)-$*$,Z=J.radius*J.radius;if(W>Z)return null;let K=Math.sqrt(Z-W),H=$-K,Y=$+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,Z,K,H,Y,X=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,N=this.origin;if(X>=0)$=(J.min.x-N.x)*X,W=(J.max.x-N.x)*X;else $=(J.max.x-N.x)*X,W=(J.min.x-N.x)*X;if(U>=0)Z=(J.min.y-N.y)*U,K=(J.max.y-N.y)*U;else Z=(J.max.y-N.y)*U,K=(J.min.y-N.y)*U;if($>K||Z>W)return null;if(Z>$||isNaN($))$=Z;if(K<W||isNaN(W))W=K;if(G>=0)H=(J.min.z-N.z)*G,Y=(J.max.z-N.z)*G;else H=(J.max.z-N.z)*G,Y=(J.min.z-N.z)*G;if($>Y||H>W)return null;if(H>$||$!==$)$=H;if(Y<W||W!==W)W=Y;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,I6)!==null}intersectTriangle(J,Q,$,W,Z){let K=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,G=J.x-K.x,N=J.y-K.y,E=J.z-K.z,F=Q.x-K.x,q=Q.y-K.y,M=Q.z-K.z,O=$.x-K.x,R=$.y-K.y,V=$.z-K.z,I=Math.abs(Y),B=Math.abs(X),P=Math.abs(U),z,L,D,A,f,T,h,o,w,d,r,g;if(I>=B&&I>=P)if(D=Y,T=G,w=F,g=O,Y>=0)z=X,L=U,A=N,f=E,h=q,o=M,d=R,r=V;else z=U,L=X,A=E,f=N,h=M,o=q,d=V,r=R;else if(B>=P)if(D=X,T=N,w=q,g=R,X>=0)z=U,L=Y,A=E,f=G,h=M,o=F,d=V,r=O;else z=Y,L=U,A=G,f=E,h=F,o=M,d=O,r=V;else if(D=U,T=E,w=M,g=V,U>=0)z=Y,L=X,A=G,f=N,h=F,o=q,d=O,r=R;else z=X,L=Y,A=N,f=G,h=q,o=F,d=R,r=O;if(D===0)return null;let U0=z/D,c=L/D,e=1/D,H0=A-U0*T,S0=f-c*T,a=h-U0*w,K0=o-c*w,A0=d-U0*g,x0=r-c*g,g0=A0*K0-x0*a,T0=H0*x0-S0*A0,R8=a*S0-K0*H0;if(W){if(g0<0||T0<0||R8<0)return null}else if((g0<0||T0<0||R8<0)&&(g0>0||T0>0||R8>0))return null;let J8=g0+T0+R8;if(J8===0)return null;let o0=e*(g0*T+T0*w+R8*g);if(J8>0?o0<0:o0>0)return null;return this.at(o0/J8,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class X9 extends O9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new I0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new K9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var YH=new u0,O7=new EJ,pQ=new w9,XH=new j,lQ=new j,uQ=new j,dQ=new j,CW=new j,mQ=new j,UH=new j,cQ=new j;class n8 extends N8{constructor(J=new V8,Q=new X9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,W=$.attributes.position,Z=$.morphAttributes.position,K=$.morphTargetsRelative;Q.fromBufferAttribute(W,J);let H=this.morphTargetInfluences;if(Z&&H){mQ.set(0,0,0);for(let Y=0,X=Z.length;Y<X;Y++){let U=H[Y],G=Z[Y];if(U===0)continue;if(CW.fromBufferAttribute(G,J),K)mQ.addScaledVector(CW,U);else mQ.addScaledVector(CW.sub(Q),U)}Q.add(mQ)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.material,Z=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(pQ.copy($.boundingSphere),pQ.applyMatrix4(Z),O7.copy(J.ray).recast(J.near),pQ.containsPoint(O7.origin)===!1){if(O7.intersectSphere(pQ,XH)===null)return;if(O7.origin.distanceToSquared(XH)>(J.far-J.near)**2)return}if(YH.copy(Z).invert(),O7.copy(J.ray).applyMatrix4(YH),$.boundingBox!==null){if(O7.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,O7)}_computeIntersections(J,Q,$){let W,Z=this.geometry,K=this.material,H=Z.index,Y=Z.attributes.position,X=Z.attributes.uv,U=Z.attributes.uv1,G=Z.attributes.normal,N=Z.groups,E=Z.drawRange;if(H!==null)if(Array.isArray(K))for(let F=0,q=N.length;F<q;F++){let M=N[F],O=K[M.materialIndex],R=Math.max(M.start,E.start),V=Math.min(H.count,Math.min(M.start+M.count,E.start+E.count));for(let I=R,B=V;I<B;I+=3){let P=H.getX(I),z=H.getX(I+1),L=H.getX(I+2);if(W=nQ(this,O,J,$,X,U,G,P,z,L),W)W.faceIndex=Math.floor(I/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let F=Math.max(0,E.start),q=Math.min(H.count,E.start+E.count);for(let M=F,O=q;M<O;M+=3){let R=H.getX(M),V=H.getX(M+1),I=H.getX(M+2);if(W=nQ(this,K,J,$,X,U,G,R,V,I),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}else if(Y!==void 0)if(Array.isArray(K))for(let F=0,q=N.length;F<q;F++){let M=N[F],O=K[M.materialIndex],R=Math.max(M.start,E.start),V=Math.min(Y.count,Math.min(M.start+M.count,E.start+E.count));for(let I=R,B=V;I<B;I+=3){let P=I,z=I+1,L=I+2;if(W=nQ(this,O,J,$,X,U,G,P,z,L),W)W.faceIndex=Math.floor(I/3),W.face.materialIndex=M.materialIndex,Q.push(W)}}else{let F=Math.max(0,E.start),q=Math.min(Y.count,E.start+E.count);for(let M=F,O=q;M<O;M+=3){let R=M,V=M+1,I=M+2;if(W=nQ(this,K,J,$,X,U,G,R,V,I),W)W.faceIndex=Math.floor(M/3),Q.push(W)}}}}function _U(J,Q,$,W,Z,K,H,Y){let X;if(Q.side===1)X=W.intersectTriangle(H,K,Z,!0,Y);else X=W.intersectTriangle(Z,K,H,Q.side===0,Y);if(X===null)return null;cQ.copy(Y),cQ.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(cQ);if(U<$.near||U>$.far)return null;return{distance:U,point:cQ.clone(),object:J}}function nQ(J,Q,$,W,Z,K,H,Y,X,U){J.getVertexPosition(Y,lQ),J.getVertexPosition(X,uQ),J.getVertexPosition(U,dQ);let G=_U(J,Q,$,W,lQ,uQ,dQ,UH);if(G){let N=new j;if(A9.getBarycoord(UH,lQ,uQ,dQ,N),Z)G.uv=A9.getInterpolatedAttribute(Z,Y,X,U,N,new h0);if(K)G.uv1=A9.getInterpolatedAttribute(K,Y,X,U,N,new h0);if(H){if(G.normal=A9.getInterpolatedAttribute(H,Y,X,U,N,new j),G.normal.dot(W.direction)>0)G.normal.multiplyScalar(-1)}let E={a:Y,b:X,c:U,normal:new j,materialIndex:0};A9.getNormal(lQ,uQ,dQ,E.normal),G.face=E,G.barycoord=N}return G}var pJ=new q8,GH=new q8,EH=new q8,CU=new q8,NH=new u0,sQ=new j,IW=new w9,FH=new u0,PW=new EJ;class B$ extends n8{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new u0,this.bindMatrixInverse=new u0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new B9;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,sQ),this.boundingBox.expandByPoint(sQ)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new w9;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,sQ),this.boundingSphere.expandByPoint(sQ)}copy(J,Q){return super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}raycast(J,Q){let $=this.material,W=this.matrixWorld;if($===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(IW.copy(this.boundingSphere),IW.applyMatrix4(W),J.ray.intersectsSphere(IW)===!1)return;if(FH.copy(W).invert(),PW.copy(J.ray).applyMatrix4(FH),this.boundingBox!==null){if(PW.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,PW)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new q8,Q=this.geometry.attributes.skinWeight;for(let $=0,W=Q.count;$<W;$++){J.fromBufferAttribute(Q,$);let Z=1/J.manhattanLength();if(Z!==1/0)J.multiplyScalar(Z);else J.set(1,0,0,0);Q.setXYZW($,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else y0("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let $=this.skeleton,W=this.geometry;if(GH.fromBufferAttribute(W.attributes.skinIndex,J),EH.fromBufferAttribute(W.attributes.skinWeight,J),Q.isVector4)pJ.copy(Q),Q.set(0,0,0,0);else pJ.set(Q.x,Q.y,Q.z,1),Q.set(0,0,0);pJ.applyMatrix4(this.bindMatrix);for(let Z=0;Z<4;Z++){let K=EH.getComponent(Z);if(K!==0){let H=GH.getComponent(Z);NH.multiplyMatrices($.bones[H].matrixWorld,$.boneInverses[H]),Q.addScaledVector(CU.copy(pJ).applyMatrix4(NH),K)}}if(Q.isVector4)Q.w=pJ.w;return Q.applyMatrix4(this.bindMatrixInverse)}}class ZQ extends N8{constructor(){super();this.isBone=!0,this.type="Bone"}}class KQ extends T8{constructor(J=null,Q=1,$=1,W,Z,K,H,Y,X=1003,U=1003,G,N){super(null,K,H,Y,X,U,W,Z,G,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var qH=new u0,IU=new u0;class HQ{constructor(J=[],Q=[]){this.uuid=X6(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){y0("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let $=0,W=this.bones.length;$<W;$++)this.boneInverses.push(new u0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let $=new u0;if(this.bones[J])$.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push($)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($)$.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($){if($.parent&&$.parent.isBone)$.matrix.copy($.parent.matrixWorld).invert(),$.matrix.multiply($.matrixWorld);else $.matrix.copy($.matrixWorld);$.matrix.decompose($.position,$.quaternion,$.scale)}}}update(){let J=this.bones,Q=this.boneInverses,$=this.boneMatrices,W=this.boneTexture;for(let Z=0,K=J.length;Z<K;Z++){let H=J[Z]?J[Z].matrixWorld:IU;qH.multiplyMatrices(H,Q[Z]),qH.toArray($,Z*16)}if(W!==null)W.needsUpdate=!0}clone(){return new HQ(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let $=new KQ(Q,J,J,1023,1015);return $.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=$,this}getBoneByName(J){for(let Q=0,$=this.bones.length;Q<$;Q++){let W=this.bones[Q];if(W.name===J)return W}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let $=0,W=J.bones.length;$<W;$++){let Z=J.bones[$],K=Q[Z];if(K===void 0)y0("Skeleton: No bone found with UUID:",Z),K=new ZQ;this.bones.push(K),this.boneInverses.push(new u0().fromArray(J.boneInverses[$]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,$=this.boneInverses;for(let W=0,Z=Q.length;W<Z;W++){let K=Q[W];J.bones.push(K.uuid);let H=$[W];J.boneInverses.push(H.toArray())}return J}}class s6 extends i8{constructor(J,Q,$,W=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var o7=new u0,OH=new u0,iQ=[],RH=new B9,PU=new u0,lJ=new n8,uJ=new w9;class w6 extends n8{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new s6(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<$;W++)this.setMatrixAt(W,PU)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new B9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,o7),RH.copy(J.boundingBox).applyMatrix4(o7),this.boundingBox.union(RH)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new w9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,o7),uJ.copy(J.boundingSphere).applyMatrix4(o7),this.boundingSphere.union(uJ)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,Z=$.length+1,K=J*Z+1;for(let H=0;H<$.length;H++)$[H]=W[K+H]}raycast(J,Q){let $=this.matrixWorld,W=this.count;if(lJ.geometry=this.geometry,lJ.material=this.material,lJ.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(uJ.copy(this.boundingSphere),uJ.applyMatrix4($),J.ray.intersectsSphere(uJ)===!1)return;for(let Z=0;Z<W;Z++){this.getMatrixAt(Z,o7),OH.multiplyMatrices($,o7),lJ.matrixWorld=OH,lJ.raycast(J,iQ);for(let K=0,H=iQ.length;K<H;K++){let Y=iQ[K];Y.instanceId=Z,Y.object=this,Q.push(Y)}iQ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new s6(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,W=$.length+1;if(this.morphTexture===null)this.morphTexture=new KQ(new Float32Array(W*this.count),W,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let X=0;X<$.length;X++)K+=$[X];let H=this.geometry.morphTargetsRelative?1:1-K,Y=W*J;return Z[Y]=H,Z.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var R7=new w9,zU=new h0(0.5,0.5),oQ=new j;class V7{constructor(J=new W6,Q=new W6,$=new W6,W=new W6,Z=new W6,K=new W6){this.planes=[J,Q,$,W,Z,K]}set(J,Q,$,W,Z,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(W),H[4].copy(Z),H[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,Z=J.elements,K=Z[0],H=Z[1],Y=Z[2],X=Z[3],U=Z[4],G=Z[5],N=Z[6],E=Z[7],F=Z[8],q=Z[9],M=Z[10],O=Z[11],R=Z[12],V=Z[13],I=Z[14],B=Z[15];if(W[0].setComponents(X-K,E-U,O-F,B-R).normalize(),W[1].setComponents(X+K,E+U,O+F,B+R).normalize(),W[2].setComponents(X+H,E+G,O+q,B+V).normalize(),W[3].setComponents(X-H,E-G,O-q,B-V).normalize(),$)W[4].setComponents(Y,N,M,I).normalize(),W[5].setComponents(X-Y,E-N,O-M,B-I).normalize();else if(W[4].setComponents(X-Y,E-N,O-M,B-I).normalize(),Q===2000)W[5].setComponents(X+Y,E+N,O+M,B+I).normalize();else if(Q===2001)W[5].setComponents(Y,N,M,I).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();R7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();R7.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(R7)}intersectsSprite(J){R7.center.set(0,0,0);let Q=zU.distanceTo(J.center);return R7.radius=0.7071067811865476+Q,R7.applyMatrix4(J.matrixWorld),this.intersectsSphere(R7)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(oQ.x=W.normal.x>0?J.max.x:J.min.x,oQ.y=W.normal.y>0?J.max.y:J.min.y,oQ.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(oQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var LH=new u0;class _${constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let W=0;W<Q.length;W++){let Z=Q[W];if(LH.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[W]===void 0)$[W]=new V7;$[W].setFromProjectionMatrix(LH,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let W=0;W<J._count;W++){if(Q[W]===void 0)Q[W]=new V7;Q[W].copy($[W])}return this._count=J._count,this}clone(){return new _$().copy(this)}}class P7 extends O9{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new I0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var $$=new j,W$=new j,MH=new u0,dJ=new EJ,aQ=new w9,zW=new j,VH=new j;class NJ extends N8{constructor(J=new V8,Q=new P7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let W=1,Z=Q.count;W<Z;W++)$$.fromBufferAttribute(Q,W-1),W$.fromBufferAttribute(Q,W),$[W]=$[W-1],$[W]+=$$.distanceTo(W$);J.setAttribute("lineDistance",new Z8($,1))}else y0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Line.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(aQ.copy($.boundingSphere),aQ.applyMatrix4(W),aQ.radius+=Z,J.ray.intersectsSphere(aQ)===!1)return;MH.copy(W).invert(),dJ.copy(J.ray).applyMatrix4(MH);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=this.isLineSegments?2:1,U=$.index,N=$.attributes.position;if(U!==null){let E=Math.max(0,K.start),F=Math.min(U.count,K.start+K.count);for(let q=E,M=F-1;q<M;q+=X){let O=U.getX(q),R=U.getX(q+1),V=rQ(this,J,dJ,Y,O,R,q);if(V)Q.push(V)}if(this.isLineLoop){let q=U.getX(F-1),M=U.getX(E),O=rQ(this,J,dJ,Y,q,M,F-1);if(O)Q.push(O)}}else{let E=Math.max(0,K.start),F=Math.min(N.count,K.start+K.count);for(let q=E,M=F-1;q<M;q+=X){let O=rQ(this,J,dJ,Y,q,q+1,q);if(O)Q.push(O)}if(this.isLineLoop){let q=rQ(this,J,dJ,Y,F-1,E,F-1);if(q)Q.push(q)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function rQ(J,Q,$,W,Z,K,H){let Y=J.geometry.attributes.position;if($$.fromBufferAttribute(Y,Z),W$.fromBufferAttribute(Y,K),$.distanceSqToSegment($$,W$,zW,VH)>W)return;zW.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(zW);if(U<Q.near||U>Q.far)return;return{distance:U,point:VH.clone().applyMatrix4(J.matrixWorld),index:H,face:null,faceIndex:null,barycoord:null,object:J}}var DH=new j,BH=new j;class FJ extends NJ{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let W=0,Z=Q.count;W<Z;W+=2)DH.fromBufferAttribute(Q,W),BH.fromBufferAttribute(Q,W+1),$[W]=W===0?0:$[W-1],$[W+1]=$[W]+DH.distanceTo(BH);J.setAttribute("lineDistance",new Z8($,1))}else y0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class C$ extends NJ{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class YQ extends O9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new I0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var _H=new u0,TW=new EJ,tQ=new w9,eQ=new j;class qJ extends N8{constructor(J=new V8,Q=new YQ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Points.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(tQ.copy($.boundingSphere),tQ.applyMatrix4(W),tQ.radius+=Z,J.ray.intersectsSphere(tQ)===!1)return;_H.copy(W).invert(),TW.copy(J.ray).applyMatrix4(_H);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=$.index,G=$.attributes.position;if(X!==null){let N=Math.max(0,K.start),E=Math.min(X.count,K.start+K.count);for(let F=N,q=E;F<q;F++){let M=X.getX(F);eQ.fromBufferAttribute(G,M),CH(eQ,M,Y,W,J,Q,this)}}else{let N=Math.max(0,K.start),E=Math.min(G.count,K.start+K.count);for(let F=N,q=E;F<q;F++)eQ.fromBufferAttribute(G,F),CH(eQ,F,Y,W,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function CH(J,Q,$,W,Z,K,H){let Y=TW.distanceSqToPoint(J);if(Y<$){let X=new j;TW.closestPointToPoint(J,X),X.applyMatrix4(W);let U=Z.ray.origin.distanceTo(X);if(U<Z.near||U>Z.far)return;K.push({distance:U,distanceToRay:Math.sqrt(Y),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class I$ extends T8{constructor(J=[],Q=301,$,W,Z,K,H,Y,X,U){super(J,Q,$,W,Z,K,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class OJ extends T8{constructor(J,Q,$,W,Z,K,H,Y,X){super(J,Q,$,W,Z,K,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class r6 extends T8{constructor(J,Q,$=1014,W,Z,K,H=1003,Y=1003,X,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:G};super(N,W,Z,K,H,Y,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new JQ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class P$ extends r6{constructor(J,Q=1014,$=301,W,Z,K=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},G=[U,U,U,U,U,U];super(J,J,Q,$,W,Z,K,H,Y,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class z$ extends T8{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class t6 extends V8{constructor(J=1,Q=1,$=1,W=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:Z,depthSegments:K};let H=this;W=Math.floor(W),Z=Math.floor(Z),K=Math.floor(K);let Y=[],X=[],U=[],G=[],N=0,E=0;F("z","y","x",-1,-1,$,Q,J,K,Z,0),F("z","y","x",1,-1,$,Q,-J,K,Z,1),F("x","z","y",1,1,J,$,Q,W,K,2),F("x","z","y",1,-1,J,$,-Q,W,K,3),F("x","y","z",1,-1,J,Q,$,W,Z,4),F("x","y","z",-1,-1,J,Q,-$,W,Z,5),this.setIndex(Y),this.setAttribute("position",new Z8(X,3)),this.setAttribute("normal",new Z8(U,3)),this.setAttribute("uv",new Z8(G,2));function F(q,M,O,R,V,I,B,P,z,L,D){let A=I/z,f=B/L,T=I/2,h=B/2,o=P/2,w=z+1,d=L+1,r=0,g=0,U0=new j;for(let c=0;c<d;c++){let e=c*f-h;for(let H0=0;H0<w;H0++){let S0=H0*A-T;U0[q]=S0*R,U0[M]=e*V,U0[O]=o,X.push(U0.x,U0.y,U0.z),U0[q]=0,U0[M]=0,U0[O]=P>0?1:-1,U.push(U0.x,U0.y,U0.z),G.push(H0/z),G.push(1-c/L),r+=1}}for(let c=0;c<L;c++)for(let e=0;e<z;e++){let H0=N+e+w*c,S0=N+e+w*(c+1),a=N+(e+1)+w*(c+1),K0=N+(e+1)+w*c;Y.push(H0,S0,K0),Y.push(S0,a,K0),g+=6}H.addGroup(E,g,D),E+=g,N+=r}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new t6(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class z7 extends V8{constructor(J=1,Q=1,$=1,W=32,Z=1,K=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:W,heightSegments:Z,openEnded:K,thetaStart:H,thetaLength:Y};let X=this;W=Math.floor(W),Z=Math.floor(Z);let U=[],G=[],N=[],E=[],F=0,q=[],M=$/2,O=0;if(R(),K===!1){if(J>0)V(!0);if(Q>0)V(!1)}this.setIndex(U),this.setAttribute("position",new Z8(G,3)),this.setAttribute("normal",new Z8(N,3)),this.setAttribute("uv",new Z8(E,2));function R(){let I=new j,B=new j,P=0,z=(Q-J)/$;for(let L=0;L<=Z;L++){let D=[],A=L/Z,f=A*(Q-J)+J;for(let T=0;T<=W;T++){let h=T/W,o=h*Y+H,w=Math.sin(o),d=Math.cos(o);B.x=f*w,B.y=-A*$+M,B.z=f*d,G.push(B.x,B.y,B.z),I.set(w,z,d).normalize(),N.push(I.x,I.y,I.z),E.push(h,1-A),D.push(F++)}q.push(D)}for(let L=0;L<W;L++)for(let D=0;D<Z;D++){let A=q[D][L],f=q[D+1][L],T=q[D+1][L+1],h=q[D][L+1];if(J>0||D!==0)U.push(A,f,h),P+=3;if(Q>0||D!==Z-1)U.push(f,T,h),P+=3}X.addGroup(O,P,0),O+=P}function V(I){let B=F,P=new h0,z=new j,L=0,D=I===!0?J:Q,A=I===!0?1:-1;for(let T=1;T<=W;T++)G.push(0,M*A,0),N.push(0,A,0),E.push(0.5,0.5),F++;let f=F;for(let T=0;T<=W;T++){let o=T/W*Y+H,w=Math.cos(o),d=Math.sin(o);z.x=D*d,z.y=M*A,z.z=D*w,G.push(z.x,z.y,z.z),N.push(0,A,0),P.x=w*0.5+0.5,P.y=d*0.5*A+0.5,E.push(P.x,P.y),F++}for(let T=0;T<W;T++){let h=B+T,o=f+T;if(I===!0)U.push(o,o+1,h);else U.push(o+1,o,h);L+=3}X.addGroup(O,L,I===!0?1:2),O+=L}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new z7(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class k$ extends V8{constructor(J=[],Q=[],$=1,W=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:W};let Z=[],K=[];if(H(W),X($),U(),this.setAttribute("position",new Z8(Z,3)),this.setAttribute("normal",new Z8(Z.slice(),3)),this.setAttribute("uv",new Z8(K,2)),W===0)this.computeVertexNormals();else this.normalizeNormals();function H(R){let V=new j,I=new j,B=new j;for(let P=0;P<Q.length;P+=3)E(Q[P+0],V),E(Q[P+1],I),E(Q[P+2],B),Y(V,I,B,R)}function Y(R,V,I,B){let P=B+1,z=[];for(let L=0;L<=P;L++){z[L]=[];let D=R.clone().lerp(I,L/P),A=V.clone().lerp(I,L/P),f=P-L;for(let T=0;T<=f;T++)if(T===0&&L===P)z[L][T]=D;else z[L][T]=D.clone().lerp(A,T/f)}for(let L=0;L<P;L++)for(let D=0;D<2*(P-L)-1;D++){let A=Math.floor(D/2);if(D%2===0)N(z[L][A+1]),N(z[L+1][A]),N(z[L][A]);else N(z[L][A+1]),N(z[L+1][A+1]),N(z[L+1][A])}}function X(R){let V=new j;for(let I=0;I<Z.length;I+=3)V.x=Z[I+0],V.y=Z[I+1],V.z=Z[I+2],V.normalize().multiplyScalar(R),Z[I+0]=V.x,Z[I+1]=V.y,Z[I+2]=V.z}function U(){let R=new j;for(let V=0;V<Z.length;V+=3){R.x=Z[V+0],R.y=Z[V+1],R.z=Z[V+2];let I=M(R)/2/Math.PI+0.5,B=O(R)/Math.PI+0.5;K.push(I,1-B)}F(),G()}function G(){for(let R=0;R<K.length;R+=6){let V=K[R+0],I=K[R+2],B=K[R+4],P=Math.max(V,I,B),z=Math.min(V,I,B);if(P>0.9&&z<0.1){if(V<0.2)K[R+0]+=1;if(I<0.2)K[R+2]+=1;if(B<0.2)K[R+4]+=1}}}function N(R){Z.push(R.x,R.y,R.z)}function E(R,V){let I=R*3;V.x=J[I+0],V.y=J[I+1],V.z=J[I+2]}function F(){let R=new j,V=new j,I=new j,B=new j,P=new h0,z=new h0,L=new h0;for(let D=0,A=0;D<Z.length;D+=9,A+=6){R.set(Z[D+0],Z[D+1],Z[D+2]),V.set(Z[D+3],Z[D+4],Z[D+5]),I.set(Z[D+6],Z[D+7],Z[D+8]),P.set(K[A+0],K[A+1]),z.set(K[A+2],K[A+3]),L.set(K[A+4],K[A+5]),B.copy(R).add(V).add(I).divideScalar(3);let f=M(B);q(P,A+0,R,f),q(z,A+2,V,f),q(L,A+4,I,f)}}function q(R,V,I,B){if(B<0&&R.x===1)K[V]=R.x-1;if(I.x===0&&I.z===0)K[V]=B/2/Math.PI+0.5}function M(R){return Math.atan2(R.z,-R.x)}function O(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new k$(J.vertices,J.indices,J.radius,J.detail)}}class o8 extends V8{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let Z=J/2,K=Q/2,H=Math.floor($),Y=Math.floor(W),X=H+1,U=Y+1,G=J/H,N=Q/Y,E=[],F=[],q=[],M=[];for(let O=0;O<U;O++){let R=O*N-K;for(let V=0;V<X;V++){let I=V*G-Z;F.push(I,-R,0),q.push(0,0,1),M.push(V/H),M.push(1-O/Y)}}for(let O=0;O<Y;O++)for(let R=0;R<H;R++){let V=R+X*O,I=R+X*(O+1),B=R+1+X*(O+1),P=R+1+X*O;E.push(V,I,P),E.push(I,B,P)}this.setIndex(E),this.setAttribute("position",new Z8(F,3)),this.setAttribute("normal",new Z8(q,3)),this.setAttribute("uv",new Z8(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new o8(J.width,J.height,J.widthSegments,J.heightSegments)}}class a8 extends V8{constructor(J=1,Q=32,$=16,W=0,Z=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:Z,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(K+H,Math.PI),X=0,U=[],G=new j,N=new j,E=[],F=[],q=[],M=[];for(let O=0;O<=$;O++){let R=[],V=O/$,I=K+V*H,B=J*Math.cos(I),P=Math.sqrt(J*J-B*B),z=0;if(O===0&&K===0)z=0.5/Q;else if(O===$&&Y===Math.PI)z=-0.5/Q;for(let L=0;L<=Q;L++){let D=L/Q,A=W+D*Z;G.x=-P*Math.cos(A),G.y=B,G.z=P*Math.sin(A),F.push(G.x,G.y,G.z),N.copy(G).normalize(),q.push(N.x,N.y,N.z),M.push(D+z,1-V),R.push(X++)}U.push(R)}for(let O=0;O<$;O++)for(let R=0;R<Q;R++){let V=U[O][R+1],I=U[O][R],B=U[O+1][R],P=U[O+1][R+1];if(O!==0||K>0)E.push(V,I,P);if(O!==$-1||Y<Math.PI)E.push(I,B,P)}this.setIndex(E),this.setAttribute("position",new Z8(F,3)),this.setAttribute("normal",new Z8(q,3)),this.setAttribute("uv",new Z8(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a8(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class XQ extends k${constructor(J=1,Q=0){let $=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],W=[2,1,0,0,3,2,1,3,0,2,3,1];super($,W,J,Q);this.type="TetrahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new XQ(J.radius,J.detail)}}class UQ extends V8{constructor(J=1,Q=0.4,$=12,W=48,Z=Math.PI*2,K=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:W,arc:Z,thetaStart:K,thetaLength:H},$=Math.floor($),W=Math.floor(W);let Y=[],X=[],U=[],G=[],N=new j,E=new j,F=new j;for(let q=0;q<=$;q++){let M=K+q/$*H;for(let O=0;O<=W;O++){let R=O/W*Z;E.x=(J+Q*Math.cos(M))*Math.cos(R),E.y=(J+Q*Math.cos(M))*Math.sin(R),E.z=Q*Math.sin(M),X.push(E.x,E.y,E.z),N.x=J*Math.cos(R),N.y=J*Math.sin(R),F.subVectors(E,N).normalize(),U.push(F.x,F.y,F.z),G.push(O/W),G.push(q/$)}}for(let q=1;q<=$;q++)for(let M=1;M<=W;M++){let O=(W+1)*q+M-1,R=(W+1)*(q-1)+M-1,V=(W+1)*(q-1)+M,I=(W+1)*q+M;Y.push(O,R,I),Y.push(R,V,I)}this.setIndex(Y),this.setAttribute("position",new Z8(X,3)),this.setAttribute("normal",new Z8(U,3)),this.setAttribute("uv",new Z8(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new UQ(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function k7(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let Z=J[$][W];if(IH(Z))if(Z.isRenderTargetTexture)y0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=Z.clone();else if(Array.isArray(Z))if(IH(Z[0])){let K=[];for(let H=0,Y=Z.length;H<Y;H++)K[H]=Z[H].clone();Q[$][W]=K}else Q[$][W]=Z.slice();else Q[$][W]=Z}}return Q}function U9(J){let Q={};for(let $=0;$<J.length;$++){let W=k7(J[$]);for(let Z in W)Q[Z]=W[Z]}return Q}function IH(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function kU(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function gZ(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return t0.workingColorSpace}var jY={clone:k7,merge:U9},AU=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TU=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class r8 extends O9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AU,this.fragmentShader=TU,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=k7(J.uniforms),this.uniformsGroups=kU(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let K=this.uniforms[W].value;if(K&&K.isTexture)Q.uniforms[W]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[W]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[W]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[W]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[W]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[W]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[W]={type:"m4",value:K.toArray()};else Q.uniforms[W]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let W=J.uniforms[$];switch(this.uniforms[$]={},W.type){case"t":this.uniforms[$].value=Q[W.value]||null;break;case"c":this.uniforms[$].value=new I0().setHex(W.value);break;case"v2":this.uniforms[$].value=new h0().fromArray(W.value);break;case"v3":this.uniforms[$].value=new j().fromArray(W.value);break;case"v4":this.uniforms[$].value=new q8().fromArray(W.value);break;case"m3":this.uniforms[$].value=new c0().fromArray(W.value);break;case"m4":this.uniforms[$].value=new u0().fromArray(W.value);break;default:this.uniforms[$].value=W.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class pZ extends r8{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class g9 extends O9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new I0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new I0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new h0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new K9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class _9 extends g9{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new h0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Q8(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new I0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new I0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new I0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return L7('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){L7('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class t9 extends O9{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new I0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new I0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new h0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new K9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class lZ extends O9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class uZ extends O9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function c6(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function mJ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}function wU(J){function Q(Z,K){return J[Z]-J[K]}let $=J.length,W=Array($);for(let Z=0;Z!==$;++Z)W[Z]=Z;return W.sort(Q),W}function PH(J,Q,$){let W=J.length,Z=new J.constructor(W);for(let K=0,H=0;H!==W;++K){let Y=$[K]*Q;for(let X=0;X!==Q;++X)Z[H++]=J[Y+X]}return Z}function SU(J,Q,$,W){let Z=1,K=J[0];while(K!==void 0&&K[W]===void 0)K=J[Z++];if(K===void 0)return;let H=K[W];if(H===void 0)return;if(Array.isArray(H))do{if(H=K[W],H!==void 0)Q.push(K.time),$.push(...H);K=J[Z++]}while(K!==void 0);else if(H.toArray!==void 0)do{if(H=K[W],H!==void 0)Q.push(K.time),H.toArray($,$.length);K=J[Z++]}while(K!==void 0);else do{if(H=K[W],H!==void 0)Q.push(K.time),$.push(H);K=J[Z++]}while(K!==void 0)}class S6{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],Z=Q[$-1];J:{Q:{let K;$:{W:if(!(J<W)){for(let H=$+2;;){if(W===void 0){if(J<Z)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=W,W=Q[++$],J<W)break Q}K=Q.length;break $}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let Y=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(W=Z,Z=Q[--$-1],J>=Z)break Q}K=$,$=0;break $}break J}while($<K){let H=$+K>>>1;if(J<Q[H])K=H;else $=H+1}if(W=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,W)}return this.interpolate_($,Z,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W;for(let K=0;K!==W;++K)Q[K]=$[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class dZ extends S6{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,Z=J-2,K=J+1,H=W[Z],Y=W[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=W.length-2,H=Q+W[Z]-W[Z+1];break;default:Z=J,H=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*$-Q;break;case 2402:K=1,Y=$+W[1]-W[0];break;default:K=J-1,Y=Q}let X=($-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(Y-$),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,G=this._offsetNext,N=this._weightPrev,E=this._weightNext,F=($-Q)/(W-Q),q=F*F,M=q*F,O=-N*M+2*N*q-N*F,R=(1+N)*M+(-1.5-2*N)*q+(-0.5+N)*F+1,V=(-1-E)*M+(1.5+E)*q+0.5*F,I=E*M-E*q;for(let B=0;B!==H;++B)Z[B]=O*K[U+B]+R*K[X+B]+V*K[Y+B]+I*K[G+B];return Z}}class A$ extends S6{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=($-Q)/(W-Q),G=1-U;for(let N=0;N!==H;++N)Z[N]=K[X+N]*G+K[Y+N]*U;return Z}}class mZ extends S6{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class cZ extends S6{interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,G=this.outTangents;if(!U||!G){let F=($-Q)/(W-Q),q=1-F;for(let M=0;M!==H;++M)Z[M]=K[X+M]*q+K[Y+M]*F;return Z}let N=H*2,E=J-1;for(let F=0;F!==H;++F){let q=K[X+F],M=K[Y+F],O=E*N+F*2,R=G[O],V=G[O+1],I=J*N+F*2,B=U[I],P=U[I+1],z=vU($,Q,R,B,W);Z[F]=vY(z,q,V,P,M)}return Z}}function vY(J,Q,$,W,Z){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*W+J*J*J*Z}function jU(J,Q,$,W,Z){let K=1-J;return 3*K*K*($-Q)+6*K*J*(W-$)+3*J*J*(Z-W)}function vU(J,Q,$,W,Z){let K=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let Y=vY(K,Q,$,W,Z)-J;if(Math.abs(Y)<0.0000000001)break;let X=jU(K,Q,$,W,Z);if(Math.abs(X)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Y/X))}return K}class S9{constructor(J,Q,$,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=c6(Q,this.TimeBufferType),this.values=c6($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:c6(J.times,Array),values:c6(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W;if(mJ(J.settings))$.settings={inTangents:c6(J.settings.inTangents,Array),outTangents:c6(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new mZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new A$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new dZ(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new cZ(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return y0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J;if(mJ(this.settings))zH(this.settings.inTangents,J),zH(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J;if(mJ(this.settings))kH(this.settings.inTangents,J),kH(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,W=$.length,Z=0,K=W-1;while(Z!==W&&$[Z]<J)++Z;while(K!==-1&&$[K]>Q)--K;if(++K,Z!==0||K!==W){if(Z>=K)K=Math.max(K,1),Z=K-1;let H=this.getValueSize();this.times=$.slice(Z,K),this.values=this.values.slice(Z*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)l0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,Z=$.length;if(Z===0)l0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==Z;H++){let Y=$[H];if(typeof Y==="number"&&isNaN(Y)){l0("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){l0("KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if(W!==void 0){if(m5(W))for(let H=0,Y=W.length;H!==Y;++H){let X=W[H];if(isNaN(X)){l0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let H=1;H<Z;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!W){let G=H*$,N=G-$,E=G+$;for(let F=0;F!==$;++F){let q=Q[G+F];if(q!==Q[N+F]||q!==Q[E+F]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let G=H*$,N=K*$;for(let E=0;E!==$;++E)Q[N+E]=Q[G+E]}++K}}if(Z>0){J[K]=J[Z];for(let H=Z*$,Y=K*$,X=0;X!==$;++X)Q[Y+X]=Q[H+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);if(W.createInterpolant=this.createInterpolant,mJ(this.settings))W.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return W}}function zH(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]+=Q}function kH(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]*=Q}S9.prototype.ValueTypeName="";S9.prototype.TimeBufferType=Float32Array;S9.prototype.ValueBufferType=Float32Array;S9.prototype.DefaultInterpolation=2301;class e6 extends S9{constructor(J,Q,$){super(J,Q,$)}}e6.prototype.ValueTypeName="bool";e6.prototype.ValueBufferType=Array;e6.prototype.DefaultInterpolation=2300;e6.prototype.InterpolantFactoryMethodLinear=void 0;e6.prototype.InterpolantFactoryMethodSmooth=void 0;class T$ extends S9{constructor(J,Q,$,W){super(J,Q,$,W)}}T$.prototype.ValueTypeName="color";class J7 extends S9{constructor(J,Q,$,W){super(J,Q,$,W)}}J7.prototype.ValueTypeName="number";class nZ extends S6{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=($-Q)/(W-Q),X=J*H;for(let U=X+H;X!==U;X+=4)I8.slerpFlat(Z,0,K,X-H,K,X,Y);return Z}}class Q7 extends S9{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new nZ(this.times,this.values,this.getValueSize(),J)}}Q7.prototype.ValueTypeName="quaternion";Q7.prototype.InterpolantFactoryMethodSmooth=void 0;class $7 extends S9{constructor(J,Q,$){super(J,Q,$)}}$7.prototype.ValueTypeName="string";$7.prototype.ValueBufferType=Array;$7.prototype.DefaultInterpolation=2300;$7.prototype.InterpolantFactoryMethodLinear=void 0;$7.prototype.InterpolantFactoryMethodSmooth=void 0;class A7 extends S9{constructor(J,Q,$,W){super(J,Q,$,W)}}A7.prototype.ValueTypeName="vector";class $J{constructor(J="",Q=-1,$=[],W=2500){if(this.name=J,this.tracks=$,this.duration=Q,this.blendMode=W,this.uuid=X6(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],$=J.tracks,W=1/(J.fps||1);for(let K=0,H=$.length;K!==H;++K)Q.push(fU($[K]).scale(W));let Z=new this(J.name,J.duration,Q,J.blendMode);return Z.uuid=J.uuid,Z.userData=JSON.parse(J.userData||"{}"),Z}static toJSON(J){let Q=[],$=J.tracks,W={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let Z=0,K=$.length;Z!==K;++Z)Q.push(S9.toJSON($[Z]));return W}static CreateFromMorphTargetSequence(J,Q,$,W){let Z=Q.length,K=[];for(let H=0;H<Z;H++){let Y=[],X=[];Y.push((H+Z-1)%Z,H,(H+1)%Z),X.push(0,1,0);let U=wU(Y);if(Y=PH(Y,1,U),X=PH(X,1,U),!W&&Y[0]===0)Y.push(Z),X.push(X[0]);K.push(new J7(".morphTargetInfluences["+Q[H].name+"]",Y,X).scale(1/$))}return new this(J,-1,K)}static findByName(J,Q){let $=J;if(!Array.isArray(J)){let W=J;$=W.geometry&&W.geometry.animations||W.animations}for(let W=0;W<$.length;W++)if($[W].name===Q)return $[W];return null}static CreateClipsFromMorphTargetSequences(J,Q,$){let W={},Z=/^([\w-]*?)([\d]+)$/;for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=X.name.match(Z);if(U&&U.length>1){let G=U[1],N=W[G];if(!N)W[G]=N=[];N.push(X)}}let K=[];for(let H in W)K.push(this.CreateFromMorphTargetSequence(H,W[H],Q,$));return K}resetDuration(){let J=this.tracks,Q=0;for(let $=0,W=J.length;$!==W;++$){let Z=this.tracks[$];Q=Math.max(Q,Z.times[Z.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let $=0;$<this.tracks.length;$++)J.push(this.tracks[$].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function yU(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return J7;case"vector":case"vector2":case"vector3":case"vector4":return A7;case"color":return T$;case"quaternion":return Q7;case"bool":case"boolean":return e6;case"string":return $7}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function fU(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=yU(J.type);if(J.times===void 0){let W=[],Z=[];SU(J.keys,W,Z,"value"),J.times=W,J.values=Z}let $;if(Q.parse!==void 0)$=Q.parse(J);else $=new Q(J.name,J.times,J.values,J.interpolation);if(mJ(J.settings))$.settings={inTangents:c6(J.settings.inTangents,Float32Array),outTangents:c6(J.settings.outTangents,Float32Array)};return $}var Z6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(AH(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(AH(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function AH(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class sZ{constructor(J,Q,$){let W=this,Z=!1,K=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,Z===!1){if(W.onStart!==void 0)W.onStart(U,K,H)}Z=!0},this.itemEnd=function(U){if(K++,W.onProgress!==void 0)W.onProgress(U,K,H);if(K===H){if(Z=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,G){return X.push(U,G),this},this.removeHandler=function(U){let G=X.indexOf(U);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(U){for(let G=0,N=X.length;G<N;G+=2){let E=X[G],F=X[G+1];if(E.global)E.lastIndex=0;if(E.test(U))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var yY=new sZ;class j6{constructor(J){if(this.manager=J!==void 0?J:yY,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,Z){$.load(J,W,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}j6.DEFAULT_MATERIAL_NAME="__DEFAULT";var P6={};class fY extends Error{constructor(J,Q){super(J);this.response=Q}}class GQ extends j6{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=Z6.get(`file:${J}`);if(Z!==void 0){this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0);return}if(P6[J]!==void 0){P6[J].push({onLoad:Q,onProgress:$,onError:W});return}P6[J]=[],P6[J].push({onLoad:Q,onProgress:$,onError:W});let K=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),H=this.mimeType,Y=this.responseType;fetch(K).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)y0("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||X.body===void 0||X.body.getReader===void 0)return X;let U=P6[J],G=X.body.getReader(),N=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),E=N?parseInt(N):0,F=E!==0,q=0,M=new ReadableStream({start(O){R();function R(){G.read().then(({done:V,value:I})=>{if(V)O.close();else{q+=I.byteLength;let B=new ProgressEvent("progress",{lengthComputable:F,loaded:q,total:E});for(let P=0,z=U.length;P<z;P++){let L=U[P];if(L.onProgress)L.onProgress(B)}O.enqueue(I),R()}},(V)=>{O.error(V)})}}});return new Response(M)}else throw new fY(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(Y){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((U)=>{return new DOMParser().parseFromString(U,H)});case"json":return X.json();default:if(H==="")return X.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(H),N=G&&G[1]?G[1].toLowerCase():void 0,E=new TextDecoder(N);return X.arrayBuffer().then((F)=>E.decode(F))}}}).then((X)=>{Z6.add(`file:${J}`,X);let U=P6[J];delete P6[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onLoad)E.onLoad(X)}}).catch((X)=>{let U=P6[J];if(U===void 0)throw this.manager.itemError(J),X;delete P6[J];for(let G=0,N=U.length;G<N;G++){let E=U[G];if(E.onError)E.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var a7=new WeakMap;class iZ extends j6{constructor(J){super(J)}load(J,Q,$,W){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=Z6.get(`image:${J}`);if(K!==void 0){if(K.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);else{let G=a7.get(K);if(G===void 0)G=[],a7.set(K,G);G.push({onLoad:Q,onError:W})}return K}let H=JJ("img");function Y(){if(U(),Q)Q(this);let G=a7.get(this)||[];for(let N=0;N<G.length;N++){let E=G[N];if(E.onLoad)E.onLoad(this)}a7.delete(this),Z.manager.itemEnd(J)}function X(G){if(U(),W)W(G);Z6.remove(`image:${J}`);let N=a7.get(this)||[];for(let E=0;E<N.length;E++){let F=N[E];if(F.onError)F.onError(G)}a7.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){H.removeEventListener("load",Y,!1),H.removeEventListener("error",X,!1)}if(H.addEventListener("load",Y,!1),H.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return Z6.add(`image:${J}`,H),Z.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class RJ extends j6{constructor(J){super(J)}load(J,Q,$,W){let Z=new T8,K=new iZ(this.manager);return K.setPriority(this.priority),K.setCache(this.cache),K.setCrossOrigin(this.crossOrigin),K.setPath(this.path),K.load(J,function(H){if(Z.image=H,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,W),Z}}class LJ extends N8{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new I0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class w$ extends LJ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(N8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new I0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var kW=new u0,TH=new j,wH=new j;class EQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new h0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new u0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new V7,this._frameExtents=new h0(1,1),this._viewportCount=1,this._viewports=[new q8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;TH.setFromMatrixPosition(J.matrixWorld),Q.position.copy(TH),wH.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(wH),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,W){kW.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(kW,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=W?W.z/Z.x:1,H=W?W.w/Z.y:1,Y=W?W.x/Z.x:0,X=W?W.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(kW)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var J$=new j,Q$=new I8,$6=new j;class S$ extends N8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new u0,this.projectionMatrix=new u0,this.projectionMatrixInverse=new u0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(J$,Q$,$6),$6.x===1&&$6.y===1&&$6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(J$,Q$,$6.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(J$,Q$,$6),$6.x===1&&$6.y===1&&$6.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(J$,Q$,$6.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var m6=new j,SH=new h0,jH=new h0;class x8 extends S${constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=M7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(cJ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return M7*2*Math.atan(Math.tan(cJ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){m6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(m6.x,m6.y).multiplyScalar(-J/m6.z),m6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(m6.x,m6.y).multiplyScalar(-J/m6.z)}getViewSize(J,Q){return this.getViewBounds(J,SH,jH),Q.subVectors(jH,SH)}setViewOffset(J,Q,$,W,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(cJ*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,Z=-0.5*W,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=K;Z+=K.offsetX*W/Y,Q-=K.offsetY*$/X,W*=K.width/Y,$*=K.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class hY extends EQ{constructor(){super(new x8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=M7*2*J.angle*this.focus,W=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if($!==Q.fov||W!==Q.aspect||Z!==Q.far)Q.fov=$,Q.aspect=W,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class j$ extends LJ{constructor(J,Q,$=0,W=Math.PI/3,Z=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(N8.DEFAULT_UP),this.updateMatrix(),this.target=new N8,this.distance=$,this.angle=W,this.penumbra=Z,this.decay=K,this.map=null,this.shadow=new hY}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class bY extends EQ{constructor(){super(new x8(90,1,0.5,500));this.isPointLightShadow=!0}}class MJ extends LJ{constructor(J,Q,$=0,W=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=W,this.shadow=new bY}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class VJ extends S${constructor(J=-1,Q=1,$=1,W=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,Z=$-J,K=$+J,H=W+Q,Y=W-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,K=Z+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class xY extends EQ{constructor(){super(new VJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class W7 extends LJ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(N8.DEFAULT_UP),this.updateMatrix(),this.target=new N8,this.shadow=new xY}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class Z7{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}var AW=new WeakMap;class v$ extends j6{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")y0("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")y0("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,K=Z6.get(`image-bitmap:${J}`);if(K!==void 0){if(Z.manager.itemStart(J),K.then){K.then((X)=>{if(AW.has(K)===!0){if(W)W(AW.get(K));Z.manager.itemError(J),Z.manager.itemEnd(J)}else{if(Q)Q(X);Z.manager.itemEnd(J)}});return}setTimeout(function(){if(Q)Q(K);Z.manager.itemEnd(J)},0);return}let H={};H.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",H.headers=this.requestHeader,H.priority=this.priority,H.cache=this.cache,H.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Y=fetch(J,H).then(function(X){return X.blob()}).then(function(X){return createImageBitmap(X,Object.assign({},Z.options,{colorSpaceConversion:"none"}))}).then(function(X){if(Z6.add(`image-bitmap:${J}`,X),Q)Q(X);return Z.manager.itemEnd(J),X}).catch(function(X){if(W)W(X);AW.set(Y,X),Z6.remove(`image-bitmap:${J}`),Z.manager.itemError(J),Z.manager.itemEnd(J)});Z6.add(`image-bitmap:${J}`,Y),Z.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var r7=-90,t7=1;class NQ extends N8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new x8(r7,t7,J,Q);W.layers=this.layers,this.add(W);let Z=new x8(r7,t7,J,Q);Z.layers=this.layers,this.add(Z);let K=new x8(r7,t7,J,Q);K.layers=this.layers,this.add(K);let H=new x8(r7,t7,J,Q);H.layers=this.layers,this.add(H);let Y=new x8(r7,t7,J,Q);Y.layers=this.layers,this.add(Y);let X=new x8(r7,t7,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,Z,K,H,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,H,Y,X,U]=this.children,G=J.getRenderTarget(),N=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let q=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,W),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=q,J.setRenderTarget($,5,W),M&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(G,N,E),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class oZ extends x8{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}class aZ{constructor(J,Q,$){this.binding=J,this.valueSize=$;let W,Z,K;switch(Q){case"quaternion":W=this._slerp,Z=this._slerpAdditive,K=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array($*6),this._workIndex=5;break;case"string":case"bool":W=this._select,Z=this._select,K=this._setAdditiveIdentityOther,this.buffer=Array($*5);break;default:W=this._lerp,Z=this._lerpAdditive,K=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array($*5)}this._mixBufferRegion=W,this._mixBufferRegionAdditive=Z,this._setIdentity=K,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(J,Q){let $=this.buffer,W=this.valueSize,Z=J*W+W,K=this.cumulativeWeight;if(K===0){for(let H=0;H!==W;++H)$[Z+H]=$[H];K=Q}else{K+=Q;let H=Q/K;this._mixBufferRegion($,Z,0,H,W)}this.cumulativeWeight=K}accumulateAdditive(J){let Q=this.buffer,$=this.valueSize,W=$*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive(Q,W,0,J,$),this.cumulativeWeightAdditive+=J}apply(J){let Q=this.valueSize,$=this.buffer,W=J*Q+Q,Z=this.cumulativeWeight,K=this.cumulativeWeightAdditive,H=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,Z<1){let Y=Q*this._origIndex;this._mixBufferRegion($,W,Y,1-Z,Q)}if(K>0)this._mixBufferRegionAdditive($,W,this._addIndex*Q,1,Q);for(let Y=Q,X=Q+Q;Y!==X;++Y)if($[Y]!==$[Y+Q]){H.setValue($,W);break}}saveOriginalState(){let J=this.binding,Q=this.buffer,$=this.valueSize,W=$*this._origIndex;J.getValue(Q,W);for(let Z=$,K=W;Z!==K;++Z)Q[Z]=Q[W+Z%$];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let J=this.valueSize*3;this.binding.setValue(this.buffer,J)}_setAdditiveIdentityNumeric(){let J=this._addIndex*this.valueSize,Q=J+this.valueSize;for(let $=J;$<Q;$++)this.buffer[$]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let J=this._origIndex*this.valueSize,Q=this._addIndex*this.valueSize;for(let $=0;$<this.valueSize;$++)this.buffer[Q+$]=this.buffer[J+$]}_select(J,Q,$,W,Z){if(W>=0.5)for(let K=0;K!==Z;++K)J[Q+K]=J[$+K]}_slerp(J,Q,$,W){I8.slerpFlat(J,Q,J,Q,J,$,W)}_slerpAdditive(J,Q,$,W,Z){let K=this._workIndex*Z;I8.multiplyQuaternionsFlat(J,K,J,Q,J,$),I8.slerpFlat(J,Q,J,Q,J,K,W)}_lerp(J,Q,$,W,Z){let K=1-W;for(let H=0;H!==Z;++H){let Y=Q+H;J[Y]=J[Y]*K+J[$+H]*W}}_lerpAdditive(J,Q,$,W,Z){for(let K=0;K!==Z;++K){let H=Q+K;J[H]=J[H]+J[$+K]*W}}}var rZ="\\[\\]\\.:\\/",hU=new RegExp("["+rZ+"]","g"),tZ="[^"+rZ+"]",bU="[^"+rZ.replace("\\.","")+"]",xU=/((?:WC+[\/:])*)/.source.replace("WC",tZ),gU=/(WCOD+)?/.source.replace("WCOD",bU),pU=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tZ),lU=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tZ),uU=new RegExp("^"+xU+gU+pU+lU+"$"),dU=["material","materials","bones","map"];class gY{constructor(J,Q,$){let W=$||E8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,Z=$.length;W!==Z;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class E8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||E8.parseTrackName(Q),this.node=E8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new E8(J,Q,$);else return new E8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(hU,"")}static parseTrackName(J){let Q=uU.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let Z=$.nodeName.substring(W+1);if(dU.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let K=0;K<Z.length;K++){let H=Z[K];if(H.name===Q||H.uuid===Q)return H;let Y=$(H.children);if(Y)return Y}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,Z=Q.propertyIndex;if(!J)J=E8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){y0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){l0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){l0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){l0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){l0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){l0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){l0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){l0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[W];if(K===void 0){let X=Q.nodeName;l0("PropertyBinding: Trying to update property for track: "+X+"."+W+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){l0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){l0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=W;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}E8.Composite=gY;E8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};E8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};E8.prototype.GetterByBindingType=[E8.prototype._getValue_direct,E8.prototype._getValue_array,E8.prototype._getValue_arrayElement,E8.prototype._getValue_toArray];E8.prototype.SetterByBindingTypeAndVersioning=[[E8.prototype._setValue_direct,E8.prototype._setValue_direct_setNeedsUpdate,E8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[E8.prototype._setValue_array,E8.prototype._setValue_array_setNeedsUpdate,E8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[E8.prototype._setValue_arrayElement,E8.prototype._setValue_arrayElement_setNeedsUpdate,E8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[E8.prototype._setValue_fromArray,E8.prototype._setValue_fromArray_setNeedsUpdate,E8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class eZ{constructor(J,Q,$=null,W=Q.blendMode){this._mixer=J,this._clip=Q,this._localRoot=$,this.blendMode=W;let Z=Q.tracks,K=Z.length,H=Array(K),Y={endingStart:2400,endingEnd:2400};for(let X=0;X!==K;++X){let U=Z[X].createInterpolant(null);H[X]=U,U.settings=Y}this._interpolantSettings=Y,this._interpolants=H,this._propertyBindings=Array(K),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(J){return this._startTime=J,this}setLoop(J,Q){return this.loop=J,this.repetitions=Q,this}setEffectiveWeight(J){return this.weight=J,this._effectiveWeight=this.enabled?J:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(J){return this._scheduleFading(J,0,1)}fadeOut(J){return this._scheduleFading(J,1,0)}crossFadeFrom(J,Q,$=!1){if(J.fadeOut(Q),this.fadeIn(Q),$===!0){let W=this._clip.duration,Z=J._clip.duration,K=Z/W,H=W/Z;J._restoreTimeScale=J.timeScale,this._restoreTimeScale=this.timeScale,J.warp(1,K,Q),this.warp(H,1,Q)}return this}crossFadeTo(J,Q,$=!1){return J.crossFadeFrom(this,Q,$)}stopFading(){let J=this._weightInterpolant;if(J!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}setEffectiveTimeScale(J){return this.timeScale=J,this._effectiveTimeScale=this.paused?0:J,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(J){return this.timeScale=this._clip.duration/J,this.stopWarping()}syncWith(J){return this.time=J.time,this.timeScale=J.timeScale,this.stopWarping()}halt(J){return this.warp(this._effectiveTimeScale,0,J)}warp(J,Q,$){let W=this._mixer,Z=W.time,K=this.timeScale,H=this._timeScaleInterpolant;if(H===null)H=W._lendControlInterpolant(),this._timeScaleInterpolant=H;let{parameterPositions:Y,sampleValues:X}=H;return Y[0]=Z,Y[1]=Z+$,X[0]=J/K,X[1]=Q/K,this}stopWarping(){let J=this._timeScaleInterpolant;if(J!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(J,Q,$,W){if(!this.enabled){this._updateWeight(J);return}let Z=this._startTime;if(Z!==null){let Y=(J-Z)*$;if(Y<0||$===0)Q=0;else this._startTime=null,Q=$*Y}Q*=this._updateTimeScale(J);let K=this._updateTime(Q),H=this._updateWeight(J);if(H>0){let Y=this._interpolants,X=this._propertyBindings;switch(this.blendMode){case 2501:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(K),X[U].accumulateAdditive(H);break;case 2500:default:for(let U=0,G=Y.length;U!==G;++U)Y[U].evaluate(K),X[U].accumulate(W,H)}}}_updateWeight(J){let Q=0;if(this.enabled){Q=this.weight;let $=this._weightInterpolant;if($!==null){let W=$.evaluate(J)[0];if(Q*=W,J>$.parameterPositions[1]){if(this.stopFading(),W===0)this.enabled=!1}}}return this._effectiveWeight=Q,Q}_updateTimeScale(J){let Q=0;if(!this.paused){Q=this.timeScale;let $=this._timeScaleInterpolant;if($!==null){let W=$.evaluate(J)[0];if(Q*=W,J>$.parameterPositions[1]){if(Q===0)this.paused=!0;else{if(this._restoreTimeScale!==null)Q=this._restoreTimeScale;this.timeScale=Q}this.stopWarping()}}}return this._effectiveTimeScale=Q,Q}_updateTime(J){let Q=this._clip.duration,$=this.loop,W=this.time+J,Z=this._loopCount,K=$===2202;if(J===0){if(Z===-1)return W;return K&&(Z&1)===1?Q-W:W}if($===2200){if(Z===-1)this._loopCount=0,this._setEndings(!0,!0,!1);J:{if(W>=Q)W=Q;else if(W<0)W=0;else{this.time=W;break J}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=W,this._mixer.dispatchEvent({type:"finished",action:this,direction:J<0?-1:1})}}else{if(Z===-1)if(J>=0)Z=0,this._setEndings(!0,this.repetitions===0,K);else this._setEndings(this.repetitions===0,!0,K);if(W>=Q||W<0){let H=Math.floor(W/Q);W-=Q*H,Z+=Math.abs(H);let Y=this.repetitions-Z;if(Y<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;W=J>0?Q:0,this.time=W,this._mixer.dispatchEvent({type:"finished",action:this,direction:J>0?1:-1})}else{if(Y===1){let X=J<0;this._setEndings(X,!X,K)}else this._setEndings(!1,!1,K);this._loopCount=Z,this.time=W,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:H})}}else this._loopCount=Z,this.time=W;if(K&&(Z&1)===1)return Q-W}return W}_setEndings(J,Q,$){let W=this._interpolantSettings;if($)W.endingStart=2401,W.endingEnd=2401;else{if(J)W.endingStart=this.zeroSlopeAtStart?2401:2400;else W.endingStart=2402;if(Q)W.endingEnd=this.zeroSlopeAtEnd?2401:2400;else W.endingEnd=2402}}_scheduleFading(J,Q,$){let W=this._mixer,Z=W.time,K=this._weightInterpolant;if(K===null)K=W._lendControlInterpolant(),this._weightInterpolant=K;let{parameterPositions:H,sampleValues:Y}=K;return H[0]=Z,Y[0]=Q,H[1]=Z+J,Y[1]=$,this}}var mU=new Float32Array(1);class y$ extends Y6{constructor(J){super();if(this._root=J,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(J,Q){let $=J._localRoot||this._root,W=J._clip.tracks,Z=W.length,K=J._propertyBindings,H=J._interpolants,Y=$.uuid,X=this._bindingsByRootAndName,U=X[Y];if(U===void 0)U={},X[Y]=U;for(let G=0;G!==Z;++G){let N=W[G],E=N.name,F=U[E];if(F!==void 0)++F.referenceCount,K[G]=F;else{if(F=K[G],F!==void 0){if(F._cacheIndex===null)++F.referenceCount,this._addInactiveBinding(F,Y,E);continue}let q=Q&&Q._propertyBindings[G].binding.parsedPath;F=new aZ(E8.create($,E,q),N.ValueTypeName,N.getValueSize()),++F.referenceCount,this._addInactiveBinding(F,Y,E),K[G]=F}H[G].resultBuffer=F.buffer}}_activateAction(J){if(!this._isActiveAction(J)){if(J._cacheIndex===null){let $=(J._localRoot||this._root).uuid,W=J._clip.uuid,Z=this._actionsByClip[W];this._bindAction(J,Z&&Z.knownActions[0]),this._addInactiveAction(J,W,$)}let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(Z.useCount++===0)this._lendBinding(Z),Z.saveOriginalState()}this._lendAction(J)}}_deactivateAction(J){if(this._isActiveAction(J)){let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(--Z.useCount===0)Z.restoreOriginalState(),this._takeBackBinding(Z)}this._takeBackAction(J)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let J=this;this.stats={actions:{get total(){return J._actions.length},get inUse(){return J._nActiveActions}},bindings:{get total(){return J._bindings.length},get inUse(){return J._nActiveBindings}},controlInterpolants:{get total(){return J._controlInterpolants.length},get inUse(){return J._nActiveControlInterpolants}}}}_isActiveAction(J){let Q=J._cacheIndex;return Q!==null&&Q<this._nActiveActions}_addInactiveAction(J,Q,$){let W=this._actions,Z=this._actionsByClip,K=Z[Q];if(K===void 0)K={knownActions:[J],actionByRoot:{}},J._byClipCacheIndex=0,Z[Q]=K;else{let H=K.knownActions;J._byClipCacheIndex=H.length,H.push(J)}J._cacheIndex=W.length,W.push(J),K.actionByRoot[$]=J}_removeInactiveAction(J){let Q=this._actions,$=Q[Q.length-1],W=J._cacheIndex;$._cacheIndex=W,Q[W]=$,Q.pop(),J._cacheIndex=null;let Z=J._clip.uuid,K=this._actionsByClip,H=K[Z],Y=H.knownActions,X=Y[Y.length-1],U=J._byClipCacheIndex;X._byClipCacheIndex=U,Y[U]=X,Y.pop(),J._byClipCacheIndex=null;let G=H.actionByRoot,N=(J._localRoot||this._root).uuid;if(delete G[N],Y.length===0)delete K[Z];this._removeInactiveBindingsForAction(J)}_removeInactiveBindingsForAction(J){let Q=J._propertyBindings;for(let $=0,W=Q.length;$!==W;++$){let Z=Q[$];if(--Z.referenceCount===0)this._removeInactiveBinding(Z)}}_lendAction(J){let Q=this._actions,$=J._cacheIndex,W=this._nActiveActions++,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_takeBackAction(J){let Q=this._actions,$=J._cacheIndex,W=--this._nActiveActions,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_addInactiveBinding(J,Q,$){let W=this._bindingsByRootAndName,Z=this._bindings,K=W[Q];if(K===void 0)K={},W[Q]=K;K[$]=J,J._cacheIndex=Z.length,Z.push(J)}_removeInactiveBinding(J){let Q=this._bindings,$=J.binding,W=$.rootNode.uuid,Z=$.path,K=this._bindingsByRootAndName,H=K[W],Y=Q[Q.length-1],X=J._cacheIndex;if(Y._cacheIndex=X,Q[X]=Y,Q.pop(),delete H[Z],Object.keys(H).length===0)delete K[W]}_lendBinding(J){let Q=this._bindings,$=J._cacheIndex,W=this._nActiveBindings++,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_takeBackBinding(J){let Q=this._bindings,$=J._cacheIndex,W=--this._nActiveBindings,Z=Q[W];J._cacheIndex=W,Q[W]=J,Z._cacheIndex=$,Q[$]=Z}_lendControlInterpolant(){let J=this._controlInterpolants,Q=this._nActiveControlInterpolants++,$=J[Q];if($===void 0)$=new A$(new Float32Array(2),new Float32Array(2),1,mU),$.__cacheIndex=Q,J[Q]=$;return $}_takeBackControlInterpolant(J){let Q=this._controlInterpolants,$=J.__cacheIndex,W=--this._nActiveControlInterpolants,Z=Q[W];J.__cacheIndex=W,Q[W]=J,Z.__cacheIndex=$,Q[$]=Z}clipAction(J,Q,$){let W=Q||this._root,Z=W.uuid,K=typeof J==="string"?$J.findByName(W,J):J,H=K!==null?K.uuid:J,Y=this._actionsByClip[H],X=null;if($===void 0)if(K!==null)$=K.blendMode;else $=2500;if(Y!==void 0){let G=Y.actionByRoot[Z];if(G!==void 0&&G.blendMode===$)return G;if(X=Y.knownActions[0],K===null)K=X._clip}if(K===null)return null;let U=new eZ(this,K,Q,$);return this._bindAction(U,X),this._addInactiveAction(U,H,Z),U}existingAction(J,Q){let $=Q||this._root,W=$.uuid,Z=typeof J==="string"?$J.findByName($,J):J,K=Z?Z.uuid:J,H=this._actionsByClip[K];if(H!==void 0)return H.actionByRoot[W]||null;return null}stopAllAction(){let J=this._actions,Q=this._nActiveActions;for(let $=Q-1;$>=0;--$)J[$].stop();return this}update(J){J*=this.timeScale;let Q=this._actions,$=this._nActiveActions,W=this.time+=J,Z=Math.sign(J),K=this._accuIndex^=1;for(let X=0;X!==$;++X)Q[X]._update(W,J,Z,K);let H=this._bindings,Y=this._nActiveBindings;for(let X=0;X!==Y;++X)H[X].apply(K);return this}setTime(J){this.time=0;for(let Q=0;Q<this._actions.length;Q++)this._actions[Q].time=0;return this.update(J)}getRoot(){return this._root}uncacheClip(J){let Q=this._actions,$=J.uuid,W=this._actionsByClip,Z=W[$];if(Z!==void 0){let K=Z.knownActions;for(let H=0,Y=K.length;H!==Y;++H){let X=K[H];this._deactivateAction(X);let U=X._cacheIndex,G=Q[Q.length-1];X._cacheIndex=null,X._byClipCacheIndex=null,G._cacheIndex=U,Q[U]=G,Q.pop(),this._removeInactiveBindingsForAction(X)}delete W[$]}}uncacheRoot(J){let Q=J.uuid,$=this._actionsByClip;for(let K in $){let H=$[K].actionByRoot,Y=H[Q];if(Y!==void 0)this._deactivateAction(Y),this._removeInactiveAction(Y)}let W=this._bindingsByRootAndName,Z=W[Q];if(Z!==void 0)for(let K in Z){let H=Z[K];H.restoreOriginalState(),this._removeInactiveBinding(H)}}uncacheAction(J,Q){let $=this.existingAction(J,Q);if($!==null)this._deactivateAction($),this._removeInactiveAction($)}}class pY{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,W){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,W)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,W){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=W,this}}function JK(J,Q,$,W){let Z=cU(W);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function cU(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)y0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function XX(){let J=null,Q=!1,$=null,W=null;function Z(K,H){W=J.requestAnimationFrame(Z),$(K,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;W=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(W);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function nU(J){let Q=new WeakMap;function $(Y,X){let{array:U,usage:G}=Y,N=U.byteLength,E=J.createBuffer();J.bindBuffer(X,E),J.bufferData(X,U,G),Y.onUploadCallback();let F;if(U instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)F=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(Y.isFloat16BufferAttribute)F=J.HALF_FLOAT;else F=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)F=J.SHORT;else if(U instanceof Uint32Array)F=J.UNSIGNED_INT;else if(U instanceof Int32Array)F=J.INT;else if(U instanceof Int8Array)F=J.BYTE;else if(U instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:E,type:F,bytesPerElement:U.BYTES_PER_ELEMENT,version:Y.version,size:N}}function W(Y,X,U){let{array:G,updateRanges:N}=X;if(J.bindBuffer(U,Y),N.length===0)J.bufferSubData(U,0,G);else{N.sort((F,q)=>F.start-q.start);let E=0;for(let F=1;F<N.length;F++){let q=N[E],M=N[F];if(M.start<=q.start+q.count+1)q.count=Math.max(q.count,M.start+M.count-q.start);else++E,N[E]=M}N.length=E+1;for(let F=0,q=N.length;F<q;F++){let M=N[F];J.bufferSubData(U,M.start*G.BYTES_PER_ELEMENT,G,M.start,M.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function H(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let G=Q.get(Y);if(!G||G.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let U=Q.get(Y);if(U===void 0)Q.set(Y,$(Y,X));else if(U.version<Y.version){if(U.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(U.buffer,Y,X),U.version=Y.version}}return{get:Z,remove:K,update:H}}var sU=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iU=`#ifdef USE_ALPHAHASH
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
#endif`,oU=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aU=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rU=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tU=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eU=`#ifdef USE_AOMAP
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
#endif`,J1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q1=`#ifdef USE_BATCHING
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
#endif`,$1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H1=`#ifdef USE_IRIDESCENCE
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
#endif`,Y1=`#ifdef USE_BUMPMAP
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R1=`#define PI 3.141592653589793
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
} // validated`,L1=`vec3 transformedNormal = objectNormal;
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
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_1="gl_FragColor = linearToOutputTexel( gl_FragColor );",C1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v1=`#ifdef USE_GRADIENTMAP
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
}`,y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x1=`#ifdef USE_ENVMAP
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
#endif`,g1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d1=`PhysicalMaterial material;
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
#endif`,m1=`uniform sampler2D dfgLUT;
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
}`,c1=`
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
#endif`,n1=`#if defined( RE_IndirectDiffuse )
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
#endif`,s1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JG=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,QG=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$G=`#if defined( USE_POINTS_UV )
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
#endif`,WG=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZG=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KG=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HG=`#if defined( USE_MORPHCOLORS )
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
#endif`,YG=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XG=`#ifdef USE_MORPHTARGETS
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
#endif`,UG=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GG=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,EG=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,NG=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FG=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qG=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,OG=`#ifdef USE_NORMALMAP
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
#endif`,RG=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LG=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,MG=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VG=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,DG=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BG=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_G=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CG=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IG=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PG=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zG=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kG=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AG=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TG=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wG=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,SG=`float getShadowMask() {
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
}`,jG=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vG=`#ifdef USE_SKINNING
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
#endif`,yG=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fG=`#ifdef USE_SKINNING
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
#endif`,hG=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bG=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xG=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gG=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pG=`#ifdef USE_TRANSMISSION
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
#endif`,lG=`#ifdef USE_TRANSMISSION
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
#endif`,uG=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dG=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mG=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cG=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nG=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sG=`uniform sampler2D t2D;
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
}`,iG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oG=`uniform float backgroundBlurriness;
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
}`,aG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rG=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tG=`#include <common>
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
}`,eG=`#if DEPTH_PACKING == 3200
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
}`,JE=`#define DISTANCE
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
}`,QE=`#define DISTANCE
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
}`,$E=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZE=`uniform float scale;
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
}`,KE=`uniform vec3 diffuse;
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
}`,HE=`#include <common>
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
}`,YE=`uniform vec3 diffuse;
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
}`,XE=`#define LAMBERT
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
}`,UE=`#define LAMBERT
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
}`,GE=`#define MATCAP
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
}`,EE=`#define MATCAP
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
}`,NE=`#define NORMAL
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
}`,FE=`#define NORMAL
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
}`,qE=`#define PHONG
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
}`,OE=`#define PHONG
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
}`,RE=`#define STANDARD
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
}`,LE=`#define STANDARD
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
}`,ME=`#define TOON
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
}`,VE=`#define TOON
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
}`,DE=`uniform float size;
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
}`,BE=`uniform vec3 diffuse;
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
}`,_E=`#include <common>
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
}`,CE=`uniform vec3 color;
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
}`,IE=`uniform float rotation;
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
}`,PE=`uniform vec3 diffuse;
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
}`,r0={alphahash_fragment:sU,alphahash_pars_fragment:iU,alphamap_fragment:oU,alphamap_pars_fragment:aU,alphatest_fragment:rU,alphatest_pars_fragment:tU,aomap_fragment:eU,aomap_pars_fragment:J1,batching_pars_vertex:Q1,batching_vertex:$1,begin_vertex:W1,beginnormal_vertex:Z1,bsdfs:K1,iridescence_fragment:H1,bumpmap_pars_fragment:Y1,clipping_planes_fragment:X1,clipping_planes_pars_fragment:U1,clipping_planes_pars_vertex:G1,clipping_planes_vertex:E1,color_fragment:N1,color_pars_fragment:F1,color_pars_vertex:q1,color_vertex:O1,common:R1,defaultnormal_vertex:L1,displacementmap_pars_vertex:M1,displacementmap_vertex:V1,emissivemap_fragment:D1,emissivemap_pars_fragment:B1,colorspace_fragment:_1,colorspace_pars_fragment:C1,envmap_fragment:I1,envmap_common_pars_fragment:P1,envmap_pars_fragment:z1,envmap_pars_vertex:k1,envmap_physical_pars_fragment:x1,envmap_vertex:A1,fog_vertex:T1,fog_pars_vertex:w1,fog_fragment:S1,fog_pars_fragment:j1,gradientmap_pars_fragment:v1,lightmap_pars_fragment:y1,lights_lambert_fragment:f1,lights_lambert_pars_fragment:h1,lights_pars_begin:b1,lights_toon_fragment:g1,lights_toon_pars_fragment:p1,lights_phong_fragment:l1,lights_phong_pars_fragment:u1,lights_physical_fragment:d1,lights_physical_pars_fragment:m1,lights_fragment_begin:c1,lights_fragment_maps:n1,lights_fragment_end:s1,lightprobes_pars_fragment:i1,logdepthbuf_fragment:o1,logdepthbuf_pars_fragment:a1,logdepthbuf_pars_vertex:r1,logdepthbuf_vertex:t1,map_fragment:e1,map_pars_fragment:JG,map_particle_fragment:QG,map_particle_pars_fragment:$G,metalnessmap_fragment:WG,metalnessmap_pars_fragment:ZG,morphinstance_vertex:KG,morphcolor_vertex:HG,morphnormal_vertex:YG,morphtarget_pars_vertex:XG,morphtarget_vertex:UG,normal_fragment_begin:GG,normal_fragment_maps:EG,normal_pars_fragment:NG,normal_pars_vertex:FG,normal_vertex:qG,normalmap_pars_fragment:OG,clearcoat_normal_fragment_begin:RG,clearcoat_normal_fragment_maps:LG,clearcoat_pars_fragment:MG,iridescence_pars_fragment:VG,opaque_fragment:DG,packing:BG,premultiplied_alpha_fragment:_G,project_vertex:CG,dithering_fragment:IG,dithering_pars_fragment:PG,roughnessmap_fragment:zG,roughnessmap_pars_fragment:kG,shadowmap_pars_fragment:AG,shadowmap_pars_vertex:TG,shadowmap_vertex:wG,shadowmask_pars_fragment:SG,skinbase_vertex:jG,skinning_pars_vertex:vG,skinning_vertex:yG,skinnormal_vertex:fG,specularmap_fragment:hG,specularmap_pars_fragment:bG,tonemapping_fragment:xG,tonemapping_pars_fragment:gG,transmission_fragment:pG,transmission_pars_fragment:lG,uv_pars_fragment:uG,uv_pars_vertex:dG,uv_vertex:mG,worldpos_vertex:cG,background_vert:nG,background_frag:sG,backgroundCube_vert:iG,backgroundCube_frag:oG,cube_vert:aG,cube_frag:rG,depth_vert:tG,depth_frag:eG,distance_vert:JE,distance_frag:QE,equirect_vert:$E,equirect_frag:WE,linedashed_vert:ZE,linedashed_frag:KE,meshbasic_vert:HE,meshbasic_frag:YE,meshlambert_vert:XE,meshlambert_frag:UE,meshmatcap_vert:GE,meshmatcap_frag:EE,meshnormal_vert:NE,meshnormal_frag:FE,meshphong_vert:qE,meshphong_frag:OE,meshphysical_vert:RE,meshphysical_frag:LE,meshtoon_vert:ME,meshtoon_frag:VE,points_vert:DE,points_frag:BE,shadow_vert:_E,shadow_frag:CE,sprite_vert:IE,sprite_frag:PE},L0={common:{diffuse:{value:new I0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new c0},alphaMap:{value:null},alphaMapTransform:{value:new c0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new c0}},envmap:{envMap:{value:null},envMapRotation:{value:new c0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new c0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new c0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new c0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new c0},normalScale:{value:new h0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new c0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new c0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new c0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new c0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new I0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new I0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new c0},alphaTest:{value:0},uvTransform:{value:new c0}},sprite:{diffuse:{value:new I0(16777215)},opacity:{value:1},center:{value:new h0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new c0},alphaMap:{value:null},alphaMapTransform:{value:new c0},alphaTest:{value:0}}},E6={basic:{uniforms:U9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.fog]),vertexShader:r0.meshbasic_vert,fragmentShader:r0.meshbasic_frag},lambert:{uniforms:U9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new I0(0)},envMapIntensity:{value:1}}]),vertexShader:r0.meshlambert_vert,fragmentShader:r0.meshlambert_frag},phong:{uniforms:U9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new I0(0)},specular:{value:new I0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:r0.meshphong_vert,fragmentShader:r0.meshphong_frag},standard:{uniforms:U9([L0.common,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.roughnessmap,L0.metalnessmap,L0.fog,L0.lights,{emissive:{value:new I0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:r0.meshphysical_vert,fragmentShader:r0.meshphysical_frag},toon:{uniforms:U9([L0.common,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.gradientmap,L0.fog,L0.lights,{emissive:{value:new I0(0)}}]),vertexShader:r0.meshtoon_vert,fragmentShader:r0.meshtoon_frag},matcap:{uniforms:U9([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,{matcap:{value:null}}]),vertexShader:r0.meshmatcap_vert,fragmentShader:r0.meshmatcap_frag},points:{uniforms:U9([L0.points,L0.fog]),vertexShader:r0.points_vert,fragmentShader:r0.points_frag},dashed:{uniforms:U9([L0.common,L0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:r0.linedashed_vert,fragmentShader:r0.linedashed_frag},depth:{uniforms:U9([L0.common,L0.displacementmap]),vertexShader:r0.depth_vert,fragmentShader:r0.depth_frag},normal:{uniforms:U9([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,{opacity:{value:1}}]),vertexShader:r0.meshnormal_vert,fragmentShader:r0.meshnormal_frag},sprite:{uniforms:U9([L0.sprite,L0.fog]),vertexShader:r0.sprite_vert,fragmentShader:r0.sprite_frag},background:{uniforms:{uvTransform:{value:new c0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:r0.background_vert,fragmentShader:r0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new c0}},vertexShader:r0.backgroundCube_vert,fragmentShader:r0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:r0.cube_vert,fragmentShader:r0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:r0.equirect_vert,fragmentShader:r0.equirect_frag},distance:{uniforms:U9([L0.common,L0.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:r0.distance_vert,fragmentShader:r0.distance_frag},shadow:{uniforms:U9([L0.lights,L0.fog,{color:{value:new I0(0)},opacity:{value:1}}]),vertexShader:r0.shadow_vert,fragmentShader:r0.shadow_frag}};E6.physical={uniforms:U9([E6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new c0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new c0},clearcoatNormalScale:{value:new h0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new c0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new c0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new c0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new c0},sheen:{value:0},sheenColor:{value:new I0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new c0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new c0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new c0},transmissionSamplerSize:{value:new h0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new c0},attenuationDistance:{value:0},attenuationColor:{value:new I0(0)},specularColor:{value:new I0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new c0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new c0},anisotropyVector:{value:new h0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new c0}}]),vertexShader:r0.meshphysical_vert,fragmentShader:r0.meshphysical_frag};var f$={r:0,b:0,g:0},zE=new u0,UX=new c0;UX.set(-1,0,0,0,1,0,0,0,1);function kE(J,Q,$,W,Z,K){let H=new I0(0),Y=Z===!0?0:1,X,U,G=null,N=0,E=null;function F(V){let I=V.isScene===!0?V.background:null;if(I&&I.isTexture){let B=V.backgroundBlurriness>0;I=Q.get(I,B)}return I}function q(V){let I=!1,B=F(V);if(B===null)O(H,Y);else if(B&&B.isColor)O(B,1),I=!0;let P=J.xr.getEnvironmentBlendMode();if(P==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(P==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||I)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(V,I){let B=F(I);if(B&&B.isCubeTexture){if(U===void 0)U=new n8(new t6(1,1,1),new r8({name:"BackgroundCubeMaterial",uniforms:k7(E6.backgroundCube.uniforms),vertexShader:E6.backgroundCube.vertexShader,fragmentShader:E6.backgroundCube.fragmentShader,side:H9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(P,z,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(U);if(U.material.uniforms.envMap.value=B,U.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(zE.makeRotationFromEuler(I.backgroundRotation)).transpose(),B.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(UX);if(U.material.toneMapped=t0.getTransfer(B.colorSpace)!==B8,G!==B||N!==B.version||E!==J.toneMapping)U.material.needsUpdate=!0,G=B,N=B.version,E=J.toneMapping;U.layers.enableAll(),V.unshift(U,U.geometry,U.material,0,0,null)}else if(B&&B.isTexture){if(X===void 0)X=new n8(new o8(2,2),new r8({name:"BackgroundMaterial",uniforms:k7(E6.background.uniforms),vertexShader:E6.background.vertexShader,fragmentShader:E6.background.fragmentShader,side:i6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(X);if(X.material.uniforms.t2D.value=B,X.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,X.material.toneMapped=t0.getTransfer(B.colorSpace)!==B8,B.matrixAutoUpdate===!0)B.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(B.matrix),G!==B||N!==B.version||E!==J.toneMapping)X.material.needsUpdate=!0,G=B,N=B.version,E=J.toneMapping;X.layers.enableAll(),V.unshift(X,X.geometry,X.material,0,0,null)}}function O(V,I){V.getRGB(f$,gZ(J)),$.buffers.color.setClear(f$.r,f$.g,f$.b,I,K)}function R(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(V,I=1){H.set(V),Y=I,O(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(V){Y=V,O(H,Y)},render:q,addToRenderList:M,dispose:R}}function AE(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},Z=E(null),K=Z,H=!1;function Y(T,h,o,w,d){let r=!1,g=N(T,w,o,h);if(K!==g)K=g,U(K.object);if(r=F(T,w,o,d),r)q(T,w,o,d);if(d!==null)Q.update(d,J.ELEMENT_ARRAY_BUFFER);if(r||H){if(H=!1,B(T,h,o,w),d!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(d).buffer)}}function X(){return J.createVertexArray()}function U(T){return J.bindVertexArray(T)}function G(T){return J.deleteVertexArray(T)}function N(T,h,o,w){let d=w.wireframe===!0,r=W[h.id];if(r===void 0)r={},W[h.id]=r;let g=T.isInstancedMesh===!0?T.id:0,U0=r[g];if(U0===void 0)U0={},r[g]=U0;let c=U0[o.id];if(c===void 0)c={},U0[o.id]=c;let e=c[d];if(e===void 0)e=E(X()),c[d]=e;return e}function E(T){let h=[],o=[],w=[];for(let d=0;d<$;d++)h[d]=0,o[d]=0,w[d]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:h,enabledAttributes:o,attributeDivisors:w,object:T,attributes:{},index:null}}function F(T,h,o,w){let d=K.attributes,r=h.attributes,g=0,U0=o.getAttributes();for(let c in U0)if(U0[c].location>=0){let H0=d[c],S0=r[c];if(S0===void 0){if(c==="instanceMatrix"&&T.instanceMatrix)S0=T.instanceMatrix;if(c==="instanceColor"&&T.instanceColor)S0=T.instanceColor}if(H0===void 0)return!0;if(H0.attribute!==S0)return!0;if(S0&&H0.data!==S0.data)return!0;g++}if(K.attributesNum!==g)return!0;if(K.index!==w)return!0;return!1}function q(T,h,o,w){let d={},r=h.attributes,g=0,U0=o.getAttributes();for(let c in U0)if(U0[c].location>=0){let H0=r[c];if(H0===void 0){if(c==="instanceMatrix"&&T.instanceMatrix)H0=T.instanceMatrix;if(c==="instanceColor"&&T.instanceColor)H0=T.instanceColor}let S0={};if(S0.attribute=H0,H0&&H0.data)S0.data=H0.data;d[c]=S0,g++}K.attributes=d,K.attributesNum=g,K.index=w}function M(){let T=K.newAttributes;for(let h=0,o=T.length;h<o;h++)T[h]=0}function O(T){R(T,0)}function R(T,h){let{newAttributes:o,enabledAttributes:w,attributeDivisors:d}=K;if(o[T]=1,w[T]===0)J.enableVertexAttribArray(T),w[T]=1;if(d[T]!==h)J.vertexAttribDivisor(T,h),d[T]=h}function V(){let{newAttributes:T,enabledAttributes:h}=K;for(let o=0,w=h.length;o<w;o++)if(h[o]!==T[o])J.disableVertexAttribArray(o),h[o]=0}function I(T,h,o,w,d,r,g){if(g===!0)J.vertexAttribIPointer(T,h,o,d,r);else J.vertexAttribPointer(T,h,o,w,d,r)}function B(T,h,o,w){M();let d=w.attributes,r=o.getAttributes(),g=h.defaultAttributeValues;for(let U0 in r){let c=r[U0];if(c.location>=0){let e=d[U0];if(e===void 0){if(U0==="instanceMatrix"&&T.instanceMatrix)e=T.instanceMatrix;if(U0==="instanceColor"&&T.instanceColor)e=T.instanceColor}if(e!==void 0){let{normalized:H0,itemSize:S0}=e,a=Q.get(e);if(a===void 0)continue;let{buffer:K0,type:A0,bytesPerElement:x0}=a,g0=A0===J.INT||A0===J.UNSIGNED_INT||e.gpuType===lW;if(e.isInterleavedBufferAttribute){let T0=e.data,R8=T0.isInterleavedBuffer===!0?T0.stride:T0.itemSize,J8=e.offset;if(T0.isInstancedInterleavedBuffer||T0.isInstancedBufferAttribute){for(let o0=0;o0<c.locationSize;o0++)R(c.location+o0,T0.meshPerAttribute);if(T.isInstancedMesh!==!0&&w._maxInstanceCount===void 0)w._maxInstanceCount=T0.meshPerAttribute*T0.count}else for(let o0=0;o0<c.locationSize;o0++)O(c.location+o0);J.bindBuffer(J.ARRAY_BUFFER,K0);for(let o0=0;o0<c.locationSize;o0++)I(c.location+o0,S0/c.locationSize,A0,H0,R8*x0,(J8+S0/c.locationSize*o0)*x0,g0)}else{if(e.isInstancedBufferAttribute){for(let T0=0;T0<c.locationSize;T0++)R(c.location+T0,e.meshPerAttribute);if(T.isInstancedMesh!==!0&&w._maxInstanceCount===void 0)w._maxInstanceCount=e.meshPerAttribute*e.count}else for(let T0=0;T0<c.locationSize;T0++)O(c.location+T0);J.bindBuffer(J.ARRAY_BUFFER,K0);for(let T0=0;T0<c.locationSize;T0++)I(c.location+T0,S0/c.locationSize,A0,H0,S0*x0,S0/c.locationSize*T0*x0,g0)}}else if(g!==void 0){let H0=g[U0];if(H0!==void 0)switch(H0.length){case 2:J.vertexAttrib2fv(c.location,H0);break;case 3:J.vertexAttrib3fv(c.location,H0);break;case 4:J.vertexAttrib4fv(c.location,H0);break;default:J.vertexAttrib1fv(c.location,H0)}}}}V()}function P(){A();for(let T in W){let h=W[T];for(let o in h){let w=h[o];for(let d in w){let r=w[d];for(let g in r)G(r[g].object),delete r[g];delete w[d]}}delete W[T]}}function z(T){if(W[T.id]===void 0)return;let h=W[T.id];for(let o in h){let w=h[o];for(let d in w){let r=w[d];for(let g in r)G(r[g].object),delete r[g];delete w[d]}}delete W[T.id]}function L(T){for(let h in W){let o=W[h];for(let w in o){let d=o[w];if(d[T.id]===void 0)continue;let r=d[T.id];for(let g in r)G(r[g].object),delete r[g];delete d[T.id]}}}function D(T){for(let h in W){let o=W[h],w=T.isInstancedMesh===!0?T.id:0,d=o[w];if(d===void 0)continue;for(let r in d){let g=d[r];for(let U0 in g)G(g[U0].object),delete g[U0];delete d[r]}if(delete o[w],Object.keys(o).length===0)delete W[h]}}function A(){if(f(),H=!0,K===Z)return;K=Z,U(K.object)}function f(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:A,resetDefaultState:f,dispose:P,releaseStatesOfGeometry:z,releaseStatesOfObject:D,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:O,disableUnusedAttributes:V}}function TE(J,Q,$){let W;function Z(X){W=X}function K(X,U){J.drawArrays(W,X,U),$.update(U,W,1)}function H(X,U,G){if(G===0)return;J.drawArraysInstanced(W,X,U,G),$.update(U,W,G)}function Y(X,U,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,X,0,U,0,G);let E=0;for(let F=0;F<G;F++)E+=U[F];$.update(E,W,1)}this.setMode=Z,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y}function wE(J,Q,$,W){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let L=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(L){if(L!==A6&&W.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(L){let D=L===H6&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(L!==r9&&L!==k6&&!D&&W.convert(L)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(L){if(L==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",G=X(U);if(G!==U)y0("WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let N=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),E=$.logarithmicDepthBuffer===!0&&N===!1;if($.reversedDepthBuffer===!0&&N===!1)y0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&N===!0)y0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),q=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),R=J.getParameter(J.MAX_VERTEX_ATTRIBS),V=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),I=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),z=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:E,reversedDepthBuffer:N,maxTextures:F,maxVertexTextures:q,maxTextureSize:M,maxCubemapSize:O,maxAttributes:R,maxVertexUniforms:V,maxVaryings:I,maxFragmentUniforms:B,maxSamples:P,samples:z}}function SE(J){let Q=this,$=null,W=0,Z=!1,K=!1,H=new W6,Y=new c0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(N,E){let F=N.length!==0||E||W!==0||Z;return Z=E,W=N.length,F},this.beginShadows=function(){K=!0,G(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(N,E){$=G(N,E,0)},this.setState=function(N,E,F){let{clippingPlanes:q,clipIntersection:M,clipShadows:O}=N,R=J.get(N);if(!Z||q===null||q.length===0||K&&!O)if(K)G(null);else U();else{let V=K?0:W,I=V*4,B=R.clippingState||null;X.value=B,B=G(q,E,I,F);for(let P=0;P!==I;++P)B[P]=$[P];R.clippingState=B,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=V}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function G(N,E,F,q){let M=N!==null?N.length:0,O=null;if(M!==0){if(O=X.value,q!==!0||O===null){let R=F+M*4,V=E.matrixWorldInverse;if(Y.getNormalMatrix(V),O===null||O.length<R)O=new Float32Array(R);for(let I=0,B=F;I!==M;++I,B+=4)H.copy(N[I]).applyMatrix4(V,Y),H.normal.toArray(O,B),O[B+3]=H.constant}X.value=O,X.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,O}}class x$ extends D9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new I$(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new t6(5,5,5),Z=new r8({name:"CubemapFromEquirect",uniforms:k7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:H9,blending:D7});Z.uniforms.tEquirect.value=Q;let K=new n8(W,Z),H=Q.minFilter;if(Q.minFilter===a9)Q.minFilter=Y9;return new NQ(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,W);J.setRenderTarget(Z)}}var lY=256,jE=3,vE=20,GX=256,EX=16,yE=3,fE=new j,hE=new I0;class b${constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new NQ(1,10,null),this._boxMesh=new n8(new t6(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,W=100,Z={}){let{size:K=256,position:H=fE}=Z,Y=this._renderer;this._setSize(K);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:N,autoClearDepth:E,autoClearStencil:F}=Y,q=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,q===null)J.background=Y.getClearColor(hE);let M=new NQ($,W,U);if(M.position.copy(H),M.update(Y,J),Y.autoClear=G,Y.autoClearColor=N,Y.autoClearDepth=E,Y.autoClearStencil=F,J.background=q,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=mY(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=dY(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(lY,vZ(J))}_fromTexture(J,Q){if(J.mapping===aJ||J.mapping===KJ)this._setSize(J.image.length===0?lY:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=uY(J,!1,!1),$=Math.log2(J)-jE;for(let W=0;W<=$;W++)Q.texture.mipmaps.push({width:J>>W,height:J>>W});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=uY(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let W=this._boxMesh,Z=this._cubeCamera;W.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),Z.update(this._renderer,W),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===aJ||J.mapping===KJ){if(this._cubemapMaterial===null)this._cubemapMaterial=mY();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=dY();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=bE(),this._integrationMaterial=xE();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,W=this._ggxMaterial.uniforms;W.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/EX);for(let K=0;K<=$;K++){let H=b$.lodToRoughness(K,$);if(K>$-yE)Z.roughness.value=H,this._renderCube(J,K,this._integrationMaterial);else{let Y=H>0?Math.log2(Q)+0.5*Math.log2(6/(GX*Math.pow(H,4)))+0.5:0;W.roughness.value=H,W.lodBias.value=Y,this._renderCube(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=gE();let $=this._blurMaterial,W=$.uniforms,Z=this._sourceTarget;W.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,W.envMap.value=Z.texture,this._renderCube(J,0,$),W.envMap.value=J.texture,this._renderCube(Z,0,$)}}function uY(J,Q,$){return new x$(J,{minFilter:a9,generateMipmaps:Q,type:H6,colorSpace:T9,depthBuffer:$})}function RQ(J,Q,$){return new r8({name:J,uniforms:Q,vertexShader:r0.cube_vert,fragmentShader:$,side:H9,blending:D7,depthTest:!1,depthWrite:!1})}function bE(){return RQ("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${GX}u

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
	`)}function xE(){return RQ("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:EX}},`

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
	`)}function gE(){return RQ("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vE}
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
	`)}function dY(){return RQ("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mY(){return RQ("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pE(J){let Q=new WeakMap,$=new WeakMap,W=null;function Z(E,F=!1){if(E===null||E===void 0)return null;if(F)return H(E);return K(E)}function K(E){if(E&&E.isTexture){let F=E.mapping;if(F===rJ||F===Z$)if(Q.has(E)){let q=Q.get(E).texture;return Y(q,E.mapping)}else{let q=E.image;if(q&&q.height>0){let M=new x$(q.height);return M.fromEquirectangularTexture(J,E),Q.set(E,M),E.addEventListener("dispose",U),Y(M.texture,E.mapping)}else return null}}return E}function H(E){if(E&&E.isTexture&&E.isPMREMTexture!==!0){let F=E.mapping,q=F===rJ||F===Z$,M=F===aJ||F===KJ;if(q||M){let O=$.get(E),R=O!==void 0?O.texture.pmremVersion:0;if(E.isRenderTargetTexture&&E.pmremVersion!==R){if(W===null)W=new b$(J);return O=q?W.fromEquirectangular(E,O):W.fromCubemap(E,O),O.texture.pmremVersion=E.pmremVersion,$.set(E,O),O.texture}else if(O!==void 0)return O.texture;else{let V=E.image;if(q&&V&&V.height>0||M&&V&&X(V)){if(W===null)W=new b$(J);return O=q?W.fromEquirectangular(E):W.fromCubemap(E),O.texture.pmremVersion=E.pmremVersion,$.set(E,O),E.addEventListener("dispose",G),O.texture}else return null}}}return E}function Y(E,F){if(F===rJ)E.mapping=aJ;else if(F===Z$)E.mapping=KJ;return E}function X(E){let F=0,q=6;for(let M=0;M<q;M++)if(E[M]!==void 0)F++;return F===q}function U(E){let F=E.target;F.removeEventListener("dispose",U);let q=Q.get(F);if(q!==void 0)Q.delete(F),q.dispose()}function G(E){let F=E.target;F.removeEventListener("dispose",G);let q=$.get(F);if(q!==void 0)$.delete(F),q.dispose()}function N(){if(Q=new WeakMap,$=new WeakMap,W!==null)W.dispose(),W=null}return{get:Z,dispose:N}}function lE(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let Z=J.getExtension(W);return Q[W]=Z,Z}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let Z=$(W);if(Z===null)L7("WebGLRenderer: "+W+" extension not supported.");return Z}}}function uE(J,Q,$,W){let Z={},K=new WeakMap,H=new FinalizationRegistry((q)=>delete Z[q]);function Y(q){X(q.target)}function X(q){if(q.index!==null)Q.remove(q.index);for(let O in q.attributes)Q.remove(q.attributes[O]);q.removeEventListener("dispose",Y),delete Z[q.id],H.unregister(q);let M=K.get(q);if(M)Q.remove(M),K.delete(q);if(W.releaseStatesOfGeometry(q),q.isInstancedBufferGeometry===!0)delete q._maxInstanceCount;$.memory.geometries--}function U(q,M){if(Z[M.id]!==void 0)return M;return M.addEventListener("dispose",Y),Z[M.id]=new WeakRef(M),H.register(M,M.id,M),$.memory.geometries++,M}function G(q){let M=q.attributes;for(let O in M)Q.update(M[O],J.ARRAY_BUFFER)}function N(q){let M=q.index,O=q.attributes.position,R=0;if(O===void 0)return;let V=M!==null?M.array.length:O.array.length/3-1,B=new(O.count>=65535?V$:M$)(Math.ceil(V/3)*6,1),P=B.array;if(M!==null){let L=M.array;R=M.version;for(let D=0,A=0;D<V;D+=3){let f=L[D+0],T=L[D+1],h=L[D+2];P[A++]=f,P[A++]=T,P[A++]=T,P[A++]=h,P[A++]=h,P[A++]=f}}else{R=O.version;for(let L=0,D=0;L<V;L+=3){let A=L+0,f=L+1,T=L+2;P[D++]=A,P[D++]=f,P[D++]=f,P[D++]=T,P[D++]=T,P[D++]=A}}B.version=R;let z=K.get(q);if(z)Q.remove(z);K.set(q,B)}function E(q){let M=K.get(q);if(M){let O=q.index;if(O!==null){if(M.version<O.version)N(q)}}else N(q);return K.get(q)}function F(){for(let q in Z){let M=Z[q].deref();if(M!==void 0)X(M)}}return{get:U,update:G,getWireframeAttribute:E,dispose:F}}function dE(J,Q,$){let W;function Z(N){W=N}let K,H;function Y(N){K=N.type,H=N.bytesPerElement}function X(N,E){J.drawElements(W,E,K,N*H),$.update(E,W,1)}function U(N,E,F){if(F===0)return;J.drawElementsInstanced(W,E,K,N*H,F),$.update(E,W,F)}function G(N,E,F){if(F===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,E,0,K,N,0,F);let M=0;for(let O=0;O<F;O++)M+=E[O];$.update(M,W,1)}this.setMode=Z,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=G}function mE(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(K,H,Y){switch($.calls++,H){case J.TRIANGLES:$.triangles+=Y*(K/3);break;case J.LINES:$.lines+=Y*(K/2);break;case J.LINE_STRIP:$.lines+=Y*(K-1);break;case J.LINE_LOOP:$.lines+=Y*K;break;case J.POINTS:$.points+=Y*K;break;default:l0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:W}}function cE(J,Q,$){let W=new WeakMap,Z=new q8;function K(H,Y,X){let U=H.morphTargetInfluences,G=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,N=G!==void 0?G.length:0,E=W.get(Y);if(E===void 0||E.count!==N){let A=function(){L.dispose(),W.delete(Y),Y.removeEventListener("dispose",A)};if(E!==void 0)E.texture.dispose();let F=Y.morphAttributes.position!==void 0,q=Y.morphAttributes.normal!==void 0,M=Y.morphAttributes.color!==void 0,O=Y.morphAttributes.position||[],R=Y.morphAttributes.normal||[],V=Y.morphAttributes.color||[],I=0;if(F===!0)I=1;if(q===!0)I=2;if(M===!0)I=3;let B=Y.attributes.position.count*I,P=1;if(B>Q.maxTextureSize)P=Math.ceil(B/Q.maxTextureSize),B=Q.maxTextureSize;let z=new Float32Array(B*P*4*N),L=new O$(z,B,P,N);L.type=k6,L.needsUpdate=!0;let D=I*4;for(let f=0;f<N;f++){let T=O[f],h=R[f],o=V[f],w=B*P*4*f;for(let d=0;d<T.count;d++){let r=d*D;if(F===!0)Z.fromBufferAttribute(T,d),z[w+r+0]=Z.x,z[w+r+1]=Z.y,z[w+r+2]=Z.z,z[w+r+3]=0;if(q===!0)Z.fromBufferAttribute(h,d),z[w+r+4]=Z.x,z[w+r+5]=Z.y,z[w+r+6]=Z.z,z[w+r+7]=0;if(M===!0)Z.fromBufferAttribute(o,d),z[w+r+8]=Z.x,z[w+r+9]=Z.y,z[w+r+10]=Z.z,z[w+r+11]=o.itemSize===4?Z.w:1}}E={count:N,texture:L,size:new h0(B,P)},W.set(Y,E),Y.addEventListener("dispose",A)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let F=0;for(let M=0;M<U.length;M++)F+=U[M];let q=Y.morphTargetsRelative?1:1-F;X.getUniforms().setValue(J,"morphTargetBaseInfluence",q),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",E.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:K}}function nE(J,Q,$,W,Z){let K=new WeakMap;function H(U){let G=Z.render.frame,N=U.geometry,E=Q.get(U,N);if(K.get(E)!==G)Q.update(E),K.set(E,G);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(K.get(U)!==G){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,G)}}if(U.isSkinnedMesh){let F=U.skeleton;if(K.get(F)!==G)F.update(),K.set(F,G)}return E}function Y(){K=new WeakMap}function X(U){let G=U.target;if(G.removeEventListener("dispose",X),W.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:H,dispose:Y}}var sE={[yW]:"LINEAR_TONE_MAPPING",[fW]:"REINHARD_TONE_MAPPING",[hW]:"CINEON_TONE_MAPPING",[bW]:"ACES_FILMIC_TONE_MAPPING",[gW]:"AGX_TONE_MAPPING",[pW]:"NEUTRAL_TONE_MAPPING",[xW]:"CUSTOM_TONE_MAPPING"};function iE(J,Q,$,W,Z,K){let H=new D9(Q,$,{type:J,depthBuffer:Z,stencilBuffer:K,samples:W?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,G=new V8;G.setAttribute("position",new Z8([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new Z8([0,2,0,0,2,0],2));let N=new pZ({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),E=new n8(G,N),F=new VJ(-1,1,1,-1,0,1),q=null,M=null,O=!1,R,V=null,I=[],B=!1;this.setSize=function(P,z){if(H.setSize(P,z),Y!==null)Y.setSize(P,z);if(X!==null)X.setSize(P,z);for(let L=0;L<I.length;L++){let D=I[L];if(D.setSize)D.setSize(P,z)}},this.setEffects=function(P){I=P,B=I.length>0&&I[0].isRenderPass===!0;let{width:z,height:L}=H;if(I.length>0&&Y===null)Y=new D9(z,L,{type:H6,depthBuffer:!1,stencilBuffer:!1}),X=new D9(z,L,{type:H6,depthBuffer:!1,stencilBuffer:!1});let D=Z===!0&&I.some((A)=>A.needsDepthTexture===!0);if(D!==(H.depthTexture!==null)){if(D===!0&&U===null){if(U=new r6(z,L),K===!0)U.format=a6,U.type=C7}H.dispose(),H.depthTexture=D?U:null,H.resolveDepthBuffer=D,H.storeMultisampledDepthBuffer=D}for(let A=0;A<I.length;A++){let f=I[A];if(f.setSize)f.setSize(z,L);if(D&&f.needsDepthTexture===!0&&f.setDepthTexture)f.setDepthTexture(U)}},this.begin=function(P,z){if(O)return!1;if(P.toneMapping===K6&&I.length===0)return!1;if(V=z,z!==null){let{width:L,height:D}=z;if(H.width!==L||H.height!==D)this.setSize(L,D)}if(B===!1)P.setRenderTarget(H);return R=P.toneMapping,P.toneMapping=K6,!0},this.hasRenderPass=function(){return B},this.end=function(P,z){P.toneMapping=R,O=!0;let L=H,D=Y;for(let A=0;A<I.length;A++){let f=I[A];if(f.enabled===!1)continue;if(f.render(P,D,L,z),f.needsSwap!==!1)L=D,D=D===Y?X:Y}if(q!==P.outputColorSpace||M!==P.toneMapping){if(q=P.outputColorSpace,M=P.toneMapping,N.defines={},t0.getTransfer(q)===B8)N.defines.SRGB_TRANSFER="";let A=sE[M];if(A)N.defines[A]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=L.texture,P.setRenderTarget(V),P.render(E,F),V=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();G.dispose(),N.dispose()}}var NX=new T8,FX=new r6(1,1),qX=new P$(1),OX=new O$,RX=new xZ,LX=new I$,cY=[],nY=[],sY=new Float32Array(16),iY=new Float32Array(9),oY=new Float32Array(4);function DJ(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let Z=Q*$,K=cY[Z];if(K===void 0)K=new Float32Array(Z),cY[Z]=K;if(Q!==0){W.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=$,J[H].toArray(K,Y)}return K}function p8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function l8(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function g$(J,Q){let $=nY[Q];if($===void 0)$=new Int32Array(Q),nY[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function oE(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function aE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(p8($,Q))return;J.uniform2fv(this.addr,Q),l8($,Q)}}function rE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(p8($,Q))return;J.uniform3fv(this.addr,Q),l8($,Q)}}function tE(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(p8($,Q))return;J.uniform4fv(this.addr,Q),l8($,Q)}}function eE(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(p8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),l8($,Q)}else{if(p8($,W))return;oY.set(W),J.uniformMatrix2fv(this.addr,!1,oY),l8($,W)}}function JN(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(p8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),l8($,Q)}else{if(p8($,W))return;iY.set(W),J.uniformMatrix3fv(this.addr,!1,iY),l8($,W)}}function QN(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(p8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),l8($,Q)}else{if(p8($,W))return;sY.set(W),J.uniformMatrix4fv(this.addr,!1,sY),l8($,W)}}function $N(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function WN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(p8($,Q))return;J.uniform2iv(this.addr,Q),l8($,Q)}}function ZN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(p8($,Q))return;J.uniform3iv(this.addr,Q),l8($,Q)}}function KN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(p8($,Q))return;J.uniform4iv(this.addr,Q),l8($,Q)}}function HN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function YN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(p8($,Q))return;J.uniform2uiv(this.addr,Q),l8($,Q)}}function XN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(p8($,Q))return;J.uniform3uiv(this.addr,Q),l8($,Q)}}function UN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(p8($,Q))return;J.uniform4uiv(this.addr,Q),l8($,Q)}}function p$(J){if(J.version===0)J.compareFunction=TZ,J.needsUpdate=!0;return J}function GN(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=p$(FX);else K=NX;$.setTexture2D(Q||K,Z)}function EN(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture3D(Q||RX,Z)}function NN(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=p$(qX);else K=LX;$.setTextureCube(Q||K,Z)}function FN(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture2DArray(Q||OX,Z)}function qN(J){switch(J){case 5126:return oE;case 35664:return aE;case 35665:return rE;case 35666:return tE;case 35674:return eE;case 35675:return JN;case 35676:return QN;case 5124:case 35670:return $N;case 35667:case 35671:return WN;case 35668:case 35672:return ZN;case 35669:case 35673:return KN;case 5125:return HN;case 36294:return YN;case 36295:return XN;case 36296:return UN;case 35678:case 36198:case 36298:case 36306:case 35682:return GN;case 35679:case 36299:case 36307:return EN;case 35680:case 36300:case 36308:case 36293:return NN;case 36289:case 36303:case 36311:case 36292:return FN}}function ON(J,Q){J.uniform1fv(this.addr,Q)}function RN(J,Q){let $=DJ(Q,this.size,2);J.uniform2fv(this.addr,$)}function LN(J,Q){let $=DJ(Q,this.size,3);J.uniform3fv(this.addr,$)}function MN(J,Q){let $=DJ(Q,this.size,4);J.uniform4fv(this.addr,$)}function VN(J,Q){let $=DJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function DN(J,Q){let $=DJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function BN(J,Q){let $=DJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function _N(J,Q){J.uniform1iv(this.addr,Q)}function CN(J,Q){J.uniform2iv(this.addr,Q)}function IN(J,Q){J.uniform3iv(this.addr,Q)}function PN(J,Q){J.uniform4iv(this.addr,Q)}function zN(J,Q){J.uniform1uiv(this.addr,Q)}function kN(J,Q){J.uniform2uiv(this.addr,Q)}function AN(J,Q){J.uniform3uiv(this.addr,Q)}function TN(J,Q){J.uniform4uiv(this.addr,Q)}function wN(J,Q,$){let W=this.cache,Z=Q.length,K=g$($,Z);if(!p8(W,K))J.uniform1iv(this.addr,K),l8(W,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=p$(FX);else H=NX;for(let Y=0;Y!==Z;++Y)$.setTexture2D(Q[Y]||H,K[Y])}function SN(J,Q,$){let W=this.cache,Z=Q.length,K=g$($,Z);if(!p8(W,K))J.uniform1iv(this.addr,K),l8(W,K);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||RX,K[H])}function jN(J,Q,$){let W=this.cache,Z=Q.length,K=g$($,Z);if(!p8(W,K))J.uniform1iv(this.addr,K),l8(W,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=p$(qX);else H=LX;for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||H,K[Y])}function vN(J,Q,$){let W=this.cache,Z=Q.length,K=g$($,Z);if(!p8(W,K))J.uniform1iv(this.addr,K),l8(W,K);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||OX,K[H])}function yN(J){switch(J){case 5126:return ON;case 35664:return RN;case 35665:return LN;case 35666:return MN;case 35674:return VN;case 35675:return DN;case 35676:return BN;case 5124:case 35670:return _N;case 35667:case 35671:return CN;case 35668:case 35672:return IN;case 35669:case 35673:return PN;case 5125:return zN;case 36294:return kN;case 36295:return AN;case 36296:return TN;case 35678:case 36198:case 36298:case 36306:case 35682:return wN;case 35679:case 36299:case 36307:return SN;case 35680:case 36300:case 36308:case 36293:return jN;case 36289:case 36303:case 36311:case 36292:return vN}}class MX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=qN(Q.type)}}class VX{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=yN(Q.type)}}class DX{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let Z=0,K=W.length;Z!==K;++Z){let H=W[Z];H.setValue(J,Q[H.id],$)}}}var QK=/(\w+)(\])?(\[|\.)?/g;function aY(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function fN(J,Q,$){let W=J.name,Z=W.length;QK.lastIndex=0;while(!0){let K=QK.exec(W),H=QK.lastIndex,Y=K[1],X=K[2]==="]",U=K[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===Z){aY($,U===void 0?new MX(Y,J,Q):new VX(Y,J,Q));break}else{let N=$.map[Y];if(N===void 0)N=new DX(Y),aY($,N);$=N}}}class OQ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let H=J.getActiveUniform(Q,K),Y=J.getUniformLocation(Q,H.name);fN(H,Y,this)}let W=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)W.push(K);else Z.push(K);if(W.length>0)this.seq=W.concat(Z)}setValue(J,Q,$,W){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let Z=0,K=Q.length;Z!==K;++Z){let H=Q[Z],Y=$[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,Z=J.length;W!==Z;++W){let K=J[W];if(K.id in Q)$.push(K)}return $}}function rY(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var hN=37297,bN=0;function xN(J,Q){let $=J.split(`
`),W=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let H=Z;H<K;H++){let Y=H+1;W.push(`${Y===Q?">":" "} ${Y}: ${$[H]}`)}return W.join(`
`)}var tY=new c0;function gN(J){t0._getMatrix(tY,t0.workingColorSpace,J);let Q=`mat3( ${tY.elements.map(($)=>$.toFixed(4))} )`;switch(t0.getTransfer(J)){case zZ:return[Q,"LinearTransferOETF"];case B8:return[Q,"sRGBTransferOETF"];default:return y0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function eY(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(W&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let Y=parseInt(H[1]);return $.toUpperCase()+`

`+K+`

`+xN(J.getShaderSource(Q),Y)}else return K}function pN(J,Q){let $=gN(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lN={[yW]:"Linear",[fW]:"Reinhard",[hW]:"Cineon",[bW]:"ACESFilmic",[gW]:"AgX",[pW]:"Neutral",[xW]:"Custom"};function uN(J,Q){let $=lN[Q];if($===void 0)return y0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var h$=new j;function dN(){t0.getLuminanceCoefficients(h$);let J=h$.x.toFixed(4),Q=h$.y.toFixed(4),$=h$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function mN(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qQ).join(`
`)}function cN(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function nN(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<W;Z++){let K=J.getActiveAttrib(Q,Z),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;$[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return $}function qQ(J){return J!==""}function JX(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function QX(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var sN=/^[ \t]*#include +<([\w\d./]+)>/gm;function WK(J){return J.replace(sN,iN)}function iN(J,Q){let $=r0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return WK($)}var oN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $X(J){return J.replace(oN,aN)}function aN(J,Q,$,W){let Z="";for(let K=parseInt(Q);K<parseInt($);K++)Z+=W.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function WX(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var rN={[iJ]:"SHADOWMAP_TYPE_PCF",[WJ]:"SHADOWMAP_TYPE_VSM"};function tN(J){return rN[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eN={[KJ]:"ENVMAP_MODE_REFRACTION"};function JF(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return eN[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QF={[GY]:"ENVMAP_BLENDING_MULTIPLY",[EY]:"ENVMAP_BLENDING_MIX",[NY]:"ENVMAP_BLENDING_ADD"};function $F(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return QF[J.combine]||"ENVMAP_BLENDING_NONE"}function WF(J,Q,$,W){let Z=J.getContext(),K=$.defines,H=$.vertexShader,Y=$.fragmentShader,X=tN($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=JF($),N=$F($),E=mN($),F=cN(K),q=Z.createProgram(),M,O,R=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(qQ).join(`
`),M.length>0)M+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F].filter(qQ).join(`
`),O.length>0)O+=`
`}else M=[WX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(qQ).join(`
`),O=[WX($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,F,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+G:"",$.envMap?"#define "+N:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==K6?"#define TONE_MAPPING":"",$.toneMapping!==K6?r0.tonemapping_pars_fragment:"",$.toneMapping!==K6?uN("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",r0.colorspace_pars_fragment,pN("linearToOutputTexel",$.outputColorSpace),dN(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(qQ).join(`
`);if(H=WK(H),H=JX(H,$),H=QX(H,$),Y=WK(Y),Y=JX(Y,$),Y=QX(Y,$),H=$X(H),Y=$X(Y),$.isRawShaderMaterial!==!0)R=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,O=["#define varying in",$.glslVersion===wZ?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===wZ?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let V=R+M+H,I=R+O+Y,B=rY(Z,Z.VERTEX_SHADER,V),P=rY(Z,Z.FRAGMENT_SHADER,I);if(Z.attachShader(q,B),Z.attachShader(q,P),$.index0AttributeName!==void 0)Z.bindAttribLocation(q,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(q,0,"position");Z.linkProgram(q);function z(f){if(J.debug.checkShaderErrors){let T=Z.getProgramInfoLog(q)||"",h=Z.getShaderInfoLog(B)||"",o=Z.getShaderInfoLog(P)||"",w=T.trim(),d=h.trim(),r=o.trim(),g=!0,U0=!0;if(Z.getProgramParameter(q,Z.LINK_STATUS)===!1)if(g=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,q,B,P);else{let c=eY(Z,B,"vertex"),e=eY(Z,P,"fragment");l0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(q,Z.VALIDATE_STATUS)+`

Material Name: `+f.name+`
Material Type: `+f.type+`

Program Info Log: `+w+`
`+c+`
`+e)}else if(w!=="")y0("WebGLProgram: Program Info Log:",w);else if(d===""||r==="")U0=!1;if(U0)f.diagnostics={runnable:g,programLog:w,vertexShader:{log:d,prefix:M},fragmentShader:{log:r,prefix:O}}}Z.deleteShader(B),Z.deleteShader(P),L=new OQ(Z,q),D=nN(Z,q)}let L;this.getUniforms=function(){if(L===void 0)z(this);return L};let D;this.getAttributes=function(){if(D===void 0)z(this);return D};let A=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=Z.getProgramParameter(q,hN);return A},this.destroy=function(){W.releaseStatesOfProgram(this),Z.deleteProgram(q),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=bN++,this.cacheKey=Q,this.usedTimes=1,this.program=q,this.vertexShader=B,this.fragmentShader=P,this}var ZF=0;class BX{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let W=this._getShaderCacheForMaterial(J);if(W.has(Q)===!1)W.add(Q),Q.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new _X(J),Q.set(J,$);return $}}class _X{constructor(J){this.id=ZF++,this.code=J,this.usedTimes=0}}function KF(J){return J===I7||J===E$||J===N$}function HF(J,Q,$,W,Z,K){let H=new R$,Y=new BX,X=new Set,U=[],G=new Map,N=W.logarithmicDepthBuffer,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(L){if(X.add(L),L===0)return"uv";return`uv${L}`}function q(L,D,A,f,T,h){let o=f.fog,w=T.geometry,d=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?f.environment:null,r=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,g=Q.get(L.envMap||d,r),U0=E[L.type],c=W.precision;if(L.precision!==null){if(c=W.getMaxPrecision(L.precision),c!==L.precision)y0("WebGLProgram.getParameters:",L.precision,"not supported, using",c,"instead.")}let e=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,H0=e!==void 0?e.length:0,S0=0;if(w.morphAttributes.position!==void 0)S0=1;if(w.morphAttributes.normal!==void 0)S0=2;if(w.morphAttributes.color!==void 0)S0=3;let a,K0,A0,x0;if(U0){let V0=E6[U0];a=V0.vertexShader,K0=V0.fragmentShader}else{a=L.vertexShader,K0=L.fragmentShader;let V0=Y.getVertexShaderStage(L),M8=Y.getFragmentShaderStage(L);Y.update(L,V0,M8),A0=V0.id,x0=M8.id}let g0=J.getRenderTarget(),T0=J.state.buffers.depth.getReversed(),R8=T.isInstancedMesh===!0,J8=T.isBatchedMesh===!0,o0=!!L.map,z8=!!L.matcap,K8=!!g,j8=K8&&g.isPMREMTexture===!0,y8=!!L.aoMap,L9=!!L.lightMap,P9=!!L.bumpMap&&L.wireframe===!1,f8=!!L.normalMap,e8=!!L.displacementMap,M9=!!L.emissiveMap,V9=!!L.metalnessMap,d9=!!L.roughnessMap,y=L.anisotropy>0,m9=L.clearcoat>0,L8=L.diffuseRoughness>0,u8=L.dispersion>0,R0=L.retroreflectivity>0,_8=L.iridescence>0,p0=L.sheen>0,s0=L.transmission>0,J9=y&&!!L.anisotropyMap,k=m9&&!!L.clearcoatMap,_=m9&&!!L.clearcoatNormalMap,b=m9&&!!L.clearcoatRoughnessMap,Q0=L8&&!!L.diffuseRoughnessMap,t=_8&&!!L.iridescenceMap,X0=_8&&!!L.iridescenceThicknessMap,F0=p0&&!!L.sheenColorMap,u=p0&&!!L.sheenRoughnessMap,i=!!L.specularMap,G0=!!L.specularColorMap,S=!!L.specularIntensityMap,s=s0&&!!L.transmissionMap,m=s0&&!!L.thicknessMap,Z0=!!L.gradientMap,Y0=!!L.alphaMap,O0=L.alphaTest>0,f0=!!L.alphaHash,v0=!!L.extensions,M0=K6;if(L.toneMapped){if(g0===null||g0.isXRRenderTarget===!0)M0=J.toneMapping}let b0=j8?g.isCompressedCubeTexture?g.image[0].mipmaps:g.mipmaps:null,a0={shaderID:U0,shaderType:L.type,shaderName:L.name,vertexShader:a,fragmentShader:K0,defines:L.defines,customVertexShaderID:A0,customFragmentShaderID:x0,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:c,batching:J8,batchingColor:J8&&T._colorsTexture!==null,instancing:R8,instancingColor:R8&&T.instanceColor!==null,instancingMorph:R8&&T.morphTexture!==null,outputColorSpace:g0===null?J.outputColorSpace:g0.isXRRenderTarget===!0?g0.texture.colorSpace:t0.workingColorSpace,alphaToCoverage:!!L.alphaToCoverage,map:o0,matcap:z8,envMap:K8,envMapMode:K8&&g.mapping,envMapPMREM:j8,envMapMaxLod:j8?b0.length-1:null,envMapSize:j8?b0[0].width:null,aoMap:y8,lightMap:L9,bumpMap:P9,normalMap:f8,displacementMap:e8,emissiveMap:M9,normalMapObjectSpace:f8&&L.normalMapType===DY,normalMapTangentSpace:f8&&L.normalMapType===PZ,packedNormalMap:f8&&L.normalMapType===PZ&&KF(L.normalMap.format),metalnessMap:V9,roughnessMap:d9,anisotropy:y,anisotropyMap:J9,clearcoat:m9,clearcoatMap:k,clearcoatNormalMap:_,clearcoatRoughnessMap:b,diffuseRoughness:L8,diffuseRoughnessMap:Q0,dispersion:u8,retroreflection:R0,iridescence:_8,iridescenceMap:t,iridescenceThicknessMap:X0,sheen:p0,sheenColorMap:F0,sheenRoughnessMap:u,specularMap:i,specularColorMap:G0,specularIntensityMap:S,transmission:s0,transmissionMap:s,thicknessMap:m,gradientMap:Z0,opaque:L.transparent===!1&&L.blending===oJ&&L.alphaToCoverage===!1,alphaMap:Y0,alphaTest:O0,alphaHash:f0,combine:L.combine,mapUv:o0&&F(L.map.channel),aoMapUv:y8&&F(L.aoMap.channel),lightMapUv:L9&&F(L.lightMap.channel),bumpMapUv:P9&&F(L.bumpMap.channel),normalMapUv:f8&&F(L.normalMap.channel),displacementMapUv:e8&&F(L.displacementMap.channel),emissiveMapUv:M9&&F(L.emissiveMap.channel),metalnessMapUv:V9&&F(L.metalnessMap.channel),roughnessMapUv:d9&&F(L.roughnessMap.channel),anisotropyMapUv:J9&&F(L.anisotropyMap.channel),clearcoatMapUv:k&&F(L.clearcoatMap.channel),clearcoatNormalMapUv:_&&F(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&F(L.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q0&&F(L.diffuseRoughnessMap.channel),iridescenceMapUv:t&&F(L.iridescenceMap.channel),iridescenceThicknessMapUv:X0&&F(L.iridescenceThicknessMap.channel),sheenColorMapUv:F0&&F(L.sheenColorMap.channel),sheenRoughnessMapUv:u&&F(L.sheenRoughnessMap.channel),specularMapUv:i&&F(L.specularMap.channel),specularColorMapUv:G0&&F(L.specularColorMap.channel),specularIntensityMapUv:S&&F(L.specularIntensityMap.channel),transmissionMapUv:s&&F(L.transmissionMap.channel),thicknessMapUv:m&&F(L.thicknessMap.channel),alphaMapUv:Y0&&F(L.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(f8||y),vertexNormals:!!w.attributes.normal,vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!w.attributes.uv&&(o0||Y0),fog:!!o,useFog:L.fog===!0,fogExp2:!!o&&o.isFogExp2,flatShading:L.wireframe===!1&&(L.flatShading===!0||w.attributes.normal===void 0&&f8===!1&&(L.isMeshLambertMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isMeshPhysicalMaterial)),sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:T0,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:H0,morphTextureStride:S0,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:h.filter((V0)=>V0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:L.dithering,shadowMapEnabled:J.shadowMap.enabled&&A.length>0,shadowMapType:J.shadowMap.type,toneMapping:M0,decodeVideoTexture:o0&&L.map.isVideoTexture===!0&&t0.getTransfer(L.map.colorSpace)===B8,decodeVideoTextureEmissive:M9&&L.emissiveMap.isVideoTexture===!0&&t0.getTransfer(L.emissiveMap.colorSpace)===B8,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===S8,flipSided:L.side===H9,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:v0&&L.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(v0&&L.extensions.multiDraw===!0||J8)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return a0.vertexUv1s=X.has(1),a0.vertexUv2s=X.has(2),a0.vertexUv3s=X.has(3),X.clear(),a0}function M(L){let D=[];if(L.shaderID)D.push(L.shaderID);else D.push(L.customVertexShaderID),D.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let A in L.defines)D.push(A),D.push(L.defines[A]);if(L.isRawShaderMaterial===!1)O(D,L),R(D,L),D.push(J.outputColorSpace);return D.push(L.customProgramCacheKey),D.join()}function O(L,D){L.push(D.precision),L.push(D.outputColorSpace),L.push(D.envMapMode),L.push(D.envMapPMREM),L.push(D.envMapMaxLod),L.push(D.envMapSize),L.push(D.mapUv),L.push(D.alphaMapUv),L.push(D.lightMapUv),L.push(D.aoMapUv),L.push(D.bumpMapUv),L.push(D.normalMapUv),L.push(D.displacementMapUv),L.push(D.emissiveMapUv),L.push(D.metalnessMapUv),L.push(D.roughnessMapUv),L.push(D.anisotropyMapUv),L.push(D.clearcoatMapUv),L.push(D.clearcoatNormalMapUv),L.push(D.clearcoatRoughnessMapUv),L.push(D.diffuseRoughnessMapUv),L.push(D.iridescenceMapUv),L.push(D.iridescenceThicknessMapUv),L.push(D.sheenColorMapUv),L.push(D.sheenRoughnessMapUv),L.push(D.specularMapUv),L.push(D.specularColorMapUv),L.push(D.specularIntensityMapUv),L.push(D.transmissionMapUv),L.push(D.thicknessMapUv),L.push(D.combine),L.push(D.fogExp2),L.push(D.sizeAttenuation),L.push(D.morphTargetsCount),L.push(D.numSunLights),L.push(D.numDirLights),L.push(D.numPointLights),L.push(D.numSpotLights),L.push(D.numSpotLightMaps),L.push(D.numHemiLights),L.push(D.numRectAreaLights),L.push(D.numSunLightShadows),L.push(D.numDirLightShadows),L.push(D.numPointLightShadows),L.push(D.numSpotLightShadows),L.push(D.numSpotLightShadowsWithMaps),L.push(D.numLightProbes),L.push(D.numLightProbeGrids),L.push(D.shadowMapType),L.push(D.toneMapping),L.push(D.numClippingPlanes),L.push(D.numClipIntersection),L.push(D.depthPacking)}function R(L,D){if(H.disableAll(),D.instancing)H.enable(0);if(D.instancingColor)H.enable(1);if(D.instancingMorph)H.enable(2);if(D.matcap)H.enable(3);if(D.envMap)H.enable(4);if(D.normalMapObjectSpace)H.enable(5);if(D.normalMapTangentSpace)H.enable(6);if(D.clearcoat)H.enable(7);if(D.iridescence)H.enable(8);if(D.alphaTest)H.enable(9);if(D.vertexColors)H.enable(10);if(D.vertexAlphas)H.enable(11);if(D.vertexUv1s)H.enable(12);if(D.vertexUv2s)H.enable(13);if(D.vertexUv3s)H.enable(14);if(D.vertexTangents)H.enable(15);if(D.anisotropy)H.enable(16);if(D.alphaHash)H.enable(17);if(D.batching)H.enable(18);if(D.dispersion)H.enable(19);if(D.retroreflection)H.enable(24);if(D.diffuseRoughness)H.enable(25);if(D.batchingColor)H.enable(20);if(D.gradientMap)H.enable(21);if(D.packedNormalMap)H.enable(22);if(D.vertexNormals)H.enable(23);if(L.push(H.mask),H.disableAll(),D.fog)H.enable(0);if(D.useFog)H.enable(1);if(D.flatShading)H.enable(2);if(D.logarithmicDepthBuffer)H.enable(3);if(D.reversedDepthBuffer)H.enable(4);if(D.skinning)H.enable(5);if(D.morphTargets)H.enable(6);if(D.morphNormals)H.enable(7);if(D.morphColors)H.enable(8);if(D.premultipliedAlpha)H.enable(9);if(D.shadowMapEnabled)H.enable(10);if(D.doubleSided)H.enable(11);if(D.flipSided)H.enable(12);if(D.useDepthPacking)H.enable(13);if(D.dithering)H.enable(14);if(D.transmission)H.enable(15);if(D.sheen)H.enable(16);if(D.opaque)H.enable(17);if(D.pointsUvs)H.enable(18);if(D.decodeVideoTexture)H.enable(19);if(D.decodeVideoTextureEmissive)H.enable(20);if(D.alphaToCoverage)H.enable(21);if(D.numLightProbeGrids>0)H.enable(22);if(D.hasPositionAttribute)H.enable(23);L.push(H.mask)}function V(L){let D=E[L.type],A;if(D){let f=E6[D];A=jY.clone(f.uniforms)}else A=L.uniforms;return A}function I(L,D){let A=G.get(D);if(A!==void 0)++A.usedTimes;else A=new WF(J,D,L,Z),U.push(A),G.set(D,A);return A}function B(L){if(--L.usedTimes===0){let D=U.indexOf(L);U[D]=U[U.length-1],U.pop(),G.delete(L.cacheKey),L.destroy()}}function P(L){Y.remove(L)}function z(){Y.dispose()}return{getParameters:q,getProgramCacheKey:M,getUniforms:V,acquireProgram:I,releaseProgram:B,releaseShaderCache:P,programs:U,dispose:z}}function YF(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function W(H){J.delete(H)}function Z(H,Y,X){J.get(H)[Y]=X}function K(){J=new WeakMap}return{has:Q,get:$,remove:W,update:Z,dispose:K}}function XF(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function ZX(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function KX(){let J=[],Q=0,$=[],W=[],Z=[];function K(){Q=0,$.length=0,W.length=0,Z.length=0}function H(E){let F=0;if(E.isInstancedMesh)F+=2;if(E.isSkinnedMesh)F+=1;return F}function Y(E,F,q,M,O,R){let V=J[Q];if(V===void 0)V={id:E.id,object:E,geometry:F,material:q,materialVariant:H(E),groupOrder:M,renderOrder:E.renderOrder,z:O,group:R},J[Q]=V;else V.id=E.id,V.object=E,V.geometry=F,V.material=q,V.materialVariant=H(E),V.groupOrder=M,V.renderOrder=E.renderOrder,V.z=O,V.group=R;return Q++,V}function X(E,F,q,M,O,R,V){if(V.reversedDepth===!0)O=-O;let I=Y(E,F,q,M,O,R);if(q.transmission>0)W.push(I);else if(q.transparent===!0)Z.push(I);else $.push(I)}function U(E,F,q,M,O,R){let V=Y(E,F,q,M,O,R);if(q.transmission>0)W.unshift(V);else if(q.transparent===!0)Z.unshift(V);else $.unshift(V)}function G(E,F){if($.length>1)$.sort(E||XF);if(W.length>1)W.sort(F||ZX);if(Z.length>1)Z.sort(F||ZX)}function N(){for(let E=Q,F=J.length;E<F;E++){let q=J[E];if(q.id===null)break;q.id=null,q.object=null,q.geometry=null,q.material=null,q.group=null}}return{opaque:$,transmissive:W,transparent:Z,init:K,push:X,unshift:U,finish:N,sort:G}}function UF(){let J=new WeakMap;function Q(W,Z){let K=J.get(W),H;if(K===void 0)H=new KX,J.set(W,[H]);else if(Z>=K.length)H=new KX,K.push(H);else H=K[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function GF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new j,color:new I0};break;case"SpotLight":$={position:new j,direction:new j,color:new I0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new j,color:new I0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new j,skyColor:new I0,groundColor:new I0};break;case"RectAreaLight":$={color:new I0,position:new j,halfWidth:new j,halfHeight:new j};break}return J[Q.id]=$,$}}}function EF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new h0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new h0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new h0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var NF=0;function FF(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function qF(J){let Q=new GF,$=EF(),W={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)W.probe.push(new j);let Z=new j,K=new u0,H=new u0;function Y(U){let G=0,N=0,E=0;for(let h=0;h<9;h++)W.probe[h].set(0,0,0);let F=0,q=0,M=0,O=0,R=0,V=0,I=0,B=0,P=0,z=0,L=0,D=0,A=0,f=0;U.sort(FF);for(let h=0,o=U.length;h<o;h++){let w=U[h],d=w.color,r=w.intensity,g=w.distance,U0=null;if(w.shadow&&w.shadow.map)if(w.shadow.map.texture.format===I7)U0=w.shadow.map.texture;else U0=w.shadow.map.depthTexture||w.shadow.map.texture;if(w.isAmbientLight)G+=d.r*r,N+=d.g*r,E+=d.b*r;else if(w.isLightProbe){for(let c=0;c<9;c++)W.probe[c].addScaledVector(w.sh.coefficients[c],r);f++}else if(w.isSunLight){let c=Q.get(w);if(c.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let e=w.shadow,H0=$.get(w);H0.shadowIntensity=e.intensity,H0.shadowBias=e.bias,H0.shadowNormalBias=e.normalBias,H0.shadowRadius=e.radius,H0.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),W.sunShadow[q]=H0,W.sunShadowMap[q]=U0;let S0=e.getViewportCount();for(let a=0;a<S0;a++)W.sunShadowMatrix[M+a]=e.getMatrix(a),W.sunShadowCascade[M+a]=e._cascadeData[a];M+=S0,q++}W.sun[F]=c,F++}else if(w.isDirectionalLight){let c=Q.get(w);if(c.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let e=w.shadow,H0=$.get(w);H0.shadowIntensity=e.intensity,H0.shadowBias=e.bias,H0.shadowNormalBias=e.normalBias,H0.shadowRadius=e.radius,H0.shadowMapSize=e.mapSize,W.directionalShadow[O]=H0,W.directionalShadowMap[O]=U0,W.directionalShadowMatrix[O]=w.shadow.matrix,P++}W.directional[O]=c,O++}else if(w.isSpotLight){let c=Q.get(w);c.position.setFromMatrixPosition(w.matrixWorld),c.color.copy(d).multiplyScalar(r),c.distance=g,c.coneCos=Math.cos(w.angle),c.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),c.decay=w.decay,W.spot[V]=c;let e=w.shadow;if(w.map){if(W.spotLightMap[D]=w.map,D++,e.updateMatrices(w),w.castShadow)A++}if(W.spotLightMatrix[V]=e.matrix,w.castShadow){let H0=$.get(w);H0.shadowIntensity=e.intensity,H0.shadowBias=e.bias,H0.shadowNormalBias=e.normalBias,H0.shadowRadius=e.radius,H0.shadowMapSize=e.mapSize,W.spotShadow[V]=H0,W.spotShadowMap[V]=U0,L++}V++}else if(w.isRectAreaLight){let c=Q.get(w);c.color.copy(d).multiplyScalar(r),c.halfWidth.set(w.width*0.5,0,0),c.halfHeight.set(0,w.height*0.5,0),W.rectArea[I]=c,I++}else if(w.isPointLight){let c=Q.get(w);if(c.color.copy(w.color).multiplyScalar(w.intensity),c.distance=w.distance,c.decay=w.decay,w.castShadow){let e=w.shadow,H0=$.get(w);H0.shadowIntensity=e.intensity,H0.shadowBias=e.bias,H0.shadowNormalBias=e.normalBias,H0.shadowRadius=e.radius,H0.shadowMapSize=e.mapSize,H0.shadowCameraNear=e.camera.near,H0.shadowCameraFar=e.camera.far,W.pointShadow[R]=H0,W.pointShadowMap[R]=U0,W.pointShadowMatrix[R]=w.shadow.matrix,z++}W.point[R]=c,R++}else if(w.isHemisphereLight){let c=Q.get(w);c.skyColor.copy(w.color).multiplyScalar(r),c.groundColor.copy(w.groundColor).multiplyScalar(r),W.hemi[B]=c,B++}}if(I>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=L0.LTC_FLOAT_1,W.rectAreaLTC2=L0.LTC_FLOAT_2;else W.rectAreaLTC1=L0.LTC_HALF_1,W.rectAreaLTC2=L0.LTC_HALF_2;W.ambient[0]=G,W.ambient[1]=N,W.ambient[2]=E;let T=W.hash;if(T.sunLength!==F||T.directionalLength!==O||T.pointLength!==R||T.spotLength!==V||T.rectAreaLength!==I||T.hemiLength!==B||T.numSunShadows!==q||T.numDirectionalShadows!==P||T.numPointShadows!==z||T.numSpotShadows!==L||T.numSpotMaps!==D||T.numLightProbes!==f)W.sun.length=F,W.directional.length=O,W.spot.length=V,W.rectArea.length=I,W.point.length=R,W.hemi.length=B,W.sunShadow.length=q,W.sunShadowMap.length=q,W.sunShadowMatrix.length=M,W.sunShadowCascade.length=M,W.directionalShadow.length=P,W.directionalShadowMap.length=P,W.directionalShadowMatrix.length=P,W.pointShadow.length=z,W.pointShadowMap.length=z,W.pointShadowMatrix.length=z,W.spotShadow.length=L,W.spotShadowMap.length=L,W.spotLightMatrix.length=L+D-A,W.spotLightMap.length=D,W.numSpotLightShadowsWithMaps=A,W.numLightProbes=f,T.sunLength=F,T.directionalLength=O,T.pointLength=R,T.spotLength=V,T.rectAreaLength=I,T.hemiLength=B,T.numSunShadows=q,T.numDirectionalShadows=P,T.numPointShadows=z,T.numSpotShadows=L,T.numSpotMaps=D,T.numLightProbes=f,W.version=NF++}function X(U,G){let N=0,E=0,F=0,q=0,M=0,O=0,R=G.matrixWorldInverse;for(let V=0,I=U.length;V<I;V++){let B=U[V];if(B.isSunLight){let P=W.sun[N];P.direction.setFromMatrixPosition(B.matrixWorld),P.direction.transformDirection(R),N++}else if(B.isDirectionalLight){let P=W.directional[E];P.direction.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(B.target.matrixWorld),P.direction.sub(Z),P.direction.transformDirection(R),E++}else if(B.isSpotLight){let P=W.spot[q];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(R),P.direction.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(B.target.matrixWorld),P.direction.sub(Z),P.direction.transformDirection(R),q++}else if(B.isRectAreaLight){let P=W.rectArea[M];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(R),H.identity(),K.copy(B.matrixWorld),K.premultiply(R),H.extractRotation(K),P.halfWidth.set(B.width*0.5,0,0),P.halfHeight.set(0,B.height*0.5,0),P.halfWidth.applyMatrix4(H),P.halfHeight.applyMatrix4(H),M++}else if(B.isPointLight){let P=W.point[F];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(R),F++}else if(B.isHemisphereLight){let P=W.hemi[O];P.direction.setFromMatrixPosition(B.matrixWorld),P.direction.transformDirection(R),O++}}}return{setup:Y,setupView:X,state:W}}function HX(J){let Q=new qF(J),$=[],W=[],Z=[];function K(N){G.camera=N,$.length=0,W.length=0,Z.length=0}function H(N){if(N.isLightProbeGrid)Z.push(N);else $.push(N)}function Y(N){W.push(N)}function X(){Q.setup($),Z.sort((N,E)=>N.priority-E.priority||N.id-E.id)}function U(N){Q.setupView($,N)}let G={lightsArray:$,shadowsArray:W,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:G,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function OF(J){let Q=new WeakMap;function $(Z,K=0){let H=Q.get(Z),Y;if(H===void 0)Y=new HX(J),Q.set(Z,[Y]);else if(K>=H.length)Y=new HX(J),H.push(Y);else Y=H[K];return Y}function W(){Q=new WeakMap}return{get:$,dispose:W}}var RF=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LF=`uniform sampler2D shadow_pass;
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
}`,MF=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],VF=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],YX=new u0,FQ=new j,$K=new j;function DF(J,Q,$){let W=new V7,Z=new h0,K=new h0,H=new q8,Y=new lZ,X=new uZ,U={},G=$.maxTextureSize,N={[i6]:H9,[H9]:i6,[S8]:S8},E=new r8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new h0},radius:{value:4}},vertexShader:RF,fragmentShader:LF}),F=E.clone();F.defines.HORIZONTAL_PASS=1;let q=new V8;q.setAttribute("position",new i8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new n8(q,E),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iJ;let R=this.type;this.render=function(z,L,D){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(z.length===0)return;if(this.type===hH)y0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=iJ;let A=J.getRenderTarget(),f=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),h=J.state;if(h.setBlending(D7),h.buffers.depth.getReversed()===!0)h.buffers.color.setClear(0,0,0,0);else h.buffers.color.setClear(1,1,1,1);h.buffers.depth.setTest(!0),h.setScissorTest(!1);let o=R!==this.type;if(o)L.traverse(function(w){if(w.material)if(Array.isArray(w.material))w.material.forEach((d)=>d.needsUpdate=!0);else w.material.needsUpdate=!0});for(let w=0,d=z.length;w<d;w++){let r=z[w],g=r.shadow;if(g===void 0){y0("WebGLShadowMap:",r,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;Z.copy(g.mapSize);let U0=g.getFrameExtents();if(Z.multiply(U0),K.copy(g.mapSize),Z.x>G||Z.y>G){if(Z.x>G)K.x=Math.floor(G/U0.x),Z.x=K.x*U0.x,g.mapSize.x=K.x;if(Z.y>G)K.y=Math.floor(G/U0.y),Z.y=K.y*U0.y,g.mapSize.y=K.y}let c=J.state.buffers.depth.getReversed();if(g.camera._reversedDepth=c,g.map===null||o===!0){if(g.map!==null){if(g.map.depthTexture!==null)g.map.depthTexture.dispose(),g.map.depthTexture=null;g.map.dispose()}if(this.type===WJ){if(r.isPointLight){y0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}g.map=new D9(Z.x,Z.y,{format:I7,type:H6,minFilter:Y9,magFilter:Y9,generateMipmaps:!1}),g.map.texture.name=r.name+".shadowMap",g.map.depthTexture=new r6(Z.x,Z.y,k6),g.map.depthTexture.name=r.name+".shadowMapDepth",g.map.depthTexture.format=XJ,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=o9,g.map.depthTexture.magFilter=o9}else{if(r.isPointLight)g.map=new x$(Z.x),g.map.depthTexture=new P$(Z.x,o6);else g.map=new D9(Z.x,Z.y),g.map.depthTexture=new r6(Z.x,Z.y,o6);if(g.map.depthTexture.name=r.name+".shadowMap",g.map.depthTexture.format=XJ,this.type===iJ)g.map.depthTexture.compareFunction=c?AZ:kZ,g.map.depthTexture.minFilter=Y9,g.map.depthTexture.magFilter=Y9;else g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=o9,g.map.depthTexture.magFilter=o9}g.camera.updateProjectionMatrix()}if(g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==Z.x||g.map.height!==Z.y))g.map.setSize(Z.x,Z.y);let e=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();if(r.isPointLight!==!0)g.updateMatrices(r,D);let H0=(g.camera.layers.mask&4294967294)!==0?g.camera.layers:D.layers;for(let S0=0;S0<e;S0++){let a=g.getCamera(S0);if(r.isPointLight){let{camera:K0,matrix:A0}=g,x0=r.distance||K0.far;if(x0!==K0.far)K0.far=x0,K0.updateProjectionMatrix();FQ.setFromMatrixPosition(r.matrixWorld),K0.position.copy(FQ),$K.copy(K0.position),$K.add(MF[S0]),K0.up.copy(VF[S0]),K0.lookAt($K),K0.updateMatrixWorld(),A0.makeTranslation(-FQ.x,-FQ.y,-FQ.z),YX.multiplyMatrices(K0.projectionMatrix,K0.matrixWorldInverse),g._frustum.setFromProjectionMatrix(YX,K0.coordinateSystem,K0.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)J.setRenderTarget(g.map,S0),J.clear();else{if(S0===0)J.setRenderTarget(g.map),J.clear();let K0=g.getViewport(S0);H.set(K.x*K0.x,K.y*K0.y,K.x*K0.z,K.y*K0.w),h.viewport(H)}W=g.getFrustum(S0),B(L,D,a,r,H0,this.type)}if(g.isPointLightShadow!==!0&&this.type===WJ)V(g,D);g.needsUpdate=!1}R=this.type,O.needsUpdate=!1,J.setRenderTarget(A,f,T)};function V(z,L){let D=Q.update(M);if(E.defines.VSM_SAMPLES!==z.blurSamples)E.defines.VSM_SAMPLES=z.blurSamples,F.defines.VSM_SAMPLES=z.blurSamples,E.needsUpdate=!0,F.needsUpdate=!0;if(z.mapPass===null)z.mapPass=new D9(Z.x,Z.y,{format:I7,type:H6});else if(z.mapPass.width!==z.map.width||z.mapPass.height!==z.map.height)z.mapPass.setSize(z.map.width,z.map.height);E.uniforms.shadow_pass.value=z.map.depthTexture,E.uniforms.resolution.value.set(z.map.width,z.map.height),E.uniforms.radius.value=z.radius,J.setRenderTarget(z.mapPass),J.clear(),J.renderBufferDirect(L,null,D,E,M,null),F.uniforms.shadow_pass.value=z.mapPass.texture,F.uniforms.resolution.value.set(z.map.width,z.map.height),F.uniforms.radius.value=z.radius,J.setRenderTarget(z.map),J.clear(),J.renderBufferDirect(L,null,D,F,M,null)}function I(z,L,D,A){let f=null,T=D.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(T!==void 0)f=T;else if(f=D.isPointLight===!0?X:Y,J.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let h=f.uuid,o=L.uuid,w=U[h];if(w===void 0)w={},U[h]=w;let d=w[o];if(d===void 0)d=f.clone(),w[o]=d,L.addEventListener("dispose",P);f=d}if(f.visible=L.visible,f.wireframe=L.wireframe,A===WJ)f.side=L.shadowSide!==null?L.shadowSide:L.side;else f.side=L.shadowSide!==null?L.shadowSide:N[L.side];if(f.alphaMap=L.alphaMap,f.alphaTest=L.alphaToCoverage===!0?0.5:L.alphaTest,f.map=L.map,f.clipShadows=L.clipShadows,f.clippingPlanes=L.clippingPlanes,f.clipIntersection=L.clipIntersection,f.displacementMap=L.displacementMap,f.displacementScale=L.displacementScale,f.displacementBias=L.displacementBias,f.wireframeLinewidth=L.wireframeLinewidth,f.linewidth=L.linewidth,D.isPointLight===!0&&f.isMeshDistanceMaterial===!0){let h=J.properties.get(f);h.light=D}return f}function B(z,L,D,A,f,T){if(z.visible===!1)return;if(z.layers.test(f)&&(z.isMesh||z.isLine||z.isPoints)){if((z.castShadow||z.receiveShadow&&T===WJ)&&(!z.frustumCulled||z.intersectsFrustum(W))){z.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,z.matrixWorld);let w=Q.update(z),d=z.material;if(Array.isArray(d)){let r=w.groups;for(let g=0,U0=r.length;g<U0;g++){let c=r[g],e=d[c.materialIndex];if(e&&e.visible){let H0=I(z,e,A,T);z.onBeforeShadow(J,z,L,D,w,H0,c),J.renderBufferDirect(D,null,w,H0,z,c),z.onAfterShadow(J,z,L,D,w,H0,c)}}}else if(d.visible){let r=I(z,d,A,T);z.onBeforeShadow(J,z,L,D,w,r,null),J.renderBufferDirect(D,null,w,r,z,null),z.onAfterShadow(J,z,L,D,w,r,null)}}}let o=z.children;for(let w=0,d=o.length;w<d;w++)B(o[w],L,D,A,f,T)}function P(z){z.target.removeEventListener("dispose",P);for(let D in U){let A=U[D],f=z.target.uuid;if(f in A)A[f].dispose(),delete A[f]}}}function BF(J,Q){function $(){let S=!1,s=new q8,m=null,Z0=new q8(0,0,0,0);return{setMask:function(Y0){if(m!==Y0&&!S)J.colorMask(Y0,Y0,Y0,Y0),m=Y0},setLocked:function(Y0){S=Y0},setClear:function(Y0,O0,f0,v0,M0){if(M0===!0)Y0*=v0,O0*=v0,f0*=v0;if(s.set(Y0,O0,f0,v0),Z0.equals(s)===!1)J.clearColor(Y0,O0,f0,v0),Z0.copy(s)},reset:function(){S=!1,m=null,Z0.set(-1,0,0,0)}}}function W(){let S=!1,s=!1,m=null,Z0=null,Y0=null;return{setReversed:function(O0){if(s!==O0){let f0=Q.get("EXT_clip_control");if(O0)f0.clipControlEXT(f0.LOWER_LEFT_EXT,f0.ZERO_TO_ONE_EXT);else f0.clipControlEXT(f0.LOWER_LEFT_EXT,f0.NEGATIVE_ONE_TO_ONE_EXT);s=O0;let v0=Y0;Y0=null,this.setClear(v0)}},getReversed:function(){return s},setTest:function(O0){if(O0)T0(J.DEPTH_TEST);else R8(J.DEPTH_TEST)},setMask:function(O0){if(m!==O0&&!S)J.depthMask(O0),m=O0},setFunc:function(O0){if(s)O0=TY[O0];if(Z0!==O0){switch(O0){case WY:J.depthFunc(J.NEVER);break;case ZY:J.depthFunc(J.ALWAYS);break;case KY:J.depthFunc(J.LESS);break;case vW:J.depthFunc(J.LEQUAL);break;case HY:J.depthFunc(J.EQUAL);break;case YY:J.depthFunc(J.GEQUAL);break;case XY:J.depthFunc(J.GREATER);break;case UY:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Z0=O0}},setLocked:function(O0){S=O0},setClear:function(O0){if(Y0!==O0){if(Y0=O0,s)O0=1-O0;J.clearDepth(O0)}},reset:function(){S=!1,m=null,Z0=null,Y0=null,s=!1}}}function Z(){let S=!1,s=null,m=null,Z0=null,Y0=null,O0=null,f0=null,v0=null,M0=null;return{setTest:function(b0){if(!S)if(b0)T0(J.STENCIL_TEST);else R8(J.STENCIL_TEST)},setMask:function(b0){if(s!==b0&&!S)J.stencilMask(b0),s=b0},setFunc:function(b0,a0,V0){if(m!==b0||Z0!==a0||Y0!==V0)J.stencilFunc(b0,a0,V0),m=b0,Z0=a0,Y0=V0},setOp:function(b0,a0,V0){if(O0!==b0||f0!==a0||v0!==V0)J.stencilOp(b0,a0,V0),O0=b0,f0=a0,v0=V0},setLocked:function(b0){S=b0},setClear:function(b0){if(M0!==b0)J.clearStencil(b0),M0=b0},reset:function(){S=!1,s=null,m=null,Z0=null,Y0=null,O0=null,f0=null,v0=null,M0=null}}}let K=new $,H=new W,Y=new Z,X={},U=new WeakMap,G={},N={},E={},F=new WeakMap,q=[],M=null,O=!1,R=null,V=null,I=null,B=null,P=null,z=null,L=null,D=new I0(0,0,0),A=0,f=!1,T=null,h=null,o=null,w=null,d=null,r=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),g=!1,U0=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)U0=parseFloat(/^WebGL (\d)/.exec(c)[1]),g=U0>=1;else if(c.indexOf("OpenGL ES")!==-1)U0=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),g=U0>=2;let e=null,H0={},S0=J.getParameter(J.SCISSOR_BOX),a=J.getParameter(J.VIEWPORT),K0=new q8().fromArray(S0),A0=new q8().fromArray(a);function x0(S,s,m,Z0){let Y0=new Uint8Array(4),O0=J.createTexture();J.bindTexture(S,O0),J.texParameteri(S,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(S,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let f0=0;f0<m;f0++)if(S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texImage3D(s,0,J.RGBA,1,1,Z0,0,J.RGBA,J.UNSIGNED_BYTE,Y0);else J.texImage2D(s+f0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,Y0);return O0}let g0={};g0[J.TEXTURE_2D]=x0(J.TEXTURE_2D,J.TEXTURE_2D,1),g0[J.TEXTURE_CUBE_MAP]=x0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),g0[J.TEXTURE_2D_ARRAY]=x0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),g0[J.TEXTURE_3D]=x0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),T0(J.DEPTH_TEST),H.setFunc(vW),P9(!1),f8(wW),T0(J.CULL_FACE),y8(D7);function T0(S){if(G[S]!==!0)J.enable(S),G[S]=!0}function R8(S){if(G[S]!==!1)J.disable(S),G[S]=!1}function J8(S,s){if(E[S]!==s){if(J.bindFramebuffer(S,s),E[S]=s,S===J.DRAW_FRAMEBUFFER)E[J.FRAMEBUFFER]=s;if(S===J.FRAMEBUFFER)E[J.DRAW_FRAMEBUFFER]=s;return!0}return!1}function o0(S,s){let m=q,Z0=!1;if(S){if(m=F.get(s),m===void 0)m=[],F.set(s,m);let Y0=S.textures;if(m.length!==Y0.length||m[0]!==J.COLOR_ATTACHMENT0){for(let O0=0,f0=Y0.length;O0<f0;O0++)m[O0]=J.COLOR_ATTACHMENT0+O0;m.length=Y0.length,Z0=!0}}else if(m[0]!==J.BACK)m[0]=J.BACK,Z0=!0;if(Z0)J.drawBuffers(m)}function z8(S){if(M!==S)return J.useProgram(S),M=S,!0;return!1}let K8={[ZJ]:J.FUNC_ADD,[xH]:J.FUNC_SUBTRACT,[gH]:J.FUNC_REVERSE_SUBTRACT};K8[pH]=J.MIN,K8[lH]=J.MAX;let j8={[uH]:J.ZERO,[dH]:J.ONE,[mH]:J.SRC_COLOR,[nH]:J.SRC_ALPHA,[tH]:J.SRC_ALPHA_SATURATE,[aH]:J.DST_COLOR,[iH]:J.DST_ALPHA,[cH]:J.ONE_MINUS_SRC_COLOR,[sH]:J.ONE_MINUS_SRC_ALPHA,[rH]:J.ONE_MINUS_DST_COLOR,[oH]:J.ONE_MINUS_DST_ALPHA,[eH]:J.CONSTANT_COLOR,[JY]:J.ONE_MINUS_CONSTANT_COLOR,[QY]:J.CONSTANT_ALPHA,[$Y]:J.ONE_MINUS_CONSTANT_ALPHA};function y8(S,s,m,Z0,Y0,O0,f0,v0,M0,b0){if(S===D7){if(O===!0)R8(J.BLEND),O=!1;return}if(O===!1)T0(J.BLEND),O=!0;if(S!==bH){if(S!==R||b0!==f){if(V!==ZJ||P!==ZJ)J.blendEquation(J.FUNC_ADD),V=ZJ,P=ZJ;if(b0)switch(S){case oJ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case B7:J.blendFunc(J.ONE,J.ONE);break;case SW:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case jW:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:l0("WebGLState: Invalid blending: ",S);break}else switch(S){case oJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case B7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case SW:l0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jW:l0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:l0("WebGLState: Invalid blending: ",S);break}I=null,B=null,z=null,L=null,D.set(0,0,0),A=0,R=S,f=b0}return}if(Y0=Y0||s,O0=O0||m,f0=f0||Z0,s!==V||Y0!==P)J.blendEquationSeparate(K8[s],K8[Y0]),V=s,P=Y0;if(m!==I||Z0!==B||O0!==z||f0!==L)J.blendFuncSeparate(j8[m],j8[Z0],j8[O0],j8[f0]),I=m,B=Z0,z=O0,L=f0;if(v0.equals(D)===!1||M0!==A)J.blendColor(v0.r,v0.g,v0.b,M0),D.copy(v0),A=M0;R=S,f=!1}function L9(S,s){S.side===S8?R8(J.CULL_FACE):T0(J.CULL_FACE);let m=S.side===H9;if(s)m=!m;P9(m),S.blending===oJ&&S.transparent===!1?y8(D7):y8(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),H.setFunc(S.depthFunc),H.setTest(S.depthTest),H.setMask(S.depthWrite),K.setMask(S.colorWrite);let Z0=S.stencilWrite;if(Y.setTest(Z0),Z0)Y.setMask(S.stencilWriteMask),Y.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),Y.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass);M9(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?T0(J.SAMPLE_ALPHA_TO_COVERAGE):R8(J.SAMPLE_ALPHA_TO_COVERAGE)}function P9(S){if(T!==S){if(S)J.frontFace(J.CW);else J.frontFace(J.CCW);T=S}}function f8(S){if(S!==yH){if(T0(J.CULL_FACE),S!==h)if(S===wW)J.cullFace(J.BACK);else if(S===fH)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else R8(J.CULL_FACE);h=S}function e8(S){if(S!==o){if(g)J.lineWidth(S);o=S}}function M9(S,s,m){if(S){if(T0(J.POLYGON_OFFSET_FILL),w!==s||d!==m){if(w=s,d=m,H.getReversed())s=-s,m=-m;J.polygonOffset(s,m)}}else R8(J.POLYGON_OFFSET_FILL)}function V9(S){if(S)T0(J.SCISSOR_TEST);else R8(J.SCISSOR_TEST)}function d9(S){if(S===void 0)S=J.TEXTURE0+r-1;if(e!==S)J.activeTexture(S),e=S}function y(S,s,m){if(m===void 0)if(e===null)m=J.TEXTURE0+r-1;else m=e;let Z0=H0[m];if(Z0===void 0)Z0={type:void 0,texture:void 0},H0[m]=Z0;if(Z0.type!==S||Z0.texture!==s){if(e!==m)J.activeTexture(m),e=m;J.bindTexture(S,s||g0[S]),Z0.type=S,Z0.texture=s}}function m9(){let S=H0[e];if(S!==void 0&&S.type!==void 0)J.bindTexture(S.type,null),S.type=void 0,S.texture=void 0}function L8(){try{J.compressedTexImage2D(...arguments)}catch(S){l0("WebGLState:",S)}}function u8(){try{J.compressedTexImage3D(...arguments)}catch(S){l0("WebGLState:",S)}}function R0(){try{J.texSubImage2D(...arguments)}catch(S){l0("WebGLState:",S)}}function _8(){try{J.texSubImage3D(...arguments)}catch(S){l0("WebGLState:",S)}}function p0(){try{J.compressedTexSubImage2D(...arguments)}catch(S){l0("WebGLState:",S)}}function s0(){try{J.compressedTexSubImage3D(...arguments)}catch(S){l0("WebGLState:",S)}}function J9(){try{J.texStorage2D(...arguments)}catch(S){l0("WebGLState:",S)}}function k(){try{J.texStorage3D(...arguments)}catch(S){l0("WebGLState:",S)}}function _(){try{J.texImage2D(...arguments)}catch(S){l0("WebGLState:",S)}}function b(){try{J.texImage3D(...arguments)}catch(S){l0("WebGLState:",S)}}function Q0(S){if(N[S]!==void 0)return N[S];else return J.getParameter(S)}function t(S,s){if(N[S]!==s)J.pixelStorei(S,s),N[S]=s}function X0(S){if(K0.equals(S)===!1)J.scissor(S.x,S.y,S.z,S.w),K0.copy(S)}function F0(S){if(A0.equals(S)===!1)J.viewport(S.x,S.y,S.z,S.w),A0.copy(S)}function u(S,s){let m=U.get(s);if(m===void 0)m=new WeakMap,U.set(s,m);let Z0=m.get(S);if(Z0===void 0)Z0=J.getUniformBlockIndex(s,S.name),J.uniformBlockBinding(s,Z0,Z0),m.set(S,Z0)}function i(S,s,m){let Y0=U.get(s).get(S);if(X[Y0]!==m)J.bindBufferBase(J.UNIFORM_BUFFER,Y0,m),X[Y0]=m}function G0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},N={},e=null,H0={},E={},X={},F=new WeakMap,q=[],M=null,O=!1,R=null,V=null,I=null,B=null,P=null,z=null,L=null,D=new I0(0,0,0),A=0,f=!1,T=null,h=null,o=null,w=null,d=null,K0.set(0,0,J.canvas.width,J.canvas.height),A0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:T0,disable:R8,bindFramebuffer:J8,drawBuffers:o0,useProgram:z8,setBlending:y8,setMaterial:L9,setFlipSided:P9,setCullFace:f8,setLineWidth:e8,setPolygonOffset:M9,setScissorTest:V9,activeTexture:d9,bindTexture:y,unbindTexture:m9,compressedTexImage2D:L8,compressedTexImage3D:u8,texImage2D:_,texImage3D:b,pixelStorei:t,getParameter:Q0,updateUBOMapping:u,uniformBlockBinding:i,texStorage2D:J9,texStorage3D:k,texSubImage2D:R0,texSubImage3D:_8,compressedTexSubImage2D:p0,compressedTexSubImage3D:s0,scissor:X0,viewport:F0,reset:G0}}function _F(J,Q,$,W,Z,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new h0,G=new WeakMap,N=new Set,E,F=new WeakMap,q=new Set,M=new FinalizationRegistry((k)=>q.delete(k)),O=!1;try{O=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(k){}function R(k,_){return O?new OffscreenCanvas(k,_):JJ("canvas")}function V(k,_,b){let Q0=1,t=J9(k);if(t.width>b||t.height>b)Q0=b/Math.max(t.width,t.height);if(Q0<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let X0=Math.floor(Q0*t.width),F0=Math.floor(Q0*t.height);if(E===void 0)E=R(X0,F0);let u=_?R(X0,F0):E;return u.width=X0,u.height=F0,u.getContext("2d").drawImage(k,0,0,X0,F0),y0("WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+X0+"x"+F0+")."),u}else{if("data"in k)y0("WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+").");return k}return k}function I(k){return k.generateMipmaps}function B(k){J.generateMipmap(k)}function P(k){if(k.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(k.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function z(k,_,b,Q0,t,X0=!1){if(k!==null){if(J[k]!==void 0)return J[k];y0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let F0;if(Q0){if(F0=Q.get("EXT_texture_norm16"),!F0)y0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let u=_;if(_===J.RED){if(b===J.FLOAT)u=J.R32F;if(b===J.HALF_FLOAT)u=J.R16F;if(b===J.UNSIGNED_BYTE)u=J.R8;if(b===J.UNSIGNED_SHORT&&F0)u=F0.R16_EXT;if(b===J.SHORT&&F0)u=F0.R16_SNORM_EXT}if(_===J.RED_INTEGER){if(b===J.UNSIGNED_BYTE)u=J.R8UI;if(b===J.UNSIGNED_SHORT)u=J.R16UI;if(b===J.UNSIGNED_INT)u=J.R32UI;if(b===J.BYTE)u=J.R8I;if(b===J.SHORT)u=J.R16I;if(b===J.INT)u=J.R32I}if(_===J.RG){if(b===J.FLOAT)u=J.RG32F;if(b===J.HALF_FLOAT)u=J.RG16F;if(b===J.UNSIGNED_BYTE)u=J.RG8;if(b===J.UNSIGNED_SHORT&&F0)u=F0.RG16_EXT;if(b===J.SHORT&&F0)u=F0.RG16_SNORM_EXT}if(_===J.RG_INTEGER){if(b===J.UNSIGNED_BYTE)u=J.RG8UI;if(b===J.UNSIGNED_SHORT)u=J.RG16UI;if(b===J.UNSIGNED_INT)u=J.RG32UI;if(b===J.BYTE)u=J.RG8I;if(b===J.SHORT)u=J.RG16I;if(b===J.INT)u=J.RG32I}if(_===J.RGB_INTEGER){if(b===J.UNSIGNED_BYTE)u=J.RGB8UI;if(b===J.UNSIGNED_SHORT)u=J.RGB16UI;if(b===J.UNSIGNED_INT)u=J.RGB32UI;if(b===J.BYTE)u=J.RGB8I;if(b===J.SHORT)u=J.RGB16I;if(b===J.INT)u=J.RGB32I}if(_===J.RGBA_INTEGER){if(b===J.UNSIGNED_BYTE)u=J.RGBA8UI;if(b===J.UNSIGNED_SHORT)u=J.RGBA16UI;if(b===J.UNSIGNED_INT)u=J.RGBA32UI;if(b===J.BYTE)u=J.RGBA8I;if(b===J.SHORT)u=J.RGBA16I;if(b===J.INT)u=J.RGBA32I}if(_===J.RGB){if(b===J.UNSIGNED_SHORT&&F0)u=F0.RGB16_EXT;if(b===J.SHORT&&F0)u=F0.RGB16_SNORM_EXT;if(b===J.UNSIGNED_INT_5_9_9_9_REV)u=J.RGB9_E5;if(b===J.UNSIGNED_INT_10F_11F_11F_REV)u=J.R11F_G11F_B10F}if(_===J.RGBA){let i=X0?zZ:t0.getTransfer(t);if(b===J.FLOAT)u=J.RGBA32F;if(b===J.HALF_FLOAT)u=J.RGBA16F;if(b===J.UNSIGNED_BYTE)u=i===B8?J.SRGB8_ALPHA8:J.RGBA8;if(b===J.UNSIGNED_SHORT&&F0)u=F0.RGBA16_EXT;if(b===J.SHORT&&F0)u=F0.RGBA16_SNORM_EXT;if(b===J.UNSIGNED_SHORT_4_4_4_4)u=J.RGBA4;if(b===J.UNSIGNED_SHORT_5_5_5_1)u=J.RGB5_A1}if(u===J.R16F||u===J.R32F||u===J.RG16F||u===J.RG32F||u===J.RGBA16F||u===J.RGBA32F)Q.get("EXT_color_buffer_float");return u}function L(k,_){let b;if(k){if(_===null||_===o6||_===C7)b=J.DEPTH24_STENCIL8;else if(_===k6)b=J.DEPTH32F_STENCIL8;else if(_===tJ)b=J.DEPTH24_STENCIL8,y0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===o6||_===C7)b=J.DEPTH_COMPONENT24;else if(_===k6)b=J.DEPTH_COMPONENT32F;else if(_===tJ)b=J.DEPTH_COMPONENT16;return b}function D(k,_){if(I(k)===!0||k.isFramebufferTexture&&k.minFilter!==o9&&k.minFilter!==Y9)return Math.log2(Math.max(_.width,_.height))+1;else if(k.mipmaps.length>0)return k.mipmaps.length;else if(k.isCompressedTexture&&Array.isArray(k.image))return _.mipmaps.length;else return 1}function A(k){let _=new WeakRef(k);W.get(k).__ref=_,q.add(_),M.register(k,_,_)}function f(k){let _=W.get(k).__ref;if(_===void 0)return;q.delete(_),M.unregister(_)}function T(k){o(k.target)}function h(k){w(k.target)}function o(k){if(k.removeEventListener("dispose",T),f(k),r(k),k.isVideoTexture)G.delete(k);if(k.isHTMLTexture)N.delete(k)}function w(k){k.removeEventListener("dispose",h),f(k),U0(k)}function d(){for(let k of q){let _=k.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)w(_);else o(_)}q.clear(),N.clear()}function r(k){let _=W.get(k);if(_.__webglInit===void 0)return;let b=k.source,Q0=F.get(b);if(Q0){let t=Q0[_.__cacheKey];if(t.usedTimes--,t.usedTimes===0)g(k);if(Object.keys(Q0).length===0)F.delete(b)}W.remove(k)}function g(k){let _=W.get(k);J.deleteTexture(_.__webglTexture);let b=k.source,Q0=F.get(b);delete Q0[_.__cacheKey],H.memory.textures--}function U0(k){let _=W.get(k);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let b=k.depthTexture;if(b&&b.renderTarget===k)o(b);if(k.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(_.__webglFramebuffer[t]))for(let X0=0;X0<_.__webglFramebuffer[t].length;X0++)J.deleteFramebuffer(_.__webglFramebuffer[t][X0]);else J.deleteFramebuffer(_.__webglFramebuffer[t]);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer[t])}else{if(Array.isArray(_.__webglFramebuffer))for(let t=0;t<_.__webglFramebuffer.length;t++)J.deleteFramebuffer(_.__webglFramebuffer[t]);else J.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)J.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let t=0;t<_.__webglColorRenderbuffer.length;t++)if(_.__webglColorRenderbuffer[t])J.deleteRenderbuffer(_.__webglColorRenderbuffer[t])}if(_.__webglDepthRenderbuffer)J.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let Q0=k.textures;for(let t=0,X0=Q0.length;t<X0;t++){let F0=W.get(Q0[t]);if(F0.__webglTexture)J.deleteTexture(F0.__webglTexture),H.memory.textures--;W.remove(Q0[t])}W.remove(k)}let c=0;function e(){c=0}function H0(){return c}function S0(k){c=k}function a(){let k=c;if(k>=Z.maxTextures)y0("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+Z.maxTextures);return c+=1,k}function K0(k){let _=[];return _.push(k.wrapS),_.push(k.wrapT),_.push(k.wrapR||0),_.push(k.magFilter),_.push(k.minFilter),_.push(k.anisotropy),_.push(k.internalFormat),_.push(k.format),_.push(k.type),_.push(k.generateMipmaps),_.push(k.mipmapsAutoUpdate),_.push(k.premultiplyAlpha),_.push(k.flipY),_.push(k.unpackAlignment),_.push(k.colorSpace),_.join()}function A0(k,_){let b=W.get(k);if(k.isVideoTexture)p0(k);if(k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&b.__version!==k.version){let Q0=k.image;if(Q0===null)y0("WebGLRenderer: Texture marked for update but no image data found.");else if(Q0.complete===!1)y0("WebGLRenderer: Texture marked for update but image is incomplete");else{L9(b,k,_);return}}else if(k.isExternalTexture)b.__webglTexture=k.sourceTexture?k.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,b.__webglTexture,J.TEXTURE0+_)}function x0(k,_){let b=W.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&b.__version!==k.version){L9(b,k,_);return}else if(k.isExternalTexture)b.__webglTexture=k.sourceTexture?k.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,b.__webglTexture,J.TEXTURE0+_)}function g0(k,_){let b=W.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&b.__version!==k.version){L9(b,k,_);return}$.bindTexture(J.TEXTURE_3D,b.__webglTexture,J.TEXTURE0+_)}function T0(k,_){let b=W.get(k);if(k.version>0&&b.__version!==k.version){P9(b,k,_);return}$.bindTexture(J.TEXTURE_CUBE_MAP,b.__webglTexture,J.TEXTURE0+_)}let R8={[x9]:J.REPEAT,[HJ]:J.CLAMP_TO_EDGE,[K$]:J.MIRRORED_REPEAT},J8={[o9]:J.NEAREST,[H$]:J.NEAREST_MIPMAP_NEAREST,[_7]:J.NEAREST_MIPMAP_LINEAR,[Y9]:J.LINEAR,[YJ]:J.LINEAR_MIPMAP_NEAREST,[a9]:J.LINEAR_MIPMAP_LINEAR},o0={[BY]:J.NEVER,[TZ]:J.ALWAYS,[_Y]:J.LESS,[kZ]:J.LEQUAL,[CY]:J.EQUAL,[AZ]:J.GEQUAL,[IY]:J.GREATER,[PY]:J.NOTEQUAL};function z8(k,_){if(_.type===k6&&Q.has("OES_texture_float_linear")===!1&&(_.magFilter===Y9||_.magFilter===YJ||_.magFilter===_7||_.magFilter===a9||_.minFilter===Y9||_.minFilter===YJ||_.minFilter===_7||_.minFilter===a9))y0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(k,J.TEXTURE_WRAP_S,R8[_.wrapS]),J.texParameteri(k,J.TEXTURE_WRAP_T,R8[_.wrapT]),k===J.TEXTURE_3D||k===J.TEXTURE_2D_ARRAY)J.texParameteri(k,J.TEXTURE_WRAP_R,R8[_.wrapR]);if(J.texParameteri(k,J.TEXTURE_MAG_FILTER,J8[_.magFilter]),J.texParameteri(k,J.TEXTURE_MIN_FILTER,J8[_.minFilter]),_.compareFunction)J.texParameteri(k,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(k,J.TEXTURE_COMPARE_FUNC,o0[_.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===o9)return;if(_.minFilter!==_7&&_.minFilter!==a9)return;if(_.type===k6&&Q.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||W.get(_).__currentAnisotropy){let b=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(k,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,Z.getMaxAnisotropy())),W.get(_).__currentAnisotropy=_.anisotropy}}}function K8(k,_){let b=!1;if(k.__webglInit===void 0)k.__webglInit=!0,_.addEventListener("dispose",T),A(_);let Q0=_.source,t=F.get(Q0);if(t===void 0)t={},F.set(Q0,t);let X0=K0(_);if(X0!==k.__cacheKey){if(t[X0]===void 0)t[X0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,b=!0;t[X0].usedTimes++;let F0=t[k.__cacheKey];if(F0!==void 0){if(t[k.__cacheKey].usedTimes--,F0.usedTimes===0)g(_)}k.__cacheKey=X0,k.__webglTexture=t[X0].texture}return b}function j8(k,_,b){return Math.floor(Math.floor(k/b)/_)}function y8(k,_,b,Q0){let X0=k.updateRanges;if(X0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,_.width,_.height,b,Q0,_.data);else{X0.sort((S,s)=>S.start-s.start);let F0=0;for(let S=1;S<X0.length;S++){let s=X0[F0],m=X0[S],Z0=s.start+s.count,Y0=j8(m.start,_.width,4),O0=j8(s.start,_.width,4);if(m.start<=Z0+1&&Y0===O0&&j8(m.start+m.count-1,_.width,4)===Y0)s.count=Math.max(s.count,m.start+m.count-s.start);else++F0,X0[F0]=m}X0.length=F0+1;let u=$.getParameter(J.UNPACK_ROW_LENGTH),i=$.getParameter(J.UNPACK_SKIP_PIXELS),G0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,_.width);for(let S=0,s=X0.length;S<s;S++){let m=X0[S],Z0=Math.floor(m.start/4),Y0=Math.ceil(m.count/4),O0=Z0%_.width,f0=Math.floor(Z0/_.width),v0=Y0,M0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,O0),$.pixelStorei(J.UNPACK_SKIP_ROWS,f0),$.texSubImage2D(J.TEXTURE_2D,0,O0,f0,v0,1,b,Q0,_.data)}k.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,u),$.pixelStorei(J.UNPACK_SKIP_PIXELS,i),$.pixelStorei(J.UNPACK_SKIP_ROWS,G0)}}function L9(k,_,b){let Q0=J.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)Q0=J.TEXTURE_2D_ARRAY;if(_.isData3DTexture)Q0=J.TEXTURE_3D;let t=K8(k,_),X0=_.source;$.bindTexture(Q0,k.__webglTexture,J.TEXTURE0+b);let F0=W.get(X0);if(X0.version!==F0.__version||t===!0){if($.activeTexture(J.TEXTURE0+b),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let M0=t0.getPrimaries(t0.workingColorSpace),b0=_.colorSpace===T6?null:t0.getPrimaries(_.colorSpace),a0=_.colorSpace===T6||M0===b0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,a0)}$.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment);let i=V(_.image,!1,Z.maxTextureSize);i=s0(_,i);let G0=K.convert(_.format,_.colorSpace),S=K.convert(_.type),s=z(_.internalFormat,G0,S,_.normalized,_.colorSpace,_.isVideoTexture);z8(Q0,_);let m,Z0=_.mipmaps,Y0=_.isVideoTexture!==!0,O0=F0.__version===void 0||t===!0,f0=X0.dataReady,v0=D(_,i);if(_.isDepthTexture){if(s=L(_.format===a6,_.type),O0)if(Y0)$.texStorage2D(J.TEXTURE_2D,1,s,i.width,i.height);else $.texImage2D(J.TEXTURE_2D,0,s,i.width,i.height,0,G0,S,null)}else if(_.isDataTexture)if(Z0.length>0){if(Y0&&O0)$.texStorage2D(J.TEXTURE_2D,v0,s,Z0[0].width,Z0[0].height);for(let M0=0,b0=Z0.length;M0<b0;M0++)if(m=Z0[M0],Y0){if(f0)$.texSubImage2D(J.TEXTURE_2D,M0,0,0,m.width,m.height,G0,S,m.data)}else $.texImage2D(J.TEXTURE_2D,M0,s,m.width,m.height,0,G0,S,m.data);_.generateMipmaps=!1}else if(Y0){if(O0)$.texStorage2D(J.TEXTURE_2D,v0,s,i.width,i.height);if(f0)y8(_,i,G0,S)}else $.texImage2D(J.TEXTURE_2D,0,s,i.width,i.height,0,G0,S,i.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(Y0&&O0)$.texStorage3D(J.TEXTURE_2D_ARRAY,v0,s,Z0[0].width,Z0[0].height,i.depth);for(let M0=0,b0=Z0.length;M0<b0;M0++)if(m=Z0[M0],_.format!==A6)if(G0!==null)if(Y0){if(f0)if(_.layerUpdates.size>0){let a0=JK(m.width,m.height,_.format,_.type);for(let V0 of _.layerUpdates){let M8=m.data.subarray(V0*a0/m.data.BYTES_PER_ELEMENT,(V0+1)*a0/m.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,M0,0,0,V0,m.width,m.height,1,G0,M8)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,M0,0,0,0,m.width,m.height,i.depth,G0,m.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,M0,s,m.width,m.height,i.depth,0,m.data,0,0);else y0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(f0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,M0,0,0,0,m.width,m.height,i.depth,G0,S,m.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,M0,s,m.width,m.height,i.depth,0,G0,S,m.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(Y0&&O0)$.texStorage2D(J.TEXTURE_2D,v0,s,Z0[0].width,Z0[0].height);for(let M0=0,b0=Z0.length;M0<b0;M0++)if(m=Z0[M0],_.format!==A6)if(G0!==null)if(Y0){if(f0)$.compressedTexSubImage2D(J.TEXTURE_2D,M0,0,0,m.width,m.height,G0,m.data)}else $.compressedTexImage2D(J.TEXTURE_2D,M0,s,m.width,m.height,0,m.data);else y0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Y0){if(f0)$.texSubImage2D(J.TEXTURE_2D,M0,0,0,m.width,m.height,G0,S,m.data)}else $.texImage2D(J.TEXTURE_2D,M0,s,m.width,m.height,0,G0,S,m.data)}else if(_.isDataArrayTexture)if(Y0){if(O0)$.texStorage3D(J.TEXTURE_2D_ARRAY,v0,s,i.width,i.height,i.depth);if(f0)if(_.layerUpdates.size>0){let M0=JK(i.width,i.height,_.format,_.type);for(let b0 of _.layerUpdates){let a0=i.data.subarray(b0*M0/i.data.BYTES_PER_ELEMENT,(b0+1)*M0/i.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,b0,i.width,i.height,1,G0,S,a0)}_.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,i.width,i.height,i.depth,G0,S,i.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,s,i.width,i.height,i.depth,0,G0,S,i.data);else if(_.isData3DTexture)if(Y0){if(O0)$.texStorage3D(J.TEXTURE_3D,v0,s,i.width,i.height,i.depth);if(f0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,i.width,i.height,i.depth,G0,S,i.data)}else $.texImage3D(J.TEXTURE_3D,0,s,i.width,i.height,i.depth,0,G0,S,i.data);else if(_.isFramebufferTexture){if(O0)if(Y0)$.texStorage2D(J.TEXTURE_2D,v0,s,i.width,i.height);else{let{width:M0,height:b0}=i;for(let a0=0;a0<v0;a0++)$.texImage2D(J.TEXTURE_2D,a0,s,M0,b0,0,G0,S,null),M0>>=1,b0>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in J){let M0=J.canvas;if(!M0.hasAttribute("layoutsubtree"))M0.setAttribute("layoutsubtree","true");if(i.parentNode!==M0){M0.appendChild(i),N.add(_),M0.onpaint=(b0)=>{let a0=b0.changedElements;for(let V0 of N)if(a0.includes(V0.image))V0.needsUpdate=!0},M0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,i);else{let{RGBA:a0,RGBA:V0,UNSIGNED_BYTE:M8}=J;J.texElementImage2D(J.TEXTURE_2D,0,a0,V0,M8,i)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(Z0.length>0){if(Y0&&O0){let M0=J9(Z0[0]);$.texStorage2D(J.TEXTURE_2D,v0,s,M0.width,M0.height)}for(let M0=0,b0=Z0.length;M0<b0;M0++)if(m=Z0[M0],Y0){if(f0)$.texSubImage2D(J.TEXTURE_2D,M0,0,0,G0,S,m)}else $.texImage2D(J.TEXTURE_2D,M0,s,G0,S,m);_.generateMipmaps=!1}else if(Y0){if(O0){let M0=J9(i);$.texStorage2D(J.TEXTURE_2D,v0,s,M0.width,M0.height)}if(f0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,G0,S,i)}else $.texImage2D(J.TEXTURE_2D,0,s,G0,S,i);if(I(_)&&_.mipmapsAutoUpdate===!0)B(Q0);if(F0.__version=X0.version,_.onUpdate)_.onUpdate(_)}k.__version=_.version}function P9(k,_,b){if(_.image.length!==6)return;let Q0=K8(k,_),t=_.source;$.bindTexture(J.TEXTURE_CUBE_MAP,k.__webglTexture,J.TEXTURE0+b);let X0=W.get(t);if(t.version!==X0.__version||Q0===!0){$.activeTexture(J.TEXTURE0+b);let F0=t0.getPrimaries(t0.workingColorSpace),u=_.colorSpace===T6?null:t0.getPrimaries(_.colorSpace),i=_.colorSpace===T6||F0===u?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,i);let G0=_.isCompressedTexture||_.image[0].isCompressedTexture,S=_.image[0]&&_.image[0].isDataTexture,s=[];for(let V0=0;V0<6;V0++){if(!G0&&!S)s[V0]=V(_.image[V0],!0,Z.maxCubemapSize);else s[V0]=S?_.image[V0].image:_.image[V0];s[V0]=s0(_,s[V0])}let m=s[0],Z0=K.convert(_.format,_.colorSpace),Y0=K.convert(_.type),O0=z(_.internalFormat,Z0,Y0,_.normalized,_.colorSpace),f0=_.isVideoTexture!==!0,v0=X0.__version===void 0||Q0===!0,M0=t.dataReady,b0=D(_,m);z8(J.TEXTURE_CUBE_MAP,_);let a0;if(_.isDepthTexture){if(O0=L(_.format===a6,_.type),v0)if(f0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,O0,m.width,m.height);else for(let V0=0;V0<6;V0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,O0,m.width,m.height,0,Z0,Y0,null)}else if(G0){if(f0&&v0)$.texStorage2D(J.TEXTURE_CUBE_MAP,b0,O0,m.width,m.height);for(let V0=0;V0<6;V0++){a0=s[V0].mipmaps;for(let M8=0;M8<a0.length;M8++){let d8=a0[M8];if(_.format!==A6)if(Z0!==null)if(f0){if(M0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,M8,0,0,d8.width,d8.height,Z0,d8.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,M8,O0,d8.width,d8.height,0,d8.data);else y0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(f0){if(M0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,M8,0,0,d8.width,d8.height,Z0,Y0,d8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,M8,O0,d8.width,d8.height,0,Z0,Y0,d8.data)}}}else{if(a0=_.mipmaps,f0&&v0){if(a0.length>0)b0++;let V0=J9(s[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,b0,O0,V0.width,V0.height)}for(let V0=0;V0<6;V0++)if(S){if(f0){if(M0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,0,0,s[V0].width,s[V0].height,Z0,Y0,s[V0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,O0,s[V0].width,s[V0].height,0,Z0,Y0,s[V0].data);for(let M8=0;M8<a0.length;M8++){let M6=a0[M8].image[V0].image;if(f0){if(M0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,M8+1,0,0,M6.width,M6.height,Z0,Y0,M6.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,M8+1,O0,M6.width,M6.height,0,Z0,Y0,M6.data)}}else{if(f0){if(M0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,0,0,Z0,Y0,s[V0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,0,O0,Z0,Y0,s[V0]);for(let M8=0;M8<a0.length;M8++){let d8=a0[M8];if(f0){if(M0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,M8+1,0,0,Z0,Y0,d8.image[V0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+V0,M8+1,O0,Z0,Y0,d8.image[V0])}}}if(I(_)&&_.mipmapsAutoUpdate===!0)B(J.TEXTURE_CUBE_MAP);if(X0.__version=t.version,_.onUpdate)_.onUpdate(_)}k.__version=_.version}function f8(k,_,b,Q0,t,X0){let F0=K.convert(b.format,b.colorSpace),u=K.convert(b.type),i=z(b.internalFormat,F0,u,b.normalized,b.colorSpace),G0=W.get(_),S=W.get(b);if(S.__renderTarget=_,!G0.__hasExternalTextures){let s=Math.max(1,_.width>>X0),m=Math.max(1,_.height>>X0);if(t===J.TEXTURE_3D||t===J.TEXTURE_2D_ARRAY)$.texImage3D(t,X0,i,s,m,_.depth,0,F0,u,null);else $.texImage2D(t,X0,i,s,m,0,F0,u,null)}if($.bindFramebuffer(J.FRAMEBUFFER,k),_8(_))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Q0,t,S.__webglTexture,0,R0(_));else if(t===J.TEXTURE_2D||t>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&t<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Q0,t,S.__webglTexture,X0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function e8(k,_,b){if(J.bindRenderbuffer(J.RENDERBUFFER,k),_.depthBuffer){let Q0=_.depthTexture,t=Q0&&Q0.isDepthTexture?Q0.type:null,X0=L(_.stencilBuffer,t),F0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(_8(_))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0(_),X0,_.width,_.height);else if(b)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0(_),X0,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,X0,_.width,_.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,F0,J.RENDERBUFFER,k)}else{let Q0=_.textures;for(let t=0;t<Q0.length;t++){let X0=Q0[t],F0=K.convert(X0.format,X0.colorSpace),u=K.convert(X0.type),i=z(X0.internalFormat,F0,u,X0.normalized,X0.colorSpace);if(_8(_))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0(_),i,_.width,_.height);else if(b)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0(_),i,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,i,_.width,_.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function M9(k,_,b){let Q0=_.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,k),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let t=W.get(_.depthTexture);t.__renderTarget=_;let X0=Q0?_.depthTexture.image[0]:_.depthTexture.image;if(!t.__webglTexture||X0.width!==_.width||X0.height!==_.height)X0.width=_.width,X0.height=_.height,_.depthTexture.needsUpdate=!0;if(Q0)T0(_.depthTexture,0);else A0(_.depthTexture,0);let F0=t.__webglTexture,u=R0(_),i=Q0?J.TEXTURE_CUBE_MAP_POSITIVE_X+b:J.TEXTURE_2D,G0=_.depthTexture.format===a6?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(_.depthTexture.format===XJ)if(_8(_))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,i,F0,0,u);else J.framebufferTexture2D(J.FRAMEBUFFER,G0,i,F0,0);else if(_.depthTexture.format===a6)if(_8(_))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,i,F0,0,u);else J.framebufferTexture2D(J.FRAMEBUFFER,G0,i,F0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function V9(k){let _=W.get(k),b=k.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==k.depthTexture){let Q0=k.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if(Q0){let t=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q0.removeEventListener("dispose",t)};Q0.addEventListener("dispose",t),_.__depthDisposeCallback=t}_.__boundDepthTexture=Q0}if(k.depthTexture&&!_.__autoAllocateDepthBuffer)if(b)for(let Q0=0;Q0<6;Q0++)M9(_.__webglFramebuffer[Q0],k,Q0);else if(k.texture.mipmaps.length>0)M9(_.__webglFramebuffer[0],k,0);else M9(_.__webglFramebuffer,k,0);else if(b){_.__webglDepthbuffer=[];for(let Q0=0;Q0<6;Q0++)if($.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[Q0]),_.__webglDepthbuffer[Q0]===void 0)_.__webglDepthbuffer[Q0]=J.createRenderbuffer(),e8(_.__webglDepthbuffer[Q0],k,!1);else{let t=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=_.__webglDepthbuffer[Q0];J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,X0)}}else{if(k.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=J.createRenderbuffer(),e8(_.__webglDepthbuffer,k,!1);else{let t=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=_.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,t,J.RENDERBUFFER,X0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function d9(k,_,b){let Q0=W.get(k);if(_!==void 0)f8(Q0.__webglFramebuffer,k,k.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(b!==void 0)V9(k)}function y(k){let _=k.texture,b=W.get(k),Q0=W.get(_);k.addEventListener("dispose",h),A(k);let t=k.textures,X0=k.isWebGLCubeRenderTarget===!0,F0=t.length>1;if(!F0){if(Q0.__webglTexture===void 0)Q0.__webglTexture=J.createTexture();Q0.__version=_.version,H.memory.textures++}if(X0){b.__webglFramebuffer=[];for(let u=0;u<6;u++)if(_.mipmaps.length>0){b.__webglFramebuffer[u]=[];for(let i=0;i<_.mipmaps.length;i++)b.__webglFramebuffer[u][i]=J.createFramebuffer()}else b.__webglFramebuffer[u]=J.createFramebuffer()}else{if(_.mipmaps.length>0){b.__webglFramebuffer=[];for(let u=0;u<_.mipmaps.length;u++)b.__webglFramebuffer[u]=J.createFramebuffer()}else b.__webglFramebuffer=J.createFramebuffer();if(F0)for(let u=0,i=t.length;u<i;u++){let G0=W.get(t[u]);if(G0.__webglTexture===void 0)G0.__webglTexture=J.createTexture(),H.memory.textures++}if(k.samples>0&&_8(k)===!1){b.__webglMultisampledFramebuffer=J.createFramebuffer(),b.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let u=0;u<t.length;u++){let i=t[u];b.__webglColorRenderbuffer[u]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,b.__webglColorRenderbuffer[u]);let G0=K.convert(i.format,i.colorSpace),S=K.convert(i.type),s=z(i.internalFormat,G0,S,i.normalized,i.colorSpace,k.isXRRenderTarget===!0),m=R0(k);J.renderbufferStorageMultisample(J.RENDERBUFFER,m,s,k.width,k.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+u,J.RENDERBUFFER,b.__webglColorRenderbuffer[u])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),k.depthBuffer)b.__webglDepthRenderbuffer=J.createRenderbuffer(),e8(b.__webglDepthRenderbuffer,k,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(X0){$.bindTexture(J.TEXTURE_CUBE_MAP,Q0.__webglTexture),z8(J.TEXTURE_CUBE_MAP,_);for(let u=0;u<6;u++)if(_.mipmaps.length>0)for(let i=0;i<_.mipmaps.length;i++)f8(b.__webglFramebuffer[u][i],k,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+u,i);else f8(b.__webglFramebuffer[u],k,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+u,0);if(I(_))B(J.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);$.unbindTexture()}else if(F0){for(let u=0,i=t.length;u<i;u++){let G0=t[u],S=W.get(G0),s=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)s=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(s,S.__webglTexture),z8(s,G0),f8(b.__webglFramebuffer,k,G0,J.COLOR_ATTACHMENT0+u,s,0),I(G0))B(s)}$.unbindTexture()}else{let u=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)u=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(u,Q0.__webglTexture),z8(u,_),_.mipmaps.length>0)for(let i=0;i<_.mipmaps.length;i++)f8(b.__webglFramebuffer[i],k,_,J.COLOR_ATTACHMENT0,u,i);else f8(b.__webglFramebuffer,k,_,J.COLOR_ATTACHMENT0,u,0);if(I(_))B(u);else if(_.mipmaps.length>0)J.texParameteri(u,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);$.unbindTexture()}if(k.depthBuffer)V9(k)}function m9(k){let _=k.textures;for(let b=0,Q0=_.length;b<Q0;b++){let t=_[b];if(I(t)&&t.mipmapsAutoUpdate===!0){let X0=P(k),F0=W.get(t).__webglTexture;$.bindTexture(X0,F0),B(X0),$.unbindTexture()}}}let L8=[];function u8(k){if(k.samples>0){if(_8(k)===!1){let{textures:_,width:b,height:Q0}=k,t=J.COLOR_BUFFER_BIT,X0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=W.get(k),u=_.length>1;if(u)for(let G0=0;G0<_.length;G0++)$.bindFramebuffer(J.FRAMEBUFFER,F0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,F0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,F0.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,F0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,F0.__webglFramebuffer);for(let G0=0;G0<_.length;G0++){if(k.resolveDepthBuffer){if(k.depthBuffer)t|=J.DEPTH_BUFFER_BIT;if(k.stencilBuffer&&k.resolveStencilBuffer)t|=J.STENCIL_BUFFER_BIT}if(u){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,F0.__webglColorRenderbuffer[G0]);let S=W.get(_[G0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,S,0)}if(J.blitFramebuffer(0,0,b,Q0,0,0,b,Q0,t,J.NEAREST),X===!0){if(L8.length=0,L8.push(J.COLOR_ATTACHMENT0+G0),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1)L8.push(X0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,L8)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),u)for(let G0=0;G0<_.length;G0++){$.bindFramebuffer(J.FRAMEBUFFER,F0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,F0.__webglColorRenderbuffer[G0]);let S=W.get(_[G0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,F0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,S,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,F0.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&X){let _=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[_])}}}function R0(k){return Math.min(Z.maxSamples,k.samples)}function _8(k){let _=W.get(k);return k.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function p0(k){let _=H.render.frame;if(G.get(k)!==_)G.set(k,_),k.update()}function s0(k,_){let{colorSpace:b,format:Q0,type:t}=k;if(k.isCompressedTexture===!0||k.isVideoTexture===!0)return _;if(b!==T9&&b!==T6)if(t0.getTransfer(b)===B8){if(Q0!==A6||t!==r9)y0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else l0("WebGLTextures: Unsupported texture color space:",b);return _}function J9(k){if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement)U.width=k.naturalWidth||k.width,U.height=k.naturalHeight||k.height;else if(typeof VideoFrame<"u"&&k instanceof VideoFrame)U.width=k.displayWidth,U.height=k.displayHeight;else U.width=k.width,U.height=k.height;return U}this.allocateTextureUnit=a,this.resetTextureUnits=e,this.getTextureUnits=H0,this.setTextureUnits=S0,this.setTexture2D=A0,this.setTexture2DArray=x0,this.setTexture3D=g0,this.setTextureCube=T0,this.rebindTextures=d9,this.setupRenderTarget=y,this.updateRenderTargetMipmap=m9,this.updateMultisampleRenderTarget=u8,this.setupDepthRenderbuffer=V9,this.setupFrameBufferTexture=f8,this.useMultisampledRTT=_8,this.dispose=d}function CF(J,Q){function $(W,Z=T6){let K,H=t0.getTransfer(Z);if(W===r9)return J.UNSIGNED_BYTE;if(W===uW)return J.UNSIGNED_SHORT_4_4_4_4;if(W===dW)return J.UNSIGNED_SHORT_5_5_5_1;if(W===OY)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===RY)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===FY)return J.BYTE;if(W===qY)return J.SHORT;if(W===tJ)return J.UNSIGNED_SHORT;if(W===lW)return J.INT;if(W===o6)return J.UNSIGNED_INT;if(W===k6)return J.FLOAT;if(W===H6)return J.HALF_FLOAT;if(W===LY)return J.ALPHA;if(W===MY)return J.RGB;if(W===A6)return J.RGBA;if(W===XJ)return J.DEPTH_COMPONENT;if(W===a6)return J.DEPTH_STENCIL;if(W===VY)return J.RED;if(W===mW)return J.RED_INTEGER;if(W===I7)return J.RG;if(W===cW)return J.RG_INTEGER;if(W===nW)return J.RGBA_INTEGER;if(W===Y$||W===X$||W===U$||W===G$)if(H===B8)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(W===Y$)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===X$)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===U$)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===G$)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(W===Y$)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===X$)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===U$)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===G$)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===sW||W===iW||W===oW||W===aW)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(W===sW)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===iW)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===oW)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===aW)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===rW||W===tW||W===eW||W===JZ||W===QZ||W===E$||W===$Z)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(W===rW||W===tW)return H===B8?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(W===eW)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(W===JZ)return K.COMPRESSED_R11_EAC;if(W===QZ)return K.COMPRESSED_SIGNED_R11_EAC;if(W===E$)return K.COMPRESSED_RG11_EAC;if(W===$Z)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(W===WZ||W===ZZ||W===KZ||W===HZ||W===YZ||W===XZ||W===UZ||W===GZ||W===EZ||W===NZ||W===FZ||W===qZ||W===OZ||W===RZ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(W===WZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===ZZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===KZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===HZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===YZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===XZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===UZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===GZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===EZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===NZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===FZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===qZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===OZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===RZ)return H===B8?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===LZ||W===MZ||W===VZ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(W===LZ)return H===B8?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===MZ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===VZ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===DZ||W===BZ||W===N$||W===_Z)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(W===DZ)return K.COMPRESSED_RED_RGTC1_EXT;if(W===BZ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===N$)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===_Z)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===C7)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var IF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PF=`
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

}`;class CX{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new z$(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new r8({vertexShader:IF,fragmentShader:PF,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new n8(new o8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class IX extends Y6{constructor(J,Q){super();let $=this,W=null,Z=1,K=null,H="local-floor",Y=1,X=null,U=null,G=null,N=null,E=null,F=null,q=typeof XRWebGLBinding<"u",M=new CX,O={},R=Q.getContextAttributes(),V=null,I=null,B=[],P=[],z=new h0,L=null,D=null,A=new x8;A.viewport=new q8;let f=new x8;f.viewport=new q8;let T=[A,f],h=new oZ,o=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let K0=B[a];if(K0===void 0)K0=new QQ,B[a]=K0;return K0.getTargetRaySpace()},this.getControllerGrip=function(a){let K0=B[a];if(K0===void 0)K0=new QQ,B[a]=K0;return K0.getGripSpace()},this.getHand=function(a){let K0=B[a];if(K0===void 0)K0=new QQ,B[a]=K0;return K0.getHandSpace()};function d(a){let K0=P.indexOf(a.inputSource);if(K0===-1)return;let A0=B[K0];if(A0!==void 0)A0.update(a.inputSource,a.frame,X||K),A0.dispatchEvent({type:a.type,data:a.inputSource})}function r(){W.removeEventListener("select",d),W.removeEventListener("selectstart",d),W.removeEventListener("selectend",d),W.removeEventListener("squeeze",d),W.removeEventListener("squeezestart",d),W.removeEventListener("squeezeend",d),W.removeEventListener("end",r),W.removeEventListener("inputsourceschange",g);for(let a=0;a<B.length;a++){let K0=P[a];if(K0===null)continue;P[a]=null,B[a].disconnect(K0)}o=null,w=null,M.reset();for(let a in O)delete O[a];if(J.setRenderTarget(V),E=null,N=null,G=null,W=null,I=null,S0.stop(),$.isPresenting=!1,J.setPixelRatio(L),J.setSize(z.width,z.height,!1),D!==null){let a=D.camera;a.fov=D.fov,a.zoom=D.zoom,a.updateProjectionMatrix(),D=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){if(Z=a,$.isPresenting===!0)y0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){if(H=a,$.isPresenting===!0)y0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(a){X=a},this.getBaseLayer=function(){return N!==null?N:E},this.getBinding=function(){if(G===null&&q)G=new XRWebGLBinding(W,Q);return G},this.getFrame=function(){return F},this.getSession=function(){return W},this.setSession=async function(a){if(W=a,W!==null){if(V=J.getRenderTarget(),W.addEventListener("select",d),W.addEventListener("selectstart",d),W.addEventListener("selectend",d),W.addEventListener("squeeze",d),W.addEventListener("squeezestart",d),W.addEventListener("squeezeend",d),W.addEventListener("end",r),W.addEventListener("inputsourceschange",g),R.xrCompatible!==!0)await Q.makeXRCompatible();if(L=J.getPixelRatio(),J.getSize(z),!(q&&("createProjectionLayer"in XRWebGLBinding.prototype))){let A0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:Z};E=new XRWebGLLayer(W,Q,A0),W.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),I=new D9(E.framebufferWidth,E.framebufferHeight,{format:A6,type:r9,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}else{let A0=null,x0=null,g0=null;if(R.depth)g0=R.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,A0=R.stencil?a6:XJ,x0=R.stencil?C7:o6;let T0={colorFormat:Q.RGBA8,depthFormat:g0,scaleFactor:Z};G=this.getBinding(),N=G.createProjectionLayer(T0),W.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),I=new D9(N.textureWidth,N.textureHeight,{format:A6,type:r9,depthTexture:new r6(N.textureWidth,N.textureHeight,x0,void 0,void 0,void 0,void 0,void 0,void 0,A0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(Y),X=null,K=await W.requestReferenceSpace(H),S0.setContext(W),S0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function g(a){for(let K0=0;K0<a.removed.length;K0++){let A0=a.removed[K0],x0=P.indexOf(A0);if(x0>=0)P[x0]=null,B[x0].disconnect(A0)}for(let K0=0;K0<a.added.length;K0++){let A0=a.added[K0],x0=P.indexOf(A0);if(x0===-1){for(let T0=0;T0<B.length;T0++)if(T0>=P.length){P.push(A0),x0=T0;break}else if(P[T0]===null){P[T0]=A0,x0=T0;break}if(x0===-1)break}let g0=B[x0];if(g0)g0.connect(A0)}}function U0(a,K0){if(K0===null)a.matrixWorld.copy(a.matrix);else a.matrixWorld.multiplyMatrices(K0.matrixWorld,a.matrix);a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if(W===null)return;let{near:K0,far:A0}=a;if(M.texture!==null){if(M.depthNear>0)K0=M.depthNear;if(M.depthFar>0)A0=M.depthFar}if(h.near=f.near=A.near=K0,h.far=f.far=A.far=A0,o!==h.near||w!==h.far)W.updateRenderState({depthNear:h.near,depthFar:h.far}),o=h.near,w=h.far;h.layers.mask=a.layers.mask|6,A.layers.mask=h.layers.mask&-5,f.layers.mask=h.layers.mask&-3;let x0=a.parent,g0=h.cameras;U0(h,x0);for(let T0=0;T0<g0.length;T0++)U0(g0[T0],x0);if(h.projectionMatrix.copy(A.projectionMatrix),h.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&a.isPerspectiveCamera)D={camera:a,fov:a.fov,zoom:a.zoom};c(a,h,x0)};function c(a,K0,A0){if(A0===null)a.matrix.copy(K0.matrixWorld);else a.matrix.copy(A0.matrixWorld),a.matrix.invert(),a.matrix.multiply(K0.matrixWorld);if(a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy(K0.projectionMatrix),a.projectionMatrixInverse.copy(K0.projectionMatrixInverse),a.isPerspectiveCamera)a.fov=M7*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1}this.getCamera=function(){return h},this.getFoveation=function(){if(N===null&&E===null)return;return Y},this.setFoveation=function(a){if(Y=a,N!==null)N.fixedFoveation=a;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=a},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(h)},this.getCameraTexture=function(a){return O[a]};let e=null;function H0(a,K0){if(U=K0.getViewerPose(X||K),F=K0,U!==null){let A0=U.views;if(E!==null)J.setRenderTargetFramebuffer(I,E.framebuffer),J.setRenderTarget(I);let x0=!1;if(A0.length!==h.cameras.length)h.cameras.length=0,x0=!0;for(let J8=0;J8<A0.length;J8++){let o0=A0[J8],z8=null;if(E!==null)z8=E.getViewport(o0);else{let j8=G.getViewSubImage(N,o0);if(z8=j8.viewport,J8===0)J.setRenderTargetTextures(I,j8.colorTexture,j8.depthStencilTexture),J.setRenderTarget(I)}let K8=T[J8];if(K8===void 0)K8=new x8,K8.layers.enable(J8),K8.viewport=new q8,T[J8]=K8;if(K8.matrix.fromArray(o0.transform.matrix),K8.matrix.decompose(K8.position,K8.quaternion,K8.scale),K8.projectionMatrix.fromArray(o0.projectionMatrix),K8.projectionMatrixInverse.copy(K8.projectionMatrix).invert(),K8.viewport.set(z8.x,z8.y,z8.width,z8.height),J8===0)h.matrix.copy(K8.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale);if(x0===!0)h.cameras.push(K8)}let g0=W.enabledFeatures;if(g0&&g0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&q){G=$.getBinding();let J8=G.getDepthInformation(A0[0]);if(J8&&J8.isValid&&J8.texture)M.init(J8,W.renderState)}if(g0&&g0.includes("camera-access")&&q){J.state.unbindTexture(),G=$.getBinding();for(let J8=0;J8<A0.length;J8++){let o0=A0[J8].camera;if(o0){let z8=O[o0];if(!z8)z8=new z$,O[o0]=z8;let K8=G.getCameraImage(o0);z8.sourceTexture=K8}}}}for(let A0=0;A0<B.length;A0++){let x0=P[A0],g0=B[A0];if(x0!==null&&g0!==void 0)g0.update(x0,K0,X||K)}if(e)e(a,K0);if(K0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:K0});F=null}let S0=new XX;S0.setAnimationLoop(H0),this.setAnimationLoop=function(a){e=a},this.dispose=function(){}}}var zF=new u0,PX=new c0;PX.set(-1,0,0,0,1,0,0,0,1);function kF(J,Q){function $(O,R){if(O.matrixAutoUpdate===!0)O.updateMatrix();R.value.copy(O.matrix)}function W(O,R){if(R.color.getRGB(O.fogColor.value,gZ(J)),R.isFog)O.fogNear.value=R.near,O.fogFar.value=R.far;else if(R.isFogExp2)O.fogDensity.value=R.density}function Z(O,R,V,I,B){if(R.isNodeMaterial)R.uniformsNeedUpdate=!1;else if(R.isMeshBasicMaterial)K(O,R);else if(R.isMeshLambertMaterial){if(K(O,R),R.envMap)O.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshToonMaterial)K(O,R),N(O,R);else if(R.isMeshPhongMaterial){if(K(O,R),G(O,R),R.envMap)O.envMapIntensity.value=R.envMapIntensity}else if(R.isMeshStandardMaterial){if(K(O,R),E(O,R),R.isMeshPhysicalMaterial)F(O,R,B)}else if(R.isMeshMatcapMaterial)K(O,R),q(O,R);else if(R.isMeshDepthMaterial)K(O,R);else if(R.isMeshDistanceMaterial)K(O,R),M(O,R);else if(R.isMeshNormalMaterial)K(O,R);else if(R.isLineBasicMaterial){if(H(O,R),R.isLineDashedMaterial)Y(O,R)}else if(R.isPointsMaterial)X(O,R,V,I);else if(R.isSpriteMaterial)U(O,R);else if(R.isShadowMaterial)O.color.value.copy(R.color),O.opacity.value=R.opacity;else if(R.isShaderMaterial)R.uniformsNeedUpdate=!1}function K(O,R){if(O.opacity.value=R.opacity,R.color)O.diffuse.value.copy(R.color);if(R.emissive)O.emissive.value.copy(R.emissive).multiplyScalar(R.emissiveIntensity);if(R.map)O.map.value=R.map,$(R.map,O.mapTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,$(R.alphaMap,O.alphaMapTransform);if(R.bumpMap){if(O.bumpMap.value=R.bumpMap,$(R.bumpMap,O.bumpMapTransform),O.bumpScale.value=R.bumpScale,R.side===H9)O.bumpScale.value*=-1}if(R.normalMap){if(O.normalMap.value=R.normalMap,$(R.normalMap,O.normalMapTransform),O.normalScale.value.copy(R.normalScale),R.side===H9)O.normalScale.value.negate()}if(R.displacementMap)O.displacementMap.value=R.displacementMap,$(R.displacementMap,O.displacementMapTransform),O.displacementScale.value=R.displacementScale,O.displacementBias.value=R.displacementBias;if(R.emissiveMap)O.emissiveMap.value=R.emissiveMap,$(R.emissiveMap,O.emissiveMapTransform);if(R.specularMap)O.specularMap.value=R.specularMap,$(R.specularMap,O.specularMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest;let V=Q.get(R),I=V.envMap,B=V.envMapRotation;if(I){if(O.envMap.value=I,O.envMapRotation.value.setFromMatrix4(zF.makeRotationFromEuler(B)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply(PX);O.reflectivity.value=R.reflectivity,O.ior.value=R.ior,O.refractionRatio.value=R.refractionRatio}if(R.lightMap)O.lightMap.value=R.lightMap,O.lightMapIntensity.value=R.lightMapIntensity,$(R.lightMap,O.lightMapTransform);if(R.aoMap)O.aoMap.value=R.aoMap,O.aoMapIntensity.value=R.aoMapIntensity,$(R.aoMap,O.aoMapTransform)}function H(O,R){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,R.map)O.map.value=R.map,$(R.map,O.mapTransform)}function Y(O,R){O.dashSize.value=R.dashSize,O.totalSize.value=R.dashSize+R.gapSize,O.scale.value=R.scale}function X(O,R,V,I){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,O.size.value=R.size*V,O.scale.value=I*0.5,R.map)O.map.value=R.map,$(R.map,O.uvTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,$(R.alphaMap,O.alphaMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest}function U(O,R){if(O.diffuse.value.copy(R.color),O.opacity.value=R.opacity,O.rotation.value=R.rotation,R.map)O.map.value=R.map,$(R.map,O.mapTransform);if(R.alphaMap)O.alphaMap.value=R.alphaMap,$(R.alphaMap,O.alphaMapTransform);if(R.alphaTest>0)O.alphaTest.value=R.alphaTest}function G(O,R){O.specular.value.copy(R.specular),O.shininess.value=Math.max(R.shininess,0.0001)}function N(O,R){if(R.gradientMap)O.gradientMap.value=R.gradientMap}function E(O,R){if(O.metalness.value=R.metalness,R.metalnessMap)O.metalnessMap.value=R.metalnessMap,$(R.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=R.roughness,R.roughnessMap)O.roughnessMap.value=R.roughnessMap,$(R.roughnessMap,O.roughnessMapTransform);if(R.envMap)O.envMapIntensity.value=R.envMapIntensity}function F(O,R,V){if(O.ior.value=R.ior,R.diffuseRoughness>0){if(O.diffuseRoughness.value=R.diffuseRoughness,R.diffuseRoughnessMap)O.diffuseRoughnessMap.value=R.diffuseRoughnessMap,$(R.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(R.sheen>0){if(O.sheenColor.value.copy(R.sheenColor).multiplyScalar(R.sheen),O.sheenRoughness.value=R.sheenRoughness,R.sheenColorMap)O.sheenColorMap.value=R.sheenColorMap,$(R.sheenColorMap,O.sheenColorMapTransform);if(R.sheenRoughnessMap)O.sheenRoughnessMap.value=R.sheenRoughnessMap,$(R.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(R.clearcoat>0){if(O.clearcoat.value=R.clearcoat,O.clearcoatRoughness.value=R.clearcoatRoughness,R.clearcoatMap)O.clearcoatMap.value=R.clearcoatMap,$(R.clearcoatMap,O.clearcoatMapTransform);if(R.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=R.clearcoatRoughnessMap,$(R.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(R.clearcoatNormalMap){if(O.clearcoatNormalMap.value=R.clearcoatNormalMap,$(R.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(R.clearcoatNormalScale),R.side===H9)O.clearcoatNormalScale.value.negate()}}if(R.dispersion>0)O.dispersion.value=R.dispersion;if(R.retroreflectivity>0)O.retroreflectivity.value=R.retroreflectivity;if(R.iridescence>0){if(O.iridescence.value=R.iridescence,O.iridescenceIOR.value=R.iridescenceIOR,O.iridescenceThicknessMinimum.value=R.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=R.iridescenceThicknessMaximum,R.iridescenceMap)O.iridescenceMap.value=R.iridescenceMap,$(R.iridescenceMap,O.iridescenceMapTransform);if(R.iridescenceThicknessMap)O.iridescenceThicknessMap.value=R.iridescenceThicknessMap,$(R.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(R.transmission>0){if(O.transmission.value=R.transmission,O.transmissionSamplerMap.value=V.texture,O.transmissionSamplerSize.value.set(V.width,V.height),R.transmissionMap)O.transmissionMap.value=R.transmissionMap,$(R.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=R.thickness,R.thicknessMap)O.thicknessMap.value=R.thicknessMap,$(R.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=R.attenuationDistance,O.attenuationColor.value.copy(R.attenuationColor)}if(R.anisotropy>0){if(O.anisotropyVector.value.set(R.anisotropy*Math.cos(R.anisotropyRotation),R.anisotropy*Math.sin(R.anisotropyRotation)),R.anisotropyMap)O.anisotropyMap.value=R.anisotropyMap,$(R.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=R.specularIntensity,O.specularColor.value.copy(R.specularColor),R.specularColorMap)O.specularColorMap.value=R.specularColorMap,$(R.specularColorMap,O.specularColorMapTransform);if(R.specularIntensityMap)O.specularIntensityMap.value=R.specularIntensityMap,$(R.specularIntensityMap,O.specularIntensityMapTransform)}function q(O,R){if(R.matcap)O.matcap.value=R.matcap}function M(O,R){let V=Q.get(R).light;O.referencePosition.value.setFromMatrixPosition(V.matrixWorld),O.nearDistance.value=V.shadow.camera.near,O.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:Z}}function AF(J,Q,$,W){let Z={},K={};function H(V,I){let B=I.program;W.uniformBlockBinding(V,B,Z[V.id])}function Y(V,I){let B=Z[V.id];if(B===void 0)q(V),B=X(V),Z[V.id]=B,V.addEventListener("dispose",O);let P=I.program;W.updateUBOMapping(V,P);let z=Q.render.frame;if(K[V.id]!==z)U(V),K[V.id]=z}function X(V){let I=J.createBuffer(),B=V.__size,P=V.usage;return J.bindBuffer(J.UNIFORM_BUFFER,I),J.bufferData(J.UNIFORM_BUFFER,B,P),J.bindBuffer(J.UNIFORM_BUFFER,null),I}function U(V){let I=Z[V.id],B=V.uniforms,P=V.__cache;J.bindBuffer(J.UNIFORM_BUFFER,I);for(let z=0,L=B.length;z<L;z++){let D=B[z];if(Array.isArray(D))for(let A=0,f=D.length;A<f;A++)G(D[A],z,A,P);else G(D,z,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(V,I,B,P){if(E(V,I,B,P)===!0){let{__offset:z,value:L}=V;if(Array.isArray(L)){let D=0;for(let A=0;A<L.length;A++){let f=L[A],T=M(f,!0);N(f,V.__data,D),D+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else N(L,V.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,z,V.__data)}}function N(V,I,B){if(typeof V==="number"||typeof V==="boolean")I[B]=V;else if(V.isMatrix3)I[B]=V.elements[0],I[B+1]=V.elements[1],I[B+2]=V.elements[2],I[B+3]=0,I[B+4]=V.elements[3],I[B+5]=V.elements[4],I[B+6]=V.elements[5],I[B+7]=0,I[B+8]=V.elements[6],I[B+9]=V.elements[7],I[B+10]=V.elements[8],I[B+11]=0;else if(ArrayBuffer.isView(V))I.set(V.subarray(0,I.length-B),B);else V.toArray(I,B)}function E(V,I,B,P){let z=V.value,L=I+"_"+B;if(Array.isArray(z)){if(P[L]===void 0)P[L]=[];let D=P[L],A=!1;for(let f=0;f<z.length;f++)if(F(z[f],D,f)===!0)A=!0;return A}return F(z,P,L)}function F(V,I,B){if(I[B]===void 0){if(typeof V==="number"||typeof V==="boolean")I[B]=V;else if(ArrayBuffer.isView(V))I[B]=V.slice();else I[B]=V.clone();return!0}else{let P=I[B];if(typeof V==="number"||typeof V==="boolean"){if(P!==V)return I[B]=V,!0}else if(ArrayBuffer.isView(V))return!0;else if(P.equals(V)===!1)return P.copy(V),!0}return!1}function q(V){let I=V.uniforms,B=0,P=16;for(let L=0,D=I.length;L<D;L++){let A=Array.isArray(I[L])?I[L]:[I[L]];for(let f=0,T=A.length;f<T;f++){let h=A[f],o=Array.isArray(h.value)?h.value:[h.value],w=Array.isArray(I[L])||Array.isArray(h.value),d=B;for(let g=0,U0=o.length;g<U0;g++){let c=o[g],e=M(c,w),H0=B%P,S0=H0%e.boundary,a=H0+S0;if(B+=S0,a!==0&&P-a<e.storage)B+=P-a;if(g===0)d=B;B+=e.storage}let r=h.type==="int"?Int32Array:h.type==="uint"?Uint32Array:Float32Array;h.__data=new r((B-d)/Float32Array.BYTES_PER_ELEMENT),h.__offset=d}}let z=B%P;if(z>0)B+=P-z;return V.__size=B,V.__cache={},this}function M(V,I){let B={boundary:0,storage:0};if(typeof V==="number"||typeof V==="boolean")B.boundary=4,B.storage=4;else if(V.isVector2)B.boundary=8,B.storage=8;else if(V.isVector3||V.isColor)B.boundary=16,B.storage=12;else if(V.isVector4)B.boundary=16,B.storage=16;else if(V.isMatrix3)B.boundary=16,B.storage=48;else if(V.isMatrix4)B.boundary=16,B.storage=64;else if(V.isTexture)y0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(V))B.boundary=16,B.storage=V.byteLength;else y0("WebGLRenderer: Unsupported uniform value type.",V);if(I===!0)B.boundary=16,B.storage=Math.ceil(B.storage/16)*16;return B}function O(V){let I=V.target;I.removeEventListener("dispose",O),J.deleteBuffer(Z[I.id]),delete Z[I.id],delete K[I.id]}function R(){for(let V in Z)J.deleteBuffer(Z[V]);Z={},K={}}return{bind:H,update:Y,dispose:R}}var TF=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),G6=null;function wF(){if(G6===null)G6=new KQ(TF,16,16,I7,H6),G6.name="DFG_LUT",G6.minFilter=Y9,G6.magFilter=Y9,G6.wrapS=HJ,G6.wrapT=HJ,G6.generateMipmaps=!1,G6.needsUpdate=!0;return G6}class ZK{constructor(J={}){let{canvas:Q=zY(),context:$=null,depth:W=!0,stencil:Z=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:N=!1,outputBufferType:E=r9}=J;this.isWebGLRenderer=!0;let F;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=$.getContextAttributes().alpha}else F=K;let q=E,M=new Set([nW,cW,mW]),O=new Set([r9,o6,tJ,C7,uW,dW]),R=new Uint32Array(4),V=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},B=null,P=null,z=[],L=[],D=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=K6,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,f=!1,T=null,h=null,o=null,w=null;this._outputColorSpace=q9;let d=0,r=0,g=null,U0=-1,c=null,e=new q8,H0=new q8,S0=null,a=new I0(0),K0=0,A0=Q.width,x0=Q.height,g0=1,T0=null,R8=null,J8=new q8(0,0,A0,x0),o0=new q8(0,0,A0,x0),z8=!1,K8=new V7,j8=new _$,y8=!1,L9=!1,P9=new u0,f8=new j,e8=new q8,M9={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V9=!1;function d9(){return g===null?g0:1}let y=$;function m9(C,v){return Q.getContext(C,v)}let L8,u8,R0,_8,p0,s0,J9,k,_,b,Q0,t,X0,F0,u,i,G0,S,s,m,Z0,Y0,O0;try{let C={alpha:!0,depth:W,stencil:Z,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${vH}`);if(Q.addEventListener("webglcontextlost",M0,!1),Q.addEventListener("webglcontextrestored",b0,!1),Q.addEventListener("webglcontextcreationerror",a0,!1),y===null){if(y=m9("webgl2",C),y===null)if(m9("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}f0()}catch(C){throw Q.removeEventListener("webglcontextlost",M0,!1),Q.removeEventListener("webglcontextrestored",b0,!1),Q.removeEventListener("webglcontextcreationerror",a0,!1),l0("WebGLRenderer: "+C.message),C}function f0(){if(L8=new lE(y),L8.init(),Z0=new CF(y,L8),u8=new wE(y,L8,J,Z0),R0=new BF(y,L8),u8.reversedDepthBuffer&&N)R0.buffers.depth.setReversed(!0);h=y.createFramebuffer(),o=y.createFramebuffer(),w=y.createFramebuffer(),_8=new mE(y),p0=new YF,s0=new _F(y,L8,R0,p0,u8,Z0,_8),J9=new pE(A),k=new nU(y),Y0=new AE(y,k),_=new uE(y,k,_8,Y0),b=new nE(y,_,k,Y0,_8),S=new cE(y,u8,s0),u=new SE(p0),Q0=new HF(A,J9,L8,u8,Y0,u),t=new kF(A,p0),X0=new UF,F0=new OF(L8),G0=new kE(A,J9,R0,b,F,Y),i=new DF(A,b,u8),O0=new AF(y,_8,u8,R0),s=new TE(y,L8,_8),m=new dE(y,L8,_8),_8.programs=Q0.programs,A.capabilities=u8,A.extensions=L8,A.properties=p0,A.renderLists=X0,A.shadowMap=i,A.state=R0,A.info=_8}if(q!==r9)D=new iE(q,Q.width,Q.height,H,W,Z);let v0=new IX(A,y);this.xr=v0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let C=L8.get("WEBGL_lose_context");if(C)C.loseContext()},this.forceContextRestore=function(){let C=L8.get("WEBGL_lose_context");if(C)C.restoreContext()},this.getPixelRatio=function(){return g0},this.setPixelRatio=function(C){if(C===void 0)return;g0=C,this.setSize(A0,x0,!1)},this.getSize=function(C){return C.set(A0,x0)},this.setSize=function(C,v,l=!0){if(v0.isPresenting){y0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(A0=C,x0=v,Q.width=Math.floor(C*g0),Q.height=Math.floor(v*g0),l===!0)Q.style.width=C+"px",Q.style.height=v+"px";if(D!==null)D.setSize(Q.width,Q.height);this.setViewport(0,0,C,v)},this.getDrawingBufferSize=function(C){return C.set(A0*g0,x0*g0).floor()},this.setDrawingBufferSize=function(C,v,l){A0=C,x0=v,g0=l,Q.width=Math.floor(C*l),Q.height=Math.floor(v*l),this.setViewport(0,0,C,v)},this.setEffects=function(C){if(q===r9){l0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let v=0;v<C.length;v++)if(C[v].isOutputPass===!0){y0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(e)},this.getViewport=function(C){return C.copy(J8)},this.setViewport=function(C,v,l,x){if(C.isVector4)J8.set(C.x,C.y,C.z,C.w);else J8.set(C,v,l,x);R0.viewport(e.copy(J8).multiplyScalar(d9()).round())},this.getScissor=function(C){return C.copy(o0)},this.setScissor=function(C,v,l,x){if(C.isVector4)o0.set(C.x,C.y,C.z,C.w);else o0.set(C,v,l,x);R0.scissor(H0.copy(o0).multiplyScalar(d9()).round())},this.getScissorTest=function(){return z8},this.setScissorTest=function(C){R0.setScissorTest(z8=C)},this.setOpaqueSort=function(C){T0=C},this.setTransparentSort=function(C){R8=C},this.getClearColor=function(C){return C.copy(G0.getClearColor())},this.setClearColor=function(){G0.setClearColor(...arguments)},this.getClearAlpha=function(){return G0.getClearAlpha()},this.setClearAlpha=function(){G0.setClearAlpha(...arguments)},this.clear=function(C=!0,v=!0,l=!0){let x=0;if(C){let p=!1;if(g!==null){let q0=g.texture.format;p=M.has(q0)}if(p){let q0=g.texture.type,P0=O.has(q0),N0=G0.getClearColor(),_0=G0.getClearAlpha(),j0=N0.r,i0=N0.g,$8=N0.b;if(P0)R[0]=j0,R[1]=i0,R[2]=$8,R[3]=_0,y.clearBufferuiv(y.COLOR,0,R);else V[0]=j0,V[1]=i0,V[2]=$8,V[3]=_0,y.clearBufferiv(y.COLOR,0,V)}else x|=y.COLOR_BUFFER_BIT}if(v)x|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(l)x|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(x!==0)y.clear(x)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),T=C},this.dispose=function(){Q.removeEventListener("webglcontextlost",M0,!1),Q.removeEventListener("webglcontextrestored",b0,!1),Q.removeEventListener("webglcontextcreationerror",a0,!1),G0.dispose(),X0.dispose(),F0.dispose(),s0.dispose(),p0.dispose(),J9.dispose(),b.dispose(),_.dispose(),Y0.dispose(),O0.dispose(),Q0.dispose(),v0.dispose(),v0.removeEventListener("sessionstart",fK),v0.removeEventListener("sessionend",hK),G7.stop()};function M0(C){C.preventDefault(),sJ("WebGLRenderer: Context Lost."),f=!0}function b0(){sJ("WebGLRenderer: Context Restored."),f=!1;let C=_8.autoReset,v=i.enabled,l=i.autoUpdate,x=i.needsUpdate,p=i.type;f0(),_8.autoReset=C,i.enabled=v,i.autoUpdate=l,i.needsUpdate=x,i.type=p}function a0(C){l0("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function V0(C){let v=C.target;v.removeEventListener("dispose",V0),M8(v)}function M8(C){d8(C),p0.remove(C)}function d8(C){let v=p0.get(C).programs;if(v!==void 0){if(v.forEach(function(l){Q0.releaseProgram(l)}),C.isShaderMaterial)Q0.releaseShaderCache(C)}}this.renderBufferDirect=function(C,v,l,x,p,q0){if(v===null)v=M9;let P0=p.isMesh&&p.matrixWorld.determinantAffine()<0,N0=p5(C,v,l,x,p);R0.setMaterial(x,P0);let _0=l.index,j0=1;if(x.wireframe===!0){if(_0=_.getWireframeAttribute(l),_0===void 0)return;j0=2}let i0=l.drawRange,$8=l.attributes.position,z0=i0.start*j0,W8=(i0.start+i0.count)*j0;if(q0!==null)z0=Math.max(z0,q0.start*j0),W8=Math.min(W8,(q0.start+q0.count)*j0);if(_0!==null)z0=Math.max(z0,0),W8=Math.min(W8,_0.count);else if($8!==void 0&&$8!==null)z0=Math.max(z0,0),W8=Math.min(W8,$8.count);let h8=W8-z0;if(h8<0||h8===1/0)return;Y0.setup(p,x,N0,l,_0);let C8,D8=s;if(_0!==null)C8=k.get(_0),D8=m,D8.setIndex(C8);if(p.isMesh)if(x.wireframe===!0)R0.setLineWidth(x.wireframeLinewidth*d9()),D8.setMode(y.LINES);else D8.setMode(y.TRIANGLES);else if(p.isLine){let Q9=x.linewidth;if(Q9===void 0)Q9=1;if(R0.setLineWidth(Q9*d9()),p.isLineSegments)D8.setMode(y.LINES);else if(p.isLineLoop)D8.setMode(y.LINE_LOOP);else D8.setMode(y.LINE_STRIP)}else if(p.isPoints)D8.setMode(y.POINTS);else if(p.isSprite)D8.setMode(y.TRIANGLES);if(p.isBatchedMesh)if(!L8.get("WEBGL_multi_draw")){let{_multiDrawStarts:Q9,_multiDrawCounts:k0,_multiDrawCount:E9}=p,F8=_0?k.get(_0).bytesPerElement:1,E7=p0.get(x).currentProgram.getUniforms();for(let $9=0;$9<E9;$9++)E7.setValue(y,"_gl_DrawID",$9),D8.render(Q9[$9]/F8,k0[$9])}else D8.renderMultiDraw(p._multiDrawStarts,p._multiDrawCounts,p._multiDrawCount);else if(p.isInstancedMesh)D8.renderInstances(z0,h8,p.count);else if(l.isInstancedBufferGeometry){let Q9=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,k0=Math.min(l.instanceCount,Q9);D8.renderInstances(z0,h8,k0)}else D8.render(z0,h8)};function M6(C,v,l,x){if(T!==null&&C.isNodeMaterial)T.setObject(x,C);if(y8===!0)u.setState(C,l,!1);if(C.transparent===!0&&C.side===S8&&C.forceSinglePass===!1)C.side=H9,C.needsUpdate=!0,jJ(C,v,x),C.side=i6,C.needsUpdate=!0,jJ(C,v,x),C.side=S8;else jJ(C,v,x)}this.compile=function(C,v,l=null){if(l===null)l=C;if(T!==null)T.renderStart(C,v,l);if(P=F0.get(l),P.init(v),L.push(P),l.traverseVisible(function(p){if(p.isLight&&p.layers.test(v.layers)){if(P.pushLight(p),p.castShadow)P.pushShadow(p)}}),C!==l)C.traverseVisible(function(p){if(p.isLight&&p.layers.test(v.layers)){if(P.pushLight(p),p.castShadow)P.pushShadow(p)}});if(P.setupLights(),T!==null)T.updateLights(P.state.lightsArray);if(L9=this.localClippingEnabled,y8=u.init(this.clippingPlanes,L9),y8===!0)u.setGlobalState(this.clippingPlanes,v);if(T!==null)i.render(P.state.shadowsArray,l,v);let x=new Set;if(C.traverse(function(p){if(!(p.isMesh||p.isPoints||p.isLine||p.isSprite))return;let q0=p.material;if(q0)if(Array.isArray(q0))for(let P0=0;P0<q0.length;P0++){let N0=q0[P0];M6(N0,l,v,p),x.add(N0)}else M6(q0,l,v,p),x.add(q0)}),P=L.pop(),T!==null)T.renderEnd();return x},this.compileAsync=function(C,v,l=null){let x=this.compile(C,v,l);return new Promise((p)=>{function q0(){if(x.forEach(function(P0){let _0=p0.get(P0).currentProgram;if(_0===void 0||_0.isReady())x.delete(P0)}),x.size===0){p(C);return}setTimeout(q0,10)}if(L8.get("KHR_parallel_shader_compile")!==null)q0();else setTimeout(q0,10)})};let $W=null;function x5(C){if($W)$W(C)}function fK(){G7.stop()}function hK(){G7.start()}let G7=new XX;if(G7.setAnimationLoop(x5),typeof self<"u")G7.setContext(self);this.setAnimationLoop=function(C){$W=C,v0.setAnimationLoop(C),C===null?G7.stop():G7.start()},v0.addEventListener("sessionstart",fK),v0.addEventListener("sessionend",hK),this.render=function(C,v){if(v!==void 0&&v.isCamera!==!0){l0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;if(T!==null)T.renderStart(C,v);let l=v0.enabled===!0&&v0.isPresenting===!0,x=D!==null&&(g===null||l)&&D.begin(A,g);if(C.matrixWorldAutoUpdate===!0)C.updateMatrixWorld();if(v.parent===null&&v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(v0.enabled===!0&&v0.isPresenting===!0&&(D===null||D.isCompositing()===!1)){if(v0.cameraAutoUpdate===!0)v0.updateCamera(v);v=v0.getCamera()}if(C.isScene===!0)C.onBeforeRender(A,C,v,g);if(P=F0.get(C,L.length),P.init(v),P.state.textureUnits=s0.getTextureUnits(),L.push(P),P9.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera)j8.setFromArrayCamera(v);else K8.setFromProjectionMatrix(P9,SZ,v.reversedDepth);if(L9=this.localClippingEnabled,y8=u.init(this.clippingPlanes,L9),B=X0.get(C,z.length),B.init(),z.push(B),this.info.render.frame++,v0.enabled===!0&&v0.isPresenting===!0){let P0=A.xr.getDepthSensingMesh();if(P0!==null)WW(P0,v,-1/0,A.sortObjects)}if(WW(C,v,0,A.sortObjects),B.finish(),T!==null)T.updateLights(P.state.lightsArray);if(A.sortObjects===!0)B.sort(T0,R8);if(V9=v0.enabled===!1||v0.isPresenting===!1||v0.hasDepthSensing()===!1,V9)G0.addToRenderList(B,C);if(this.info.autoReset===!0)this.info.reset();if(y8===!0)u.beginShadows();let p=P.state.shadowsArray;if(i.render(p,C,v),y8===!0)u.endShadows();if((x&&D.hasRenderPass())===!1){let{opaque:P0,transmissive:N0}=B;if(P.setupLights(),v.isArrayCamera){let _0=v.cameras;if(N0.length>0)for(let j0=0,i0=_0.length;j0<i0;j0++){let $8=_0[j0];xK(P0,N0,C,$8)}if(V9)G0.render(C);for(let j0=0,i0=_0.length;j0<i0;j0++){let $8=_0[j0];bK(B,C,$8,$8.viewport)}}else{if(N0.length>0)xK(P0,N0,C,v);if(V9)G0.render(C);bK(B,C,v)}}if(g!==null&&r===0)s0.updateMultisampleRenderTarget(g),s0.updateRenderTargetMipmap(g);if(x)D.end(A);if(C.isScene===!0)C.onAfterRender(A,C,v);if(Y0.resetDefaultState(),U0=-1,c=null,L.pop(),L.length>0){if(P=L[L.length-1],s0.setTextureUnits(P.state.textureUnits),y8===!0)u.setGlobalState(A.clippingPlanes,P.state.camera)}else P=null;if(z.pop(),z.length>0)B=z[z.length-1];else B=null;if(T!==null)T.renderEnd()};function WW(C,v,l,x){if(C.visible===!1)return;if(C.layers.test(v.layers)){if(C.isGroup)l=C.renderOrder;else if(C.isLOD){if(C.autoUpdate===!0)C.update(v)}else if(C.isLight){if(P.pushLight(C),C.castShadow)P.pushShadow(C)}else if(C.isSprite){let P0=v.isArrayCamera?j8:K8;if(!C.frustumCulled||C.intersectsFrustum(P0)){if(x)e8.setFromMatrixPosition(C.matrixWorld).applyMatrix4(P9);let N0=b.update(C),_0=C.material;if(_0.visible)B.push(C,N0,_0,l,e8.z,null,v)}}else if(C.isMesh||C.isLine||C.isPoints){let P0=v.isArrayCamera?j8:K8;if(!C.frustumCulled||C.intersectsFrustum(P0)){let N0=b.update(C),_0=C.material;if(x){if(C.boundingSphere!==void 0){if(C.boundingSphere===null)C.computeBoundingSphere();e8.copy(C.boundingSphere.center)}else{if(N0.boundingSphere===null)N0.computeBoundingSphere();e8.copy(N0.boundingSphere.center)}e8.applyMatrix4(C.matrixWorld).applyMatrix4(P9)}if(Array.isArray(_0)){let j0=N0.groups;for(let i0=0,$8=j0.length;i0<$8;i0++){let z0=j0[i0],W8=_0[z0.materialIndex];if(W8&&W8.visible)B.push(C,N0,W8,l,e8.z,z0,v)}}else if(_0.visible)B.push(C,N0,_0,l,e8.z,null,v)}}}let q0=C.children;for(let P0=0,N0=q0.length;P0<N0;P0++)WW(q0[P0],v,l,x)}function bK(C,v,l,x){let{opaque:p,transmissive:q0,transparent:P0}=C;if(P.setupLightsView(l),y8===!0)u.setGlobalState(A.clippingPlanes,l);if(x)R0.viewport(e.copy(x));if(p.length>0)zQ(p,v,l);if(q0.length>0)zQ(q0,v,l);if(P0.length>0)zQ(P0,v,l);R0.buffers.depth.setTest(!0),R0.buffers.depth.setMask(!0),R0.buffers.color.setMask(!0),R0.setPolygonOffset(!1)}function xK(C,v,l,x){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[x.id]===void 0){let z0=L8.has("EXT_color_buffer_half_float")||L8.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[x.id]=new D9(1,1,{generateMipmaps:!0,type:z0?H6:r9,minFilter:a9,samples:Math.max(4,u8.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:t0.workingColorSpace})}let q0=P.state.transmissionRenderTarget[x.id],P0=x.viewport||e;q0.setSize(P0.z*A.transmissionResolutionScale,P0.w*A.transmissionResolutionScale);let N0=A.getRenderTarget(),_0=A.getActiveCubeFace(),j0=A.getActiveMipmapLevel();if(A.setRenderTarget(q0),A.getClearColor(a),K0=A.getClearAlpha(),K0<1)A.setClearColor(16777215,0.5);if(A.clear(),V9)G0.render(l);let i0=A.toneMapping;A.toneMapping=K6;let $8=x.viewport;if(x.viewport!==void 0)x.viewport=void 0;if(P.setupLightsView(x),y8===!0)u.setGlobalState(A.clippingPlanes,x);if(zQ(C,l,x),s0.updateMultisampleRenderTarget(q0),s0.updateRenderTargetMipmap(q0),L8.has("WEBGL_multisampled_render_to_texture")===!1){let z0=!1;for(let W8=0,h8=v.length;W8<h8;W8++){let C8=v[W8],{object:D8,geometry:Q9,material:k0,group:E9}=C8;if(k0.side===S8&&D8.layers.test(x.layers)){let F8=k0.side;k0.side=H9,k0.needsUpdate=!0,gK(D8,l,x,Q9,k0,E9),k0.side=F8,k0.needsUpdate=!0,z0=!0}}if(z0===!0)s0.updateMultisampleRenderTarget(q0),s0.updateRenderTargetMipmap(q0)}if(A.setRenderTarget(N0,_0,j0),A.setClearColor(a,K0),$8!==void 0)x.viewport=$8;A.toneMapping=i0}function zQ(C,v,l){let x=v.isScene===!0?v.overrideMaterial:null;for(let p=0,q0=C.length;p<q0;p++){let P0=C[p],{object:N0,geometry:_0,group:j0}=P0,i0=P0.material;if(i0.allowOverride===!0&&x!==null)i0=x;if(N0.layers.test(l.layers))gK(N0,v,l,_0,i0,j0)}}function gK(C,v,l,x,p,q0){if(T!==null&&p.isNodeMaterial)T.setObject(C,p);if(C.onBeforeRender(A,v,l,x,p,q0),C.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),p.onBeforeRender(A,v,l,x,C,q0),p.transparent===!0&&p.side===S8&&p.forceSinglePass===!1)p.side=H9,p.needsUpdate=!0,A.renderBufferDirect(l,v,x,p,C,q0),p.side=i6,p.needsUpdate=!0,A.renderBufferDirect(l,v,x,p,C,q0),p.side=S8;else A.renderBufferDirect(l,v,x,p,C,q0);C.onAfterRender(A,v,l,x,p,q0)}function pK(C){let v=0;for(let l of C)if(l.texture!==null)v++;return v}function jJ(C,v,l){if(v.isScene!==!0)v=M9;let x=p0.get(C),p=P.state.lights,q0=P.state.shadowsArray,P0=p.state.version,N0=Q0.getParameters(C,p.state,q0,v,l,P.state.lightProbeGridArray),_0=Q0.getProgramCacheKey(N0),j0=x.programs;x.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?v.environment:null,x.fog=v.fog;let i0=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;if(x.envMap=J9.get(C.envMap||x.environment,i0),x.envMapRotation=x.environment!==null&&C.envMap===null?v.environmentRotation:C.envMapRotation,j0===void 0)C.addEventListener("dispose",V0),j0=new Map,x.programs=j0,x.programVariants=new Map;let $8=j0.get(_0);if($8!==void 0){if(x.currentProgram===$8&&x.lightsStateVersion===P0)return uK(C,N0),$8}else{if(N0.uniforms=Q0.getUniforms(C),T!==null&&C.isNodeMaterial)T.build(C,l,N0);C.onBeforeCompile(N0,A),$8=Q0.acquireProgram(N0,_0),j0.set(_0,$8),x.uniforms=N0.uniforms}let z0=x.uniforms;if(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)z0.clippingPlanes=u.uniform;if(uK(C,N0),x.needsLights=u5(C),x.lightsStateVersion=P0,x.needsLights)z0.ambientLightColor.value=p.state.ambient,z0.lightProbe.value=p.state.probe,z0.sunLights.value=p.state.sun,z0.sunLightShadows.value=p.state.sunShadow,z0.directionalLights.value=p.state.directional,z0.directionalLightShadows.value=p.state.directionalShadow,z0.spotLights.value=p.state.spot,z0.spotLightShadows.value=p.state.spotShadow,z0.rectAreaLights.value=p.state.rectArea,z0.ltc_1.value=p.state.rectAreaLTC1,z0.ltc_2.value=p.state.rectAreaLTC2,z0.pointLights.value=p.state.point,z0.pointLightShadows.value=p.state.pointShadow,z0.hemisphereLights.value=p.state.hemi,z0.sunShadowMatrix.value=p.state.sunShadowMatrix,z0.sunShadowCascade.value=p.state.sunShadowCascade,z0.directionalShadowMatrix.value=p.state.directionalShadowMatrix,z0.spotLightMatrix.value=p.state.spotLightMatrix,z0.spotLightMap.value=p.state.spotLightMap,z0.pointShadowMatrix.value=p.state.pointShadowMatrix;return x.numLightProbeGrids=pK(P.state.lightProbeGridArray),x.currentProgram=$8,x.uniformsList=null,$8}function g5(C,v,l,x,p){let q0=p0.get(C),P0=q0.currentProgram.id+","+x+","+p,N0=q0.programVariants.get(P0);if(N0===void 0)N0=jJ(C,v,l),q0.programVariants.set(P0,N0);else q0.currentProgram=N0,q0.uniformsList=null,q0.outputColorSpace=x,q0.toneMapping=p;return N0}function lK(C){if(C.uniformsList===null){let v=C.currentProgram.getUniforms();C.uniformsList=OQ.seqWithValue(v.seq,C.uniforms)}return C.uniformsList}function uK(C,v){let l=p0.get(C);l.outputColorSpace=v.outputColorSpace,l.batching=v.batching,l.batchingColor=v.batchingColor,l.instancing=v.instancing,l.instancingColor=v.instancingColor,l.instancingMorph=v.instancingMorph,l.skinning=v.skinning,l.morphTargets=v.morphTargets,l.morphNormals=v.morphNormals,l.morphColors=v.morphColors,l.morphTargetsCount=v.morphTargetsCount,l.numClippingPlanes=v.numClippingPlanes,l.numIntersection=v.numClipIntersection,l.vertexAlphas=v.vertexAlphas,l.vertexTangents=v.vertexTangents,l.toneMapping=v.toneMapping}function p5(C,v,l,x,p){if(v.isScene!==!0)v=M9;s0.resetTextureUnits();let q0=v.fog,P0=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?v.environment:null,N0=g===null?A.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:t0.workingColorSpace,_0=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j0=J9.get(x.envMap||P0,_0),i0=x.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,$8=!!l.attributes.tangent&&(!!x.normalMap||x.anisotropy>0),z0=!!l.morphAttributes.position,W8=!!l.morphAttributes.normal,h8=!!l.morphAttributes.color,C8=K6;if(x.toneMapped){if(g===null||g.isXRRenderTarget===!0)C8=A.toneMapping}let D8=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,Q9=D8!==void 0?D8.length:0,k0=p0.get(x),E9=P.state.lights;if(y8===!0){if(L9===!0||C!==c){let A8=C===c&&x.id===U0;u.setState(x,C,A8)}}let F8=!1,E7=!1;if(x.version===k0.__version){if(k0.needsLights&&k0.lightsStateVersion!==E9.state.version)F8=!0;else if(p.isBatchedMesh&&k0.batching===!1)F8=!0;else if(!p.isBatchedMesh&&k0.batching===!0)F8=!0;else if(p.isBatchedMesh&&k0.batchingColor===!0&&p._colorsTexture===null)F8=!0;else if(p.isBatchedMesh&&k0.batchingColor===!1&&p._colorsTexture!==null)F8=!0;else if(p.isInstancedMesh&&k0.instancing===!1)F8=!0;else if(!p.isInstancedMesh&&k0.instancing===!0)F8=!0;else if(p.isSkinnedMesh&&k0.skinning===!1)F8=!0;else if(!p.isSkinnedMesh&&k0.skinning===!0)F8=!0;else if(p.isInstancedMesh&&k0.instancingColor===!0&&p.instanceColor===null)F8=!0;else if(p.isInstancedMesh&&k0.instancingColor===!1&&p.instanceColor!==null)F8=!0;else if(p.isInstancedMesh&&k0.instancingMorph===!0&&p.morphTexture===null)F8=!0;else if(p.isInstancedMesh&&k0.instancingMorph===!1&&p.morphTexture!==null)F8=!0;else if(k0.envMap!==j0)F8=!0;else if(x.fog===!0&&k0.fog!==q0)F8=!0;else if(k0.numClippingPlanes!==void 0&&(k0.numClippingPlanes!==u.numPlanes||k0.numIntersection!==u.numIntersection))F8=!0;else if(k0.vertexAlphas!==i0)F8=!0;else if(k0.vertexTangents!==$8)F8=!0;else if(k0.morphTargets!==z0)F8=!0;else if(k0.morphNormals!==W8)F8=!0;else if(k0.morphColors!==h8)F8=!0;else if(k0.morphTargetsCount!==Q9)F8=!0;else if(k0.numLightProbeGrids!==pK(P.state.lightProbeGridArray))F8=!0;else if(k0.outputColorSpace!==N0||k0.toneMapping!==C8)E7=!0}else F8=!0,k0.__version=x.version;let $9=k0.currentProgram;if(F8===!0||E7===!0){if($9=E7===!0?g5(x,v,p,N0,C8):jJ(x,v,p),T&&x.isNodeMaterial)T.onUpdateProgram(x,$9,k0)}let kQ=!1,g6=!1,N7=!1,Y8=$9.getUniforms(),s8=k0.uniforms;if(R0.useProgram($9.program))kQ=!0,g6=!0,N7=!0;if(x.id!==U0)U0=x.id,g6=!0;if(kQ||c!==C){if(R0.buffers.depth.getReversed()&&C.reversedDepth!==!0)C._reversedDepth=!0,C.updateProjectionMatrix();Y8.setValue(y,"projectionMatrix",C.projectionMatrix),Y8.setValue(y,"viewMatrix",C.matrixWorldInverse);let m8=Y8.map.cameraPosition;if(m8!==void 0)m8.setValue(y,f8.setFromMatrixPosition(C.matrixWorld));if(u8.logarithmicDepthBuffer)Y8.setValue(y,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2));if(x.isMeshPhongMaterial||x.isMeshToonMaterial||x.isMeshLambertMaterial||x.isMeshBasicMaterial||x.isMeshStandardMaterial||x.isShaderMaterial)Y8.setValue(y,"isOrthographic",C.isOrthographicCamera===!0);if(c!==C)c=C,g6=!0,N7=!0}if(k0.needsLights){if(E9.state.sunShadowMap.length>0)Y8.setValue(y,"sunShadowMap",E9.state.sunShadowMap,s0);if(E9.state.directionalShadowMap.length>0)Y8.setValue(y,"directionalShadowMap",E9.state.directionalShadowMap,s0);if(E9.state.spotShadowMap.length>0)Y8.setValue(y,"spotShadowMap",E9.state.spotShadowMap,s0);if(E9.state.pointShadowMap.length>0)Y8.setValue(y,"pointShadowMap",E9.state.pointShadowMap,s0)}if(p.isSkinnedMesh){Y8.setOptional(y,p,"bindMatrix"),Y8.setOptional(y,p,"bindMatrixInverse");let A8=p.skeleton;if(A8){if(A8.boneTexture===null)A8.computeBoneTexture();Y8.setValue(y,"boneTexture",A8.boneTexture,s0)}}if(p.isBatchedMesh){if(Y8.setOptional(y,p,"batchingTexture"),Y8.setValue(y,"batchingTexture",p._matricesTexture,s0),Y8.setOptional(y,p,"batchingIdTexture"),Y8.setValue(y,"batchingIdTexture",p._indirectTexture,s0),Y8.setOptional(y,p,"batchingColorTexture"),p._colorsTexture!==null)Y8.setValue(y,"batchingColorTexture",p._colorsTexture,s0)}let c9=l.morphAttributes;if(c9.position!==void 0||c9.normal!==void 0||c9.color!==void 0)S.update(p,l,$9);if(g6||k0.receiveShadow!==p.receiveShadow)k0.receiveShadow=p.receiveShadow,Y8.setValue(y,"receiveShadow",p.receiveShadow);if((x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial)&&x.envMap===null&&v.environment!==null)s8.envMapIntensity.value=v.environmentIntensity;if(s8.dfgLUT!==void 0)s8.dfgLUT.value=wF();if(g6){if(Y8.setValue(y,"toneMappingExposure",A.toneMappingExposure),k0.needsLights)l5(s8,N7);if(q0&&x.fog===!0)t.refreshFogUniforms(s8,q0);if(t.refreshMaterialUniforms(s8,x,g0,x0,P.state.transmissionRenderTarget[C.id]),k0.needsLights&&k0.numLightProbeGrids>0){let A8=I,m8=0;for(let V6 of P.state.lightProbeGridArray){if(V6.texture===null)continue;A8.textures[m8]=V6.texture,A8.min[m8]=V6.boundingBox.min,A8.max[m8]=V6.boundingBox.max,A8.resolution[m8]=V6.resolution,m8++}for(let V6 in A8)A8[V6].length=m8;s8.probesSH.value=A8.textures,s8.probesMin.value=A8.min,s8.probesMax.value=A8.max,s8.probesResolution.value=A8.resolution}OQ.upload(y,lK(k0),s8,s0)}if(x.isShaderMaterial&&x.uniformsNeedUpdate===!0)OQ.upload(y,lK(k0),s8,s0),x.uniformsNeedUpdate=!1;if(x.isSpriteMaterial)Y8.setValue(y,"center",p.center);if(Y8.setValue(y,"modelViewMatrix",p.modelViewMatrix),Y8.setValue(y,"normalMatrix",p.normalMatrix),Y8.setValue(y,"modelMatrix",p.matrixWorld),x.uniformsGroups!==void 0){let A8=x.uniformsGroups;for(let m8=0,V6=A8.length;m8<V6;m8++){let mK=A8[m8];O0.update(mK,$9),O0.bind(mK,$9)}}return $9}function l5(C,v){C.ambientLightColor.needsUpdate=v,C.lightProbe.needsUpdate=v,C.sunLights.needsUpdate=v,C.sunLightShadows.needsUpdate=v,C.directionalLights.needsUpdate=v,C.directionalLightShadows.needsUpdate=v,C.pointLights.needsUpdate=v,C.pointLightShadows.needsUpdate=v,C.spotLights.needsUpdate=v,C.spotLightShadows.needsUpdate=v,C.rectAreaLights.needsUpdate=v,C.hemisphereLights.needsUpdate=v}function u5(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return d},this.getActiveMipmapLevel=function(){return r},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(C,v,l){let x=p0.get(C);if(x.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,x.__autoAllocateDepthBuffer===!1)x.__useRenderToTexture=!1;p0.get(C.texture).__webglTexture=v,p0.get(C.depthTexture).__webglTexture=x.__autoAllocateDepthBuffer?void 0:l,x.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,v){let l=p0.get(C);l.__webglFramebuffer=v,l.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(C,v=0,l=0){g=C,d=v,r=l;let x=null,p=!1,q0=!1;if(C){let N0=p0.get(C);if(N0.__useDefaultFramebuffer!==void 0){R0.bindFramebuffer(y.FRAMEBUFFER,N0.__webglFramebuffer),e.copy(C.viewport),H0.copy(C.scissor),S0=C.scissorTest,R0.viewport(e),R0.scissor(H0),R0.setScissorTest(S0),U0=-1;return}else if(N0.__webglFramebuffer===void 0)s0.setupRenderTarget(C);else if(N0.__hasExternalTextures)s0.rebindTextures(C,p0.get(C.texture).__webglTexture,p0.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let i0=C.depthTexture;if(N0.__boundDepthTexture!==i0){if(i0!==null&&p0.has(i0)&&(C.width!==i0.image.width||C.height!==i0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");s0.setupDepthRenderbuffer(C)}}let _0=C.texture;if(_0.isData3DTexture||_0.isDataArrayTexture||_0.isCompressedArrayTexture)q0=!0;let j0=p0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget){if(Array.isArray(j0[v]))x=j0[v][l];else x=j0[v];p=!0}else if(C.samples>0&&s0.useMultisampledRTT(C)===!1)x=p0.get(C).__webglMultisampledFramebuffer;else if(Array.isArray(j0))x=j0[l];else x=j0;e.copy(C.viewport),H0.copy(C.scissor),S0=C.scissorTest}else e.copy(J8).multiplyScalar(g0).floor(),H0.copy(o0).multiplyScalar(g0).floor(),S0=z8;if(l!==0)x=h;if(R0.bindFramebuffer(y.FRAMEBUFFER,x))R0.drawBuffers(C,x);if(R0.viewport(e),R0.scissor(H0),R0.setScissorTest(S0),p){let N0=p0.get(C.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+v,N0.__webglTexture,l)}else if(q0){let N0=v;for(let _0=0;_0<C.textures.length;_0++){let j0=p0.get(C.textures[_0]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+_0,j0.__webglTexture,l,N0)}}else if(C!==null&&l!==0){let N0=p0.get(C.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,N0.__webglTexture,l)}U0=-1};function dK(C){let v=p0.get(C);if(v.__readFormat!==C.format||v.__readType!==C.type)v.__readFormat=C.format,v.__readType=C.type,v.__formatReadable=u8.textureFormatReadable(C.format),v.__typeReadable=u8.textureTypeReadable(C.type);return v}if(this.readRenderTargetPixels=function(C,v,l,x,p,q0,P0,N0=0){if(!(C&&C.isWebGLRenderTarget)){l0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _0=p0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&P0!==void 0){if(_0=_0[P0],Array.isArray(_0))_0=_0[0]}if(_0){R0.bindFramebuffer(y.FRAMEBUFFER,_0);try{let j0=C.textures[N0],i0=j0.format,$8=j0.type;if(C.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+N0);let z0=dK(j0);if(z0.__formatReadable===!1){l0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(z0.__typeReadable===!1){l0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(v>=0&&v<=C.width-x&&(l>=0&&l<=C.height-p))y.readPixels(v,l,x,p,Z0.convert(i0),Z0.convert($8),q0)}finally{let j0=g!==null?p0.get(g).__webglFramebuffer:null;R0.bindFramebuffer(y.FRAMEBUFFER,j0)}}},this.readRenderTargetPixelsAsync=async function(C,v,l,x,p,q0,P0,N0=0){if(!(C&&C.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _0=p0.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&P0!==void 0){if(_0=_0[P0],Array.isArray(_0))_0=_0[0]}if(_0)if(v>=0&&v<=C.width-x&&(l>=0&&l<=C.height-p)){R0.bindFramebuffer(y.FRAMEBUFFER,_0);let j0=C.textures[N0],i0=j0.format,$8=j0.type;if(C.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+N0);let z0=dK(j0);if(z0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(z0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let W8=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,W8),y.bufferData(y.PIXEL_PACK_BUFFER,q0.byteLength,y.STREAM_READ),y.readPixels(v,l,x,p,Z0.convert(i0),Z0.convert($8),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null);let h8=g!==null?p0.get(g).__webglFramebuffer:null;R0.bindFramebuffer(y.FRAMEBUFFER,h8);let C8=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await AY(y,C8,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,W8),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,q0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(W8),y.deleteSync(C8),q0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,v=null,l=0){let x=Math.pow(2,-l),p=Math.floor(C.image.width*x),q0=Math.floor(C.image.height*x),P0=v!==null?v.x:0,N0=v!==null?v.y:0;s0.setTexture2D(C,0),y.copyTexSubImage2D(y.TEXTURE_2D,l,0,0,P0,N0,p,q0),R0.unbindTexture()},this.copyTextureToTexture=function(C,v,l=null,x=null,p=0,q0=0){let P0,N0,_0,j0,i0,$8,z0,W8,h8,C8=C.isCompressedTexture?C.mipmaps[q0]:C.image;if(l!==null)P0=l.max.x-l.min.x,N0=l.max.y-l.min.y,_0=l.isBox3?l.max.z-l.min.z:1,j0=l.min.x,i0=l.min.y,$8=l.isBox3?l.min.z:0;else{let Y8=Math.pow(2,-p);if(P0=Math.floor(C8.width*Y8),N0=Math.floor(C8.height*Y8),C.isDataArrayTexture)_0=C8.depth;else if(C.isData3DTexture)_0=Math.floor(C8.depth*Y8);else _0=1;j0=0,i0=0,$8=0}if(x!==null)z0=x.x,W8=x.y,h8=x.z;else z0=0,W8=0,h8=0;let D8=Z0.convert(v.format),Q9=Z0.convert(v.type),k0;if(v.isData3DTexture)s0.setTexture3D(v,0),k0=y.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)s0.setTexture2DArray(v,0),k0=y.TEXTURE_2D_ARRAY;else s0.setTexture2D(v,0),k0=y.TEXTURE_2D;R0.activeTexture(y.TEXTURE0),R0.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,v.flipY),R0.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),R0.pixelStorei(y.UNPACK_ALIGNMENT,v.unpackAlignment);let E9=R0.getParameter(y.UNPACK_ROW_LENGTH),F8=R0.getParameter(y.UNPACK_IMAGE_HEIGHT),E7=R0.getParameter(y.UNPACK_SKIP_PIXELS),$9=R0.getParameter(y.UNPACK_SKIP_ROWS),kQ=R0.getParameter(y.UNPACK_SKIP_IMAGES);R0.pixelStorei(y.UNPACK_ROW_LENGTH,C8.width),R0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,C8.height),R0.pixelStorei(y.UNPACK_SKIP_PIXELS,j0),R0.pixelStorei(y.UNPACK_SKIP_ROWS,i0),R0.pixelStorei(y.UNPACK_SKIP_IMAGES,$8);let g6=C.isDataArrayTexture||C.isData3DTexture,N7=v.isDataArrayTexture||v.isData3DTexture;if(C.isDepthTexture){let Y8=p0.get(C),s8=p0.get(v),c9=p0.get(Y8.__renderTarget),A8=p0.get(s8.__renderTarget);R0.bindFramebuffer(y.READ_FRAMEBUFFER,c9.__webglFramebuffer),R0.bindFramebuffer(y.DRAW_FRAMEBUFFER,A8.__webglFramebuffer);for(let m8=0;m8<_0;m8++){if(g6)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,p0.get(C).__webglTexture,p,$8+m8),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,p0.get(v).__webglTexture,q0,h8+m8);y.blitFramebuffer(j0,i0,j0+P0,i0+N0,z0,W8,z0+P0,W8+N0,y.DEPTH_BUFFER_BIT,y.NEAREST)}R0.bindFramebuffer(y.READ_FRAMEBUFFER,null),R0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(p!==0||C.isRenderTargetTexture||p0.has(C)){let Y8=p0.get(C),s8=p0.get(v);R0.bindFramebuffer(y.READ_FRAMEBUFFER,o),R0.bindFramebuffer(y.DRAW_FRAMEBUFFER,w);for(let c9=0;c9<_0;c9++){if(g6)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Y8.__webglTexture,p,$8+c9);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Y8.__webglTexture,p);if(N7)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,s8.__webglTexture,q0,h8+c9);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,s8.__webglTexture,q0);if(p!==0)y.blitFramebuffer(j0,i0,j0+P0,i0+N0,z0,W8,z0+P0,W8+N0,y.COLOR_BUFFER_BIT,y.NEAREST);else if(N7)y.copyTexSubImage3D(k0,q0,z0,W8,h8+c9,j0,i0,P0,N0);else y.copyTexSubImage2D(k0,q0,z0,W8,j0,i0,P0,N0)}R0.bindFramebuffer(y.READ_FRAMEBUFFER,null),R0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(N7)if(C.isDataTexture||C.isData3DTexture)y.texSubImage3D(k0,q0,z0,W8,h8,P0,N0,_0,D8,Q9,C8.data);else if(v.isCompressedArrayTexture)y.compressedTexSubImage3D(k0,q0,z0,W8,h8,P0,N0,_0,D8,C8.data);else y.texSubImage3D(k0,q0,z0,W8,h8,P0,N0,_0,D8,Q9,C8);else if(C.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,q0,z0,W8,P0,N0,D8,Q9,C8.data);else if(C.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,q0,z0,W8,C8.width,C8.height,D8,C8.data);else y.texSubImage2D(y.TEXTURE_2D,q0,z0,W8,P0,N0,D8,Q9,C8);if(R0.pixelStorei(y.UNPACK_ROW_LENGTH,E9),R0.pixelStorei(y.UNPACK_IMAGE_HEIGHT,F8),R0.pixelStorei(y.UNPACK_SKIP_PIXELS,E7),R0.pixelStorei(y.UNPACK_SKIP_ROWS,$9),R0.pixelStorei(y.UNPACK_SKIP_IMAGES,kQ),q0===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0)y.generateMipmap(k0);R0.unbindTexture()},this.initRenderTarget=function(C){if(p0.get(C).__webglFramebuffer===void 0)s0.setupRenderTarget(C)},this.initTexture=function(C){if(C.isCubeTexture)s0.setTextureCube(C,0);else if(C.isData3DTexture)s0.setTexture3D(C,0);else if(C.isDataArrayTexture||C.isCompressedArrayTexture)s0.setTexture2DArray(C,0);else s0.setTexture2D(C,0);R0.unbindTexture()},this.resetState=function(){d=0,r=0,g=null,R0.reset(),Y0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return SZ}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=t0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=t0._getUnpackColorSpace()}}var{sin:D0,cos:H8,PI:m0,abs:TL,hypot:SF,min:wL,max:SL,atan2:jF}=Math,{clamp:k8,lerp:zX}=U6,E0=(...J)=>new j(...J);function W0(J,Q,$){let W=k8(($-J)/(Q-J),0,1);return W*W*(3-2*W)}var p9=(J,Q,$)=>J+jF(D0(Q-J),H8(Q-J))*$,C9=(J,Q,$,W=5)=>zX(J,Q,1-Math.exp(-$*W)),LQ=1.59,T7=8.86,vF=-12,l$=[[-8.4,6],[-0.04,5],[7.72,5]],d0=(J,Q)=>SF(J.x-Q.x,J.z-Q.z),G9=(J)=>E0(J.x,0,J.z),I9=E0(T7,0,vF),KK=[];for(let[J,Q]of l$)for(let $ of[-1,1]){let W=$<0?-7.89:1.26;KK.push([W,W+6.63,J-0.65,J+1.23*(Q-1)+0.57])}KK.push([0.86,1.97,13.89,14.95]);function u$(J,Q=!1){let $=J.z<-11.74&&Q;return J.x=k8(J.x,$?T7-0.79:-10.04,$?T7+0.79:10.04),J.z=k8(J.z,Q&&Math.abs(J.x-T7)<0.8?-17.6:zX(-10.79,-11.52,W0(1.36,2.38,Math.abs(J.x-T7))),16.58),kX.constrain(J)}function HK(J){function Q(Y){for(let[X,U,G,N]of J){if(Y.x<=X||Y.x>=U||Y.z<=G||Y.z>=N)continue;let E=Math.min(Y.x-X,U-Y.x,Y.z-G,N-Y.z);if(E===Y.x-X)Y.x=X;else if(E===U-Y.x)Y.x=U;else if(E===Y.z-G)Y.z=G;else Y.z=N}return Y}function $(Y,X){for(let U of J){let G=0,N=1;for(let[E,F]of[["x",0],["z",2]]){let q=U[F]+0.0001,M=U[F+1]-0.0001,O=X[E]-Y[E];if(Math.abs(O)<0.00000001){if(Y[E]<=q||Y[E]>=M)N=-1}else{let R=(q-Y[E])/O,V=(M-Y[E])/O;G=Math.max(G,Math.min(R,V)),N=Math.min(N,Math.max(R,V))}}if(G<N)return!1}return!0}let W=J.flatMap(([Y,X,U,G])=>[E0(Y,0,U),E0(Y,0,G),E0(X,0,U),E0(X,0,G)]),Z=W.map((Y)=>W.map((X)=>$(Y,X)?d0(Y,X):1/0));function K(Y,X){if($(Y,X))return X;let U=W.map((F)=>$(F,X)?d0(F,X):1/0),G=new Set,N=1/0,E=Y;for(;;){let F=-1,q=N;for(let R=0;R<U.length;R++)if(!G.has(R)&&U[R]<q)F=R,q=U[R];if(F<0)break;G.add(F);let M=W[F],O=d0(M,Y);if(O>0.0001&&q+O<N&&$(Y,M))N=q+O,E=M;for(let R=0;R<U.length;R++)U[R]=Math.min(U[R],q+Z[F][R])}return E}function H(Y,X,U){let G=K(Y,X),N=d0(G,Y);if(N>0.00001){let E=Math.min(1,U/N);Y.x+=E*(G.x-Y.x),Y.z+=E*(G.z-Y.z)}return Math.min(U,N)}return{constrain:Q,clear:$,waypoint:K,moveTo:H}}var kX=HK(KK),{clear:BJ,waypoint:jL,moveTo:_J}=kX;function YK(J,Q){let $=Q.x-J.p.x,W=Q.z-J.p.z,Z=$*H8(J.yaw)-W*D0(J.yaw),K=-$*D0(J.yaw)-W*H8(J.yaw),H=Math.atan2(Z,K),Y=["Ahead","Ahead right","Right","Behind right","Behind","Behind left","Left","Ahead left"][(8+Math.round(H*4/Math.PI))%8];return{angle:H,name:Y}}var yF=(J)=>J.m.strikes>=2&&J.time-J.m.heard<=5;function d$(J){let{m:Q,time:$}=J;if(!Q.alert||J.lost)return;let W=W0(10,1.1,Q.distance);if($>Q.wake&&Q.distance<10.5&&$>=(Q.pounding||0))Q.beat=$,Q.pounding=$+0.92-0.575*W,J.events.push({fx:"heart",p:J.p.clone(),force:0.16+0.96*W});if(Q.lure){if(Q.baitAt=$,!Q.found&&Q.searchUntil)Q.found=!0,J.fx("search",Q.lure,6.8,0.87)}if(J.act===4&&Q.distance<3.65&&J.tail.mode==="run"&&!J.tail.opened)J.once("breachVoice",()=>{J.tail.pointAt=$,J.mimic("echoClose",Q.p.clone().setY(1.7),"hunter")})}function XK(J){if(J.act!==4||J.lost||J.tail.wheel<0||J.m.lure||J.time<J.m.rest||J.m.distance>=3.45)return!1;let Q=1.49*(1-J.tail.lifts[J.tail.wheel]);return!J.tail.turning||Q+0.14>(J.m.distance-1.01)/3.07}function fF(J){let{m:Q,p:$,time:W,tail:Z}=J;if(Z?.tug)return"It’s got Eira!";if(W<Q.surge)return Q.rage?"It knows that clap! Run!":"Clang! It’s speeding up";if(Q.lure){if(d0($,Q.lure)<1.55)return"Run away from the clap!";if(Q.searchUntil)return"Searching near the clap";return"Following the clap"}if(XK(J))return"Let go! Circle the crates";if(W-Q.baitAt<1.17)return"It’s after you again!";if(J.tail?.turning)return"It can hear the chains";if(W<Q.wake&&J.tail)return"The door is splitting…";if(Q.distance<3.25)return"It’s too close!";return"In pursuit"}function AX(J,Q,$){let{m:W,time:Z}=J,K=Q("hunt"),H=J.playing&&W.alert&&J.tail?.mode!=="slide";K.hidden=!H;let Y=Q("clap"),X=yF(J);Y.classList.toggle("risk",X),$(Y.querySelector("span"),X?"Clapping will speed it up":!W.alert?"Clap · wake it":"Clap · distract");let U=X?k8((Z-W.heard)/5,0,1):k8((Z-J.lastClap)/1.6,0,1);if(Y.style.setProperty("--ready",U*100+"%"),!H){Q("dread").style.opacity=0;return}let{angle:G,name:N}=YK(J,W.p),E=Z-(W.beat??-10),F=Math.max(W0(0.19,0,E),0.56*W0(0.135,0,Math.abs(E-0.15))),q=W0(10,1,W.distance),M=50+55*D0(G),O=50-55*H8(G),R=Q("dread");R.style.background="radial-gradient(ellipse 66% 52% at "+M+"% "+O+"%,#ff2305cf,transparent 76%),radial-gradient(ellipse at center,transparent 57%,#8d070238 82%,#a00c06)",R.style.opacity=q*(0.39+0.31*F),$(Q("pursuit"),fF(J)),$(Q("distance"),W.distance<10?W.distance.toFixed(1).replace(".",","):String(Math.round(W.distance))),$(Q("direction"),N),K.style.setProperty("--throb",F),Q("needle").style.transform="rotate("+G+"rad)",Q("dial").style.setProperty("--kick",1+F*0.26),K.classList.toggle("urgent",W.distance<3.45||Z<W.surge),K.classList.toggle("diverted",!!W.lure&&d0(J.p,W.lure)>1.55)}var v6=-10.87,K7=-1.49,e9=-7.27,m$=v6-K7,y6=(J)=>m$+J,f6=(J,Q,$)=>E0(J,Q,y6($)),MQ=v6-1.6,UK=y6(e9+2.12),GK=(J)=>J?-0.24:-0.39;class w7{constructor(){this.p=E0(0,0,16.14),this.yaw=Math.PI,this.stride=this.walk=this.foot=0,this.alert=!1,this.wake=1/0,this.distance=1/0}start(J){if(this.alert)return;this.alert=!0;let{p:Q,time:$}=J;if(this.p.x=Math.abs(Q.x)<4?0:Math.sign(Q.x)*8.88,d0(Q,this.p)<6)this.p.x=Q.x>=0?-6.65:6.65;this.distance=d0(this.p,Q),this.target=G9(Q),this.wake=$+1.35,this.yaw=Math.atan2(Q.x-this.p.x,Q.z-this.p.z);let W=this.p.clone();J.fx("copy",W,6),J.after(0.43,()=>J.fx("copy",W,7)),J.after(0.92,()=>J.fx("heavy",W,13,2.4))}distract(J){this.start(J),this.found=!1,this.lure=G9(J.p),this.until=J.time+4.5,this.searchUntil=0}tick(J,Q){if(!this.alert)return;let{p:$,time:W}=J;if(this.distance=d0(this.p,$),this.stride=0,W<this.wake)return;if(this.lure&&(W>this.until||this.searchUntil&&W>this.searchUntil))this.lure=null;if(this.lure&&!this.searchUntil&&d0(this.p,this.lure)<0.1)this.searchUntil=W+1.14;this.target=this.lure||G9($);let Z=this.lure?2.54:this.distance>5?2.36:2.08,K=this.p.clone(),H=_J(this.p,this.target,Q*Z);if(this.distance=d0(this.p,$),this.stride=H/Q,H>0.0001){if(this.yaw=p9(this.yaw,Math.atan2(this.p.x-K.x,this.p.z-K.z),1-Math.exp(-Q*6)),this.walk+=H,this.foot+=H,this.foot>0.98){if(this.foot-=0.98,J.fx("heavy",this.p,6,1.66),this.distance<4)J.fx("creak",this.p)}}if(this.distance<1.04&&BJ(this.p,$))J.capture()}}var h6={2:{half:5.55,start:12,end:-15,blocks:[[-1.8,1.8,2.4,7],[-2.2,2.2,-9.6,-1.45]]},3:{half:6.85,start:15,end:-16.5,blocks:[[-0.46,4.35,6.65,10.38],[-4.82,-1.75,-2.8,1.44],[1.75,4.82,-2.8,1.44]]},4:{half:7.8,start:9,end:-10.6,blocks:[[-1.85,1.85,-0.65,4.38],[-6.3,-4.2,-6.4,-2.75],[4.2,6.3,-6.4,-2.75]]},5:{half:5.24,start:MQ,end:y6(e9+0.43),blocks:[]}},CJ=[[-3.72,8.7,1.72],[4.73,7.58,0.99],[1.21,0,0.95],[-3.68,-9.81,2.45],[3.25,-11.35,2.36]],IJ=[-5.67,-1.12,3.98],j9=-6.93,J6=[E0(-3.23,0,-10.4),E0(3.23,0,-10.4)];for(let J of Object.values(h6))J.nav=HK(J.blocks);class EK extends w7{constructor(J){super();this.p.set(0,0,J.p.z+6.32),this.target=G9(J.p),this.distance=6.32,this.alert=!0,this.wake=J.time+(J.act===2?1.8:1.55),this.rest=this.surge=this.breath=this.pounding=0,this.strikes=0,this.heard=-10}distract(J){if(this.strikes=J.time-this.heard>5?1:this.strikes+1,this.heard=J.time,this.found=!1,this.strikes>2){this.lure=null,this.rage=!0,this.surge=J.time+1.6,J.fx("snarl",this.p,6);return}this.lure=G9(J.p),this.until=J.time+4.3,this.searchUntil=0}chase(J,Q,$){let{p:W,time:Z}=J;if(this.lure&&(Z>this.until||this.searchUntil&&Z>this.searchUntil))this.lure=null;if(this.lure&&!this.searchUntil&&d0(this.p,this.lure)<0.12)this.searchUntil=Z+(this.strikes===1?1.35:0.54),J.fx("rake",this.p,5);let K=this.p.clone();this.target=this.lure||G9(W);let H=W0(4.2,11,this.distance),Y=Z<this.surge?5.37:this.lure?3.77:J.act===4?3.07+H*0.76:3.34+H*1.07;if(Z>=this.wake&&Z>=this.rest)this.walk+=$.moveTo(this.p,this.target,Q*Y);let X=d0(K,this.p);if(this.stride=X/Q,X>0.0001){if(this.yaw=p9(this.yaw,Math.atan2(this.p.x-K.x,this.p.z-K.z),1-Math.exp(-Q*12)),this.foot+=X,this.foot>0.99)this.foot-=0.99,J.fx("heavy",this.p,6.8,1.15)}if(this.distance=d0(this.p,W),this.distance<6.4&&Z>=this.breath&&Z>=this.wake)this.breath=Z+1.38+Math.random()*0.57,J.fx(this.distance<3?"snarl":"inhale",this.p.clone().setY(1.7),3.7);if(this.distance<1.01&&$.clear(this.p,W))J.capture()}}function hF(J){let{s:Q}=J,{p:$,time:W,e:Z}=Q;if($.z<j9+4.25)Q.once("cloth",()=>{J.dark=W;let H=IJ.reduce((X,U)=>Math.abs(X-$.x)<Math.abs(U-$.x)?X:U);J.veil=H;let Y=E0(H,0,j9);Q.fx("rake",Y.clone().setY(1.46),7),Q.say("echoPalm",Y,!0)});if($.z<j9+0.87)Q.once("snare",()=>{if(Math.abs($.x-J.veil)>1.88)return;J.tug={at:W,from:G9($),wrist:Z.p.clone(),x:J.veil},Q.fx("tear",Z.p,9,1.5),J.shock(),Q.signal(),Q.after(0.2,()=>Q.say("pull",null,!0))});let K=J.tug;if(!K)return;if(K.from.z-$.z>0.9||Math.abs(K.from.x-$.x)>1.28)Q.fx("snap",K.wrist,6),J.tug=null,J.rip=W,Q.reply=W;else if(W-K.at>1.82)J.kill(E0(K.x,0,j9),"cloth")}function TX(J){let{s:Q}=J,{p:$,time:W,m:Z}=Q;for(let K=0;K<CJ.length;K++){let[H,Y,X]=CJ[K];if(Math.abs(H-$.x)>X*0.5+0.19||Math.abs($.z-Y)>0.34||W-J.clatter[K]<1.52)continue;J.clatter[K]=W;let U=E0(H,1.77,Y);Q.fx("bells",U,13,1.63),Q.after(0.56,()=>{let G=E0(K===0?-1.41:-Math.sign(H)*1.29,1.94,Y-1.42);Q.fx("parrot",G,5.5,0.87),J.answerBell={at:G,time:Q.time}}),Z.rage=!1,Z.lure=null,Z.surge=W+1.31,J.shock(0.6)}if($.z<9.43)Q.once("stolen",()=>{let K=E0(-2.87,0,2.16);Q.say("echoLeft",K,!0);let H=J.steps.filter((Y)=>W-Y<2.1);H.forEach((Y,X)=>Q.after(0.09+Y-H[0],()=>{Q.fx("copy",E0(-3.2+X*0.14,0,0.7+X*0.49),5.5,0.83)}))});if($.z<5.96)Q.once("rush",()=>{J.rush=W,Q.signal();let K=E0(-3,0,1.92);Q.fx("rip",K,13,1.65),J.shock(1.14),Q.after(0.12,()=>Q.mimic("echoGo",E0(-2.2,1.68,2.65))),Q.after(0.44,()=>Q.say("middle",null,!0))});if(J.rush!=null){let K=W-J.rush,H=1.86+3.46*W0(0.17,1.16,K);if(J.raider=E0(-3.18+0.26*Math.sin(K*3),0,H),K>0.26&&K<1.6&&d0(J.raider,$)<1.17)J.kill(J.raider,"rush")}if(!Q.lost)hF(J)}function wX(J){let{s:Q}=J,{p:$,time:W}=Q;if($.z<7.75)Q.once("chosen",()=>{J.side=Math.sign($.x)||1;let K=E0(J.side*1.86,1.42,4.4);Q.fx("rake",K,5.4)});if($.z<7.02)Q.once("blink",()=>{J.dark=W});if($.z<6.15)Q.once("face",()=>{J.face=W,Q.after(0.2,()=>Q.mimic("echoDoor",E0(J.side*2.35,1.7,4.42))),Q.fx("shatter",E0(J.side*2.35,1.7,4.42),11,1.1),J.shock()});if($.z<-0.9)Q.once("fingers",()=>{J.clawSide=Math.sign($.x)||1,J.claws=W,Q.fx("inhale",E0(J.clawSide*2.24,2.84,-5.7),4)});if($.z<-4.24)Q.once("latch",()=>{J.latch=W,Q.after(0.18,()=>Q.mimic("echoGo",E0(J.clawSide*2.64,1.42,-5.72))),Q.fx("rip",E0(J.clawSide*2.64,1.32,-5.72),10),J.shock(0.82)});let Z=W-J.latch;if(Z>0.88&&Z<2.26&&Math.abs($.z+5.72)<1.29&&$.x*J.clawSide>0&&Math.abs($.x)<4.03)J.kill(E0(J.clawSide*2.12,0,-5.7),"grip")}var DQ=["","I · The Stalls","II · Behind the Wall","III · Someone Else’s Steps","IV · The Last Span","V · At the Water’s Edge"],VQ=(J,Q)=>Math.atan2(Q.x-J.x,Q.z-J.z);class BQ{constructor(J,Q){if(this.s=J,this.zone=h6[Q],this.nav=this.zone.nav,this.door=E0(0,0,this.zone.end),J.act=Q,J.storyAt=J.time,J.held=!0,J.exitTime=J.end=J.finished=J.depart=null,J.events.push({reset:!0},{chapter:Q}),J.lastSignal=!1,J.caught=J.pulse=J.reply=J.lastClap=this.jolt=this.rip=-100,J.whisper=null,J.caption={until:0},J.queue=[],J.history.clear(),J.waves=[],J.foot=J.walk=J.open=J.yaw=J.e.foot=0,J.pitch=-0.085,J.vel.set(0,0,0),J.p.set(0,LQ,this.zone.start),J.e.p.set(J.portrait?-0.46:-0.72,0,J.p.z-1),Object.assign(J.e,{yaw:Math.PI,reach:1,point:0,look:0,task:"wait",stride:0,mode:"watch"}),this.steps=[],this.clatter=CJ.map(()=>-100),this.lifts=[0,0],this.click=0,this.mode="run",this.since=J.time,Q<5){if(J.m=new EK(J),J.fx("knock",J.m.p,9),J.after(0.63,()=>J.fx("creak",J.m.p,10)),J.after(J.m.wake-J.time,()=>{J.fx("door",J.m.p,15,2),this.shock(0.45)}),J.wave(J.p,14,1.9),Q===2)J.after(0.18,()=>J.say("behind")),J.after(3.43,()=>{if(J.time-J.lastClap>3&&J.p.z>-0.7)J.say("bait")});if(Q===3)J.after(0.18,()=>J.say("left"));if(Q===4)J.after(0.55,()=>J.fx("chain",this.door,16))}else J.e.yaw=-1.13,J.e.p.set(GK(J.portrait),0,MQ-1.22),J.pitch=-0.082,this.arrive(!1)}arrive(J){let Q=this.s;if(this.crossed=J,J)Q.act=5,Q.storyAt=Q.time,Q.queue=[],Q.history.clear(),Q.whisper=null,Q.events.push({chapter:5}),this.zone=h6[5],this.nav=this.zone.nav;Q.m=new w7,Q.open=0,this.turning=!1,this.mode="touch",this.since=Q.time,this.squeeze=this.pressure=0,Q.after(0.16,()=>Q.say("echoRelease",E0(0.13,0,v6+0.25),!0)),Q.after(1.94,()=>Q.signal())}get outside(){return this.s.act===5?1:this.mode==="slide"?W0(0.29,1.52,this.age):0}get t(){return this.s.time-this.s.storyAt}get dawn(){if(this.s.act!==5||this.mode==="touch")return 0;return 0.32*W0(0.42,3.8,this.s.time-this.s.reply)+0.68*W0(3.69,6.17,this.s.time-this.s.reply)}get billow(){if(this.mode!=="free")return 0;let J=this.s.time-this.s.reply;return W0(3.53,3.97,J)*W0(6.6,4.14,J)}get embrace(){if(this.s.act!==5||this.mode==="touch")return 0;let J=this.s.time-this.s.reply;return W0(0.16,0.88,J)*W0(3.14,1.63,J)}get age(){return this.s.time-this.since}get opened(){return this.lifts.every((J)=>J>=1)}get wheel(){if(this.s.act!==4||this.next||this.mode!=="run")return-1;return J6.findIndex((J,Q)=>this.lifts[Q]<1&&d0(this.s.p,J)<2.06)}get canClap(){return this.mode==="run"&&!this.next&&!this.tug&&!this.turning&&this.wheel===-1}get action(){let J=this.s;if(J.lost||this.next)return"";if(this.mode==="touch")return this.t>=2.57?"Squeeze back":"";if(this.mode==="free"&&J.time-J.reply<1.6)return this.pressure>0.85?"Hold hands":"Squeeze harder";if(this.mode==="free"&&!J.finished&&J.time-J.reply>3.14)return J.held?"Let go":"Take her hand";if(this.wheel>=0)return"Turn · "+Math.floor(100*this.lifts[this.wheel])+" %";return""}press(){let{s:J}=this;if(J.lost||!this.action)return;if(this.mode==="touch")J.reply=J.time,J.fx("answer",J.p),this.squeeze=0.54,J.after(0.56,()=>J.fx("touch",J.e.p)),J.after(0.9,()=>J.say("choice",null,!0)),J.after(1.17,()=>J.fx("answer",J.e.p)),J.after(3.85,()=>J.fx("canvas",f6(1.72,3.2,-7))),J.after(4.58,()=>J.fx("mooring",f6(-3.4,0.31,-8.7))),J.after(5.35,()=>{J.fx("exhale",J.e.p),J.events.push({relief:!0})}),J.after(5.56,()=>J.fx("wings",f6(-1.6,3.2,-8.55))),J.after(7.43,()=>J.fx("prelude",f6(6.4,3.1,-3.8))),J.events.push({smile:!0}),this.mode="free";else if(this.mode==="free"&&J.time-J.reply>3.14){if(J.held=!J.held,J.held)J.signal()}}clap(){let{s:J}=this;if(!this.canClap||J.time-J.lastClap<1.6)return;J.lastClap=J.time,J.fx("clap",J.p,46,3.8),J.m.distract(J)}get hint(){let J=this.s,{p:Q,act:$}=J;if(J.lost||this.next)return"";if($===5)return this.mode==="touch"?this.t<1.86?"":"Answer the two taps. Hold to squeeze harder":"";if(this.tug)return"Pull Eira free! Keep running!";if(this.mode==="slide")return"";if($===4){if(this.opened)return"Under the gate! Run through the gap in the middle";if(this.wheel>=0)return"Hold “Turn” to 100%";return this.lifts.includes(1)?"Run to the other winch!":"To the gate! Raise both chains"}if($===3){if(Q.z<-3)return"Get to the courtyard!";if(this.rush!=null)return"Through the middle! Get away!";return"Run between the frames. Avoid the metal"}if(Q.z>7)return"Pass the shaft on either side to reach the exit";if(Q.z>-1.5)return"Dodge the shafts. Keep moving!";if(Q.z>-7)return"Stay away from the windows!";return"Run to the bright arch"}get reason(){if(this.tug||this.killedBy==="cloth")return"The fabric has caught Eira. Keep running to pull her free, or give it a wide berth.";if(this.killedBy==="rush")return"The whisper mimicked Eira. Dodge into the centre while the hands are still reaching from the left.";if(this.killedBy==="grip")return"At the second window, hug the outer wall or slip past before the fingers close.";return this.s.act===2?"Pick a side early. Clap on the move to send it searching, then keep running.":this.s.act===3?"The ringing frames make it faster. Take the middle path at the crossing. Don’t stop by the fabric.":"When it gets close, let go and circle the crates. The chain will hold. Clap behind the crates and hurry back to the winch."}get markers(){let{s:J}=this;if(this.mode!=="run"||this.next||this.tug)return[];let{act:Q,p:$}=J;if(Q===4&&!this.opened)return J6.flatMap((W,Z)=>this.lifts[Z]===1?[]:[{target:W,name:this.wheel===Z?"Pull the chain":"Winch",height:2.08}]);if(Q===3&&$.z<6.45&&$.z>1.3)return[{target:E0(0,0,-1.7),name:"Gap",height:1.75}];return[{target:this.door,name:Q===2?"Exit":Q===3?"Courtyard":"Under the gate",height:2.66}]}shock(J=1){this.jolt=this.s.time,this.force=J}kill(J,Q){let{s:$}=this;if($.lost)return;this.killedBy=Q,$.m.p.copy(J),$.m.yaw=VQ(J,$.p),$.capture()}finish(){let{s:J}=this;this.next=J.act+1,this.fadeAt=J.time,J.vel.set(0,0,0),J.m.alert=!1,J.fx("door",J.p,10)}wind(J,Q){let{s:$}=this,{m:W,p:Z,time:K}=$,H=this.wheel;if(this.turning=H>=0&&!!Q.hold,H>=0&&!this.lifts.includes(1))$.once("wind",()=>$.say("crank",null,!0));if(this.turning){if(!this.lifts[H])$.fx("chain",J6[H],13,1.58),W.rest=Math.max(W.rest,K+0.79),this.shock(0.45);if(this.lifts[H]=Math.min(1,this.lifts[H]+J/1.49),K>=this.click)this.click=K+0.21,$.fx("ratchet",J6[H],4.7,0.62);if(this.lifts[H]===1)if(this.turning=!1,$.fx("snap",J6[H],12),$.say(this.opened?"under":"other",null,!0),W.lure=null,W.rest=K+(this.opened?1.32:0.58),this.shock(),!this.opened)this.first=H;else this.openTime=K}if($.open=(this.lifts[0]+this.lifts[1])*0.5,!this.opened&&this.first!=null&&Math.abs(Z.x)<1.55&&Z.z<-6.5)$.once("bar",()=>{this.bars=K,$.mimic("echoHere",E0(0,1.52,-10.64)),$.fx("shatter",E0(0,1.7,-10.65),10,1.44),this.shock()});if(this.opened&&Math.abs(Z.x)<1.76&&Z.z<=this.zone.end+1.6)this.mode="slide",this.since=K,this.slideFrom=Z.clone(),this.charge=W.p.clone(),$.vel.set(0,0,0),$.fx("tear",Z,9)}slide(J){let{s:Q,age:$}=this;if(Q.p.copy(this.slideFrom).lerp(E0(0,LQ,MQ),W0(0,1.12,$)),Q.p.y-=0.91*W0(0,0.35,$)*W0(1.5,0.87,$),Q.pitch=p9(Q.pitch,0.05-0.132*W0(0.71,1.38,$),1-Math.exp(-J*9)),Q.yaw=p9(Q.yaw,0,1-Math.exp(-J*9)),Q.m.p.copy(this.charge).lerp(E0(0.18,0,-10.22),W0(0.1,1.1,$)),Q.m.yaw=Math.PI,Q.m.distance=d0(Q.m.p,Q.p),$>1.08)Q.once("drop",()=>{Q.fx("metal",this.door,16),Q.fx("snarl",Q.m.p),Q.m.alert=!1,this.shock(1.28)})}limit(J){let{half:Q,start:$,end:W}=this.zone;return J.x=k8(J.x,-Q,Q),J.z=k8(J.z,this.s.act===4?W+1.12:this.s.act===5&&J===this.s.p?y6(-5.74):W,this.s.act===5?v6-0.92:$+1.45),this.nav.constrain(J)}walk(J,Q){let{s:$}=this,{p:W,yaw:Z,vel:K,act:H}=$,Y=Q.x||0,X=Q.z||0,U=H8(Z),G=D0(Z),N=(this.tug?1.13:H===5?1.82:Q.quiet?1.12:H===4?3.62:3.26)/Math.max(1,Math.hypot(Y,X)),E=W.clone();K.x=C9(K.x,(Y*U-X*G)*N,J,21),K.z=C9(K.z,(-Y*G-X*U)*N,J,21),W.x+=J*K.x,W.z+=J*K.z,this.limit(W);let F=d0(W,E);if($.walk+=F,$.foot+=F,$.foot>0.74){if($.foot-=0.74,$.fx(Q.quiet?"soft":"foot",G9(W),Q.quiet?2.45:6.25,1.3),this.steps.push($.time),this.steps.length>12)this.steps.shift()}}companion(J){let{s:Q}=this,{p:$,e:W,m:Z,act:K,time:H}=Q,Y=this.limit(E0($.x-(Q.portrait?0.51:0.78),0,$.z-0.82));if(Math.abs(Y.x-$.x)<0.3)Y=this.limit(E0($.x+0.68,0,$.z-0.63));if(this.tug)Y=this.tug.wrist.clone(),Y.z=this.tug.from.z-1.11,Y.x=this.tug.from.x+(this.tug.x>this.tug.from.x?0.54:-0.54);if(this.mode==="slide"){let F=W0(0.3,1.11,this.age),q=-0.72+F*(0.72+GK(Q.portrait));Y=E0(Math.max(-1.83-0.68*W0(0.39,0.06,this.age),$.x+q),0,$.z-0.48-0.74*F)}if(this.mode==="run"&&K===4&&$.z<-8.37)Y=this.limit(E0($.x-0.83,0,$.z-0.17));if(!this.nav.clear(W.p,Y)&&d0($,W.p)>1.2)Y=$;if(K===5&&Q.held){let F=this.embrace,q=Q.portrait?0.33:0.63;if(Y=this.limit(E0($.x-q+0.18*F,0,$.z-1.09+0.18*F)),this.mode==="touch"||H-Q.reply<0.15)Y=W.p;else if(this.embrace>0.01)Y.z=Math.min(Y.z,$.z-0.83),Y.x=$.x-(Q.portrait?0.22:0.37)}if(!Q.held)Y=f6(-1.11,0,-5.95);let X=W.p.clone(),U=this.nav.moveTo(W.p,Y,Math.min(5.35,d0(W.p,Y)*11)*J);W.stride=U/J;let G=W.stride>0.14,N=H-this.pointAt<1.17?Z.p:this.tug?E0(this.tug.x,0,-7.42):this.turning?Z.p:K===3&&H-this.rush<1.51?E0(0,0,-1):K===2&&this.t<1.26?this.door:K===4&&this.first!=null&&!this.opened?J6[1-this.first]:null,E=this.mode==="touch"&&this.t<0.9||this.mode==="slide"&&this.age>1.14?-1.13:this.tug||this.mode==="touch"||this.embrace>0.02?VQ(W.p,$):this.turning?VQ(W.p,Z.p):G?VQ(X,W.p):VQ(W.p,$);if(W.yaw=p9(W.yaw,E+this.billow*0.63,1-Math.exp(-J*12)),W.mode=G?W.stride>2.4?"run":"walk":"talk",W.point=C9(W.point,N?1:0,J,9),N)W.aim=N;if(W.look=Z.alert&&Z.distance<4.8?1:0,W.reach=C9(W.reach,Q.held&&d0($,W.p)<1.9&&H-Q.lastClap>0.56?1:0,J,11),W.foot+=U,W.foot>0.72)W.foot-=0.72,Q.fx("soft",W.p,2.4,0.91)}tick(J,Q){let{s:$}=this,{act:W,p:Z,time:K}=$;if(this.next){if(K-this.fadeAt>=0.35)$.tail=new BQ($,this.next);return}if($.yaw+=Q.yaw||0,$.pitch=k8($.pitch+(Q.pitch||0),-1.42,1.42),this.mode==="slide"){if(this.slide(J),this.companion(J),this.age>=1.59)this.arrive(!0);return}if(this.mode!=="touch")this.walk(J,Q);if(W===5){if(this.mode==="free"){let H=K-$.reply;if(H<1.6&&Q.hold)this.pressure=k8(this.pressure+J*1.41,0,1);if(this.squeeze=(0.53+0.47*this.pressure)*W0(2.7,1.53,H),Z.z<y6(-4.25))$.once("water",()=>$.fx("water",f6(0,0,-8)));if(Z.z<UK)$.once("shore",()=>$.events.push({smile:!0}));if($.finished==null&&(Z.z<UK&&H>13.4||H>21.5))$.finished=K}}else{if(W===2)wX(this);if(W===3)TX(this);if($.lost)return;if(W===4)this.wind(J,Q);if($.m.chase($,J,this.nav),d$($),$.lost)return;if(W<4&&Z.z<this.zone.end+1.52&&Math.abs(Z.x)<2.08)this.finish()}this.companion(J)}}var _Q={palm:"The exit is to the right of the stage. I'll show you. Take my hand.",path:"It's quicker between the rows. We can follow the wall, too.",stay:"Take my hand. I'll come with you.",danger:"Hear those footsteps behind us? It's following us. Keep moving.",nearby:"It's close. Keep going. I'm right here.",turn:"Turn right! Along the stage!",exit:"There's the exit. Open it. I'm with you.",safe:"I'm right here.",echoShow:"I'll show you.",echoPalm:"Take my hand.",echoNear:"I'm right here.",behind:"Run! It's opening the door!",bait:"Clap and move away. It'll follow the sound.",left:"The way to the left is clear.",echoLeft:"The way to the left is clear.",middle:"This way! Through the middle!",pull:"Pull me up!",crank:"Keep turning. I'll keep watch.",other:"To the other winch!",under:"Run under the gate!",release:"You can let go.",echoRelease:"You can let go.",echoDoor:"The door...",echoGo:"Run!",echoHere:"This way!",echoClose:"Almost there.",choice:"You can let go whenever you're ready."};var NK={palm:4.569,path:3.98,stay:2.558,danger:5.296,nearby:3.135,turn:2.648,exit:4.013,safe:1.149,echoShow:1.034,echoPalm:1.05,echoNear:1.149,behind:2.786,bait:3.672,left:2.014,echoLeft:2.014,middle:1.994,pull:0.932,crank:2.501,other:1.208,under:1.582,release:1.351,echoRelease:1.351,echoDoor:0.697,echoGo:0.541,echoHere:0.666,echoClose:0.804,choice:2.482};class c${constructor(J=!1,Q=1){if(this.act=1,this.portrait=J,this.p=E0(0.14,LQ,15.65),this.e={p:J?E0(-0.14,0,14.13):E0(-0.66,0,14.42),yaw:J?0.18:0.54,stride:0,mode:"idle",task:"wait",reach:0,point:0,look:0},this.m=new w7,this.vel=E0(),this.pitch=-0.139,this.yaw=0,this.time=this.foot=this.walk=this.open=0,this.lastClap=this.pulse=this.reply=this.caught=-100,this.held=!1,this.events=[],this.waves=[],this.queue=[],this.history=new Set,this.caption={until:0},this.after(0.28,()=>this.say("palm")),this.after(2.85,()=>this.fx("creak",E0(1.85,0.61,12.64),5)),Q>1)this.tail=new BQ(this,Q)}get near(){return d0(this.p,this.e.p)<2.15&&BJ(this.p,this.e.p)}get atDoor(){return this.act===1&&d0(this.p,I9)<2.75&&this.p.z<-9.1&&BJ(this.p,I9)}get busy(){return this.e.task!=="wait"}get ended(){return this.end!=null}get escaping(){return this.exitTime!=null}get lost(){return this.caught>=0}get playing(){return!this.lost&&!this.escaping}get sign(){return this.held&&this.time-this.pulse<0.94}get finalTouch(){return this.tail?.mode==="touch"}get canOpen(){return this.playing&&this.atDoor&&this.near}get threat(){return this.playing&&this.m.alert?W0(8,1.1,this.m.distance):0}after(J,Q){this.queue.push({at:this.time+J,fn:Q})}once(J,Q){if(this.history.has(J))return;this.history.add(J),Q()}wave(J,Q,$=1.5){this.waves.push({p:J.clone(),at:this.time,max:Q,life:$})}fx(J,Q,$,W){if($)this.wave(Q,$,W);this.events.push({fx:J,p:Q.clone()})}say(J,Q=null,$=!1){if(!$&&this.caption.until>this.time)return!1;let W=(Q||this.e.p).clone();W.y+=Q?1.83:1.55;let Z=NK[J];if(this.caption={text:_Q[J],id:J,until:this.time+Z+0.26,pos:W,remote:!!Q},this.events.push({voice:J,p:W,remote:!!Q,length:Z}),J!=="echoNear")this.wave(W,Q?6:3.1,1.66);return!0}mimic(J,Q,$="mask"){let W=Q.clone();this.whisper={id:J,text:_Q[J],at:this.time,until:this.time+Math.max(1.05,NK[J]+0.3),p:W,actor:$},this.events.push({mimic:J,actor:$,p:W}),this.wave(W,4.7,0.85)}signal(){this.pulse=this.time,this.fx("touch",this.p);let J=this.pulse;this.after(0.54,()=>{if(this.pulse===J)this.fx("touch",this.p)})}get action(){if(this.tail)return this.tail.action;if(!this.playing)return"";if(this.canOpen)return"Open door";if(!this.held&&this.near)return"Take her hand";return""}press(){if(this.tail){this.tail.press();return}if(!this.playing)return;if(this.canOpen){this.escape();return}if(!this.held&&this.near)this.held=!0,this.joinedAt=G9(this.p),this.signal(),this.events.push({smile:!0})}clap(){if(this.tail){if(!this.lost)this.tail.clap();return}if(!this.playing||this.time-this.lastClap<1.6)return;if(this.lastClap=this.time,this.fx("clap",this.p,46,3.8),this.m.distract(this),this.held)this.after(0.7,()=>this.signal())}get hint(){if(this.tail)return this.tail.hint;if(!this.playing)return"";if(this.canOpen)return"Open the door and lead Eira out";if(this.atDoor)return"Eira is catching up";if(!this.held)return this.near?"Take Eira’s hand":"Take Eira’s hand when she reaches you";if(this.time-this.lastClap<2.8)return"Move away from where you clapped";if(this.p.z<-9.05&&this.p.x<6.7)return"Lead Eira along the stage to the door";return"Lead Eira to the gold door on the right of the stage"}story(){let{p:J,time:Q,m:$}=this;if(J.z<8.6)$.start(this);if(this.canOpen){this.once("exit",()=>this.say("exit",null,!0));return}if($.alert&&Q>=$.wake-0.43&&!this.history.has("danger")&&(this.caption.id!=="palm"||this.caption.until<=Q))this.once("danger",()=>this.say("danger",null,!0));if($.alert&&$.distance<3.65&&!this.history.has("close"))this.once("close",()=>{this.fx("inhale",$.p,5),this.say("nearby",null,!0)});if(J.z<-8.7&&J.x<6.7)this.once("turn",()=>this.say("turn",null,!0));if(this.caption.until>Q)return;if(!this.held&&!$.alert&&Q>5.6)this.once("stay",()=>this.say("stay"));if(this.held&&J.z>13.65&&!$.alert)this.once("path",()=>this.say("path"));if(!this.history.has("danger")||this.caption.until>Q)return;if(!this.history.has("echo"))this.once("echo",()=>{let W=J.x>4?-1:1;if(this.say("echoShow",E0(J.x+W*4,1.8,J.z-1)),this.held)this.signal()});else if(Q>$.wake+5.25&&J.z>-7.18)this.once("second",()=>this.say("echoPalm",$.p))}capture(){this.whisper=null,this.caught=this.time,this.vel.set(0,0,0),this.queue=[],this.caption={until:0},this.events.push({reset:!0}),this.fx("catch",this.m.p,9,1.5),this.wave(this.m.p.clone().setY(2.4),4,1.5),this.e.mode="idle",this.e.stride=0}escape(){if(this.held=!0,this.exitTime=this.time,this.queue=[],this.vel.set(0,0,0),this.m.alert=!1,this.e.task="push",this.e.target=E0(8.27,0,-11.43),this.fx("unlock",I9,6,1.3),!(this.caption.id==="exit"&&this.caption.until>this.time))this.events.push({reset:!0}),this.caption={until:0};this.after(Math.max(0.58,this.caption.until-this.time+0.01),()=>this.say("safe"))}crossing(J){this.yaw=p9(this.yaw,0,1-Math.exp(-J*4.8)),this.pitch=C9(this.pitch,-0.095,J,4);let Q=d0(this.p,E0(9.03,0,-10.65))<0.035&&d0(this.e.p,this.e.target)<0.055;if(this.passage==null&&Q)this.passage=this.time;if(this.passage==null){_J(this.p,E0(9.03,0,-10.65),J*2.7);return}let $=this.time-this.passage;if(this.open=W0(0.08,1.04,$),$<0.71)return;if(this.e.task="cross",this.e.target=E0(8.51,0,-14.81),_J(this.p,E0(8.99,0,-13.45),J*1.98),this.p.z>-13.44)return;this.end=this.time,this.fx("door",I9,4),this.e.task="embrace",this.e.target=E0(8.61,0,-14.61),this.signal(),this.after(0.46,()=>this.fx("knock",I9,7)),this.after(0.96,()=>{this.fx("creak",I9,8),this.depart=this.time}),this.after(1.95,()=>{this.tail=new BQ(this,2)})}companion(J){let{e:Q,p:$,time:W}=this,Z=Q.p.clone(),K=Q.p,H=2.4;if(this.busy)K=Q.target;else if(this.held||!this.near||this.atDoor){if(K=u$(E0($.x-0.68,0,$.z-0.89)),K.x>$.x-0.27)K=u$(E0($.x+0.68,0,$.z-0.53));if(!BJ(Q.p,K)&&d0(Q.p,$)>1.25)K=G9($);if(this.atDoor){K=E0(8.18,0,-11.3);let E=d0(K,$);if(E>1.45)K.lerp(G9($),1-1.45/E);if(E<0.58)K.x=$.x+0.68}if(this.joinedAt&&d0($,this.joinedAt)<0.11)K=Q.p;else this.joinedAt=null;H=Math.min(3.42,d0(Q.p,K)*6)}if(d0(Q.p,K)>0.008)_J(Q.p,K,J*H);let Y=Q.p.x-Z.x,X=Q.p.z-Z.z;Q.stride=Math.hypot(Y,X)/J;let U=Q.stride>0.09,G=!this.busy&&!this.atDoor&&(this.caption.id==="path"||this.caption.id==="turn")&&this.caption.until>W;Q.point=C9(Q.point,G?1:0,J,7);let N=U?Math.atan2(Y,X):Q.task==="mark"?-1.35:Q.task==="push"?Math.PI:G?Math.atan2(I9.x-Q.p.x,I9.z-Q.p.z):Math.atan2($.x-Q.p.x,$.z-Q.p.z);if(Q.yaw=p9(Q.yaw,N,1-Math.exp(-J*8)),Q.look=this.playing&&this.m.alert&&W-this.m.wake<1.65?1:0,Q.mode=U?Q.stride>2.42?"run":"walk":!this.near&&!this.busy?"watch":"talk",Q.reach=C9(Q.reach,Q.task==="mark"||Q.task==="embrace"||Q.task==="push"||!this.busy&&this.near&&W-this.lastClap>0.56?1:0,J,8),Q.foot=(Q.foot||0)+Q.stride*J,Q.foot>0.69)Q.foot-=0.69,this.fx("soft",Q.p,2.8,1.1)}tick(J,Q={}){this.time+=J;let{p:$,vel:W,time:Z}=this;if(this.lost){let X=1-Math.exp(-J*10);this.yaw=p9(this.yaw,Math.atan2($.x-this.m.p.x,$.z-this.m.p.z),X),this.pitch=C9(this.pitch,0.54,J,9);return}let K=this.queue.filter((X)=>Z>=X.at);this.queue=this.queue.filter((X)=>Z<X.at);for(let X of K)X.fn();if(this.waves=this.waves.filter((X)=>Z-X.at<X.life+1.5),this.tail){this.tail.tick(J,Q);return}let H=$.clone();if(this.playing||this.ended)this.yaw+=Q.yaw||0,this.pitch=k8(this.pitch+(Q.pitch||0),-1.42,1.42);if(this.playing){let X=Q.x||0,U=Q.z||0,G=H8(this.yaw),N=D0(this.yaw),E=(Q.quiet?0.76:2.02)/Math.max(1,Math.hypot(X,U));if(W.x=C9(W.x,(X*G-U*N)*E,J,16),W.z=C9(W.z,(-X*N-U*G)*E,J,16),$.x+=J*W.x,$.z+=J*W.z,u$($),this.story(),this.m.tick(this,J),d$(this),this.lost)return}else if(!this.ended)this.crossing(J);this.companion(J);let Y=d0(H,$);if(this.walk+=Y,this.foot+=Y,this.foot>0.7)this.foot-=0.7,this.fx(Q.quiet?"soft":"foot",G9($),Q.quiet?2.45:5.7,1.52)}}class FK{enabled=!0;clips={};async load(J){if(!window.AudioContext)return;let Q=this.ctx=new AudioContext;this.master=Q.createGain(),this.master.gain.value=0.78;let $=Q.createDynamicsCompressor();$.threshold.value=-14,$.ratio.value=5,this.master.connect($).connect(Q.destination),this.rain=Q.createGain(),this.rain.gain.value=0,this.rain.connect(this.master);let W=Q.sampleRate;this.noise=Q.createBuffer(1,W*6,W);let Z=this.noise.getChannelData(0);for(let H=0;H<Z.length;H++)Z[H]=Math.random()*2-1;this.reverb=Q.createConvolver();let K=Q.createBuffer(2,Math.floor(W*3.35),W);for(let H=0;H<2;H++){let Y=K.getChannelData(H),X=0;for(let U=0;U<Y.length;U++)if(X=0.64*X+0.36*(Math.random()*2-1),U>W*0.034)Y[U]=X*(1-U/Y.length)**3}this.reverb.buffer=K,this.reverb.connect(this.master),await Promise.all([...Object.keys(_Q),"prelude"].map(async(H)=>{let Y=Uint8Array.from(atob(J[H].split(",")[1]),(X)=>X.charCodeAt(0));try{this.clips[H]=await Q.decodeAudioData(Y.buffer)}catch{console.warn("Dialogue in subtitles",H)}}))}unlock(){let J=this.ctx;if(!J)return;if(J.resume().catch(()=>{}),this.air)return;this.hunter=this.source({x:0,y:0,z:0},0.17,2.2),this.lungs=J.createGain(),this.lungs.gain.value=0,this.lungs.connect(this.hunter),this.rasp=this.burst(this.lungs,482,0.9,0.52,0,0,!0),this.burst(this.lungs,2040,1.31,0.13,0,0,!0),this.surf=J.createGain(),this.surf.gain.value=0,this.surf.connect(this.master),this.burst(this.surf,1216,0.47,0.042,0,0,!0),this.burst(this.surf,344,0.5,0.083,0,0,!0),this.burst(this.rain,2850,0.61,0.041,0,0,!0),this.burst(this.rain,620,0.37,0.049,0,0,!0),this.indoorAir=J.createGain(),this.indoorAir.connect(this.master),this.air=this.burst(this.indoorAir,185,0.81,0.068,0,0,!0),this.draft=this.burst(this.indoorAir,793,1.3,0.018,0,0,!0)}switch(){if(this.enabled=!this.enabled,this.ctx)this.master.gain.setTargetAtTime(this.enabled?0.78:0,this.ctx.currentTime,0.046)}tick(J,Q){if(!this.ctx)return;let{p:$,yaw:W,pitch:Z,time:K}=J;if(this.outdoor!==(J.act===5)){if(this.outdoor=J.act===5,this.air)this.air.Q.setTargetAtTime(this.outdoor?0.38:0.81,this.ctx.currentTime,0.28)}let H=this.ctx.listener,Y=this.ctx.currentTime,X=J.m.p,U=J.threat;if(this.hunter){this.move(this.hunter,X.x,1.76,X.z),this.rasp.frequency.setTargetAtTime(264+U*674+67*Math.sin(K*5.2),Y,0.042),this.lungs.gain.setTargetAtTime(U**1.4*(0.59+0.34*Math.sin(K*5.34)+0.07*Math.sin(K*21)),Y,0.045);let N=J.act===5,E=N?(0.13+0.35*J.tail.dawn+0.37*Math.max(0,1-(J.p.z-y6(-6.84))/13))*(1+0.29*Math.sin(K*1.12)):0;if(this.indoorAir.gain.setTargetAtTime(N?0.18:1,Y,0.28),this.surf.gain.setTargetAtTime(E,Y,0.33),this.sideVoice){let F=this.sideVoice.actor==="hunter"?X:J.tail?.jaw;if(F)this.move(this.sideVoice.pan,F.x,this.sideVoice.actor==="hunter"?1.72:F.y,F.z)}}if(this.rain.gain.setTargetAtTime(J.act===4?1:0,Y,0.33),this.outdoor&&this.boatAt<K)this.boatAt=K+5.9+Math.random()*1.55,this.event({fx:"water",p:f6(4*Math.sin(K),-0.35,-9.25)});let G=[-Math.sin(W)*Math.cos(Z),Math.sin(Z),-Math.cos(W)*Math.cos(Z)];if(H.positionX)for(let[N,E]of Object.entries({positionX:$.x,positionY:$.y,positionZ:$.z,forwardX:G[0],forwardY:G[1],forwardZ:G[2]}))H[N].setTargetAtTime(E,Y,0.018);else H.setPosition($.x,$.y,$.z),H.setOrientation(...G,0,1,0);if(this.companion&&Q){let N=this.companion;if(N.positionX)N.positionX.setTargetAtTime(Q.x,Y,0.018),N.positionY.setTargetAtTime(Q.y,Y,0.018),N.positionZ.setTargetAtTime(Q.z,Y,0.018);else N.setPosition(Q.x,Q.y,Q.z)}this.air?.frequency.setTargetAtTime(131+29*Math.sin(K*0.32),Y,0.21),this.draft?.frequency.setTargetAtTime(608+147*Math.sin(K*0.47),Y,0.27)}move(J,Q,$,W){if(!J.positionX)return J.setPosition(Q,$,W);let Z=this.ctx.currentTime;J.positionX.setTargetAtTime(Q,Z,0.014),J.positionY.setTargetAtTime($,Z,0.014),J.positionZ.setTargetAtTime(W,Z,0.014)}sideSpeech(J){this.stopSide();let Q=this.ctx,$=this.clips[J.mimic];if(!$)return;let W=this.source(J.p,0.39,3.8),Z=Q.createGain(),K=Q.createBufferSource(),H=J.mimic==="echoGo"?1.04:J.mimic==="echoDoor"?0.86:0.93;K.playbackRate.value=H,Z.gain.value=this.companion?0.87:1.29,K.buffer=$,K.connect(Z).connect(W);let Y=this.sideVoice={pan:W,b:K,level:Z,actor:J.actor,start:Q.currentTime,rate:H};K.onended=()=>{if(this.sideVoice===Y)this.sideVoice=null},K.start()}stopSide(){if(!this.sideVoice)return;let J=this.ctx.currentTime;this.sideVoice.level.gain.setTargetAtTime(0,J,0.009),this.sideVoice.b.stop(J+0.04),this.sideVoice=null}bite(){let J=this.sideVoice;if(!J||J.actor!=="mask")return 0;let Q=J.b.buffer,$=Q.getChannelData(0),W=Math.max(0,Math.floor((this.ctx.currentTime-J.start)*J.rate*Q.sampleRate)),Z=0;for(let K=W;K<Math.min($.length,W+1680);K+=4)Z+=$[K]**2;return Math.min(1,Math.sqrt(Z/420)*6.2)}source(J,Q,$){let W=this.ctx,Z=W.createPanner();if(Z.panningModel="HRTF",Z.setPosition(J.x,J.y,J.z),Z.refDistance=$,Z.rolloffFactor=0.59,Q>0){let K=W.createGain();K.gain.value=Q,Z.connect(K).connect(this.reverb)}return Z.connect(this.master),Z}burst(J,Q,$,W,Z,K=0,H=!1,Y=0.014,X=Q){let U=this.ctx,G=U.createBufferSource(),N=U.createBiquadFilter(),E=U.createGain(),F=U.currentTime+K;if(G.buffer=this.noise,G.loop=H,N.type="bandpass",N.frequency.setValueAtTime(Q,F),N.Q.value=$,G.connect(N).connect(E).connect(J),E.gain.value=W,G.start(F,Math.random()*2.2),!H)N.frequency.exponentialRampToValueAtTime(X,F+Z),E.gain.setValueAtTime(0.0001,F),E.gain.linearRampToValueAtTime(W,F+Y),E.gain.exponentialRampToValueAtTime(0.0001,F+Z),G.stop(F+Z+0.03);return N}mouth(){if(!this.companion||!this.voice)return;let J=this.voice.buffer,Q=J.getChannelData(0),$=Math.floor((this.ctx.currentTime-this.voiceStart)*J.sampleRate),W=0;for(let Z=Math.max($,0);Z<Math.min(Q.length,$+1680);Z+=4)W+=Q[Z]**2;return Math.min(0.86,Math.sqrt(W/420)*3.25)}stopVoice(){let J=this.ctx.currentTime;if(this.voice)this.voiceGain.gain.setTargetAtTime(0,J,0.013),this.voice.stop(J+0.06),this.voice=null;this.companion=null}event(J){if(!this.ctx)return;let Q=this.ctx;if(J.reset){if(this.piano)this.piano.stop(),this.piano=null;this.boatAt=0,this.stopVoice(),this.stopSide();return}if(J.mimic)return this.sideSpeech(J);if(J.voice){let H=this.clips[J.voice];if(!H)return;this.stopVoice();let Y=this.voice=Q.createBufferSource(),X=Q.createGain();this.voiceGain=X,Y.buffer=H;let U=this.source(J.p,J.remote?1.18:0,J.remote?6:2.6);if(this.companion=J.remote?null:U,X.gain.value=J.remote?0.98:1.55,Y.connect(X).connect(U),J.remote){let G=Q.createDelay(0.6),N=Q.createGain();G.delayTime.value=0.21,N.gain.value=0.29;let E={x:J.p.x>0?-9.6:9.6,y:3.3,z:J.p.z+1.6};X.connect(G).connect(N).connect(this.source(E,0.95,8))}this.voiceStart=Q.currentTime,Y.onended=()=>{if(this.companion===U)this.companion=null},Y.start();return}let $=J.fx;if(!$)return;if($==="prelude"){if(!this.clips.prelude||this.piano)return;let H=Q.createBufferSource(),Y=Q.createGain();this.piano=H,H.buffer=this.clips.prelude;let X=this.source(J.p,0.28,5.6);X.rolloffFactor=0.31,H.connect(Y).connect(X);let U=Q.currentTime;Y.gain.setValueAtTime(0.48,U),Y.gain.linearRampToValueAtTime(0.87,U+4.3),H.start(),H.onended=()=>{if(this.piano===H)this.piano=null};return}let Z=$==="touch"||$==="answer"||$==="heart"||this.outdoor&&!["canvas","mooring","water","wings","exhale"].includes($)?this.master:this.source(J.p,this.outdoor?0.085:$==="clap"?1.65:$==="copy"?1.12:0.45,this.outdoor?5.7:$==="heavy"||$==="rip"||$==="metal"?4:2.1),K=(...H)=>this.burst(Z,...H);switch($){case"heart":K(69,0.95,0.94*J.force,0.33,0,!1,0.021,43),K(101,1.8,0.51*J.force,0.22,0.134,!1,0.018,57);break;case"bells":case"parrot":{let H=$==="parrot",Y=H?0.61:1;for(let[X,U]of[0,0.056,0.148,0.258,0.453].entries()){let G=Y*(1-0.13*X);K(3230,0.76,0.35*G,0.071,U,!1,0.001,1482);for(let[N,E]of[[1458,1.31],[2347,0.87],[3763,0.62],[5289,0.48]]){let F=N*(1+0.009*Math.random())*(H?0.84:1);K(F,53,1.03*G,E,U,!1,0.001,F*(H?0.47:0.998))}}K(186,4.2,1.24*Y,1.4,0.039,!1,0.016,87),K(586,2.3,0.51*Y,0.74,0.36,!1,0.025,156);break}case"search":K(821,0.84,0.48,0.46,0,!1,0.013,130),K(1691,1.18,0.22,0.52,0.11,!1,0.031,787);break;case"exhale":K(562,0.68,0.21,1.39,0.06,!1,0.21,186),K(1701,1.5,0.087,1.63,0.02,!1,0.38,586);break;case"wings":for(let H of[0,0.171,0.46,0.88,1.41])K(1384,0.57,0.11,0.44,H,!1,0.084,368);break;case"canvas":K(1120,0.53,1.61,0.155,0,!1,0.001,553),K(3209,1.22,0.94,0.11,0.015,!1,0.002),K(344,1.26,1.41,0.24,0,!1,0.002,133),K(472,0.77,0.71,1.14,0.064,!1,0.17,130);for(let[H,Y]of[[0.13,0.42],[0.235,0.32],[0.41,0.21],[0.72,0.12]])K(1254,0.79,Y,0.35,H,!1,0.04,259);break;case"mooring":K(240,7,0.46,1.05,0,!1,0.14,425),K(943,9,0.12,0.87,0.12,!1,0.22,720),K(196,1.8,0.46,0.54,0.67,!1,0.016,87);break;case"water":for(let H=0;H<11;H++){let Y=243+Math.random()*536;K(Y,10,0.21+Math.random()*0.21,0.122+Math.random()*0.21,0.46+Math.random()*1.34,!1,0.013,Y*1.75)}for(let H=0;H<14;H++)K(568+Math.random()*1520,1,0.086,1+0.35*Math.random(),Math.random()*1.23,!1,0.046,204);break;case"snarl":for(let H=0;H<7;H++)K(106+Math.random()*110,0.86,1.21,0.32,H*0.044,!1,0.021,50),K(1473+Math.random()*720,3,0.13,0.23,H*0.036,!1,0.014,389);K(679,2,0.61,0.67,0.06,!1,0.16,183);break;case"rake":for(let H=0;H<4;H++)K(1650-180*H,12,0.42,0.49,0.038*H,!1,0.135,386+H*102),K(419,0.86,0.27,0.11,0.14*H,!1,0.012,121);break;case"rip":case"tear":case"shatter":{if(K(157,0.68,2.52,0.83,0,!1,0.003,44),K(1385,0.52,0.79,0.27,0.01,!1,0.003,214),K(352,3,1.31,1.11,0.02,!1,0.047,73),$!=="tear")for(let H=0;H<8;H++)K(493+Math.random()*325,5,0.65,0.41,H*0.045,!1,0.024,982-H*111),K(1750+Math.random()*512,8,0.28,0.59,H*0.056,!1,0.07,364);if($==="shatter")for(let H=0;H<21;H++)K(2450+Math.random()*4387,7,0.21,0.23,Math.random()*0.59,!1,0.002,1971);break}case"metal":K(141,0.79,1.86,0.8,0,!1,0.003,47);for(let H=0;H<9;H++){let Y=420+Math.random()*2790;K(Y,19,0.78,1.41,0.016*H,!1,0.003,Y*0.91)}K(3100,0.7,0.21,0.45);break;case"ratchet":K(1514,2.48,0.46,0.21,0,!1,0.004,426),K(248,1.97,0.83,0.26,0.042,!1,0.002,78);break;case"snap":K(312,0.64,1.44,0.32,0,!1,0.002,68),K(1344,1.22,0.55,0.44,0.014,!1,0.01,248);break;case"silk":K(1020,0.83,0.052,0.21,0,!1,0.021,734),K(242,1.44,0.32,0.31,0.043);break;case"key":K(2510,9,0.36,0.33),K(1867,6,0.29,0.26,0.14);break;case"chain":for(let H=0;H<11;H++)K(846+113*H,4,0.46,0.31,0.079*H,!1,0.007,424);K(105,0.82,1.9,1.86,0.8,!1,0.013,46);break;case"foot":case"soft":case"copy":case"heavy":{let H=$==="soft"?0.12:$==="heavy"?1.85:0.44;K(1300,0.9,0.13*H,0.19,0,!1,0.016,535),K($==="heavy"?86:167,1.1,1.01*H,0.29,0.073,!1,0.007,79),K(490,1.4,0.37*H,0.22,0.077);break}case"knock":K(470,6,2.4,0.39,0,!1,0.003,341),K(1839,3,0.54,0.24),K(247,2,1.56,0.36,0.19);break;case"creak":K(520,16,0.47,0.68,0,!1,0.124,1485),K(273,3,0.46,0.49,0.034,!1,0.061,109),K(2475,4,0.087,0.33,0.13);break;case"clap":K(1120,0.53,1.4,0.155,0,!1,0.001,553),K(3209,1.22,0.81,0.11,0.015,!1,0.002),K(344,1.26,1.22,0.24,0,!1,0.002,133),K(980,1.06,0.43,0.29,0.178);break;case"unlock":case"door":case"catch":if(K(114,0.89,2.54,0.79,0,!1,0.01,61),K(964,0.75,0.66,0.42,0.02),K(187,3,1.62,1.32,0.16,!1,0.097,71),$==="catch")K(1724,0.75,0.43,0.94,0.12,!1,0.25,279);break;case"inhale":K(1172,0.82,0.22,1.1,0.03,!1,0.37,2354);break;case"touch":case"answer":if(K(628,0.8,0.091,0.31,0,!1,0.091,1647),K(127,1.7,0.37,0.31),$==="answer")K(102,1,0.49,0.45,0.133)}}}function jX(J,Q=!1){let $=J[0].index!==null,W=new Set(Object.keys(J[0].attributes)),Z=new Set(Object.keys(J[0].morphAttributes)),K={},H={},Y=J[0].morphTargetsRelative,X=new V8;X.morphTargetsRelative=Y;let U=0;for(let G=0;G<J.length;++G){let N=J[G],E=0,F=0;if($!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let q in N.attributes){if(!W.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+q+'" attribute exists among all geometries, or in none of them.'),null;if(K[q]===void 0)K[q]=[];K[q].push(N.attributes[q]),E++}if(E!==W.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(Y!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let q in N.morphAttributes){if(!Z.has(q))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(N.morphAttributes[q].length!==J[0].morphAttributes[q].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+q+'" morph attribute.'),null;if(H[q]===void 0)H[q]=[];H[q].push(N.morphAttributes[q]),F++}if(F!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let q;if($)q=N.index.count;else if(N.attributes.position!==void 0)q=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;X.addGroup(U,q,G),U+=q}}if($){let G=0,N=[];for(let E=0;E<J.length;++E){let F=J[E].index;for(let q=0;q<F.count;++q)N.push(F.getX(q)+G);G+=J[E].attributes.position.count}X.setIndex(N)}for(let G in K){let N=SX(K[G]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;X.setAttribute(G,N)}for(let G in H){let N=H[G][0].length;if(N===0)continue;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[G]=[];for(let E=0;E<N;++E){let F=[];for(let M=0;M<H[G].length;++M)F.push(H[G][M][E]);let q=SX(F);if(!q)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;X.morphAttributes[G].push(q)}}return X}function SX(J){let Q,$,W,Z=-1,K=0;for(let U=0;U<J.length;++U){let G=J[U];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=G.itemSize;if($!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(W===void 0)W=G.normalized;if(W!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(Z===-1)Z=G.gpuType;if(Z!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;K+=G.count*$}let H=new Q(K),Y=new i8(H,$,W),X=0;for(let U=0;U<J.length;++U){let G=J[U];if(G.isInterleavedBufferAttribute){let N=X/$;for(let E=0,F=G.count;E<F;E++)for(let q=0;q<$;q++){let M=G.getComponent(E,q);Y.setComponent(E+N,q,M)}}else H.set(G.array,X);X+=G.count*$}if(Z!==void 0)Y.gpuType=Z;return Y}function qK(J,Q){if(Q===IZ)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===UJ||Q===eJ){let $=J.getIndex();if($===null){let K=[],H=J.getAttribute("position");if(H!==void 0){for(let Y=0;Y<H.count;Y++)K.push(Y);J.setIndex(K),$=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let W=$.count-2,Z=[];if(Q===UJ)for(let K=1;K<=W;K++)Z.push($.getX(0)),Z.push($.getX(K)),Z.push($.getX(K+1));else for(let K=0;K<W;K++)if(K%2===0)Z.push($.getX(K)),Z.push($.getX(K+1)),Z.push($.getX(K+2));else Z.push($.getX(K+2)),Z.push($.getX(K+1)),Z.push($.getX(K));if(Z.length/3!==W)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return J.setIndex(Z),J.clearGroups(),J}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}var PJ=Math.PI,fX=2*PJ,B0=(J,Q=0,$=0,W=0)=>{let Z=new F9;return Z.position.set(Q,$,W),J?.add(Z),Z};function N6(J,Q,$){let W=document.createElement("canvas");W.width=J,W.height=Q,$(W.getContext("2d"),J,Q);let Z=new OJ(W);return Z.colorSpace=q9,Z.anisotropy=4,Z}var vX=68573,J0=()=>(vX=vX*16807%2147483647)/2147483647;function H7(J=!1){return N6(1024,256,(Q,$,W)=>{Q.fillStyle=J?"#dd9856":"#905338",Q.fillRect(0,0,$,W);for(let Z=0;Z<2000;Z++){let K=J0()*$*1.6-0.6*$,H=J0()*W;Q.strokeStyle=J0()<0.44?"#ffe9b222":"#33140a2c",Q.lineWidth=0.25+J0()**5*6,Q.beginPath(),Q.moveTo(K,H),Q.bezierCurveTo(K+140,H+6,K+250,H-10,K+J0()*680,H+J0()*7),Q.stroke()}for(let Z=0;Z<30000;Z++)Q.fillStyle=J0()>0.5?"#ffcd812a":"#21091730",Q.fillRect(J0()*$,J0()*W,J0()*5,J0()*2);for(let Z=0;Z<3;Z++){Q.save(),Q.translate(J0()*$,J0()*W),Q.scale(4,1),Q.rotate(J0()*0.18);for(let K=1;K<=9;K++)Q.beginPath(),Q.ellipse(0,0,K*1.8,K,0,0,fX),Q.strokeStyle="#2c110935",Q.lineWidth=0.6,Q.stroke();Q.restore()}})}var t8=(J,Q=0,$=0.62,W=null)=>new g9({color:J,metalness:Q,roughness:$,map:W}),yX=(J)=>new X9({color:J}),EM={gold:t8(16760661,0.72,0.24),brass:t8(11954737,0.68,0.31),rim:t8(16770723,0.67,0.23),iron:t8(2503493,0.54,0.39),black:t8(1054754,0.26,0.56),silver:t8(10928325,0.74,0.29),teal:t8(554870,0.38,0.28),jade:t8(3253911,0.32,0.32),blue:t8(1324104,0.37,0.31),tire:t8(1907750,0.13,0.86),rust:t8(13258800,0.26,0.35),cream:t8(16768419,0.12,0.58),mint:yX(9306078),light:yX(16773047),plank:t8(16777215,0.08,0.56,H7(!0)),dark:t8(14336186,0.12,0.48,H7()),deck:t8(10261667,0.2,0.39,H7()),rope:t8(10054729),wine:t8(5972017,0.16,0.76)},OK=new Map;function zJ(J,Q){if(!OK.has(J))OK.set(J,Q());return OK.get(J)}var X8=(J,Q,$,W=0,Z=0,K=0)=>{let H=new n8(Q,$);return J.add(H),H.position.set(W,Z,K),H.castShadow=!$.transparent,H.receiveShadow=!0,H};function $0(J,Q,$,W,Z,K,H,Y,X=0){let U=zJ(["b",K,H,Y,X].join(),()=>{let G=X?3:1,N=new t6(K,H,Y,G,G,G);if(!X)return N;X=Math.min(K/2,H/2,Y/2,X);let E=N.attributes.position,F=N.attributes.normal,q=new j,M=new j(K/2-X,H/2-X,Y/2-X),O=M.clone().negate();for(let R=0;R<E.count;R++){q.fromBufferAttribute(E,R);let V=q.clone().clamp(O,M),I=q.sub(V).normalize();V.addScaledVector(I,X),E.setXYZ(R,V.x,V.y,V.z),F.setXYZ(R,I.x,I.y,I.z)}return N});return X8(J,U,Q,$,W,Z)}function C0(J,Q,$,W,Z,K,H,Y="y",X=K,U=24){let G=X8(J,zJ(["c",K,H,X,U].join(),()=>new z7(X,K,H,U)),Q,$,W,Z);if(Y==="z")G.rotation.x=PJ/2;if(Y==="x")G.rotation.z=-PJ/2;return G}function U8(J,Q,$,W,Z,K,H,Y="z",X=fX){let U=X8(J,zJ(["t",K,H,X].join(),()=>new UQ(K,H,K>0.6?7:4,K>4?84:K>1?48:K>0.35?20:12,X)),Q,$,W,Z);if(Y==="x")U.rotation.y=PJ/2;if(Y==="y")U.rotation.x=PJ/2;return U}function G8(J,Q,$,W,Z,K,H=K,Y=K){let X=X8(J,K<0.1?zJ("bead",()=>new a8(1,7,5)):zJ("s",()=>new a8(1,16,11)),Q,$,W,Z);return X.scale.set(K,H,Y),X}function n0(J,Q,$,W,Z,K=10){let H=new j(...$),Y=new j(...W),X=Y.distanceTo(H),U=H.clone().lerp(Y,0.5),G=C0(J,Q,U.x,U.y,U.z,Z,X,"y",Z,K);return G.quaternion.setFromUnitVectors(new j(0,1,0),Y.sub(H).normalize()),G}function P8(J){J.updateWorldMatrix(!0,!0);let Q=J.matrixWorld.clone().invert(),$=new Map,W=[];J.traverse((Z)=>{if(!Z.isMesh||Array.isArray(Z.material)||Z.material.transparent||Z.isSkinnedMesh)return;let K=$.get(Z.material)||[],H=Z.geometry.clone();if(!H.index)H.setIndex(Array.from({length:H.attributes.position.count},(Y,X)=>X));H.applyMatrix4(Q.clone().multiply(Z.matrixWorld)),K.push(H),$.set(Z.material,K),W.push(Z)});for(let Z of W)Z.removeFromParent();for(let[Z,K]of $){let H=jX(K);for(let X of K)X.dispose();let Y=X8(J,H,Z);Y.userData.baked=!0}return J}var hX=N6(128,128,(J)=>{let Q=J.createRadialGradient(64,64,0,64,64,64);for(let[$,W]of[[0,1],[0.12,0.66],[0.36,0.27],[0.65,0.075],[1,0]])Q.addColorStop($,"rgba(255,255,255,"+W+")");J.fillStyle=Q,J.fillRect(0,0,128,128)});function g8(J,Q,$,W,Z,K=16752951,H=0.55){let Y=new D$(new WQ({map:hX,color:K,transparent:!0,opacity:H,depthWrite:!1,blending:B7}));return Y.position.set(Q,$,W),Y.scale.setScalar(Z),Y.userData.solo=!0,J.add(Y),Y}var gF=new X9({map:hX,color:1444362,transparent:!0,opacity:0.83,depthWrite:!1});function RK(J,Q,$,W,Z,K){let H=X8(J,zJ("shade",()=>new o8(1,1)),gF,Q,$,W);return H.scale.set(Z,K,1),H.rotation.x=-PJ/2,H}function bX(J){J.root.updateMatrixWorld(!0);let Q=J.bones.hand_l,$=Q.matrixWorld.clone().invert(),W=Q.getWorldScale(E0()).x*1.14,Z=[],K=[],H=[];if(J.model.traverse((X)=>{if(!X.isSkinnedMesh)return;if(!/cinema (skin|forearm)/i.test(X.material.name))return;let U=X.geometry,G=U.index.array,N=$.clone().multiply(X.matrixWorld),E=E0(),F=(O,R)=>{X.getVertexPosition(O,E).applyMatrix4(N).multiplyScalar(W);let V=W0(-0.004,-0.05,E.y);R.push(E.x*(1-0.41*V),Math.max(-0.052,E.y),E.z*(1-0.41*V))},q=new Map;for(let O=0;O<G.length;O+=3){let R=G[O],V=U.attributes.skinIndex.getX(R);if(!X.skeleton.bones[V].name.endsWith("_l"))continue;if(X.getVertexPosition(R,E).applyMatrix4(N).y*W<-0.038)continue;for(let I=0;I<3;I++){let B=G[O+I];if(!q.has(B))q.set(B,Z.length/3),F(B,Z);H.push(q.get(B))}}let M=J.fingers.filter(([O])=>/^(index|middle|ring|pinky)_0[123]_l$/.test(O.name));for(let[O]of M)O.rotateX(O.name.includes("_02_")?-1.03:-0.61);Q.updateWorldMatrix(!0,!0);for(let O of q.keys())F(O,K);for(let[O,R]of M)O.quaternion.copy(R);Q.updateWorldMatrix(!0,!0)}),!H.length)throw Error("Missing hand skin");let Y=new V8;if(Y.setIndex(H),Y.setAttribute("position",new Z8(Z,3)),Y.morphAttributes.position=[new Z8(K,3)],Y.computeVertexNormals(),Y.computeBoundingBox(),Y.boundingBox.max.y<0.12||Y.boundingBox.max.y>0.24)throw Error("Hand pose out of range");return Y}function xX(J,Q,$){let W=new g9({color:12154196,roughness:0.7,side:S8}),Z=new g9({color:1911096,roughness:0.87}),K=new g9({color:9590329,roughness:0.62}),H=[1,-1].map((U)=>{let G=B0(J),N=new n8($,W);G.add(N),N.scale.x=U;let E=B0(J);C0(E,Z,0,-0.478,0,0.092,0.777,"y",0.051),C0(E,Z,0,-0.064,0,0.058,0.094,"y",0.053);for(let F of[-0.027,-0.036])U8(E,K,0,F,0,0.0525,0.0014,"y");return{arm:G,palm:N,sleeve:E,k:U}}),Y=0,X=E0(0,1,0);return(U,G,N)=>{let E=U.time-U.lastClap,F=E<0.59,q=d0(U.e.p,U.p),M=U.held&&(!U.busy||U.e.task==="embrace")&&q<1.6&&q>0.55&&U.caught<0;Y=C9(Y,M?1:0,N,10);for(let{arm:O,palm:R,sleeve:V,k:I}of H){let B=U.tail?.wheel??-1,P=I===-1&&B>=0&&U.tail.turning&&!U.lost&&!F;if(O.visible=V.visible=P||F||I===1&&Y>0.03&&q<1.76&&q>0.46,!O.visible)continue;let z=O.position,L=E0();if(P){let D=U.tail.lifts[B]*Math.PI*4.5*(B?1:-1),A=J6[B];if(z.set(A.x+0.559*Math.sin(D)+0.045,1.31-0.559*Math.cos(D),A.z+0.348),L.set(0.27,-0.77,0.17).applyQuaternion(G.quaternion).add(G.position),R.morphTargetInfluences[0]=0.84,O.quaternion.setFromEuler(new K9(-0.31,-1.47,0.38,"YXZ")),d0(z,G.position)>1.87||d0(z,G.position)<0.29)O.visible=V.visible=!1}else if(F){let D=W0(0.008,0.44,E),A=W0(0.13,0.57,E);z.set(-I*(0.022+D*0.298),-0.19-A*0.49,-0.41+D*0.14),z.applyQuaternion(G.quaternion).add(G.position),L.set(-I*0.31,-0.48,0.13).applyQuaternion(G.quaternion).add(G.position),O.quaternion.copy(G.quaternion).multiply(new I8().setFromEuler(new K9(-0.78,-I*1.48,0))),R.morphTargetInfluences[0]=0}else{let D=Q.bones.hand_r.getWorldPosition(E0()),A=Q.bones.middle_01_r.getWorldPosition(E0()),f=D.clone().lerp(A,0.85),T=E0(U.e.p.x-U.p.x,0,U.e.p.z-U.p.z).normalize(),h=T.clone().cross(X),o=X.clone().multiplyScalar(0.85).addScaledVector(h,-0.53).normalize();z.copy(f).addScaledVector(T,-0.102).addScaledVector(o,0.036),z.y-=0.53*(1-Y),L.copy(U.p).addScaledVector(h,-0.14),L.y=U.p.y-0.76;let w=T.clone().addScaledVector(X,0.22).normalize(),d=w.clone().cross(o).normalize();O.quaternion.setFromRotationMatrix(new u0().makeBasis(d,w,d.clone().cross(w))),R.morphTargetInfluences[0]=Y*(0.53+(U.act===5?0.47*U.tail.squeeze:0.31*W0(0.52,0,U.time-U.reply)))}V.scale.y=P?Math.max(0.69,L.distanceTo(z)*1.24):1,V.position.copy(z),V.quaternion.setFromUnitVectors(X,z.clone().sub(L).normalize())}}}var pF=()=>new j,LK=()=>new I8,kJ=(J)=>J.getWorldPosition(pF());function AJ(J,Q,$,W=1){let Z=kJ(J),K=kJ(Q).sub(Z).normalize(),H=$.clone().sub(Z).normalize(),Y=LK().setFromUnitVectors(K,H).multiply(J.getWorldQuaternion(LK())).premultiply(J.parent.getWorldQuaternion(LK()).invert());J.quaternion.slerp(Y,W),J.updateWorldMatrix(!1,!0)}function n$(J,Q,$,W,Z,K=1){let H=kJ(J),Y=kJ(Q),X=kJ($),U=H.distanceTo(Y),G=Y.distanceTo(X),N=W.clone().sub(H),E=U6.clamp(N.length(),Math.abs(U-G)+0.0001,U+G-0.0001);N.normalize();let F=Z.clone().addScaledVector(N,-Z.dot(N)).normalize(),q=(U*U+E*E-G*G)/(2*E),M=Math.sqrt(Math.max(0,U*U-q*q)),O=H.clone().addScaledVector(N,q).addScaledVector(F,M);return AJ(J,Q,O,K),AJ(Q,$,W,K),kJ($).distanceTo(W)}function gX(J){let Q=new Map,$=new Map,W=J.clone();return pX(J,W,function(Z,K){Q.set(K,Z),$.set(Z,K)}),W.traverse(function(Z){if(!Z.isSkinnedMesh)return;let K=Z,H=Q.get(Z),Y=H.skeleton.bones;K.skeleton=H.skeleton.clone(),K.bindMatrix.copy(H.bindMatrix),K.skeleton.bones=Y.map(function(X){return $.get(X)}),K.bind(K.skeleton,K.bindMatrix)}),W}function pX(J,Q,$){$(J,Q);for(let W=0;W<J.children.length;W++)pX(J.children[W],Q.children[W],$)}class IK extends j6{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new iX(Q)}),this.register(function(Q){return new oX(Q)}),this.register(function(Q){return new aX(Q)}),this.register(function(Q){return new K5(Q)}),this.register(function(Q){return new H5(Q)}),this.register(function(Q){return new Y5(Q)}),this.register(function(Q){return new tX(Q)}),this.register(function(Q){return new eX(Q)}),this.register(function(Q){return new J5(Q)}),this.register(function(Q){return new Q5(Q)}),this.register(function(Q){return new sX(Q)}),this.register(function(Q){return new $5(Q)}),this.register(function(Q){return new rX(Q)}),this.register(function(Q){return new Z5(Q)}),this.register(function(Q){return new W5(Q)}),this.register(function(Q){return new cX(Q)}),this.register(function(Q){return new BK(Q,e0.EXT_MESHOPT_COMPRESSION)}),this.register(function(Q){return new BK(Q,e0.KHR_MESHOPT_COMPRESSION)}),this.register(function(Q){return new X5(Q)})}load(J,Q,$,W){let Z=this,K;if(this.resourcePath!=="")K=this.resourcePath;else if(this.path!==""){let X=Z7.extractUrlBase(J);K=Z7.resolveURL(X,this.path)}else K=Z7.extractUrlBase(J);this.manager.itemStart(J);let H=function(X){if(W)W(X);else console.error(X);Z.manager.itemError(J),Z.manager.itemEnd(J)},Y=new GQ(this.manager);Y.setPriority(this.priority),Y.setCache(this.cache),Y.setPath(this.path),Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setWithCredentials(this.withCredentials),Y.load(J,function(X){try{Z.parse(X,K,function(U){Q(U),Z.manager.itemEnd(J)},H)}catch(U){H(U)}},$,H)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,$,W){let Z,K={},H={},Y=new TextDecoder;if(typeof J==="string")Z=JSON.parse(J);else if(J instanceof ArrayBuffer)if(Y.decode(new Uint8Array(J,0,4))===U5){try{K[e0.KHR_BINARY_GLTF]=new G5(J)}catch(G){if(W)W(G);return}Z=JSON.parse(K[e0.KHR_BINARY_GLTF].content)}else Z=JSON.parse(Y.decode(J));else Z=J;if(Z.asset===void 0||Z.asset.version[0]<2){if(W)W(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let X=new O5(Z,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});X.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let G=this.pluginCallbacks[U](X);if(!G.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");H[G.name]=G,K[G.name]=!0}if(Z.extensionsUsed)for(let U=0;U<Z.extensionsUsed.length;++U){let G=Z.extensionsUsed[U],N=Z.extensionsRequired||[];switch(G){case e0.KHR_MATERIALS_UNLIT:K[G]=new nX;break;case e0.KHR_DRACO_MESH_COMPRESSION:K[G]=new E5(Z,this.dracoLoader);break;case e0.KHR_TEXTURE_TRANSFORM:K[G]=new N5;break;case e0.KHR_MESH_QUANTIZATION:K[G]=new F5;break;default:if(N.indexOf(G)>=0&&H[G]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+G+'".')}}X.setExtensions(K),X.setPlugins(H),X.parse($,W)}parseAsync(J,Q){let $=this;return new Promise(function(W,Z){$.parse(J,Q,W,Z)})}}function lF(){let J={};return{get:function(Q){return J[Q]},add:function(Q,$){J[Q]=$},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}function w8(J,Q,$){let W=J.json.materials[Q];if(W.extensions&&W.extensions[$])return W.extensions[$];return null}var e0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class cX{constructor(J){this.parser=J,this.name=e0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(Z.extensions&&Z.extensions[this.name]&&Z.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,Z.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,$="light:"+J,W=Q.cache.get($);if(W)return W;let Z=Q.json,Y=((Z.extensions&&Z.extensions[this.name]||{}).lights||[])[J],X,U=new I0(16777215);if(Y.color!==void 0)U.setRGB(Y.color[0],Y.color[1],Y.color[2],T9);let G=Y.range!==void 0?Y.range:0;switch(Y.type){case"directional":X=new W7(U),X.target.position.set(0,0,-1),X.add(X.target);break;case"point":X=new MJ(U),X.distance=G;break;case"spot":X=new j$(U),X.distance=G,Y.spot=Y.spot||{},Y.spot.innerConeAngle=Y.spot.innerConeAngle!==void 0?Y.spot.innerConeAngle:0,Y.spot.outerConeAngle=Y.spot.outerConeAngle!==void 0?Y.spot.outerConeAngle:Math.PI/4,X.angle=Y.spot.outerConeAngle,X.penumbra=1-Y.spot.innerConeAngle/Y.spot.outerConeAngle,X.target.position.set(0,0,-1),X.add(X.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+Y.type)}if(X.position.set(0,0,0),F6(X,Y),Y.intensity!==void 0)X.intensity=Y.intensity;return X.name=Q.createUniqueName(Y.name||"light_"+J),W=Promise.resolve(X),Q.cache.add($,W),W}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,$=this.parser,Z=$.json.nodes[J],H=(Z.extensions&&Z.extensions[this.name]||{}).light;if(H===void 0)return null;return this._loadLight(H).then(function(Y){return $._getNodeRef(Q.cache,H,Y)})}}class nX{constructor(){this.name=e0.KHR_MATERIALS_UNLIT}getMaterialType(){return X9}extendParams(J,Q,$){let W=[];J.color=new I0(1,1,1),J.opacity=1;let Z=Q.pbrMetallicRoughness;if(Z){if(Array.isArray(Z.baseColorFactor)){let K=Z.baseColorFactor;J.color.setRGB(K[0],K[1],K[2],T9),J.opacity=K[3]}if(Z.baseColorTexture!==void 0)W.push($.assignTexture(J,"map",Z.baseColorTexture,q9))}return Promise.all(W)}}class sX{constructor(J){this.parser=J,this.name=e0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();if($.emissiveStrength!==void 0)Q.emissiveIntensity=$.emissiveStrength;return Promise.resolve()}}class iX{constructor(J){this.parser=J,this.name=e0.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){return w8(this.parser,J,this.name)!==null?_9:null}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.clearcoatFactor!==void 0)Q.clearcoat=$.clearcoatFactor;if($.clearcoatTexture!==void 0)W.push(this.parser.assignTexture(Q,"clearcoatMap",$.clearcoatTexture));if($.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=$.clearcoatRoughnessFactor;if($.clearcoatRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"clearcoatRoughnessMap",$.clearcoatRoughnessTexture));if($.clearcoatNormalTexture!==void 0){if(W.push(this.parser.assignTexture(Q,"clearcoatNormalMap",$.clearcoatNormalTexture)),$.clearcoatNormalTexture.scale!==void 0){let Z=$.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new h0(Z,Z)}}return Promise.all(W)}}class oX{constructor(J){this.parser=J,this.name=e0.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(J){return w8(this.parser,J,this.name)!==null?_9:null}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.diffuseRoughness=$.diffuseRoughnessFactor!==void 0?$.diffuseRoughnessFactor:0,$.diffuseRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"diffuseRoughnessMap",$.diffuseRoughnessTexture));return Promise.all(W)}}class aX{constructor(J){this.parser=J,this.name=e0.KHR_MATERIALS_DISPERSION}getMaterialType(J){return w8(this.parser,J,this.name)!==null?_9:null}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();return Q.dispersion=$.dispersion!==void 0?$.dispersion:0,Promise.resolve()}}class rX{constructor(J){this.parser=J,this.name=e0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){return w8(this.parser,J,this.name)!==null?_9:null}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.iridescenceFactor!==void 0)Q.iridescence=$.iridescenceFactor;if($.iridescenceTexture!==void 0)W.push(this.parser.assignTexture(Q,"iridescenceMap",$.iridescenceTexture));if($.iridescenceIor!==void 0)Q.iridescenceIOR=$.iridescenceIor;if($.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessMinimum=$.iridescenceThicknessMinimum;if($.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessMaximum=$.iridescenceThicknessMaximum;if($.iridescenceThicknessTexture!==void 0)W.push(this.parser.assignTexture(Q,"iridescenceThicknessMap",$.iridescenceThicknessTexture));return Promise.all(W)}}class tX{constructor(J){this.parser=J,this.name=e0.KHR_MATERIALS_SHEEN}getMaterialType(J){return w8(this.parser,J,this.name)!==null?_9:null}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.sheenColor=new I0(0,0,0),Q.sheenRoughness=0,Q.sheen=1,$.sheenColorFactor!==void 0){let Z=$.sheenColorFactor;Q.sheenColor.setRGB(Z[0],Z[1],Z[2],T9)}if($.sheenRoughnessFactor!==void 0)Q.sheenRoughness=$.sheenRoughnessFactor;if($.sheenColorTexture!==void 0)W.push(this.parser.assignTexture(Q,"sheenColorMap",$.sheenColorTexture,q9));if($.sheenRoughnessTexture!==void 0)W.push(this.parser.assignTexture(Q,"sheenRoughnessMap",$.sheenRoughnessTexture));return Promise.all(W)}}class eX{constructor(J){this.parser=J,this.name=e0.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){return w8(this.parser,J,this.name)!==null?_9:null}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.transmissionFactor!==void 0)Q.transmission=$.transmissionFactor;if($.transmissionTexture!==void 0)W.push(this.parser.assignTexture(Q,"transmissionMap",$.transmissionTexture));return Promise.all(W)}}class J5{constructor(J){this.parser=J,this.name=e0.KHR_MATERIALS_VOLUME}getMaterialType(J){return w8(this.parser,J,this.name)!==null?_9:null}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.thickness=$.thicknessFactor!==void 0?$.thicknessFactor:0,$.thicknessTexture!==void 0)W.push(this.parser.assignTexture(Q,"thicknessMap",$.thicknessTexture));Q.attenuationDistance=$.attenuationDistance||1/0;let Z=$.attenuationColor||[1,1,1];return Q.attenuationColor=new I0().setRGB(Z[0],Z[1],Z[2],T9),Promise.all(W)}}class Q5{constructor(J){this.parser=J,this.name=e0.KHR_MATERIALS_IOR}getMaterialType(J){return w8(this.parser,J,this.name)!==null?_9:null}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();if(Q.ior=$.ior!==void 0?$.ior:1.5,Q.ior===0)Q.ior=1000;return Promise.resolve()}}class $5{constructor(J){this.parser=J,this.name=e0.KHR_MATERIALS_SPECULAR}getMaterialType(J){return w8(this.parser,J,this.name)!==null?_9:null}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.specularIntensity=$.specularFactor!==void 0?$.specularFactor:1,$.specularTexture!==void 0)W.push(this.parser.assignTexture(Q,"specularIntensityMap",$.specularTexture));let Z=$.specularColorFactor||[1,1,1];if(Q.specularColor=new I0().setRGB(Z[0],Z[1],Z[2],T9),$.specularColorTexture!==void 0)W.push(this.parser.assignTexture(Q,"specularColorMap",$.specularColorTexture,q9));return Promise.all(W)}}class W5{constructor(J){this.parser=J,this.name=e0.EXT_MATERIALS_BUMP}getMaterialType(J){return w8(this.parser,J,this.name)!==null?_9:null}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if(Q.bumpScale=$.bumpFactor!==void 0?$.bumpFactor:1,$.bumpTexture!==void 0)W.push(this.parser.assignTexture(Q,"bumpMap",$.bumpTexture));return Promise.all(W)}}class Z5{constructor(J){this.parser=J,this.name=e0.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){return w8(this.parser,J,this.name)!==null?_9:null}extendMaterialParams(J,Q){let $=w8(this.parser,J,this.name);if($===null)return Promise.resolve();let W=[];if($.anisotropyStrength!==void 0)Q.anisotropy=$.anisotropyStrength;if($.anisotropyRotation!==void 0)Q.anisotropyRotation=$.anisotropyRotation;if($.anisotropyTexture!==void 0)W.push(this.parser.assignTexture(Q,"anisotropyMap",$.anisotropyTexture));return Promise.all(W)}}class K5{constructor(J){this.parser=J,this.name=e0.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,$=Q.json,W=$.textures[J];if(!W.extensions||!W.extensions[this.name])return null;let Z=W.extensions[this.name],K=Q.options.ktx2Loader;if(!K)if($.extensionsRequired&&$.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,Z.source,K)}}class H5{constructor(J){this.parser=J,this.name=e0.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=W.images[K.source],Y=$.textureLoader;if(H.uri){let X=$.options.manager.getHandler(H.uri);if(X!==null)Y=X}return $.loadTextureImage(J,K.source,Y)}}class Y5{constructor(J){this.parser=J,this.name=e0.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let K=Z.extensions[Q],H=W.images[K.source],Y=$.textureLoader;if(H.uri){let X=$.options.manager.getHandler(H.uri);if(X!==null)Y=X}return $.loadTextureImage(J,K.source,Y)}}class BK{constructor(J,Q){this.name=Q,this.parser=J}loadBufferView(J){let Q=this.parser.json,$=Q.bufferViews[J];if($.extensions&&$.extensions[this.name]){let W=$.extensions[this.name],Z=this.parser.getDependency("buffer",W.buffer),K=this.parser.options.meshoptDecoder;if(!K||!K.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return Z.then(function(H){let Y=W.byteOffset||0,X=W.byteLength||0,U=W.count,G=W.byteStride,N=new Uint8Array(H,Y,X);if(K.decodeGltfBufferAsync)return K.decodeGltfBufferAsync(U,G,N,W.mode,W.filter).then(function(E){return E.buffer});else return K.ready.then(function(){let E=new ArrayBuffer(U*G);return K.decodeGltfBuffer(new Uint8Array(E),U,G,N,W.mode,W.filter),E})})}else return null}}class X5{constructor(J){this.name=e0.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,$=Q.nodes[J];if(!$.extensions||!$.extensions[this.name]||$.mesh===void 0)return null;let W=Q.meshes[$.mesh];for(let X of W.primitives)if(X.mode!==l9.TRIANGLES&&X.mode!==l9.TRIANGLE_STRIP&&X.mode!==l9.TRIANGLE_FAN&&X.mode!==void 0)return null;let K=$.extensions[this.name].attributes,H=[],Y={};for(let X in K)H.push(this.parser.getDependency("accessor",K[X]).then((U)=>{return Y[X]=U,Y[X]}));if(H.length<1)return null;return H.push(this.parser.createNodeMesh(J)),Promise.all(H).then((X)=>{let U=X.pop(),G=U.isGroup?U.children:[U],N=X[0].count,E=[];for(let F of G){let q=new u0,M=new j,O=new I8,R=new j(1,1,1),V=new w6(F.geometry,F.material,N);for(let B=0;B<N;B++){if(Y.TRANSLATION)M.fromBufferAttribute(Y.TRANSLATION,B);if(Y.ROTATION)O.fromBufferAttribute(Y.ROTATION,B);if(Y.SCALE)R.fromBufferAttribute(Y.SCALE,B);V.setMatrixAt(B,q.compose(M,O,R))}let I=null;for(let B in Y)if(B==="_COLOR_0"){let P=Y[B];V.instanceColor=new s6(P.array,P.itemSize,P.normalized)}else if(B!=="TRANSLATION"&&B!=="ROTATION"&&B!=="SCALE"){if(I===null){let z=V.geometry;I=new V8,I.name=z.name;for(let L in z.attributes)I.setAttribute(L,z.attributes[L]);for(let L in z.morphAttributes)I.morphAttributes[L]=z.morphAttributes[L];if(z.index!==null)I.setIndex(z.index);I.morphTargetsRelative=z.morphTargetsRelative;for(let L of z.groups)I.addGroup(L.start,L.count,L.materialIndex);if(z.boundingBox!==null)I.boundingBox=z.boundingBox.clone();if(z.boundingSphere!==null)I.boundingSphere=z.boundingSphere.clone();I.drawRange.start=z.drawRange.start,I.drawRange.count=z.drawRange.count,I.userData=Object.assign({},z.userData),V.geometry=I}let P=Y[B];I.setAttribute(B,new s6(P.array,P.itemSize,P.normalized))}N8.prototype.copy.call(V,F),this.parser.assignFinalMaterial(V),E.push(V)}if(U.isGroup)return U.clear(),U.add(...E),U;return E[0]})}}var U5="glTF",CQ=12,lX={JSON:1313821514,BIN:5130562};class G5{constructor(J){this.name=e0.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,CQ),$=new TextDecoder;if(this.header={magic:$.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==U5)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let W=this.header.length-CQ,Z=new DataView(J,CQ),K=0;while(K<W){let H=Z.getUint32(K,!0);K+=4;let Y=Z.getUint32(K,!0);if(K+=4,Y===lX.JSON){let X=new Uint8Array(J,CQ+K,H);this.content=$.decode(X)}else if(Y===lX.BIN){let X=CQ+K;this.body=J.slice(X,X+H)}K+=H}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class E5{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=e0.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let $=this.json,W=this.dracoLoader,Z=J.extensions[this.name].bufferView,K=J.extensions[this.name].attributes,H={},Y={},X={};for(let U in K){let G=_K[U]||U.toLowerCase();H[G]=K[U]}for(let U in J.attributes){let G=_K[U]||U.toLowerCase();if(K[U]!==void 0){let N=$.accessors[J.attributes[U]],E=TJ[N.componentType];X[G]=E.name,Y[G]=N.normalized===!0}}return Q.getDependency("bufferView",Z).then(function(U){return new Promise(function(G,N){W.decodeDracoFile(U,function(E){for(let F in E.attributes){let q=E.attributes[F],M=Y[F];if(M!==void 0)q.normalized=M}G(E)},H,X,T9,N)})})}}class N5{constructor(){this.name=e0.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);if(Q.rotation!==void 0){let $=Math.cos(J.rotation),W=Math.sin(J.rotation);J.matrix.set(J.repeat.x*$,J.repeat.y*W,J.offset.x,-J.repeat.x*W,J.repeat.y*$,J.offset.y,0,0,1),J.matrixAutoUpdate=!1}return J.needsUpdate=!0,J}}class F5{constructor(){this.name=e0.KHR_MESH_QUANTIZATION}}class PK extends S6{constructor(J,Q,$,W){super(J,Q,$,W)}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W*3+W;for(let K=0;K!==W;K++)Q[K]=$[Z+K];return Q}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=H*2,X=H*3,U=W-Q,G=($-Q)/U,N=G*G,E=N*G,F=J*X,q=F-X,M=-2*E+3*N,O=E-N,R=1-M,V=O-N+G;for(let I=0;I!==H;I++){let B=K[q+I+H],P=K[q+I+Y]*U,z=K[F+I+H],L=K[F+I]*U;Z[I]=R*B+V*P+M*z+O*L}return Z}}var uF=new I8;class q5 extends PK{interpolate_(J,Q,$,W){let Z=super.interpolate_(J,Q,$,W);return uF.fromArray(Z).normalize().toArray(Z),Z}}var l9={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},TJ={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},uX={9728:o9,9729:Y9,9984:H$,9985:YJ,9986:_7,9987:a9},dX={33071:HJ,33648:K$,10497:x9},MK={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_K={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Y7={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dF={CUBICSPLINE:void 0,LINEAR:F$,STEP:CZ},VK={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mF(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new g9({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:i6});return J.DefaultMaterial}function S7(J,Q,$){for(let W in $.extensions)if(J[W]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[W]=$.extensions[W]}function F6(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function cF(J,Q,$){let W=!1,Z=!1,K=!1;for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if(N.POSITION!==void 0)W=!0;if(N.NORMAL!==void 0)Z=!0;if(N.COLOR_0!==void 0)K=!0;if(W&&Z&&K)break}if(!W&&!Z&&!K)return Promise.resolve(J);let H=[],Y=[],X=[];for(let U=0,G=Q.length;U<G;U++){let N=Q[U];if(W){let E=N.POSITION!==void 0?$.getDependency("accessor",N.POSITION):J.attributes.position;H.push(E)}if(Z){let E=N.NORMAL!==void 0?$.getDependency("accessor",N.NORMAL):J.attributes.normal;Y.push(E)}if(K){let E=N.COLOR_0!==void 0?$.getDependency("accessor",N.COLOR_0):J.attributes.color;X.push(E)}}return Promise.all([Promise.all(H),Promise.all(Y),Promise.all(X)]).then(function(U){let G=U[0],N=U[1],E=U[2];if(W)J.morphAttributes.position=G;if(Z)J.morphAttributes.normal=N;if(K)J.morphAttributes.color=E;return J.morphTargetsRelative=!0,J})}function nF(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let $=0,W=Q.weights.length;$<W;$++)J.morphTargetInfluences[$]=Q.weights[$];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let $=Q.extras.targetNames;if(J.morphTargetInfluences.length===$.length){J.morphTargetDictionary={};for(let W=0,Z=$.length;W<Z;W++)J.morphTargetDictionary[$[W]]=W}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sF(J){let Q,$=J.extensions&&J.extensions[e0.KHR_DRACO_MESH_COMPRESSION];if($)Q="draco:"+$.bufferView+":"+$.indices+":"+DK($.attributes);else Q=J.indices+":"+DK(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let W=0,Z=J.targets.length;W<Z;W++)Q+=":"+DK(J.targets[W]);return Q}function DK(J){let Q="",$=Object.keys(J).sort();for(let W=0,Z=$.length;W<Z;W++)Q+=$[W]+":"+J[$[W]]+";";return Q}function CK(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function iF(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var oF=new u0;class O5{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new lF,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let $=!1,W=-1,Z=!1,K=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let H=navigator.userAgent;$=/^((?!chrome|android).)*safari/i.test(H)===!0;let Y=H.match(/Version\/(\d+)/);W=$&&Y?parseInt(Y[1],10):-1,Z=H.indexOf("Firefox")>-1,K=Z?H.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||$&&W<17||Z&&K<98)this.textureLoader=new RJ(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new v$(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new GQ(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let $=this,W=this.json,Z=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(K){return K._markDefs&&K._markDefs()}),Promise.all(this._invokeAll(function(K){return K.beforeRoot&&K.beforeRoot()})).then(function(){return Promise.all([$.getDependencies("scene"),$.getDependencies("animation"),$.getDependencies("camera")])}).then(function(K){let H={scene:K[0][W.scene||0],scenes:K[0],animations:K[1],cameras:K[2],asset:W.asset,parser:$,userData:{}};return S7(Z,H,W),F6(H,W),Promise.all($._invokeAll(function(Y){return Y.afterRoot&&Y.afterRoot(H)})).then(function(){for(let Y of H.scenes)Y.updateMatrixWorld();J(H)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],$=this.json.meshes||[];for(let W=0,Z=Q.length;W<Z;W++){let K=Q[W].joints;for(let H=0,Y=K.length;H<Y;H++)J[K[H]].isBone=!0}for(let W=0,Z=J.length;W<Z;W++){let K=J[W];if(K.mesh!==void 0){if(this._addNodeRef(this.meshCache,K.mesh),K.skin!==void 0)$[K.mesh].isSkinnedMesh=!0}if(K.camera!==void 0)this._addNodeRef(this.cameraCache,K.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,$){if(J.refs[Q]<=1)return $;let W=$.clone(),Z=(K,H)=>{let Y=this.associations.get(K);if(Y!=null)this.associations.set(H,Y);for(let[X,U]of K.children.entries())Z(U,H.children[X])};return Z($,W),W.name+="_instance_"+J.uses[Q]++,W}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let $=0;$<Q.length;$++){let W=J(Q[$]);if(W)return W}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let $=[];for(let W=0;W<Q.length;W++){let Z=J(Q[W]);if(Z)$.push(Z)}return $}getDependency(J,Q){let $=J+":"+Q,W=this.cache.get($);if(!W){switch(J){case"scene":W=this.loadScene(Q);break;case"node":W=this._invokeOne(function(Z){return Z.loadNode&&Z.loadNode(Q)});break;case"mesh":W=this._invokeOne(function(Z){return Z.loadMesh&&Z.loadMesh(Q)});break;case"accessor":W=this.loadAccessor(Q);break;case"bufferView":W=this._invokeOne(function(Z){return Z.loadBufferView&&Z.loadBufferView(Q)});break;case"buffer":W=this.loadBuffer(Q);break;case"material":W=this._invokeOne(function(Z){return Z.loadMaterial&&Z.loadMaterial(Q)});break;case"texture":W=this._invokeOne(function(Z){return Z.loadTexture&&Z.loadTexture(Q)});break;case"skin":W=this.loadSkin(Q);break;case"animation":W=this._invokeOne(function(Z){return Z.loadAnimation&&Z.loadAnimation(Q)});break;case"camera":W=this.loadCamera(Q);break;default:if(W=this._invokeOne(function(Z){return Z!=this&&Z.getDependency&&Z.getDependency(J,Q)}),!W)throw Error("Unknown type: "+J);break}this.cache.add($,W)}return W}getDependencies(J){let Q=this.cache.get(J);if(!Q){let $=this,W=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all(W.map(function(Z,K){return $.getDependency(J,K)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],$=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[e0.KHR_BINARY_GLTF].body);let W=this.options;return new Promise(function(Z,K){$.load(Z7.resolveURL(Q.uri,W.path),Z,void 0,function(){K(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function($){let W=Q.byteLength||0,Z=Q.byteOffset||0;return $.slice(Z,Z+W)})}loadAccessor(J){let Q=this,$=this.json,W=this.json.accessors[J];if(W.bufferView===void 0&&W.sparse===void 0){let K=MK[W.type],H=TJ[W.componentType],Y=W.normalized===!0,X=new H(W.count*K);return Promise.resolve(new i8(X,K,Y))}let Z=[];if(W.bufferView!==void 0)Z.push(this.getDependency("bufferView",W.bufferView));else Z.push(null);if(W.sparse!==void 0)Z.push(this.getDependency("bufferView",W.sparse.indices.bufferView)),Z.push(this.getDependency("bufferView",W.sparse.values.bufferView));return Promise.all(Z).then(function(K){let H=K[0],Y=MK[W.type],X=TJ[W.componentType],U=X.BYTES_PER_ELEMENT,G=U*Y,N=W.byteOffset||0,E=W.bufferView!==void 0?$.bufferViews[W.bufferView].byteStride:void 0,F=W.normalized===!0,q,M;if(E&&E!==G){let O=Math.floor(N/E),R="InterleavedBuffer:"+W.bufferView+":"+W.componentType+":"+O+":"+W.count,V=Q.cache.get(R);if(!V)q=new X(H,O*E,W.count*E/U),V=new GJ(q,E/U),Q.cache.add(R,V);M=new n6(V,Y,N%E/U,F)}else{if(H===null)q=new X(W.count*Y);else q=new X(H,N,W.count*Y);M=new i8(q,Y,F)}if(W.sparse!==void 0){let O=MK.SCALAR,R=TJ[W.sparse.indices.componentType],V=W.sparse.indices.byteOffset||0,I=W.sparse.values.byteOffset||0,B=new R(K[1],V,W.sparse.count*O),P=new X(K[2],I,W.sparse.count*Y);if(H!==null)M=new i8(M.array.slice(),M.itemSize,M.normalized);M.normalized=!1;for(let z=0,L=B.length;z<L;z++){let D=B[z];if(M.setX(D,P[z*Y]),Y>=2)M.setY(D,P[z*Y+1]);if(Y>=3)M.setZ(D,P[z*Y+2]);if(Y>=4)M.setW(D,P[z*Y+3]);if(Y>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=F}return M})}loadTexture(J){let Q=this.json,$=this.options,Z=Q.textures[J].source,K=Q.images[Z],H=this.textureLoader;if(K.uri){let Y=$.manager.getHandler(K.uri);if(Y!==null)H=Y}return this.loadTextureImage(J,Z,H)}loadTextureImage(J,Q,$){let W=this,Z=this.json,K=Z.textures[J],H=Z.images[Q],Y=(H.uri||H.bufferView)+":"+K.sampler;if(this.textureCache[Y])return this.textureCache[Y];let X=this.loadImageSource(Q,$).then(function(U){if(U.flipY=!1,U.name=K.name||H.name||"",U.name===""&&typeof H.uri==="string"&&H.uri.startsWith("data:image/")===!1)U.name=H.uri;let N=(Z.samplers||{})[K.sampler]||{};return U.magFilter=uX[N.magFilter]||Y9,U.minFilter=uX[N.minFilter]||a9,U.wrapS=dX[N.wrapS]||x9,U.wrapT=dX[N.wrapT]||x9,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==o9&&U.minFilter!==Y9,W.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[Y]=X,X}loadImageSource(J,Q){let $=this,W=this.json,Z=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((N)=>N.clone());let K=W.images[J],H=self.URL||self.webkitURL,Y=K.uri||"",X=!1,U;if(Q.isKTX2Loader===!0&&K.bufferView!==void 0)U=$.getDependency("bufferView",K.bufferView).then(function(N){return new Promise(function(E,F){Q.parse(N,E,F)})});else{if(K.bufferView!==void 0)Y=$.getDependency("bufferView",K.bufferView).then(function(N){X=!0;let E=new Blob([N],{type:K.mimeType});return Y=H.createObjectURL(E),Y});else if(K.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");U=Promise.resolve(Y).then(function(N){return new Promise(function(E,F){let q=E;if(Q.isImageBitmapLoader===!0)q=function(M){let O=new T8(M);O.needsUpdate=!0,E(O)};Q.load(Z7.resolveURL(N,Z.path),q,void 0,F)})})}let G=U.then(function(N){if(X===!0)H.revokeObjectURL(Y);return F6(N,K),N.userData.mimeType=K.mimeType||iF(K.uri),N}).catch(function(N){throw console.error("THREE.GLTFLoader: Couldn't load texture",Y),N});return this.sourceCache[J]=G,G}assignTexture(J,Q,$,W){let Z=this;return this.getDependency("texture",$.index).then(function(K){if(!K)return null;if($.texCoord!==void 0&&$.texCoord>0)K=K.clone(),K.channel=$.texCoord;if(Z.extensions[e0.KHR_TEXTURE_TRANSFORM]){let H=$.extensions!==void 0?$.extensions[e0.KHR_TEXTURE_TRANSFORM]:void 0;if(H){let Y=Z.associations.get(K);K=Z.extensions[e0.KHR_TEXTURE_TRANSFORM].extendTexture(K,H),Z.associations.set(K,Y)}}if(W!==void 0)K.colorSpace=W;return J[Q]=K,K})}assignFinalMaterial(J){let{geometry:Q,material:$}=J,W=Q.attributes.tangent===void 0,Z=Q.attributes.color!==void 0,K=Q.attributes.normal===void 0;if(J.isPoints){let H="PointsMaterial:"+$.uuid,Y=this.cache.get(H);if(!Y)Y=new YQ,O9.prototype.copy.call(Y,$),Y.color.copy($.color),Y.map=$.map,Y.sizeAttenuation=!1,this.cache.add(H,Y);$=Y}else if(J.isLine){let H="LineBasicMaterial:"+$.uuid,Y=this.cache.get(H);if(!Y)Y=new P7,O9.prototype.copy.call(Y,$),Y.color.copy($.color),Y.map=$.map,this.cache.add(H,Y);$=Y}if(W||Z||K){let H="ClonedMaterial:"+$.uuid+":";if(W)H+="derivative-tangents:";if(Z)H+="vertex-colors:";if(K)H+="flat-shading:";let Y=this.cache.get(H);if(!Y){if(Y=$.clone(),Z)Y.vertexColors=!0;if(K)Y.flatShading=!0;if(W){if(Y.normalScale)Y.normalScale.y*=-1;if(Y.clearcoatNormalScale)Y.clearcoatNormalScale.y*=-1}this.cache.add(H,Y),this.associations.set(Y,this.associations.get($))}$=Y}J.material=$}getMaterialType(){return g9}loadMaterial(J){let Q=this,$=this.json,W=this.extensions,Z=$.materials[J],K,H={},Y=Z.extensions||{},X=[];if(Y[e0.KHR_MATERIALS_UNLIT]){let G=W[e0.KHR_MATERIALS_UNLIT];K=G.getMaterialType(),X.push(G.extendParams(H,Z,Q))}else{let G=Z.pbrMetallicRoughness||{};if(H.color=new I0(1,1,1),H.opacity=1,Array.isArray(G.baseColorFactor)){let N=G.baseColorFactor;H.color.setRGB(N[0],N[1],N[2],T9),H.opacity=N[3]}if(G.baseColorTexture!==void 0)X.push(Q.assignTexture(H,"map",G.baseColorTexture,q9));if(H.metalness=G.metallicFactor!==void 0?G.metallicFactor:1,H.roughness=G.roughnessFactor!==void 0?G.roughnessFactor:1,G.metallicRoughnessTexture!==void 0)X.push(Q.assignTexture(H,"metalnessMap",G.metallicRoughnessTexture)),X.push(Q.assignTexture(H,"roughnessMap",G.metallicRoughnessTexture));K=this._invokeOne(function(N){return N.getMaterialType&&N.getMaterialType(J)}),X.push(Promise.all(this._invokeAll(function(N){return N.extendMaterialParams&&N.extendMaterialParams(J,H)})))}if(Z.doubleSided===!0)H.side=S8;let U=Z.alphaMode||VK.OPAQUE;if(U===VK.BLEND)H.transparent=!0,H.depthWrite=!1;else if(H.transparent=!1,U===VK.MASK)H.alphaTest=Z.alphaCutoff!==void 0?Z.alphaCutoff:0.5;if(Z.normalTexture!==void 0&&K!==X9){if(X.push(Q.assignTexture(H,"normalMap",Z.normalTexture)),H.normalScale=new h0(1,1),Z.normalTexture.scale!==void 0){let G=Z.normalTexture.scale;H.normalScale.set(G,G)}}if(Z.occlusionTexture!==void 0&&K!==X9){if(X.push(Q.assignTexture(H,"aoMap",Z.occlusionTexture)),Z.occlusionTexture.strength!==void 0)H.aoMapIntensity=Z.occlusionTexture.strength}if(Z.emissiveFactor!==void 0&&K!==X9){let G=Z.emissiveFactor;H.emissive=new I0().setRGB(G[0],G[1],G[2],T9)}if(Z.emissiveTexture!==void 0&&K!==X9)X.push(Q.assignTexture(H,"emissiveMap",Z.emissiveTexture,q9));return Promise.all(X).then(function(){let G=new K(H);if(Z.name)G.name=Z.name;if(F6(G,Z),Q.associations.set(G,{materials:J}),Z.extensions)S7(W,G,Z);return G})}createUniqueName(J){let Q=E8.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,$=this.extensions,W=this.primitiveCache;function Z(H){return $[e0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(H,Q).then(function(Y){return mX(Y,H,Q)})}let K=[];for(let H=0,Y=J.length;H<Y;H++){let X=J[H],U=sF(X),G=W[U];if(G)K.push(G.promise);else{let N;if(X.extensions&&X.extensions[e0.KHR_DRACO_MESH_COMPRESSION])N=Z(X);else N=mX(new V8,X,Q);if(X.mode===l9.TRIANGLE_STRIP)N=N.then((E)=>qK(E,eJ));else if(X.mode===l9.TRIANGLE_FAN)N=N.then((E)=>qK(E,UJ));W[U]={primitive:X,promise:N},K.push(N)}}return Promise.all(K)}loadMesh(J){let Q=this,$=this.json,W=this.extensions,Z=$.meshes[J],K=Z.primitives,H=[];for(let Y=0,X=K.length;Y<X;Y++){let U=K[Y].material===void 0?mF(this.cache):this.getDependency("material",K[Y].material);H.push(U)}return H.push(Q.loadGeometries(K)),Promise.all(H).then(async function(Y){let X=Y.slice(0,Y.length-1),U=Y[Y.length-1],G=[];for(let E=0,F=U.length;E<F;E++){let q=U[E],M=K[E],O,R=X[E];if(M.mode===l9.TRIANGLES||M.mode===l9.TRIANGLE_STRIP||M.mode===l9.TRIANGLE_FAN||M.mode===void 0){let V=Z.isSkinnedMesh===!0,I=q.hasAttribute("skinIndex")&&q.hasAttribute("skinWeight");if(V&&I===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(O=V&&I?new B$(q,R):new n8(q,R),O.isSkinnedMesh===!0)O.normalizeSkinWeights()}else if(M.mode===l9.LINES)O=new FJ(q,R);else if(M.mode===l9.LINE_STRIP)O=new NJ(q,R);else if(M.mode===l9.LINE_LOOP)O=new C$(q,R);else if(M.mode===l9.POINTS)O=new qJ(q,R);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);if(Object.keys(O.geometry.morphAttributes).length>0)nF(O,Z);if(O.name=Q.createUniqueName(Z.name||"mesh_"+J),F6(O,Z),M.extensions)S7(W,O,M);Q.assignFinalMaterial(O),G.push(O)}for(let E=0,F=G.length;E<F;E++)Q.associations.set(G[E],{meshes:J,primitives:E});if(G.length===1){if(Z.extensions)S7(W,G[0],Z);return G[0]}let N=new F9;if(Z.extensions)S7(W,N,Z);Q.associations.set(N,{meshes:J});for(let E=0,F=G.length;E<F;E++)N.add(G[E]);return N})}loadCamera(J){let Q,$=this.json.cameras[J],W=$[$.type];if(!W){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if($.type==="perspective")Q=new x8(U6.radToDeg(W.yfov),W.aspectRatio||1,W.znear||1,W.zfar||2000000);else if($.type==="orthographic")Q=new VJ(-W.xmag,W.xmag,W.ymag,-W.ymag,W.znear,W.zfar);if($.name)Q.name=this.createUniqueName($.name);return F6(Q,$),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],$=[];for(let W=0,Z=Q.joints.length;W<Z;W++)$.push(this._loadNodeShallow(Q.joints[W]));if(Q.inverseBindMatrices!==void 0)$.push(this.getDependency("accessor",Q.inverseBindMatrices));else $.push(null);return Promise.all($).then(function(W){let Z=W.pop(),K=W,H=[],Y=[];for(let X=0,U=K.length;X<U;X++){let G=K[X];if(G){H.push(G);let N=new u0;if(Z!==null)N.fromArray(Z.array,X*16);Y.push(N)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[X])}return new HQ(H,Y)})}loadAnimation(J){let Q=this.json,$=this,W=Q.animations[J],Z=W.name?W.name:"animation_"+J,K=[],H=[],Y=[],X=[],U=[];for(let G=0,N=W.channels.length;G<N;G++){let E=W.channels[G],F=W.samplers[E.sampler],q=E.target,M=q.node,O=W.parameters!==void 0?W.parameters[F.input]:F.input,R=W.parameters!==void 0?W.parameters[F.output]:F.output;if(q.node===void 0)continue;K.push(this.getDependency("node",M)),H.push(this.getDependency("accessor",O)),Y.push(this.getDependency("accessor",R)),X.push(F),U.push(q)}return Promise.all([Promise.all(K),Promise.all(H),Promise.all(Y),Promise.all(X),Promise.all(U)]).then(function(G){let N=G[0],E=G[1],F=G[2],q=G[3],M=G[4],O=[];for(let V=0,I=N.length;V<I;V++){let B=N[V],P=E[V],z=F[V],L=q[V],D=M[V];if(B===void 0)continue;if(B.updateMatrix)B.updateMatrix();let A=$._createAnimationTracks(B,P,z,L,D);if(A)for(let f=0;f<A.length;f++)O.push(A[f])}let R=new $J(Z,void 0,O);return F6(R,W),R})}createNodeMesh(J){let Q=this.json,$=this,W=Q.nodes[J];if(W.mesh===void 0)return null;return $.getDependency("mesh",W.mesh).then(function(Z){let K=$._getNodeRef($.meshCache,W.mesh,Z);if(W.weights!==void 0)K.traverse(function(H){if(!H.isMesh)return;for(let Y=0,X=W.weights.length;Y<X;Y++)H.morphTargetInfluences[Y]=W.weights[Y]});return K})}loadNode(J){let Q=this.json,$=this,W=Q.nodes[J],Z=$._loadNodeShallow(J),K=[],H=W.children||[];for(let X=0,U=H.length;X<U;X++)K.push($.getDependency("node",H[X]));let Y=W.skin===void 0?Promise.resolve(null):$.getDependency("skin",W.skin);return Promise.all([Z,Promise.all(K),Y]).then(function(X){let U=X[0],G=X[1],N=X[2];if(N!==null)U.traverse(function(E){if(!E.isSkinnedMesh)return;E.bind(N,oF)});for(let E=0,F=G.length;E<F;E++)U.add(G[E]);if(U.userData.pivot!==void 0&&G.length>0){let E=U.userData.pivot,F=G[0];U.pivot=new j().fromArray(E),U.position.x-=E[0],U.position.y-=E[1],U.position.z-=E[2],F.position.set(0,0,0),delete U.userData.pivot}return U})}_loadNodeShallow(J){let Q=this.json,$=this.extensions,W=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let Z=Q.nodes[J],K=Z.name?W.createUniqueName(Z.name):"",H=[],Y=W._invokeOne(function(X){return X.createNodeMesh&&X.createNodeMesh(J)});if(Y)H.push(Y);if(Z.camera!==void 0)H.push(W.getDependency("camera",Z.camera).then(function(X){return W._getNodeRef(W.cameraCache,Z.camera,X)}));return W._invokeAll(function(X){return X.createNodeAttachment&&X.createNodeAttachment(J)}).forEach(function(X){H.push(X)}),this.nodeCache[J]=Promise.all(H).then(function(X){let U;if(Z.isBone===!0)U=new ZQ;else if(X.length>1)U=new F9;else if(X.length===1)U=X[0];else U=new N8;if(U!==X[0])for(let G=0,N=X.length;G<N;G++)U.add(X[G]);if(Z.name)U.userData.name=Z.name,U.name=K;if(F6(U,Z),Z.extensions)S7($,U,Z);if(Z.matrix!==void 0){let G=new u0;G.fromArray(Z.matrix),U.applyMatrix4(G)}else{if(Z.translation!==void 0)U.position.fromArray(Z.translation);if(Z.rotation!==void 0)U.quaternion.fromArray(Z.rotation);if(Z.scale!==void 0)U.scale.fromArray(Z.scale)}if(!W.associations.has(U))W.associations.set(U,{});else if(Z.mesh!==void 0&&W.meshCache.refs[Z.mesh]>1){let G=W.associations.get(U);W.associations.set(U,{...G})}return W.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,$=this.json.scenes[J],W=this,Z=new F9;if($.name)Z.name=W.createUniqueName($.name);if(F6(Z,$),$.extensions)S7(Q,Z,$);let K=$.nodes||[],H=[];for(let Y=0,X=K.length;Y<X;Y++)H.push(W.getDependency("node",K[Y]));return Promise.all(H).then(function(Y){for(let U=0,G=Y.length;U<G;U++){let N=Y[U];if(N.parent!==null)Z.add(gX(N));else Z.add(N)}let X=(U)=>{let G=new Map;for(let[N,E]of W.associations)if(N instanceof O9||N instanceof T8)G.set(N,E);return U.traverse((N)=>{let E=W.associations.get(N);if(E!=null)G.set(N,E)}),G};return W.associations=X(Z),Z})}_createAnimationTracks(J,Q,$,W,Z){let K=[],H=J.name?J.name:J.uuid,Y=[];function X(E){if(E.morphTargetInfluences)Y.push(E.name?E.name:E.uuid)}if(Y7[Z.path]===Y7.weights){if(X(J),J.isGroup)J.children.forEach(X)}else Y.push(H);let U;switch(Y7[Z.path]){case Y7.weights:U=J7;break;case Y7.rotation:U=Q7;break;case Y7.translation:case Y7.scale:U=A7;break;default:switch($.itemSize){case 1:U=J7;break;case 2:case 3:default:U=A7;break}break}let G=W.interpolation!==void 0?dF[W.interpolation]:F$,N=this._getArrayFromAccessor($);for(let E=0,F=Y.length;E<F;E++){let q=new U(Y[E]+"."+Y7[Z.path],Q.array,N,G);if(W.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(q);K.push(q)}return K}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let $=CK(Q.constructor),W=new Float32Array(Q.length);for(let Z=0,K=Q.length;Z<K;Z++)W[Z]=Q[Z]*$;Q=W}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function($){return new(this instanceof Q7?q5:PK)(this.times,this.values,this.getValueSize()/3,$)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function aF(J,Q,$){let W=Q.attributes,Z=new B9;if(W.POSITION!==void 0){let Y=$.json.accessors[W.POSITION],X=Y.min,U=Y.max;if(X!==void 0&&U!==void 0){if(Z.set(new j(X[0],X[1],X[2]),new j(U[0],U[1],U[2])),Y.normalized){let G=CK(TJ[Y.componentType]);Z.min.multiplyScalar(G),Z.max.multiplyScalar(G)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let K=Q.targets;if(K!==void 0){let Y=new j,X=new j;for(let U=0,G=K.length;U<G;U++){let N=K[U];if(N.POSITION!==void 0){let E=$.json.accessors[N.POSITION],F=E.min,q=E.max;if(F!==void 0&&q!==void 0){if(X.setX(Math.max(Math.abs(F[0]),Math.abs(q[0]))),X.setY(Math.max(Math.abs(F[1]),Math.abs(q[1]))),X.setZ(Math.max(Math.abs(F[2]),Math.abs(q[2]))),E.normalized){let M=CK(TJ[E.componentType]);X.multiplyScalar(M)}Y.max(X)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}Z.expandByVector(Y)}J.boundingBox=Z;let H=new w9;Z.getCenter(H.center),H.radius=Z.min.distanceTo(Z.max)/2,J.boundingSphere=H}function mX(J,Q,$){let W=Q.attributes,Z=[];function K(H,Y){return $.getDependency("accessor",H).then(function(X){J.setAttribute(Y,X)})}for(let H in W){let Y=_K[H]||H.toLowerCase();if(Y in J.attributes)continue;Z.push(K(W[H],Y))}if(Q.indices!==void 0&&!J.index){let H=$.getDependency("accessor",Q.indices).then(function(Y){J.setIndex(Y)});Z.push(H)}if(t0.workingColorSpace!==T9&&"COLOR_0"in W)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${t0.workingColorSpace}" not supported.`);return F6(J,Q),aF(J,Q,$),Promise.all(Z).then(function(){return Q.targets!==void 0?cF(J,Q.targets,$):J})}class zK{constructor({assets:J={},width:Q=360,height:$=480}={}){if(this.canvas=document.createElement("canvas"),this.canvas.width=Q,this.canvas.height=$,this.gl=this.canvas.getContext("webgl",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),!this.gl)throw Error("WebGL unavailable for facial animation");this.assets=J,this.active=null,this.last=null,this.blinkAt=1.5,this.blinkStart=-100,this.values={brow:0,smile:0,mouth:0,tongue:0,grimace:0,gx:0,gy:0},this.ready=this.initialize()}async initialize(){let J=this.gl,Q="attribute vec2 a;varying vec2 uv;void main(){uv=vec2((a.x+1.)*.5,(1.-a.y)*.5);gl_Position=vec4(a,0.,1.);}",$=`precision highp float;varying vec2 uv;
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
    }`)),J.linkProgram(Z),!J.getProgramParameter(Z,J.LINK_STATUS))throw Error(J.getProgramInfoLog(Z));J.useProgram(Z),this.program=Z;let K=J.createBuffer();J.bindBuffer(J.ARRAY_BUFFER,K),J.bufferData(J.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),J.STATIC_DRAW);let H=J.getAttribLocation(Z,"a");J.enableVertexAttribArray(H),J.vertexAttribPointer(H,2,J.FLOAT,!1,0,0),this.u={};for(let X of["gaze","blink","wink","lipbite","brow","smile","mouth","tongue","grimace"])this.u[X]=J.getUniformLocation(Z,X);return await Promise.all([["neutral","neutral"],["blink","closed"],["curious","curious"],["open","openMouth"],["tongue","tongueFace"],["sour","sourFace"]].map(async([X,U],G)=>{let N=new Image;N.src=this.assets[X]??`spatial/faces/${X}.png`,await N.decode();let E=J.createTexture();J.activeTexture(J.TEXTURE0+G),J.bindTexture(J.TEXTURE_2D,E),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MAG_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE),J.texImage2D(J.TEXTURE_2D,0,J.RGBA,J.RGBA,J.UNSIGNED_BYTE,N),J.uniform1i(J.getUniformLocation(Z,U),G)})),this.loaded=!0,this}express(J,Q,$=3){this.active={name:J,start:Q,duration:$}}step({time:J=0,emotion:Q=null,pointer:$=[0,0],paused:W=!1,reduced:Z=!1,force:K=null,sleeping:H=!1}={}){if(!this.loaded)return;if(Q!==this.lastEmotion)if(this.lastEmotion=Q,Q)this.express(Q,J,4);else this.active=null;let Y=K??this.active;if(Y&&J-Y.start>Y.duration){if(!K)this.active=null;Y=null}let X=this.last===null?0.03333333333333333:Math.max(0,Math.min(0.06,J-this.last));this.last=J;let U=Y?Math.max(0,J-Y.start):0,G=Y?.name??"rest",N=Y?.duration??1/0,E=(B)=>{return B=Math.max(0,Math.min(1,B)),B*B*(3-2*B)},F=Y?E(U/0.17)*E((N-U)/0.23):0,q={brow:0,smile:0,mouth:0,tongue:0,grimace:0};if(["curious","unsure","thinking","think","connecting"].includes(G))q.brow=G==="curious"?1:0.45;if(["amused","happy","acknowledging","smile"].includes(G))q.smile=1;if(["warm","welcome"].includes(G))q.smile=0.55,q.brow=0.08;if(G==="lipbite")q.mouth=0.035,q.grimace=0.06;if(G==="squint")q.brow=0.3;if(G==="smirk")q.smile=0.65,q.brow=0.8;if(G==="wink")q.smile=0.6,q.brow=0.3;if(G==="focused")q.brow=0.15;if(G==="pondering")q.brow=0.42,q.mouth=0.08;if(G==="relieved")q.smile=0.36,q.brow=0.1;if(G==="skeptical")q.brow=0.72,q.smile=0.08;if(G==="startled")q.brow=0.32,q.mouth=0.55;if(G==="yawn")q.mouth=0.75;if(G==="laugh")q.smile=0.85,q.mouth=0.25+0.18*Math.pow(Math.sin(U*7),2);if(["attention","listening","inviting"].includes(G))q.brow=0.15,q.smile=0.15;if(G==="parted")q.mouth=0.38;if(G==="open")q.mouth=1;if(["speech","conversation","talking"].includes(G)){let B=[0.08,0.38,0.8,0.17,0.6,0.12,0.28,0.9,0.3,0.06,0.64,0.2],P=U*6%B.length,z=Math.floor(P),L=E(P-z);q.mouth=K?.mouth??B[z]*(1-L)+B[(z+1)%B.length]*L}if(G==="tonguetip")q.tongue=0.38;if(G==="tongue")q.tongue=1;if(["sour","annoyed"].includes(G))q.grimace=1;if(G==="disagree")q.brow=0.32,q.grimace=0.3;let M=W?0:1-Math.exp(-X*17);for(let B of["brow","smile","mouth","tongue","grimace"])this.values[B]+=(q[B]*F-this.values[B])*M;if(this.values.gx+=(Math.max(-1,Math.min(1,$[0]??0))*4.5-this.values.gx)*M,this.values.gy+=(Math.max(-1,Math.min(1,$[1]??0))*2.8-this.values.gy)*M,J>=this.blinkAt)this.blinkStart=J,this.blinkAt=J+3.1+Math.random()*4;let O=(J-this.blinkStart)/0.27,R=O<0||O>1?0:O<0.35?E(O/0.35):1-E((O-0.35)/0.65),V=this.gl;V.useProgram(this.program),V.viewport(0,0,this.canvas.width,this.canvas.height),V.uniform2f(this.u.gaze,this.values.gx,this.values.gy);let I=["relieved","softblink"].includes(G)?Math.sin(Math.min(1,U/1.1)*Math.PI)*0.8:G==="yawn"?F*0.65:G==="drowsy"?F*0.45:G==="squint"?F*0.35:0;if(V.uniform1f(this.u.blink,H?1:Z?0:Math.max(I,R)),this.u.wink!==void 0)V.uniform1f(this.u.wink,G==="wink"?Math.sin(Math.min(1,U/0.8)*Math.PI)*F:0);for(let B of["brow","smile","mouth","tongue","grimace"])V.uniform1f(this.u[B],this.values[B]);if(this.u.lipbite!==void 0)V.uniform1f(this.u.lipbite,G==="lipbite"?F:0);return V.drawArrays(V.TRIANGLE_STRIP,0,4),this.state={name:G,blink:R,...this.values},this.state}}async function R5(){this.faceTexture=new OJ(this.face.canvas),this.faceTexture.flipY=!1,this.faceTexture.colorSpace=q9;let J=new Image;J.src=this.face.assets.neutral,await J.decode(),this.referenceTexture=new T8(J),this.referenceTexture.flipY=!1,this.referenceTexture.colorSpace=q9,this.referenceTexture.needsUpdate=!0;let Q=0;if(this.model.traverse(($)=>{if($.isBone&&$.name==="head")this.head=$,this.restHeadWorld=$.getWorldQuaternion(new I8);if(!$.isMesh)return;if(!$.geometry.attributes._eira_face)return;Q++;let W=(Z)=>{let K=Z.clone();return K.metalness=0,K.roughness=Math.max(0.65,K.roughness),K.envMapIntensity=0.25,K.onBeforeCompile=(H)=>{H.uniforms.eiraFace={value:this.faceTexture},H.uniforms.eiraReference={value:this.referenceTexture},H.vertexShader=`attribute vec3 _eira_face;varying vec3 vEiraFace;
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
            #include <opaque_fragment>`)},K.customProgramCacheKey=()=>"eira-spatial-face-v1",K};$.material=Array.isArray($.material)?$.material.map(W):W($.material)}),!Q)throw Error("Model missing _EIRA_FACE projection")}var L5={pose:{upperarm_l:[0.2114255001850192,0.7620688384876992,-0.5226590052688141,-0.318398969607461],lowerarm_l:[-0.07539982183036434,-0.019623061846027967,0.09424476552146502,0.9924957066810628],hand_l:[-0.0006732841766279168,0.9728170470707495,-0.010576561357377404,0.23133238397968792],upperarm_r:[0.22137478477390127,-0.7706579523231671,0.5013108140330232,-0.3252183883558635],lowerarm_r:[-0.05945374829941896,0.013706001017095293,-0.08094615999760413,0.9948492947169485],hand_r:[0.016265353941873877,0.973730639400928,-0.00038624826761734956,-0.2271209509213189]},report:{l:{elbowOutBefore:0.031354182104147074,elbowOutAfter:0.008029615070803464,elbowDepthBefore:0.02802888508476637,elbowDepthAfter:-0.00746347327699522,wristError:0.000000006813236842161757},r:{elbowOutBefore:0.03748205479229702,elbowOutAfter:0.011569974060496716,elbowDepthBefore:0.02988936516898883,elbowDepthAfter:-0.004673079541604388,wristError:0.000000019069812531547328}}};var s$=U6.clamp;class kK{constructor(){this.root=new F9,this.rig=new F9,this.root.add(this.rig),this.clock=0,this.look=new h0}async load(J){let Q=Uint8Array.fromBase64?Uint8Array.fromBase64(J.glb):Uint8Array.from(atob(J.glb),(G)=>G.charCodeAt(0)),$=new Blob([Q]).stream().pipeThrough(new DecompressionStream("gzip")),W=new Response($).arrayBuffer().then((G)=>new IK().parseAsync(G,""));this.face=new zK({assets:J});let[Z]=await Promise.all([W,this.face.ready]);this.model=Z.scene,this.rig.add(this.model);let K={};this.model.traverse((G)=>{if(G.isBone)K[G.name]=G;if(G.isSkinnedMesh)G.frustumCulled=!1,G.skeleton.pose(),G.castShadow=!0,G.material.color.multiply(new I0(0.88,0.96,1.11))}),this.model.updateMatrixWorld(!0);let H=new B9().setFromObject(this.model),Y=H.getCenter(new j),X=2/(H.max.y-H.min.y);this.rig.scale.setScalar(X),this.rig.position.set(-Y.x*X,-H.min.y*X,-Y.z*X),this.model.updateWorldMatrix(!0,!0),this.mixer=new y$(this.model),this.clips=new Map(Z.animations.map((G)=>[G.name.replace(/^Desktop_/,""),G]));let U=this.clips.get("CalmIdle");for(let[G,N]of Object.entries(L5.pose)){let E=U.tracks.find((F)=>F.name===G+".quaternion");if(E)for(let F=0;F<E.values.length;F+=4)E.values.set(N,F)}await R5.call(this),this.fingers=Object.values(K).filter((G)=>/^(thumb|index|middle|ring|pinky)_/.test(G.name)).map((G)=>[G,G.quaternion.clone()]),this.bones=K,this.arms=["upperarm_l","upperarm_r","lowerarm_l","lowerarm_r"].map((G)=>({bone:K[G],base:K[G].quaternion.clone()})),this.neck=K.neck_01,this.spine=K.spine_03,this.headBase=this.head.quaternion.clone(),this.spineBase=this.spine.quaternion.clone(),this.ready=!0,this.play("CalmIdle")}play(J){if(!this.ready||this.active===J)return;let Q=this.mixer.clipAction(this.clips.get(J)).reset().setEffectiveWeight(1).play();if(this.action){let $=J==="Walking"||J==="Running"?0.133:0.234;this.action.fadeOut($),Q.fadeIn($)}this.action=Q,this.active=J}say(J="warm",Q=3,$=!0){if(!this.ready)return;this.talkUntil=$?this.clock+Q:0,this.face.express(J,this.clock,Q),this.nod=this.clock}step(J,Q,$,W){if(!this.ready)return;this.clock+=J;let Z=this.clock,K=this.talkUntil>Z,H=Q==="run"?"Running":Q==="jump"?"Arm_Stretch":Q==="kneel"?"Floor_Kneel":Q==="sit"?K?"Sitting_Talking":"Sitting_Idle":Q==="walk"?"Walking":Q==="watch"?"Look_Around":Z-this.nod<1.6&&Q!=="talk"?"Agree_Gesture":Q==="talk"?"CalmIdle":"CalmIdle";this.play(H),this.arms.forEach((G)=>G.bone.quaternion.copy(G.base)),this.head.quaternion.copy(this.headBase),this.spine.quaternion.copy(this.spineBase);let Y=Q==="walk"?s$((this.stride||1.56)/1.56,0.075,1.8):Q==="run"?s$(this.stride/3.45,0.75,1.32):Q==="jump"?0.74:1;this.action.setEffectiveTimeScale(Y),this.mixer.update(J),this.arms.forEach((G)=>G.base.copy(G.bone.quaternion)),this.headBase.copy(this.head.quaternion),this.spineBase.copy(this.spine.quaternion);for(let[G,N]of this.fingers)G.quaternion.copy(N);this.look.lerp(new h0(s$($,-1,1),s$(W,-1,1)),1-Math.exp(-J*5));let{x:X,y:U}=this.look;if(this.head.quaternion.multiply(new I8().setFromEuler(new K9(U*0.14,X*(this.glance?0.79:0.25),Math.sin(Z*1.1)*0.025))),this.spine.quaternion.multiply(new I8().setFromEuler(new K9(0.012*Math.sin(1.7*Z)+0.68*(this.bend||0),0,0))),this.reach){let{target:G,side:N,weight:E}=this.reach,F=this.bones;if(this.root.updateWorldMatrix(!0,!0),this.reach.beat)F.thumb_01_r?.rotateZ(0.47*this.reach.beat);if(!this.reach.open){for(let[q]of this.fingers)if(/^(index|middle|ring|pinky)_0[123]_r$/.test(q.name))q.rotateX(q.name.includes("_02_")?0.99:0.604)}if(n$(F["upperarm_"+N],F["lowerarm_"+N],F["hand_"+N],G,this.reach.pole||new j(N==="r"?-0.3:0.3,-1,0),E),this.reach.open){let{hand_r:q,middle_01_r:M}=F,O=q.getWorldPosition(new j).add(new j(0.01,-0.012,0.131).applyQuaternion(this.root.getWorldQuaternion(new I8)));AJ(q,M,O,0.807*E)}}if(this.point){let{target:G,weight:N}=this.point,E=this.bones;this.root.updateWorldMatrix(!0,!0),n$(E.upperarm_l,E.lowerarm_l,E.hand_l,G,new j(0.18,-1,0),N);let F=E.hand_l.getWorldPosition(new j).add(G.clone().sub(E.upperarm_l.getWorldPosition(new j)).normalize().multiplyScalar(0.16));AJ(E.hand_l,E.index_01_l,F,N*0.8);for(let[q]of this.fingers)if(this.point.cover&&/^(index|middle|ring|pinky)_0[123]_l$/.test(q.name))q.rotateX(-0.52*N);else if(/^(middle|ring|pinky)_0[123]_l$/.test(q.name))q.rotateX(-0.67*N)}if(Q==="sit"){let G=this.bones;this.root.updateWorldMatrix(!0,!0);for(let N of["r","l"]){let E=N==="r"?-1:1,F=this.root.localToWorld(new j(E*0.146,0.642,0.247));n$(G["upperarm_"+N],G["lowerarm_"+N],G["hand_"+N],F,new j(E*0.43,-1,-0.28).applyQuaternion(this.root.getWorldQuaternion(new I8)),0.985);let q=this.root.localToWorld(new j(E*0.092,0.633,0.374));AJ(G["hand_"+N],G["middle_01_"+N],q,0.881)}}if(Z-(this.faceTime||-1)>0.041666666666666664)this.face.step({time:Z,pointer:[X,U],force:K?{name:"speech",start:this.nod,duration:this.talkUntil-this.nod,mouth:this.articulation}:null}),this.faceTexture.needsUpdate=!0,this.faceTime=Z}}var i$=9;function M5(){let J=Array.from({length:i$},()=>new q8(0,0,0,-12)),Q=Array.from({length:i$},()=>new h0(1,1)),$=N6(256,256,(H,Y,X)=>{let U=H.createImageData(Y,X);for(let G=0;G<U.data.length;G+=4){let N=J0()*255;U.data.set([N,N,N,255],G)}H.putImageData(U,0,0)});$.colorSpace=T6,$.wrapS=$.wrapT=x9;let W={sources:{value:J},shape:{value:Q},clock:{value:0},overture:{value:1},grain:{value:$},danger:{value:0},setting:{value:0},power:{value:1},finish:{value:0}},Z=(H,Y=0,X=null)=>new r8({uniforms:{...W,base:{value:new I0(H)},art:{value:X}},defines:{TYPE:Y,COUNT:i$,...X?{ART:1}:{}},vertexShader:`
    varying vec3 P,N;
    varying vec2 st;
    void main(){
      vec4 pos=vec4(position,1.);
      vec3 n=normal;
      #ifdef USE_INSTANCING
        pos=instanceMatrix*pos;
        n=mat3(instanceMatrix)*n;
      #endif
      vec4 w=modelMatrix*pos;
      P=w.xyz;N=normalize(mat3(modelMatrix)*n);st=uv;
      gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:`
      uniform vec3 base;
      uniform float clock,overture,finish,danger,setting,power;
      uniform vec4 sources[COUNT];
      uniform vec2 shape[COUNT];
      uniform sampler2D grain,art;
      varying vec3 P,N;
      varying vec2 st;
      float sq(float f){return f*f;}
      float sat(float x){return clamp(x,0.,1.);}
      float light(vec3 p){return 1./(1.+dot(p,p));}
      void main(){
        vec3 n=normalize(N), eye=cameraPosition-P;
        float z=length(eye);
        vec3 view=normalize(eye);
        float rim=pow(1.-abs(dot(n,view)),2.);
        float flash=0.,trail=0.;
        for(int i=0;i<COUNT;i++){
          vec4 src=sources[i];
          if(src.w<0.)continue;
          float d=distance(P,src.xyz);
          float extent=shape[i].x;
          float t=src.w-d/(extent>16.?21.:9.);
          float f=(1.-smoothstep(extent*.54,extent,d))*smoothstep(-.036,.016,t);
          flash=max(flash,f*(1.-smoothstep(.0,.132,t)));
          trail=max(trail,f*(1.-smoothstep(.05,shape[i].y,t)));
        }
        vec3 pigment=base;
        #ifdef ART
        pigment*=texture2D(art,st).rgb;
        #endif
        vec2 xy=(P.xy+P.zy*vec2(.73,.3)+P.xz*.19);
        float noise=texture2D(grain,xy*.93).r;
        float patina=texture2D(grain,xy*.075).r;
        pigment*=.66+.48*noise+.23*patina;
        float sideZ=mod(P.z+13.5,4.5)-2.25;
        vec3 wall=vec3(abs(P.x)-9.69,P.y-2.24,sideZ);
        float gold=light(wall*2.3)*1.21+light(vec3(abs(P.x)-1.48,P.y-.83,sideZ)*2.7)*.23;
        float door=light((P-vec3(8.86,2.7,-11.2))*1.04)*1.79;
        float front=light(vec3(P.x,P.y-4.,P.z+13.)*.28);
        float lamps=gold+door+1.6*light((P-vec3(1.47,1.55,14.4))*2.1);
        float near=light(eye*.76);
        float key=max(0.,dot(n,normalize(vec3(.61,.71,.39))));
        float sky=.09+.91*key;
        vec3 ice=vec3(.34,.71,1.);
        vec3 fire=vec3(1.,.51,.19);
        vec3 intensity=(.011+.22*overture+.27*near)*ice*sky+vec3(.008,.006,.012);
        intensity+=fire*(lamps+.042*overture+finish)*(.28+.7*key);
        intensity+=ice*(.22*front+trail*.97)*(.17+sky);
        if(setting>1.5){
          vec3 ruby=vec3(1.,.049,.011);
          float lamp=light(vec3(abs(P.x)-(setting<2.5?5.4:setting<3.5?6.7:7.6),P.y-2.5,mod(P.z+(setting<2.5?15.:setting<3.5?16.5:10.6)+2.25,4.5)-2.25)*1.6);
          float amber=light(vec3(abs(P.x)-3.23,P.y-1.6,P.z+10.2)*.94);
          intensity+=ruby*(danger*(.55+sky)+.058*near)+fire*(lamp*1.72+(setting>3.5?amber*1.6:0.));
          intensity+=ice*.11*sky;
        }
        vec3 col=pigment*intensity;
        float spark=pow(max(0.,dot(reflect(-view,n),normalize(vec3(.42,.85,-.35)))),19.);
        col+=ice*(flash*(.064+.36*rim)+trail*(rim*.067+spark*.18));
        #if TYPE==1
          // tarnished brass
          col+=fire*(.009+lamps*.18+overture*.065+trail*.164)*(.05+rim+key+spark*4.)*(.46+.87*noise);
        #elif TYPE==2
          // wax, with dark eye sockets
          col+=vec3(.67,.84,.83)*(.003+trail*.27+flash*.26+overture*.085)*(.11+key);
        #elif TYPE==3
          col=base*(.86+.12*sin(clock*4.3+P.x*16.)+.08*noise);
        #elif TYPE==4
          // brushed floor and reflected sconces
          float glint=pow(max(0.,1.-abs(view.x+(P.x-8.86)*.07)),14.);
          col+=vec3(1.,.48,.21)*glint*rim*.22*(.2+.8*noise);
          col+=ice*rim*(.05+.19*trail)*(.38+patina);
        #elif TYPE==5
          col+=pigment*(.4+near*2.);
        #elif TYPE==6
          col*=.018;
        #endif
        // In silence only the sources of light and a sliver of amber at the door survive.
        float reveal=max(overture*.87,max(trail,flash));
        float low=near*.17+door*.15+finish+min(.3,gold*.08);
        #if TYPE==3
          col*=.16+.84*reveal;
        #elif TYPE==5
          col*=.59+.42*reveal;
        #else
          col*=.037+reveal+low;
        #endif
        col+=vec3(.07,.24,.31)*flash*(.38+rim);
        if(setting>1.5){
          float beam=exp(-abs(P.x)*.51)*smoothstep(2.,21.,z);
          col+=vec3(.048,.116,.14)*beam*(.23+overture+trail*.27);
          col+=vec3(.19,.012,.002)*danger*(.19+rim);
          #if TYPE==4
          col+=vec3(.08,.14,.18)*rim*(.34+noise*.36)*exp(-abs(P.x)*.73);
          #endif
        }
        float haze=(1.-exp(-.034*z))*(.09+.65*overture+.46*trail);
        col=mix(col,vec3(.016,.039,.066),haze);
        float shafts=pow(max(0.,1.-abs(P.x+.35*P.y)/5.),4.)*smoothstep(3.,16.,z);
        col+=vec3(.015,.048,.077)*shafts*(.09+.61*reveal);
        if(setting>1.5)col*=power;
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`});function K(H,Y=!1){W.clock.value=H.time;let X=H.tail,U=X?H.time-X.jolt:40,G=Math.max(0,1-U/0.38)**2,N=0.5+0.5*Math.sin(2.77*H.time+0.93*Math.sin(H.time*3.1)),E=H.time-(X?.dark??-1);W.power.value=X?(0.73+0.27*N)*(1-0.9*Math.exp(-((E-0.18)**2)/0.015))*(1-0.51*Math.exp(-((U-0.54)**2)/0.027)):1,W.setting.value=Math.min(4,H.act),W.danger.value=X?Math.min(1,G+0.13*H.threat+(H.lost?0.8:0)):0,W.overture.value=Y?1:X?(H.act>=4?0.31:0.156)+0.096*N+G*0.44:0,W.finish.value=H.ended?0.32:X?0.038:0;let F=H.waves.filter((q)=>H.time-q.at<q.life+Math.min(q.max/9,1.55)).sort((q,M)=>M.max-q.max||M.at-q.at);for(let q=0;q<i$;q++){let M=F[q],O=J[q];if(M)O.set(M.p.x,M.p.y,M.p.z,H.time-M.at),Q[q].set(M.max,M.life);else O.w=-1}}return{mat:Z,update:K,uniforms:W}}function o$(J,Q){let $=new V8,W=[];for(let K=0;K<5700;K++)W.push(J0()*20-10,J0()*12,J0()*30-13);$.setAttribute("position",new Z8(W,3));let Z=new r8({uniforms:Q.uniforms,depthWrite:!1,transparent:!0,blending:B7,vertexShader:`uniform float clock; varying float lum;
      void main(){
        vec3 p=position;
        p.y=mod(p.y+12.-clock*.063,12.);
        p.x+=.32*sin(p.z+clock*.31+p.y);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(12./-mv.z,1.,4.);
        lum=.13+.33*pow(abs(sin(clock*.71+p.z+p.x*4.)),6.);
      }`,fragmentShader:`varying float lum;
      void main(){gl_FragColor=vec4(.9,.77,.53,lum*(1.-smoothstep(.19,.5,length(gl_PointCoord-.5))));}`});J.add(new qJ($,Z))}function V5(){return N6(512,704,(J,Q,$)=>{J.fillStyle="#f8deb1",J.fillRect(0,0,Q,$),J.strokeStyle=J.fillStyle="#48202a",J.textAlign="center";for(let Z of[13,20,34])J.lineWidth=Z===20?4:1,J.strokeRect(Z,Z,Q-2*Z,$-2*Z);J.font="23px Georgia",J.fillText("O P E R A     •     X C I I",256,85),J.font="italic 53px Georgia",J.fillText("The Last Act",256,155);for(let Z of[0,5,14])J.beginPath(),J.ellipse(256,364,118+Z,158+Z,0,0,Math.PI*2),J.stroke();let W=new Path2D("M163 471 Q210 450 211 398 Q156 351 176 305 Q168 254 234 242 Q310 223 318 303 L326 325 L323 339 L341 365 L326 369 L324 381 L316 386 L324 391 Q326 415 292 405 Q275 442 330 479 Q243 551 163 471");J.fill(W);for(let Z=0;Z<13;Z++)J.beginPath(),J.arc(194+Math.cos(Z)*20,310+Z*9,13+Z%4*3,0,7),J.fill();J.fillStyle="#f8deb1";for(let Z=0;Z<14;Z++)J.beginPath(),J.arc(220+2*Z,349+Z*4,2.4,0,7),J.fill();for(let Z of[-1,1]){J.save(),J.translate(256,378),J.scale(Z,1),J.lineWidth=3,J.beginPath(),J.moveTo(20,177),J.quadraticCurveTo(180,142,158,-104),J.stroke(),J.fillStyle="#582631";for(let K=0;K<10;K++)J.beginPath(),J.ellipse(89+79*Math.sin(K*0.22),151-K*25,6,17,0.6+K*0.05,0,7),J.fill();J.restore()}J.fillStyle="#48202a",J.font="35px Georgia",J.fillText("A U R E L I A",256,611),J.font="18px Georgia",J.fillText("ONE NIGHT ONLY",256,653);for(let Z=0;Z<42000;Z++)J.fillStyle="rgba(50,22,10,"+J0()*0.16+")",J.fillRect(J0()*Q,J0()*$,2.3,1.3)})}function D5(){let J=N6(512,512,(Q,$,W)=>{Q.fillStyle="#66132a",Q.fillRect(0,0,$,W),Q.strokeStyle="#c08751";for(let Z of[10,14,24,57,62,450,455,488,498,502])Q.lineWidth=Z===14||Z===498?4:1.5,Q.beginPath(),Q.moveTo(Z,0),Q.lineTo(Z,512),Q.stroke();for(let Z of[40,472])for(let K=0;K<512;K+=32)Q.save(),Q.translate(Z,K+16),Q.rotate(Math.PI/4),Q.strokeRect(-8,-8,16,16),Q.restore();Q.translate(256,256),Q.strokeStyle="#ab4d40",Q.lineWidth=2;for(let Z=0;Z<12;Z++)Q.rotate(Math.PI/6),Q.beginPath(),Q.ellipse(0,68,31,80,0,0,Math.PI*2),Q.stroke(),Q.strokeRect(-68,-68,136,136)});return J.wrapT=x9,J.repeat.y=11,J}function B5(){return N6(640,128,(J,Q,$)=>{J.fillStyle="#31161a",J.fillRect(0,0,Q,$),J.strokeStyle=J.fillStyle="#ffe2a0",J.strokeRect(4,4,Q-8,$-8),J.strokeRect(10,10,Q-20,$-20),J.textAlign="center",J.font="42px Georgia",J.fillText("B A C K S T A G E",320,79)})}function IQ(J=32,Q=28){let $=new a8(1,J,Q),W=$.attributes.position;for(let Z=0;Z<W.count;Z++){let K=W.getX(Z),H=W.getY(Z),Y=W.getZ(Z),X=(U,G,N,E)=>Math.exp(-(((Math.abs(K)-U)/N)**2+((H-G)/E)**2));if(Y>0)Y+=Y*(0.38*X(0,-0.08,0.136,0.3)-0.28*X(0.36,0.14,0.27,0.15)+0.09*X(0.4,0.34,0.36,0.15)+0.08*X(0.42,-0.22,0.27,0.2));W.setXYZ(Z,K*(0.92+0.19*H),H,Y*0.83)}return $.computeVertexNormals(),$}function q6(J,Q,$){let W=new o8(1,1,$*12,32),Z=W.attributes.position;for(let K=0;K<Z.count;K++){let H=Z.getX(K)+0.5,Y=0.5-Z.getY(K),X=H*$*2*Math.PI;Z.setXYZ(K,(H-0.5)*J*(0.87+0.13*Y)+0.18*Math.sin(Y*5+H*3),-Q*Y+0.13*Math.cos(X)*Y**5,(0.19+0.07*Y)*Math.sin(X+Y*0.8)+0.059*Math.cos(2*X)+0.14*Math.sin(Y*5+H*4))}return W.computeVertexNormals(),W}var C5=2*m0,TK=(J,Q,$,W,Z,K,H)=>X8(J,new o8(K,H),Q,$,W,Z),tF=IQ(),eF=IQ(15,13);function v9(J,Q,$,W,Z,K){let H=B0(J,$,W,Z);X8(H,K<0.2?eF:tF,Q.wax);for(let Y of[-1,1]){let X=X8(H,new a8(1,10,7),Q.void,Y*0.332,0.12,0.65);X.scale.set(0.217,0.086,0.092),X.rotation.z=Y*0.25,n0(H,Q.void,[Y*0.33,0.1,0.737],[Y*0.367,-0.33,0.751],0.016,4),n0(H,Q.gold,[Y*0.25,0.55,0.69],[Y*0.48,0.86,0.27],0.012,5)}return X8(H,new a8(1,10,7),Q.void,0,-0.474,0.735).scale.set(0.073,0.22,0.07),H.scale.set(K*0.66,K*1.08,K*0.78),H}function AK(J,Q,$){P8(Q);for(let W of Q.children){if(!W.isMesh)continue;let Z=new w6(W.geometry,W.material,$.length);$.forEach((K,H)=>Z.setMatrixAt(H,K)),Z.computeBoundingSphere(),J.add(Z)}}function Jq(J,Q){let $=B0(),W=B0(),Z=B0(),K=[],H=[],Y=[],X=[];$0($,Q.wood,0,0.61,0.236,0.69,0.97,0.133,0.05).rotation.x=0.12,$0($,Q.velvet,0,0.74,0.177,0.64,0.78,0.168,0.068).rotation.x=0.12,$0($,Q.velvet,0,0.439,-0.096,0.654,0.122,0.535,0.049),$0($,Q.gold,0,1.05,0.317,0.23,0.043,0.03);for(let E of[-1,1])$0($,Q.wood,E*0.338,0.33,-0.04,0.082,0.64,0.491),$0($,Q.gold,E*0.338,0.635,-0.024,0.09,0.037,0.64),$0($,Q.velvet,E*0.338,0.68,-0.024,0.095,0.073,0.64,0.026),C0($,Q.gold,E*0.338,0.57,-0.314,0.054,0.21,"y",0.035,9);C0(W,Q.coat,0,0.826,-0.074,0.243,0.74,"y",0.191,10),X8(W,new a8(1,11,7),Q.coat,0,1.078,-0.084).scale.set(0.296,0.149,0.17),C0(W,Q.coat,0,1.22,-0.076,0.105,0.2),v9(Z,Q,0,0,0,0.177);let U=new N8;for(let[E,F]of l$)for(let q=0;q<F;q++){let M=E+1.23*q;for(let O of[-1,1])for(let R=0;R<8;R++){let V=O*(1.88+R*0.765);if(U.position.set(V,0,M),U.rotation.set(0,0,0),U.updateMatrix(),K.push(U.matrix.clone()),J0()<0.24||R===0&&q===F-1)continue;H.push(U.matrix.clone()),U.position.set(V,1.346+J0()*0.085,M-0.08),U.rotation.set(0.05,Math.atan2(-V,15.7-M),J0()*0.39-0.19),U.updateMatrix(),Y.push(U.matrix.clone()),X.push({x:V,z:M,tilt:U.rotation.z,y:U.position.y})}}AK(J,$,K),AK(J,W,H);let G=B0(J);AK(G,Z,Y);let N=-1;return(E)=>{let F=E.lastClap;if(F===N)return;N=F;let q=E.waves.findLast((M)=>M.max===46)?.p||E0(0,0,15.7);X.forEach(({x:M,y:O,z:R,tilt:V},I)=>{U.position.set(M,O,R-0.08),U.rotation.set(0,Math.atan2(q.x-M,q.z-R),V),U.updateMatrix();for(let B of G.children)B.setMatrixAt(I,U.matrix)});for(let M of G.children)M.instanceMatrix.needsUpdate=!0}}function O6(J,Q,$,W,Z,K,H){let Y=B0(J,$,W,Z);if(H)C0(Y,Q.glass,0,0,-0.15,K,0.08,"z",K,72),C0(Y,Q.moon,0,0,-0.07,K*0.53,0.04,"z",K*0.53,64);for(let X of[0.18,0.52,0.57,0.97,1,1.05])U8(Y,Q.gold,0,0,0,K*X,0.024*K);for(let X=0;X<16;X++){let U=B0(Y);U.rotation.z=X*m0/8,n0(U,Q.gold,[0,0.15*K,0.01],[0,K,0.01],K*0.009),U8(U,Q.gold,0,0.77*K,0.04,K*0.139,K*0.009).scale.y=1.42,G8(U,Q.candle,0,K,0.12,0.038*K);let G=U8(U,Q.gold,0,0.354*K,0.064,K*0.059,K*0.008);G.scale.y=3.1}}function j7(J,Q,$,W,Z,K=1){let H=B0(J,$,W,Z);H.scale.setScalar(K),C0(H,Q.gold,0,-0.22,0,0.075,0.41,"y",0.028,10),C0(H,Q.gold,0,-0.1,0,0.073,0.136,"y",0.205),G8(H,Q.candle,0,0.119,0,0.091,0.215,0.091),g8(H,0,0.112,0.13,1.8,16750137,0.66)}function _5(J,Q,$,W,Z,K){let H=B0(J,$,W,Z);C0(H,Q.gold,0,4,0,0.025,8);for(let Y of[1,0.64]){let X=Y===1?0:0.97;U8(H,Q.gold,0,X,0,K*Y,0.058,"y"),U8(H,Q.gold,0,X-0.12,0,K*Y,0.02,"y");for(let U=0;U<24;U++){let G=U*C5/24,N=K*Y*D0(G),E=K*Y*H8(G);if(U%4===0)n0(H,Q.gold,[N,X,E],[0,2.4,0],0.022);let F=0.22+0.36*(0.5+0.5*H8(G*6));if(C0(H,Q.gold,N,X-F/2,E,0.009,F,"y",0.009,5),G8(H,Q.moon,N,X-F,E,0.032,0.075,0.032),U%2===0)C0(H,Q.gold,N,X+0.135,E,0.046,0.33),G8(H,Q.candle,N,X+0.36,E,0.047,0.124,0.047),g8(H,N,X+0.34,E,0.84,16750406,0.53)}}G8(H,Q.gold,0,0.4,0,0.19,0.61,0.19),g8(H,0,0.4,0,7,16751444,0.21)}function Qq(J,Q){for(let W=0;W<90;W++){let Z=16.95-W*0.33;$0(J,Q.floor,0,-0.068,Z,21,0.13,0.324)}for(let W of[-9,-1.23,1.23,9])$0(J,Q.gold,W,0.002,2.5,0.018,0.009,29);TK(J,Q.runner,0,0.009,2.5,2.29,29).rotation.x=-m0/2,$0(J,Q.wall,0,15,2,22,0.34,31);for(let W of[-1,1])$0(J,Q.wall,W*6.28,7,17,9.44,15,0.4);$0(J,Q.wall,0,9.4,17,3.14,11,0.4);let $=B0(J,0,8.36,16.76);$.rotation.y=Math.PI,O6($,Q,0,0,0,3.8,!0);for(let W=0;W<7;W++){let Z=W*4.5-11.25,K=U8(J,Q.gold,0,6.65,Z,10.36,0.097,"z",m0);K.scale.y=0.8,U8(J,Q.wood,0,6.54,Z,10.45,0.31,"z",m0).scale.y=0.82}for(let W of[-1,1]){let Z=B0(J,W*10.56,0,2);Z.rotation.y=-W*m0/2,$0(Z,Q.wall,0,7,-0.195,30,15,0.31);for(let K of[0.17,0.33,3.51,3.93,7.99,8.35,12.58])$0(Z,Q.gold,0,K,0.08,30,0.08,0.28);for(let K=0;K<7;K++){let H=4.5*K-11.25,Y=W*(H-2),X=B0(Z,Y,0,0);for(let U of[0,4.35,8.65]){let G=B0(X,-2.16,U,0);C0(G,Q.wall,0,1.8,0.12,0.33,3.66,"y",0.271);for(let[N,E]of[[0.23,0.46],[0.36,0.395],[3.32,0.37],[3.5,0.465]])C0(G,Q.gold,0,N,0.12,E,0.103);for(let N=-2;N<=2;N++)C0(G,Q.gold,N*0.094,1.83,0.384-N*N*0.012,0.012,2.97,"y",0.012,6);U8(X,Q.gold,0,U+1.97,0.2,1.72,0.049,"z",m0);for(let N of[-1,1])$0(X,Q.gold,1.72*N,U+1,0.2,0.035,2,0.045);if(U>0){$0(X,Q.void,0,U+1.24,0.05,3.4,2.4,0.11),C0(X,Q.void,0,U+1.96,0.07,1.71,0.14,"z");for(let N of[-1,1])X8(X,q6(0.69,2.8,3),Q.velvet,1.42*N,U+2.68,0.22);$0(X,Q.velvet,0,U+0.24,0.42,3.93,1.16,0.83);for(let N of[-0.25,0.78,0.91])$0(X,Q.gold,0,U+N,0.84,3.98,0.058,0.094);for(let N=-3;N<=3;N++)$0(X,Q.gold,N*0.51,U+0.28,0.839,0.39,0.39,0.03).rotation.z=m0*0.25}else $0(X,Q.wood,0,1.61,0.062,2.98,3.05,0.14),O6(X,Q,0,1.8,0.18,0.79,!1),j7(X,Q,0,2.23,0.84)}}for(let[K,H]of l$){let Y=K+1.23*(H-1)+0.406;for(let X of[1.54,7.5])C0(J,Q.gold,W*X,0.57,Y,0.037,1.12),G8(J,Q.candle,W*X,1.1,Y,0.059),g8(J,W*X,1.1,Y,0.68,16748850,0.68);n0(J,Q.gold,[W*1.54,1.04,Y],[W*7.5,1.04,Y],0.038)}}_5(J,Q,0,6.26,1,1.7),_5(J,Q,0,7.12,11,1.24)}function $q(J,Q){$0(J,Q.wall,-1.44,0.48,-15.58,18.55,0.97,7.15),$0(J,Q.wall,-1.44,7,-19,18.55,17,0.32),$0(J,Q.wall,-1.44,14.4,-12.86,19,3.8,0.31),$0(J,Q.wall,-9.25,6.6,-12.54,3.8,13.4,0.28),X8(J,q6(17,14.4,24),Q.velvet,-1.34,15,-18.48);for(let W of[0.14,0.27,0.87,1.01])$0(J,Q.gold,-1.48,W,-11.99,18.6,0.049,0.12);for(let W=-9;W<=9;W++)G8(J,Q.candle,W*0.752,0.99,-11.96,0.058),g8(J,W*0.752,1.03,-11.83,0.89,16745268,0.58);O6(J,Q,0,5.63,-17.55,3.87,!0),g8(J,0,5.7,-16.97,13,6870271,0.36);let $=v9(J,Q,0,5.54,-16.22,1.51);$.rotation.z=-0.143;for(let W of[-1,1]){X8(J,q6(4.19,12.09,9),Q.velvet,W*5.47,13,-13.1);for(let Z of[6.82,7.08,7.56]){C0(J,Q.gold,W*Z,4.76,-12.37,0.13,9.52);for(let K of[1,1.39,8,8.22])C0(J,Q.gold,W*Z,K,-12.37,0.21,0.115)}for(let Z=0;Z<3;Z++)U8(J,Q.gold,W*5.36,5.25+Z*0.09,-12.62,1.91,0.039,"z",m0).rotation.z=m0}for(let W of[6.82,7.1,7.58])U8(J,Q.gold,0,8.35,-12.37,W,0.081,"z",m0).scale.y=0.77;for(let W=-3;W<=3;W++){let Z=W*2.08,K=11.76-0.26*Math.abs(W)**2;X8(J,q6(2.8,2.08,5),Q.velvet,Z,K+1,-12.41),U8(J,Q.gold,Z,K+1,-12.05,1.69,0.06,"z",m0).rotation.z=m0}for(let W=0;W<7;W++)$0(J,Q.gold,-2.63,1.16+W*0.043,-14.5,0.73-W*0.08,0.05,0.73-W*0.08);C0(J,Q.gold,-2.63,2.04,-14.5,0.025,1.54),G8(J,Q.gold,-2.63,2.86,-14.5,0.091,0.17,0.086)}function Wq(J,Q,$){let W=T7;for(let K of[-1,1]){$0(Q,$.wall,W+K*1.34,6.5,-12.25,0.62,13,0.4);for(let H of[1.03,1.15])$0(Q,$.gold,W+H*K,1.62,-11.92,0.072,3.31,0.22);j7(Q,$,W+K*1.21,2.12,-11.68,0.94),$0(Q,$.wall,W+K*1.16,2,-15.4,0.18,4,6.9);for(let H of[0.19,1.13,3.74])$0(Q,$.gold,W+K*1.046,H,-15.4,0.05,0.035,6.9);for(let H=0;H<5;H++)$0(Q,$.wood,W+K*1.069,2,-12.72-H*1.31,0.058,3.8,1.28)}$0(Q,$.wall,W,8.8,-12.32,3.33,10.94,0.53),$0(Q,$.wall,W,2,-18.83,2.6,4,0.13),X8(Q,q6(2.64,4,8),$.velvet,W,4,-18.48),O6(Q,$,W,2.03,-17.98,0.65,!1),g8(Q,W,2.16,-17.84,2.78,16750137,0.28),$0(Q,$.floor,W,-0.092,-15.47,2.74,0.178,7),$0(Q,$.wall,W,4,-15.47,2.74,0.15,7),$0(Q,$.gold,W,3.3,-11.91,2.47,0.085,0.19),TK(Q,$.letters,W,3.55,-11.9,1.92,0.384),O6(Q,$,W,5.08,-11.91,1.024,!1);for(let K of[-14.45,-17.1])j7(Q,$,W,3.1,K,0.74),g8(Q,W,3,K,3.43,16758649,0.29);for(let K of[-14.58,-14.98])$0(Q,$.candle,W-1.026,1.43,K,0.049,0.41,0.026);$0(Q,$.candle,W-1.02,1.37,-14.78,0.049,0.029,0.74);let Z=B0(J,W+1,0,-12.12);$0(Z,$.wood,-1,1.63,0,2,3.27,0.16);for(let K of[-1,1]){for(let H of[0.03,0.16,1.84,1.97])$0(Z,$.gold,-H,1.6,K*0.107,0.036,3.18,0.047);for(let H of[0.18,0.88,2.92,3.09])$0(Z,$.gold,-1,H,K*0.105,1.69,0.036,0.047);O6(Z,$,-1,2.16,K*0.111,0.62,!1),$0(Z,$.gold,-0.28,1.43,K*0.144,0.13,0.83,0.116)}return P8(Z),C0(Z,$.gold,-1.62,1.32,0.19,0.107,0.19,"z"),G8(Z,$.gold,-1.62,1.32,0.33,0.111),{leaf:Z}}function Zq(J,Q){let $=B0(J,1.435,0,14.39);$.rotation.y=-0.63,C0($,Q.gold,0,0.59,0,0.039,1.18),C0($,Q.gold,0,0.085,0,0.31,0.16,"y",0.14);let W=B0($,0,1.175,0);W.rotation.x=-0.83,$0(W,Q.wood,0,0,0,0.83,0.77,0.081,0.034),TK(W,Q.bill,0,0,0.045,0.505,0.696).rotation.z=-0.08,$0(W,Q.gold,0,-0.372,0.043,0.8,0.034,0.064),j7($,Q,0.385,1.57,-0.24,0.59)}function PQ(J,Q){let $=B0(J),W=B0($),Z=B0(W,0,2.79,0.187);v9(Z,Q,0,0,0.015,0.327),U8(Z,Q.gold,0,0.08,-0.103,0.43,0.014);for(let X=-6;X<=6;X++){let U=X*0.235;n0(Z,Q.gold,[0.316*D0(U),0.08+0.31*H8(U),-0.107],[0.48*D0(U),0.08+0.48*H8(U),-0.107],0.007)}let K=new z7(1,1,1,72,16,!0),H=K.attributes.position;for(let X=0;X<H.count;X++){let U=H.getY(X)+0.5,G=H.getX(X),N=H.getZ(X),E=Math.atan2(G,N),F=0.153+0.446*(1-U)**3+0.16*U**10+0.037*Math.sin(E*17);H.setXYZ(X,G*F,0.02+U*2.36,N*F*0.77-(1-U)**7*0.315)}K.computeVertexNormals(),X8(W,K,Q.coat),G8(W,Q.coat,0,2.26,0,0.438,0.205,0.226),C0(W,Q.coat,0,2.49,0,0.156,0.52);for(let X=0;X<32;X++){let U=X*C5/32;if(n0(W,Q.coat,[0.34*D0(U),2.21,0.17*H8(U)],[0.25*D0(U),2.44+0.08*D0(X*3),0.18*H8(U)],0.038,6),X%3===0)n0(W,Q.gold,[0.3*D0(U),2.27,0.164*H8(U)],[0.24*D0(U),2.42,0.19*H8(U)],0.006,5)}let Y=[];for(let X of[-1,1]){let U=B0(W,X*0.368,2.25,0);Y.push(U),n0(U,Q.coat,[0,0,0],[X*0.12,-0.82,-0.07],0.086),n0(U,Q.coat,[X*0.12,-0.82,-0.07],[X*0.156,-1.53,0.039],0.064),G8(U,Q.wax,X*0.156,-1.56,0.058,0.061,0.118,0.043);for(let G=-2;G<3;G++)n0(U,Q.wax,[X*0.156+G*0.019,-1.59,0.058],[X*0.16+G*0.032,-1.84+Math.abs(G)*0.041,0.09],0.011)}return P8(Z),Y.forEach((X)=>P8(X)),(X,U)=>{let{m:G,p:N}=X;$.visible=!U&&!X.ended&&!!G.target,$.position.copy(G.p),$.rotation.y=G.yaw;let E=G.walk*m0/0.92;W.position.z=X.lost?0.18*W0(0,0.52,X.time-X.caught):0,W.position.y=0.024*D0(X.time*2)+0.052*Math.abs(D0(E)),W.rotation.z=0.039*H8(E),Z.rotation.z=-0.27+0.11*D0(X.time*0.83),Z.rotation.x=0.25+0.47*W0(4,0.3,d0(G.p,N)),Z.rotation.y=k8(Math.atan2(D0(Math.atan2(N.x-G.p.x,N.z-G.p.z)-G.yaw),H8(Math.atan2(N.x-G.p.x,N.z-G.p.z)-G.yaw)),-1.52,1.52),Y.forEach((F,q)=>F.rotation.x=0.24*(q?1:-1)*D0(E)-1.21*W0(2,0.6,d0(G.p,N)))}}function I5({mat:J}){return{wood:J(8802889,0,H7(!0)),wall:J(3555418),gold:J(16759648,1),velvet:J(11933496),wax:J(15590345,2),coat:J(1052709),void:J(328458,6),glass:J(2982293,3),moon:J(11398639,3),candle:J(16764531,3),floor:J(8484225,4,H7(!0)),runner:J(16777215,0,D5()),bill:J(16772540,5,V5()),letters:J(16767619,5,B5())}}function P5(J,Q,$){let W=B0(J);Qq(W,$),$q(W,$);let Z=B0(J);Zq(Z,$),$0(Z,$.wood,0,1.98,17,3.14,4,0.32),P8(Z);for(let X=0;X<7;X++)$0(W,$.wood,0,(7-X)*0.071,-11.89+0.272*X,6.52,(7-X)*0.142,0.28),$0(W,$.gold,0,(7-X)*0.142,-11.765+0.272*X,6.52,0.021,0.027);let{leaf:K}=Wq(J,W,$);P8(W);let H=Jq(J,$),Y=PQ(J,$);return(X,U)=>{K.rotation.y=-1.52*W0(0,1,X.open)*(X.ended?1-W0(0.5,1.85,X.time-X.end):1),H(X),Y(X,U)}}var y9=[-1,1];function Kq(){let J=N6(768,768,(Q,$,W)=>{Q.fillStyle="#322834",Q.fillRect(0,0,$,W);for(let Z=0;Z<24;Z++)for(let K=-1;K<10;K++){let H=96*K+Z%2*48,Y=Z*32;Q.fillStyle="hsl("+(J0()*15+2)+" 24% "+(26+J0()*19)+"%)",Q.fillRect(H+1,Y+1,94,29),Q.fillStyle="#ffc9a933",Q.fillRect(H+2,Y+2,91,2),Q.fillStyle="#150e1c66",Q.fillRect(H+1,Y+26,94,4)}for(let Z=0;Z<32000;Z++)Q.fillStyle=J0()<0.52?"#68544346":"#0a010622",Q.fillRect(J0()*$,J0()*W,J0()*10,J0()*3);for(let Z=0;Z<87;Z++)Q.fillStyle="#15061725",Q.fillRect(J0()*$,0,J0()*22,J0()*W)});return J.wrapS=J.wrapT=x9,J}function Hq(J,Q,$){let{start:W,end:Z,half:K}=h6[Q],H=W+6.84,Y=Q===2?5.76:9.33;for(let X=0;X<Math.ceil((H-Z)/0.42);X++)$0(J,$.floor,0,-0.071,Z+0.42*X,K*2+1,0.14,0.417);for(let X of y9){let U=X*(K+0.52);for(let G=Z;G<H;G+=4.5){$0(J,$.brick,U,Y*0.5,G+2.25,0.44,Y,4.52),$0(J,$.wall,U-X*0.25,1.66,G,0.49,3.54,0.59);for(let E of[0.23,3.2,3.41])$0(J,$.gold,U-X*0.28,E,G,0.56,0.091,0.65);for(let E=0;E<2;E++)C0(J,$.gold,U-X*0.53,1.69,G-0.21+0.42*E,0.036,3.1);j7(J,$,U-X*0.68,2.4,G,1.15);let N=U8(J,$.gold,U-X*0.29,3.26,G+2.25,2.23,0.066,"x",m0);if(Q!==2)$0(J,$.coat,U-X*0.27,5.85,G+2.25,0.16,2.17,3.57);if(Q===4)for(let E=0;E<5;E++)$0(J,J0()<0.27?$.candle:$.glass,U-X*0.37,5.79,G+0.87+0.68*E,0.045,1.88,0.48);if(Q===2){for(let E of[3.7,3.95,4.14,0.28])C0(J,$.gold,U-X*0.36,E,G+2.25,0.082,4.5,"z");for(let E=0;E<8;E++){let F=B0(J,U-X*0.34,1.08+J0()*0.31,G+0.66+E*0.43);F.rotation.y=-X*m0/2,v9(F,$,0,0,0,0.187)}}}}if(Q!==4){$0(J,$.coat,0,Y,(Z+H)/2,K*2+1,0.2,H-Z);for(let X=Z;X<H;X+=3.2){$0(J,$.wood,0,Y-0.42,X,K*2+0.63,0.67,0.26);for(let U=0;U<6;U++)C0(J,$.gold,(U-2.5)*0.51,Y-0.83,X+1.6,0.049,3.2,"z");for(let U=0;U<7;U++){let G=(J0()-0.5)*K*1.94;n0(J,$.gold,[G,Y-0.19,X],[G+0.28,3.71+J0(),X+1],0.012,5)}}}$0(J,$.brick,0,Y*0.5,H,K*2+1,Y,0.33);for(let X of y9){$0(J,$.brick,X*(K+2.7)/2,Y*0.5,Z-0.57,K-1.82,Y,0.49);for(let U of[2.28,2.42,2.58])C0(J,$.gold,X*U,2.1,Z-0.2,0.065,4.27);j7(J,$,X*2.41,2.69,Z+0.11,1.5);for(let U=0;U<7;U++){let G=H-3.72-5.3*U,N=Q===4?Math.max(v6,G-2.67):G-2.67,E=G+2.67-N;if(E<=0)continue;$0(J,$.gold,X*2.29,0.006,N+E/2,0.021,0.01,E),$0(J,$.gold,X*2.38,0.006,N+E/2,0.011,0.01,E)}}$0(J,$.wall,0,6.1,Z-0.57,4.62,4.02,0.52);for(let X of[2.3,2.58])U8(J,$.gold,0,4,Z-0.2,X,0.059,"z",m0);if(O6(J,$,0,5.08,Z-0.21,0.87,!0),Q!==4){$0(J,$.moon,0,2,Z-1,4.62,4.28,0.1);for(let X of y9){let U=X8(J,q6(0.69,4.57,3),$.velvet,X*2.06,4.4,Z);U.rotation.z=X*0.14}g8(J,0,2,Z-0.06,7.7,9624575,0.55)}}function Yq(J,Q){for(let[$,W,Z,K]of h6[2].blocks){let H=W-$-0.44,Y=K-Z-0.47,X=(Z+K)/2;for(let U of y9){let G=U*(H/2-0.06);$0(J,Q.brick,G,3.96,X,0.26,2.91,Y),$0(J,Q.brick,G,0.43,X,0.26,0.86,Y);for(let E of[0.86,2.52])$0(J,Q.gold,G,E,X,0.35,0.092,Y);for(let E=Z+0.41;E<K;E+=1.38)$0(J,Q.wood,G,1.73,E,0.25,1.77,0.094);let N=B0(J,0,0,X+U*Y/2);if(U<0)N.rotation.y=m0;$0(N,Q.brick,0,2.72,0,H,5.46,0.21),$0(N,Q.coat,0,1.93,0.11,H-0.64,3.28,0.11),O6(N,Q,0,2.33,0.24,1.03,!1),v9(N,Q,0,2.33,0.29,0.41);for(let E of y9){$0(N,Q.gold,E*(H/2-0.31),1.93,0.2,0.04,3.32,0.04);for(let F=0;F<2;F++)n0(N,Q.candle,[E*(H/2-0.36),1.13,0.205],[E*(H/2-0.67),0.88+F*0.5,0.205],0.022)}for(let E=0;E<4;E++)C0(J,Q.gold,U*(0.31+E*0.29),2.64,X,0.079,5.31);g8(N,0,2,0.47,3.53,16730134,0.3);for(let E=0;E<8;E++){let F=B0(J,U*(H/2-0.16),1.06+J0(),X+J0()*(Y-0.52)-Y*0.5);F.rotation.y=U*m0/2,F.rotation.z=J0()-0.5,v9(F,Q,0,0,0,0.15+J0()*0.102)}}}for(let $ of y9)for(let W=0;W<21;W++){let Z=6.8-0.51*W;n0(J,Q.wax,[$*5.82,1.28,Z],[$*5.82,1.49,Z+0.08],0.013),n0(J,Q.wax,[$*5.82,1.28,Z-0.063],[$*5.82,1.49,Z+0.017],0.013)}}function Xq(J,Q,$){for(let[Y,X,U,G]of h6[3].blocks){let N=(Y+X)*0.5,E=(U+G)*0.5,F=X-Y-0.43,q=G-U-0.41;$0(Q,$.wood,N,3.28,E,F,6.48,q);for(let M of y9){let O=B0(Q,N,0,E+M*q/2);if(M<0)O.rotation.y=m0;X8(O,q6(F,6.69,9),$.velvet,0,6.73,0.23),O6(O,$,0,3.2,0.64,1,!1);for(let R of[0.33,5.81])C0(O,$.gold,0,R,0.27,0.055,F,"x");for(let R=0;R<3;R++)C0(Q,$.gold,N+M*F/2,2.88,E+q*(R-1)*0.49,0.044,5.8)}}for(let Y=0;Y<42;Y++){let X=(J0()-0.5)*13,U=J0()*29-15,G=B0(Q,X,3.65+J0()*3.84,U);G.rotation.y=J0()*m0-m0/2,G.rotation.z=J0()-0.5,v9(G,$,0,0,0,0.18+J0()*0.29),C0(G,$.gold,0,3,-0.08,0.009,6)}let W=CJ.map(([Y,X,U])=>{let G=B0(J,Y,5.1,X);for(let N of y9){C0(G,$.gold,N*U/2,-1.34,0,0.029,6.98),C0(G,$.candle,N*U/2,-3.47,0,0.023,2.77);for(let E=0;E<5;E++)U8(G,$.gold,N*U/2,-E*0.38-2.5,0,0.085,0.016)}for(let N of[-2.4,-4.78])C0(G,$.gold,0,N,0,0.055,U+0.15,"x");for(let N=-2;N<=2;N++){let E=-2.86-J0()*0.52,F=N*U*0.176;C0(G,$.moon,F,(-2.39+E)/2,0,0.013,-2.39-E),C0(G,$.gold,F,E-0.046,0,0.076,0.124,"y",0.028,12),U8(G,$.candle,F,E-0.116,0,0.074,0.009,"y"),G8(G,$.gold,F,E-0.135,0,0.027)}return v9(G,$,0,-2.57,0.14,0.24),P8(G)}),Z=B0(J);v9(Z,$,0,0,0,0.36);let K=G8(Z,$.void,0,-0.17,0.23,0.069,0.096,0.056);g8(Z,0,-0.17,0.27,0.68,6868991,0.45);let H=IJ.map((Y)=>{let X=B0(J,Y,6.9,j9);X8(X,q6(1.37,6.99,5),$.shroud),C0(X,$.gold,0,-0.02,0,0.055,1.74,"x");for(let U of y9)C0(X,$.gold,0.73*U,1.6,0,0.017,3.2);return X});return(Y)=>{let X=Y.tail,U=X.answerBell,G=Y.time-U?.time;if(Z.visible=G>=0&&G<1.46,Z.visible)Z.position.copy(U.at),Z.position.y+=1.3*(1-W0(0,0.15,G))-0.8*W0(0.67,1.46,G),Z.lookAt(Y.p),Z.rotateZ(0.24*D0(19*G)),Z.scale.setScalar(W0(0.02,0.16,G)*W0(1.46,0.75,G)),K.scale.y=0.035+0.116*Math.abs(D0(G*23))*Math.exp(-G*1.35);W.forEach((N,E)=>{let F=Y.time-X.clatter[E];N.rotation.x=0.021*D0(Y.time*1.51+E)+0.27*D0(F*7)*Math.exp(-F*1.32),N.rotation.z=0.013*D0(Y.time*2+E)}),H.forEach((N,E)=>{let F=X.veil===IJ[E]?X.tug?1:W0(j9+4.4,j9+1.3,Y.p.z)*W0(j9-0.51,j9+0.24,Y.p.z):0,q=W0(2.4,0,Math.abs(Y.p.z-j9));N.position.x=IJ[E]+Math.sign(IJ[E]-Y.p.x||1)*q*1.12,N.rotation.x=-0.013*D0(Y.time+E)+0.109*F,N.rotation.z=0.017*D0(0.95*Y.time+E)+0.055*F})}}function Uq(J,Q,$){$0(Q,$.gold,0,-0.024,v6,4.62,0.054,0.21);for(let[X,U,G,N]of h6[4].blocks){let E=(X+U)*0.5,F=(G+N)*0.5,q=U-X-0.4,M=N-G-0.4,O=E===0?2.49:1.88;$0(Q,$.wood,E,O/2,F,q,O,M);for(let R=0;R<8;R++)$0(Q,$.wood,E,O*(R+0.5)/8,F,q+0.07,O/8-0.017,M+0.07);for(let R of y9){let V=B0(Q,E,0,F+R*(M/2+0.065));if(R<0)V.rotation.y=m0;for(let I of[0.08,O-0.08])$0(V,$.gold,0,I,0,q,0.073,0.064);for(let I of y9)n0(V,$.wood,[I*(q/2-0.07),0.05,0],[-I*(q/2-0.07),O-0.05,0],0.083,5),$0(Q,$.gold,E+I*q*0.46,O/2,F,0.085,O+0.061,M+0.173);$0(Q,$.gold,E,O/2,F+R*M*0.4,q+0.18,O+0.061,0.063),v9(V,$,0,O*0.52,0.085,0.27)}}let W=B0(J,0,0,v6);for(let X=-10;X<=10;X++)C0(W,$.wall,X*0.22,2.1,0,0.046,4.2);for(let X of[0.12,0.36,3.23,3.98])$0(W,$.gold,0,X,0,4.62,0.116,0.184);for(let X of y9)n0(W,$.wall,[0,3.3,0],[X*2.24,2.16,0],0.09);P8(W);let Z=J6.map(({x:X,z:U})=>{let G=B0(J,X,1.36,U);$0(Q,$.wall,X,1.87,U-0.23,1.44,3.76,0.49);for(let N of y9){C0(Q,$.gold,X+N*0.36,2.96,U,0.027,3.82);for(let E=0;E<29;E++)U8(Q,$.gold,X+0.36*N,2.11+0.079*E,U,0.057,0.014,E%2?"z":"x")}g8(Q,X,1.4,U+0.18,2.7,16208914,0.43),U8(G,$.gold,0,0,0.11,0.558,0.073),U8(G,$.candle,0,0,0.162,0.52,0.021);for(let N=0;N<8;N++){let E=0.56*D0(N*0.7854),F=0.56*H8(N*0.7854);n0(G,$.gold,[0,0,0.08],[E,F,0.08],0.026),C0(G,$.wood,E,F,0.169,0.049,0.37,"z"),G8(G,$.gold,E,F,0.36,0.065)}return C0(G,$.gold,0,0,0.17,0.138,0.36,"z"),P8(G)}),K=new V8,H=[];for(let X=0;X<1610;X++){let U=J0()*16-8,G=J0()*16,N=J0()*28-11.5;H.push(U,G,N,U+0.018,G+0.16,N)}K.setAttribute("position",new Z8(H,3));let Y=new FJ(K,new P7({color:11791103,transparent:!0,opacity:0.22,depthWrite:!1}));return J.add(Y),(X)=>{let U=X.tail,G=U.mode==="slide"?W0(1.1,0.84,U.age):1;W.position.y=1.81*X.open*G,W.rotation.z=(U.lifts[1]-U.lifts[0])*0.13*G,Z.forEach((N,E)=>N.rotation.z=(E?1:-1)*U.lifts[E]*m0*4.5),Y.position.y=-(X.time*10%6),Y.material.opacity=0.22*(1-U.outside)}}function z5(J,Q,$){Q.brick=$.mat(16777215,0,Kq()),Q.shroud=$.mat(12433313,2),Q.shroud.side=S8;let W={};for(let Z of[2,3,4]){let K=J[Z],H=B0(K);if(Hq(H,Z,Q),Z===2)Yq(H,Q);if(Z===3)W[Z]=Xq(K,H,Q);if(Z===4)W[Z]=Uq(K,H,Q);P8(H)}return(Z)=>W[Math.min(Z.act,4)]?.(Z)}var Gq=IQ(54,48);function Eq(J,Q){let $=B0(J),W=B0($),Z=B0($),K=B0($),H=Q.wax,Y=Q.void;X8(W,Gq,H,0,0.065,0).scale.set(0.323,0.41,0.29),G8(W,Q.coat,0,0.124,-0.072,0.365,0.442,0.29),U8(W,Q.gold,0,0.15,-0.088,0.446,0.013);for(let G=0;G<31;G++){let N=-1.87+G*0.126,E=0.47+0.12*(G%2)+J0()*0.07;n0(W,Q.gold,[0.39*D0(N),0.16+0.39*H8(N),-0.09],[E*D0(N),0.15+E*H8(N),-0.13],0.005,5),n0(W,Y,[0.33*D0(N),0.15+0.33*H8(N),-0.075],[0.41*D0(N),-0.25-J0()*0.83,-0.13-J0()*0.2],0.013,5)}for(let G of[-1,1]){let N=G*0.115;G8(W,Y,N,0.114,0.212,0.102,0.069,0.049).rotation.z=G*0.23,G8(W,Q.candle,N,0.109,0.261,0.009,0.012,0.008);for(let E=0;E<6;E++){let F=N+(J0()-0.5)*0.11;n0(W,Y,[F,0.086,0.25],[F+G*0.04,-J0()*0.16,0.221],0.004+J0()*0.007,5)}for(let E=0;E<3;E++)n0(W,Y,[N+G*0.05,0.144,0.217],[N+G*(0.08+E*0.022),0.216+E*0.02,0.175],0.004,4);n0(W,Y,[0.038*G,0.007,0.3],[0.011*G,-0.007,0.325],0.009),n0(W,Q.gold,[G*0.157,-0.09,0.22],[G*0.245,0.119,0.161],0.005);for(let E=0;E<6;E++)n0(W,Y,[G*(0.15+E*0.011),-0.076+E*0.025,0.231-E*0.008],[G*(0.177+E*0.011),-0.09+E*0.025,0.221-E*0.009],0.004,5);G8(Z,H,G*0.158,-0.247,0.157,0.052,0.129,0.095).rotation.z=-G*0.22}G8(Z,H,0,-0.339,0.143,0.157,0.062,0.1),G8(K,Y,0,-0.216,0.223,0.171,0.154,0.064);for(let G=-9;G<=9;G++){let N=G*0.016,E=0.266-0.03*(G/9)**2,F=0.029+0.049*J0(),q=0.058*(G/9)**2;C0(W,H,N,-0.1+q-F*0.35,E,0.001,F,"y",0.009,6).rotation.z=-0.064*G,C0(Z,H,N,-0.321+q+F*0.34,E,0.01,F,"y",0.001,6).rotation.z=-0.032*G}return P8(W),P8(K),P8(Z),{g:$,open:(G,N)=>{Z.position.y=-G*0.245,Z.rotation.z=-0.1*G+0.037*D0(N*27),W.rotation.x=-0.13*G,K.scale.y=1+0.94*G,K.position.y=G*0.08}}}function Nq(J,Q,$){let W=B0(J);n0(W,Q.coat,[0,-0.3,-1.62],[0,0,-0.22],0.102),G8(W,Q.wax,0,0,-0.113,0.113,0.053,0.18);for(let Z=-2;Z<3;Z++){let K=0.044*Z,H=0.22-0.025*Math.abs(Z),Y=0.027*Z;n0(W,Q.wax,[K,0,-0.015],[K+Y,0.048,H],0.023,7),n0(W,Q.wax,[K+Y,0.048,H],[K+2*Y,-0.053,H+0.147],0.016,6),n0(W,Q.void,[K+2*Y,-0.053,H+0.147],[K+Y,-0.12,H+0.205],0.009,5),G8(W,Q.gold,K+Y,0.047,H,0.026)}return W.rotation.z=0.92*$,P8(W)}function a$(J,Q,$=0){J.rotation.order="YXZ",J.rotation.y=Math.atan2(Q.x-J.position.x,Q.z-J.position.z),J.rotation.z=$}function k5(J,Q){let{g:$,open:W}=Eq(J,Q),Z=[-1,1].map((N)=>Nq(J,Q,N)),K=B0(J),H=PQ(K,Q),Y=B0(J);for(let N=0;N<9;N++){let E=B0(Y,(N%3-1)*1.24,Math.floor(N/3)*1.17+0.59,-Math.abs(N%3-1)*0.53);E.rotation.z=(J0()-0.5)*0.81,v9(E,Q,0,0,0,0.24+J0()*0.16);for(let F=0;F<6;F++)n0(E,Q.void,[F*0.069-0.17,0,-0.045],[F*0.075-0.18,-0.34-J0(),-0.1],0.027,6)}P8(Y);let X=g8($,0,0.03,0.325,1.35,14430475,0.19),U=B0(J),G=Array.from({length:44},()=>{let N=J0()*0.066+0.013,E=X8(U,new XQ(N),J0()<0.4?Q.moon:Q.wax);return E.scale.set(1,0.17,1.7),{bit:E,u:J0()*1.4,w:J0()*3-1.5,h:J0()*4}});return(N,E)=>{let{p:F,time:q,tail:M}=N;if($.visible=U.visible=K.visible=Y.visible=!1,Z.forEach((P)=>P.visible=!1),!M||N.act===5)return;let O=q-M.face,R=q-M.latch,V=q-M.rush,I=q-M.bars;$.scale.setScalar(1),$.rotation.x=0,X.material.opacity=0.16;let B=0.7;if(N.lost){let P=W0(0.04,0.31,q-N.caught);$.position.copy(E.position).addScaledVector(E.getWorldDirection(E0()),1.59-0.81*P),$.position.y+=0.125,$.lookAt(E.position),$.rotateZ(0.18+0.05*D0(33*q)),$.visible=!0,B=P}else if(O>=0&&O<1.46){let P=M.side,z=W0(0,0.255,O)*W0(1.32,0.56,O);$.position.set(P*(1.56+z*k8(Math.abs(F.x)-1.4,0.77,2.56)),1.57+0.39*(1-z),4.37-0.47*z),a$($,F,-P*(0.51+0.055*D0(q*24))),$.visible=!0,B=z,U.visible=!0,U.position.set(P*1.72,1.72,4.35);for(let{bit:L,u:D,w:A,h:f}of G)L.position.set(P*D*O*4,f*O-5.5*O*O,A*O*2),L.rotation.set(3*O,A+O*13,D*O*8)}else if(R>=0&&R<2.66){let P=M.clawSide,z=W0(0,0.34,R)*W0(2.66,2.12,R);$.position.set(P*(1.8+0.77*z),1.85,-5.62),$.visible=!0,a$($,F,1.13*P),Z.forEach((L,D)=>{L.visible=!0,L.position.set(P*(1.89+1.64*z),1.42+0.26*D+0.21*D0(q*5+D),-5.69+(D-0.5)*1.25*z),L.rotation.y=P*m0/2,L.rotation.x=0.22*D0(q*6)})}else if(V>=0&&V<2.21&&M.raider){K.visible=!0;let P=W0(0,0.19,V)*W0(2.16,1.37,V),z=M.raider.clone().setY(-3.2*(1-P));H({m:{target:F,p:z,yaw:Math.atan2(F.x-z.x,F.z-z.z),walk:V*4.8},p:F,time:q},!1),$.visible=!0,$.position.copy(z).add(E0(0,2.75-0.89*P,0.19));let L=W0(0,0.29,V)*W0(0.87,0.41,V);$.position.x+=L*2.35,$.position.z+=L*0.52,a$($,F,0.34*D0(V*7)),$.scale.setScalar(1.37)}else if(M.tug||q-M.rip<0.49){let P=Z[0],z=M.veil,L=M.tug?W0(0,0.12,q-M.tug.at):W0(0.49,0,q-M.rip),D=N.e.p,A=Math.sign(z-D.x)||-1;$.visible=P.visible=!0,$.position.set(z+(D.x-A*0.47-z)*L,1.64+0.047*D0(q*13),j9-0.28),$.rotation.z=-0.32*A,$.rotation.y=0,P.position.set(D.x+0.31*A,1.28,D.z-0.26),P.rotation.set(-0.35,-A*0.47,A*1.6),B=0.22}else if(I>=0&&I<1.24)$.visible=!0,Y.visible=!0,Y.position.set(0,0.1*D0(q*6),-14+2.29*W0(0,0.32,I)-3.4*W0(0.72,1.14,I)),$.position.set(0.13,1.47,-11.2+0.65*W0(0,0.12,I)-1.2*W0(0.59,1.16,I)),a$($,F,0.31*D0(I*11)),Z.forEach((P,z)=>{P.visible=!0,P.position.set(z-0.5,1.31+0.27*z,-10.84+0.5*W0(0,0.24,I)-0.6*W0(0.58,1.16,I)),P.rotation.y=0,P.rotation.x=0.18});else if(M.mode==="slide"){let P=W0(0.32,0.91,M.age)*W0(1.4,1.12,M.age),z=Z[1];z.visible=!0,z.position.set(0.45,0.31,-10.04-1.22*P),z.rotation.set(-0.14,m0,-0.24)}if(M.jaw=$.visible?$.position:null,$.visible)W(Math.max(0.05,B*(1-0.46*(M.bite||0))+0.26*(M.bite||0)*D0(21*q)),q)}}var Fq=`
  varying vec2 st;
  varying float transmission;
  uniform float t,gust,seed,lift,dawn;
  void main(){
    st=uv;
    float a=uv.x;
    float loose=1.-uv.y;
    float wind=sin(a*8.+seed-t*2.7+loose*3.);
    float fold=cos(a*22.+seed+loose*3.-t*1.6);
    vec3 q=position;
    q.z+=loose*((.18+.16*gust)*wind+.054*fold+.66*gust);
    q.y+=loose*loose*(.06*fold+.11*wind+.39*gust+.16*sin(a*3.14159));
    float roll=lift*loose*loose;
    q.y-=.13*sin(3.14159*a)+roll*(1.46*(1.-dawn)-.3*gust);
    q.z-=roll*(1.23*dawn+.43*gust);
    q.x+=roll*.33*sin(t*1.75);
    q.x+=loose*(.08*sin(t*1.73+seed)+gust*.31);
    transmission=.78+.12*wind+.08*fold+.04*sin(a*150.)+.4*gust;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
  }`,qq=`
  varying vec2 st;
  varying float transmission;
  uniform vec3 tint;
  uniform float dawn,gust;
  void main(){
    vec2 d=min(st,1.-st);
    float edge=min(d.x,d.y);
    float thread=step(.49,fract(st.x*134.))*step(.5,fract(st.y*176.));
    float border=1.-smoothstep(.002,.0036,abs(edge-.028));
    border+=1.-smoothstep(.0012,.0027,abs(edge-.052));
    vec2 zig=abs(vec2(fract(st.x*13.)-.5,(st.y-.085)*11.));
    border+=1.-smoothstep(.018,.064,abs(zig.x+zig.y-.26));
    vec3 base=mix(tint,vec3(1.,.72,.24),clamp(border,0.,1.));
    vec3 light=mix(vec3(.21,.26,.38),vec3(1.34,.93,.69),dawn);
    vec3 fabric=base*light*(transmission+thread*.043)*(.76+.24*smoothstep(.02,.07,edge));
    fabric+=vec3(.98,.34,.059)*pow(1.-st.y,3.)*dawn*(.13+.43*gust);
    gl_FragColor=vec4(fabric,.96);
    #include <colorspace_fragment>
  }`;function A5(J){let Q=B0(J),$=B0(Q),W=new t9({color:12021545}),Z=new t9({color:6108455}),K=new t9({color:12160349}),H=new t9({color:746077}),Y=new X9({color:16769927}),X=[];function U(G,N,E,F,q,M,O=0,R=0,V=0){let I=B0(Q,G,N,E);I.rotation.set(0,O,R,"YXZ");let B=new r8({vertexShader:Fq,fragmentShader:qq,transparent:!0,side:S8,uniforms:{lift:{value:V},t:{value:0},gust:{value:0},dawn:{value:0},seed:{value:X.length*2.3},tint:{value:new I0(M)}}}),P=X8(I,new o8(F,q,54,24),B,0,-q/2,0);P.frustumCulled=!1,X.push(B);for(let z=0;z<8;z++){let L=z/7;U8(I,W,F*(L-0.5),-0.13*D0(L*m0),0,0.041,0.009,"x")}C0(I,K,0,0.022,0,0.013,F+0.23,"x")}for(let G of[-1,1]){for(let E of[-7.21,-1.93]){C0($,Z,G*5.93,2.77,E,0.108,5.56,"y",0.084),G8($,W,G*5.93,5.54,E,0.134);for(let F of[0.7,1.14,3.8,5.18])for(let q=0;q<4;q++)U8($,K,G*5.93,F+q*0.035,E,0.107,0.018,"y")}n0($,K,[G*5.93,5.12,-7.21],[G*5.93,5.12,-1.93],0.025),U(G*5.93,5.07,-4.75,2.95,2.42,G<0?16360226:40347,-G*m0/2,-0.08*G),U(G*5.93,5.07,-2.53,1.58,1.67,G<0?895904:12858149,-G*m0/2,0.085*G);let N=B0($,G*5.85,0,-4.54);N.rotation.y=-G*m0/2,$0(N,H,0,0.62,0,5.48,0.092,0.116);for(let E=0;E<24;E++)C0(N,W,-2.69+E*0.234,0.32,0,0.016,0.62,"y",0.017,6);if(G>0){let E=B0($,6.75,0,-3.23);E.rotation.y=-m0/2,$0(E,Z,0,1.85,-0.37,2.52,4.12,0.32),$0(E,Y,0,2.01,-0.12,1.85,2.5,0.07);for(let F=-2;F<3;F++)$0(E,H,F*0.48,2.04,-0.045,0.053,2.62,0.12);for(let F=-1;F<2;F++)$0(E,H,0,2+F*1.26,-0.036,2.14,0.095,0.18);for(let F of[-1,1]){let q=B0(E,F*1,2.03,0);q.rotation.y=-F*0.6,$0(q,H,F*0.4,0,0,0.83,2.58,0.12);for(let M=-6;M<=6;M++)$0(q,W,F*0.4,M*0.176,0.069,0.71,0.023,0.052)}$0(E,W,0,0.64,0.19,2.83,0.12,0.76),g8(E,0,2,0.22,4,16750646,0.52)}}return n0($,K,[-5.93,5.36,-7.22],[5.93,5.36,-7.22],0.018),U(-4.42,5.19,-7.24,2.74,2.67,626588,0,0.083),U(-1.83,5.25,-7.24,2.32,1.38,15033383,0,-0.071),U(1.43,5.23,-7.28,3.67,1.5,16756258,0,-0.077,1),U(4.55,5.12,-7.25,2.29,2.3,14954296,0,0.12),P8($),Q.traverse((G)=>{if(G.isMesh)G.layers.enable(2)}),(G)=>{for(let N of X){let E=N.uniforms;E.t.value=G.time,E.gust.value=G.tail.billow,E.dawn.value=G.tail.dawn}}}var R6=(J)=>new t9({color:J,side:S8});function Oq(J){let Q=B0(J),$=R6(7684403),W=R6(1202516),Z=[2652762,5673545,9943636,1460549].map(R6),K=[15414368,16738124,11476562,16752491,16765102].map(R6),H=new a8(1,7,5),Y=new w6(H,R6(16777215),8200);Y.count=0,J.add(Y);function X(U,G,N,E,F,q,M){let O=new N8;O.position.set(G,N,E),O.scale.set(F,q,M),O.rotation.set(J0()*1.7,J0()*6.28,J0()*2.5),O.updateMatrix(),Y.setColorAt(Y.count,U.color),Y.setMatrixAt(Y.count++,O.matrix)}for(let U of[-1,1]){for(let G of[-6.68,-2.63]){let N=U*(G<-4?5.86:5.92),E=B0(Q,N,0,G);C0(E,W,0,0.39,0,0.49,0.8,"y",0.65,10);for(let q of[0.11,0.72,0.83])U8(E,$,0,q,0,0.52+0.16*q,0.033,"y");let F=[[0,0.77,0],[0.15*U,1.55,0.18],[-0.34*U,2.38,-0.16],[-0.18*U,3.58,-0.38]];for(let q=1;q<F.length;q++)n0(E,$,F[q-1],F[q],0.17-0.022*q,7);for(let q=0;q<14;q++){let M=[U*(J0()*5.32-3.85),3.12+J0()*2.68,(J0()-0.5)*3.11];n0(E,$,F[3],M,0.038,5);for(let O=0;O<44;O++){let R=J0()*6.28,V=J0()**0.48;X(Z[Math.floor(J0()*Z.length)],N+M[0]+H8(R)*V,M[1]+J0()*0.78-V*0.45,G+M[2]+D0(R)*V,0.11+0.14*J0(),0.043,0.114)}for(let O=0;O<38;O++){let R=J0(),V=O%3-1;X(K[Math.floor(J0()*5)],N+M[0]+0.49*V+0.31*(J0()-0.5)+0.1*D0(R*9),M[1]+0.3-R*(0.71+0.28*V),G+M[2]+0.45*(J0()-0.5),0.062+0.061*J0(),0.081,0.059)}}}for(let G=0;G<3;G++){let N=U*(2.64+G*1.31);$0(Q,$,N,0.74,-7.21,1.22,0.21,0.33);for(let E=0;E<81;E++)X(E%3===0?Z[E%4]:K[E%5],N+(J0()-0.5)*1.24,0.85+J0()*0.26,-7.22+(J0()-0.5)*0.51,0.059,0.077,0.068)}}P8(Q)}function T5(J,Q){let $=B0(J),W=R6(6303023),Z=R6(16759383),K=R6(16770747),H=R6(Q>0?13124402:948349);G8($,H,0,0.12,0,1.56,0.31,0.52),G8($,W,0,0.35,0,1.49,0.092,0.48);for(let Y of[-1,1])n0($,Z,[Y*1.58,0.44,0],[0,0.36,0.45],0.024),n0($,W,[Y*1.46,0.29,0],[Y*1.74,0.65,0],0.065);C0($,W,-0.37,1.6,0,0.034,2.96,"y",0.015),n0($,Z,[-0.37,2.96,0],[1.04,0.65,0.1],0.012);for(let Y of[-1,1]){let X=new o8(1,1,7,10),U=X.attributes.position;for(let G=0;G<U.count;G++){let N=U.getX(G)+0.5,E=U.getY(G)+0.5;U.setXYZ(G,-0.37+Y*(0.056+N*(1-E*0.94)*(Y>0?1.41:0.83)),0.64+(Y>0?2.16:1.55)*E+0.14*N,0.22*D0(N*m0)*D0(E*m0))}X.computeVertexNormals(),X8($,X,Y>0?K:H)}return P8($),$.traverse((Y)=>Y.layers.enable(2)),$}function w5(J){let Q=B0(J);Oq(Q);let $=[T5(Q,1),T5(Q,-1)];Q.traverse((H)=>{if(H.isMesh)H.layers.enable(2)});let W=new w6(new a8(1,5,4),R6(16777215),530);Q.add(W);let Z=Array.from({length:W.count},(H,Y)=>{return W.setColorAt(Y,new I0([16761181,16768911,16730939,16749972,16773326][Y%5])),[J0()*28,J0()*7.2,J0()*24,J0()*m0*2,0.021+0.033*J0()]});W.frustumCulled=!1;let K=new N8;return(H)=>{let Y=H.tail.dawn,X=H.time,U=X-H.reply;if($.forEach((N,E)=>{let F=E?1:-1;N.position.set(F*(5.8+3.1*H8(X*0.084+E*2)),-1.03+0.048*D0(X*1.54+E*2),-14-E*4.74),N.rotation.set(0.07*D0(X*1.12+E),F*0.216,0.036*D0(X*1.36+E))}),W.visible=Y>0.013,!W.visible)return;let G=W0(3.76,6.84,U);Z.forEach(([N,E,F,q,M],O)=>{let R=X*(0.72+0.05*q)+q,V=(N+G*7+X*0.64)%28-14,I=(E+7.2-X*0.56%7.2)%7.2;K.position.set(V+0.4*D0(R),I+0.32*H8(R),5-F+0.52*D0(R*0.74)),K.rotation.set(2*R,R+q,1.36*R);let B=M*W0(0,0.35,I)*W0(7.2,6.6,I)*W0(0.01,0.38,Y);K.scale.set(B,B*0.13,B*0.56),K.updateMatrix(),W.setMatrixAt(O,K.matrix)}),W.instanceMatrix.needsUpdate=!0}}var wJ=(J,Q=null)=>new t9({color:J,map:Q,side:S8}),Rq=(J)=>new X9({color:J});function Lq([J,Q]){for(let $ of[J,Q])$.colorSpace=q9,$.anisotropy=4;return new r8({uniforms:{dawn:{value:0},lagoon:{value:J},town:{value:Q}},side:H9,depthWrite:!1,vertexShader:`varying vec3 ray;
    void main(){vec4 w=modelMatrix*vec4(position,1.);ray=w.xyz-cameraPosition;
      gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 ray;uniform sampler2D lagoon,town;uniform float dawn;
    void main(){
      vec3 r=normalize(ray);
      float az=atan(r.x,-r.z);
      float elev=asin(clamp(r.y,-1.,1.));
      float u=.5+az/2.29;
      // Either end of the arcade wraps behind the walls of the landing.
      float back=az<0.?az+6.2831853:az;
      float v=.353+elev*1.082;
      float cityU=.5+(back-3.14159265)/4.09;
      float cityV=.353+elev*.912;
      vec3 city=texture2D(town,vec2(cityU,clamp(cityV,0.,.996))).rgb;
      vec3 mainView=texture2D(lagoon,vec2(u,clamp(v,0.,.996))).rgb;
      float join=smoothstep(1.09,1.14,abs(az));
      vec3 art=mix(mainView,city,join);
      float top=smoothstep(.86,1.014,mix(v,cityV,join));
      vec3 blue=mix(vec3(.133,.229,.63),vec3(.017,.097,.306),smoothstep(.53,1.39,elev));
      art=mix(art,blue,top);
      float y=dot(art,vec3(.22,.7,.08));
      vec3 before=vec3(.017,.026,.057)+.21*art+y*vec3(.16,.18,.27);
      float flare=exp(-6.*length(r-normalize(vec3(.268,.179,-1.))));
      vec3 col=mix(before,art*(1.+.093*dawn),dawn);
      col+=dawn*vec3(.26,.115,.026)*flare;
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`})}function S5(J,Q){let $=X8(J,new a8(76,40,22),Lq(Q)),W=w5(J),Z=A5(J),K=B0(J),H=wJ(14922139),Y=wJ(16770750),X=wJ(4076610),U=wJ(1141857),G=wJ(11961940),N=Rq(16772513),E=H7(!0),F=[13941443,15124139,15774613,15118751].map((D)=>wJ(D,E)),q=K7-e9,M=6.38,O=22,R=q/22,V=B0(J);V.name="Pier floor",$0(V,H,0,-0.418,(K7+e9)/2,12.76,0.55,q);for(let D=0;D<22;D++){let A=K7-(D+0.5)*R,f=-6.38;for(let T=0;f<6.379;T++){let h=Math.min(6.38-f,T===0&&D%2?1.65:3.19);$0(V,F[Math.floor(J0()*F.length)],f+h*0.5,-0.072,A,h-0.012,0.136,R-0.01),f+=h}}P8(V),$0(K,H,0,-0.63,e9-0.13,12.76,1.23,0.32);for(let D of[-6.63,-6.5,K7-0.28])$0(K,G,0,0,D,12.76,0.016,0.047);for(let D=-4;D<=4;D++){let A=D*1.46;if(C0(K,X,A,0.42,e9,0.063,0.84),G8(K,G,A,0.89,e9,0.086),D<4)for(let f of[0.29,0.71])n0(K,U,[A,f,e9],[A+1.46,f,e9],0.034)}for(let D of[-1,1]){for(let f of[3.8]){let T=B0(K,D*f,0,-7.2);C0(T,U,0,1.68,0,0.081,3.36,"y",0.049);for(let h of[0.22,0.42,2.64,3.13])C0(T,G,0,h,0,0.123,0.051);C0(T,U,0,0.33,0,0.19,0.66,"y",0.115),C0(T,N,0,3.52,0,0.17,0.62,"y",0.26,6),C0(T,U,0,3.94,0,0.352,0.267,"y",0.038,6),G8(T,G,0,4.13,0,0.064);for(let h=0;h<6;h++)n0(T,U,[0.17*D0(h*m0/3),3.18,0.17*H8(h*m0/3)],[0.267*D0(h*m0/3),3.84,0.267*H8(h*m0/3)],0.018);g8(T,0,3.5,0.276,2.54,16763761,0.52)}let A=K7-0.89;for(let f of[2.4,5.08]){C0(K,H,f*D,2.38,A,0.195,4.76,"y",0.154,12);for(let T of[0.14,0.38,4.32,4.56])C0(K,G,f*D,T,A,0.239,0.116,"y",0.239,12)}for(let f of[0.54,1.35,4.47])$0(K,G,3.8*D,f,A+0.077,2.66,0.073,0.12);$0(K,Y,3.79*D,2.95,A+0.131,2.57,2.92,0.1),U8(K,G,3.79*D,2.98,A+0.047,0.74,0.032),$0(K,G,3.79*D,2.98,A,0.59,0.59,0.059).rotation.z=m0/4}U8(K,G,0,4.33,K7-0.93,2.4,0.076,"z",m0),P8(K);let I=Array.from({length:13},()=>{let D=B0(J),A=[-1,1].map((f)=>{let T=B0(D),h=new V8;return h.setAttribute("position",new Z8([0,0,0,0.41*f,0.072,0.054,f*0.139,-0.04,0.132],3)),h.computeVertexNormals(),X8(T,h,U),T});return{r:D,wings:A,at:J0()*46}}),B=new D9(1024,584),P=new x8,z=X8(J,new o8(174,135),new r8({uniforms:{tex:{value:B.texture},time:{value:0},dawn:{value:0}},vertexShader:`varying vec4 clip; varying vec3 pos;
      void main(){pos=(modelMatrix*vec4(position,1.)).xyz;clip=projectionMatrix*viewMatrix*vec4(pos,1.);gl_Position=clip;}`,fragmentShader:`varying vec4 clip; varying vec3 pos;uniform sampler2D tex;uniform float time,dawn;
      void main(){
        vec2 uv=clip.xy/clip.w*.5+.5; uv.y=1.-uv.y;
        float t=time*.7,x=pos.x,z=pos.z;
        float f=sin(z*8.+sin(2.4*x+t)+t)+.64*sin(z*17.2+x*1.6-t)+.32*sin(x*5.2+z*28.5+t*2.);
        float shore=1.-smoothstep(.15,1.7,fwidth(z));
        vec3 c=texture2D(tex,uv+(.002+.012*shore)*vec2(sin(f+x),f)).rgb;
        float glint=pow(max(0.,1.-abs((x-.269*(cameraPosition.z-z)-cameraPosition.x)*.19)),3.);
        c=mix(c,mix(vec3(.005,.046,.09),vec3(.003,.215,.32),dawn),.47)+dawn*vec3(1.,.56,.19)*glint*smoothstep(.22,1.87,f);
        c+=vec3(.91,.67,.29)*dawn*shore*smoothstep(1.16,1.55,f)*(.1+glint);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),0,-1.03,-40);z.rotation.x=-m0/2,$.layers.enable(2),P.layers.set(2);let L=E0();return(D,A,f,T)=>{for(let{r:o,wings:w,at:d}of I)o.position.set((D.time*1.48+d)%46-23,7+2.12*D0(d)+0.32*D0(d+D.time),-23-8*H8(d)),w.forEach((r,g)=>r.rotation.z=(g?1:-1)*(0.18+0.41*D0(d+D.time*4)));let h=0.09*(1-D.tail.outside)+D.tail.dawn;W(D),Z(D),$.material.uniforms.dawn.value=h,z.material.uniforms.dawn.value=h,$.position.copy(A.position).sub(J.position),z.material.uniforms.time.value=D.time,P.projectionMatrix.copy(A.projectionMatrix),P.position.copy(A.position),P.position.y=-2.06-A.position.y,A.getWorldDirection(L),L.y=-L.y,P.lookAt(L.add(P.position)),f.setRenderTarget(B),f.render(T,P),f.setRenderTarget(null)}}class wK{ratio=1;async init(J,Q,$){let W=this.renderer=new ZK({canvas:Q,antialias:!0,powerPreference:"high-performance"}),Z=this.scene=new L$;W.setClearColor(263185),this.cam=new x8(67,1,0.038,88),this.resize(),this.e=new kK,this.e.root.scale.setScalar(0.893),Z.add(this.e.root);let K=this.e.load($);this.light=M5(),this.sets=[null,B0(Z),B0(Z),B0(Z),null,B0(Z)],this.sets[4]=B0(Z),this.sets[4].visible=!1,this.sets[2].visible=this.sets[3].visible=this.sets[5].visible=!1;let H=I5(this.light);this.stage=P5(this.sets[1],this.light,H),o$(this.sets[1],this.light),this.escape=z5(this.sets,H,this.light),this.follow=B0(Z),this.follow.visible=!1,this.hunt=PQ(this.follow,H),this.terror=k5(this.follow,H),o$(this.sets[3],this.light);let Y=new RJ,X=Promise.all(["lagoon","loggia"].map((G)=>Y.loadAsync($[G])));this.sets[5].position.z=m$,this.quay=S5(this.sets[5],await X),this.fog=new $Q(16041116,0.025),this.sun=new W7(16770758,2.1),this.sun.position.set(-5,8,-11-m$),this.sets[5].add(this.sun),this.key=new W7(16766900,1.76),this.key.position.set(3.2,4,3.8),this.rim=new W7(9432063,2.4),this.rim.position.set(-2,3,-4),this.hemi=new w$(12376575,11110817,1.11),this.warm=new MJ(16760451,1.74,2.65),Z.add(this.hemi,this.key,this.rim,this.warm),this.contact=RK(Z,0,0.026,0,1.52,1.19),this.dark=RK(Z,0,0.022,0,1.8,1.75),await K;let U=bX(this.e);this.hands=xX(Z,this.e,U),o$(this.sets[2],this.light),this.hands(J,this.cam,0),this.s=J,this.title(0)}resize(){let J=innerWidth,Q=innerHeight;this.cam.aspect=J/Q,this.cam.fov=J<Q?79:68,this.cam.updateProjectionMatrix();let $=Math.min(devicePixelRatio,1.6,Math.sqrt(2190000/(J*Q)))*this.ratio;this.renderer.setSize(Math.round(J*$),Math.round(Q*$),!1)}title(J){let{cam:Q,e:$,s:W}=this,Z=Q.aspect<0.94;Q.position.set(0,1.37,14),Q.rotation.set(Z?-0.11:0.06,0.024*D0(0.17*J)+0.079,0,"YXZ");let K=Math.min(1.1,0.56*Q.aspect);$.root.position.set(Z?0.15:K*0.72,0,Z?12.85:12.81),$.root.rotation.y=Z?-0.21:-0.49,$.step(0.035,"talk",0.08,0),this.warm.position.set(Z?-0.34:0.03,1.68,Z?13.64:13.07),this.contact.position.copy($.root.position).y=0.026,this.dark.visible=!1,this.light.uniforms.clock.value=J,this.stage(W,!0),this.draw()}update(J,Q){let{cam:$,e:W}=this,{p:Z,time:K}=J;if($.position.copy(Z),!J.ended)$.position.y+=0.019*D0(J.walk*8.98)*Math.min(1,J.vel.length())+0.0038*D0(K*1.72);let H=W0(0.3,0,K-J.lastClap),Y=J.caught>0?W0(0.66,0,K-J.caught):0;if($.rotation.set(J.pitch+H*0.028,J.yaw,0.046*Y*D0(K*34),"YXZ"),J.tail){let q=W0(0.41,0,K-J.tail.jolt)*(J.tail.force||0);if($.rotation.z+=0.052*q*D0(38*K),$.rotation.x+=0.037*q*D0(27*K)+0.066*J.tail.billow,J.tail.tug)$.rotation.z-=0.054,$.position.z+=0.41*W0(0,0.15,K-J.tail.tug.at)*W0(0.9,0.52,K-J.tail.tug.at);$.position.y-=0.036*q,$.fov=($.aspect<1?79:68)+4.8*W0(1.3,3.54,J.vel.length())+5*q,$.fov-=J.tail.embrace*5.2,$.updateProjectionMatrix()}this.light.update(J);for(let q of this.sets)if(q)q.visible=q===this.sets[J.act];this.scene.fog=J.act>=4?this.fog:null,this.sets[4].visible=this.sets[5].visible=J.act>=4;let X=J.tail?.dawn||0,U=J.tail?.outside||0;if(this.fog.color.set(9459305).lerp(new I0(7900582),U).lerp(new I0(16756603),X),this.fog.density=0.013+0.014*U-0.013*X,this.sun.position.x=-5+9.5*U,this.sun.intensity=2.1-1.81*U+X*2.56,this.sun.color.set(10209279).lerp(new I0(16767128),1-U+X),J.act===1)this.stage(J,!1);if(this.follow.visible=!!J.tail&&J.act<5,J.tail)this.escape(J);if(this.follow.visible)this.hunt(J,!1),this.terror(J,$);if(J.act>=4)this.quay(J,$,this.renderer,this.scene);let G=J.e.reach;if(W.root.position.copy(J.e.p),W.root.rotation.y=J.e.yaw,W.root.visible=d0(J.e.p,$.position)>0.42,G>0.025){let q=new j().subVectors(Z,J.e.p);q.y=0,q.normalize();let M=J.e.p.clone().addScaledVector(q,0.593),O=J.sign?Math.max(W0(0.32,0,K-J.pulse),W0(0.32,0,Math.abs(K-J.pulse-0.54))):0;M.y=J.e.p.y+1.156+0.051*O+0.093*W0(0.52,0,K-J.reply);let R=J.tail?.embrace||0;if(M.y+=R*(0.126+0.07*(J.tail?.squeeze||0)),R)M.lerp(J.e.p.clone().setY(M.y),0.38*R);if(J.e.task==="push")M.set(8.43,1.38,-11.91-0.33*J.open);else if(J.e.task==="mark")M.set(7.885,1.48+0.12*D0(K*3),-14.82);W.reach={target:M,weight:G,side:"r",open:!J.held||J.e.task==="push"||J.e.task==="mark",beat:O,pole:E0(-0.42,-0.8,0.11).applyQuaternion(W.root.quaternion)}}else W.reach=null;W.stride=J.e.stride,W.point=J.e.point>0.01?{target:(J.e.aim||I9).clone().sub(J.e.p).normalize().multiplyScalar(0.73).add(J.e.p).setY(1.38),weight:J.e.point}:null;let N=J.tail?.embrace||0;if(N&&W.reach)W.point={target:W.reach.target.clone().add(E0(0.068,0.087,-0.048)),weight:N,cover:!0};W.glance=J.e.look,W.bend=J.tail?.mode==="slide"?W0(0,0.22,J.tail.age)*W0(1.35,0.72,J.tail.age):0;let E=J.tail?.billow||0;W.step(Q,J.e.mode,J.e.look?1:0.24*D0(K*0.78)+0.64*E,-0.09+0.49*N-0.98*E),this.head=W.head.getWorldPosition(this.head||E0()),this.hands(J,$,Q),this.contact.position.copy(J.e.p).y+=0.025,this.dark.position.copy(J.m.p).y+=0.024,this.dark.visible=!J.ended&&!!J.m.target&&J.m.alert,this.warm.position.copy(J.e.p).add(E0(0.4,1.62,0.8).applyQuaternion(W.root.quaternion));let F=W0(3.5,0,K-J.lastClap);if(this.warm.intensity=0.64+F*0.86+(J.ended?0.84:0),this.key.intensity=0.38+F*1.48,this.rim.intensity=1.14+F*0.96,this.hemi.intensity=0.42+F*0.69,J.tail&&J.act<5){let q=W0(0.59,0,K-J.tail.jolt);this.rim.intensity+=2.2*q,this.warm.intensity+=1.17*q}if(U)this.hemi.intensity+=U*(1.12+0.55*X-this.hemi.intensity),this.key.intensity+=U*(0.45+0.68*X-this.key.intensity),this.rim.intensity+=U*(0.71+0.41*X-this.rim.intensity),this.warm.intensity+=U*(0.18+0.68*X+0.43*N+E*0.45-this.warm.intensity),this.rim.intensity+=X*0.52+E*1.5;this.renderer.setClearColor(J.act===5?16767912:263185)}hitsDoor(J,Q){let $=this.cam.position,W=E0(2*J/innerWidth-1,1-2*Q/innerHeight,0.5).unproject(this.cam).sub($),Z=this.s.act===1?I9:this.s.tail?.markers.find((H)=>H.name==="Pull the chain")?.target||this.s.tail?.markers[0]?.target;if(!Z||(Z.z-$.z)*W.z<=0)return!1;let K=W.multiplyScalar((Z.z-$.z)/W.z).add($);return Math.abs(K.x-Z.x)<1.56&&K.y>Z.y&&K.y<Z.y+3.72}project(J){this.cam.updateMatrixWorld();let Q=J.clone().project(this.cam);return{x:(Q.x+1)*innerWidth/2,y:(1-Q.y)*innerHeight/2,visible:Q.z<1&&Q.z>0&&Math.abs(Q.x)<0.94&&Math.abs(Q.y)<0.94}}draw(){this.renderer.render(this.scene,this.cam)}}var w0=(J)=>document.getElementById(J),j5=window.ASSETS,n=new c$(innerWidth/innerHeight<0.96),O8=new wK,Q6=new FK,SJ=w0("world"),t$=new Set,x6=!1,L6=!1,jK=!1,h9,v8,r$=0,v5=0,SK=0,y7,b6=matchMedia("(pointer:coarse)").matches,u9={x:0,z:0,pitch:0,yaw:0},X7=(...J)=>Number(J.some((Q)=>t$.has(Q))),U7=null,v7=2,y5="eira-no-applause-v4";try{v7=k8(parseInt(localStorage.getItem(y5),10)||2,2,5)}catch{}function e$(){if(x6||!jK)return;x6=!0,Q6.unlock(),w0("home").style.opacity=0,w0("home").style.pointerEvents="none",w0("start").blur(),w0("continue").blur(),w0("checkpoint").blur(),setTimeout(()=>w0("home").hidden=!0,940),w0("hud").hidden=!1,r$=performance.now(),cancelAnimationFrame(y7),y7=requestAnimationFrame(yK)}function JW(){t$.clear(),U7=null,h9=null,v8=null,w0("stick").hidden=!0,u9.pitch=u9.yaw=0}function QW(){if(!x6||n.lost)return;if(L6=!L6,w0("hud").hidden=L6,w0("stopped").hidden=!L6,w0("controls").textContent=(b6?`Walk on the left. Drag on the right to look around.
Use the button to take Eira’s hand and open the door.`:`WASD or arrows to walk, Shift to sneak
Drag to look around, Q and R to turn
E for hand or door, Space to clap
Esc to pause, M for sound`)+`

`+DQ[n.act]+`
`+(n.hint||"Eira is with you")+(n.act===5?"":`
Clapping lights up the hall. It runs to where you clapped. Move away fast.`+(n.act===1?" A clap at the entrance will wake it.":" Three quick claps make it faster. Give it 5 seconds to forget."))+(n.act===4?`
At each winch, hold `+(b6?"the button":"E")+". If it gets close, let go and circle the crates. The chain will hold.":""),JW(),cancelAnimationFrame(y7),L6)Q6.ctx?.suspend();else r$=performance.now(),Q6.unlock(),y7=requestAnimationFrame(yK)}w0("pause").onclick=QW;w0("resume").onclick=QW;w0("start").onclick=e$;function vK(J){JW(),Q6.event({reset:!0}),n=new c$(innerWidth/innerHeight<0.96,J),O8.s=n}w0("continue").onclick=()=>{if(jK&&!x6)vK(2),e$()};w0("linger").onclick=()=>{n.linger=!0,w0("final").hidden=!0};document.querySelectorAll(".fresh").forEach((J)=>J.onclick=()=>location.reload());w0("action").onpointerdown=(J)=>{J.preventDefault(),J.currentTarget.setPointerCapture(J.pointerId),U7=J.pointerId,n.press()};for(let J of["pointerup","pointercancel","lostpointercapture"])w0("action").addEventListener(J,(Q)=>{if(U7===Q.pointerId)U7=null});function f5(){if(!n.lost||n.time-n.caught<1.17)return;vK(n.act),w0("retry").blur(),b5()}w0("retry").onclick=f5;w0("clap").onpointerdown=(J)=>{J.preventDefault(),n.clap()};w0("clap").onclick=(J)=>{if(J.detail===0)n.clap()};function h5(){w0("sound").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z '+(Q6.enabled?"M16 8Q20 12 16 16M19 5Q26 12 19 19":"M16 9l6 6M22 9l-6 6")+'"/></svg>'}h5();w0("sound").onclick=()=>{Q6.switch(),h5()};window.addEventListener("keydown",(J)=>{if(J.metaKey||J.ctrlKey||J.altKey)return;let Q=J.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(Q))J.preventDefault();if(!x6){if(Q==="Enter"||Q==="Space")e$();return}if(n.lost){if(!J.repeat&&Q==="Enter")f5();return}if(!J.repeat&&Q==="Escape"){QW();return}if(L6)return;if(t$.add(Q),!J.repeat&&Q==="KeyE")n.press();if(!J.repeat&&Q==="Space")n.clap();if(!J.repeat&&Q==="KeyM")w0("sound").click()});window.addEventListener("keyup",(J)=>{t$.delete(J.code)});window.addEventListener("blur",JW);document.addEventListener("visibilitychange",()=>{if(document.hidden&&x6&&!L6)QW()});SJ.addEventListener("pointerdown",(J)=>{if(!x6||L6||n.lost)return;SJ.setPointerCapture(J.pointerId);let Q={id:J.pointerId,x:J.clientX,y:J.clientY,d:0};if(J.pointerType==="touch")b6=!0;if(n.act===4&&n.tail.wheel>=0&&O8.hitsDoor(Q.x,Q.y)){U7=J.pointerId;return}if(b6&&Q.x<innerWidth*0.45&&!v8){v8={...Q,h:0,v:0};let $=w0("stick");$.hidden=!1,$.style.left=Q.x-52+"px",$.style.top=Q.y-52+"px",$.firstElementChild.style.transform="none"}else if(!h9)h9=Q});SJ.addEventListener("pointermove",(J)=>{if(h9&&J.pointerId===h9.id){let Q=3.35/Math.max(515,Math.min(innerWidth,innerHeight*1.52)),$=J.clientX-h9.x,W=J.clientY-h9.y;h9.d+=Math.abs($)+Math.abs(W),h9.x=J.clientX,h9.y=J.clientY,u9.yaw-=$*Q,u9.pitch-=W*Q}if(v8&&J.pointerId===v8.id){let Q=J.clientX-v8.x,$=J.clientY-v8.y,W=Math.max(42,Math.hypot(Q,$));v8.h=Q/W,v8.v=-$/W,w0("stick").firstElementChild.style.transform="translate("+v8.h*39+"px,"+-v8.v*39+"px)"}});for(let J of["pointerup","pointercancel","lostpointercapture"])SJ.addEventListener(J,(Q)=>{if(Q.pointerId===U7)U7=null;if(Q.pointerId===h9?.id){if(J==="pointerup"&&h9.d<7&&(n.canOpen||n.tail&&n.action)&&O8.hitsDoor(Q.clientX,Q.clientY))n.press();h9=null}if(Q.pointerId===v8?.id&&J==="pointerup"&&Math.hypot(v8.h,v8.v)<0.1&&(n.canOpen||n.tail&&n.action)&&O8.hitsDoor(Q.clientX,Q.clientY))n.press();if(Q.pointerId===v8?.id)v8=null,w0("stick").hidden=!0});SJ.oncontextmenu=(J)=>J.preventDefault();function Mq(){for(let J of n.events){if(J.chapter){v7=Math.max(v7,J.chapter);try{localStorage.setItem(y5,String(v7))}catch{}if(J.chapter===5)JW()}if(J.reset)O8.e.talkUntil=0,O8.e.face.active=null;if(J.voice&&!J.remote)O8.e.say(["safe","choice"].includes(J.voice)?"warm":"unsure",J.length);if(J.voice&&J.remote)O8.e.talkUntil=0;if(n.tail&&["rip","tear","shatter"].includes(J.fx))O8.e.face.express("startled",O8.e.clock,1.04);if(J.fx==="canvas")O8.e.face.express("startled",O8.e.clock,0.62);if(J.relief)O8.e.say("relieved",2.45,!1);if(J.smile&&O8.e.talkUntil<=O8.e.clock)O8.e.say("warm",1.25,!1);if(J.fx==="touch"&&b6)navigator.vibrate?.(28);if(J.fx==="answer"&&b6&&n.act===5)navigator.vibrate?.([46,65,112]);Q6.event(J)}n.events.length=0}function f9(J,Q){if(J.textContent!==Q)J.textContent=Q}function b5(){let{time:J,caption:Q,e:$}=n,W=w0("action");if(document.body.classList.toggle("touch",b6),W.hidden=!n.action,f9(W.querySelector("span"),n.action),W.classList.toggle("key-action",!!n.tail||n.canOpen||n.finalTouch),w0("clap").hidden=!n.playing||n.canOpen||!!n.tail&&!n.tail.canClap,w0("clap").style.opacity=J-n.lastClap<1.6?0.38:1,w0("buttons").hidden=!n.playing&&!n.finalTouch,f9(w0("guide"),XK(n)?"The chain will hold":n.tail?.wheel>=0&&!b6?"Hold E to tighten the chain":n.hint),w0("objective").hidden=!n.hint,w0("gem").classList.toggle("joined",n.held),f9(w0("move"),b6?"Walk on the left　 Look on the right":"WASD   Walk　 ·　 Drag to look"),w0("move").style.opacity=J<8&&n.playing&&!n.m.alert&&n.act<3?1:0,w0("speech").style.opacity=Q.until>J?1:0,Q.until>J){w0("speech").classList.toggle("ghost",Q.remote),f9(w0("words"),Q.text);let E=Q.pos.x-n.p.x,F=Q.pos.z-n.p.z,q=E*Math.cos(n.yaw)-F*Math.sin(n.yaw),M=E*Math.sin(n.yaw)+F*Math.cos(n.yaw)>1;f9(w0("source"),Q.remote?"Whisper · "+(M?"behind":q>1?"on the right":q<-1?"on the left":"ahead"):"Eira")}let Z=w0("contact"),K=J-n.pulse;if(Z.hidden=n.act===5&&(n.time-n.pulse>3.1||J-n.reply>0.29&&n.tail.mode==="free")||n.lost||!n.sign&&!n.finalTouch&&J-n.reply>1.17,!Z.hidden){let E=O8.project(O8.e.bones.hand_r.getWorldPosition(E0()));Z.style.left=k8(E.visible?E.x:innerWidth*0.27,47,innerWidth-47)+"px",Z.style.top=k8(E.visible?E.y-45:innerHeight*0.55,97,innerHeight*0.65)+"px";let F=Z.children;F[0].style.opacity=K<0.34?1:0.5,F[1].style.opacity=K<0.54?0.03:K<0.88?1:0.5,F[2].style.opacity=n.sign||n.finalTouch?0:1}let H=!n.near&&!n.held,Y=n.tail?n.tail.markers:[{target:H?$.p:I9,name:H?"Eira":"Exit",height:H?1.95:n.canOpen?1.78:2.72}];for(let[E,F]of["way","other"].entries()){let q=w0(F),M=Y[E];if(q.hidden=!n.playing||!M,q.hidden)continue;let{target:O,name:R,height:V}=M,I=(O.x-n.p.x)*Math.cos(n.yaw)-(O.z-n.p.z)*Math.sin(n.yaw),B=O8.project(O.clone().setY(O.y+V)),P=n.canOpen||n.tail&&n.action?R:R+" · "+Math.round(d0(O,n.p))+" m",z=B.visible&&B.x>78&&B.x<innerWidth-78;f9(q,z?P:I>0?P+"  ›":"‹  "+P),q.style.left=(z?B.x:I>0?innerWidth-87:87)+"px",q.style.top=(z?k8(B.y-33,118,innerHeight*0.58):innerHeight*(Y.length===2?0.37+E*0.105:0.44))+"px",q.classList.toggle("in-view",z)}AX(n,w0,f9);let X=w0("whisper"),U=n.whisper;if(X.hidden=!U||n.lost||J>=U.until,!X.hidden){let E=U.actor==="hunter"?n.m.p:U.p;f9(X,YK(n,E).name+"  ·  “"+U.text+"”"),X.style.opacity=W0(0,0.1,J-U.at)*W0(0,0.33,U.until-J)}let G=n.tail?.crossed?0:n.tail?.next?W0(0,0.33,J-n.tail.fadeAt):n.tail?W0(0.34,0,n.tail.t):n.depart!=null?W0(0.4,0.94,J-n.depart):0;w0("curtain").style.opacity=G,w0("shade").style.opacity=n.tail?1-0.35*n.tail.outside-0.51*n.tail.dawn:1;let N=w0("act");if(N.hidden=!n.tail||n.tail.t>1.72||n.lost,!N.hidden)f9(N,DQ[n.act]),N.style.opacity=W0(0.14,0.55,n.tail.t)*W0(1.72,1.05,n.tail.t);if(w0("loss").hidden=!n.lost||J-n.caught<0.59,n.lost)f9(w0("failed-act"),DQ[n.act]),f9(w0("reason"),n.act===1?"The closer it gets, the louder its footsteps. Lead Eira to the gold door.":n.tail.reason),f9(w0("retry"),n.act===1?"Start over":"Retry scene");w0("loss").style.opacity=W0(0.59,1.17,J-n.caught),w0("retry").disabled=!n.lost||J-n.caught<1.17,w0("final").hidden=!!n.linger||n.finished==null||J-n.finished<1.25}function yK(J){if(L6)return;let Q=k8((J-r$)*0.001,0.001,0.12);r$=J,u9.x=X7("KeyD","ArrowRight")-X7("KeyA","ArrowLeft")+(v8?.h||0),u9.z=X7("KeyW","ArrowUp")-X7("KeyS","ArrowDown")+(v8?.v||0),u9.hold=!!(U7!=null||X7("KeyE")),u9.quiet=X7("ShiftLeft","ShiftRight")||!!v8&&Math.hypot(v8.h,v8.v)<0.63,u9.yaw+=Q*1.62*(X7("KeyQ")-X7("KeyR"));let $=Math.ceil(Q*60);for(let W=0;W<$;W++)n.tick(Q/$,u9),u9.yaw=u9.pitch=0;if(Mq(),O8.e.articulation=Q6.mouth(),n.tail)n.tail.bite=Q6.bite();if(O8.update(n,Q),Q6.tick(n,O8.head),O8.draw(),b5(),++v5===65){let W=65000/(J-SK);if(v5=0,SK&&W<29&&O8.ratio>0.61)O8.ratio*=0.84,O8.resize();SK=J}y7=requestAnimationFrame(yK)}async function Vq(){try{let J=function(Q){if(x6)return;if(!J.last||Q-J.last>42)J.last=Q,O8.title(Q*0.001);y7=requestAnimationFrame(J)};if(await Promise.all([O8.init(n,SJ,j5),Q6.load(j5)]),window.addEventListener("resize",()=>{if(O8.resize(),!x6||L6)O8.draw()}),y7=requestAnimationFrame(J),jK=!0,document.body.classList.add("ready"),w0("load").hidden=!0,w0("start").hidden=!1,w0("continue").hidden=!1,v7>2){let Q=w0("checkpoint");Q.hidden=!1,f9(Q,"Continue · "+DQ[v7].split("·").pop().trim()),Q.onclick=()=>{vK(v7),e$()}}}catch(J){console.error(J),w0("load").textContent="Couldn’t load the scene. This game needs WebGL 2."}}Vq();})();
